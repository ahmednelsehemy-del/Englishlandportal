/* Level 3, Session 7. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l3s7';
window.SESSION_LEVEL = 3;
window.SESSION_N = 7;
/* English Land, Level 3, Session 7.: Looking back,: Vacations, from the pages
 75 to 77. This session carries no recording of its own for this session, so the lecture has no
 clip card and the shadowing stage uses the device voice.
 src: "session" = from Session7-lvl3.file, "session-t" = transcribed from a picture,
 "auth" = written for this session. */
window.COURSE = {
 student: { name: 'Omar' },
 cefr: ['A1', 'A2', 'B1', 'B2'],
 bands: [
 { band: 'A1', levels: [1, 2, 3, 4], now: 3 },
 { band: 'A2', levels: [5, 6, 7, 8] },
 { band: 'B1', levels: [9, 10, 11, 12], sixMonth: true },
 { band: 'B2', levels: [13, 14, 15, 16], goal: true }
 ],
 levelNow: 3,
 session: {
 n: 7,
 title: { en: 'Vacations: where did you go?', ar: 'الأجازات: رحت فين؟' },
 unit: { en: 'Looking back — Vacations', ar: 'الوحدة 11: ننظر لورا — الدرس B: الأجازات' }
 },
 sessions: [
 { n: 1, title: { en: 'Introduction', ar: 'مقدمة' }, src: 'session' },
 { n: 2, title: { en: 'Session 2', ar: 'الجلسة 2' }, src: 'session' },
 { n: 3, title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' }, src: 'session' },
 { n: 4, title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' }, src: 'session' },
 { n: 5, title: { en: 'A busy week: news, good and bad', ar: 'أسبوع مشغول: أخبار حلوة ووحشة' }, src: 'session' },
 { n: 6, title: { en: 'My first: looking back', ar: 'أول مرة: ننظر لورا' }, src: 'session' },
 { n: 7, title: { en: 'Vacations: where did you go?', ar: 'الأجازات: رحت فين؟' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: your last vacation', ar: 'التحضير: آخر أجازة ليك' },
 lead: { en: 'In pairs. Ask four questions about your partner\'s last vacation and remember the answers, because you will tell the class. Everything in the past.', ar: 'في أزواج. اسأل أربع أسئلة عن آخر أجازة لزميلك وافتكر الإجابات، لأنك هتحكيها للفصل. وكل حاجة في الماضي.' },
 ask: ['Where did you go on your last vacation?', 'Who did you go with?', 'What did you do there?', 'What was the weather like?', 'How long were you there?'],
 tell: ['Tell the class about your partner\'s vacation.', 'Which vacation was better, yours or your partner\'s?'] },

 { id: 'pics1', type: 'pics', src: 'session-t',
 title: { en: 'Words for how it was: busy, happy, nervous, nice, quiet, scared', ar: 'كلمات الوصف: busy و happy و nervous و nice و quiet و scared' },
 lead: { en: 'The vocabulary page. Six adjectives, six sentences, and one is already done: my friends had a party for me and I was very happy. Complete the other five, then say each sentence with was or were.', ar: 'كلمات الجلسة ست صفات وست جمل، وواحدة معمولة: صحابي عملوا حفلة وأنا كنت مبسوط جداً. كمل الخمسة التانيين، وبعدين قول كل جملة بـ was أو were.' },
 figs: [
 { img: 'img-l3s7-vocab.png',
 cap: { en: 'Vocabulary: complete the sentences with the words in the box: busy, happy, nervous, nice, quiet and scared. The first one is the example. Type your word, then press Check. The answers appear only after you have tried.', ar: 'المفردات: كمل الجمل بكلمات الصندوق: busy و happy و nervous و nice و quiet و scared. الأولى مثال. اكتب الكلمة وبعدها اضغط تحقق. الإجابات بتظهر بعد ما تحاول بس.' },
 items: [
   {"q": "Yesterday was my birthday. My friends had a party for me, and I got a lot of presents. I was very ___.", "a": ["happy"], "ex": true},
   {"q": "My family and I live in a very small town. There are no clubs or movie theaters. My town is really ___ - especially at night.", "a": ["quiet"]},
   {"q": "I started a new job yesterday. I was really ___ of my new boss.", "a": ["nervous"]},
   {"q": "I had a lot of things to do yesterday. I was pretty ___.", "a": ["busy"]},
   {"q": "My best friend's parents are friendly. They're very ___.", "a": ["nice"]},
   {"q": "We had a French test last week. I was really ___, but I passed.", "a": ["scared"]}
 ] }
 ],
 },

 { id: 'pics2', type: 'pics', src: 'session-t',
 title: { en: 'Was or were: Sun-Hee and Carla', ar: 'was ولا were: صن-هي وكارلا' },
 lead: { en: 'The conversation page. Sun-Hee asks Carla about her first college English class, and every gap is was, were, wasn\'t or weren\'t. This is the past of be in a real conversation.', ar: 'محادثة الجلسة صن-هي بتسأل كارلا عن أول فصل إنجليزي في الكلية، وكل فراغ فيه was أو were أو wasn\'t أو weren\'t. ده ماضي be في محادثة حقيقية.' },
 figs: [
 { img: 'img-l3s7-firstclass.png',
 cap: { en: 'The dialogue: Sun-Hee and Carla talk about their first college English class. Every gap is the past of be. Type your word, then press Check. The answers appear only after you have tried.', ar: 'الحوار: صن-هي وكارلا بيتكلموا عن أول كلاس إنجليزي في الكلية. كل فراغ فيه past of be. اكتب الكلمة وبعدها اضغط تحقق. الإجابات بتظهر بعد ما تحاول بس.' },
 items: [
   {"q": "Sun-Hee: Do you remember your first college English class? Carla: Yes, it ___ last year.", "a": ["was"]},
   {"q": "I ___ very good at English, and I made a lot of mistakes.", "a": ["was not", "wasn't"]},
   {"q": "My partner's English ___ very good,", "a": ["was not", "wasn't"]},
   {"q": "so he ___ very happy with me!", "a": ["was not", "wasn't"]},
   {"q": "Sun-Hee: ___ he smart? I mean, intelligent?", "a": ["was"]},
   {"q": "Carla: Yes, he ___.", "a": ["was"]},
   {"q": "Sun-Hee: So, was your first class fun? Carla: No, it ___.", "a": ["was not", "wasn't"]},
   {"q": "In fact, it ___ awful.", "a": ["was"]}
 ] }
 ],
 },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: the four questions about a trip', ar: 'القواعد: الأربع أسئلة عن الرحلة' },
 lead: { en: 'This session asks the same four questions twice: once about a trip you took and once about a trip someone else took. The first two use did with the plain verb, the last two use was and were, and How long asks about time.', ar: 'الجلسة بيسأل نفس الأربع أسئلة مرتين: مرة عن رحلتك ومرة عن رحلة حد تاني. الأولين بـ did مع الفعل الأساسي، والأخيرين بـ was و were، و How long بتسأل عن المدة.' },
 rows: [
 { q: 'Where did she go?',
 a: { en: 'did + the plain verb: go, not went.', ar: 'did + الفعل الأساسي: go مش went.' } },
 { q: 'Who did she go with?',
 a: { en: 'with stays at the end of the question.', ar: 'with بتفضل في آخر السؤال.' } },
 { q: 'What did they do?',
 a: { en: 'The answer uses the past: they went, they saw, they swam.', ar: 'الإجابة بالماضي: they went و they saw و they swam.' } },
 { q: 'What was the weather like?',
 a: { en: 'The weather is one thing, so was, and like stays at the end.', ar: 'الجو حاجة واحدة فـ was، و like بتفضل في الآخر.' } },
 { q: 'How long were they there?',
 a: { en: 'they takes were, and how long asks for the time.', ar: 'they بتاخد were، و how long بتسأل عن المدة.' } },
 { q: 'I got a bad sunburn on the beach.',
 a: { en: 'get + a noun is a very common past pattern: got a sunburn, got a gift, got an autograph.', ar: 'get + اسم نمط شائع في الماضي: got a sunburn و got a gift و got an autograph.' } },
 { q: 'We got lost, and we got scared when it got dark.',
 a: { en: 'get + an adjective too: got lost, got scared, got sick, got married.', ar: 'get + صفة كمان: got lost و got scared و got sick و got married.' } }
 ],
 rules: [
 { en: 'A past question about an action uses did + the plain verb: where did you go, what did they do.', ar: 'سؤال الماضي عن حدث بيستخدم did + الفعل الأساسي: where did you go و what did they do.' },
 { en: 'A question about how something was uses be: what was the weather like, how long were you there.', ar: 'السؤال عن الوصف بيستخدم be: what was the weather like و how long were you there.' },
 { en: 'with and like stay at the end of the question, not at the front.', ar: 'with و like بيفضلوا في آخر السؤال مش في الأول.' },
 { en: 'get in the past is got: got home, got sick, got lost, got married, got a gift.', ar: 'get في الماضي got: got home و got sick و got lost و got married و got a gift.' },
 { en: 'was for I, he, she and it; were for you, we and they.', ar: 'was مع I و he و she و it، و were مع you و we و they.' }
 ], },

 { id: 'words', type: 'phrases', src: 'session',
 title: { en: 'Memories of trips: the get phrases', ar: 'ذكريات الرحلات: عبارات get' },
 lead: { en: 'These are the trip phrases, in words. Read each one aloud, then say a sentence with it about a trip you know.', ar: 'دي عبارات الرحلات بالكلام. اقرا كل واحدة بصوت عالي، وبعدين قول جملة بيها عن رحلة تعرفها.' },
 items: [
 { en: 'got home', ar: 'وصلت البيت', ex: 'We got home at midnight.' },
 { en: 'got sick', ar: 'مرضت', ex: 'I got sick on the second day.' },
 { en: 'went to bed', ar: 'نمت', ex: 'I went to bed early.' },
 { en: 'got a gift', ar: 'خدت هدية', ex: 'I got a gift from my mother.' },
 { en: 'went hiking', ar: 'رحت هايكنج', ex: 'We went hiking in the mountains.' },
 { en: 'went biking', ar: 'رحت بالعجلة', ex: 'They went biking along the river.' },
 { en: 'got scared', ar: 'خفت', ex: 'We got scared when it got dark.' },
 { en: 'went skiing', ar: 'رحت تزلج', ex: 'She went skiing in Lebanon.' },
 { en: 'went camping', ar: 'رحت تخييم', ex: 'We went camping by the lake.' },
 { en: 'got married', ar: 'اتجوزت', ex: 'They got married in June.' },
 { en: 'went swimming', ar: 'رحت أعوم', ex: 'We went swimming every day.' },
 { en: 'got an autograph', ar: 'خدت توقيع', ex: 'I met the singer and got his autograph.' }
 ] },

 { id: 'talk', type: 'class', src: 'session',
 title: { en: 'Discussion: tell the class about a trip', ar: 'مناقشة: احكي للفصل عن رحلة' },
 lead: { en: 'This session ends with a discussion. Tell the class about a trip of your own and answer the four questions. Do you have any similar situations to the memories above?', ar: 'الجلسة بينتهي بمناقشة. احكي للفصل عن رحلة ليك وجاوب الأربع أسئلة. هل حصلك موقف زي الذكريات اللي فوق؟' },
 ask: ['Where did you go, and who did you go with?', 'What did you do there?', 'What was the weather like?', 'How long were you there?', 'Did anything go wrong? Did you get lost, or get sick, or get scared?'],
 tell: ['Tell the class one trip in six sentences.', 'Then say which phrase above fits your trip.'] },

 {
 "id": "tripgame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: the four questions about a trip",
 "ar": "لعبة: الأسئلة الأربعة عن الرحلة"
 },
 "lead": {
 "en": "This session asks the same four questions twice, once about a trip you took and once about a trip someone else took, and it gives a page of trip phrases. Both are.",
 "ar": "الجلسة بيسأل نفس الأسئلة الأربعة مرتين، مرة عن رحلتك ومرة عن رحلة حد تاني، وبيعطي عبارات الجلسة عن الرحلات. الاتنين بيتلعبوا هنا."
 },
 "rules": {
 "en": "Choose the right answer, then check. One point for each right answer, and you can play again.",
 "ar": "اختار الإجابة الصح، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."
 },
 "qs": [
 {
 "q": "\"Where did you go exactly?\" asks about.",
 "o": [
 "the place",
 "the weather",
 "the price",
 "the date"
 ],
 "a": 0,
 "why": {
 "en": "Exactly asks for the place itself.",
 "ar": "exactly بتسأل عن المكان نفسه."
 }
 },
 {
 "q": "\"What was the weather like?\" asks about.",
 "o": [
 "the food",
 "the weather",
 "the hotel",
 "the transport"
 ],
 "a": 1,
 "why": {
 "en": "The question names the weather.",
 "ar": "السؤال بيذكر الطقس."
 }
 },
 {
 "q": "\"What did you do there?\" asks about.",
 "o": [
 "the price",
 "the date",
 "the activities",
 "the weather"
 ],
 "a": 2,
 "why": {
 "en": "Do there asks about the activities.",
 "ar": "do there بتسأل عن الأنشطة."
 }
 },
 {
 "q": "\"How long were you there?\" asks about.",
 "o": [
 "the cost",
 "the time you spent",
 "the weather",
 "the food"
 ],
 "a": 1,
 "why": {
 "en": "How long asks for the time.",
 "ar": "how long بتسأل عن الوقت."
 }
 },
 {
 "q": "Which phrase means you burned your skin in the sun?",
 "o": [
 "a gift",
 "on vacation",
 "scared",
 "a bad sunburn"
 ],
 "a": 3,
 "why": {
 "en": "A sunburn is the skin burned by the sun.",
 "ar": "sunburn هي الجلد اللي اتحرق من الشمس."
 }
 },
 {
 "q": "Which phrase means travelling for several days by car?",
 "o": [
 "on a road trip",
 "hiking",
 "snorkeling",
 "up early"
 ],
 "a": 0,
 "why": {
 "en": "A road trip is a journey by car.",
 "ar": "road trip رحلة بالعربية."
 }
 },
 {
 "q": "Which word means you were afraid?",
 "o": [
 "sick",
 "married",
 "scared",
 "up early"
 ],
 "a": 2,
 "why": {
 "en": "Scared means afraid.",
 "ar": "scared معناها خايف."
 }
 },
 {
 "q": "Which phrase means you were not at work or school?",
 "o": [
 "to bed",
 "on vacation",
 "a gift",
 "an autograph"
 ],
 "a": 1,
 "why": {
 "en": "On vacation is time away from work or school.",
 "ar": "on vacation وقت بعيد عن الشغل أو المدرسة."
 }
 },
 {
 "q": "Which one is something you give someone?",
 "o": [
 "a view of",
 "a gift",
 "hiking",
 "camping"
 ],
 "a": 1,
 "why": {
 "en": "A gift is something you give.",
 "ar": "gift حاجة بتديها لحد."
 }
 },
 {
 "q": "Which one means you got out of bed early?",
 "o": [
 "up early",
 "to bed",
 "on vacation",
 "sick"
 ],
 "a": 0,
 "why": {
 "en": "Up early is the opposite of staying in bed.",
 "ar": "up early عكس إنك تفضل في السرير."
 }
 }
 ]
 },
 {
 "id": "triprp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: ask about a trip",
 "ar": "تمثيل: اسأل عن رحلة"
 },
 "lead": {
 "en": "Five questions about a trip, asked twice: once about you and once about someone else. Do it here as the pair conversation.",
 "ar": "الجلسة بيدي خمس أسئلة عن رحلة وبيسألها مرتين، مرة عنك ومرة عن حد تاني. بتتعمل هنا كمحادثة ثنائية زي ما هو بيوصفها."
 },
 "rules": {
 "en": "English only. Ask every question, answer in a full sentence, then swap roles and report one answer to the class. Tick each step when you have done it.",
 "ar": "إنجليزي بس. اسأل كل الأسئلة، وجاوب بجملة كاملة، وبعدين اتبادلوا وقولوا إجابة واحدة للفصل. علّم على كل خطوة بعد ما تعملها."
 },
 "done": {
 "en": "Both roles done",
 "ar": "الدورين خلصوا"
 },
 "hint": {
 "en": "Tick each step as you do it",
 "ar": "علّم على كل خطوة بعد ما تعملها"
 },
 "roles": [
 {
 "role": "A: you ask",
 "brief": "Ask about your partner's last trip.",
 "tasks": [
 "Ask: Where did you go exactly?",
 "Ask: Who did you go with?",
 "Ask: What did you do there?",
 "Ask: What was the weather like?",
 "Ask: How long were you there?"
 ],
 "phrases": [
 "Where did you go exactly?",
 "What was the weather like?",
 "How long were you there?"
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer every question in a full sentence.",
 "tasks": [
 "Answer: I went to.",
 "Answer: I went with.",
 "Answer: I. and I.",
 "Answer: It was.",
 "Answer: I was there for.",
 "Then swap roles and ask A the same five questions."
 ],
 "phrases": [
 "I went to.",
 "It was sunny and hot.",
 "I was there for three days."
 ]
 }
 ]
 },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Words: every word in the words part, each one in a sentence about a trip.', ar: 'كلمات: كل كلمة في جزء الكلمات، وكل واحدة في جملة عن رحلة.' },
 { en: 'Say the four questions out loud ten times: where did you go, who did you go with, what did you do, what was the weather like.', ar: 'قول الأربع أسئلة بصوت عالي عشر مرات.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Write six sentences about your last trip, in the past.', ar: 'اكتب ست جمل عن آخر رحلة ليك، في الماضي.' },
 { en: 'Record yourself answering the four questions about a trip, without reading.', ar: 'سجل نفسك وإنت بتجاوب الأربع أسئلة عن رحلة، من غير قراية.' }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Grammar only: past questions about a trip, was and were, how long, and get in the past.', ar: 'قواعد بس: أسئلة الماضي عن رحلة، و was و were، و how long، و get في الماضي.' },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: 'Words only: the adjectives from the vocabulary page and the memories of trips with get.', ar: 'كلمات بس: الصفات من كلمات الجلسة وذكريات الرحلات بـ get.' },
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "trip questions",
  "q": "Where ___ you go on your vacation?",
  "o": [
   "did",
   "was",
   "were",
   "do"
  ],
  "a": 0,
  "why": "Go is a main verb, so the past question takes did.",
  "ar": "go فعل أساسي، فسؤال الماضي بياخد did.",
  "w": [
   "",
   "Was cannot stand before a main verb.",
   "Were cannot stand before a main verb either.",
   "Do is the present, and the vacation is over."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "trip questions",
  "q": "Where did she ___?",
  "o": [
   "go",
   "went",
   "gone",
   "going"
  ],
  "a": 0,
  "why": "After did the verb stays plain: did she go.",
  "ar": "بعد did الفعل بيفضل زي ما هو: did she go.",
  "w": [
   "",
   "Went is the past, and did already carries the past.",
   "Gone is the past participle and needs have before it.",
   "Going needs be before it."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "trip questions",
  "q": "Who did she go ___?",
  "o": [
   "with",
   "to",
   "for",
   "at"
  ],
  "a": 0,
  "why": "With stays at the end of the question: who did she go with?",
  "ar": "with بتيجي في آخر السؤال: who did she go with?",
  "w": [
   "",
   "To would ask about a place, and the question is about a person.",
   "For asks about a reason or a gift.",
   "At is used for a point in space or time."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "trip questions",
  "q": "What ___ the weather like?",
  "o": [
   "was",
   "did",
   "were",
   "is"
  ],
  "a": 0,
  "why": "The weather is one thing, so it takes was.",
  "ar": "الطقس حاجة واحدة، فبياخد was.",
  "w": [
   "",
   "Did needs a main verb, and the sentence has like, not a verb.",
   "Were goes with two or more things.",
   "Is is the present, and the trip is over."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "trip questions",
  "q": "How long ___ they there?",
  "o": [
   "were",
   "was",
   "did",
   "are"
  ],
  "a": 0,
  "why": "They takes were.",
  "ar": "they بتاخد were.",
  "w": [
   "",
   "Was goes with I, he, she and it.",
   "Did needs a main verb, and there is none here.",
   "Are is the present."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "was / were",
  "q": "It ___ last year.",
  "o": [
   "was",
   "were",
   "did",
   "is"
  ],
  "a": 0,
  "why": "It takes was.",
  "ar": "it بتاخد was.",
  "w": [
   "",
   "Were goes with you, we and they.",
   "Did needs a main verb after it.",
   "Is is the present, and last year is past."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "was / were",
  "q": "I ___ very good at English.",
  "o": [
   "wasn't",
   "weren't",
   "didn't",
   "am not"
  ],
  "a": 0,
  "why": "The negative of was is wasn't, and I takes was.",
  "ar": "نفي was هو wasn't، و I بتاخد was.",
  "w": [
   "",
   "Weren't goes with you, we and they.",
   "Didn't needs a main verb, and good is an adjective.",
   "Am not is the present."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "was / were",
  "q": "\"___ he smart?\" \"Yes, he ___.\"",
  "o": [
   "Was / was",
   "Were / were",
   "Did / did",
   "Was / were"
  ],
  "a": 0,
  "why": "He takes was in the question and in the short answer.",
  "ar": "he بتاخد was في السؤال وفي الإجابة القصيرة.",
  "w": [
   "",
   "Were goes with you, we and they.",
   "Did would need a main verb, and smart is an adjective.",
   "The short answer must match the question: was with he."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "was / were",
  "q": "My partner's English ___ very good, so he ___ happy with me.",
  "o": [
   "wasn't / wasn't",
   "weren't / weren't",
   "didn't / didn't",
   "wasn't / weren't"
  ],
  "a": 0,
  "why": "English and he are both singular, so both gaps take wasn't.",
  "ar": "English و he الاتنين مفرد، فالاتنين بياخدوا wasn't.",
  "w": [
   "",
   "Weren't goes with two or more things.",
   "Didn't needs a main verb, and happy is an adjective.",
   "The second gap is about he, so it takes wasn't, not weren't."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "get in the past",
  "q": "We ___ lost in the mountains.",
  "o": [
   "got",
   "get",
   "getted",
   "getting"
  ],
  "a": 0,
  "why": "Get is irregular: get → got.",
  "ar": "get فعل شاذ: get → got.",
  "w": [
   "",
   "Get is the present, and the trip is over.",
   "Getted adds -ed to an irregular verb.",
   "Getting needs be before it."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "get in the past",
  "q": "We ___ a taxi to the airport.",
  "o": [
   "got",
   "get",
   "getted",
   "getting"
  ],
  "a": 0,
  "why": "Get is irregular: get → got.",
  "ar": "get فعل شاذ: get → got.",
  "w": [
   "",
   "Get is the present, and the trip is over.",
   "Getted adds -ed to an irregular verb.",
   "Getting needs be before it."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "trip questions",
  "q": "\"___ were you in Peru?\" \"For two weeks.\"",
  "o": [
   "How long",
   "Where",
   "What",
   "Who"
  ],
  "a": 0,
  "why": "The answer gives a length of time, so the question is how long.",
  "ar": "الإجابة بتدي مدة زمنية، فالسؤال how long.",
  "w": [
   "",
   "Where would be answered with a place.",
   "What asks about a thing.",
   "Who asks about a person."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Adjectives",
  "q": "A party for you, presents, and all your friends. You were very ___.",
  "o": [
   "happy",
   "scared",
   "quiet",
   "busy"
  ],
  "a": 0,
  "why": "A party with presents and friends makes you happy.",
  "ar": "حفلة وهدايا وأصحاب بتخليك happy.",
  "w": [
   "",
   "Scared means afraid.",
   "Quiet means making no noise.",
   "Busy means having a lot to do."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Adjectives",
  "q": "There are no clubs and no movie theatres in your town at night. It is very ___.",
  "o": [
   "quiet",
   "busy",
   "nice",
   "noisy"
  ],
  "a": 0,
  "why": "A town with nothing open at night is quiet.",
  "ar": "بلد مفيش فيها حاجة فاتحة بالليل بتبقى quiet.",
  "w": [
   "",
   "Busy means full of people and things to do.",
   "Nice means pleasant, and the sentence describes emptiness.",
   "Noisy means full of sound, and there is nothing open to make it."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Adjectives",
  "q": "It is your first day and you meet your new boss. You were really ___.",
  "o": [
   "nervous",
   "happy",
   "quiet",
   "busy"
  ],
  "a": 0,
  "why": "Meeting a new boss on your first day makes you nervous.",
  "ar": "مقابلة مدير جديد في أول يوم بتخليك nervous.",
  "w": [
   "",
   "Happy is possible, but the sentence is about a first meeting, which is the nervous one.",
   "Quiet means making no noise.",
   "Busy means having a lot to do."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Adjectives",
  "q": "You had a lot of things to do all day. You were pretty ___.",
  "o": [
   "busy",
   "scared",
   "nice",
   "quiet"
  ],
  "a": 0,
  "why": "A day full of things to do makes you busy.",
  "ar": "يوم مليان حاجات يعملها بيخليك busy.",
  "w": [
   "",
   "Scared means afraid.",
   "Nice means pleasant.",
   "Quiet means making no noise."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Adjectives",
  "q": "Your friend's parents are friendly and kind. They are very ___.",
  "o": [
   "nice",
   "scared",
   "quiet",
   "busy"
  ],
  "a": 0,
  "why": "Friendly and kind people are nice.",
  "ar": "الناس الودودة والطيفة هي nice.",
  "w": [
   "",
   "Scared means afraid.",
   "Quiet means making no noise.",
   "Busy means having a lot to do."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Adjectives",
  "q": "It was dark and you heard a strange noise. You were ___.",
  "o": [
   "scared",
   "happy",
   "busy",
   "nice"
  ],
  "a": 0,
  "why": "Dark and a strange noise make you scared.",
  "ar": "الضلمة وصوت غريب بيخليك scared.",
  "w": [
   "",
   "Happy is the opposite of how you feel then.",
   "Busy means having a lot to do.",
   "Nice means pleasant."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Trip memories",
  "q": "You could not find the way. You got ___.",
  "o": [
   "lost",
   "home",
   "married",
   "sick"
  ],
  "a": 0,
  "why": "When you cannot find the way, you get lost.",
  "ar": "لما متعرفش الطريق، تبقى got lost.",
  "w": [
   "",
   "Got home means you arrived at your house.",
   "Got married means you had a wedding.",
   "Got sick means you became ill."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Trip memories",
  "q": "You came back to your house. You got ___.",
  "o": [
   "home",
   "sick",
   "lost",
   "married"
  ],
  "a": 0,
  "why": "Arriving at your house is getting home.",
  "ar": "الوصول لبيتك هو got home.",
  "w": [
   "",
   "Got sick means you became ill.",
   "Got lost means you could not find the way.",
   "Got married means you had a wedding."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Trip memories",
  "q": "You slept earlier than usual. You went to ___.",
  "o": [
   "bed",
   "home",
   "the beach",
   "the mountains"
  ],
  "a": 0,
  "why": "Going to sleep is going to bed.",
  "ar": "إنك تنام هو went to bed.",
  "w": [
   "",
   "Went home means you returned to your house.",
   "Went to the beach means you travelled to the sea.",
   "Went to the mountains means you travelled to the mountains."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Trip memories",
  "q": "You walked in the mountains for hours. You went ___.",
  "o": [
   "hiking",
   "snorkeling",
   "to bed",
   "camping"
  ],
  "a": 0,
  "why": "A long walk in the mountains is hiking.",
  "ar": "المشي الطويل في الجبال هو hiking.",
  "w": [
   "",
   "Snorkeling is swimming with a mask under the water.",
   "Went to bed means you slept.",
   "Camping is sleeping in a tent."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Trip memories",
  "q": "You slept in a tent by the lake. You went ___.",
  "o": [
   "camping",
   "skiing",
   "biking",
   "hiking"
  ],
  "a": 0,
  "why": "Sleeping in a tent is camping.",
  "ar": "النوم في خيمة هو camping.",
  "w": [
   "",
   "Skiing is going down snow on skis.",
   "Biking is riding a bicycle.",
   "Hiking is walking in the mountains, not sleeping in a tent."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Trip memories",
  "q": "A famous singer wrote his name for you. You got his ___.",
  "o": [
   "autograph",
   "gift",
   "sunburn",
   "picture"
  ],
  "a": 0,
  "why": "A famous person's signature is an autograph.",
  "ar": "توقيع المشهور هو autograph.",
  "w": [
   "",
   "A gift is a present you are given.",
   "Sunburn is burned skin.",
   "A picture is a photograph or a drawing."
  ]
 }
]
};

/* ---------- 3. LISTENING ---------- */
/* A conversation written for the platform. The session carries no recording of its own, so the
 whole listening stage is written here: a different story on the language of the four questions. */
window.LISTEN = {
 "title": {
  "en": "Listening: the trip to Aswan",
  "ar": "الاستماع: رحلة أسوان"
 },
 "lead": {
  "en": "A new conversation: two friends meet after the holiday and one of them asks the four questions about the other's trip to Aswan. It uses the questions and the trip words.",
  "ar": "محادثة جديدة مكتوبة للجلسة دي: صاحبين بيتقابلوا بعد الأجازة وواحد منهم بيسأل الأربع أسئلة عن رحلة التاني لأسوان. بتستخدم أسئلة الجلسة دي وكلمات الرحلات."
 },
 "src": {
  "en": "Written for this session, using the four questions about a trip, was and were, and the get phrases from the lecture.",
  "ar": "مكتوبة للجلسة دي، وبتستخدم الأربع أسئلة عن الرحلة و was و were وعبارات get من المحاضرة."
 },
 "people": {
  "Yara": {
   "en": "Yara",
   "ar": "يارا"
  },
  "Tarek": {
   "en": "Tarek",
   "ar": "طارق"
  }
 },
 "points": [
  {
   "id": "p1",
   "head": {
    "en": "Before you listen",
    "ar": "قبل ما تسمع"
   },
   "body": {
    "en": "Tarek went to Aswan for four days. Yara stayed at home. Listen for where he went, who he went with, what he did, what the weather was like, and how long he was there.",
    "ar": "طارق راح أسوان أربع أيام. يارا قعدت في البيت. اسمع راح فين، وراح مع مين، وعمل إيه، والجو كان إيه، وقعد قد إيه."
   },
   "phrase": "You're back! Where did you go exactly?",
   "line": "l01",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"where did you\" runs together as /weədɪdʒə/, and the wh-question falls on \"exactly\".",
    "ar": "«where did you» بتتقال /weədɪdʒə/، والسؤال بينزل عند exactly."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلمات بتتصل إزاي"
   },
   "body": {
    "en": "Three joins. First, \"where did you\" runs together as /weədɪdʒə/ and \"what did you\" as /wɒdʒə/, so \"Where did you go?\" comes out as one long word. Second, was is weak: /wəz/, so \"the weather was hot\" sounds like \"the weather wuz hot\", with the stress on HOT. Third, \"how long were you\" joins as /haʊlɒŋwəjə/, the were almost disappearing.",
    "ar": "تلات وصلات. الأول: where did you بتتصل /weədɪdʒə/ و what did you بتتصل /wɒdʒə/، فـ Where did you go؟ بتطلع كلمة طويلة واحدة. التاني: was ضعيفة /wəz/، فـ the weather was hot بتتقال the weather wuz hot، والنبر على HOT. التالت: how long were you بتتصل /haʊlɒŋwəjə/، و were بتختفي تقريباً."
   },
   "phrase": "What did you do there?",
   "line": "l05",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "natural": {
    "label": {
     "en": "The whole conversation",
     "ar": "المحادثة كلها"
    }
   },
   "where": {
    "en": "\"what did you\" runs together as /wɒdʒə/, so it sounds like \"Whadja do there?\".",
    "ar": "«what did you» بتتقال /wɒdʒə/، فبتسمعها Whadja do there?."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The answers",
    "ar": "الإجابات"
   },
   "body": {
    "en": "Every answer is short and in the past: we went, we stayed, it was, we got. Listen for the answer to each of the four questions, and for the one thing that went wrong on the trip.",
    "ar": "كل إجابة قصيرة وفي الماضي: we went و we stayed و it was و we got. اسمع الإجابة لكل سؤال من الأربعة، والحاجة الوحيدة اللي حصلت وحشة في الرحلة."
   },
   "phrase": "We went to Aswan, my brother and I. We took the train on Thursday night.",
   "line": "l02",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "The past verbs carry the stress: we WENT, we TOOK, and the words around them are weak.",
    "ar": "أفعال الماضي عليها النبرة: we WENT و we TOOK، والكلام حواليهم ضعيف."
   }
  }
 ],
 "dlg": {
  "audio": "l3s7-listen.mp3",
  "tts": true,
  "note": {
   "en": "Yara and Tarek are friends. Tarek came back from Aswan yesterday. Ten lines.",
   "ar": "يارا وطارق أصحاب. طارق رجع من أسوان امبارح. عشر سطور."
  },
  "lines": [
   {
    "id": "l01",
    "who": "Yara",
    "text": "You're back! Where did you go exactly?",
    "ar": "رجعت! رحت فين بالظبط؟",
    "tip": {
     "en": "Where did you joins: /weədɪdʒə/.",
     "ar": "Where did you بتتصل: /weədɪdʒə/."
    },
    "start": 0.35,
    "end": 3.63
   },
   {
    "id": "l02",
    "who": "Tarek",
    "text": "We went to Aswan, my brother and I. We took the train on Thursday night.",
    "ar": "رحنا أسوان، أنا وأخويا. خدنا القطر ليلة الخميس.",
    "tip": {
     "en": "went and took: both irregular.",
     "ar": "went و took: الاتنين شاذين."
    },
    "start": 3.98,
    "end": 9.46
   },
   {
    "id": "l03",
    "who": "Yara",
    "text": "Nice. How long were you there?",
    "ar": "حلو. قعدتوا هناك قد إيه؟",
    "tip": {
     "en": "How long were you joins: /haʊlɒŋwəjə/.",
     "ar": "How long were you بتتصل: /haʊlɒŋwəjə/."
    },
    "start": 9.81,
    "end": 12.29
   },
   {
    "id": "l04",
    "who": "Tarek",
    "text": "Four days. We came back yesterday afternoon.",
    "ar": "أربع أيام. رجعنا امبارح بعد الضهر.",
    "tip": {
     "en": "came and back: came is irregular.",
     "ar": "came شاذة."
    },
    "start": 12.64,
    "end": 15.24
   },
   {
    "id": "l05",
    "who": "Yara",
    "text": "What did you do there?",
    "ar": "عملتوا إيه هناك؟",
    "tip": {
     "en": "What did you joins: /wɒdʒə/.",
     "ar": "What did you بتتصل: /wɒdʒə/."
    },
    "start": 15.59,
    "end": 17.11
   },
   {
    "id": "l06",
    "who": "Tarek",
    "text": "We went on a boat trip, we visited the temple in the evening, and we went swimming in the Nile.",
    "ar": "عملنا رحلة مركب، وزرنا المعبد بالليل، وعمنا في النيل.",
    "tip": {
     "en": "went, visited, went: keep the past clear.",
     "ar": "went و visited و went: خلّي الماضي واضح."
    },
    "start": 17.46,
    "end": 23.82
   },
   {
    "id": "l07",
    "who": "Yara",
    "text": "What was the weather like?",
    "ar": "الجو كان إيه؟",
    "tip": {
     "en": "was is weak: /wəz/, stress on WEATHER.",
     "ar": "was ضعيفة، والنبر على WEATHER."
    },
    "start": 24.17,
    "end": 25.97
   },
   {
    "id": "l08",
    "who": "Tarek",
    "text": "It was hot in the day, about forty degrees, but it was beautiful in the evening.",
    "ar": "كان حر في النهار، حوالي أربعين درجة، بس كان جميل بالليل.",
    "tip": {
     "en": "HOT and BEAUTIFUL carry the stress.",
     "ar": "HOT و BEAUTIFUL عليهم النبر."
    },
    "start": 26.32,
    "end": 31.8
   },
   {
    "id": "l09",
    "who": "Yara",
    "text": "Did anything go wrong?",
    "ar": "حصل حاجة وحشة؟",
    "tip": {
     "en": "Did anything: the t joins anything.",
     "ar": "Did anything: التاء بتتصل."
    },
    "start": 32.15,
    "end": 34.27
   },
   {
    "id": "l10",
    "who": "Tarek",
    "text": "Yes. I got a bad sunburn on the first day, and my brother got sick on the boat. But we got home fine.",
    "ar": "أيوه. اتحرقت من الشمس جامد أول يوم، وأخويا مرض في المركب. بس وصلنا البيت تمام.",
    "tip": {
     "en": "Three got phrases in one line.",
     "ar": "تلات عبارات بـ got في سطر واحد."
    },
    "start": 34.62,
    "end": 42.66
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "Where did Tarek go?",
   "o": [
    "Aswan",
    "Alexandria",
    "Luxor"
   ],
   "a": 0,
   "why": {
    "en": "We went to Aswan, he says.",
    "ar": "بيقول: we went to Aswan."
   }
  },
  {
   "id": "q2",
   "q": "Who did he go with?",
   "o": [
    "His brother",
    "His wife",
    "Yara"
   ],
   "a": 0,
   "why": {
    "en": "My brother and I.",
    "ar": "أنا وأخويا."
   }
  },
  {
   "id": "q3",
   "q": "How did they travel there?",
   "o": [
    "By train",
    "By plane",
    "By car"
   ],
   "a": 0,
   "why": {
    "en": "We took the train on Thursday night.",
    "ar": "خدنا القطر ليلة الخميس."
   }
  },
  {
   "id": "q4",
   "q": "How long were they there?",
   "o": [
    "Four days",
    "Two days",
    "A week"
   ],
   "a": 0,
   "why": {
    "en": "Four days, and they came back yesterday afternoon.",
    "ar": "أربع أيام، ورجعوا امبارح بعد الضهر."
   }
  },
  {
   "id": "q5",
   "q": "What did they visit in the evening?",
   "o": [
    "The temple",
    "The market",
    "A museum"
   ],
   "a": 0,
   "why": {
    "en": "We visited the temple in the evening.",
    "ar": "زرنا المعبد بالليل."
   }
  },
  {
   "id": "q6",
   "q": "Where did they swim?",
   "o": [
    "In the Nile",
    "In the sea",
    "In a pool"
   ],
   "a": 0,
   "why": {
    "en": "We went swimming in the Nile.",
    "ar": "عمنا في النيل."
   }
  },
  {
   "id": "q7",
   "q": "What was the weather like in the day?",
   "o": [
    "Hot, about forty degrees",
    "Cold and rainy",
    "Windy"
   ],
   "a": 0,
   "why": {
    "en": "It was hot in the day, about forty degrees.",
    "ar": "كان حر في النهار، حوالي أربعين درجة."
   }
  },
  {
   "id": "q8",
   "q": "What happened to Tarek on the first day?",
   "o": [
    "He got a bad sunburn",
    "He got lost",
    "He lost his phone"
   ],
   "a": 0,
   "why": {
    "en": "I got a bad sunburn on the first day.",
    "ar": "اتحرقت من الشمس جامد أول يوم."
   }
  },
  {
   "id": "q9",
   "q": "What happened to his brother?",
   "o": [
    "He got sick on the boat",
    "He got a sunburn",
    "He got married"
   ],
   "a": 0,
   "why": {
    "en": "My brother got sick on the boat.",
    "ar": "أخويا مرض في المركب."
   }
  },
  {
   "id": "q10",
   "q": "In \"Where did you go?\", how does \"did you\" sound?",
   "o": [
    "Like one word: /dɪdʒə/",
    "Like two clear words",
    "Like \"did Jew\""
   ],
   "a": 0,
   "why": {
    "en": "did you runs together in fast speech.",
    "ar": "did you بتتصل في الكلام السريع."
   }
  }
 ]
};

/* ---------- 4. READING ---------- */
/* Written for this session from the word list and questions: this session carries no recording
 or passage of its own for the session. Every sentence uses only the words this session teaches. */
window.READING = {
 pass: 0.6,
 title: { en: 'A road trip to remember', ar: 'رحلة على الطريق نفتكرها' },
 text: [
 'Last summer my cousin and I went on a road trip along the north coast. We went by car, and we left early on Friday morning. The weather was hot and the road was quiet. We went swimming every day and we went biking in the evening.',
 'On the third day we got lost. We did not have a map, and there was no internet, so we got scared when it got dark. An old man in a small town helped us, and we got home at midnight. I got a bad sunburn on my nose and my cousin got sick for one day.',
 'It was not a perfect trip, but it was a good one. I got a gift for my mother in a small shop, and I got a photograph of the two of us with a fisherman. Now, when my friends ask me where I went, I tell them: we went to the coast, and we got lost, and it was wonderful.'
 ],
 qs: [
 { id: 'r1', q: 'Who did the writer go with?',
 o: ['His cousin', 'His brother', 'His friends'], a: 0,
 why: { en: 'My cousin and I went on a road trip.', ar: 'أنا وابن عمي رحنا رحلة.' } },
 { id: 'r2', q: 'How did they travel?',
 o: ['By car', 'By train', 'By bus'], a: 0,
 why: { en: 'We went by car.', ar: 'رحنا بالعربية.' } },
 { id: 'r3', q: 'What was the weather like?',
 o: ['Hot', 'Cold and rainy', 'Windy'], a: 0,
 why: { en: 'The weather was hot and the road was quiet.', ar: 'الجو كان حر والطريق هادي.' } },
 { id: 'r4', q: 'What happened on the third day?',
 o: ['They got lost', 'They got married', 'They went home'], a: 0,
 why: { en: 'On the third day we got lost.', ar: 'في اليوم التالت ضعنا.' } },
 { id: 'r5', q: 'Why did they get scared?',
 o: ['It got dark and they had no map', 'A car stopped near them', 'They had no money'], a: 0,
 why: { en: 'There was no map and no internet, and it got dark.', ar: 'ما كانش فيه خريطة ولا نت، والدنيا ظلمت.' } },
 { id: 'r6', q: 'Who helped them?',
 o: ['An old man in a small town', 'A policeman', 'A fisherman'], a: 0,
 why: { en: 'An old man in a small town helped us.', ar: 'راجل كبير في بلدة صغيرة ساعدنا.' } }
 ],
 personal: {
 q: { en: 'Write four sentences about a trip you took: where you went, who you went with, what you did, and what the weather was like.', ar: 'اكتب أربع جمل عن رحلة عملتها: رحت فين، ومع مين، وعملت إيه، والجو كان إيه.' },
 help: [
 { en: 'Start with: Last year I went to …', ar: 'ابدأ بـ: Last year I went to …' },
 { en: 'Answer the four questions in order.', ar: 'جاوب الأربع أسئلة بالترتيب.' },
 { en: 'Use got for what happened: got lost, got sick, got a gift.', ar: 'استخدم got للي حصل: got lost و got sick و got a gift.' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about your last vacation: where you went, who you went with, what you did, the weather, and one thing that went wrong.', ar: 'اكتب فقرة من تماني جمل عن آخر أجازة ليك: رحت فين، ومع مين، وعملت إيه، والجو، وحاجة واحدة حصلت وحشة.' },
 help: [
 { en: 'Answer the four questions in order: where, who with, what, the weather.', ar: 'جاوب الأربع أسئلة بالترتيب: فين، ومع مين، وعملت إيه، والجو.' },
 { en: 'Use the past: went, stayed, visited, swam, got.', ar: 'استخدم الماضي: went و stayed و visited و swam و got.' },
 { en: 'Use was and were for the description: it was hot, the people were kind.', ar: 'استخدم was و were للوصف: it was hot و the people were kind.' }
 ],
 starters: ['Last summer I went to …', 'I went with …', 'We stayed for …', 'The weather was …', 'One thing went wrong: …', 'I got home …'],
 phrases: ['went', 'was', 'how long', 'got', 'the weather'],
 model: 'Last summer I went to Marsa Matrouh with my family. We went by car and we stayed for five days. The weather was hot in the day and beautiful in the evening. We went swimming every morning and we visited the old market. One thing went wrong: on the second day I got a bad sunburn, and I could not swim for a day. My sister got a gift for her friend in the market. We got home late on Friday. It was a good vacation.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 tips: [
 { en: 'Answer the four questions in order, every time.', ar: 'جاوب الأربع أسئلة بالترتيب في كل مرة.' },
 { en: 'Use the past: went, stayed, visited, got.', ar: 'استخدم الماضي: went و stayed و visited و got.' },
 { en: 'If you stop, describe the weather or the food.', ar: 'لو وقفت، اوصف الجو أو الأكل.' }
 ],
 qs: [
 { id: 's1', q: 'Where did you go on your last vacation, and who did you go with?',
 qAr: 'رحت فين في آخر أجازة، ومع مين؟',
 use: ['I went to … with …', 'We went by …'],
 model: 'I went to Hurghada with two friends. We went by bus, and the trip was six hours.',
 modelAr: 'رحت الغردقة مع صاحبين. رحنا بالأتوبيس، والطريق كان ست ساعات.' },
 { id: 's2', q: 'What did you do there?',
 qAr: 'عملت إيه هناك؟',
 use: ['We went …', 'We visited …'],
 model: 'We went swimming every day and we went snorkeling once. In the evening we visited the market and we ate fish.',
 modelAr: 'عمنا كل يوم ورحنا سنوركلينج مرة. بالليل زرنا السوق وأكلنا سمك.' },
 { id: 's3', q: 'What was the weather like?',
 qAr: 'الجو كان إيه؟',
 use: ['It was …', 'The weather was …'],
 model: 'It was very hot in the day, about thirty-eight degrees, and it was nice in the evening.',
 modelAr: 'كان حر جداً في النهار، حوالي تمانية وتلاتين درجة، وكان حلو بالليل.' },
 { id: 's4', q: 'How long were you there?',
 qAr: 'قعدت هناك قد إيه؟',
 use: ['We were there for …', 'We stayed for …'],
 model: 'We were there for four days. We arrived on Thursday and we came back on Sunday night.',
 modelAr: 'قعدنا أربع أيام. وصلنا الخميس ورجعنا ليلة الحد.' },
 { id: 's5', q: 'Did anything go wrong on that trip?',
 qAr: 'حصل حاجة وحشة في الرحلة دي؟',
 use: ['Yes. I got …', 'No, nothing.'],
 model: 'Yes. I got a bad sunburn on the first day, and my friend got sick on the last night. But we got home fine.',
 modelAr: 'أيوه. اتحرقت من الشمس أول يوم، وصاحبي مرض آخر ليلة. بس وصلنا البيت تمام.' },
 { id: 's6', q: 'What is the best trip you remember, and why?',
 qAr: 'أحلى رحلة فاكرها، وليه؟',
 use: ['The best trip was …', 'It was great because …'],
 model: 'The best trip was to Aswan. We went on a boat, we saw the temple at night, and the people were very kind.',
 modelAr: 'أحلى رحلة كانت أسوان. رحنا بمركب، وشوفنا المعبد بالليل، والناس كانوا طيبين جداً.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
/* This session has no recording of its own for this session, so every line is spoken by the device voice. */
window.SHADOW = {
 audio: 'l3s7-listen.mp3',
 minTakes: 1,
 lines: [
 {"id":"s01","slow":"l3s7-s01-slow.wav","who":"Yara","text":"You're back! Where did you go exactly?","ar":"رجعت! رحت فين بالظبط؟","tip":{"en":"Where did you joins: /weədɪdʒə/.","ar":"Where did you بتتصل: /weədɪdʒə/."},"start":0.35,"end":3.63},
 {"id":"s02","slow":"l3s7-s02-slow.wav","who":"Tarek","text":"We went to Aswan, my brother and I. We took the train on Thursday night.","ar":"رحنا أسوان، أنا وأخويا. خدنا القطر ليلة الخميس.","tip":{"en":"went and took: both irregular.","ar":"went و took: الاتنين شاذين."},"start":3.98,"end":9.46},
 {"id":"s03","slow":"l3s7-s03-slow.wav","who":"Yara","text":"Nice. How long were you there?","ar":"حلو. قعدتوا هناك قد إيه؟","tip":{"en":"How long were you joins: /haʊlɒŋwəjə/.","ar":"How long were you بتتصل: /haʊlɒŋwəjə/."},"start":9.81,"end":12.29},
 {"id":"s04","slow":"l3s7-s04-slow.wav","who":"Tarek","text":"Four days. We came back yesterday afternoon.","ar":"أربع أيام. رجعنا امبارح بعد الضهر.","tip":{"en":"came and back: came is irregular.","ar":"came شاذة."},"start":12.64,"end":15.24},
 {"id":"s05","slow":"l3s7-s05-slow.wav","who":"Yara","text":"What did you do there?","ar":"عملتوا إيه هناك؟","tip":{"en":"What did you joins: /wɒdʒə/.","ar":"What did you بتتصل: /wɒdʒə/."},"start":15.59,"end":17.11},
 {"id":"s06","slow":"l3s7-s06-slow.wav","who":"Tarek","text":"We went on a boat trip, we visited the temple in the evening, and we went swimming in the Nile.","ar":"عملنا رحلة مركب، وزرنا المعبد بالليل، وعمنا في النيل.","tip":{"en":"went, visited, went: keep the past clear.","ar":"went و visited و went: خلّي الماضي واضح."},"start":17.46,"end":23.82},
 {"id":"s07","slow":"l3s7-s07-slow.wav","who":"Yara","text":"What was the weather like?","ar":"الجو كان إيه؟","tip":{"en":"was is weak: /wəz/, stress on WEATHER.","ar":"was ضعيفة، والنبر على WEATHER."},"start":24.17,"end":25.97},
 {"id":"s08","slow":"l3s7-s08-slow.wav","who":"Tarek","text":"It was hot in the day, about forty degrees, but it was beautiful in the evening.","ar":"كان حر في النهار، حوالي أربعين درجة، بس كان جميل بالليل.","tip":{"en":"HOT and BEAUTIFUL carry the stress.","ar":"HOT و BEAUTIFUL عليهم النبر."},"start":26.32,"end":31.8},
 {"id":"s09","slow":"l3s7-s09-slow.wav","who":"Yara","text":"Did anything go wrong?","ar":"حصل حاجة وحشة؟","tip":{"en":"Did anything: the t joins anything.","ar":"Did anything: التاء بتتصل."},"start":32.15,"end":34.27},
 {"id":"s10","slow":"l3s7-s10-slow.wav","who":"Tarek","text":"Yes. I got a bad sunburn on the first day, and my brother got sick on the boat. But we got home fine.","ar":"أيوه. اتحرقت من الشمس جامد أول يوم، وأخويا مرض في المركب. بس وصلنا البيت تمام.","tip":{"en":"Three got phrases in one line.","ar":"تلات عبارات بـ got في سطر واحد."},"start":34.62,"end":42.66}
 ],
 src: { en: 'Lines from the conversation you heard in the Listening stage. This session\'s session has no recording of its own, so the model for every line is the device voice.', ar: 'سطور من المحادثة اللي سمعتها في الاستماع. الجلسة بتاع الجلسة دي مفيهوش تسجيل، فالموديل بصوت الجهاز في كل سطر.' }
};

/* ---------- 8. PREPARATION FOR THE NEXT LEVEL ---------- */
/* Level 3 ends here. The next step is the A2 band, Level 4, and this session for it is not on hand yet, so
 this preparation looks back over the four sessions of and 11 instead of forward. */
window.PREP = {
 "next": "exam",
 "vocab": [
  {
   "en": "watched",
   "ar": "اتفرج",
   "pct": 100,
   "ex": "We watched a movie last night.",
   "src": "audio"
  },
  {
   "en": "didn't like",
   "ar": "ما عجبنيش",
   "pct": 90,
   "ex": "I didn't like it much.",
   "src": "audio"
  },
  {
   "en": "had to",
   "ar": "كان لازم",
   "pct": 80,
   "ex": "I had to work late every night.",
   "src": "audio"
  },
  {
   "en": "got the job",
   "ar": "خدت الشغل",
   "pct": 70,
   "ex": "Great. I got the job.",
   "src": "audio"
  },
  {
   "en": "was strict",
   "ar": "كان متشدد",
   "pct": 60,
   "ex": "She was very strict.",
   "src": "audio"
  },
  {
   "en": "got lost",
   "ar": "ضعنا",
   "pct": 50,
   "ex": "We got lost in Peru.",
   "src": "audio"
  },
  {
   "en": "went snorkeling",
   "ar": "رحت سنوركلينج",
   "pct": 40,
   "ex": "I went snorkeling in Thailand.",
   "src": "audio"
  },
  {
   "en": "the weather was",
   "ar": "الجو كان",
   "pct": 30,
   "ex": "The weather was hot.",
   "src": "audio"
  }
 ],
 "errorNote": {
  "en": "The three things that go wrong most often at this level: putting the verb in the past after did (did you went), answering a question about be with did (were they nice, not did they be nice), and saying every -ed ending as /ɪd/ (worked is /t/, played is /d/, only wanted and chatted take /ɪd/).",
  "ar": "تلات حاجات بتغلط أكتر من غيرها في المستوى ده: تحط الفعل في الماضي بعد did (did you went)، وترد على سؤال be بـ did (were they nice مش did they be nice)، وتقول كل ed بـ /ɪd/ (worked فيها /t/ و played فيها /d/، و wanted و chatted بس هما اللي فيهم /ɪd/)."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "Which sentence is correct?",
   "o": [
    "Did you go to Aswan?",
    "Did you went to Aswan?",
    "Did you going to Aswan?"
   ],
   "a": 0,
   "why": {
    "en": "After did the verb is plain.",
    "ar": "بعد did الفعل أساسي."
   }
  },
  {
   "id": "q2",
   "q": "\"___ they nice?\" \"Yes, they were.\"",
   "o": [
    "Were",
    "Did",
    "Was",
    "Do"
   ],
   "a": 0,
   "why": {
    "en": "they takes were.",
    "ar": "they بتاخد were."
   }
  },
  {
   "id": "q3",
   "q": "Which word ends in /t/?",
   "o": [
    "worked",
    "played",
    "wanted"
   ],
   "a": 0,
   "why": {
    "en": "worked is /t/.",
    "ar": "worked فيها /t/."
   }
  },
  {
   "id": "q4",
   "q": "Which question asks about the length of time?",
   "o": [
    "How long were you there?",
    "Where did you go?",
    "Who did you go with?"
   ],
   "a": 0,
   "why": {
    "en": "How long asks about time.",
    "ar": "how long بتسأل عن المدة."
   }
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "A new conversation with the words for the exam",
  "ar": "محادثة جديدة بكلمات الامتحان"
 },
 "dialogue": [
  {
   "who": "Youssef",
   "text": "We went snorkeling, but I didn't like the boat.",
   "ar": "رُحنا سنوركل، بس معجبنيش المركب.",
   "audio": "prep-l3s7-s01.mp3"
  },
  {
   "who": "Mariam",
   "text": "I got lost in the old town and had to ask.",
   "ar": "تهت في البلد القديمة واضطريت أسأل.",
   "audio": "prep-l3s7-s02.mp3"
  },
  {
   "who": "Youssef",
   "text": "My teacher was strict, but I got the job.",
   "ar": "مدرسي كان متشدد، بس أخدت الشغل.",
   "audio": "prep-l3s7-s03.mp3"
  },
  {
   "who": "Mariam",
   "text": "The weather was perfect.",
   "ar": "الجو كان جميل.",
   "audio": "prep-l3s7-s04.mp3"
  }
 ],
 "readQ": {
  "id": "read1",
  "q": "How many people speak in this conversation?",
  "o": [
   "2",
   "3",
   "4",
   "5"
  ],
  "a": 0,
  "why": {
   "en": "2 people speak: Youssef and Mariam.",
   "ar": "2 أشخاص بيتكلموا: Youssef و Mariam."
  }
 },
 "marks": [
  "watched",
  "didn't like",
  "had to",
  "got the job",
  "was strict",
  "got lost",
  "went snorkeling",
  "the weather was"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Youssef",
    "Mariam",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Youssef speaks first.",
    "ar": "Youssef هو أول من يتكلم."
   }
  },
  {
   "id": "vq2",
   "q": "How many people speak in the conversation?",
   "o": [
    "Two",
    "Three",
    "Four",
    "One"
   ],
   "a": 0,
   "why": {
    "en": "Two people speak: Youssef and Mariam.",
    "ar": "شخصان يتكلمان: Youssef وMariam."
   }
  }
 ],
 "title": {
  "en": "Before the exam",
  "ar": "قبل الامتحان"
 },
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {
   "en": "Before the exam",
   "ar": "قبل الامتحان"
  },
  "file": "l3s7-prep-v2.mp4",
  "minutes": 2,
  "covers": [
   {
    "en": "The words you have just learned",
    "ar": "كلمات الجلسة التي أنهيتها"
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


/* Spaced retrieval: drawn item by item from the earlier sessions of this track, with the same answers
   and the same reasons those sessions use. */
window.RETRIEVAL = {
 "title": {
  "en": "Spaced retrieval",
  "ar": "الاسترجاع المتباعد"
 },
 "intro": {
  "en": "Language from earlier sessions and earlier levels, in situations it has never been in. Answer from memory first: the reasons come after you answer.",
  "ar": "لغة من جلسات ومستويات فاتت، في مواقف عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد الإجابة."
 },
 "pools": {
 "d1": {
  "from": {
   "en": "L3S6, L3S5",
   "ar": "جلسات قريبة"
  },
  "items": [
   {
    "id": "l3s7-r1",
    "q": "___ you tired after the hike?",
    "o": [
     "Were",
     "Was",
     "Did",
     "Are"
    ],
    "a": 0,
    "why": {
     "en": "The past of be with you is were: Were you tired?",
     "ar": "الماضي بتاع be مع you هو were: Were you tired?"
    }
   },
   {
    "id": "l3s7-r2",
    "q": "We ___ at the hotel at nine last night.",
    "o": [
     "were",
     "was",
     "did",
     "are"
    ],
    "a": 0,
    "why": {
     "en": "We takes were in the past.",
     "ar": "we بتاخد were في الماضي."
    }
   },
   {
    "id": "l3s7-r3",
    "q": "Where ___ you go on your vacation?",
    "o": [
     "did",
     "do",
     "were",
     "was"
    ],
    "a": 0,
    "why": {
     "en": "A past question with a main verb takes did, and the verb stays go.",
     "ar": "السؤال في الماضي بفعل أساسي بياخد did، والفعل يفضل go."
    }
   },
   {
    "id": "l3s7-r4",
    "q": "I ___ work late yesterday. There was a report.",
    "o": [
     "had to",
     "have to",
     "has to",
     "having to"
    ],
    "a": 0,
    "why": {
     "en": "Yesterday is past, so it is had to.",
     "ar": "كلمة yesterday ماضي، فبنقول had to."
    }
   },
   {
    "id": "l3s7-r5",
    "q": "___ you enjoy the trip?",
    "o": [
     "Did",
     "Do",
     "Were",
     "Are"
    ],
    "a": 0,
    "why": {
     "en": "Enjoy is a main verb, so the past question uses did.",
     "ar": "enjoy فعل أساسي، فالسؤال في الماضي بـ did."
    }
   }
  ]
 },
 "d3": {
  "from": {
   "en": "L3S4, L3S3",
   "ar": "جلسات أقدم"
  },
  "items": [
   {
    "id": "l3s7-r6",
    "q": "Last night I ___ dinner for my family.",
    "o": [
     "cooked",
     "cook",
     "cooking",
     "cooks"
    ],
    "a": 0,
    "why": {
     "en": "Last night is past, so the verb takes -ed: cooked.",
     "ar": "last night ماضي، فالفعل بياخد -ed: cooked."
    }
   },
   {
    "id": "l3s7-r7",
    "q": "He ___ watch the movie. He was too tired.",
    "o": [
     "didn't",
     "doesn't",
     "don't",
     "wasn't"
    ],
    "a": 0,
    "why": {
     "en": "The negative of a past main verb is didn't, and watch stays watch.",
     "ar": "النفي في الماضي بـ didn't، وwatch تفضل زي ما هي."
    }
   },
   {
    "id": "l3s7-r8",
    "q": "___ you clean the house yesterday?",
    "o": [
     "Did",
     "Do",
     "Were",
     "Are"
    ],
    "a": 0,
    "why": {
     "en": "Clean is a main verb, so the past question starts with Did.",
     "ar": "clean فعل أساسي، فالسؤال في الماضي يبدأ بـ Did."
    }
   },
   {
    "id": "l3s7-r9",
    "q": "A sandwich is a kind of ___.",
    "o": [
     "snack",
     "drink",
     "soup",
     "dessert"
    ],
    "a": 0,
    "why": {
     "en": "A sandwich is food you eat between meals: a kind of snack.",
     "ar": "الساندويتش أكل بين الوجبات: a kind of snack."
    }
   },
   {
    "id": "l3s7-r10",
    "q": "This soup is kind of ___ a drink. It is very thin.",
    "o": [
     "like",
     "as",
     "of",
     "from"
    ],
    "a": 0,
    "why": {
     "en": "The fixed phrase is kind of like.",
     "ar": "التعبير الثابت هو kind of like."
    }
   }
  ]
 },
 "d6": {
  "from": {
   "en": "L3S2, L3S1",
   "ar": "جلسات أقدم"
  },
  "items": [
   {
    "id": "l3s7-r11",
    "q": "In Italy most people speak ___.",
    "o": [
     "Italian",
     "Italy",
     "an Italian",
     "Italians"
    ],
    "a": 0,
    "why": {
     "en": "The language is Italian; Italy is the country.",
     "ar": "اللغة هي Italian، وItaly هي البلد."
    }
   },
   {
    "id": "l3s7-r12",
    "q": "We ___ take a ferry to the island. It is cheap.",
    "o": [
     "can",
     "can to",
     "cans",
     "are can"
    ],
    "a": 0,
    "why": {
     "en": "Can never takes to, and it never takes -s.",
     "ar": "can مابياخدش to ولا -s."
    }
   },
   {
    "id": "l3s7-r13",
    "q": "___ go sightseeing this afternoon.",
    "o": [
     "Let's",
     "Let",
     "Lets",
     "We let's"
    ],
    "a": 0,
    "why": {
     "en": "A suggestion with let us is Let's.",
     "ar": "الاقتراح بـ Let's."
    }
   },
   {
    "id": "l3s7-r14",
    "q": "You ___ swim here. The water is dangerous.",
    "o": [
     "can't",
     "can",
     "don't can",
     "not can"
    ],
    "a": 0,
    "why": {
     "en": "Dangerous water means you are not able: can't.",
     "ar": "المية خطرة يعني مش قادر: can't."
    }
   }
  ]
 }
}
};
