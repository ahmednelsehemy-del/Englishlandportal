/* FU4, Session 3: the content module for one session, in the same shape as l2s1.js and fu4s2.js.

 Source of every line below:
 session = FU4/Session3.file, 32 slides, "Our new things"
 book = pages 8, 9, 10, 11, 12 and 13
 audio = the recordings embedded in that session (media1 to media7)
 auth = the reading and the listening questions are composed on the words and
 structures, because the exercise items are printed pages the platform cannot
 reproduce; nothing here invents a word or a structure the lesson does not teach.

 STATUS: written, not yet seen on screen. Vercel is rate limited, so nothing below has been
 walked at 390x844. The pictures are named fu4s3-* and a picture that is not there yet hides
 itself, so the session reads correctly with no drawings at all. */

window.SESSION_KEY = 'fu4s3';
window.SESSION_LEVEL = 4;
window.SESSION_N = 3;
window.COURSE = 'FU4';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep', 'story'];

window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- THE LECTURE: eight cards ---------- */
window.STUDY = [
 { id: 'how', type: 'how', src: 'auth',
 title: { en: 'How this session works', ar: 'كيف تعمل هذه الجلسة' },
 facts: [
 { k: { en: 'Your level', ar: 'مستواك' }, v: { en: 'A1 for children, level 4', ar: 'A1 للأطفال، المستوى 4 (FU4)' } },
 { k: { en: 'This session', ar: 'هذه الجلسة' }, v: { en: 'Our new things: naming things in the classroom, and saying this, that, these and those', ar: 'أشياءنا الجديدة: نسمّي أشياء الفصل، ونقول this وthat وthese وthose' } },
 { k: { en: 'The words', ar: 'الكلمات' }, v: { en: 'The classroom words, the sounds a d g l p s, and the words for talking about a school', ar: 'كلمات الفصل، وأصوات a d g l p s، وكلمات نتكلم بها عن المدرسة' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Do every part in order, and say your answers out loud', ar: 'أنجز كل جزء بالترتيب، وقُل إجاباتك بصوت عالٍ' } },
 { k: { en: 'The order', ar: 'الترتيب' }, v: { en: 'Lecture, grammar, words, listening, reading, writing, speaking, shadowing, then the story', ar: 'الشرح، ثم القواعد، ثم الكلمات، ثم الاستماع، ثم القراءة، ثم الكتابة، ثم التحدث، ثم التظليل، ثم القصة' } }
 ],
 rulesTitle: { en: 'Three things to remember', ar: 'ثلاثة أشياء تذكّرها' },
 rules: [
 { en: 'A part does not open until the part before it is finished.', ar: 'لا يُفتح جزء قبل إنهاء الجزء الذي قبله.' },
 { en: 'Every answer shows the reason after you choose.', ar: 'كل إجابة تُظهر السبب بعد اختيارك.' },
 { en: 'Nothing here is timed. Take the time you need.', ar: 'لا شيء هنا محدد بوقت. خُذ وقتك.' }
 ] },

 { id: 'things1', type: 'phrases', src: 'book',
 title: { en: 'In the classroom (1)', ar: 'في الفصل (1)' },
 lead: { en: 'Seven things in a classroom. Tap each one to hear it, and point at it as you say it.', ar: 'سبعة أشياء في الفصل. المس كل واحد لتسمعه، وأشِر إليه وأنت تقوله.' },
 items: [
 { en: 'classroom', ar: 'فصل' },
 { en: 'table', ar: 'طاولة' },
 { en: 'chair', ar: 'كرسي' },
 { en: 'computer', ar: 'كمبيوتر' },
 { en: 'board', ar: 'سبورة' },
 { en: 'peg', ar: 'علاقة' },
 { en: 'pencil case', ar: 'مقلمة' }
 ] },

 { id: 'things2', type: 'phrases', src: 'book',
 title: { en: 'In the classroom (2)', ar: 'في الفصل (2)' },
 lead: { en: 'Seven more. Say each word twice, then say one sentence with it.', ar: 'سبعة أخرى. قُل كل كلمة مرتين، ثم قُل جملة بها.' },
 items: [
 { en: 'poster', ar: 'ملصق' },
 { en: 'picture', ar: 'صورة' },
 { en: 'drawer', ar: 'درج' },
 { en: 'cupboard', ar: 'خزانة' },
 { en: 'CD player', ar: 'مشغل أقراص' },
 { en: 'door', ar: 'باب' },
 { en: 'window', ar: 'شباك' }
 ] },

 { id: 'this', type: 'grammar', src: 'book',
 title: { en: 'This, that, these, those', ar: 'This وthat وthese وthose' },
 lead: { en: 'One thing or many things. Near you or far away.', ar: 'شيء واحد أو أشياء كثيرة. قريب منك أو بعيد.' },
 rows: [
 { q: 'This is the new computer.', a: 'هذا الكمبيوتر الجديد. (شيء واحد قريب)' },
 { q: 'That is a new board.', a: 'تلك سبورة جديدة. (شيء واحد بعيد)' },
 { q: 'These are new tables.', a: 'هذه طاولات جديدة. (أشياء كثيرة قريبة)' },
 { q: 'Those are new pegs.', a: 'تلك علاقات جديدة. (أشياء كثيرة بعيدة)' }
 ],
 rules: [
 { en: 'This and These for things near you. That and Those for things far away.', ar: 'This وThese للأشياء القريبة. That وThose للأشياء البعيدة.' },
 { en: 'One thing takes is: This is a peg. Many things take are: These are pegs.', ar: 'الشيء الواحد يأخذ is: This is a peg. والأشياء الكثيرة تأخذ are: These are pegs.' },
 { en: 'The plural of most words adds s: table, tables. peg, pegs.', ar: 'الجمع في أغلب الكلمات بزيادة s: table تصبح tables، وpeg تصبح pegs.' }
 ] },

 { id: 'song', type: 'phrases', src: 'book',
 pic: 'fu4s3-song-classroom.png',
 title: { en: 'The song: What\'s in the classroom?', ar: 'الأغنية: ماذا في الفصل؟' },
 lead: { en: 'The recording. Tap a line to hear it now.', ar: 'التسجيل لهذه الأغنية يُشغَّل في جزء الاستماع. المس سطراً لتسمعه الآن.' },
 items: [
 { en: 'What\'s in the classroom? Let\'s have a look!', ar: 'ماذا في الفصل؟ لنلقِ نظرة!' },
 { en: 'Posters and pictures, and work in a book.', ar: 'ملصقات وصور، وعمل في كتاب.' },
 { en: 'What\'s in the classroom? What can you see?', ar: 'ماذا في الفصل؟ ماذا ترى؟' },
 { en: 'Drawers and a cupboard for you and for me.', ar: 'أدراج وخزانة لك ولي.' },
 { en: 'What\'s in the classroom? What\'s over there?', ar: 'ماذا في الفصل؟ ماذا هناك؟' },
 { en: 'A door and a window, a table and chair.', ar: 'باب وشباك، وطاولة وكرسي.' }
 ] },

 { id: 'phonics', type: 'phrases', src: 'book',
 title: { en: 'The sounds: a, d, g, l, p, s', ar: 'الأصوات: a, d, g, l, p, s' },
 lead: { en: 'Say the sound, then the word. The sound is the first sound of the word.', ar: 'قُل الصوت، ثم الكلمة. الصوت هو أول صوت في الكلمة.' },
 items: [
 { en: 'a — apple', img: 'fu4s3-phonics-apple.png', ar: 'a — تفاحة' },
 { en: 'd — dog', img: 'fu4s3-phonics-dog.png', ar: 'd — كلب' },
 { en: 'g — goat', img: 'fu4s3-phonics-goat.png', ar: 'g — عنزة' },
 { en: 'l — lion', img: 'fu4s3-phonics-lion.png', ar: 'l — أسد' },
 { en: 'p — pen', img: 'fu4s3-phonics-pen.png', ar: 'p — قلم' },
 { en: 's — sofa', img: 'fu4s3-phonics-sofa.png', ar: 's — كنبة' }
 ] },

 { id: 'school', type: 'phrases', src: 'book',
 title: { en: 'Talking about a school', ar: 'نتكلم عن مدرسة' },
 lead: { en: 'The words we use to describe a school and a classroom.', ar: 'الكلمات التي نستخدمها لوصف مدرسة وفصل.' },
 items: [
 { en: 'Our classroom is upstairs.', ar: 'فصلنا في الطابق العلوي.' },
 { en: 'It is very big and bright.', ar: 'إنه كبير ومضيء جداً.' },
 { en: 'I am in class 3C.', ar: 'أنا في فصل 3C.' },
 { en: 'How many girls are there?', ar: 'كم عدد البنات؟' },
 { en: 'What colour is his hair?', ar: 'ما لون شعره؟' },
 { en: 'My name\'s Peter. I go to Orange Park School.', ar: 'اسمي بيتر. أذهب إلى مدرسة أورانج بارك.' }
 ] },

 { id: 'today', type: 'how', src: 'auth',
 title: { en: 'What you will do today', ar: 'ما ستفعله اليوم' },
 facts: [
 { k: { en: '1 and 2', ar: '1 و2' }, v: { en: 'Grammar and words: this, that, these, those, and the classroom words', ar: 'القواعد والكلمات: this وthat وthese وthose، وكلمات الفصل' } },
 { k: { en: '3', ar: '3' }, v: { en: 'Listening: the classroom conversation, in the own voices', ar: 'الاستماع: محادثة الفصل، بأصوات النص نفسها' } },
 { k: { en: '4 and 5', ar: '4 و5' }, v: { en: 'Reading and writing: a boy describes his classroom, then you describe yours', ar: 'القراءة والكتابة: ولد يصف فصله، ثم تصف أنت فصلك' } },
 { k: { en: '6 and 7', ar: '6 و7' }, v: { en: 'Speaking and shadowing: count the things, then say the song lines', ar: 'التحدث والتظليل: عُدّ الأشياء، ثم قُل سطور الأغنية' } },
 { k: { en: '8', ar: '8' }, v: { en: 'Preparation, then the story', ar: 'التحضير، ثم القصة' } }
 ],
 rulesTitle: { en: 'Before you start', ar: 'قبل أن تبدأ' },
 rules: [
 { en: 'Say every English sentence out loud, even the short ones.', ar: 'قُل كل جملة إنجليزية بصوت عالٍ، حتى القصيرة.' },
 { en: 'If an answer is wrong, read the reason, then try the next one.', ar: 'إذا كانت الإجابة خطأ، اقرأ السبب، ثم تابع.' },
 { en: 'The story is the last part. It waits for you.', ar: 'القصة هي الجزء الأخير. إنها تنتظرك.' }
 ] },
 {
 "id": "classroomgame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: what is in the classroom?",
 "ar": "لعبة: إيه اللي في الفصل؟"
 },
 "lead": {
 "en": "The classroom words and its this, that, these, those rule.",
 "ar": "كلمات الفصل من الجلسة وقاعدة this و that و these و those، بتتلعب هنا."
 },
 "rules": {
 "en": "Choose the word, then check. One point for each right answer.",
 "ar": "اختار الكلمة، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "You write on it with a pen. What is it?",
 "o": [
 "board",
 "window",
 "door",
 "cupboard"
 ],
 "a": 0,
 "why": {
 "en": "You write on the board.",
 "ar": "بتكتب على السبورة."
 }
 },
 {
 "q": "You look through it to see outside. What is it?",
 "o": [
 "door",
 "window",
 "drawer",
 "peg"
 ],
 "a": 1,
 "why": {
 "en": "You look through the window.",
 "ar": "بتطل من الشباك."
 }
 },
 {
 "q": "You open it to go out of the room. What is it?",
 "o": [
 "peg",
 "cupboard",
 "door",
 "board"
 ],
 "a": 2,
 "why": {
 "en": "You go out through the door.",
 "ar": "بتخرج من الباب."
 }
 },
 {
 "q": "You put your clothes and books inside it. What is it?",
 "o": [
 "window",
 "board",
 "picture",
 "cupboard"
 ],
 "a": 3,
 "why": {
 "en": "A cupboard holds things.",
 "ar": "الدولاب بيشيل الحاجات."
 }
 },
 {
 "q": "You hang your coat on it. What is it?",
 "o": [
 "peg",
 "drawer",
 "picture",
 "poster"
 ],
 "a": 0,
 "why": {
 "en": "You hang a coat on a peg.",
 "ar": "بتعلق المعطف على المشجب."
 }
 },
 {
 "q": "___ is one thing, near me.",
 "o": [
 "These",
 "Those",
 "This"
 ],
 "a": 2,
 "why": {
 "en": "One thing near you is this.",
 "ar": "شيء واحد قريب منك هو this."
 }
 },
 {
 "q": "___ are many things, near me.",
 "o": [
 "These",
 "This",
 "That"
 ],
 "a": 0,
 "why": {
 "en": "Many things near you are these.",
 "ar": "حاجات كتير قريبة منك هي these."
 }
 },
 {
 "q": "___ is one thing, far from me.",
 "o": [
 "These",
 "That",
 "This"
 ],
 "a": 1,
 "why": {
 "en": "One thing far from you is that.",
 "ar": "شيء واحد بعيد هو that."
 }
 },
 {
 "q": "___ are many things, far from me.",
 "o": [
 "These",
 "That",
 "Those"
 ],
 "a": 2,
 "why": {
 "en": "Many things far from you are those.",
 "ar": "حاجات كتير بعيدة هي those."
 }
 },
 {
 "q": "The sound at the start of \"dog\" is ___.",
 "o": [
 "g",
 "d",
 "p",
 "s"
 ],
 "a": 1,
 "why": {
 "en": "Dog starts with d, like the letter d.",
 "ar": "dog بتبدأ بحرف d."
 }
 },
 {
 "q": "The sound at the start of \"apple\" is ___.",
 "o": [
 "p",
 "l",
 "a",
 "s"
 ],
 "a": 2,
 "why": {
 "en": "Apple starts with a.",
 "ar": "apple بتبدأ بحرف a."
 }
 }
 ]
 }
];

