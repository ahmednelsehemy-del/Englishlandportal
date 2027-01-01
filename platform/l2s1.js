/* Level 2, Session 1. The content file for one session, fetched when a student opens it.
 Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l2s1';
window.SESSION_LEVEL = 2;
window.SESSION_N = 1;
/* English Land, Level 2, Session 1. Content module.
 src: "session" = taken from Level2 - Session1.file (or Level2 - Session2.file for the preparation stage)
 "session-t" = transcribed from a picture 
 "auth" = written for this lesson, not */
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
 n: 1,
 title: { en: 'Free time: going out', ar: 'وقت الفراغ: الخروج' },
 unit: { en: 'Free time', ar: 'الوحدة 5، الدرس A' }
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

/* ---------- 1. STUDY ---------- */
window.STUDY = [
 { id: 'how', type: 'how', src: 'session',
 title: { en: 'How this level works', ar: 'كيف يعمل هذا المستوى' },
 facts: [
 { k: { en: 'Course length', ar: 'مدة الدورة' }, v: { en: 'One year', ar: 'سنة واحدة' } },
 { k: { en: 'Final goal of the path', ar: 'نهاية المسار' }, v: { en: 'B2, level 16', ar: 'B2، المستوى 16' } },
 { k: { en: 'Goal for the next six months', ar: 'هدف الأشهر الستة القادمة' }, v: { en: 'B1, around level 9', ar: 'B1، قرب المستوى 9' } },
 { k: { en: 'Each level', ar: 'كل مستوى' }, v: { en: '4 units, 7 sessions and an exam session', ar: '4 وحدات و7 جلسات وجلسة امتحان' } },
 { k: { en: 'To sit the level test', ar: 'لدخول اختبار المستوى' }, v: { en: 'Attend at least 5 sessions', ar: 'حضور 5 جلسات على الأقل' } },
 { k: { en: 'Tasks', ar: 'المهام' }, v: { en: 'Do them every session, by the deadline', ar: 'تُنجَز في كل جلسة وقبل الموعد النهائي' } }
 ],
 rulesTitle: { en: 'Class rules', ar: 'قواعد الحصة' },
 rules: [
 { en: 'Do not be more than 15 minutes late.', ar: 'لا تتأخر أكثر من 15 دقيقة.' },
 { en: 'Speak only English in the class.', ar: 'تحدث بالإنجليزية فقط في الحصة.' },
 { en: 'Do the tasks by the deadline.', ar: 'أنجز المهام قبل الموعد النهائي.' },
 { en: 'Respect each other.', ar: 'احترموا بعضكم بعضاً.' },
 { en: 'Try to say everything in English, even in the break and on WhatsApp.', ar: 'حاول أن تقول كل شيء بالإنجليزية، حتى في الاستراحة وعلى واتساب.' },
 { en: 'Turn on your camera in the session.', ar: 'شغّل الكاميرا أثناء الجلسة.' }
 ] },

 { id: 'vocab', type: 'vocab', src: 'session',
 title: { en: 'Things we do in our free time', ar: 'ما نفعله في وقت فراغنا' },
 lead: { en: 'Do you do these things every day? Every week? Once a month?', ar: 'هل تفعل هذه الأشياء كل يوم؟ كل أسبوع؟ مرة في الشهر؟' },
 ask: ['every day', 'every week', 'once a month'],
 items: [
 { img: 'img-go-movies.webp', en: 'go to the movies', ar: 'الذهاب إلى السينما', ex: 'I go to the movies once a month.' },
 { img: 'img-eat-out.webp', en: 'eat out', ar: 'تناول الطعام خارج المنزل', ex: 'We eat out on special occasions.' },
 { img: 'img-relax-tv.webp', en: 'relax in front of the TV', ar: 'أسترخي أمام التلفزيون', ex: 'On weeknights I relax in front of the TV.' },
 { img: 'img-rent-movies.webp', alt: 'renting movies', en: 'rent movies', ar: 'أستأجر أفلاماً', ex: 'Sometimes we rent movies.' },
 { img: 'img-go-gym.webp', alt: 'a gym', en: 'go to the gym', ar: 'أذهب إلى الجيم', ex: 'I go to the gym with my brother.' },
 { img: 'img-go-internet.webp', en: 'go on the Internet', ar: 'تصفّح الإنترنت', ex: 'I go on the Internet every night.' }
 ],
 },

 { id: 'freq', type: 'phrases', src: 'session-t',
 title: { en: 'How often? When?', ar: 'كم مرة؟ متى؟' },
 lead: { en: 'Phrases from the Free Time Survey. You will need them to answer "How often…?" and "When…?".', ar: 'عبارات من استبيان وقت الفراغ. ستحتاجها للإجابة عن "How often…?" و"When…?".' },
 items: [
 { en: 'every night', ar: 'كل ليلة' },
 { en: 'once or twice a week', ar: 'مرة أو مرتين في الأسبوع' },
 { en: 'two or three times a month', ar: 'مرتين أو ثلاث مرات في الشهر' },
 { en: 'once a month', ar: 'مرة في الشهر' },
 { en: 'only on special occasions', ar: 'في المناسبات الخاصة فقط' },
 { en: 'on weekends', ar: 'في عطلة نهاية الأسبوع' },
 { en: 'on weeknights', ar: 'في ليالي أيام الأسبوع' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'auth',
 title: { en: 'Grammar: asking about free time', ar: 'القواعد: السؤال عن وقت الفراغ' },
 lead: { en: 'Put a question word first, then do or does, then the person, then the verb.', ar: 'ضع كلمة السؤال أولاً، ثم do أو does، ثم الشخص، ثم الفعل.' },
 rows: [
 { q: 'How often do you go out?', a: 'Once or twice a week.' },
 { q: 'When do you usually go out?', a: 'On weekends.' },
 { q: 'Where do you go?', a: 'To the movies.' },
 { q: 'Who do you go out with?', a: 'With my friends.' },
 { q: 'What do you do in your free time?', a: 'I go on the Internet.' },
 { q: 'How often does your family eat out together?', a: 'Twice a month.' }
 ],
 rules: [
 { en: 'Use do with I, you, we and they.', ar: 'استخدم do مع I وyou وwe وthey.' },
 { en: 'Use does with he, she, it and one person or thing, like "your family". The verb has no -s: "does your family eat", not "does your family eats".', ar: 'استخدم does مع he وshe وit وأي شخص واحد أو شيء واحد مثل "your family". لا تضف -s إلى الفعل: does your family eat.' },
 { en: 'The answer starts with the time or the place: "On weekends." "To the movies."', ar: 'تبدأ الإجابة بالوقت أو المكان: "On weekends." "To the movies."' }
 ], },

 { id: 'listen', type: 'audio', src: 'session',
 title: { en: 'Hear it: Robert does the survey', ar: 'اسمعها: روبرت يجيب عن الاستبيان' },
 lead: { en: 'This is the survey conversation of this session. Play it twice. The first time, just listen. The second time, read the transcript under it.', ar: 'دي محادثة الاستبيان بتاعة الجلسة دي. شغّلها مرتين. في المرة الأولى استمع فقط، وفي الثانية اقرأ النص أسفلها.' },
 form: { name: 'Robert Acosta', job: 'Student' },
 survey: [
 { q: 'How often do you go out?', o: ['every night', 'once or twice a week', 'other'], a: [1],
 why: { en: 'Robert says, "I guess I go out once or twice a week."' } },
 { q: 'When do you usually go out?', o: ['on weeknights', 'on weekends'], a: [1],
 why: { en: 'He says "On weekends", and no to weeknights.' } },
 { q: 'Where do you go?', o: ['to the movies', 'to restaurants', 'to the gym', 'other'], a: [0, 1],
 why: { en: 'He says "not the gym, that is for sure", and Rebecca ticks movies and restaurants.' } },
 { q: 'Who do you go out with?', o: ['my family', 'my friends', 'my girlfriend / boyfriend', 'other'], a: [1],
 why: { en: 'He answers "my friends". He has no girlfriend right now.' } },
 { q: 'How often does your family eat out together?', o: ['once or twice a week', 'two or three times a month', 'only on special occasions', 'other'], a: [3],
 why: { en: 'He says "Only once a month", which is none of the first three answers, so it goes in other.' } },
 { q: 'What do you do in your free time at home?', o: ['go on the Internet', 'relax in front of the TV', 'rent movies', 'other'], a: [3],
 why: { en: 'His answer is "I do surveys in magazines", so none of the three fits and other is right.' } }
 ],
 audio: 'au-lesson.mp3',
 checks: [
 { id: 'l1', src: 'session', q: { en: 'How many people are there?', ar: 'كم شخصاً هناك؟' }, o: ['One', 'Two', 'Three', 'Four'], a: 1,
 why: { en: 'Two people talk: Robert and his friend Rebecca.', ar: 'يتحدث شخصان: روبرت وصديقته ريبيكا.' } },
 { id: 'l2', src: 'session', q: { en: 'What are they talking about?', ar: 'عمّ يتحدثان؟' }, o: ['A survey about free time', 'A film at the cinema', 'A job interview', 'Homework'], a: 0,
 why: { en: 'Rebecca says, "It\'s a survey in my magazine… It\'s about your free time."', ar: 'تقول ريبيكا: "It\'s a survey in my magazine… It\'s about your free time."' } },
 { id: 'l3', src: 'auth', q: { en: 'How often does Robert go out?', ar: 'كم مرة يخرج روبرت؟' }, o: ['Every night', 'Once or twice a week', 'Once a month', 'Only on special occasions'], a: 1,
 why: { en: 'He says, "I guess I go out once or twice a week."', ar: 'يقول: "I guess I go out once or twice a week."' } },
 { id: 'l4', src: 'auth', q: { en: 'Where does Robert go?', ar: 'إلى أين يذهب روبرت؟' }, o: ['The movies and restaurants', 'The gym and restaurants', 'The movies and the gym', 'The gym only'], a: 0,
 why: { en: 'He says "not the gym, that\'s for sure", and Rebecca checks movies and restaurants.', ar: 'يقول إنه لا يذهب إلى النادي الرياضي، وتختار ريبيكا السينما والمطاعم.' } },
 { id: 'l5', src: 'auth', q: { en: 'Who does Robert go out with?', ar: 'مع من يخرج روبرت؟' }, o: ['His family', 'His friends', 'His girlfriend', 'Nobody'], a: 1,
 why: { en: 'He answers, "my friends". He has no girlfriend right now.', ar: 'يجيب: "my friends". وليست لديه صديقة حالياً.' } }
 ],
 transcript: [
 ['Rebecca', 'Hey Robert, listen to this. It\'s a survey in my magazine.'],
 ['Robert', 'What\'s it about?'],
 ['Rebecca', 'It\'s about your free time. Ask me the questions.'],
 ['Rebecca', 'Okay. One. How often do you go out? Every night? Once or twice a week? Other?'],
 ['Robert', 'Um, I guess I go out once or twice a week.'],
 ['Rebecca', 'Two. When do you usually go out? On weeknights? On weekends?'],
 ['Robert', 'On weekends.'],
 ['Rebecca', 'How about weeknights?'],
 ['Robert', 'No.'],
 ['Rebecca', 'Three. Where do you go? To the movies? To restaurants? To the gym?'],
 ['Robert', 'Well, not the gym, that\'s for sure. Check movies and restaurants.'],
 ['Rebecca', 'Four. Who do you go out with? Your family? Your friends? Your girlfriend?'],
 ['Robert', 'Um, my friends.'],
 ['Rebecca', 'Friends? No girlfriend?'],
 ['Robert', 'No, not right now.'],
 ['Rebecca', 'Five. How often does your family eat out together?'],
 ['Robert', 'No way. Only once a month.'],
 ['Rebecca', 'Last question. Six. What do you do in your free time at home? Do you go on the Internet? Relax in front of the TV? Rent movies?'],
 ['Robert', 'Yeah. I do surveys in magazines.']
 ], },

 { id: 'class', type: 'class', src: 'session',
 title: { en: 'In class: ask a partner, then tell the class', ar: 'في الحصة: اسأل زميلك ثم أخبر الصف' },
 lead: { en: 'You will do this with a partner in the live session. Read the questions now so you are ready.', ar: 'ستفعل هذا مع زميلك في الحصة المباشرة. اقرأ الأسئلة الآن لتكون مستعداً.' },
 ask: ['What\'s your name?', 'What do you do for a living?', 'How old are you?', 'What\'s your favorite food?', 'What\'s your favorite color?', 'What\'s your favorite movie?', 'Where are you from?', 'Where do you live?'],
 tell: ['What\'s their name?', 'What do they do?', 'How old are they?', 'What\'s their favorite food?', 'What\'s their favorite color?', 'What\'s their favorite movie?', 'Where are they from?', 'Where do they live?'] },

 {
 "id": "qgame",
 "type": "game",
 "src": "auth",
 "title": {
 "en": "Game: the right question, and the right answer",
 "ar": "لعبة: السؤال الصح، والإجابة الصح"
 },
 "lead": {
 "en": "six question-and-answer pairs and the how-often words.",
 "ar": "عرض الجلسة ما اتسحبش، فاللعبة دي مبنية من الجلسة نفسها: الست أزواج سؤال وجواب اللي في كارت القواعد، وكلمات how often اللي في كارت العبارات."
 },
 "rules": {
 "en": "Choose the answer that fits the question, then check. One point for each right answer, and you can play again.",
 "ar": "اختار الإجابة اللي تناسب السؤال، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."
 },
 "qs": [
 {
 "q": "\"How often do you go out?\"",
 "o": [
 "Once or twice a week.",
 "To the movies.",
 "With my friends.",
 "On weekends."
 ],
 "a": 0,
 "why": {
 "en": "How often asks for a frequency, so once or twice a week.",
 "ar": "how often بتسأل عن التكرار، فالإجابة once or twice a week."
 }
 },
 {
 "q": "\"When do you usually go out?\"",
 "o": [
 "To the movies.",
 "On weekends.",
 "With my friends.",
 "Twice a month."
 ],
 "a": 1,
 "why": {
 "en": "When asks for the time, so on weekends.",
 "ar": "when بتسأل عن الوقت، فالإجابة on weekends."
 }
 },
 {
 "q": "\"Where do you go?\"",
 "o": [
 "With my friends.",
 "Once a week.",
 "To the movies.",
 "On weekends."
 ],
 "a": 2,
 "why": {
 "en": "Where asks for the place.",
 "ar": "where بتسأل عن المكان."
 }
 },
 {
 "q": "\"Who do you go out with?\"",
 "o": [
 "With my friends.",
 "To the movies.",
 "Twice a month.",
 "On weekends."
 ],
 "a": 0,
 "why": {
 "en": "Who asks about the person.",
 "ar": "who بتسأل عن الشخص."
 }
 },
 {
 "q": "\"What do you do in your free time?\"",
 "o": [
 "On weekends.",
 "I go on the Internet.",
 "With my friends.",
 "Once a week."
 ],
 "a": 1,
 "why": {
 "en": "What asks about the activity.",
 "ar": "what بتسأل عن النشاط."
 }
 },
 {
 "q": "\"How often does your family eat out together?\"",
 "o": [
 "In a restaurant near home.",
 "With my parents.",
 "Twice a month.",
 "On Fridays."
 ],
 "a": 2,
 "why": {
 "en": "How often asks for a frequency, so twice a month.",
 "ar": "how often بتسأل عن التكرار، فالإجابة twice a month."
 }
 },
 {
 "q": "Which question asks about frequency?",
 "o": [
 "Where do you go?",
 "How often do you go out?",
 "Who do you go with?",
 "What do you do?"
 ],
 "a": 1,
 "why": {
 "en": "How often is the frequency question.",
 "ar": "how often هو سؤال التكرار."
 }
 },
 {
 "q": "Which question word asks about a person?",
 "o": [
 "When",
 "Where",
 "Who",
 "What"
 ],
 "a": 2,
 "why": {
 "en": "Who asks about a person.",
 "ar": "who بتسأل عن شخص."
 }
 },
 {
 "q": "\"___ does she go?\" She goes on Fridays.",
 "o": [
 "When",
 "Who",
 "What",
 "How often"
 ],
 "a": 0,
 "why": {
 "en": "The answer is a day, so the question is when.",
 "ar": "الإجابة يوم، فالسؤال when."
 }
 },
 {
 "q": "\"___ do you go with?\" With my sister.",
 "o": [
 "Where",
 "Who",
 "When",
 "What"
 ],
 "a": 1,
 "why": {
 "en": "The answer is a person, so who.",
 "ar": "الإجابة شخص، فالسؤال who."
 }
 }
 ]
 },
 {
 "id": "freetimerp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: ask a partner, then tell the class",
 "ar": "تمثيل: اسأل زميلك، وبعدين احكي للفصل"
 },
 "lead": {
 "en": "Pair work: ask these questions, then tell the class about your partner.",
 "ar": "مبنية من الجلسة دي، لأن عرضها ما اتسحبش: شغل الأزواج في الجلسة بيسأل الأسئلة دي، وبعدين كل طالب يحكي للفصل عن زميله. الأسئلة من الجلسة نفسها."
 },
 "rules": {
 "en": "English only. Ask every question, answer in a full sentence, then swap. Tick each step when you have done it.",
 "ar": "إنجليزي بس. اسأل كل الأسئلة، وجاوب بجملة كاملة، وبعدين اتبادلوا. علّم على كل خطوة بعد ما تعملها."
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
 "brief": "Ask about free time and about the person.",
 "tasks": [
 "Ask: What do you do in your free time?",
 "Ask: How often do you go out?",
 "Ask: When do you usually go out?",
 "Ask: Where do you go?",
 "Ask: Who do you go out with?"
 ],
 "phrases": [
 "How often do you.?",
 "When do you usually.?",
 "Who do you go out with?"
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer, then tell the class about your partner.",
 "tasks": [
 "Answer: I. in my free time.",
 "Answer: I go out.",
 "Answer: I usually go out.",
 "Answer: I go to.",
 "Answer: I go out with.",
 "Tell the class: My partner is. He/She goes out.",
 "Then swap roles and take the questions."
 ],
 "phrases": [
 "My partner is.",
 "He usually.",
 "She hardly ever."
 ]
 }
 ]
 },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Prepare a presentation introducing yourself to give in class.', ar: 'حضّر عرضاً تقديمياً تعرّف فيه بنفسك لتقدمه في الحصة.' },
 { en: "Study the lecture video again, then write five sentences about your free time with the phrases.", ar: "ذاكر فيديو المحاضرة تاني، وبعدين اكتب خمس جمل عن وقت فراغك بالعبارات اللي في الجلسة دي." },
 { en: 'Prepare a presentation about your free time activities.', ar: 'حضّر عرضاً عن أنشطة وقت فراغك.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Revise the presentation.', ar: 'راجع الجلسة التقديمي.' },
 { en: "Read the Reading text again, then answer its questions without looking back at it.", ar: "اقرا نص القراءة في الجلسة دي تاني، وبعدين جاوب أسئلته من غير ما تبص فيه." }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK (36 items, 24 drawn per attempt) ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
const fl = (id, ctx, q, acc, why, ar) => ({ id, kind: 'fill', ctx, q, acc, why, ar });
window.PRACTICE = {
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: "Grammar only: how often, where, when and who questions, where the frequency adverbs sit, and short answers with do and does.", ar: "قواعد بس: أسئلة how often و where و when و who، ومكان ظروف التكرار، والإجابات القصيرة بـ do و does." },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: "Words only: going out, eating out, going to the movies, and the frequency phrases once a week and twice a month.", ar: "كلمات بس: الخروج والأكل برة والسينما، وعبارات التكرار once a week و twice a month." },
 pass: 0.7, draw: 15,
 grammarIds: ['p1','p2','p3','p4','p5','p6','p7','p8','p9','p12','p13','p16','p18','p19','p21','p22','p23','p24','p27','p28','p29','p30','p31','p32','p35','p36'],
 vocabIds: ['p10','p11','p14','p15','p17','p20','p25','p26','p33','p34','v1','v2','v3','v4','v5','v6'],
 bank: [
 mc('p1', 'At a café', '___ do you meet your friends? "Once or twice a week."', ['How often', 'How many', 'How long', 'Who'], 0,
 '"Once or twice a week" says how many times, so the question is How often.', '"Once or twice a week" تدل على عدد المرات، لذلك السؤال هو How often.'),
 mc('p2', 'New colleague', '___ do you usually have lunch? "At two o\'clock."', ['When', 'Where', 'Who', 'How often'], 0,
 'A time answer needs When. Where asks about a place.', 'الإجابة بوقت تحتاج إلى When، أما Where فتسأل عن المكان.'),
 mc('p3', 'At the gym', '___ do you go to the gym with? "My brother."', ['Who', 'Where', 'What', 'When'], 0,
 'Who asks about a person. Notice that "with" stays at the end of the question.', 'Who يسأل عن شخص. لاحظ أن "with" تبقى في آخر السؤال.'),
 mc('p4', 'Neighbours talking', 'How often does your family eat out? Choose the best answer.', ['Only on special occasions.', 'At a restaurant.', 'With my cousins.', 'Yesterday.'], 0,
 'How often needs a frequency answer. The other three answer where, who or when.', 'How often تحتاج إجابة عن التكرار. الخيارات الأخرى تجيب عن المكان أو الشخص أو الوقت.'),
 mc('p5', 'After school', 'Where ___ your sister go after class?', ['do', 'does', 'is', 'are'], 1,
 '"Your sister" is one person (she), so we use does.', '"Your sister" شخص واحد (she)، لذلك نستخدم does.'),
 mc('p6', 'Weekend plans', 'I usually go to the beach ___ weekends.', ['on', 'in', 'at', 'by'], 0,
 'We say on weekends, on Fridays, on weeknights.', 'نقول on weekends وon Fridays وon weeknights.'),
 mc('p7', 'Phone call', 'Do you go on the Internet every day? Choose the correct short answer.', ['Yes, I do.', 'Yes, I does.', 'Yes, I am.', 'Yes, I go do.'], 0,
 'A question with Do is answered with do: "Yes, I do." or "No, I don\'t."', 'السؤال الذي يبدأ بـ Do يُجاب عنه بـ do: "Yes, I do." أو "No, I don\'t."'),
 mc('p8', 'Online chat', 'Which sentence is correct?', ['I go out with my friends on weekends.', 'I am go out with my friends on weekends.', 'I goes out with my friends on weekends.', 'I go out on with my friends weekends.'], 0,
 'With I we use the base verb: go. There is no am and no -es.', 'مع I نستخدم الفعل بصيغته الأساسية go. لا نستخدم am ولا -es.'),
 mc('p9', 'Family dinner', '___ your brother like going to the movies?', ['Do', 'Does', 'Is', 'Are'], 1,
 '"Your brother" is he, so the question starts with Does.', '"Your brother" تعني he، لذلك يبدأ السؤال بـ Does.'),
 mc('p10', 'Planning Friday', '"We eat out on Fridays" means we eat…', ['at a restaurant', 'at home', 'in the car', 'alone'], 0,
 'To eat out is to eat in a restaurant, not at home.', 'eat out تعني تناول الطعام في مطعم وليس في البيت.'),
 mc('p11', 'Cinema queue', '"We go to the movies once a month." This is the same as…', ['twelve times a year', 'every week', 'every day', 'never'], 0,
 'Once a month × 12 months = twelve times a year.', 'مرة في الشهر × 12 شهراً = اثنتا عشرة مرة في السنة.'),
 mc('p12', 'Talking about a friend', 'My cousin ___ out every Friday.', ['goes', 'go', 'going', 'is go'], 0,
 'My cousin is he or she, so the verb takes -es: goes.', 'My cousin تعني he أو she، لذلك يأخذ الفعل -es: goes.'),
 mc('p13', 'A text to a friend', 'I go out ___ my cousins on Saturdays.', ['with', 'to', 'at', 'in'], 0,
 '"Go out with" + a person. We use "to" for places.', 'نقول go out with + شخص. أما to فنستخدمها مع الأماكن.'),
 mc('p14', 'Holiday talk', 'Where do you go on vacation? Choose the best answer.', ['To Alexandria.', 'In July.', 'With my family.', 'Twice a year.'], 0,
 'Where needs a place. "In July" is when, "with my family" is who.', 'Where تحتاج إلى مكان. "In July" وقت و"with my family" شخص.'),
 mc('p15', 'Evening at home', 'What do you do in your free time at home? Choose the best answer.', ['I relax in front of the TV.', 'At home.', 'On weekends.', 'Every night.'], 0,
 'What … do asks about an activity, so the answer is an action.', 'What … do تسأل عن نشاط، لذلك الإجابة تكون فعلاً.'),
 mc('p16', 'Chat with a classmate', 'A: "Do you go out on weeknights?" B: "No, I ___."', ["don't", "doesn't", "am not", "not"], 0,
 'The question uses Do with you, so the short answer uses don\'t.', 'السؤال يستخدم Do مع you، لذلك الإجابة القصيرة تستخدم don\'t.'),
 mc('p17', 'Waiting room', 'How often do you exercise? Which answer is NOT possible?', ['At the gym.', 'Every morning.', 'Twice a week.', 'Once a month.'], 0,
 '"At the gym" says where. The other answers say how often.', '"At the gym" تقول أين. الإجابات الأخرى تقول كم مرة.'),
 mc('p18', 'Neighbours', 'Where ___ they live?', ['do', 'does', 'is', 'am'], 0,
 '"They" takes do.', 'الضمير they يأخذ do.'),
 mc('p19', 'New student', 'Which question asks about a place?', ['Where do you go on Fridays?', 'When do you go on Fridays?', 'Who do you go with on Fridays?', 'How often do you go on Fridays?'], 0,
 'Where = place, When = time, Who = person, How often = frequency.', 'Where = مكان، When = وقت، Who = شخص، How often = تكرار.'),
 mc('p20', 'Online survey', 'You answer "two or three times a month". Which question did you read?', ['How often do you eat out?', 'Where do you eat out?', 'Who do you eat out with?', 'What do you eat out?'], 0,
 '"Two or three times a month" is a frequency, so the question is How often.', '"Two or three times a month" تكرار، لذلك السؤال هو How often.'),
 fl('p21', 'At a café', 'How ___ do you drink coffee? "Twice a day."', ['often'],
 'How often asks about frequency.', 'How often تسأل عن التكرار.'),
 fl('p22', 'New neighbour', '___ do you live? "In Maadi."', ['where'],
 'The answer is a place, so the question word is Where.', 'الإجابة مكان، لذلك كلمة السؤال Where.'),
 fl('p23', 'Cinema', 'Who ___ you go to the movies with? "My cousins."', ['do'],
 'With you we use do. The verb stays "go".', 'مع you نستخدم do. ويبقى الفعل go.'),
 fl('p24', 'Morning routine', 'My sister ___ to the gym every morning. (go)', ['goes'],
 'He, she and it need the verb with -es: goes.', 'مع he وshe وit يأخذ الفعل -es: goes.'),
 fl('p25', 'Family dinner', 'We eat ___ at a restaurant on special occasions.', ['out'],
 'Eat out = eat in a restaurant.', 'eat out تعني الأكل في مطعم.'),
 fl('p26', 'Cinema', 'I go to the movies ___ a month. (one time)', ['once'],
 '"Once" means one time.', '"Once" تعني مرة واحدة.'),
 fl('p27', 'Family', 'My brother ___ not like the gym. (do / does)', ['does'],
 '"My brother" = he, so does not.', '"My brother" = he، لذلك does not.'),
 fl('p28', 'Weekend', 'I go out with my friends ___ weekends.', ['on'],
 'We say on weekends.', 'نقول on weekends.'),
 fl('p29', 'Chat', 'What ___ she do in her free time?', ['does'],
 '"She" takes does.', 'الضمير she يأخذ does.'),
 fl('p30', 'Phone call', 'Do you go on the Internet every day? "No, I ___."', ["don't", 'do not', 'dont'],
 'A short negative answer to a Do question: No, I don\'t.', 'الإجابة القصيرة المنفية لسؤال Do هي: No, I don\'t.'),
 fl('p31', 'Work', 'I go out ___ or twice a week.', ['once'],
 'The phrase is "once or twice a week".', 'العبارة هي "once or twice a week".'),
 fl('p32', 'Phone call', '___ do you usually go out? "On weeknights."', ['when'],
 '"On weeknights" is a time, so the question word is When.', '"On weeknights" وقت، لذلك كلمة السؤال When.'),
 fl('p33', 'At home', 'They relax in front of the ___ every night.', ['tv', 'television'],
 'Relax in front of the TV is a phrase from the survey.', 'relax in front of the TV عبارة من الاستبيان.'),
 fl('p34', 'Survey', 'How often do you eat out? "___ on special occasions."', ['only'],
 'The survey option is "only on special occasions".', 'الخيار في الاستبيان هو "only on special occasions".'),
 fl('p35', 'Friday plans', 'My friends ___ to restaurants on Fridays. (go)', ['go'],
 '"My friends" = they, so the verb has no -es.', '"My friends" = they، لذلك لا نضيف -es.'),
 fl('p36', 'At the gym', 'I ___ to the gym twice a month because I love tennis. (go)', ['go'],
 'With I, the verb stays as it is.', 'مع I يبقى الفعل كما هو.'),
 mc('v1', 'Talking about the weekend', 'We ___ at a restaurant on Friday. We do not cook.', ['eat out', 'eat in', 'eat up', 'eat off'], 0,
 'Eat out means eat in a restaurant.', 'eat out تعني الأكل في مطعم.'),
 mc('v2', 'Evening at home', 'After work I ___ in front of the TV.', ['relax', 'rent', 'check', 'guess'], 0,
 'Relax in front of the TV is the phrase from the survey.', 'relax in front of the TV هي العبارة من الاستبيان.'),
 mc('v3', 'Making plans', 'Which phrase means Monday to Friday evenings?', ['On weeknights', 'On weekends', 'Every night', 'Once a month'], 0,
 'Weeknights are the evenings of the working week.', 'weeknights هي أمسيات أيام العمل.'),
 mc('v4', 'Birthday', 'We go to a restaurant only on ___ occasions.', ['special', 'usual', 'every', 'often'], 0,
 'Only on special occasions means not very often, for a birthday or a wedding.', 'only on special occasions تعني ليس كثيراً، في عيد ميلاد أو فرح.'),
 mc('v5', 'Sport', 'My sister loves tennis, so she goes to a ___ every month.', ['gym', 'survey', 'movie', 'park'], 0,
 'People exercise and play tennis at the gym.', 'الناس بيتمرنوا ويلعبوا تنس في الجيم.'),
 mc('v6', 'Free time', 'I ___ on the Internet for an hour every night.', ['go', 'make', 'do', 'play'], 0,
 'The phrase is go on the Internet.', 'العبارة هي go on the Internet.')
 ]
};

