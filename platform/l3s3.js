/* Level 3, Session 3. The content file for one session, fetched when a student opens it.
   Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l3s3';
window.SESSION_LEVEL = 3;
window.SESSION_N = 3;
/* English Land, Level 3, Session 3. Content module.
   src: "deck" = from Session3-lvl3.pptx, "deck-t" = transcribed from a picture in the deck,
        "audio" = from the deck's own recordings, "auth" = written for this session. */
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
    unit: { en: 'Lesson C: Explaining words', ar: 'الدرس C: شرح الكلمات' }
  },
  sessions: [
    { n: 1, title: { en: 'Introduction', ar: 'مقدمة' }, src: 'deck' },
    { n: 2, title: { en: 'Session 2', ar: 'الجلسة 2' }, src: 'deck' },
    { n: 3, title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' }, src: 'deck' },
    { n: 4, title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' }, src: 'deck' }
  ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
  { id: 'warm', type: 'class', src: 'deck',
    title: { en: 'Warm-up: illustrate it for a tourist', ar: 'التحضير: اشرحها لسائح' },
    lead: { en: 'Hello. Here are five words from your own country: kushari, halabissa, bleela, rababa, shisha. A tourist has never seen any of them. In pairs, how can you illustrate each one? Then tell the class which one was the hardest.', ar: 'مرحباً. دي خمس كلمات من بلدك: كشري، حلبيصة، بليلة، ربابة، شيشة. سائح عمره ما شاف حاجة منهم. في أزواج، إزاي تشرح كل واحدة؟ وبعدين قول للفصل أنهي واحدة كانت الأصعب.' },
    ask: ['What is kushari?', 'What is halabissa?', 'What is bleela?', 'What is a rababa?', 'What is shisha?'],
    tell: ['Tell the class which word was the hardest to explain.', 'Which one did your partner explain best?'] },

  { id: 'pics1', type: 'pics', src: 'deck',
    title: { en: 'Four dishes, four countries', ar: 'أربع أطباق، أربع بلاد' },
    lead: { en: 'Look at the page. Four dishes: kimbap, a crêpe, gazpacho and lassi. Each sentence says what kind of food it is and what it is like. This is how you explain a word someone does not know.', ar: 'بص على الصفحة. أربعة أطباق: كيم باب، كريب، غازباتشو، ولاسي. كل جملة بتقول نوع الأكل وشبه إيه. دي طريقة شرح كلمة الشخص ما يعرفهاش.' },
    figs: [
      { img: 'img-l3s3-dishes.png',
        cap: { en: 'Exercise D, page 90 of the book, from the deck. Kimbap, a crêpe, gazpacho and lassi, with the word box: bread, drink, dessert, snack, soup.', ar: 'التمرين D صفحة 90 من الكتاب، من العرض. كيم باب وكريب وغازباتشو ولاسي، مع صندوق الكلمات: bread وdrink وdessert وsnack وsoup.' } }
    ],
    note: { en: 'Picture from the deck, page 90.', ar: 'الصورة من العرض صفحة 90.' } },

  { id: 'leadin', type: 'phrases', src: 'audio',
    title: { en: 'Twelve words from the recordings', ar: 'اتناشر كلمة من التسجيلات' },
    lead: { en: 'These are the words the recordings use. Every example sentence is a sentence you will hear in this session.', ar: 'دي الكلمات اللي التسجيلات بتستخدمها. كل جملة مثال هي جملة هتسمعها في الجلسة دي.' },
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

  { id: 'pics2', type: 'pics', src: 'deck',
    title: { en: 'The chart you complete in Listening', ar: 'الجدول اللي بتكمله في الاستماع' },
    lead: { en: 'Page 91. Four foreign words we use in English. For each one you need three things: what it is, what language it comes from, and where it is popular. You fill this chart while you listen.', ar: 'صفحة 91. أربع كلمات أجنبية بنستخدمها في الإنجليزي. لكل واحدة محتاج تلات حاجات: هي إيه، وجاية من أنهي لغة، ومشهورة فين. بتكمل الجدول ده وأنت بتسمع.' },
    figs: [
      { img: 'img-l3s3-chart.png',
        cap: { en: 'Exercise A, page 91 of the book, from the deck: hamburger, tortilla, baklava and balalaika, with the photos below the chart.', ar: 'التمرين A صفحة 91 من الكتاب، من العرض: hamburger و tortilla و baklava و balalaika، والصور تحت الجدول.' } }
    ],
    note: { en: 'Picture from the deck, page 91.', ar: 'الصورة من العرض صفحة 91.' } },

  { id: 'grammar', type: 'grammar', src: 'deck-t',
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
    ],
    noteSrc: { en: 'The language and every example are from the deck and its recordings, pages 90 and 91. The explanations are written for this session.', ar: 'اللغة وكل مثال من العرض وتسجيلاته، صفحتي 90 و91. الشرح مكتوب للجلسة دي.' } },

  { id: 'class', type: 'class', src: 'deck',
    title: { en: 'About you: a tourist is asking', ar: 'عنك أنت: سائح بيسأل' },
    lead: { en: 'Imagine a tourist is asking you these questions about your country. Answer with things like … , and then practise the four questions with a partner.', ar: 'تخيل سائح بيسألك الأسئلة دي عن بلدك. جاوب بـ things like …، وبعدين تدرّب على الأربع أسئلة مع زميل.' },
    ask: ['What are good souvenirs to buy?', 'Do you ever see people in traditional clothes? What are they like?', 'Can you buy any traditional musical instruments?', 'Where are good places to visit?'],
    tell: ['Answer with "You can buy things like …"', 'Which answer did your partner give that you did not think of?'] },

  { id: 'home', type: 'home', src: 'deck',
    title: { en: 'Tasks at home', ar: 'مهام المنزل' },
    days: [
      { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
        { en: 'Workbook pages 58, 59 and 60.', ar: 'كتاب التمارين صفحات 58 و59 و60.' },
        { en: 'Write the four words from the chart with what they are and where they come from.', ar: 'اكتب الكلمات الأربع من الجدول مع هي إيه وجاية منين.' }
      ] },
      { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
        { en: 'Workbook pages 61, 62 and 63.', ar: 'كتاب التمارين صفحات 61 و62 و63.' },
        { en: 'Shadowing: listen again and speak with the recording, on this page.', ar: 'التقليد الصوتي: اسمع تاني واتكلم مع التسجيل، على الصفحة دي.' },
        { en: 'esl-lab: family recreation.', ar: 'esl-lab: family recreation.', link: 'https://www.esl-lab.com/easy/family-recreation', linkLabel: { en: 'Open the listening', ar: 'افتح الاستماع' } }
      ] },
      { d: { en: 'Day 3', ar: 'اليوم الثالث' }, t: [
        { en: 'Prepare a short presentation about your favourite country and its landmarks.', ar: 'حضّر عرض قصير عن بلدك المفضل ومعالمه.' },
        { en: 'Bring one foreign word we use in Arabic, and explain it with a kind of and kind of like.', ar: 'هات كلمة أجنبية بنستخدمها في العربي، واشرحها بـ a kind of و kind of like.' }
      ] }
    ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
const fl = (id, ctx, q, acc, why, ar) => ({ id, kind: 'fill', ctx, q, acc, why, ar });
window.PRACTICE = {
  pass: 0.7, draw: 15,
  grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12','g13','g14','g15'],
  vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12','v13','v14','v15','v16'],
  bank: [
    mc('g1', 'Explaining a word', 'Kimbap is a kind of ___.', ['snack', 'a snack', 'snacks', 'the snack'], 0,
      'After a kind of the group word takes no article: a kind of snack.', 'بعد a kind of كلمة المجموعة بدون أداة: a kind of snack.'),
    mc('g2', 'Explaining a word', 'A crêpe is a kind of ___.', ['dessert', 'a dessert', 'desserts', 'the dessert'], 0,
      'No article after a kind of.', 'بدون أداة بعد a kind of.'),
    mc('g3', 'Comparing', 'A crêpe is kind of ___ a pancake.', ['like', 'as', 'of', 'from'], 0,
      'The fixed phrase is kind of like.', 'العبارة الثابتة هي kind of like.'),
    mc('g4', 'Comparing', 'Gazpacho is kind of like tomato ___.', ['juice', 'a juice', 'juices', 'the juice'], 0,
      'The recording says: It is kind of like tomato juice.', 'التسجيل بيقول: It is kind of like tomato juice.'),
    mc('g5', 'Comparing', 'A balalaika is kind of ___ a guitar.', ['like', 'as', 'than', 'to'], 0,
      'Kind of like + the thing you compare to.', 'kind of like + الحاجة اللي بنقارن بيها.'),
    mc('g6', 'is / are', 'Lassi ___ a kind of drink.', ['is', 'are', 'be', 'am'], 0,
      'One dish takes is.', 'طبق واحد ياخد is.'),
    mc('g7', 'is / are', 'They ___ a kind of candy.', ['are', 'is', 'am', 'be'], 0,
      'They is more than one, so the verb is are.', 'they أكتر من واحد، فالفعل are.'),
    mc('g8', 'Asking', '___ are sprinkles? "They are a kind of candy."', ['What', 'Where', 'Who', 'When'], 0,
      'The answer says what they are, so the question word is What.', 'الإجابة بتقول هي إيه، فكلمة السؤال What.'),
    mc('g9', 'Asking', '___ is lassi from? "India."', ['Where', 'What', 'Who', 'Why'], 0,
      'The answer is a country, so the question word is Where.', 'الإجابة بلد، فكلمة السؤال Where.'),
    mc('g10', 'Asking', '___ language is the word hamburger from? "German."', ['What', 'Which of', 'Who', 'Where'], 0,
      'We ask What language … from? for the language.', 'بنسأل What language … from؟ عن اللغة.'),
    mc('g11', 'Word origin', 'The word hamburger comes ___ the city of Hamburg.', ['from', 'of', 'in', 'at'], 0,
      'Comes from + place.', 'comes from + المكان.'),
    mc('g12', 'Word origin', 'The word tortilla is ___.', ['Spanish', 'Spain', 'Spaniard', 'spaining'], 0,
      'The language is Spanish; Spain is the country.', 'اللغة هي Spanish، و Spain هي البلد.'),
    mc('g13', 'Meaning', '"They are a kind of candy." This tells us ___.', ['what sprinkles are', 'where sprinkles are', 'how many sprinkles', 'when to eat sprinkles'], 0,
      'A kind of gives the group, so it tells you what the thing is.', 'a kind of بتدي المجموعة، يعني بتقول الحاجة إيه.'),
    mc('g14', 'Meaning', '"It is kind of like a pancake." This ___.', ['compares a tortilla to something you know', 'says a tortilla is a pancake', 'asks a question about a tortilla', 'says a tortilla is sweet'], 0,
      'Kind of like compares, it does not say the two things are the same.', 'kind of like بتقارن، مش بتقول إن الاتنين نفس الحاجة.'),
    mc('g15', 'Strategy', 'Which answer explains a word to someone who does not know it?', ['It is a kind of dessert.', 'I do not like dessert.', 'Where is the dessert?', 'Two desserts, please.'], 0,
      'Only the first one says what the thing is.', 'الأولى بس هي اللي بتقول الحاجة إيه.'),

    mc('v1', 'Food words', 'Kimbap is a kind of ___. People eat it between meals.', ['snack', 'drink', 'soup', 'instrument'], 0,
      'A snack is a small thing you eat between meals.', 'snack حاجة صغيرة بتتاكل بين الوجبات.'),
    mc('v2', 'Food words', 'A crêpe is a kind of ___. People eat it after dinner.', ['dessert', 'soup', 'snack', 'bread'], 0,
      'A dessert comes at the end of the meal.', 'dessert بتيجي في آخر الوجبة.'),
    mc('v3', 'Food words', 'Gazpacho is a kind of ___. People eat it with a spoon.', ['soup', 'drink', 'sandwich', 'dessert'], 0,
      'Soup is eaten with a spoon.', 'الشوربة بتتاكل بالملعقة.'),
    mc('v4', 'Food words', 'Lassi is a kind of ___. You drink it.', ['drink', 'soup', 'bread', 'dessert'], 0,
      'A drink is something you drink.', 'drink هي حاجة بتشربها.'),
    mc('v5', 'Food words', 'A tortilla is a kind of ___. You can make a sandwich with it.', ['bread', 'drink', 'dessert', 'instrument'], 0,
      'The recording says: It is a kind of bread.', 'التسجيل بيقول: It is a kind of bread.'),
    mc('v6', 'Food words', 'A hamburger is a kind of ___.', ['sandwich', 'soup', 'dessert', 'drink'], 0,
      'The recording says: It is a kind of sandwich.', 'التسجيل بيقول: It is a kind of sandwich.'),
    mc('v7', 'Music words', 'A balalaika is a kind of musical ___.', ['instrument', 'machine', 'game', 'song'], 0,
      'A balalaika is a musical instrument, kind of like a guitar.', 'البلالايكا آلة موسيقية شبه الجيتار.'),
    mc('v8', 'Food words', 'Sprinkles are a kind of ___. You put them on ice cream.', ['candy', 'soup', 'bread', 'drink'], 0,
      'The recording says: They are a kind of candy.', 'التسجيل بيقول: They are a kind of candy.'),
    mc('v9', 'Countries', 'Kimbap is from ___.', ['South Korea', 'Spain', 'France', 'India'], 0,
      'Kimbap is from South Korea.', 'الكيم باب من كوريا الجنوبية.'),
    mc('v10', 'Countries', 'They eat crêpes in ___.', ['France', 'India', 'Turkey', 'Russia'], 0,
      'Crêpes are from France.', 'الكريب من فرنسا.'),
    mc('v11', 'Countries', 'People eat tortillas all over Mexico and ___.', ['Central America', 'Central Asia', 'South Korea', 'Germany'], 0,
      'The recording says: all over Mexico and Central America.', 'التسجيل بيقول: all over Mexico and Central America.'),
    mc('v12', 'Countries', 'Baklava is popular in both Greece and ___.', ['Turkey', 'Russia', 'Spain', 'France'], 0,
      'The recording says: popular in both Greece and Turkey.', 'التسجيل بيقول: popular in both Greece and Turkey.'),
    mc('v13', 'Word origin', 'The word tortilla is ___.', ['Spanish', 'Mexico', 'Mexican', 'Spain'], 0,
      'The word is Spanish; the food is eaten in Mexico and Central America.', 'الكلمة إسبانية، والأكل بيتاكل في المكسيك وأمريكا الوسطى.'),
    mc('v14', 'Word origin', 'The word balalaika is ___.', ['Russian', 'Russia', 'German', 'Turkish'], 0,
      'The word is Russian; Russia is the country.', 'الكلمة روسية، و Russia هي البلد.'),

    fl('v15', 'Food words', 'Sprinkles are a kind of c___.', ['candy'], 'They are a kind of candy.', 'They are a kind of candy.'),
    fl('v16', 'Comparing', 'They are kind of l___ sugar.', ['like'], 'They are kind of like sugar.', 'They are kind of like sugar.')
  ]
};

/* ---------- 3. LISTENING ---------- */
/* Three recordings from the deck, in the order the book uses them: page 90 exercise B (Yuki and Stan
   at a cafe), page 90 exercise D (four dishes and their countries), page 91 (what language is it from).
   Each recording opens with the book's own instruction, read aloud. That instruction is part of the
   recording, so it is shown here as the first line of each one, in the book's words. */
window.LISTEN = {
  title: { en: 'Listening: what language is it from?', ar: 'الاستماع: الكلمة دي جاية من أنهي لغة؟' },
  lead: { en: 'Three recordings from your book. Each one starts with the book\'s own instruction, read aloud, and then the people speak. Listen to the instruction as part of the recording: it tells you what the exercise is.', ar: 'تلات تسجيلات من كتابك. كل واحد بيبدأ بتعليمات الكتاب نفسها بصوت عالي، وبعدها الناس بتتكلم. اسمع التعليمات كجزء من التسجيل: هي اللي بتقولك التمرين إيه.' },
  src: { en: 'The three recordings are the deck\'s own audio, pages 90 and 91. Nothing here is a new conversation.', ar: 'التسجيلات التلاتة هي صوت العرض نفسه، صفحتي 90 و91. مفيش هنا محادثة جديدة.' },
  people: {
    Server: { en: 'Server', ar: 'الجرسون' },
    Yuki: { en: 'Yuki', ar: 'يوكي' },
    Stan: { en: 'Stan', ar: 'ستان' },
    A: { en: 'Speaker A', ar: 'المتحدث A' },
    B: { en: 'Speaker B', ar: 'المتحدث B' }
  },
  points: [
    { id: 'p1',
      head: { en: 'First: at the cafe (page 90)', ar: 'الأول: في القهوة (صفحة 90)' },
      body: { en: 'Yuki and Stan are ordering. Listen once and answer: how many people speak, where are they, and what are they doing? Then listen again for what each one orders, and for the word Yuki does not know.', ar: 'يوكي وستان بيطلبا. اسمع مرة وجاوب: كام واحد بيتكلم، وفين، وبيعملوا إيه؟ وبعدين اسمع تاني عشان تعرف كل واحد طلب إيه، والكلمة اللي يوكي ما يعرفهاش.' },
      phrase: 'What are sprinkles?',
      careful: { label: { en: 'The cafe conversation', ar: 'محادثة القهوة' }, audio: 'l3s3-a1.mp3' },
      natural: { label: { en: 'The same recording again', ar: 'نفس التسجيل تاني' }, audio: 'l3s3-a1.mp3' },
      where: { en: 'The conversation is printed on page 90 of your book, so you can read it after you listen.', ar: 'المحادثة مطبوعة في كتابك صفحة 90، فتقدر تقراها بعد ما تسمع.' } },
    { id: 'p2',
      head: { en: 'Second: four dishes and four countries (page 90)', ar: 'التاني: أربع أطباق وأربع بلاد (صفحة 90)' },
      body: { en: 'Listen and complete: for each dish, the word that says what kind of food it is, and the country it comes from. There is one extra word in the box.', ar: 'اسمع وكمّل: لكل طبق، الكلمة اللي بتقول نوع الأكل إيه، والبلد اللي جاي منها. في كلمة زيادة في الصندوق.' },
      phrase: 'Kimbap is from South Korea.',
      careful: { label: { en: 'The four dishes', ar: 'الأربع أطباق' }, audio: 'l3s3-a2.mp3' },
      natural: { label: { en: 'The same recording again', ar: 'نفس التسجيل تاني' }, audio: 'l3s3-a2.mp3' },
      where: { en: 'Exercise D is printed on page 90 of your book.', ar: 'التمرين D مطبوع في كتابك صفحة 90.' } },
    { id: 'p3',
      head: { en: 'The main listening: what language is it from? (page 91)', ar: 'الاستماع الأساسي: الكلمة جاية من أنهي لغة؟ (صفحة 91)' },
      body: { en: 'Two speakers look at a restaurant menu and talk about four foreign words: hamburger, tortilla, baklava and balalaika. For each word, listen for two things: what it is, and which language the word comes from. Listen twice before you answer anything.', ar: 'متحدثان بيبصوا على منيو مطعم وبيتكلموا عن أربع كلمات أجنبية: hamburger و tortilla و baklava و balalaika. لكل كلمة اسمع حاجتين: هي إيه، والكلمة جاية من أنهي لغة. اسمع مرتين قبل ما تجاوب.' },
      phrase: 'The word hamburger is German.',
      careful: { label: { en: 'The whole conversation', ar: 'المحادثة كلها' }, audio: 'l3s3-a3.mp3' },
      natural: { label: { en: 'The same recording again', ar: 'نفس التسجيل تاني' }, audio: 'l3s3-a3.mp3' },
      where: { en: 'The chart you complete is on page 91 of your book: foreign word, what it is, what language it is from, and where it is popular.', ar: 'الجدول اللي بتكمله في كتابك صفحة 91: الكلمة الأجنبية، هي إيه، جاية من أنهي لغة، ومشهورة فين.' } }
  ],
  dlg: {
    audio: 'l3s3-a3.mp3',
    note: { en: 'The recording starts with the book\'s instruction, then the two speakers. The recording does not name them, so they are Speaker A and Speaker B here.', ar: 'التسجيل بيبدأ بتعليمات الكتاب، وبعدها المتحدثان. التسجيل مش بيسميهم، فبنقول هنا المتحدث A والمتحدث B.' },
    lines: [
      { id: 'l01', who: 'B', text: 'Page 91. Three. Listening and strategies. What language is it from? A. Listen and complete the chart.',
        tip: { en: 'This is the book\'s instruction, read aloud. It tells you the exercise before the conversation starts.', ar: 'دي تعليمات الكتاب بصوت عالي. بتقولك التمرين قبل ما المحادثة تبدأ.' } },
      { id: 'l02', who: 'A', text: 'We use a lot of English words in Japanese. What about English? Does it have a lot of foreign words?',
        tip: { en: 'Two questions in a row, voice up at each question mark.', ar: 'سؤالان ورا بعض، وارفع صوتك عند كل علامة سؤال.' } },
      { id: 'l03', who: 'B', text: 'Oh, yeah, especially for food. I mean, just look at this menu.',
        tip: { en: 'especially carries the stress; I mean is quick and low.', ar: 'especially عليها النبر، و I mean سريعة ومنخفضة.' } },
      { id: 'l04', who: 'A', text: 'Look at the word hamburger. I know the word hamburger. It is a kind of sandwich. But it is an English word, right?',
        tip: { en: 'Rise at the end: it is a real question, and the answer will surprise you.', ar: 'ارفع في الآخر: سؤال حقيقي، والإجابة هتفاجئك.' } },
      { id: 'l05', who: 'B', text: 'Well, actually, the word hamburger is German.',
        tip: { en: 'Well, actually is a hesitation before the correction. Slow down on German.', ar: 'Well, actually تردد قبل التصحيح. تمهّل عند German.' } },
      { id: 'l06', who: 'A', text: 'German? Really?',
        tip: { en: 'Two short questions, both rising.', ar: 'سؤالان قصيران، والاتنين بارتفاع.' } },
      { id: 'l07', who: 'B', text: 'Yeah. The word comes from the city of Hamburg in Germany.',
        tip: { en: 'Hamburg is the city, Germany is the country. Stress both.', ar: 'Hamburg هي المدينة و Germany هي البلد. شدّد على الاتنين.' } },
      { id: 'l08', who: 'A', text: 'But hamburgers are really popular in the United States, right?',
        tip: { en: 'really is the strong word here.', ar: 'really هي الكلمة القوية هنا.' } },
      { id: 'l09', who: 'B', text: 'Yeah, you can find hamburgers in almost every American restaurant.',
        tip: { en: 'almost every runs together and falls at the end.', ar: 'almost every متصلة وتنزل في الآخر.' } },
      { id: 'l10', who: 'A', text: 'What about this word, tortilla?',
        tip: { en: 'One question, voice up on tortilla.', ar: 'سؤال واحد، وارفع صوتك على tortilla.' } },
      { id: 'l11', who: 'B', text: 'The word tortilla is Spanish. People eat tortillas all over Mexico and Central America.',
        tip: { en: 'all over + place: stress Mexico and Central America.', ar: 'all over + المكان: شدّد على Mexico و Central America.' } },
      { id: 'l12', who: 'A', text: 'So, what is a tortilla exactly?',
        tip: { en: 'exactly at the end, voice up.', ar: 'exactly في الآخر، والصوت يرتفع.' } },
      { id: 'l13', who: 'B', text: 'Well, it is a kind of bread. It is kind of like a pancake. Look, here is a picture of one.',
        tip: { en: 'Three short sentences. a kind of and kind of like are the two phrases of the lesson.', ar: 'تلات جمل قصيرة. a kind of و kind of like هما عبارتين الدرس.' } },
      { id: 'l14', who: 'A', text: 'Oh, okay. You can make sandwiches with them. They have five different tortilla sandwiches on the menu.',
        tip: { en: 'five different is the number to catch.', ar: 'five different هي الرقم اللي تمسكه.' } },
      { id: 'l15', who: 'B', text: 'Hmm. I bet they are delicious.',
        tip: { en: 'I bet is quick: I am sure.', ar: 'I bet سريعة: يعني أنا متأكد.' } },
      { id: 'l16', who: 'B', text: 'Okay, here is another word you hear in English. Baklava.',
        tip: { en: 'Another word is coming. Baklava falls, it is not a question.', ar: 'فيه كلمة تانية جاية. Baklava بتنزل، مش سؤال.' } },
      { id: 'l17', who: 'A', text: 'Is that a sandwich?',
        tip: { en: 'A yes or no question, rising.', ar: 'سؤال نعم أو لا، بارتفاع.' } },
      { id: 'l18', who: 'B', text: 'No, it is a kind of dessert, and it is really, really good. Just look at this photo.',
        tip: { en: 'really, really: both words stressed.', ar: 'really, really: الاتنين عليهم نبر.' } },
      { id: 'l19', who: 'A', text: 'Oh, I want to try it sometime. So, where does the word come from?',
        tip: { en: 'where is the question word: voice up.', ar: 'where هي كلمة السؤال: ارفع صوتك.' } },
      { id: 'l20', who: 'B', text: 'The word is Turkish, but baklava is popular in both Greece and Turkey.',
        tip: { en: 'both ... and ... links the two countries. Stress both.', ar: 'both ... and ... بتربط البلدين. شدّد على both.' } },
      { id: 'l21', who: 'A', text: 'Oh, look, on Saturday nights they have music from different countries here.',
        tip: { en: 'Saturday nights: the day is the new information.', ar: 'Saturday nights: اليوم هو المعلومة الجديدة.' } },
      { id: 'l22', who: 'B', text: 'Here? In this restaurant?',
        tip: { en: 'Two short echoes, both rising. The speaker is surprised.', ar: 'تكراران قصيران بارتفاع. المتحدث متفاجئ.' } },
      { id: 'l23', who: 'A', text: 'Yeah, and tonight they have balalaika music. So, that is another foreign word we use in English.',
        tip: { en: 'balalaika is a long word: say it slowly.', ar: 'balalaika كلمة طويلة: قولها ببطء.' } },
      { id: 'l24', who: 'B', text: 'The word balalaika is Russian. So, what does balalaika mean?',
        tip: { en: 'Now B asks: what does it mean. Voice up on mean.', ar: 'هنا B بيسأل: معناها إيه. ارفع صوتك على mean.' } },
      { id: 'l25', who: 'A', text: 'Well, a balalaika is a kind of musical instrument. It is very popular in Russia. It is kind of like a guitar.',
        tip: { en: 'a kind of, then kind of like: the same two phrases again.', ar: 'a kind of وبعدها kind of like: نفس العبارتين تاني.' } },
      { id: 'l26', who: 'B', text: 'You know, I love Russian music.',
        tip: { en: 'You know is a filler before the opinion.', ar: 'You know حشو قبل الرأي.' } },
      { id: 'l27', who: 'A', text: 'Really? Me too. So, do you want to come back later tonight and have some baklava for dessert?',
        tip: { en: 'One long invitation, rising at the end.', ar: 'دعوة طويلة، والصوت يرتفع في الآخر.' } },
      { id: 'l28', who: 'B', text: 'I would love to.',
        tip: { en: 'Flat and warm. I would love to is a strong yes.', ar: 'مسطحة ودودة. I would love to موافقة قوية.' } }
    ]
  },
  qs: [
    { id: 'q1', item: 'cafe',
      q: { en: 'How many people speak in the cafe recording?', ar: 'كام واحد بيتكلم في تسجيل القهوة؟' },
      o: ['Two people', 'Three people', 'Four people'], a: 1,
      why: { en: 'Three people speak: a server, Yuki and Stan.', ar: 'تلاتة بيتكلموا: الجرسون ويوكي وستان.' } },
    { id: 'q2', item: 'cafe',
      q: { en: 'Where are they?', ar: 'هم فين؟' },
      o: ['In a restaurant or cafe', 'At school', 'At home'], a: 0,
      why: { en: 'They are at a table in a restaurant, and the server comes to take the order.', ar: 'هم على ترابيزة في مطعم، والجرسون جاي ياخد الطلب.' } },
    { id: 'q3', item: 'cafe',
      q: { en: 'What are they doing?', ar: 'بيعملوا إيه؟' },
      o: ['Ordering food and drink', 'Studying for a test', 'Paying the bill'], a: 0,
      why: { en: 'The server asks "Are you ready to order?" and they order drinks and ice cream.', ar: 'الجرسون بيسأل Are you ready to order? وهم بيطلبوا مشروبات وآيس كريم.' } },
    { id: 'q4', item: 'cafe',
      q: { en: 'What does Yuki order?', ar: 'يوكي طلب إيه؟' },
      o: ['A large diet soda', 'A coffee', 'A glass of water'], a: 0,
      why: { en: 'Yuki says: Yes. Can I have a large diet soda?', ar: 'يوكي بيقول: Yes. Can I have a large diet soda?' } },
    { id: 'q5', item: 'cafe',
      q: { en: 'What does Stan order?', ar: 'ستان طلب إيه؟' },
      o: ['Coffee ice cream with chocolate sprinkles', 'A large diet soda', 'A piece of cake'], a: 0,
      why: { en: 'Stan says: Can I have coffee ice cream with chocolate sprinkles?', ar: 'ستان بيقول: Can I have coffee ice cream with chocolate sprinkles?' } },
    { id: 'q6', item: 'cafe',
      q: { en: 'What are sprinkles?', ar: 'الـ sprinkles إيه؟' },
      o: ['A kind of candy', 'A kind of soup', 'A kind of drink'], a: 0,
      why: { en: 'Stan says: They are a kind of candy. You can put them on things like ice cream and cake.', ar: 'ستان بيقول: They are a kind of candy، وبتتحط على الآيس كريم والكيك.' } },
    { id: 'q7', item: 'cafe',
      q: { en: 'How does Stan explain the new word?', ar: 'ستان شرح الكلمة الجديدة إزاي؟' },
      o: ['He says what kind of thing it is, and what it is like.', 'He translates it into Japanese.', 'He shows a photo.'], a: 0,
      why: { en: 'He uses both phrases: "They are a kind of candy" and "They are kind of like sugar".', ar: 'استخدم العبارتين: They are a kind of candy و They are kind of like sugar.' } },
    { id: 'q8', item: 'dishes',
      q: { en: 'Kimbap is a kind of what?', ar: 'الكيم باب نوع من إيه؟' },
      o: ['A snack', 'A drink', 'A soup'], a: 0,
      why: { en: 'The recording says: Kimbap is a kind of snack.', ar: 'التسجيل بيقول: Kimbap is a kind of snack.' } },
    { id: 'q9', item: 'dishes',
      q: { en: 'Where is kimbap from?', ar: 'الكيم باب جاي منين؟' },
      o: ['South Korea', 'Spain', 'France'], a: 0,
      why: { en: 'The recording says: Kimbap is from South Korea.', ar: 'التسجيل بيقول: Kimbap is from South Korea.' } },
    { id: 'q10', item: 'dishes',
      q: { en: 'Gazpacho is kind of like what?', ar: 'الغازباتشو شبه إيه؟' },
      o: ['Tomato juice', 'A pancake', 'A milkshake'], a: 0,
      why: { en: 'The recording says: It is kind of like tomato juice.', ar: 'التسجيل بيقول: It is kind of like tomato juice.' } },
    { id: 'q11', item: 'dishes',
      q: { en: 'Which dish is a kind of drink, and where is it from?', ar: 'أنهي طبق نوع من المشروبات، وجاي منين؟' },
      o: ['Lassi, from India', 'A crepe, from France', 'Gazpacho, from Spain'], a: 0,
      why: { en: 'Lassi is a kind of drink, and lassi is from India.', ar: 'اللاسي نوع من المشروبات، واللاسي من الهند.' } },
    { id: 'q12', item: 'origins',
      q: { en: 'Which language does the word hamburger come from?', ar: 'كلمة hamburger جاية من أنهي لغة؟' },
      o: ['German', 'English', 'Spanish'], a: 0,
      why: { en: 'Speaker B says: The word hamburger is German.', ar: 'المتحدث B بيقول: The word hamburger is German.' } },
    { id: 'q13', item: 'origins',
      q: { en: 'Where does the word hamburger come from?', ar: 'كلمة hamburger جاية منين؟' },
      o: ['The city of Hamburg in Germany', 'The city of Hamburg in the United States', 'A restaurant in England'], a: 0,
      why: { en: 'The word comes from the city of Hamburg in Germany. The food is popular in the United States, but the word is German.', ar: 'الكلمة جاية من مدينة هامبورج في ألمانيا. الأكل مشهور في أمريكا، لكن الكلمة ألمانية.' } },
    { id: 'q14', item: 'origins',
      q: { en: 'What is a tortilla?', ar: 'التورتيا إيه؟' },
      o: ['A kind of bread', 'A kind of sandwich', 'A kind of dessert'], a: 0,
      why: { en: 'Speaker B says: It is a kind of bread. It is kind of like a pancake.', ar: 'المتحدث B بيقول: It is a kind of bread. It is kind of like a pancake.' } },
    { id: 'q15', item: 'origins',
      q: { en: 'Where do people eat tortillas?', ar: 'الناس بتاكل التورتيا فين؟' },
      o: ['All over Mexico and Central America', 'All over Greece and Turkey', 'All over Russia'], a: 0,
      why: { en: 'People eat tortillas all over Mexico and Central America.', ar: 'الناس بتاكل التورتيا في كل المكسيك وأمريكا الوسطى.' } },
    { id: 'q16', item: 'origins',
      q: { en: 'What is baklava?', ar: 'البقلاوة إيه؟' },
      o: ['A kind of dessert', 'A kind of sandwich', 'A kind of drink'], a: 0,
      why: { en: 'Speaker B says: No, it is a kind of dessert, and it is really, really good.', ar: 'المتحدث B بيقول: No, it is a kind of dessert.' } },
    { id: 'q17', item: 'origins',
      q: { en: 'Which two countries is baklava popular in?', ar: 'البقلاوة مشهورة في أنهي بلدين؟' },
      o: ['Greece and Turkey', 'Mexico and Spain', 'Russia and Germany'], a: 0,
      why: { en: 'The word is Turkish, but baklava is popular in both Greece and Turkey.', ar: 'الكلمة تركية، لكن البقلاوة مشهورة في اليونان وتركيا.' } },
    { id: 'q18', item: 'origins',
      q: { en: 'What is a balalaika?', ar: 'البلالايكا إيه؟' },
      o: ['A musical instrument', 'A kind of bread', 'A kind of music'], a: 0,
      why: { en: 'A balalaika is a kind of musical instrument, and the word is Russian.', ar: 'البلالايكا آلة موسيقية، والكلمة روسية.' } },
    { id: 'q19', item: 'origins',
      q: { en: 'What is a balalaika kind of like?', ar: 'البلالايكا شبه إيه؟' },
      o: ['A guitar', 'A pancake', 'A sandwich'], a: 0,
      why: { en: 'Speaker A says: It is kind of like a guitar.', ar: 'المتحدث A بيقول: It is kind of like a guitar.' } },
    { id: 'q20', item: 'origins',
      q: { en: 'What happens on Saturday nights at this restaurant?', ar: 'بيحصل إيه ليالي السبت في المطعم ده؟' },
      o: ['They have music from different countries', 'They have a cooking class', 'They close early'], a: 0,
      why: { en: 'Speaker A says: On Saturday nights they have music from different countries here, and tonight it is balalaika music.', ar: 'المتحدث A بيقول إن ليالي السبت في موسيقى من بلاد مختلفة، والليلة بلالايكا.' } }
  ]
};

/* ---------- 4. READING (written for this session, from the recordings) ---------- */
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
      { en: 'Start with: Kushari is a kind of ...', ar: 'ابدأ بـ: Kushari is a kind of ...' },
      { en: 'Then compare: It is kind of like ...', ar: 'وبعدها قارن: It is kind of like ...' },
      { en: 'Say where people eat it: You can get it in ...', ar: 'وقول فين الناس بتاكله: You can get it in ...' }
    ]
  }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
  sentences: 8, minWords: 60, needPhrases: 3,
  prompt: { en: 'Write a paragraph of eight sentences about a dish from your country, for a tourist who has never seen it. Explain it the way Stan explains sprinkles.', ar: 'اكتب فقرة من تماني جمل عن طبق من بلدك، لسائح عمره ما شافه. اشرحه زي ما ستان شرح الـ sprinkles.' },
  help: [
    { en: 'Say what kind of food it is first: It is a kind of ...', ar: 'قول هو نوع من إيه الأول: It is a kind of ...' },
    { en: 'Then say what it is like: It is kind of like ...', ar: 'وبعدها قول شبه إيه: It is kind of like ...' },
    { en: 'Say what is in it, when people eat it, and where a tourist can find it.', ar: 'قول فيه إيه، والناس بتاكله امتى، والسائح يلاقيه فين.' }
  ],
  starters: ['The dish I want to describe is ...', 'It is a kind of ...', 'It is kind of like ...', 'People eat it in ...', 'You can find it in ...', 'I like it because ...'],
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
      use: ['It is a kind of ...', 'It is kind of like ...'],
      model: 'Kushari is a kind of main dish, and it is kind of like a bowl of rice with pasta. It has lentils, chickpeas and fried onions on top. You can get it in every street in Cairo.',
      modelAr: 'الكشري نوع من الطبق الرئيسي، وشبه طبق رز بالمكرونة. فيه عدس وحمص وبصل مقلي فوقه، وتلاقيه في كل شارع في القاهرة.' },
    { id: 's2', q: 'What is a word we use in Arabic that comes from another language? Explain it with a kind of and kind of like.',
      qAr: 'إيه كلمة بنستخدمها في العربي وجاية من لغة تانية؟ اشرحها بـ a kind of و kind of like.',
      use: ['It is a kind of ...', 'It is kind of like ...', 'The word is from ...'],
      model: 'The word sandwich is a kind of food, and it is kind of like bread with something inside. The word comes from an English family name.',
      modelAr: 'كلمة ساندوتش نوع من الأكل، وشبه العيش وفيه حاجة جواه. والكلمة جاية من اسم عيلة إنجليزي.' },
    { id: 's3', q: 'Which of the four words from the recording did you already know: hamburger, tortilla, baklava, balalaika? Which was new?',
      qAr: 'أنهي كلمة من الأربع في التسجيل كنت تعرفها: hamburger و tortilla و baklava و balalaika؟ وأنهي كانت جديدة؟',
      use: ['I already knew ...', 'The new word for me was ...'],
      model: 'I already knew hamburger and baklava, because we eat baklava here. Tortilla was not new either. Balalaika was the new word for me, and now I know it is kind of like a guitar.',
      modelAr: 'كنت أعرف hamburger و baklava لأننا بناكل بقلاوة هنا. والتورتيا كانت معروفة كمان. البلالايكا كانت الكلمة الجديدة، ودلوقتي عارف إنها شبه الجيتار.' },
    { id: 's4', q: 'Someone asks you "What is halabissa?" Answer with a kind of and kind of like.',
      qAr: 'حد سألك: الحلبيصة إيه؟ جاوب بـ a kind of و kind of like.',
      use: ['It is a kind of ...', 'It is kind of like ...'],
      model: 'Halabissa is a kind of dessert, and it is kind of like porridge with cinnamon and sugar on top. People drink it in winter.',
      modelAr: 'الحلبيصة نوع من الحلو، وشبه عصيدة بالقرفة والسكر فوقها. والناس بتشربها في الشتا.' },
    { id: 's5', q: 'Which country would you like to try food from, and what would you order first?',
      qAr: 'أنهي بلد تحب تجرب أكلها، وهتطلب إيه أول حاجة؟',
      use: ['I would like to try food from ...', 'First I would order ...'],
      model: 'I would like to try food from Turkey, because baklava is popular there. First I would order baklava and a Turkish coffee.',
      modelAr: 'أحب أجرب أكل تركيا لأن البقلاوة مشهورة هناك. وأول حاجة هطلبها بقلاوة وقهوة تركي.' },
    { id: 's6', q: 'Ask me two questions about a dish you do not know.',
      qAr: 'اسألني سؤالين عن طبق ما تعرفهوش.',
      use: ['What is ...?', 'Is it a kind of ...?', 'What is it kind of like?'],
      model: 'What is that dish? Is it a kind of dessert or a kind of snack? What is it kind of like?',
      modelAr: 'الطبق ده إيه؟ هو نوع من الحلو ولا نوع من السناكس؟ وشبه إيه؟' }
  ]
};

