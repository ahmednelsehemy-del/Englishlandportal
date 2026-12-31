/* FU4, Session 7: the content module for one session, in the same shape as fu4s1.js to fu4s6.js.

 Source of every line below:
 session = FU4/Session7.pptx, 28 slides: the phonics lesson, the toys page and Fluency Time 1
 audio = the recordings embedded in that deck (phonics, chant, listen, the two readings, the two fluency tracks)
 deck = the lecture is the deck itself, one card per slide, produced by deckbuild.py from the same file
 reading = the book's own toys page, shown as the picture the deck carries, with the questions built from the
           recording's own words for that page. Nothing is described and no passage of our own is written.
 shadowing = the phonics chant, read off the deck's own recording
 prep = FU4 has no session after 7, so the preparation part reviews Unit 3 instead of previewing a next session

 STATUS: built, not published, not yet walked.
 The story is the slot and nothing else: Ahmed is writing the stories and will send them. */

window.SESSION_KEY = 'fu4s7';
window.SESSION_LEVEL = 4;
window.SESSION_N = 7;
window.COURSE = 'FU4';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep', 'story'];

window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- THE LECTURE: one card per slide, filled from the deck by mkstudy2.py ---------- */
window.STUDY = [
{"id": "s01", "type": "deck", "src": "deck slide 1", "slide": 1, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Welcome to English Land", "b": false, "i": false}], "size": null, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Session7", "b": false, "i": false}], "size": null, "hangs": false}]}], "pics": [], "notes": ""},
{"id": "s02", "type": "deck", "src": "deck slide 2", "slide": 2, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Four · Phonics", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 1", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.23", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s02-1.jpg"}], "notes": "Source: Class Book page 23 (PDF page 24), Unit 3 · Lesson Four · Phonics, exercise 1."},
{"id": "s03", "type": "deck", "src": "deck slide 3", "slide": 3, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Four · Phonics", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 2", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.23", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s03-1.jpg"}], "notes": "Source: Class Book page 23 (PDF page 24), Unit 3 · Lesson Four · Phonics, exercise 2."},
{"id": "s04", "type": "deck", "src": "deck slide 4", "slide": 4, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Four · Phonics", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 3", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.23", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s04-1.jpg"}], "notes": "Source: Class Book page 23 (PDF page 24), Unit 3 · Lesson Four · Phonics, exercise 3."},
{"id": "s05", "type": "deck", "src": "deck slide 5", "slide": 5, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Four · Phonics", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 4", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.23", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s05-1.jpg"}], "notes": "Source: Class Book page 23 (PDF page 24), Unit 3 · Lesson Four · Phonics, exercise 4."},
{"id": "s06", "type": "deck", "src": "deck slide 6", "slide": 6, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Four · Phonics", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Role-Play", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Silly Chant Questions", "b": true, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "How to play", "b": true, "i": false}], "size": 17.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "Where’s the cat?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "2", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "1", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "A asks where something is.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B:  ", "b": true, "i": false}, {"t": "A cat, cat, cat is in a van, van, van!", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "3", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "B answers with the chant line.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "Where’s the fig?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Say the middle sound clearly: a, e, i, o, u.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B:  ", "b": true, "i": false}, {"t": "A fig, fig, fig is in the bin, bin, bin!", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "4", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Swap roles and make new silly lines.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "Where’s Mum?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B:  ", "b": true, "i": false}, {"t": "A mum, mum, mum is on the bus, bus, bus!", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Useful language", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "a: cat, van", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "e: peg, bed", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "i: bin, fig", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "o: mop, dog", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "u: bus, jug", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.23", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [], "notes": "Role-play for Unit 3 · Lesson Four · Phonics (Class Book p.23). Model the dialogue with a confident pupil first, then pairs practise and perform."},
{"id": "s07", "type": "deck", "src": "deck slide 7", "slide": 7, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Four · Phonics", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Game", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Vowel Jump", "b": true, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Example", "b": true, "i": false}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "How to play", "b": true, "i": false}], "size": 17.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Teacher:  ", "b": true, "i": false}, {"t": "Jug!", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "2", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "1", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Put five big letters on the floor: a, e, i, o, u.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "3", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "The teacher says a word: “dog!”", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Pupil:  ", "b": true, "i": false}, {"t": "(jumps on u) /j/ /u/ /g/ … jug!", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "4", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "A pupil jumps onto the middle sound.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Say the word in sounds: /d/ /o/ /g/. A correct answer wins a point.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Useful language", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "cat", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "van", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "peg", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "bed", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "bin", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "fig", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "mop", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "dog", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "bus", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "jug", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.23", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [], "notes": "Game for Unit 3 · Lesson Four · Phonics (Class Book p.23)."},
{"id": "s08", "type": "deck", "src": "deck slide 8", "slide": 8, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Five · Skills Time", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 1", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.24", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s08-1.jpg"}], "notes": "Source: Class Book page 24 (PDF page 25), Unit 3 · Lesson Five · Skills Time, exercise 1."},
{"id": "s09", "type": "deck", "src": "deck slide 9", "slide": 9, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Five · Skills Time", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 2", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.24", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s09-1.jpg"}], "notes": "Source: Class Book page 24 (PDF page 25), Unit 3 · Lesson Five · Skills Time, exercise 2."},
{"id": "s10", "type": "deck", "src": "deck slide 10", "slide": 10, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Five · Skills Time", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 3", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.24", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s10-1.jpg"}], "notes": "Source: Class Book page 24 (PDF page 25), Unit 3 · Lesson Five · Skills Time, exercise 3."},
{"id": "s11", "type": "deck", "src": "deck slide 11", "slide": 11, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Five · Skills Time", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Role-Play", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "At the Toy Shop", "b": true, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "How to play", "b": true, "i": false}], "size": 17.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Customer:  ", "b": true, "i": false}, {"t": "I want an outdoor toy for my son.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "2", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "1", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "A is a shop assistant; B is a customer.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Assistant:  ", "b": true, "i": false}, {"t": "This bike is perfect. It’s got big wheels.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "3", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "B asks about the outdoor toys.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Customer:  ", "b": true, "i": false}, {"t": "Can he ride it on the beach?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "4", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "A answers using the web page.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Swap roles and talk about a different toy.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Assistant:  ", "b": true, "i": false}, {"t": "Yes. You can ride it on grass or sand.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Customer:  ", "b": true, "i": false}, {"t": "And the scooter? What colour is it?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Assistant:  ", "b": true, "i": false}, {"t": "It’s pink, green or blue.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Useful language", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "bike", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "scooter", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "skates", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "swing", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "big wheels", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "two small wheels", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "four wheels", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "fast", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "safe", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "perfect", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.24", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [], "notes": "Role-play for Unit 3 · Lesson Five · Skills Time (Class Book p.24). Model the dialogue with a confident pupil first, then pairs practise and perform."},
{"id": "s12", "type": "deck", "src": "deck slide 12", "slide": 12, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Five · Skills Time", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Game", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Which Toy Am I?", "b": true, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Example", "b": true, "i": false}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "How to play", "b": true, "i": false}], "size": 17.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Leader:  ", "b": true, "i": false}, {"t": "It’s for two children.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "1", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "The leader picks a toy secretly: bike, scooter, skates or swing.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Team:  ", "b": true, "i": false}, {"t": "The swing!", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "3", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "2", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "The leader gives clues: “It’s got four wheels.”", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "4", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Teams can guess after each clue.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Guess after one clue = 3 points; two clues = 2; three clues = 1.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Useful language", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "It’s got four wheels.", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "It’s got small wheels.", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "There are two seats.", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "It’s got big wheels.", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "It’s for two children.", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.24", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [], "notes": "Game for Unit 3 · Lesson Five · Skills Time (Class Book p.24)."},
{"id": "s13", "type": "deck", "src": "deck slide 13", "slide": 13, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Six · Skills Time", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 1", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.25", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s13-1.jpg"}], "notes": "Source: Class Book page 25 (PDF page 26), Unit 3 · Lesson Six · Skills Time, exercise 1."},
{"id": "s14", "type": "deck", "src": "deck slide 14", "slide": 14, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Six · Skills Time", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 2", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.25", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s14-1.jpg"}], "notes": "Source: Class Book page 25 (PDF page 26), Unit 3 · Lesson Six · Skills Time, exercise 2."},
{"id": "s15", "type": "deck", "src": "deck slide 15", "slide": 15, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Six · Skills Time", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 3", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.25", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s15-1.jpg"}], "notes": "Source: Class Book page 25 (PDF page 26), Unit 3 · Lesson Six · Skills Time, exercise 3."},
{"id": "s16", "type": "deck", "src": "deck slide 16", "slide": 16, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Six · Skills Time", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Role-Play", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Tidy Up Time", "b": true, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "How to play", "b": true, "i": false}], "size": 17.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "Where’s the skateboard?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "2", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "1", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Look at the balcony picture on page 25.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B:  ", "b": true, "i": false}, {"t": "It’s in front of the table.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "3", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "A is looking for things; B helps.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "Where are the skates?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B answers with in front of, behind, next to or between.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B:  ", "b": true, "i": false}, {"t": "They’re next to the ball.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "4", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Swap roles.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "Where’s the bike?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B:  ", "b": true, "i": false}, {"t": "It’s behind the table.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Useful language", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Where’s the …?", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Where are the …?", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "It’s …", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "They’re …", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "in front of", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "behind", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "next to", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "between", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.25", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [], "notes": "Role-play for Unit 3 · Lesson Six · Skills Time (Class Book p.25). Model the dialogue with a confident pupil first, then pairs practise and perform."},
{"id": "s17", "type": "deck", "src": "deck slide 17", "slide": 17, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Unit 3 · Lesson Six · Skills Time", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Game", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "a or an?", "b": true, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Example", "b": true, "i": false}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "How to play", "b": true, "i": false}], "size": 17.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Teacher:  ", "b": true, "i": false}, {"t": "umbrella!", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "2", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "1", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Everyone has an “a” card and an “an” card.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "3", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "The teacher says a word: “orange bike”.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Class:  ", "b": true, "i": false}, {"t": "(hold up “an”) An umbrella!", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "4", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Hold up a or an. Remember: a, e, i, o, u at the start → an.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Say the full phrase: “an orange bike!”", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Useful language", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "an apple", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "an orange bike", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "an umbrella", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "a skateboard", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "a banana", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "a blue doll", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "a, e, i, o, u → an", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.25", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [], "notes": "Game for Unit 3 · Lesson Six · Skills Time (Class Book p.25)."},
{"id": "s18", "type": "deck", "src": "deck slide 18", "slide": 18, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Fluency Time 1", "b": true, "i": false}], "size": 58.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Classroom language · Project: a school word wheel", "b": true, "i": false}], "size": 32.0, "hangs": false}]}], "pics": [], "notes": ""},
{"id": "s19", "type": "deck", "src": "deck slide 19", "slide": 19, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Fluency Time 1 · Everyday English", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 1", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.26", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s19-1.jpg"}], "notes": "Source: Class Book page 26 (PDF page 27), Fluency Time 1 · Everyday English, exercise 1."},
{"id": "s20", "type": "deck", "src": "deck slide 20", "slide": 20, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Fluency Time 1 · Everyday English", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 2", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.26", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s20-1.jpg"}], "notes": "Source: Class Book page 26 (PDF page 27), Fluency Time 1 · Everyday English, exercise 2."},
{"id": "s21", "type": "deck", "src": "deck slide 21", "slide": 21, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Fluency Time 1 · Everyday English", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 3", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.26", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s21-1.jpg"}], "notes": "Source: Class Book page 26 (PDF page 27), Fluency Time 1 · Everyday English, exercise 3."},
{"id": "s22", "type": "deck", "src": "deck slide 22", "slide": 22, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Fluency Time 1 · Everyday English", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Role-Play", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Ask the English Helper", "b": true, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "How to play", "b": true, "i": false}], "size": 17.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "What’s this in English?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "2", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "1", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "A is a pupil; B is the English helper.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B:  ", "b": true, "i": false}, {"t": "It’s a computer.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A points to something in the classroom and asks.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "Sorry? Speak more slowly, please.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "3", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "A asks the helper to speak slowly, then spell the word.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B:  ", "b": true, "i": false}, {"t": "A … com‑pu‑ter.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "Can you spell it, please?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "4", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Swap roles with a new object.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B:  ", "b": true, "i": false}, {"t": "C‑o‑m‑p‑u‑t‑e‑r.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Useful language", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "What’s this in English?", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Sorry?", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Speak more slowly, please.", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Can you spell it, please?", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Thank you.", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "board", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "table", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "chair", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "peg", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "picture", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.26", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [], "notes": "Role-play for Fluency Time 1 · Everyday English (Class Book p.26). Model the dialogue with a confident pupil first, then pairs practise and perform."},
{"id": "s23", "type": "deck", "src": "deck slide 23", "slide": 23, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Fluency Time 1 · Everyday English", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Game", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Spelling Relay", "b": true, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Example", "b": true, "i": false}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "How to play", "b": true, "i": false}], "size": 17.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Teacher:  ", "b": true, "i": false}, {"t": "What’s this in English?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "2", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "1", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Put the class into two teams in lines.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "3", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "The teacher points to a thing: “What’s this in English?”", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Team:  ", "b": true, "i": false}, {"t": "It’s a chair. C‑h‑a‑i‑r!", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "The first pupil in each line answers; the teacher asks “Can you spell it, please?”", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "4", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Each pupil runs to the board and writes the next letter. The first correct word wins!", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Useful language", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "board", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "table", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "chair", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "peg", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "picture", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "computer", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "pencil case", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.26", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [], "notes": "Game for Fluency Time 1 · Everyday English (Class Book p.26)."},
{"id": "s24", "type": "deck", "src": "deck slide 24", "slide": 24, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Fluency Time 1 · Project", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 1", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.27", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s24-1.jpg"}], "notes": "Source: Class Book page 27 (PDF page 28), Fluency Time 1 · Project, exercise 1."},
{"id": "s25", "type": "deck", "src": "deck slide 25", "slide": 25, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Fluency Time 1 · Project", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 2", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.27", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s25-1.jpg"}], "notes": "Source: Class Book page 27 (PDF page 28), Fluency Time 1 · Project, exercise 2."},
{"id": "s26", "type": "deck", "src": "deck slide 26", "slide": 26, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Fluency Time 1 · Project", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Exercise 3", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.27", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [{"file": "deck/fu4s7/s26-1.jpg"}], "notes": "Source: Class Book page 27 (PDF page 28), Fluency Time 1 · Project, exercise 3."},
{"id": "s27", "type": "deck", "src": "deck slide 27", "slide": 27, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Fluency Time 1 · Project", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Role-Play", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Spin and Ask", "b": true, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "How to play", "b": true, "i": false}], "size": 17.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "Let’s spin the wheel! What’s this in English?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "2", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "1", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Work in pairs with your word wheel.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B:  ", "b": true, "i": false}, {"t": "It’s a table.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A spins the wheel and asks about the picture.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "Speak more slowly, please.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "3", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "B answers, and spells the word slowly if asked.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "B:  ", "b": true, "i": false}, {"t": "It’s a t‑a‑b‑l‑e.", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A:  ", "b": true, "i": false}, {"t": "Thank you!", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "4", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Swap roles after three spins.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Useful language", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Let’s spin the wheel!", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "What’s this in English?", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "It’s a …", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Speak more slowly, please.", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Can you spell it, please?", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.27", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [], "notes": "Role-play for Fluency Time 1 · Project (Class Book p.27). Model the dialogue with a confident pupil first, then pairs practise and perform."},
{"id": "s28", "type": "deck", "src": "deck slide 28", "slide": 28, "of": 28, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Fluency Time 1 · Project", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Game", "b": true, "i": false}], "size": 18.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Word Wheel Challenge", "b": true, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Example", "b": true, "i": false}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "How to play", "b": true, "i": false}], "size": 17.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Group:  ", "b": true, "i": false}, {"t": "What’s this in English?", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "2", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "1", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Groups put their word wheels in the middle.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "A pupil spins a wheel and the group asks “What’s this in English?”", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Pupil:  ", "b": true, "i": false}, {"t": "It’s a CD player. C‑D … p‑l‑a‑y‑e‑r!", "b": false, "i": true}], "size": 16.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "4", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "3", "b": true, "i": false}], "size": 14.67, "hangs": false}, {"runs": [{"t": "Say the word = 1 point. Spell it = 1 more point.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "The group with the most points after 10 spins wins.", "b": false, "i": false}], "size": 15.33, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Useful language", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "table", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "chair", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "computer", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "board", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "peg", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "pencil case", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "CD player", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "poster", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "cupboard", "b": true, "i": false}], "size": 14.67, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Family and Friends 2 · Class Book p.27", "b": false, "i": false}], "size": 10.67, "hangs": false}]}], "pics": [], "notes": "Game for Fluency Time 1 · Project (Class Book p.27)."}
];

