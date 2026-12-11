/* English Land: a student's recording, stored on the site itself and played back on the site.

   POST /api/audio   { id, pass, path, type, data }
     id and pass are the student's own sign-in, checked against the Apps Script before anything is
     written, so the endpoint cannot be filled by someone who is not a student.
     path is recordings/<course>/<student>/<lecture>-<stage>.<ext> and it is stable on purpose: a
     re-recording overwrites the old take, so only the newest one is kept and the store stays small.
     data is the audio as base64 (a 45 second take is about 200 KB, far inside the body limit).

   GET /api/audio?path=<path>
     streams the blob back from the private store, so the teacher's page plays it inline and the
     file itself is never reachable without this function.

   The store is private, so both directions use BLOB_READ_WRITE_TOKEN, which Vercel put in the
   project's environment when the store was connected.
*/
const TOKEN = process.env.BLOB_READ_WRITE_TOKEN || '';
const SCRIPT = 'https://script.google.com/macros/s/AKfycbzSjFAeIxxFGu-KWNWxvKa5Pt7ItDMLJBEnCeyTrzodnHv7zdl-vmUsRMysGcaTNfZ9/exec';
const BASE = 'https://blob.vercel-storage.com';
const MAX = 4 * 1024 * 1024;
const PATH = /^recordings\/[A-Za-z0-9._\/-]{3,160}$/;

async function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const raw = Buffer.concat(chunks).toString('utf8');
  try { return JSON.parse(raw); } catch (e) { return {}; }
}

async function isStudent(id, pass) {
  if (!id || !pass) return false;
  try {
    const q = '?action=login&id=' + encodeURIComponent(id) + '&pass=' + encodeURIComponent(pass);
    const r = await fetch(SCRIPT + q, { redirect: 'follow', cache: 'no-store' });
    const out = await r.json();
    if (!out || !out.role) return false;
    if (out.role === 'student') return String((out.student && out.student.id) || '') === String(id);
    return out.role === 'teacher' || out.role === 'superadmin'; /* the teacher may listen, and re-record */
  } catch (e) { return false; }
}

module.exports = async function handler(req, res) {
  if (!TOKEN) { res.status(500).json({ error: 'no_token' }); return; }
  try {
    if (req.method === 'GET') {
      const u = new URL(req.url, 'https://x');
      const p = String((req.query && req.query.path) || u.searchParams.get('path') || '');
      const full = String((req.query && req.query.url) || u.searchParams.get('url') || '');
      let url;
      if (full) {
        /* the store answers on its own host, which the upload told us; only that host is accepted */
        if (!/^https:\/\/[a-z0-9-]+(\.[a-z0-9-]+)*\.blob\.vercel-storage\.com\//i.test(full)) { res.status(400).json({ error: 'bad_url' }); return; }
        url = full;
      } else {
        if (!PATH.test(p)) { res.status(400).json({ error: 'bad_path' }); return; }
        url = BASE + '/' + p;
      }
      let r = await fetch(url, { headers: { authorization: 'Bearer ' + TOKEN, 'x-vercel-blob-access': 'private' } });
      if (!r.ok) r = await fetch(url, { headers: { authorization: 'Bearer ' + TOKEN } });
      if (!r.ok) { res.status(r.status === 404 ? 404 : 502).json({ error: 'not_found', status: r.status }); return; }
      const buf = Buffer.from(await r.arrayBuffer());
      res.setHeader('Content-Type', r.headers.get('content-type') || 'audio/webm');
      res.setHeader('Content-Length', String(buf.length));
      res.setHeader('Cache-Control', 'private, max-age=120');
      res.status(200).send(buf);
      return;
    }
    if (req.method !== 'POST') { res.status(405).json({ error: 'method' }); return; }
    const b = await body(req);
    const p = String(b.path || '');
    const data = String(b.data || '');
    if (!PATH.test(p)) { res.status(400).json({ error: 'bad_path' }); return; }
    if (!data) { res.status(400).json({ error: 'no_data' }); return; }
    if (!(await isStudent(String(b.id || ''), String(b.pass || '')))) { res.status(401).json({ error: 'not_signed_in' }); return; }
    const buf = Buffer.from(data, 'base64');
    if (!buf.length) { res.status(400).json({ error: 'empty' }); return; }
    if (buf.length > MAX) { res.status(413).json({ error: 'too_big', size: buf.length }); return; }
    const type = String(b.type || 'audio/webm').slice(0, 60);
    const put = await fetch(BASE + '/' + p, {
      method: 'PUT',
      headers: {
        authorization: 'Bearer ' + TOKEN,
        'x-content-type': type,
        'x-add-random-suffix': '0',
        'x-allow-overwrite': '1',
        'x-vercel-blob-access': 'private'
      },
      body: buf
    });
    const out = await put.json().catch(() => ({}));
    if (!put.ok) { res.status(put.status).json({ error: 'put_failed', detail: out }); return; }
    res.status(200).json({ ok: true, path: out.pathname || p, url: out.url || '', size: buf.length, type: type, raw: out });
  } catch (e) {
    res.status(500).json({ error: 'failed', detail: String((e && e.message) || e) });
  }
};
