/* Level 3, Session 2. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l3s2';
window.SESSION_LEVEL = 3;
window.SESSION_N = 2;
/* English Land, Level 3, Session 2. Unit 9: A wide world, Lesson B: Countries and international dishes.
   src: "deck" = from the Level 3 Session 2 deck, "audio" = from the deck's own recordings,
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
    n: 2,
    title: { en: 'A wide world: countries and international dishes', ar: 'عالم واسع: البلاد والأكل العالمي' },
    unit: { en: 'Unit 9: A wide world — Lesson B: Countries', ar: 'الوحدة 9: عالم واسع — الدرس B: البلاد' }
  },
  sessions: [
    { n: 1, title: { en: 'A wide world: sightseeing in the rain', ar: 'عالم واسع: نتفرج في المطر' }, src: 'deck' },
    { n: 2, title: { en: 'A wide world: countries and international dishes', ar: 'عالم واسع: البلاد والأكل العالمي' }, src: 'deck' },
    { n: 3, title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' }, src: 'deck' },
    { n: 4, title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' }, src: 'deck' }
  ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
  { id: 'warm', type: 'class', src: 'deck',
    title: { en: 'Warm-up: what can you do in your city?', ar: 'التحضير: تعمل إيه في مدينتك؟' },
    lead: { en: 'The deck asks two questions: what fun things can you do in your city, and what can\'t you do? Answer with your partner, then tell the class the best idea your partner had.', ar: 'العرض بيسأل سؤالين: تعمل إيه في مدينتك من حاجات ممتعة، وإيه اللي ما تقدرش تعمله؟ جاوب مع زميلك، وبعدين قول للفصل أحسن فكرة قالها زميلك.' },
    ask: ['What fun things can you do in your city?', 'What can\'t you do?', 'Can you sit at outdoor cafes at night?', 'Can you see live music at a club?'],
    tell: ['Tell the class one thing your partner can do.', 'Which thing can nobody in the class do?'] },

  { id: 'sentences', type: 'phrases', src: 'audio',
    title: { en: 'Eight sentences with can and can\'t', ar: 'تمانية جمل بـ can و can\'t' },
    lead: { en: 'These are the eight sentences from the deck\'s page 87, in the order the recording says them. The first two are the questions; the rest are the answers.', ar: 'دي التمانية جمل من صفحة 87 في العرض، بالترتيب اللي التسجيل بيقولهم بيه. أول جملتين الأسئلة، والباقي الإجابات.' },
    items: [
      { en: 'You can sit at outdoor cafes at night.', ar: 'تقدر تقعد في كافيهات برة بالليل.', ex: 'You can sit at outdoor cafes at night.' },
      { en: 'You can\'t go to a show every night.', ar: 'ما تقدرش تروح عرض كل ليلة.', ex: 'You can\'t go to a show every night.' },
      { en: 'You can spend a day at the beach.', ar: 'تقدر تقضي يوم على الشاطئ.', ex: 'You can spend a day at the beach.' },
      { en: 'You can\'t see live music at a club.', ar: 'ما تقدرش تسمع موسيقى حية في كلوب.', ex: 'You can\'t see live music at a club.' },
      { en: 'You can take a ferry to an island.', ar: 'تقدر تاخد معدية لجزيرة.', ex: 'You can take a ferry to an island.' },
      { en: 'You can go up a tower.', ar: 'تقدر تطلع برج.', ex: 'You can go up a tower.' }
    ] },

  { id: 'countries', type: 'phrases', src: 'audio',
    title: { en: 'The world in English', ar: 'العالم بالإنجليزي' },
    lead: { en: 'The deck\'s page 88 recording walks through the continents and names the countries in each one. Here are the ones most useful to you, in the order the recording says them.', ar: 'تسجيل صفحة 88 في العرض بيمشي على القارات ويسمي بلاد كل قارة. دي أهمها ليك، بالترتيب اللي التسجيل بيقولهم بيه.' },
    items: [
      { en: 'North America, South America', ar: 'أمريكا الشمالية، أمريكا الجنوبية', ex: 'Canada, the United States and Mexico are in North America.' },
      { en: 'Europe', ar: 'أوروبا', ex: 'Germany, France, Spain, Italy and Russia are in Europe.' },
      { en: 'Africa', ar: 'أفريقيا', ex: 'Morocco, Egypt, Kenya and South Africa are in Africa.' },
      { en: 'Asia', ar: 'آسيا', ex: 'Turkey, India, South Korea, Japan and China are in Asia.' },
      { en: 'Oceania', ar: 'أوقيانوسيا', ex: 'Australia and New Zealand are in Oceania.' },
      { en: 'Antarctica', ar: 'القارة القطبية الجنوبية', ex: 'Antarctica is the last continent in the recording.' }
    ] },

  { id: 'grammar', type: 'grammar', src: 'deck-t',
    title: { en: 'Grammar: can, can\'t, and how they sound', ar: 'القواعد: can و can\'t وصوتهم' },
    lead: { en: 'The deck spends a whole page on the sound of these two words, because in a sentence can is weak and can\'t is strong. We use both to talk about what is possible, and to make plans.', ar: 'العرض عمل صفحة كاملة لصوت الكلمتين، لأن can في الجملة ضعيفة و can\'t قوية. والاتنين بنستخدمهم للكلام عن الممكن وللتخطيط.' },
    rows: [
      { q: 'What can you do here? You can go to the zoo.',
        a: { en: 'can + the verb, with no to and no -s.', ar: 'can + الفعل من غير to ومن غير s.' } },
      { q: 'You can\'t go on Mondays.',
        a: { en: 'can\'t is the negative: it is not possible.', ar: 'can\'t هي النفي: مش ممكن.' } },
      { q: 'Where can we go?',
        a: { en: 'A question word, then can, then the person.', ar: 'كلمة سؤال، وبعدها can، وبعدها الشخص.' } },
      { q: 'Can we try somewhere new?',
        a: { en: 'A yes or no question with can.', ar: 'سؤال نعم أو لا بـ can.' } },
      { q: 'I can\'t eat spicy food.',
        a: { en: 'can\'t for something you are not able to do.', ar: 'can\'t لحاجة مش قادر تعملها.' } },
      { q: 'What can you eat?',
        a: { en: 'What + can + you: asking about the possibilities.', ar: 'What + can + you: سؤال عن الاختيارات.' } }
    ],
    rules: [
      { en: 'can never takes -s and never takes to: he can go, not he cans go, not he can to go.', ar: 'can مبتاخدش s ومبتاخدش to.' },
      { en: 'In a sentence, can is weak and short: /kən/. can\'t is long and strong: /kɑːnt/. That is how a listener hears the difference.', ar: 'في الجملة can ضعيفة وقصيرة، و can\'t طويلة وقوية. ودي طريقة السامع يفرق بينهم.' },
      { en: 'The question puts can first: Can we go? Where can we go?', ar: 'السؤال بيبدأ بـ can: Can we go? و Where can we go?' },
      { en: 'For a plan or an idea, can works like let\'s: We can go there. Let\'s go there.', ar: 'للتخطيط، can زي let\'s: We can go there. Let\'s go there.' }
    ],
    noteSrc: { en: 'Every sentence is from the deck\'s own recordings, pages 87 and 89. The explanations are written for this session.', ar: 'كل جملة من تسجيلات العرض صفحتي 87 و89. والشرح مكتوب للجلسة دي.' } },

  { id: 'home', type: 'home', src: 'deck',
    title: { en: 'Tasks at home', ar: 'مهام المنزل' },
    days: [
      { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
        { en: 'Write the eight sentences from page 87 with can or can\'t.', ar: 'اكتب التمانية جمل من صفحة 87 بـ can أو can\'t.' },
        { en: 'Shadowing: listen again and speak with the recording, on this page.', ar: 'التقليد الصوتي: اسمع تاني واتكلم مع التسجيل على الصفحة دي.' }
      ] },
      { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
        { en: 'Write the countries from page 88 under their continent.', ar: 'اكتب بلاد صفحة 88 تحت كل قارة.' },
        { en: 'Write five things you can do in your city and three you can\'t.', ar: 'اكتب خمس حاجات تقدر تعملها في مدينتك وتلاتة ما تقدرش.' }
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
    mc('g1', 'can', 'What fun things ___ you do in your city?', ['can', 'cans', 'are', 'do'], 0,
      'The question is what can you do.', 'السؤال: what can you do.'),
    mc('g2', 'can', 'You ___ go to the zoo on Mondays. It is closed.', ['can\'t', 'can', 'don\'t', 'aren\'t'], 0,
      'Closed means it is not possible: can\'t.', 'مقفول يعني مش ممكن: can\'t.'),
    mc('g3', 'can', 'She ___ speak three languages.', ['can', 'cans', 'can to', 'is can'], 0,
      'can never takes -s.', 'can مبتاخدش s.'),
    mc('g4', 'questions', '___ we try somewhere new?', ['Can', 'Do can', 'Are', 'Is'], 0,
      'A question with can starts with Can.', 'السؤال بـ can بيبدأ بـ Can.'),
    mc('g5', 'questions', 'Where ___ we go tonight?', ['can', 'cans', 'are go', 'do can'], 0,
      'Question word, then can: where can we go.', 'كلمة سؤال ثم can: where can we go.'),
    mc('g6', 'can\'t', 'I ___ eat spicy food.', ['can\'t', 'don\'t can', 'not can', 'can\'t to'], 0,
      'The negative of can is can\'t.', 'نفي can هو can\'t.'),
    mc('g7', 'plans', '"We can go to that new place." This is ___.', ['a suggestion', 'a question about the past', 'a price'], 0,
      'can is used to suggest a plan.', 'can بتستخدم لاقتراح خطة.'),
    mc('g8', 'sound', 'In a sentence, which word is weak and short?', ['can', 'can\'t', 'both', 'neither'], 0,
      'can is weak; can\'t is strong and long.', 'can ضعيفة، و can\'t قوية وطويلة.'),
    mc('g9', 'meaning', '"I\'m not really in the mood for it" means ___.', ['I do not want it now', 'I love it', 'I cannot eat it'], 0,
      'Not in the mood means you do not feel like it now.', 'not in the mood يعني مش نفسك فيه دلوقتي.'),
    mc('g10', 'meaning', '"I eat there a lot" means ___.', ['often', 'never', 'once a year'], 0,
      'A lot means often.', 'a lot يعني كتير.'),
    mc('g11', 'can', 'Which sentence is correct?', ['He can\'t come today.', 'He can\'t to come today.', 'He not can come today.', 'He doesn\'t can come today.'], 0,
      'can\'t + the verb, nothing between them.', 'can\'t + الفعل، مفيش حاجة بينهم.'),
    mc('g12', 'can', 'Which question asks about possibility?', ['Can you eat Indian food?', 'Are you eating now?', 'Did you eat?', 'Is food ready?'], 0,
      'Can asks what is possible for you.', 'Can بتسأل عن الممكن ليك.'),

    mc('v1', 'Countries', 'Which country is in Africa?', ['Egypt', 'Italy', 'Japan', 'Brazil'], 0,
      'The recording puts Egypt in Africa.', 'التسجيل بيحط مصر في أفريقيا.'),
    mc('v2', 'Countries', 'Which country is in Asia?', ['South Korea', 'Spain', 'Kenya', 'Canada'], 0,
      'South Korea is in Asia.', 'كوريا الجنوبية في آسيا.'),
    mc('v3', 'Countries', 'Which two countries are in Oceania?', ['Australia and New Zealand', 'Canada and Mexico', 'Turkey and India'], 0,
      'The recording names Australia and New Zealand.', 'التسجيل بيسمي أستراليا ونيوزيلندا.'),
    mc('v4', 'Countries', 'Which continent is Brazil in?', ['South America', 'Europe', 'Africa'], 0,
      'Brazil is in South America.', 'البرازيل في أمريكا الجنوبية.'),
    mc('v5', 'Food words', 'Food from Mexico is ___.', ['Mexican', 'Italy', 'Japanese', 'Indian'], 0,
      'The country is Mexico and the food is Mexican.', 'البلد المكسيك، والأكل mexican.'),
    mc('v6', 'Food words', 'Food from Italy is ___.', ['Italian', 'Italic', 'Italy food'], 0,
      'Italian food, from Italy.', 'أكل إيطالي من إيطاليا.'),
    mc('v7', 'Food words', 'Food from Japan is ___.', ['Japanese', 'Japan food', 'Japany'], 0,
      'Japanese food.', 'أكل ياباني.'),
    mc('v8', 'Food words', 'Food from Thailand is ___.', ['Thai', 'Thailand food', 'Thaish'], 0,
      'Thai food, from Thailand.', 'أكل تايلاندي من تايلاند.'),
    mc('v9', 'Restaurants', 'A ___ is a meal where you serve yourself and take what you want.', ['buffet', 'menu', 'bill', 'tip'], 0,
      'The recording says: you can eat all you want at their new buffet.', 'التسجيل بيقول: you can eat all you want at their new buffet.'),
    mc('v10', 'Restaurants', 'Hot food with a lot of pepper is ___.', ['spicy', 'sweet', 'salty', 'boring'], 0,
      'Spicy food is hot.', 'الأكل الحار هو spicy.'),
    mc('v11', 'Plans', '"Let\'s go out for dinner tonight." This is ___.', ['an invitation', 'a question about yesterday', 'a price'], 0,
      'Let\'s + verb makes an invitation.', 'Let\'s + الفعل بيعمل دعوة.'),
    mc('v12', 'Plans', '"Can we check out some restaurants online?" "Oh, good idea." The second person ___.', ['agrees', 'refuses', 'asks the price'], 0,
      'Good idea means she agrees.', 'Good idea يعني موافقة.')
  ]
};

/* ---------- 3. LISTENING ---------- */
/* Four recordings from the deck: page 87 can and can't (twice: the sound, then the eight sentences),
   page 88 the countries, and page 89 the main listening, Richard making restaurant plans. */