/* ---------- PRACTICE ---------- */
window.PRACTICE = {"pass": 0.7, "draw": 15, "gIntro": {"en": "Grammar questions", "ar": "أسئلة القواعد"}, "gBody": {"en": "Every item here asks about this session only: a and an, this and these, has got and have got, and can.", "ar": "كل سؤال هنا عن هذه الجلسة فقط: a وan، وthis وthese، وhas got وhave got، وcan."}, "vIntro": {"en": "Word questions", "ar": "أسئلة الكلمات"}, "vBody": {"en": "Every item here asks about the toys of this session and the five vowel sounds.", "ar": "كل سؤال هنا عن ألعاب هذه الجلسة وأصوات الحروف الخمسة."}, "grammarIds": ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8"], "vocabIds": ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8"], "bank": [{"id": "g1", "kind": "mc", "ctx": "One toy", "q": "This is ___ bike.", "o": ["a", "an", "the two", "some"], "a": 0, "why": "Bike starts with a consonant sound, so it takes a.", "ar": "bike تبدأ بصوت ساكن، فتأخذ a."}, {"id": "g2", "kind": "mc", "ctx": "One toy", "q": "This is ___ orange scooter.", "o": ["an", "a", "some", "two"], "a": 0, "why": "Orange starts with a vowel sound, so it takes an.", "ar": "orange تبدأ بصوت متحرك، فتأخذ an."}, {"id": "g3", "kind": "mc", "ctx": "Two things", "q": "___ are my brother's skates.", "o": ["These", "This", "It", "That"], "a": 0, "why": "Skates is plural and near, so it is These.", "ar": "skates جمع وقريب، فنستخدم These."}, {"id": "g4", "kind": "mc", "ctx": "One thing", "q": "___ is my new scooter.", "o": ["This", "These", "They", "Those"], "a": 0, "why": "One thing near you takes This.", "ar": "شيء واحد قريب يأخذ This."}, {"id": "g5", "kind": "mc", "ctx": "What it has", "q": "It ___ got big wheels.", "o": ["has", "have", "is", "are"], "a": 0, "why": "With it the verb is has: \"It has got big wheels.\"", "ar": "مع it نستخدم has."}, {"id": "g6", "kind": "mc", "ctx": "What they have", "q": "They ___ got two swings.", "o": ["have", "has", "is", "are"], "a": 0, "why": "With they the verb is have: \"They have got two swings.\"", "ar": "مع they نستخدم have."}, {"id": "g7", "kind": "mc", "ctx": "About you", "q": "I can't ___ this bike. It's very big.", "o": ["ride", "rides", "riding", "to ride"], "a": 0, "why": "After can't the verb has no ending: \"I can't ride this bike.\"", "ar": "بعد can't الفعل بلا إضافة."}, {"id": "g8", "kind": "mc", "ctx": "Asking", "q": "Can you spell it, ___?", "o": ["please", "thank you", "sorry", "yes"], "a": 0, "why": "The classroom question is \"Can you spell it, please?\"", "ar": "السؤال \"Can you spell it, please?\""}, {"id": "v1", "kind": "mc", "ctx": "Which toy?", "q": "It has two wheels and you ride it.", "o": ["a bike", "a scooter", "skates", "a swing"], "a": 0, "why": "A bike has two wheels.", "ar": "الدراجة بعجلتين."}, {"id": "v2", "kind": "mc", "ctx": "Which toy?", "q": "It has two small wheels and you push with your foot.", "o": ["a scooter", "a bike", "a swing", "skates"], "a": 0, "why": "A scooter: you push with your foot.", "ar": "الـ scooter تدفعها بقدمك."}, {"id": "v3", "kind": "mc", "ctx": "Which toy?", "q": "You wear these on your feet and roll.", "o": ["skates", "a swing", "a bike", "a scooter"], "a": 0, "why": "Skates go on your feet.", "ar": "الـ skates تُلبس في القدم."}, {"id": "v4", "kind": "mc", "ctx": "Which toy?", "q": "Two children can play on it in the garden.", "o": ["a swing", "a bike", "skates", "a scooter"], "a": 0, "why": "The advert says two children can play together on the swing.", "ar": "الإعلان يقول إن طفلين يمكن أن يلعبا على الـ swing."}, {"id": "v5", "kind": "mc", "ctx": "The five vowels", "q": "Which word has the sound /a/ as in cat?", "o": ["van", "peg", "bin", "dog"], "a": 0, "why": "Van has the short /a/.", "ar": "van بها /a/ قصيرة."}, {"id": "v6", "kind": "mc", "ctx": "The five vowels", "q": "Which word has the sound /e/ as in bed?", "o": ["peg", "van", "fig", "bus"], "a": 0, "why": "Peg has the short /e/.", "ar": "peg بها /e/ قصيرة."}, {"id": "v7", "kind": "mc", "ctx": "The five vowels", "q": "Which word has the sound /i/ as in fig?", "o": ["bin", "bed", "mop", "jug"], "a": 0, "why": "Bin has the short /i/.", "ar": "bin بها /i/ قصيرة."}, {"id": "v8", "kind": "mc", "ctx": "The five vowels", "q": "Which word has the sound /o/ as in dog?", "o": ["mop", "bus", "peg", "fig"], "a": 0, "why": "Mop has the short /o/.", "ar": "mop بها /o/ قصيرة."}]};

