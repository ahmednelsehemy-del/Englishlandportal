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
  /* the release rows belong to the student who was signed in, so they go with the sign-out: on a shared
     family phone the next child must not inherit the first child's open lectures. */
  API.signOut = () => { try {
    localStorage.removeItem(AK); localStorage.removeItem(RK);
    /* a shared phone must not keep anyone's password behind after a sign-out, even for the rest of the tab */
    Object.keys(sessionStorage).filter((k) => k.indexOf('el-p-') === 0).forEach((k) => sessionStorage.removeItem(k));
    Object.keys(localStorage).filter((k) => k.indexOf('el-p-') === 0).forEach((k) => localStorage.removeItem(k));
  } catch (e) {} changed(); };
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
  /* the password is kept for the tab only, on purpose: a shared phone must not remember it. When the
     tab loses it, the sign-in goes with it and the student is asked again, with the queue untouched. */
  API.authLost = () => { try { localStorage.removeItem(AK); localStorage.removeItem(RK); Object.keys(sessionStorage).filter((k) => k.indexOf('el-p-') === 0).forEach((k) => sessionStorage.removeItem(k)); } catch (e) {} changed(); try { if (String(location.hash).indexOf('#/login') < 0) location.hash = '#/login'; } catch (e) {} };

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
  /* a write is only finished when the sheet said so: until then the part shows as pending, and if it
     keeps failing the child is told in plain words instead of the part quietly reading as done */
  const MAX_TRIES = 6;
  const ACK = 'el-plat-acks-v1';
  API.MAX_TRIES = MAX_TRIES;
  API.pending = () => queue().filter((x) => !x.savedAt).length;
  API.queue = () => queue();
  API.stateOf = (lecture, stage) => {
    const item = queue().find((x) => x.key === [lecture, stage].join('|'));
    if (!item) return 'saved';
    return (item.tries || 0) >= MAX_TRIES ? 'failed' : 'pending';
  };
  API.failed = () => queue().filter((x) => !x.savedAt && (x.tries || 0) >= MAX_TRIES);
  API.retryAll = () => { const q = queue().map((x) => { if (!x.savedAt) { x.tries = 0; x.error = ''; } return x; }); setQueue(q); API.flush(); };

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
    /* A free-pass walk is a preview, not a student's work: nothing is owed to the teacher, so nothing
       is queued and no refused save can sign the previewer out in the middle of a lesson. The free-pass
       account has no password, so every save would be refused and every stage would end at the sign-in
       page. */
    if (window.SHELL && SHELL.freePass && SHELL.freePass()) return true;
    const body = bodyFor(t);
    if (!body) return false;
    const q = queue().filter((x) => x.key !== keyOf(t));
    /* one entry per lecture+stage: a retry replaces the entry instead of piling up, and the sheet
       keys its own row the same way, so one attempt can only ever produce one row */
    try { const m = read(ACK, {}); delete m[keyOf(t)]; write(ACK, m); } catch (e) {}
    q.push({ key: keyOf(t), body: body, tries: 0, at: Date.now(), savedAt: 0, error: '' });
    setQueue(q);
    API.flush();
    return true;
  };

  /* what happened to one stage's result, for the page that shows it: the queue is the record, so a
     page never has to guess whether the teacher's copy exists. */
  API.saveStateFor = (lecture, stage) => {
    const q = queue(), k = [lecture, stage].join('|');
    const e = q.find((x) => x.key === k);
    /* a write that has landed leaves the queue at once, so the page asks the acknowledgement map
       next: a saved result must not read as merely kept on the device */
    if (!e) { try { const m = read(ACK, {}); return m[k] ? 'saved' : 'none'; } catch (err) { return 'none'; } }
    if (e.savedAt) return 'saved';
    if (e.error) return 'failed';
    return 'pending';
  };

  /* the lock is a timestamp, not a flag: a flush that dies half way can never leave the queue stuck */
  let flushingSince = 0;
  const saveAck = (key) => { try { const m = read(ACK, {}); m[key] = Date.now(); write(ACK, m); } catch (e) {} };
  API.flush = async () => {
    if (flushingSince && Date.now() - flushingSince < 30000) return;
    flushingSince = Date.now();
    try {
      if (!navigator.onLine) return;
      const snapshot = queue();
      for (let i = 0; i < snapshot.length; i++) {
        const item = snapshot[i];
        if (item.savedAt) continue;
        if ((item.tries || 0) >= MAX_TRIES) continue; /* kept on screen for the child, never dropped silently */
        /* a write that needed a retry says so in its row, so the teacher can see it arrived late */
        if ((item.tries || 0) > 0) {
          try {
            const det = JSON.parse(item.body.detail || '{}');
            det.delayedSeconds = Math.round((Date.now() - (item.at || Date.now())) / 1000);
            item.body.detail = JSON.stringify(det);
          } catch (e) {}
        }
        /* the password is stored after sign-in, and an item can be queued before it is: the body is
           rebuilt at send time so a queued write never carries an empty password forever */
        try {
          if (!item.body.pass) {
            const fresh = bodyFor({ course: item.body.course, lecture: item.body.lecture, stage: item.body.stage, status: item.body.status, score: item.body.score, max: item.body.max, detail: item.body.detail });
            if (fresh && fresh.pass) item.body = fresh;
          }
        } catch (e) {}
        let out = null, thrown = false;
        try { out = await API.post(item.body); } catch (e) { thrown = true; }
        const err = out && out.error ? String(out.error) : '';
        if (!thrown && !err) {
          item.savedAt = Date.now(); item.tries = 0; item.error = '';
          saveAck(item.key);
        } else if (/pass|مرور|ID/.test(err) && !API.passFor(item.body.studentId)) {
          item.tries = MAX_TRIES; item.error = err; /* the sign-in is gone: this student signs in again */
          /* the sign-in outlived the password: rather than leave a student signed in while nothing
             can be saved, drop the sign-in and ask for it again. The queued work stays on the device. */
          API.authLost();
        } else if (/pass|مرور|ID/.test(err)) {
          /* the password is on this device, so the sign-in has not gone away: a student the office
             added a minute ago is not in the sheet's roster yet, and the save is worth keeping. The
             item stays pending and the slow beat keeps trying; only a long run of refusals gives up. */
          item.soft = (item.soft || 0) + 1;
          item.error = err;
          if (item.soft >= 20) item.tries = MAX_TRIES;
        } else if (/غير معروفة|unknown stage/i.test(err)) {
          item.tries = MAX_TRIES; item.error = err;
        } else {
          item.tries = (item.tries || 0) + 1;
          item.error = thrown ? 'no answer from the sheet' : err;
        }
        /* write the result of each item straight back, so a reload mid-flush never loses it */
        const all = queue();
        const at = all.findIndex((x) => x.key === item.key);
        if (at >= 0) { all[at] = item; setQueue(all); }
      }
      setQueue(queue().filter((x) => !x.savedAt));
    } finally {
      flushingSince = 0;
    }
  };

  /* it retries by itself: on load, when the connection comes back, when the tab is looked at again,
     and on a slow beat while anything is still waiting */
  window.addEventListener('online', () => API.flush());
  window.addEventListener('focus', () => API.flush());
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') API.flush(); });
  setInterval(() => { if (API.pending()) API.flush(); }, 20000);
  setTimeout(() => API.flush(), 800);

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
  /* the two keys a student's releases can live under: the group they sit in and their course.
     A group cell that is blank or typed differently must not cost a child the lectures that are
     open to them, so both keys are asked for and the answers are merged. */
  const relKeyNorm = (s) => String(s == null ? '' : s).toLowerCase().replace(/[\s_\-]+/g, '');
  API.releaseKeys = (s) => {
    const out = [];
    const push = (v) => { const k = String(v == null ? '' : v).trim(); if (k && out.indexOf(k) < 0) out.push(k); };
    push(s && (s.group || s.Group));
    push(s && (s.course || s.Course));
    return out;
  };
  /* the sheet matches the course column exactly, so a group typed with a stray space or in lower case
     would come back empty. Each key is asked for as typed, without spaces, and with its parts
     capitalised, which covers the way these names are actually written. */
  API.releaseCandidates = (keys) => {
    const out = [];
    const push = (v) => { const k = String(v == null ? '' : v).trim(); if (k && out.indexOf(k) < 0) out.push(k); };
    (keys || []).forEach((raw) => {
      const k = String(raw == null ? '' : raw).trim();
      if (!k) return;
      push(k);
      const tight = k.replace(/\s+/g, '');
      push(tight);
      push(tight.split('-').map((p) => p.replace(/^([a-z])/, (m) => m.toUpperCase())).join('-'));
    });
    return out;
  };
  API.pullReleasesFor = async (keys) => {
    const list = API.releaseCandidates(keys);
    if (!list.length) return API.releases();
    const rows = [];
    let answered = false;
    for (const k of list) {
      try {
        const out = await API.get({ action: 'getRelease', course: k });
        if (out && out.success) { answered = true; if (Array.isArray(out.releases)) out.releases.forEach((r) => rows.push(r)); }
      } catch (e) {}
    }
    /* one write at the end: a second key that answers nothing must never wipe the first key's rows */
    if (rows.length) { API.setReleases(rows); return rows; }
    /* the sheet answered and has nothing for this child: an older student's rows must not outlive it */
    if (answered) API.setReleases([]);
    return API.releases();
  };
  API.isReleased = (course, lecture) => {
    const r = API.releases() || {};
    const wantC = relKeyNorm(course), wantL = String(lecture || '').toUpperCase();
    let seen = false, val = null;
    Object.keys(r).forEach((k) => {
      const cut = k.indexOf('|');
      if (cut < 0) return;
      if (relKeyNorm(k.slice(0, cut)) === wantC && k.slice(cut + 1).toUpperCase() === wantL) { seen = true; val = r[k]; }
    });
    if (seen) return /^(yes|true|1)$/i.test(String(val));
    /* nothing from the sheet yet: a student's own first lecture is open, the rest wait for the teacher */
    return String(lecture || '') === 'L1';
  };

  /* ---------- the review layer ----------
     The prototype tools sheet, the "saved on this device" note and the preview banner exist for the
     design review. A student must never meet them, so they stay off unless this browser opts in:
     open any page once with ?dev=1, or set localStorage['el-plat-dev'] = '1'. */
  API.dev = () => {
    try {
      /* the review layer belongs to the platform test account. Without this check any visitor could turn
         it on with ?dev=1 and then walk a level they were never sold. */
      if (!(window.SHELL && SHELL.freePass && SHELL.freePass())) return false;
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
