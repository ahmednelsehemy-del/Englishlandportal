/* EB1, Session 2. The content file for one session, fetched when a student opens it.
 Its own session from the EB1 folder: Lesson 1 Greetings and classroom language, and the six
 pre-session sentences from EB1-PreSession2.
 Arabic does more of the work than in Level 2: every instruction, every meaning and every
 pronunciation help is in Arabic first, because these students cannot read an English instruction yet.
 src: "session" = taken from the EB1 Session 2 session
 "auth" = written for this session, in the same shape */
window.SESSION_KEY = 'eb1s2';
window.SESSION_LEVEL = 1;
window.SESSION_N = 2;
window.COURSE = 'EB1';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep', 'story'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'how', type: 'how', src: 'auth',
 title: { en: 'How this session works', ar: 'كيف تعمل هذه الجلسة' },
 facts: [
 { k: { en: 'Your level', ar: 'مستواك' }, v: { en: 'A1, the first step', ar: 'A1، أول خطوة' } },
 { k: { en: 'This session', ar: 'هذه الجلسة' }, v: { en: 'Greetings, and the language you need in class', ar: 'التحيات، واللغة التي تحتاجها في الفصل' } },
 { k: { en: 'The words', ar: 'الكلمات' }, v: { en: 'Hello and goodbye at the right time, and six sentences you will say in class', ar: 'التحية والوداع في وقتهما، وست جمل ستقولها في الفصل' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Do every part in order. Say every English sentence out loud.', ar: 'أنجز كل جزء بالترتيب. قُل كل جملة إنجليزية بصوت عالٍ.' } },
 { k: { en: 'The order', ar: 'الترتيب' }, v: { en: 'Lecture, grammar, words, listening, reading, writing, speaking, shadowing, preparation, then the story', ar: 'الشرح، ثم القواعد، ثم الكلمات، ثم الاستماع، ثم القراءة، ثم الكتابة، ثم التحدث، ثم التقليد، ثم التحضير، ثم القصة' } }
 ],
 rulesTitle: { en: 'Three things to remember', ar: 'ثلاثة أشياء تذكّرها' },
 rules: [
 { en: 'You do not need to understand every word. Understand the sentence.', ar: 'لست مضطراً لفهم كل كلمة. افهم الجملة.' },
 { en: 'Every answer shows the reason after you choose, in Arabic.', ar: 'كل إجابة تُظهر السبب بعد اختيارك، بالعربية.' },
 { en: 'Nothing here is timed. Take the time you need.', ar: 'لا شيء هنا محدد بوقت. خُذ وقتك.' }
 ] },

 { id: 'game', type: 'pics', src: 'session',
 title: { en: 'Picture game: what is this?', ar: 'لعبة الصور: ما هذا؟' },
 lead: { en: 'Ten pictures. Say the English word before you read it. Then check under the picture.', ar: 'عشر صور قُل الكلمة بالإنجليزية قبل أن تقرأها، ثم تحقق تحت الصورة.' },
 figs: [
 { img: 'eb1s1-game-car.jpg', cap: { en: 'A car', ar: 'سيارة' },
 words: [
 { en: 'A car', pron: 'كار', ar: 'سيارة', ok: true },
 { en: 'a bus', pron: 'باص', ar: 'أتوبيس' },
 { en: 'a bike', pron: 'بايك', ar: 'دراجة' },
 { en: 'a train', pron: 'ترين', ar: 'قطار' },
 { en: 'a plane', pron: 'بلين', ar: 'طائرة' }
 ]
 },
 { img: 'eb1s1-game-dog.jpg', cap: { en: 'A dog', ar: 'كلب' },
 words: [
 { en: 'A dog', pron: 'دوج', ar: 'كلب', ok: true },
 { en: 'a cat', pron: 'كات', ar: 'قطة' },
 { en: 'a bird', pron: 'بيرد', ar: 'عصفور' },
 { en: 'a cow', pron: 'كاو', ar: 'بقرة' },
 { en: 'a horse', pron: 'هورس', ar: 'حصان' }
 ]
 },
 { img: 'eb1s1-game-snake.jpg', cap: { en: 'A snake', ar: 'ثعبان' },
 words: [
 { en: 'A snake', pron: 'سنيك', ar: 'ثعبان', ok: true },
 { en: 'a fish', pron: 'فيش', ar: 'سمكة' },
 { en: 'a frog', pron: 'فروج', ar: 'ضفدع' },
 { en: 'a mouse', pron: 'ماوس', ar: 'فأر' },
 { en: 'a bird', pron: 'بيرد', ar: 'عصفور' }
 ]
 },
 { img: 'eb1s1-game-oldman.jpg', cap: { en: 'An old man', ar: 'رجل عجوز' },
 words: [
 { en: 'An old man', pron: 'أولد مان', ar: 'رجل عجوز', ok: true },
 { en: 'a boy', pron: 'بوي', ar: 'ولد' },
 { en: 'a girl', pron: 'جيرل', ar: 'بنت' },
 { en: 'a baby', pron: 'بيبي', ar: 'رضيع' },
 { en: 'a young man', pron: 'يونج مان', ar: 'شاب' }
 ]
 },
 { img: 'eb1s1-game-hospital.jpg', cap: { en: 'A hospital', ar: 'مستشفى' },
 words: [
 { en: 'A hospital', pron: 'هوسبيتل', ar: 'مستشفى', ok: true },
 { en: 'a school', pron: 'سكول', ar: 'مدرسة' },
 { en: 'a shop', pron: 'شوب', ar: 'دكان' },
 { en: 'a house', pron: 'هاوس', ar: 'بيت' },
 { en: 'a hotel', pron: 'هوتيل', ar: 'فندق' }
 ]
 },
 { img: 'eb1s1-game-food.jpg', cap: { en: 'Pasta', ar: 'مكرونة' },
 words: [
 { en: 'Pasta', pron: 'باستا', ar: 'مكرونة', ok: true },
 { en: 'bread', pron: 'بريد', ar: 'خبز' },
 { en: 'rice', pron: 'رايس', ar: 'أرز' },
 { en: 'milk', pron: 'ميلك', ar: 'لبن' },
 { en: 'an egg', pron: 'إج', ar: 'بيضة' }
 ]
 },
 { img: 'eb1s1-game-Sheep.jpg', cap: { en: 'Sheep', ar: 'خراف' },
 words: [
 { en: 'Sheep', pron: 'شيب', ar: 'خراف', ok: true },
 { en: 'a goat', pron: 'جوت', ar: 'معزة' },
 { en: 'a horse', pron: 'هورس', ar: 'حصان' },
 { en: 'a duck', pron: 'داك', ar: 'بطة' },
 { en: 'a cow', pron: 'كاو', ar: 'بقرة' }
 ]
 },
 { img: 'eb1s1-game-Children.jpg', cap: { en: 'Children', ar: 'أطفال' },
 words: [
 { en: 'Children', pron: 'تشيلدرن', ar: 'أطفال', ok: true },
 { en: 'A man', pron: 'مان', ar: 'رجل' },
 { en: 'women', pron: 'ويمن', ar: 'نساء' },
 { en: 'babies', pron: 'بيبيز', ar: 'رُضّع' },
 { en: 'teachers', pron: 'تيتشرز', ar: 'مدرسون' }
 ]
 },
 { img: 'eb1s1-game-player.jpg', cap: { en: 'A football player', ar: 'لاعب كرة قدم' },
 words: [
 { en: 'A football player', pron: 'فوتبول بلاير', ar: 'لاعب كرة قدم', ok: true },
 { en: 'a teacher', pron: 'تيتشر', ar: 'مدرس' },
 { en: 'a doctor', pron: 'دكتور', ar: 'طبيب' },
 { en: 'a driver', pron: 'درايفر', ar: 'سائق' },
 { en: 'a farmer', pron: 'فارمر', ar: 'فلاح' }
 ]
 },
 { img: 'eb1s1-game-man.jpg', cap: { en: 'A man', ar: 'رجل' },
 words: [
 { en: 'A man', pron: 'مان', ar: 'رجل', ok: true },
 { en: 'a woman', pron: 'وومان', ar: 'امرأة' },
 { en: 'a boy', pron: 'بوي', ar: 'ولد' },
 { en: 'a girl', pron: 'جيرل', ar: 'بنت' },
 { en: 'a baby', pron: 'بيبي', ar: 'رضيع' }
 ]
 },
 ] },

 { id: 'p2a', type: 'clip', src: 'session',
 title: { en: 'Listen: the conversation', ar: 'استمع: محادثة' },
 lead: { en: 'The recording. Two pairs meet: Matt and Sarah, then Rob and Sandra.', ar: 'التسجيل لمحادثة. زوجان يتقابلان: مات وسارة، ثم روب وساندرا.' },
 audio: 'eb1s1-listen.mp3',
 lines: [
 { en: 'Good morning, Sarah. How are you?', ar: 'صباح الخير يا سارة. كيف حالك؟' },
 { en: 'Good. How are you, Matt?', ar: 'بخير. وكيف حالك يا مات؟' },
 { en: 'I am fine, thanks.', ar: 'أنا بخير، شكراً.' },
 { en: 'Hello. I am Rob Jones.', ar: 'مرحباً. أنا روب جونز.' },
 { en: 'Hi, I am Sandra Davis.', ar: 'أهلاً، أنا ساندرا ديفيس.' },
 { en: 'Nice to meet you.', ar: 'تشرّفت بمعرفتك.' }
 ] },

 { id: 'p3a', type: 'clip', src: 'session',
 title: { en: 'Listen: hello or goodbye?', ar: 'استمع: تحية أم وداع؟' },
 lead: { en: 'Listen and decide: is each person saying hello, or saying goodbye?', ar: 'من النص. استمع وقرّر: هل يقول الشخص تحية أم وداعاً؟' },
 audio: 'eb1s1-listen2.mp3',
 lines: [
 { en: 'Good night.', ar: 'تصبح على خير. (وداع قبل النوم)' },
 { en: 'Good night.', ar: 'تصبح على خير. (الرد)' },
 { en: 'Have a good evening.', ar: 'أتمنى لك مساءً سعيداً. (وداع)' },
 { en: 'Thank you. You too.', ar: 'شكراً. وأنت أيضاً. (رد)' },
 { en: 'Bye. See you tomorrow.', ar: 'سلام. أراك غداً. (وداع)' },
 { en: 'Bye. See you.', ar: 'سلام. أراك. (وداع)' }
 ] },

 { id: 'p3b', type: 'clip', src: 'session',
 title: { en: 'Listen: six short conversations', ar: 'استمع: ست محادثات قصيرة' },
 lead: { en: 'Each conversation has a first line and the right answer. Listen and check.', ar: 'من النص. كل محادثة فيها سطر أول وردّ صحيح. استمع وتحقق.' },
 audio: 'eb1s1-listen3.mp3',
 lines: [
 { en: 'Goodbye. — Have a nice evening. — Thank you. You too.', ar: 'إلى اللقاء. — أتمنى لك مساءً جميلاً. — شكراً. وأنت أيضاً.' },
 { en: 'Hey Oscar, how are you? — Good, thanks.', ar: 'أهلاً أوسكار، كيف حالك؟ — بخير، شكراً.' },
 { en: 'See you later. — Okay. Have a good day.', ar: 'أراك لاحقاً. — حسناً. أتمنى لك يوماً سعيداً.' },
 { en: 'Hello, I am Emma. — Nice to meet you.', ar: 'مرحباً، أنا إيما. — تشرّفت بمعرفتك.' },
 { en: 'Good morning. — Hi. How are you?', ar: 'صباح الخير. — أهلاً. كيف حالك؟' },
 { en: 'Good night. Have a good weekend. — Bye. See you next week.', ar: 'تصبح على خير. أتمنى لك عطلة سعيدة. — سلام. أراك الأسبوع القادم.' }
 ] },

 { id: 'classlang', type: 'phrases', src: 'session',
 title: { en: 'The language you need in class', ar: 'اللغة التي تحتاجها في الفصل' },
 lead: { en: 'Six lines that save you when you do not understand. Tap each one to hear it.', ar: 'ست جمل تنقذك عندما لا تفهم. المس كل واحدة لتسمعها.' },
 items: [
 { en: 'Can you repeat that, please?', ar: 'ممكن تعيد، من فضلك؟' },
 { en: 'How do you say this in English?', ar: 'كيف تقول هذا بالإنجليزية؟' },
 { en: 'I do not understand.', ar: 'أنا لا أفهم.' },
 { en: 'Sorry, I am late.', ar: 'آسف، أنا متأخر.' },
 { en: 'Open the reading, please.', ar: 'افتح النص، من فضلك.' },
 { en: 'Work in pairs.', ar: 'اعملوا في أزواج.' }
 ] },

 { id: 'greet', type: 'phrases', src: 'session',
 title: { en: 'Greetings to say hello', ar: 'تحيات تقولها للترحيب' },
 lead: { en: 'Choose the greeting that fits the time of day. Tap each line to hear it.', ar: 'اختر التحية التي تناسب وقت اليوم. المس كل سطر لتسمعه.' },
 items: [
 { en: 'Hello.', ar: 'مرحباً. (في أي وقت)' },
 { en: 'Hi.', ar: 'أهلاً. (بين الأصدقاء)' },
 { en: 'Hey.', ar: 'أهلاً. (بين الأصدقاء، أقل رسمية)' },
 { en: 'Good morning.', ar: 'صباح الخير. (قبل الظهر)' },
 { en: 'Good afternoon.', ar: 'مساء الخير. (بعد الظهر)' },
 { en: 'Good evening.', ar: 'مساء الخير. (بعد المغرب)' },
 { en: 'Welcome.', ar: 'أهلاً بك.' }
 ] },

 { id: 'bye', type: 'phrases', src: 'session',
 title: { en: 'Greetings to say goodbye', ar: 'تحيات تقولها للوداع' },
 lead: { en: 'Every one of these means you are leaving. The difference is when you will meet again.', ar: 'كل واحدة من هذه معناها أنك ماشٍ. الفرق في موعد اللقاء القادم.' },
 items: [
 { en: 'Goodbye.', ar: 'إلى اللقاء.' },
 { en: 'Bye.', ar: 'سلام.' },
 { en: 'See you.', ar: 'أراك.' },
 { en: 'See you later.', ar: 'أراك لاحقاً.' },
 { en: 'See you tomorrow.', ar: 'أراك غداً.' },
 { en: 'Catch you later.', ar: 'أشوفك بعدين.' },
 { en: 'Good night.', ar: 'تصبح على خير. (قبل النوم)' },
 { en: 'Have a good day.', ar: 'أتمنى لك يوماً سعيداً.' }
 ] },

 { id: 'qa', type: 'grammar', src: 'session',
 title: { en: 'The three questions you will hear today', ar: 'الأسئلة الثلاثة التي ستسمعها اليوم' },
 lead: { en: 'A question, then the answer. Read each pair out loud twice.', ar: 'سؤال، ثم الجواب. اقرأ كل زوج بصوت عالٍ مرتين.' },
 rows: [
 { q: 'How are you?', a: 'I am fine, thanks. And you?' },
 { q: 'What is your name?', a: 'My name is Sara.' },
 { q: 'Nice to meet you.', a: 'Nice to meet you too.' },
 { q: 'Can you repeat that, please?', a: 'Yes, of course.' }
 ],
 rules: [
 { en: 'How are you? takes I am fine, thanks. And you? — the And you? sends the question back.', ar: 'How are you؟ يُجاب عنها I am fine, thanks. And you؟ و And you؟ ترد السؤال.' },
 { en: 'Nice to meet you takes Nice to meet you too, never Me too.', ar: 'Nice to meet you يُجاب عنها Nice to meet you too، وليس Me too.' },
 { en: 'When you ask, the voice rises at the end.', ar: 'عندما تسأل، يرتفع الصوت في النهاية.' }
 ] },

 { id: 'six', type: 'phrases', src: 'session',
 title: { en: 'The six sentences for today', ar: 'الجمل الست لهذا اليوم' },
 lead: { en: 'These six come from the pre-session page. Say each one three times.', ar: 'هذه الست من جزء التحضير. قُل كل واحدة ثلاث مرات.' },
 items: [
 { en: 'Good morning! How are you?', ar: 'صباح الخير! كيف حالك؟' },
 { en: 'I am fine, thanks. And you?', ar: 'أنا بخير، شكراً. وأنت؟' },
 { en: 'Nice to meet you!', ar: 'تشرّفت بمعرفتك!' },
 { en: 'Nice to meet you too.', ar: 'وأنا أيضاً تشرّفت بمعرفتك.' },
 { en: 'Can you repeat that, please?', ar: 'ممكن تعيد، من فضلك؟' },
 { en: 'See you tomorrow!', ar: 'أراك غداً!' }
 ] },

 {
 "id": "picturegame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: what is this? (the ten pictures)",
 "ar": "لعبة: ما هذا؟ (عشر صور من الجلسة)"
 },
 "lead": {
 "en": "The opening game. This session shows a picture and the fastest student says the word. Here you see the picture and choose the word, and the card keeps the score.",
 "ar": "لعبة بداية الجلسة، بتتلعب هنا. الجلسة بيوري صورة وأسرع طالب يقول الكلمة. هنا بتشوف صورة الجلسة نفسها وتختار الكلمة، والكارت بيحسب النتيجة."
 },
 "rules": {
 "en": "Ten pictures. Choose the word for each picture, then check. One point for each right answer.",
 "ar": "عشر صور. اختار الكلمة لكل صورة، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "What is this?",
 "img": "eb1s1-game-car.jpg",
 "o": [
 "A car",
 "a bus",
 "a bike",
 "a train",
 "a plane"
 ],
 "a": 0,
 "why": {
 "en": "It is a car.",
 "ar": "الصورة فيها سيارة."
 }
 },
 {
 "q": "What is this?",
 "img": "eb1s1-game-dog.jpg",
 "o": [
 "a cat",
 "A dog",
 "a bird",
 "a cow",
 "a horse"
 ],
 "a": 1,
 "why": {
 "en": "It is a dog.",
 "ar": "الصورة فيها كلب."
 }
 },
 {
 "q": "What is this?",
 "img": "eb1s1-game-snake.jpg",
 "o": [
 "a fish",
 "a frog",
 "A snake",
 "a mouse",
 "a bird"
 ],
 "a": 2,
 "why": {
 "en": "It is a snake.",
 "ar": "الصورة فيها ثعبان."
 }
 },
 {
 "q": "What is this?",
 "img": "eb1s1-game-oldman.jpg",
 "o": [
 "a boy",
 "a girl",
 "a baby",
 "An old man",
 "a young man"
 ],
 "a": 3,
 "why": {
 "en": "It is an old man.",
 "ar": "الصورة فيها رجل عجوز."
 }
 },
 {
 "q": "What is this?",
 "img": "eb1s1-game-hospital.jpg",
 "o": [
 "a school",
 "a shop",
 "a house",
 "a hotel",
 "A hospital"
 ],
 "a": 4,
 "why": {
 "en": "It is a hospital.",
 "ar": "الصورة فيها مستشفى."
 }
 },
 {
 "q": "What is this?",
 "img": "eb1s1-game-food.jpg",
 "o": [
 "Pasta",
 "bread",
 "rice",
 "milk",
 "an egg"
 ],
 "a": 0,
 "why": {
 "en": "It is pasta.",
 "ar": "الصورة فيها مكرونة."
 }
 },
 {
 "q": "What is this?",
 "img": "eb1s1-game-Sheep.jpg",
 "o": [
 "a goat",
 "Sheep",
 "a horse",
 "a duck",
 "a cow"
 ],
 "a": 1,
 "why": {
 "en": "It is sheep.",
 "ar": "الصورة فيها خراف."
 }
 },
 {
 "q": "What is this?",
 "img": "eb1s1-game-Children.jpg",
 "o": [
 "A man",
 "women",
 "Children",
 "babies",
 "teachers"
 ],
 "a": 2,
 "why": {
 "en": "It is children.",
 "ar": "الصورة فيها أطفال."
 }
 },
 {
 "q": "What is this?",
 "img": "eb1s1-game-player.jpg",
 "o": [
 "a teacher",
 "a doctor",
 "a driver",
 "A football player",
 "a farmer"
 ],
 "a": 3,
 "why": {
 "en": "It is a football player.",
 "ar": "الصورة فيها لاعب كرة قدم."
 }
 },
 {
 "q": "What is this?",
 "img": "eb1s1-game-man.jpg",
 "o": [
 "a woman",
 "a boy",
 "a girl",
 "a baby",
 "A man"
 ],
 "a": 4,
 "why": {
 "en": "It is a man.",
 "ar": "الصورة فيها رجل."
 }
 }
 ]
 },
 {
 "id": "greetrp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: greetings, hello and goodbye",
 "ar": "تمثيل: التحيات، مرحبا ووداعا"
 },
 "lead": {
 "en": "The greetings practice as the conversation it is. One of you greets and asks, the other answers, then swap. The lines are the greetings.",
 "ar": "تمرين التحيات بيتعمل هنا كمحادثة. واحد يسلّم ويسأل، والتاني يجاوب، وبعدين اتبادلوا. الجمل هي تحيات الجلسة نفسها."
 },
 "rules": {
 "en": "English only. Say every line out loud. Tick each step when you have done it, then swap roles and do it again.",
 "ar": "إنجليزي بس. قُل كل جملة بصوت عالٍ. علّم على كل خطوة بعد ما تعملها، وبعدين اتبادلوا الأدوار واعملوها تاني."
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
 "role": "A: you say hello",
 "brief": "You start the conversation.",
 "tasks": [
 "Say: Good morning!",
 "Ask: How are you?",
 "Say: Nice to meet you.",
 "Ask: What is your name?",
 "Say: See you tomorrow."
 ],
 "phrases": [
 "Good morning!",
 "How are you?",
 "Nice to meet you."
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer, then ask back.",
 "tasks": [
 "Answer: Good morning!",
 "Answer: I'm fine, thank you. And you?",
 "Answer: Nice to meet you too.",
 "Answer: My name is.",
 "Say: Goodbye. Have a good day!"
 ],
 "phrases": [
 "I'm fine, thank you.",
 "Nice to meet you too.",
 "Have a good day!"
 ]
 }
 ]
 },

 { id: 'today', type: 'how', src: 'auth',
 title: { en: 'What you will do today', ar: 'ما ستفعله اليوم' },
 facts: [
 { k: { en: 'First', ar: 'أولاً' }, v: { en: 'Read the greetings and the class language, and say every line out loud.', ar: 'اقرأ التحيات ولغة الفصل، وقُل كل سطر بصوت عالٍ.' } },
 { k: { en: 'Then', ar: 'ثم' }, v: { en: 'Eight grammar questions and eight word questions, with the reason after each answer.', ar: 'ثمانية أسئلة قواعد وثمانية أسئلة كلمات، مع السبب بعد كل إجابة.' } },
 { k: { en: 'After that', ar: 'بعد ذلك' }, v: { en: 'A new conversation at the classroom door, then a short text about a first day at school.', ar: 'محادثة جديدة عند باب الفصل، ثم نص قصير عن أول يوم في مدرسة.' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Five sentences of writing, five spoken answers, eight shadowing lines, the preparation, then the story.', ar: 'خمس جمل كتابة، وخمس إجابات منطوقة، وثمانية أسطر تقليد، ثم التحضير، ثم القصة.' } }
 ],
 rulesTitle: { en: 'Before you start', ar: 'قبل أن تبدأ' },
 rules: [
 { en: 'Read the Arabic first, then the English.', ar: 'اقرأ العربية أولاً، ثم الإنجليزية.' },
 { en: 'If an answer is wrong, read the reason, then try the next one.', ar: 'إذا كانت الإجابة خطأ، اقرأ السبب، ثم تابع.' },
 { en: 'The story is the last part. It waits for you.', ar: 'القصة هي الجزء الأخير. إنها تنتظرك.' }
 ] }
];

/* ---------- 2. PRACTICE: eight grammar questions and eight word questions ---------- */
window.PRACTICE = {
 pass: 0.7,
 draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 vIntro: { en: 'Word questions', ar: 'أسئلة الكلمات' },
 gBody: { en: 'Every question here tests grammar only: am, is and are, the order of the words in a question, and the short answer. One short line each. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس القواعد فقط: am وis وare وترتيب الكلمات في السؤال والإجابة القصيرة. كل سؤال سطر قصير، وتظهر الإجابات والأسباب بعد الإرسال.' },
 vBody: { en: 'Every question here tests words only: the greetings, the classroom language, and the six sentences from the pre-session page. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس الكلمات فقط: التحيات ولغة الفصل والجمل الست من جزء التحضير. تظهر الإجابات والأسباب بعد الإرسال.' },
 items: [
 { id: 'g1', kind: 'mc', ctx: { en: 'In the morning', ar: 'في الصباح' }, q: '___ morning, teacher.', o: ['Good', 'Well', 'Fine', 'Nice'], a: 0,
 why: { en: 'The fixed greeting is Good morning.', ar: 'التحية الثابتة هي Good morning.' } },
 { id: 'g2', kind: 'mc', ctx: { en: 'Yourself', ar: 'نفسك' }, q: 'I ___ fine, thanks.', o: ['am', 'is', 'are', 'be'], a: 0,
 why: { en: 'I takes am.', ar: 'I تأخذ am.' } },
 { id: 'g3', kind: 'mc', ctx: { en: 'A question', ar: 'سؤال' }, q: 'How ___ you?', o: ['are', 'am', 'is', 'do'], a: 0,
 why: { en: 'How are you? — you takes are.', ar: 'How are you؟ — you تأخذ are.' } },
 { id: 'g4', kind: 'mc', ctx: { en: 'Your friend', ar: 'صديقك' }, q: 'You ___ my friend.', o: ['are', 'am', 'is', 'be'], a: 0,
 why: { en: 'you takes are.', ar: 'you تأخذ are.' } },
 { id: 'g5', kind: 'mc', ctx: { en: 'A boy', ar: 'ولد' }, q: 'He ___ a new student.', o: ['is', 'am', 'are', 'be'], a: 0,
 why: { en: 'he takes is.', ar: 'he تأخذ is.' } },
 { id: 'g6', kind: 'mc', ctx: { en: 'Asking politely', ar: 'الطلب بأدب' }, q: 'Can you ___ that, please?', o: ['repeat', 'repeats', 'repeating', 'to repeat'], a: 0,
 why: { en: 'After can the verb has no ending: can you repeat.', ar: 'بعد can يأتي الفعل بلا إضافة: can you repeat.' } },
 { id: 'g7', kind: 'mc', ctx: { en: 'A short answer', ar: 'إجابة قصيرة' }, q: 'Are you a student? — Yes, I ___.', o: ['am', 'is', 'are', 'do'], a: 0,
 why: { en: 'The short answer repeats the verb of the question: Yes, I am.', ar: 'الإجابة القصيرة تعيد فعل السؤال: Yes, I am.' } },
 { id: 'g8', kind: 'mc', ctx: { en: 'Two people', ar: 'شخصان' }, q: 'We ___ in the same class.', o: ['are', 'am', 'is', 'be'], a: 0,
 why: { en: 'we takes are.', ar: 'we تأخذ are.' } },

 { id: 'v1', kind: 'mc', ctx: { en: 'At nine in the morning', ar: 'في التاسعة صباحاً' }, q: 'Which greeting do you say at nine in the morning?', o: ['Good morning', 'Good night', 'Good evening', 'Goodbye'], a: 0,
 why: { en: 'Morning is before twelve. Good morning.', ar: 'الصباح قبل الثانية عشرة، فنقول Good morning.' } },
 { id: 'v2', kind: 'mc', ctx: { en: 'Before you sleep', ar: 'قبل النوم' }, q: 'Which one do you say when you go to bed?', o: ['Good night', 'Good morning', 'Hello', 'Nice to meet you'], a: 0,
 why: { en: 'Good night is for the end of the day.', ar: 'Good night تُقال في نهاية اليوم.' } },
 { id: 'v3', kind: 'mc', ctx: { en: 'You did not understand', ar: 'لم تفهم' }, q: 'Your teacher speaks fast. What do you say?', o: ['Can you repeat that, please?', 'Goodbye.', 'My name is Sara.', 'See you tomorrow.'], a: 0,
 why: { en: 'Can you repeat that, please? asks for the same words again.', ar: 'Can you repeat that, please؟ تطلب إعادة الكلام.' } },
 { id: 'v4', kind: 'mc', ctx: { en: 'You meet someone for the first time', ar: 'تقابل شخصاً أول مرة' }, q: 'What do you say?', o: ['Nice to meet you.', 'Good night.', 'Sorry, I am late.', 'Open the reading.'], a: 0,
 why: { en: 'Nice to meet you is for the first time.', ar: 'Nice to meet you تُقال في أول لقاء.' } },
 { id: 'v5', kind: 'mc', ctx: { en: 'The answer to Nice to meet you', ar: 'الرد على Nice to meet you' }, q: 'Which answer is right?', o: ['Nice to meet you too.', 'Me too.', 'Yes, I am.', 'Thank you.'], a: 0,
 why: { en: 'The full answer is Nice to meet you too.', ar: 'الرد الكامل هو Nice to meet you too.' } },
 { id: 'v6', kind: 'mc', ctx: { en: 'Afternoon', ar: 'بعد الظهر' }, q: 'Which greeting fits two in the afternoon?', o: ['Good afternoon', 'Good morning', 'Good night', 'See you'], a: 0,
 why: { en: 'After twelve and before evening it is Good afternoon.', ar: 'بعد الثانية عشرة وقبل المساء نقول Good afternoon.' } },
 { id: 'v7', kind: 'mc', ctx: { en: 'You are leaving', ar: 'أنت ماشٍ' }, q: 'Which one means goodbye?', o: ['See you later', 'Good morning', 'Welcome', 'How are you'], a: 0,
 why: { en: 'See you later means you are leaving.', ar: 'See you later معناها أنك ماشٍ.' } },
 { id: 'v8', kind: 'mc', ctx: { en: 'The answer to How are you?', ar: 'الرد على How are you؟' }, q: 'Which answer is right?', o: ['I am fine, thanks. And you?', 'My name is Ali.', 'Nice to meet you.', 'See you tomorrow.'], a: 0,
 why: { en: 'How are you? is answered with I am fine, thanks. And you?', ar: 'How are you؟ يُجاب عنها بـ I am fine, thanks. And you؟' } }
 ]
};


/* ---------- 3. LISTENING: a new conversation, not the lecture's ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: at the classroom door",
  "ar": "الاستماع: عند باب الفصل"
 },
 "sub": {
  "en": "A new conversation, then five questions.",
  "ar": "محادثة جديدة، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "Two students meet at the door of a classroom on the first day. It is not the conversation from the lecture: new people, new place, the same English.",
  "ar": "طالبان يتقابلان عند باب الفصل في أول يوم. هذه ليست محادثة الشرح: أشخاص جدد ومكان جديد، ونفس الإنجليزية."
 },
 "src": {
  "en": "Written for this session, using the greetings and the classroom language from the lecture.",
  "ar": "مكتوبة لهذه الجلسة، وتستخدم التحيات ولغة الفصل من الشرح."
 },
 "pass": 0.6,
 "people": {
  "Hoda": {
   "en": "Hoda",
   "ar": "هدى"
  },
  "Youssef": {
   "en": "Youssef",
   "ar": "يوسف"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "Listen for three things: the greeting, the two names, and what Youssef does not understand.",
    "ar": "استمع لثلاثة أشياء: التحية، والاسمين، والشيء الذي لم يفهمه يوسف."
   },
   "phrase": "Nice to meet you, Youssef. I am Hoda.",
   "line": "l3",
   "careful": {
    "label": {
     "en": "One line, slowly",
     "ar": "سطر واحد، ببطء"
    }
   },
   "natural": {
    "label": {
     "en": "The whole conversation",
     "ar": "المحادثة كلها"
    }
   },
   "where": {
    "en": "\"meet you\" runs together as /miːtʃə/, so the two words sound like one.",
    "ar": "«meet you» بتتقال /miːtʃə/، فالكلمتين بيبقوا صوت واحد."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "eb1s2-newtalk.mp3",
  "note": {
   "en": "Play it twice before the questions.",
   "ar": "شغّلها مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "start": 0,
    "end": 2.65,
    "who": "Hoda",
    "text": "Good morning! Are you new here?",
    "ar": "صباح الخير! هل أنت جديد هنا؟",
    "tip": {
     "en": "Good morning flat, then the question rises on here.",
     "ar": "Good morning بلا نبر، ثم يرتفع السؤال على here."
    }
   },
   {
    "id": "l2",
    "start": 3.65,
    "end": 7.53,
    "who": "Youssef",
    "text": "Yes, I am. My name is Youssef.",
    "ar": "نعم. اسمي يوسف.",
    "tip": {
     "en": "Short yes, then the name as one block.",
     "ar": "نعم قصيرة، ثم الاسم ككتلة واحدة."
    }
   },
   {
    "id": "l3",
    "start": 8.56,
    "end": 11.92,
    "who": "Hoda",
    "text": "Nice to meet you, Youssef. I am Hoda.",
    "ar": "تشرّفت بمعرفتك يا يوسف. أنا هدى.",
    "tip": {
     "en": "Stress HOda, and keep nice to meet you smooth.",
     "ar": "شدّد على HOda، وقل nice to meet you بسلاسة."
    }
   },
   {
    "id": "l4",
    "start": 12.58,
    "end": 19.18,
    "who": "Youssef",
    "text": "Nice to meet you too. Sorry, how do you say this word in English?",
    "ar": "وأنا أيضاً تشرّفت. آسف، كيف تقول هذه الكلمة بالإنجليزية؟",
    "tip": {
     "en": "Two sentences: the first falls, the second rises.",
     "ar": "جملتان: الأولى تنزل والثانية ترتفع."
    }
   },
   {
    "id": "l5",
    "start": 20.13,
    "end": 22.72,
    "who": "Hoda",
    "text": "Notebook. Can you repeat that?",
    "ar": "دفتر. هل يمكنك إعادة ذلك؟",
    "tip": {
     "en": "Say the word clearly, then the question rises.",
     "ar": "قل الكلمة بوضوح، ثم يرتفع السؤال."
    }
   },
   {
    "id": "l6",
    "start": 23.69,
    "end": 25.32,
    "who": "Youssef",
    "text": "Notebook. Thank you.",
    "ar": "دفتر. شكراً.",
    "tip": {
     "en": "Repeat it the same way you heard it.",
     "ar": "أعدها بنفس الطريقة التي سمعتها."
    }
   },
   {
    "id": "l7",
    "start": 26.35,
    "end": 28.8,
    "who": "Hoda",
    "text": "You are welcome. See you tomorrow!",
    "ar": "على الرحب والسعة. أراك غداً!",
    "tip": {
     "en": "Warm and quick; the last two words fall like a goodbye.",
     "ar": "دافئة وسريعة، والكلمتان الأخيرتان تنزلان كالوداع."
    }
   },
   {
    "id": "l8",
    "start": 29.47,
    "end": 31.03,
    "who": "Youssef",
    "text": "See you tomorrow!",
    "ar": "أراك غداً!",
    "tip": {
     "en": "The same fall as Hoda, a little lower.",
     "ar": "نفس النزول الذي عند هدى، وأخفض قليلاً."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "time",
   "q": {
    "en": "What time of day is it?",
    "ar": "أي وقت من اليوم؟"
   },
   "o": [
    "Morning",
    "Afternoon",
    "Evening",
    "Night"
   ],
   "a": 0,
   "why": {
    "en": "Hoda says \"Good morning!\"",
    "ar": "هدى تقول \"Good morning!\""
   }
  },
  {
   "id": "q2",
   "item": "names",
   "q": {
    "en": "What are the two names?",
    "ar": "ما الاسمان؟"
   },
   "o": [
    "Hoda and Youssef",
    "Nadia and Peter",
    "Matt and Sarah",
    "Sara and Mona"
   ],
   "a": 0,
   "why": {
    "en": "The girl is Hoda and the new student is Youssef.",
    "ar": "البنت هدى والطالب الجديد يوسف."
   }
  },
  {
   "id": "q3",
   "item": "where",
   "q": {
    "en": "Where are they?",
    "ar": "أين هما؟"
   },
   "o": [
    "At the classroom door",
    "At the school gate",
    "In a shop",
    "At home"
   ],
   "a": 0,
   "why": {
    "en": "The situation: the first day, at the door of a classroom.",
    "ar": "الموقف: أول يوم عند باب الفصل."
   }
  },
  {
   "id": "q4",
   "item": "what",
   "q": {
    "en": "What does Youssef not know?",
    "ar": "ما الشيء الذي لا يعرفه يوسف؟"
   },
   "o": [
    "One word in English",
    "Hoda's name",
    "The time",
    "His classroom"
   ],
   "a": 0,
   "why": {
    "en": "He asks \"how do you say this word in English?\"",
    "ar": "يسأل \"how do you say this word in English؟\""
   }
  },
  {
   "id": "q5",
   "item": "bye",
   "q": {
    "en": "What do they say before they leave?",
    "ar": "ماذا يقولان قبل أن يمشيا؟"
   },
   "o": [
    "See you tomorrow",
    "Good night",
    "Nice to meet you",
    "Sorry, I am late"
   ],
   "a": 0,
   "why": {
    "en": "Both say \"See you tomorrow!\"",
    "ar": "كلاهما يقول \"See you tomorrow!\""
   }
  }
 ]
};


/* ---------- 4. READING: a third situation ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'Sara\'s first day', ar: 'أول يوم لسارة' },
 text: [
 'Sara is eleven. Today is her first day at a new school.',
 'At the gate she says good morning to her teacher. The teacher says, Good morning, Sara.',
 'In the class she sits next to Mona. Mona says, Hi, I am Mona. Nice to meet you. Sara says, Nice to meet you too.',
 'Mona does not understand one word, so she asks the teacher, Can you repeat that, please? The teacher repeats it slowly.',
 'At the end of the day Sara says, See you tomorrow, Mona.'
 ],
 textAr: [
 'سارة عمرها أحد عشر عاماً. اليوم هو أول يوم لها في مدرسة جديدة.',
 'عند البوابة تقول صباح الخير لمدرّستها. المدرّسة تقول: صباح الخير يا سارة.',
 'في الفصل تجلس بجوار منى. منى تقول: أهلاً، أنا منى. تشرّفت بمعرفتك. سارة تقول: وأنا أيضاً تشرّفت.',
 'منى لا تفهم كلمة واحدة، فتسأل المدرّسة: ممكن تعيد، من فضلك؟ فتعيدها المدرّسة ببطء.',
 'في نهاية اليوم تقول سارة: أراك غداً يا منى.'
 ],
 qs: [
 { id: 'r1', q: 'How old is Sara?', qAr: 'كم عمر سارة؟', o: ['Eleven', 'Ten', 'Twelve', 'Nine'], a: 0,
 why: { en: 'The text says "Sara is eleven."', ar: 'النص يقول "Sara is eleven."' } },
 { id: 'r2', q: 'Where is Sara today?', qAr: 'أين سارة اليوم؟', o: ['At a new school', 'At home', 'In a shop', 'At the hospital'], a: 0,
 why: { en: 'The text says "her first day at a new school".', ar: 'النص يقول إنه أول يوم لها في مدرسة جديدة.' } },
 { id: 'r3', q: 'Who does Sara sit next to?', qAr: 'بجوار من تجلس سارة؟', o: ['Mona', 'Hoda', 'Nadia', 'Khalida'], a: 0,
 why: { en: 'The text says "she sits next to Mona".', ar: 'النص يقول إنها تجلس بجوار منى.' } },
 { id: 'r4', q: 'What does Mona ask the teacher?', qAr: 'ماذا تسأل منى المدرّسة؟', o: ['Can you repeat that, please?', 'How are you?', 'See you tomorrow.', 'What is your name?'], a: 0,
 why: { en: 'The text says "she asks the teacher, Can you repeat that, please?"', ar: 'النص يقول إنها تسأل: Can you repeat that, please؟' } },
 { id: 'r5', q: 'What does Sara say at the end of the day?', qAr: 'ماذا تقول سارة في نهاية اليوم؟', o: ['See you tomorrow', 'Good night', 'Nice to meet you', 'Sorry, I am late'], a: 0,
 why: { en: 'The text says "See you tomorrow, Mona."', ar: 'النص يقول "See you tomorrow, Mona."' } }
 ],
 personal: { minWords: 10, en: 'Write two sentences about your own first day at a school. Use one greeting and one classroom line.', ar: 'اكتب جملتين عن أول يوم لك في مدرسة. استخدم تحية واحدة وجملة واحدة من لغة الفصل.' },
 personalHint: { en: 'Your teacher will read this.', ar: 'معلمك سيقرأ هذا.' }
};


/* ---------- 5. WRITING: five sentences ---------- */
window.WRITING = {
 sentences: 5, minWords: 25, needPhrases: 2,
 prompt: { en: 'Write five sentences: greet a friend, then tell about yourself.', ar: 'اكتب خمس جمل: سلّم على صديق، ثم عرّف بنفسك.' },
 help: [
 { en: 'Start with a greeting that fits the time of day.', ar: 'ابدأ بتحية تناسب وقت اليوم.' },
 { en: 'Then give your name, your age and where you are from.', ar: 'ثم اذكر اسمك وسنك ومن أين أنت.' },
 { en: 'Say each sentence out loud before you write it.', ar: 'قُل كل جملة بصوت عالٍ قبل أن تكتبها.' }
 ],
 starters: ['Good morning!', 'Hello. My name is …', 'I am … years old.', 'I am from …', 'Nice to meet you.'],
 phrases: ['good morning', 'my name is', 'i am', 'years old', 'i am from', 'nice to meet you'],
 modelAr: [
 'صباح الخير!',
 'اسمي عمر.',
 'عمري اثنا عشر عاماً.',
 'أنا من مصر.',
 'تشرّفت بمعرفتك.'
 ],
 model: [
 'Good morning!',
 'My name is Omar.',
 'I am twelve years old.',
 'I am from Egypt.',
 'Nice to meet you.'
 ]
};


/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 15, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'Someone new joins your class. What do you say to them?', qAr: 'طالب جديد ينضم إلى فصلك. ماذا تقول له؟', use: ['Hello.', 'My name is …', 'Nice to meet you.'], model: 'Good morning. My name is Omar. Nice to meet you. How are you?', modelAr: 'صباح الخير. اسمي عمر. تشرّفت بمعرفتك. كيف حالك؟' },
 { id: 's2', q: 'Your teacher speaks too fast. What do you say?', qAr: 'مدرّسك يتكلم بسرعة كبيرة. ماذا تقول؟', use: ['Can you repeat that, please?'], model: 'Sorry, can you repeat that, please? I do not understand that word.', modelAr: 'آسف، ممكن تعيد من فضلك؟ أنا لا أفهم تلك الكلمة.' },
 { id: 's3', q: 'How do you say hello and goodbye at different times of day?', qAr: 'كيف تقول التحية والوداع في أوقات مختلفة من اليوم؟', use: ['Good morning.', 'Good afternoon.', 'Good evening.', 'Good night.'], model: 'In the morning I say good morning. After twelve I say good afternoon. In the evening, good evening. Before I sleep, good night.', modelAr: 'في الصباح أقول good morning. بعد الثانية عشرة أقول good afternoon. في المساء good evening. وقبل النوم good night.' },
 { id: 's4', q: 'You arrive late to class. What do you say?', qAr: 'وصلت متأخراً إلى الفصل. ماذا تقول؟', use: ['Sorry, I am late.', 'Can I come in?'], model: 'Sorry, I am late. Can I come in, please?', modelAr: 'آسف، أنا متأخر. هل يمكنني الدخول من فضلك؟' },
 { id: 's5', q: 'You meet a friend in the street. Say hello and goodbye.', qAr: 'تقابل صديقاً في الشارع. قُل التحية والوداع.', use: ['Hi.', 'How are you?', 'See you later.'], model: 'Hi, how are you? I am fine, thanks. And you? Good, see you later!', modelAr: 'أهلاً، كيف حالك؟ أنا بخير شكراً. وأنت؟ جيد، أراك لاحقاً!' }
 ],
 tips: [
 { en: 'Say the English first, slowly. Arabic is only for thinking.', ar: 'قل الإنجليزية أولاً وببطء. العربية للتفكير فقط.', modelAr: 'ابدأ بالتحية، ثم اسمك، ثم الجملة التي تحتاجها.' },
 { en: 'You may read your writing from the last part out loud here.', ar: 'يمكنك أن تقرأ ما كتبته في الجزء السابق بصوت عالٍ هنا.' },
 { en: 'If you stop, start again with the greeting. Keep going.', ar: 'إذا توقفت، ابدأ من التحية مرة أخرى. واصل.' }
 ]
};