/* ---------- LISTENING: listen and number ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: the lost skateboard",
  "ar": "استماع: السكاتبورد الضايع"
 },
 "lead": {
  "en": "A platform recording, made for this session: two children look for a lost skateboard and then ask about a word and its spelling. It uses in front of, behind, next to, between, a and an, and the classroom question What's this in English?, and it is not the book's recording.",
  "ar": "تسجيل من المنصة، معمول للجلسة دي: طفلين بيدوروا على سكاتبورد ضايع وبعدين بيسألوا عن كلمة وتهجئتها. بيستخدم in front of وbehind وnext to وbetween وa وan وسؤال الفصل What's this in English? وده مش تسجيل الكتاب."
 },
 "audio": "fu4s7-listen.mp3",
 "tts": true,
 "intro": {
  "en": "The lost skateboard",
  "ar": "السكاتبورد الضايع"
 },
 "dlg": {
  "audio": "fu4s7-listen.mp3",
  "tts": true,
  "lines": [
   {
    "id": "l1",
    "who": "Girl",
    "text": "Where's my skateboard? It's not in front of the table."
   },
   {
    "id": "l2",
    "who": "Boy",
    "text": "Is it behind the door?"
   },
   {
    "id": "l3",
    "who": "Girl",
    "text": "No, it isn't. The ball is there, next to the skates."
   },
   {
    "id": "l4",
    "who": "Boy",
    "text": "Look, it's between the box and the bike."
   },
   {
    "id": "l5",
    "who": "Girl",
    "text": "Yes! Thank you. What's this in English?"
   },
   {
    "id": "l6",
    "who": "Boy",
    "text": "It's a swing. A swing, s-w-i-n-g."
   },
   {
    "id": "l7",
    "who": "Girl",
    "text": "Sorry? Speak more slowly, please."
   },
   {
    "id": "l8",
    "who": "Boy",
    "text": "S ... w ... i ... n ... g. Swing. And the middle sound is i, like in fig."
   },
   {
    "id": "l9",
    "who": "Girl",
    "text": "I can spell it now. S-w-i-n-g."
   }
  ]
 },
 "note": {
  "en": "The recording is one continuous track with short pauses between the turns, so the whole conversation plays from the recording and a single line is spoken by the device voice.",
  "ar": "التسجيل مقطع واحد فيه وقفات قصيرة بين السطور، فالمحادثة كلها بتشتغل من التسجيل والسطر الواحد بيتقال بصوت الجهاز."
 },
 "qs": [
  {
   "id": "l1q",
   "q": "Where is the skateboard not?",
   "o": [
    "In front of the table",
    "Between the box and the bike",
    "Next to the skates",
    "Behind the door"
   ],
   "a": 0,
   "why": {
    "en": "The girl says \"It's not in front of the table.\"",
    "ar": "The girl says \"It's not in front of the table.\""
   }
  },
  {
   "id": "l2q",
   "q": "Where is the ball?",
   "o": [
    "Next to the skates",
    "In front of the table",
    "Between the box and the bike",
    "Behind the door"
   ],
   "a": 0,
   "why": {
    "en": "The girl says \"The ball is there, next to the skates.\"",
    "ar": "The girl says \"The ball is there, next to the skates.\""
   }
  },
  {
   "id": "l3q",
   "q": "Where is the skateboard?",
   "o": [
    "Between the box and the bike",
    "Behind the door",
    "In front of the table",
    "On the table"
   ],
   "a": 0,
   "why": {
    "en": "The boy says \"Look, it's between the box and the bike.\"",
    "ar": "The boy says \"Look, it's between the box and the bike.\""
   }
  },
  {
   "id": "l4q",
   "q": "Which word does the girl ask about?",
   "o": [
    "Swing",
    "Skateboard",
    "Skates",
    "Fig"
   ],
   "a": 0,
   "why": {
    "en": "The boy answers \"It's a swing.\"",
    "ar": "The boy answers \"It's a swing.\""
   }
  },
  {
   "id": "l5q",
   "q": "How does the boy spell it?",
   "o": [
    "s-w-i-n-g",
    "s-w-e-n-g",
    "s-w-i-g-n",
    "s-i-w-n-g"
   ],
   "a": 0,
   "why": {
    "en": "He spells it \"S ... w ... i ... n ... g.\"",
    "ar": "He spells it \"S ... w ... i ... n ... g.\""
   }
  },
  {
   "id": "l6q",
   "q": "Which middle sound is in swing?",
   "o": [
    "i, like in fig",
    "a, like in van",
    "o, like in dog",
    "u, like in bus"
   ],
   "a": 0,
   "why": {
    "en": "He says \"the middle sound is i, like in fig.\"",
    "ar": "He says \"the middle sound is i, like in fig.\""
   }
  }
 ]
};

/* ---------- READING: the toys page, questions from the recording's own words ---------- */
window.READING = {
 "title": {
  "en": "A present for Mum",
  "ar": "هدية لماما"
 },
 "pass": 0.6,
 "text": [
  "It is Mum's birthday. The children have got a present.",
  "\"Where's the card?\" asks Ben. \"It's next to the box,\" says Anna.",
  "\"Where's the box?\" \"It's behind the chair, in front of the window.\"",
  "\"What's this in English?\" asks Ben. \"It's a jug. J-u-g.\"",
  "\"And this?\" \"A fig. F-i-g. The middle sound is i.\"",
  "They give Mum an apple, a fig and the jug. \"Can you spell jug?\" she asks. \"J-u-g!\" they say."
 ],
 "note": {
  "en": "Six questions about the passage. Every answer is in it.",
  "ar": "ست أسئلة عن النص. كل إجابة موجودة فيه."
 },
 "qs": [
  {
   "id": "r1",
   "q": "What have the children got?",
   "o": [
    "A present",
    "A bike",
    "A mop",
    "A cat"
   ],
   "a": 0,
   "why": {
    "en": "The passage says they have got a present.",
    "ar": "The passage says they have got a present."
   }
  },
  {
   "id": "r2",
   "q": "Where is the card?",
   "o": [
    "Next to the box",
    "Behind the chair",
    "In front of the window",
    "On the bed"
   ],
   "a": 0,
   "why": {
    "en": "Anna says \"It's next to the box.\"",
    "ar": "Anna says \"It's next to the box.\""
   }
  },
  {
   "id": "r3",
   "q": "Where is the box?",
   "o": [
    "Behind the chair, in front of the window",
    "Next to the card",
    "On the table",
    "Between the chairs"
   ],
   "a": 0,
   "why": {
    "en": "Anna says \"It's behind the chair, in front of the window.\"",
    "ar": "Anna says \"It's behind the chair, in front of the window.\""
   }
  },
  {
   "id": "r4",
   "q": "What is the jug spelled with?",
   "o": [
    "J-u-g",
    "J-u-g-e",
    "G-u-j",
    "J-a-g"
   ],
   "a": 0,
   "why": {
    "en": "Ben says \"J-u-g.\"",
    "ar": "Ben says \"J-u-g.\""
   }
  },
  {
   "id": "r5",
   "q": "What is the middle sound in fig?",
   "o": [
    "i",
    "a",
    "u",
    "o"
   ],
   "a": 0,
   "why": {
    "en": "Anna says \"The middle sound is i.\"",
    "ar": "Anna says \"The middle sound is i.\""
   }
  },
  {
   "id": "r6",
   "q": "What does Mum get?",
   "o": [
    "An apple, a fig and the jug",
    "A fig and a mop",
    "An apple and a box",
    "A jug and a card"
   ],
   "a": 0,
   "why": {
    "en": "They give her an apple, a fig and the jug.",
    "ar": "They give her an apple, a fig and the jug."
   }
  }
 ]
};

