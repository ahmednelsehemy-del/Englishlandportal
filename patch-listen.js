/* Patch a session file with its stitched dialogue.
   usage: node patch-listen.js <sessionKey>
   Reads /downloads/stitch-<key>.json and edits platform/<key>.js: the dialogue gets its own audio
   file, and each line gets the start and end of its own clip, which is what the player seeks to. */
const fs = require('fs');
const key = process.argv[2];
const repo = '/tmp/l2r/platform';
const rep = JSON.parse(fs.readFileSync('/downloads/stitch-' + key + '.json', 'utf8'));
const file = repo + '/' + key + '.js';
let s = fs.readFileSync(file, 'utf8');

/* the dialogue's own file */
if (!new RegExp("audio: '" + rep.audio + "'").test(s)) {
  const m = s.match(/(\n  dlg: \{\n(\s*)tts: true,\n)/);
  if (!m) { console.error('could not find the dialogue block in ' + file); process.exit(1); }
  s = s.replace(m[1], m[1] + m[2] + "audio: '" + rep.audio + "',\n");
}

/* each line's own start and end */
let done = 0, missed = [];
rep.lines.forEach((l) => {
  const re = new RegExp("\\{ id: '" + l.id + "',");
  if (!re.test(s)) { missed.push(l.id); return; }
  if (new RegExp("\\{ id: '" + l.id + "', start: ").test(s)) { done++; return; }
  s = s.replace(re, "{ id: '" + l.id + "', start: " + l.start + ", end: " + l.end + ",");
  done++;
});
fs.writeFileSync(file, s);
console.log(JSON.stringify({ key, audio: rep.audio, linesPatched: done, missed, total: rep.total }));
if (missed.length) process.exit(2);