window.LISTEN = {
  title: { en: 'Listening: where can we eat tonight?', ar: 'الاستماع: ناكل فين الليلة؟' },
  lead: { en: 'Four recordings from your book. The main one is Richard and a friend trying to choose a restaurant. The others are the sound of can and can\'t, the eight sentences from page 87, and the countries of the world.', ar: 'أربع تسجيلات من كتابك. الأساسي هو ريتشارد وصاحبه بيحاولوا يختاروا مطعم. والباقي: صوت can و can\'t، والتمانية جمل من صفحة 87، وبلاد العالم.' },
  src: { en: 'The recordings are the deck\'s own audio, pages 87, 88 and 89. Nothing here is a new conversation.', ar: 'التسجيلات هي صوت العرض نفسه، صفحات 87 و88 و89. مفيش هنا محادثة جديدة.' },
  people: {
    Book: { en: 'The book', ar: 'الكتاب' },
    Richard: { en: 'Richard', ar: 'ريتشارد' },
    Friend: { en: 'Friend', ar: 'الصاحب' }
  },
  points: [
    { id: 'p1',
      head: { en: 'First: the sound of can and can\'t (page 87)', ar: 'الأول: صوت can و can\'t (صفحة 87)' },
      body: { en: 'Three short sentences. Listen for the difference: can is weak and quick, can\'t is long and strong. Say each one after the recording.', ar: 'تلات جمل قصيرة. اسمع الفرق: can ضعيفة وسريعة، و can\'t طويلة وقوية. قول كل واحدة بعد التسجيل.' },
      phrase: 'You can\'t go on Mondays.',
      careful: { label: { en: 'The three sentences', ar: 'التلات جمل' }, audio: 'l3s2-a1.mp3' },
      natural: { label: { en: 'The same recording again', ar: 'نفس التسجيل تاني' }, audio: 'l3s2-a1.mp3' },
      where: { en: 'Exercise A on page 87 of your book.', ar: 'التمرين A في كتابك صفحة 87.' } },
    { id: 'p2',
      head: { en: 'Second: the eight sentences (page 87)', ar: 'التاني: التمانية جمل (صفحة 87)' },
      body: { en: 'Eight sentences, four with can and four with can\'t. Listen and write can or can\'t in each one, then check with the transcript.', ar: 'تمانية جمل، أربعة بـ can وأربعة بـ can\'t. اسمع واكتب can أو can\'t في كل جملة، وبعدين راجع مع النص.' },
      phrase: 'You can spend a day at the beach.',
      careful: { label: { en: 'The eight sentences', ar: 'التمانية جمل' }, audio: 'l3s2-a2.mp3' },
      natural: { label: { en: 'The same recording again', ar: 'نفس التسجيل تاني' }, audio: 'l3s2-a2.mp3' },
      where: { en: 'Exercise B on page 87 of your book.', ar: 'التمرين B في كتابك صفحة 87.' } },
    { id: 'p3',
      head: { en: 'Third: the countries (page 88)', ar: 'التالت: البلاد (صفحة 88)' },
      body: { en: 'The recording walks through the continents and names the countries in each one. Listen once and count how many you already know in English.', ar: 'التسجيل بيمشي على القارات ويسمي بلاد كل واحدة. اسمع مرة واعد البلاد اللي تعرفها بالإنجليزي.' },
      phrase: 'Germany, France, Spain, Italy, Russia',
      careful: { label: { en: 'The countries', ar: 'البلاد' }, audio: 'l3s2-a3.mp3' },
      natural: { label: { en: 'The same recording again', ar: 'نفس التسجيل تاني' }, audio: 'l3s2-a3.mp3' },
      where: { en: 'Exercise A on page 88 of your book.', ar: 'التمرين A في كتابك صفحة 88.' } },
    { id: 'p4',
      head: { en: 'The main listening: restaurant plans (page 89)', ar: 'الاستماع الأساسي: خطة المطعم (صفحة 89)' },
      body: { en: 'Richard and a friend want to eat out. They go through Mexican, Italian, Japanese, Thai, Brazilian, Chinese, Indian and Turkish food, and each time one of them says why not. Listen for the reason each one is rejected, and for what they agree on at the end.', ar: 'ريتشارد وصاحبه عايزين ياكلوا برة. بيعدوا على المكسيكي والإيطالي والياباني والتايلاندي والبرازيلي والصيني والهندي والتركي، وكل مرة واحد فيهم بيقول ليه لأ. اسمع سبب رفض كل واحد، واتفقوا على إيه في الآخر.' },
      phrase: 'Can we try somewhere new?',
      careful: { label: { en: 'The conversation', ar: 'المحادثة' }, audio: 'l3s2-a4.mp3' },
      natural: { label: { en: 'The same recording again', ar: 'نفس التسجيل تاني' }, audio: 'l3s2-a4.mp3' },
      where: { en: 'Exercises B and C on page 89 of your book.', ar: 'التمرين B و C في كتابك صفحة 89.' } }
  ],
  dlg: {
    audio: 'l3s2-a4.mp3',
    note: { en: 'The recording starts with the book\'s instruction, then Richard and his friend talk. The friend is not named in the recording, so he is Friend here.', ar: 'التسجيل بيبدأ بتعليمات الكتاب، وبعدها ريتشارد وصاحبه بيتكلموا. الصاحب مش متسمي، فبنقول هنا Friend.' },
    lines: [
      { id: 'l01', who: 'Book', text: 'Page 89. Three. Listening and speaking. International dishes. B and C. Listen to Richard make restaurant plans with a friend.',
        tip: { en: 'The book\'s instruction, read aloud, before the conversation starts.', ar: 'تعليمات الكتاب بصوت عالي قبل ما المحادثة تبدأ.' } },
      { id: 'l02', who: 'Richard', text: 'Do you want to go out for dinner tonight?',
        tip: { en: 'One invitation, voice up at the end.', ar: 'دعوة واحدة، والصوت يرتفع في الآخر.' } },
      { id: 'l03', who: 'Friend', text: 'Sure, let\'s go out. I love to eat out.',
        tip: { en: 'Sure is quick; eat out carries the stress.', ar: 'Sure سريعة، و eat out عليها النبر.' } },
      { id: 'l04', who: 'Richard', text: 'So, where can we go?',
        tip: { en: 'can is weak here: /kən/. The stress is on go.', ar: 'can ضعيفة هنا، والنبر على go.' } },
      { id: 'l05', who: 'Friend', text: 'Well, I can always eat Mexican food. It\'s my favorite.',
        tip: { en: 'always is the strong word.', ar: 'always هي الكلمة القوية.' } },
      { id: 'l06', who: 'Richard', text: 'Hmm, I like it, but I\'m not really in the mood for it tonight.',
        tip: { en: 'not really in the mood runs together; tonight falls.', ar: 'not really in the mood متصلة، و tonight تنزل.' } },
      { id: 'l07', who: 'Friend', text: 'Okay. Well, there\'s a good Italian restaurant near my gym. We can go there.',
        tip: { en: 'near my gym is fast; go there falls.', ar: 'near my gym سريعة، و go there تنزل.' } },
      { id: 'l08', who: 'Richard', text: 'Oh, I know the place. Yeah, it\'s good, but I eat there a lot. Can we try somewhere new?',
        tip: { en: 'Can we try somewhere new: the stress is on new.', ar: 'النبر على new في السؤال الأخير.' } },
      { id: 'l09', who: 'Friend', text: 'Well, do you like Japanese?',
        tip: { en: 'A yes or no question: voice up on Japanese.', ar: 'سؤال نعم أو لا: ارفع صوتك على Japanese.' } },
      { id: 'l10', who: 'Richard', text: 'Um, it\'s okay, but it\'s not my favorite.',
        tip: { en: 'okay with a falling tone: not enthusiastic.', ar: 'okay بنبرة نازلة: مش متحمس.' } },
      { id: 'l11', who: 'Friend', text: 'Any other ideas? Thai? Thai food is always good.',
        tip: { en: 'Two short questions, then a statement.', ar: 'سؤالين قصيرين وبعدها جملة.' } },
      { id: 'l12', who: 'Richard', text: 'Um, I don\'t often eat Thai food. It\'s a little spicy for me.',
        tip: { en: 'a little spicy: the stress is on spicy.', ar: 'a little spicy والنبر على spicy.' } },
      { id: 'l13', who: 'Friend', text: 'Okay. I know. We can go to that new Brazilian restaurant. I love Brazilian food.',
        tip: { en: 'two stresses: new and Brazilian.', ar: 'نبرين: new و Brazilian.' } },
      { id: 'l14', who: 'Richard', text: 'Me too, but I eat it all the time. Well, every Sunday. My grandmother\'s from Brazil.',
        tip: { en: 'all the time is quick; Sunday is strong.', ar: 'all the time سريعة، و Sunday قوية.' } },
      { id: 'l15', who: 'Friend', text: 'Well, can you get on the internet? Maybe we can check out some restaurants online.',
        tip: { en: 'can twice, both weak.', ar: 'can مرتين، والاتنين ضعيفة.' } },
      { id: 'l16', who: 'Richard', text: 'Oh, good idea. Let\'s see. Okay, well, here\'s one. It\'s a Chinese place. I can always eat Chinese.',
        tip: { en: 'good idea is warm and quick.', ar: 'good idea دافية وسريعة.' } },
      { id: 'l17', who: 'Friend', text: 'Listen, it says you can eat all you want at their new buffet.',
        tip: { en: 'all you want: the stress is on all.', ar: 'النبر على all.' } },
      { id: 'l18', who: 'Richard', text: 'Chinese? I mean, I like Chinese food, but I don\'t know. What else?',
        tip: { en: 'I mean is a hesitation, then the question rises.', ar: 'I mean تردد، وبعدها السؤال يرتفع.' } },
      { id: 'l19', who: 'Friend', text: 'There\'s an Indian restaurant. I love Indian food.',
        tip: { en: 'Two short sentences, both falling.', ar: 'جملتين قصيرتين، والاتنين نازلين.' } },
      { id: 'l20', who: 'Richard', text: 'Oh, I can\'t eat Indian food. You see, I can\'t eat spicy food.',
        tip: { en: 'can\'t twice, both strong. That is the point of the page.', ar: 'can\'t مرتين، والاتنين قوية. وده هدف الصفحة.' } },
      { id: 'l21', who: 'Friend', text: 'No? That\'s too bad. Okay, well, what can you eat? Turkish?',
        tip: { en: 'what can you eat: can weak, eat strong.', ar: 'can ضعيفة و eat قوية.' } },
      { id: 'l22', who: 'Richard', text: 'Um, I don\'t know anything about Turkish food.',
        tip: { en: 'anything carries the stress.', ar: 'anything عليها النبر.' } },
      { id: 'l23', who: 'Friend', text: 'Okay, I know. Let\'s go to that new place near the movie theater. You can eat hamburgers, right?',
        tip: { en: 'right? at the end, voice up.', ar: 'right? في الآخر والصوت يرتفع.' } },
      { id: 'l24', who: 'Richard', text: 'Um, yeah, I can. Okay, that sounds great.',
        tip: { en: 'I can: the can is the whole answer, and it is strong here.', ar: 'I can: الـ can هي الإجابة كلها، وهنا قوية.' } }
    ]
  },
  qs: [
    { id: 'q1', item: 'plan',
      q: { en: 'What do Richard and his friend want to do?', ar: 'ريتشارد وصاحبه عايزين يعملوا إيه؟' },
      o: ['Eat out tonight', 'Go to the cinema', 'Cook at home'], a: 0,
      why: { en: 'Richard asks: Do you want to go out for dinner tonight?', ar: 'ريتشارد بيسأل: Do you want to go out for dinner tonight?' } },
    { id: 'q2', item: 'plan',
      q: { en: 'Why is the Italian restaurant rejected?', ar: 'ليه اترفض المطعم الإيطالي؟' },
      o: ['He eats there a lot', 'It is closed', 'It is too expensive'], a: 0,
      why: { en: 'He says: it\'s good, but I eat there a lot.', ar: 'بيقول: it\'s good, but I eat there a lot.' } },
    { id: 'q3', item: 'plan',
      q: { en: 'Why is Thai food rejected?', ar: 'ليه اترفض الأكل التايلاندي؟' },
      o: ['It is a little spicy for him', 'He does not know it', 'It is far away'], a: 0,
      why: { en: 'He says: It\'s a little spicy for me.', ar: 'بيقول: It\'s a little spicy for me.' } },
    { id: 'q4', item: 'plan',
      q: { en: 'Why is the Brazilian restaurant rejected?', ar: 'ليه اترفض المطعم البرازيلي؟' },
      o: ['He eats it all the time, every Sunday', 'He does not like it', 'It is closed on Sunday'], a: 0,
      why: { en: 'He says: I eat it all the time. Well, every Sunday.', ar: 'بيقول: I eat it all the time. Well, every Sunday.' } },
    { id: 'q5', item: 'plan',
      q: { en: 'What idea does the friend have?', ar: 'الصاحب عنده فكرة إيه؟' },
      o: ['Check out some restaurants online', 'Call the restaurant', 'Ask his mother'], a: 0,
      why: { en: 'She says: Maybe we can check out some restaurants online.', ar: 'بتقول: Maybe we can check out some restaurants online.' } },
    { id: 'q6', item: 'plan',
      q: { en: 'What is good about the Chinese place?', ar: 'إيه الحلو في المطعم الصيني؟' },
      o: ['You can eat all you want at their new buffet', 'It is cheap', 'It is near the cinema'], a: 0,
      why: { en: 'The recording says: you can eat all you want at their new buffet.', ar: 'التسجيل بيقول: you can eat all you want at their new buffet.' } },
    { id: 'q7', item: 'plan',
      q: { en: 'Why can\'t Richard eat Indian food?', ar: 'ليه ريتشارد ما يقدرش ياكل هندي؟' },
      o: ['Because he can\'t eat spicy food', 'Because he does not like it', 'Because it is expensive'], a: 0,
      why: { en: 'He says: I can\'t eat Indian food. I can\'t eat spicy food.', ar: 'بيقول: I can\'t eat Indian food. I can\'t eat spicy food.' } },
    { id: 'q8', item: 'plan',
      q: { en: 'What do they decide at the end?', ar: 'اتفقوا على إيه في الآخر؟' },
      o: ['A new place near the movie theater, for hamburgers', 'The Indian restaurant', 'The Turkish restaurant'], a: 0,
      why: { en: 'The friend says: Let\'s go to that new place near the movie theater. You can eat hamburgers, right?', ar: 'الصاحب بيقول: Let\'s go to that new place near the movie theater.' } },
    { id: 'q9', item: 'sound',
      q: { en: 'In the page 87 recording, which sentence has a strong, long word?', ar: 'في تسجيل صفحة 87، أنهي جملة فيها كلمة قوية وطويلة؟' },
      o: ['You can\'t go on Mondays.', 'You can go to the zoo.', 'What can you do here?'], a: 0,
      why: { en: 'can\'t is the strong one.', ar: 'can\'t هي القوية.' } },
    { id: 'q10', item: 'sentences',
      q: { en: 'In the page 87 sentences, which one is negative?', ar: 'في جمل صفحة 87، أنهي واحدة منفية؟' },
      o: ['You can\'t go to a show every night.', 'You can sit at outdoor cafes at night.', 'You can go up a tower.'], a: 0,
      why: { en: 'can\'t makes it negative.', ar: 'can\'t هي اللي بتخليها منفية.' } },
    { id: 'q11', item: 'countries',
      q: { en: 'Which continent does the recording put Egypt in?', ar: 'التسجيل بيحط مصر في أنهي قارة؟' },
      o: ['Africa', 'Asia', 'Europe'], a: 0,
      why: { en: 'The recording says Africa, then Morocco, Egypt, Kenya, South Africa.', ar: 'التسجيل بيقول Africa وبعدها Morocco و Egypt و Kenya و South Africa.' } },
    { id: 'q12', item: 'countries',
      q: { en: 'Which is the last continent in the countries recording?', ar: 'آخر قارة في تسجيل البلاد إيه؟' },
      o: ['Antarctica', 'Oceania', 'Asia'], a: 0,
      why: { en: 'The recording ends with Antarctica.', ar: 'التسجيل بينتهي بـ Antarctica.' } }
  ]
};