/* ---------- PRACTICE: eight grammar questions and eight word questions ---------- */
window.PRACTICE = {
 pass: 0.7,
 draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Every item here asks about this session only: this, that, these and those, one thing and many things, near and far.', ar: 'كل سؤال هنا عن هذه الجلسة فقط: this وthat وthese وthose، شيء واحد وأشياء كثيرة، قريب وبعيد.' },
 vIntro: { en: 'Word questions', ar: 'أسئلة الكلمات' },
 vBody: { en: 'Every item here asks about the classroom words. The answer and the reason come after you choose.', ar: 'كل سؤال هنا عن كلمات الفصل في هذه الجلسة. الإجابة والسبب يظهران بعد اختيارك.' },
 grammarIds: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8'],
 vocabIds: ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8'],
 bank: [
 { id: 'g1', kind: 'mc', ctx: 'One thing near you', q: '___ is the new computer.', o: ['This', 'These', 'Those', 'They'], a: 0,
 why: 'One thing, near you, so it is This: "This is the new computer."', ar: 'شيء واحد قريب، لذلك نستخدم This.' },
 { id: 'g2', kind: 'mc', ctx: 'Many things near you', q: '___ are new tables.', o: ['These', 'This', 'That', 'It'], a: 0,
 why: 'Many things, near you, so it is These: "These are new tables."', ar: 'أشياء كثيرة قريبة، لذلك نستخدم These.' },
 { id: 'g3', kind: 'mc', ctx: 'One thing far away', q: '___ is a new board.', o: ['That', 'These', 'Those', 'They'], a: 0,
 why: 'One thing, far away, so it is That: "That is a new board."', ar: 'شيء واحد بعيد، لذلك نستخدم That.' },
 { id: 'g4', kind: 'mc', ctx: 'Many things far away', q: '___ are new pegs.', o: ['Those', 'That', 'This', 'It'], a: 0,
 why: 'Many things, far away, so it is Those: "Those are new pegs."', ar: 'أشياء كثيرة بعيدة، لذلك نستخدم Those.' },
 { id: 'g5', kind: 'mc', ctx: 'One thing or many?', q: '___ are bags.', o: ['These', 'This', 'That', 'It'], a: 0,
 why: 'Bags is plural and the sentence uses are, so it is These.', ar: 'bags جمع والجملة بها are، لذلك نستخدم These.' },
 { id: 'g6', kind: 'mc', ctx: 'One thing or many?', q: '___ is a ruler.', o: ['This', 'These', 'Those', 'They'], a: 0,
 why: 'A ruler is one thing and the sentence uses is, so it is This.', ar: 'a ruler شيء واحد والجملة بها is، لذلك نستخدم This.' },
 { id: 'g7', kind: 'mc', ctx: 'One thing or many?', q: '___ are pencils.', o: ['Those', 'That', 'This', 'It'], a: 0,
 why: 'Pencils is plural and the sentence uses are, so it is Those.', ar: 'pencils جمع والجملة بها are، لذلك نستخدم Those.' },
 { id: 'g8', kind: 'mc', ctx: 'One thing or many?', q: '___ is a computer.', o: ['That', 'These', 'Those', 'They'], a: 0,
 why: 'A computer is one thing and the sentence uses is, so it is That.', ar: 'a computer شيء واحد والجملة بها is، لذلك نستخدم That.' },

 { id: 'v1', kind: 'mc', ctx: 'The room you learn in', q: 'Which word is the room where the class sits?', o: ['classroom', 'cupboard', 'pencil case', 'poster'], a: 0,
 why: 'The class sits in the classroom. A cupboard, a pencil case and a poster are things inside it.', ar: 'الفصل هو الغرفة التي تجلس فيها الحصة.' },
 { id: 'v2', kind: 'mc', ctx: 'You write on it', q: 'Which word is the thing the teacher writes on?', o: ['board', 'table', 'door', 'window'], a: 0,
 why: 'The teacher writes on the board.', ar: 'المعلمة تكتب على السبورة.' },
 { id: 'v3', kind: 'mc', ctx: 'Your pencils live here', q: 'Which word holds your pencils and pens?', o: ['pencil case', 'peg', 'drawer', 'chair'], a: 0,
 why: 'A pencil case holds pencils and pens.', ar: 'المقلمة تحفظ الأقلام.' },
 { id: 'v4', kind: 'mc', ctx: 'Your coat goes here', q: 'Which word is the thing you hang your coat on?', o: ['peg', 'poster', 'picture', 'CD player'], a: 0,
 why: 'A peg is for hanging things on. The story says "Those are your new pegs."', ar: 'العلاقة نعلّق عليها الأشياء.' },
 { id: 'v5', kind: 'mc', ctx: 'You sit on it', q: 'Which word do you sit on?', o: ['chair', 'table', 'board', 'window'], a: 0,
 why: 'You sit on a chair and put the reading on a table.', ar: 'نجلس على الكرسي ونضع النص على الطاولة.' },
 { id: 'v6', kind: 'mc', ctx: 'It has shelves and doors', q: 'Which word is the big thing that keeps books in the classroom?', o: ['cupboard', 'computer', 'door', 'picture'], a: 0,
 why: 'A cupboard keeps books and things. The song says "Drawers and a cupboard for you and for me."', ar: 'الخزانة تحفظ الكتب والأشياء.' },
 { id: 'v7', kind: 'mc', ctx: 'It plays a disc', q: 'Which word is the thing that plays music in the classroom?', o: ['CD player', 'board', 'peg', 'chair'], a: 0,
 why: 'A CD player plays music.', ar: 'مشغل الأقراص يشغّل الموسيقى.' },
 { id: 'v8', kind: 'mc', ctx: 'It is on the wall and it has pictures', q: 'Which word is a big picture you put on the wall?', o: ['poster', 'window', 'drawer', 'door'], a: 0,
 why: 'A poster goes on the wall. The song says "Posters and pictures".', ar: 'الملصق يُعلَّق على الحائط.' }
 ],
 pics: {
 g1: 'fu4s3-grammar-1.png', g2: 'fu4s3-grammar-2.png', g3: 'fu4s3-grammar-3.png', g4: 'fu4s3-grammar-4.png',
 v1: 'fu4s3-vocab-classroom.png', v2: 'fu4s3-vocab-board.png', v3: 'fu4s3-vocab-pencilcase.png', v4: 'fu4s3-vocab-peg.png',
 v5: 'fu4s3-vocab-table.png', v6: 'fu4s3-vocab-cupboard.png', v7: 'fu4s3-vocab-cdplayer.png', v8: 'fu4s3-vocab-computer.png'
 },
 picsAfter: { v1: 'fu4s3-vocab-classroom.png' },
 cues: {
 g5: 'خلي بالك: bags جمع، لذلك are ومعها These.',
 g7: 'خلي بالك: pencils جمع، لذلك are ومعها Those.'
 }
};

