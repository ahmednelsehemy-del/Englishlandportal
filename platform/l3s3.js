/* Level 3, Session 3. The content file for one session, fetched when a student opens it.
 Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l3s3';
window.SESSION_LEVEL = 3;
window.SESSION_N = 3;
/* English Land, Level 3, Session 3. Content module.
 src: "session" = from Session3-lvl3.file, "session-t" = transcribed from a picture,
 "audio" = from the recordings, "auth" = written for this session. */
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
 n: 3,
 title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' },
 unit: { en: 'Explaining words', ar: 'الدرس C: شرح الكلمات' }
 },
 sessions: [
 { n: 1, title: { en: 'Introduction', ar: 'مقدمة' }, src: 'session' },
 { n: 2, title: { en: 'Session 2', ar: 'الجلسة 2' }, src: 'session' },
 { n: 3, title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' }, src: 'session' },
 { n: 4, title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: illustrate it for a tourist', ar: 'التحضير: اشرحها لسائح' },
 lead: { en: 'Hello. Here are five words from your own country: kushari, halabissa, bleela, rababa, shisha. A tourist has never seen any of them. In pairs, how can you illustrate each one? Then tell the class which one was the hardest.', ar: 'مرحباً. دي خمس كلمات من بلدك: كشري، حلبيصة، بليلة، ربابة، شيشة. سائح عمره ما شاف حاجة منهم. في أزواج، إزاي تشرح كل واحدة؟ وبعدين قول للفصل أنهي واحدة كانت الأصعب.' },
 ask: ['What is kushari?', 'What is halabissa?', 'What is bleela?', 'What is a rababa?', 'What is shisha?'],
 tell: ['Tell the class which word was the hardest to explain.', 'Which one did your partner explain best?'] },

 { id: 'pics1', type: 'pics', src: 'session',
 title: { en: 'Four dishes, four countries', ar: 'أربع أطباق، أربع بلاد' },
 lead: { en: 'Look at the page. Four dishes: kimbap, a crêpe, gazpacho and lassi. Each sentence says what kind of food it is and what it is like. This is how you explain a word someone does not know.', ar: 'بص في المهمة. أربعة أطباق: كيم باب، كريب، غازباتشو، ولاسي. كل جملة بتقول نوع الأكل وشبه إيه. دي طريقة شرح كلمة الشخص ما يعرفهاش.' },
 figs: [
 { img: 'img-l3s3-dishes.png',
 cap: { en: 'Exercise D. Kimbap, a crêpe, gazpacho and lassi, with the word box: bread, drink, dessert, snack, soup.', ar: 'التمرين D من النص، كيم باب وكريب وغازباتشو ولاسي، مع صندوق الكلمات: bread وdrink وdessert وsnack وsoup.' } }
 ],
 },

 { id: 'leadin', type: 'phrases', src: 'audio',
 title: { en: 'Twelve words from the recordings', ar: 'اتناشر كلمة من التسجيلات' },
 lead: { en: 'These are the words the recordings use. Every example sentence is a sentence you will hear.', ar: 'دي الكلمات اللي التسجيلات بتستخدمها. كل جملة مثال هي جملة هتسمعها في الجلسة دي.' },
 items: [
 { en: 'a snack', ar: 'سناك، أكلة خفيفة', ex: 'Kimbap is a kind of snack.' },
 { en: 'a dessert', ar: 'حلو', ex: 'A crêpe is a kind of dessert.' },
 { en: 'a soup', ar: 'شوربة', ex: 'Gazpacho is a kind of soup.' },
 { en: 'a drink', ar: 'مشروب', ex: 'Lassi is a kind of drink.' },
 { en: 'bread', ar: 'عيش', ex: 'A tortilla is a kind of bread.' },
 { en: 'a sandwich', ar: 'ساندوتش', ex: 'Hamburger is a kind of sandwich.' },
 { en: 'a musical instrument', ar: 'آلة موسيقية', ex: 'A balalaika is a kind of musical instrument.' },
 { en: 'sprinkles', ar: 'رشة سكر ملوّن', ex: 'They are a kind of candy.' },
 { en: 'South Korea', ar: 'كوريا الجنوبية', ex: 'Kimbap is from South Korea.' },
 { en: 'France', ar: 'فرنسا', ex: 'They eat crêpes in France.' },
 { en: 'Spain', ar: 'إسبانيا', ex: 'Gazpacho is from Spain.' },
 { en: 'India', ar: 'الهند', ex: 'Lassi is from India.' }
 ] },

 { id: 'pics2', type: 'pics', src: 'session',
 title: { en: 'The chart you complete in Listening', ar: 'الجدول اللي بتكمله في الاستماع' },
 lead: { en: 'Four foreign words we use in English. For each one you need three things: what it is, what language it comes from, and where it is popular. You fill this chart while you listen.', ar: '. أربع كلمات أجنبية بنستخدمها في الإنجليزي. لكل واحدة محتاج تلات حاجات: هي إيه، وجاية من أنهي لغة، ومشهورة فين. بتكمل الجدول ده وأنت بتسمع.' },
 figs: [
 { img: 'img-l3s3-chart.png',
 cap: { en: 'Exercise A: hamburger, tortilla, baklava and balalaika, with the photos below the chart.', ar: 'التمرين A من النص، hamburger و tortilla و baklava و balalaika، والصور تحت الجدول.' } }
 ],
 },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: a kind of, and kind of like', ar: 'القواعد: a kind of و kind of like' },
 lead: { en: 'Two phrases do the same job: they explain a word the other person does not know. "They are a kind of candy" puts the word in a group. "They are kind of like sugar" compares it to something the person already knows. Stan uses both in one answer, and that is the strategy of this lesson.', ar: 'عبارتين بيعملوا نفس الحاجة: بيشرحوا كلمة الشخص التاني ما يعرفهاش. a kind of بتحط الكلمة في مجموعة، و kind of like بتقارنها بحاجة الشخص يعرفها. ستان استخدم الاتنين في إجابة واحدة، ودي استراتيجية الدرس.' },
 rows: [
 { q: 'They are a kind of candy.',
 a: { en: 'A group: candy is the family, and sprinkles are in it.', ar: 'مجموعة: candy هي العيلة، والـ sprinkles جواها.' } },
 { q: 'They are kind of like sugar.',
 a: { en: 'A comparison with something you already know.', ar: 'مقارنة بحاجة أنت تعرفها بالفعل.' } },
 { q: 'What are sprinkles?',
 a: { en: 'The question that asks for the explanation.', ar: 'السؤال اللي بيطلب الشرح.' } },
 { q: 'It is a kind of bread.',
 a: { en: 'A tortilla goes in the bread group.', ar: 'التورتيا بتحط نفسها في مجموعة العيش.' } },
 { q: 'It is kind of like a pancake.',
 a: { en: 'A tortilla is compared to a pancake.', ar: 'التورتيا بتتقارن بالبان كيك.' } },
 { q: 'A balalaika is a kind of musical instrument.',
 a: { en: 'The group is musical instruments.', ar: 'المجموعة هي الآلات الموسيقية.' } },
 { q: 'It is kind of like a guitar.',
 a: { en: 'The balalaika is compared to a guitar.', ar: 'البلالايكا بتتقارن بالجيتار.' } }
 ],
 rules: [
 { en: 'After a kind of, the group word takes no article: a kind of snack, a kind of bread. Not a kind of a snack.', ar: 'بعد a kind of كلمة المجموعة بدون أداة: a kind of snack و a kind of bread، وليس a kind of a snack.' },
 { en: 'After kind of like, the thing you compare to takes a or an: kind of like a pancake, kind of like a guitar.', ar: 'بعد kind of like الحاجة اللي بنقارن بيها بتاخد a أو an: kind of like a pancake و kind of like a guitar.' },
 { en: 'Use is for one thing and are for two or more: It is a kind of bread. They are a kind of candy.', ar: 'بنستخدم is لحاجة واحدة و are لأكتر من واحدة: It is a kind of bread و They are a kind of candy.' },
 { en: 'To say where a word comes from, use the language, not the country: The word hamburger is German. The word tortilla is Spanish.', ar: 'عشان تقول الكلمة جاية منين، استخدم اللغة مش البلد: The word hamburger is German و The word tortilla is Spanish.' }
 ], },

 { id: 'class', type: 'class', src: 'session',
 title: { en: 'About you: a tourist is asking', ar: 'عنك أنت: سائح بيسأل' },
 lead: { en: 'Imagine a tourist is asking you these questions about your country. Answer with things like …, and then practise the four questions with a partner.', ar: 'تخيل سائح بيسألك الأسئلة دي عن بلدك. جاوب بـ things like …، وبعدين تدرّب على الأربع أسئلة مع زميل.' },
 ask: ['What are good souvenirs to buy?', 'Do you ever see people in traditional clothes? What are they like?', 'Can you buy any traditional musical instruments?', 'Where are good places to visit?'],
 tell: ['Answer with "You can buy things like …"', 'Which answer did your partner give that you did not think of?'] },

 {
 "id": "kindgame",
 "type": "game",
 "src": "auth",
 "title": {
 "en": "Game: explain the word",
 "ar": "لعبة: اشرح الكلمة"
 },
 "lead": {
 "en": "The opening game: the twelve words the recordings use, and the two phrases the grammar card teaches.",
 "ar": "الجلسة بيفتح الجلسة بلعبة. اللعبة اتبنت هنا من كلمات الجلسة نفسها: الاتناشر كلمة اللي في التسجيلات، والعبارتين اللي بيعلمهم كارت القواعد."
 },
 "rules": {
 "en": "Choose the sentence that explains the word, then check. One point for each right answer, and you can play again.",
 "ar": "اختار الجملة اللي بتشرح الكلمة، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."
 },
 "qs": [
 {
 "q": "Sprinkles. Which sentence explains them?",
 "o": [
 "They are a kind of candy.",
 "They are a kind of soup.",
 "They are a kind of drink.",
 "They are kind of like a country."
 ],
 "a": 0,
 "why": {
 "en": "A kind of puts the word in a group, and sprinkles are in the candy group.",
 "ar": "a kind of بتحط الكلمة في مجموعة، والـ sprinkles في مجموعة الكاندي."
 }
 },
 {
 "q": "A tortilla. Which sentence explains it?",
 "o": [
 "It is kind of like a country.",
 "It is a kind of bread.",
 "It is a kind of instrument.",
 "It is a kind of dessert."
 ],
 "a": 1,
 "why": {
 "en": "A tortilla goes in the bread group.",
 "ar": "التورتيا في مجموعة العيش."
 }
 },
 {
 "q": "Kimbap. Which sentence explains it?",
 "o": [
 "It is a kind of snack.",
 "It is a kind of drink.",
 "It is a musical instrument.",
 "It is kind of like a country."
 ],
 "a": 0,
 "why": {
 "en": "Kimbap is food you eat between meals, so a kind of snack.",
 "ar": "الكيمباب أكل بين الوجبات، فهو a kind of snack."
 }
 },
 {
 "q": "A rababa. Which sentence explains it?",
 "o": [
 "It is a kind of food.",
 "It is a kind of drink.",
 "It is a musical instrument.",
 "It is a country."
 ],
 "a": 2,
 "why": {
 "en": "A rababa is played, so it is a musical instrument.",
 "ar": "الربابة بتتعزف، فهي musical instrument."
 }
 },
 {
 "q": "Which question asks for the explanation of a word?",
 "o": [
 "Where are you from?",
 "What are sprinkles?",
 "How old are you?",
 "What time is it?"
 ],
 "a": 1,
 "why": {
 "en": "What are sprinkles? asks what the word means.",
 "ar": "What are sprinkles? بتسأل عن معنى الكلمة."
 }
 },
 {
 "q": "A crêpe. Which sentence explains it?",
 "o": [
 "It is a kind of soup.",
 "It is a musical instrument.",
 "It is a country in Asia.",
 "It is kind of like a thin pancake."
 ],
 "a": 3,
 "why": {
 "en": "Kind of like compares it to something you already know: a thin pancake.",
 "ar": "kind of like بتقارنها بحاجة تعرفها: بان كيك رفيع."
 }
 },
 {
 "q": "Gazpacho. Which sentence explains it?",
 "o": [
 "It is a kind of cold soup.",
 "It is a kind of bread.",
 "It is a drink from India.",
 "It is a musical instrument."
 ],
 "a": 0,
 "why": {
 "en": "Gazpacho is a cold soup from Spain.",
 "ar": "الجازباتشو شوربة باردة من إسبانيا."
 }
 },
 {
 "q": "Lassi. Which sentence explains it?",
 "o": [
 "It is a kind of bread.",
 "It is a kind of drink.",
 "It is a country.",
 "It is a dessert."
 ],
 "a": 1,
 "why": {
 "en": "Lassi is something you drink, so a kind of drink.",
 "ar": "اللاسي بيتشرب، فهو a kind of drink."
 }
 },
 {
 "q": "South Korea, France, Spain and India are ___.",
 "o": [
 "kinds of food",
 "countries",
 "musical instruments",
 "drinks"
 ],
 "a": 1,
 "why": {
 "en": "They are countries, and the recordings name them.",
 "ar": "دول، والتسجيلات بتذكرهم."
 }
 },
 {
 "q": "Which sentence compares the word to something you already know?",
 "o": [
 "It is a kind of dessert.",
 "It is from Spain.",
 "It is kind of like a sweet soup.",
 "What is it?"
 ],
 "a": 2,
 "why": {
 "en": "Kind of like makes the comparison; a kind of only puts it in a group.",
 "ar": "kind of like بتعمل المقارنة، أما a kind of فبتحطها في مجموعة بس."
 }
 }
 ]
 },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Words: every word in the words part, each one in a sentence about food.', ar: 'كلمات: كل كلمة في جزء الكلمات، وكل واحدة في جملة عن الأكل.' },
 { en: 'Write the four words from the chart with what they are and where they come from.', ar: 'اكتب الكلمات الأربع من الجدول مع هي إيه وجاية منين.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Reading: the passage in the reading part again, and answer its questions without the text.', ar: 'قراءة: القطعة في جزء القراءة تاني، وجاوب أسئلتها من غير النص.' },
 { en: 'Shadowing: listen again and speak with the recording, on this page.', ar: 'التقليد الصوتي: اسمع تاني واتكلم مع التسجيل، مع التسجيل ده.' },
 { en: "Shadowing: every line in the Shadowing stage, slow first and then natural, until all of them are done.", ar: "التقليد الصوتي: كل سطر في مرحلة Shadowing بتاعة الجلسة دي، البطيء الأول وبعدين الطبيعي، لحد ما تخلصهم كلهم." }
 ] },
 { d: { en: 'Day 3', ar: 'اليوم الثالث' }, t: [
 { en: 'Prepare a short presentation about your favourite country and its landmarks.', ar: 'حضّر عرض قصير عن بلدك المفضل ومعالمه.' },
 { en: 'Bring one foreign word we use in Arabic, and explain it with a kind of and kind of like.', ar: 'هات كلمة أجنبية بنستخدمها في العربي، واشرحها بـ a kind of و kind of like.' }
 ] }
 ] },
 { id: 'clip', type: 'clip', src: 'audio',
 title: { en: 'The recording ', ar: 'التسجيل من النص' },
 lead: { en: 'The recording. It starts with the instruction, read aloud. The listening stage then gives you a new conversation on the same language.', ar: 'ده التسجيل نفسه ل، اللي الدرس مبني عليه. بيبدأ بتعليمات النص بصوت عالي. شغّله هنا في المحاضرة، وبعدها مرحلة الاستماع بتديك محادثة جديدة على نفس اللغة.' },
 audio: 'l3s3-a3.mp3',
 lines: [
 { en: 'Three. Listening and strategies. What language is it from? A. Listen and complete the chart.', ar: 'تعليمات النص:، اسمع وكمّل الجدول.' },
 { en: 'We use a lot of English words in Japanese. What about English? Does it have a lot of foreign words?', ar: 'بنستخدم كلمات إنجليزي كتير في الياباني. والإنجليزي؟ فيه كلمات أجنبية كتير؟' },
 { en: 'Oh, yeah, especially for food. I mean, just look at this menu.', ar: 'أيوه، خصوصاً في الأكل. بص على المنيو ده.' },
 { en: 'Well, actually, the word hamburger is German. The word comes from the city of Hamburg in Germany.', ar: 'في الحقيقة كلمة hamburger ألمانية، وجاية من مدينة هامبورج في ألمانيا.' },
 { en: 'The word tortilla is Spanish. People eat tortillas all over Mexico and Central America.', ar: 'كلمة tortilla إسبانية، والناس بتاكلها في المكسيك وأمريكا الوسطى.' },
 { en: 'Well, it is a kind of bread. It is kind of like a pancake.', ar: 'هي نوع من العيش، وشبه البان كيك.' },
 { en: 'No, it is a kind of dessert, and it is really, really good.', ar: 'لأ، هي نوع من الحلو، وهي حلوة جداً.' },
 { en: 'The word is Turkish, but baklava is popular in both Greece and Turkey.', ar: 'الكلمة تركية، لكن البقلاوة مشهورة في اليونان وتركيا.' },
 { en: 'Well, a balalaika is a kind of musical instrument. It is very popular in Russia. It is kind of like a guitar.', ar: 'البلالايكا نوع من الآلات الموسيقية، ومشهورة في روسيا، وشبه الجيتار.' }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
const fl = (id, ctx, q, acc, why, ar) => ({ id, kind: 'fill', ctx, q, acc, why, ar });
window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Grammar only: a kind of and kind of like, and where the word goes in the sentence.', ar: 'قواعد بس: a kind of و kind of like، ومكان الكلمة في الجملة.' },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: 'Words only: the dishes, the drinks and the foreign words from the recordings, with the language each one comes from.', ar: 'كلمات بس: الأطباق والمشروبات والكلمات الأجنبية من التسجيلات، ومع كل واحدة اللغة اللي جاية منها.' },
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12','g13','g14','g15'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12','v13','v14','v15','v16'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "Explaining a word",
  "q": "Kimbap is a kind of ___.",
  "o": [
   "snack",
   "a snack",
   "snacks",
   "the snack"
  ],
  "a": 0,
  "why": "After a kind of the group word takes no article: a kind of snack.",
  "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack.",
  "w": [
   "",
   "No article after a kind of: a kind of snack.",
   "The group word is singular after a kind of, so snacks is wrong here.",
   "The is for a particular thing, and this is a general group."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "Explaining a word",
  "q": "A crêpe is a kind of ___.",
  "o": [
   "dessert",
   "a dessert",
   "desserts",
   "the dessert"
  ],
  "a": 0,
  "why": "No article after a kind of.",
  "ar": "بدون أداة بعد a kind of.",
  "w": [
   "",
   "No article after a kind of: a kind of dessert.",
   "The group word is singular after a kind of, so desserts is wrong here.",
   "The is for a particular dessert, and this is a general group."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "Comparing",
  "q": "A crêpe is kind of ___ a pancake.",
  "o": [
   "like",
   "as",
   "of",
   "from"
  ],
  "a": 0,
  "why": "The fixed phrase is kind of like.",
  "ar": "العبارة الثابتة هي kind of like.",
  "w": [
   "",
   "As compares in the pattern as ... as, not after kind of.",
   "Of is already in kind of; the phrase is kind of like.",
   "From is for origin, not for a comparison."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "Comparing",
  "q": "Gazpacho is kind of like tomato ___.",
  "o": [
   "juice",
   "a juice",
   "juices",
   "the juice"
  ],
  "a": 0,
  "why": "The recording says: It is kind of like tomato juice.",
  "ar": "التسجيل بيقول: It is kind of like tomato juice.",
  "w": [
   "",
   "Juice here is uncountable, so it takes no article.",
   "Uncountable juice has no plural.",
   "The is for a particular juice, and this is a general comparison."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "Comparing",
  "q": "A balalaika is kind of ___ a guitar.",
  "o": [
   "like",
   "as",
   "than",
   "to"
  ],
  "a": 0,
  "why": "Kind of like + the thing you compare to.",
  "ar": "kind of like + الحاجة اللي بنقارن بيها.",
  "w": [
   "",
   "As needs the as ... as pattern.",
   "Than follows a comparative such as bigger, and kind of like is not a comparative.",
   "To is used after similar, not after kind of."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "is / are",
  "q": "Lassi ___ a kind of drink.",
  "o": [
   "is",
   "are",
   "be",
   "am"
  ],
  "a": 0,
  "why": "One dish takes is.",
  "ar": "طبق واحد ياخد is.",
  "w": [
   "",
   "Lassi is one dish, so it takes is.",
   "Be is the base form and cannot stand alone as the verb.",
   "Am goes with I only."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "is / are",
  "q": "They ___ a kind of candy.",
  "o": [
   "are",
   "is",
   "am",
   "be"
  ],
  "a": 0,
  "why": "They is more than one, so the verb is are.",
  "ar": "they أكتر من واحد، فالفعل are.",
  "w": [
   "",
   "They is more than one, so the verb is are.",
   "Am goes with I only.",
   "Be is the base form and cannot stand alone as the verb."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "Asking",
  "q": "___ are sprinkles? \"They are a kind of candy.\"",
  "o": [
   "What",
   "Where",
   "Who",
   "When"
  ],
  "a": 0,
  "why": "The answer says what they are, so the question word is What.",
  "ar": "الإجابة بتقول هي إيه، فكلمة السؤال What.",
  "w": [
   "",
   "Where asks about a place, and the answer says what they are.",
   "Who asks about a person.",
   "When asks about a time."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "Asking",
  "q": "___ is lassi from? \"India.\"",
  "o": [
   "Where",
   "What",
   "Who",
   "Why"
  ],
  "a": 0,
  "why": "The answer is a country, so the question word is Where.",
  "ar": "الإجابة بلد، فكلمة السؤال Where.",
  "w": [
   "",
   "What asks about a thing, and the answer is a country.",
   "Who asks about a person.",
   "Why asks for a reason."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "Asking",
  "q": "___ language is the word hamburger from? \"German.\"",
  "o": [
   "What",
   "Which of",
   "Who",
   "Where"
  ],
  "a": 0,
  "why": "We ask What language … from? for the language.",
  "ar": "بنسأل What language … from؟ عن اللغة.",
  "w": [
   "",
   "Which of needs a set after it, as in which of these languages.",
   "Who asks about a person, not a language.",
   "Where asks about a place, not a language."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "Word origin",
  "q": "The word hamburger comes ___ the city of Hamburg.",
  "o": [
   "from",
   "of",
   "in",
   "at"
  ],
  "a": 0,
  "why": "Comes from + place.",
  "ar": "comes from + المكان.",
  "w": [
   "",
   "Of shows belonging, not origin.",
   "In would say the word is inside the city.",
   "At is used for a point in space or time."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "Word origin",
  "q": "The word tortilla is ___.",
  "o": [
   "Spanish",
   "Spain",
   "Spaniard",
   "Spainish"
  ],
  "a": 0,
  "why": "The language is Spanish; Spain is the country.",
  "ar": "اللغة هي Spanish، و Spain هي البلد.",
  "w": [
   "",
   "Spain is the country, not the language.",
   "Spaniard is a person from Spain.",
   "Spaining is not a word."
  ]
 },
 {
  "id": "g13",
  "kind": "mc",
  "ctx": "Meaning",
  "q": "\"They are a kind of candy.\" This tells us ___.",
  "o": [
   "what sprinkles are",
   "where sprinkles are",
   "how many sprinkles",
   "when to eat sprinkles"
  ],
  "a": 0,
  "why": "A kind of gives the group, so it tells you what the thing is.",
  "ar": "a kind of بتدي المجموعة، يعني بتقول الحاجة إيه.",
  "w": [
   "",
   "Where asks about a place, and the sentence names a group.",
   "How many asks about a number.",
   "When asks about a time."
  ]
 },
 {
  "id": "g14",
  "kind": "mc",
  "ctx": "Meaning",
  "q": "\"It is kind of like a pancake.\" This ___.",
  "o": [
   "compares a tortilla to something you know",
   "says a tortilla is a pancake",
   "asks a question about a tortilla",
   "says a tortilla is sweet"
  ],
  "a": 0,
  "why": "Kind of like compares, it does not say the two things are the same.",
  "ar": "kind of like بتقارن، مش بتقول إن الاتنين نفس الحاجة.",
  "w": [
   "",
   "Kind of like compares; it does not say the two things are the same.",
   "The sentence is a statement, not a question.",
   "Nothing in it is about sweetness."
  ]
 },
 {
  "id": "g15",
  "kind": "mc",
  "ctx": "Strategy",
  "q": "Which answer explains a word to someone who does not know it?",
  "o": [
   "It is a kind of dessert.",
   "I do not like dessert.",
   "Where is the dessert?",
   "Two desserts, please."
  ],
  "a": 0,
  "why": "Only the first one says what the thing is.",
  "ar": "الأولى بس هي اللي بتقول الحاجة إيه.",
  "w": [
   "",
   "This gives an opinion about dessert, not an explanation of the word.",
   "This asks a question about a place.",
   "This orders food."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Food words",
  "q": "Kimbap is a kind of ___. People eat it between meals.",
  "o": [
   "snack",
   "drink",
   "soup",
   "instrument"
  ],
  "a": 0,
  "why": "A snack is a small thing you eat between meals.",
  "ar": "snack حاجة صغيرة بتتاكل بين الوجبات.",
  "w": [
   "",
   "You drink a drink; kimbap is eaten.",
   "Soup is eaten with a spoon, and kimbap is eaten between meals.",
   "An instrument is for music."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Food words",
  "q": "A crêpe is a kind of ___. People eat it after dinner.",
  "o": [
   "dessert",
   "soup",
   "snack",
   "bread"
  ],
  "a": 0,
  "why": "A dessert comes at the end of the meal.",
  "ar": "dessert بتيجي في آخر الوجبة.",
  "w": [
   "",
   "Soup comes before dessert, not after dinner.",
   "A snack is eaten between meals, and this is after dinner.",
   "Bread is served with the meal, not after it."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Food words",
  "q": "Gazpacho is a kind of ___. People eat it with a spoon.",
  "o": [
   "soup",
   "drink",
   "sandwich",
   "dessert"
  ],
  "a": 0,
  "why": "Soup is eaten with a spoon.",
  "ar": "الشوربة بتتاكل بالملعقة.",
  "w": [
   "",
   "You drink a drink, and gazpacho is eaten with a spoon.",
   "A sandwich is held in the hand.",
   "Dessert comes at the end of the meal."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Food words",
  "q": "Lassi is a kind of ___. You have it cold in a glass.",
  "o": [
   "drink",
   "soup",
   "bread",
   "dessert"
  ],
  "a": 0,
  "why": "A lassi is a drink: it comes in a glass and you drink it.",
  "ar": "اللاسي مشروب: بييجي في كوب وبتشربه.",
  "w": [
   "",
   "Soup is eaten with a spoon.",
   "Bread is eaten, not drunk.",
   "Dessert is eaten at the end of a meal."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Food words",
  "q": "A tortilla is a kind of ___. You can make a sandwich with it.",
  "o": [
   "bread",
   "drink",
   "dessert",
   "instrument"
  ],
  "a": 0,
  "why": "The recording says: It is a kind of bread.",
  "ar": "التسجيل بيقول: It is a kind of bread.",
  "w": [
   "",
   "You drink a drink.",
   "Dessert comes at the end of the meal.",
   "An instrument is for music."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Food words",
  "q": "A hamburger is a kind of ___.",
  "o": [
   "sandwich",
   "soup",
   "dessert",
   "drink"
  ],
  "a": 0,
  "why": "The recording says: It is a kind of sandwich.",
  "ar": "التسجيل بيقول: It is a kind of sandwich.",
  "w": [
   "",
   "Soup is eaten with a spoon.",
   "Dessert comes at the end of the meal.",
   "You drink a drink."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Music words",
  "q": "A balalaika is a kind of musical ___.",
  "o": [
   "instrument",
   "machine",
   "game",
   "song"
  ],
  "a": 0,
  "why": "A balalaika is a musical instrument, kind of like a guitar.",
  "ar": "البلالايكا آلة موسيقية شبه الجيتار.",
  "w": [
   "",
   "A machine does work, and a balalaika makes music.",
   "A game has rules and players.",
   "A song is the music itself, not the thing you play."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Food words",
  "q": "Sprinkles are a kind of ___. You put them on ice cream.",
  "o": [
   "candy",
   "soup",
   "bread",
   "drink"
  ],
  "a": 0,
  "why": "The recording says: They are a kind of candy.",
  "ar": "التسجيل بيقول: They are a kind of candy.",
  "w": [
   "",
   "Soup is eaten with a spoon.",
   "Bread is baked and eaten with a meal.",
   "You drink a drink."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Countries",
  "q": "Kimbap is from ___.",
  "o": [
   "South Korea",
   "Spain",
   "France",
   "India"
  ],
  "a": 0,
  "why": "Kimbap is from South Korea.",
  "ar": "الكيم باب من كوريا الجنوبية.",
  "w": [
   "",
   "Spain is where gazpacho comes from.",
   "France is where crêpes come from.",
   "India is where lassi comes from."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Countries",
  "q": "They eat crêpes in ___.",
  "o": [
   "France",
   "India",
   "Turkey",
   "Russia"
  ],
  "a": 0,
  "why": "Crêpes are from France.",
  "ar": "الكريب من فرنسا.",
  "w": [
   "",
   "India is where lassi comes from.",
   "Turkey is where baklava is popular.",
   "Russia is where the balalaika comes from."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Countries",
  "q": "People eat tortillas all over Mexico and ___.",
  "o": [
   "Central America",
   "Central Asia",
   "South Korea",
   "Germany"
  ],
  "a": 0,
  "why": "The recording says: all over Mexico and Central America.",
  "ar": "التسجيل بيقول: all over Mexico and Central America.",
  "w": [
   "",
   "Central Asia is far from Mexico.",
   "South Korea is where kimbap comes from.",
   "Germany is where the word hamburger comes from."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Countries",
  "q": "Baklava is popular in both Greece and ___.",
  "o": [
   "Turkey",
   "Russia",
   "Spain",
   "France"
  ],
  "a": 0,
  "why": "The recording says: popular in both Greece and Turkey.",
  "ar": "التسجيل بيقول: popular in both Greece and Turkey.",
  "w": [
   "",
   "Russia is where the balalaika comes from.",
   "Spain is where gazpacho comes from.",
   "France is where crêpes come from."
  ]
 },
 {
  "id": "v13",
  "kind": "mc",
  "ctx": "Comparing",
  "q": "A tortilla is kind of like ___.",
  "o": [
   "a pancake",
   "a drink",
   "a guitar",
   "a market"
  ],
  "a": 0,
  "why": "The recording says a tortilla is a kind of bread, and it is kind of like a pancake.",
  "ar": "التسجيل بيقول إن التورتيا نوع من العيش وشبه البان كيك.",
  "w": [
   "",
   "A tortilla is food you put things inside, not a drink.",
   "A balalaika is the instrument, not a tortilla.",
   "A market is a place, not a kind of food."
  ]
 },
 {
  "id": "v14",
  "kind": "mc",
  "ctx": "Word origin",
  "q": "The word balalaika is ___.",
  "o": [
   "Russian",
   "Russia",
   "German",
   "Turkish"
  ],
  "a": 0,
  "why": "The word is Russian; Russia is the country.",
  "ar": "الكلمة روسية، و Russia هي البلد.",
  "w": [
   "",
   "Russia is the country, not the language.",
   "German is the language of Germany.",
   "Turkish is the language of Turkey."
  ]
 },
 {
  "id": "v15",
  "kind": "fill",
  "ctx": "Food words",
  "q": "Sprinkles are a kind of c___.",
  "acc": [
   "candy"
  ],
  "why": "They are a kind of candy.",
  "ar": "هي نوع من الحلويات: candy."
 },
 {
  "id": "v16",
  "kind": "fill",
  "ctx": "Comparing",
  "q": "They are kind of l___ sugar.",
  "acc": [
   "like"
  ],
  "why": "They are kind of like sugar.",
  "ar": "هي شبه السكر: kind of like sugar."
 }
]
};

/* ---------- 3. LISTENING ---------- */
/* A conversation written for the platform, not the recording: the recording is the clip
 card in the lecture. Same language as the lecture, a different story, and the explanation of how the
 words join comes before the conversation so the student knows what to listen for. */
window.LISTEN = {
 "title": {
  "en": "Listening: Yuki and Stan, and the market",
  "ar": "الاستماع: يوكي وستان، والسوق"
 },
 "lead": {
  "en": "Two conversations. The deck's own comes first: Yuki and Stan order lunch, and Stan explains sprinkles, which is the model the writing part asks you to copy. Then the market conversation, with the same language in a new place.",
  "ar": "محادثتين. الأولى بتاعة الديك: يوكي وستان بيطلبوا غدا، وستان بيشرح الـ sprinkles، وده النموذج اللي جزء الكتابة بيطلب منك تقلده. وبعدين محادثة السوق، بنفس اللغة في مكان جديد."
 },
 "src": {
  "en": "Written for this session, using a kind of, kind of like and the food words from the lecture.",
  "ar": "مكتوبة للجلسة دي، وبتستخدم a kind of و kind of like وكلمات الأكل من المحاضرة."
 },
 "people": {
  "Hana": {
   "en": "Hana",
   "ar": "هنا"
  },
  "Youssef": {
   "en": "Youssef",
   "ar": "يوسف"
  },
  "Yuki": {
   "en": "Yuki",
   "ar": "يوكي"
  },
  "Stan": {
   "en": "Stan",
   "ar": "ستان"
  }
 },
 "points": [
  {
   "id": "p0",
   "head": {
    "en": "First: Yuki and Stan order lunch",
    "ar": "الأول: يوكي وستان بيطلبوا غدا"
   },
   "body": {
    "en": "This is the deck's own conversation, and the writing part asks you to explain a dish the same way. Listen for two things: what each of them orders, and how Stan explains sprinkles. He does it in two steps: what kind of thing it is, and what you put it on.",
    "ar": "دي محادثة الديك نفسها، وجزء الكتابة بيطلب منك تشرح طبق بنفس الطريقة. اسمع حاجتين: كل واحد طلب إيه، وستان شرح الـ sprinkles إزاي. بيعملها على خطوتين: نوع إيه من الحاجات، وبتتحط على إيه."
   },
   "phrase": "They are a kind of candy, very small, and you put them on ice cream.",
   "where": {
    "en": "In the first recording, lines 6 and 7.",
    "ar": "في التسجيل الأول، السطرين 6 و7."
   }
  },
  {
   "id": "p1",
   "head": {
    "en": "Before you listen",
    "ar": "قبل ما تسمع"
   },
   "body": {
    "en": "Three things to listen for: the three words Youssef does not know, the group each one belongs to, and the thing Hana compares it to. Do not try to catch every word; catch the pattern.",
    "ar": "تلات حاجات تسمعها: الكلمات التلاتة اللي يوسف ما يعرفهاش، والمجموعة اللي كل واحدة فيها، والحاجة اللي هنا بتقارنها بيها. متحاولش تمسك كل كلمة، امسك الشكل."
   },
   "phrase": "What is that? It looks like a kind of bread.",
   "line": "l01",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"kind of\" is said /ˈkaɪndə/: the \"of\" loses its v and the two words become one.",
    "ar": "«kind of» بتتقال /ˈkaɪndə/: الـ of بتفقد الـ v والكلمتين بيبقوا واحدة."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلمات بتتصل إزاي"
   },
   "body": {
    "en": "In real speech the words run into each other, and that is why a phrase you know can sound strange. Here is what happens in this conversation. \"A kind of\" is said as one word, almost /əˈkaɪndə/, so the a disappears into kind. \"Kind of like\" is /ˈkaɪndə laɪk/: the f of kind of is not said, and the two words join. \"What is that\" becomes /ˈwɒts æt/, with the t joining the next word. Listen for the group, not for the single words.",
    "ar": "في الكلام الحقيقي الكلمات بتدخل في بعض، وعشان كده عبارة تعرفها ممكن تسمعها غريبة. اللي بيحصل في المحادثة دي: a kind of بتتقال كلمة واحدة تقريباً، فالألف تدوب في kind. و kind of like بتتقال من غير صوت الـ f، والكلمتين بيتصلوا. و What is that بيتصلوا كلمة واحدة، والـ t بتدخل على اللي بعدها. اسمع المجموعة، مش الكلمة لوحدها."
   },
   "phrase": "That is a baladi loaf. It is a kind of bread, and it is kind of like a big pancake.",
   "line": "l02",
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
    "en": "\"kind of like\" runs together as /ˈkaɪndə laɪk/, four words in three sounds.",
    "ar": "«kind of like» بتتقال /ˈkaɪndə laɪk/، أربع كلمات في تلات أصوات."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The three explanations",
    "ar": "التلات شروح"
   },
   "body": {
    "en": "Each time, Hana does two things: she says what kind of thing it is, then what it is like. Listen for the two steps in the same answer.",
    "ar": "كل مرة هنا بتعمل حاجتين: بتقول الحاجة نوع إيه، وبعدين شبه إيه. اسمع الخطوتين في نفس الإجابة."
   },
   "phrase": "Okay, I understand now. So if I say \"it is a kind of\", people know what I mean?",
   "line": "l09",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "The quoted phrase is said slowly and clearly, and the question rises on \"mean\".",
    "ar": "العبارة المقتبسة بتتقال ببطء ووضوح، والسؤال بيطلع عند mean."
   }
  }
 ],
 "dlg": {
  "audio": "l3s3-listen.mp3",
  "tts": true,
  "note": {
   "en": "Two conversations. First the deck's own: Yuki and Stan order lunch, and Stan explains sprinkles. Then the market: Hana and Youssef at a Friday market, and Hana explains three words Youssef does not know.",
   "ar": "محادثتين. الأولى بتاعة الديك: يوكي وستان بيطلبوا غدا، وستان بيشرح الـ sprinkles. والتانية السوق: هنا ويوسف في سوق الجمعة، وهنا بتشرح تلات كلمات يوسف ما يعرفهمش."
  },
  "lines": [
   {
    "id": "l01",
    "who": "Youssef",
    "text": "What is that? It looks like a kind of bread.",
    "ar": "ده إيه؟ شكله نوع من العيش.",
    "tip": {
     "en": "Two short sentences: the question rises, the second falls.",
     "ar": "جملتين قصيرتين: السؤال يرتفع والتانية تنزل."
    },
    "start": 0.35,
    "end": 4.47
   },
   {
    "id": "l02",
    "who": "Hana",
    "text": "That is a baladi loaf. It is a kind of bread, and it is kind of like a big pancake.",
    "ar": "ده رغيف بلدي. هو نوع من العيش، وشبه البان كيك الكبير.",
    "tip": {
     "en": "a kind of as one word; kind of like as one word.",
     "ar": "a kind of كلمة واحدة، و kind of like كلمة واحدة."
    },
    "start": 4.82,
    "end": 10.98
   },
   {
    "id": "l03",
    "who": "Youssef",
    "text": "And this yellow one?",
    "ar": "والصفرا دي؟",
    "tip": {
     "en": "Short, rising.",
     "ar": "قصير، ويرتفع."
    },
    "start": 11.33,
    "end": 12.97
   },
   {
    "id": "l04",
    "who": "Hana",
    "text": "That is karkadeh. It is a kind of drink. It is kind of like tea, but it is cold and it is red.",
    "ar": "ده كركديه. هو نوع من المشروبات، وشبه الشاي، بس بارد وأحمر.",
    "tip": {
     "en": "Three short sentences: kind of, then like, then two more facts.",
     "ar": "تلات جمل: kind of ثم like ثم معلومتين."
    },
    "start": 13.32,
    "end": 21.88
   },
   {
    "id": "l05",
    "who": "Youssef",
    "text": "I know tea. So you can drink it hot too?",
    "ar": "أنا أعرف الشاي. يعني ممكن تشربها سخنة كمان؟",
    "tip": {
     "en": "can is weak here.",
     "ar": "can ضعيفة هنا."
    },
    "start": 22.23,
    "end": 25.59
   },
   {
    "id": "l06",
    "who": "Hana",
    "text": "Yes, you can. And this is basbousa. It is a kind of dessert, and it is kind of like a cake with syrup.",
    "ar": "أيوه تقدر. ودي بسبوسة. هي نوع من الحلو، وشبه الكيك بالشربات.",
    "tip": {
     "en": "The two phrases again, same shape as before.",
     "ar": "العبارتين تاني بنفس الشكل."
    },
    "start": 25.94,
    "end": 34.62
   },
   {
    "id": "l07",
    "who": "Youssef",
    "text": "A cake with syrup? What is syrup?",
    "ar": "كيك بالشربات؟ والشربات إيه؟",
    "tip": {
     "en": "The question repeats the new word, then asks about it.",
     "ar": "السؤال بيعيد الكلمة الجديدة وبعدها بيسأل عنها."
    },
    "start": 34.97,
    "end": 38.13
   },
   {
    "id": "l08",
    "who": "Hana",
    "text": "It is a kind of sweet sauce. It is kind of like honey, but it is thinner.",
    "ar": "هو نوع من الصوص الحلو، وشبه العسل، بس أخف.",
    "tip": {
     "en": "thinner is the important word at the end.",
     "ar": "thinner هي الكلمة المهمة في الآخر."
    },
    "start": 38.48,
    "end": 44.68
   },
   {
    "id": "l09",
    "who": "Youssef",
    "text": "Okay, I understand now. So if I say \"it is a kind of\", people know what I mean?",
    "ar": "تمام، فهمت. يعني لو قلت it is a kind of، الناس تفهم قصدي؟",
    "tip": {
     "en": "One long question: voice up at the very end.",
     "ar": "سؤال طويل: ارفع صوتك في الآخر خالص."
    }
   },
   {
    "id": "l10",
    "who": "Hana",
    "text": "Yes. Say what kind of thing it is, then say what it is like, and anyone can understand you.",
    "ar": "أيوه. قول الحاجة نوع إيه، وبعدين شبه إيه، وأي حد يفهمك.",
    "tip": {
     "en": "Two steps, both falling: the rule of the lesson.",
     "ar": "خطوتين نازلتين: قاعدة الدرس."
    }
   }
  ],
  "tracks": [
   {
    "id": "deck",
    "label": {
     "en": "The deck's conversation: Yuki and Stan order lunch",
     "ar": "محادثة الديك: يوكي وستان بيطلبوا غدا"
    },
    "audio": "l3s3-yukistan.mp3",
    "lines": [
     {
      "id": "y01",
      "who": "Yuki",
      "text": "This place is new. What are you having?",
      "ar": "المكان ده جديد. هتاخد إيه؟",
      "start": 2.0,
      "end": 4.82
     },
     {
      "id": "y02",
      "who": "Stan",
      "text": "I don't know yet. What did you order?",
      "ar": "لسه مش عارف. انت طلبت إيه؟",
      "start": 5.32,
      "end": 7.39
     },
     {
      "id": "y03",
      "who": "Yuki",
      "text": "The soup and a kimbap. The kimbap is a kind of rice roll, and it is kind of like a sandwich.",
      "ar": "الشوربة وكيمباب. الكيمباب نوع من الرولز بالأرز، وشبه الساندويتش.",
      "start": 7.89,
      "end": 14.66
     },
     {
      "id": "y04",
      "who": "Stan",
      "text": "I want the dessert. It is a crêpe with ice cream and sprinkles.",
      "ar": "أنا عايز الحلو. كريب بالآيس كريم والـ sprinkles.",
      "start": 15.16,
      "end": 19.67
     },
     {
      "id": "y05",
      "who": "Yuki",
      "text": "Sprinkles? What are those?",
      "ar": "sprinkles؟ إيه دي؟",
      "start": 20.17,
      "end": 23.04
     },
     {
      "id": "y06",
      "who": "Stan",
      "text": "They are a kind of candy, very small, and you put them on ice cream.",
      "ar": "دي نوع من البونبون، صغيرة جداً، وبتتحط على الآيس كريم.",
      "start": 23.54,
      "end": 27.58
     },
     {
      "id": "y07",
      "who": "Yuki",
      "text": "So they are kind of like sugar, but in colours.",
      "ar": "يعني شبه السكر، بس بألوان.",
      "start": 28.08,
      "end": 31.64
     },
     {
      "id": "y08",
      "who": "Stan",
      "text": "Exactly. Do you want to try it?",
      "ar": "بالظبط. عايز تجربها؟",
      "start": 32.14,
      "end": 34.4
     }
    ]
   },
   {
    "id": "market",
    "label": {
     "en": "The market conversation: Hana and Youssef",
     "ar": "محادثة السوق: هنا ويوسف"
    },
    "audio": "l3s3-listen.mp3",
    "lines": [
     {
      "id": "l01",
      "who": "Youssef",
      "text": "What is that? It looks like a kind of bread.",
      "ar": "ده إيه؟ شكله نوع من العيش.",
      "tip": {
       "en": "Two short sentences: the question rises, the second falls.",
       "ar": "جملتين قصيرتين: السؤال يرتفع والتانية تنزل."
      },
      "start": 0.35,
      "end": 4.47
     },
     {
      "id": "l02",
      "who": "Hana",
      "text": "That is a baladi loaf. It is a kind of bread, and it is kind of like a big pancake.",
      "ar": "ده رغيف بلدي. هو نوع من العيش، وشبه البان كيك الكبير.",
      "tip": {
       "en": "a kind of as one word; kind of like as one word.",
       "ar": "a kind of كلمة واحدة، و kind of like كلمة واحدة."
      },
      "start": 4.82,
      "end": 10.98
     },
     {
      "id": "l03",
      "who": "Youssef",
      "text": "And this yellow one?",
      "ar": "والصفرا دي؟",
      "tip": {
       "en": "Short, rising.",
       "ar": "قصير، ويرتفع."
      },
      "start": 11.33,
      "end": 12.97
     },
     {
      "id": "l04",
      "who": "Hana",
      "text": "That is karkadeh. It is a kind of drink. It is kind of like tea, but it is cold and it is red.",
      "ar": "ده كركديه. هو نوع من المشروبات، وشبه الشاي، بس بارد وأحمر.",
      "tip": {
       "en": "Three short sentences: kind of, then like, then two more facts.",
       "ar": "تلات جمل: kind of ثم like ثم معلومتين."
      },
      "start": 13.32,
      "end": 21.88
     },
     {
      "id": "l05",
      "who": "Youssef",
      "text": "I know tea. So you can drink it hot too?",
      "ar": "أنا أعرف الشاي. يعني ممكن تشربها سخنة كمان؟",
      "tip": {
       "en": "can is weak here.",
       "ar": "can ضعيفة هنا."
      },
      "start": 22.23,
      "end": 25.59
     },
     {
      "id": "l06",
      "who": "Hana",
      "text": "Yes, you can. And this is basbousa. It is a kind of dessert, and it is kind of like a cake with syrup.",
      "ar": "أيوه تقدر. ودي بسبوسة. هي نوع من الحلو، وشبه الكيك بالشربات.",
      "tip": {
       "en": "The two phrases again, same shape as before.",
       "ar": "العبارتين تاني بنفس الشكل."
      },
      "start": 25.94,
      "end": 34.62
     },
     {
      "id": "l07",
      "who": "Youssef",
      "text": "A cake with syrup? What is syrup?",
      "ar": "كيك بالشربات؟ والشربات إيه؟",
      "tip": {
       "en": "The question repeats the new word, then asks about it.",
       "ar": "السؤال بيعيد الكلمة الجديدة وبعدها بيسأل عنها."
      },
      "start": 34.97,
      "end": 38.13
     },
     {
      "id": "l08",
      "who": "Hana",
      "text": "It is a kind of sweet sauce. It is kind of like honey, but it is thinner.",
      "ar": "هو نوع من الصوص الحلو، وشبه العسل، بس أخف.",
      "tip": {
       "en": "thinner is the important word at the end.",
       "ar": "thinner هي الكلمة المهمة في الآخر."
      },
      "start": 38.48,
      "end": 44.68
     },
     {
      "id": "l09",
      "who": "Youssef",
      "text": "Okay, I understand now. So if I say \"it is a kind of\", people know what I mean?",
      "ar": "تمام، فهمت. يعني لو قلت it is a kind of، الناس تفهم قصدي؟",
      "tip": {
       "en": "One long question: voice up at the very end.",
       "ar": "سؤال طويل: ارفع صوتك في الآخر خالص."
      }
     },
     {
      "id": "l10",
      "who": "Hana",
      "text": "Yes. Say what kind of thing it is, then say what it is like, and anyone can understand you.",
      "ar": "أيوه. قول الحاجة نوع إيه، وبعدين شبه إيه، وأي حد يفهمك.",
      "tip": {
       "en": "Two steps, both falling: the rule of the lesson.",
       "ar": "خطوتين نازلتين: قاعدة الدرس."
      }
     }
    ]
   }
  ]
 },
 "qs": [
  {
   "id": "d1",
   "track": "deck",
   "q": {
    "en": "How many people are there?",
    "ar": "فيه كام واحد؟"
   },
   "o": [
    "Two",
    "Three",
    "Four"
   ],
   "a": 0,
   "why": {
    "en": "Two people speak: Yuki and Stan.",
    "ar": "اتنين بيتكلموا: يوكي وستان."
   }
  },
  {
   "id": "d2",
   "track": "deck",
   "q": {
    "en": "Where are they?",
    "ar": "هما فين؟"
   },
   "o": [
    "At a restaurant",
    "At a food market",
    "At school"
   ],
   "a": 0,
   "why": {
    "en": "Yuki says this place is new and they are ordering food, so they are at a restaurant.",
    "ar": "يوكي بتقول المكان جديد وهما بيطلبوا أكل، يعني في مطعم."
   }
  },
  {
   "id": "d3",
   "track": "deck",
   "q": {
    "en": "What are they doing?",
    "ar": "بيعملوا إيه؟"
   },
   "o": [
    "Ordering food",
    "Cooking dinner",
    "Buying clothes"
   ],
   "a": 0,
   "why": {
    "en": "Yuki asks what Stan is having and Stan asks what Yuki ordered: they are ordering food.",
    "ar": "يوكي بتسأل ستان هتاخد إيه وستان بيسأل يوكي طلبت إيه: هما بيطلبوا أكل."
   }
  },
  {
   "id": "d4",
   "track": "deck",
   "q": {
    "en": "What did Yuki order?",
    "ar": "يوكي طلبت إيه؟"
   },
   "o": [
    "The soup and a kimbap",
    "The crêpe with ice cream",
    "Only a drink"
   ],
   "a": 0,
   "why": {
    "en": "Yuki says: The soup and a kimbap.",
    "ar": "يوكي بتقول: الشوربة وكيمباب."
   }
  },
  {
   "id": "d5",
   "track": "deck",
   "q": {
    "en": "What did Stan order?",
    "ar": "ستان طلب إيه؟"
   },
   "o": [
    "A crêpe with ice cream and sprinkles",
    "The soup and a kimbap",
    "A sandwich"
   ],
   "a": 0,
   "why": {
    "en": "Stan says: I want the dessert. It is a crêpe with ice cream and sprinkles.",
    "ar": "ستان بيقول: أنا عايز الحلو. كريب بالآيس كريم والـ sprinkles."
   }
  },
  {
   "id": "d6",
   "track": "deck",
   "q": {
    "en": "What are sprinkles?",
    "ar": "إيه هي الـ sprinkles؟"
   },
   "o": [
    "A kind of candy you put on ice cream",
    "A kind of soup",
    "A kind of drink"
   ],
   "a": 0,
   "why": {
    "en": "Stan says they are a kind of candy, very small, and you put them on ice cream.",
    "ar": "ستان بيقول دي نوع من البونبون، صغيرة جداً، وبتتحط على الآيس كريم."
   }
  },
  {
   "id": "q1",
   "item": "place",
   "q": {
    "en": "Where are Hana and Youssef?",
    "ar": "هنا ويوسف فين؟"
   },
   "o": [
    "At a food market",
    "In a classroom",
    "At the airport"
   ],
   "a": 0,
   "why": {
    "en": "They are at a Friday market, looking at food.",
    "ar": "هم في سوق الجمعة بيبصوا على أكل."
   },
   "track": "market"
  },
  {
   "id": "q2",
   "item": "words",
   "q": {
    "en": "What is a baladi loaf?",
    "ar": "الرغيف البلدي إيه؟"
   },
   "o": [
    "A kind of bread",
    "A kind of drink",
    "A kind of dessert"
   ],
   "a": 0,
   "why": {
    "en": "Hana says: It is a kind of bread.",
    "ar": "هنا بتقول: It is a kind of bread."
   },
   "track": "market"
  },
  {
   "id": "q3",
   "item": "words",
   "q": {
    "en": "What is karkadeh?",
    "ar": "الكركديه إيه؟"
   },
   "o": [
    "A kind of drink",
    "A kind of bread",
    "A kind of sauce"
   ],
   "a": 0,
   "why": {
    "en": "She says: It is a kind of drink.",
    "ar": "بتقول: It is a kind of drink."
   },
   "track": "market"
  },
  {
   "id": "q4",
   "item": "words",
   "q": {
    "en": "What is basbousa kind of like?",
    "ar": "البسبوسة شبه إيه؟"
   },
   "o": [
    "A cake with syrup",
    "A pancake",
    "Honey"
   ],
   "a": 0,
   "why": {
    "en": "She says: it is kind of like a cake with syrup.",
    "ar": "بتقول: it is kind of like a cake with syrup."
   },
   "track": "market"
  },
  {
   "id": "q5",
   "item": "words",
   "q": {
    "en": "What is syrup?",
    "ar": "الشربات إيه؟"
   },
   "o": [
    "A kind of sweet sauce",
    "A kind of bread",
    "A kind of tea"
   ],
   "a": 0,
   "why": {
    "en": "She says: It is a kind of sweet sauce.",
    "ar": "بتقول: It is a kind of sweet sauce."
   },
   "track": "market"
  },
  {
   "id": "q6",
   "item": "words",
   "q": {
    "en": "What is syrup kind of like?",
    "ar": "الشربات شبه إيه؟"
   },
   "o": [
    "Honey, but thinner",
    "Tea, but cold",
    "A pancake, but bigger"
   ],
   "a": 0,
   "why": {
    "en": "She says: It is kind of like honey, but it is thinner.",
    "ar": "بتقول: It is kind of like honey, but it is thinner."
   },
   "track": "market"
  },
  {
   "id": "q7",
   "item": "meaning",
   "q": {
    "en": "How many words does Hana explain?",
    "ar": "هنا شرحت كام كلمة؟"
   },
   "o": [
    "Three: baladi loaf, karkadeh, basbousa",
    "Two: bread and tea",
    "Four"
   ],
   "a": 0,
   "why": {
    "en": "She explains the loaf, the drink and the dessert; syrup is the fourth word, asked by Youssef.",
    "ar": "شرحت الرغيف والمشروب والحلو، والشربات كلمة رابعة سأل عنها يوسف."
   },
   "track": "market"
  },
  {
   "id": "q8",
   "item": "strategy",
   "q": {
    "en": "What are the two steps in every explanation?",
    "ar": "الخطوتين في كل شرح إيه؟"
   },
   "o": [
    "What kind of thing it is, then what it is like",
    "The price, then the name",
    "The country, then the colour"
   ],
   "a": 0,
   "why": {
    "en": "Hana says it at the end: say what kind of thing it is, then say what it is like.",
    "ar": "هنا بتقولها في الآخر: قول نوعها إيه، وبعدين شبه إيه."
   },
   "track": "market"
  },
  {
   "id": "q9",
   "item": "sound",
   "q": {
    "en": "How does \"a kind of\" sound in fast speech?",
    "ar": "a kind of بتتقال إزاي في الكلام السريع؟"
   },
   "o": [
    "Like one word, with the a almost gone",
    "Like three separate words",
    "Like \"a kind off\""
   ],
   "a": 0,
   "why": {
    "en": "The a disappears into kind: almost /əˈkaɪndə/.",
    "ar": "الألف بتدوب في kind."
   },
   "track": "market"
  },
  {
   "id": "q10",
   "item": "sound",
   "q": {
    "en": "In \"kind of like\", which sound is dropped?",
    "ar": "في kind of like، أنهي صوت بيتشال؟"
   },
   "o": [
    "The f",
    "The k",
    "The l"
   ],
   "a": 0,
   "why": {
    "en": "The f is not said: /ˈkaɪndə laɪk/.",
    "ar": "الـ f مش بيتقال."
   },
   "track": "market"
  },
  {
   "id": "q11",
   "item": "detail",
   "q": {
    "en": "Can you drink karkadeh hot?",
    "ar": "ممكن تشرب الكركديه سخن؟"
   },
   "o": [
    "Yes, you can",
    "No, only cold",
    "Only in the market"
   ],
   "a": 0,
   "why": {
    "en": "Youssef asks and Hana answers: Yes, you can.",
    "ar": "يوسف بيسأل وهنا بترد: Yes, you can."
   },
   "track": "market"
  },
  {
   "id": "q12",
   "item": "detail",
   "q": {
    "en": "What does Youssef understand at the end?",
    "ar": "يوسف فهم إيه في الآخر؟"
   },
   "o": [
    "That saying \"it is a kind of\" makes people understand",
    "That he does not like basbousa",
    "That the market is closed"
   ],
   "a": 0,
   "why": {
    "en": "He asks: so if I say \"it is a kind of\", people know what I mean?",
    "ar": "بيسأل: يعني لو قلت it is a kind of، الناس تفهم قصدي؟"
   },
   "track": "market"
  }
 ]
};
window.READING = {
 pass: 0.6,
 title: { en: 'Words that travelled', ar: 'كلمات سافرت' },
 text: [
 'A hamburger is not an English word. The word is German: it comes from the city of Hamburg in Germany. The food is popular in the United States, and you can find a hamburger in almost every American restaurant, but the word travelled first.',
 'Tortilla is a Spanish word. People eat tortillas all over Mexico and Central America. A tortilla is a kind of bread, and it is kind of like a pancake, so you can put food inside it and make a sandwich. One restaurant has five different tortilla sandwiches on its menu.',
 'Baklava is a Turkish word, but the dessert is popular in both Greece and Turkey. A balalaika is a Russian word: it is a kind of musical instrument, and it is kind of like a guitar. In one restaurant the music on Saturday nights comes from a different country every week.',
 'The same two phrases explain all of them. Kimbap is a kind of snack, and it is from South Korea. A crepe is a kind of dessert, and it is from France. Gazpacho is a kind of soup, and it is from Spain. Lassi is a kind of drink, and it is from India. Say what kind of thing it is, then say what it is like, and the other person understands.'
 ],
 qs: [
 { id: 'r1', q: 'Which language is the word hamburger from?',
 o: ['German', 'English', 'Spanish', 'Turkish'], a: 0,
 why: { en: 'The text says the word is German, and it comes from the city of Hamburg.', ar: 'النص بيقول إن الكلمة ألمانية وجاية من مدينة هامبورج.' } },
 { id: 'r2', q: 'A tortilla is a kind of what?',
 o: ['Bread', 'Dessert', 'Drink', 'Soup'], a: 0,
 why: { en: 'The text says a tortilla is a kind of bread.', ar: 'النص بيقول إن التورتيا نوع من العيش.' } },
 { id: 'r3', q: 'Why can you make a sandwich with a tortilla?',
 o: ['Because it is kind of like a pancake, so you can put food inside it', 'Because it is a kind of dessert', 'Because it is from Spain'], a: 0,
 why: { en: 'It is a kind of bread and kind of like a pancake, so food goes inside it.', ar: 'هي نوع من العيش وشبه البان كيك، فالأكل بيتحط جواها.' } },
 { id: 'r4', q: 'Which two countries is baklava popular in?',
 o: ['Greece and Turkey', 'Mexico and Spain', 'Russia and Germany', 'France and India'], a: 0,
 why: { en: 'The text says baklava is popular in both Greece and Turkey.', ar: 'النص بيقول إن البقلاوة مشهورة في اليونان وتركيا.' } },
 { id: 'r5', q: 'What is a balalaika kind of like?',
 o: ['A guitar', 'A pancake', 'A sandwich', 'A drum'], a: 0,
 why: { en: 'A balalaika is a kind of musical instrument, and it is kind of like a guitar.', ar: 'البلالايكا آلة موسيقية شبه الجيتار.' } },
 { id: 'r6', q: 'Which dish in the text is from Spain?',
 o: ['Gazpacho', 'Kimbap', 'Lassi', 'A crepe'], a: 0,
 why: { en: 'The last paragraph says gazpacho is from Spain.', ar: 'الفقرة الأخيرة بتقول إن الغازباتشو من إسبانيا.' } }
 ],
 personal: {
 q: { en: 'Think of one dish from Egypt. What is it a kind of, and what is it kind of like? Write three or four sentences.', ar: 'فكّر في طبق من مصر. هو نوع من إيه، وشبه إيه؟ اكتب تلات أو أربع جمل.' },
 help: [
 { en: 'Start with: Kushari is a kind of.', ar: 'ابدأ بـ: Kushari is a kind of.' },
 { en: 'Then compare: It is kind of like.', ar: 'وبعدها قارن: It is kind of like.' },
 { en: 'Say where people eat it: You can get it in.', ar: 'وقول فين الناس بتاكله: You can get it in.' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about a dish from your country, for a tourist who has never seen it. Explain it the way Stan explains sprinkles in the listening part: first say what kind of food it is, then say what you put it on.', ar: 'اكتب فقرة من تماني جمل عن طبق من بلدك، لسائح عمره ما شافه. اشرحه زي ما ستان شرح الـ sprinkles في جزء الاستماع: الأول قول هو نوع إيه من الأكل، وبعدين قول بيتحط على إيه.' },
 help: [
 { en: 'Say what kind of food it is first: It is a kind of.', ar: 'قول هو نوع من إيه الأول: It is a kind of.' },
 { en: 'Then say what it is like: It is kind of like.', ar: 'وبعدها قول شبه إيه: It is kind of like.' },
 { en: 'Say what is in it, when people eat it, and where a tourist can find it.', ar: 'قول فيه إيه، والناس بتاكله امتى، والسائح يلاقيه فين.' }
 ],
 starters: ['The dish I want to describe is.', 'It is a kind of.', 'It is kind of like.', 'People eat it in.', 'You can find it in.', 'You can get it at the market near my house.', 'I like it because.'],
 phrases: ['a kind of', 'kind of like', 'You can get it', 'It is from', 'a snack', 'a dessert', 'a soup', 'a drink'],
 model: 'Kushari is a dish from Egypt. It is a kind of main dish, and it is kind of like a bowl of rice with pasta and lentils. There are also chickpeas and fried onions on top. It is not a dessert and it is not a soup. People eat it for lunch, and you can get it in small restaurants in every street in Cairo. It is cheap and very filling. I eat it every Friday with my friends. A tourist should try it on the first day.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 tips: [
 { en: 'Explain the word, do not translate it: say what kind of thing it is, then what it is like.', ar: 'اشرح الكلمة ومتترجمهاش: قول هي نوع إيه، وبعدين شبه إيه.' },
 { en: 'Use a kind of and kind of like in every answer.', ar: 'استخدم a kind of و kind of like في كل إجابة.' },
 { en: 'Speak for the whole twenty seconds. If you stop, give one more example.', ar: 'اتكلم العشرين ثانية كلها. لو وقفت، هات مثال تاني.' }
 ],
 qs: [
 { id: 's1', q: 'What is kushari? Explain it to a tourist who has never seen it.',
 qAr: 'الكشري إيه؟ اشرحه لسائح عمره ما شافه.',
 use: ['It is a kind of.', 'It is kind of like.'],
 model: 'Kushari is a kind of main dish, and it is kind of like a bowl of rice with pasta. It has lentils, chickpeas and fried onions on top. You can get it in every street in Cairo.',
 modelAr: 'الكشري نوع من الطبق الرئيسي، وشبه طبق رز بالمكرونة. فيه عدس وحمص وبصل مقلي فوقه، وتلاقيه في كل شارع في القاهرة.' },
 { id: 's2', q: 'What is a word we use in Arabic that comes from another language? Explain it with a kind of and kind of like.',
 qAr: 'إيه كلمة بنستخدمها في العربي وجاية من لغة تانية؟ اشرحها بـ a kind of و kind of like.',
 use: ['It is a kind of.', 'It is kind of like.', 'The word is from.'],
 model: 'The word sandwich is a kind of food, and it is kind of like bread with something inside. The word comes from an English family name.',
 modelAr: 'كلمة ساندوتش نوع من الأكل، وشبه العيش وفيه حاجة جواه. والكلمة جاية من اسم عيلة إنجليزي.' },
 { id: 's3', q: 'Which of the four words from the recording did you already know: hamburger, tortilla, baklava, balalaika? Which was new?',
 qAr: 'أنهي كلمة من الأربع في التسجيل كنت تعرفها: hamburger و tortilla و baklava و balalaika؟ وأنهي كانت جديدة؟',
 use: ['I already knew.', 'The new word for me was.'],
 model: 'I already knew hamburger and baklava, because we eat baklava here. Tortilla was not new either. Balalaika was the new word for me, and now I know it is kind of like a guitar.',
 modelAr: 'كنت أعرف hamburger و baklava لأننا بناكل بقلاوة هنا. والتورتيا كانت معروفة كمان. البلالايكا كانت الكلمة الجديدة، ودلوقتي عارف إنها شبه الجيتار.' },
 { id: 's4', q: 'Someone asks you "What is halabissa?" Answer with a kind of and kind of like.',
 qAr: 'حد سألك: الحلبيصة إيه؟ جاوب بـ a kind of و kind of like.',
 use: ['It is a kind of.', 'It is kind of like.'],
 model: 'Halabissa is a kind of dessert, and it is kind of like porridge with cinnamon and sugar on top. People drink it in winter.',
 modelAr: 'الحلبيصة نوع من الحلو، وشبه عصيدة بالقرفة والسكر فوقها. والناس بتشربها في الشتا.' },
 { id: 's5', q: 'Which country would you like to try food from, and what would you order first?',
 qAr: 'أنهي بلد تحب تجرب أكلها، وهتطلب إيه أول حاجة؟',
 use: ['I would like to try food from.', 'First I would order.'],
 model: 'I would like to try food from Turkey, because baklava is popular there. First I would order baklava and a Turkish coffee.',
 modelAr: 'أحب أجرب أكل تركيا لأن البقلاوة مشهورة هناك. وأول حاجة هطلبها بقلاوة وقهوة تركي.' },
 { id: 's6', q: 'Ask me two questions about a dish you do not know.',
 qAr: 'اسألني سؤالين عن طبق ما تعرفهوش.',
 use: ['What is.?', 'Is it a kind of.?', 'What is it kind of like?'],
 model: 'What is that dish? Is it a kind of dessert or a kind of snack? What is it kind of like?',
 modelAr: 'الطبق ده إيه؟ هو نوع من الحلو ولا نوع من السناكس؟ وشبه إيه؟' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
/* The lines are the words of the recording, in the order they are spoken.
 The recording has no pauses between some turns, so until a line has its own start and end in the
 file, the model is the device voice and the whole recording plays above. */
window.SHADOW = {
 minTakes: 1,
 audio: 'l3s3-listen.mp3',
 lines: [
 {"id":"s01","slow":"l3s3-s01-slow.wav","who":"Youssef","text":"What is that? It looks like a kind of bread.","ar":"ده إيه؟ شكله نوع من العيش.","tip":{"en":"Two short sentences: the question rises, the second falls.","ar":"جملتين قصيرتين: السؤال يرتفع والتانية تنزل."},"start":0.35,"end":4.47},
 {"id":"s02","slow":"l3s3-s02-slow.wav","who":"Hana","text":"That is a baladi loaf. It is a kind of bread, and it is kind of like a big pancake.","ar":"ده رغيف بلدي. هو نوع من العيش، وشبه البان كيك الكبير.","tip":{"en":"a kind of as one word; kind of like as one word.","ar":"a kind of كلمة واحدة، و kind of like كلمة واحدة."},"start":4.82,"end":10.98},
 {"id":"s03","slow":"l3s3-s03-slow.wav","who":"Youssef","text":"And this yellow one?","ar":"والصفرا دي؟","tip":{"en":"Short, rising.","ar":"قصير، ويرتفع."},"start":11.33,"end":12.97},
 {"id":"s04","slow":"l3s3-s04-slow.wav","who":"Hana","text":"That is karkadeh. It is a kind of drink. It is kind of like tea, but it is cold and it is red.","ar":"ده كركديه. هو نوع من المشروبات، وشبه الشاي، بس بارد وأحمر.","tip":{"en":"Three short sentences: kind of, then like, then two more facts.","ar":"تلات جمل: kind of ثم like ثم معلومتين."},"start":13.32,"end":21.88},
 {"id":"s05","slow":"l3s3-s05-slow.wav","who":"Youssef","text":"I know tea. So you can drink it hot too?","ar":"أنا أعرف الشاي. يعني ممكن تشربها سخنة كمان؟","tip":{"en":"can is weak here.","ar":"can ضعيفة هنا."},"start":22.23,"end":25.59},
 {"id":"s06","slow":"l3s3-s06-slow.wav","who":"Hana","text":"Yes, you can. And this is basbousa. It is a kind of dessert, and it is kind of like a cake with syrup.","ar":"أيوه تقدر. ودي بسبوسة. هي نوع من الحلو، وشبه الكيك بالشربات.","tip":{"en":"The two phrases again, same shape as before.","ar":"العبارتين تاني بنفس الشكل."},"start":25.94,"end":34.62},
 {"id":"s07","slow":"l3s3-s07-slow.wav","who":"Youssef","text":"A cake with syrup? What is syrup?","ar":"كيك بالشربات؟ والشربات إيه؟","tip":{"en":"The question repeats the new word, then asks about it.","ar":"السؤال بيعيد الكلمة الجديدة وبعدها بيسأل عنها."},"start":34.97,"end":38.13},
 {"id":"s08","slow":"l3s3-s08-slow.wav","who":"Hana","text":"It is a kind of sweet sauce. It is kind of like honey, but it is thinner.","ar":"هو نوع من الصوص الحلو، وشبه العسل، بس أخف.","tip":{"en":"thinner is the important word at the end.","ar":"thinner هي الكلمة المهمة في الآخر."},"start":38.48,"end":44.68},
 {"id":"s09","slow":"l3s3-s09-slow.wav","who":"Youssef","text":"Okay, I understand now. So if I say \"it is a kind of\", people know what I mean?","ar":"تمام، فهمت. يعني لو قلت it is a kind of، الناس تفهم قصدي؟","tip":{"en":"One long question: voice up at the very end.","ar":"سؤال طويل: ارفع صوتك في الآخر خالص."}},
 {"id":"s10","slow":"l3s3-s10-slow.wav","who":"Hana","text":"Yes. Say what kind of thing it is, then say what it is like, and anyone can understand you.","ar":"أيوه. قول الحاجة نوع إيه، وبعدين شبه إيه، وأي حد يفهمك.","tip":{"en":"Two steps, both falling: the rule of the lesson.","ar":"خطوتين نازلتين: قاعدة الدرس."}}
 ],
 src: { en: 'Lines from the recording you heard in Listening, in the order they are spoken. The recording has no pause between some turns, so the model for each line is the device voice until the line has its own time in the file.', ar: 'سطور من التسجيل اللي سمعته في الاستماع، بالترتيب. التسجيل مفيهوش وقفة بين بعض الأدوار، فالموديل لكل سطر بصوت الجهاز لحد ما يكون للسطر وقته في الملف.' }
};

/* ---------- 8. PREPARATION FOR SESSION 4 ---------- */
/* Session 4 is "Last night": six people talking about last night, and the simple past.
 The words and the grammar here are from the Session 4 session. The video for Session 4 is not built yet,
 so there are no video questions and no video step in this preparation. */
window.PREP = {
 "next": 4,
 "vocab": [
  {
   "en": "an island",
   "ar": "جزيرة",
   "pct": 100,
   "ex": "In South Korea, visit an island.",
   "src": "next"
  },
  {
   "en": "a ferry",
   "ar": "معدية",
   "pct": 90,
   "ex": "In New York, take pictures from a ferry.",
   "src": "next"
  },
  {
   "en": "a castle",
   "ar": "قلعة",
   "pct": 80,
   "ex": "In Germany, visit an old castle.",
   "src": "next"
  },
  {
   "en": "a statue",
   "ar": "تمثال",
   "pct": 70,
   "ex": "See a statue of a famous writer in Paris.",
   "src": "next"
  },
  {
   "en": "a beach",
   "ar": "شاطئ",
   "pct": 60,
   "ex": "In Rio de Janeiro, spend a day at the beach.",
   "src": "next"
  },
  {
   "en": "the pyramids",
   "ar": "الأهرامات",
   "pct": 50,
   "ex": "In Egypt, walk around the pyramids.",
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
   "q": "Which word means \"جزيرة\"?",
   "o": [
    "a ferry",
    "a statue",
    "a castle",
    "an island"
   ],
   "a": 3,
   "why": {
    "en": "an island means جزيرة.",
    "ar": "an island معناها جزيرة."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"معدية\"?",
   "o": [
    "a castle",
    "a ferry",
    "an island",
    "a statue"
   ],
   "a": 1,
   "why": {
    "en": "a ferry means معدية.",
    "ar": "a ferry معناها معدية."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"قلعة\"?",
   "o": [
    "a statue",
    "a castle",
    "an island",
    "a ferry"
   ],
   "a": 1,
   "why": {
    "en": "a castle means قلعة.",
    "ar": "a castle معناها قلعة."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"تمثال\"?",
   "o": [
    "a castle",
    "a ferry",
    "a statue",
    "an island"
   ],
   "a": 2,
   "why": {
    "en": "a statue means تمثال.",
    "ar": "a statue معناها تمثال."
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
   "who": "Amir",
   "text": "Look, a castle on the island.",
   "ar": "بص، قلعة على الجزيرة.",
   "audio": "prep-l3s3-s01.mp3"
  },
  {
   "who": "Hoda",
   "text": "We can take a ferry and see the statue.",
   "ar": "نقدر ناخد معدية ونشوف التمثال.",
   "audio": "prep-l3s3-s02.mp3"
  },
  {
   "who": "Amir",
   "text": "The beach is near the pyramids.",
   "ar": "الشط قريب من الأهرامات.",
   "audio": "prep-l3s3-s03.mp3"
  },
  {
   "who": "Hoda",
   "text": "Let's go tomorrow.",
   "ar": "يلا نروح بكرة.",
   "audio": "prep-l3s3-s04.mp3"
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
   "en": "2 people speak: Amir and Hoda.",
   "ar": "2 أشخاص بيتكلموا: Amir و Hoda."
  }
 },
 "marks": [
  "an island",
  "a ferry",
  "a castle",
  "a statue",
  "a beach",
  "the pyramids"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Amir",
    "Hoda",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Amir speaks first.",
    "ar": "Amir هو أول من يتكلم."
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
    "en": "Two people speak: Amir and Hoda.",
    "ar": "شخصان يتكلمان: Amir وHoda."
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
  "file": "l3s3-prep-v2.mp4",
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
    "en": "L3S2, L3S1",
    "ar": "جلسات فاتت"
   },
   "items": [
    {
     "id": "l3s2-l3s1-l2s7-g1",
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
     "id": "l3s2-l3s1-l2s7-g2",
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
     "id": "l3s2-l3s1-l2s7-g3",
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
     "id": "l3s1-l2s7-g1",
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
    }
   ]
  },
  "d3": {
   "from": {
    "en": "L2S7, L2S6",
    "ar": "جلسات أقدم"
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
    }
   ]
  },
  "d6": {
   "from": {
    "en": "L2S5, L2S4",
    "ar": "مستويات أقدم"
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
    }
   ]
  }
 }
};