/* ---------- WRITING ---------- */
window.WRITING = {"sentences": 5, "minWords": 25, "needPhrases": 3, "prompt": {"en": "Write five sentences about your favourite toy.", "ar": "اكتب خمس جمل عن لعبتك المفضلة."}, "help": [{"en": "Say what it is: This is my bike.", "ar": "قُل ما هي: This is my bike."}, {"en": "Say what it has got: It has got two wheels.", "ar": "قُل ماذا بها: It has got two wheels."}, {"en": "Say what you can do: I can ride it in the park.", "ar": "قُل ماذا تستطيع: I can ride it in the park."}], "starters": ["This is my ...", "It has got ...", "It is ...", "I can ...", "I can't ..."], "phrases": ["bike", "scooter", "skates", "swing", "wheels", "big", "small", "red", "blue", "green", "park", "garden", "can", "has got"], "model": ["This is my bike.", "It has got two big wheels.", "It is red and black.", "I can ride it in the park.", "I can't ride it in the house."]};

/* ---------- SPEAKING ---------- */
window.SPEAKING = {"minSeconds": 8, "fastSeconds": 4, "qs": [{"en": "What is your favourite toy? Say what it is and what it has got.", "ar": "ما لعبتك المفضلة؟ قُل ما هي وماذا بها."}, {"en": "Can you ride a bike or a scooter? Say what you can do.", "ar": "هل تستطيع ركوب دراجة أو سكوتر؟"}, {"en": "Ask your teacher how to spell a word.", "ar": "اسأل معلمك كيف يتهجى كلمة."}, {"en": "Say the five vowel sounds and one word for each.", "ar": "قُل أصوات الحروف الخمسة وكلمة لكل صوت."}], "tips": [{"en": "Use has got and can in your answers.", "ar": "استخدم has got وcan في إجاباتك."}, {"en": "Say a whole sentence, not one word.", "ar": "قُل جملة كاملة."}, {"en": "Take your time. Nothing here is timed.", "ar": "خُذ وقتك."}]};