/* ---------- LISTENING: the recording of the p.8 conversation ----------
 The recording is one continuous track with no clean pauses between lines, so the whole
 conversation plays from the real recording and a single line is spoken by the device voice.
 If fu4s3-dialogue.mp3 is not in the repository yet, everything falls back to the device voice. */
window.LISTEN = {
 "pic": "fu4s3-listen-classroom.png",
 "title": {
  "en": "Listening: our new classroom",
  "ar": "الاستماع: فصلنا الجديد"
 },
 "sub": {
  "en": "The recording. ",
  "ar": "التسجيل نفسه، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "A teacher shows a new pupil round the classroom. Listen once without reading, then listen again.",
  "ar": "معلمة تُري تلميذاً جديداً الفصل. استمع مرة دون قراءة، ثم استمع مرة أخرى."
 },
 "src": {
  "en": "The recording. Tap a line to hear it in the device voice.",
  "ar": "التسجيل لمحادثة. المس سطراً لتسمعه بصوت الجهاز."
 },
 "pass": 0.6,
 "people": {
  "Teacher": {
   "en": "Teacher",
   "ar": "المعلمة"
  },
  "Children": {
   "en": "Children",
   "ar": "الأطفال"
  },
  "Rosie": {
   "en": "Rosie",
   "ar": "روزي"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "A teacher and a new pupil. Listen for the things in the classroom and for the word that says near or far.",
    "ar": "معلمة وتلميذ جديد. استمع لأشياء الفصل وللكلمة التي تقول قريب أو بعيد."
   },
   "phrase": "Those are your new pegs.",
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
    "en": "\"Those are your\" runs together as /ðəʊzə jə/, and the stress falls on \"pegs\".",
    "ar": "«Those are your» بتتقال /ðəʊzə jə/، والنبرة على pegs."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "fu4s3-dialogue.mp3",
  "note": {
   "en": "Play the conversation twice before the questions.",
   "ar": "شغّل المحادثة مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "who": "Teacher",
    "text": "Look at the classroom."
   },
   {
    "id": "l2",
    "who": "Teacher",
    "text": "These are your new tables and chairs."
   },
   {
    "id": "l3",
    "who": "Teacher",
    "text": "Those are your new pegs."
   },
   {
    "id": "l4",
    "who": "Children",
    "text": "Animal pegs!"
   },
   {
    "id": "l5",
    "who": "Teacher",
    "text": "That is our new whiteboard."
   },
   {
    "id": "l6",
    "who": "Teacher",
    "text": "And this is the new computer."
   },
   {
    "id": "l7",
    "who": "Children",
    "text": "Look! Wow."
   },
   {
    "id": "l8",
    "who": "Teacher",
    "text": "Do you like our new things?"
   },
   {
    "id": "l9",
    "who": "Children",
    "text": "Yes, we do."
   },
   {
    "id": "l10",
    "who": "Teacher",
    "text": "And is this a new teddy, Rosie?"
   },
   {
    "id": "l11",
    "who": "Rosie",
    "text": "No. This is my new pencil case."
   },
   {
    "id": "l12",
    "who": "Rosie",
    "text": "Look. New pencils and pens."
   }
  ]
 },
 "qs": [
  {
   "id": "l1q",
   "q": "What are the new tables and chairs?",
   "o": [
    "Yours, the new pupil's",
    "The teacher's",
    "Rosie's",
    "The school's old ones"
   ],
   "a": 0,
   "why": {
    "en": "The teacher says \"These are your new tables and chairs.\"",
    "ar": "المعلمة تقول \"These are your new tables and chairs.\""
   }
  },
  {
   "id": "l2q",
   "q": "What are the new pegs like?",
   "o": [
    "Animal pegs",
    "Star pegs",
    "Number pegs",
    "Plain white pegs"
   ],
   "a": 0,
   "why": {
    "en": "The children say \"Animal pegs!\"",
    "ar": "الأطفال يقولون \"Animal pegs!\""
   }
  },
  {
   "id": "l3q",
   "q": "What is new and white?",
   "o": [
    "The whiteboard",
    "The door",
    "The window",
    "The cupboard"
   ],
   "a": 0,
   "why": {
    "en": "The teacher says \"That is our new whiteboard.\"",
    "ar": "المعلمة تقول \"That is our new whiteboard.\""
   }
  },
  {
   "id": "l4q",
   "q": "What is in Rosie's new pencil case?",
   "o": [
    "Pencils and pens",
    "A teddy",
    "Some pegs",
    "A book"
   ],
   "a": 0,
   "why": {
    "en": "She says \"New pencils and pens.\"",
    "ar": "هي تقول \"New pencils and pens.\""
   }
  },
  {
   "id": "l5q",
   "q": "Do the children like the new things?",
   "o": [
    "Yes, they do",
    "No, they do not",
    "Only Rosie does",
    "The conversation does not say"
   ],
   "a": 0,
   "why": {
    "en": "They answer \"Yes, we do.\"",
    "ar": "هم يجيبون \"Yes, we do.\""
   }
  }
 ]
};

