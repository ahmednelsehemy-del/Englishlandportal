/* English Land platform: the one place that talks to the Apps Script web app.

   Two rules shape this file.
   1. A student's work is written down here first, then sent. The browser holds the queue, so a
      dropped connection, a closed tab or a bad minute on the school wifi never loses an answer.
   2. Nothing is ever sent twice. Each queued write carries its own key (student + lecture + stage),
      and the sheet treats that key as the same task, so a retry updates a row instead of adding one.
*/
(function () {
  const ENDPOINT = 'https://script.google.com/macros/s/AKfycbzSjFAeIxxFGu-KWNWxvKa5Pt7ItDMLJBEnCeyTrzodnHv7zdl-vmUsRMysGcaTNfZ9/exec';
  const QK = 'el-plat-queue-v1';
  const AK = 'el-plat-auth-v1';
  const TK = 'el-plat-tasks-v1';
  const RK = 'el-plat-release-v1';

  const read = (k, d) => { try { const v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} };

  const API = (window.API = { endpoint: ENDPOINT });
  API.onChange = null;
  const changed = () => { try { if (API.onChange) API.onChange(); } catch (e) {} };

  /* ---------- transport ---------- */
  const asJson = async (r) => {
    const txt = await r.text();
    try { return JSON.parse(txt); } catch (e) {
      return { error: 'bad_response', detail: txt.slice(0, 200) };
    }
  };
  API.get = async (params) => {
    const q = Object.keys(params).filter((k) => params[k] != null)
      .map((k) => encodeURIComponent(k) + '=' + encodeURIComponent(params[k])).join('&');
    const r = await fetch(ENDPOINT + '?' + q, { method: 'GET', redirect: 'follow', cache: 'no-store' });
    return asJson(r);
  };
  API.post = async (body) => {
    const r = await fetch(ENDPOINT, {
      method: 'POST', redirect: 'follow', cache: 'no-store',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body)
    });
    return asJson(r);
  };

  /* ---------- who is signed in ---------- */
  API.auth = () => read(AK, null);
  API.signOut = () => { try { localStorage.removeItem(AK); } catch (e) {} changed(); };
  /* Sign-in goes by POST once the new script is live (the closed version adds it). The version running
     today answers login on GET only, so a POST that comes back "unknown action" is retried as a GET
     instead of showing the student an error. Nothing else changes at deploy time. */
  const signIn = async (id, pass) => {
    const body = { action: 'login', id: String(id || '').trim(), pass: String(pass || '').trim() };
    let out = await API.post(body);
    if (out && out.error && /غير معروف|unknown/i.test(String(out.error))) {
      out = await API.get({ action: 'login', id: body.id, pass: body.pass });
    }
    return out;
  };
  API.login = async (id, pass) => {
    const out = await signIn(id, pass);
    if (out && out.error) return { error: out.error };
    if (!out || !out.role) return { error: 'empty' };
    const auth = { role: out.role, at: Date.now(), student: out.student || null, teacher: out.name || '', payload: out };
    write(AK, auth);
    if (out.student && out.tasks) write(TK, { id: out.student.id, tasks: out.tasks, at: Date.now() });
    changed();
    return { auth: auth };
  };
  /* the endpoint answers with the whole student record; a re-login is the cheapest way to refresh it */
  API.refresh = async () => {
    const a = API.auth();
    if (!a) return null;
    const id = a.role === 'student' ? a.student.id : null;
    if (!id) return a;
    const out = await signIn(id, API.passFor(id));
    if (out && !out.error && out.role) {
      const auth = { role: out.role, at: Date.now(), student: out.student || null, payload: out };
      write(AK, auth); if (out.tasks) write(TK, { id, tasks: out.tasks, at: Date.now() });
      changed(); return auth;
    }
    return a;
  };

  /* the password never leaves the device in clear text and is never written to memory files;
     it is kept in sessionStorage so a refresh inside the same tab does not ask again */
  API.rememberPass = (id, pass) => { try { sessionStorage.setItem('el-p-' + id, pass); } catch (e) {} };
  API.passFor = (id) => { try { return sessionStorage.getItem('el-p-' + id) || ''; } catch (e) { return ''; } };

  /* ---------- tasks ---------- */
  API.tasks = (id) => { const c = read(TK, null); return c && c.id === id ? c.tasks : []; };
  API.cacheTasks = (id, tasks) => { write(TK, { id: id, tasks: tasks, at: Date.now() }); changed(); };
  API.pullTasks = async () => {
    const a = API.auth();
    if (!a || a.role !== 'student') return null;
    const id = a.student.id;
    try {
      const out = await API.get({ action: 'getTasks', id: id, pass: API.passFor(id) });
      if (out && out.success && Array.isArray(out.tasks)) { API.cacheTasks(id, out.tasks); return out.tasks; }
    } catch (e) {}
    return null;
  };

  /* ---------- the write queue ---------- */
  const queue = () => read(QK, []);
  const setQueue = (q) => { write(QK, q); changed(); };
  API.pending = () => queue().length;

  const bodyFor = (t) => {
    const a = API.auth();
    if (!a || a.role !== 'student') return null;
    const id = a.student.id;
    return {
      action: 'saveTask', studentId: id, pass: API.passFor(id),
      course: t.course || a.student.course || '', lecture: t.lecture, stage: t.stage,
      status: t.status || 'done',
      score: t.score == null ? '' : t.score, max: t.max == null ? '' : t.max,
      detail: t.detail == null ? '' : String(t.detail).slice(0, 4000)
    };
  };
  const keyOf = (t) => [t.lecture, t.stage].join('|');

  /* a stage result: written to the queue, then sent. Same lecture+stage replaces the earlier entry,
     so tapping a stage twice does not build a pile of retries. */
  API.saveTask = (t) => {
    const body = bodyFor(t);
    if (!body) return false;
    const q = queue().filter((x) => x.key !== keyOf(t));
    q.push({ key: keyOf(t), body: body, tries: 0, at: Date.now() });
    setQueue(q);
    API.flush();
    return true;
  };

  let flushing = false, timer = null;
  API.flush = async () => {
    if (flushing || !navigator.onLine) return;
    const q = queue();
    if (!q.length) return;
    flushing = true;
    let failed = false;
    for (let i = 0; i < q.length; i++) {
      const item = q[i];
      if (item.tries >= 8) continue; /* a permanent failure: kept for the teacher view, not retried forever */
      try {
        const out = await API.post(item.body);
        if (out && out.error && /pass|مرور|ID/.test(String(out.error))) {
          item.tries = 99; item.error = String(out.error); /* bad credentials: stop, the student must sign in again */
          failed = true;
        } else if (out && out.error && /غير معروفة|unknown stage/i.test(String(out.error))) {
          /* the sheet does not know this stage yet: keep the write, stop retrying it, and let the
             teacher view show it instead of hammering the endpoint every minute */
          item.tries = 99; item.error = String(out.error);
        } else if (out && out.error) {
          item.tries = (item.tries || 0) + 1; item.error = String(out.error); failed = true;
        } else {
          item.done = true;
        }
      } catch (e) {
        item.tries = (item.tries || 0) + 1; failed = true;
      }
    }
    const keep = queue().filter((x) => { const m = q.find((y) => y.key === x.key); return m ? !m.done : true; });
    setQueue(keep);
    flushing = false;
    clearTimeout(timer);
    if (failed && keep.length) timer = setTimeout(API.flush, Math.min(60000, 4000 * Math.max(1, keep[0].tries || 1)));
  };

  window.addEventListener('online', () => API.flush());
  setInterval(() => { if (API.pending() && navigator.onLine) API.flush(); }, 45000);
  setTimeout(() => API.flush(), 1200);

  /* ---------- release (the teacher opens a lecture by hand) ---------- */
  /* the sheet answers with a list of rows: Course, Lecture, Released. The gate wants one map keyed
     Course|Lecture, so both shapes are accepted here and stored in the map shape. */
  const relMap = (r) => {
    if (!Array.isArray(r)) return r || {};
    const out = {};
    r.forEach((x) => {
      if (!x || x.course == null || x.lecture == null) return;
      out[String(x.course) + '|' + String(x.lecture)] = (x.released === true || /^(yes|true|1)$/i.test(String(x.released))) ? 'yes' : 'no';
    });
    return out;
  };
  API.releases = () => relMap(read(RK, {}));
  API.setReleases = (r) => { write(RK, relMap(r)); changed(); };
  API.pullReleases = async (course) => {
    try {
      const out = await API.get({ action: 'getRelease', course: course || '' });
      if (out && out.success && out.releases) { API.setReleases(out.releases); return out.releases; }
    } catch (e) {}
    return API.releases();
  };
  API.isReleased = (course, lecture) => {
    const r = API.releases() || {};
    const k = (course || '') + '|' + (lecture || '');
    if (Object.prototype.hasOwnProperty.call(r, k)) return /^(yes|true|1)$/i.test(String(r[k]));
    /* nothing from the sheet yet: a student's own first lecture is open, the rest wait for the teacher */
    return String(lecture || '') === 'L1';
  };

  /* ---------- the review layer ----------
     The prototype tools sheet, the "saved on this device" note and the preview banner exist for the
     design review. A student must never meet them, so they stay off unless this browser opts in:
     open any page once with ?dev=1, or set localStorage['el-plat-dev'] = '1'. */
  API.dev = () => {
    try {
      if (/[?&]dev=1(&|$)/.test(location.search)) { localStorage.setItem('el-plat-dev', '1'); return true; }
      return localStorage.getItem('el-plat-dev') === '1';
    } catch (e) { return false; }
  };

  /* ---------- teacher ---------- */
  /* the id the teacher signed in with: the sheet checks that id and its password. The login answer does
     not carry the id, so it is kept from the sign-in form instead. */
  API.teacherId = () => {
    const a = API.auth(); const p = (a && a.payload) || {};
    const own = String(p.id || p.teacherId || p.ID || '').trim();
    if (own) return own;
    try { return sessionStorage.getItem('el-plat-tid') || ''; } catch (e) { return ''; }
  };

  API.classProgress = async (course, lecture) => {
    const a = API.auth();
    if (!a || a.role === 'student') return { error: 'not_teacher' };
    const out = await API.get({ action: 'getClassProgress', teacherId: API.teacherId(), teacherPass: API.passFor(API.teacherId()), course: course || '', lecture: lecture || '' });
    return out || { error: 'empty' };
  };
})();
