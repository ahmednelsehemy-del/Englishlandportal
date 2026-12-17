/* Stitch a session's recorded dialogue.
   usage: node stitch.js <sessionKey> [clipsDir]
   Reads /downloads/listen-manifest.json, takes the session's lines in order, joins the clip for each
   line with a short pause, writes platform/<key>-listen.mp3, and writes /downloads/stitch-<key>.json
   with each line's start and end so the session file can be patched. */
const fs = require('fs');
const cp = require('child_process');
const path = require('path');

const key = process.argv[2];
const dir = process.argv[3] || '/downloads';
const repo = '/tmp/l2r/platform';
const GAP = 0.45;            /* the pause between two speakers, long enough to hear the change */
const manifest = JSON.parse(fs.readFileSync('/downloads/listen-manifest.json', 'utf8'));
const sess = manifest.find((s) => s.key === key);
if (!sess) { console.error('no session ' + key + ' in the manifest'); process.exit(1); }

const find = (id) => {
  const names = [id + '.wav', id + '.mp3', key + '-' + id + '.wav', key + '-' + id + '.mp3'];
  for (const n of names) { const p = path.join(dir, n); if (fs.existsSync(p)) return p; }
  return null;
};
const clips = sess.lines.map((l) => ({ ...l, file: find(l.id) }));
const missing = clips.filter((c) => !c.file);
if (missing.length) { console.error('missing clips for ' + key + ': ' + missing.map((m) => m.id).join(', ')); process.exit(2); }

/* every clip to 44.1k mono wav first, so the join is sample-exact whatever the clips came as */
const tmp = fs.mkdtempSync('/tmp/stitch-');
const norm = clips.map((c, i) => {
  const out = path.join(tmp, 'n' + String(i).padStart(3, '0') + '.wav');
  cp.execSync(`ffmpeg -v error -y -i ${JSON.stringify(c.file)} -ar 44100 -ac 1 ${JSON.stringify(out)}`);
  return { ...c, norm: out };
});
const gap = path.join(tmp, 'gap.wav');
cp.execSync(`ffmpeg -v error -y -f lavfi -i anullsrc=r=44100:cl=mono -t ${GAP} ${JSON.stringify(gap)}`);

/* concat in order, gap between lines */
const list = [];
norm.forEach((c, i) => { list.push("file '" + c.norm + "'"); if (i < norm.length - 1) list.push("file '" + gap + "'"); });
const listFile = path.join(tmp, 'list.txt');
fs.writeFileSync(listFile, list.join('\n') + '\n');
const outFile = path.join(repo, key + '-listen.mp3');
cp.execSync(`ffmpeg -v error -y -f concat -safe 0 -i ${JSON.stringify(listFile)} -c:a libmp3lame -b:a 96k -ar 44100 -ac 1 ${JSON.stringify(outFile)}`);

/* measure: each line starts where the previous line plus one gap ends */
const dur = (f) => parseFloat(cp.execSync(`ffprobe -v error -show_entries format=duration -of csv=p=0 ${JSON.stringify(f)}`).toString().trim());
let t = 0;
const lines = norm.map((c, i) => {
  const d = dur(c.norm);
  const start = +t.toFixed(3);
  const end = +(t + d).toFixed(3);
  t = end + (i < norm.length - 1 ? GAP : 0);
  return { id: c.id, who: c.who, start, end };
});
const total = dur(outFile);
const report = { key, audio: key + '-listen.mp3', bytes: fs.statSync(outFile).size, total: +total.toFixed(3), gap: GAP, lines };
fs.writeFileSync('/downloads/stitch-' + key + '.json', JSON.stringify(report, null, 1));
console.log(JSON.stringify({ key, audio: report.audio, bytes: report.bytes, total: report.total, lines: lines.length, first: lines[0], last: lines[lines.length - 1] }, null, 1));