/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'eb1s2-newtalk.mp3',
 lines: [
 { id: 'l01', slow: 'eb1s2-l01-slow.wav', start: 0.00, end: 1.15, who: 'Hoda', text: 'Good morning!', ar: 'صباح الخير!',
 tip: { en: 'Flat and warm; the stress is on MORN.', ar: 'بلا نبر وبدفء، والنبر على MORN.' } },
 { id: 'l02', slow: 'eb1s2-l02-slow.wav', start: 1.59, end: 2.65, who: 'Hoda', text: 'Are you new here?', ar: 'هل أنت جديد هنا؟',
 tip: { en: 'The voice rises at the end.', ar: 'الصوت يرتفع في النهاية.' } },
 { id: 'l03', slow: 'eb1s2-l03-slow.wav', start: 3.65, end: 5.24, who: 'Youssef', text: 'Yes, I am.', ar: 'نعم.',
 tip: { en: 'Two short words, then stop.', ar: 'كلمتان قصيرتان ثم توقف.' } },
 { id: 'l04', slow: 'eb1s2-l04-slow.wav', start: 8.56, end: 10.50, who: 'Hoda', text: 'Nice to meet you.', ar: 'تشرّفت بمعرفتك.',
 tip: { en: 'One block, no pause in the middle.', ar: 'كتلة واحدة، بلا توقف في الوسط.' } },
 { id: 'l05', slow: 'eb1s2-l05-slow.wav', start: 12.58, end: 14.24, who: 'Youssef', text: 'Nice to meet you too.', ar: 'وأنا أيضاً تشرّفت.',
 tip: { en: 'Add too at the end, and stress it lightly.', ar: 'أضف too في النهاية، وشدّد عليها قليلاً.' } },
 { id: 'l06', slow: 'eb1s2-l06-slow.wav', start: 16.10, end: 19.18, who: 'Youssef', text: 'How do you say this word in English?', ar: 'كيف تقول هذه الكلمة بالإنجليزية؟',
 tip: { en: 'Rise on English; the rest stays flat.', ar: 'ارفع صوتك على English، والباقي بلا نبر.' } },
 { id: 'l07', slow: 'eb1s2-l07-slow.wav', start: 21.55, end: 22.72, who: 'Hoda', text: 'Can you repeat that?', ar: 'هل يمكنك إعادة ذلك؟',
 tip: { en: 'Rise on that.', ar: 'ارفع صوتك على that.' } },
 { id: 'l08', slow: 'eb1s2-l08-slow.wav', start: 27.79, end: 28.79, who: 'Hoda', text: 'See you tomorrow!', ar: 'أراك غداً!',
 tip: { en: 'One block, falling at the end.', ar: 'كتلة واحدة تنزل في النهاية.' } }
 ],
 src: { en: 'The same new conversation you heard in Listening: Hoda and Youssef at the classroom door.', ar: 'نفس المحادثة الجديدة التي سمعتها في الاستماع: هدى ويوسف عند باب الفصل.' }
};


