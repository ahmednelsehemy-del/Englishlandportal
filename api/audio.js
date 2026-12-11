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


/* how long is this recording: read here, where the file lands, so the browser never has to decode it.
   mp3 by its frame header (our files are constant bitrate), wav by its header. Anything else returns 0
   and the caller says plainly that the file could not be read. */
function audioSeconds(buf) {
  try {
    let i = 0;
    if (buf.length > 10 && buf.slice(0, 3).toString('latin1') === 'ID3') {
      const size = ((buf[6] & 0x7f) << 21) | ((buf[7] & 0x7f) << 14) | ((buf[8] & 0x7f) << 7) | (buf[9] & 0x7f);
      i = 10 + size;
    }
    if (buf.slice(0, 4).toString('latin1') === 'RIFF' && buf.slice(8, 12).toString('latin1') === 'WAVE') {
      const byteRate = buf.readUInt32LE(28), dataSize = buf.readUInt32LE(40);
      if (byteRate > 0 && dataSize > 0) return Math.round((dataSize / byteRate) * 10) / 10;
      return 0;
    }
    for (let k = i; k < Math.min(buf.length - 4, i + 200000); k++) {
      if (buf[k] !== 0xff || (buf[k + 1] & 0xe0) !== 0xe0) continue;
      const ver = (buf[k + 1] >> 3) & 3, layer = (buf[k + 1] >> 1) & 3;
      if (ver === 1 || layer === 0) continue;
      const brIdx = (buf[k + 2] >> 4) & 15, srIdx = (buf[k + 2] >> 2) & 3;
      if (brIdx === 0 || brIdx === 15 || srIdx === 3) continue;
      const v1 = [[0,32,40,48,56,64,80,96,112,128,160,192,224,256,320],[0,8,16,24,32,40,48,56,64,80,96,112,128,144,160]][ver === 3 ? 0 : 1];
      const kbps = v1[brIdx];
      const audio = buf.length - k;
      if (kbps > 0 && audio > 0) return Math.round(((audio * 8) / (kbps * 1000)) * 10) / 10;
    }
    return 0;
  } catch (e) { return 0; }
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
    if (!data) { res.status(400).json({ error: 'no_data' }); return; }
    /* a probe carries no path: it only asks how long the file is, and stores nothing */
    if (b.probe) {
      if (!(await isStudent(String(b.id || ''), String(b.pass || '')))) { res.status(401).json({ error: 'not_signed_in' }); return; }
      const probeBuf = Buffer.from(data, 'base64');
      res.status(200).json({ ok: true, probe: true, seconds: audioSeconds(probeBuf), size: probeBuf.length });
      return;
    }
    if (!PATH.test(p)) { res.status(400).json({ error: 'bad_path' }); return; }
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
    res.status(200).json({ ok: true, path: out.pathname || p, url: out.url || '', size: buf.length, type: type, seconds: audioSeconds(buf), raw: out });
  } catch (e) {
    res.status(500).json({ error: 'failed', detail: String((e && e.message) || e) });
  }
};