/* ---------- SHADOWING: the phonics chant ---------- */
window.SHADOW = {
 "audio": "fu4s7-listen.mp3",
 "minTakes": 1,
 "note": {
  "en": "Our own conversation, shadowed as one take from start to finish while it plays. The slow version is the same conversation at three quarters speed with the pitch kept.",
  "ar": "محادثتنا، تتظلل مرة واحدة من الأول للآخر وهي شغالة. النسخة البطيئة نفس المحادثة بسرعة تلات ترباع مع الحفاظ على النبرة."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Conversation",
   "slow": "fu4s7-listen-slow.mp3",
   "start": 0,
   "end": 56.16,
   "text": "The whole conversation, from the first turn to the last.",
   "ar": "المحادثة كلها، من أول دور لآخر دور.",
   "tip": {
    "en": "Play the slow version first, then shadow the natural one.",
    "ar": "شغّل النسخة البطيئة الأول، وبعدين ظلّل الطبيعية."
   }
  }
 ]
};

/* ---------- PREPARATION: a review, because FU4 ends here ---------- */
window.PREP = {"next": 7, "title": {"en": "Review: everything in Unit 3", "ar": "مراجعة: كل الوحدة الثالثة"}, "vocab": [{"en": "bike", "ar": "دراجة", "audio": "prep-fu4s7-w01.mp3"}, {"en": "scooter", "ar": "سكوتر", "audio": "prep-fu4s7-w02.mp3"}, {"en": "skates", "ar": "حذاء تزحلق", "audio": "prep-fu4s7-w03.mp3"}, {"en": "swing", "ar": "أرجوحة", "audio": "prep-fu4s7-w04.mp3"}, {"en": "cupboard", "ar": "خزانة", "audio": "prep-fu4s7-w05.mp3"}], "wordsAudio": true, "errorNote": {"en": "Every word plays: the five toys words, recorded in the level's casting.", "ar": "كل الكلمات تعمل بصوت المستوى."}, "quiz": [{"id": "q1", "q": "Which word has the short /u/ sound?", "o": ["bus", "bed", "bin", "mop"], "a": 0, "why": "Bus: b-u-s."}, {"id": "q2", "q": "Which is right?", "o": ["an orange bike", "a orange bike", "an bike", "a an bike"], "a": 0, "why": "Orange starts with a vowel sound, so an."}, {"id": "q3", "q": "Which is right?", "o": ["They have got two swings", "They has got two swings", "They is got two swings", "They have two got swings"], "a": 0, "why": "With they the verb is have."}, {"id": "q4", "q": "Which is right?", "o": ["Can you spell it, please?", "Can you spell it, thanks?", "Spell it you can?", "You can spell it?"], "a": 0, "why": "That is the classroom question in the deck."}], "pass": 0.7, "readingTitle": {"en": "The words you will hear", "ar": "الكلمات التي ستسمعها"}, "marks": [{"en": "bike", "ar": "دراجة"}, {"en": "scooter", "ar": "سكوتر"}, {"en": "skates", "ar": "حذاء تزحلق"}, {"en": "swing", "ar": "أرجوحة"}, {"en": "cupboard", "ar": "خزانة"}], "readQ": {"en": "Say each word and one thing you can do with it.", "ar": "قُل كل كلمة وشيئًا واحدًا تفعله بها."}, "dialogue": [{"who": "Shop assistant", "text": "Can I help you?", "audio": "prep-fu4s6-s01.mp3"}, {"who": "Child", "text": "Yes, please. How much is this bike?", "audio": "prep-fu4s7-s02.mp3"}, {"who": "Shop assistant", "text": "It's twenty pounds. It has got big wheels.", "audio": "prep-fu4s7-s03.mp3"}, {"who": "Child", "text": "Can I have the red one, please?", "audio": "prep-fu4s7-s04.mp3"}], "dialoguePending": false, "task": {"en": "Before next time: read the toys page once aloud, and be ready to say which toy you would like.", "ar": "قبل المرة القادمة: اقرأ صفحة الألعاب مرة بصوت عالٍ."}};

/* ---------- THE STORY: the slot, ready and empty ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: []
};