/* ---------- READING: a passage in the shape, not a copy page ---------- */
window.READING = {
 pic: 'fu4s3-reading-school.png',
 title: { en: 'Our classroom upstairs', ar: 'فصلنا في الطابق العلوي' },
 pass: 0.6,
 text: [
 'My name\'s Omar. I go to Star School.',
 'Our classroom is upstairs. It is very big and bright.',
 'I am in class 3B. There are eleven girls and thirteen boys in my class.',
 'Our teacher is Miss Hana.',
 'On the walls there are posters and pictures.',
 'There is a new computer and a new whiteboard.',
 'Those are my new pegs by the door.',
 'I like my new classroom.'
 ],
 note: { en: 'Six questions about the text. Every answer is in the text.', ar: 'ستة أسئلة عن النص. كل إجابة موجودة في النص.' },
 qs: [
 { id: 'r1', q: 'Where is Omar\'s classroom?', o: ['Upstairs', 'Downstairs', 'By the door', 'In the playground'], a: 0,
 why: { en: 'The text says "Our classroom is upstairs."', ar: 'النص يقول "Our classroom is upstairs."' } },
 { id: 'r2', q: 'What class is Omar in?', o: ['3B', '3C', 'Star School', 'Miss Hana'], a: 0,
 why: { en: 'The text says "I am in class 3B."', ar: 'النص يقول "I am in class 3B."' } },
 { id: 'r3', q: 'How many boys are there in his class?', o: ['Thirteen', 'Eleven', 'Twelve', 'Fourteen'], a: 0,
 why: { en: 'The text says "There are eleven girls and thirteen boys in my class."', ar: 'النص يقول "eleven girls and thirteen boys".' } },
 { id: 'r4', q: 'What is his teacher\'s name?', o: ['Miss Hana', 'Mrs Cooper', 'Miss Jones', 'Rosie'], a: 0,
 why: { en: 'The text says "Our teacher is Miss Hana."', ar: 'النص يقول "Our teacher is Miss Hana."' } },
 { id: 'r5', q: 'What is on the walls?', o: ['Posters and pictures', 'Tables and chairs', 'Pegs and a door', 'A computer'], a: 0,
 why: { en: 'The text says "On the walls there are posters and pictures."', ar: 'النص يقول "On the walls there are posters and pictures."' } },
 { id: 'r6', q: 'What is new in the classroom?', o: ['A computer and a whiteboard', 'A door and a window', 'A cupboard', 'The tables'], a: 0,
 why: { en: 'The text says "There is a new computer and a new whiteboard."', ar: 'النص يقول "a new computer and a new whiteboard".' } }
 ],
 personal: { en: 'Now say three things about your own classroom.', ar: 'الآن قُل ثلاثة أشياء عن فصلك أنت.' }
};