/* ---------- 4. READING (written for this session, from the recording's own words) ---------- */
window.READING = {
  pass: 0.6,
  title: { en: 'Where can we eat?', ar: 'ناكل فين؟' },
  text: [
    'Richard and his friend want to eat out tonight. Richard can always eat Mexican food, but his friend is not in the mood for it. There is a good Italian restaurant near the gym, but he eats there a lot, so they want to try somewhere new.',
    'Japanese? It is okay, but it is not his favourite. Thai food is always good, but it is a little spicy for him. The new Brazilian restaurant is a good idea, but he eats Brazilian food all the time: his grandmother is from Brazil and they eat it every Sunday.',
    'Then the friend has a better idea: check out some restaurants online. They find a Chinese place where you can eat all you want at the new buffet, but Richard is not sure. The Indian restaurant is out, because he cannot eat spicy food at all. Turkish food? He knows nothing about it. In the end they go to a new place near the movie theatre, where they can eat hamburgers.'
  ],
  qs: [
    { id: 'r1', q: 'Why do they not go to the Italian restaurant?',
      o: ['He eats there a lot', 'It is closed', 'It is far from the gym'], a: 0,
      why: { en: 'He says he eats there a lot.', ar: 'بيقول إنه بياكل هناك كتير.' } },
    { id: 'r2', q: 'Why is Thai food a problem?',
      o: ['It is a little spicy for him', 'It is too expensive', 'It is not open'], a: 0,
      why: { en: 'The text says it is a little spicy for him.', ar: 'النص بيقول إنه حار شوية عليه.' } },
    { id: 'r3', q: 'Why does he eat Brazilian food so often?',
      o: ['Because his grandmother is from Brazil', 'Because it is cheap', 'Because the restaurant is near'], a: 0,
      why: { en: 'His grandmother is from Brazil, and they eat it every Sunday.', ar: 'جدته من البرازيل، وبياكلوه كل حد.' } },
    { id: 'r4', q: 'What do they look at online?',
      o: ['Restaurants', 'Movie times', 'Train tickets'], a: 0,
      why: { en: 'They check out some restaurants online.', ar: 'بيشوفوا مطاعم أونلاين.' } },
    { id: 'r5', q: 'Why is the Indian restaurant impossible for Richard?',
      o: ['Because he cannot eat spicy food', 'Because it is closed', 'Because it is far'], a: 0,
      why: { en: 'He cannot eat spicy food.', ar: 'ما يقدرش ياكل حار.' } },
    { id: 'r6', q: 'Where do they decide to go?',
      o: ['A new place near the movie theatre', 'The Turkish restaurant', 'The Indian restaurant'], a: 0,
      why: { en: 'They decide on the new place near the movie theatre.', ar: 'اتفقوا على المكان الجديد اللي جنب السينما.' } }
  ],
  personal: {
    q: { en: 'Write four sentences about a restaurant in your city: what you can eat there, what you can\'t, and why you like it.', ar: 'اكتب أربع جمل عن مطعم في مدينتك: تاكل فيه إيه، وما تقدرش تاكل إيه، وليه بتحبه.' },
    help: [
      { en: 'Start with: There is a good … restaurant near my house.', ar: 'ابدأ بـ: There is a good … restaurant near my house.' },
      { en: 'Then: You can eat …', ar: 'وبعدها: You can eat …' },
      { en: 'And the negative: You can\'t …', ar: 'والنفي: You can\'t …' }
    ]
  }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
  sentences: 8, minWords: 60, needPhrases: 3,
  prompt: { en: 'Write a paragraph of eight sentences: you and a friend want to eat out tonight, you go through three restaurants and say why not, and you decide on one.', ar: 'اكتب فقرة من تماني جمل: أنت وصاحبك عايزين تاكلوا برة الليلة، بتعدوا على تلات مطاعم وتقول ليه لأ، وفي الآخر تختاروا واحد.' },
  help: [
    { en: 'Use can and can\'t in every idea: We can go to …, but I can\'t eat …', ar: 'استخدم can و can\'t في كل فكرة.' },
    { en: 'Give a reason for each no: I eat there a lot / it is spicy for me.', ar: 'قول سبب لكل رفض.' },
    { en: 'Finish with the decision: Let\'s go to … / It\'s a deal.', ar: 'اختم بالقرار: Let\'s go to … / It\'s a deal.' }
  ],
  starters: ['My friend and I want to eat out tonight.', 'We can go to …', 'But I can\'t eat …', 'I eat there a lot.', 'Let\'s go to …'],
  phrases: ['we can', 'I can\'t', 'Let\'s go', 'It\'s a deal', 'somewhere new'],
  model: 'My friend and I want to eat out tonight. We can go to the Italian restaurant near the gym, but I eat there a lot. We can try the Japanese place, but it is not my favourite. My friend loves Thai food, but I can\'t eat spicy food, so Thai is out. I know a Brazilian restaurant, but we eat there every Sunday. Let\'s check some restaurants online, I say. We find a Chinese buffet where you can eat all you want. In the end we go to the new place near the movie theatre, and we can eat hamburgers there.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
  minSeconds: 20, fastSeconds: 5,
  tips: [
    { en: 'Use can and can\'t in every answer.', ar: 'استخدم can و can\'t في كل إجابة.' },
    { en: 'Give a reason when you say no: I can\'t eat spicy food.', ar: 'قول سبب لما ترفض.' },
    { en: 'Say the country and the food: Italian food, from Italy.', ar: 'قول البلد والأكل: Italian food من إيطاليا.' }
  ],
  qs: [
    { id: 's1', q: 'What fun things can you do in your city, and what can\'t you do?',
      qAr: 'تعمل إيه في مدينتك من حاجات ممتعة، وإيه اللي ما تقدرش تعمله؟',
      use: ['You can …', 'You can\'t …'],
      model: 'In my city you can sit at outdoor cafes at night, and you can take a boat on the river. You can\'t see live music at a club, because there are no clubs near my house.',
      modelAr: 'في مدينتي تقدر تقعد في كافيهات برة بالليل، وتاخد مركب في النيل. وما تقدرش تسمع موسيقى حية في كلوب، لأن مفيش كلوبات قريبة.' },
    { id: 's2', q: 'What food from other countries can you eat, and what can\'t you eat?',
      qAr: 'تاكل أكل من أنهي بلاد، وإيه اللي ما تقدرش تاكله؟',
      use: ['I can eat …', 'I can\'t eat …'],
      model: 'I can eat Italian and Turkish food, and I love Indian food. I can\'t eat very spicy food, so I ask for it mild.',
      modelAr: 'أقدر آكل إيطالي وتركي، وبحب الهندي. وما أقدرش آكل حار جداً، فبطلبه خفيف.' },
    { id: 's3', q: 'Which countries would you like to visit, and what can you do there?',
      qAr: 'بلاد إيه تحب تزورها، وتعمل إيه هناك؟',
      use: ['I would like to visit …', 'You can … there.'],
      model: 'I would like to visit Japan. You can take a fast train, and you can eat Japanese food in small restaurants.',
      modelAr: 'أحب أزور اليابان. تقدر تركب قطار سريع، وتاكل أكل ياباني في مطاعم صغيرة.' },
    { id: 's4', q: 'Where do you and your friends usually eat out, and why?',
      qAr: 'أنت وأصحابك بتاكلوا برة فين عادة، وليه؟',
      use: ['We usually go to …', 'Because we can …'],
      model: 'We usually go to a small restaurant near the school. We can eat there for twenty pounds, and we can sit outside.',
      modelAr: 'بنروح عادة مطعم صغير جنب المدرسة. ناكل بعشرين جنيه، ونقدر نقعد برة.' },
    { id: 's5', q: 'Ask me three questions with can about my city.',
      qAr: 'اسألني تلات أسئلة بـ can عن مدينتي.',
      use: ['Can you …?', 'Where can you …?', 'What can you …?'],
      model: 'Can you swim in the sea there? Where can you see live music? What can you eat at night?',
      modelAr: 'تقدر تعوم في البحر هناك؟ وتشوف موسيقى حية فين؟ وتاكل إيه بالليل؟' },
    { id: 's6', q: 'What can you do in English now, and what can\'t you do yet?',
      qAr: 'تعمل إيه بالإنجليزي دلوقتي، وإيه اللي ما تقدرش تعمله لسه؟',
      use: ['I can …', 'I can\'t … yet.'],
      model: 'I can talk about countries and food, and I can make plans with a friend. I can\'t understand fast American films yet.',
      modelAr: 'أقدر أتكلم عن البلاد والأكل، وأخطط مع صاحبي. وما أقدرش أفهم أفلام أمريكية سريعة لسه.' }
  ]
};

