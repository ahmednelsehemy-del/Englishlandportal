/* Level 2, Session 7. The content file for one session, fetched when a student opens it.
 Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l2s7';
window.SESSION_LEVEL = 2;
window.SESSION_N = 7;
/* English Land, Level 2, Session 7. Content module.
 src: "session" = from Session7.file, "session-t" = transcribed from a picture,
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
 n: 7,
 title: { en: 'Shopping: what do you have to wear?', ar: 'التسوق: ماذا يجب أن تلبس؟' },
 unit: { en: 'Lessons A and B: Clothes / Things to buy', ar: 'الوحدة 8، الدرسان A وB: الملابس / أشياء للشراء' }
 },
 sessions: [
 { n: 1, title: { en: 'Free time: going out', ar: 'وقت الفراغ: الخروج' }, src: 'session' },
 { n: 2, title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' }, src: 'session' },
 { n: 3, title: { en: 'After class: what people usually do', ar: 'بعد الحصة: ماذا يفعل الناس عادة' }, src: 'session' },
 { n: 4, title: { en: 'Neighborhoods: nice places', ar: 'الأحياء: أماكن جميلة' }, src: 'session' },
 { n: 5, title: { en: 'Time and events: me too, me neither', ar: 'الوقت والمناسبات: أنا أيضاً' }, src: 'session' },
 { n: 6, title: { en: 'Away for the weekend: what are you doing?', ar: 'بعيداً في نهاية الأسبوع: ماذا تفعل الآن؟' }, src: 'session' },
 { n: 7, title: { en: 'Shopping: what do you have to wear?', ar: 'التسوق: ماذا يجب أن تلبس؟' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. STUDY (the lecture) ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: revise the two presents', ar: 'التحضير: مراجعة المضارعين' },
 lead: { en: 'We start with a quick revision of the simple present and the present continuous, then a game. Say what you usually do, and what you are doing today.', ar: 'نبدأ بمراجعة سريعة للمضارع البسيط والمستمر، ثم لعبة. قل ما تفعله عادة وما تفعله اليوم.' },
 ask: [
 'What do you usually wear to work or to school?',
 'What are you wearing right now?',
 'Do you usually go shopping at the weekend? Are you going shopping this week?'
 ],
 tell: ['Tell the class one thing your partner usually does, and one thing they are doing today.'],
 linkLabel: { en: 'Open the quiz', ar: 'افتح الاختبار' } },

 { id: 'hwweather', type: 'pics', src: 'session',
 title: { en: 'Homework check: what is the weather like?', ar: 'مراجعة الواجب: كيف الطقس؟' },
 lead: { en: 'Write two sentences about each picture. this session gives you number 1: It is hot. It is sunny. For the other five, say what you see and what the temperature feels like, and we compare them in class. Useful words: raining, rainy, windy, cold, snowing, freezing, foggy.', ar: '. اكتب جملتين عن كل صورة. النص يعطيك رقم 1: الجو حار ومشمس. أما الخمس الأخرى فقل ما تراه وكيف تشعر بالحرارة، ونقارنها في الحصة. كلمات مفيدة: ممطر، عاصف، بارد، ثلج، متجمد، ضباب.' },
 figs: [
 { img: 'img-s7-image3.webp',
 cap: { en: 'Six pictures and a thermometer with each one.', ar: 'ست صور وميزان حرارة مع كل واحدة.' } }
 ], },

 { id: 'hwgrammar', type: 'pics', src: 'session-t',
 title: { en: 'Homework check: the phone call', ar: 'مراجعة الواجب: المكالمة' },
 lead: { en: 'Complete the conversation with the present continuous. The answers, in order: I am spending, are having, are relaxing, are not doing, I am reading, is swimming, I am not working, I am eating, I am eating, I am waiting.', ar: '. أكمل المحادثة بالمضارع المستمر. الإجابات بالترتيب: I am spending وare having وare relaxing وare not doing وI am reading وis swimming وI am not working وI am eating وI am eating وI am waiting.' },
 figs: [
 { img: 'img-s7-image5.webp',
 cap: { en: 'The conversation between Erin and Ken, with the verbs in brackets.', ar: 'المحادثة بين إيرين وكين، والأفعال بين قوسين.' } }
 ], },

 { id: 'clothes', type: 'pics', src: 'session',
 title: { en: 'What are they wearing?', ar: 'ماذا يلبسون؟' },
 lead: { en: 'Look at the four pictures. What are the people wearing? Use the words: pants and a top, a dress and high heels, jeans, a cardigan, a sweatshirt, a suit and tie, sweatpants, a T-shirt.', ar: 'انظر إلى الصور الأربع. ماذا يلبس الناس؟ استخدم الكلمات: بنطال وقميص، وفستان وكعب عالٍ، وجينز، وكارديجان، وسويت شيرت، وبدلة وربطة عنق، وبنطال رياضي، وتي شيرت.' },
 figs: [
 { img: 'img-s7-image8.webp',
 cap: { en: 'Four people and the word box.', ar: 'أربعة أشخاص وصندوق الكلمات، من الجلسة.' } }
 ], },

 { id: 'people', type: 'pics', src: 'session',
 title: { en: 'What do you have to wear?', ar: 'ماذا يجب أن تلبس؟' },
 lead: { en: 'Three people, three answers. Kyoko does not have to wear a uniform, so she wears pants, a T-shirt and sneakers. Emre has to wear a suit and tie to work, and after work he puts on jeans and an old sweater. Bethany needs to look good because her boss wears designer clothes, so she wears a skirt or dressy pants with a silk blouse and high heels.', ar: 'ثلاثة أشخاص وثلاث إجابات. كيوكو لا يجب أن تلبس زياً مدرسياً، فتلعب بنطال وتي شيرت وحذاء رياضياً. إمره يجب أن يلبس بدلة وربطة عنق في العمل، وبعده يلبس جينز وسترة قديمة. بيثاني تحتاج أن تبدو حسنة لأن مديرها يلبس ماركات، فتلعب جيبة أو بنطالاً أنيقاً مع بلوزة حريرية وكعب عالٍ.' },
 figs: [
 { img: 'img-s7-image10.webp',
 cap: { en: 'Kyoko, Emre and Bethany, with what each one says.', ar: 'كيوكو وإمره وبيثاني، وما يقوله كل منهم.' } }
 ], },

 { id: 'wanna', type: 'pics', src: 'session-t',
 title: { en: 'Wanna and hafta', ar: 'wanna وhafta' },
 lead: { en: 'In fast speech want to becomes wanna, and have to becomes hafta. I wanna buy some new clothes. What do you wanna buy? I hafta buy some new clothes. What do you hafta buy?', ar: 'في الكلام السريع تصبح want to هي wanna، وhave to هي hafta. أريد شراء ملابس جديدة. ماذا تريد أن تشتري؟ يجب أن أشتري ملابس جديدة. ماذا يجب أن تشتري؟' },
 figs: [
 { img: 'img-s7-image14.webp',
 cap: { en: 'The two reductions with their examples.', ar: 'الاختصاران مع أمثلتهما، من الجلسة.' } }
 ], },

 { id: 'access', type: 'pics', src: 'session-t',
 title: { en: 'Things to buy', ar: 'أشياء للشراء' },
 lead: { en: 'Listen and say the words: a baseball cap, a belt, a backpack, a briefcase, a purse, shoes and socks, a bracelet and a ring, a necklace and earrings, a coat and boots, a hat, a scarf and gloves. Which of these do you have, and which do you want to buy?', ar: 'اسمع وقل الكلمات: قبعة بيسبول، وحزام، وحقيبة ظهر، وحقيبة أعمال، وحقيبة يد، وحذاء وجوارب، وسوار وخاتم، وعقد وأقراط، ومعطف وجزم، وقبعة ووشاح وقفازات. أيها تملك، وأيها تريد شراءه؟' },
 figs: [
 { img: 'img-s7-image18.webp',
 cap: { en: 'Ten items with their labels.', ar: 'عشرة أشياء مع أسمائها، من الجلسة.' } }
 ], },

 { id: 'howmuch', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: how much is it?', ar: 'القواعد: بكم هذا؟' },
 lead: { en: 'One thing: How much is it? These: How much are they? Point with this and these for near, that and those for far. Prices are said in words, not only numbers.', ar: 'شيء واحد: How much is it؟ والجمع: How much are they؟ أشر بـ this وthese للقريب، وبـ that وthose للبعيد. الأسعار تُقال بالكلمات لا بالأرقام فقط.' },
 rows: [
 { q: 'How much is this scarf?', a: 'One scarf, near you: this, and is.' },
 { q: 'How much is that watch?', a: 'One watch, far from you: that, and is.' },
 { q: 'How much are these gloves?', a: 'Two gloves, near you: these, and are.' },
 { q: 'How much are those sunglasses?', a: 'A pair, far from you: those, and are.' },
 { q: 'It is $49.99.', a: 'Say it: forty-nine dollars and ninety-nine cents, or forty-nine ninety-nine.' },
 { q: 'They are $125.', a: 'Say it: a hundred and twenty-five dollars.' }
 ],
 rules: [
 { en: 'Singular takes is: how much is it, how much is this bag. Plural takes are: how much are they, how much are these shoes.', ar: 'المفرد يأخذ is: how much is it، how much is this bag. والجمع يأخذ are: how much are they، how much are these shoes.' },
 { en: 'This and these are near you. That and those are away from you.', ar: 'this وthese للقريب، وthat وthose للبعيد.' },
 { en: 'A price is a statement, not a question: It is $45. They are $12.', ar: 'السعر جملة خبرية لا سؤال: It is $45، They are $12.' }
 ], },

 { id: 'gpage', type: 'pics', src: 'session',
 title: { en: 'The grammar page in the reading', ar: 'قاعدة القواعد في النص' },
 lead: { en: 'The same table in the reading: how much is it and how much are they, with this, these, that and those, and the prices written in words underneath.', ar: 'الجدول نفسه في النص: how much is it وhow much are they، مع this وthese وthat وthose، والأسعار مكتوبة بالكلمات تحته.' },
 figs: [
 { img: 'img-s7-image22.webp',
 cap: { en: 'The table and the prices.', ar: 'الجدول والأسعار، من الجلسة.' } }
 ], },

 { id: 'mall', type: 'pics', src: 'session',
 title: { en: 'The Dubai Mall', ar: 'دبي مول' },
 lead: { en: 'Read the page about the Dubai Mall. Over a thousand stores, a gold souk, an aquarium, an ice rink and a cinema, all in one building. Then ask yourself: what is in it for someone who does not want to buy anything?', ar: 'اقرأ النص عن دبي مول. أكثر من ألف متجر، وسوق ذهب، وحوض أسماك، وحلبة تزلج، وسينما، كل ذلك في مبنى واحد. ثم اسأل نفسك: ماذا فيه لمن لا يريد شراء شيء؟' },
 figs: [
 { img: 'img-s7-image26.webp',
 cap: { en: 'The Dubai Mall page: shopping, entertainment, lifestyle.', ar: 'نص دبي مول: تسوق وترفيه وأسلوب حياة.' } }
 ], },

 { id: 'shopper', type: 'class', src: 'auth',
 title: { en: 'In class: what kind of shopper are you?', ar: 'في الحصة: أي نوع من المتسوقين أنت؟' },
 lead: { en: 'You will do this in groups in the live session. Read the questions now so you are ready.', ar: 'ستفعل هذا في مجموعات في الحصة. الأسئلة منقولة والإجابة النموذجية من النص.' },
 ask: [
 'Do you like to go shopping? How often do you go?',
 'What else do you do on your shopping trips? Do you go to a cafe or see a movie?',
 'Do you enjoy window-shopping? Where do you like to go?',
 'Which stores have the best bargains?',
 'Do you buy things online? Which sites do you use?',
 'Do you ever buy things you do not need?',
 'Do you ever spend too much money?'
 ],
 tell: ['Tell the class how your shopping habits and your partner\'s are the same, and how they are different.', 'Use the model: "Josh and I both like to go shopping. We go shopping every weekend."'] },

 {"id": "g1", "type": "game", "title": {"en": "Warm-up game: have to, wanna, hafta and how much", "ar": "لعبة تحضير: have to و wanna و hafta و how much"}, "lead": {"en": "The warm-up is a quiz game that lives on another site. This card was built for this session from the grammar this session actually teaches, so nothing sends you outside. Six sentences, one right answer each.", "ar": "تحضير الجلسة لعبة كويز على موقع تاني. الكارت ده اتعمل للجلسة دي من القواعد اللي الجلسة بتعلمها فعلاً، فمفيش حاجة توديك برة. ست جمل، إجابة صح واحدة لكل جملة."}, "rules": {"en": "Six sentences. One right answer each. Your score is kept on this card, and you can play again.", "ar": "ست جمل. إجابة صح واحدة لكل جملة. درجتك محفوظة على الكارت ده، وتقدر تلعب تاني."}, "qs": [{"q": "I ___ wear a suit to work. It is the rule.", "o": ["has to", "have to", "having to", "am have to"], "a": 1, "why": {"en": "I takes have to: I have to wear a suit.", "ar": "I بتاخد have to: I have to wear a suit."}}, {"q": "She ___ wear a uniform at her school.", "o": ["have to", "haves to", "has to", "is have to"], "a": 2, "why": {"en": "She takes has to.", "ar": "She بتاخد has to."}}, {"q": "We ___ wear a uniform. We are lucky.", "o": ["do not have to", "does not have to", "are not have to", "not have to"], "a": 0, "why": {"en": "The negative of have to is do not have to.", "ar": "النفي بتاع have to هو do not have to."}}, {"q": "What do you ___ buy?", "o": ["want", "wants", "wanting", "wanna"], "a": 3, "why": {"en": "Wanna is want to in fast speech.", "ar": "wanna هي want to في الكلام السريع."}}, {"q": "I ___ go shopping this week. There is no food in the house.", "o": ["hasta", "have", "hafta", "having"], "a": 2, "why": {"en": "Hafta is have to in fast speech.", "ar": "hafta هي have to في الكلام السريع."}}, {"q": "How much ___ this scarf?", "o": ["are", "is", "do", "does"], "a": 1, "why": {"en": "One scarf takes is: how much is this scarf?", "ar": "سكارف واحد بياخد is: how much is this scarf?"}}]},
 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Reading: the passage in the reading part again, and its questions, without looking at the answers.', ar: 'قراءة: القطعة في جزء القراءة تاني، وأسئلتها، من غير ما تبص على الإجابات.' },
 { en: 'Write down five prices you see this week, and say each one aloud in words.', ar: 'اكتب خمسة أسعار تراها هذا الأسبوع، وقل كل واحد بصوت عالٍ بالكلمات.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Shadowing: listen again and speak with the recording.', ar: 'التظليل الصوتي: اسمع مرة أخرى وتحدث مع التسجيل.' },
 { en: 'Study well for the test.', ar: 'استعد جيداً للاختبار.' }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
const fl = (id, ctx, q, acc, why, ar) => ({ id, kind: 'fill', ctx, q, acc, why, ar });
window.PRACTICE = {
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: "Grammar only: have to, wanna and hafta in speech, how much, this, these and those, prices, and choosing between the simple present and the continuous.", ar: "قواعد بس: have to، و wanna و hafta في الكلام، و how much، و this و these و those، والأسعار، والاختيار بين المضارع البسيط والمستمر." },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: "Words only: the clothes and the things you buy, and the shopping words from the recording.", ar: "كلمات بس: الهدوم والحاجات اللي بتشتريها، وكلمات التسوق من التسجيل." },
 pass: 0.7, draw: 15,
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "Have to",
  "q": "I ___ wear a suit to work. It is the rule.",
  "o": [
   "have to",
   "has to",
   "having to",
   "am have to"
  ],
  "a": 0,
  "why": "I takes have to: I have to wear a suit.",
  "ar": "I تأخذ have to: I have to wear a suit.",
  "w": [
   "",
   "Has to goes with he, she and it.",
   "Having to cannot follow I as the main verb here.",
   "Am have to puts two verbs together."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "Have to",
  "q": "She ___ wear a uniform at her school.",
  "o": [
   "has to",
   "have to",
   "haves to",
   "is have to"
  ],
  "a": 0,
  "why": "She takes has to.",
  "ar": "she تأخذ has to.",
  "w": [
   "",
   "Have to goes with I, you, we and they.",
   "Haves to is not a word.",
   "Is have to puts two verbs together."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "Have to",
  "q": "We ___ wear a uniform. We are lucky.",
  "o": [
   "do not have to",
   "does not have to",
   "are not have to",
   "not have to"
  ],
  "a": 0,
  "why": "The negative of have to is do not have to, or do not hafta in fast speech.",
  "ar": "نفي have to هو do not have to، أو do not hafta في الكلام السريع.",
  "w": [
   "",
   "Does not have to goes with he, she and it.",
   "Are not have to puts two verbs together.",
   "Not have to has no auxiliary."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "Wanna and hafta",
  "q": "What do you ___ buy?",
  "o": [
   "wanna",
   "want",
   "wants",
   "wanting"
  ],
  "a": 0,
  "why": "Wanna is want to in fast speech: what do you wanna buy?",
  "ar": "wanna هي want to في الكلام السريع: what do you wanna buy?",
  "w": [
   "",
   "Want needs to after it, as in want to buy.",
   "Wants goes with he, she and it, and do is already there.",
   "Wanting is the -ing form and needs be before it."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "Wanna and hafta",
  "q": "I ___ go shopping this week. There is no food in the house.",
  "o": [
   "hafta",
   "hasta",
   "have",
   "having"
  ],
  "a": 0,
  "why": "Hafta is have to in fast speech.",
  "ar": "hafta هي have to في الكلام السريع.",
  "w": [
   "",
   "Hasta is not the fast form of have to.",
   "Have on its own needs to before the verb.",
   "Having is the -ing form and needs be before it."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "How much",
  "q": "How much ___ this scarf?",
  "o": [
   "is",
   "are",
   "do",
   "does"
  ],
  "a": 0,
  "why": "One scarf takes is: how much is this scarf?",
  "ar": "وشاح واحد يأخذ is: how much is this scarf?",
  "w": [
   "",
   "Are is for two or more things, and this is one scarf.",
   "Do needs a main verb.",
   "Does needs a main verb."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "How much",
  "q": "How much ___ these gloves?",
  "o": [
   "are",
   "is",
   "do",
   "am"
  ],
  "a": 0,
  "why": "Gloves is plural, so how much are these gloves?",
  "ar": "gloves جمع، فالسؤال how much are these gloves?",
  "w": [
   "",
   "Is is for one thing, and gloves is plural.",
   "Do needs a main verb.",
   "Am goes with I only."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "This, these, those",
  "q": "___ shoes over there are very expensive.",
  "o": [
   "Those",
   "These",
   "This",
   "That"
  ],
  "a": 0,
  "why": "Far and plural: those shoes.",
  "ar": "بعيد وجمع: those shoes.",
  "w": [
   "",
   "These is for things near you.",
   "This is singular.",
   "That is singular and far."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "This, these, those",
  "q": "___ bag here is only $20.",
  "o": [
   "This",
   "These",
   "Those",
   "That"
  ],
  "a": 0,
  "why": "Near and singular: this bag.",
  "ar": "قريب ومفرد: this bag.",
  "w": [
   "",
   "These is plural.",
   "Those is far and plural.",
   "That is far and singular."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "Prices",
  "q": "How do you say $125?",
  "o": [
   "A hundred and twenty-five dollars",
   "One hundred twenty five dollar",
   "A hundred and twenty-five dollar",
   "Hundred twenty-five dollars"
  ],
  "a": 0,
  "why": "A hundred and twenty-five dollars: the noun is plural.",
  "ar": "A hundred and twenty-five dollars: الاسم جمع.",
  "w": [
   "",
   "Dollar stays singular only after one, and this is a hundred and twenty-five.",
   "The noun is plural after a number above one.",
   "The article a is needed at the start."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "Simple or continuous",
  "q": "He usually ___ jeans, but today he ___ a suit.",
  "o": [
   "wears / is wearing",
   "is wearing / wears",
   "wear / wearing",
   "wears / wears"
  ],
  "a": 0,
  "why": "Usually is the simple present, today is the continuous: wears / is wearing.",
  "ar": "usually مع البسيط، وtoday مع المستمر: wears / is wearing.",
  "w": [
   "",
   "Usually is the simple present, today is the continuous.",
   "Wear is the plain form and needs a subject form here.",
   "Wears twice would make both halves habits."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "Have to",
  "q": "___ you have to work on Saturday?",
  "o": [
   "Do",
   "Does",
   "Are",
   "Is"
  ],
  "a": 0,
  "why": "The question uses do: do you have to work?",
  "ar": "السؤال يستخدم do: do you have to work?",
  "w": [
   "",
   "Does goes with he, she and it.",
   "Are would need an -ing form.",
   "Is would need an -ing form."
  ]
 },
 {
  "id": "g13",
  "kind": "mc",
  "ctx": "Have to",
  "q": "He ___ wear a tie. His office is very casual.",
  "o": [
   "does not have to",
   "do not have to",
   "is not have to",
   "not has to"
  ],
  "a": 0,
  "why": "He takes does not have to.",
  "ar": "he تأخذ does not have to.",
  "w": [
   "",
   "Do not have to goes with I, you, we and they.",
   "Is not have to puts two verbs together.",
   "Not has to has no auxiliary."
  ]
 },
 {
  "id": "g14",
  "kind": "mc",
  "ctx": "How much",
  "q": "Which question is correct?",
  "o": [
   "How much are those earrings?",
   "How much is those earrings?",
   "How much those earrings are?",
   "How many are those earrings?"
  ],
  "a": 0,
  "why": "Earrings is plural and the verb comes before the subject: how much are those earrings?",
  "ar": "earrings جمع والفعل قبل الفاعل: how much are those earrings?",
  "w": [
   "",
   "Is goes with one thing, and earrings is plural.",
   "The verb comes before the subject in a question.",
   "How many asks about a number you can count, and the question is about price."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Clothes",
  "q": "You wear it on your head.",
  "o": [
   "a baseball cap",
   "a belt",
   "a purse",
   "a ring"
  ],
  "a": 0,
  "why": "A baseball cap goes on your head.",
  "ar": "baseball cap تُلبس على الرأس.",
  "w": [
   "",
   "A belt goes around your waist.",
   "A purse is a small bag.",
   "A ring goes on your finger."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Clothes",
  "q": "It holds your pants up.",
  "o": [
   "a belt",
   "a scarf",
   "a briefcase",
   "a necklace"
  ],
  "a": 0,
  "why": "A belt holds your pants up.",
  "ar": "belt يمسك البنطال.",
  "w": [
   "",
   "A scarf goes around your neck.",
   "A briefcase holds papers.",
   "A necklace is jewellery for the neck."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Clothes",
  "q": "You carry books and clothes in it on your back.",
  "o": [
   "a backpack",
   "a briefcase",
   "a purse",
   "a bracelet"
  ],
  "a": 0,
  "why": "A backpack goes on your back.",
  "ar": "backpack يُحمل على الظهر.",
  "w": [
   "",
   "A briefcase is flat and holds papers.",
   "A purse is a small bag for money.",
   "A bracelet is jewellery for the wrist."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Clothes",
  "q": "You carry work papers in it. It is flat and hard.",
  "o": [
   "a briefcase",
   "a backpack",
   "a purse",
   "a cap"
  ],
  "a": 0,
  "why": "A briefcase is for work papers.",
  "ar": "briefcase لحمل أوراق العمل.",
  "w": [
   "",
   "A backpack goes on your back.",
   "A purse is a small bag for money.",
   "A cap goes on your head."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Clothes",
  "q": "A small bag for money and keys, usually for a woman.",
  "o": [
   "a purse",
   "a briefcase",
   "a backpack",
   "a belt"
  ],
  "a": 0,
  "why": "A purse is a small bag.",
  "ar": "purse حقيبة صغيرة.",
  "w": [
   "",
   "A briefcase holds papers.",
   "A backpack goes on your back.",
   "A belt holds your pants up."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Clothes",
  "q": "You wear them on your feet, under your shoes.",
  "o": [
   "socks",
   "gloves",
   "earrings",
   "boots"
  ],
  "a": 0,
  "why": "Socks go on your feet, under your shoes.",
  "ar": "socks على القدمين تحت الحذاء.",
  "w": [
   "",
   "Gloves go on your hands.",
   "Earrings are jewellery for your ears.",
   "Boots are worn instead of shoes, not under them."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Clothes",
  "q": "You wear it around your neck when it is cold.",
  "o": [
   "a scarf",
   "a belt",
   "a ring",
   "a purse"
  ],
  "a": 0,
  "why": "A scarf goes around your neck.",
  "ar": "scarf حول الرقبة.",
  "w": [
   "",
   "A belt goes around your waist.",
   "A ring goes on your finger.",
   "A purse is a small bag."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Clothes",
  "q": "You wear them on your hands when it is cold.",
  "o": [
   "gloves",
   "socks",
   "boots",
   "earrings"
  ],
  "a": 0,
  "why": "Gloves go on your hands.",
  "ar": "gloves على اليدين.",
  "w": [
   "",
   "Socks go on your feet.",
   "Boots are footwear.",
   "Earrings are jewellery for your ears."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Clothes",
  "q": "Jewellery for your ears.",
  "o": [
   "earrings",
   "a bracelet",
   "a necklace",
   "a ring"
  ],
  "a": 0,
  "why": "Earrings are for your ears.",
  "ar": "earrings للأذنين.",
  "w": [
   "",
   "A bracelet is for your wrist.",
   "A necklace is for your neck.",
   "A ring is for your finger."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Clothes",
  "q": "Jewellery for your neck.",
  "o": [
   "a necklace",
   "a bracelet",
   "earrings",
   "a ring"
  ],
  "a": 0,
  "why": "A necklace goes around your neck.",
  "ar": "necklace حول الرقبة.",
  "w": [
   "",
   "A bracelet is for your wrist.",
   "Earrings are for your ears.",
   "A ring is for your finger."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Shopping",
  "q": "You try clothes on in a ___ before you buy them.",
  "o": [
   "changing room",
   "briefcase",
   "bargain",
   "window"
  ],
  "a": 0,
  "why": "A changing room is where you try clothes on.",
  "ar": "changing room مكان تجربة الملابس.",
  "w": [
   "",
   "A briefcase holds papers.",
   "A bargain is a good price.",
   "A window is glass in a wall."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Shopping",
  "q": "A very good price is a ___.",
  "o": [
   "bargain",
   "briefcase",
   "changing room",
   "receipt"
  ],
  "a": 0,
  "why": "A bargain is something cheap for what it is.",
  "ar": "bargain شيء رخيص مقابل قيمته.",
  "w": [
   "",
   "A briefcase holds papers.",
   "A changing room is where you try clothes on.",
   "A receipt is the paper you get after paying."
  ]
 },
 {
  "id": "v13",
  "kind": "mc",
  "ctx": "Shopping",
  "q": "You pay at the ___.",
  "o": [
   "cash desk",
   "changing room",
   "window",
   "belt"
  ],
  "a": 0,
  "why": "You pay at the cash desk, or the checkout.",
  "ar": "تدفع في cash desk أو checkout.",
  "w": [
   "",
   "A changing room is where you try clothes on.",
   "A window is glass in a wall.",
   "A belt holds your pants up."
  ]
 },
 {
  "id": "v14",
  "kind": "fill",
  "ctx": "Clothes",
  "q": "You wear them on your feet: s___.",
  "acc": [
   "shoes"
  ],
  "why": "Shoes.",
  "ar": "shoes."
 },
 {
  "id": "v15",
  "kind": "fill",
  "ctx": "Clothes",
  "q": "A jacket and pants together, for work: a s___.",
  "acc": [
   "suit"
  ],
  "why": "A suit.",
  "ar": "suit."
 }
]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: three wardrobes, and a shop",
  "ar": "الاستماع: تلات دواليب ومحل"
 },
 "lead": {
  "en": "Two recordings. First, three people answer the same question: what do you wear to school or to work, and what do you like to wear? Then a girl buys a scarf and a hat in a shop. Listen once for the questions, then listen again and read the page in the reading.",
  "ar": "ثلاثة أشخاص يجيبون عن السؤال نفسه: ماذا تلبس في المدرسة أو العمل، وماذا تحب أن تلبس؟ اسمع مرة للأسئلة الخمسة، ثم اسمع مرة أخرى واقرأ النص."
 },
 "src": {
  "en": "The recording and the questions are. The other three recordings are the three listen-for points below: the reductions, the questions, and the things to buy.",
  "ar": "التسجيل والأسئلة والتسجيلات الثلاثة الأخرى هي نقاط الاستماع أدناه: الاختصارات، والأسئلة، وأشياء للشراء."
 },
 "people": {
  "Kyoko": {
   "en": "Kyoko Takano, 16, high school student",
   "ar": "كيوكو تاكانو، 16، طالبة ثانوية"
  },
  "Emre": {
   "en": "Emre Yilmaz, 27, accountant",
   "ar": "إمره يلماز، 27، محاسب"
  },
  "Bethany": {
   "en": "Bethany Phillips, 32, advertising executive",
   "ar": "بيثاني فيليبس، 32، مديرة إعلانات"
  }
 },
 "points": [
  {
   "id": "p1",
   "head": {
    "en": "Listen for have to",
    "ar": "اسمع have to"
   },
   "body": {
    "en": "Who must wear something, and who does not? Kyoko does not have to wear a uniform. Emre has to wear a suit and tie. Bethany needs to look good because of her boss.",
    "ar": "من يجب عليه أن يلبس شيئاً، ومن لا؟ كيوكو لا يجب عليها لبس زي مدرسي. إمره يجب عليه بدلة وربطة عنق. بيثاني تحتاج أن تبدو حسنة بسبب مديرها."
   },
   "phrase": "I have to wear a suit and tie to work.",
   "line": "l02",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s7-media1.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s7-media1.mp3"
   },
   "where": {
    "en": "\"have to\" is said /hæftə/: the v turns into an f and the two words run together.",
    "ar": "«have to» بتتقال /hæftə/: الـ v بتبقى f والكلمتين بيمشوا مع بعض."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Listen for wanna and hafta",
    "ar": "اسمع wanna وhafta"
   },
   "body": {
    "en": "In fast speech want to becomes wanna and have to becomes hafta. Listen for the reduction, then say the sentence again with the full words.",
    "ar": "في الكلام السريع تصبح want to هي wanna وhave to هي hafta. اسمع الاختصار، ثم قل الجملة مرة أخرى بالكلمات الكاملة."
   },
   "phrase": "After work, I just want to go home.",
   "line": "l02",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s7-media2.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s7-media2.mp3"
   },
   "where": {
    "en": "\"want to\" becomes /wɒnə/, wanna, and the \"to\" almost disappears.",
    "ar": "«want to» بتبقى /wɒnə/ يعني wanna، و«to» بتختفي تقريبًا."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "Listen for the questions",
    "ar": "اسمع الأسئلة"
   },
   "body": {
    "en": "Six questions with have to and want to, then a short answer after each one. Listen for where the voice rises, and copy it.",
    "ar": "ستة أسئلة بـ have to وwant to، ثم جواب قصير بعد كل سؤال. اسمع أين يرتفع الصوت وقلّده."
   },
   "phrase": "Six questions with have to and want to",
   "line": "",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s7-media3.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s7-media3.mp3"
   },
   "where": {
    "en": "The yes/no question rises at the end, and \"have to\" stays weak inside it: /hæftə/.",
    "ar": "سؤال أيوه/لأ بيطلع في آخره، و«have to» بتفضل ضعيفة جواه: /hæftə/."
   }
  },
  {
   "id": "p4",
   "head": {
    "en": "Listen and say the words",
    "ar": "اسمع وقل الكلمات"
   },
   "body": {
    "en": "Ten things to buy, one after another. Say each one with the recording, then say which you have and which you want to buy.",
    "ar": "عشرة أشياء للشراء، واحداً بعد الآخر. قل كل واحدة مع التسجيل، ثم قل أيها تملك وأيها تريد شراءه."
   },
   "phrase": "Ten things to buy",
   "line": "",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s7-media4.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s7-media4.mp3"
   },
   "where": {
    "en": "Each item ends on a stressed noun, and the words before it are weak: a BRACElet, a RING.",
    "ar": "كل حاجة بتخلص باسم عليه النبرة، والكلام اللي قبله ضعيف: a BRACElet و a RING."
   }
  }
 ],
 "dlg": {
  "audio": "au-s7-media1.mp3",
  "lines": [
   {
    "id": "l01",
    "start": 0,
    "end": 13.92,
    "who": "Kyoko",
    "text": "Well, we do not have to wear uniforms at our school, so I like to wear pants, a T-shirt, and sneakers. So yeah, I am lucky. My friend has to wear a uniform, and she hates it.",
    "tip": {
     "en": "Kyoko is young and quick, a little pleased with herself. Stress UNIFORMS and LUCKY, then let the last sentence drop, because her friend hates it.",
     "ar": "كيوكو شابة وسريعة، ومعجبة بنفسها قليلاً. شدّد على UNIFORMS و LUCKY، ثم أنزل الجملة الأخيرة لأن صديقتها تكرهها."
    }
   },
   {
    "id": "l02",
    "start": 14.17,
    "end": 23.37,
    "who": "Emre",
    "text": "I have to wear a suit and tie to work. After work, I just want to go home and put on jeans and an old sweater. You know, something comfortable.",
    "tip": {
     "en": "Emre sounds tired of it. The first half is duty, the second half is relief, so slow down on comfortable and let it land.",
     "ar": "إمره يبدو متعباً من ذلك. النصف الأول واجب والنصف الثاني راحة، فتمهّل على comfortable ودعها تستقر."
    }
   },
   {
    "id": "l03",
    "start": 23.62,
    "end": 37.58,
    "who": "Bethany",
    "text": "Well, my boss likes to wear designer clothes, so I need to look good, too. I usually wear a nice skirt or dressy pants with a silk blouse and a jacket. Oh, and high heels.",
    "tip": {
     "en": "Bethany is brisk and polished. Stress DESIGNER and SILK, and the last two words come as an afterthought, the way she remembers them.",
     "ar": "بيثاني سريعة وأنيقة. شدّد على DESIGNER و SILK، والكلمتان الأخيرتان تأتيان كفكرة عارضة كما تتذكرها."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "who",
   "q": {
    "en": "How many people speak?",
    "ar": "كم شخصاً يتحدث؟"
   },
   "o": [
    "Three",
    "Two",
    "Four"
   ],
   "a": 0,
   "why": {
    "en": "Three: Kyoko, Emre and Bethany.",
    "ar": "ثلاثة: كيوكو وإمره وبيثاني."
   }
  },
  {
   "id": "q2",
   "item": "kyoko",
   "q": {
    "en": "What does Kyoko like to wear to school?",
    "ar": "ماذا تحب كيوكو أن تلبس في المدرسة؟"
   },
   "o": [
    "Pants, a T-shirt and sneakers",
    "A uniform",
    "A suit and tie"
   ],
   "a": 0,
   "why": {
    "en": "Her school has no uniform, so she wears pants, a T-shirt and sneakers.",
    "ar": "مدرستها بلا زي، فتلعب بنطالاً وتي شيرت وحذاء رياضياً."
   }
  },
  {
   "id": "q3",
   "item": "emre",
   "q": {
    "en": "What does Emre have to wear to work?",
    "ar": "ماذا يجب أن يلبس إمره في العمل؟"
   },
   "o": [
    "A suit and tie",
    "Jeans and a sweater",
    "A uniform"
   ],
   "a": 0,
   "why": {
    "en": "He has to wear a suit and tie, and after work he puts on jeans and an old sweater.",
    "ar": "يجب عليه بدلة وربطة عنق، وبعد العمل يلبس جينز وسترة قديمة."
   }
  },
  {
   "id": "q4",
   "item": "bethany",
   "q": {
    "en": "Why does Bethany need to look good?",
    "ar": "لماذا تحتاج بيثاني أن تبدو حسنة؟"
   },
   "o": [
    "Her boss wears designer clothes",
    "She works in a shop",
    "Her office has a uniform"
   ],
   "a": 0,
   "why": {
    "en": "Her boss likes designer clothes, so she needs to look good too.",
    "ar": "مديرها يحب ماركات الملابس، فتحتاج أن تبدو حسنة أيضاً."
   }
  },
  {
   "id": "q5",
   "item": "clothes",
   "q": {
    "en": "What does Bethany usually wear?",
    "ar": "ماذا تلبس بيثاني عادة؟"
   },
   "o": [
    "A skirt or dressy pants with a silk blouse and a jacket",
    "Jeans and a T-shirt",
    "A uniform and sneakers"
   ],
   "a": 0,
   "why": {
    "en": "She wears a nice skirt or dressy pants, a silk blouse, a jacket and high heels.",
    "ar": "تلعب جيبة أو بنطالاً أنيقاً، وبلوزة حريرية، وجاكيت، وكعباً عالياً."
   }
  }
 ]
};

/* ---------- 4. READING (written for this session) ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'The market on Saturday', ar: 'السوق يوم السبت' },
 text: [
 'Every Saturday morning Amina goes to the market with her mother. She does not have to go, but she likes it. The market is in a long street near the mosque, and on Saturday there are more than a hundred tables. Some sell fruit, some sell shoes, and some sell clothes.',
 'Amina wants to buy a scarf. She finds a table with a hundred scarves, all of them different. "How much is this one?" she asks. The man says, "That one is forty pounds." She tries another. "And how much are these?" "Those are sixty pounds, but two for a hundred." She takes two.',
 'Her mother needs a coat for the winter. She tries on three coats and looks in the little mirror on the table. "This one is too long," she says. "That one is too expensive." The third one is warm and only costs two hundred pounds. She pays at the cash desk and keeps the receipt.',
 'Before they go home they stop at a cafe at the end of the street. Amina drinks tea and looks at the people. A man is selling socks and gloves from a bicycle. Two girls are trying on boots. "I do not need anything else," says Amina, "but I like looking." Her mother laughs. "That is what shopping is," she says, "half of it is looking."'
 ],
 qs: [
 { id: 'r1', q: 'Does Amina have to go to the market?', o: ['No, she does not have to, but she likes it', 'Yes, it is her job', 'Yes, her mother makes her go'], a: 0,
 why: { en: 'The first paragraph says she does not have to go, but she likes it.', ar: 'الفقرة الأولى تقول إنها ليست مضطرة للذهاب، لكنها تحب ذلك.' } },
 { id: 'r2', q: 'How much is the first scarf she asks about?', o: ['Forty pounds', 'Sixty pounds', 'A hundred pounds'], a: 0,
 why: { en: 'The man says that one is forty pounds.', ar: 'يقول الرجل إن تلك بأربعين جنيهاً.' } },
 { id: 'r3', q: 'How many scarves does Amina buy?', o: ['Two', 'One', 'Three'], a: 0,
 why: { en: 'She takes two, because they are two for a hundred.', ar: 'تأخذ اثنين، لأن الاثنين بمئة.' } },
 { id: 'r4', q: 'Why does her mother not take the first two coats?', o: ['One is too long and one is too expensive', 'They are the wrong colour', 'They are too small'], a: 0,
 why: { en: 'She says this one is too long and that one is too expensive.', ar: 'تقول إن هذه طويلة جداً وتلك غالية جداً.' } },
 { id: 'r5', q: 'How much does the coat she buys cost?', o: ['Two hundred pounds', 'A hundred pounds', 'Sixty pounds'], a: 0,
 why: { en: 'The third coat is warm and costs two hundred pounds.', ar: 'المعطف الثالث دافئ ويكلف مئتي جنيه.' } },
 { id: 'r6', q: 'What does her mother say shopping is?', o: ['Half of it is looking', 'Only buying things', 'A waste of money'], a: 0,
 why: { en: 'She says half of shopping is looking.', ar: 'تقول إن نصف التسوق هو النظر.' } }
 ],
 personal: {
 q: { en: 'Think about a market or a mall you know. Write 3 or 4 sentences: what can you buy there, what do things cost, and what do you like to look at without buying?', ar: 'فكّر في سوق أو مول تعرفه. اكتب 3 أو 4 جمل: ماذا يمكن أن تشتري هناك، وكم تكلف الأشياء، وماذا تحب أن تنظر إليه دون أن تشتري؟' },
 minWords: 25,
 model: 'In my city there is a big market near the station. You can buy shoes, clothes and fruit there, and a scarf costs about fifty pounds. I like to look at the shoes but I do not buy them. My mother buys everything at the market.'
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about the clothes you have to wear and the clothes you like to wear.', ar: 'اكتب فقرة من ثماني جمل عن الملابس التي يجب أن تلبسها والملابس التي تحب لبسها.' },
 help: [
 { en: 'Say what you have to wear at work, at school or at home, and who decides.', ar: 'قل ما يجب أن تلبسه في العمل أو المدرسة أو البيت، ومن يقرر.' },
 { en: 'Use at least three of: I have to, I do not have to, I wanna buy, how much is, how much are, these, those.', ar: 'استخدم ثلاثة على الأقل من: I have to وI do not have to وI wanna buy وhow much is وhow much are وthese وthose.' },
 { en: 'Finish with one thing you want to buy, and its price.', ar: 'اختم بشيء تريد شراءه وسعره.' }
 ],
 starters: ['At work I have to wear …', 'I do not have to …', 'I wanna buy …', 'How much is …?', 'Those … are …'],
 phrases: ['have to', 'do not have to', 'wanna', 'how much is', 'how much are', 'these', 'those', 'costs', 'i like to wear'],
 model: [
 'I work in an office, so I have to wear a shirt and dark pants.',
 'I do not have to wear a tie, because my office is casual.',
 'At the weekend I like to wear jeans and an old sweater.',
 'I wanna buy a new jacket for the winter.',
 'How much is a good jacket? I think it costs about a thousand pounds.',
 'I saw two jackets in the mall last week, and those were too expensive.',
 'These shoes are old, so I want to buy new ones too.',
 'I have to save money first, so I am only looking this month.'
 ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'What do you have to wear at work or at school? Who decides?',
 use: ['I have to wear …', 'I do not have to …', 'My boss …'] },
 { id: 's2', q: 'What do you like to wear when nobody tells you what to wear?',
 use: ['I like to wear …', 'I feel good in …'] },
 { id: 's3', q: 'Describe what you are wearing right now, and what you usually wear at this time.',
 use: ['Right now I am wearing …', 'I usually wear …'] },
 { id: 's4', q: 'What do you want to buy next, and how much is it?',
 use: ['I wanna buy …', 'It costs …', 'How much is …?'] },
 { id: 's5', q: 'Which stores in your city have the best bargains?',
 use: ['The best store is …', 'Things are cheap there …', 'I go there because …'] },
 { id: 's6', q: 'Do you buy things online? What do you buy, and what do you never buy online?',
 use: ['I buy … online', 'I never buy …', 'It is cheaper …'] }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {"minTakes":1,"audio":"au-s7-media1.mp3","lines":[{"id":"s01","slow":"l2s7-s01-slow.mp3","who":"Kyoko","text":"We do not have to wear uniforms at our school.","tip":{"en":"The reduction is the point: hafta, not have to, and UNIFORMS takes the stress.","ar":"الاختصار هو الهدف: hafta لا have to، والنبر على UNIFORMS."},"start":0.88,"end":3.67},{"id":"s02","slow":"l2s7-s02-slow.mp3","who":"Kyoko","text":"So I like to wear pants, a T-shirt, and sneakers.","tip":{"en":"Three items, one beat each, voice a little higher on the last.","ar":"ثلاثة أشياء، نبضة لكل واحدة، والصوت أعلى قليلاً في الأخيرة."},"start":3.86,"end":7.92},{"id":"s03","slow":"l2s7-s03-slow.mp3","start":10.7,"end":13.7,"who":"Kyoko","text":"My friend has to wear a uniform, and she hates it.","tip":{"en":"hafta again, and HATES is the word that carries the feeling.","ar":"hafta مرة أخرى، و HATES هي الكلمة التي تحمل الشعور."}},{"id":"s04","slow":"l2s7-s04-slow.mp3","who":"Emre","text":"I have to wear a suit and tie to work.","tip":{"en":"Flat and tired; hafta runs into the rest without emphasis.","ar":"مسطحة ومتعبة، و hafta تمشي مع بقية الجملة بلا تشديد."},"start":14.32,"end":16.58},{"id":"s05","slow":"l2s7-s05-slow.mp3","who":"Emre","text":"After work, I just want to go home and put on jeans and an old sweater.","tip":{"en":"The relief is in the speed: the second half comes out faster and lighter.","ar":"الراحة في السرعة: النصف الثاني يخرج أسرع وأخف."},"start":17.05,"end":21.65},{"id":"s06","slow":"l2s7-s06-slow.mp3","start":21.69,"end":23.08,"who":"Emre","text":"You know, something comfortable.","tip":{"en":"You know is a filler, said low and quick; COMFORTABLE is long and warm.","ar":"You know حشو يُقال منخفضاً وسريعاً، و COMFORTABLE طويلة ودافئة."}},{"id":"s07","slow":"l2s7-s07-slow.mp3","who":"Bethany","text":"My boss likes to wear designer clothes, so I need to look good, too.","tip":{"en":"Brisk and sure; DESIGNER gets the stress and too lifts the end.","ar":"سريعة وواثقة، والنبر على DESIGNER و too ترفع النهاية."},"start":24.38,"end":28.74},{"id":"s08","slow":"l2s7-s08-slow.mp3","who":"Bethany","text":"I usually wear a nice skirt or dressy pants with a silk blouse and a jacket.","tip":{"en":"A long list said in one breath; silk and jacket are the two clear beats.","ar":"قائمة طويلة في نفس واحد، و silk و jacket نبضتان واضحتان."},"start":29.24,"end":35.54}],"src":{"en":"The recording is the wanna and hafta practice.","ar":"التسجيل هو تدريب wanna وhafta من الجلسة."}};

/* ---------- 8. PREPARATION FOR SESSION 8 ---------- */
window.PREP = {
 "next": "exam",
 "vocab": [
  {
   "en": "How much is it?",
   "ar": "بكم هذا؟",
   "pct": 100,
   "ex": "How much is this watch?",
   "src": "session-t"
  },
  {
   "en": "How much are they?",
   "ar": "بكم هؤلاء؟",
   "pct": 85,
   "ex": "How much are those shoes?",
   "src": "session-t"
  },
  {
   "en": "I have to wear a shirt.",
   "ar": "يجب أن ألبس قميصاً.",
   "pct": 70,
   "ex": "I have to wear a shirt at work.",
   "src": "session"
  },
  {
   "en": "I would like to try this on.",
   "ar": "أود أن أجرب هذا.",
   "pct": 55,
   "ex": "I would like to try this on, please.",
   "src": "auth"
  },
  {
   "en": "a bargain",
   "ar": "سعر جيد جداً",
   "pct": 40,
   "ex": "Twenty pounds for this coat is a bargain.",
   "src": "session"
  }
 ],
 "errorNote": {
  "en": "One thing takes is and plural takes are: how much is this bag, how much are these shoes. And have to changes with the person: I have to, she has to.",
  "ar": "المفرد يأخذ is والجمع يأخذ are: how much is this bag، how much are these shoes. وhave to تتغير مع الشخص: I have to، she has to."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "How much ___ that watch?",
   "o": [
    "is",
    "are",
    "do",
    "does"
   ],
   "a": 0,
   "why": {
    "en": "One watch takes is.",
    "ar": "ساعة واحدة تأخذ is."
   }
  },
  {
   "id": "q2",
   "q": "How much ___ those shoes?",
   "o": [
    "are",
    "is",
    "am",
    "do"
   ],
   "a": 0,
   "why": {
    "en": "Shoes is plural, so are.",
    "ar": "shoes جمع، فنستخدم are."
   }
  },
  {
   "id": "q3",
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
   "id": "q4",
   "q": "I ___ have to work on Friday. It is a holiday.",
   "o": [
    "do not",
    "does not",
    "am not",
    "not"
   ],
   "a": 0,
   "why": {
    "en": "The negative of have to with I is do not have to.",
    "ar": "نفي have to مع I هو do not have to."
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
   "who": "Nader",
   "text": "How much is it?",
   "ar": "ده بكام؟",
   "audio": "prep-l2s7-s01.mp3"
  },
  {
   "who": "Hala",
   "text": "It is a bargain. How much are they?",
   "ar": "ده رخيص. ودول بكام؟",
   "audio": "prep-l2s7-s02.mp3"
  },
  {
   "who": "Nader",
   "text": "I have to wear a shirt to work.",
   "ar": "لازم ألبس قميص للشغل.",
   "audio": "prep-l2s7-s03.mp3"
  },
  {
   "who": "Hala",
   "text": "I would like to try this on.",
   "ar": "عايزة أقيس ده.",
   "audio": "prep-l2s7-s04.mp3"
  }
 ],
 "marks": [
  "how much",
  "have to",
  "wanna",
  "these",
  "those"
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
   "en": "2 people speak: Nader and Hala.",
   "ar": "2 أشخاص بيتكلموا: Nader و Hala."
  }
 },
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Nader",
    "Hala",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Nader speaks first.",
    "ar": "Nader هو أول من يتكلم."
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
    "en": "Two people speak: Nader and Hala.",
    "ar": "شخصان يتكلمان: Nader وHala."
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
  "file": "l2s7-prep-v2.mp4",
  "minutes": 1,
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
    "en": "L2S6, L2S5",
    "ar": "جلسات فاتت"
   },
   "items": [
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
    },
    {
     "id": "l2s6-g2",
     "q": "What ___ you doing now?",
     "o": [
      "are",
      "do",
      "is",
      "be"
     ],
     "a": 0,
     "why": {
      "en": "You takes are: What are you doing now?",
      "ar": "you تأخذ are: What are you doing now?"
     }
    },
    {
     "id": "l2s6-g3",
     "q": "They ___ swimming today. It is too cold.",
     "o": [
      "are not",
      "is not",
      "do not",
      "not"
     ],
     "a": 0,
     "why": {
      "en": "They take \'are\', and the negative is \'are not\', or aren't.",
      "ar": "they تأخذ are، والنفي are not أو aren't."
     }
    },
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
    }
   ]
  },
  "d3": {
   "from": {
    "en": "L2S4, L2S3",
    "ar": "جلسات أقدم"
   },
   "items": [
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
    },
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
    }
   ]
  },
  "d6": {
   "from": {
    "en": "L2S2, L2S1",
    "ar": "مستويات أقدم"
   },
   "items": [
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
    },
    {
     "id": "l2s2-v2",
     "q": "My mother never misses her ___. It is a long drama about one family.",
     "o": [
      "soap opera",
      "documentary",
      "game show",
      "talk show"
     ],
     "a": 0,
     "why": {
      "en": "A soap opera is a long drama about the same family or group.",
      "ar": "soap opera دراما طويلة عن نفس العائلة أو المجموعة."
     }
    },
    {
     "id": "l2s1-p1",
     "q": "___ do you meet your friends? \"Once or twice a week.\"",
     "o": [
      "How often",
      "How many",
      "How long",
      "Who"
     ],
     "a": 0,
     "why": {
      "en": "\"Once or twice a week\" says how many times, so the question is How often.",
      "ar": "\"Once or twice a week\" تدل على عدد المرات، لذلك السؤال هو How often."
     }
    }
   ]
  }
 }
};