/* ---------- WRITING: five sentences ---------- */
window.WRITING = {
 pic: 'fu4s3-writing-classroom.png',
 sentences: 5,
 minWords: 25,
 needPhrases: 2,
 prompt: { en: 'Write five sentences about your classroom: one thing near you, one thing far away, and your teacher.', ar: 'اكتب خمس جمل عن فصلك: شيء قريب منك، وشيء بعيد، ومعلمتك.' },
 help: [
 { en: 'Start with This is for something near you.', ar: 'ابدأ بـ This is لشيء قريب منك.' },
 { en: 'Use These are for many things near you.', ar: 'استخدم These are لأشياء كثيرة قريبة.' },
 { en: 'Use That is or Those are for things far away.', ar: 'استخدم That is أو Those are للأشياء البعيدة.' },
 { en: 'A sentence starts with a capital letter. So does a name.', ar: 'الجملة تبدأ بحرف كبير، وكذلك الاسم.' }
 ],
 starters: [
 'This is my classroom…',
 'These are the tables…',
 'That is the board…',
 'Those are the windows…',
 'Our teacher is …'
 ],
 phrases: ['This is', 'These are', 'That is', 'Those are'],
 model: 'This is my classroom. It is big and bright. These are our new tables and chairs. That is the board. Those are the pegs by the door. Our teacher is Miss Hana.'
};

