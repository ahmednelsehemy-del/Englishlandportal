/* EB1, Session 3. The content file for one session, fetched when a student opens it.
 Its own session from the EB1 folder: Lesson 2, names (first, middle, last), and the
 pre-session sentences from EB1-PreSession3.
 Arabic does more of the work than in Level 2: every instruction, every meaning and every
 pronunciation help is in Arabic first, because these students cannot read an English instruction yet.
 src: "session" = taken from the EB1 Session 3 session
 "auth" = written for this session, in the same shape */
window.SESSION_KEY = 'eb1s3';
window.SESSION_LEVEL = 1;
window.SESSION_N = 3;
window.COURSE = 'EB1';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep', 'story'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'how', type: 'how', src: 'auth',
 title: { en: 'How this session works', ar: 'كيف تعمل هذه الجلسة' },
 facts: [
 { k: { en: 'Your level', ar: 'مستواك' }, v: { en: 'A1, the first step', ar: 'A1، أول خطوة' } },
 { k: { en: 'This session', ar: 'هذه الجلسة' }, v: { en: 'Your name: first, middle, last, and how to spell it', ar: 'اسمك: الأول والأوسط والعائلة، وإزاي تتهجّاه' } },
 { k: { en: 'The words', ar: 'الكلمات' }, v: { en: 'First name, last name, spell, class, room, here', ar: 'الاسم الأول، اسم العائلة، يتهجّى، فصل، قاعة، هنا' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Do every part in order. Say every English sentence out loud.', ar: 'أنجز كل جزء بالترتيب. قُل كل جملة إنجليزية بصوت عالٍ.' } },
 { k: { en: 'The order', ar: 'الترتيب' }, v: { en: 'Lecture, grammar, words, listening, reading, writing, speaking, shadowing, preparation, then the story', ar: 'الشرح، ثم القواعد، ثم الكلمات، ثم الاستماع، ثم القراءة، ثم الكتابة، ثم التحدث، ثم التقليد، ثم التحضير، ثم القصة' } }
 ],
 rulesTitle: { en: 'Three things to remember', ar: 'ثلاثة أشياء تذكّرها' },
 rules: [
 { en: 'You do not need to understand every word. Understand the sentence.', ar: 'لست مضطراً لفهم كل كلمة. افهم الجملة.' },
 { en: 'Every answer shows the reason after you choose, in Arabic.', ar: 'كل إجابة تُظهر السبب بعد اختيارك، بالعربية.' },
 { en: 'Nothing here is timed. Take the time you need.', ar: 'لا شيء هنا محدد بوقت. خُذ وقتك.' }
 ] },

 { id: 'names1', type: 'clip', src: 'session',
 title: { en: 'Listen: three people give their names', ar: 'استمع: ثلاثة أشخاص يقولون أسماءهم' },
 lead: { en: 'The recording. Three people fill in a form. Listen for the first name, the middle name and the last name.', ar: 'التسجيل، تمرين 1A. ثلاثة أشخاص يملأون استمارة. استمع للاسم الأول والاسم الأوسط واسم العائلة.' },
 audio: 'eb1s3-ex1a.mp3',
 lines: [
 { en: 'Hi, I\'m Liz. Liz Kim.', ar: 'أهلاً، أنا ليز. ليز كيم.' },
 { en: 'My first name is Elizabeth, but everyone calls me Liz.', ar: 'اسمي الأول إليزابيث، لكن كل الناس ينادونني ليز.' },
 { en: 'Hi. My name is Don. My full name is Don Allan Ray Tanner.', ar: 'أهلاً. اسمي دون. اسمي الكامل دون آلان راي تانر.' },
 { en: 'My nickname is Dart.', ar: 'اسم الدلع بتاعي دارت.' },
 { en: 'Hello. I\'m Ana Sanchez. My first name is Maria.', ar: 'مرحباً. أنا آنا سانشيز. اسمي الأول ماريا.' },
 { en: 'Ana is my middle name.', ar: 'آنا هو اسمي الأوسط.' },
 { en: 'Liz Kim is single. Ana Sanchez is married.', ar: 'ليز كيم آنسة. آنا سانشيز متزوجة.' },
 { en: 'So we say Ms. Kim, and Ms. or Mrs. Sanchez.', ar: 'فنقول Ms. Kim، و Ms. أو Mrs. Sanchez.' }
 ] },

 { id: 'partsofname', type: 'phrases', src: 'session',
 title: { en: 'The parts of a name', ar: 'أجزاء الاسم' },
 lead: { en: 'English names have three parts. Tap each line to hear it.', ar: 'الاسم الإنجليزي له ثلاثة أجزاء. المس كل سطر لتسمعه.' },
 items: [
 { en: 'first name', ar: 'الاسم الأول' },
 { en: 'middle name', ar: 'الاسم الأوسط' },
 { en: 'last name', ar: 'اسم العائلة' },
 { en: 'full name', ar: 'الاسم الكامل' },
 { en: 'nickname', ar: 'اسم الدلع' },
 { en: 'everyone calls me …', ar: 'كل الناس ينادونني …' },
 { en: 'Mr. / Mrs. / Ms. / Miss', ar: 'ألقاب: للسيد / للسيدة المتزوجة / للسيدة عموماً / للآنسة' },
 { en: 'How do you spell it?', ar: 'إزاي تتهجّاه؟' }
 ] },

 { id: 'spell', type: 'clip', src: 'session',
 title: { en: 'Listen: how do you spell that?', ar: 'استمع: إزاي تتهجّى الاسم؟' },
 lead: { en: 'The recording. One person asks, the other spells the name letter by letter.', ar: 'التسجيل، تمرين 1D. واحد يسأل والتاني يتهجّى الاسم حرف حرف.' },
 audio: 'eb1s3-ex1d.mp3',
 lines: [
 { en: 'What\'s your name?', ar: 'اسمك إيه؟' },
 { en: 'Catherine Ravelli.', ar: 'كاثرين رافيلي.' },
 { en: 'How do you spell Catherine?', ar: 'إزاي تتهجّى كاثرين؟' },
 { en: 'C-A-T-H-E-R-I-N-E.', ar: 'C-A-T-H-E-R-I-N-E.' },
 { en: 'Thanks. And your last name?', ar: 'شكراً. واسم العائلة؟' },
 { en: 'R-A-V-E-L-L-I.', ar: 'R-A-V-E-L-L-I.' }
 ] },

 { id: 'registration', type: 'clip', src: 'session',
 title: { en: 'Listen: at the class registration', ar: 'استمع: عند تسجيل الفصل' },
 lead: { en: 'The recording. Mr. Martin registers two students, Carmen and Jenny. One of them is in the wrong room.', ar: 'التسجيل، تمرين 2A. مستر مارتن يسجّل طالبين: كارمن وجيني. واحدة منهم في القاعة الغلط.' },
 audio: 'eb1s3-ex2a.mp3',
 lines: [
 { en: 'Good morning. Are you here for an English class?', ar: 'صباح الخير. أنت هنا عشان حصة إنجليزي؟' },
 { en: 'Yes, I am. I\'m Carmen Rivera.', ar: 'أيوه. أنا كارمن ريفيرا.' },
 { en: 'OK. You\'re in Room B.', ar: 'حسناً. أنت في قاعة B.' },
 { en: 'And I\'m Jenny.', ar: 'وأنا جيني.' },
 { en: 'Are you Jenny Loo?', ar: 'أنت جيني لو؟' },
 { en: 'No, I\'m not. I\'m Jenny Lim. Am I in Room B, too?', ar: 'لا. أنا جيني ليم. وأنا كمان في قاعة B؟' },
 { en: 'Yes … Wait — no, you\'re not. You\'re in Room G.', ar: 'أيوه … استنى، لا. أنت في قاعة G.' },
 { en: 'Oh, no! Carmen, we\'re not in the same class!', ar: 'يا خبر! كارمن، إحنا مش في نفس الفصل!' }
 ] },

 { id: 'phrases', type: 'phrases', src: 'session',
 title: { en: 'The three lines you need in class', ar: 'التلات جمل اللي تحتاجها في الفصل' },
 lead: { en: 'Say each one three times, then use it with the person next to you.', ar: 'قُل كل واحدة تلات مرات، ثم استخدمها مع اللي جانبك.' },
 items: [
 { en: 'I am here for an English class.', ar: 'أنا هنا عشان حصة إنجليزي.' },
 { en: 'Are you Ahmed?', ar: 'أنت أحمد؟' },
 { en: 'We are in the same class.', ar: 'إحنا في نفس الفصل.' },
 { en: 'We are not in the same class.', ar: 'إحنا مش في نفس الفصل.' },
 { en: 'I am in Room B.', ar: 'أنا في قاعة B.' },
 { en: 'Am I late?', ar: 'أنا متأخر؟' }
 ] },

 { id: 'be', type: 'grammar', src: 'session',
 title: { en: 'Grammar: be with I, we and you', ar: 'القواعد: فعل be مع I وwe وyou' },
 lead: { en: 'A statement, a negative, a question and a short answer. Read each pair out loud twice.', ar: 'جملة، ونفي، وسؤال، وإجابة قصيرة. اقرأ كل زوج بصوت عالٍ مرتين.' },
 rows: [
 { q: 'Are you here for an English class?', a: 'Yes, I am.' },
 { q: 'Are you Jenny Loo?', a: 'No, I am not.' },
 { q: 'Am I in room B too?', a: 'Yes, you are.' },
 { q: 'Am I late?', a: 'No, you aren\'t.' },
 { q: 'We are in different classes.', a: 'We aren\'t in the same class.' }
 ],
 rules: [
 { en: 'I takes am: I am, I am not, Am I?', ar: 'I تأخذ am: I am، و I am not، والسؤال Am I؟' },
 { en: 'We and you take are: we are, you are, we aren\'t, Are you?', ar: 'we وyou تأخذان are: we are، you are، we aren\'t، والسؤال Are you؟' },
 { en: 'In a question the verb comes first: Are you …? Am I …?', ar: 'في السؤال يأتي الفعل أولاً: Are you …؟ و Am I …؟' },
 { en: 'The short answer repeats the verb only: Yes, I am. No, I am not.', ar: 'الإجابة القصيرة تعيد الفعل فقط: Yes, I am. و No, I am not.' }
 ] },

 { id: 'ask', type: 'grammar', src: 'session',
 title: { en: 'The questions you ask a partner', ar: 'الأسئلة اللي تسألها لزميلك' },
 lead: { en: 'Eight questions. Ask one, answer it, then swap.', ar: 'تمانية أسئلة اسأل واحداً، أجب عليه، ثم بدّلوا.' },
 rows: [
 { q: 'What\'s your first name?', a: 'My first name is Sara.' },
 { q: 'How do you spell your first name?', a: 'S-A-R-A.' },
 { q: 'What\'s your middle name?', a: 'My middle name is Adel.' },
 { q: 'How do you spell it?', a: 'A-D-E-L.' },
 { q: 'What\'s your last name?', a: 'My last name is Hassan.' },
 { q: 'What\'s your friend\'s name?', a: 'My friend\'s name is Mona.' },
 { q: 'What\'s your teacher\'s name?', a: 'My teacher\'s name is Mr. Shaaban.' },
 { q: 'What\'s your nickname?', a: 'My nickname is Nour.' }
 ],
 rules: [
 { en: 'What\'s = What is. In speech we join the two words.', ar: 'What\'s معناها What is. في الكلام ندمج الكلمتين.' },
 { en: 'The name comes after is: My first name is Sara.', ar: 'الاسم يأتي بعد is: My first name is Sara.' },
 { en: 'When you spell, say the letters slowly, one by one.', ar: 'عند التهجئة، قُل الحروف ببطء، واحداً واحداً.' }
 ] },

 {
 "id": "beverb",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: am, is or are",
 "ar": "لعبة: am أم is أم are"
 },
 "lead": {
 "en": "The grammar exercise. Five sentences, and you choose the verb that fits.",
 "ar": "تمرين القواعد من الجلسة نفسها، بيتلعب هنا. خمس جمل وانت تختار الفعل المناسب."
 },
 "rules": {
 "en": "Choose am, is or are for each sentence, then check. One point for each right answer.",
 "ar": "اختار am أو is أو are لكل جملة، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "I ___ American.",
 "o": [
 "am",
 "is",
 "are"
 ],
 "a": 0,
 "why": {
 "en": "With I the verb is am.",
 "ar": "مع I الفعل هو am."
 }
 },
 {
 "q": "We ___ hot.",
 "o": [
 "is",
 "are",
 "am"
 ],
 "a": 1,
 "why": {
 "en": "We takes are.",
 "ar": "we بتاخد are."
 }
 },
 {
 "q": "Ahmed and Mohamed ___ from Egypt.",
 "o": [
 "am",
 "is",
 "are"
 ],
 "a": 2,
 "why": {
 "en": "Two people: are.",
 "ar": "اتنين أشخاص: are."
 }
 },
 {
 "q": "He ___ really intelligent.",
 "o": [
 "is",
 "am",
 "are"
 ],
 "a": 0,
 "why": {
 "en": "He takes is.",
 "ar": "he بتاخد is."
 }
 },
 {
 "q": "this one ___ red and white.",
 "o": [
 "am",
 "are",
 "is"
 ],
 "a": 1,
 "why": {
 "en": "Books is plural, so are.",
 "ar": "books جمع، فـ are."
 }
 }
 ]
 },
 {
 "id": "namesrp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: names, and how to spell them",
 "ar": "تمثيل: الأسماء وإزاي تتكتب حرف حرف"
 },
 "lead": {
 "en": "The names conversation. One of you asks the questions on the card, the other answers and spells, then swap. The questions are the.",
 "ar": "محادثة الأسماء بتتعمل هنا. واحد يسأل الأسئلة اللي على الكارت، والتاني يجاوب ويقول الحروف، وبعدين اتبادلوا. الأسئلة أسئلة الجلسة نفسها."
 },
 "rules": {
 "en": "English only. Spell every name out loud, letter by letter. Tick each step when you have done it.",
 "ar": "إنجليزي بس. قُل كل اسم حرف حرف بصوت عالٍ. علّم على كل خطوة بعد ما تعملها."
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
 "brief": "Ask, and ask for the spelling.",
 "tasks": [
 "Ask: What's your first name?",
 "Ask: How do you spell your first name?",
 "Ask: What's your last name?",
 "Ask: How do you spell it?",
 "Ask: What's your teacher's name?",
 "Ask: How do you spell your teacher's name?"
 ],
 "phrases": [
 "What's your first name?",
 "How do you spell it?",
 "What's your last name?"
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer, then spell the name.",
 "tasks": [
 "Answer: My first name is.",
 "Spell your first name, letter by letter.",
 "Answer: My last name is.",
 "Spell your last name.",
 "Answer: My teacher's name is.",
 "Spell the teacher's name.",
 "Then swap roles and ask your partner."
 ],
 "phrases": [
 "My first name is.",
 "It is spelled.",
 "My last name is."
 ]
 }
 ]
 },

 { id: 'today', type: 'how', src: 'auth',
 title: { en: 'What you will do today', ar: 'ما ستفعله اليوم' },
 facts: [
 { k: { en: 'First', ar: 'أولاً' }, v: { en: 'Read the names and the three class lines, and say every line out loud.', ar: 'اقرأ الأسماء والتلات جمل، وقُل كل سطر بصوت عالٍ.' } },
 { k: { en: 'Then', ar: 'ثم' }, v: { en: 'Eight grammar questions and eight word questions, with the reason after each answer.', ar: 'تمانية أسئلة قواعد وتمانية أسئلة كلمات، مع السبب بعد كل إجابة.' } },
 { k: { en: 'After that', ar: 'بعد ذلك' }, v: { en: 'A new conversation at the library desk, then a short text about a name on a list.', ar: 'محادثة جديدة عند مكتب المكتبة، ثم نص قصير عن اسم في قائمة.' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Five sentences of writing, five spoken answers, eight shadowing lines, the preparation, then the story.', ar: 'خمس جمل كتابة، وخمس إجابات منطوقة، وتمانية أسطر تقليد، ثم التحضير، ثم القصة.' } }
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
 gBody: { en: 'Every question here tests grammar only: am, are and aren\'t with I, we and you, the order of the words in a question, and the short answer. One short line each. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس القواعد فقط: am وare وaren\'t مع I وwe وyou، وترتيب الكلمات في السؤال، والإجابة القصيرة. كل سؤال سطر قصير، وتظهر الإجابات والأسباب بعد الإرسال.' },
 vBody: { en: 'Every question here tests words only: the parts of a name, spelling, the rooms, and the three class lines. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس الكلمات فقط: أجزاء الاسم، والتهجئة، والقاعات، وتلات جمل الفصل. تظهر الإجابات والأسباب بعد الإرسال.' },
 items: [
 { id: 'g1', kind: 'mc', ctx: { en: 'At the office', ar: 'في المكتب' }, q: 'I ___ here for an English class.', o: ['am', 'is', 'are', 'be'], a: 0,
 why: { en: 'I takes am.', ar: 'I تأخذ am.' } },
 { id: 'g2', kind: 'mc', ctx: { en: 'You and your friend', ar: 'أنت وصديقك' }, q: 'We ___ in the same class.', o: ['are', 'am', 'is', 'be'], a: 0,
 why: { en: 'we takes are.', ar: 'we تأخذ are.' } },
 { id: 'g3', kind: 'mc', ctx: { en: 'A question', ar: 'سؤال' }, q: '___ you Jenny Loo?', o: ['Are', 'Am', 'Is', 'Do'], a: 0,
 why: { en: 'you takes are, and in a question the verb comes first: Are you …?', ar: 'you تأخذ are، وفي السؤال يأتي الفعل أولاً: Are you …؟' } },
 { id: 'g4', kind: 'mc', ctx: { en: 'A negative answer', ar: 'إجابة بالنفي' }, q: 'No, I ___ not.', o: ['am', 'are', 'is', 'do'], a: 0,
 why: { en: 'I am not. The short answer repeats the verb of the question.', ar: 'I am not. الإجابة القصيرة تعيد فعل السؤال.' } },
 { id: 'g5', kind: 'mc', ctx: { en: 'A short answer', ar: 'إجابة قصيرة' }, q: 'Am I late? — No, you ___.', o: ['aren\'t', 'isn\'t', 'am not', 'don\'t'], a: 0,
 why: { en: 'you are not = you aren\'t.', ar: 'you are not = you aren\'t.' } },
 { id: 'g6', kind: 'mc', ctx: { en: 'At the door', ar: 'عند الباب' }, q: 'Are you a student? — Yes, I ___.', o: ['am', 'is', 'are', 'do'], a: 0,
 why: { en: 'The short answer to Are you …? is Yes, I am.', ar: 'الإجابة القصيرة على Are you …؟ هي Yes, I am.' } },
 { id: 'g7', kind: 'mc', ctx: { en: 'Different classes', ar: 'فصول مختلفة' }, q: 'We ___ in the same class. We are in different classes.', o: ['aren\'t', 'isn\'t', 'am not', 'not are'], a: 0,
 why: { en: 'we are not = we aren\'t.', ar: 'we are not = we aren\'t.' } },
 { id: 'g8', kind: 'mc', ctx: { en: 'Your name', ar: 'اسمك' }, q: 'My name ___ Sara.', o: ['is', 'am', 'are', 'be'], a: 0,
 why: { en: 'My name is one thing, so it takes is.', ar: 'My name شيء واحد، فتأخذ is.' } },

 { id: 'v1', kind: 'mc', ctx: { en: 'On a form', ar: 'في استمارة' }, q: 'What is your ______ name?', o: ['first', 'room', 'class', 'here'], a: 0,
 why: { en: 'The first name is the name your family gave you: Sara.', ar: 'الاسم الأول هو اللي أهلك سمّوك بيه: Sara.' } },
 { id: 'v2', kind: 'mc', ctx: { en: 'On the phone', ar: 'في التليفون' }, q: 'How do you ______ your name?', o: ['spell', 'read', 'write', 'call'], a: 0,
 why: { en: 'To spell is to say the letters one by one: S-A-R-A.', ar: 'To spell معناها تقول الحروف واحداً واحداً: S-A-R-A.' } },
 { id: 'v3', kind: 'mc', ctx: { en: 'From the conversation', ar: 'من المحادثة' }, q: 'Jenny Lim is in Room ______.', o: ['G', 'B', 'A', 'C'], a: 0,
 why: { en: 'Mr. Martin says "You\'re in Room G."', ar: 'مستر مارتن يقول "You\'re in Room G."' } },
 { id: 'v4', kind: 'mc', ctx: { en: 'At the office', ar: 'في المكتب' }, q: 'Are you here for an English ______?', o: ['class', 'room', 'name', 'spell'], a: 0,
 why: { en: 'The fixed line is "an English class".', ar: 'الجملة الثابتة هي "an English class".' } },
 { id: 'v5', kind: 'mc', ctx: { en: 'The family name', ar: 'اسم العائلة' }, q: 'Your family name is your ______.', o: ['last name', 'first name', 'nickname', 'middle name'], a: 0,
 why: { en: 'The last name is the family name: Kim, Tanner, Sanchez.', ar: 'اسم العائلة هو الاسم الأخير: Kim و Tanner و Sanchez.' } },
 { id: 'v6', kind: 'mc', ctx: { en: 'From the recording', ar: 'من التسجيل' }, q: '"Everyone calls me Dart." Dart is Don\'s ______.', o: ['nickname', 'first name', 'last name', 'middle name'], a: 0,
 why: { en: 'A nickname is the short name friends use.', ar: 'الـ nickname هو الاسم القصير اللي ينادونك بيه أصحابك.' } },
 { id: 'v7', kind: 'mc', ctx: { en: 'A married woman', ar: 'سيدة متزوجة' }, q: 'Ana Sanchez is married, so we say ______ Sanchez.', o: ['Mrs.', 'Mr.', 'Miss', 'Ms. is wrong here'], a: 0,
 why: { en: 'Mrs. is for a married woman; Mr. is for a man.', ar: 'Mrs. للسيدة المتزوجة، و Mr. للرجل.' } },
 { id: 'v8', kind: 'mc', ctx: { en: 'In the building', ar: 'في المبنى' }, q: '"I am in Room B." Room B is a ______.', o: ['classroom', 'name', 'nickname', 'title'], a: 0,
 why: { en: 'Room B is the classroom where the class meets.', ar: 'Room B هي القاعة اللي فيها الفصل.' } }
 ]
};


/* ---------- 3. LISTENING: a new conversation, not the lecture's ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: at the library desk",
  "ar": "الاستماع: عند مكتب المكتبة"
 },
 "sub": {
  "en": "A new conversation, then five questions.",
  "ar": "محادثة جديدة، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "A boy joins a reading group at the library and gives his name at the desk. It is not the conversation from the lecture: new people, new place, the same English.",
  "ar": "ولد ينضم لنادي قراءة في المكتبة ويعطي اسمه عند المكتب. هذه ليست محادثة الشرح: أشخاص جدد ومكان جديد، ونفس الإنجليزية."
 },
 "src": {
  "en": "Written for this session, using the name questions, the spelling and the class lines from the lecture.",
  "ar": "مكتوبة لهذه الجلسة، وتستخدم أسئلة الاسم والتهجئة وجمل الفصل من الشرح."
 },
 "pass": 0.6,
 "people": {
  "Rania": {
   "en": "Rania",
   "ar": "رانيا"
  },
  "Amr": {
   "en": "Amr",
   "ar": "عمرو"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "Listen for three things: the boy's full name, the letters he spells, and the room he is in.",
    "ar": "استمع لتلاتة أشياء: الاسم الكامل للولد، والحروف اللي يتهجّاها، والقاعة اللي هو فيها."
   },
   "phrase": "Nice to meet you, Rania. Am I in Room C?",
   "line": "l6",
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
    "en": "\"Am I\" joins as /əmaɪ/, and the yes/no question rises at the end, on \"C\".",
    "ar": "«Am I» بتتقال /əmaɪ/، والسؤال بيطلع في آخره عند C."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "eb1s3-talk.mp3",
  "note": {
   "en": "Play it twice before the questions.",
   "ar": "شغّلها مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "start": 0,
    "end": 2.8,
    "who": "Rania",
    "text": "Good morning! Are you here for the reading club?",
    "ar": "صباح الخير! أنت هنا عشان نادي القراءة؟",
    "tip": {
     "en": "Good morning flat, then the question rises on club.",
     "ar": "Good morning بلا نبر، ثم يرتفع السؤال على club."
    }
   },
   {
    "id": "l2",
    "start": 3.05,
    "end": 6.69,
    "who": "Amr",
    "text": "Yes, I am. My name is Amr Hassan Fahmy.",
    "ar": "أيوه. اسمي عمرو حسن فهمي.",
    "tip": {
     "en": "Short yes, then the three names as one block.",
     "ar": "نعم قصيرة، ثم الأسماء التلاتة ككتلة واحدة."
    }
   },
   {
    "id": "l3",
    "start": 6.94,
    "end": 10.26,
    "who": "Rania",
    "text": "Welcome, Amr. How do you spell your last name?",
    "ar": "أهلاً يا عمرو. إزاي تتهجّى اسم العائلة؟",
    "tip": {
     "en": "Rise on name; the rest stays flat.",
     "ar": "ارفع صوتك على name، والباقي بلا نبر."
    }
   },
   {
    "id": "l4",
    "start": 10.51,
    "end": 13.91,
    "who": "Amr",
    "text": "F-A-H-M-Y.",
    "ar": "F-A-H-M-Y.",
    "tip": {
     "en": "Say the letters slowly, one by one, with a small stop after each.",
     "ar": "قُل الحروف ببطء، واحداً واحداً، مع وقفة صغيرة بعد كل حرف."
    }
   },
   {
    "id": "l5",
    "start": 14.16,
    "end": 18.48,
    "who": "Rania",
    "text": "Thank you. My name is Rania. I am the librarian here.",
    "ar": "شكراً. اسمي رانيا. أنا أمينة المكتبة هنا.",
    "tip": {
     "en": "Stress RA-nia, then keep the last sentence smooth.",
     "ar": "شدّد على RA-nia، وقل الجملة الأخيرة بسلاسة."
    }
   },
   {
    "id": "l6",
    "start": 18.73,
    "end": 21.69,
    "who": "Amr",
    "text": "Nice to meet you, Rania. Am I in Room C?",
    "ar": "تشرّفت بمعرفتك يا رانيا. أنا في قاعة C؟",
    "tip": {
     "en": "The question rises on C.",
     "ar": "السؤال يرتفع على C."
    }
   },
   {
    "id": "l7",
    "start": 21.94,
    "end": 27.66,
    "who": "Rania",
    "text": "No, you are not. You are in Room A, with the other new students.",
    "ar": "لا. أنت في قاعة A، مع باقي الطلبة الجدد.",
    "tip": {
     "en": "Firm no, then the correction falls.",
     "ar": "لا حاسمة، ثم التصحيح ينزل."
    }
   },
   {
    "id": "l8",
    "start": 27.91,
    "end": 29.99,
    "who": "Amr",
    "text": "Thank you! See you on Saturday.",
    "ar": "شكراً! أشوفك السبت.",
    "tip": {
     "en": "Warm and quick; the last words fall like a goodbye.",
     "ar": "دافئة وسريعة، والكلمات الأخيرة تنزل كالوداع."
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
    "At the library desk",
    "At the classroom door",
    "In a shop",
    "At home"
   ],
   "a": 0,
   "why": {
    "en": "The situation: the reading group, at the library desk.",
    "ar": "الموقف: نادي القراءة عند مكتب المكتبة."
   }
  },
  {
   "id": "q2",
   "item": "name",
   "q": {
    "en": "What is the boy's full name?",
    "ar": "ما الاسم الكامل للولد؟"
   },
   "o": [
    "Amr Hassan Fahmy",
    "Amr Hassan Ali",
    "Rania Hassan Fahmy",
    "Amr Fahmy Hassan"
   ],
   "a": 0,
   "why": {
    "en": "He says \"My name is Amr Hassan Fahmy.\"",
    "ar": "يقول \"My name is Amr Hassan Fahmy.\""
   }
  },
  {
   "id": "q3",
   "item": "spell",
   "q": {
    "en": "How does he spell his last name?",
    "ar": "كيف يتهجّى اسم العائلة؟"
   },
   "o": [
    "F-A-H-M-Y",
    "F-A-H-M-I",
    "F-A-H-M-E-Y",
    "F-A-M-H-Y"
   ],
   "a": 0,
   "why": {
    "en": "He says \"F-A-H-M-Y.\"",
    "ar": "يقول \"F-A-H-M-Y.\""
   }
  },
  {
   "id": "q4",
   "item": "room",
   "q": {
    "en": "Which room is he in?",
    "ar": "في أي قاعة هو؟"
   },
   "o": [
    "Room A",
    "Room C",
    "Room B",
    "Room G"
   ],
   "a": 0,
   "why": {
    "en": "Rania says \"You are in Room A.\" He asked about Room C and the answer was no.",
    "ar": "رانيا تقول \"You are in Room A.\" سأل عن قاعة C والجواب لا."
   }
  },
  {
   "id": "q5",
   "item": "who",
   "q": {
    "en": "Who is Rania?",
    "ar": "من هي رانيا؟"
   },
   "o": [
    "The librarian",
    "The teacher",
    "A student",
    "Amr's sister"
   ],
   "a": 0,
   "why": {
    "en": "She says \"I am the librarian here.\"",
    "ar": "تقول \"I am the librarian here.\""
   }
  }
 ]
};


/* ---------- 4. READING: a third situation ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'The name on the list', ar: 'الاسم في القائمة' },
 text: [
 'Nour is at the school office with her mother. It is her first day at the English club.',
 'The teacher has a list. She says, What is your first name?',
 'Nour says, My first name is Nour. My middle name is Adel. My last name is Hassan.',
 'The teacher looks at the list and says, I have Nour Adel only. No last name.',
 'Nour\'s mother says, Hassan is our last name. Please write it.',
 'The teacher writes Hassan, then says, Welcome to the club, Nour Hassan.',
 'Nour smiles and says, Thank you. See you on Monday.'
 ],
 textAr: [
 'نور في مكتب المدرسة مع أمها. اليوم أول يوم لها في نادي الإنجليزي.',
 'المدرّسة معاها قائمة. تقول: اسمك الأول إيه؟',
 'نور تقول: اسمي الأول نور. اسمي الأوسط عادل. اسم عائلتي حسن.',
 'المدرّسة تبص في القائمة وتقول: عندي نور عادل بس. مفيش اسم عائلة.',
 'أم نور تقول: حسن هو اسم عائلتنا. اكتبيه من فضلك.',
 'المدرّسة تكتب حسن، ثم تقول: أهلاً بيكي في النادي يا نور حسن.',
 'نور تبتسم وتقول: شكراً. أشوفك يوم الاثنين.'
 ],
 qs: [
 { id: 'r1', q: 'Who is with Nour?', qAr: 'من مع نور؟', o: ['Her mother', 'Her father', 'Her friend', 'Her teacher'], a: 0,
 why: { en: 'The text says "Nour is at the school office with her mother."', ar: 'النص يقول إن نور في مكتب المدرسة مع أمها.' } },
 { id: 'r2', q: 'What is Nour\'s middle name?', qAr: 'ما اسم نور الأوسط؟', o: ['Adel', 'Hassan', 'Nour', 'Mona'], a: 0,
 why: { en: 'She says "My middle name is Adel."', ar: 'تقول "My middle name is Adel."' } },
 { id: 'r3', q: 'What is missing on the list?', qAr: 'ما الناقص في القائمة؟', o: ['The last name', 'The first name', 'The middle name', 'The room'], a: 0,
 why: { en: 'The teacher says "I have Nour Adel only. No last name."', ar: 'المدرّسة تقول "I have Nour Adel only. No last name."' } },
 { id: 'r4', q: 'Who says the family name?', qAr: 'من تقول اسم العائلة؟', o: ['Nour\'s mother', 'Nour', 'The teacher', 'The other students'], a: 0,
 why: { en: 'The text says "Nour\'s mother says, Hassan is our last name."', ar: 'النص يقول إن أم نور تقول إن حسن هو اسم عائلتهم.' } },
 { id: 'r5', q: 'What does Nour say at the end?', qAr: 'ماذا تقول نور في النهاية؟', o: ['See you on Monday', 'See you tomorrow', 'Good night', 'I am late'], a: 0,
 why: { en: 'The text says "See you on Monday."', ar: 'النص يقول "See you on Monday."' } }
 ],
 personal: { minWords: 10, en: 'Write two sentences about your own name. Use first name and last name.', ar: 'اكتب جملتين عن اسمك. استخدم first name و last name.' },
 personalHint: { en: 'Your teacher will read this.', ar: 'معلمك سيقرأ هذا.' }
};


/* ---------- 5. WRITING: five sentences ---------- */
window.WRITING = {
 sentences: 5, minWords: 25, needPhrases: 2,
 prompt: { en: 'Write five sentences about your name and your class.', ar: 'اكتب خمس جمل عن اسمك وفصلك.' },
 help: [
 { en: 'Start with your first name, then your last name.', ar: 'ابدأ باسمك الأول، ثم اسم العائلة.' },
 { en: 'Say how your name is spelled.', ar: 'قُل إزاي يتتهجّى اسمك.' },
 { en: 'Finish with the class and the room you are in.', ar: 'اختم بالفصل والقاعة اللي أنت فيها.' }
 ],
 starters: ['My first name is …', 'My last name is …', 'How do you spell it?', 'I am here for an English class.', 'I am in Room …'],
 phrases: ['my first name is', 'my last name is', 'spell', 'english class', 'i am in', 'room'],
 modelAr: [
 'اسمي الأول عمر.',
 'اسم عائلتي علي.',
 'تتهجّى A-L-I.',
 'أنا هنا عشان حصة إنجليزي.',
 'أنا في قاعة B.'
 ],
 model: [
 'My first name is Omar.',
 'My last name is Ali.',
 'You spell it A-L-I.',
 'I am here for an English class.',
 'I am in Room B.'
 ]
};


/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 15, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'Say your full name, then your first name and your last name.', qAr: 'قُل اسمك الكامل، ثم اسمك الأول واسم العائلة.', use: ['My full name is …', 'My first name is …', 'My last name is …'], model: 'My full name is Omar Ali Hassan. My first name is Omar. My last name is Hassan.', modelAr: 'اسمي الكامل عمر علي حسن. اسمي الأول عمر. اسم عائلتي حسن.' },
 { id: 's2', q: 'Spell your last name out loud, letter by letter.', qAr: 'تهجّى اسم عائلتك بصوت عالٍ، حرف حرف.', use: ['H-A-S-S-A-N'], model: 'My last name is Hassan. H-A-S-S-A-N.', modelAr: 'اسم عائلتي حسن. H-A-S-S-A-N.' },
 { id: 's3', q: 'Someone asks for your middle name and your nickname. Answer both.', qAr: 'حد سألك عن اسمك الأوسط واسم الدلع. جاوب على الاتنين.', use: ['My middle name is …', 'My nickname is …'], model: 'My middle name is Adel. My nickname is Omaro.', modelAr: 'اسمي الأوسط عادل. اسم الدلع بتاعي عمورو.' },
 { id: 's4', q: 'You are at the class registration. What do you say to the teacher?', qAr: 'أنت عند تسجيل الفصل. تقول إيه للمدرّس؟', use: ['Good morning.', 'I am here for an English class.', 'My name is …'], model: 'Good morning. I am here for an English class. My name is Omar Hassan.', modelAr: 'صباح الخير. أنا هنا عشان حصة إنجليزي. اسمي عمر حسن.' },
 { id: 's5', q: 'Ask your teacher two questions about a name.', qAr: 'اسأل مدرّسك سؤالين عن اسم.', use: ['How do you spell it?', 'What is your last name?'], model: 'What is your last name, please? How do you spell it?', modelAr: 'اسم عائلتك إيه من فضلك؟ وإزاي تتهجّاه؟' }
 ],
 tips: [
 { en: 'Say the English first, slowly. Arabic is only for thinking.', ar: 'قل الإنجليزية أولاً وببطء. العربية للتفكير فقط.', modelAr: 'ابدأ بالاسم، ثم التهجئة، ثم الجملة التي تحتاجها.' },
 { en: 'When you spell, leave a small stop after every letter.', ar: 'عند التهجئة، سيب وقفة صغيرة بعد كل حرف.' },
 { en: 'If you stop, start again with your name. Keep going.', ar: 'إذا توقفت، ابدأ من اسمك مرة أخرى. واصل.' }
 ]
};


