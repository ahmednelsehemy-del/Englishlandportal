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
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: your day', ar: 'التحضير: يومك' },
 lead: { en: 'Hello. Let us warm up. In pairs, tell your partner about your day: how was it, and what did you do? Then tell the class what your partner told you.', ar: 'مرحباً. لنبدأ بالتحضير. في أزواج، احكِ لزميلك عن يومك: كيف كان، وماذا فعلت؟ ثم احكِ للفصل ما قاله زميلك.' },
 ask: ['How was your day?', 'What did you do today?', 'Was it a good day or a long day?'],
 tell: ['Tell the class about your partner\'s day.', 'What was the best part of your partner\'s day?'] },

 { id: 'pics1', type: 'pics', src: 'session',
 title: { en: 'Presentation time: TV shows', ar: 'وقت الجلسة: برامج التلفاز' },
 lead: { en: 'Two students present their favourite TV show to the class. Look at the picture: what show are they talking about?', ar: 'طالبان يعرضان برنامجهما المفضل على الفصل. انظر إلى الصورة: عن أي برنامج يتحدثان؟' },
 figs: [
 { img: 'img-s3-image3.jpg',
 cap: { en: 'Two friends in a living room, from a famous American sitcom. In class you present a show you chose yourself.', ar: 'صديقان في غرفة معيشة من مسلسل كوميدي أمريكي شهير. في الحصة تعرض برنامجاً اخترته بنفسك.' } }
 ],
 },

 { id: 'leadin', type: 'phrases', src: 'session-t',
 title: { en: 'Things people do after class', ar: 'أشياء يفعلها الناس بعد الحصة' },
 lead: { en: 'In pairs, think of six things that people can do after class or after work. Here are six. ', ar: 'في أزواج، فكّروا في ستة أشياء يمكن أن يفعلها الناس بعد الحصة أو بعد العمل. هذه ستة والأمثلة مكتوبة لهذه الجلسة.' },
 items: [
 { en: 'go straight home', ar: 'يعود مباشرة إلى البيت', ex: 'After class I usually go straight home.' },
 { en: 'meet a friend for dinner', ar: 'يقابل صديقاً على العشاء', ex: 'Sometimes I meet a friend for dinner near the school.' },
 { en: 'hang out with friends', ar: 'يتسكع مع الأصدقاء', ex: 'On Thursday I hang out with friends from work.' },
 { en: 'go to the gym', ar: 'يذهب إلى الجيم', ex: 'He goes to the gym in the morning before class.' },
 { en: 'exercise', ar: 'يتمرن', ex: 'I go to the gym in the mornings to exercise.' },
 { en: 'go shopping', ar: 'يذهب للتسوق', ex: 'We sometimes go shopping at the weekend.' },
 { en: 'take a short break', ar: 'يأخذ راحة قصيرة', ex: 'I take a short break after work, then I study.' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: asking questions in two ways', ar: 'القواعد: السؤال بطريقتين' },
 lead: { en: 'Stan asks a clear question, then a second question that is softer: "Do you go straight home?" and then "I mean, do you go somewhere nice?" The second question gives the other person room to answer.', ar: 'يطرح ستان سؤالاً واضحاً، ثم سؤالاً ثانياً ألطف: Do you go straight home? ثم I mean, do you go somewhere nice? السؤال الثاني يترك للشخص مساحة للإجابة.' },
 rows: [
 { q: 'So what do you do after class?', a: 'A general question about your routine.' },
 { q: 'Do you go straight home?', a: 'A yes or no question with one clear idea.' },
 { q: 'I mean, do you go somewhere nice?', a: 'The softer second question, with I mean before it.' },
 { q: 'Where do you go?', a: 'A question word question: Where, When, Who, What, How often.' },
 { q: 'What do you do for a living?', a: 'A polite way to ask about someone\'s job.' },
 { q: 'Do you have a favorite restaurant?', a: 'A yes or no question about a place.' },
 { q: 'How often do you go shopping?', a: 'A question about frequency.' }
 ],
 rules: [
 { en: 'Question word first, then do or does, then the person, then the verb: "Where do you go?", "Where does she work?"', ar: 'كلمة السؤال أولاً، ثم do أو does، ثم الشخص، ثم الفعل: Where do you go? وWhere does she work?' },
 { en: 'The second question can begin with "I mean,": "I mean, do you go somewhere nice?" It sounds friendly, not direct.', ar: 'يمكن أن يبدأ السؤال الثاني بـ I mean: I mean, do you go somewhere nice? فيبدو ودوداً وغير مباشر.' },
 { en: 'Ask about a job with "What do you do for a living?" It is more polite than "What is your job?"', ar: 'اسأل عن العمل بـ What do you do for a living? فهي ألطف من What is your job?' }
 ], },

 { id: 'pics2', type: 'pics', src: 'session',
 title: { en: 'Match the two questions', ar: 'وصّل السؤالين' },
 lead: { en: 'Exercise D. Match the first question (1 to 8) to a good second question (a to h). Listen and check, then practise the pairs with a partner.', ar: 'التمرين D. وصّل السؤال الأول (1 إلى 8) بسؤال ثانٍ مناسب (a إلى h). اسمع وتحقق، ثم تدرّب على الأزواج مع زميل.' },
 figs: [
 { img: 'img-s3-image6.jpg',
 cap: { en: 'Exercise D and the pair work that follows it.', ar: 'التمرين D والعمل الثنائي بعده، من الجلسة.' } }
 ] },

 { id: 'class', type: 'class', src: 'session',
 title: { en: 'In class: discuss with a partner', ar: 'في الحصة: ناقش مع زميلك' },
 lead: { en: 'You will do this in pairs in the live session. Read the questions now so you are ready.', ar: 'ستفعل هذا في أزواج في الحصة. اقرأ الأسئلة الآن لتكون مستعداً.' },
 ask: [
 'What do you do for lunch? Do you take a short break?',
 'What do you do after class? I mean, do you have a job in the evening?',
 'How often do you go shopping? I mean, do you go every weekend?',
 'Do you go to the gym in the mornings? I mean, do you exercise before class?',
 'Who do you hang out with from work? I mean, do you have friends from work?',
 'How often do you usually get home after work? Do you take the subway or bus?',
 'What is your favorite restaurant? Do you have a favorite?',
 'Do you ever feel tired after class? I mean, do you need coffee?'
 ],
 tell: ['Tell the class about your partner: what does your partner do after class?', 'Which answer from your partner surprised you?'] },

 {
 "id": "secondq",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: the second question",
 "ar": "لعبة: السؤال التاني"
 },
 "lead": {
 "en": "the exercise on asking a clear question and then a softer second one.",
 "ar": "عرض الجلسة ما اتسحبش، فاللعبة دي مبنية من الجلسة نفسها: تمرين الجلسة عن السؤال الواضح وبعده سؤال تاني ألطف، بأزواجه نفسها."
 },
 "rules": {
 "en": "Choose the second question that goes with the first, then check. One point for each right answer.",
 "ar": "اختار السؤال التاني اللي يمشي مع الأول، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "\"So what do you do after class?\"",
 "o": [
 "I mean, do you have a job in the evening?",
 "Do you like coffee?",
 "Where are you from?",
 "How old are you?"
 ],
 "a": 0,
 "why": {
 "en": "The second question follows the same topic: what you do after class.",
 "ar": "السؤال التاني بيكمل نفس الموضوع: تعمل إيه بعد الحصة."
 }
 },
 {
 "q": "\"Do you go to the gym in the mornings?\"",
 "o": [
 "What is your name?",
 "I mean, do you exercise before class?",
 "Do you like the gym teacher?",
 "How often do you sleep?"
 ],
 "a": 1,
 "why": {
 "en": "I mean, do you exercise before class? softens the same idea.",
 "ar": "I mean, do you exercise before class? بيلطّف نفس الفكرة."
 }
 },
 {
 "q": "\"How often do you go shopping?\"",
 "o": [
 "Do you have a car?",
 "Where do you live?",
 "I mean, do you go every weekend?",
 "What is your favorite colour?"
 ],
 "a": 2,
 "why": {
 "en": "The second question asks the same thing more exactly.",
 "ar": "السؤال التاني بيسأل نفس الحاجة بدقة أكتر."
 }
 },
 {
 "q": "\"Who do you hang out with from work?\"",
 "o": [
 "I mean, do you have friends from work?",
 "Do you like your job?",
 "When do you start?",
 "What do you eat?"
 ],
 "a": 0,
 "why": {
 "en": "Friends from work is the softer second version.",
 "ar": "friends from work هي الصيغة التانية الألطف."
 }
 },
 {
 "q": "\"Do you ever feel tired after class?\"",
 "o": [
 "Where is the class?",
 "I mean, do you need coffee?",
 "How old are you?",
 "What is your job?"
 ],
 "a": 1,
 "why": {
 "en": "Needing coffee follows being tired.",
 "ar": "الحاجة للقهوة بتيجي بعد التعب."
 }
 },
 {
 "q": "Which one is the softer second question?",
 "o": [
 "Where do you go?",
 "Do you go straight home?",
 "I mean, do you go somewhere nice?",
 "How often do you go?"
 ],
 "a": 2,
 "why": {
 "en": "I mean makes it softer and more personal.",
 "ar": "I mean بتخليها ألطف وأقرب."
 }
 },
 {
 "q": "Which one is a question about frequency?",
 "o": [
 "Do you have a favorite restaurant?",
 "How often do you go shopping?",
 "What do you do for a living?",
 "Where do you go?"
 ],
 "a": 1,
 "why": {
 "en": "How often asks about frequency.",
 "ar": "how often بتسأل عن التكرار."
 }
 },
 {
 "q": "Which one asks politely about someone's job?",
 "o": [
 "What do you do for a living?",
 "Who are you?",
 "Do you work?",
 "What is work?"
 ],
 "a": 0,
 "why": {
 "en": "What do you do for a living? is the polite question about a job.",
 "ar": "What do you do for a living? هي السؤال المؤدب عن الشغل."
 }
 },
 {
 "q": "Which one is a yes or no question with one clear idea?",
 "o": [
 "Where do you go?",
 "Do you go straight home?",
 "How often do you go?",
 "What do you do?"
 ],
 "a": 1,
 "why": {
 "en": "It starts with do and has one idea.",
 "ar": "بتبدأ بـ do وفيها فكرة واحدة."
 }
 },
 {
 "q": "\"What is your favorite restaurant?\" What is the good second question?",
 "o": [
 "Do you have a favorite?",
 "How old are you?",
 "Where do you work?",
 "Do you like music?"
 ],
 "a": 0,
 "why": {
 "en": "Do you have a favorite? asks the same thing again, softly.",
 "ar": "Do you have a favorite? بتسأل نفس الحاجة تاني بلطف."
 }
 }
 ]
 },
 {
 "id": "afterclassrp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: ask in two ways",
 "ar": "تمثيل: اسأل بطريقتين"
 },
 "lead": {
 "en": "Pair work: ask each question twice, once clearly and once softly with I mean.",
 "ar": "مبنية من الجلسة دي، لأن عرضها ما اتسحبش: شغل الأزواج في الجلسة بيسأل كل سؤال مرتين، مرة واضح ومرة ألطف بـ I mean. الأسئلة من الجلسة نفسها."
 },
 "rules": {
 "en": "English only. Ask the clear question, then the softer one with I mean. Tick each step when you have done it, then swap roles and tell the class one thing about your partner.",
 "ar": "إنجليزي بس. اسأل السؤال الواضح، وبعده الألطف بـ I mean. علّم على كل خطوة بعد ما تعملها، وبعدين اتبادلوا وقولوا للفصل حاجة عن زميلكم."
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
 "brief": "Ask, then soften with I mean.",
 "tasks": [
 "Ask: What do you do after class? Then: I mean, do you have a job in the evening?",
 "Ask: Do you go to the gym in the mornings? Then: I mean, do you exercise before class?",
 "Ask: How often do you go shopping? Then: I mean, do you go every weekend?",
 "Ask: Who do you hang out with from work? Then: I mean, do you have friends from work?",
 "Ask: Do you ever feel tired after class? Then: I mean, do you need coffee?"
 ],
 "phrases": [
 "I mean.",
 "Do you.?",
 "How often.?"
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer both questions each time.",
 "tasks": [
 "Answer the first pair in two sentences.",
 "Answer the gym pair.",
 "Answer the shopping pair with a frequency word.",
 "Answer the work-friends pair.",
 "Answer the tiredness pair, and say why.",
 "Tell the class one thing about your partner, then swap roles."
 ],
 "phrases": [
 "I usually.",
 "Yes, I do.",
 "No, I don't. I."
 ]
 }
 ]
 },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Words: every word in the words part, each one in a question you can ask a friend after class.', ar: 'كلمات: كل كلمة في جزء الكلمات، وكل واحدة في سؤال تقدر تسأله لصاحبك بعد الحصة.' },
 { en: "Grammar: write five questions with do, does and did about the people in your class, then answer each one in the short way.", ar: "قواعد: اكتب خمس أسئلة بـ do و does و did عن اللي في كلاستك، وبعدين جاوب كل واحد بالإجابة القصيرة." }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Grammar: every question in the grammar part again, and say why each answer is right.', ar: 'قواعد: كل سؤال في جزء القواعد تاني، وقول ليه كل إجابة صح.' },
 { en: 'Shadowing: listen again and speak with the recording.', ar: 'التظليل الصوتي: اسمع مرة أخرى وتحدث مع التسجيل.' },
 { en: 'Write five questions you can ask a friend after class.', ar: 'اكتب خمسة أسئلة يمكن أن تسألها لصديق بعد الحصة.' }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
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
    "Two people",
    "Three people",
    "One person"
   ],
   "a": 0,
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
   "o": ["An interviewer and a student", "Two colleagues", "A teacher and a student"],
   "a": 0,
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
    "She goes straight home",
    "She goes to the gym",
    "She goes shopping"
   ],
   "a": 0,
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
    "She meets a friend for dinner",
    "She meets her teacher",
    "She goes to the cinema"
   ],
   "a": 0,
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
    "At Fabio's, as a server",
    "At a school, as a teacher",
    "At a gym, as a trainer"
   ],
   "a": 0,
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
 { id: 'r1', q: 'Why does Nadia usually go straight home?', o: ['She studies in the evening.', 'She has no friends near work.', 'She works at night.', 'She does not like restaurants.'], a: 0,
 why: { en: 'The text says she goes straight home because she studies in the evening.', ar: 'النص يقول إنها تعود مباشرة لأنها تدرس في المساء.' } },
 { id: 'r2', q: 'When does Nadia meet a friend for dinner?', o: ['On Thursday', 'Every evening', 'On Sunday', 'On Saturday'], a: 0,
 why: { en: 'She meets a friend only on Thursday, when the class is late.', ar: 'تقابل صديقاً يوم الخميس فقط، حين تتأخر الحصة.' } },
 { id: 'r3', q: 'What does Karim do before work?', o: ['He goes to the gym.', 'He goes shopping.', 'He studies.', 'He calls his sister.'], a: 0,
 why: { en: 'He starts at five, so he goes to the gym in the morning before work.', ar: 'يبدأ الخامسة، فيذهب إلى الجيم صباحاً قبل العمل.' } },
 { id: 'r4', q: 'How often does Samir take the subway?', o: ['Twice a week', 'Every day', 'Never', 'Once a month'], a: 0,
 why: { en: 'He takes the subway only twice a week, when he goes to the office.', ar: 'يأخذ المترو مرتين في الأسبوع فقط، حين يذهب إلى المكتب.' } },
 { id: 'r5', q: 'Why does Nadia ask the questions?', o: ['Because she is not too direct.', 'Because she is a teacher.', 'Because Karim asks her to.', 'Because Samir is quiet.'], a: 0,
 why: { en: 'The text says she asks the questions because she is not too direct.', ar: 'النص يقول إنها تسأل لأنها ليست مباشرة جداً.' } },
 { id: 'r6', q: 'What do the three friends do once a month?', o: ['They meet.', 'They go shopping.', 'They study together.', 'They go to the gym.'], a: 0,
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
    "straight home",
    "hang out with",
    "I mean, …"
   ],
   "a": 3,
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
    "for a living",
    "I mean, …",
    "straight home"
   ],
   "a": 1,
   "why": {
    "en": "for a living means لكسب العيش.",
    "ar": "for a living معناها لكسب العيش."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"يتسكع مع\"?",
   "o": [
    "straight home",
    "hang out with",
    "I mean, …",
    "for a living"
   ],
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
    "hang out with",
    "for a living",
    "straight home",
    "I mean, …"
   ],
   "a": 2,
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
   "3",
   "4",
   "5"
  ],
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
    "Bassem",
    "Laila",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Bassem speaks first.",
    "ar": "Bassem هو أول من يتكلم."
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
