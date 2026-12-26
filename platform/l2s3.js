/* Level 2, Session 3. The content file for one session, fetched when a student opens it.
 Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l2s3';
window.SESSION_LEVEL = 2;
window.SESSION_N = 3;
/* English Land, Level 2, Session 3. Content module.
 src: "session" = from Level2 - Session3.file, "session-t" = transcribed from a picture,
 "auth" = written for this session, not. */
window.COURSE = {
 student: { name: 'Omar' },
 cefr: ['A1', 'A2', 'B1', 'B2'],
 bands: [
 { band: 'A1', levels: [1, 2, 3, 4], now: 2 },
 { band: 'A2', levels: [5, 6, 7, 8] },
 { band: 'B1', levels: [9, 10, 11, 12], sixMonth: true },
 { band: 'B2', levels: [13, 14, 15, 16], goal: true }
 ],
 levelNow: 2,
 session: {
 n: 3,
 title: { en: 'After class: what people usually do', ar: 'بعد الحصة: ماذا يفعل الناس عادة' },
 unit: { en: 'Lesson 3: Do you go straight home?', ar: 'الدرس 3: هل تعود مباشرة إلى البيت؟' }
 },
 sessions: [
 { n: 1, title: { en: 'Free time: going out', ar: 'وقت الفراغ: الخروج' }, src: 'session' },
 { n: 2, title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' }, src: 'session' },
 { n: 3, title: { en: 'After class: what people usually do', ar: 'بعد الحصة: ماذا يفعل الناس عادة' }, src: 'session' },
 { n: 4, title: { en: 'Session 4', ar: 'الجلسة 4' } },
 { n: 5, title: { en: 'Session 5', ar: 'الجلسة 5' } },
 { n: 6, title: { en: 'Session 6', ar: 'الجلسة 6' } },
 { n: 7, title: { en: 'Session 7', ar: 'الجلسة 7' } }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. STUDY (the lecture) ---------- */
window.STUDY = [
{"id": "s01", "type": "deck", "src": "deck slide 1", "slide": 1, "of": 16, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Welcome to ", "b": false, "i": false}, {"t": "english", "b": false, "i": false}], "size": null, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "session", "b": false, "i": false}, {"t": "3", "b": false, "i": false}], "size": null, "hangs": false}]}], "pics": [], "notes": ""},
{"id": "s02", "type": "deck", "src": "deck slide 2", "slide": 2, "of": 16, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Tell a partner about your ", "b": false, "i": false}, {"t": "day. ", "b": false, "i": false}, {"t": "How was it? What did you do?", "b": false, "i": false}], "size": 20.0, "hangs": false}, {"runs": [{"t": "Tell the class what your partner told you about their ", "b": false, "i": false}, {"t": "day.", "b": false, "i": false}], "size": 20.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Hello, Guys. Let’s warm up ", "b": false, "i": false}], "size": null, "hangs": false}]}], "pics": [], "notes": ""},
{"id": "s03", "type": "deck", "src": "deck slide 3", "slide": 3, "of": 16, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "\tTV shows ", "b": false, "i": false}], "size": 36.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Presentation time!", "b": false, "i": false}], "size": null, "hangs": false}]}], "pics": [], "notes": ""},
{"id": "s04", "type": "deck", "src": "deck slide 4", "slide": 4, "of": 16, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "In pairs, think of six things that people can do after class or work.", "b": false, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Lead-in ", "b": false, "i": false}], "size": null, "hangs": false}]}], "pics": [], "notes": ""},
{"id": "s05", "type": "deck", "src": "deck slide 5", "slide": 5, "of": 16, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "1- How many people are there? ", "b": false, "i": false}], "size": 32.0, "hangs": false}, {"runs": [{"t": "2- Where are they? ", "b": false, "i": false}], "size": 32.0, "hangs": false}, {"runs": [{"t": "3- What’s the relationship between them?", "b": false, "i": false}], "size": 32.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Listening.. Listen to the conversation;", "b": false, "i": false}], "size": null, "hangs": false}]}], "pics": [], "notes": ""},
{"id": "s06", "type": "deck", "src": "deck slide 6", "slide": 6, "of": 16, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "1- What does Gabby usually do after class?  What does she sometimes do?", "b": false, "i": false}], "size": 18.0, "hangs": false}, {"runs": [{"t": "2- Who does she go with?", "b": false, "i": false}], "size": 18.0, "hangs": false}, {"runs": [{"t": "3- What is Fabio’s?", "b": false, "i": false}], "size": 18.0, "hangs": false}, {"runs": [{"t": "4- Where does Stan work? What does he do for a living?", "b": false, "i": false}], "size": 18.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Listen again and answer the questions;", "b": false, "i": false}], "size": null, "hangs": false}]}], "pics": [], "notes": ""},
{"id": "s07", "type": "deck", "src": "deck slide 7", "slide": 7, "of": 16, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Listen and practice!                  ", "b": false, "i": false}, {"t": "(Shadowing) ", "b": true, "i": false}], "size": null, "hangs": false}]}], "pics": [{"file": "deck/l2s3/s07-1.png"}], "notes": ""},
{"id": "s08", "type": "deck", "src": "deck slide 8", "slide": 8, "of": 16, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "d", "b": true, "i": false}], "size": null, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "g", "b": true, "i": false}], "size": null, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "e", "b": true, "i": false}], "size": null, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "b", "b": true, "i": false}], "size": null, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "a", "b": true, "i": false}], "size": null, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "h", "b": true, "i": false}], "size": null, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "c", "b": true, "i": false}], "size": null, "hangs": false}]}], "pics": [{"file": "deck/l2s3/s08-1.png"}], "notes": ""},
{"id": "s09", "type": "deck", "src": "deck slide 9", "slide": 9, "of": 16, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "1- What do you do for lunch? Do you take a short break?", "b": false, "i": false}], "size": 18.0, "hangs": false}, {"runs": [{"t": "2- What do you do after class? I mean, do you have a job in the evening? ", "b": false, "i": false}], "size": 18.0, "hangs": false}, {"runs": [{"t": "3- How often do you go shopping? I mean, do you go every weekend?", "b": false, "i": false}], "size": 18.0, "hangs": false}, {"runs": [{"t": "4- Do you go to the gym in the mornings? I mean, do you exercise before class?", "b": false, "i": false}], "size": 18.0, "hangs": false}, {"runs": [{"t": "5- Who do you hang out with from work? I mean, do you have friends from work?", "b": false, "i": false}], "size": 18.0, "hangs": false}, {"runs": [{"t": "6- How ", "b": false, "i": false}, {"t": "do ", "b": false, "i": false}, {"t": "you usually get home after work? Do you take the subway or bus?", "b": false, "i": false}], "size": 18.0, "hangs": false}, {"runs": [{"t": "7- What’s your favorite restaurant? Do you have a favorite? ", "b": false, "i": false}], "size": 18.0, "hangs": false}, {"runs": [{"t": "8- Do you ever feel tired after class? I mean, do you need coffee?", "b": false, "i": false}], "size": 18.0, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "Discuss the questions with a partner!", "b": false, "i": false}], "size": null, "hangs": false}]}], "pics": [], "notes": ""},
{"id": "s10", "type": "deck", "src": "deck slide 10", "slide": 10, "of": 16, "blocks": [], "pics": [{"file": "deck/l2s3/s10-1.png"}, {"file": "deck/l2s3/s10-2.png"}], "notes": ""},
{"id": "s11", "type": "deck", "src": "deck slide 11", "slide": 11, "of": 16, "blocks": [], "pics": [{"file": "deck/l2s3/s11-1.png"}], "notes": ""},
{"id": "s12", "type": "deck", "src": "deck slide 12", "slide": 12, "of": 16, "blocks": [], "pics": [{"file": "deck/l2s3/s12-1.png"}], "notes": ""},
{"id": "s13", "type": "deck", "src": "deck slide 13", "slide": 13, "of": 16, "blocks": [], "pics": [{"file": "deck/l2s3/s13-1.png"}], "notes": ""},
{"id": "s14", "type": "deck", "src": "deck slide 14", "slide": 14, "of": 16, "blocks": [], "pics": [{"file": "deck/l2s3/s14-1.png"}, {"file": "deck/l2s3/s14-2.png"}], "notes": ""},
{"id": "s15", "type": "deck", "src": "deck slide 15", "slide": 15, "of": 16, "blocks": [], "pics": [{"file": "deck/l2s3/s15-1.png"}], "notes": ""},
{"id": "s16", "type": "deck", "src": "deck slide 16", "slide": 16, "of": 16, "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "tASKS", "b": false, "i": false}], "size": null, "hangs": false}]}, {"kind": "text", "paras": [{"runs": [{"t": "1- WORKBOOK PAGES 44 – 45 – 46 – 47 – 48 -49", "b": false, "i": false}], "size": null, "hangs": false}, {"runs": [{"t": "2- Shadowing task", "b": false, "i": false}], "size": null, "hangs": false}, {"runs": [{"t": "3- Watch this grammar lesson ", "b": false, "i": false}, {"t": "https://www.youtube.com/watch?v=R0j9KiW_uBo", "b": false, "i": false}, {"t": " ", "b": false, "i": false}], "size": null, "hangs": false}]}], "pics": [], "notes": ""}
];