/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'eb1s3-talk.mp3',
 lines: [
 { id: 'l01', slow: 'eb1s3-l01-slow.wav', start: 0, end: 0.95, who: 'Rania', text: 'Good morning!', ar: 'صباح الخير!',
 tip: { en: 'Flat and warm; the stress is on MORN.', ar: 'بلا نبر وبدفء، والنبر على MORN.' } },
 { id: 'l02', slow: 'eb1s3-l02-slow.wav', start: 1.2, end: 2.8, who: 'Rania', text: 'Are you here for the reading group?', ar: 'أنت هنا عشان نادي القراءة؟',
 tip: { en: 'The voice rises at the end.', ar: 'الصوت يرتفع في النهاية.' } },
 { id: 'l03', slow: 'eb1s3-l03-slow.wav', start: 3.05, end: 4.15, who: 'Amr', text: 'Yes, I am.', ar: 'أيوه.',
 tip: { en: 'Two short words, then stop.', ar: 'كلمتان قصيرتان ثم توقف.' } },
 { id: 'l04', slow: 'eb1s3-l04-slow.wav', start: 4.55, end: 6.69, who: 'Amr', text: 'My name is Amr Hassan Fahmy.', ar: 'اسمي عمرو حسن فهمي.',
 tip: { en: 'One block, no pause between the three names.', ar: 'كتلة واحدة، بلا توقف بين الأسماء التلاتة.' } },
 { id: 'l05', slow: 'eb1s3-l05-slow.wav', start: 8.55, end: 10.26, who: 'Rania', text: 'How do you spell your last name?', ar: 'إزاي تتهجّى اسم العائلة؟',
 tip: { en: 'Rise on name; the rest stays flat.', ar: 'ارفع صوتك على name، والباقي بلا نبر.' } },
 { id: 'l06', slow: 'eb1s3-l06-slow.wav', start: 10.51, end: 13.5, who: 'Amr', text: 'F-A-H-M-Y.', ar: 'F-A-H-M-Y.',
 tip: { en: 'Letters slowly, one by one.', ar: 'الحروف ببطء، واحداً واحداً.' } },
 { id: 'l07', slow: 'eb1s3-l07-slow.wav', start: 21.94, end: 27.66, who: 'Rania', text: 'No, you are not. You are in Room A, with the other new students.', ar: 'لا. أنت في قاعة A، مع باقي الطلبة الجدد.',
 tip: { en: 'Two short sentences: the answer falls, then stress ROOM and A.', ar: 'جملتان قصيرتان: الجواب ينزل، ثم شدّد على ROOM و A.' } },
 { id: 'l08', slow: 'eb1s3-l08-slow.wav', start: 27.91, end: 29.99, who: 'Amr', text: 'Thank you! See you on Saturday.', ar: 'شكراً! أشوفك السبت.',
 tip: { en: 'One block, falling at the end.', ar: 'كتلة واحدة تنزل في النهاية.' } }
 ],
 src: { en: 'The same new conversation you heard in Listening: Rania and Amr at the library desk.', ar: 'نفس المحادثة الجديدة التي سمعتها في الاستماع: رانيا وعمرو عند مكتب المكتبة.' }
};