/* ---------- 7. SHADOWING ---------- */
/* The lines are the words of the deck's own recording for page 90, in the order they are spoken.
   The recording has no pauses between some turns, so until a line has its own start and end in the
   file, the model is the device voice and the whole recording plays above. */
window.SHADOW = {
  minTakes: 1,
  audio: 'l3s3-a1.mp3',
  lines: [
    { id: 's01', who: 'Server', text: 'Are you ready to order?',
      ar: 'جاهز تطلب؟',
      tip: { en: 'Flat and friendly, and the voice rises on order.', ar: 'بلا نبر وبود، والصوت يرتفع على order.' } },
    { id: 's02', who: 'Yuki', text: 'Yes. Can I have a large diet soda?',
      ar: 'أيوه. ممكن ديت صودا كبير؟',
      tip: { en: 'Stress large and diet. The question stays polite and flat.', ar: 'شدّد على large و diet. السؤال يفضل مؤدب ومسطح.' } },
    { id: 's03', who: 'Stan', text: 'Um, can I have coffee ice cream with chocolate sprinkles?',
      ar: 'مم، ممكن آيس كريم قهوة مع رشة شوكولاتة؟',
      tip: { en: 'One long line. coffee ice cream is fast, chocolate sprinkles is slow and clear.', ar: 'سطر طويل. coffee ice cream سريعة، و chocolate sprinkles بطيئة وواضحة.' } },
    { id: 's04', who: 'Yuki', text: 'What are sprinkles?',
      ar: 'الـ sprinkles إيه؟',
      tip: { en: 'A real question: voice up on sprinkles.', ar: 'سؤال حقيقي: ارفع صوتك على sprinkles.' } },
    { id: 's05', who: 'Stan', text: 'They are a kind of candy.',
      ar: 'دي نوع من الحلويات.',
      tip: { en: 'a kind of runs together as one sound: akinda.', ar: 'a kind of تتكلم كلمة واحدة: akinda.' } },
    { id: 's06', who: 'Stan', text: 'You can put them on things like ice cream and cake.',
      ar: 'ممكن تحطها على حاجات زي الآيس كريم والكيك.',
      tip: { en: 'things like is the comparison: keep it quick, then slow on ice cream and cake.', ar: 'things like هي المقارنة: سريعة، وبعدها ببطء على ice cream و cake.' } },
    { id: 's07', who: 'Stan', text: 'They are kind of like sugar.',
      ar: 'هي شبه السكر.',
      tip: { en: 'kind of like runs together, then sugar falls at the end.', ar: 'kind of like متصلة، وبعدها sugar تنزل في الآخر.' } },
    { id: 's08', who: 'Yuki', text: 'Oh, I know. You can get them in Japan, too.',
      ar: 'آه، عارف. ممكن تلاقيها في اليابان كمان.',
      tip: { en: 'Oh, I know is quick; the last sentence falls.', ar: 'Oh, I know سريعة، والجملة الأخيرة تنزل.' } }
  ],
  src: { en: 'Lines from the recording you heard in Listening, page 90, in the order they are spoken. The recording has no pause between some turns, so the model for each line is the device voice until the line has its own time in the file.', ar: 'سطور من التسجيل اللي سمعته في الاستماع، صفحة 90، بالترتيب. التسجيل مفيهوش وقفة بين بعض الأدوار، فالموديل لكل سطر بصوت الجهاز لحد ما يكون للسطر وقته في الملف.' }
};