/* ---------- 7. SHADOWING ---------- */
/* Every line is a sentence from the deck's own page 89 recording, in the order it is spoken. */
window.SHADOW = {
  minTakes: 1,
  audio: 'l3s2-a4.mp3',
  lines: [
    { id: 's01', who: 'Richard', text: 'Do you want to go out for dinner tonight?',
      ar: 'عايز ناكل برة الليلة؟',
      tip: { en: 'One invitation, voice up at the end.', ar: 'دعوة واحدة، والصوت يرتفع في الآخر.' } },
    { id: 's02', who: 'Friend', text: 'Sure, let\'s go out. I love to eat out.',
      ar: 'أكيد، يلا نخرج. بحب آكل برة.',
      tip: { en: 'Sure quick; eat out strong.', ar: 'Sure سريعة، و eat out قوية.' } },
    { id: 's03', who: 'Richard', text: 'So, where can we go?',
      ar: 'طيب نروح فين؟',
      tip: { en: 'can is weak; go carries the stress.', ar: 'can ضعيفة، و go عليها النبر.' } },
    { id: 's04', who: 'Friend', text: 'I can always eat Mexican food. It\'s my favorite.',
      ar: 'أنا دايماً أقدر آكل مكسيكي. ده المفضل عندي.',
      tip: { en: 'always is the strong word.', ar: 'always هي الكلمة القوية.' } },
    { id: 's05', who: 'Richard', text: 'I like it, but I\'m not really in the mood for it tonight.',
      ar: 'بحبه، بس مش نفسي فيه الليلة.',
      tip: { en: 'not really in the mood runs together.', ar: 'not really in the mood متصلة.' } },
    { id: 's06', who: 'Richard', text: 'Can we try somewhere new?',
      ar: 'نقدر نجرب حاجة جديدة؟',
      tip: { en: 'Can weak, new strong.', ar: 'Can ضعيفة، و new قوية.' } },
    { id: 's07', who: 'Richard', text: 'I can\'t eat Indian food. You see, I can\'t eat spicy food.',
      ar: 'ما أقدرش آكل هندي. أصل أنا ما أقدرش آكل حار.',
      tip: { en: 'can\'t twice, both strong and long.', ar: 'can\'t مرتين، والاتنين قوية وطويلة.' } },
    { id: 's08', who: 'Friend', text: 'Let\'s go to that new place near the movie theater. You can eat hamburgers, right?',
      ar: 'يلا نروح المكان الجديد اللي جنب السينما. تقدر تاكل برجر، صح؟',
      tip: { en: 'right? rises at the end.', ar: 'right? ترتفع في الآخر.' } }
  ],
  src: { en: 'Lines from the recording you heard in Listening, page 89, in the order they are spoken. The deck has no pause between some turns, so the model for each line is the device voice until the line has its own time in the file; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في الاستماع، صفحة 89، بالترتيب. التسجيل مفيهوش وقفة بين بعض الأدوار، فالموديل بصوت الجهاز لحد ما يكون للسطر وقته في الملف؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 3 ---------- */
/* Session 3 is already live: what language is it from, with a kind of and kind of like. This preparation
   is written from that session's own material, so the two fit together. */
window.PREP = {
  next: 3,
  vocab: [
    { en: 'a kind of', ar: 'نوع من', pct: 100, ex: 'Kimbap is a kind of snack.', src: 'deck' },
    { en: 'kind of like', ar: 'شبه', pct: 90, ex: 'A crepe is kind of like a pancake.', src: 'deck' },
    { en: 'a snack', ar: 'سناك', pct: 80, ex: 'Kimbap is a kind of snack.', src: 'deck' },
    { en: 'a dessert', ar: 'حلو', pct: 70, ex: 'A crepe is a kind of dessert.', src: 'deck' },
    { en: 'a soup', ar: 'شوربة', pct: 60, ex: 'Gazpacho is a kind of soup.', src: 'deck' },
    { en: 'a drink', ar: 'مشروب', pct: 50, ex: 'Lassi is a kind of drink.', src: 'deck' },
    { en: 'bread', ar: 'عيش', pct: 40, ex: 'A tortilla is a kind of bread.', src: 'deck' },
    { en: 'a musical instrument', ar: 'آلة موسيقية', pct: 30, ex: 'A balalaika is a kind of musical instrument.', src: 'deck' }
  ],
  errorNote: { en: 'After a kind of the group word takes no article: a kind of snack, not a kind of a snack. After kind of like it does take one: kind of like a pancake.', ar: 'بعد a kind of كلمة المجموعة من غير أداة، وبعد kind of like لازم الأداة.' },
  quiz: [
    { id: 'q1', q: 'Kimbap is a kind of ___.', o: ['snack', 'a snack', 'snacks', 'the snack'], a: 0,
      why: { en: 'No article after a kind of.', ar: 'بدون أداة بعد a kind of.' } },
    { id: 'q2', q: 'A crepe is kind of ___ a pancake.', o: ['like', 'as', 'of', 'to'], a: 0,
      why: { en: 'The phrase is kind of like.', ar: 'العبارة هي kind of like.' } },
    { id: 'q3', q: 'The word hamburger is ___.', o: ['German', 'Germany', 'Germanic', 'german'], a: 0,
      why: { en: 'The language is German; Germany is the country.', ar: 'اللغة German، و Germany البلد.' } },
    { id: 'q4', q: 'Which sentence explains a word?', o: ['It is a kind of dessert.', 'I do not like dessert.', 'Where is the dessert?', 'Two desserts, please.'], a: 0,
      why: { en: 'Only the first says what the thing is.', ar: 'الأولى بس بتقول الحاجة إيه.' } }
  ],
  pass: 0.75,
  readingTitle: { en: 'Listen again: the cafe on page 90', ar: 'اسمع تاني: القهوة صفحة 90' },
  dialogue: [
    { who: 'Yuki and Stan', text: 'In Session 3 you hear Yuki and Stan at a cafe, and Stan explains the word sprinkles with a kind of and kind of like. Before the class, listen to the recording once and write every word you do not know.' }
  ],
  readQ: { q: 'What are sprinkles?',
    o: ['A kind of candy', 'A kind of soup', 'A kind of bread'], a: 0,
    why: { en: 'Stan says: They are a kind of candy.', ar: 'ستان بيقول: They are a kind of candy.' } },
  marks: ['a kind of', 'kind of like', 'a snack', 'a dessert', 'a soup', 'a drink', 'bread', 'a musical instrument'],
  videoQs: []
};