/* ---------- SPEAKING: count and point, from ---------- */
window.SPEAKING = {
 pic: 'fu4s3-speak-classroom.png',
 minSeconds: 12,
 fastSeconds: 5,
 qs: [
 { id: 's1', q: 'In your classroom now, how many girls are there? Answer with there are.', use: ['There are …', 'girls'], model: 'There are four girls in my class.' },
 { id: 's2', q: 'How many boys are there?', use: ['There are …', 'boys'], model: 'There are three boys.' },
 { id: 's3', q: 'How many windows and how many doors are there?', use: ['There are … windows', 'There is … door'], model: 'There are two windows and there is one door.' },
 { id: 's4', q: 'What colour is his hair?', use: ['His hair is …'], model: 'His hair is brown.' },
 { id: 's5', q: 'Say two sentences about things near you, then two about things far away.', use: ['This is …', 'These are …', 'That is …', 'Those are …'], model: 'This is my pencil case. These are my pencils. That is the board. Those are the pegs.' },
 { id: 's6', q: 'Ask your teacher two questions about the classroom.', use: ['How many … are there?', 'What colour is …?'], model: 'How many windows are there? What colour is the door?' }
 ],
 tips: [
 { en: 'Say the whole sentence, not just the word.', ar: 'قُل الجملة كاملة، لا الكلمة وحدها.' },
 { en: 'When you count more than one thing, use There are.', ar: 'عندما تعدّ أكثر من شيء، استخدم There are.' }
 ]
};

