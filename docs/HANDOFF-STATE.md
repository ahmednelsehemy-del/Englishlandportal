# State of the platform repair - handoff for a fresh task agent

Written 26 December 2026. Everything below was checked live unless it says otherwise.

## What is live now

- The 21 deck-corrected sessions, published by the builder in commit 8cd7119 (288 files,
  verified byte-identical to what was sent). The corrected ids: l6s3, l8s4, l8s5, l8s7, l6s6,
  l5s2, l3s3, l8s3, l2s3, l2s6, l3s6, l3s7, l4s1, l4s2, l5s1, l5s4, l6s1, l7s2, eb1s4, eb1s5,
  eb1s6.
- shell.js with the story slot, live. Live BUILD is 20261226f, newer than the 20261226e I sent,
  so the builder has bumped it since. Each session's part count is now one higher and the last
  part is "The story", which reads "The story is on its way. Your teacher opens it here."
- exam-eb3.js, live (returns 200). 24 questions, 25 minutes, pass 60%, answer positions
  6/6/6/6, no answer printed in a stem, every answer drawn from the seven EB3 sessions.
  Prep track only: exam-l3.js is 404, so an older-student Level 3 still reads "There is no exam
  for this level yet". Sending exam-l3.js as a copy is an open question for Ahmed, not a fault.
- The family-card rewrite in eb2s1, live, unshuffled.
- The audio starts: 16 files padded with 275 ms of lead-in and l4s7-s02-slow.wav cut back to
  its own line. See "Open doubts" below before trusting the l4s7 one.

## What is held, and why

- Nothing else. The answer shuffle was stood down: the renderer already reorders options on
  screen and grades by the word (proved by tapping the first option on every question of an
  unshuffled file and scoring 0/8), so the shuffle never reached a student. The three commits
  carrying it were reverted by the builder. Do not revive it, and do not send either shuffle
  script to the FU4 task.

## Blocked on Ahmed, not on work

1. The nine phone-number/email cards in L8 S2 and EB1 S3, S4, S5, S6 - a curriculum question.
2. Twelve decks over the 26 MB download cap need a PDF export or a split: L3 S2, L7 S7, L8 S1,
   EB2 S1, EB2 S7, EB3 S3, EB3 S6, EB4 S3, EB4 S5, EB4 S7, EB5 S4, EB5 S7. See DECKS-OWED.md.
3. No deck at all: L4 S4, L5 S7, L8 S6. Empty deck: L5 S6. Never built: all of Level 1,
   L7 S3-S7, EB2 S2-S7.
4. The 156 questions with no per-option explanations (AUDIT-QUESTIONS.md item 1) - his call
   whether the kids and L2 sessions want reasons at all.
5. Whether older Level 3 sits the EB3 exam.

## Open doubts, stated plainly

- l4s7-s02-slow.wav: settled. The file live at 22:28 on 26 December is 3.76 s, a different
  recording from both the original (3.37 s) and my padded copy (3.65 s), and it was transcribed
  back: it says only "What are you going to get her?", enunciated slowly, with no trace of the
  "Oh, that's right." that used to sit at its head. So the residue is gone from what students
  hear, by the builder's version rather than by my trim.
- Nine l8s2-prep-s3-01..09.mp3 and four home-eb1s1-h01..04.mp3 recordings are dead; those cards
  already say the recording is missing.
- The l4s7-s02 clip is at natural speed while its part is labelled "broken up, slowly", and its
  displayed line says "going to" where the recording says "gonna".

## How to verify anything here

- Live site: https://englishlandacademy.info/platform/ . `curl` works from the workspace box;
  web_fetch refuses JavaScript content types.
- Working copy: /workspace/repo/platform/ (80 .js files, 69 session files, 818 MB with media).
- Local server for walks: `cd /workspace/repo/platform && python3 -m http.server 8099` then run
  the puppeteer scripts in /workspace/auto/.
- A platform test account exists for these walks, and its credentials are held privately by Ahmed, not in this repository. How the free-pass view opens a level is written in the code, not here.
  `?gate=1` gives ordinary-student mode.
- Walks: /workspace/auto/walkl8sN.js (session route), gradecheck.js (grades a quiz against the
  stored key, right and wrong), examwalk.js (walks the EB3 exam), storyslot.js (story part),
  pathcheck.js (which exam chips the path screen draws), audit.js (item bank + deck text).
- Any file whose questions or options change: run the grading walk AND check that every
  per-option explanation still sits under its own option. Compare (option, explanation) pairs
  against the pre-shuffle file; that is what caught the shuffle fault.

## Pipeline and files

- /workspace/deckbuild.py - the current deck-to-session builder.
- /workspace/mkstudy2.py - study part generator (mkstudy.py hardcodes l8s2, do not use it).
- /workspace/rebuildall.sh, scan_shapes.py, textaudit.py - rebuild and inspection helpers.
- /workspace/backup-sessions/ - every session before the shuffle (now identical to live).
- /workspace/backup-audio/ - the 17 audio files as they were, and l4s7-s02-slow.padded.wav.
- /workspace/zips2/ - the zips sent to the builder this session.
- READY.md and DECKS-OWED.md are the other two working files.

## Standing instructions from Ahmed that gate the work

- The lecture must be the deck's own slides: text and pictures in the deck's order, nothing
  described that can be shown, nothing invented, nothing dropped.
- Private data is the line, not the subject of family: names, ages, family photos and addresses
  are out; "tell me about your family" and family-plus-celebrity prompts stay.
- No outside links as part of a lesson. The deck's own esl-lab address stays as plain text.
- Points and the scoring note are his to decide; leave them exactly as they are.
- Leave the mascot as it is.
- Stories go at the end of each session as part eleven; he sends the stories, nobody writes
  them.
- Do not flip a level's state without telling Main first, and do not take the platform down.
