/* Level 2, Session 6. The content file for one session, fetched when a student opens it.
   Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l2s6';
window.SESSION_LEVEL = 2;
window.SESSION_N = 6;
/* English Land, Level 2, Session 6. Content module.
   src: "deck" = from Session6.pptx, "deck-t" = transcribed from a picture in the deck,
        "auth" = written for this session, not in the deck. */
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
    n: 6,
    title: { en: 'Away for the weekend: what are you doing?', ar: 'بعيداً في نهاية الأسبوع: ماذا تفعل الآن؟' },
    unit: { en: 'Unit 7, Lesson A: Away for the weekend', ar: 'الوحدة 7، الدرس A: بعيداً في نهاية الأسبوع' }
  },
  sessions: [
    { n: 1, title: { en: 'Free time: going out', ar: 'وقت الفراغ: الخروج' }, src: 'deck' },
    { n: 2, title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' }, src: 'deck' },
    { n: 3, title: { en: 'After class: what people usually do', ar: 'بعد الحصة: ماذا يفعل الناس عادة' }, src: 'deck' },
    { n: 4, title: { en: 'Neighborhoods: nice places', ar: 'الأحياء: أماكن جميلة' }, src: 'deck' },
    { n: 5, title: { en: 'Time and events: me too, me neither', ar: 'الوقت والمناسبات: أنا أيضاً' }, src: 'deck' },
    { n: 6, title: { en: 'Away for the weekend: what are you doing?', ar: 'بعيداً في نهاية الأسبوع: ماذا تفعل الآن؟' }, src: 'deck' },
    { n: 7, title: { en: 'Session 7', ar: 'الجلسة 7' } }
  ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. STUDY (the lecture) ---------- */
window.STUDY = [
  { id: 'warm', type: 'class', src: 'deck',
    title: { en: 'Warm-up: what are you doing?', ar: 'التحضير: ماذا تفعل الآن؟' },
    lead: { en: 'We start with these questions in class, in pairs, then we play a game. Answer about now and about these days, so use the present continuous: be + verb-ing. Use the simple present only for always and usually.', ar: 'نبدأ بهذه الأسئلة في الحصة في أزواج، ثم نلعب لعبة. أجب عن الآن وعن هذه الأيام، فاستخدم المضارع المستمر: be + الفعل مع ing. واستخدم المضارع البسيط فقط مع always وusually.' },
    ask: [
      'What are you doing right now, this minute?',
      'What are you doing this weekend?',
      'What is the weather like today, and is it usually like this in this season?',
      'What do you usually do on a weekend, and what are you doing differently this one?',
      'You are at the beach and it is hot and humid. What are you doing, and what are the people around you doing?'
    ],
    tell: ['Tell the class one thing your partner is doing this weekend.'],
    linkLabel: { en: 'Open the game', ar: 'افتح اللعبة' } },

  { id: 'places', type: 'phrases', src: 'deck-t',
    title: { en: 'Homework check: places around you', ar: 'مراجعة الواجب: أماكن حوالي' },
    lead: { en: 'Page 54 of the book, from the deck. These are the twelve words from the box, transcribed from the deck. Say each one with a, an or some, and say what you can see in your own street.', ar: 'صفحة 54 من الكتاب، من العرض. دي الكلمات الاثنتا عشرة من الصندوق، منقولة من العرض. قول كل واحدة بـ a أو an أو some، وقول شايف إيه في شارعك.' },
    items: [
      { en: 'apartment buildings', ar: 'عمارات سكنية', ex: 'some apartment buildings' },
      { en: 'fast-food places', ar: 'مطاعم وجبات سريعة', ex: 'some fast-food places' },
      { en: 'a museum', ar: 'متحف', ex: 'a museum' },
      { en: 'a park', ar: 'حديقة', ex: 'a park' },
      { en: 'restaurants', ar: 'مطاعم', ex: 'some restaurants' },
      { en: 'a supermarket', ar: 'سوق كبير', ex: 'a supermarket' },
      { en: 'a club', ar: 'نادٍ', ex: 'a club' },
      { en: 'a movie theater', ar: 'سينما', ex: 'a movie theater' },
      { en: 'an outdoor cafe', ar: 'مقهى مفتوح', ex: 'an outdoor cafe' },
      { en: 'a post office', ar: 'مكتب بريد', ex: 'a post office' },
      { en: 'stores', ar: 'متاجر', ex: 'some stores' },
      { en: 'a swimming pool', ar: 'مسبح', ex: 'a swimming pool' }
    ] },

  { id: 'kayo', type: 'pics', src: 'deck-t',
    title: { en: 'Kayo\'s day: write the times', ar: 'يوم كايو: اكتب الأوقات' },
    lead: { en: 'Exercise B, page 54. Read about Kayo\'s day and write each time in numbers. The answers, from the words in the book: her bus comes at 7:55, she gets home at 9:15, she gets up at 6:25, she goes for lunch at 12:00, she starts work at 8:45, she meets her boyfriend at 5:35, she eats breakfast at 7:20, she leaves work at 5:10, and she goes to bed at 10:30.', ar: 'التمرين B صفحة 54. اقرأ عن يوم كايو واكتب كل وقت بالأرقام. الإجابات من الكلمات في الكتاب: الباص 7:55، تعود للبيت 9:15، تستيقظ 6:25، الغداء 12:00، تبدأ العمل 8:45، تقابل صديقها 5:35، الفطور 7:20، تترك العمل 5:10، وتنام 10:30.' },
    figs: [
      { img: 'img-s6-image7.jpg',
        cap: { en: 'Exercise B: nine sentences with the time in words.', ar: 'التمرين B: تسع جمل والوقت مكتوب بالكلمات.' } }
    ],
    noteSrc: { en: 'Picture from the deck, page 54. The times are transcribed from the words in the exercise.', ar: 'الصورة من العرض صفحة 54. الأوقات منقولة من كلمات التمرين.' } },

  { id: 'weather', type: 'pics', src: 'deck',
    title: { en: 'Seasons and weather', ar: 'الفصول والطقس' },
    lead: { en: 'Look at the six pictures and match them to the seasons: spring, summer, fall, winter, the rainy season and the dry season. Read from the pictures: 1 summer, 2 spring, 3 the rainy season, 4 fall, 5 winter, 6 the dry season. The weather words from the deck: It is hot and humid. It is warm and sunny. It is cool. It is often cloudy. It rains. It snows.', ar: 'انظر إلى الصور الست وطابقها مع الفصول: الربيع والصيف والخريف والشتاء وموسم الأمطار وموسم الجفاف. من الصور: 1 الصيف، 2 الربيع، 3 موسم الأمطار، 4 الخريف، 5 الشتاء، 6 موسم الجفاف. كلمات الطقس من العرض: الجو حار ورطب، دافئ ومشمس، بارد قليلاً، غالباً غائم، تمطر، تثلج.' },
    figs: [
      { img: 'img-s6-image13.jpg',
        cap: { en: 'Six pictures and the weather words, from the deck.', ar: 'ست صور وكلمات الطقس، من العرض.' } }
    ],
    noteSrc: { en: 'Picture from the deck, slide 13. The season for each picture is read from the picture itself.', ar: 'الصورة من العرض، الشريحة 13. الفصل لكل صورة مقروء من الصورة نفسها.' } }
,

  { id: 'voicemail', type: 'pics', src: 'deck',
    title: { en: 'Anita\'s voicemail', ar: 'رسائل أنيتا الصوتية' },
    lead: { en: 'It is 2:30 p.m. on Saturday. Anita is at work in San Francisco. She usually relaxes on Saturdays, but she is working this weekend. Right now she is taking a break and listening to her voicemail, and all her friends are having fun: Yoko is skiing at a ski resort in Lake Tahoe and it is snowing there, Bill and Marcos are at the beach in Santa Cruz and they are not swimming because it is too cold and cloudy, and Nathan is in San Jose watching Katie and Rob play tennis in the sun.', ar: 'الساعة 2:30 بعد الظهر يوم السبت. أنيتا في العمل في سان فرانسيسكو. عادة تستريح السبت، لكنها تعمل هذا الأسبوع. الآن تأخذ استراحة وتسمع رسائلها، وكل أصدقائها يستمتعون: يوكو تتزلج في منتجع في بحيرة تاهو والثلج ينزل هناك، وبيل وماركوس على الشاطئ في سانتا كروز ولا يسبحان لأن الجو بارد وغائم، وناثان في سان خوسيه يشاهد كاتي وروب يلعبان التنس في الشمس.' },
    figs: [
      { img: 'img-s6-image15.jpg',
        cap: { en: 'The page with the four voicemails, from the deck.', ar: 'الصفحة مع الرسائل الأربع، من العرض.' } }
    ],
    noteSrc: { en: 'Picture from the deck, page 66. Everything in the lead is transcribed from the recording.', ar: 'الصورة من العرض صفحة 66. كل ما في المقدمة منقول من التسجيل.' } },

  { id: 'anita', type: 'pics', src: 'deck-t',
    title: { en: 'What are Anita and her friends doing?', ar: 'ماذا تفعل أنيتا وأصدقاؤها؟' },
    lead: { en: 'Exercise C. Circle the correct words. The answers: 1 she is working, 2 I am skiing, 3 we are not, 4 They are playing tennis. Notice that each answer is about now, so it is the present continuous, not the simple present.', ar: 'التمرين C. ضع دائرة حول الكلمات الصحيحة. الإجابات: 1 she is working، 2 I am skiing، 3 we are not، 4 They are playing tennis. لاحظ أن كل إجابة عن الآن، فهي المضارع المستمر لا البسيط.' },
    figs: [
      { img: 'img-s6-image16.jpg',
        cap: { en: 'Exercise C, four sentences from the voicemails.', ar: 'التمرين C، أربع جمل من الرسائل.' } }
    ],
    noteSrc: { en: 'Exercise from the deck, page 66. The answers are transcribed from the recording.', ar: 'التمرين من العرض صفحة 66. الإجابات منقولة من التسجيل.' } },

  { id: 'grammar', type: 'grammar', src: 'deck-t',
    title: { en: 'Grammar: the present continuous', ar: 'القواعد: المضارع المستمر' },
    lead: { en: 'Use the present continuous for something happening right now or today: be + verb-ing. I am calling from home. She is working this weekend. They are not swimming.', ar: 'استخدم المضارع المستمر لشيء يحدث الآن أو اليوم: be + الفعل مع ing. I am calling from home. She is working this weekend. They are not swimming.' },
    rows: [
      { q: 'I am working from home today.', a: 'I am, or I\'m, plus the verb with -ing.' },
      { q: 'She is having lunch with a friend.', a: 'She is, or she\'s, plus having. Have drops the e: having.' },
      { q: 'They are playing tennis.', a: 'They are, or they\'re, plus playing.' },
      { q: 'He is not working. / He isn\'t working.', a: 'The negative adds not after be. The short form is isn\'t.' },
      { q: 'We are not swimming. / We aren\'t swimming.', a: 'Plural negative: are not, or aren\'t.' },
      { q: 'It is raining right now.', a: 'Weather takes it is: it is raining, it is snowing.' },
      { q: 'Swim becomes swimming.', a: 'One short vowel and one consonant: double the consonant. Run becomes running.' },
      { q: 'Have becomes having.', a: 'A verb ending in e drops the e before -ing.' }
    ],
    rules: [
      { en: 'The present continuous is be + verb-ing: I am watching, she is working, they are playing.', ar: 'المضارع المستمر هو be + الفعل مع ing: I am watching، she is working، they are playing.' },
      { en: 'The negative is not after be: I am not working, she is not working, or the short forms I\'m not, isn\'t, aren\'t.', ar: 'النفي بـ not بعد be: I am not working، she is not working، أو الصيغ القصيرة I\'m not وisn\'t وaren\'t.' },
      { en: 'Use it for now and for these days. Use the simple present for always and usually.', ar: 'استخدمه للآن ولهذه الأيام، والمضارع البسيط لـ always وusually.' }
    ],
    noteSrc: { en: 'Grammar page from the deck, page 67. The explanations are written for this session.', ar: 'صفحة القواعد من العرض صفحة 67. الشرح مكتوب لهذه الجلسة.' } },

  { id: 'gpage', type: 'pics', src: 'deck',
    title: { en: 'The grammar page in your book', ar: 'صفحة القواعد في كتابك' },
    lead: { en: 'The same table in your book, page 67: the subject and be, then the verb with -ing, then the rest of the sentence. Read one line aloud, then change the person and say it again.', ar: 'الجدول نفسه في كتابك صفحة 67: الفاعل وbe، ثم الفعل مع ing، ثم بقية الجملة. اقرأ سطراً بصوت عالٍ، ثم غيّر الشخص وقلها مرة أخرى.' },
    figs: [
      { img: 'img-s6-image17.jpg',
        cap: { en: 'Present continuous statements, the spelling box and the contractions note.', ar: 'جمل المضارع المستمر، وصندوق الإملاء، وملاحظة الاختصارات.' } }
    ],
    noteSrc: { en: 'Page from the deck, page 67.', ar: 'صفحة من العرض صفحة 67.' } },

  { id: 'sports', type: 'pics', src: 'deck-t',
    title: { en: 'What are they doing? Sports', ar: 'ماذا يفعلون؟ الرياضات' },
    lead: { en: 'Nine sports, all in the present continuous. Playing: basketball, football, volleyball. Doing: aerobics, weight training, karate. Bowling, running, biking. Say what each person is doing, then say what you are doing these days.', ar: 'تسع رياضات، كلها في المضارع المستمر. مع playing: كرة السلة وكرة القدم والكرة الطائرة. ومع doing: التمارين الرياضية والأثقال والكاراتيه. ثم البولينج والجري والدراجات. قل ما يفعله كل شخص، ثم قل ما تفعله أنت هذه الأيام.' },
    figs: [
      { img: 'img-s6-image20.jpg',
        cap: { en: 'Nine pictures: three with playing, three with doing, three with -ing only.', ar: 'تسع صور: ثلاث مع playing، وثلاث مع doing، وثلاث بـ ing فقط.' } }
    ],
    noteSrc: { en: 'Picture from the deck, slide 20. The sentences are transcribed from it.', ar: 'الصورة من العرض، الشريحة 20. الجمل منقولة منها.' } },

  { id: 'perfect', type: 'pics', src: 'deck',
    title: { en: 'Talk about it: your perfect day', ar: 'تحدث: يومك المثالي' },
    lead: { en: 'Imagine you are having a perfect day. Answer the four questions: Where are you? What is the weather like? Who are you with? What are you doing? The book\'s model: "On my perfect day, I am at the beach. It is very hot and I am sleeping."', ar: 'تخيل أنك تعيش يوماً مثالياً. أجب عن الأسئلة الأربعة: أين أنت؟ كيف الطقس؟ مع من أنت؟ ماذا تفعل؟ مثال الكتاب: في يومي المثالي أكون على الشاطئ، الجو حار جداً وأنا نائم.' },
    figs: [
      { img: 'img-s6-image19.jpg',
        cap: { en: 'The four questions and the model answer, from the deck.', ar: 'الأسئلة الأربعة والإجابة النموذجية، من العرض.' } }
    ],
    noteSrc: { en: 'Page from the deck, page 67.', ar: 'صفحة من العرض صفحة 67.' } },

  { id: 'carl', type: 'pics', src: 'deck',
    title: { en: 'Is Carl studying?', ar: 'هل يدرس كارل؟' },
    lead: { en: 'Carl tells his father he is working very hard this semester, but right now he is watching a baseball game, the Yankees against the Red Sox. Listen to how the present continuous lets him say one thing and do another.', ar: 'كارل يقول لوالده إنه يعمل بجد هذا الفصل، لكنه الآن يشاهد مباراة بيسبول بين اليانكيز وريد سوكس. لاحظ كيف يسمح له المضارع المستمر أن يقول شيئاً ويفعل آخر.' },
    figs: [
      { img: 'img-s6-image21.jpg',
        cap: { en: 'The conversation from page 68, printed in your book.', ar: 'المحادثة من صفحة 68، مطبوعة في كتابك.' } }
    ],
    noteSrc: { en: 'Picture from the deck, page 68.', ar: 'الصورة من العرض صفحة 68.' } },

  {"id": "g1", "type": "game", "title": {"en": "Game: present simple or present continuous", "ar": "لعبة: المضارع البسيط ولا المستمر"}, "lead": {"en": "The deck's game, played here. The deck links to a present simple and present continuous game; these are that game's own sentences, typed and checked on this card.", "ar": "لعبة العرض، بتتلعب هنا. العرض بيحط لينك لعبة بين المضارع البسيط والمستمر؛ دي جمل اللعبة نفسها، بتتكتب وبتتصحح على الكارت ده."}, "rules": {"en": "Type the missing words, then check. One point for each right answer, and you can play again.", "ar": "اكتب الكلمات الناقصة، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."}, "qs": [{"q": "She ______ (not/cook) fish for dinner today.", "a": "isn't cooking", "why": {"en": "Today and right now take the continuous: isn't cooking.", "ar": "today ودلوقتي بياخدوا المستمر: isn't cooking."}}, {"q": "Tina ______ (usually/wear) a dress to school.", "a": "usually wears", "why": {"en": "Usually is a habit, so the simple present: usually wears.", "ar": "usually عادة، فالمضارع البسيط: usually wears."}}, {"q": "My mum ______ (often/clean) the house on Saturdays.", "a": "often cleans", "why": {"en": "Often is a habit, so the simple present: often cleans.", "ar": "often عادة، فالمضارع البسيط: often cleans."}}]},
  { id: 'home', type: 'home', src: 'deck',
    title: { en: 'Tasks at home', ar: 'مهام المنزل' },
    days: [
      { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
        { en: 'Words: every word in the words part, say each one with a, an or some.', ar: 'كلمات: كل كلمة في جزء الكلمات، قول كل واحدة بـ a أو an أو some.' },
        { en: "Grammar: write six sentences about what people around you are doing right now, then check them in this session's grammar part.", ar: "قواعد: اكتب ست جمل عن اللي الناس حواليك بيعملوه دلوقتي، وبعدين راجعهم في جزء القواعد بتاع الجلسة دي." }
      ] },
      { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
        { en: 'Shadowing: listen again and speak with the recording.', ar: 'التظليل الصوتي: اسمع مرة أخرى وتحدث مع التسجيل.' },
        { en: 'Write five sentences about what the people in your home are doing right now.', ar: 'اكتب خمس جمل عما يفعله من في بيتك الآن.' }
      ] }
    ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
const fl = (id, ctx, q, acc, why, ar) => ({ id, kind: 'fill', ctx, q, acc, why, ar });
window.PRACTICE = {
  gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
  gBody: { en: "Grammar only: the present continuous, its negative, its questions, its spelling, and choosing between the simple present and the continuous.", ar: "قواعد بس: المضارع المستمر، ونفيه، وأسئلته، وكتابته، والاختيار بين المضارع البسيط والمستمر." },
  vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
  vBody: { en: "Words only: the weather words, the weekend words, and the words for phones and sport.", ar: "كلمات بس: كلمات الجو، وكلمات الويك إند، وكلمات الموبايل والرياضة." },
  pass: 0.7, draw: 15,
  grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
  vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
  bank: [
    mc('g1', 'Present continuous', 'Look! She ___ TV.', ['is watching', 'watches', 'watching', 'is watch'], 0,
      'Something happening now: she is watching.', 'شيء يحدث الآن: she is watching.'),
    mc('g2', 'Present continuous', 'What ___ you doing now?', ['are', 'do', 'is', 'be'], 0,
      'You takes are: What are you doing now?', 'you تأخذ are: What are you doing now?'),
    mc('g3', 'Negatives', 'They ___ swimming today. It is too cold.', ['are not', 'is not', 'do not', 'not'], 0,
      'They takes are, and the negative is are not, or aren\'t.', 'they تأخذ are، والنفي are not أو aren\'t.'),
    mc('g4', 'Weather', 'It ___ right now. Take an umbrella.', ['is raining', 'rains', 'raining', 'is rain'], 0,
      'Weather happening now: it is raining.', 'الطقس الآن: it is raining.'),
    mc('g5', 'Negatives', 'I ___ working today. It is a holiday.', ['am not', 'is not', 'are not', 'do not'], 0,
      'I takes am, so the negative is I am not working.', 'I تأخذ am، فالنفي I am not working.'),
    mc('g6', 'Spelling', 'She is ___ lunch with a friend.', ['having', 'haveing', 'have', 'haves'], 0,
      'Have drops the e before -ing: having.', 'have تحذف الـ e قبل ing: having.'),
    mc('g7', 'Spelling', 'They are ___ in the ocean.', ['swimming', 'swiming', 'swim', 'swims'], 0,
      'Swim doubles the m: swimming.', 'swim تضاعف الحرف m: swimming.'),
    mc('g8', 'Questions', '___ they playing tennis?', ['Are', 'Is', 'Do', 'Does'], 0,
      'They takes are: Are they playing tennis?', 'they تأخذ are: Are they playing tennis?'),
    mc('g9', 'Simple or continuous', 'Anita usually relaxes on Saturdays, but today she ___.', ['is working', 'works', 'work', 'is work'], 0,
      'Usually is the simple present, but today is happening now: she is working.', 'usually مع المضارع البسيط، لكن today يحدث الآن: she is working.'),
    mc('g10', 'Negatives', 'We ___ not swimming. It is too cold.', ['are', 'is', 'do', 'am'], 0,
      'We takes are: we are not swimming.', 'we تأخذ are: we are not swimming.'),
    mc('g11', 'Present continuous', 'Which sentence is correct?', ['She is working this weekend.', 'She working this weekend.', 'She is work this weekend.', 'She are working this weekend.'], 0,
      'The present continuous needs be + verb-ing: she is working.', 'المضارع المستمر يحتاج be + الفعل مع ing: she is working.'),
    mc('g12', 'Present continuous', 'Right now I ___ a break.', ['am taking', 'take', 'taking', 'is taking'], 0,
      'I takes am: I am taking a break.', 'I تأخذ am: I am taking a break.'),
    mc('g13', 'Negatives', 'He ___ working today. He is on holiday.', ['is not', 'are not', 'do not', 'not'], 0,
      'He takes is, so the negative is is not, or isn\'t.', 'he تأخذ is، فالنفي is not أو isn\'t.'),
    mc('g14', 'Simple or continuous', 'Which sentence is about right now?', ['It is snowing in Lake Tahoe.', 'It usually snows in winter.', 'It snows every year.', 'It never snows here.'], 0,
      'Only the first is happening now: it is snowing.', 'الأولى وحدها عن الآن: it is snowing.'),
    mc('v1', 'Weather', 'Water is falling from the sky all day. It is ___.', ['rainy', 'snowy', 'icy', 'sunny'], 0,
      'Rainy means it rains a lot.', 'rainy تعني أن المطر ينزل كثيراً.'),
    mc('v2', 'Weather', 'White flakes are falling. It is ___.', ['snowy', 'rainy', 'humid', 'warm'], 0,
      'Snowy means it snows.', 'snowy تعني أن الثلج ينزل.'),
    mc('v3', 'Weather', 'The air is wet and heavy. It is hot and ___.', ['humid', 'icy', 'cool', 'dry'], 0,
      'Humid means the air has a lot of water in it.', 'humid تعني أن الهواء فيه رطوبة كثيرة.'),
    mc('v4', 'Weather', 'It is not hot and not cold. It is ___.', ['warm', 'icy', 'freezing', 'snowy'], 0,
      'Warm is between cool and hot.', 'warm بين البارد والحار.'),
    mc('v5', 'Weather', 'There is ice on the road. It is ___.', ['icy', 'humid', 'sunny', 'warm'], 0,
      'Icy means covered with ice.', 'icy تعني مغطى بالجليد.'),
    mc('v6', 'Weather', 'You cannot see the sun. It is ___.', ['cloudy', 'sunny', 'dry', 'warm'], 0,
      'Cloudy means there are many clouds.', 'cloudy تعني أن الغيوم كثيرة.'),
    mc('v7', 'Weekend', 'Yoko is skiing at a ___ in Lake Tahoe.', ['ski resort', 'beach', 'mall', 'post office'], 0,
      'A ski resort is a place for skiing.', 'ski resort مكان للتزلج.'),
    mc('v8', 'Weekend', 'Bill and Marcos are at the ___, next to the sea.', ['beach', 'museum', 'club', 'stadium'], 0,
      'The beach is the sand next to the sea.', 'beach هو الرمل بجانب البحر.'),
    mc('v9', 'Phones', 'Anita is listening to her ___.', ['voicemail', 'mailbox', 'radio', 'alarm'], 0,
      'A voicemail is a message you leave on a phone.', 'voicemail رسالة تتركها على الهاتف.'),
    mc('v10', 'Sports', 'They are doing ___ : jumping and stretching to music.', ['aerobics', 'karate', 'bowling', 'biking'], 0,
      'Aerobics is exercise to music.', 'aerobics تمارين على الموسيقى.'),
    mc('v11', 'Sports', 'They are doing ___ : a Japanese fighting sport.', ['karate', 'aerobics', 'running', 'weight training'], 0,
      'Karate is a fighting sport from Japan.', 'karate رياضة قتالية من اليابان.'),
    mc('v12', 'Sports', 'They are doing ___ : lifting heavy weights.', ['weight training', 'bowling', 'volleyball', 'biking'], 0,
      'Weight training uses heavy weights.', 'weight training يستخدم الأثقال.'),
    mc('v13', 'Sports', 'They are ___ : rolling a heavy ball at pins.', ['bowling', 'running', 'swimming', 'skiing'], 0,
      'Bowling: a heavy ball and ten pins.', 'bowling: كرة ثقيلة وعشر قوارير.'),
    fl('v14', 'Weather', 'It is not hot and not cold. It is w___.', ['warm'], 'Warm.', 'warm.'),
    fl('v15', 'Present continuous', 'They are ___ (play) tennis in the sun.', ['playing'], 'Play becomes playing.', 'play تصبح playing.')
  ]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
  title: { en: 'Listening: three voicemails', ar: 'الاستماع: ثلاث رسائل صوتية' },
  lead: { en: 'Anita is at work on Saturday while her friends are away for the weekend. Listen to the three voicemails, answer the five questions, then listen again and read the page in your book.', ar: 'أنيتا في العمل يوم السبت بينما أصدقاؤها بعيدون في نهاية الأسبوع. اسمع الرسائل الثلاث، أجب عن الأسئلة الخمسة، ثم اسمع مرة أخرى واقرأ الصفحة في كتابك.' },
  src: { en: 'The recording and the questions are from the deck, page 66. The second recording of this session, the call with Carl and his father, is the third listen-for point below.', ar: 'التسجيل والأسئلة من العرض صفحة 66. والتسجيل الثاني، مكالمة كارل ووالده، هو نقطة الاستماع الثالثة أدناه.' },
  people: { Narrator: { en: 'Narrator', ar: 'الراوي' }, Yoko: { en: 'Yoko, at a ski resort', ar: 'يوكو، في منتجع تزلج' }, Bill: { en: 'Bill, at the beach', ar: 'بيل، على الشاطئ' }, Nathan: { en: 'Nathan, at the tennis courts', ar: 'ناثان، في ملاعب التنس' } },
  points: [
    { id: 'p1',
      head: { en: 'Listen for the weather', ar: 'اسمع الطقس' },
      body: { en: 'Each friend is in a different place, and each place has different weather. Listen for snowing, cold and cloudy, and nice and sunny.', ar: 'كل صديق في مكان مختلف، ولكل مكان طقس مختلف. اسمع snowing وcold and cloudy وnice and sunny.' },
      phrase: 'It is snowing right now.',
      line: 'l02',
      careful: { label: { en: 'Word by word', ar: 'كلمة كلمة' }, audio: 'au-s6-media1.mp3' },
      natural: { label: { en: 'Real speech', ar: 'كلام طبيعي' }, audio: 'au-s6-media1.mp3' },
      where: { en: 'Listen to the whole recording here, then look at the page in your book, page 66.', ar: 'اسمع التسجيل كله هنا، ثم انظر إلى الصفحة في كتابك صفحة 66.' } },
    { id: 'p2',
      head: { en: 'Listen for what each person is doing', ar: 'اسمع ما يفعله كل شخص' },
      body: { en: 'Every voicemail says what people are doing at that moment: skiing, not swimming, playing tennis, watching. That is the present continuous doing its job.', ar: 'كل رسالة تقول ما يفعله الناس في تلك اللحظة: skiing وnot swimming وplaying tennis وwatching. هذا عمل المضارع المستمر.' },
      phrase: 'We are not swimming. It is too cold.',
      line: 'l03',
      careful: { label: { en: 'Word by word', ar: 'كلمة كلمة' }, audio: 'au-s6-media1.mp3' },
      natural: { label: { en: 'Real speech', ar: 'كلام طبيعي' }, audio: 'au-s6-media1.mp3' },
      where: { en: 'The times of each call are printed on the page: 8:45 a.m., 10:20 a.m. and 11:15 a.m.', ar: 'أوقات كل مكالمة مطبوعة على الصفحة: 8:45 و10:20 و11:15 صباحاً.' } },
    { id: 'p3',
      head: { en: 'Listen to a father who knows', ar: 'اسمع أباً يعرف الحقيقة' },
      body: { en: 'Carl says he is working very hard this semester, and that is true. But right now he is watching baseball, and his father hears it. Listen for the two tenses in one short call.', ar: 'كارل يقول إنه يعمل بجد هذا الفصل، وهذا صحيح. لكنه الآن يشاهد البيسبول، ووالده يسمع ذلك. اسمع الزمنين في مكالمة قصيرة.' },
      phrase: 'What are you doing right now?',
      careful: { label: { en: 'Word by word', ar: 'كلمة كلمة' }, audio: 'au-s6-media2.mp3' },
      natural: { label: { en: 'Real speech', ar: 'كلام طبيعي' }, audio: 'au-s6-media2.mp3' },
      where: { en: 'The conversation is printed in your book, page 68.', ar: 'المحادثة مطبوعة في كتابك صفحة 68.' } }
  ],
  dlg: {
    audio: 'au-s6-media1.mp3',
    note: { en: 'A narrator, then three voicemails: Yoko, Bill and Nathan. The recording is printed in your book, page 66.', ar: 'راوٍ، ثم ثلاث رسائل: يوكو وبيل وناثان. التسجيل مطبوع في كتابك صفحة 66.' },
    lines: [
      { id: 'l01', start: 0, end: 18.24, who: 'Narrator', text: 'It is 2:30 p.m. on Saturday, and Anita is at work in San Francisco. She usually relaxes on Saturdays, but she is working this weekend. Right now, she is taking a break and listening to her voicemail. All her friends are having fun.',
        tip: { en: 'Read it as a narrator: even and calm. The day and the time open the scene, and the surprise is that she is WORKING this weekend, so lean on that.', ar: 'اقرأها كراوٍ: هادئ ومسطح. اليوم والوقت يفتحان المشهد، والمفاجأة أنها WORKING هذا الأسبوع، فشدّد عليها.' } },
      { id: 'l02', start: 18.49, end: 40.41, who: 'Yoko', text: 'Saturday, 8:45 a.m. Hi Anita, this is Yoko. I am calling from a ski resort in Lake Tahoe. Lisa and I are skiing today. It is so beautiful here, and there is lots of snow. It is snowing right now. I am sorry you are working. What is the weather like in San Francisco? Give me a call. Bye.',
        tip: { en: 'Yoko is happy and quick. Stress SKIING and LOTS of snow, keep sorry you are working soft, and let the question about San Francisco rise at the end.', ar: 'يوكو سعيدة وسريعة. شدّد على SKIING و LOTS of snow، وقل sorry you are working بهدوء، ودع سؤال سان فرانسيسكو يرتفع في النهاية.' } },
      { id: 'l03', start: 40.66, end: 54.54, who: 'Bill', text: 'Saturday, 10:20 a.m. Hi, it is Bill. Listen, Marcos and I are at the beach in Santa Cruz. Come and join us. Do not worry, we are not swimming. It is too cold and cloudy. See you.',
        tip: { en: 'Bill is relaxed, and the whole message is an invitation. Do not worry is quick and light, and COLD is the strong word that explains why they are not swimming.', ar: 'بيل هادئ والرسالة كلها دعوة. Do not worry سريعة وخفيفة، و COLD هي الكلمة القوية التي تفسر لماذا لا يسبحون.' } },
      { id: 'l04', start: 54.79, end: 70.39, who: 'Nathan', text: 'Saturday, 11:15 a.m. Hey Anita, this is Nathan. I am in San Jose with Katie and Rob. They are playing tennis, and I am watching. It is nice and sunny. I hope it is not raining there. Call me. Bye.',
        tip: { en: 'Nathan is bright and chatty. Stress SUNNY, and let the hope that it is not raining there fall a little, the way a real wish does.', ar: 'ناثان مشرق وودود. شدّد على SUNNY، ودع الأمل ألا تمطر هناك ينزل قليلاً كما يفعل التمني الحقيقي.' } }
    ]
  },
  qs: [
    { id: 'q1', item: 'count',
      q: { en: 'How many voicemails does Anita listen to?', ar: 'كم رسالة صوتية تسمع أنيتا؟' },
      o: ['Three', 'Two', 'Four'], a: 0,
      why: { en: 'Three: Yoko, Bill and Nathan.', ar: 'ثلاث: يوكو وبيل وناثان.' } },
    { id: 'q2', item: 'yoko',
      q: { en: 'What is Yoko doing today?', ar: 'ماذا تفعل يوكو اليوم؟' },
      o: ['She is skiing at a ski resort', 'She is swimming at the beach', 'She is playing tennis'], a: 0,
      why: { en: 'She is calling from a ski resort in Lake Tahoe, and she and Lisa are skiing.', ar: 'تتصل من منتجع تزلج في بحيرة تاهو، وهي وليزا تتزلجان.' } },
    { id: 'q3', item: 'weather',
      q: { en: 'What is the weather like at the beach in Santa Cruz?', ar: 'كيف الطقس على الشاطئ في سانتا كروز؟' },
      o: ['Cold and cloudy', 'Hot and sunny', 'Snowing'], a: 0,
      why: { en: 'Bill says it is too cold and cloudy, so they are not swimming.', ar: 'يقول بيل إن الجو بارد وغائم، لذلك لا يسبحان.' } },
    { id: 'q4', item: 'nathan',
      q: { en: 'What are Katie and Rob doing?', ar: 'ماذا تفعل كاتي وروب؟' },
      o: ['They are playing tennis', 'They are watching TV', 'They are swimming'], a: 0,
      why: { en: 'Nathan says they are playing tennis and he is watching.', ar: 'يقول ناثان إنهما يلعبان التنس وهو يشاهد.' } },
    { id: 'q5', item: 'anita',
      q: { en: 'Where is Anita, and what is she doing?', ar: 'أين أنيتا، وماذا تفعل؟' },
      o: ['At work in San Francisco; she is working this weekend', 'At the beach with Bill', 'At home, relaxing'], a: 0,
      why: { en: 'She usually relaxes on Saturdays, but she is at work in San Francisco this weekend.', ar: 'عادة تستريح السبت، لكنها في العمل في سان فرانسيسكو هذا الأسبوع.' } }
  ]
};

/* ---------- 4. READING (written for this session) ---------- */
window.READING = {
  pass: 0.6,
  title: { en: 'One Saturday, three places', ar: 'سبت واحد، ثلاثة أماكن' },
  text: [
    'It is two thirty on Saturday afternoon and Nadia is at work. She usually stays at home on Saturdays, but this week she is working because a colleague is ill. Right now she is drinking coffee and looking at her phone. Her friends are all away for the weekend, and they are sending her photos.',
    'Her brother Tarek is in the mountains with two friends. It is snowing and the road is icy, but they are skiing and they are happy. "The weather is beautiful," he writes. "It is cold, but the sun is out." He is not coming home before Monday.',
    'Her friend Salma is at the beach with her family. It is warm and sunny, but the water is cold, so the children are not swimming. They are playing football on the sand and Salma is watching them. She is drinking tea and reading a book.',
    'At four o\'clock Nadia finishes work. It is raining in the city and she does not have an umbrella. She is standing at the bus stop when her phone rings. It is Salma. "We are having dinner at the fish restaurant tonight. Are you coming?" Nadia is smiling for the first time all day. "I am coming," she says. "I am not working tomorrow."'
  ],
  qs: [
    { id: 'r1', q: 'Why is Nadia working this Saturday?', o: ['A colleague is ill', 'She always works on Saturdays', 'She needs the money', 'Her friends are away'], a: 0,
      why: { en: 'The first paragraph says she is working this week because a colleague is ill.', ar: 'الفقرة الأولى تقول إنها تعمل هذا الأسبوع لأن زميلاً مريض.' } },
    { id: 'r2', q: 'What is the weather like in the mountains?', o: ['It is snowing and the road is icy', 'It is warm and sunny', 'It is raining'], a: 0,
      why: { en: 'The second paragraph says it is snowing and the road is icy, but the sun is out.', ar: 'الفقرة الثانية تقول إن الثلج ينزل والطريق متجمد، لكن الشمس ظاهرة.' } },
    { id: 'r3', q: 'Why are the children not swimming at the beach?', o: ['The water is cold', 'They do not like swimming', 'It is raining', 'They are eating'], a: 0,
      why: { en: 'The water is cold, so they are playing football on the sand instead.', ar: 'الماء بارد، لذلك يلعبون الكرة على الرمل بدلاً من السباحة.' } },
    { id: 'r4', q: 'What is Salma doing while the children play?', o: ['She is watching them, drinking tea and reading', 'She is swimming', 'She is cooking dinner', 'She is working'], a: 0,
      why: { en: 'She is watching the children, drinking tea and reading a book.', ar: 'تشاهد الأطفال وتشرب الشاي وتقرأ كتاباً.' } },
    { id: 'r5', q: 'What is the weather like in the city at four o\'clock?', o: ['It is raining', 'It is snowing', 'It is sunny and warm'], a: 0,
      why: { en: 'It is raining in the city and Nadia does not have an umbrella.', ar: 'الجو ممطر في المدينة ونادية لا تحمل مظلة.' } },
    { id: 'r6', q: 'What does Nadia decide to do?', o: ['She is coming to dinner at the fish restaurant', 'She is going home to sleep', 'She is going to the mountains', 'She is staying at work'], a: 0,
      why: { en: 'She says "I am coming", and she is not working tomorrow.', ar: 'تقول I am coming، وهي لا تعمل غداً.' } }
  ],
  personal: {
    q: { en: 'Think about right now. Write 3 or 4 sentences about what three people around you are doing, and one thing they are not doing.', ar: 'فكّر في هذه اللحظة. اكتب 3 أو 4 جمل عما يفعله ثلاثة أشخاص حولك، وشيئاً واحداً لا يفعلونه.' },
    minWords: 25,
    model: 'My mother is cooking in the kitchen and my brother is watching a match. My sister is studying, and she is not listening to music today. I am sitting at my desk and writing. It is raining outside.'
  }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
  sentences: 8, minWords: 60, needPhrases: 3,
  prompt: { en: 'Write a paragraph of eight sentences about a Saturday when your friends are away and you are not with them.', ar: 'اكتب فقرة من ثماني جمل عن سبت أصدقاؤك فيه بعيدون وأنت لست معهم.' },
  help: [
    { en: 'Say where you are and what you are doing right now.', ar: 'قل أين أنت وماذا تفعل الآن.' },
    { en: 'Use at least three of: I am working, she is playing, they are not swimming, it is raining, right now, at the moment.', ar: 'استخدم ثلاثة على الأقل من: I am working وshe is playing وthey are not swimming وit is raining وright now وat the moment.' },
    { en: 'Finish with one thing you usually do on Saturday but are not doing today.', ar: 'اختم بشيء تفعله عادة يوم السبت ولا تفعله اليوم.' }
  ],
  starters: ['Right now I am …', 'My friend is …', 'They are not …', 'It is … today.', 'At the moment I am not …'],
  phrases: ['i am', 'is working', 'is playing', 'are not', 'is not', 'it is raining', 'right now', 'at the moment', 'today'],
  model: [
    'It is Saturday afternoon and I am at home.',
    'My friends are away for the weekend, so I am alone today.',
    'Right now I am sitting in the kitchen and drinking tea.',
    'My brother is playing football with his friends in the street.',
    'My sister is studying for her exam, and she is not listening to music.',
    'It is raining, so nobody is swimming today.',
    'At the moment I am not working, because my office is closed.',
    'I usually go out on Saturday, but today I am staying at home.'
  ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
  minSeconds: 20, fastSeconds: 5,
  qs: [
    { id: 's1', q: 'What are you doing right now? Tell me three things.',
      use: ['Right now I am …', 'I am not …', 'My … is …'] },
    { id: 's2', q: 'Describe your perfect day. Where are you, what is the weather like, who are you with?',
      use: ['On my perfect day I am …', 'The weather is …', 'I am with …'] },
    { id: 's3', q: 'What is the weather like today, and what do people usually do in this weather?',
      use: ['Today it is …', 'People usually …', 'I am …'] },
    { id: 's4', q: 'Which sport are you doing these days, and which one are you not doing?',
      use: ['These days I am …', 'I am not …', 'I would like to …'] },
    { id: 's5', q: 'A friend is away this weekend. Ask them three questions about what they are doing.',
      use: ['What are you doing …?', 'Are you …?', 'Where are you staying?'] },
    { id: 's6', q: 'Is your family at home now? What is each person doing?',
      use: ['My father is …', 'My mother is …', 'They are not …'] }
  ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
  minTakes: 1,
  audio: 'au-s6-media1.mp3',
  lines: [
    { id: 's01', slow: 'l2s6-s01-slow.wav', start: 0, end: 6.21, who: 'Narrator', text: 'It is 2:30 p.m. on Saturday, and Anita is at work in San Francisco.',
      tip: { en: 'Even and calm, the way a narrator sets a scene. The time runs on without a pause.', ar: 'هادئ ومتساوٍ كما يمهد الراوي لمشهد، والوقت يمشي بلا توقف.' } },
    { id: 's02', slow: 'l2s6-s02-slow.wav', who: 'Narrator', text: 'She usually relaxes on Saturdays, but she is working this weekend.',
      tip: { en: 'The line turns on BUT, so make the contrast clear: usually rest, today work.', ar: 'الجملة تدور على BUT، فاجعل التناقض واضحاً: عادة راحة واليوم عمل.' } },
    { id: 's03', slow: 'l2s6-s03-slow.wav', who: 'Yoko', text: 'Hi Anita, this is Yoko. I am calling from a ski resort in Lake Tahoe.',
      tip: { en: 'Open bright; the place name runs as one block, Lake Tahoe.', ar: 'ابدأ مشرقاً، واسم المكان يمشي ككتلة واحدة Lake Tahoe.' } },
    { id: 's04', slow: 'l2s6-s04-slow.wav', who: 'Yoko', text: 'Lisa and I are skiing today. It is so beautiful here, and there is lots of snow.',
      tip: { en: 'Stress SKIING and LOTS; beautiful is long and soft in the middle.', ar: 'شدّد على SKIING و LOTS، و beautiful طويلة وهادئة في الوسط.' } },
    { id: 's05', slow: 'l2s6-s05-slow.wav', start: 40.66, end: 54.54, who: 'Bill', text: 'Saturday, 10:20 a.m. Hi, it is Bill. Listen, Marcos and I are at the beach in Santa Cruz. Come and join us. Do not worry, we are not swimming. It is too cold and cloudy. See you.', ar: 'السبت، عشرة وعشرين دقيقة صباحاً. أهلاً، أنا بيل. اسمع، أنا وماركوس على الشاطئ في سانتا كروز. تعالَ وانضم لنا. متقلقش، إحنا مش بنعوم. الجو بارد جداً وغايم. أشوفك.',
      tip: { en: 'Relaxed and friendly; the invitation lifts at the end.', ar: 'هادئ وودود، والدعوة ترتفع في النهاية.' } },
    { id: 's06', slow: 'l2s6-s06-slow.wav', who: 'Bill', text: 'Do not worry, we are not swimming. It is too cold and cloudy.',
      tip: { en: 'Do not worry is quick, then COLD gets the weight.', ar: 'Do not worry سريعة، ثم تأخذ COLD الثقل.' } },
    { id: 's07', slow: 'l2s6-s07-slow.wav', who: 'Nathan', text: 'Hey Anita, this is Nathan. I am in San Jose with Katie and Rob.',
      tip: { en: 'Hey opens high and easy; the names come quickly, one after another.', ar: 'Hey تبدأ عالية وسهلة، والأسماء تأتي سريعة واحداً بعد الآخر.' } },
    { id: 's08', slow: 'l2s6-s08-slow.wav', who: 'Nathan', text: 'They are playing tennis, and I am watching. It is nice and sunny.',
      tip: { en: 'Two halves that mirror each other; SUNNY gets the last stress.', ar: 'نصفان متقابلان، و SUNNY تأخذ النبر الأخير.' } }
  ],
  src: { en: 'The recording is the call with Carl and his father, from the deck, page 68.', ar: 'التسجيل هو مكالمة كارل ووالده، من العرض صفحة 68.' }
};

/* ---------- 8. PREPARATION FOR SESSION 7 ---------- */
window.PREP = {
  next: 7,
  vocab: [
    { en: 'How much is this?', ar: 'بكم هذا؟', pct: 100, ex: 'How much is this bag?', src: 'deck-t' },
    { en: 'How much are these?', ar: 'بكم هذه؟', pct: 85, ex: 'How much are these shoes?', src: 'deck-t' },
    { en: 'I am looking for a jacket.', ar: 'أبحث عن جاكيت.', pct: 70, ex: 'I am looking for a jacket for the winter.', src: 'auth' },
    { en: 'What are you doing now?', ar: 'ماذا تفعل الآن؟', pct: 55, ex: 'What are you doing now? Are you busy?', src: 'deck' },
    { en: 'It is rainy.', ar: 'الجو ممطر.', pct: 40, ex: 'Take an umbrella, it is rainy.', src: 'deck' }
  ],
  errorNote: { en: 'Session 7 goes shopping: how much is this, how much are these, and the clothes you wear. It also revises the present continuous against the simple present. One thing now: I am shopping. Every week: I shop.', ar: 'الجلسة 7 عن التسوق: how much is this وhow much are these والملابس التي نلبسها، وتراجع المضارع المستمر مقابل البسيط. شيء الآن: I am shopping، وكل أسبوع: I shop.' },
  quiz: [
    { id: 'q1', q: '___ much is that hat?', o: ['How', 'What', 'Which', 'Who'], a: 0,
      why: { en: 'We ask How much is it? for a price.', ar: 'نسأل How much is it? عن السعر.' } },
    { id: 'q2', q: 'How much ___ these shoes?', o: ['are', 'is', 'do', 'be'], a: 0,
      why: { en: 'Shoes is plural, so How much are these shoes?', ar: 'shoes جمع، فالسؤال How much are these shoes?' } },
    { id: 'q3', q: 'Look! She ___ a new dress.', o: ['is buying', 'buys', 'buy', 'is buy'], a: 0,
      why: { en: 'Happening now: she is buying.', ar: 'يحدث الآن: she is buying.' } },
    { id: 'q4', q: 'I ___ shopping every Saturday.', o: ['go', 'am going', 'going', 'goes'], a: 0,
      why: { en: 'Every Saturday is a habit, so the simple present: I go.', ar: 'كل سبت عادة، فالمضارع البسيط: I go.' } }
  ],
  pass: 0.75,
  readingTitle: { en: 'Listen again: Carl and his father', ar: 'اسمع مرة أخرى: كارل ووالده' },
  dialogue: [
    { who: 'Carl and his father', text: 'Listen again to the call. Notice how the simple present (I am working very hard this semester) and the present continuous (right now I am watching a baseball game) live in the same short conversation.', audio: 'au-s6-media2.mp3' },
    { who: 'Yoko, Bill and Nathan', text: 'Listen again to the voicemails and hear the weather in three places.', audio: 'au-s6-media1.mp3' }
  ],
  marks: ['What are you doing', 'right now', 'is working', 'are playing', 'how much'],
  readQ: { q: 'What is Carl doing right now?', o: ['Watching a baseball game', 'Studying for his exams', 'Working very hard'], a: 0,
    why: { en: 'He says he is working hard this semester, but right now he is watching the Yankees and the Red Sox.', ar: 'يقول إنه يعمل بجد هذا الفصل، لكنه الآن يشاهد اليانكيز وريد سوكس.' } },
  videoQs: [
    { id: 'v1', q: 'How much ___ these shoes?', o: ['are', 'is', 'do', 'am'], a: 0,
      why: { en: 'Shoes is plural, so how much are these shoes?', ar: 'shoes جمع، فالسؤال how much are these shoes?' } },
    { id: 'v2', q: '___ bag here is twenty pounds.', o: ['This', 'These', 'Those', 'That'], a: 0,
      why: { en: 'Near you and one thing: this bag.', ar: 'قريب منك وشيء واحد: this bag.' } },
    { id: 'v3', q: 'In fast speech, "wanna" means ___.', o: ['want to', 'have to', 'going to', 'need to'], a: 0,
      why: { en: 'Wanna is want to in speech. Hafta is have to.', ar: 'wanna هي want to في الكلام، وhafta هي have to.' } }
  ],
  video: {
    title: { en: 'Watch before Session 7: clothes, prices and how much', ar: 'شاهد قبل الجلسة 7: الملابس والأسعار وhow much' },
    file: 'final-prep-s7.mp4',
    minutes: 3.35,
    covers: [
      { en: 'The ten things to buy, and the colour before the noun: a black belt, white socks', ar: 'الأشياء العشرة للشراء، واللون قبل الاسم: a black belt وwhite socks' },
      { en: 'How much is it and how much are they, with this, these, that and those', ar: 'how much is it وhow much are they مع this وthese وthat وthose' },
      { en: 'have to and wanna, and the five sentences to repeat aloud', ar: 'have to وwanna، والجمل الخمس التي تكررها بصوت عالٍ' }
    ]
  }
};
