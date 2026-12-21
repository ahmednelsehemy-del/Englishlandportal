/* Level 3, Session 1. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l3s1';
window.SESSION_LEVEL = 3;
window.SESSION_N = 1;
/* English Land, Level 3, Session 1.: A wide world,: Sightseeing.
 src: "session" = from the Introduction session session, "audio" = from the recording,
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
 n: 1,
 title: { en: 'A wide world: sightseeing in the rain', ar: 'عالم واسع: نتفرج في المطر' },
 unit: { en: 'A wide world — Sightseeing', ar: 'الوحدة 9: عالم واسع — الدرس A: السياحة' }
 },
 sessions: [
 { n: 1, title: { en: 'A wide world: sightseeing in the rain', ar: 'عالم واسع: نتفرج في المطر' }, src: 'session' },
 { n: 2, title: { en: 'What you can and cannot do', ar: 'اللي تقدر تعمله واللي ما تقدرش' }, src: 'session' },
 { n: 3, title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' }, src: 'session' },
 { n: 4, title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Welcome to Level 3', ar: 'أهلاً بيك في المستوى 3' },
 lead: { en: 'Welcome to Level 3, the last level of A1. You have finished Level 2, and that is a real step. We start with a game: names on a wheel, and the name it stops on answers a question.', ar: 'أهلاً بيك في المستوى 3، آخر مستوى في A1. خلصت المستوى 2، ودي خطوة حقيقية. بنبدأ بلعبة: أسماء على عجلة، والاسم اللي تقف عنده بيجاوب على سؤال.' },
 ask: ['What is your name?', 'Where are you from?', 'What do you do?', 'Why are you learning English?'],
 tell: ['Say one thing you can do in English now that you could not do three months ago.', 'What do you want to do in English by the end of this level?'] },

 { id: 'aboutme', type: 'class', src: 'session',
 title: { en: 'Five things about me, and four numbers', ar: 'خمس حاجات عني، وأربع أرقام' },
 lead: { en: 'The teacher writes five things about himself, and one of them is not true; the class asks questions to find it. Then you write five about yourself. After that, four numbers: 179, 11, 1 and 94. Ask questions until you know what each number means.', ar: 'المدرس بيكتب خمس حاجات عن نفسه، وواحدة منهم مش صح، والفصل يسأل عشان يلاقيها. وبعدين أنت تكتب خمس حاجات عن نفسك. وبعدها أربع أرقام: 179 و 11 و 1 و 94. اسأل أسئلة لحد ما تعرف كل رقم معناه إيه.' },
 ask: ['Is it a date?', 'Is it a number of people?', 'Is it a price?', 'Why 94?'],
 tell: ['Which number was the hardest to guess?', 'What does each number mean?'] },

 { id: 'travel', type: 'class', src: 'session',
 title: { en: 'Talk about travelling', ar: 'اتكلم عن السفر' },
 lead: { en: 'Four questions, in pairs. Then three activities you would like to do in your favourite country.', ar: 'أربع أسئلة من الجلسة في أزواج. وبعدها تلات أنشطة تحب تعملها في بلدك المفضل.' },
 ask: ['Have you ever travelled abroad? Where did you go? What did you do?', 'What places have you visited inside your country?', 'What countries would you like to visit? Why?', 'What activities would you like to do in your favourite country?'],
 tell: ['Tell the class about your partner.', 'Count three things you would like to do there.'] },

 { id: 'words', type: 'phrases', src: 'audio',
 title: { en: 'Sightseeing words', ar: 'كلمات السياحة' },
 lead: { en: 'Every one of these comes from the recording you will hear in the Listening stage. Say each sentence with the recording.', ar: 'كل واحدة من دي جاية من التسجيل اللي هتسمعه في الاستماع. والجمل هي جمل التسجيل نفسه.' },
 items: [
 { en: 'a ferry', ar: 'معدية', ex: 'We can take a ferry to the Statue of Liberty.' },
 { en: 'the Statue of Liberty', ar: 'تمثال الحرية', ex: 'We can take a ferry to the Statue of Liberty.' },
 { en: 'the Empire State Building', ar: 'مبنى إمباير ستيت', ex: 'We can go to the top of the Empire State Building.' },
 { en: 'a Broadway show', ar: 'عرض برودواي', ex: 'Let\'s go to a Broadway show.' },
 { en: 'an umbrella', ar: 'شمسية', ex: 'Can we buy an umbrella?' },
 { en: 'it is raining', ar: 'الدنيا بتمطر', ex: 'Oh no, it\'s raining.' },
 { en: 'the weather', ar: 'الجو', ex: 'A ferry in this weather?' },
 { en: 'a store', ar: 'دكان', ex: 'Look, there\'s a store over there.' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: can for what is possible', ar: 'القواعد: can للحاجة الممكنة' },
 lead: { en: 'This session asks one question about this: what do we use can to express? The answer is possibility. We can take a ferry. You can\'t see anything in the rain. Can we buy an umbrella?', ar: 'الجلسة بيسأل سؤال واحد عن ده: بنستخدم can للتعبير عن إيه؟ الإجابة: الإمكانية. We can take a ferry. You can\'t see anything in the rain. Can we buy an umbrella?' },
 rows: [
 { q: 'We can take a ferry to the Statue of Liberty.',
 a: { en: 'can + the verb with no to: can take, not can to take.', ar: 'can + الفعل من غير to: can take مش can to take.' } },
 { q: 'You can\'t see anything in the rain.',
 a: { en: 'can\'t is the negative, and it is one word in speech: /kɑːnt/.', ar: 'can\'t هي النفي، وبتتقال كلمة واحدة.' } },
 { q: 'Can we buy an umbrella?',
 a: { en: 'A question with can puts can first.', ar: 'السؤال بـ can بيبدأ بـ can.' } },
 { q: 'Let\'s go to a Broadway show.',
 a: { en: 'Let\'s + verb is another way to suggest.', ar: 'Let\'s + الفعل طريقة تانية للاقتراح.' } },
 { q: 'Okay, it\'s a deal.',
 a: { en: 'Saying yes to a suggestion.', ar: 'موافقة على اقتراح.' } },
 { q: 'But first, can we buy an umbrella?',
 a: { en: 'can for asking permission, not only for possibility.', ar: 'can للاستئذان كمان، مش للإمكانية بس.' } }
 ],
 rules: [
 { en: 'can never changes: I can, he can, they can. No -s, no to.', ar: 'can مبتتغيرش: I can و he can و they can. من غير s ومن غير to.' },
 { en: 'The negative is cannot, or can\'t in speech.', ar: 'النفي cannot، أو can\'t في الكلام.' },
 { en: 'can is pronounced weak in a sentence: /kən/. can\'t is always strong. That is why can and can\'t sound different in a whole sentence.', ar: 'can بتتقال ضعيفة في الجملة، و can\'t دايمًا قوية. عشان كده بيفرقوا في الجملة.' },
 { en: 'To suggest, use can or Let\'s: We can go … / Let\'s go …', ar: 'للاقتراح استخدم can أو Let\'s.' }
 ], },

 {
 "id": "nycgame",
 "type": "game",
 "src": "auth",
 "title": {
 "en": "Game: the sightseeing words, and can",
 "ar": "لعبة: كلمات السياحة، و can"
 },
 "lead": {
 "en": "The opening game: the eight sightseeing words, and the can rule the grammar card teaches.",
 "ar": "عرض الجلسة دي هو الملف المسمى Introduction session في فولدر Level 3، وهو بيسجل نفسه Session 1. الجلسة بيفتح بلعبة على موقع خارجي، واللعبة دي اتبنت هنا من كلمات السياحة التمانية اللي في الجلسة وقاعدة can اللي في كارت القواعد."
 },
 "rules": {
 "en": "Choose the answer, then check. One point for each right answer, and you can play again.",
 "ar": "اختار الإجابة، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."
 },
 "qs": [
 {
 "q": "Which one takes people across the water?",
 "o": [
 "a ferry",
 "a store",
 "a show",
 "the weather"
 ],
 "a": 0,
 "why": {
 "en": "A ferry is the boat that crosses the water.",
 "ar": "ferry هي المعدية اللي بتعدي الماية."
 }
 },
 {
 "q": "Which one is a famous statue in New York?",
 "o": [
 "the Empire State Building",
 "the Statue of Liberty",
 "a Broadway show",
 "a ferry"
 ],
 "a": 1,
 "why": {
 "en": "The Statue of Liberty is the statue.",
 "ar": "تمثال الحرية هو التمثال."
 }
 },
 {
 "q": "Which one is a very tall building?",
 "o": [
 "a store",
 "a ferry",
 "the Empire State Building",
 "an umbrella"
 ],
 "a": 2,
 "why": {
 "en": "The Empire State Building is the tall one.",
 "ar": "الإمباير ستيت هو العمارة العالية."
 }
 },
 {
 "q": "What do you take when it is raining?",
 "o": [
 "an umbrella",
 "a store",
 "a show",
 "a ferry"
 ],
 "a": 0,
 "why": {
 "en": "When it is raining you take an umbrella.",
 "ar": "لما بتمطر بتاخد شمسية."
 }
 },
 {
 "q": "\"It is raining.\" What is the weather like?",
 "o": [
 "sunny",
 "rainy",
 "snowy",
 "hot"
 ],
 "a": 1,
 "why": {
 "en": "Raining means rainy.",
 "ar": "بتمطر معناها الجو مطير."
 }
 },
 {
 "q": "Which one is a place where you buy things?",
 "o": [
 "a show",
 "a store",
 "a ferry",
 "the weather"
 ],
 "a": 1,
 "why": {
 "en": "A store is where you buy things.",
 "ar": "store هو المكان اللي بتشتري منه."
 }
 },
 {
 "q": "\"___ we go to a Broadway show?\" It is possible.",
 "o": [
 "Can",
 "Can't",
 "Are",
 "Do"
 ],
 "a": 0,
 "why": {
 "en": "Can asks about what is possible.",
 "ar": "can بتسأل عن الممكن."
 }
 },
 {
 "q": "After can, the verb is.",
 "o": [
 "with to",
 "with -s",
 "the bare verb",
 "in the past"
 ],
 "a": 2,
 "why": {
 "en": "Can takes the bare verb: can go, can see.",
 "ar": "can بتاخد الفعل مجرد: can go و can see."
 }
 },
 {
 "q": "\"You ___ see the whole city from the top.\" It is not possible.",
 "o": [
 "can",
 "can't"
 ],
 "a": 1,
 "why": {
 "en": "Can't is the negative: it is not possible.",
 "ar": "can't هي النفي: مش ممكن."
 }
 },
 {
 "q": "Which question asks what is possible?",
 "o": [
 "Where do you live?",
 "What can we do here?",
 "How old are you?",
 "What is your name?"
 ],
 "a": 1,
 "why": {
 "en": "What can we do here? asks about possibility.",
 "ar": "What can we do here? بتسأل عن الممكن."
 }
 }
 ]
 },
 {
 "id": "aboutmerp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: five things about me, and four numbers",
 "ar": "تمثيل: خمس حاجات عني، وأربع أرقام"
 },
 "lead": {
 "en": "The opening activity. Write five things about yourself, one of them not true; your partner asks questions to find it. Then four numbers, and your partner asks until each one is explained.",
 "ar": "نشاط بداية الجلسة، بيتعمل هنا. اكتب خمس حاجات عن نفسك، واحدة منهم مش صح، وزميلك يسأل عشان يلاقيها. وبعدها أربع أرقام، وزميلك يسأل لحد ما كل رقم يتفسر."
 },
 "rules": {
 "en": "English only. Ask questions, do not just guess. Tick each step when you have done it, then swap roles.",
 "ar": "إنجليزي بس. اسأل أسئلة، ومتخمنش على طول. علّم على كل خطوة بعد ما تعملها، وبعدين اتبادلوا الأدوار."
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
 "role": "A: you tell",
 "brief": "Write five things, one false, and four numbers.",
 "tasks": [
 "Write five sentences about yourself: family, job, city, food, a trip.",
 "Make one of the five not true.",
 "Read all five to your partner without saying which is false.",
 "Write four numbers about yourself, for example 179, 11, 1 and 94.",
 "Answer your partner's questions about the numbers."
 ],
 "phrases": [
 "I have.",
 "I have been to.",
 "My favourite. is."
 ]
 },
 {
 "role": "B: you ask",
 "brief": "Ask questions until you find the false one.",
 "tasks": [
 "Listen to all five sentences.",
 "Ask two questions about each sentence.",
 "Say which one you think is false, and why.",
 "Ask questions about the four numbers until you know what each one means.",
 "Then swap roles and write your own five."
 ],
 "phrases": [
 "Is it true that.?",
 "How often.?",
 "What does 179 mean?"
 ]
 }
 ]
 },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Grammar: every question in the grammar part again, and say the rule behind each answer.', ar: 'قواعد: كل سؤال في جزء القواعد تاني، وقول القاعدة اللي ورا كل إجابة.' },
 { en: 'Shadowing task: listen again and speak with the recording, on this page.', ar: 'مهمة التقليد الصوتي: اسمع تاني واتكلم مع التسجيل مع التسجيل ده.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Writing: your paragraph about a rainy day again, and add one thing you can do in the evening.', ar: 'كتابة: فقرتك عن اليوم المطير تاني، وزوّد حاجة واحدة تقدر تعملها بالليل.' },
 { en: "Write six lines of a conversation in New York with can and can't, then say them out loud with a partner.", ar: "اكتب ست سطور محادثة في نيويورك بـ can و can't، وبعدين قولهم بصوت عالي مع زميل." }
 ] }
 ] },
 { id: 'clip', type: 'clip', src: 'audio',
 title: { en: 'The recording ', ar: 'التسجيل من النص' },
 lead: { en: 'The recording. Play it here in the lecture; the listening stage then gives you a new conversation on the same language.', ar: 'التسجيل نفسه ل، اللي الدرس مبني عليه: إيما وإيثان في نيويورك في يوم مطير. شغّله هنا في المحاضرة، وبعدها مرحلة الاستماع بتديك محادثة جديدة على نفس اللغة.' },
 audio: 'l3s1-a1.mp3',
 lines: [
 { en: 'Oh no, it\'s raining.', ar: 'لأ، الدنيا بتمطر.' },
 { en: 'What can you do in New York on a day like this?', ar: 'تعمل إيه في نيويورك في يوم زي ده؟' },
 { en: 'Oh, come on. You can do a million things.', ar: 'يا راجل. تقدر تعمل مليون حاجة.' },
 { en: 'We can take a ferry to the Statue of Liberty.', ar: 'نقدر ناخد معدية لتمثال الحرية.' },
 { en: 'A ferry in this weather?', ar: 'معدية في الجو ده؟' },
 { en: 'Well, we can go to the top of the Empire State Building.', ar: 'طيب نقدر نطلع فوق مبنى إمباير ستيت.' },
 { en: 'But you can\'t see anything in the rain.', ar: 'بس ما تقدرش تشوف حاجة في المطر.' },
 { en: 'Let\'s go to a Broadway show. There are shows on Wednesday afternoons.', ar: 'يلا نروح عرض برودواي. فيه عروض بعد الضهر يوم الأربع.' },
 { en: 'Okay, it\'s a deal. But first, can we buy an umbrella?', ar: 'تمام، اتفقنا. بس الأول، نقدر نشتري شمسية؟' },
 { en: 'Sure we can. Look, there\'s a store over there.', ar: 'أكيد نقدر. بص، فيه دكان هناك.' }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Grammar only: can and can\'t, questions with can, Let\'s for suggestions, and what can means.', ar: 'قواعد بس: can و can\'t، والأسئلة بـ can، و Let\'s للاقتراح، ومعنى can.' },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: 'Words only: the sightseeing words from the recording, a ferry, a statue, a show, an umbrella, the weather.', ar: 'كلمات بس: كلمات السياحة من التسجيل، المعدية والتمثال والجلسة والشمسية والجو.' },
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "can",
  "q": "We ___ take a ferry to the Statue of Liberty.",
  "o": [
   "can",
   "can to",
   "cans",
   "are can"
  ],
  "a": 0,
  "why": "Can is followed by the verb with no to: can take.",
  "ar": "بعد can الفعل بييجي بدون to: can take.",
  "w": [
   "",
   "To never comes after can: can take, not can to take.",
   "Can never takes -s, even with he, she or it.",
   "Are can puts two verbs together; can is enough."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "can",
  "q": "She ___ speak three languages.",
  "o": [
   "can",
   "cans",
   "can to",
   "is can"
  ],
  "a": 0,
  "why": "Can never takes -s, even with she: she can speak.",
  "ar": "can مبتاخدش -s حتى مع she: she can speak.",
  "w": [
   "",
   "Can never takes -s, even with he, she or it.",
   "To never comes after can.",
   "Is can puts two verbs together; can is enough."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "can't",
  "q": "You ___ see anything in the rain.",
  "o": [
   "can't",
   "don't can",
   "not can",
   "can't to"
  ],
  "a": 0,
  "why": "The negative of can is can't: you can't see.",
  "ar": "نفي can هو can't: you can't see.",
  "w": [
   "",
   "Don't cannot be followed by can; the negative of can is can't.",
   "Not cannot stand before can on its own.",
   "To never comes after can or can't."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "questions",
  "q": "___ we buy an umbrella?",
  "o": [
   "Can",
   "Do can",
   "Are",
   "Is"
  ],
  "a": 0,
  "why": "A question with can starts with Can: can we buy.",
  "ar": "السؤال بـ can بيبدأ بـ Can: can we buy.",
  "w": [
   "",
   "Do cannot be followed by can; one auxiliary is enough.",
   "Are would need an -ing form, and buy is a plain verb.",
   "Is goes with he, she and it, not with we."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "questions",
  "q": "You need help with a letter. \"___ you read this for me?\" \"Yes, of course.\"",
  "o": [
   "Can",
   "Are",
   "Do",
   "Is"
  ],
  "a": 0,
  "why": "Can asks here what the other person is able to do for you.",
  "ar": "can هنا بتسأل عن قدرة الشخص إنه يساعدك.",
  "w": [
   "",
   "Are would need an -ing form or an adjective after it.",
   "Do would ask about a habit, not ask for help now.",
   "Is goes with he, she and it, not with you."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "suggestions",
  "q": "___ go to a Broadway show.",
  "o": [
   "Let's",
   "Let",
   "We let",
   "Let us to"
  ],
  "a": 0,
  "why": "Let's plus the verb makes a suggestion.",
  "ar": "Let's وبعدها الفعل بتعمل اقتراح.",
  "w": [
   "",
   "Let on its own needs an object, as in let us, and this sentence has none.",
   "We let means we allow someone, which is not a suggestion.",
   "To never comes after let's."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "suggestions",
  "q": "\"Let's go to a show.\" \"Okay, ___.\"",
  "o": [
   "it's a deal",
   "it is deal",
   "a deal is",
   "deal it"
  ],
  "a": 0,
  "why": "It's a deal says yes to the suggestion.",
  "ar": "it's a deal معناها موافق على الاقتراح.",
  "w": [
   "",
   "It is deal is missing the article.",
   "A deal is needs something after it.",
   "Deal it puts the words in the wrong order."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "can",
  "q": "You have a ticket, so you ___ go in.",
  "o": [
   "can",
   "can't",
   "aren't",
   "don't"
  ],
  "a": 0,
  "why": "The ticket makes it possible, so can.",
  "ar": "التذكرة بتخلي الدخول ممكن، فبنقول can.",
  "w": [
   "",
   "Can't would mean it is impossible, and the ticket says it is possible.",
   "Aren't needs an -ing form or an adjective.",
   "Don't needs a main verb, and go already has can."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "can / can't",
  "q": "It is raining and you have no umbrella. You ___ go out now.",
  "o": [
   "can't",
   "can",
   "don't",
   "aren't"
  ],
  "a": 0,
  "why": "No umbrella in the rain makes it impossible, so can't.",
  "ar": "مفيش شمسية والمطر بينزل، فمش ممكن، يعني can't.",
  "w": [
   "",
   "Can would say it is possible, and the rain says it is not.",
   "Don't needs a main verb, and go already has its own.",
   "Aren't needs an -ing form or an adjective."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "can / can't",
  "q": "There is a store over there, so we ___ buy an umbrella.",
  "o": [
   "can",
   "can't",
   "aren't",
   "don't"
  ],
  "a": 0,
  "why": "The store is there, so buying is possible: can.",
  "ar": "المحل موجود، فالشراء ممكن: can.",
  "w": [
   "",
   "Can't would mean it is impossible, and the store is right there.",
   "Aren't needs an -ing form or an adjective.",
   "Don't needs a main verb, and buy already has can."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "can / can't",
  "q": "Which sentence is correct?",
  "o": [
   "He can't come today.",
   "He can't to come today.",
   "He not can come today.",
   "He doesn't can come today."
  ],
  "a": 0,
  "why": "Can't is followed by the verb with nothing between them.",
  "ar": "بعد can't الفعل بييجي على طول من غير حاجة بينهم.",
  "w": [
   "",
   "To never comes after can't.",
   "Not comes after can, not before it.",
   "Doesn't cannot be followed by can."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "can / can't",
  "q": "Which question asks about ability?",
  "o": [
   "Can you swim?",
   "Are you swimming?",
   "Do you swim now?",
   "Is swim you?"
  ],
  "a": 0,
  "why": "Can you swim asks what you are able to do.",
  "ar": "can you swim بتسأل انت قادر تعمل إيه.",
  "w": [
   "",
   "Are you swimming asks what you are doing now.",
   "Do you swim now asks about a habit at this time.",
   "Is swim you puts the words in the wrong order and has no subject."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Sightseeing",
  "q": "You cross the water on it.",
  "o": [
   "a ferry",
   "a store",
   "an umbrella",
   "a show"
  ],
  "a": 0,
  "why": "A ferry carries people across the water.",
  "ar": "الـ ferry بينقل الناس عبر المية.",
  "w": [
   "",
   "A store is a shop on land.",
   "An umbrella keeps the rain off you.",
   "A show is something you watch."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Sightseeing",
  "q": "It is a very tall building in New York.",
  "o": [
   "the Empire State Building",
   "the Statue of Liberty",
   "a Broadway show",
   "a ferry"
  ],
  "a": 0,
  "why": "The Empire State Building is the very tall building in New York.",
  "ar": "الإمباير ستيت هو العمارة العالية في نيويورك.",
  "w": [
   "",
   "The Statue of Liberty is a statue in the harbour, not a building.",
   "A Broadway show is a theatre show.",
   "A ferry is a boat."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Sightseeing",
  "q": "It is a very big statue in New York harbour.",
  "o": [
   "the Statue of Liberty",
   "the Empire State Building",
   "a store",
   "a ferry"
  ],
  "a": 0,
  "why": "The Statue of Liberty is the big statue in the harbour.",
  "ar": "تمثال الحرية هو التمثال الكبير في المينا.",
  "w": [
   "",
   "The Empire State Building is a tall building, not a statue.",
   "A store is a shop.",
   "A ferry is a boat."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Sightseeing",
  "q": "You watch actors and music there in the evening.",
  "o": [
   "a Broadway show",
   "a store",
   "a ferry",
   "the weather"
  ],
  "a": 0,
  "why": "A Broadway show is a theatre show with actors and music.",
  "ar": "الـ Broadway show عرض مسرحي فيه ممثلين ومزيكا.",
  "w": [
   "",
   "A store is a shop.",
   "A ferry is a boat.",
   "The weather is the rain or the sun, not a place."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Weather",
  "q": "You open it when it rains.",
  "o": [
   "an umbrella",
   "a ferry",
   "a show",
   "a store"
  ],
  "a": 0,
  "why": "An umbrella keeps the rain off you.",
  "ar": "الشمسية بتحميك من المطر.",
  "w": [
   "",
   "A ferry is a boat.",
   "A show is something you watch.",
   "A store is a shop."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Weather",
  "q": "Water is falling from the sky. It is ___.",
  "o": [
   "raining",
   "sunny",
   "snowing",
   "windy"
  ],
  "a": 0,
  "why": "Water falling from the sky is rain, so it is raining.",
  "ar": "لما المية تنزل من السما، يبقى بتنطر.",
  "w": [
   "",
   "Sunny means the sun is shining.",
   "Snowing means snow is falling, and snow is not water.",
   "Windy means the wind is strong, not that water is falling."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Places",
  "q": "You buy things in it.",
  "o": [
   "a store",
   "a ferry",
   "a show",
   "the weather"
  ],
  "a": 0,
  "why": "A store sells things.",
  "ar": "المحل بيبيع حاجات.",
  "w": [
   "",
   "A ferry is a boat.",
   "A show is something you watch.",
   "The weather is the rain or the sun."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Places",
  "q": "The highest part of a building is its ___.",
  "o": [
   "top",
   "store",
   "ferry",
   "deal"
  ],
  "a": 0,
  "why": "The highest part of a building is the top.",
  "ar": "أعلى حتة في العمارة هي القمة: the top.",
  "w": [
   "",
   "A store is a shop inside the building.",
   "A ferry is a boat.",
   "A deal is an agreement."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Phrases",
  "q": "\"It's a deal\" means ___.",
  "o": [
   "I agree",
   "I do not agree",
   "I do not know",
   "It is expensive"
  ],
  "a": 0,
  "why": "It's a deal closes a suggestion, so it means I agree.",
  "ar": "it's a deal بتقفل الاقتراح، يعني موافق.",
  "w": [
   "",
   "It's a deal says yes, not no.",
   "It says nothing about knowing or not knowing.",
   "It says nothing about the price."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Phrases",
  "q": "\"A ferry in this weather?\" shows the person ___.",
  "o": [
   "does not like the idea",
   "loves the idea",
   "is asking the price",
   "is offering to pay"
  ],
  "a": 0,
  "why": "Repeating the idea as a question in bad weather shows the person does not like it.",
  "ar": "تكرار الفكرة كسؤال في جو وحش بيوري إنه مش حابب الفكرة.",
  "w": [
   "",
   "Loving the idea would sound positive, and the weather makes it a bad plan.",
   "The sentence asks nothing about the price.",
   "The sentence offers no money."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Sightseeing",
  "q": "You go there to see famous places and take photographs. You go ___.",
  "o": [
   "sightseeing",
   "shopping",
   "swimming",
   "working"
  ],
  "a": 0,
  "why": "Going to see famous places is going sightseeing.",
  "ar": "إنك تروح تشوف أماكن مشهورة هو sightseeing.",
  "w": [
   "",
   "Shopping is buying things.",
   "Swimming is in the water.",
   "Working is your job."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Phrases",
  "q": "The opposite of \"It's a deal\" is ___.",
  "o": [
   "No, thanks",
   "I agree",
   "Okay",
   "Sure"
  ],
  "a": 0,
  "why": "It's a deal means yes, so its opposite is a refusal.",
  "ar": "it's a deal معناها موافق، فعكسها رفض.",
  "w": [
   "",
   "I agree means the same as it's a deal.",
   "Okay means the same as it's a deal.",
   "Sure means the same as it's a deal."
  ]
 }
]
};

/* ---------- 3. LISTENING ---------- */
/* A conversation written for the platform. The recording. */
window.LISTEN = {
 "title": {
  "en": "Listening: a day out in Cairo",
  "ar": "الاستماع: يوم خروج في القاهرة"
 },
 "lead": {
  "en": "A new conversation: a visitor has one free day in Cairo and a friend plans it with can, can't and let's.",
  "ar": "محادثة جديدة مكتوبة للجلسة دي: زائر عنده يوم فاضي في القاهرة وصاحبه بيخططه بـ can و can't و let's. وهي مش التسجيل؛ التسجيل في المحاضرة."
 },
 "src": {
  "en": "Written for this session, using can, can't and the sightseeing words from the lecture.",
  "ar": "مكتوبة للجلسة دي، وبتستخدم can و can't وكلمات السياحة من المحاضرة."
 },
 "people": {
  "Salma": {
   "en": "Salma",
   "ar": "سلمى"
  },
  "Tom": {
   "en": "Tom",
   "ar": "توم"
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
    "en": "Tom has one day in Cairo. Listen for three things: what Salma suggests first, why they cannot do it, and what they agree on at the end.",
    "ar": "توم عنده يوم واحد في القاهرة. اسمع تلات حاجات: سلمى اقترحت إيه الأول، وليه ما يقدروش يعملوه، واتفقوا على إيه في الآخر."
   },
   "phrase": "So I have one free day. What can we do?",
   "line": "l01",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"can\" is weak and short, /kən/, and the question rises at the end.",
    "ar": "«can» ضعيفة وقصيرة /kən/، والسؤال بيطلع في آخره."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلمات بتتصل إزاي"
   },
   "body": {
    "en": "The two words that carry this lesson are can and can't, and in fast speech they are not the same length at all. can is short and weak, /kən/: \"we kən go\". can't is long and strong, /kɑːnt/, and it takes the stress: \"we CAN'T go\". Listen for the length and the stress, not for the letter t. Two more joins: \"let's go\" is /letsɡəʊ/ as one word, and \"what can we\" runs together as /ˈwɒtkənwi/.",
    "ar": "الكلمتين اللي عليهم الدرس هما can و can't، وفي الكلام السريع طولهم مختلف خالص. can قصيرة وضعيفة، و can't طويلة وقوية وبتاخد النبر. اسمع الطول والنبر، مش حرف الـ t. وفيه اتصالين كمان: let's go كلمة واحدة، و what can we بتتصل."
   },
   "phrase": "No, it isn't. It is closed on Mondays. So we can't go there today.",
   "line": "l04",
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
    "en": "\"can't\" is long and strong, /kɑːnt/, and it takes the stress: we CAN'T go there.",
    "ar": "«can't» طويلة وقوية /kɑːnt/ وعليها النبرة: we CAN'T go there."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The suggestions",
    "ar": "الاقتراحات"
   },
   "body": {
    "en": "Salma suggests with can and with let's, and Tom answers with can't and with a reason. Listen for the shape: a suggestion, then a reason, then the next suggestion.",
    "ar": "سلمى بتقترح بـ can و let's، وتوم بيرد بـ can't وبسبب. اسمع الشكل: اقتراح، وبعده سبب، وبعده اقتراح تاني."
   },
   "phrase": "Let's go to the market in the evening. You can buy gifts there, and we can eat outside.",
   "line": "l08",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"Let's\" runs together as /lets/, and both \"can\"s in the line are weak: /kən/.",
    "ar": "«Let's» بتتقال /lets/، والـ can الاتنين في السطر ضعيفة: /kən/."
   }
  }
 ],
 "dlg": {
  "audio": "l3s1-listen.mp3",
  "tts": true,
  "note": {
   "en": "Salma lives in Cairo; Tom is visiting for two days and has one free day. Ten lines.",
   "ar": "سلمى ساكنة في القاهرة، وتوم زائر ليومين وعنده يوم فاضي واحد. عشر سطور."
  },
  "lines": [
   {
    "id": "l01",
    "who": "Tom",
    "text": "So I have one free day. What can we do?",
    "ar": "يعني عندي يوم فاضي واحد. نعمل إيه؟",
    "tip": {
     "en": "can is weak; the question rises at the end.",
     "ar": "can ضعيفة، والسؤال يرتفع في الآخر."
    },
    "start": 0.35,
    "end": 4.15
   },
   {
    "id": "l02",
    "who": "Salma",
    "text": "We can go to the museum first. It is near here.",
    "ar": "نقدر نروح المتحف الأول. قريب من هنا.",
    "tip": {
     "en": "we can runs together: /wiːkən/.",
     "ar": "we can بتتصل."
    },
    "start": 4.5,
    "end": 7.98
   },
   {
    "id": "l03",
    "who": "Tom",
    "text": "I can't today, I think. Is it open on Monday?",
    "ar": "ما أقدرش النهاردة أظن. هو مفتوح يوم الاتنين؟",
    "tip": {
     "en": "can't is long and strong: the point of the lesson.",
     "ar": "can't طويلة وقوية: هدف الدرس."
    },
    "start": 8.33,
    "end": 12.45
   },
   {
    "id": "l04",
    "who": "Salma",
    "text": "No, it isn't. It is closed on Mondays. So we can't go there today.",
    "ar": "لأ مش مفتوح. مقفول يوم الاتنين. يعني ما نقدرش نروح النهاردة.",
    "tip": {
     "en": "Two can'ts in one answer, both stressed.",
     "ar": "can't مرتين في إجابة واحدة، والاتنين عليهم نبر."
    },
    "start": 12.8,
    "end": 17.88
   },
   {
    "id": "l05",
    "who": "Tom",
    "text": "Okay. Can we take a boat on the river?",
    "ar": "طيب. نقدر ناخد مركب في النهر؟",
    "tip": {
     "en": "Can we.: voice up on the question.",
     "ar": "Can we …: ارفع صوتك في السؤال."
    },
    "start": 18.23,
    "end": 21.79
   },
   {
    "id": "l06",
    "who": "Salma",
    "text": "Yes, we can. There is a boat every twenty minutes, and you can see the whole city from the water.",
    "ar": "أيوه نقدر. فيه مركب كل عشرين دقيقة، وتقدر تشوف المدينة كلها من المية.",
    "tip": {
     "en": "Yes, we can: the can is strong here because it is the answer.",
     "ar": "Yes, we can: الـ can قوية هنا لأنها الإجابة."
    },
    "start": 22.14,
    "end": 27.86
   },
   {
    "id": "l07",
    "who": "Tom",
    "text": "That sounds great. And in the evening?",
    "ar": "ده يبان حلو. وبالليل؟",
    "tip": {
     "en": "Short, rising.",
     "ar": "قصير ويرتفع."
    },
    "start": 28.21,
    "end": 30.85
   },
   {
    "id": "l08",
    "who": "Salma",
    "text": "Let's go to the market in the evening. You can buy gifts there, and we can eat outside.",
    "ar": "يلا نروح السوق بالليل. تقدر تشتري هدايا هناك، ونقدر ناكل برة.",
    "tip": {
     "en": "Let's go as one word; can in the middle is weak.",
     "ar": "let's go كلمة واحدة، و can في النص ضعيفة."
    },
    "start": 31.2,
    "end": 36.56
   },
   {
    "id": "l09",
    "who": "Tom",
    "text": "Perfect. And can I buy the boat ticket online?",
    "ar": "تمام. وأقدر أشتري تذكرة المركب أونلاين؟",
    "tip": {
     "en": "can I: quick and polite.",
     "ar": "can I سريعة ومؤدبة."
    },
    "start": 36.91,
    "end": 40.39
   },
   {
    "id": "l10",
    "who": "Salma",
    "text": "Yes, you can. But you can't buy it after six, so do it now.",
    "ar": "أيوه تقدر. بس ما تقدرش تشتريها بعد ستة، فاعملها دلوقتي.",
    "tip": {
     "en": "can then can't: listen for the length change.",
     "ar": "can وبعدها can't: اسمع فرق الطول."
    },
    "start": 40.74,
    "end": 45.58
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "plan",
   "q": {
    "en": "How many free days does Tom have?",
    "ar": "توم عنده كام يوم فاضي؟"
   },
   "o": [
    "One",
    "Two",
    "Three"
   ],
   "a": 0,
   "why": {
    "en": "He says: I have one free day.",
    "ar": "بيقول: I have one free day."
   }
  },
  {
   "id": "q2",
   "item": "plan",
   "q": {
    "en": "What does Salma suggest first?",
    "ar": "سلمى اقترحت إيه الأول؟"
   },
   "o": [
    "The museum",
    "The market",
    "A boat on the river"
   ],
   "a": 0,
   "why": {
    "en": "She says: We can go to the museum first.",
    "ar": "بتقول: We can go to the museum first."
   }
  },
  {
   "id": "q3",
   "item": "plan",
   "q": {
    "en": "Why can't they go to the museum?",
    "ar": "ليه ما يقدروش يروحوا المتحف؟"
   },
   "o": [
    "It is closed on Mondays",
    "It is too expensive",
    "It is too far"
   ],
   "a": 0,
   "why": {
    "en": "Salma says: It is closed on Mondays.",
    "ar": "بتقول: It is closed on Mondays."
   }
  },
  {
   "id": "q4",
   "item": "plan",
   "q": {
    "en": "What do they decide to do in the day?",
    "ar": "قرروا يعملوا إيه في النهار؟"
   },
   "o": [
    "Take a boat on the river",
    "Go to the museum",
    "Go shopping"
   ],
   "a": 0,
   "why": {
    "en": "Tom asks: Can we take a boat on the river? and Salma says yes.",
    "ar": "توم بيسأل عن المركب وسلمى بتقول أيوه."
   }
  },
  {
   "id": "q5",
   "item": "plan",
   "q": {
    "en": "How often is there a boat?",
    "ar": "المركب كل قد إيه؟"
   },
   "o": [
    "Every twenty minutes",
    "Every hour",
    "Every ten minutes"
   ],
   "a": 0,
   "why": {
    "en": "She says: There is a boat every twenty minutes.",
    "ar": "بتقول: every twenty minutes."
   }
  },
  {
   "id": "q6",
   "item": "plan",
   "q": {
    "en": "What can they do in the evening?",
    "ar": "يعملوا إيه بالليل؟"
   },
   "o": [
    "Go to the market, buy gifts and eat outside",
    "Go to the museum",
    "Stay at home"
   ],
   "a": 0,
   "why": {
    "en": "Salma says: Let's go to the market. You can buy gifts there, and we can eat outside.",
    "ar": "سلمى بتقول: يلا نروح السوق، تشتري هدايا وناكل برة."
   }
  },
  {
   "id": "q7",
   "item": "detail",
   "q": {
    "en": "When can't Tom buy the boat ticket?",
    "ar": "توم ما يقدرش يشتري التذكرة امتى؟"
   },
   "o": [
    "After six",
    "Before six",
    "On Monday"
   ],
   "a": 0,
   "why": {
    "en": "Salma says: you can't buy it after six.",
    "ar": "سلمى بتقول: you can't buy it after six."
   }
  },
  {
   "id": "q8",
   "item": "sound",
   "q": {
    "en": "In this conversation, which word is long and strong?",
    "ar": "في المحادثة دي، أنهي كلمة طويلة وقوية؟"
   },
   "o": [
    "can't",
    "can",
    "the"
   ],
   "a": 0,
   "why": {
    "en": "can't is always strong; can is weak in a sentence.",
    "ar": "can't دايمًا قوية، و can ضعيفة في الجملة."
   }
  },
  {
   "id": "q9",
   "item": "sound",
   "q": {
    "en": "How does \"we can\" sound?",
    "ar": "we can بتتقال إزاي؟"
   },
   "o": [
    "Like one word, /wiːkən/",
    "Like two clear words",
    "Like \"we cann\""
   ],
   "a": 0,
   "why": {
    "en": "we can runs together as one word.",
    "ar": "we can بتتصل كلمة واحدة."
   }
  },
  {
   "id": "q10",
   "item": "meaning",
   "q": {
    "en": "\"Yes, we can\" answers which question?",
    "ar": "\"Yes, we can\" بترد على أنهي سؤال؟"
   },
   "o": [
    "Can we take a boat?",
    "What is the museum?",
    "Where is the market?"
   ],
   "a": 0,
   "why": {
    "en": "It answers Can we take a boat on the river?",
    "ar": "بترد على Can we take a boat on the river?"
   }
  }
 ]
};

