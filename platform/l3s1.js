/* Level 3, Session 1. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l3s1';
window.SESSION_LEVEL = 3;
window.SESSION_N = 1;
/* English Land, Level 3, Session 1. Unit 9: A wide world, Lesson A: Sightseeing.
   src: "deck" = from the Introduction session deck, "audio" = from the deck's own recording,
        "auth" = written for this session. */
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
    n: 1,
    title: { en: 'A wide world: sightseeing in the rain', ar: 'عالم واسع: نتفرج في المطر' },
    unit: { en: 'Unit 9: A wide world — Lesson A: Sightseeing', ar: 'الوحدة 9: عالم واسع — الدرس A: السياحة' }
  },
  sessions: [
    { n: 1, title: { en: 'A wide world: sightseeing in the rain', ar: 'عالم واسع: نتفرج في المطر' }, src: 'deck' },
    { n: 2, title: { en: 'What you can and cannot do', ar: 'اللي تقدر تعمله واللي ما تقدرش' }, src: 'deck' },
    { n: 3, title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' }, src: 'deck' },
    { n: 4, title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' }, src: 'deck' }
  ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
  { id: 'warm', type: 'class', src: 'deck',
    title: { en: 'Welcome to Level 3', ar: 'أهلاً بيك في المستوى 3' },
    lead: { en: 'Welcome to Level 3, the last level of A1. You have finished Level 2, and that is a real step. We start with a game: names on a wheel, and the name it stops on answers a question.', ar: 'أهلاً بيك في المستوى 3، آخر مستوى في A1. خلصت المستوى 2، ودي خطوة حقيقية. بنبدأ بلعبة: أسماء على عجلة، والاسم اللي تقف عنده بيجاوب على سؤال.' },
    ask: ['What is your name?', 'Where are you from?', 'What do you do?', 'Why are you learning English?'],
    tell: ['Say one thing you can do in English now that you could not do three months ago.', 'What do you want to do in English by the end of this level?'] },

  { id: 'aboutme', type: 'class', src: 'deck',
    title: { en: 'Five things about me, and four numbers', ar: 'خمس حاجات عني، وأربع أرقام' },
    lead: { en: 'The teacher writes five things about himself, and one of them is not true; the class asks questions to find it. Then you write five about yourself. After that, four numbers: 179, 11, 1 and 94. Ask questions until you know what each number means.', ar: 'المدرس بيكتب خمس حاجات عن نفسه، وواحدة منهم مش صح، والفصل يسأل عشان يلاقيها. وبعدين أنت تكتب خمس حاجات عن نفسك. وبعدها أربع أرقام: 179 و 11 و 1 و 94. اسأل أسئلة لحد ما تعرف كل رقم معناه إيه.' },
    ask: ['Is it a date?', 'Is it a number of people?', 'Is it a price?', 'Why 94?'],
    tell: ['Which number was the hardest to guess?', 'What does each number mean?'] },

  { id: 'travel', type: 'class', src: 'deck',
    title: { en: 'Talk about travelling', ar: 'اتكلم عن السفر' },
    lead: { en: 'Four questions from the deck, in pairs. Then three activities you would like to do in your favourite country.', ar: 'أربع أسئلة من العرض في أزواج. وبعدها تلات أنشطة تحب تعملها في بلدك المفضل.' },
    ask: ['Have you ever travelled abroad? Where did you go? What did you do?', 'What places have you visited inside your country?', 'What countries would you like to visit? Why?', 'What activities would you like to do in your favourite country?'],
    tell: ['Tell the class about your partner.', 'Count three things you would like to do there.'] },

  { id: 'words', type: 'phrases', src: 'audio',
    title: { en: 'Sightseeing words', ar: 'كلمات السياحة' },
    lead: { en: 'Every one of these comes from the recording you will hear in the Listening stage. The sentences are the recording\'s own sentences.', ar: 'كل واحدة من دي جاية من التسجيل اللي هتسمعه في الاستماع. والجمل هي جمل التسجيل نفسه.' },
    items: [
      { en: 'a ferry', ar: 'معدية', ex: 'We can take a ferry to the Statue of Liberty.' },
      { en: 'the Statue of Liberty', ar: 'تمثال الحرية', ex: 'We can take a ferry to the Statue of Liberty.' },
      { en: 'the Empire State Building', ar: 'مبنى إمباير ستيت', ex: 'We can go to the top of the Empire State Building.' },
      { en: 'a Broadway show', ar: 'عرض برودواي', ex: 'Let\'s go to a Broadway show.' },
      { en: 'an umbrella', ar: 'شمسية', ex: 'Can we buy an umbrella?' },
      { en: 'it is raining', ar: 'الدنيا بتمطر', ex: 'Oh no, it\'s raining.' },
      { en: 'the weather', ar: 'الجو', ex: 'A ferry in this weather?' },
      { en: 'a store', ar: 'دكان', ex: 'Look, there\'s a store over there.' }
    ] },

  { id: 'grammar', type: 'grammar', src: 'deck-t',
    title: { en: 'Grammar: can for what is possible', ar: 'القواعد: can للحاجة الممكنة' },
    lead: { en: 'The deck asks one question about this: what do we use can to express? The answer is possibility. We can take a ferry. You can\'t see anything in the rain. Can we buy an umbrella?', ar: 'العرض بيسأل سؤال واحد عن ده: بنستخدم can للتعبير عن إيه؟ الإجابة: الإمكانية. We can take a ferry. You can\'t see anything in the rain. Can we buy an umbrella?' },
    rows: [
      { q: 'We can take a ferry to the Statue of Liberty.',
        a: { en: 'can + the verb with no to: can take, not can to take.', ar: 'can + الفعل من غير to: can take مش can to take.' } },
      { q: 'You can\'t see anything in the rain.',
        a: { en: 'can\'t is the negative, and it is one word in speech: /kɑːnt/.', ar: 'can\'t هي النفي، وبتتقال كلمة واحدة.' } },
      { q: 'Can we buy an umbrella?',
        a: { en: 'A question with can puts can first.', ar: 'السؤال بـ can بيبدأ بـ can.' } },
      { q: 'Let\'s go to a Broadway show.',
        a: { en: 'Let\'s + verb is another way to suggest.', ar: 'Let\'s + الفعل طريقة تانية للاقتراح.' } },
      { q: 'Okay, it\'s a deal.',
        a: { en: 'Saying yes to a suggestion.', ar: 'موافقة على اقتراح.' } },
      { q: 'But first, can we buy an umbrella?',
        a: { en: 'can for asking permission, not only for possibility.', ar: 'can للاستئذان كمان، مش للإمكانية بس.' } }
    ],
    rules: [
      { en: 'can never changes: I can, he can, they can. No -s, no to.', ar: 'can مبتتغيرش: I can و he can و they can. من غير s ومن غير to.' },
      { en: 'The negative is cannot, or can\'t in speech.', ar: 'النفي cannot، أو can\'t في الكلام.' },
      { en: 'can is pronounced weak in a sentence: /kən/. can\'t is always strong. That is why can and can\'t sound different in a whole sentence.', ar: 'can بتتقال ضعيفة في الجملة، و can\'t دايمًا قوية. عشان كده بيفرقوا في الجملة.' },
      { en: 'To suggest, use can or Let\'s: We can go … / Let\'s go …', ar: 'للاقتراح استخدم can أو Let\'s.' }
    ],
    noteSrc: { en: 'The sentences are the deck\'s and its recording\'s own. The explanations are written for this session.', ar: 'الجمل من العرض وتسجيله، والشرح مكتوب للجلسة دي.' } },

  { id: 'home', type: 'home', src: 'deck',
    title: { en: 'Tasks at home', ar: 'مهام المنزل' },
    days: [
      { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
        { en: 'Workbook pages 58, 59, 60 and 61.', ar: 'كتاب التمارين صفحات 58 و59 و60 و61.' },
        { en: 'Shadowing task: listen again and speak with the recording, on this page.', ar: 'مهمة التقليد الصوتي: اسمع تاني واتكلم مع التسجيل على الصفحة دي.' }
      ] },
      { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
        { en: 'Workbook pages 62, 63, 64 and 65.', ar: 'كتاب التمارين صفحات 62 و63 و64 و65.' },
        { en: 'Watch this video about New York city and write the script.', ar: 'شاهد الفيديو ده عن مدينة نيويورك واكتب النص.', link: 'https://www.youtube.com/watch?v=ljEP_ywBm7I', linkLabel: { en: 'Open the video', ar: 'افتح الفيديو' } }
      ] }
    ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
  pass: 0.7, draw: 15,
  grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
  vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
  bank: [
    mc('g1', 'can', 'We ___ take a ferry to the Statue of Liberty.', ['can', 'can to', 'cans', 'are can'], 0,
      'can + the verb with no to.', 'can + الفعل من غير to.'),
    mc('g2', 'can', 'She ___ speak three languages.', ['can', 'cans', 'can to', 'is can'], 0,
      'can never takes -s.', 'can مبتاخدش s أبداً.'),
    mc('g3', 'can\'t', 'You ___ see anything in the rain.', ['can\'t', 'don\'t can', 'not can', 'can\'t to'], 0,
      'The negative of can is can\'t.', 'نفي can هو can\'t.'),
    mc('g4', 'questions', '___ we buy an umbrella?', ['Can', 'Do can', 'Are', 'Is'], 0,
      'A question with can starts with Can.', 'السؤال بـ can بيبدأ بـ Can.'),
    mc('g5', 'questions', '___ you read the news in English?', ['Can', 'Are', 'Do', 'Is'], 0,
      'Can + person + verb.', 'Can + الشخص + الفعل.'),
    mc('g6', 'suggestions', '___ go to a Broadway show.', ['Let\'s', 'Let', 'We let', 'Let us to'], 0,
      'Let\'s + the verb makes a suggestion.', 'Let\'s + الفعل بيعمل اقتراح.'),
    mc('g7', 'suggestions', '"Let\'s go to a show." "Okay, ___."', ['it\'s a deal', 'it is deal', 'a deal is', 'deal it'], 0,
      'It\'s a deal says yes to the suggestion.', 'It\'s a deal موافقة على الاقتراح.'),
    mc('g8', 'meaning', 'We use can in "We can go to the top" to express ___.', ['possibility', 'the past', 'a question about time', 'a price'], 0,
      'The deck says: can expresses possibility.', 'العرض بيقول إن can للتعبير عن الإمكانية.'),
    mc('g9', 'can / can\'t', 'It is raining and you have no umbrella. You ___ go out now.', ['can\'t', 'can', 'don\'t', 'aren\'t'], 0,
      'No umbrella and rain: it is not possible, so can\'t.', 'مطر ومن غير شمسية: مش ممكن، فبنقول can\'t.'),
    mc('g10', 'can / can\'t', 'There is a store over there, so we ___ buy an umbrella.', ['can', 'can\'t', 'aren\'t', 'don\'t'], 0,
      'The store is there, so it is possible: can.', 'الدكان موجود، فممكن: can.'),
    mc('g11', 'can / can\'t', 'Which sentence is correct?', ['He can\'t come today.', 'He can\'t to come today.', 'He not can come today.', 'He doesn\'t can come today.'], 0,
      'can\'t + the verb, with nothing between them.', 'can\'t + الفعل من غير حاجة بينهم.'),
    mc('g12', 'can / can\'t', 'Which question asks about ability?', ['Can you swim?', 'Are you swimming?', 'Do you swim now?', 'Is swim you?'], 0,
      'Can you swim? asks what you are able to do.', 'Can you swim? بتسأل عن القدرة.'),

    mc('v1', 'Sightseeing', 'You cross the water on it.', ['a ferry', 'a store', 'an umbrella', 'a show'], 0,
      'A ferry carries people across the water.', 'المعدية بتنقل الناس عبر المية.'),
    mc('v2', 'Sightseeing', 'It is a very tall building in New York.', ['the Empire State Building', 'the Statue of Liberty', 'a Broadway show', 'a ferry'], 0,
      'The recording says: the top of the Empire State Building.', 'التسجيل بيقول: the top of the Empire State Building.'),
    mc('v3', 'Sightseeing', 'It is a very big statue in New York harbour.', ['the Statue of Liberty', 'the Empire State Building', 'a store', 'a ferry'], 0,
      'You take a ferry to the Statue of Liberty.', 'بتروح بالمعدية لتمثال الحرية.'),
    mc('v4', 'Sightseeing', 'You watch actors and music there in the evening.', ['a Broadway show', 'a store', 'a ferry', 'the weather'], 0,
      'A Broadway show is a theatre show.', 'عرض برودواي عرض مسرحي.'),
    mc('v5', 'Weather', 'You open it when it rains.', ['an umbrella', 'a ferry', 'a show', 'a store'], 0,
      'An umbrella keeps the rain off you.', 'الشمسية بتحميك من المطر.'),
    mc('v6', 'Weather', 'What is the weather like in the recording?', ['It is raining', 'It is sunny', 'It is snowing'], 0,
      'Emma says: Oh no, it\'s raining.', 'إيما بتقول: Oh no, it\'s raining.'),
    mc('v7', 'Places', 'You buy things in it.', ['a store', 'a ferry', 'a show', 'the weather'], 0,
      'A store sells things.', 'الدكان بيبيع حاجات.'),
    mc('v8', 'Places', 'The highest part of a building is its ___.', ['top', 'store', 'ferry', 'deal'], 0,
      'The top of the Empire State Building.', 'أعلى المبنى هو الـ top.'),
    mc('v9', 'Phrases', '"It\'s a deal" means ___.', ['I agree', 'I do not agree', 'I do not know', 'It is expensive'], 0,
      'It\'s a deal closes a suggestion.', 'It\'s a deal بتقفل الاقتراح بموافقة.'),
    mc('v10', 'Phrases', '"A ferry in this weather?" shows the person ___.', ['does not like the idea', 'loves the idea', 'is asking the price'], 0,
      'The question repeats the idea because the weather is bad.', 'السؤال بيعيد الفكرة لأن الجو وحش.'),
    mc('v11', 'Places', 'Broadway shows are on ___ afternoons, in the recording.', ['Wednesday', 'Monday', 'Sunday'], 0,
      'Emma says: There are shows on Wednesday afternoons.', 'إيما بتقول: There are shows on Wednesday afternoons.'),
    mc('v12', 'Sightseeing', 'Which three things do they talk about doing?', ['A ferry, the Empire State Building and a show', 'A museum, a park and a beach', 'A store, a ferry and a train'], 0,
      'The suggestions are the ferry, the building and the show.', 'الاقتراحات: المعدية والمبنى والعرض.')
  ]
};

/* ---------- 3. LISTENING ---------- */
/* The deck's own recording for page 86: Emma and Ethan in New York on a rainy day. It opens with the
   book's instruction, read aloud, and that instruction is the first line of the transcript. */
window.LISTEN = {
  title: { en: 'Listening: what do Emma and Ethan decide to do?', ar: 'الاستماع: إيما وإيثان قرروا يعملوا إيه؟' },
  lead: { en: 'One recording from your book: two people in New York on a rainy day, making suggestions and answering them. The recording starts with the book\'s own instruction, and that instruction is part of what you hear.', ar: 'تسجيل واحد من كتابك: شخصان في نيويورك في يوم مطير، بيقترحوا ويردوا على الاقتراحات. التسجيل بيبدأ بتعليمات الكتاب، والتعليمات جزء من اللي بتسمعه.' },
  src: { en: 'The recording is the deck\'s own audio, page 86. Nothing here is a new conversation.', ar: 'التسجيل هو صوت العرض نفسه، صفحة 86. مفيش هنا محادثة جديدة.' },
  people: {
    Book: { en: 'The book', ar: 'الكتاب' },
    Emma: { en: 'Emma', ar: 'إيما' },
    Ethan: { en: 'Ethan', ar: 'إيثان' }
  },
  points: [
    { id: 'p1',
      head: { en: 'Before you listen: three things', ar: 'قبل ما تسمع: تلات حاجات' },
      body: { en: 'Listen once and answer the deck\'s three questions: where are those people, what is the weather like, and what is the relationship between them?', ar: 'اسمع مرة وجاوب أسئلة العرض التلاتة: الناس فين، والجو عامل إيه، وصلتهم إيه ببعض؟' },
      phrase: 'What can you do in New York on a day like this?',
      careful: { label: { en: 'The conversation', ar: 'المحادثة' }, audio: 'l3s1-a1.mp3' },
      natural: { label: { en: 'The same recording again', ar: 'نفس التسجيل تاني' }, audio: 'l3s1-a1.mp3' },
      where: { en: 'Exercise B on page 86 of your book.', ar: 'التمرين B في كتابك صفحة 86.' } },
    { id: 'p2',
      head: { en: 'Then: the suggestions', ar: 'وبعدين: الاقتراحات' },
      body: { en: 'Listen again for the suggestions: what does Ethan suggest, which ones are rejected, and why? Then what they decide to do, and what they decide to buy.', ar: 'اسمع تاني للاقتراحات: إيثان اقترح إيه، وأنهي اقتراحات اترفضت وليه؟ وبعدين قرروا يعملوا إيه، وقرروا يشتروا إيه؟' },
      phrase: 'Okay, it\'s a deal.',
      line: 'l09',
      careful: { label: { en: 'The conversation', ar: 'المحادثة' }, audio: 'l3s1-a1.mp3' },
      natural: { label: { en: 'The same recording again', ar: 'نفس التسجيل تاني' }, audio: 'l3s1-a1.mp3' },
      where: { en: 'The second set of questions is on the next slide of the deck, page 86.', ar: 'الأسئلة التانية في الصفحة اللي بعدها من العرض، صفحة 86.' } }
  ],
  dlg: {
    audio: 'l3s1-a1.mp3',
    note: { en: 'The recording starts with the book\'s instruction: "Page 86. Unit 9. A wide world. Lesson A. Sightseeing. 1. Getting started. B. Listen. What do Emma and Ethan decide to do?" Then the two of them talk.', ar: 'التسجيل بيبدأ بتعليمات الكتاب: Page 86. Unit 9. A wide world. Lesson A. Sightseeing. B. Listen. What do Emma and Ethan decide to do? وبعدها الاتنين بيتكلموا.' },
    lines: [
      { id: 'l01', who: 'Book', text: 'Page 86. Unit 9. A wide world. Lesson A. Sightseeing. 1. Getting started. B. Listen. What do Emma and Ethan decide to do?',
        tip: { en: 'The book\'s instruction, read aloud. It tells you the question before the conversation starts.', ar: 'تعليمات الكتاب بصوت عالي. بتقولك السؤال قبل ما المحادثة تبدأ.' } },
      { id: 'l02', who: 'Emma', text: 'Oh no, it\'s raining.',
        tip: { en: 'Oh no is low; the stress is on raining.', ar: 'Oh no منخفضة، والنبر على raining.' } },
      { id: 'l03', who: 'Emma', text: 'What can you do in New York on a day like this?',
        tip: { en: 'One long question: voice up at the end.', ar: 'سؤال طويل: ارفع صوتك في الآخر.' } },
      { id: 'l04', who: 'Ethan', text: 'Oh, come on. You can do a million things.',
        tip: { en: 'come on is quick and encouraging; a million is strong.', ar: 'come on سريعة ومشجعة، و a million قوية.' } },
      { id: 'l05', who: 'Ethan', text: 'We can take a ferry to the Statue of Liberty.',
        tip: { en: 'can is weak here: /kən/. The stress is on ferry and Liberty.', ar: 'can ضعيفة هنا، والنبر على ferry و Liberty.' } },
      { id: 'l06', who: 'Emma', text: 'A ferry in this weather?',
        tip: { en: 'The whole line is a question: voice up, and slow on this weather.', ar: 'السطر كله سؤال: ارفع صوتك، وتمهّل على this weather.' } },
      { id: 'l07', who: 'Ethan', text: 'Well, we can go to the top of the Empire State Building.',
        tip: { en: 'Well is a pause; the stress is on top and Empire State.', ar: 'Well وقفة، والنبر على top و Empire State.' } },
      { id: 'l08', who: 'Emma', text: 'But you can\'t see anything in the rain.',
        tip: { en: 'can\'t is strong and clear: /kɑːnt/. The stress is on anything.', ar: 'can\'t قوية وواضحة، والنبر على anything.' } },
      { id: 'l09', who: 'Ethan', text: 'Yeah, you\'re right. I know. Let\'s go to a Broadway show. There are shows on Wednesday afternoons.',
        tip: { en: 'Let\'s is the suggestion: say it quickly, then slow on Wednesday afternoons.', ar: 'Let\'s هي الاقتراح: سريعة، وبعدها ببطء على Wednesday afternoons.' } },
      { id: 'l10', who: 'Emma', text: 'Okay, it\'s a deal. But first, can we buy an umbrella?',
        tip: { en: 'it\'s a deal falls; then the new question rises.', ar: 'it\'s a deal تنزل، وبعدها السؤال الجديد يرتفع.' } },
      { id: 'l11', who: 'Ethan', text: 'Sure we can. Look, there\'s a store over there.',
        tip: { en: 'Sure we can is warm and quick; the stress is on store.', ar: 'Sure we can دافية وسريعة، والنبر على store.' } }
    ]
  },
  qs: [
    { id: 'q1', item: 'place',
      q: { en: 'Where are those people?', ar: 'الناس فين؟' },
      o: ['In New York', 'In London', 'In Cairo'], a: 0,
      why: { en: 'Emma asks what you can do in New York on a day like this.', ar: 'إيما بتسأل تعمل إيه في نيويورك في يوم زي ده.' } },
    { id: 'q2', item: 'weather',
      q: { en: 'What is the weather like?', ar: 'الجو عامل إيه؟' },
      o: ['It is raining', 'It is sunny and hot', 'It is snowing'], a: 0,
      why: { en: 'The first line is: Oh no, it\'s raining.', ar: 'أول سطر: Oh no, it\'s raining.' } },
    { id: 'q3', item: 'people',
      q: { en: 'What is the relationship between them?', ar: 'صلتهم إيه ببعض؟' },
      o: ['Two friends on a trip together', 'A teacher and a student', 'A shop assistant and a customer'], a: 0,
      why: { en: 'They are together in the city, making plans for the day: friends on a trip.', ar: 'هم مع بعض في المدينة وبيخططوا ليومهم: صاحبان في رحلة.' } },
    { id: 'q4', item: 'suggestions',
      q: { en: 'What is the first suggestion?', ar: 'أول اقتراح إيه؟' },
      o: ['Take a ferry to the Statue of Liberty', 'Go to a Broadway show', 'Buy an umbrella'], a: 0,
      why: { en: 'Ethan says: We can take a ferry to the Statue of Liberty.', ar: 'إيثان بيقول: We can take a ferry to the Statue of Liberty.' } },
    { id: 'q5', item: 'suggestions',
      q: { en: 'Why is the ferry rejected?', ar: 'ليه اترفضت المعدية؟' },
      o: ['Because of the weather', 'Because it is expensive', 'Because it is closed'], a: 0,
      why: { en: 'Emma says: A ferry in this weather?', ar: 'إيما بتقول: A ferry in this weather?' } },
    { id: 'q6', item: 'suggestions',
      q: { en: 'What is the second suggestion?', ar: 'الاقتراح التاني إيه؟' },
      o: ['The top of the Empire State Building', 'A museum', 'A restaurant'], a: 0,
      why: { en: 'Ethan says: we can go to the top of the Empire State Building.', ar: 'إيثان بيقول: we can go to the top of the Empire State Building.' } },
    { id: 'q7', item: 'suggestions',
      q: { en: 'Why is the second suggestion rejected?', ar: 'ليه اترفض الاقتراح التاني؟' },
      o: ['Because you can\'t see anything in the rain', 'Because it is too far', 'Because it is Wednesday'], a: 0,
      why: { en: 'Emma says: But you can\'t see anything in the rain.', ar: 'إيما بتقول: But you can\'t see anything in the rain.' } },
    { id: 'q8', item: 'suggestions',
      q: { en: 'How many suggestions are rejected?', ar: 'كام اقتراح اترفض؟' },
      o: ['Two', 'One', 'Three'], a: 0,
      why: { en: 'The ferry and the building are both rejected; the show is accepted.', ar: 'المعدية والمبنى اترفضوا، والعرض اتقبل.' } },
    { id: 'q9', item: 'decision',
      q: { en: 'What do they decide to do?', ar: 'قرروا يعملوا إيه؟' },
      o: ['Go to a Broadway show', 'Take a ferry', 'Go home'], a: 0,
      why: { en: 'Ethan says: Let\'s go to a Broadway show. Emma answers: Okay, it\'s a deal.', ar: 'إيثان بيقول: Let\'s go to a Broadway show. وإيما بترد: Okay, it\'s a deal.' } },
    { id: 'q10', item: 'decision',
      q: { en: 'When are the shows?', ar: 'العروض امتى؟' },
      o: ['On Wednesday afternoons', 'On Friday evenings', 'Every morning'], a: 0,
      why: { en: 'Ethan says: There are shows on Wednesday afternoons.', ar: 'إيثان بيقول: There are shows on Wednesday afternoons.' } },
    { id: 'q11', item: 'decision',
      q: { en: 'What do they decide to buy first, and why?', ar: 'قرروا يشتروا إيه الأول، وليه؟' },
      o: ['An umbrella, because it is raining', 'A ticket, because the show is full', 'A coffee, because it is cold'], a: 0,
      why: { en: 'Emma asks: can we buy an umbrella? It is raining.', ar: 'إيما بتسأل: can we buy an umbrella? والدنيا بتمطر.' } },
    { id: 'q12', item: 'decision',
      q: { en: 'Where can they buy it?', ar: 'هيشتروها منين؟' },
      o: ['At a store over there', 'At the station', 'At the show'], a: 0,
      why: { en: 'Ethan says: Look, there\'s a store over there.', ar: 'إيثان بيقول: Look, there\'s a store over there.' } }
  ]
};

/* ---------- 4. READING (written for this session, from the recording's own sentences) ---------- */
window.READING = {
  pass: 0.6,
  title: { en: 'A rainy day in New York', ar: 'يوم مطير في نيويورك' },
  text: [
    'Emma and Ethan are in New York for a week. On Wednesday it rains all morning. Emma looks out of the window and says: Oh no, it\'s raining. What can you do in New York on a day like this?',
    'Ethan says you can do a million things. We can take a ferry to the Statue of Liberty, he says. Emma does not like the idea: a ferry in this weather? So Ethan suggests the top of the Empire State Building. But you can\'t see anything in the rain, Emma says, and she is right.',
    'Then Ethan has a better idea: let\'s go to a Broadway show. There are shows on Wednesday afternoons, so they can go today. Okay, it\'s a deal, says Emma. But first, can we buy an umbrella? Sure we can, says Ethan. Look, there\'s a store over there.'
  ],
  qs: [
    { id: 'r1', q: 'How long are Emma and Ethan in New York?',
      o: ['For a week', 'For a day', 'For a month'], a: 0,
      why: { en: 'The text says they are there for a week.', ar: 'النص بيقول إنهم هناك لمدة أسبوع.' } },
    { id: 'r2', q: 'Why can\'t they take the ferry?',
      o: ['Because of the weather', 'Because it is Wednesday', 'Because it is expensive'], a: 0,
      why: { en: 'Emma says: A ferry in this weather?', ar: 'إيما بتقول: A ferry in this weather?' } },
    { id: 'r3', q: 'What is the problem with the Empire State Building?',
      o: ['You can\'t see anything in the rain', 'It is closed on Wednesday', 'It is too far from the store'], a: 0,
      why: { en: 'Emma says: you can\'t see anything in the rain.', ar: 'إيما بتقول: you can\'t see anything in the rain.' } },
    { id: 'r4', q: 'Why can they go to a show today?',
      o: ['Because there are shows on Wednesday afternoons', 'Because the shows are free', 'Because the rain stops'], a: 0,
      why: { en: 'The text says there are shows on Wednesday afternoons.', ar: 'النص بيقول فيه عروض بعد الضهر يوم الأربع.' } },
    { id: 'r5', q: 'What does Emma want to buy first?',
      o: ['An umbrella', 'A ticket', 'A coffee'], a: 0,
      why: { en: 'She asks: can we buy an umbrella?', ar: 'بتسأل: can we buy an umbrella?' } },
    { id: 'r6', q: 'Where is the store?',
      o: ['Over there, near them', 'At the station', 'Inside the theatre'], a: 0,
      why: { en: 'Ethan says: Look, there\'s a store over there.', ar: 'إيثان بيقول: there\'s a store over there.' } }
  ],
  personal: {
    q: { en: 'It is raining in your city. Write three things you can do, and one thing you can\'t do.', ar: 'الدنيا بتمطر في مدينتك. اكتب تلات حاجات تقدر تعملها، وحاجة واحدة ما تقدرش.' },
    help: [
      { en: 'Start with: When it rains in my city, we can …', ar: 'ابدأ بـ: When it rains in my city, we can …' },
      { en: 'Then the negative: We can\'t …', ar: 'وبعدها النفي: We can\'t …' },
      { en: 'Say where: You can go to …', ar: 'وقول فين: You can go to …' }
    ]
  }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
  sentences: 8, minWords: 60, needPhrases: 3,
  prompt: { en: 'Write a paragraph of eight sentences: a rainy day in your city, three things you can do and one thing you can\'t, and what you decide to do.', ar: 'اكتب فقرة من تماني جمل: يوم مطير في مدينتك، تلات حاجات تقدر تعملها وحاجة ما تقدرش، وقررت تعمل إيه.' },
  help: [
    { en: 'Use can and can\'t in every sentence about what is possible.', ar: 'استخدم can و can\'t في كل جملة عن الممكن.' },
    { en: 'Suggest with Let\'s … and answer with It\'s a deal.', ar: 'اقترح بـ Let\'s … ورد بـ It\'s a deal.' },
    { en: 'Use the sightseeing words: a ferry, a show, a store, an umbrella.', ar: 'استخدم كلمات السياحة: a ferry و a show و a store و an umbrella.' }
  ],
  starters: ['When it rains in my city, …', 'We can …', 'We can\'t …', 'Let\'s go to …', 'It\'s a deal.', 'You can buy …'],
  phrases: ['we can', 'we can\'t', 'Let\'s', 'It\'s a deal', 'you can'],
  model: 'When it rains in my city, we can do a lot of things. We can go to a museum, and we can drink tea in a small cafe. We can\'t go to the beach, because the sea is cold and the wind is strong. We can\'t take a ferry either. Let\'s go to a show in the evening, I say to my friend, and she answers: it\'s a deal. But first we can buy an umbrella at the store near the station. Then we walk to the theatre together. I like rainy days in Cairo.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
  minSeconds: 20, fastSeconds: 5,
  tips: [
    { en: 'Use can and can\'t in every answer.', ar: 'استخدم can و can\'t في كل إجابة.' },
    { en: 'Answer in full sentences: We can take a ferry.', ar: 'أجب بجمل كاملة: We can take a ferry.' },
    { en: 'If you stop, give one more thing you can do.', ar: 'لو وقفت، هات حاجة تانية تقدر تعملها.' }
  ],
  qs: [
    { id: 's1', q: 'What can you do in your city on a rainy day?',
      qAr: 'تعمل إيه في مدينتك في يوم مطير؟',
      use: ['We can …', 'We can\'t …'],
      model: 'We can go to a mall or a museum. We can drink tea in a cafe, and we can stay at home and watch a film. We can\'t go to the beach.',
      modelAr: 'نقدر نروح مول أو متحف. ونشرب شاي في كافيه، ونقعد في البيت نتفرج على فيلم. وما نقدرش نروح البحر.' },
    { id: 's2', q: 'Have you ever travelled abroad? Where did you go, and what did you do?',
      qAr: 'سافرت برة قبل كده؟ رحت فين، وعملت إيه؟',
      use: ['I have travelled to …', 'I went to … and I …'],
      model: 'I have travelled to Saudi Arabia. I went to Mecca with my family, and we visited the city for a week.',
      modelAr: 'سافرت السعودية. رحت مكة مع عيلتي، وزارنا المدينة أسبوع.' },
    { id: 's3', q: 'What places have you visited inside your country?',
      qAr: 'أماكن إيه زرتها جوة بلدك؟',
      use: ['I have visited …', 'I went to … last year.'],
      model: 'I have visited Alexandria and Luxor. In Luxor I saw the temples, and in Alexandria we walked by the sea.',
      modelAr: 'زرت إسكندرية والأقصر. في الأقصر شفت المعابد، وفي إسكندرية مشينا على البحر.' },
    { id: 's4', q: 'What countries would you like to visit, and why?',
      qAr: 'بلاد إيه تحب تزورها، وليه؟',
      use: ['I would like to visit … because …'],
      model: 'I would like to visit Japan because I like the food and the trains. I would also like to see Turkey.',
      modelAr: 'أحب أزور اليابان لأني بحب الأكل والقطارات. وكمان أحب أشوف تركيا.' },
    { id: 's5', q: 'Three activities you would like to do in your favourite country.',
      qAr: 'تلات أنشطة تحب تعملها في بلدك المفضل.',
      use: ['I would like to …', 'I want to try …'],
      model: 'In Turkey I would like to visit Istanbul, eat baklava, and take a boat on the sea.',
      modelAr: 'في تركيا أحب أزور إسطنبول، وآكل بقلاوة، وأركب مركب في البحر.' },
    { id: 's6', q: 'What can you do in English now, and what can\'t you do yet?',
      qAr: 'تعمل إيه بالإنجليزي دلوقتي، وإيه اللي ما تقدرش تعمله لسه؟',
      use: ['I can …', 'I can\'t … yet.'],
      model: 'I can read short texts and I can talk about my day. I can\'t watch a film without subtitles yet.',
      modelAr: 'أقدر أقرا نصوص قصيرة وأتكلم عن يومي. وما أقدرش أتفرج على فيلم من غير ترجمة لسه.' }
  ]
};

/* ---------- 7. SHADOWING ---------- */
/* Every line is a sentence from the deck's own recording for page 86, in the order it is spoken. */
window.SHADOW = {
  minTakes: 1,
  audio: 'l3s1-a1.mp3',
  lines: [
    { id: 's01', who: 'Emma', text: 'Oh no, it\'s raining.',
      ar: 'لأ، الدنيا بتمطر.',
      tip: { en: 'Oh no low, then the stress on raining.', ar: 'Oh no منخفضة، والنبر على raining.' } },
    { id: 's02', who: 'Emma', text: 'What can you do in New York on a day like this?',
      ar: 'تعمل إيه في نيويورك في يوم زي ده؟',
      tip: { en: 'One long question, voice up at the end.', ar: 'سؤال طويل، والصوت يرتفع في الآخر.' } },
    { id: 's03', who: 'Ethan', text: 'You can do a million things.',
      ar: 'تقدر تعمل مليون حاجة.',
      tip: { en: 'can is weak; a million is strong.', ar: 'can ضعيفة، و a million قوية.' } },
    { id: 's04', who: 'Ethan', text: 'We can take a ferry to the Statue of Liberty.',
      ar: 'نقدر ناخد معدية لتمثال الحرية.',
      tip: { en: 'can take runs together; Liberty falls at the end.', ar: 'can take متصلة، و Liberty تنزل في الآخر.' } },
    { id: 's05', who: 'Emma', text: 'A ferry in this weather?',
      ar: 'معدية في الجو ده؟',
      tip: { en: 'The whole line is a question.', ar: 'السطر كله سؤال.' } },
    { id: 's06', who: 'Ethan', text: 'We can go to the top of the Empire State Building.',
      ar: 'نقدر نطلع فوق مبنى إمباير ستيت.',
      tip: { en: 'top and Empire State carry the stress.', ar: 'top و Empire State عليهم النبر.' } },
    { id: 's07', who: 'Emma', text: 'But you can\'t see anything in the rain.',
      ar: 'بس ما تقدرش تشوف حاجة في المطر.',
      tip: { en: 'can\'t is strong and clear.', ar: 'can\'t قوية وواضحة.' } },
    { id: 's08', who: 'Ethan', text: 'Let\'s go to a Broadway show.',
      ar: 'يلا نروح عرض برودواي.',
      tip: { en: 'Let\'s quickly, then slow on Broadway show.', ar: 'Let\'s بسرعة، وبعدها ببطء على Broadway show.' } }
  ],
  src: { en: 'Lines from the recording you heard in Listening, page 86, in the order they are spoken. The deck has no pause between some turns, so the model for each line is the device voice until the line has its own time in the file; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في الاستماع، صفحة 86، بالترتيب. التسجيل مفيهوش وقفة بين بعض الأدوار، فالموديل بصوت الجهاز لحد ما يكون للسطر وقته في الملف؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 2 ---------- */
/* Session 2 of Level 3 is the same unit carried further: can and can't, the pronunciation of can and
   can't, and the countries and the languages they speak. Read from the Level 3 Session 2 deck. */
window.PREP = {
  next: 2,
  vocab: [
    { en: 'China', ar: 'الصين', pct: 100, ex: 'They speak Chinese in China.', src: 'deck' },
    { en: 'England', ar: 'إنجلترا', pct: 90, ex: 'They speak English in England.', src: 'deck' },
    { en: 'France', ar: 'فرنسا', pct: 80, ex: 'They speak French in France.', src: 'deck' },
    { en: 'Germany', ar: 'ألمانيا', pct: 70, ex: 'They speak German in Germany.', src: 'deck' },
    { en: 'Italy', ar: 'إيطاليا', pct: 60, ex: 'They speak Italian in Italy.', src: 'deck' },
    { en: 'Japan', ar: 'اليابان', pct: 50, ex: 'They speak Japanese in Japan.', src: 'deck' },
    { en: 'Russia', ar: 'روسيا', pct: 40, ex: 'They speak Russian in Russia.', src: 'deck' },
    { en: 'Turkey', ar: 'تركيا', pct: 30, ex: 'They speak Turkish in Turkey.', src: 'deck' }
  ],
  errorNote: { en: 'can is weak in a sentence and can\'t is always strong, so they sound very different: "I can swim" and "I can\'t swim". Listen for the vowel, not only for the -t.', ar: 'can بتتقال ضعيفة في الجملة و can\'t دايمًا قوية، فصوتهم مختلف جداً. اسمع الحركة مش حرف الـ t بس.' },
  quiz: [
    { id: 'q1', q: 'They speak ___ in France.', o: ['French', 'France', 'Francish', 'Frence'], a: 0,
      why: { en: 'The language is French; France is the country.', ar: 'اللغة French، و France هي البلد.' } },
    { id: 'q2', q: 'Which sentence is correct?', o: ['He can speak Japanese.', 'He cans speak Japanese.', 'He can speaks Japanese.', 'He can to speak Japanese.'], a: 0,
      why: { en: 'can never takes -s, and the verb after it has no ending.', ar: 'can مبتاخدش s، والفعل بعدها من غير نهاية.' } },
    { id: 'q3', q: '"___ you read the news in English?"', o: ['Can', 'Are', 'Do', 'Is'], a: 0,
      why: { en: 'Can asks about ability.', ar: 'Can بتسأل عن القدرة.' } },
    { id: 'q4', q: 'They speak ___ in Italy.', o: ['Italian', 'Italy', 'Italic', 'Italish'], a: 0,
      why: { en: 'The language is Italian.', ar: 'اللغة هي Italian.' } }
  ],
  pass: 0.75,
  readingTitle: { en: 'Listen again: can and can\'t', ar: 'اسمع تاني: can و can\'t' },
  dialogue: [
    { who: 'The book', text: 'In Session 2 you listen again to the recording from this session and notice how can is weak and can\'t is strong. Before the class, say these two sentences out loud five times: I can swim. I can\'t swim.' }
  ],
  readQ: { q: 'Which sentence says it is not possible?',
    o: ['I can\'t swim.', 'I can swim.', 'I swim.', 'I am swimming.'], a: 0,
    why: { en: 'can\'t is the negative: it is not possible.', ar: 'can\'t هي النفي: مش ممكن.' } },
  marks: ['China', 'England', 'France', 'Germany', 'Italy', 'Japan', 'Russia', 'Turkey'],
  videoQs: []
};