/* ---------- 3. READING ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'Nour\'s week', ar: 'أسبوع نور' },
 text: [
 'Nour works at a bank in Cairo from Sunday to Thursday. Her weeks are busy, so Friday is her favorite day. In the morning she sleeps late and has breakfast with her mother. In the afternoon she meets her two best friends, Salma and Dina.',
 'They don\'t eat out very often. Dina is learning to cook, and she wants to try her new dishes on her friends. Once a month they go to the movies, but only to see a comedy. "I have enough serious things at work," Nour says.',
 'On weeknights Nour is usually tired. She relaxes in front of the TV for an hour and then goes to bed early. Her brother, Karim, thinks this is boring. He goes out every night and he doesn\'t cook at all. "My sister likes her small routine," he says, "and honestly, she is the one who always has a plan for the weekend."'
 ],
 qs: [
 { id: 'r1', q: 'Why do Nour and her friends not eat out very often?', o: ['Restaurants are too expensive for them.', 'They often eat Dina\'s cooking instead.', 'Nour does not like restaurants.', 'They are too busy on Fridays.'], a: 1,
 why: { en: 'The text never says "because of money". It says Dina is learning to cook and wants to try her dishes on her friends. So the friends eat Dina\'s food.', ar: 'النص لا يذكر المال. يقول إن دينا تتعلم الطبخ وتريد تجربة أطباقها على صديقاتها، أي أنهن يأكلن طعام دينا.' } },
 { id: 'r2', q: 'Why does Nour choose a comedy at the movies?', o: ['Comedies are shorter.', 'She wants to relax after a serious job.', 'Her friends only like comedies.', 'Tickets for comedies are cheaper.'], a: 1,
 why: { en: '"I have enough serious things at work" means her job is serious, so she wants something light in her free time.', ar: '"I have enough serious things at work" تعني أن عملها جاد، فهي تريد شيئاً خفيفاً في وقت فراغها.' } },
 { id: 'r3', q: 'Which days does Nour probably NOT work?', o: ['Sunday and Monday', 'Friday and Saturday', 'Tuesday and Wednesday', 'Thursday and Friday'], a: 1,
 why: { en: 'She works Sunday to Thursday. The two days left in the week are Friday and Saturday.', ar: 'تعمل من الأحد إلى الخميس. اليومان المتبقيان هما الجمعة والسبت.' } },
 { id: 'r4', q: 'Who goes out more often, Nour or Karim?', o: ['Nour', 'Karim', 'They go out the same', 'The text does not help us decide'], a: 1,
 why: { en: 'Karim goes out every night. Nour relaxes at home on weeknights and goes out mostly on Fridays and Saturdays.', ar: 'كريم يخرج كل ليلة. أما نور فتبقى في البيت في أيام الأسبوع وتخرج غالباً يومي الجمعة والسبت.' } },
 { id: 'r5', q: 'How does Karim probably feel about his sister?', o: ['He thinks she is lazy and he is angry.', 'He teases her, but he respects her.', 'He does not know her very well.', 'He wants to live with her friends.'], a: 1,
 why: { en: 'He says her routine is boring, which is teasing. Then he says she always has a plan for the weekend, which is a compliment.', ar: 'يقول إن روتينها ممل، وهذا مزاح. ثم يقول إنها دائماً لديها خطة لعطلة الأسبوع، وهذا مدح.' } },
 { id: 'r6', q: 'What is the main idea of the text?', o: ['Cooking is better than going out.', 'Nour has a quiet, planned routine that makes her happy.', 'Karim is a better brother than friend.', 'Banks are very busy in Cairo.'], a: 1,
 why: { en: 'Every paragraph shows Nour\'s calm routine: a relaxed Friday, simple weeknights, and a plan for the weekend.', ar: 'كل فقرة تُظهر روتين نور الهادئ: جمعة مريحة وأمسيات بسيطة وخطة لعطلة الأسبوع.' } }
 ],
 personal: {
 q: { en: 'Think about your own week. Which days are busy for you, and what do you do to relax? Write 3 or 4 sentences.', ar: 'فكّر في أسبوعك أنت. ما الأيام المزدحمة عندك، وماذا تفعل لتسترخي؟ اكتب 3 أو 4 جمل.' },
 minWords: 25,
 model: { en: 'My busy days are Sunday, Monday and Tuesday because I have classes and work. On Wednesday evening I go out with my friends and we eat pizza. On Fridays I sleep late and relax in front of the TV. I think I am like Nour because I need a quiet day after a long week.', ar: '' }
 }
};

/* ---------- 4. WRITING ---------- */
window.WRITING = {
 sentences: 10, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of ten sentences about your free time.', ar: 'اكتب فقرة من عشر جمل عن وقت فراغك.' },
 help: [
 { en: 'Say what you do, where you go and who you go with.', ar: 'قل ماذا تفعل وأين تذهب ومع من.' },
 { en: 'Say how often and when.', ar: 'قل كم مرة ومتى.' },
 { en: 'Finish with one sentence about why free time is important to you.', ar: 'اختم بجملة عن سبب أهمية وقت الفراغ بالنسبة لك.' }
 ],
 starters: ['In my free time I …', 'I go out with …', 'I go to … once or twice a week…', 'On weekends I …', 'My family … only on special occasions…'],
 phrases: ['every night', 'every day', 'every week', 'once or twice a week', 'once a week', 'twice a week', 'once a month', 'twice a month', 'times a month', 'on weekends', 'on weeknights', 'special occasions', 'with my', 'go out', 'go to', 'go on the internet', 'eat out', 'relax'],
 model: [
 'My name is Omar and I love my free time.',
 'On weeknights I relax at home in front of the TV.',
 'I go on the Internet every night for about an hour.',
 'On Fridays I go out with my friends.',
 'We go to the movies once or twice a month.',
 'We eat out two or three times a month, mostly at a pizza place.',
 'My family eats out together only on special occasions.',
 'I do not go to clubs because I do not like loud music.',
 'On Saturdays I visit my grandparents and we have lunch together.',
 'I think free time is important because it makes me happy.'
 ]
};