/* ---------- 8. PREPARATION FOR SESSION 4 ---------- */
/* Session 4 is "Last night": six people talking about last night, and the simple past.
   The words and the grammar here are from the Session 4 deck. The video for Session 4 is not built yet,
   so there are no video questions and no video step in this preparation. */
window.PREP = {
  next: 4,
  vocab: [
    { en: 'a ferry', ar: 'معدية', pct: 100, ex: 'We took a ferry to the island.', src: 'deck' },
    { en: 'a castle', ar: 'قلعة', pct: 88, ex: 'The castle is on the hill.', src: 'deck' },
    { en: 'a statue', ar: 'تمثال', pct: 76, ex: 'There is a big statue in the square.', src: 'deck' },
    { en: 'a beach', ar: 'شاطئ', pct: 64, ex: 'We went to the beach in Alex.', src: 'deck' },
    { en: 'the pyramids', ar: 'الأهرامات', pct: 52, ex: 'The pyramids are near Cairo.', src: 'deck' },
    { en: 'a bridge', ar: 'كوبري', pct: 40, ex: 'We walked across the bridge.', src: 'deck' },
    { en: 'a tower', ar: 'برج', pct: 28, ex: 'The tower is very old.', src: 'deck' },
    { en: 'a tour', ar: 'جولة', pct: 16, ex: 'We took a tour of the city.', src: 'deck' }
  ],
  errorNote: { en: 'The simple past of most verbs adds -ed: watch, watched. Some verbs change: go, went; see, saw; have, had. After did not the verb has no ending: I did not watch, not I did not watched.', ar: 'الماضي البسيط لأغلب الأفعال بياخد ed: watch و watched. وفيه أفعال بتتغير: go و went، see و saw، have و had. وبعد did not الفعل من غير نهاية: I did not watch وليس I did not watched.' },
  quiz: [
    { id: 'q1', q: 'Which is the past of "watch"?', o: ['watched', 'watchd', 'watching', 'watch'], a: 0,
      why: { en: 'Watch takes -ed: watched.', ar: 'watch بتاخد ed: watched.' } },
    { id: 'q2', q: '"I ___ go out last night."', o: ['didn\'t', 'don\'t', 'doesn\'t', 'not'], a: 0,
      why: { en: 'Last night is the past, so didn\'t.', ar: 'last night ماضي، فبنقول didn\'t.' } },
    { id: 'q3', q: 'Which is correct?', o: ['She didn\'t cook.', 'She didn\'t cooked.', 'She not cooked.', 'She doesn\'t cooked.'], a: 0,
      why: { en: 'After didn\'t the verb has no ending.', ar: 'بعد didn\'t الفعل من غير نهاية.' } },
    { id: 'q4', q: 'What is the past of "see"?', o: ['saw', 'seed', 'seen', 'sawed'], a: 0,
      why: { en: 'See is irregular: see, saw.', ar: 'see فعل شاذ: see و saw.' } }
  ],
  pass: 0.75,
  readingTitle: { en: 'Listen again: six people about last night', ar: 'اسمع تاني: ستة أشخاص عن امبارح بالليل' },
  dialogue: [
    { who: 'Six people', text: 'In Session 4 you hear six people talking about last night. Before the class, listen to the recording once and write down every past verb you hear: watched, cooked, worked, stayed, tried, chatted, invited.' }
  ],
  readQ: { q: 'In the six-people recording, what did the first speaker do last night?',
    o: ['Watched TV at home', 'Went to a restaurant', 'Played football', 'Visited a museum'], a: 0,
    why: { en: 'Check your answer against the recording in class: the first speaker stayed at home and watched TV.', ar: 'راجع إجابتك مع التسجيل في الحصة: المتحدث الأول قعد في البيت واتفرج على التلفاز.' } },
  marks: ['a ferry', 'a castle', 'a statue', 'a beach', 'the pyramids', 'a bridge', 'a tower', 'a tour'],
  videoQs: []
};