/* The deck has a second listening in Session 7: a girl shopping. It is the part's second recording, and
   its six questions sit after the wardrobe ones. The wardrobe recording keeps the single-file default. */
(function () {
  const L = window.LISTEN;
  L.dlg.tracks = [
    { id: 'a1', audio: L.dlg.audio, label: { en: '1 · Three people, three wardrobes', ar: '1 · تلاتة و تلات دواليب' }, lines: L.dlg.lines },
    { id: 'a2', audio: 'eb-l2s7-listen.mp3', label: { en: '2 · In the shop', ar: '2 · في المحل' }, lines: [{"id": "m01", "who": "Hassan", "text": "Good morning. Can I help you?", "ar": "صباح الخير. أقدر أساعدك؟", "start": 2.0, "end": 3.51}, {"id": "m02", "who": "Sara", "text": "Yes, please. I wanna buy a scarf.", "ar": "أيوة لو سمحت. عايزة أشتري طرحة.", "start": 4.01, "end": 6.56}, {"id": "m03", "who": "Hassan", "text": "What colour? We have this blue scarf and that red one.", "ar": "لون إيه؟ عندنا الطرحة الزرقا دي والحمرا دي.", "start": 7.06, "end": 10.12}, {"id": "m04", "who": "Sara", "text": "How much is this blue scarf?", "ar": "الطرحة الزرقا دي بكام؟", "start": 10.62, "end": 12.56}, {"id": "m05", "who": "Hassan", "text": "It is twenty dollars.", "ar": "بعشرين دولار.", "start": 13.06, "end": 14.57}, {"id": "m06", "who": "Sara", "text": "And how much are those gloves?", "ar": "والجوانتي ده بكام؟", "start": 15.07, "end": 16.71}, {"id": "m07", "who": "Hassan", "text": "These gloves are fifteen dollars.", "ar": "الجوانتي ده بخمستاشر دولار.", "start": 17.21, "end": 19.25}, {"id": "m08", "who": "Sara", "text": "Okay. I have to buy a hat too. How much is that hat?", "ar": "طيب. لازم أشتري برضه طاقية. الطاقية دي بكام؟", "start": 19.75, "end": 22.12}, {"id": "m09", "who": "Hassan", "text": "That hat is nine dollars.", "ar": "الطاقية دي بتسعة دولار.", "start": 22.62, "end": 24.76}, {"id": "m10", "who": "Sara", "text": "Good. I wanna buy the scarf and the hat, please.", "ar": "كويس. عايزة أشتري الطرحة والطاقية لو سمحت.", "start": 25.26, "end": 28.3}, {"id": "m11", "who": "Hassan", "text": "Here you are. That is twenty-nine dollars.", "ar": "اتفضلي. ده تسعة وعشرين دولار.", "start": 28.8, "end": 32.28}, {"id": "m12", "who": "Sara", "text": "Thank you!", "ar": "شكراً!", "start": 32.78, "end": 33.75}] }
  ];
  L.people.Sara = { en: 'Sara', ar: 'سارة' };
  L.people.Hassan = { en: 'Hassan', ar: 'حسن' };
  L.qs.forEach((q) => { if (!q.track) q.track = 'a1'; });
  [{"id": "s1", "item": "place", "track": "a2", "q": {"en": "Where is the girl?", "ar": "البنت فين؟"}, "o": ["In a shop", "At a market", "At home"], "a": 0, "why": {"en": "The assistant says \"Can I help you?\" and shows her things: she is in a shop.", "ar": "البائع بيقول Can I help you وبيوريها حاجات: فهي في محل."}}, {"id": "s2", "item": "want", "track": "a2", "q": {"en": "What does she want?", "ar": "عايزة إيه؟"}, "o": ["A scarf and a hat", "Gloves and a hat", "A scarf and gloves"], "a": 0, "why": {"en": "She says she wants to buy a scarf, and then a hat too.", "ar": "بتقول عايزة تشتري طرحة، وبعدها طاقية كمان."}}, {"id": "s3", "item": "scarf", "track": "a2", "q": {"en": "How much is the blue scarf?", "ar": "الطرحة الزرقا بكام؟"}, "o": ["Twenty dollars", "Fifteen dollars", "Nine dollars"], "a": 0, "why": {"en": "\"It is twenty dollars.\"", "ar": "It is twenty dollars."}}, {"id": "s4", "item": "gloves", "track": "a2", "q": {"en": "How much are the gloves?", "ar": "الجوانتي بكام؟"}, "o": ["Fifteen dollars", "Twenty dollars", "Twenty-nine dollars"], "a": 0, "why": {"en": "\"These gloves are fifteen dollars.\"", "ar": "These gloves are fifteen dollars."}}, {"id": "s5", "item": "total", "track": "a2", "q": {"en": "How much are the scarf and the hat together?", "ar": "الطرحة والطاقية مع بعض بكام؟"}, "o": ["Twenty-nine dollars", "Twenty dollars", "Nine dollars"], "a": 0, "why": {"en": "\"That is twenty-nine dollars.\" Twenty for the scarf and nine for the hat.", "ar": "That is twenty-nine dollars. عشرين للطرحة وتسعة للطاقية."}}, {"id": "s6", "item": "bought", "track": "a2", "q": {"en": "Did she buy?", "ar": "اشترت؟"}, "o": ["Yes, the scarf and the hat", "No, she did not buy anything", "Only the gloves"], "a": 0, "why": {"en": "She says she wants the scarf and the hat, and the assistant hands them over.", "ar": "بتقول عايزة الطرحة والطاقية، والبائع بيسلمهم لها."}}].forEach((q) => L.qs.push(q));
})();
