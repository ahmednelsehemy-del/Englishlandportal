/* Level 2, Session 2. The content file for one session, fetched when a student opens it.
 Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l2s2';
window.SESSION_LEVEL = 2;
window.SESSION_N = 2;
/* English Land, Level 2, Session 2. Content module.
 src: "session" = from Level2 - Session2.file, "session-t" = transcribed from a picture,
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
 n: 2,
 title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' },
 unit: { en: 'Lesson 2: TV shows', ar: 'الدرس 2: برامج التلفاز' }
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

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. STUDY (the lecture) ---------- */
window.STUDY = [
 { id: 'pics1', type: 'pics', src: 'session',
 title: { en: 'Eight kinds of TV show', ar: 'ثمانية أنواع من برامج التلفاز' },
 lead: { en: 'Look at the picture before you read the words. Which two shows do you watch?', ar: 'انظر إلى الصورة قبل أن تقرأ الكلمات. أي برنامجين تشاهدهما؟' },
 figs: [
 { img: 'img-s2-image15.webp',
 cap: { en: 'The eight kinds of show: a cartoon, a soap opera, a talk show, a game show, a documentary, a reality show, a sitcom, and the news.', ar: 'الأنواع الثمانية: كرتون، مسلسل درامي، برنامج حواري، برنامج مسابقات، فيلم وثائقي، برنامج واقعي، مسلسل كوميدي، والنشرة.' } }
 ],
 },

 { id: 'vocab', type: 'phrases', src: 'session-t',
 title: { en: 'The eight kinds of show', ar: 'الأنواع الثمانية للبرامج' },
 lead: { en: 'A show you watch every day is different from a show you hardly ever watch. ', ar: 'البرنامج الذي تشاهده كل يوم مختلف عن برنامج نادراً ما تشاهده. الأمثلة مكتوبة لهذه الجلسة.' },
 items: [
 { en: 'a cartoon', ar: 'كرتون', ex: 'My little brother watches cartoons every morning.' },
 { en: 'a soap opera', ar: 'مسلسل درامي طويل', ex: 'My mother never misses her soap opera.' },
 { en: 'a talk show', ar: 'برنامج حواري', ex: 'I sometimes watch a talk show at night.' },
 { en: 'a game show', ar: 'برنامج مسابقات', ex: 'We usually watch a game show on Friday.' },
 { en: 'a documentary', ar: 'فيلم وثائقي', ex: 'I hardly ever watch documentaries. They are long.' },
 { en: 'a reality show', ar: 'برنامج واقعي', ex: 'She always watches a reality show after dinner.' },
 { en: 'a sitcom', ar: 'مسلسل كوميدي', ex: 'A sitcom is short and funny.' },
 { en: 'the news', ar: 'النشرة الإخبارية', ex: 'My father watches the news every evening.' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: present simple questions', ar: 'القواعد: أسئلة المضارع البسيط' },
 lead: { en: 'Put the question word first, then do or does, then the person, then the verb.', ar: 'ضع كلمة السؤال أولاً، ثم do أو does، ثم الشخص، ثم الفعل.' },
 rows: [
 { q: 'Who do you go with?', a: 'With my sister.' },
 { q: 'How often does he text you?', a: 'Every night.' },
 { q: 'When does she go?', a: 'On Fridays.' },
 { q: 'Where do they go?', a: 'To the gym.' },
 { q: 'What do you do in it?', a: 'We watch films.' },
 { q: 'What does she play?', a: 'She plays tennis.' },
 { q: 'How often do you watch TV?', a: 'Every day.' }
 ],
 rules: [
 { en: 'Use do with I, you, we and they. Use does with he, she, it and one person.', ar: 'استخدم do مع I وyou وwe وthey، وdoes مع he وshe وit والشخص المفرد.' },
 { en: 'After does the verb has no -s: "does he text", not "does he texts".', ar: 'بعد does لا يأخذ الفعل حرف s: نقول does he text وليس does he texts.' },
 { en: 'The answer can be short: "Every night." "On Fridays."', ar: 'يمكن أن تكون الإجابة قصيرة: Every night. أو On Fridays.' }
 ], },

 { id: 'freq', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: how often?', ar: 'القواعد: كم مرة؟' },
 lead: { en: 'Six words answer the question "How often?". Read them from the top of the ladder to the bottom.', ar: 'ست كلمات تجيب عن سؤال How often. اقرأها من أعلى السلم إلى أسفله.' },
 rows: [
 { q: 'always', a: '100%: every time. I always watch the news.' },
 { q: 'usually', a: 'about 80%: most times. I usually watch in the evening.' },
 { q: 'often', a: 'about 60%: more than sometimes, less than usually. I often watch the news at breakfast.' },
 { q: 'sometimes', a: 'about 30%: not every time. Sometimes I watch in the morning.' },
 { q: 'hardly ever', a: 'about 10%: almost never. I hardly ever watch in the afternoon.' },
 { q: 'never', a: '0%: not at any time. I never watch TV at work.' }
 ],
 rules: [
 { en: 'The word goes after the subject and before the main verb: "I always watch the news".', ar: 'تأتي الكلمة بعد الفاعل وقبل الفعل الرئيسي: I always watch the news.' },
 { en: 'Do not put always, hardly ever or never before the subject.', ar: 'لا تضع always أو hardly ever أو never قبل الفاعل.' },
 { en: '"Sometimes" can start the sentence: "Sometimes I watch the morning shows."', ar: 'يمكن أن تبدأ sometimes الجملة: Sometimes I watch the morning shows.' }
 ], },

 { id: 'pics2', type: 'pics', src: 'session',
 title: { en: 'Picture task: add the frequency word', ar: 'مهمة الصورة: أضف ظرف التكرار' },
 lead: { en: 'Eight sentences. In the live session you add always, usually, sometimes, hardly ever or never so that each sentence is true for you.', ar: 'ثماني جمل. في الحصة تضيف always أو usually أو sometimes أو hardly ever أو never حتى تكون كل جملة صحيحة بالنسبة لك.' },
 figs: [
 { img: 'img-s2-image14.webp', cap: { en: 'It task. The box of common errors is on the same page.', ar: 'مهمة الصورة ومربع الأخطاء الشائعة في نفس المهمة.' } }
 ] },

 { id: 'class', type: 'class', src: 'session',
 title: { en: 'In class: discuss with a partner', ar: 'في الحصة: ناقش مع زميلك' },
 lead: { en: 'You will do this in pairs in the live session. Read the questions now so you are ready.', ar: 'ستفعل هذا في أزواج في الحصة. اقرأ الأسئلة الآن لتكون مستعداً.' },
 ask: ['Do you relax in your free time? What do you do?', 'Do you go to the movies? How often do you go?', 'What was the last thing you watched on TV? Did you like it?'],
 tell: ['Tell the class about your partner. How often does your partner watch TV?', 'What does your partner never watch? Why?'] },

 {
 "id": "tvgame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: the eight kinds of show, and how often",
 "ar": "لعبة: الأنواع التمانية للبرامج، وكم مرة"
 },
 "lead": {
 "en": "the eight kinds of show and the five how-often words.",
 "ar": "عرض الجلسة ما اتسحبش، فاللعبة دي مبنية من الجلسة نفسها: الأنواع التمانية اللي في كارت الكلمات، والكلمات الخمسة في سلم how often."
 },
 "rules": {
 "en": "Choose the answer, then check. One point for each right answer, and you can play again.",
 "ar": "اختار الإجابة، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."
 },
 "qs": [
 {
 "q": "Which one is a show where people answer questions and win prizes?",
 "o": [
 "a game show",
 "a soap opera",
 "a documentary",
 "the news"
 ],
 "a": 0,
 "why": {
 "en": "A game show is the quiz with prizes.",
 "ar": "game show هو برنامج المسابقات بالجوائز."
 }
 },
 {
 "q": "Which one tells the true story of a real subject?",
 "o": [
 "a sitcom",
 "a documentary",
 "a reality show",
 "a cartoon"
 ],
 "a": 1,
 "why": {
 "en": "A documentary is about real people and facts.",
 "ar": "documentary عن ناس وحقائق حقيقية."
 }
 },
 {
 "q": "Which one is a funny series with the same characters every week?",
 "o": [
 "a talk show",
 "the news",
 "a sitcom",
 "a soap opera"
 ],
 "a": 2,
 "why": {
 "en": "A sitcom is the short funny series.",
 "ar": "sitcom هو المسلسل الكوميدي القصير."
 }
 },
 {
 "q": "Which one is a story about the same families, week after week?",
 "o": [
 "a soap opera",
 "a game show",
 "a documentary",
 "a cartoon"
 ],
 "a": 0,
 "why": {
 "en": "A soap opera follows the same families.",
 "ar": "soap opera بتابع نفس العيلات."
 }
 },
 {
 "q": "Which one has a host who interviews guests?",
 "o": [
 "a sitcom",
 "a talk show",
 "a reality show",
 "a cartoon"
 ],
 "a": 1,
 "why": {
 "en": "A talk show is the host and the guests.",
 "ar": "talk show هو المذيع والضيوف."
 }
 },
 {
 "q": "Which one is drawn, not filmed with actors?",
 "o": [
 "a soap opera",
 "the news",
 "a cartoon",
 "a documentary"
 ],
 "a": 2,
 "why": {
 "en": "A cartoon is drawn.",
 "ar": "الكرتون مرسوم."
 }
 },
 {
 "q": "\"I ___ watch the news.\" It is every single day, without a miss.",
 "o": [
 "always",
 "usually",
 "sometimes",
 "never"
 ],
 "a": 0,
 "why": {
 "en": "Every time is always.",
 "ar": "كل مرة معناها always."
 }
 },
 {
 "q": "\"I ___ watch in the evening.\" Most times, about 80%.",
 "o": [
 "never",
 "usually",
 "hardly ever",
 "sometimes"
 ],
 "a": 1,
 "why": {
 "en": "About 80% is usually.",
 "ar": "حوالي 80% معناها usually."
 }
 },
 {
 "q": "\"___ I watch in the morning.\" About 30%, not every time.",
 "o": [
 "Always",
 "Never",
 "Sometimes",
 "Usually"
 ],
 "a": 2,
 "why": {
 "en": "About 30% is sometimes.",
 "ar": "حوالي 30% معناها sometimes."
 }
 },
 {
 "q": "\"I ___ watch in the afternoon.\" Almost never, about 10%.",
 "o": [
 "always",
 "usually",
 "hardly ever",
 "sometimes"
 ],
 "a": 2,
 "why": {
 "en": "About 10% is hardly ever.",
 "ar": "حوالي 10% معناها hardly ever."
 }
 },
 {
 "q": "Where does the frequency word go?",
 "o": [
 "Before the subject",
 "After the subject and before the main verb",
 "At the end of the sentence",
 "After the object only"
 ],
 "a": 1,
 "why": {
 "en": "I always watch the news: after I, before watch.",
 "ar": "I always watch the news: بعد I وقبل watch."
 }
 }
 ]
 },
 {
 "id": "tvpair",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: how often do you watch?",
 "ar": "تمثيل: بتتفرج كم مرة؟"
 },
 "lead": {
 "en": "Pair work on the eight kinds of show and the how-often question. Ask them, answer them, then swap.",
 "ar": "مبنية من الجلسة دي، لأن عرضها ما اتسحبش: شغل الأزواج في الجلسة عن الأنواع التمانية وسؤال how often، بأسئلة الجلسة نفسها."
 },
 "rules": {
 "en": "English only. Answer with a frequency word in every answer. Tick each step when you have done it, then swap roles.",
 "ar": "إنجليزي بس. جاوب بكلمة تكرار في كل إجابة. علّم على كل خطوة بعد ما تعملها، وبعدين اتبادلوا الأدوار."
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
 "brief": "Ask about TV.",
 "tasks": [
 "Ask: How often do you watch TV?",
 "Ask: Which kinds of show do you watch?",
 "Ask: How often do you watch the news?",
 "Ask: What do you never watch? Why?",
 "Ask: What did you watch last? Did you like it?"
 ],
 "phrases": [
 "How often do you.?",
 "Which kinds of show.?",
 "What do you never watch?"
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer with always, usually, sometimes, hardly ever or never.",
 "tasks": [
 "Answer: I. watch TV.",
 "Name two kinds of show you watch.",
 "Answer about the news with a frequency word.",
 "Answer what you never watch, and why.",
 "Answer about the last thing you watched.",
 "Then swap roles and ask A."
 ],
 "phrases": [
 "I usually.",
 "I hardly ever.",
 "I never."
 ]
 }
 ]
 },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Grammar: every question in the grammar part again, and say why each answer is right.', ar: 'قواعد: كل سؤال في جزء القواعد تاني، وقول ليه كل إجابة صح.' },
 { en: "Grammar: say five true sentences about yourself with always, usually, sometimes and never, then check them in the grammar part.", ar: "قواعد: قول خمس جمل صح عن نفسك بـ always و usually و sometimes و never، وبعدين راجعهم في جزء القواعد بتاع الجلسة دي." }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Words: every word in the words part, each one in a sentence about what you watch on TV.', ar: 'كلمات: كل كلمة في جزء الكلمات، وكل واحدة في جملة عن اللي بتتفرج عليه في التلفزيون.' },
 { en: 'Prepare a presentation about your favorite TV shows.', ar: 'حضّر عرضاً عن برامجك المفضلة.' },
 { en: 'Shadowing: listen again and speak with the recording.', ar: 'التظليل الصوتي: اسمع مرة أخرى وتحدث مع التسجيل.' }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
const fl = (id, ctx, q, acc, why, ar) => ({ id, kind: 'fill', ctx, q, acc, why, ar });
window.PRACTICE = {
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: "Grammar only: the frequency adverbs and where they sit, questions with do and does, the third person -s, and short answers.", ar: "قواعد بس: ظروف التكرار ومكانها، والأسئلة بـ do و does، والـ s بتاعة الشخص التالت، والإجابات القصيرة." },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: "Words only: the TV shows from the recording, the news, the documentary, the soap opera and the game show, and the words for watching.", ar: "كلمات بس: برامج التلفاز من التسجيل، الأخبار والوثائقي والمسلسل وبرنامج المسابقات، وكلمات المشاهدة." },
 pass: 0.7, draw: 15,
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 mc('v1', 'TV listings', 'Which show tells you what happened in the world today?', ['the news', 'a sitcom', 'a cartoon', 'a game show'], 0,
 'The news reports what happened. A sitcom is a funny story with the same people every week.', 'النشرة الإخبارية تنقل ما حدث. أما sitcom فهي قصة كوميدية بنفس الأشخاص كل أسبوع.'),
 mc('v2', 'Family evening', 'My mother never misses her ___. It is a long drama about one family.', ['soap opera', 'documentary', 'game show', 'talk show'], 0,
 'A soap opera is a long drama about the same family or group.', 'soap opera دراما طويلة عن نفس العائلة أو المجموعة.'),
 mc('v3', 'Saturday night', 'In a ___, people answer questions and can win money.', ['game show', 'cartoon', 'the news', 'sitcom'], 0,
 'A game show is a competition with questions and prizes.', 'game show مسابقة أسئلة وجوائز.'),
 mc('v4', 'Channel choice', 'A ___ shows real life: animals, history or a famous person.', ['documentary', 'sitcom', 'soap opera', 'cartoon'], 0,
 'A documentary shows real facts, not a story with actors.', 'documentary يعرض حقائق حقيقية وليس قصة بممثلين.'),
 mc('v5', 'After dinner', 'A ___ is short and funny, with the same family every week.', ['sitcom', 'documentary', 'talk show', 'the news'], 0,
 'Sitcom means situation comedy: short and funny.', 'Sitcom اختصار situation comedy، أي كوميديا قصيرة.'),
 mc('v6', 'Morning TV', 'My little sister watches ___ on Saturday morning.', ['cartoons', 'the news', 'documentaries', 'talk shows'], 0,
 'Cartoons are drawn shows for children.', 'cartoons برامج مرسومة للأطفال.'),
 mc('v7', 'On the sofa', 'A ___ has a host, a sofa and famous guests who talk.', ['talk show', 'game show', 'soap opera', 'cartoon'], 0,
 'A talk show is a conversation with a host and guests.', 'talk show حوار مع مقدم وضيوف.'),
 mc('v8', '', 'In a ___, real people live or compete together and cameras follow them.', ['reality show', 'documentary', 'sitcom', 'the news'], 0,
 'A reality show follows real people, not actors.', 'reality show يتابع أشخاصاً حقيقيين وليس ممثلين.'),
 mc('g1', 'Habits', 'I ___ watch TV in the morning. I am at work then.', ['never', 'always', 'usually', 'often'], 0,
 'You are at work, so it does not happen at any time: never.', 'أنت في العمل، فلا يحدث أبداً: never.'),
 mc('g2', 'Word order', 'Choose the correct sentence.', ['I always watch the news.', 'Always I watch the news.', 'I watch always the news.', 'I am always watch the news.'], 0,
 'The frequency word goes after the subject and before the main verb.', 'ظرف التكرار يأتي بعد الفاعل وقبل الفعل الرئيسي.'),
 mc('g3', 'Questions', '___ do you watch TV? "Every evening."', ['How often', 'How many', 'Who', 'Where'], 0,
 'The answer "Every evening" says how many times, so the question is How often.', 'الإجابة Every evening تحدد عدد المرات، فالسؤال How often.'),
 mc('g4', 'Questions', 'How often ___ your brother watch TV?', ['does', 'do', 'is', 'are'], 0,
 '"Your brother" is one person (he), so we use does.', '"Your brother" شخص واحد (he)، لذلك نستخدم does.'),
 mc('g5', 'Frequency', 'Which word is more often than sometimes?', ['usually', 'hardly ever', 'never', 'not at all'], 0,
 'usually is about 80 percent, sometimes about 30.', 'usually نحو 80 بالمئة، وsometimes نحو 30.'),
 mc('g6', 'Frequency', '"I ___ watch TV. Maybe two times a year."', ['hardly ever', 'always', 'usually', 'often'], 0,
 'Two times a year is almost never, so hardly ever.', 'مرتان في السنة تعني تقريباً أبداً، أي hardly ever.'),
 mc('g7', 'Position', 'Which sentence is correct?', ['Sometimes I watch the morning shows.', 'I watch sometimes the morning shows.', 'I sometimes am watch the morning shows.', 'Sometimes I am watch the morning shows.'], 0,
 'Sometimes can start the sentence, and the verb stays watch.', 'يمكن أن تبدأ sometimes الجملة، والفعل يبقى watch.'),
 mc('g8', 'Short answer', 'Do you watch the news? Choose the correct short answer.', ['Yes, I do.', 'Yes, I does.', 'Yes, I am.', 'Yes, I watch do.'], 0,
 'The question uses do, so the short answer uses do.', 'السؤال يستخدم do، فالإجابة القصيرة تستخدم do.'),
 mc('g9', 'Question words', '___ does she go to the gym? "On Fridays."', ['When', 'Where', 'Who', 'What'], 0,
 'A day answer needs When.', 'الإجابة بيوم تحتاج إلى When.'),
 mc('g10', 'Question words', '___ do you go to the movies with? "With my cousins."', ['Who', 'Where', 'When', 'How often'], 0,
 'Who asks about a person. "With" stays at the end.', 'Who يسأل عن شخص، وwith تبقى في آخر السؤال.'),
 mc('g11', 'Negative', 'She ___ watch documentaries. She says they are boring.', ['doesn\'t', 'don\'t', 'isn\'t', 'not'], 0,
 'With she we use does not, short form doesn\'t, and the verb stays watch.', 'مع she نستخدم does not أي doesn\'t، والفعل يبقى watch.'),
 mc('g12', 'Third person', 'My father ___ the news every evening.', ['watches', 'watch', 'watching', 'is watch'], 0,
 'With he, she or it the verb takes -s: watches.', 'مع he وshe وit يأخذ الفعل حرف s: watches.'),
 fl('v9', 'Vocabulary', 'A funny show with the same family every week is a s___.', ['sitcom'], 'Sitcom is short for situation comedy.', 'Sitcom اختصار situation comedy.'),
 fl('v10', 'Vocabulary', 'A show with real people and cameras, not actors, is a r___ show.', ['reality'], 'Reality show: real people, real situations.', 'reality show: أشخاص حقيقيون ومواقف حقيقية.'),
 fl('v11', 'Vocabulary', 'A long drama about one family is a s___ opera.', ['soap'], 'Soap opera.', 'soap opera.'),
 fl('v12', 'Vocabulary', 'A show about animals or history, with facts, is a d___.', ['documentary'], 'Documentary shows real facts.', 'documentary يعرض حقائق حقيقية.'),
 mc('v13', 'Frequency in context', 'My sister ___ misses her soap opera. She watches it every single day.', ['never', 'hardly ever', 'sometimes', 'usually'], 0,
 'Every single day means she does not miss it at any time: never misses.', 'كل يوم تعني أنها لا تفوتها أبداً: never misses.'),
 mc('g13', 'Frequency ladder', 'Put the words from the most to the least often.', ['always, usually, sometimes, hardly ever, never', 'never, sometimes, usually, always, hardly ever', 'usually, always, hardly ever, sometimes, never', 'sometimes, always, never, usually, hardly ever'], 0,
 'The ladder goes always, usually, sometimes, hardly ever, never.', 'السلم: always ثم usually ثم sometimes ثم hardly ever ثم never.'),
 mc('g14', 'Question form', 'Which question is correct?', ['How often does he text you?', 'How often he texts you?', 'How often do he text you?', 'How often does he texts you?'], 0,
 'does + he + text, with no -s on the verb.', 'does ثم he ثم text، دون s على الفعل.'),
 mc('g15', 'Meaning', 'I hardly ever watch TV. This means…', ['I watch very little TV.', 'I watch TV every day.', 'I never watch TV.', 'I watch TV all evening.'], 0,
 'hardly ever means almost never, so very little.', 'hardly ever تعني تقريباً أبداً، أي قليلاً جداً.')
 ]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: Mandy and Eric",
  "ar": "الاستماع: ماندى وإريك"
 },
 "lead": {
  "en": "Mandy and Eric are at home. Listen once for the five questions below, then listen again in class and choose the frequency words on this page.",
  "ar": "ماندى وإريك في البيت. اسمع مرة واحدة للأسئلة الخمسة، ثم اسمع مرة أخرى في الحصة واختر ظروف التكرار في أسئلة الجلسة."
 },
 "src": {
  "en": "The recording and the five questions are, pages 14 and 15.",
  "ar": "التسجيل والأسئلة الخمسة صفحتا 14 و15."
 },
 "people": {
  "Clips": {
   "en": "Eight TV clips",
   "ar": "ثمانية مقاطع تلفازية"
  },
  "Mandy": {
   "en": "Mandy",
   "ar": "ماندى"
  },
  "Eric": {
   "en": "Eric",
   "ar": "إريك"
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
    "en": "You do not need every word. First answer: who, where, what are they doing? The answers are on this page, so you can check yourself.",
    "ar": "لا تحتاج كل كلمة. أجب أولاً: من، وأين، وماذا يفعلون؟ الإجابات في أسئلة الجلسة، فتحقق منها بنفسك."
   },
   "phrase": "And you always have dinner in front of the TV. I mean, you never talk to me.",
   "line": "l07",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s2-media4.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s2-media4.mp3"
   },
   "where": {
    "en": "The frequency words carry the stress: ALways, NEver, and the rest of the line runs under them.",
    "ar": "كلمات التكرار هي اللي عليها النبرة: ALways و NEver، والباقي بيمشي تحتيهم."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Listen for how often",
    "ar": "اسمع كم مرة"
   },
   "body": {
    "en": "The second time, listen for always, usually, sometimes, hardly ever and never. In class you choose the right word for each sentence on this page.",
    "ar": "في المرة الثانية اسمع always وusually وsometimes وhardly ever وnever. في الحصة تختار الكلمة الصحيحة لكل جملة في أسئلة الجلسة."
   },
   "phrase": "Well, sometimes I watch the morning shows, and I usually watch the late movie.",
   "line": "l06",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s2-media4.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s2-media4.mp3"
   },
   "where": {
    "en": "The stress lands on the frequency word: SOMETIMES ... USUALLY, and the rest is said quickly.",
    "ar": "النبرة على كلمة التكرار: SOMETIMES ... USUALLY، والباقي بيتقال بسرعة."
   }
  }
 ],
 "dlg": {
  "audio": "au-s2-media4.mp3",
  "lines": [
   {
    "id": "l01",
    "start": 0,
    "end": 6.32,
    "who": "Eric",
    "text": "This soup is delicious. What is in it? Mandy? Mandy?",
    "tip": {
     "en": "Stress delicious, then call her name twice, a little louder the second time.",
     "ar": "شدّد على delicious، ثم نادِ اسمها مرتين، أعلى قليلاً في المرة الثانية."
    }
   },
   {
    "id": "l02",
    "start": 6.57,
    "end": 9.01,
    "who": "Mandy",
    "text": "I am sorry. What?",
    "tip": {
     "en": "She was not listening. Say it flat and a little surprised.",
     "ar": "لم تكن تسمع. قل الجملة بنبرة مسطحة وبعض الدهشة."
    }
   },
   {
    "id": "l03",
    "start": 9.26,
    "end": 12.42,
    "who": "Eric",
    "text": "You know, sometimes I think you watch too much TV.",
    "tip": {
     "en": "Stress too much. That is the complaint.",
     "ar": "شدّد على too much، فهي الشكوى."
    }
   },
   {
    "id": "l04",
    "start": 12.67,
    "end": 15.51,
    "who": "Mandy",
    "text": "Oh, I hardly ever watch TV.",
    "tip": {
     "en": "hardly ever is one block, with the stress on hardly.",
     "ar": "hardly ever كتلة واحدة، والنبرة على hardly."
    }
   },
   {
    "id": "l05",
    "start": 15.76,
    "end": 17.48,
    "who": "Eric",
    "text": "Are you serious?",
    "tip": {
     "en": "A question. Your voice goes up at the end.",
     "ar": "سؤال. ارفع صوتك في النهاية."
    }
   },
   {
    "id": "l06",
    "start": 17.73,
    "end": 22.57,
    "who": "Mandy",
    "text": "Well, sometimes I watch the morning shows, and I usually watch the late movie.",
    "tip": {
     "en": "sometimes and usually carry the rhythm; keep them clear.",
     "ar": "sometimes وusually تحملان الإيقاع، اجعلهما واضحتين."
    }
   },
   {
    "id": "l07",
    "start": 22.82,
    "end": 28.7,
    "who": "Eric",
    "text": "And you always have dinner in front of the TV. I mean, you never talk to me.",
    "tip": {
     "en": "always and never are the two strong words here.",
     "ar": "always وnever هما الكلمتان القويتان هنا."
    }
   },
   {
    "id": "l08",
    "start": 28.95,
    "end": 33.51,
    "who": "Mandy",
    "text": "Yes, I do. I talk to you during the commercials.",
    "tip": {
     "en": "A short answer, then the joke. Keep it light.",
     "ar": "إجابة قصيرة ثم الطرفة. اجعلها خفيفة."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "people",
   "q": {
    "en": "How many people are they?",
    "ar": "كم عدد الأشخاص؟"
   },
   "o": [
    "Two people",
    "Three people",
    "One person"
   ],
   "a": 0,
   "why": {
    "en": "Two people speak: Mandy and Eric. This page says \"2 people\".",
    "ar": "شخصان يتحدثان: ماندى وإريك، والإجابة تقول 2 people."
   }
  },
  {
   "id": "q2",
   "item": "doing",
   "q": {
    "en": "What are they doing?",
    "ar": "ماذا يفعلون؟"
   },
   "o": [
    "Eating dinner and watching TV",
    "Cooking in the kitchen",
    "Getting ready for work"
   ],
   "a": 0,
   "why": {
    "en": "They are eating dinner in front of the TV. This page says \"Eating dinner and watching TV\".",
    "ar": "يأكلان العشاء أمام التلفاز، والإجابة تقول Eating dinner and watching TV."
   }
  },
  {
   "id": "q3",
   "item": "where",
   "q": {
    "en": "When does the woman watch the morning shows?",
    "ar": "إمتى الست بتتفرج على برامج الصبح؟"
   },
   "o": [
    "Sometimes",
    "Every day",
    "Never",
    "Only at night"
   ],
   "a": 0,
   "why": {
    "en": "She says: sometimes I watch the morning shows.",
    "ar": "هي بتقول: sometimes I watch the morning shows."
   }
  },
  {
   "id": "q4",
   "item": "relation",
   "q": {
    "en": "When does the woman talk to the man?",
    "ar": "إمتى الست بتتكلم مع الراجل؟"
   },
   "o": [
    "During the commercials",
    "During dinner",
    "In the morning",
    "After the late movie"
   ],
   "a": 0,
   "why": {
    "en": "She says: I talk to you during the commercials.",
    "ar": "هي بتقول: I talk to you during the commercials."
   }
  },
  {
   "id": "q5",
   "item": "frequency",
   "q": {
    "en": "The conversation is about how often Mandy does something. What?",
    "ar": "المحادثة عن كم مرة تفعل ماندى شيئاً. ما هو؟"
   },
   "o": [
    "Watching TV",
    "Going to the cinema",
    "Cooking dinner"
   ],
   "a": 0,
   "why": {
    "en": "The whole conversation is about Mandy's TV habits, which is why the next page asks about always, usually and never.",
    "ar": "المحادثة كلها عن عادات ماندى في مشاهدة التلفاز، ولهذا تسأل الأسئلة التالية عن always وusually وnever."
   }
  }
 ]
};
window.READING = {
 pass: 0.6,
 title: { en: 'One TV, three people', ar: 'تلفاز واحد وثلاثة أشخاص' },
 text: [
 'Hana and her father both like TV, but they never watch the same things. Hana hardly ever watches the news. "It is the same every day," she says. She usually watches sitcoms in the evening, and she always watches one documentary a week because she wants to study biology.',
 'Her father never misses the news. He watches it at nine every night, and then he usually watches a documentary or a talk show. He sometimes watches a game show with Hana\'s mother, but only when the questions are about history.',
 'Hana\'s mother works late, so she hardly ever watches TV during the week. On Friday she sometimes watches a soap opera with her sister on the phone. "We talk more than we watch," she says.',
 'The family has one television and three ideas, so they made a rule. Every person chooses one programme a week, and the other two watch it without complaining. Hana chose a documentary about elephants. Her father chose the news. Her mother chose her soap opera, and now Hana knows all the families in it.'
 ],
 qs: [
 { id: 'r1', q: 'Why does Hana hardly ever watch the news?', o: ['She thinks it is the same every day.', 'She has no time in the evening.', 'Her father watches it first.', 'She does not understand it.'], a: 0,
 why: { en: 'She says "It is the same every day", so she finds it boring.', ar: 'تقول It is the same every day، أي أنها تجده مملاً.' } },
 { id: 'r2', q: 'How often does Hana watch a documentary?', o: ['Once a week', 'Every night', 'Once a month', 'Never'], a: 0,
 why: { en: 'She always watches one documentary a week, because she wants to study biology.', ar: 'تشاهد فيلماً وثائقياً واحداً كل أسبوع، لأنها تريد دراسة الأحياء.' } },
 { id: 'r3', q: 'When does Hana\'s father watch the news?', o: ['At nine every night', 'In the morning', 'Only on Friday', 'After the soap opera'], a: 0,
 why: { en: 'He never misses it and watches at nine every night.', ar: 'لا يفوتها أبداً ويشاهدها التاسعة كل ليلة.' } },
 { id: 'r4', q: 'Why does the mother hardly ever watch TV during the week?', o: ['She works late.', 'She has no television.', 'She does not like TV.', 'She watches on her phone.'], a: 0,
 why: { en: 'The text says she works late, so she hardly ever watches during the week.', ar: 'النص يقول إنها تعمل حتى وقت متأخر، لذلك نادراً ما تشاهد في أيام الأسبوع.' } },
 { id: 'r5', q: 'What is the family rule?', o: ['Each person chooses one programme a week.', 'Nobody watches TV on Friday.', 'They buy a second television.', 'They only watch documentaries.'], a: 0,
 why: { en: 'Every person chooses one programme a week and the others watch it without complaining.', ar: 'كل شخص يختار برنامجاً واحداً في الأسبوع ويشاهده الآخرون دون شكوى.' } },
 { id: 'r6', q: 'What does the last sentence tell us?', o: ['The rule helped them share their interests.', 'Hana still hates soap operas.', 'The mother stopped watching TV.', 'The father bought a new TV.'], a: 0,
 why: { en: 'Hana now knows the families in the soap opera, so the rule brought them closer to each other\'s programmes.', ar: 'صارت هناء تعرف عائلات المسلسل، أي أن القاعدة قربتهم من برامج بعضهم.' } }
 ],
 personal: {
 q: { en: 'Think about the TV in your home. Who chooses the programme? Write 3 or 4 sentences with always, usually, sometimes, hardly ever or never.', ar: 'فكّر في التلفاز في بيتك. من يختار البرنامج؟ اكتب 3 أو 4 جمل باستخدام always أو usually أو sometimes أو hardly ever أو never.' },
 minWords: 25,
 model: 'In my home my father usually chooses the programme. He always watches the news at nine. I hardly ever watch the news, but I sometimes watch a game show with him. My mother never watches TV in the morning.'
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about TV in your home.', ar: 'اكتب فقرة من ثماني جمل عن التلفاز في بيتك.' },
 help: [
 { en: 'Say which shows you watch and which shows you never watch.', ar: 'قل أي البرامج تشاهد وأيها لا تشاهد أبداً.' },
 { en: 'Use at least three frequency words: always, usually, sometimes, hardly ever, never.', ar: 'استخدم ثلاثة ظروف تكرار على الأقل: always وusually وsometimes وhardly ever وnever.' },
 { en: 'Finish with one sentence about who chooses the programme in your home.', ar: 'اختم بجملة عن من يختار البرنامج في بيتك.' }
 ],
 starters: ['In my home we …', 'I always watch …', 'I hardly ever watch …', 'My father usually …', 'On Friday we …'],
 phrases: ['always', 'usually', 'sometimes', 'hardly ever', 'never', 'every day', 'every evening', 'once a week', 'twice a week', 'on Friday', 'the news', 'a sitcom', 'a soap opera', 'a documentary', 'a game show', 'a talk show', 'a reality show', 'a cartoon'],
 model: [
 'In my home we have one television in the living room.',
 'My father always watches the news at nine o\'clock.',
 'He never watches soap operas because he says they are too long.',
 'My mother usually watches a soap opera in the afternoon.',
 'I sometimes watch a game show with my father after dinner.',
 'I hardly ever watch documentaries. They are interesting but very long.',
 'My little brother always watches cartoons on Friday morning.',
 'On Friday evening my mother chooses the programme, so we watch her soap opera together.'
 ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'What do you watch on TV? Say three kinds of show and how often you watch each one.',
 use: ['I sometimes watch …', 'I never watch …', 'I hardly ever watch …'] },
 { id: 's2', q: 'What was the last thing you watched on TV? Did you like it?',
 use: ['The last thing I watched was …', 'I liked it because …', 'I did not like it because …'] },
 { id: 's3', q: 'Do you relax in your free time? What do you do?',
 use: ['In my free time I usually …', 'I sometimes …'] },
 { id: 's4', q: 'Do you go to the movies? How often do you go?',
 use: ['I go to the movies once a month.', 'I hardly ever go because …'] },
 { id: 's5', q: 'Who chooses the programme on your TV at home?',
 use: ['My father usually chooses …', 'We take turns.'] },
 { id: 's6', q: 'Which show do you never watch? Why?',
 use: ['I never watch … because …', 'I think it is …'] }
 ]
};

/* ---------- 7. SHADOWING ---------- */
/* s04 ("Are you serious?") is out of the shadow part: the recording does not say it.
   The line is kept in SHADOW.removed, with its window, until the listening is re-recorded. */
window.SHADOW = {"minTakes":1,"audio":"au-s2-media4.mp3","lines":[{"id":"s01","slow":"l2s2-s01-slow.mp3","who":"Eric","text":"This soup is delicious.","tip":{"en":"Stress delicious and stop cleanly.","ar":"شدّد على delicious وتوقف بوضوح."},"start":0.19,"end":1.74},{"id":"s02","slow":"l2s2-s02-slow.mp3","start":10.96,"end":12.15,"who":"Eric","text":"You watch too much TV.","tip":{"en":"Stress too much.","ar":"شدّد على too much."}},{"id":"s03","slow":"l2s2-s03-slow.mp3","start":13.18,"end":15.43,"who":"Mandy","text":"I hardly ever watch TV.","tip":{"en":"hardly ever as one block.","ar":"hardly ever كتلة واحدة."}},{"id":"s05","slow":"l2s2-s05-slow.mp3","who":"Mandy","text":"Sometimes I watch the morning shows.","tip":{"en":"sometimes first, then the shows.","ar":"sometimes أولاً ثم البرامج."},"start":18.21,"end":20.34},{"id":"s06","slow":"l2s2-s06-slow.mp3","start":20.85,"end":22.4,"who":"Mandy","text":"I usually watch the late movie.","tip":{"en":"usually clear, then late movie.","ar":"usually واضحة ثم late movie."}},{"id":"s07","slow":"l2s2-s07-slow.mp3","start":27.18,"end":28.48,"who":"Eric","text":"You never talk to me.","tip":{"en":"Stress never.","ar":"شدّد على never."}},{"id":"s08","slow":"l2s2-s08-slow.mp3","start":30.69,"end":33.36,"who":"Mandy","text":"I talk to you during the commercials.","tip":{"en":"Light and quick, like the joke it is.","ar":"خفيفة وسريعة، فهي طرفة."}}],"src":{"en":"Lines from the same recording you heard in Listening. A single line is spoken by the device voice because the recording has no pauses between the two speakers.","ar":"سطور من نفس التسجيل الذي سمعته في الاستماع. السطر الواحد يُقرأ بصوت الجهاز لأن التسجيل لا يتخلله وقفات بين المتحدثين."},"removed":[{"id":"s04","text":"Are you serious?","window":[16.18,17.37],"note":{"en":"Removed from the shadow part: the recording does not say this line, so shadowing it would teach the wrong sound. It goes back the day the listening is re-recorded.","ar":"اتشال من جزء التقليد: التسجيل مش بيقول السطر ده، فالتقليد هيعلم الصوت الغلط. بيرجع يوم ما الاستماع يتسجل تاني."}}]};

/* ---------- 8. PREPARATION FOR SESSION 3 ---------- */
window.PREP = {
 "next": 3,
 "vocab": [
  {
   "en": "go straight home",
   "ar": "يعود مباشرة إلى البيت",
   "pct": 100,
   "ex": "After class I usually go straight home.",
   "src": "next"
  },
  {
   "en": "meet a friend for dinner",
   "ar": "يقابل صديقاً على العشاء",
   "pct": 90,
   "ex": "Sometimes I meet a friend for dinner near the school.",
   "src": "next"
  },
  {
   "en": "hang out with friends",
   "ar": "يتسكع مع الأصدقاء",
   "pct": 80,
   "ex": "On Thursday I hang out with friends from work.",
   "src": "next"
  },
  {
   "en": "go to the gym",
   "ar": "يذهب إلى الجيم",
   "pct": 70,
   "ex": "He goes to the gym in the morning before class.",
   "src": "next"
  },
  {
   "en": "go shopping",
   "ar": "يذهب للتسوق",
   "pct": 60,
   "ex": "We sometimes go shopping at the weekend.",
   "src": "next"
  },
  {
   "en": "take a short break",
   "ar": "يأخذ راحة قصيرة",
   "pct": 50,
   "ex": "I take a short break after work, then I study.",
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
   "q": "Which word means \"يعود مباشرة إلى البيت\"?",
   "o": [
    "meet a friend for dinner",
    "go to the gym",
    "hang out with friends",
    "go straight home"
   ],
   "a": 3,
   "why": {
    "en": "go straight home means يعود مباشرة إلى البيت.",
    "ar": "go straight home معناها يعود مباشرة إلى البيت."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"يقابل صديقاً على العشاء\"?",
   "o": [
    "hang out with friends",
    "meet a friend for dinner",
    "go straight home",
    "go to the gym"
   ],
   "a": 1,
   "why": {
    "en": "meet a friend for dinner means يقابل صديقاً على العشاء.",
    "ar": "meet a friend for dinner معناها يقابل صديقاً على العشاء."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"يتسكع مع الأصدقاء\"?",
   "o": [
    "go to the gym",
    "hang out with friends",
    "go straight home",
    "meet a friend for dinner"
   ],
   "a": 1,
   "why": {
    "en": "hang out with friends means يتسكع مع الأصدقاء.",
    "ar": "hang out with friends معناها يتسكع مع الأصدقاء."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"يذهب إلى الجيم\"?",
   "o": [
    "hang out with friends",
    "meet a friend for dinner",
    "go to the gym",
    "go straight home"
   ],
   "a": 2,
   "why": {
    "en": "go to the gym means يذهب إلى الجيم.",
    "ar": "go to the gym معناها يذهب إلى الجيم."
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
   "who": "Yara",
   "text": "Do you go straight home after class?",
   "ar": "بتروح البيت على طول بعد الحصة؟",
   "audio": "prep-l2s2-s01.mp3"
  },
  {
   "who": "Karim",
   "text": "No, I go to the gym, then I meet a friend for dinner.",
   "ar": "لأ، بروح الجيم وبعدين أقابل صاحبي على العشا.",
   "audio": "prep-l2s2-s02.mp3"
  },
  {
   "who": "Yara",
   "text": "On Friday I hang out with friends.",
   "ar": "يوم الجمعة بخرج مع أصحابي.",
   "audio": "prep-l2s2-s03.mp3"
  },
  {
   "who": "Karim",
   "text": "I go shopping, then take a short break.",
   "ar": "بروح أتسوق وبعدين آخد بريك قصير.",
   "audio": "prep-l2s2-s04.mp3"
  }
 ],
 "marks": [
  "go straight home",
  "meet a friend for dinner",
  "hang out with friends",
  "go to the gym",
  "go shopping",
  "take a short break"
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
   "en": "2 people speak: Yara and Karim.",
   "ar": "2 أشخاص بيتكلموا: Yara و Karim."
  }
 },
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Yara",
    "Karim",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Yara speaks first.",
    "ar": "Yara هو أول من يتكلم."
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
    "en": "Two people speak: Yara and Karim.",
    "ar": "شخصان يتكلمان: Yara وKarim."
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
  "file": "l2s2-prep-v2.mp4",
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

/* ---------- 10. GAME: How often? ----------
 A solo game inside the grammar part. No timer, no coins, no streak: eight rounds,
 a running score, and the student's own best. The adverbs and the TV words are this
 session's own, so the game teaches nothing new. */
window.GAME_HO = {
 title: { en: 'How often?', ar: 'كم مرة؟' },
 tagline: { en: 'Solo game: read the sentence, read the bar, pick the adverb. No timer.', ar: 'لعبة فردية: اقرأ الجملة والشريط ثم اختر الظرف. بدون مؤقت.' },
 lead: { en: 'Eight rounds on the frequency adverbs. The bar shows how often something happens: tap the adverb that matches it. Your score runs as you play, and your best stays on this page.', ar: 'ثماني جولات على ظروف التكرار في هذه الجلسة. الشريط يبيّن كم مرة يحدث الشيء: اضغط الظرف المطابق. النقاط تزيد أثناء اللعب، وأفضل نتيجة تبقى في هذه النص.' },
 rounds: [
 { id: 'ho1', cue: 'Nadia watches the news every evening, seven days a week.', bar: 100,
 o: ['always', 'usually', 'often', 'sometimes'], a: 0,
 why: { en: 'Seven days a week is every day, so always.', ar: 'سبعة أيام في الأسبوع أي كل يوم: always.' } },
 { id: 'ho2', cue: 'Omar watches cartoons six days out of seven.', bar: 90,
 o: ['usually', 'sometimes', 'hardly ever', 'never'], a: 0,
 why: { en: 'Almost every day, but not every day: usually.', ar: 'تقريباً كل يوم، لكن ليس كل يوم: usually.' } },
 { id: 'ho3', cue: 'Dina watches a documentary four or five times a week.', bar: 70,
 o: ['often', 'never', 'hardly ever', 'always'], a: 0,
 why: { en: 'More than half of the days: often.', ar: 'أكثر من نصف الأيام: often.' } },
 { id: 'ho4', cue: 'Karim watches a film once or twice a week.', bar: 40,
 o: ['sometimes', 'always', 'usually', 'never'], a: 0,
 why: { en: 'Once or twice a week is sometimes.', ar: 'مرة أو مرتين في الأسبوع: sometimes.' } },
 { id: 'ho5', cue: 'My father watches soap operas maybe once a year.', bar: 10,
 o: ['hardly ever', 'often', 'always', 'sometimes'], a: 0,
 why: { en: 'Almost never, so hardly ever.', ar: 'تقريباً لا يحدث: hardly ever.' } },
 { id: 'ho6', cue: 'Sara does not watch TV at all. She has no television.', bar: 0,
 o: ['never', 'hardly ever', 'sometimes', 'usually'], a: 0,
 why: { en: 'Not at any time: never.', ar: 'لا يحدث إطلاقاً: never.' } },
 { id: 'ho7', cue: 'Which sentence puts the adverb in the right place?', bar: null,
 o: ['She usually watches the news at nine.', 'She watches usually the news at nine.', 'She usually watch the news at nine.', 'She is usually watches the news at nine.'], a: 0,
 why: { en: 'The frequency adverb goes after the subject and before the main verb: she usually watches.', ar: 'ظرف التكرار بعد الفاعل وقبل الفعل الرئيسي: she usually watches.' } },
 { id: 'ho8', cue: '___ do you watch TV? — Every evening.', bar: null,
 o: ['How often', 'How many', 'How long', 'How much'], a: 0,
 why: { en: 'How often asks about frequency, and every evening answers it.', ar: 'How often تسأل عن التكرار، وevery evening هي الجواب.' } }
 ]
};

/* Spaced retrieval: the last session and the level before this one. */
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
    "en": "the last session",
    "ar": "الجلسة اللي فاتت"
   },
   "items": [
    {
     "id": "d1a",
     "type": "gap",
     "q": "At the cinema queue: \"What ___ you do at the weekend?\"  \"I usually go bowling.\"",
     "o": [
      "do",
      "does",
      "are",
      "is"
     ],
     "a": 0,
     "why": {
      "en": "With \"you\" the question uses \"do\".",
      "ar": "مع \"you\" السؤال بياخد \"do\"."
     }
    },
    {
     "id": "d1b",
     "type": "choose",
     "q": "\"Does your brother ___ out on Fridays?\"  \"No, he stays at home.\"",
     "o": [
      "goes",
      "go",
      "going",
      "went"
     ],
     "a": 1,
     "why": {
      "en": "After \"does\" the verb stays in its plain form.",
      "ar": "بعد \"does\" الفعل بيفضل في شكله الأساسي."
     }
    },
    {
     "id": "d1c",
     "type": "correct",
     "q": "Which line says what someone enjoys?",
     "o": [
      "She like going out.",
      "She likes going out.",
      "She liking going out.",
      "She is like going out."
     ],
     "a": 1,
     "why": {
      "en": "With \"she\" the verb takes an s: she likes.",
      "ar": "مع \"she\" الفعل بياخد s: she likes."
     }
    },
    {
     "id": "d1d",
     "type": "gap",
     "q": "The bowling alley has three lanes upstairs and four downstairs. There are ___ lanes.",
     "o": [
      "six",
      "seven",
      "eight",
      "nine"
     ],
     "a": 1,
     "why": {
      "en": "Three and four make seven.",
      "ar": "تلاتة وأربعة يساووا سبعة."
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "earlier levels",
    "ar": "مستويات فاتت"
   },
   "items": [
    {
     "id": "d3a",
     "type": "gap",
     "q": "At the ticket window: \"What is your ___ name?\"  \"It is Ghoneim.\"",
     "o": [
      "last",
      "first",
      "middle",
      "full"
     ],
     "a": 0,
     "why": {
      "en": "\"Ghoneim\" is the family name, so the question asks for the last name.",
      "ar": "\"Ghoneim\" اسم العائلة، فالسؤال بيطلب الاسم الأخير."
     }
    },
    {
     "id": "d3b",
     "type": "choose",
     "q": "The cinema calls to confirm. \"My mobile ___ is 0127 553 8814.\"",
     "o": [
      "number",
      "name",
      "letter",
      "member"
     ],
     "a": 0,
     "why": {
      "en": "A string of digits is a number.",
      "ar": "مجموعة أرقام دي number."
     }
    },
    {
     "id": "d3c",
     "type": "correct",
     "q": "Which line asks about the actor someone likes best?",
     "o": [
      "Who is your best actor?",
      "Who your best actor is?",
      "What is your best actor name?",
      "Where is your best actor?"
     ],
     "a": 0,
     "why": {
      "en": "The question form needs who is.",
      "ar": "صيغة السؤال محتاجة who is."
     }
    },
    {
     "id": "d3d",
     "type": "gap",
     "q": "\"Are you a member of the film club?\"  \"No, I ___ not.\"",
     "o": [
      "am",
      "is",
      "are",
      "be"
     ],
     "a": 0,
     "why": {
      "en": "The short answer to \"Are you...?\" is \"No, I am not.\"",
      "ar": "الرد القصير على \"Are you...?\" هو \"No, I am not.\""
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "earlier levels, earlier sessions",
    "ar": "مستويات فاتت، جلسات أقدم"
   },
   "items": [
    {
     "id": "d6a",
     "type": "gap",
     "q": "A neighbour knocks: \"___ are you today?\"  \"Much better, thank you.\"",
     "o": [
      "How",
      "What",
      "Who",
      "Where"
     ],
     "a": 0,
     "why": {
      "en": "How are you asks about the person, and the answer describes the state.",
      "ar": "How are you بتسأل عن الحال، والرد بيوصفه."
     }
    },
    {
     "id": "d6b",
     "type": "choose",
     "q": "At the door: \"Good evening. ___ name is Adham.\"",
     "o": [
      "My",
      "I",
      "Me",
      "Mine"
     ],
     "a": 0,
     "why": {
      "en": "Before a name you need My.",
      "ar": "قبل الاسم بتحتاج My."
     }
    }
   ]
  }
 },
 "reading": {
  "from": {
   "en": "the last session and the level before this one",
   "ar": "الجلسة اللي فاتت والمستوى اللي قبل ده"
  },
  "text": [
   "Maha books tickets for the cinema on Thursday. The man at the window asks for her last name and her mobile number, and writes them on the envelope. Then he asks: \"Do you go out often?\" She says she goes out at the weekend, usually to a film or to a bowling alley.",
   "Her brother does not go out much. He stays at home and watches a series. There are three lanes upstairs in the bowling alley and four downstairs, so seven in all."
  ],
  "qs": [
   {
    "q": "What does the man at the window write down?",
    "o": [
     "Her first name only",
     "Her last name and her mobile number",
     "The name of the film",
     "The price of two tickets"
    ],
    "a": 1,
    "why": {
     "en": "The passage says he writes her last name and her mobile number.",
     "ar": "النص بيقول إنه بيكتب اسمها الأخير ورقم موبايلها."
    }
   },
   {
    "q": "When does Maha go out?",
    "o": [
     "Every day",
     "At the weekend",
     "On Thursday mornings",
     "She does not go out"
    ],
    "a": 1,
    "why": {
     "en": "She says she goes out at the weekend.",
     "ar": "هي بتقول إنها بتخرج في الويك إند."
    }
   },
   {
    "q": "How many bowling lanes are there?",
    "o": [
     "Four",
     "Three",
     "Seven",
     "Eight"
    ],
    "a": 2,
    "why": {
     "en": "Three upstairs and four downstairs make seven.",
     "ar": "تلاتة فوق وأربعة تحت يساووا سبعة."
    }
   }
  ]
 },
 "sourceLine": {
  "en": "the last session and earlier levels",
  "ar": "الجلسة اللي فاتت ومستويات فاتت"
 }
};