/* ---------- 4. READING (written for this session, from the recording's own sentences) ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'A rainy day in New York', ar: 'يوم مطير في نيويورك' },
 text: [
 'Emma and Ethan are in New York for a week. On Wednesday it rains all morning. Emma looks out of the window and says: Oh no, it\'s raining. What can you do in New York on a day like this?',
 'Ethan says you can do a million things. We can take a ferry to the Statue of Liberty, he says. Emma does not like the idea: a ferry in this weather? So Ethan suggests the top of the Empire State Building. But you can\'t see anything in the rain, Emma says, and she is right.',
 'Then Ethan has a better idea: let\'s go to a Broadway show. There are shows on Wednesday afternoons, so they can go today. Okay, it\'s a deal, says Emma. But first, can we buy an umbrella? Sure we can, says Ethan. Look, there\'s a store over there.'
 ],
 "qs": [
  {"id": "g1", "q": {"en": "Where are Emma and Ethan?", "ar": "إيما وإيثان فين؟"}, "o": ["In New York", "In Cairo", "In London"], "a": 0,
   "why": {"en": "The first line: they are in New York for a week.", "ar": "أول سطر: هما في نيويورك لمدة أسبوع."}},
  {"id": "g2", "q": {"en": "What is the weather like?", "ar": "الجو عامل إيه؟"}, "o": ["It is raining", "It is sunny", "It is snowing"], "a": 0,
   "why": {"en": "On Wednesday it rains all morning, and Emma says: Oh no, it is raining.", "ar": "يوم الأربع يوم الدنيا بتمطر الصبح كله، وإيما بتقول: Oh no, it is raining."}},
  {"id": "g3", "q": {"en": "How many of Ethan's ideas does Emma say no to, and why?", "ar": "كام فكرة من أفكار إيثان إيما رفضتها، وليه؟"}, "o": ["Two: the ferry and the Empire State Building, because of the rain", "One: the ferry, because of the rain", "Two: the Empire State Building and the show, because of the rain", "Three: the ferry, the Empire State Building and the show, because of the rain"], "a": 0,
   "why": {"en": "Two ideas are turned down: the ferry, because of the weather, and the Empire State Building, because you cannot see anything in the rain. The show is not turned down: Emma says it is a deal.", "ar": "فكرتين مرفوضتين: المعدية بسبب الجو، والإمباير ستيت لأنك مش هتشوف حاجة في المطر. العرض مااترفضش: إيما قالت it is a deal."}},{ id: 'r1', q: 'How long are Emma and Ethan in New York?',
 o: ['For a week', 'For a day', 'For a month'], a: 0,
 why: { en: 'The text says they are there for a week.', ar: 'النص بيقول إنهم هناك لمدة أسبوع.' } },
 { id: 'r2', q: 'Why can\'t they take the ferry?',
 o: ['Because of the weather', 'Because it is Wednesday', 'Because it is expensive'], a: 0,
 why: { en: 'Emma says: A ferry in this weather?', ar: 'إيما بتقول: A ferry in this weather?' } },
 { id: 'r3', q: 'What is the problem with the Empire State Building?',
 o: ['You can\'t see anything in the rain', 'It is closed on Wednesday', 'It is too far from the store'], a: 0,
 why: { en: 'Emma says: you can\'t see anything in the rain.', ar: 'إيما بتقول: you can\'t see anything in the rain.' } },
 { id: 'r4', q: 'Why can they go to a show today?',
 o: ['Because there are shows on Wednesday afternoons', 'Because the shows are free', 'Because the rain stops'], a: 0,
 why: { en: 'The text says there are shows on Wednesday afternoons.', ar: 'النص بيقول فيه عروض بعد الضهر يوم الأربع.' } },
 { id: 'r5', q: 'What does Emma want to buy first?',
 o: ['An umbrella', 'A ticket', 'A coffee'], a: 0,
 why: { en: 'She asks: can we buy an umbrella?', ar: 'بتسأل: can we buy an umbrella?' } },
 { id: 'r6', q: 'Where is the store?',
 o: ['Over there, near them', 'At the station', 'Inside the theatre'], a: 0,
 why: { en: 'Ethan says: Look, there\'s a store over there.', ar: 'إيثان بيقول: there\'s a store over there.' } }
 ],
 personal: {
 q: { en: 'It is raining in your city. Write three things you can do, and one thing you can\'t do.', ar: 'الدنيا بتمطر في مدينتك. اكتب تلات حاجات تقدر تعملها، وحاجة واحدة ما تقدرش.' },
 help: [
 { en: 'Start with: When it rains in my city, we can …', ar: 'ابدأ بـ: When it rains in my city, we can …' },
 { en: 'Then the negative: We can\'t …', ar: 'وبعدها النفي: We can\'t …' },
 { en: 'Say where: You can go to …', ar: 'وقول فين: You can go to …' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences: a rainy day in your city, three things you can do and one thing you can\'t, and what you decide to do.', ar: 'اكتب فقرة من تماني جمل: يوم مطير في مدينتك، تلات حاجات تقدر تعملها وحاجة ما تقدرش، وقررت تعمل إيه.' },
 help: [
 { en: 'Use can and can\'t in every sentence about what is possible.', ar: 'استخدم can و can\'t في كل جملة عن الممكن.' },
 { en: 'Suggest with Let\'s … and answer with It\'s a deal.', ar: 'اقترح بـ Let\'s … ورد بـ It\'s a deal.' },
 { en: 'Use the sightseeing words: a ferry, a show, a store, an umbrella.', ar: 'استخدم كلمات السياحة: a ferry و a show و a store و an umbrella.' }
 ],
 starters: ['When it rains in my city, …', 'We can …', 'We can\'t …', 'Let\'s go to …', 'It\'s a deal.', 'You can buy …'],
 phrases: ['we can', 'we can\'t', 'Let\'s', 'It\'s a deal', 'you can'],
 model: 'When it rains in my city, we can do a lot of things. We can go to a museum, and we can drink tea in a small cafe. We can\'t go to the beach, because the sea is cold and the wind is strong. We can\'t take a ferry either. Let\'s go to a show in the evening, I say to my friend, and she answers: it\'s a deal. But first we can buy an umbrella at the store near the station. Then we walk to the theatre together. I like rainy days in Cairo.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 tips: [
 { en: 'Use can and can\'t in every answer.', ar: 'استخدم can و can\'t في كل إجابة.' },
 { en: 'Answer in full sentences: We can take a ferry.', ar: 'أجب بجمل كاملة: We can take a ferry.' },
 { en: 'If you stop, give one more thing you can do.', ar: 'لو وقفت، هات حاجة تانية تقدر تعملها.' }
 ],
 qs: [
 { id: 's1', q: 'What can you do in your city on a rainy day?',
 qAr: 'تعمل إيه في مدينتك في يوم مطير؟',
 use: ['We can …', 'We can\'t …'],
 model: 'We can go to a mall or a museum. We can drink tea in a cafe, and we can stay at home and watch a film. We can\'t go to the beach.',
 modelAr: 'نقدر نروح مول أو متحف. ونشرب شاي في كافيه، ونقعد في البيت نتفرج على فيلم. وما نقدرش نروح البحر.' },
 { id: 's2', q: 'Have you ever travelled abroad? Where did you go, and what did you do?',
 qAr: 'سافرت برة قبل كده؟ رحت فين، وعملت إيه؟',
 use: ['I have travelled to …', 'I went to … and I …'],
 model: 'I have travelled to Saudi Arabia. I went to Mecca with my family, and we visited the city for a week.',
 modelAr: 'سافرت السعودية. رحت مكة مع عيلتي، وزارنا المدينة أسبوع.' },
 { id: 's3', q: 'What places have you visited inside your country?',
 qAr: 'أماكن إيه زرتها جوة بلدك؟',
 use: ['I have visited …', 'I went to … last year.'],
 model: 'I have visited Alexandria and Luxor. In Luxor I saw the temples, and in Alexandria we walked by the sea.',
 modelAr: 'زرت إسكندرية والأقصر. في الأقصر شفت المعابد، وفي إسكندرية مشينا على البحر.' },
 { id: 's4', q: 'What countries would you like to visit, and why?',
 qAr: 'بلاد إيه تحب تزورها، وليه؟',
 use: ['I would like to visit … because …'],
 model: 'I would like to visit Japan because I like the food and the trains. I would also like to see Turkey.',
 modelAr: 'أحب أزور اليابان لأني بحب الأكل والقطارات. وكمان أحب أشوف تركيا.' },
 { id: 's5', q: 'Three activities you would like to do in your favourite country.',
 qAr: 'تلات أنشطة تحب تعملها في بلدك المفضل.',
 use: ['I would like to …', 'I want to try …'],
 model: 'In Turkey I would like to visit Istanbul, eat baklava, and take a boat on the sea.',
 modelAr: 'في تركيا أحب أزور إسطنبول، وآكل بقلاوة، وأركب مركب في البحر.' },
 { id: 's6', q: 'What can you do in English now, and what can\'t you do yet?',
 qAr: 'تعمل إيه بالإنجليزي دلوقتي، وإيه اللي ما تقدرش تعمله لسه؟',
 use: ['I can …', 'I can\'t … yet.'],
 model: 'I can read short texts and I can talk about my day. I can\'t watch a film without subtitles yet.',
 modelAr: 'أقدر أقرا نصوص قصيرة وأتكلم عن يومي. وما أقدرش أتفرج على فيلم من غير ترجمة لسه.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
/* Every line is a sentence from the recording, in the order it is spoken. */
window.SHADOW = {
 minTakes: 1,
 audio: 'l3s1-listen.mp3',
 lines: [
 {"id":"s01","slow":"l3s1-s01-slow.wav","who":"Tom","text":"So I have one free day. What can we do?","ar":"يعني عندي يوم فاضي واحد. نعمل إيه؟","tip":{"en":"can is weak; the question rises at the end.","ar":"can ضعيفة، والسؤال يرتفع في الآخر."},"start":0.35,"end":4.15},
 {"id":"s02","slow":"l3s1-s02-slow.wav","who":"Salma","text":"We can go to the museum first. It is near here.","ar":"نقدر نروح المتحف الأول. قريب من هنا.","tip":{"en":"we can runs together: /wiːkən/.","ar":"we can بتتصل."},"start":4.5,"end":7.98},
 {"id":"s03","slow":"l3s1-s03-slow.wav","who":"Tom","text":"I can't today, I think. Is it open on Monday?","ar":"ما أقدرش النهاردة أظن. هو مفتوح يوم الاتنين؟","tip":{"en":"can't is long and strong: the point of the lesson.","ar":"can't طويلة وقوية: هدف الدرس."},"start":8.33,"end":12.45},
 {"id":"s04","slow":"l3s1-s04-slow.wav","who":"Salma","text":"No, it isn't. It is closed on Mondays. So we can't go there today.","ar":"لأ مش مفتوح. مقفول يوم الاتنين. يعني ما نقدرش نروح النهاردة.","tip":{"en":"Two can'ts in one answer, both stressed.","ar":"can't مرتين في إجابة واحدة، والاتنين عليهم نبر."},"start":12.8,"end":17.88},
 {"id":"s05","slow":"l3s1-s05-slow.wav","who":"Tom","text":"Okay. Can we take a boat on the river?","ar":"طيب. نقدر ناخد مركب في النهر؟","tip":{"en":"Can we.: voice up on the question.","ar":"Can we …: ارفع صوتك في السؤال."},"start":18.23,"end":21.79},
 {"id":"s06","slow":"l3s1-s06-slow.wav","who":"Salma","text":"Yes, we can. There is a boat every twenty minutes, and you can see the whole city from the water.","ar":"أيوه نقدر. فيه مركب كل عشرين دقيقة، وتقدر تشوف المدينة كلها من المية.","tip":{"en":"Yes, we can: the can is strong here because it is the answer.","ar":"Yes, we can: الـ can قوية هنا لأنها الإجابة."},"start":22.14,"end":27.86},
 {"id":"s07","slow":"l3s1-s07-slow.wav","who":"Tom","text":"That sounds great. And in the evening?","ar":"ده يبان حلو. وبالليل؟","tip":{"en":"Short, rising.","ar":"قصير ويرتفع."},"start":28.21,"end":30.85},
 {"id":"s08","slow":"l3s1-s08-slow.wav","who":"Salma","text":"Let's go to the market in the evening. You can buy gifts there, and we can eat outside.","ar":"يلا نروح السوق بالليل. تقدر تشتري هدايا هناك، ونقدر ناكل برة.","tip":{"en":"Let's go as one word; can in the middle is weak.","ar":"let's go كلمة واحدة، و can في النص ضعيفة."},"start":31.2,"end":36.56},
 {"id":"s09","slow":"l3s1-s09-slow.wav","who":"Tom","text":"Perfect. And can I buy the boat ticket online?","ar":"تمام. وأقدر أشتري تذكرة المركب أونلاين؟","tip":{"en":"can I: quick and polite.","ar":"can I سريعة ومؤدبة."},"start":36.91,"end":40.39},
 {"id":"s10","slow":"l3s1-s10-slow.wav","who":"Salma","text":"Yes, you can. But you can't buy it after six, so do it now.","ar":"أيوه تقدر. بس ما تقدرش تشتريها بعد ستة، فاعملها دلوقتي.","tip":{"en":"can then can't: listen for the length change.","ar":"can وبعدها can't: اسمع فرق الطول."},"start":40.74,"end":45.58}
 ],
 src: { en: 'Lines from the recording you heard in Listening, in the order they are spoken. This session has no pause between some turns, so the model for each line is the device voice until the line has its own time in the file; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في الاستماع، بالترتيب. التسجيل مفيهوش وقفة بين بعض الأدوار، فالموديل بصوت الجهاز لحد ما يكون للسطر وقته في التسجيل؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 2 ---------- */
/* Session 2 of Level 3 is the same unit carried further: can and can't, the pronunciation of can and
 can't, and the countries and the languages they speak. Read from the Level 3 Session 2 session. */
window.PREP = {
 "next": 2,
 "vocab": [
  {
   "en": "You can sit at outdoor cafes at night.",
   "ar": "تقدر تقعد في كافيهات برة بالليل.",
   "pct": 100,
   "ex": "You can sit at outdoor cafes at night.",
   "src": "next"
  },
  {
   "en": "You can't go to a show every night.",
   "ar": "ما تقدرش تروح عرض كل ليلة.",
   "pct": 90,
   "ex": "You can't go to a show every night.",
   "src": "next"
  },
  {
   "en": "You can spend a day at the beach.",
   "ar": "تقدر تقضي يوم على الشاطئ.",
   "pct": 80,
   "ex": "You can spend a day at the beach.",
   "src": "next"
  },
  {
   "en": "You can't see live music at a club.",
   "ar": "ما تقدرش تسمع موسيقى حية في كلوب.",
   "pct": 70,
   "ex": "You can't see live music at a club.",
   "src": "next"
  },
  {
   "en": "You can take a ferry to an island.",
   "ar": "تقدر تاخد معدية لجزيرة.",
   "pct": 60,
   "ex": "You can take a ferry to an island.",
   "src": "next"
  },
  {
   "en": "You can go up a tower.",
   "ar": "تقدر تطلع برج.",
   "pct": 50,
   "ex": "You can go up a tower.",
   "src": "next"
  }
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "Which word means \"تقدر تقعد في كافيهات برة بالليل.\"?",
   "o": [
    "You can't go to a show every night.",
    "You can't see live music at a club.",
    "You can spend a day at the beach.",
    "You can sit at outdoor cafes at night."
   ],
   "a": 3,
   "why": {
    "en": "You can sit at outdoor cafes at night. means تقدر تقعد في كافيهات برة بالليل..",
    "ar": "You can sit at outdoor cafes at night. معناها تقدر تقعد في كافيهات برة بالليل.."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"ما تقدرش تروح عرض كل ليلة.\"?",
   "o": [
    "You can spend a day at the beach.",
    "You can't go to a show every night.",
    "You can sit at outdoor cafes at night.",
    "You can't see live music at a club."
   ],
   "a": 1,
   "why": {
    "en": "You can't go to a show every night. means ما تقدرش تروح عرض كل ليلة..",
    "ar": "You can't go to a show every night. معناها ما تقدرش تروح عرض كل ليلة.."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"تقدر تقضي يوم على الشاطئ.\"?",
   "o": [
    "You can't see live music at a club.",
    "You can spend a day at the beach.",
    "You can sit at outdoor cafes at night.",
    "You can't go to a show every night."
   ],
   "a": 1,
   "why": {
    "en": "You can spend a day at the beach. means تقدر تقضي يوم على الشاطئ..",
    "ar": "You can spend a day at the beach. معناها تقدر تقضي يوم على الشاطئ.."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"ما تقدرش تسمع موسيقى حية في كلوب.\"?",
   "o": [
    "You can spend a day at the beach.",
    "You can't go to a show every night.",
    "You can't see live music at a club.",
    "You can sit at outdoor cafes at night."
   ],
   "a": 2,
   "why": {
    "en": "You can't see live music at a club. means ما تقدرش تسمع موسيقى حية في كلوب..",
    "ar": "You can't see live music at a club. معناها ما تقدرش تسمع موسيقى حية في كلوب.."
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
   "who": "Emma",
   "text": "Can we take a ferry to the island?",
   "ar": "نقدر ناخد معدية للجزيرة؟",
   "audio": "prep-l3s1-s01.mp3"
  },
  {
   "who": "Khaled",
   "text": "You can, but you can't go up the tower today.",
   "ar": "تقدروا، بس مش تقدروا تطلعوا البرج النهاردة.",
   "audio": "prep-l3s1-s02.mp3"
  },
  {
   "who": "Emma",
   "text": "Can we spend a day at the beach?",
   "ar": "نقدر نقضي يوم على الشط؟",
   "audio": "prep-l3s1-s03.mp3"
  },
  {
   "who": "Khaled",
   "text": "You can sit at outdoor cafes at night.",
   "ar": "تقدروا تقعدوا في كافيهات برة بالليل.",
   "audio": "prep-l3s1-s04.mp3"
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
   "en": "2 people speak: Emma and Khaled.",
   "ar": "2 أشخاص بيتكلموا: Emma و Khaled."
  }
 },
 "marks": [
  "You can sit at outdoor cafes at night.",
  "You can't go to a show every night.",
  "You can spend a day at the beach.",
  "You can't see live music at a club.",
  "You can take a ferry to an island.",
  "You can go up a tower."
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Emma",
    "Khaled",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Emma speaks first.",
    "ar": "Emma هو أول من يتكلم."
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
    "en": "Two people speak: Emma and Khaled.",
    "ar": "شخصان يتكلمان: Emma وKhaled."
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
  "file": "l3s1-prep-v2.mp4",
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
    "en": "L2S7, L2S6",
    "ar": "جلسات فاتت"
   },
   "items": [
    {
     "id": "l2s7-g1",
     "q": "I ___ wear a suit to work. It is the rule.",
     "o": [
      "have to",
      "has to",
      "having to",
      "am have to"
     ],
     "a": 0,
     "why": {
      "en": "I takes have to: I have to wear a suit.",
      "ar": "I تأخذ have to: I have to wear a suit."
     }
    },
    {
     "id": "l2s7-g2",
     "q": "She ___ wear a uniform at her school.",
     "o": [
      "has to",
      "have to",
      "haves to",
      "is have to"
     ],
     "a": 0,
     "why": {
      "en": "She takes has to.",
      "ar": "she تأخذ has to."
     }
    },
    {
     "id": "l2s7-g3",
     "q": "We ___ wear a uniform. We are lucky.",
     "o": [
      "do not have to",
      "does not have to",
      "are not have to",
      "not have to"
     ],
     "a": 0,
     "why": {
      "en": "The negative of have to is do not have to, or do not hafta in fast speech.",
      "ar": "نفي have to هو do not have to، أو do not hafta في الكلام السريع."
     }
    },
    {
     "id": "l2s6-g1",
     "q": "Look! She ___ TV.",
     "o": [
      "is watching",
      "watches",
      "watching",
      "is watch"
     ],
     "a": 0,
     "why": {
      "en": "Something happening now: she is watching.",
      "ar": "شيء يحدث الآن: she is watching."
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "L2S5, L2S4",
    "ar": "جلسات أقدم"
   },
   "items": [
    {
     "id": "l2s5-g1",
     "q": "___ time does the concert start?",
     "o": [
      "What",
      "Which",
      "How",
      "Who"
     ],
     "a": 0,
     "why": {
      "en": "We ask What time. ? for the clock time.",
      "ar": "نسأل What time. ? عن الساعة."
     }
    },
    {
     "id": "l2s5-g2",
     "q": "The concert starts ___ 7:30.",
     "o": [
      "at",
      "in",
      "on",
      "to"
     ],
     "a": 0,
     "why": {
      "en": "A clock time takes at: at 7:30, at noon, at midnight.",
      "ar": "الساعة تأخذ at: at 7:30، at noon، at midnight."
     }
    },
    {
     "id": "l2s4-g1",
     "q": "___ a big supermarket in Parkview.",
     "o": [
      "There's",
      "There are",
      "It has",
      "They have"
     ],
     "a": 0,
     "why": {
      "en": "One supermarket, so we use the singular: There's a big supermarket.",
      "ar": "سوق واحد كبير، لذلك نستخدم المفرد: There's a big supermarket."
     }
    },
    {
     "id": "l2s4-g2",
     "q": "___ two nice outdoor cafes.",
     "o": [
      "There are",
      "There's",
      "There is",
      "It is"
     ],
     "a": 0,
     "why": {
      "en": "Two cafes is plural, so we use There are.",
      "ar": "مقهيان اثنان جمع، فنستخدم There are."
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "L2S3, L2S2",
    "ar": "مستويات أقدم"
   },
   "items": [
    {
     "id": "l2s3-g1",
     "q": "___ do you do after class? \"I usually go home.\"",
     "o": [
      "What",
      "Where",
      "When",
      "Who"
     ],
     "a": 0,
     "why": {
      "en": "The answer describes an activity, so the question word is What.",
      "ar": "الإجابة تصف نشاطاً، فكلمة السؤال هي What."
     }
    },
    {
     "id": "l2s3-g2",
     "q": "Which is the softer second question?",
     "o": [
      "I mean, do you go somewhere nice?",
      "Where you go?",
      "You go somewhere nice?",
      "Do you go somewhere nice you?"
     ],
     "a": 0,
     "why": {
      "en": "The second question starts with \"I mean,\" and keeps the question word order.",
      "ar": "السؤال الثاني يبدأ بـ I mean ويحافظ على ترتيب السؤال."
     }
    },
    {
     "id": "l2s2-v1",
     "q": "Which show tells you what happened in the world today?",
     "o": [
      "the news",
      "a sitcom",
      "a cartoon",
      "a game show"
     ],
     "a": 0,
     "why": {
      "en": "The news reports what happened. A sitcom is a funny story with the same people every week.",
      "ar": "النشرة الإخبارية تنقل ما حدث. أما sitcom فهي قصة كوميدية بنفس الأشخاص كل أسبوع."
     }
    }
   ]
  }
 }
};
