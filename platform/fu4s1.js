/* FU4, Session 1: the content module for one session, in the same shape as l2s1.js.

   Source of every line below:
     deck  = FU4/Session1.pptx (Family and Friends 2, Starter, Lesson One)
     book  = Family and Friends 2 Class Book, page 4 (Lesson One) and page 5 (Lesson Two)
     auth  = composed on the book's own words and structures, because the book's exercise
             items are printed pages the platform cannot reproduce; nothing here invents a
             word or a structure the lesson does not teach.

   STATUS: staged, not published, and not yet walked.
   - listen and shadow have no audio yet: the book's tracks 01-03 are not in Drive, so their
     lines point at file names that do not exist. Either we generate the lines with the
     approved voice and Ahmed drags the mp3s in, or the listen part is dropped from the kids
     shape. Do not publish this session until that is settled.
   - the session's level identity is not settled either: FU4 is A1 level 4 in the 32-level
     path he described, and the path still shows 16 levels.
*/
window.SESSION_KEY = 'fu4s1';
window.SESSION_LEVEL = 4;
window.SESSION_N = 1;

window.COURSE = {
  student: { name: 'Friend' },
  cefr: ['A1', 'A2', 'B1', 'B2'],
  bands: [
    { band: 'A1', levels: [1, 2, 3, 4, 5, 6, 7, 8], now: 4 },
    { band: 'A2', levels: [9, 10, 11, 12, 13, 14, 15, 16] },
    { band: 'B1', levels: [17, 18, 19, 20, 21, 22, 23, 24] },
    { band: 'B2', levels: [25, 26, 27, 28, 29, 30, 31, 32] }
  ],
  levelNow: 4,
  session: {
    n: 1,
    title: { en: 'Welcome back! Meet my family', ar: 'أهلاً بعودتك! تعرّف على عائلتي' },
    unit: { en: 'Starter, Lesson One', ar: 'التمهيدي، الدرس الأول' }
  },
  sessions: [
    { n: 1, title: { en: 'Welcome back! Meet my family', ar: 'أهلاً بعودتك! تعرّف على عائلتي' }, src: 'deck' },
    { n: 2, title: { en: 'Session 2', ar: 'الجلسة 2' } },
    { n: 3, title: { en: 'Session 3', ar: 'الجلسة 3' } },
    { n: 4, title: { en: 'Session 4', ar: 'الجلسة 4' } },
    { n: 5, title: { en: 'Session 5', ar: 'الجلسة 5' } },
    { n: 6, title: { en: 'Session 6', ar: 'الجلسة 6' } },
    { n: 7, title: { en: 'Session 7', ar: 'الجلسة 7' } }
  ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. STUDY: the cards a child reads before anything else ---------- */
window.STUDY = [
  { id: 'how', type: 'how', src: 'auth',
    title: { en: 'How this level works', ar: 'كيف يعمل هذا المستوى' },
    facts: [
      { k: { en: 'Your level', ar: 'مستواك' }, v: { en: 'A1 for children, level 4 (FU4)', ar: 'A1 للأطفال، المستوى 4 (FU4)' } },
      { k: { en: 'Sessions', ar: 'الجلسات' }, v: { en: 'Seven sessions, one story at the end', ar: 'سبع جلسات، وقصة في النهاية' } },
      { k: { en: 'Each session', ar: 'كل جلسة' }, v: { en: 'Nine small parts. Finish one to open the next', ar: 'تسعة أجزاء صغيرة. أنهِ جزءاً ليُفتح التالي' } },
      { k: { en: 'To finish a session', ar: 'لإنهاء الجلسة' }, v: { en: 'Do every part, and say your answers out loud', ar: 'أنجز كل جزء، وقُل إجاباتك بصوت عالٍ' } }
    ],
    rulesTitle: { en: 'In our class', ar: 'في حصتنا' },
    rules: [
      { en: 'Speak English, even a little.', ar: 'تحدث بالإنجليزية، ولو قليلاً.' },
      { en: 'Listen to your friend and wait your turn.', ar: 'استمع لصديقك وانتظر دورك.' },
      { en: 'Say the words out loud, not in your head.', ar: 'قل الكلمات بصوت عالٍ، لا في سرك.' },
      { en: 'If you do not know, say "I do not know yet".', ar: 'إذا لم تعرف قل: "I do not know yet".' }
    ]
  },
  { id: 'family', type: 'vocab', src: 'book',
    title: { en: 'My family', ar: 'عائلتي' },
    note: { en: 'These are the people in Rosy\'s family, from the picture on page 5.', ar: 'هؤلاء هم أفراد عائلة روزي، من الصورة في صفحة 5.' },
    items: [
      { en: 'mum', ar: 'ماما', ex: 'This is Rosy\'s mum.' },
      { en: 'dad', ar: 'بابا', ex: 'This is Rosy\'s dad.' },
      { en: 'brother', ar: 'أخ', ex: 'Tim is Rosy\'s brother.' },
      { en: 'sister', ar: 'أخت', ex: 'She is my sister.' },
      { en: 'grandma', ar: 'جدة', ex: 'This is my grandma.' },
      { en: 'grandpa', ar: 'جد', ex: 'This is my grandpa.' },
      { en: 'aunt', ar: 'خالة / عمة', ex: 'My aunt is here.' },
      { en: 'uncle', ar: 'خال / عم', ex: 'My uncle is here.' },
      { en: 'cousin', ar: 'ابن/بنت الخال أو العم', ex: 'This is my cousin, Tim.' }
    ]
  },
  { id: 'got', type: 'grammar', src: 'book',
    title: { en: 'I\'ve got … He\'s got …', ar: 'أنا عندي … هو عنده …' },
    note: { en: 'We use have got to say what someone has. Listen to how it joins: I\'ve got, He\'s got, She\'s got.', ar: 'نستخدم have got للحديث عما يملكه شخص. لاحظ كيف تتصل: I\'ve got وHe\'s got وShe\'s got.' },
    rows: [
      { a: 'I\'ve got brown hair.', b: 'أنا عندي شعر بني.' },
      { a: 'He\'s got green eyes.', b: 'هو عنده عيون خضراء.' },
      { a: 'She\'s got curly hair.', b: 'هي عندها شعر مجعد.' },
      { a: 'Billy\'s got lots of teddy bears.', b: 'بيلي عنده دببة كثيرة.' }
    ],
    tip: { en: 'He\'s got and She\'s got, never "He have got".', ar: 'نقول He\'s got وShe\'s got، ولا نقول "He have got".' }
  },
  { id: 'where', type: 'phrases', src: 'deck',
    title: { en: 'Where\'s Billy?', ar: 'أين بيلي؟' },
    note: { en: 'This is the question from the game in the lesson. The answer is short.', ar: 'هذا سؤال اللعبة في الدرس. الإجابة قصيرة.' },
    rows: [
      { a: 'Where\'s Billy?', b: 'أين بيلي؟' },
      { a: 'Is he under the bed?', b: 'هل هو تحت السرير؟' },
      { a: 'Yes, he is.', b: 'نعم.' },
      { a: 'No, he isn\'t.', b: 'لا.' }
    ],
    words: [
      { en: 'bed', ar: 'سرير' }, { en: 'table', ar: 'ترابيزة' },
      { en: 'chair', ar: 'كرسي' }, { en: 'bag', ar: 'شنطة' }
    ]
  },
  { id: 'comic', type: 'class', src: 'book',
    title: { en: 'The video tour: six pictures', ar: 'جولة الفيديو: ست صور' },
    note: { en: 'Rosy films her family. Read the six pictures from page 4 in order.', ar: 'روزي تصوّر عائلتها. اقرأ الصور الست من صفحة 4 بالترتيب.' },
    panels: [
      { n: 1, who: 'Rosy', en: 'Hello. My name\'s Rosy. I\'ve got brown hair.', ar: 'مرحباً. اسمي روزي. عندي شعر بني.' },
      { n: 2, who: 'Rosy', en: 'This is my cousin, Tim. He\'s got green eyes.', ar: 'هذا ابن عمي تيم. عنده عيون خضراء.' },
      { n: 3, who: 'Rosy', en: 'I\'ve got a little brother. His name\'s Billy. He\'s two. He\'s got curly hair.', ar: 'عندي أخ صغير. اسمه بيلي. عمره سنتان. عنده شعر مجعد.' },
      { n: 4, who: 'Billy', en: 'This is Billy\'s bedroom. He\'s got lots of teddy bears.', ar: 'هذه غرفة بيلي. عنده دببة كثيرة.' },
      { n: 5, who: 'Rosy', en: 'Where\'s Billy? Is he under the bed? — No, he isn\'t.', ar: 'أين بيلي؟ هل هو تحت السرير؟ — لا.' },
      { n: 6, who: 'Billy', en: 'Look! This isn\'t a teddy bear. It\'s me! Billy!', ar: 'انظر! هذا ليس دباً. إنه أنا! بيلي!' }
    ]
  },
  { id: 'song', type: 'audio', src: 'book',
    title: { en: 'The welcome song', ar: 'أغنية الترحيب' },
    note: { en: 'The class sings this together. Say it with the rhythm: strong, weak, strong, weak.', ar: 'الصف يغني هذه معاً. قلها بإيقاع: قوي، ضعيف، قوي، ضعيف.' },
    lines: [
      'Welcome back, to all our friends.',
      'Fun and learning never end!',
      'Welcome back, it\'s a happy day.',
      'A day for learning, a day for play!'
    ]
  }
];

/* ---------- 2-3. PRACTICE: grammar and words ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });

window.PRACTICE = {
  pass: 0.7, draw: 15,
  grammarIds: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8'],
  vocabIds: ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8'],
  bank: [
    mc('g1', 'Looking at a photo', 'Rosy ___ brown hair.', ['\'s got', 'got', 'have', 'is got'], 0,
      'Rosy is she, so we say she\'s got: "Rosy\'s got brown hair."',
      'روزي تعني she، لذلك نقول she\'s got: "Rosy\'s got brown hair."'),
    mc('g2', 'Talking about Tim', 'Tim ___ green eyes.', ['\'s got', 'have got', 'got', 'is'], 0,
      'Tim is he: "Tim\'s got green eyes."',
      'تيم تعني he: "Tim\'s got green eyes."'),
    mc('g3', 'About yourself', '___ got a little brother.', ['I\'ve', 'I\'m', 'He\'s', 'She\'s'], 0,
      'About myself I say I\'ve got: "I\'ve got a little brother."',
      'عن نفسي أقول I\'ve got: "I\'ve got a little brother."'),
    mc('g4', 'Asking about Billy', '___ Billy? "He\'s under the bed."', ['Where\'s', 'Who\'s', 'What\'s', 'How\'s'], 0,
      'The answer says where, so the question is Where\'s.',
      'الإجابة تقول المكان، لذلك السؤال Where\'s.'),
    mc('g5', 'The game', 'Is he under the chair?', ['Yes, he is.', 'Yes, he does.', 'Yes, he has.', 'Yes, it is.'], 0,
      'A question with Is is answered with is: "Yes, he is."',
      'السؤال بـ Is يُجاب بـ is: "Yes, he is."'),
    mc('g6', 'The game again', 'Is he under the table?', ['No, he isn\'t.', 'No, he doesn\'t.', 'No, he not.', 'No, he aren\'t.'], 0,
      'The short negative answer is "No, he isn\'t."',
      'الإجابة السلبية القصيرة هي "No, he isn\'t."'),
    mc('g7', 'Describing grandma', 'This is Rosy\'s grandma. ___ got white hair.', ['She\'s', 'He\'s', 'It\'s', 'They\'ve'], 0,
      'Grandma is she: "She\'s got white hair."',
      'الجدة تعني she: "She\'s got white hair."'),
    mc('g8', 'Describing dad', 'This is Rosy\'s dad. He\'s got ___ hair.', ['short', 'shortly', 'shorter', 'shorts'], 0,
      'After has got we describe with the adjective: short hair.',
      'بعد has got نصف بالصفة: short hair.'),

    mc('v1', 'Family picture', 'Your mother\'s mother is your …', ['grandma', 'aunt', 'sister', 'cousin'], 0,
      'Your mother\'s mother is your grandma.',
      'أم أمك هي جدتك: grandma.'),
    mc('v2', 'Family picture', 'Your father\'s brother is your …', ['uncle', 'cousin', 'grandpa', 'brother'], 0,
      'Your father\'s brother is your uncle.',
      'أخ أبيك هو عمك: uncle.'),
    mc('v3', 'Family picture', 'Your aunt\'s son is your …', ['cousin', 'brother', 'uncle', 'nephew'], 0,
      'Your aunt\'s son is your cousin.',
      'ابن عمتك أو خالتك هو cousin.'),
    mc('v4', 'Billy\'s room', 'Billy sleeps in a …', ['bed', 'bag', 'table', 'chair'], 0,
      'You sleep in a bed.',
      'أنت تنام في سرير: bed.'),
    mc('v5', 'The game', 'You carry your books in a …', ['bag', 'bed', 'chair', 'table'], 0,
      'You carry books in a bag.',
      'تحمل كتبك في شنطة: bag.'),
    mc('v6', 'The game', 'You sit on a …', ['chair', 'bag', 'bed', 'table'], 0,
      'You sit on a chair.',
      'تجلس على كرسي: chair.'),
    mc('v7', 'Describing hair', 'Rosy\'s hair is not straight. It is …', ['curly', 'long', 'black', 'short'], 0,
      'The opposite of straight is curly, and that is how the book describes Rosy\'s brother.',
      'عكس straight هو curly، وهكذا يصف الكتاب شعر أخ روزي.'),
    mc('v8', 'Describing eyes', 'Tim\'s eyes are …', ['green', 'curly', 'short', 'long'], 0,
      'The book says "He\'s got green eyes." Colour, not shape.',
      'الكتاب يقول "He\'s got green eyes." لون وليس شكلاً.')
  ]
};

/* ---------- 4. READING: the comic, read as a story ---------- */
window.READING = {
  pass: 0.6,
  title: { en: 'Rosy\'s video tour', ar: 'جولة روزي بالفيديو' },
  text: [
    'Rosy has got a camera. She wants to make a video about her family. "Hello. My name\'s Rosy. I\'ve got brown hair," she says.',
    '"This is my cousin, Tim. He\'s got green eyes." Tim waves at the camera. "Hello, everyone!"',
    '"I\'ve got a little brother. His name\'s Billy. He\'s two. He\'s got curly hair." Billy is not in the living room. Where is he?',
    '"This is Billy\'s bedroom. He\'s got lots of teddy bears." The bears are on the bed, on the chair and in a bag.',
    '"Where\'s Billy? Is he under the bed?" asks Rosy. "No, he isn\'t," says Tim.',
    'Then one teddy bear moves. "Look! This isn\'t a teddy bear. It\'s me! Billy!"'
  ],
  qs: [
    { id: 'r1', q: 'Who has got brown hair?', o: ['Rosy', 'Tim', 'Billy', 'the teddy bear'], a: 0,
      why: { en: 'Rosy says it herself: "I\'ve got brown hair."', ar: 'روزي تقولها بنفسها: "I\'ve got brown hair."' } },
    { id: 'r2', q: 'Who is Tim?', o: ['Rosy\'s cousin', 'Rosy\'s brother', 'Rosy\'s dad', 'Rosy\'s teacher'], a: 0,
      why: { en: '"This is my cousin, Tim."', ar: '"This is my cousin, Tim."' } },
    { id: 'r3', q: 'How old is Billy?', o: ['Two', 'Four', 'Six', 'Ten'], a: 0,
      why: { en: '"He\'s two."', ar: '"He\'s two."' } },
    { id: 'r4', q: 'Where are the teddy bears?', o: ['On the bed, on the chair and in a bag', 'Under the table', 'In the kitchen', 'At school'], a: 0,
      why: { en: 'The story says the bears are on the bed, on the chair and in a bag.', ar: 'القصة تقول إن الدببة على السرير وعلى الكرسي وفي الشنطة.' } },
    { id: 'r5', q: 'Is Billy under the bed?', o: ['No, he isn\'t.', 'Yes, he is.', 'Yes, he\'s a bear.', 'The story does not say.'], a: 0,
      why: { en: '"No, he isn\'t," says Tim. Billy is hiding as a teddy bear.', ar: '"No, he isn\'t" يقول تيم. بيلي مختبئ في شكل دب.' } },
    { id: 'r6', q: 'Why does one teddy bear move?', o: ['Because Billy is inside it', 'Because it is a toy', 'Because Tim pushes it', 'Because it is cold'], a: 0,
      why: { en: '"It\'s me! Billy!" He was the teddy bear all the time.', ar: '"It\'s me! Billy!" كان هو الدب طوال الوقت.' } }
  ],
  personal: {
    q: { en: 'Now you. Write two sentences: one about your hair, one about your eyes.', ar: 'الآن أنت. اكتب جملتين: واحدة عن شعرك وواحدة عن عينيك.' },
    minWords: 8
  }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
  sentences: 5, minWords: 25, needPhrases: 2,
  prompt: { en: 'Write five sentences about your family. Use I\'ve got and He\'s got or She\'s got.', ar: 'اكتب خمس جمل عن عائلتك. استخدم I\'ve got وHe\'s got أو She\'s got.' },
  help: [
    { en: 'Start with your name and your age.', ar: 'ابدأ باسمك وعمرك.' },
    { en: 'Name one person and describe them: hair, eyes, age.', ar: 'اذكر شخصاً واحداً وصفه: الشعر، العيون، العمر.' },
    { en: 'Finish with one sentence about what you do together.', ar: 'اختم بجملة عما تفعلونه معاً.' }
  ],
  starters: ['My name is …', 'I\'ve got …', 'This is my …', 'He\'s got …', 'She\'s got …'],
  phrases: ['I\'ve got', 'He\'s got', 'She\'s got', 'brown hair', 'black hair', 'curly hair', 'green eyes', 'brown eyes', 'my brother', 'my sister', 'my cousin', 'my mum', 'my dad'],
  model: [
    'My name is Ali and I am nine.',
    'I\'ve got black hair and brown eyes.',
    'This is my brother. His name is Omar.',
    'He\'s got short curly hair and he is six.',
    'We play football in the street every Friday.'
  ]
};

/* ---------- 6. SPEAKING: the role-play from the deck ---------- */
window.SPEAKING = {
  minSeconds: 12, fastSeconds: 5,
  qs: [
    { id: 's1', q: 'You are the guide. Introduce yourself: your name, your hair, your eyes.',
      use: ['Hello. My name\'s …', 'I\'ve got … hair.', 'I\'ve got … eyes.'],
      model: 'Hello. My name\'s Ali. I\'ve got black hair and brown eyes.' },
    { id: 's2', q: 'Introduce one person in your family and describe them.',
      use: ['This is my …', 'His name\'s …', 'He\'s got …'],
      model: 'This is my brother. His name\'s Omar. He\'s got short curly hair and green eyes.' },
    { id: 's3', q: 'Ask the game question, then answer it.',
      use: ['Where\'s …?', 'Is he under the …?', 'Yes, he is.', 'No, he isn\'t.'],
      model: 'Where\'s Billy? Is he under the bed? No, he isn\'t. Is he under the chair? Yes, he is!' },
    { id: 's4', q: 'Say the four things in your room that the game uses: bed, table, chair, bag.',
      use: ['There is a bed.', 'I\'ve got a bag.'],
      model: 'In my room there is a bed and a chair. I\'ve got a bag under the table.' }
  ],
  tips: [
    { en: 'Say the whole sentence, not one word.', ar: 'قل الجملة كاملة وليس كلمة واحدة.' },
    { en: 'He\'s got for a boy, She\'s got for a girl.', ar: 'He\'s got للولد وShe\'s got للبنت.' },
    { en: 'Smile at the camera. This is a video tour!', ar: 'ابتسم للكاميرا. هذه جولة فيديو!' }
  ]
};

/* ---------- 5b. LISTENING: no audio yet (see the status note at the top) ---------- */
window.LISTEN = {
  title: { en: 'Listening: the video tour', ar: 'الاستماع: جولة الفيديو' },
  sub: { en: 'The six lines from the comic, one at a time.', ar: 'السطور الستة من القصة، واحداً بعد الآخر.' },
  pass: 0.6,
  dlg: {
    lines: [
      { who: 'Rosy', text: 'Hello. My name\'s Rosy. I\'ve got brown hair.', audio: 'fu4s1-l01.mp3' },
      { who: 'Rosy', text: 'This is my cousin, Tim. He\'s got green eyes.', audio: 'fu4s1-l02.mp3' },
      { who: 'Rosy', text: 'I\'ve got a little brother. His name\'s Billy. He\'s two.', audio: 'fu4s1-l03.mp3' },
      { who: 'Billy', text: 'This is Billy\'s bedroom. He\'s got lots of teddy bears.', audio: 'fu4s1-l04.mp3' },
      { who: 'Rosy', text: 'Where\'s Billy? Is he under the bed?', audio: 'fu4s1-l05.mp3' },
      { who: 'Billy', text: 'Look! This isn\'t a teddy bear. It\'s me! Billy!', audio: 'fu4s1-l06.mp3' }
    ]
  },
  qs: [
    { id: 'l1', q: 'What colour is Rosy\'s hair?', o: ['Brown', 'Black', 'Green', 'White'], a: 0,
      why: { en: 'She says "I\'ve got brown hair."', ar: 'تقول "I\'ve got brown hair."' } },
    { id: 'l2', q: 'What colour are Tim\'s eyes?', o: ['Green', 'Brown', 'Blue', 'Black'], a: 0,
      why: { en: 'She says "He\'s got green eyes."', ar: 'تقول "He\'s got green eyes."' } },
    { id: 'l3', q: 'How old is Billy?', o: ['Two', 'Three', 'Four', 'Five'], a: 0,
      why: { en: '"He\'s two."', ar: '"He\'s two."' } },
    { id: 'l4', q: 'Is Billy under the bed?', o: ['No, he isn\'t.', 'Yes, he is.', 'He is in the bag.', 'He is at school.'], a: 0,
      why: { en: 'The answer in the comic is "No, he isn\'t."', ar: 'الإجابة في القصة "No, he isn\'t."' } }
  ]
};

/* ---------- 7. SHADOWING: the same lines, said back ---------- */
window.SHADOW = {
  minTakes: 1,
  lines: window.LISTEN.dlg.lines,
  src: { en: 'Say each line after the model, in your own voice. One take of each line is enough to finish.', ar: 'قل كل سطر بعد النموذج بصوتك. تسجيل واحد لكل سطر يكفي لإنهاء المرحلة.' }
};

/* ---------- 8. PREPARATION FOR SESSION 2 ---------- */
window.PREP = {
  next: 2,
  vocab: [
    { en: 'long', ar: 'طويل', ex: 'She\'s got long hair.', src: 'book' },
    { en: 'short', ar: 'قصير', ex: 'He\'s got short hair.', src: 'book' },
    { en: 'curly', ar: 'مجعد', ex: 'Billy\'s got curly hair.', src: 'book' },
    { en: 'straight', ar: 'مستقيم (مفرود)', ex: 'Her hair is straight.', src: 'book' },
    { en: 'brown', ar: 'بني', ex: 'Rosy\'s got brown hair.', src: 'book' },
    { en: 'black', ar: 'أسود', ex: 'My hair is black.', src: 'book' },
    { en: 'white', ar: 'أبيض', ex: 'Grandma\'s got white hair.', src: 'book' }
  ],
  errorNote: { en: 'Do not say "He have got". Say "He\'s got".', ar: 'لا تقل "He have got". قل "He\'s got".' },
  quiz: [
    { id: 'q1', q: 'Which is correct?', o: ['She\'s got long hair.', 'She have got long hair.', 'She got long hair.', 'She\'s have long hair.'], a: 0,
      why: { en: 'She is she, so it is She\'s got.', ar: 'she تأخذ She\'s got.' } },
    { id: 'q2', q: 'Which word is the opposite of straight?', o: ['curly', 'long', 'brown', 'short'], a: 0,
      why: { en: 'Straight hair and curly hair are opposites.', ar: 'straight وcurly متضادتان.' } },
    { id: 'q3', q: 'Which word describes a colour?', o: ['brown', 'curly', 'long', 'short'], a: 0,
      why: { en: 'Brown is a colour. The others describe shape or length.', ar: 'brown لون، والباقي شكل أو طول.' } },
    { id: 'q4', q: 'Grandma has got ___ hair.', o: ['white', 'green', 'curly long short', 'eyes'], a: 0,
      why: { en: 'The book says Grandma has got white hair.', ar: 'الكتاب يقول إن الجدة عندها شعر أبيض.' } }
  ],
  pass: 0.75,
  readingTitle: { en: 'Read: At the door', ar: 'اقرأ: على الباب' },
  dialogue: [
    { who: 'Ali', text: 'This is my house. Come in!', audio: 'fu4s1-p01.mp3' },
    { who: 'Sara', text: 'Thank you. Where\'s your room?', audio: 'fu4s1-p02.mp3' },
    { who: 'Ali', text: 'It\'s here. I\'ve got a big bed and a small table.', audio: 'fu4s1-p03.mp3' },
    { who: 'Sara', text: 'And who\'s this in the photo?', audio: 'fu4s1-p04.mp3' },
    { who: 'Ali', text: 'This is my cousin. He\'s got curly hair.', audio: 'fu4s1-p05.mp3' }
  ]
};
