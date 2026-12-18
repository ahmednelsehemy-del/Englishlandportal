/* EB1, Session 5. The content file for one session, fetched when a student opens it.
 Its own session from the EB1 folder: where people are, things in the classroom, a/an, and
 is/are, plus EB1-PreSession5.
 src: "session" = taken from the EB1 Session 5 session
 "auth" = written for this session, in the same shape */
window.SESSION_KEY = 'eb1s5';
window.SESSION_LEVEL = 1;
window.SESSION_N = 5;
window.COURSE = 'EB1';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep', 'story'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

window.STUDY = [
 { id: 'how', type: 'how', src: 'auth',
 title: { en: 'How this session works', ar: 'كيف تعمل هذه الجلسة' },
 facts: [
 { k: { en: 'Your level', ar: 'مستواك' }, v: { en: 'A1, the first step', ar: 'A1، أول خطوة' } },
 { k: { en: 'This session', ar: 'هذه الجلسة' }, v: { en: 'Where you are, where other people are, and the things in your bag', ar: 'أنت فين، والناس فين، وحاجات شنطتك' } },
 { k: { en: 'The words', ar: 'الكلمات' }, v: { en: 'Where, now, brother, at home, pen, umbrella', ar: 'فين، دلوقتي، أخ، في البيت، قلم، شمسية' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Do every part in order. Say every English sentence out loud.', ar: 'أنجز كل جزء بالترتيب. قُل كل جملة إنجليزية بصوت عالٍ.' } },
 { k: { en: 'The order', ar: 'الترتيب' }, v: { en: 'Lecture, grammar, words, listening, reading, writing, speaking, shadowing, preparation, then the story', ar: 'الشرح، ثم القواعد، ثم الكلمات، ثم الاستماع، ثم القراءة، ثم الكتابة، ثم التحدث، ثم التقليد، ثم التحضير، ثم القصة' } }
 ],
 rulesTitle: { en: 'Three things to remember', ar: 'ثلاثة أشياء تذكّرها' },
 rules: [
 { en: 'You do not need to understand every word. Understand the sentence.', ar: 'لست مضطراً لفهم كل كلمة. افهم الجملة.' },
 { en: 'Every answer shows the reason after you choose, in Arabic.', ar: 'كل إجابة تُظهر السبب بعد اختيارك، بالعربية.' },
 { en: 'Nothing here is timed. Take the time you need.', ar: 'لا شيء هنا محدد بوقت. خُذ وقتك.' }
 ] },

 { id: 'idcard', type: 'grammar', src: 'session',
 title: { en: 'The application form and the ID card', ar: 'استمارة العضوية وكارت الهوية' },
 lead: { en: 'Mark joins a club and the man at the desk asks him question after question. Read each pair out loud twice.', ar: 'مارك ينضم لنادي والموظف يسأله سؤال ورا سؤال. اقرأ كل زوج بصوت عالٍ مرتين.' },
 rows: [
 { q: 'Are you a member of the library?', a: 'No, I\'m not.' },
 { q: 'What\'s your last name?', a: 'It\'s Brokaw. / My last name\'s Brokaw.' },
 { q: 'What\'s your first name?', a: 'It\'s Mark.' },
 { q: 'What\'s your middle initial?', a: 'My middle initial is A.' },
 { q: 'What\'s your email address?', a: 'It\'s mab@cup.org.' },
 { q: 'What\'s your phone number?', a: '740-555-2968.' },
 { q: 'Are you an English student?', a: 'Yes, I am.' },
 { q: 'What\'s your teacher\'s name?', a: 'Mrs. Roberts.' }
 ],
 rules: [
 { en: 'A middle initial is the first letter only: A, not Allan.', ar: 'الـ middle initial هو أول حرف بس: A، مش Allan.' },
 { en: 'It\'s answers a question about one thing: a name, a number, an email.', ar: 'It\'s بترد على سؤال عن شيء واحد: اسم أو رقم أو إيميل.' },
 { en: 'Are you …? is answered Yes, I am or No, I\'m not.', ar: 'Are you …؟ بتتجاب بـ Yes, I am أو No, I\'m not.' }
 ] },

 { id: 'questions', type: 'phrases', src: 'session',
 title: { en: 'Three more questions about you', ar: 'تلات أسئلة كمان عنك' },
 lead: { en: 'Tap each one to hear it, then answer it about yourself.', ar: 'من في الجلسة. المس كل واحد لتسمعه، ثم جاوب عليه عن نفسك.' },
 items: [
 { en: 'What\'s your phone number?', ar: 'رقم تليفونك إيه؟' },
 { en: 'What\'s your email address?', ar: 'إيميلك إيه؟' },
 { en: 'What\'s your teacher\'s name?', ar: 'اسم مدرّسك إيه؟' },
 { en: 'What\'s your middle initial?', ar: 'أول حرف من اسمك الأوسط إيه؟' },
 { en: 'Are you a member of the library?', ar: 'أنت عضو في المكتبة؟' },
 { en: 'Are you an English student?', ar: 'أنت طالب إنجليزي؟' }
 ] },

 { id: 'where', type: 'clip', src: 'session',
 title: { en: 'Listen: where is everybody?', ar: 'استمع: الناس كلها فين؟' },
 lead: { en: 'The recording. Miss Nelson asks Alison where her classmates are. One is at work, one is sick, two are in the cafeteria, and one is asleep.', ar: 'التسجيل. ميس نيلسون تسأل أليسون عن زمايلها. واحد في الشغل، وواحدة مريضة، واتنين في الكافيتريا، وواحد نايم.' },
 audio: 'eb1s5-where.mp3',
 lines: [
 { en: 'Where\'s Hiroki? Is he here today?', ar: 'هيروكي فين؟ هو هنا النهاردة؟' },
 { en: 'No, he\'s not. Maybe he\'s at work.', ar: 'لا. يمكن هو في الشغل.' },
 { en: 'OK. How about Ellen?', ar: 'حسناً. وإلين؟' },
 { en: 'I don\'t know. I think she\'s sick.', ar: 'مش عارفة. أظنها مريضة.' },
 { en: 'Oh. OK. Are Carmen and Suzanna here?', ar: 'آه. حسناً. كارمن وسوزانا هنا؟' },
 { en: 'No, they\'re in the cafeteria.', ar: 'لا، هما في الكافيتريا.' },
 { en: 'They\'re late again. OK. And Nick?', ar: 'هما متأخرين تاني. حسناً. ونيك؟' },
 { en: 'He\'s over there. I think he\'s asleep!', ar: 'هو هناك. أظنه نايم!' }
 ] },

 { id: 'be', type: 'grammar', src: 'session',
 title: { en: 'Grammar: is, are, isn\'t, aren\'t', ar: 'القواعد: is وare وisn\'t وaren\'t' },
 lead: { en: 'One person takes is, two or more take are. The short negative is isn\'t or aren\'t. Read each pair out loud twice.', ar: 'شخص واحد يأخذ is، واتنين أو أكثر يأخذون are. والنفي القصير isn\'t أو aren\'t. اقرأ كل زوج بصوت عالٍ مرتين.' },
 rows: [
 { q: 'Where\'s Hiroki?', a: 'He\'s at work.' },
 { q: 'Is he here today?', a: 'No, he isn\'t.' },
 { q: 'Where\'s Ellen?', a: 'She\'s sick.' },
 { q: 'Are Carmen and Suzanna here?', a: 'No, they aren\'t. They\'re in the cafeteria.' },
 { q: 'Where are you now?', a: 'I\'m in class now.' },
 { q: 'Where\'s your brother?', a: 'He\'s at home now.' }
 ],
 rules: [
 { en: 'he, she, it take is: he is, she isn\'t, Where\'s he?', ar: 'he وshe وit تأخذ is: he is و she isn\'t و Where\'s he؟' },
 { en: 'you, we, they take are: they are, they aren\'t, Are they?', ar: 'you وwe وthey تأخذ are: they are و they aren\'t و Are they؟' },
 { en: 'Where\'s = Where is. Where are stays two words.', ar: 'Where\'s معناها Where is. لكن Where are تفضل كلمتين.' },
 { en: 'at home, at work, in class, in the cafeteria — the little word changes with the place.', ar: 'at home و at work و in class و in the cafeteria — حرف الجر بيتغير مع المكان.' }
 ] },

 { id: 'articles', type: 'grammar', src: 'session',
 title: { en: 'a or an', ar: 'a ولا an' },
 lead: { en: 'From the classroom-object pages. Before a consonant sound we say a, before a vowel sound we say an. Read each one out loud.', ar: 'من صفحات حاجات الفصل. قبل صوت ساكن نقول a، وقبل صوت متحرك نقول an. اقرأ كل واحدة بصوت عالٍ.' },
 rows: [
 { q: 'It\'s ______ pen.', a: 'a pen' },
 { q: 'It\'s ______ book.', a: 'a book' },
 { q: 'It\'s ______ bag.', a: 'a bag' },
 { q: 'It\'s ______ umbrella.', a: 'an umbrella' },
 { q: 'It\'s ______ eraser.', a: 'an eraser' },
 { q: 'It\'s ______ ID card.', a: 'an ID card' }
 ],
 rules: [
 { en: 'a before a consonant sound: a pen, a book, a bag, a chair.', ar: 'a قبل الصوت الساكن: a pen و a book و a bag و a chair.' },
 { en: 'an before a vowel sound: an umbrella, an eraser, an ID card.', ar: 'an قبل الصوت المتحرك: an umbrella و an eraser و an ID card.' },
 { en: 'We choose by the sound, not the letter.', ar: 'الاختيار بالصوت، مش بالحرف.' }
 ] },

 { id: 'greet', type: 'phrases', src: 'session',
 title: { en: 'How are you doing?', ar: 'How are you doing؟' },
 lead: { en: 'The answers people really use.', ar: 'من صفحتي 50 و51 في النص. الإجابات اللي الناس بتستخدمها فعلاً.' },
 items: [
 { en: 'How are you doing?', ar: 'إيه أخبارك؟' },
 { en: 'Pretty good, thanks.', ar: 'كويس جداً، شكراً.' },
 { en: 'Good.', ar: 'كويس.' },
 { en: 'Yeah.', ar: 'أيوه.' },
 { en: 'How about you?', ar: 'وأنت إيه أخبارك؟' },
 { en: 'Are you here for the concert?', ar: 'أنت هنا عشان الحفلة؟' },
 { en: 'Yeah, me too.', ar: 'أيوه، وأنا كمان.' },
 { en: 'Goodbye. Bye.', ar: 'إلى اللقاء. سلام.' }
 ] },

 {
 "id": "aangame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: a or an, with the pictures",
 "ar": "لعبة: a أم an، بصور الجلسة"
 },
 "lead": {
 "en": "The classroom-things exercise. Each card shows one of the pictures and you choose a or an.",
 "ar": "تمرين أدوات الفصل بيتلعب هنا. كل كارت بيوري صورة من الجلسة نفسها وانت تختار a أو an."
 },
 "rules": {
 "en": "Fifteen pictures. Choose a or an for each one, then check. One point for each right answer.",
 "ar": "خمستاشر صورة. اختار a أو an لكل واحدة، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "Choose: ___ water bottle",
 "img": "eb1s5-aan-waterbottle.png",
 "o": [
 "a",
 "an"
 ],
 "a": 0,
 "why": {
 "en": "A comes before a consonant sound: a water bottle.",
 "ar": "a قبل صوت ساكن: a water bottle."
 }
 },
 {
 "q": "Choose: ___ notebook",
 "img": "eb1s5-aan-notebook.png",
 "o": [
 "a",
 "an"
 ],
 "a": 0,
 "why": {
 "en": "A comes before a consonant sound: a notebook.",
 "ar": "a قبل صوت ساكن: a notebook."
 }
 },
 {
 "q": "Choose: ___ English book",
 "img": "eb1s5-aan-englishbook.png",
 "o": [
 "a",
 "an"
 ],
 "a": 1,
 "why": {
 "en": "An comes before a vowel sound: an English book.",
 "ar": "an قبل صوت متحرك: an English book."
 }
 },
 {
 "q": "Choose: ___ cell phone",
 "img": "eb1s5-aan-cellphone.png",
 "o": [
 "a",
 "an"
 ],
 "a": 0,
 "why": {
 "en": "A comes before a consonant sound: a cell phone.",
 "ar": "a قبل صوت ساكن: a cell phone."
 }
 },
 {
 "q": "Choose: ___ pen",
 "img": "eb1s5-aan-pen.png",
 "o": [
 "a",
 "an"
 ],
 "a": 0,
 "why": {
 "en": "A comes before a consonant sound: a pen.",
 "ar": "a قبل صوت ساكن: a pen."
 }
 },
 {
 "q": "Choose: ___ pencil",
 "img": "eb1s5-aan-pencil.png",
 "o": [
 "a",
 "an"
 ],
 "a": 0,
 "why": {
 "en": "A comes before a consonant sound: a pencil.",
 "ar": "a قبل صوت ساكن: a pencil."
 }
 },
 {
 "q": "Choose: ___ eraser",
 "img": "eb1s5-aan-eraser.png",
 "o": [
 "a",
 "an"
 ],
 "a": 1,
 "why": {
 "en": "An comes before a vowel sound: an eraser.",
 "ar": "an قبل صوت متحرك: an eraser."
 }
 },
 {
 "q": "Choose: ___ watch",
 "img": "eb1s5-aan-watch.png",
 "o": [
 "a",
 "an"
 ],
 "a": 0,
 "why": {
 "en": "A comes before a consonant sound: a watch.",
 "ar": "a قبل صوت ساكن: a watch."
 }
 },
 {
 "q": "Choose: ___ umbrella",
 "img": "eb1s5-aan-umbrella.png",
 "o": [
 "a",
 "an"
 ],
 "a": 1,
 "why": {
 "en": "An comes before a vowel sound: an umbrella.",
 "ar": "an قبل صوت متحرك: an umbrella."
 }
 },
 {
 "q": "Choose: ___ wallet",
 "img": "eb1s5-aan-wallet.png",
 "o": [
 "a",
 "an"
 ],
 "a": 0,
 "why": {
 "en": "A comes before a consonant sound: a wallet.",
 "ar": "a قبل صوت ساكن: a wallet."
 }
 },
 {
 "q": "Choose: ___ bag",
 "img": "eb1s5-aan-bag.png",
 "o": [
 "a",
 "an"
 ],
 "a": 0,
 "why": {
 "en": "A comes before a consonant sound: a bag.",
 "ar": "a قبل صوت ساكن: a bag."
 }
 },
 {
 "q": "Choose: ___ laptop",
 "img": "eb1s5-aan-laptop.png",
 "o": [
 "a",
 "an"
 ],
 "a": 0,
 "why": {
 "en": "A comes before a consonant sound: a laptop.",
 "ar": "a قبل صوت ساكن: a laptop."
 }
 },
 {
 "q": "Choose: ___ online dictionary",
 "img": "eb1s5-aan-dictionary.png",
 "o": [
 "a",
 "an"
 ],
 "a": 1,
 "why": {
 "en": "An comes before a vowel sound: an online dictionary.",
 "ar": "an قبل صوت متحرك: an online dictionary."
 }
 },
 {
 "q": "Choose: ___ highlighter",
 "img": "eb1s5-aan-highlighter.png",
 "o": [
 "a",
 "an"
 ],
 "a": 0,
 "why": {
 "en": "A comes before a consonant sound: a highlighter.",
 "ar": "a قبل صوت ساكن: a highlighter."
 }
 },
 {
 "q": "Choose: ___ snack",
 "img": "eb1s5-aan-snack.png",
 "o": [
 "a",
 "an"
 ],
 "a": 0,
 "why": {
 "en": "A comes before a consonant sound: a snack.",
 "ar": "a قبل صوت ساكن: a snack."
 }
 }
 ]
 },
 {
 "id": "idcardrp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: at the reception desk",
 "ar": "تمثيل: على مكتب الاستقبال"
 },
 "lead": {
 "en": "The ID card conversation. One of you is the receptionist and asks, the other is Mark and answers with the card's own answers, then swap.",
 "ar": "محادثة كارت الهوية بتتعمل هنا. واحد موظف الاستقبال ويسأل، والتاني مارك ويجاوب بإجابات الكارت نفسه، وبعدين اتبادلوا."
 },
 "rules": {
 "en": "English only. The answers on the card are the: It's Mark, 740-555-2968, mab@cup.org, Mrs Roberts. Tick each step when you have done it.",
 "ar": "إنجليزي بس. الإجابات اللي على الكارت من الجلسة نفسها: It's Mark و 740-555-2968 و mab@cup.org و Mrs Roberts. علّم على كل خطوة بعد ما تعملها."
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
 "role": "A: the receptionist",
 "brief": "Ask the questions at the desk.",
 "tasks": [
 "Ask: What's your name?",
 "Ask: What's your middle initial?",
 "Ask: What's your phone number?",
 "Ask: What's your email address?",
 "Ask: Are you here for an English class?",
 "Ask: How are you doing?"
 ],
 "phrases": [
 "What's your name?",
 "What's your phone number?",
 "What's your email address?"
 ]
 },
 {
 "role": "B: you are Mark",
 "brief": "Answer with the ID card.",
 "tasks": [
 "Answer: It's Mark.",
 "Answer: My middle initial is A.",
 "Answer: 740-555-2968.",
 "Answer: It's mab@cup.org.",
 "Answer: Yes, I'm.",
 "Answer: Pretty good, thanks.",
 "Then swap roles."
 ],
 "phrases": [
 "It's Mark.",
 "My middle initial is A.",
 "It's mab@cup.org."
 ]
 }
 ]
 },

 { id: 'today', type: 'how', src: 'auth',
 title: { en: 'What you will do today', ar: 'ما ستفعله اليوم' },
 facts: [
 { k: { en: 'First', ar: 'أولاً' }, v: { en: 'Read the form, the questions, the classroom objects and the conversation about the class.', ar: 'اقرأ الاستمارة، والأسئلة، وحاجات الفصل، والمحادثة عن الفصل.' } },
 { k: { en: 'Then', ar: 'ثم' }, v: { en: 'Eight grammar questions and eight word questions, with the reason after each answer.', ar: 'تمانية أسئلة قواعد وتمانية أسئلة كلمات، مع السبب بعد كل إجابة.' } },
 { k: { en: 'After that', ar: 'بعد ذلك' }, v: { en: 'A new conversation at a lost property desk, then a short text about a bag.', ar: 'محادثة جديدة عند مكتب المفقودات، ثم نص قصير عن شنطة.' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Five sentences of writing, five spoken answers, eight shadowing lines, the preparation, then the story.', ar: 'خمس جمل كتابة، وخمس إجابات منطوقة، وتمانية أسطر تقليد، ثم التحضير، ثم القصة.' } }
 ],
 rulesTitle: { en: 'Before you start', ar: 'قبل أن تبدأ' },
 rules: [
 { en: 'Read the Arabic first, then the English.', ar: 'اقرأ العربية أولاً، ثم الإنجليزية.' },
 { en: 'If an answer is wrong, read the reason, then try the next one.', ar: 'إذا كانت الإجابة خطأ، اقرأ السبب، ثم تابع.' },
 { en: 'The story is the last part. It waits for you.', ar: 'القصة هي الجزء الأخير. إنها تنتظرك.' }
 ] }
];

/* ---------- 2. PRACTICE ---------- */
window.PRACTICE = {
 pass: 0.7,
 draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 vIntro: { en: 'Word questions', ar: 'أسئلة الكلمات' },
 gBody: { en: 'Every question here tests grammar only: is and are, isn\'t and aren\'t, a and an, and the little word before a place. One short line each. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس القواعد فقط: is وare وisn\'t وaren\'t و a و an، وحرف الجر قبل المكان. كل سؤال سطر قصير، وتظهر الإجابات والأسباب بعد الإرسال.' },
 vBody: { en: 'Every question here tests words only: where, now, brother, at home, pen, umbrella, and the answers people use. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس الكلمات فقط: where و now و brother و at home و pen و umbrella، والإجابات اللي الناس بتستخدمها. تظهر الإجابات والأسباب بعد الإرسال.' },
 items: [
 { id: 'g1', kind: 'mc', ctx: { en: 'About you', ar: 'عنك' }, q: 'Where ______ you now?', o: ['are', 'is', 'am', 'be'], a: 0,
 why: { en: 'you takes are: Where are you now?', ar: 'you تأخذ are: Where are you now؟' } },
 { id: 'g2', kind: 'mc', ctx: { en: 'About your brother', ar: 'عن أخوك' }, q: 'Where ______ your brother now?', o: ['is', 'are', 'am', 'be'], a: 0,
 why: { en: 'One person takes is.', ar: 'شخص واحد يأخذ is.' } },
 { id: 'g3', kind: 'mc', ctx: { en: 'Two classmates', ar: 'زميلان' }, q: 'Carmen and Suzanna ______ in the cafeteria.', o: ['are', 'is', 'am', 'be'], a: 0,
 why: { en: 'Two people take are.', ar: 'اتنين يأخذون are.' } },
 { id: 'g4', kind: 'mc', ctx: { en: 'A short answer', ar: 'إجابة قصيرة' }, q: 'Is Hiroki here today? — No, he ______.', o: ['isn\'t', 'aren\'t', 'am not', 'not is'], a: 0,
 why: { en: 'he is not = he isn\'t.', ar: 'he is not = he isn\'t.' } },
 { id: 'g5', kind: 'mc', ctx: { en: 'A short answer', ar: 'إجابة قصيرة' }, q: 'Are they in class? — No, they ______.', o: ['aren\'t', 'isn\'t', 'am not', 'not are'], a: 0,
 why: { en: 'they are not = they aren\'t.', ar: 'they are not = they aren\'t.' } },
 { id: 'g6', kind: 'mc', ctx: { en: 'In your bag', ar: 'في شنطتك' }, q: 'It\'s ______ umbrella.', o: ['an', 'a', 'the', 'two'], a: 0,
 why: { en: 'umbrella starts with a vowel sound, so an.', ar: 'umbrella تبدأ بصوت متحرك، فنقول an.' } },
 { id: 'g7', kind: 'mc', ctx: { en: 'On the desk', ar: 'على المكتب' }, q: 'It\'s ______ pen.', o: ['a', 'an', 'the', 'some'], a: 0,
 why: { en: 'pen starts with a consonant sound, so a.', ar: 'pen تبدأ بصوت ساكن، فنقول a.' } },
 { id: 'g8', kind: 'mc', ctx: { en: 'At home', ar: 'في البيت' }, q: 'My brother is ______ home now.', o: ['at', 'in', 'on', 'to'], a: 0,
 why: { en: 'The fixed phrase is at home.', ar: 'التعبير الثابت هو at home.' } },

 { id: 'v1', kind: 'mc', ctx: { en: 'A question', ar: 'سؤال' }, q: '______ are you now?', o: ['Where', 'What', 'Who', 'How'], a: 0,
 why: { en: 'Where asks about a place.', ar: 'Where تسأل عن المكان.' } },
 { id: 'v2', kind: 'mc', ctx: { en: 'Right now', ar: 'دلوقتي' }, q: 'I am in class ______.', o: ['now', 'no', 'not', 'know'], a: 0,
 why: { en: 'now means at this moment.', ar: 'now معناها في هذه اللحظة.' } },
 { id: 'v3', kind: 'mc', ctx: { en: 'Your family', ar: 'عيلتك' }, q: 'My ______ is at home now.', o: ['brother', 'umbrella', 'pen', 'class'], a: 0,
 why: { en: 'A brother is a person; an umbrella and a pen are things.', ar: 'brother شخص، وumbrella وpen أشياء.' } },
 { id: 'v4', kind: 'mc', ctx: { en: 'In your bag', ar: 'في شنطتك' }, q: 'I write with a ______.', o: ['pen', 'umbrella', 'book', 'bag'], a: 0,
 why: { en: 'You write with a pen.', ar: 'بتكتب بقلم.' } },
 { id: 'v5', kind: 'mc', ctx: { en: 'When it rains', ar: 'لما تمطر' }, q: 'When it rains, I open my ______.', o: ['umbrella', 'pen', 'book', 'ID card'], a: 0,
 why: { en: 'An umbrella keeps the rain off you.', ar: 'الشمسية بتحميك من المطر.' } },
 { id: 'v6', kind: 'mc', ctx: { en: 'At the library', ar: 'في المكتبة' }, q: 'A person who pays to join a library is a ______.', o: ['member', 'teacher', 'student', 'card'], a: 0,
 why: { en: 'The man asks "Are you a member of the library?"', ar: 'الموظف يسأل "Are you a member of the club؟"' } },
 { id: 'v7', kind: 'mc', ctx: { en: 'On a form', ar: 'في استمارة' }, q: 'Mark\'s middle ______ is A.', o: ['initial', 'name', 'number', 'address'], a: 0,
 why: { en: 'A middle initial is one letter.', ar: 'الـ middle initial حرف واحد.' } },
 { id: 'v8', kind: 'mc', ctx: { en: 'A greeting', ar: 'تحية' }, q: 'How are you doing? — ______', o: ['Pretty good, thanks.', 'It\'s a pen.', 'At home.', 'Yes, I am.'], a: 0,
 why: { en: 'How are you doing? is answered with Pretty good, thanks.', ar: 'How are you doing؟ يُجاب عنها بـ Pretty good, thanks.' } }
 ]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: at the lost property desk",
  "ar": "الاستماع: عند مكتب المفقودات"
 },
 "sub": {
  "en": "A new conversation, then five questions.",
  "ar": "محادثة جديدة، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "A woman has lost her bag at a station and asks where it is. It is not the conversation from the lecture: new people, new place, the same English.",
  "ar": "ست ضيّعت شنطتها في المحطة وتسأل هي فين. هذه ليست محادثة الشرح: أشخاص جدد ومكان جديد، ونفس الإنجليزية."
 },
 "src": {
  "en": "Written for this session, using where is / where are and a/an from the lecture.",
  "ar": "مكتوبة لهذه الجلسة، وتستخدم Where is و Where are و a و an من الشرح."
 },
 "pass": 0.6,
 "people": {
  "Dina": {
   "en": "Dina",
   "ar": "دينا"
  },
  "Hany": {
   "en": "Hany",
   "ar": "هاني"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "Listen for three things: what the bag looks like, where it is, and what is inside it.",
    "ar": "استمع لتلاتة أشياء: الشنطة شكلها إيه، وهي فين، وإيه اللي جواها."
   },
   "phrase": "Is there a name inside?",
   "line": "l4",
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
    "en": "\"Is there a\" runs together as /ɪz ðərə/, and the question rises on \"inside\".",
    "ar": "«Is there a» بتتقال /ɪz ðərə/، والسؤال بيطلع عند inside."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "eb1s5-talk.mp3",
  "note": {
   "en": "Play it twice before the questions.",
   "ar": "شغّلها مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "start": 0,
    "end": 2.84,
    "who": "Hany",
    "text": "Good morning. I lost my bag.",
    "ar": "صباح الخير. أنا ضيّعت شنطتي.",
    "tip": {
     "en": "Good morning flat, then lost is stressed.",
     "ar": "Good morning بلا نبر، والنبر على lost."
    }
   },
   {
    "id": "l2",
    "start": 3.09,
    "end": 4.65,
    "who": "Dina",
    "text": "What colour is it?",
    "ar": "لونها إيه؟",
    "tip": {
     "en": "The question rises on colour.",
     "ar": "السؤال يرتفع على colour."
    }
   },
   {
    "id": "l3",
    "start": 4.9,
    "end": 8.7,
    "who": "Hany",
    "text": "It is black, and it is very old.",
    "ar": "لونها أسود، وهي قديمة جداً.",
    "tip": {
     "en": "Two short sentences, falling at the end.",
     "ar": "جملتان قصيرتان تنزلان في النهاية."
    }
   },
   {
    "id": "l4",
    "start": 8.95,
    "end": 10.99,
    "who": "Dina",
    "text": "Is there a name inside?",
    "ar": "في اسم جواها؟",
    "tip": {
     "en": "Rise on inside.",
     "ar": "ارفع صوتك على inside."
    }
   },
   {
    "id": "l5",
    "start": 11.24,
    "end": 17.28,
    "who": "Hany",
    "text": "Yes. There is a pen and a book, and my ID card.",
    "ar": "أيوه. في قلم وكتاب، وكارت هويتي.",
    "tip": {
     "en": "List them slowly, with a small stop between.",
     "ar": "اذكرهم ببطء، مع وقفة صغيرة بينهم."
    }
   },
   {
    "id": "l6",
    "start": 17.53,
    "end": 20.57,
    "who": "Dina",
    "text": "Here it is. It is under the desk.",
    "ar": "أهي. هي تحت المكتب.",
    "tip": {
     "en": "Stress HERE and UNDER.",
     "ar": "شدّد على HERE و UNDER."
    }
   },
   {
    "id": "l7",
    "start": 20.82,
    "end": 22.9,
    "who": "Hany",
    "text": "Thank you very much!",
    "ar": "شكراً جزيلاً!",
    "tip": {
     "en": "Warm, and falling at the end.",
     "ar": "دافئة وتنزل في النهاية."
    }
   },
   {
    "id": "l8",
    "start": 23.15,
    "end": 25.71,
    "who": "Dina",
    "text": "You are welcome. Have a good day.",
    "ar": "على الرحب والسعة. يوم سعيد.",
    "tip": {
     "en": "One block, then a small fall on day.",
     "ar": "كتلة واحدة، ثم نزول صغير على day."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "where",
   "q": {
    "en": "Where are they?",
    "ar": "أين هما؟"
   },
   "o": [
    "At the lost property desk in a station",
    "At the clinic desk",
    "At the library desk",
    "In a classroom"
   ],
   "a": 0,
   "why": {
    "en": "The situation: a lost bag, and a desk that keeps lost things.",
    "ar": "الموقف: شنطة ضايعة، ومكتب بيحفظ المفقودات."
   }
  },
  {
   "id": "q2",
   "item": "colour",
   "q": {
    "en": "What colour is the bag?",
    "ar": "ما لون الشنطة؟"
   },
   "o": [
    "Black",
    "Brown",
    "Blue",
    "White"
   ],
   "a": 0,
   "why": {
    "en": "Hany says \"It is black.\"",
    "ar": "هاني يقول \"It is black.\""
   }
  },
  {
   "id": "q3",
   "item": "inside",
   "q": {
    "en": "What is inside the bag?",
    "ar": "ماذا يوجد داخل الشنطة؟"
   },
   "o": [
    "A pen, a book and an ID card",
    "A pen and an umbrella",
    "A book and a phone",
    "An ID card only"
   ],
   "a": 0,
   "why": {
    "en": "He says \"There is a pen and a book, and my ID card.\"",
    "ar": "يقول \"There is a pen and a book, and my ID card.\""
   }
  },
  {
   "id": "q4",
   "item": "where2",
   "q": {
    "en": "Where is the bag?",
    "ar": "أين الشنطة؟"
   },
   "o": [
    "Under the desk",
    "On the desk",
    "In the car",
    "In the cafeteria"
   ],
   "a": 0,
   "why": {
    "en": "Dina says \"It is under the desk.\"",
    "ar": "دينا تقول \"It is under the desk.\""
   }
  },
  {
   "id": "q5",
   "item": "who",
   "q": {
    "en": "Who is Dina?",
    "ar": "من هي دينا؟"
   },
   "o": [
    "The woman at the desk",
    "Hany's sister",
    "A teacher",
    "A student"
   ],
   "a": 0,
   "why": {
    "en": "She works at the desk and finds the bag.",
    "ar": "هي اللي على المكتب وهي اللي لقيت الشنطة."
   }
  }
 ]
};

/* ---------- 4. READING ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'Where is my bag?', ar: 'شنطتي فين؟' },
 text: [
 'Samir is at school. It is nine in the morning and he is in class.',
 'He looks in his bag. There is a pen and a book, but there is no pencil case.',
 'He says to his teacher, I am sorry. My pencil case is not here. Where is it?',
 'The teacher says, Is it in your other bag? Samir says, No, it is not.',
 'A boy at the back of the class says, It is under your chair!',
 'Samir looks under the chair. The pencil case is there, with two pens and an eraser.',
 'Samir says, Thank you! It is here. I am happy now.'
 ],
 textAr: [
 'سمير في المدرسة. الساعة تسعة الصبح وهو في الفصل.',
 'يبص في شنطته. في قلم وكتاب، بس مفيش مقلمة.',
 'يقول لمدرّسه: أنا آسف. مقلمتي مش هنا. هي فين؟',
 'المدرّس يقول: هي في شنطتك التانية؟ سمير يقول: لا، مش فيها.',
 'ولد في آخر الفصل يقول: هي تحت الكرسي بتاعك!',
 'سمير يبص تحت الكرسي. المقلمة هناك، ومعاها قلمين وأستيكة.',
 'سمير يقول: شكراً! هي هنا. أنا مبسوط دلوقتي.'
 ],
 qs: [
 { id: 'r1', q: 'Where is Samir?', qAr: 'أين سمير؟', o: ['In class at school', 'At home', 'At the library', 'At the clinic'], a: 0,
 why: { en: 'The text says "he is in class" at school.', ar: 'النص يقول إنه في الفصل في المدرسة.' } },
 { id: 'r2', q: 'What is missing?', qAr: 'ما الشيء الناقص؟', o: ['His pencil case', 'His book', 'His bag', 'His pen'], a: 0,
 why: { en: 'The text says "there is no pencil case".', ar: 'النص يقول إن مفيش مقلمة.' } },
 { id: 'r3', q: 'Where is the pencil case?', qAr: 'أين المقلمة؟', o: ['Under the chair', 'In the other bag', 'On the desk', 'In the teacher\'s bag'], a: 0,
 why: { en: 'A boy says "It is under your chair!" and it is there.', ar: 'ولد يقول إنها تحت الكرسي، وهي فعلاً هناك.' } },
 { id: 'r4', q: 'What is in the pencil case?', qAr: 'ماذا يوجد في المقلمة؟', o: ['Two pens and an eraser', 'A pen and a book', 'An ID card', 'A phone'], a: 0,
 why: { en: 'The text says "with two pens and an eraser".', ar: 'النص يقول إن معاها قلمين وأستيكة.' } },
 { id: 'r5', q: 'How does Samir feel at the end?', qAr: 'كيف يشعر سمير في النهاية؟', o: ['Happy', 'Sad', 'Angry', 'Tired'], a: 0,
 why: { en: 'He says "I am happy now."', ar: 'يقول "I am happy now."' } }
 ],
 personal: { minWords: 10, en: 'Write two sentences: where you are now, and what is in your bag.', ar: 'اكتب جملتين: أنت فين دلوقتي، وإيه اللي في شنطتك.' },
 personalHint: { en: 'Your teacher will read this.', ar: 'معلمك سيقرأ هذا.' }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 5, minWords: 25, needPhrases: 2,
 prompt: { en: 'Write five sentences: where you are now, and what is in your bag.', ar: 'اكتب خمس جمل: أنت فين دلوقتي، وإيه اللي في شنطتك.' },
 help: [
 { en: 'Start with where you are now.', ar: 'ابدأ بأنك فين دلوقتي.' },
 { en: 'Then say where your brother or your friend is.', ar: 'ثم قُل أخوك أو صاحبك فين.' },
 { en: 'Finish with three things in your bag, with a or an.', ar: 'اختم بتلات حاجات في شنطتك، مع a أو an.' }
 ],
 starters: ['I am at school now.', 'My brother is at home.', 'My bag is here.', 'In my bag there is a …', 'There is an …'],
 phrases: ['i am', 'at school', 'at home', 'in my bag', 'there is a', 'there is an'],
 modelAr: [
 'أنا في المدرسة دلوقتي.',
 'أخويا في البيت.',
 'شنطتي معايا.',
 'في شنطتي قلم وكتاب.',
 'وفي كمان شمسية.'
 ],
 model: [
 'I am at school now.',
 'My brother is at home.',
 'My bag is with me.',
 'In my bag there is a pen and a book.',
 'There is an umbrella too.'
 ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 15, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'Where are you now, and where is your best friend?', qAr: 'أنت فين دلوقتي، وصاحبك فين؟', use: ['I am …', 'He is …', 'She is …'], model: 'I am in class now. My best friend is at home.', modelAr: 'أنا في الفصل دلوقتي. أعز صاحب ليا في البيت.' },
 { id: 's2', q: 'Where is your brother or your sister now?', qAr: 'أخوك أو أختك فين دلوقتي؟', use: ['He is …', 'She is …'], model: 'My brother is at work now. My sister is at school.', modelAr: 'أخويا في الشغل دلوقتي. وأختي في المدرسة.' },
 { id: 's3', q: 'What is in your bag? Say three things.', qAr: 'إيه اللي في شنطتك؟ قُل تلات حاجات.', use: ['There is a …', 'There is an …'], model: 'In my bag there is a pen, a book and an umbrella.', modelAr: 'في شنطتي قلم وكتاب وشمسية.' },
 { id: 's4', q: 'Ask your teacher where two classmates are.', qAr: 'اسأل مدرّسك عن مكان زميلين.', use: ['Where is …?', 'Where are …?'], model: 'Where is Ahmed? Where are Mona and Sara?', modelAr: 'أحمد فين؟ ومنى وسارة فين؟' },
 { id: 's5', q: 'You lost your bag at the station. What do you say at the desk?', qAr: 'ضيّعت شنطتك في المحطة. تقول إيه عند المكتب؟', use: ['I lost my bag.', 'It is black.', 'Thank you.'], model: 'Good morning. I lost my bag. It is black, and my ID card is inside.', modelAr: 'صباح الخير. أنا ضيّعت شنطتي. لونها أسود، وكارت هويتي جواها.' }
 ],
 tips: [
 { en: 'Say the English first, slowly. Arabic is only for thinking.', ar: 'قل الإنجليزية أولاً وببطء. العربية للتفكير فقط.', modelAr: 'ابدأ بالمكان، ثم الشخص، ثم الحاجات.' },
 { en: 'is for one, are for two or more.', ar: 'is لواحد، وare لاتنين أو أكثر.' },
 { en: 'If you stop, start again with where you are. Keep going.', ar: 'إذا توقفت، ابدأ من مكانك مرة أخرى. واصل.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'eb1s5-talk.mp3',
 lines: [
 { id: 'l01', slow: 'eb1s5-l01-slow.wav', start: 0.00, end: 0.79, who: 'Hany', text: 'Good morning.', ar: 'صباح الخير.',
 tip: { en: 'Flat and warm; the stress is on MORN.', ar: 'بلا نبر وبدفء، والنبر على MORN.' } },
 { id: 'l02', slow: 'eb1s5-l02-slow.wav', start: 1.00, end: 2.50, who: 'Hany', text: 'I lost my bag.', ar: 'أنا ضيّعت شنطتي.',
 tip: { en: 'Stress LOST, then let the sentence fall.', ar: 'شدّد على LOST، ثم أنزل الجملة.' } },
 { id: 'l03', slow: 'eb1s5-l03-slow.wav', start: 3.09, end: 4.65, who: 'Dina', text: 'What colour is it?', ar: 'لونها إيه؟',
 tip: { en: 'The voice rises on colour.', ar: 'الصوت يرتفع على colour.' } },
 { id: 'l04', slow: 'eb1s5-l04-slow.wav', start: 4.90, end: 8.70, who: 'Hany', text: 'It is black, and it is very old.', ar: 'لونها أسود، وهي قديمة جداً.',
 tip: { en: 'Two short sentences, falling at the end.', ar: 'جملتان قصيرتان تنزلان في النهاية.' } },
 { id: 'l05', slow: 'eb1s5-l05-slow.wav', start: 8.95, end: 10.99, who: 'Dina', text: 'Is there a name inside?', ar: 'في اسم جواها؟',
 tip: { en: 'Rise on inside.', ar: 'ارفع صوتك على inside.' } },
 { id: 'l06', slow: 'eb1s5-l06-slow.wav', start: 12.19, end: 16.94, who: 'Hany', text: 'There is a pen and a book, and my ID card.', ar: 'في قلم وكتاب، وكارت هويتي.',
 tip: { en: 'List slowly, with a small stop between.', ar: 'اذكرهم ببطء، مع وقفة صغيرة بينهم.' } },
 { id: 'l07', slow: 'eb1s5-l07-slow.wav', start: 17.53, end: 20.57, who: 'Dina', text: 'Here it is. It is under the desk.', ar: 'أهي. هي تحت المكتب.',
 tip: { en: 'Stress HERE and UNDER.', ar: 'شدّد على HERE و UNDER.' } },
 { id: 'l08', slow: 'eb1s5-l08-slow.wav', start: 23.15, end: 25.71, who: 'Dina', text: 'You are welcome. Have a good day.', ar: 'على الرحب والسعة. يوم سعيد.',
 tip: { en: 'One block, then a small fall on day.', ar: 'كتلة واحدة، ثم نزول صغير على day.' } }
 ],
 src: { en: 'The same new conversation you heard in Listening: Hany and Dina at the lost property desk.', ar: 'نفس المحادثة الجديدة التي سمعتها في الاستماع: هاني ودينا عند مكتب المفقودات.' }
};

/* ---------- 8. PREPARATION FOR SESSION 6 ---------- */
window.PREP = {
 "next": 6,
 "title": {
  "en": "Words to memorise before the next session",
  "ar": "كلمات تحفظها قبل الجلسة الجاية"
 },
 "lead": {
  "en": "Six words from the pre-session page, and the seven sentences that use them. Say each one out loud three times.",
  "ar": "ست كلمات من جزء التحضير، والسبع جمل اللي تستخدمها. قُل كل واحدة بصوت عالٍ تلات مرات."
 },
 "vocab": [
  {
   "en": "He is Johnny Depp.",
   "ar": "هو جوني ديب.",
   "pct": 100,
   "ex": "",
   "src": "next"
  },
  {
   "en": "He is an actor.",
   "ar": "هو ممثل.",
   "pct": 90,
   "ex": "",
   "src": "next"
  },
  {
   "en": "His movies are great.",
   "ar": "أفلامه تحفة.",
   "pct": 80,
   "ex": "",
   "src": "next"
  },
  {
   "en": "He is American.",
   "ar": "هو أمريكي.",
   "pct": 70,
   "ex": "",
   "src": "next"
  },
  {
   "en": "Her name is Adele.",
   "ar": "اسمها أديل.",
   "pct": 60,
   "ex": "",
   "src": "next"
  },
  {
   "en": "She is a popular singer.",
   "ar": "هي مغنية مشهورة.",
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
  "file": "eb1s5-prep-v2.mp4",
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
    "Mona",
    "Tarek",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Mona speaks first.",
    "ar": "Mona هو أول من يتكلم."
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
    "en": "Two people speak: Mona and Tarek.",
    "ar": "شخصان يتكلمان: Mona وTarek."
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
   "q": "Which word means \"هو جوني ديب.\"?",
   "o": [
    "He is an actor.",
    "He is American.",
    "His movies are great.",
    "He is Johnny Depp."
   ],
   "a": 3,
   "why": {
    "en": "He is Johnny Depp. means هو جوني ديب..",
    "ar": "He is Johnny Depp. معناها هو جوني ديب.."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"هو ممثل.\"?",
   "o": [
    "His movies are great.",
    "He is an actor.",
    "He is Johnny Depp.",
    "He is American."
   ],
   "a": 1,
   "why": {
    "en": "He is an actor. means هو ممثل..",
    "ar": "He is an actor. معناها هو ممثل.."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"أفلامه تحفة.\"?",
   "o": [
    "He is American.",
    "His movies are great.",
    "He is Johnny Depp.",
    "He is an actor."
   ],
   "a": 1,
   "why": {
    "en": "His movies are great. means أفلامه تحفة..",
    "ar": "His movies are great. معناها أفلامه تحفة.."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"هو أمريكي.\"?",
   "o": [
    "His movies are great.",
    "He is an actor.",
    "He is American.",
    "He is Johnny Depp."
   ],
   "a": 2,
   "why": {
    "en": "He is American. means هو أمريكي..",
    "ar": "He is American. معناها هو أمريكي.."
   }
  }
 ],
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "marks": [
  "He is Johnny Depp.",
  "He is an actor.",
  "His movies are great.",
  "He is American.",
  "Her name is Adele.",
  "She is a popular singer."
 ],
 "dialogue": [
  {
   "who": "Mona",
   "text": "Who is your favourite actor?",
   "ar": "مين ممثلك المفضل؟",
   "audio": "prep-eb1s5-s01.mp3"
  },
  {
   "who": "Tarek",
   "text": "He is Idris Elba. He is an actor from London.",
   "ar": "هو إدريس إلبا. ممثل من لندن.",
   "audio": "prep-eb1s5-s02.mp3"
  },
  {
   "who": "Mona",
   "text": "Her name is Adele. She is a popular singer.",
   "ar": "اسمها أديل. مغنية مشهورة.",
   "audio": "prep-eb1s5-s03.mp3"
  },
  {
   "who": "Tarek",
   "text": "Her songs are great.",
   "ar": "أغانيها حلوة.",
   "audio": "prep-eb1s5-s04.mp3"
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
   "en": "2 people speak: Mona and Tarek.",
   "ar": "2 أشخاص بيتكلموا: Mona و Tarek."
  }
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true
};

/* ---------- 9. THE STORY, PART FIVE ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 {
 id: 'p5', session: 5, file: 'story-p5.mp4', poster: 'story-p5.jpg',
 line: { en: 'The donkey goes to town', ar: 'الحمار يروح السوق' },
 qs: [
 { id: 'p5q1', q: 'Where do they go the next day?', o: ['Into town', 'To the market by the sea', 'To the big house', 'To the school'], a: 0,
 why: { en: 'The story says "So the next day they walk into town."', ar: 'القصة تقول إنهم في اليوم التالي مشوا للسوق.' } },
 { id: 'p5q2', q: 'What do people say about the donkey?', o: ['He is too thin and too old', 'He is very fast', 'He is very beautiful', 'He is too big'], a: 0,
 why: { en: 'They say "\'He\'s too thin!\'" and "\'He\'s too old!\'"', ar: 'يقولون إنه نحيف جداً وعجوز جداً.' } },
 { id: 'p5q3', q: 'What does Mansour tell his uncle to do?', o: ['Sell the donkey to him', 'Go home', 'Buy a horse', 'Ask the farmer for hay'], a: 0,
 why: { en: 'Mansour says "\'Here, Uncle,\' says Mansour. \'Sell your donkey to me.\'"', ar: 'منصور يقول لعمه: بيع الحمار ليّا.' } },
 { id: 'p5q4', q: 'What does the uncle call Mansour?', o: ['A good boy', 'A rich man', 'A farmer', 'A teacher'], a: 0,
 why: { en: 'The uncle says "\'You are a good boy!\'"', ar: 'العم يقول له إنه ولد طيب.' } },
 { id: 'p5q5', q: 'What does Mansour have after that?', o: ['Only the donkey, and no money', 'Five hundred coins', 'A big house', 'A new job'], a: 0,
 why: { en: 'The story says "But Mansour has no money now. He only has the donkey."', ar: 'القصة تقول إن منصور مبقاش معاه فلوس، ومعه الحمار بس.' } }
 ]
 }
 ]
};

/* Spaced retrieval: old language, new situations. */
window.RETRIEVAL = {
 "title": {
  "en": "Spaced retrieval",
  "ar": "الاسترجاع المتباعد"
 },
 "intro": {
  "en": "Language from earlier sessions, in situations it has never been in. Answer from memory first: the reasons come after you answer.",
  "ar": "لغة من جلسات سابقة في مواقف عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد الإجابة."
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
     "q": "At the photography club: \"Is she a ___ of this club?\"  \"Yes, she is.\"",
     "o": [
      "member",
      "letter",
      "initial",
      "teacher"
     ],
     "a": 0,
     "why": {
      "en": "Someone who belongs to a club is a member.",
      "ar": "اللي بينتمي لنادي اسمه member."
     }
    },
    {
     "id": "d1b",
     "type": "choose",
     "q": "The form asks for one letter from the middle name. \"My middle ___ is N.\"",
     "o": [
      "name",
      "initial",
      "number",
      "member"
     ],
     "a": 1,
     "why": {
      "en": "A single letter from a name is an initial.",
      "ar": "حرف واحد من الاسم اسمه initial."
     }
    },
    {
     "id": "d1c",
     "type": "correct",
     "q": "Which line asks about the teacher correctly?",
     "o": [
      "Who your teacher is?",
      "Who is your teacher?",
      "What your teacher?",
      "Where is your teacher name?"
     ],
     "a": 1,
     "why": {
      "en": "\"Who is your teacher?\" is the question form.",
      "ar": "\"Who is your teacher?\" هي صيغة السؤال."
     }
    },
    {
     "id": "d1d",
     "type": "gap",
     "q": "\"Are you a student here?\"  \"No, I ___ not.\"",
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
  "d3": {
   "from": {
    "en": "three sessions back",
    "ar": "تلات جلسات لورا"
   },
   "items": [
    {
     "id": "d3a",
     "type": "gap",
     "q": "The club form has three boxes: first name, middle name and ___ name.",
     "o": [
      "full",
      "last",
      "letter",
      "initial"
     ],
     "a": 1,
     "why": {
      "en": "After the first and middle names comes the last name.",
      "ar": "بعد الاسم الأول والأوسط بيجي الاسم الأخير."
     }
    },
    {
     "id": "d3b",
     "type": "choose",
     "q": "\"What is your ___ name?\"  \"It is Zaki.\"",
     "o": [
      "full",
      "middle",
      "last",
      "first"
     ],
     "a": 2,
     "why": {
      "en": "The answer \"Zaki\" is the family name, so the question asks for the last name.",
      "ar": "الإجابة \"Zaki\" اسم العائلة، فالسؤال بيطلب الاسم الأخير."
     }
    },
    {
     "id": "d3c",
     "type": "correct",
     "q": "Which line gives a whole name?",
     "o": [
      "Rasha Sobhy Zaki",
      "Rasha",
      "Zaki",
      "Sobhy"
     ],
     "a": 0,
     "why": {
      "en": "A full name has the first, middle and last name together.",
      "ar": "الاسم الكامل فيه الأول والأوسط والأخير مع بعض."
     }
    },
    {
     "id": "d3d",
     "type": "gap",
     "q": "Two members join in the morning and three in the evening. That is ___ members.",
     "o": [
      "four",
      "five",
      "six",
      "seven"
     ],
     "a": 1,
     "why": {
      "en": "Two and three make five.",
      "ar": "اتنين وتلاتة يساووا خمسة."
     }
    }
   ]
  }
 },
 "reading": {
  "from": {
   "en": "the last session and three sessions back",
   "ar": "الجلسة اللي فاتت وتلات جلسات لورا"
  },
  "text": [
   "At the photography club, the secretary opens a new page for each member. She writes the full name, the middle initial and the teacher who invited them, then asks: \"Are you a student at the school too?\"",
   "Rasha Sobhy Zaki answers no, she is not. Her friend joins in the evening with two cousins, so three new members sign that day. The secretary writes their last name in the same box every time."
  ],
  "qs": [
   {
    "q": "What does the secretary write for each member?",
    "o": [
     "Only the first name",
     "The full name, the middle initial and the teacher who invited them",
     "The address and the phone number",
     "The name of the club"
    ],
    "a": 1,
    "why": {
     "en": "The passage lists those three things.",
     "ar": "النص بيذكر التلاتة دول."
    }
   },
   {
    "q": "How many new members sign that day?",
    "o": [
     "Two",
     "Three",
     "Five",
     "Six"
    ],
    "a": 1,
    "why": {
     "en": "Rasha plus two cousins makes three.",
     "ar": "هالة واتنين من أولاد عمها يساووا تلاتة."
    }
   },
   {
    "q": "Is Rasha a student at the school?",
    "o": [
     "Yes, she is",
     "No, she is not",
     "She does not say",
     "She is a teacher"
    ],
    "a": 1,
    "why": {
     "en": "She answers no, she is not.",
     "ar": "هي بترد لأ، مش طالبة."
    }
   }
  ]
 },
 "sourceLine": {
  "en": "the last session and earlier sessions of this level",
  "ar": "الجلسة اللي فاتت وجلسات أقدم من نفس المستوى"
 }
};