/* ---------- 5. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'What do you usually do in your free time? Say how often you do each thing.',
 use: ['I go to … once a week.', 'I go on the Internet every night.', 'On weekends I …'],
 model: 'In my free time I go on the Internet every night, and I watch videos or talk to friends. I go to the movies once a month with my brother. On weekends I go out with my friends and we sometimes eat out. I also relax in front of the TV on weeknights. I like my free time because it makes me feel good.' },
 { id: 's2', q: 'Tell me about your best friend. What do you do together?',
 use: ['My best friend is …', 'We go to … together.', 'We meet … times a month.'],
 model: 'My best friend is Ahmed. We meet two or three times a month. We go to a restaurant or we go to the movies. He likes comedies and I like action films, so we choose together. We talk a lot and we laugh a lot. He is a very good friend.' },
 { id: 's3', q: 'How often do you eat out? Where do you go, and who do you go with?',
 use: ['I eat out … a month.', 'I go to …', 'I go with my …'],
 model: 'I eat out about twice a month. I usually go to a small restaurant near my house. I go with my family on special occasions, like birthdays. With my friends I go for pizza on weekends. I like eating out because I do not need to cook or clean.' },
 { id: 's4', q: 'Describe your perfect weekend.',
 use: ['On Friday I …', 'On Saturday I …', 'I go out with …'],
 model: 'My perfect weekend starts on Friday morning. I sleep late and have a big breakfast with my family. In the afternoon I meet my friends and we go to the movies. On Saturday I visit my grandparents and we eat lunch together. In the evening I relax at home. It is a quiet weekend, but I love it.' },
 { id: 's5', q: 'What do you do at home in the evening to relax?',
 use: ['I relax in front of …', 'I go on the Internet and …', 'Sometimes I …'],
 model: 'In the evening I relax in front of the TV for an hour. Then I go on the Internet and read the news. Sometimes I rent a movie and watch it with my sister. I do not go out on weeknights because I am tired after work. I go to bed early.' },
 { id: 's6', q: 'Which do you like more, going out or staying at home? Why?',
 use: ['I like … more because …', 'When I go out, I …', 'When I stay at home, I …'],
 model: 'I like going out more, but only on weekends. When I go out, I meet my friends and we talk and eat. When I stay at home, I relax, but I sometimes feel bored. On weeknights I am tired, so I stay at home. I think both are good.' }
 ],
 tips: [
 { en: 'Answer in full sentences, not one word.', ar: 'أجب بجمل كاملة وليس بكلمة واحدة.' },
 { en: 'Use how often and when: "once a week", "on weekends".', ar: 'استخدم كم مرة ومتى: "once a week" و"on weekends".' },
 { en: 'If you stop, say what you do next. Keep going until the minute is over.', ar: 'إذا توقفت فقل ماذا تفعل بعد ذلك. واصل حتى تنتهي الدقيقة.' }
 ]
};

/* ---------- 5b. LISTENING (written for this lesson) ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: the free-time survey",
  "ar": "الاستماع: استبيان وقت الفراغ"
 },
 "lead": {
  "en": "An interviewer stops Robert Acosta, a student, and asks him the questions of a free-time survey. First learn how two words join. Then hear the whole conversation. Then answer seven questions.",
  "ar": "مذيع بيقابل روبرت أكوستا، طالب، ويسأله أسئلة استبيان عن وقت الفراغ. الأول اتعلم إزاي كلمتين بيتوصلوا. وبعدها اسمع المحادثة كلها. وبعدها جاوب سبع أسئلة."
 },
 "src": {
  "en": "Written and recorded for this session from the deck's own survey. The coursebook recording is not used: in it Robert refuses the gym and renting movies, which this session teaches.",
  "ar": "مكتوبة ومسجلة للجلسة دي من استبيان الجلسة نفسه. تسجيل الكتاب مش مستخدم: فيه روبرت بيرفض الجيم وتأجير الأفلام، والجلسة دي بتعلمهم."
 },
 "people": {
  "Interviewer": {
   "en": "Interviewer",
   "ar": "المذيع"
  },
  "Robert": {
   "en": "Robert Acosta",
   "ar": "روبرت أكوستا"
  }
 },
 "points": [
  {
   "id": "p1",
   "head": {
    "en": "Two words can sound like one",
    "ar": "كلمتان قد تبدوان كلمة واحدة"
   },
   "body": {
    "en": "In real speech the words do not stop. Listen to the answer once slowly, then at the speed Robert says it.",
    "ar": "في الكلام الطبيعي الكلمات لا تتوقف. اسمع الإجابة مرة ببطء، ومرة بالسرعة اللي بيقولها روبرت."
   },
   "phrase": "Once or twice a week, usually.",
   "line": "l04",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "l2s1-join1-slow.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "l2s1-join1-nat.mp3"
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "The question runs on",
    "ar": "السؤال بيجري"
   },
   "body": {
    "en": "How often do you becomes one run of sound. Listen to the question slowly, then as the interviewer asks it.",
    "ar": "How often do you بتبقى كتلة صوت واحدة. اسمع السؤال ببطء، وبعدها زي ما المذيع بيقوله."
   },
   "phrase": "How often do you go out?",
   "line": "l03",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "l2s1-join2-slow.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "l2s1-join2-nat.mp3"
   }
  }
 ],
 "dlg": {
  "audio": "eb-l2s1-listen.mp3",
  "note": {
   "en": "Two speakers: an interviewer and Robert Acosta, a student.",
   "ar": "متحدثان: مذيع وروبرت أكوستا، طالب."
  },
  "lines": [
   {
    "id": "l01",
    "who": "Interviewer",
    "text": "Excuse me, I'm doing a survey about free time. Can I ask you some questions?",
    "ar": "معلش، أنا بعمل استبيان عن وقت الفراغ. ممكن أسألك كام سؤال؟",
    "start": 2.0,
    "end": 6.25
   },
   {
    "id": "l02",
    "who": "Robert",
    "text": "Sure. My name is Robert Acosta, and I'm a student.",
    "ar": "أكيد. اسمي روبرت أكوستا، وأنا طالب.",
    "start": 6.75,
    "end": 10.0
   },
   {
    "id": "l03",
    "who": "Interviewer",
    "text": "Thank you, Robert. How often do you go out?",
    "ar": "شكراً يا روبرت. بتخرج كام مرة؟",
    "start": 10.5,
    "end": 13.18
   },
   {
    "id": "l04",
    "who": "Robert",
    "text": "Once or twice a week, usually.",
    "ar": "مرة أو مرتين في الأسبوع، عادةً.",
    "start": 13.68,
    "end": 15.28
   },
   {
    "id": "l05",
    "who": "Interviewer",
    "text": "When do you usually go out?",
    "ar": "بتخرج إمتى عادةً؟",
    "start": 15.78,
    "end": 17.39
   },
   {
    "id": "l06",
    "who": "Robert",
    "text": "On weekends. On weeknights, I stay at home.",
    "ar": "في عطلة الأسبوع. في ليالي أيام الأسبوع بفضل في البيت.",
    "start": 17.89,
    "end": 20.66
   },
   {
    "id": "l07",
    "who": "Interviewer",
    "text": "Where do you go?",
    "ar": "بتروح فين؟",
    "start": 21.16,
    "end": 22.24
   },
   {
    "id": "l08",
    "who": "Robert",
    "text": "To the movies, or to the gym with my brother.",
    "ar": "السينما، أو الجيم مع أخويا.",
    "start": 22.74,
    "end": 25.23
   },
   {
    "id": "l09",
    "who": "Interviewer",
    "text": "Who do you go out with?",
    "ar": "بتخرج مع مين؟",
    "start": 25.73,
    "end": 27.2
   },
   {
    "id": "l10",
    "who": "Robert",
    "text": "With my friends, and sometimes with my family.",
    "ar": "مع أصحابي، وساعات مع عيلتي.",
    "start": 27.7,
    "end": 30.3
   },
   {
    "id": "l11",
    "who": "Interviewer",
    "text": "How often does your family eat out together?",
    "ar": "عيلتك بتاكل بره مع بعض كام مرة؟",
    "start": 30.8,
    "end": 33.27
   },
   {
    "id": "l12",
    "who": "Robert",
    "text": "Only on special occasions. Two or three times a month, maybe.",
    "ar": "في المناسبات الخاصة بس. مرتين أو تلاتة في الشهر، يمكن.",
    "start": 33.77,
    "end": 38.0
   },
   {
    "id": "l13",
    "who": "Interviewer",
    "text": "And what do you do in your free time at home?",
    "ar": "و بتعمل إيه في وقت فراغك في البيت؟",
    "start": 38.5,
    "end": 40.57
   },
   {
    "id": "l14",
    "who": "Robert",
    "text": "I go on the Internet, and I relax in front of the TV. And sometimes we rent movies together.",
    "ar": "بدخل على الإنترنت، وبستريح قدام التليفزيون. وساعات بنأجر أفلام مع بعض.",
    "start": 41.07,
    "end": 46.83
   },
   {
    "id": "l15",
    "who": "Interviewer",
    "text": "That's all. Thank you for your help!",
    "ar": "خلصنا. شكراً على مساعدتك!",
    "start": 47.33,
    "end": 49.39
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "people",
   "q": {
    "en": "How many people are there?",
    "ar": "كم شخصاً هناك؟"
   },
   "o": [
    "Two",
    "Three",
    "One"
   ],
   "a": 0,
   "why": {
    "en": "Two: the interviewer and Robert.",
    "ar": "اتنين: المذيع وروبرت."
   }
  },
  {
   "id": "q2",
   "item": "topic",
   "q": {
    "en": "What are they talking about?",
    "ar": "بيتكلموا عن إيه؟"
   },
   "o": [
    "A free-time survey",
    "A TV show",
    "A football match"
   ],
   "a": 0,
   "why": {
    "en": "The interviewer says he is doing a survey about free time.",
    "ar": "المذيع بيقول إنه بيعمل استبيان عن وقت الفراغ."
   }
  },
  {
   "id": "q3",
   "item": "often",
   "q": {
    "en": "How often does Robert go out?",
    "ar": "روبرت بيخرج كام مرة؟"
   },
   "o": [
    "Once or twice a week",
    "Every night",
    "Once a month"
   ],
   "a": 0,
   "why": {
    "en": "He says once or twice a week, usually.",
    "ar": "بيقول مرة أو مرتين في الأسبوع عادةً."
   }
  },
  {
   "id": "q4",
   "item": "when",
   "q": {
    "en": "When does he go out?",
    "ar": "بيخرج إمتى؟"
   },
   "o": [
    "On weekends",
    "On weeknights",
    "Every morning"
   ],
   "a": 0,
   "why": {
    "en": "On weekends; on weeknights he stays at home.",
    "ar": "في عطلة الأسبوع؛ وفي ليالي الأسبوع بيفضل في البيت."
   }
  },
  {
   "id": "q5",
   "item": "where",
   "q": {
    "en": "Where does he go?",
    "ar": "بيروح فين؟"
   },
   "o": [
    "To the movies and to the gym",
    "To restaurants and to the gym",
    "Only to the movies"
   ],
   "a": 0,
   "why": {
    "en": "To the movies, or to the gym with his brother.",
    "ar": "السينما، أو الجيم مع أخويا."
   }
  },
  {
   "id": "q6",
   "item": "family",
   "q": {
    "en": "How often does his family eat out together?",
    "ar": "عيلته بتاكل بره مع بعض كام مرة؟"
   },
   "o": [
    "Only on special occasions",
    "Every week",
    "Every night"
   ],
   "a": 0,
   "why": {
    "en": "Only on special occasions, two or three times a month.",
    "ar": "في المناسبات الخاصة بس، مرتين أو تلاتة في الشهر."
   }
  },
  {
   "id": "q7",
   "item": "home",
   "q": {
    "en": "What does Robert do in his free time at home?",
    "ar": "روبرت بيعمل إيه في وقت فراغه في البيت؟"
   },
   "o": [
    "He goes on the Internet, relaxes in front of the TV and rents movies",
    "He goes to the gym and plays tennis",
    "He reads and goes to bed early"
   ],
   "a": 0,
   "why": {
    "en": "He goes on the Internet, relaxes in front of the TV, and sometimes they rent movies together.",
    "ar": "بيدخل على الإنترنت، وبستريح قدام التليفزيون، وساعات بيأجروا أفلام مع بعض."
   }
  }
 ]
};
window.SHADOW = {
 minTakes: 1,
 audio: 'eb-l2s1-listen.mp3',
 lines: window.LISTEN.dlg.lines,
 src: { en: 'The model lines are the same recording you heard in Listening. One take of each line is enough to finish; take two if you want to compare.', ar: 'سطور النموذج هي نفس التسجيل الذي سمعته في الاستماع. تسجيل واحد لكل سطر يكفي لإنهاء المرحلة، وسجّل مرتين إن أردت المقارنة.' }
};

/* ---------- 7. PREPARATION FOR SESSION 2 (from Level2 - Session2.file) ---------- */
window.PREP = {
 "next": 2,
 "vocab": [
  {
   "en": "a cartoon",
   "ar": "كرتون",
   "pct": 100,
   "ex": "My little brother watches cartoons every morning.",
   "src": "next"
  },
  {
   "en": "a soap opera",
   "ar": "مسلسل درامي طويل",
   "pct": 90,
   "ex": "My mother never misses her soap opera.",
   "src": "next"
  },
  {
   "en": "a talk show",
   "ar": "برنامج حواري",
   "pct": 80,
   "ex": "I sometimes watch a talk show at night.",
   "src": "next"
  },
  {
   "en": "a game show",
   "ar": "برنامج مسابقات",
   "pct": 70,
   "ex": "We usually watch a game show on Friday.",
   "src": "next"
  },
  {
   "en": "a documentary",
   "ar": "فيلم وثائقي",
   "pct": 60,
   "ex": "I hardly ever watch documentaries. They are long.",
   "src": "next"
  },
  {
   "en": "a reality show",
   "ar": "برنامج واقعي",
   "pct": 50,
   "ex": "She always watches a reality show after dinner.",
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
   "q": "Which word means \"كرتون\"?",
   "o": [
    "a soap opera",
    "a game show",
    "a talk show",
    "a cartoon"
   ],
   "a": 3,
   "why": {
    "en": "a cartoon means كرتون.",
    "ar": "a cartoon معناها كرتون."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"مسلسل درامي طويل\"?",
   "o": [
    "a talk show",
    "a soap opera",
    "a cartoon",
    "a game show"
   ],
   "a": 1,
   "why": {
    "en": "a soap opera means مسلسل درامي طويل.",
    "ar": "a soap opera معناها مسلسل درامي طويل."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"برنامج حواري\"?",
   "o": [
    "a game show",
    "a talk show",
    "a cartoon",
    "a soap opera"
   ],
   "a": 1,
   "why": {
    "en": "a talk show means برنامج حواري.",
    "ar": "a talk show معناها برنامج حواري."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"برنامج مسابقات\"?",
   "o": [
    "a talk show",
    "a soap opera",
    "a game show",
    "a cartoon"
   ],
   "a": 2,
   "why": {
    "en": "a game show means برنامج مسابقات.",
    "ar": "a game show معناها برنامج مسابقات."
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
   "who": "Nour",
   "text": "Is the talk show on tonight?",
   "ar": "برنامج الحوار بيتعرض النهاردة؟",
   "audio": "prep-l2s1-s01.mp3"
  },
  {
   "who": "Hassan",
   "text": "Yes, after the reality show.",
   "ar": "أيوه، بعد برنامج الواقع.",
   "audio": "prep-l2s1-s02.mp3"
  },
  {
   "who": "Nour",
   "text": "I only watch a cartoon with my daughter.",
   "ar": "أنا بتفرج على كرتون مع بنتي بس.",
   "audio": "prep-l2s1-s03.mp3"
  },
  {
   "who": "Hassan",
   "text": "I like a documentary better.",
   "ar": "أنا بفضل الفيلم الوثائقي.",
   "audio": "prep-l2s1-s04.mp3"
  }
 ],
 "marks": [
  "a cartoon",
  "a soap opera",
  "a talk show",
  "a game show",
  "a documentary",
  "a reality show"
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
   "en": "2 people speak: Nour and Hassan.",
   "ar": "2 أشخاص بيتكلموا: Nour و Hassan."
  }
 },
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Nour",
    "Hassan",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Nour speaks first.",
    "ar": "Nour هو أول من يتكلم."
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
    "en": "Two people speak: Nour and Hassan.",
    "ar": "شخصان يتكلمان: Nour وHassan."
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
  "file": "l2s1-prep-v2.mp4",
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

/* Spaced retrieval: the level before this one supplies both distances. */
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
    "en": "earlier levels",
    "ar": "مستويات فاتت"
   },
   "items": [
    {
     "id": "d1a",
     "type": "gap",
     "q": "At the airport desk: \"What is your favourite ___?\"  \"A singer from Alexandria.\"",
     "o": [
      "singer",
      "member",
      "letter",
      "number"
     ],
     "a": 0,
     "why": {
      "en": "Someone with songs is a singer.",
      "ar": "اللي عندها أغاني دي مغنية."
     }
    },
    {
     "id": "d1b",
     "type": "choose",
     "q": "The clerk fills a card. \"My mobile ___ is 0128 664 5510.\"",
     "o": [
      "number",
      "letter",
      "name",
      "member"
     ],
     "a": 0,
     "why": {
      "en": "A string of digits is a number.",
      "ar": "مجموعة أرقام دي number."
     }
    },
    {
     "id": "d1c",
     "type": "correct",
     "q": "Which question asks for the family name correctly?",
     "o": [
      "What is your family name?",
      "What are your family name?",
      "Who is your family name?",
      "Where your family name?"
     ],
     "a": 0,
     "why": {
      "en": "One name takes is, and the family name is the last name.",
      "ar": "اسم واحد بياخد is، واسم العائلة هو الاسم الأخير."
     }
    },
    {
     "id": "d1d",
     "type": "gap",
     "q": "\"Are you a member of this club?\"  \"Yes, I ___.\"",
     "o": [
      "am",
      "is",
      "are",
      "be"
     ],
     "a": 0,
     "why": {
      "en": "The answer to \"Are you...?\" is \"Yes, I am.\"",
      "ar": "الرد على \"Are you...?\" هو \"Yes, I am.\""
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "earlier levels, earlier sessions",
    "ar": "مستويات فاتت، جلسات أقدم"
   },
   "items": [
    {
     "id": "d3a",
     "type": "gap",
     "q": "A neighbour opens the door: \"___ are you this morning?\"  \"Very well, thank you.\"",
     "o": [
      "How",
      "What",
      "Who",
      "Where"
     ],
     "a": 0,
     "why": {
      "en": "\"How are you?\" asks about the person, and the answer describes the state.",
      "ar": "\"How are you?\" بتسأل عن الحال، والرد بيوصفه."
     }
    },
    {
     "id": "d3b",
     "type": "choose",
     "q": "At the door: \"Good morning. ___ name is Fawzy.\"",
     "o": [
      "My",
      "I",
      "Me",
      "Mine"
     ],
     "a": 0,
     "why": {
      "en": "Before a name you need \"My\".",
      "ar": "قبل الاسم بتحتاج \"My\"."
     }
    },
    {
     "id": "d3c",
     "type": "correct",
     "q": "Which line takes your leave?",
     "o": [
      "How are you?",
      "See you next week.",
      "What is your name?",
      "This is my brother."
     ],
     "a": 1,
     "why": {
      "en": "\"See you next week\" is how you leave.",
      "ar": "\"See you next week\" طريقة تمشي بيها."
     }
    },
    {
     "id": "d3d",
     "type": "gap",
     "q": "Three suitcases stand by the door and two more by the stairs. There are ___ suitcases.",
     "o": [
      "four",
      "five",
      "six",
      "seven"
     ],
     "a": 1,
     "why": {
      "en": "Three and two make five.",
      "ar": "تلاتة واتنين يساووا خمسة."
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "earlier levels, the start of the course",
    "ar": "مستويات فاتت، أول الدورة"
   },
   "items": [
    {
     "id": "d6a",
     "type": "gap",
     "q": "At a friend's door: \"___ morning. Is Maged at home?\"",
     "o": [
      "Good",
      "Well",
      "Fine",
      "Nice"
     ],
     "a": 0,
     "why": {
      "en": "The morning greeting is Good morning.",
      "ar": "تحية الصبح هي Good morning."
     }
    },
    {
     "id": "d6b",
     "type": "choose",
     "q": "The porter writes a number on the parcel. \"My ___ number is 0100 774 2210.\"",
     "o": [
      "phone",
      "letter",
      "name",
      "member"
     ],
     "a": 0,
     "why": {
      "en": "A string of digits is a phone number.",
      "ar": "مجموعة أرقام دي رقم تليفون."
     }
    }
   ]
  }
 },
 "reading": {
  "from": {
   "en": "the level before this one",
   "ar": "المستوى اللي قبل ده"
  },
  "text": [
   "At the airport, an assistant writes a name card for each passenger. She asks for the last name and the mobile number, and writes them in two boxes. Then she asks who the passenger is waiting for.",
   "Fawzy is waiting for his sister. She is a singer, and he has a photograph of her in his wallet. Five passengers come to the desk before noon, and three after it."
  ],
  "qs": [
   {
    "q": "What does the assistant write on the card?",
    "o": [
     "The last name and the mobile number",
     "The address and the age",
     "The name of the airline",
     "The time of the flight"
    ],
    "a": 0,
    "why": {
     "en": "The passage says she writes the last name and the mobile number.",
     "ar": "النص بيقول إنها بتكتب الاسم الأخير ورقم الموبايل."
    }
   },
   {
    "q": "Who is Fawzy waiting for?",
    "o": [
     "His teacher",
     "His sister",
     "A singer he does not know",
     "The assistant"
    ],
    "a": 1,
    "why": {
     "en": "The passage says he is waiting for his sister.",
     "ar": "النص بيقول إنه مستني أخته."
    }
   },
   {
    "q": "How many passengers come to the desk that day?",
    "o": [
     "Three",
     "Five",
     "Eight",
     "Two"
    ],
    "a": 2,
    "why": {
     "en": "Five before noon and three after make eight.",
     "ar": "خمسة قبل الضهر وتلاتة بعده يساووا تمانية."
    }
   }
  ]
 },
 "sourceLine": {
  "en": "earlier levels",
  "ar": "مستويات فاتت"
 }
};

/* The survey card plays the session's own recording, and its transcript, form answers and checks are
   the ones that recording answers. The coursebook file stays in the repository unused: in it Robert
   refuses the gym and renting movies, which this session teaches. */
(function () {
  const card = window.STUDY.find((c) => c.id === 'listen');
  if (!card) return;
  card.audio = 'eb-l2s1-listen.mp3';
  card.transcript = [["Interviewer", "Excuse me, I'm doing a survey about free time. Can I ask you some questions?"], ["Robert", "Sure. My name is Robert Acosta, and I'm a student."], ["Interviewer", "Thank you, Robert. How often do you go out?"], ["Robert", "Once or twice a week, usually."], ["Interviewer", "When do you usually go out?"], ["Robert", "On weekends. On weeknights, I stay at home."], ["Interviewer", "Where do you go?"], ["Robert", "To the movies, or to the gym with my brother."], ["Interviewer", "Who do you go out with?"], ["Robert", "With my friends, and sometimes with my family."], ["Interviewer", "How often does your family eat out together?"], ["Robert", "Only on special occasions. Two or three times a month, maybe."], ["Interviewer", "And what do you do in your free time at home?"], ["Robert", "I go on the Internet, and I relax in front of the TV. And sometimes we rent movies together."], ["Interviewer", "That's all. Thank you for your help!"]];
  card.survey = [{"q": "How often do you go out?", "o": ["every night", "once or twice a week", "other"], "a": [1], "why": {"en": "He says \"Once or twice a week, usually.\"", "ar": "بيقول: Once or twice a week, usually."}}, {"q": "When do you usually go out?", "o": ["on weeknights", "on weekends"], "a": [1], "why": {"en": "On weekends; on weeknights he stays at home.", "ar": "في عطلة الأسبوع؛ وفي ليالي الأسبوع بيفضل في البيت."}}, {"q": "Where do you go?", "o": ["to the movies", "to restaurants", "to the gym", "other"], "a": [0, 2], "why": {"en": "He says \"To the movies, or to the gym with my brother.\"", "ar": "بيقول: To the movies, or to the gym with my brother."}}, {"q": "Who do you go out with?", "o": ["my family", "my friends", "other"], "a": [1], "why": {"en": "With my friends, and sometimes with my family.", "ar": "مع أصحابي، وساعات مع عيلتي."}}, {"q": "How often does your family eat out together?", "o": ["once or twice a week", "two or three times a month", "only on special occasions", "other"], "a": [1, 2], "why": {"en": "\"Only on special occasions. Two or three times a month, maybe.\"", "ar": "في المناسبات الخاصة بس، مرتين أو تلاتة في الشهر."}}, {"q": "What do you do in your free time at home?", "o": ["go on the Internet", "relax in front of the TV", "rent movies", "other"], "a": [0, 1, 2], "why": {"en": "\"I go on the Internet, and I relax in front of the TV. And sometimes we rent movies together.\"", "ar": "بدخل على الإنترنت، وبستريح قدام التليفزيون، وساعات بنأجر أفلام مع بعض."}}];
  card.checks = [{"id": "l1", "src": "session", "q": {"en": "How many people are there?", "ar": "كم شخصاً هناك؟"}, "o": ["One", "Two", "Three", "Four"], "a": 1, "why": {"en": "Two: the interviewer and Robert.", "ar": "اتنين: المذيع وروبرت."}}, {"id": "l2", "src": "session", "q": {"en": "What are they talking about?", "ar": "بيتكلموا عن إيه؟"}, "o": ["A free-time survey", "A TV show", "A football match", "A new job"], "a": 0, "why": {"en": "A survey about free time.", "ar": "استبيان عن وقت الفراغ."}}, {"id": "l3", "src": "session", "q": {"en": "How often does Robert go out?", "ar": "روبرت بيخرج كام مرة؟"}, "o": ["Every night", "Once or twice a week", "Once a month", "Only on special occasions"], "a": 1, "why": {"en": "Once or twice a week, usually.", "ar": "مرة أو مرتين في الأسبوع عادةً."}}, {"id": "l4", "src": "session", "q": {"en": "Where does Robert go?", "ar": "بيروح فين؟"}, "o": ["To the movies and to the gym", "To restaurants and to the gym", "Only to the movies", "To the park and to the gym"], "a": 0, "why": {"en": "To the movies, or to the gym with his brother.", "ar": "السينما، أو الجيم مع أخويا."}}, {"id": "l5", "src": "session", "q": {"en": "Who does Robert go out with?", "ar": "بيخرج مع مين؟"}, "o": ["His family", "His friends", "His brother", "His teacher"], "a": 1, "why": {"en": "With my friends, and sometimes with my family.", "ar": "مع أصحابي، وساعات مع عيلتي."}}];
})();