/* ---------- 2. PRACTICE BANK ---------- */
/* the correct answer must not always be the first option: every item is mixed from its own id,
   so the same id always gives the same order and the answer index moves with its option. */
const mix = (id, o, a) => {
  let h = 2166136261;
  const k = String(id);
  for (let i = 0; i < k.length; i++) { h ^= k.charCodeAt(i); h = Math.imul(h, 16777619); }
  let s = h >>> 0 || 1;
  const rnd = () => { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  const p = o.map((_, i) => i);
  for (let i = p.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = p[i]; p[i] = p[j]; p[j] = t; }
  return { o: p.map((i) => o[i]), a: p.indexOf(a) };
};
const mc = (id, ctx, q, o, a, why, ar) => { const m = mix(id, o, a); return ({ id, kind: 'mc', ctx, q, o: m.o, a: m.a, why, ar }); };
const fl = (id, ctx, q, acc, why, ar) => ({ id, kind: 'fill', ctx, q, acc, why, ar });
window.PRACTICE = {
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: "Grammar only: questions about a routine with do and does, the question words, the third person, and the softer follow-up question.", ar: "قواعد بس: أسئلة عن الروتين بـ do و does، وأدوات السؤال، والشخص التالت، والسؤال التاني الألطف." },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: "Words only: the restaurant and work words, cheap, expensive, service, the waiter, and the jobs the recording names.", ar: "كلمات بس: كلمات المطعم والشغل، cheap و expensive و service و waiter، والوظايف اللي التسجيل بيسميها." },
 pass: 0.7, draw: 15,
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 mc('g1', 'After class', '___ do you do after class? "I usually go home."', ['What', 'Where', 'When', 'Who'], 0,
 'The answer describes an activity, so the question word is What.', 'الإجابة تصف نشاطاً، فكلمة السؤال هي What.'),
 mc('g2', 'Two ways', 'Which is the softer second question?', ['I mean, do you go somewhere nice?', 'Where you go?', 'You go somewhere nice?', 'Do you go somewhere nice you?'], 0,
 'The second question starts with "I mean," and keeps the question word order.', 'السؤال الثاني يبدأ بـ I mean ويحافظ على ترتيب السؤال.'),
 mc('g3', 'Question form', 'Where ___ she work?', ['does', 'do', 'is', 'are'], 0,
 'She is one person, so we use does, and the verb stays work.', 'she شخص واحد، لذلك نستخدم does، والفعل يبقى work.'),
 mc('g4', 'Question form', 'How often ___ you go shopping?', ['do', 'does', 'are', 'is'], 0,
 'You takes do.', 'مع you نستخدم do.'),
 mc('g5', 'Question words', '___ do you hang out with? "With my friends from work."', ['Who', 'Where', 'When', 'How often'], 0,
 'The answer is a person, so the question word is Who. With stays at the end.', 'الإجابة شخص، فكلمة السؤال Who، وwith تبقى في الآخر.'),
 mc('g6', 'Question words', '___ does it take you to get home? "About thirty minutes."', ['How long', 'How many', 'How often', 'How much'], 0,
 'The answer is a length of time, so How long.', 'الإجابة مدة زمنية، فالسؤال How long.'),
 mc('g7', 'Jobs', 'What do you do ___ a living?', ['for', 'to', 'at', 'with'], 0,
 'The fixed phrase is "for a living".', 'التعبير الثابت هو for a living.'),
 mc('g8', 'Short answers', 'Do you have a favorite restaurant?', ['Yes, I do.', 'Yes, I have.', 'Yes, I am.', 'Yes, I does.'], 0,
 'The question uses do, so the short answer uses do.', 'السؤال يستخدم do، فالإجابة القصيرة تستخدم do.'),
 mc('g9', 'Follow-up', 'Do you go to the gym? I mean, do you ___ before class?', ['exercise', 'exercises', 'exercising', 'exercised'], 0,
 'After do the verb has no ending: do you exercise.', 'بعد do لا يأخذ الفعل نهاية: do you exercise.'),
 mc('g10', 'Polite questions', 'Which question is clear but not too direct?', ['Do you have a job in the evening?', 'Why are you so tired?', 'How much money do you make?', 'Are you poor?'], 0,
 'A yes or no question about the evening is clear and gives the other person room. Questions about money are too direct.', 'سؤال نعم أو لا عن المساء واضح ويترك مساحة، أما الأسئلة عن المال فمباشرة جداً.'),
 mc('g11', 'Question form', 'How often ___ he get home after work?', ['does', 'do', 'is', 'are'], 0,
 'He is one person, so we use does, and get stays without -s.', 'he شخص واحد، فنستخدم does، وget تبقى بدون s.'),
 mc('g12', 'Meaning', '"I go straight home" means…', ['I go home and stop nowhere.', 'I go home very late.', 'I go to a friend\'s house.', 'I walk home slowly.'], 0,
 'Straight home means with no stops on the way.', 'straight home تعني بدون توقف في الطريق.'),
 mc('v1', 'Vocabulary', 'The food is good and it is ___. Only twenty pounds.', ['cheap', 'expensive', 'terrible', 'free'], 0,
 'A low price is cheap.', 'السعر المنخفض يعني cheap.'),
 mc('v2', 'Vocabulary', 'The food is good but the ___ is terrible. The waiter is very slow.', ['service', 'menu', 'price', 'kitchen'], 0,
 'Service is how the waiters work with you.', 'service هي طريقة تعامل الجرسونات معك.'),
 mc('v3', 'Vocabulary', 'He works in a restaurant. He is a ___.', ['server', 'teacher', 'driver', 'doctor'], 0,
 'A server takes the food to the tables.', 'server هو من يحمل الطعام إلى الطاولات.'),
 mc('v4', 'Vocabulary', 'I ___ out with my friends from work on Thursday.', ['hang', 'go', 'meet', 'take'], 0,
 'The fixed phrase is "hang out with".', 'التعبير الثابت هو hang out with.'),
 mc('v5', 'Vocabulary', 'I go to the ___ in the mornings to exercise.', ['gym', 'shop', 'bank', 'office'], 0,
 'The gym is the place for exercise.', 'gym هو مكان التمرين.'),
 mc('v6', 'Vocabulary', 'I take the ___ home. It is faster than the bus.', ['subway', 'taxi', 'plane', 'bike'], 0,
 'The subway is the underground train.', 'subway هو المترو.'),
 mc('v7', 'Vocabulary', 'Do you know Fabio\'s? It is a ___.', ['restaurant', 'school', 'gym', 'station'], 0,
 'Fabio\'s serves food: the food is good and the service is terrible, so it is a restaurant.', 'في فابيوز طعام وجودة خدمة، فهو مطعم.'),
 mc('v8', 'Vocabulary', 'I take a short ___ after class, then I study.', ['break', 'trip', 'walk', 'call'], 0,
 'A short break is a short rest.', 'break هي راحة قصيرة.'),
 fl('v9', 'Vocabulary', 'After class I go s___ home. I stop nowhere.', ['straight'], 'Straight home: with no stops.', 'straight home: بدون توقف.'),
 fl('v10', 'Vocabulary', 'The food is cheap but the s___ is terrible.', ['service'], 'Service: how the waiters work with you.', 'service: تعامل الجرسونات.'),
 fl('v11', 'Vocabulary', 'He is a s___ in a restaurant.', ['server'], 'A server works with the tables.', 'server يعمل مع الطاولات.'),
 fl('v12', 'Vocabulary', 'What do you do for a l___?', ['living'], 'For a living asks about your job.', 'for a living تسأل عن العمل.'),
 mc('v13', 'Vocabulary', 'Do you have a ___ restaurant? "Yes, Fabio\'s."', ['favorite', 'famous', 'funny', 'free'], 0,
 'Your favourite is the one you like best.', 'favorite هو الذي تحبه أكثر.'),
 mc('g13', 'Question words', '___ do you usually get home after work? "At about seven."', ['When', 'Where', 'Who', 'What'], 0,
 'The answer is a time, so the question word is When.', 'الإجابة وقت، فكلمة السؤال When.'),
 mc('g14', 'Two ways', 'Do you go to the gym in the mornings? I mean, do you ___ before class?', ['exercise', 'exercises', 'exercising', 'to exercise'], 0,
 'After do the verb has no ending.', 'بعد do لا نهاية للفعل.')
 ]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: Gabby and Stan",
  "ar": "الاستماع: جابي وستان"
 },
 "lead": {
  "en": "Gabby and Stan talk after class. Listen once for the five questions below, then listen again and read the conversation in the reading.",
  "ar": "تتحدث جابي وستان بعد الحصة. اسمع مرة واحدة للأسئلة الخمسة أدناه، ثم اسمع مرة أخرى واقرأ المحادثة في النص."
 },
 "src": {
  "en": "The recording and the questions are, pages 47 and 48.",
  "ar": "التسجيل والأسئلة من الجلسة صفحتي 47 و48."
 },
 "people": {
  "Gabby": {
   "en": "Gabby",
   "ar": "جابي"
  },
  "Stan": {
   "en": "Stan",
   "ar": "ستان"
  },
  "Interviewer": {
   "en": "Interviewer",
   "ar": "المحاور"
  }
 },
 "points": [
  {
   "id": "p1",
   "head": {
    "en": "Listen for the situation first",
    "ar": "اسمع الموقف أولاً"
   },
   "body": {
    "en": "You do not need every word. First answer: who is talking, and what are they talking about? Then read the conversation in the reading and check.",
    "ar": "لا تحتاج كل كلمة. أجب أولاً: من يتحدث، وعن ماذا؟ ثم اقرأ المحادثة في النص وتحقق."
   },
   "phrase": "So, what do you do after class?",
   "line": "l01",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s3-media1.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s3-media1.mp3"
   },
   "where": {
    "en": "\"what do you\" runs together as /wɒdʒə/, so it sounds like \"whaddaya do\".",
    "ar": "«what do you» بتتقال /wɒdʒə/، فبتسمعها زي whaddaya do."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Listen for the two ways of asking",
    "ar": "اسمع طريقتَي السؤال"
   },
   "body": {
    "en": "The second time, listen for Stan's second question: \"I mean, do you go somewhere nice?\" Notice how he asks the same idea twice, in two ways.",
    "ar": "في المرة الثانية اسمع سؤال ستان الثاني: I mean, do you go somewhere nice? لاحظ كيف يسأل الفكرة نفسها مرتين بطريقتين."
   },
   "phrase": "Oh, where do you go? I mean, do you go somewhere nice?",
   "line": "l04",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s3-media1.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s3-media1.mp3"
   },
   "where": {
    "en": "\"I mean\" is said quickly and low, and the second question is softer than the first.",
    "ar": "«I mean» بتتقال بسرعة وبصوت واطي، والسؤال التاني أهدى من الأول."
   }
  }
 ],
 "dlg": {
  "audio": "au-s3-media1.mp3",
  "lines": [
   {
    "id": "l01",
    "start": 0,
    "end": 2.16,
    "who": "Interviewer",
    "text": "So, what do you do after class?",
    "tip": {
     "en": "Two questions in one breath; the voice rises on each.",
     "ar": "سؤالان في نفس واحد، وارفع صوتك في نهاية كل سؤال."
    }
   },
   {
    "id": "l02",
    "start": 2.41,
    "end": 4.33,
    "who": "Interviewer",
    "text": "Do you go straight home?",
    "tip": {
     "en": "Stress straight. That is the word the answer turns on.",
     "ar": "شدّد على straight، فهي الكلمة التي تدور حولها الإجابة."
    }
   },
   {
    "id": "l03",
    "start": 4.58,
    "end": 8.9,
    "who": "Gabby",
    "text": "Well, usually. Sometimes I meet a friend for dinner.",
    "tip": {
     "en": "usually first, then sometimes. Both are frequency words and both stay clear.",
     "ar": "usually أولاً ثم sometimes. كلتاهما ظرف تكرار وكلتاهما واضحة."
    }
   },
   {
    "id": "l04",
    "start": 9.15,
    "end": 12.83,
    "who": "Interviewer",
    "text": "Oh, where do you go? I mean, do you go somewhere nice?",
    "tip": {
     "en": "I mean is a rephrase. Say it lower and faster than the question.",
     "ar": "I mean إعادة صياغة. قلّها أخفض وأسرع من السؤال."
    }
   },
   {
    "id": "l05",
    "start": 13.08,
    "end": 14.72,
    "who": "Interviewer",
    "text": "Do you know Fabio's?",
    "tip": {
     "en": "A name question. Stress Fabio's.",
     "ar": "سؤال عن اسم. شدّد على Fabio's."
    }
   },
   {
    "id": "l06",
    "start": 14.97,
    "end": 22.97,
    "who": "Gabby",
    "text": "It is okay. The food is good and it is cheap, but the service is terrible. Do you know it?",
    "tip": {
     "en": "The voice lifts on good and cheap, then drops hard on terrible.",
     "ar": "ارفع صوتك على good وcheap، ثم أنزله بقوة على terrible."
    }
   },
   {
    "id": "l07",
    "start": 23.22,
    "end": 26.3,
    "who": "Interviewer",
    "text": "Well, actually, I work there. I am a server.",
    "tip": {
     "en": "actually is the surprise. Slow down on it.",
     "ar": "actually هي المفاجأة. تمهّل عندها."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "people",
   "q": {
    "en": "How many people speak?",
    "ar": "كم شخصاً يتحدث؟"
   },
   "o": [
    "Three people",
    "One person"
   ,
    "Two people"],
   "a": 2,
   "why": {
    "en": "Two people speak: Stan and Gabby.",
    "ar": "شخصان يتحدثان: ستان وجابي."
   }
  },
  {
   "id": "q6",
   "item": "place",
   "q": {"en": "Where are they?", "ar": "أين هم؟"},
   "o": ["At Fabio's, a restaurant", "At a gym", "At a school"],
   "a": 0,
   "why": {"en": "The conversation is at Fabio's: Gabby says the food is good and the service is terrible, and the interviewer says he works there as a server.", "ar": "المحادثة في Fabio's: جابي بتقول الأكل حلو والخدمة سيئة، والمذيع بيقول إنه شغال هناك كجرسون."}
  },
  {
   "id": "q7",
   "item": "relationship",
   "q": {"en": "What is the relationship between the two people?", "ar": "إيه علاقة الشخصين ببعض؟"},
   "o": [ "Two colleagues", "A teacher and a student","An interviewer and a student"],
   "a": 2,
   "why": {"en": "One asks the questions about life after class and the other answers them: an interviewer and a student.", "ar": "واحد بيسأل عن الحياة بعد الحصة والتاني بيجاوب: مذيع وطالبة."}
  },
  {
   "id": "q2",
   "item": "usually",
   "q": {
    "en": "What does Gabby usually do after class?",
    "ar": "ماذا تفعل جابي عادة بعد الحصة؟"
   },
   "o": [
    "She goes shopping"
   ,
    "She goes to the gym",
    "She goes straight home"],
   "a": 2,
   "why": {
    "en": "She says \"Well, usually\", answering \"Do you go straight home?\".",
    "ar": "تقول Well, usually رداً على Do you go straight home?"
   }
  },
  {
   "id": "q3",
   "item": "sometimes",
   "q": {
    "en": "What does she sometimes do?",
    "ar": "وماذا تفعل أحياناً؟"
   },
   "o": [
    "She goes to the cinema"
   ,
    "She meets her teacher",
    "She meets a friend for dinner"],
   "a": 2,
   "why": {
    "en": "\"Sometimes I meet a friend for dinner.\"",
    "ar": "تقول Sometimes I meet a friend for dinner."
   }
  },
  {
   "id": "q4",
   "item": "place",
   "q": {
    "en": "What is Fabio's?",
    "ar": "ما هو فابيوز؟"
   },
   "o": [
    "A restaurant",
    "A gym",
    "A cinema"
   ],
   "a": 0,
   "why": {
    "en": "Gabby says the food is good and it is cheap, but the service is terrible, so Fabio's is a restaurant.",
    "ar": "تقول جابي إن الطعام جيد ورخيص لكن الخدمة سيئة، ففابيوز مطعم."
   }
  },
  {
   "id": "q5",
   "item": "job",
   "q": {
    "en": "Where does Stan work, and what does he do?",
    "ar": "أين يعمل ستان، وماذا يعمل؟"
   },
   "o": [
    "At a gym, as a trainer"
   ,
    "At Fabio's, as a server",
    "At a school, as a teacher"],
   "a": 1,
   "why": {
    "en": "\"Well, actually, I work there. I'm a server.\"",
    "ar": "يقول Well, actually, I work there. I'm a server."
   }
  }

 ]
};

/* ---------- 4. READING (written for this session) ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'Three evenings after work', ar: 'ثلاث أمسيات بعد العمل' },
 text: [
 'Nadia works in a bank. She finishes at four, and she usually goes straight home because she studies in the evening. Sometimes she meets a friend for dinner first, but only on Thursday, when the class is late. "I need a short break before I study," she says.',
 'Karim is a server in a small restaurant near the station. He starts at five, so he goes to the gym in the morning, before work. He hardly ever goes shopping, and he never goes to the cinema during the week. On Sunday he hangs out with friends from the restaurant.',
 'Samir works from home. He does not take the subway every day, only twice a week, when he goes to the office. He usually gets home at seven, and then he takes a short break and calls his sister. "I sometimes go shopping at night," he says. "The shops are quiet then."',
 'The three friends meet once a month. Nadia asks the questions, because she is not too direct: "Do you have a job in the evening? I mean, do you work late?" Karim laughs. "I work every evening," he says. "I am a server."'
 ],
 qs: [
 { id: 'r1', q: 'Why does Nadia usually go straight home?', o: [ 'She does not like restaurants.','She studies in the evening.', 'She works at night.', 'She has no friends near work.'], a: 1,
 why: { en: 'The text says she goes straight home because she studies in the evening.', ar: 'النص يقول إنها تعود مباشرة لأنها تدرس في المساء.' } },
 { id: 'r2', q: 'When does Nadia meet a friend for dinner?', o: [ 'On Saturday', 'On Sunday', 'Every evening','On Thursday'], a: 3,
 why: { en: 'She meets a friend only on Thursday, when the class is late.', ar: 'تقابل صديقاً يوم الخميس فقط، حين تتأخر الحصة.' } },
 { id: 'r3', q: 'What does Karim do before work?', o: [ 'He studies.', 'He goes shopping.','He goes to the gym.', 'He calls his sister.'], a: 2,
 why: { en: 'He starts at five, so he goes to the gym in the morning before work.', ar: 'يبدأ الخامسة، فيذهب إلى الجيم صباحاً قبل العمل.' } },
 { id: 'r4', q: 'How often does Samir take the subway?', o: [ 'Never', 'Every day', 'Once a month','Twice a week'], a: 3,
 why: { en: 'He takes the subway only twice a week, when he goes to the office.', ar: 'يأخذ المترو مرتين في الأسبوع فقط، حين يذهب إلى المكتب.' } },
 { id: 'r5', q: 'Why does Nadia ask the questions?', o: [ 'Because Samir is quiet.', 'Because she is a teacher.', 'Because Karim asks her to.','Because she is not too direct.'], a: 3,
 why: { en: 'The text says she asks the questions because she is not too direct.', ar: 'النص يقول إنها تسأل لأنها ليست مباشرة جداً.' } },
 { id: 'r6', q: 'What do the three friends do once a month?', o: ['They meet.', 'They go shopping.', 'They go to the gym.', 'They study together.'], a: 0,
 why: { en: 'The last paragraph says the three friends meet once a month.', ar: 'الفقرة الأخيرة تقول إن الأصدقاء الثلاثة يلتقون مرة كل شهر.' } }
 ],
 personal: {
 q: { en: 'Think about your evening after class or after work. What do you usually do, and what do you sometimes do? Write 3 or 4 sentences.', ar: 'فكّر في مسائك بعد الحصة أو بعد العمل. ماذا تفعل عادة، وماذا تفعل أحياناً؟ اكتب 3 أو 4 جمل.' },
 minWords: 25,
 model: 'After class I usually go straight home. I take a short break, and then I study for one hour. Sometimes I meet a friend for dinner near the school. I hardly ever go shopping during the week.'
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about what you do after class or after work.', ar: 'اكتب فقرة من ثماني جمل عن ما تفعله بعد الحصة أو بعد العمل.' },
 help: [
 { en: 'Say what you usually do first, then what you sometimes do.', ar: 'قل ما تفعله عادة أولاً، ثم ما تفعله أحياناً.' },
 { en: 'Use at least three of these: go straight home, meet a friend, hang out with, take a short break, go to the gym, go shopping.', ar: 'استخدم ثلاثة على الأقل من: go straight home وmeet a friend وhang out with وtake a short break وgo to the gym وgo shopping.' },
 { en: 'Finish with one question you can ask a friend about their evening.', ar: 'اختم بسؤال يمكن أن تسأله لصديق عن مسائه.' }
 ],
 starters: ['After class I usually …', 'Sometimes I …', 'I hardly ever …', 'I take a short break and then …', 'On Thursday I …'],
 phrases: ['go straight home', 'meet a friend', 'for dinner', 'hang out with', 'take a short break', 'go to the gym', 'go shopping', 'get home', 'take the subway', 'usually', 'sometimes', 'hardly ever', 'never', 'after class', 'after work'],
 model: [
 'After class I usually go straight home.',
 'I get home at about five o\'clock.',
 'I take a short break and I drink something.',
 'Then I study English for one hour.',
 'Sometimes I meet a friend for dinner near the school.',
 'On Thursday I hang out with friends from work.',
 'I hardly ever go shopping during the week, because the shops are full.',
 'Do you have a job in the evening? I mean, what do you do after class?'
 ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'What do you do after class? Do you go straight home?',
 use: ['After class I usually …', 'I go straight home because …'] },
 { id: 's2', q: 'What do you do for lunch? Do you take a short break?',
 use: ['For lunch I usually …', 'I take a short break and …'] },
 { id: 's3', q: 'How often do you go shopping? I mean, do you go every weekend?',
 use: ['I go shopping …', 'I hardly ever go because …'] },
 { id: 's4', q: 'Who do you hang out with? I mean, do you have friends from work or from class?',
 use: ['I hang out with …', 'I have friends from …'] },
 { id: 's5', q: 'How often do you get home after work? Do you take the subway or bus?',
 use: ['I get home at …', 'I take the …'] },
 { id: 's6', q: 'Do you ever feel tired after class? I mean, do you need coffee?',
 use: ['I sometimes feel tired because …', 'I need …'] }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'au-s3-media1.mp3',
 lines: [
 { id: 's01', slow: 'l2s3-s01-slow.wav', start: 0, end: 2.16, who: 'Interviewer', text: 'So, what do you do after class?',
 tip: { en: 'Two questions, voice up at each end.', ar: 'سؤالان، ارفع صوتك في نهاية كل واحد.' } },
 { id: 's02', slow: 'l2s3-s02-slow.wav', start: 2.41, end: 4.33, who: 'Interviewer', text: 'Do you go straight home?',
 tip: { en: 'Stress straight.', ar: 'شدّد على straight.' } },
 { id: 's03', slow: 'l2s3-s03-slow.wav', start: 4.58, end: 5.23, who: 'Gabby', text: 'Well, usually.',
 tip: { en: 'Well low, usually clear.', ar: 'Well منخفضة، وusually واضحة.' } },
 { id: 's04', slow: 'l2s3-s04-slow.wav', start: 6.11, end: 8.9, who: 'Gabby', text: 'Sometimes I meet a friend for dinner.',
 tip: { en: 'sometimes first, then the rest in one breath.', ar: 'sometimes أولاً ثم الباقي في نفس واحد.' } },
 { id: 's05', slow: 'l2s3-s05-slow.wav', start: 9.15, end: 10.89, who: 'Interviewer', text: 'Oh, where do you go?',
 tip: { en: 'Voice up on go.', ar: 'ارفع صوتك على go.' } },
 { id: 's06', slow: 'l2s3-s06-slow.wav', start: 10.89, end: 12.83, who: 'Interviewer', text: 'I mean, do you go somewhere nice?',
 tip: { en: 'Lower and faster than the question before.', ar: 'أخفض وأسرع من السؤال السابق.' } },
 { id: 's07', slow: 'l2s3-s07-slow.wav', start: 16.82, end: 20.72, who: 'Gabby', text: 'The food is good and it is cheap, but the service is terrible.',
 tip: { en: 'Lift on good and cheap, drop on terrible.', ar: 'ارفع على good وcheap، وأنزل على terrible.' } },
 { id: 's08', slow: 'l2s3-s08-slow.wav', who: 'Interviewer', text: 'Well, actually, I work there. I am a server.',
 tip: { en: 'Slow on actually, then flat on the last sentence.', ar: 'تمهّل عند actually، ثم بنبرة مسطحة في الجملة الأخيرة.' } }
 ],
 src: { en: 'Lines from the same recording you heard in Listening. A single line is spoken by the device voice because the recording has no pauses between the two speakers.', ar: 'سطور من نفس التسجيل الذي سمعته في الاستماع. السطر الواحد يُقرأ بصوت الجهاز لأن التسجيل لا يتخلله وقفات بين المتحدثين.' }
};

/* ---------- 8. PREPARATION FOR SESSION 4 ---------- */
window.PREP = {
 "next": 4,
 "vocab": [
  {
   "en": "I mean, …",
   "ar": "أعني، …",
   "pct": 100,
   "ex": "Do you go to the gym? I mean, do you exercise before class?",
   "src": "session-t"
  },
  {
   "en": "for a living",
   "ar": "لكسب العيش",
   "pct": 90,
   "ex": "What do you do for a living?",
   "src": "session-t"
  },
  {
   "en": "hang out with",
   "ar": "يتسكع مع",
   "pct": 80,
   "ex": "I hang out with friends from work.",
   "src": "session-t"
  },
  {
   "en": "straight home",
   "ar": "مباشرة إلى البيت",
   "pct": 70,
   "ex": "I go straight home after class.",
   "src": "session-t"
  },
  {
   "en": "take a break",
   "ar": "يأخذ راحة",
   "pct": 60,
   "ex": "I take a short break, then I study.",
   "src": "session-t"
  }
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "Which word means \"أعني، …\"?",
   "o": [
    "for a living",
    "hang out with",
    "I mean, …"
   ,
    "straight home"],
   "a": 2,
   "why": {
    "en": "I mean, … means أعني، ….",
    "ar": "I mean, … معناها أعني، …."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"لكسب العيش\"?",
   "o": [
    "hang out with",
    "I mean, …",
    "straight home"
   ,
    "for a living"],
   "a": 3,
   "why": {
    "en": "for a living means لكسب العيش.",
    "ar": "for a living معناها لكسب العيش."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"يتسكع مع\"?",
   "o": [
    "for a living"
   ,
    "hang out with",
    "I mean, …",
    "straight home"],
   "a": 1,
   "why": {
    "en": "hang out with means يتسكع مع.",
    "ar": "hang out with معناها يتسكع مع."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"مباشرة إلى البيت\"?",
   "o": [
    "straight home",
    "for a living",
    "I mean, …"
   ,
    "hang out with"],
   "a": 0,
   "why": {
    "en": "straight home means مباشرة إلى البيت.",
    "ar": "straight home معناها مباشرة إلى البيت."
   }
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "dialogue": [
  {
   "who": "Bassem",
   "text": "What do you do for a living?",
   "ar": "بتشتغل إيه؟",
   "audio": "prep-l2s3-s01.mp3"
  },
  {
   "who": "Laila",
   "text": "I am a nurse. I mean, I work nights.",
   "ar": "أنا ممرضة. يعني بشتغل بالليل.",
   "audio": "prep-l2s3-s02.mp3"
  },
  {
   "who": "Bassem",
   "text": "I hang out with my brother after work.",
   "ar": "بخرج مع أخويا بعد الشغل.",
   "audio": "prep-l2s3-s03.mp3"
  },
  {
   "who": "Laila",
   "text": "I go straight home and take a break.",
   "ar": "بروح البيت على طول وآخد بريك.",
   "audio": "prep-l2s3-s04.mp3"
  }
 ],
 "marks": [
  "I mean, …",
  "for a living",
  "hang out with",
  "straight home",
  "take a break"
 ],
 "readQ": {
  "id": "read1",
  "q": "How many people speak in this conversation?",
  "o": [
   "2",
   "4",
   "5"
  ,
   "3"],
  "a": 0,
  "why": {
   "en": "2 people speak: Bassem and Laila.",
   "ar": "2 أشخاص بيتكلموا: Bassem و Laila."
  }
 },
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "The teacher",
    "A third person"
   ,
    "Bassem",
    "Laila"],
   "a": 2,
   "why": {
    "en": "Bassem speaks first.",
    "ar": "Bassem هو أول من يتكلم."
   }
  },
  {
   "id": "vq2",
   "q": "How many people speak in the conversation?",
   "o": [
    "Three",
    "Two",
    "Four",
    "One"
   ],
   "a": 1,
   "why": {
    "en": "Two people speak: Bassem and Laila.",
    "ar": "شخصان يتكلمان: Bassem وLaila."
   }
  }
 ],
 "title": {
  "en": "Words to memorise before the next session",
  "ar": "كلمات تحفظها قبل الجلسة الجاية"
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {
   "en": "Before the next session",
   "ar": "قبل الجلسة القادمة"
  },
  "file": "l2s3-prep-v2.mp4",
  "minutes": 1,
  "covers": [
   {
    "en": "The words of the next session",
    "ar": "كلمات الجلسة القادمة"
   },
   {
    "en": "A new conversation, written for this part",
    "ar": "محادثة جديدة كتبت لهذا الجزء"
   },
   {
    "en": "A quick check and a reading question",
    "ar": "سؤال سريع وسؤال قراءة"
   }
  ]
 }
};