/* ---------- SHADOWING: the song, line by line ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'fu4s3-song.mp3',
 src: { en: 'The lines \'s song. The recording of the whole song plays in the listening part; here each line is spoken by the device voice so you can copy it slowly.', ar: 'سطور أغنية النص. تسجيل الأغنية كاملة يُشغَّل في جزء الاستماع؛ وهنا يُقرأ كل سطر بصوت الجهاز لتقلّده ببطء.' },
 lines: [
 { id: 'l1', who: 'Song', text: 'What\'s in the classroom? What\'s in the classroom?' },
 { id: 'l2', who: 'Song', text: 'Let\'s have a look!' },
 { id: 'l3', who: 'Song', text: 'Posters and pictures, and work in a book.' },
 { id: 'l4', who: 'Song', text: 'What\'s in the classroom? What can you see?' },
 { id: 'l5', who: 'Song', text: 'Drawers and a cupboard for you and for me.' },
 { id: 'l6', who: 'Song', text: 'What\'s in the classroom? What\'s over there?' },
 { id: 'l7', who: 'Song', text: 'A door and a window, a table and chair.' },
 { id: 'l8', who: 'Song', text: 'What\'s in the classroom? What can you see?' },
 { id: 'l9', who: 'Song', text: 'A board and pegs for you and for me.' }
 ]
};

/* ---------- PREPARATION ---------- */
window.PREP = {
 "next": "exam",
 "vocab": [
  {
   "en": "do a job-share",
   "ar": "تقاسم الوظيفة بين شخصين",
   "pct": 100,
   "ex": "",
   "src": "next"
  },
  {
   "en": "one of the perks",
   "ar": "من مميزات الشغل",
   "pct": 90,
   "ex": "",
   "src": "next"
  },
  {
   "en": "nine-to-five",
   "ar": "شغل من 9 لـ 5",
   "pct": 80,
   "ex": "",
   "src": "next"
  },
  {
   "en": "self-employed",
   "ar": "شغال لنفسك",
   "pct": 70,
   "ex": "",
   "src": "next"
  },
  {
   "en": "stuck in a rut",
   "ar": "واقف مكانك من غير تغيير",
   "pct": 60,
   "ex": "",
   "src": "next"
  },
  {
   "en": "a dead-end job",
   "ar": "شغل ملهوش مستقبل",
   "pct": 50,
   "ex": "",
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
   "q": "Which word means \"تقاسم الوظيفة بين شخصين\"?",
   "o": [
    "one of the perks",
    "self-employed",
    "nine-to-five",
    "do a job-share"
   ],
   "a": 3,
   "why": {
    "en": "do a job-share means تقاسم الوظيفة بين شخصين.",
    "ar": "do a job-share معناها تقاسم الوظيفة بين شخصين."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"من مميزات الشغل\"?",
   "o": [
    "nine-to-five",
    "one of the perks",
    "do a job-share",
    "self-employed"
   ],
   "a": 1,
   "why": {
    "en": "one of the perks means من مميزات الشغل.",
    "ar": "one of the perks معناها من مميزات الشغل."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"شغل من 9 لـ 5\"?",
   "o": [
    "self-employed",
    "nine-to-five",
    "do a job-share",
    "one of the perks"
   ],
   "a": 1,
   "why": {
    "en": "nine-to-five means شغل من 9 لـ 5.",
    "ar": "nine-to-five معناها شغل من 9 لـ 5."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"شغال لنفسك\"?",
   "o": [
    "nine-to-five",
    "one of the perks",
    "self-employed",
    "do a job-share"
   ],
   "a": 2,
   "why": {
    "en": "self-employed means شغال لنفسك.",
    "ar": "self-employed معناها شغال لنفسك."
   }
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "A new conversation with the words for the exam",
  "ar": "محادثة جديدة بكلمات الامتحان"
 },
 "marks": [
  "do a job-share",
  "one of the perks",
  "nine-to-five",
  "self-employed",
  "stuck in a rut",
  "a dead-end job"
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
   "en": "2 people speak: Teacher and Nour.",
   "ar": "2 أشخاص بيتكلموا: Teacher و Nour."
  }
 },
 "dialogue": [
  {
   "who": "Teacher",
   "text": "Do a job-share with me this term.",
   "ar": "خد شغل بالمشاركة معايا الترم ده.",
   "audio": "prep-fu4s3-s01.mp3"
  },
  {
   "who": "Nour",
   "text": "One of the perks is a shorter day.",
   "ar": "من مميزاتها يوم أقصر.",
   "audio": "prep-fu4s3-s02.mp3"
  },
  {
   "who": "Teacher",
   "text": "I am self-employed, not nine-to-five.",
   "ar": "أنا بشتغل لحسابي مش من 9 لـ5.",
   "audio": "prep-fu4s3-s03.mp3"
  },
  {
   "who": "Nour",
   "text": "I am stuck in a rut, not in a dead-end job.",
   "ar": "أنا واقف في مكاني، بس مش شغل مسدود.",
   "audio": "prep-fu4s3-s04.mp3"
  }
 ],
 "title": {
  "en": "Before the exam",
  "ar": "قبل الامتحان"
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Teacher",
    "Nour",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Teacher speaks first.",
    "ar": "Teacher هو أول من يتكلم."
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
    "en": "Two people speak: Teacher and Nour.",
    "ar": "شخصان يتكلمان: Teacher وNour."
   }
  }
 ],
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {
   "en": "Before the exam",
   "ar": "قبل الامتحان"
  },
  "file": "fu4s3-prep-v2.mp4",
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

/* ---------- THE STORY: the part ----------
 Part 3 of the Mansour story belongs to session 3. Its five questions are written from the
 part's own burned-in captions, one complete caption line behind every key. The other parts
 are not in this file: a session carries only its own part. */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 { id: 'p3', session: 3, file: 'story-p3.mp4', poster: 'story-p3.jpg',
 line: { en: 'Poor donkey', ar: 'مسكين يا حمار' },
 qs: [
 { id: 'p3q1', q: 'What does the uncle\'s house look like?', o: ['Old and broken', 'New and big', 'Small and new', 'White and clean'], a: 0,
 why: { en: 'The story says "Everything is old." and "Everything is broken."', ar: 'القصة تقول "Everything is old." و"Everything is broken."' } },
 { id: 'p3q2', q: 'What colour is the uncle\'s donkey?', o: ['White', 'Brown', 'Grey', 'Black'], a: 0,
 why: { en: 'The story says "Mansour sees his uncle\'s white donkey."', ar: 'القصة تقول "Mansour sees his uncle\'s white donkey."' } },
 { id: 'p3q3', q: 'Who does Mansour give some coins to?', o: ['A farmer', 'His uncle', 'Marissa', 'A man in the town'], a: 0,
 why: { en: 'The story says "Mansour gives some coins to a farmer."', ar: 'القصة تقول "Mansour gives some coins to a farmer."' } },
 { id: 'p3q4', q: 'What does Mansour ask for the donkey?', o: ['Some hay', 'Some water', 'Some money', 'A blanket'], a: 0,
 why: { en: 'He says "Can I have some hay for this donkey, please."', ar: 'يقول "Can I have some hay for this donkey, please."' } },
 { id: 'p3q5', q: 'What does the donkey do after it eats?', o: ['It scratches the ground with one foot', 'It runs away', 'It goes to sleep', 'It eats more hay'], a: 0,
 why: { en: 'The story says "Then it scratches the ground with one foot."', ar: 'القصة تقول "Then it scratches the ground with one foot."' } }
 ] }
 ]
};