/* ---------- 8. PREPARATION FOR SESSION 3 ---------- */
window.PREP = {
 "next": 3,
 "title": {
  "en": "Words to memorise before the next session",
  "ar": "كلمات تحفظها قبل الجلسة الجاية"
 },
 "lead": {
  "en": "Five words from today, and one line to keep using. Say each one out loud three times.",
  "ar": "خمس كلمات من اليوم، وسطر واحد تستمر في استخدامه. قُل كل واحدة بصوت عالٍ ثلاث مرات."
 },
 "vocab": [
  {
   "en": "first name",
   "ar": "الاسم الأول",
   "pct": 100,
   "ex": "",
   "src": "next"
  },
  {
   "en": "middle name",
   "ar": "الاسم الأوسط",
   "pct": 90,
   "ex": "",
   "src": "next"
  },
  {
   "en": "last name",
   "ar": "اسم العائلة",
   "pct": 80,
   "ex": "",
   "src": "next"
  },
  {
   "en": "full name",
   "ar": "الاسم الكامل",
   "pct": 70,
   "ex": "",
   "src": "next"
  },
  {
   "en": "nickname",
   "ar": "اسم الدلع",
   "pct": 60,
   "ex": "",
   "src": "next"
  },
  {
   "en": "everyone calls me …",
   "ar": "كل الناس ينادونني …",
   "pct": 50,
   "ex": "",
   "src": "next"
  }
 ],
 "video": {
  "title": {
   "en": "Before the next session",
   "ar": "قبل الجلسة القادمة"
  },
  "file": "eb1s2-prep-v2.mp4",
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
 },
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Mr Adel",
    "Nadia",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Mr Adel speaks first.",
    "ar": "Mr Adel هو أول من يتكلم."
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
    "en": "Two people speak: Mr Adel and Nadia.",
    "ar": "شخصان يتكلمان: Mr Adel وNadia."
   }
  }
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "pass": 0.7,
 "quiz": [
  {
   "id": "q1",
   "q": "Which word means \"الاسم الأول\"?",
   "o": [
    "middle name",
    "full name",
    "last name",
    "first name"
   ],
   "a": 3,
   "why": {
    "en": "first name means الاسم الأول.",
    "ar": "first name معناها الاسم الأول."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"الاسم الأوسط\"?",
   "o": [
    "last name",
    "middle name",
    "first name",
    "full name"
   ],
   "a": 1,
   "why": {
    "en": "middle name means الاسم الأوسط.",
    "ar": "middle name معناها الاسم الأوسط."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"اسم العائلة\"?",
   "o": [
    "full name",
    "last name",
    "first name",
    "middle name"
   ],
   "a": 1,
   "why": {
    "en": "last name means اسم العائلة.",
    "ar": "last name معناها اسم العائلة."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"الاسم الكامل\"?",
   "o": [
    "last name",
    "middle name",
    "full name",
    "first name"
   ],
   "a": 2,
   "why": {
    "en": "full name means الاسم الكامل.",
    "ar": "full name معناها الاسم الكامل."
   }
  }
 ],
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "marks": [
  "first name",
  "middle name",
  "last name",
  "full name",
  "nickname",
  "everyone calls me …"
 ],
 "dialogue": [
  {
   "who": "Mr Adel",
   "text": "What is your full name, please?",
   "ar": "إيه اسمك الكامل لو سمحت؟",
   "audio": "prep-eb1s2-s01.mp3"
  },
  {
   "who": "Nadia",
   "text": "Nadia Samir Hassan. Nadia is my first name.",
   "ar": "نادية سمير حسن. نادية اسمي الأول.",
   "audio": "prep-eb1s2-s02.mp3"
  },
  {
   "who": "Mr Adel",
   "text": "And your middle name?",
   "ar": "واسمك الأوسط؟",
   "audio": "prep-eb1s2-s03.mp3"
  },
  {
   "who": "Nadia",
   "text": "Samir. Everyone calls me Nana.",
   "ar": "سمير. كل الناس بتناديني نانا.",
   "audio": "prep-eb1s2-s04.mp3"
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
   "en": "2 people speak: Mr Adel and Nadia.",
   "ar": "2 أشخاص بيتكلموا: Mr Adel و Nadia."
  }
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true
};


/* ---------- 9. THE STORY, PART TWO ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 {
 id: 'p2', session: 2, file: 'story-p2.mp4', poster: 'story-p2.jpg',
 line: { en: 'Five hundred coins', ar: 'خمسمئة قطعة نقدية' },
 qs: [
 { id: 'p2q1', q: 'What does Marissa\'s father think of Mansour?', o: ['He likes him.', 'He does not like him.', 'He does not see him.', 'He sends him away.'], a: 0,
 why: { en: 'The story says "Marissa\'s father likes Mansour."', ar: 'القصة تقول "Marissa\'s father likes Mansour."' } },
 { id: 'p2q2', q: 'What does Mansour say to Marissa\'s father?', o: ['"Yes, sir."', '"No, sir."', '"Good night."', '"Can you repeat that?"'], a: 0,
 why: { en: 'The story says "\'Yes, sir,\' says Mansour."', ar: 'القصة تقول "Yes, sir, says Mansour."' } },
 { id: 'p2q3', q: 'What does Marissa\'s father say Mansour can do?', o: ['Marry Marissa', 'Go home', 'Sell more watermelons', 'Come back tomorrow'], a: 0,
 why: { en: 'The story says "Then you can marry Marissa."', ar: 'القصة تقول "Then you can marry Marissa."' } },
 { id: 'p2q4', q: 'How much money does Mansour think about?', o: ['Five hundred coins', 'Fifty coins', 'Five coins', 'A hundred coins'], a: 0,
 why: { en: 'The story says "\'Five hundred coins!\' thinks Mansour."', ar: 'القصة تقول "Five hundred coins! thinks Mansour."' } },
 { id: 'p2q5', q: 'Where does Mansour walk at the end?', o: ['To his uncle\'s house', 'To Marissa\'s house', 'To the market', 'To the big house'], a: 0,
 why: { en: 'The story says "So he walks to his uncle\'s house."', ar: 'القصة تقول "So he walks to his uncle\'s house."' } }
 ]
 }
 ]
};

/* Spaced retrieval: the one distance that exists this early, drawn from the session before. */
window.RETRIEVAL = {
 "title": {
  "en": "Spaced retrieval",
  "ar": "الاسترجاع المتباعد"
 },
 "intro": {
  "en": "Language from the session before this one, in situations it has never been in. Answer from memory first: the reasons come after you answer.",
  "ar": "لغة من الجلسة اللي قبل دي، في مواقف عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد الإجابة."
 },
 "pools": {
  "d1": {
   "from": {
    "en": "the session before this one",
    "ar": "الجلسة اللي قبل دي"
   },
   "items": [
    {
     "id": "d1a",
     "type": "gap",
     "q": "At the bus stop a man turns to you: \"Hello. ___ is your name?\"  \"My name is Nader.\"",
     "o": [
      "What",
      "Who",
      "How",
      "Where"
     ],
     "a": 0,
     "why": {
      "en": "A name is asked for with \"What is your name?\".",
      "ar": "الاسم بيتسأل عنه بـ \"What is your name?\"."
     }
    },
    {
     "id": "d1b",
     "type": "choose",
     "q": "A woman greets her neighbour in the morning: \"___ morning, Fouad.\"",
     "o": [
      "Good",
      "Well",
      "Fine",
      "Nice"
     ],
     "a": 0,
     "why": {
      "en": "The morning greeting is \"Good morning\".",
      "ar": "تحية الصبح هي \"Good morning\"."
     }
    },
    {
     "id": "d1c",
     "type": "correct",
     "q": "Which answer fits \"How are you?\"",
     "o": [
      "My name is Hana.",
      "Fine, thanks a lot.",
      "Goodbye.",
      "What is your name?"
     ],
     "a": 1,
     "why": {
      "en": "\"How are you?\" is answered with how you feel.",
      "ar": "\"How are you?\" بتترد عليها بحالك."
     }
    },
    {
     "id": "d1d",
     "type": "gap",
     "q": "Four chairs stand by the window and three by the door. There are ___ chairs.",
     "o": [
      "six",
      "seven",
      "eight",
      "nine"
     ],
     "a": 1,
     "why": {
      "en": "Four and three make seven.",
      "ar": "أربعة وتلاتة يساووا سبعة."
     }
    },
    {
     "id": "d1e",
     "type": "match",
     "q": "A boy leaves the shop and says one word. Which one?",
     "o": [
      "Hello",
      "Goodbye",
      "Please",
      "Thanks"
     ],
     "a": 1,
     "why": {
      "en": "\"Goodbye\" is what you say when you leave.",
      "ar": "\"Goodbye\" هي اللي بتقولها لما تمشي."
     }
    }
   ]
  }
 },
 "reading": {
  "from": {
   "en": "the session before this one",
   "ar": "الجلسة اللي قبل دي"
  },
  "text": [
   "At the bus stop, Nader waits with his sister Sawsan. A woman asks Sawsan her name, and Sawsan answers: \"My name is Sawsan.\" The woman smiles and says: \"Good morning. How are you?\" Sawsan says she is fine, thank you.",
   "The bus comes. Four people get on at the front and three at the back. Nader says goodbye to his sister and goes to work."
  ],
  "qs": [
   {
    "q": "Who asks Sawsan her name?",
    "o": [
     "Her brother",
     "A woman at the bus stop",
     "The bus driver",
     "Her teacher"
    ],
    "a": 1,
    "why": {
     "en": "The passage says a woman asks Sawsan her name.",
     "ar": "النص بيقول إن ست سألت هالة عن اسمها."
    }
   },
   {
    "q": "How many people get on the bus?",
    "o": [
     "Three",
     "Four",
     "Seven",
     "Eight"
    ],
    "a": 2,
    "why": {
     "en": "Four at the front and three at the back make seven.",
     "ar": "أربعة من قدام وتلاتة من ورا يساووا سبعة."
    }
   },
   {
    "q": "What does Nader do at the end?",
    "o": [
     "He gets on the bus with Hana",
     "He says goodbye and goes to work",
     "He asks the woman her name",
     "He waits for another bus"
    ],
    "a": 1,
    "why": {
     "en": "He says goodbye to his sister and goes to work.",
     "ar": "بيقول سلام لأخته ويروح الشغل."
    }
   }
  ]
 },
 "sourceLine": {
  "en": "the session before this one",
  "ar": "الجلسة اللي قبل دي"
 }
};