/* ---------- 8. PREPARATION FOR SESSION 4 ---------- */
window.PREP = {
 "next": 4,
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
   "en": "What's your name?",
   "ar": "اسمك إيه؟",
   "pct": 100,
   "ex": "",
   "src": "next"
  },
  {
   "en": "What's your last name?",
   "ar": "اسم عائلتك إيه؟",
   "pct": 90,
   "ex": "",
   "src": "next"
  },
  {
   "en": "What's your phone number?",
   "ar": "رقم تليفونك إيه؟",
   "pct": 80,
   "ex": "",
   "src": "next"
  },
  {
   "en": "What's your email address?",
   "ar": "إيميلك إيه؟",
   "pct": 70,
   "ex": "",
   "src": "next"
  },
  {
   "en": "What's your ID number?",
   "ar": "رقم هويتك إيه؟",
   "pct": 60,
   "ex": "",
   "src": "next"
  },
  {
   "en": "It's …",
   "ar": "هو … (للرد على رقم أو إيميل)",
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
  "file": "eb1s3-prep-v2.mp4",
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
    "Dina",
    "Rami",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Dina speaks first.",
    "ar": "Dina هو أول من يتكلم."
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
    "en": "Two people speak: Dina and Rami.",
    "ar": "شخصان يتكلمان: Dina وRami."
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
   "q": "Which word means \"اسمك إيه؟\"?",
   "o": [
    "What's your last name?",
    "What's your email address?",
    "What's your phone number?",
    "What's your name?"
   ],
   "a": 3,
   "why": {
    "en": "What's your name? means اسمك إيه؟.",
    "ar": "What's your name? معناها اسمك إيه؟."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"اسم عائلتك إيه؟\"?",
   "o": [
    "What's your phone number?",
    "What's your last name?",
    "What's your name?",
    "What's your email address?"
   ],
   "a": 1,
   "why": {
    "en": "What's your last name? means اسم عائلتك إيه؟.",
    "ar": "What's your last name? معناها اسم عائلتك إيه؟."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"رقم تليفونك إيه؟\"?",
   "o": [
    "What's your email address?",
    "What's your phone number?",
    "What's your name?",
    "What's your last name?"
   ],
   "a": 1,
   "why": {
    "en": "What's your phone number? means رقم تليفونك إيه؟.",
    "ar": "What's your phone number? معناها رقم تليفونك إيه؟."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"إيميلك إيه؟\"?",
   "o": [
    "What's your phone number?",
    "What's your last name?",
    "What's your email address?",
    "What's your name?"
   ],
   "a": 2,
   "why": {
    "en": "What's your email address? means إيميلك إيه؟.",
    "ar": "What's your email address? معناها إيميلك إيه؟."
   }
  }
 ],
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "marks": [
  "What's your name?",
  "What's your last name?",
  "What's your phone number?",
  "What's your email address?",
  "What's your ID number?",
  "It's …"
 ],
 "dialogue": [
  {
   "who": "Dina",
   "text": "What's your last name?",
   "ar": "اسمك الأخير إيه؟",
   "audio": "prep-eb1s3-s01.mp3"
  },
  {
   "who": "Rami",
   "text": "It's Fahmy. My phone number is 0100 555 7788.",
   "ar": "فحمي. رقم تليفوني 0100 555 7788.",
   "audio": "prep-eb1s3-s02.mp3"
  },
  {
   "who": "Dina",
   "text": "And your email address?",
   "ar": "وعنوان إيميلك؟",
   "audio": "prep-eb1s3-s03.mp3"
  },
  {
   "who": "Rami",
   "text": "It's rami.fahmy@mail.com.",
   "ar": "rami.fahmy@mail.com.",
   "audio": "prep-eb1s3-s04.mp3"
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
   "en": "2 people speak: Dina and Rami.",
   "ar": "2 أشخاص بيتكلموا: Dina و Rami."
  }
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true
};


/* ---------- 9. THE STORY, PART THREE ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 {
 id: 'p3', session: 3, file: 'story-p3.mp4', poster: 'story-p3.jpg',
 line: { en: 'Poor donkey', ar: 'المسكين الحمار' },
 qs: [
 { id: 'p3q1', q: 'What does Mansour think of his uncle\'s house?', o: ['It does not look good.', 'It looks new.', 'It is very big.', 'It is near the market.'], a: 0,
 why: { en: 'The story says "His uncle\'s house does not look good."', ar: 'القصة تقول "His uncle\'s house does not look good."' } },
 { id: 'p3q2', q: 'What does Mansour see near the house?', o: ['His uncle\'s white donkey', 'A white horse', 'A farmer with hay', 'A bag of coins'], a: 0,
 why: { en: 'The story says "Mansour sees his uncle\'s white donkey."', ar: 'القصة تقول "Mansour sees his uncle\'s white donkey."' } },
 { id: 'p3q3', q: 'How does the donkey look?', o: ['Thin and sad', 'Big and strong', 'Clean and happy', 'Old and angry'], a: 0,
 why: { en: 'The story says "It is thin and sad."', ar: 'القصة تقول "It is thin and sad."' } },
 { id: 'p3q4', q: 'What does Mansour ask the farmer for?', o: ['Some hay for the donkey', 'Some water for the donkey', 'A new house', 'More coins'], a: 0,
 why: { en: 'He says "\'Can I have some hay for this donkey, please,\' he says."', ar: 'يقول "Can I have some hay for this donkey, please."' } },
 { id: 'p3q5', q: 'What does the donkey do after it eats?', o: ['It scratches the ground with one foot.', 'It walks away.', 'It drinks water.', 'It lies down.'], a: 0,
 why: { en: 'The story says "Then it scratches the ground with one foot."', ar: 'القصة تقول "Then it scratches the ground with one foot."' } }
 ]
 }
 ]
};

/* Spaced retrieval: old language, new situations, two distances for this session. */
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
     "q": "At the library desk: \"What is your ___ name?\"  \"It is Ragab.\"",
     "o": [
      "full",
      "family",
      "middle",
      "last"
     ],
     "a": 0,
     "why": {
      "en": "The whole name, first and last, is the full name.",
      "ar": "الاسم كله، الأول والأخير، هو الاسم الكامل."
     }
    },
    {
     "id": "d1b",
     "type": "choose",
     "q": "The librarian asks for the letter in the middle of the name. \"My middle ___ is M.\"",
     "o": [
      "name",
      "letter",
      "initial",
      "word"
     ],
     "a": 2,
     "why": {
      "en": "A single letter taken from a name is an initial.",
      "ar": "حرف واحد من الاسم اسمه initial."
     }
    },
    {
     "id": "d1c",
     "type": "correct",
     "q": "Which line asks about the teacher?",
     "o": [
      "Who is your teacher?",
      "Who your teacher is?",
      "What is your teacher name?",
      "Where your teacher?"
     ],
     "a": 0,
     "why": {
      "en": "\"Who is your teacher?\" is the question form.",
      "ar": "\"Who is your teacher?\" هي صيغة السؤال."
     }
    },
    {
     "id": "d1d",
     "type": "gap",
     "q": "\"Are you a member of this library?\"  \"No, I ___ not.\"",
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
     "q": "In the waiting room: \"___ old is your son?\"  \"He is seven.\"",
     "o": [
      "How",
      "What",
      "Who",
      "Where"
     ],
     "a": 0,
     "why": {
      "en": "Age is asked with \"How old\".",
      "ar": "العمر بيتسأل بـ \"How old\"."
     }
    },
    {
     "id": "d3b",
     "type": "choose",
     "q": "A nurse greets a family at the door. \"Good evening. ___ name is Nawal.\"",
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
     "q": "Which line asks how someone is?",
     "o": [
      "How old are you?",
      "How are you today?",
      "What is your name?",
      "Where are you from?"
     ],
     "a": 1,
     "why": {
      "en": "\"How are you today?\" asks about the person, not about age or name.",
      "ar": "\"How are you today?\" بتسأل عن الحال مش عن العمر أو الاسم."
     }
    },
    {
     "id": "d3d",
     "type": "gap",
     "q": "Two children wait, and four more come in. There are ___ children now.",
     "o": [
      "five",
      "six",
      "seven",
      "eight"
     ],
     "a": 1,
     "why": {
      "en": "Two and four make six.",
      "ar": "اتنين وأربعة يساووا ستة."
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
   "At the dentist's waiting room, a father writes on the form for his daughter. He puts her full name, her middle initial and his mobile number, then gives the form to the nurse at the desk.",
   "His daughter is seven. She counts the chairs along the wall while they wait: six green ones and three yellow ones. When the nurse calls her name, the father says \"Here she is\", and the girl answers \"Thank you. Goodbye.\""
  ],
  "qs": [
   {
    "q": "What does the father write on the form?",
    "o": [
     "His own name only",
     "Her full name, middle initial and his mobile number",
     "Her teacher's name",
     "The time of the next visit"
    ],
    "a": 1,
    "why": {
     "en": "The passage lists exactly those three things.",
     "ar": "النص بيذكر التلاتة دول بالنص."
    }
   },
   {
    "q": "How many chairs are along the wall?",
    "o": [
     "Three",
     "Six",
     "Nine",
     "Seven"
    ],
    "a": 2,
    "why": {
     "en": "Six green ones and three yellow ones make nine.",
     "ar": "ستة خضرا وتلاتة صفرا يساووا تسعة."
    }
   },
   {
    "q": "How old is the girl?",
    "o": [
     "Seven",
     "Six",
     "Nine",
     "Ten"
    ],
    "a": 0,
    "why": {
     "en": "The passage says his daughter is seven.",
     "ar": "النص بيقول إن بنته عندها سبع سنين."
    }
   }
  ]
 },
 "sourceLine": {
  "en": "the last session and earlier sessions of this level",
  "ar": "الجلسة اللي فاتت وجلسات أقدم من نفس المستوى"
 }
};
