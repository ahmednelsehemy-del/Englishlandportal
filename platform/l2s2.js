/* Level 2, Session 2. The content file for one session, fetched when a student opens it.
   Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l2s2';
window.SESSION_LEVEL = 2;
window.SESSION_N = 2;
/* English Land, Level 2, Session 2. Content module.
   src: "deck" = from Level2 - Session2.pptx, "deck-t" = transcribed from a picture in the deck,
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
    n: 2,
    title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' },
    unit: { en: 'Lesson 2: TV shows', ar: 'الدرس 2: برامج التلفاز' }
  },
  sessions: [
    { n: 1, title: { en: 'Free time: going out', ar: 'وقت الفراغ: الخروج' }, src: 'deck' },
    { n: 2, title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' }, src: 'deck' },
    { n: 3, title: { en: 'After class: what people usually do', ar: 'بعد الحصة: ماذا يفعل الناس عادة' }, src: 'deck' },
    { n: 4, title: { en: 'Session 4', ar: 'الجلسة 4' } },
    { n: 5, title: { en: 'Session 5', ar: 'الجلسة 5' } },
    { n: 6, title: { en: 'Session 6', ar: 'الجلسة 6' } },
    { n: 7, title: { en: 'Session 7', ar: 'الجلسة 7' } }
  ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. STUDY (the lecture) ---------- */
window.STUDY = [
  { id: 'pics1', type: 'pics', src: 'deck',
    title: { en: 'Eight kinds of TV show', ar: 'ثمانية أنواع من برامج التلفاز' },
    lead: { en: 'Look at the picture before you read the words. Which two shows do you watch?', ar: 'انظر إلى الصورة قبل أن تقرأ الكلمات. أي برنامجين تشاهدهما؟' },
    figs: [
      { img: 'img-s2-image15.jpg',
        cap: { en: 'The eight kinds of show: a cartoon, a soap opera, a talk show, a game show, a documentary, a reality show, a sitcom, and the news.', ar: 'الأنواع الثمانية: كرتون، مسلسل درامي، برنامج حواري، برنامج مسابقات، فيلم وثائقي، برنامج واقعي، مسلسل كوميدي، والنشرة.' } }
    ],
    note: { en: 'Picture from the deck, page 19.', ar: 'الصورة من العرض، صفحة 19.' } },

  { id: 'vocab', type: 'phrases', src: 'deck-t',
    title: { en: 'The eight kinds of show', ar: 'الأنواع الثمانية للبرامج' },
    lead: { en: 'A show you watch every day is different from a show you hardly ever watch. The example sentences are written for this session.', ar: 'البرنامج الذي تشاهده كل يوم مختلف عن برنامج نادراً ما تشاهده. الأمثلة مكتوبة لهذه الجلسة.' },
    items: [
      { en: 'a cartoon', ar: 'كرتون', ex: 'My little brother watches cartoons every morning.' },
      { en: 'a soap opera', ar: 'مسلسل درامي طويل', ex: 'My mother never misses her soap opera.' },
      { en: 'a talk show', ar: 'برنامج حواري', ex: 'I sometimes watch a talk show at night.' },
      { en: 'a game show', ar: 'برنامج مسابقات', ex: 'We usually watch a game show on Friday.' },
      { en: 'a documentary', ar: 'فيلم وثائقي', ex: 'I hardly ever watch documentaries. They are long.' },
      { en: 'a reality show', ar: 'برنامج واقعي', ex: 'She always watches a reality show after dinner.' },
      { en: 'a sitcom', ar: 'مسلسل كوميدي', ex: 'A sitcom is short and funny.' },
      { en: 'the news', ar: 'النشرة الإخبارية', ex: 'My father watches the news every evening.' }
    ] },

  { id: 'grammar', type: 'grammar', src: 'deck-t',
    title: { en: 'Grammar: present simple questions', ar: 'القواعد: أسئلة المضارع البسيط' },
    lead: { en: 'Put the question word first, then do or does, then the person, then the verb.', ar: 'ضع كلمة السؤال أولاً، ثم do أو does، ثم الشخص، ثم الفعل.' },
    rows: [
      { q: 'Who do you go with?', a: 'With my sister.' },
      { q: 'How often does he text you?', a: 'Every night.' },
      { q: 'When does she go?', a: 'On Fridays.' },
      { q: 'Where do they go?', a: 'To the sports club.' },
      { q: 'What do you do in it?', a: 'We watch films.' },
      { q: 'What does she play?', a: 'She plays tennis.' },
      { q: 'How often do you watch TV?', a: 'Every day.' }
    ],
    rules: [
      { en: 'Use do with I, you, we and they. Use does with he, she, it and one person.', ar: 'استخدم do مع I وyou وwe وthey، وdoes مع he وshe وit والشخص المفرد.' },
      { en: 'After does the verb has no -s: "does he text", not "does he texts".', ar: 'بعد does لا يأخذ الفعل حرف s: نقول does he text وليس does he texts.' },
      { en: 'The answer can be short: "Every night." "On Fridays."', ar: 'يمكن أن تكون الإجابة قصيرة: Every night. أو On Fridays.' }
    ],
    noteSrc: { en: 'Question frames from the deck, page 9. Answers written for this session.', ar: 'أطر الأسئلة من العرض صفحة 9، والإجابات مكتوبة لهذه الجلسة.' } },

  { id: 'freq', type: 'grammar', src: 'deck-t',
    title: { en: 'Grammar: how often?', ar: 'القواعد: كم مرة؟' },
    lead: { en: 'Five words answer the question "How often?". Read them from the top of the ladder to the bottom.', ar: 'خمس كلمات تجيب عن سؤال How often. اقرأها من أعلى السلم إلى أسفله.' },
    rows: [
      { q: 'always', a: '100%: every time. I always watch the news.' },
      { q: 'usually', a: 'about 80%: most times. I usually watch in the evening.' },
      { q: 'sometimes', a: 'about 30%: not every time. Sometimes I watch in the morning.' },
      { q: 'hardly ever', a: 'about 10%: almost never. I hardly ever watch in the afternoon.' },
      { q: 'never', a: '0%: not at any time. I never watch TV at work.' }
    ],
    rules: [
      { en: 'The word goes after the subject and before the main verb: "I always watch the news".', ar: 'تأتي الكلمة بعد الفاعل وقبل الفعل الرئيسي: I always watch the news.' },
      { en: 'Do not put always, hardly ever or never before the subject.', ar: 'لا تضع always أو hardly ever أو never قبل الفاعل.' },
      { en: '"Sometimes" can start the sentence: "Sometimes I watch the morning shows."', ar: 'يمكن أن تبدأ sometimes الجملة: Sometimes I watch the morning shows.' }
    ],
    noteSrc: { en: 'The five words are from the deck, page 17. The percentages and examples were written for this session.', ar: 'الكلمات الخمس من العرض صفحة 17، والنسب والأمثلة مكتوبة لهذه الجلسة.' } },

  { id: 'pics2', type: 'pics', src: 'deck',
    title: { en: 'Picture task: add the frequency word', ar: 'مهمة الصورة: أضف ظرف التكرار' },
    lead: { en: 'Eight sentences. In the live session you add always, usually, sometimes, hardly ever or never so that each sentence is true for you.', ar: 'ثماني جمل. في الحصة تضيف always أو usually أو sometimes أو hardly ever أو never حتى تكون كل جملة صحيحة بالنسبة لك.' },
    figs: [
      { img: 'img-s2-image14.png', cap: { en: 'The picture task from the deck, page 20. The box of common errors is on the same page.', ar: 'مهمة الصورة من العرض صفحة 20، ومربع الأخطاء الشائعة في نفس الصفحة.' } }
    ] },

  { id: 'class', type: 'class', src: 'deck',
    title: { en: 'In class: discuss with a partner', ar: 'في الحصة: ناقش مع زميلك' },
    lead: { en: 'You will do this in pairs in the live session. Read the questions now so you are ready.', ar: 'ستفعل هذا في أزواج في الحصة. اقرأ الأسئلة الآن لتكون مستعداً.' },
    ask: ['Do you relax in your free time? What do you do?', 'Do you go to the movies? How often do you go?', 'What was the last thing you watched on TV? Did you like it?'],
    tell: ['Tell the class about your partner. How often does your partner watch TV?', 'What does your partner never watch? Why?'] },

  {
    "id": "tvgame",
    "type": "game",
    "src": "deck",
    "title": {
      "en": "Game: the eight kinds of show, and how often",
      "ar": "لعبة: الأنواع التمانية للبرامج، وكم مرة"
    },
    "lead": {
      "en": "This session's deck could not be pulled, so this game is a rebuild from the session itself: the eight kinds of show its vocabulary card lists, and the five words of its how-often ladder.",
      "ar": "عرض الجلسة ما اتسحبش، فاللعبة دي مبنية من الجلسة نفسها: الأنواع التمانية اللي في كارت الكلمات، والكلمات الخمسة في سلم how often."
    },
    "rules": {
      "en": "Choose the answer, then check. One point for each right answer, and you can play again.",
      "ar": "اختار الإجابة، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."
    },
    "qs": [
      {
        "q": "Which one is a show where people answer questions and win prizes?",
        "o": [
          "a game show",
          "a soap opera",
          "a documentary",
          "the news"
        ],
        "a": 0,
        "why": {
          "en": "A game show is the quiz with prizes.",
          "ar": "game show هو برنامج المسابقات بالجوائز."
        }
      },
      {
        "q": "Which one tells the true story of a real subject?",
        "o": [
          "a sitcom",
          "a documentary",
          "a reality show",
          "a cartoon"
        ],
        "a": 1,
        "why": {
          "en": "A documentary is about real people and facts.",
          "ar": "documentary عن ناس وحقائق حقيقية."
        }
      },
      {
        "q": "Which one is a funny series with the same characters every week?",
        "o": [
          "a talk show",
          "the news",
          "a sitcom",
          "a soap opera"
        ],
        "a": 2,
        "why": {
          "en": "A sitcom is the short funny series.",
          "ar": "sitcom هو المسلسل الكوميدي القصير."
        }
      },
      {
        "q": "Which one is a story about the same families, week after week?",
        "o": [
          "a soap opera",
          "a game show",
          "a documentary",
          "a cartoon"
        ],
        "a": 0,
        "why": {
          "en": "A soap opera follows the same families.",
          "ar": "soap opera بتابع نفس العيلات."
        }
      },
      {
        "q": "Which one has a host who interviews guests?",
        "o": [
          "a sitcom",
          "a talk show",
          "a reality show",
          "a cartoon"
        ],
        "a": 1,
        "why": {
          "en": "A talk show is the host and the guests.",
          "ar": "talk show هو المذيع والضيوف."
        }
      },
      {
        "q": "Which one is drawn, not filmed with actors?",
        "o": [
          "a soap opera",
          "the news",
          "a cartoon",
          "a documentary"
        ],
        "a": 2,
        "why": {
          "en": "A cartoon is drawn.",
          "ar": "الكرتون مرسوم."
        }
      },
      {
        "q": "\"I ___ watch the news.\" It is every single day, without a miss.",
        "o": [
          "always",
          "usually",
          "sometimes",
          "never"
        ],
        "a": 0,
        "why": {
          "en": "Every time is always.",
          "ar": "كل مرة معناها always."
        }
      },
      {
        "q": "\"I ___ watch in the evening.\" Most times, about 80%.",
        "o": [
          "never",
          "usually",
          "hardly ever",
          "sometimes"
        ],
        "a": 1,
        "why": {
          "en": "About 80% is usually.",
          "ar": "حوالي 80% معناها usually."
        }
      },
      {
        "q": "\"___ I watch in the morning.\" About 30%, not every time.",
        "o": [
          "Always",
          "Never",
          "Sometimes",
          "Usually"
        ],
        "a": 2,
        "why": {
          "en": "About 30% is sometimes.",
          "ar": "حوالي 30% معناها sometimes."
        }
      },
      {
        "q": "\"I ___ watch in the afternoon.\" Almost never, about 10%.",
        "o": [
          "always",
          "usually",
          "hardly ever",
          "sometimes"
        ],
        "a": 2,
        "why": {
          "en": "About 10% is hardly ever.",
          "ar": "حوالي 10% معناها hardly ever."
        }
      },
      {
        "q": "Where does the frequency word go?",
        "o": [
          "Before the subject",
          "After the subject and before the main verb",
          "At the end of the sentence",
          "After the object only"
        ],
        "a": 1,
        "why": {
          "en": "I always watch the news: after I, before watch.",
          "ar": "I always watch the news: بعد I وقبل watch."
        }
      }
    ]
  },
  {
    "id": "tvpair",
    "type": "roleplay",
    "src": "deck",
    "title": {
      "en": "Role-play: how often do you watch?",
      "ar": "تمثيل: بتتفرج كم مرة؟"
    },
    "lead": {
      "en": "Rebuilt from this session, whose deck could not be pulled: the deck's pair work on the eight kinds of show and the how-often question, using the session's own questions.",
      "ar": "مبنية من الجلسة دي، لأن عرضها ما اتسحبش: شغل الأزواج في العرض عن الأنواع التمانية وسؤال how often، بأسئلة الجلسة نفسها."
    },
    "rules": {
      "en": "English only. Answer with a frequency word in every answer. Tick each step when you have done it, then swap roles.",
      "ar": "إنجليزي بس. جاوب بكلمة تكرار في كل إجابة. علّم على كل خطوة بعد ما تعملها، وبعدين اتبادلوا الأدوار."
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
        "brief": "Ask about TV.",
        "tasks": [
          "Ask: How often do you watch TV?",
          "Ask: Which kinds of show do you watch?",
          "Ask: How often do you watch the news?",
          "Ask: What do you never watch? Why?",
          "Ask: What did you watch last? Did you like it?"
        ],
        "phrases": [
          "How often do you ...?",
          "Which kinds of show ...?",
          "What do you never watch?"
        ]
      },
      {
        "role": "B: you answer",
        "brief": "Answer with always, usually, sometimes, hardly ever or never.",
        "tasks": [
          "Answer: I ... watch TV.",
          "Name two kinds of show you watch.",
          "Answer about the news with a frequency word.",
          "Answer what you never watch, and why.",
          "Answer about the last thing you watched.",
          "Then swap roles and ask A."
        ],
        "phrases": [
          "I usually ...",
          "I hardly ever ...",
          "I never ..."
        ]
      }
    ]
  },

  { id: 'home', type: 'home', src: 'deck',
    title: { en: 'Tasks at home', ar: 'مهام المنزل' },
    days: [
      { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
        { en: 'Grammar: every question in the grammar part again, and say why each answer is right.', ar: 'قواعد: كل سؤال في جزء القواعد تاني، وقول ليه كل إجابة صح.' },
        { en: "Grammar: say five true sentences about yourself with always, usually, sometimes and never, then check them in this session's grammar part.", ar: "قواعد: قول خمس جمل صح عن نفسك بـ always و usually و sometimes و never، وبعدين راجعهم في جزء القواعد بتاع الجلسة دي." }
      ] },
      { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
        { en: 'Words: every word in the words part, each one in a sentence about what you watch on TV.', ar: 'كلمات: كل كلمة في جزء الكلمات، وكل واحدة في جملة عن اللي بتتفرج عليه في التلفزيون.' },
        { en: 'Prepare a presentation about your favorite TV shows.', ar: 'حضّر عرضاً عن برامجك المفضلة.' },
        { en: 'Shadowing: listen again and speak with the recording.', ar: 'التظليل الصوتي: اسمع مرة أخرى وتحدث مع التسجيل.' }
      ] }
    ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
const fl = (id, ctx, q, acc, why, ar) => ({ id, kind: 'fill', ctx, q, acc, why, ar });
window.PRACTICE = {
  gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
  gBody: { en: "Grammar only: the frequency adverbs and where they sit, questions with do and does, the third person -s, and short answers.", ar: "قواعد بس: ظروف التكرار ومكانها، والأسئلة بـ do و does، والـ s بتاعة الشخص التالت، والإجابات القصيرة." },
  vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
  vBody: { en: "Words only: the TV shows from the recording, the news, the documentary, the soap opera and the game show, and the words for watching.", ar: "كلمات بس: برامج التلفاز من التسجيل، الأخبار والوثائقي والمسلسل وبرنامج المسابقات، وكلمات المشاهدة." },
  pass: 0.7, draw: 15,
  grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
  vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
  bank: [
    mc('v1', 'TV listings', 'Which show tells you what happened in the world today?', ['the news', 'a sitcom', 'a cartoon', 'a game show'], 0,
      'The news reports what happened. A sitcom is a funny story with the same people every week.', 'النشرة الإخبارية تنقل ما حدث. أما sitcom فهي قصة كوميدية بنفس الأشخاص كل أسبوع.'),
    mc('v2', 'Family evening', 'My mother never misses her ___. It is a long drama about one family.', ['soap opera', 'documentary', 'game show', 'talk show'], 0,
      'A soap opera is a long drama about the same family or group.', 'soap opera دراما طويلة عن نفس العائلة أو المجموعة.'),
    mc('v3', 'Saturday night', 'In a ___, people answer questions and can win money.', ['game show', 'cartoon', 'the news', 'sitcom'], 0,
      'A game show is a competition with questions and prizes.', 'game show مسابقة أسئلة وجوائز.'),
    mc('v4', 'Channel choice', 'A ___ shows real life: animals, history or a famous person.', ['documentary', 'sitcom', 'soap opera', 'cartoon'], 0,
      'A documentary shows real facts, not a story with actors.', 'documentary يعرض حقائق حقيقية وليس قصة بممثلين.'),
    mc('v5', 'After dinner', 'A ___ is short and funny, with the same family every week.', ['sitcom', 'documentary', 'talk show', 'the news'], 0,
      'Sitcom means situation comedy: short and funny.', 'Sitcom اختصار situation comedy، أي كوميديا قصيرة.'),
    mc('v6', 'Morning TV', 'My little sister watches ___ on Saturday morning.', ['cartoons', 'the news', 'documentaries', 'talk shows'], 0,
      'Cartoons are drawn shows for children.', 'cartoons برامج مرسومة للأطفال.'),
    mc('v7', 'On the sofa', 'A ___ has a host, a sofa and famous guests who talk.', ['talk show', 'game show', 'soap opera', 'cartoon'], 0,
      'A talk show is a conversation with a host and guests.', 'talk show حوار مع مقدم وضيوف.'),
    mc('v8', '', 'In a ___, real people live or compete together and cameras follow them.', ['reality show', 'documentary', 'sitcom', 'the news'], 0,
      'A reality show follows real people, not actors.', 'reality show يتابع أشخاصاً حقيقيين وليس ممثلين.'),
    mc('g1', 'Habits', 'I ___ watch TV in the morning. I am at work then.', ['never', 'always', 'usually', 'often'], 0,
      'You are at work, so it does not happen at any time: never.', 'أنت في العمل، فلا يحدث أبداً: never.'),
    mc('g2', 'Word order', 'Choose the correct sentence.', ['I always watch the news.', 'Always I watch the news.', 'I watch always the news.', 'I am always watch the news.'], 0,
      'The frequency word goes after the subject and before the main verb.', 'ظرف التكرار يأتي بعد الفاعل وقبل الفعل الرئيسي.'),
    mc('g3', 'Questions', '___ do you watch TV? "Every evening."', ['How often', 'How many', 'Who', 'Where'], 0,
      'The answer "Every evening" says how many times, so the question is How often.', 'الإجابة Every evening تحدد عدد المرات، فالسؤال How often.'),
    mc('g4', 'Questions', 'How often ___ your brother watch TV?', ['does', 'do', 'is', 'are'], 0,
      '"Your brother" is one person (he), so we use does.', '"Your brother" شخص واحد (he)، لذلك نستخدم does.'),
    mc('g5', 'Frequency', 'Which word is more often than sometimes?', ['usually', 'hardly ever', 'never', 'not at all'], 0,
      'usually is about 80 percent, sometimes about 30.', 'usually نحو 80 بالمئة، وsometimes نحو 30.'),
    mc('g6', 'Frequency', '"I ___ watch TV. Maybe two times a year."', ['hardly ever', 'always', 'usually', 'often'], 0,
      'Two times a year is almost never, so hardly ever.', 'مرتان في السنة تعني تقريباً أبداً، أي hardly ever.'),
    mc('g7', 'Position', 'Which sentence is correct?', ['Sometimes I watch the morning shows.', 'I watch sometimes the morning shows.', 'I sometimes am watch the morning shows.', 'Sometimes I am watch the morning shows.'], 0,
      'Sometimes can start the sentence, and the verb stays watch.', 'يمكن أن تبدأ sometimes الجملة، والفعل يبقى watch.'),
    mc('g8', 'Short answer', 'Do you watch the news? Choose the correct short answer.', ['Yes, I do.', 'Yes, I does.', 'Yes, I am.', 'Yes, I watch do.'], 0,
      'The question uses do, so the short answer uses do.', 'السؤال يستخدم do، فالإجابة القصيرة تستخدم do.'),
    mc('g9', 'Question words', '___ does she go to the club? "On Fridays."', ['When', 'Where', 'Who', 'What'], 0,
      'A day answer needs When.', 'الإجابة بيوم تحتاج إلى When.'),
    mc('g10', 'Question words', '___ do you go to the movies with? "With my cousins."', ['Who', 'Where', 'When', 'How often'], 0,
      'Who asks about a person. "With" stays at the end.', 'Who يسأل عن شخص، وwith تبقى في آخر السؤال.'),
    mc('g11', 'Negative', 'She ___ watch documentaries. She says they are boring.', ['doesn\'t', 'don\'t', 'isn\'t', 'not'], 0,
      'With she we use does not, short form doesn\'t, and the verb stays watch.', 'مع she نستخدم does not أي doesn\'t، والفعل يبقى watch.'),
    mc('g12', 'Third person', 'My father ___ the news every evening.', ['watches', 'watch', 'watching', 'is watch'], 0,
      'With he, she or it the verb takes -s: watches.', 'مع he وshe وit يأخذ الفعل حرف s: watches.'),
    fl('v9', 'Vocabulary', 'A funny show with the same family every week is a s___ .', ['sitcom'], 'Sitcom is short for situation comedy.', 'Sitcom اختصار situation comedy.'),
    fl('v10', 'Vocabulary', 'A show with real people and cameras, not actors, is a r___ show.', ['reality'], 'Reality show: real people, real situations.', 'reality show: أشخاص حقيقيون ومواقف حقيقية.'),
    fl('v11', 'Vocabulary', 'A long drama about one family is a s___ opera.', ['soap'], 'Soap opera.', 'soap opera.'),
    fl('v12', 'Vocabulary', 'A show about animals or history, with facts, is a d___ .', ['documentary'], 'Documentary shows real facts.', 'documentary يعرض حقائق حقيقية.'),
    mc('v13', 'Frequency in context', 'My sister ___ misses her soap opera. She watches it every single day.', ['never', 'hardly ever', 'sometimes', 'usually'], 0,
      'Every single day means she does not miss it at any time: never misses.', 'كل يوم تعني أنها لا تفوتها أبداً: never misses.'),
    mc('g13', 'Frequency ladder', 'Put the words from the most to the least often.', ['always, usually, sometimes, hardly ever, never', 'never, sometimes, usually, always, hardly ever', 'usually, always, hardly ever, sometimes, never', 'sometimes, always, never, usually, hardly ever'], 0,
      'The ladder goes always, usually, sometimes, hardly ever, never.', 'السلم: always ثم usually ثم sometimes ثم hardly ever ثم never.'),
    mc('g14', 'Question form', 'Which question is correct?', ['How often does he text you?', 'How often he texts you?', 'How often do he text you?', 'How often does he texts you?'], 0,
      'does + he + text, with no -s on the verb.', 'does ثم he ثم text، دون s على الفعل.'),
    mc('g15', 'Meaning', 'I hardly ever watch TV. This means…', ['I watch very little TV.', 'I watch TV every day.', 'I never watch TV.', 'I watch TV all evening.'], 0,
      'hardly ever means almost never, so very little.', 'hardly ever تعني تقريباً أبداً، أي قليلاً جداً.')
  ]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
  title: { en: 'Listening: Mandy and Eric', ar: 'الاستماع: ماندى وإريك' },
  lead: { en: 'Mandy and Eric are at home. Listen once for the five questions below, then listen again in class and choose the frequency words on the deck page.', ar: 'ماندى وإريك في البيت. اسمع مرة واحدة للأسئلة الخمسة، ثم اسمع مرة أخرى في الحصة واختر ظروف التكرار في صفحة العرض.' },
  src: { en: 'The recording and the five questions are from the deck, pages 14 and 15.', ar: 'التسجيل والأسئلة الخمسة من العرض، صفحتا 14 و15.' },
  people: { Clips: { en: 'Eight TV clips', ar: 'ثمانية مقاطع تلفازية' }, Mandy: { en: 'Mandy', ar: 'ماندى' }, Eric: { en: 'Eric', ar: 'إريك' } },
  points: [
    { id: 'p1',
      head: { en: 'Listen for the situation first', ar: 'اسمع الموقف أولاً' },
      body: { en: 'You do not need every word. First answer: who, where, what are they doing? The answers are on the deck page, so you can check yourself.', ar: 'لا تحتاج كل كلمة. أجب أولاً: من، وأين، وماذا يفعلون؟ الإجابات في صفحة العرض، فتحقق منها بنفسك.' },
      phrase: 'two people, at home, watching TV',
      careful: { label: { en: 'Word by word', ar: 'كلمة كلمة' }, audio: 'au-s2-media4.mp3' },
      natural: { label: { en: 'Real speech', ar: 'كلام طبيعي' }, audio: 'au-s2-media4.mp3' },
      where: { en: 'Listen to the whole conversation here, then read it in your book on page 18.', ar: 'اسمع المحادثة كلها هنا، ثم اقرأها في كتابك صفحة 18.' } },
    { id: 'p2',
      head: { en: 'Listen for how often', ar: 'اسمع كم مرة' },
      body: { en: 'The second time, listen for always, usually, sometimes, hardly ever and never. In class you choose the right word for each sentence on the deck page.', ar: 'في المرة الثانية اسمع always وusually وsometimes وhardly ever وnever. في الحصة تختار الكلمة الصحيحة لكل جملة في صفحة العرض.' },
      phrase: 'How often does Mandy watch TV?',
      careful: { label: { en: 'Word by word', ar: 'كلمة كلمة' }, audio: 'au-s2-media4.mp3' },
      natural: { label: { en: 'Real speech', ar: 'كلام طبيعي' }, audio: 'au-s2-media4.mp3' },
      where: { en: 'The answers to the frequency choices are checked in class, with your teacher and the recording.', ar: 'إجابات ظروف التكرار تُراجع في الحصة مع معلمك والتسجيل.' } }
  ],
  dlg: {
    audio: 'au-s2-media4.mp3',
    note: { en: 'Two speakers, Mandy and Eric, at home in the evening. The conversation is printed in your book, page 46.', ar: 'متحدثان، ماندى وإريك، في البيت مساءً. المحادثة مطبوعة في كتابك صفحة 46.' },
    lines: [
      { id: 'l01', start: 0, end: 6.32, who: 'Eric', text: 'This soup is delicious. What is in it? Mandy? Mandy?',
        tip: { en: 'Stress delicious, then call her name twice, a little louder the second time.', ar: 'شدّد على delicious، ثم نادِ اسمها مرتين، أعلى قليلاً في المرة الثانية.' } },
      { id: 'l02', start: 6.57, end: 9.01, who: 'Mandy', text: 'I am sorry. What?',
        tip: { en: 'She was not listening. Say it flat and a little surprised.', ar: 'لم تكن تسمع. قل الجملة بنبرة مسطحة وبعض الدهشة.' } },
      { id: 'l03', start: 9.26, end: 12.42, who: 'Eric', text: 'You know, sometimes I think you watch too much TV.',
        tip: { en: 'Stress too much. That is the complaint.', ar: 'شدّد على too much، فهي الشكوى.' } },
      { id: 'l04', start: 12.67, end: 15.51, who: 'Mandy', text: 'Oh, I hardly ever watch TV.',
        tip: { en: 'hardly ever is one block, with the stress on hardly.', ar: 'hardly ever كتلة واحدة، والنبرة على hardly.' } },
      { id: 'l05', start: 15.76, end: 17.48, who: 'Eric', text: 'Are you serious?',
        tip: { en: 'A question. Your voice goes up at the end.', ar: 'سؤال. ارفع صوتك في النهاية.' } },
      { id: 'l06', start: 17.73, end: 22.57, who: 'Mandy', text: 'Well, sometimes I watch the morning shows, and I usually watch the late movie.',
        tip: { en: 'sometimes and usually carry the rhythm; keep them clear.', ar: 'sometimes وusually تحملان الإيقاع، اجعلهما واضحتين.' } },
      { id: 'l07', start: 22.82, end: 28.7, who: 'Eric', text: 'And you always have dinner in front of the TV. I mean, you never talk to me.',
        tip: { en: 'always and never are the two strong words here.', ar: 'always وnever هما الكلمتان القويتان هنا.' } },
      { id: 'l08', start: 28.95, end: 33.51, who: 'Mandy', text: 'Yes, I do. I talk to you during the commercials.',
        tip: { en: 'A short answer, then the joke. Keep it light.', ar: 'إجابة قصيرة ثم الطرفة. اجعلها خفيفة.' } }
    ]
  },
  qs: [
    { id: 'q1', item: 'people',
      q: { en: 'How many people are they?', ar: 'كم عدد الأشخاص؟' },
      o: ['Two people', 'Three people', 'One person'], a: 0,
      why: { en: 'Two people speak: Mandy and Eric. The deck page says "2 people".', ar: 'شخصان يتحدثان: ماندى وإريك، وصفحة العرض تقول 2 people.' } },
    { id: 'q2', item: 'doing',
      q: { en: 'What are they doing?', ar: 'ماذا يفعلون؟' },
      o: ['Eating dinner and watching TV', 'Cooking in the kitchen', 'Getting ready for work'], a: 0,
      why: { en: 'They are eating dinner in front of the TV. The deck page says "Eating dinner and watching TV".', ar: 'يأكلان العشاء أمام التلفاز، وصفحة العرض تقول Eating dinner and watching TV.' } },
    { id: 'q3', item: 'where',
      q: { en: 'Where are they?', ar: 'أين هما؟' },
      o: ['At home', 'At a restaurant', 'At the cinema'], a: 0,
      why: { en: 'They are at home. The deck page says "At home".', ar: 'هما في البيت، وصفحة العرض تقول At home.' } },
    { id: 'q4', item: 'relation',
      q: { en: 'What is the relationship between them?', ar: 'ما العلاقة بينهما؟' },
      o: ['Married', 'Teacher and student', 'Two colleagues'], a: 0,
      why: { en: 'They are husband and wife. The deck page says "Married".', ar: 'هما زوجان، وصفحة العرض تقول Married.' } },
    { id: 'q5', item: 'frequency',
      q: { en: 'The conversation is about how often Mandy does something. What?', ar: 'المحادثة عن كم مرة تفعل ماندى شيئاً. ما هو؟' },
      o: ['Watching TV', 'Going to the cinema', 'Cooking dinner'], a: 0,
      why: { en: 'The whole conversation is about Mandy\'s TV habits, which is why the next page asks about always, usually and never.', ar: 'المحادثة كلها عن عادات ماندى في مشاهدة التلفاز، ولهذا تسأل الصفحة التالية عن always وusually وnever.' } }
  ]
};

/* ---------- 4. READING (written for this session) ---------- */
window.READING = {
  pass: 0.6,
  title: { en: 'One TV, three people', ar: 'تلفاز واحد وثلاثة أشخاص' },
  text: [
    'Hana and her father both like TV, but they never watch the same things. Hana hardly ever watches the news. "It is the same every day," she says. She usually watches sitcoms in the evening, and she always watches one documentary a week because she wants to study biology.',
    'Her father never misses the news. He watches it at nine every night, and then he usually watches a documentary or a talk show. He sometimes watches a game show with Hana\'s mother, but only when the questions are about history.',
    'Hana\'s mother works late, so she hardly ever watches TV during the week. On Friday she sometimes watches a soap opera with her sister on the phone. "We talk more than we watch," she says.',
    'The family has one television and three ideas, so they made a rule. Every person chooses one programme a week, and the other two watch it without complaining. Hana chose a documentary about elephants. Her father chose the news. Her mother chose her soap opera, and now Hana knows all the families in it.'
  ],
  qs: [
    { id: 'r1', q: 'Why does Hana hardly ever watch the news?', o: ['She thinks it is the same every day.', 'She has no time in the evening.', 'Her father watches it first.', 'She does not understand it.'], a: 0,
      why: { en: 'She says "It is the same every day", so she finds it boring.', ar: 'تقول It is the same every day، أي أنها تجده مملاً.' } },
    { id: 'r2', q: 'How often does Hana watch a documentary?', o: ['Once a week', 'Every night', 'Once a month', 'Never'], a: 0,
      why: { en: 'She always watches one documentary a week, because she wants to study biology.', ar: 'تشاهد فيلماً وثائقياً واحداً كل أسبوع، لأنها تريد دراسة الأحياء.' } },
    { id: 'r3', q: 'When does Hana\'s father watch the news?', o: ['At nine every night', 'In the morning', 'Only on Friday', 'After the soap opera'], a: 0,
      why: { en: 'He never misses it and watches at nine every night.', ar: 'لا يفوتها أبداً ويشاهدها التاسعة كل ليلة.' } },
    { id: 'r4', q: 'Why does the mother hardly ever watch TV during the week?', o: ['She works late.', 'She has no television.', 'She does not like TV.', 'She watches on her phone.'], a: 0,
      why: { en: 'The text says she works late, so she hardly ever watches during the week.', ar: 'النص يقول إنها تعمل حتى وقت متأخر، لذلك نادراً ما تشاهد في أيام الأسبوع.' } },
    { id: 'r5', q: 'What is the family rule?', o: ['Each person chooses one programme a week.', 'Nobody watches TV on Friday.', 'They buy a second television.', 'They only watch documentaries.'], a: 0,
      why: { en: 'Every person chooses one programme a week and the others watch it without complaining.', ar: 'كل شخص يختار برنامجاً واحداً في الأسبوع ويشاهده الآخرون دون شكوى.' } },
    { id: 'r6', q: 'What does the last sentence tell us?', o: ['The rule helped them share their interests.', 'Hana still hates soap operas.', 'The mother stopped watching TV.', 'The father bought a new TV.'], a: 0,
      why: { en: 'Hana now knows the families in the soap opera, so the rule brought them closer to each other\'s programmes.', ar: 'صارت هناء تعرف عائلات المسلسل، أي أن القاعدة قربتهم من برامج بعضهم.' } }
  ],
  personal: {
    q: { en: 'Think about the TV in your home. Who chooses the programme? Write 3 or 4 sentences with always, usually, sometimes, hardly ever or never.', ar: 'فكّر في التلفاز في بيتك. من يختار البرنامج؟ اكتب 3 أو 4 جمل باستخدام always أو usually أو sometimes أو hardly ever أو never.' },
    minWords: 25,
    model: 'In my home my father usually chooses the programme. He always watches the news at nine. I hardly ever watch the news, but I sometimes watch a game show with him. My mother never watches TV in the morning.'
  }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
  sentences: 8, minWords: 60, needPhrases: 3,
  prompt: { en: 'Write a paragraph of eight sentences about TV in your home.', ar: 'اكتب فقرة من ثماني جمل عن التلفاز في بيتك.' },
  help: [
    { en: 'Say which shows you watch and which shows you never watch.', ar: 'قل أي البرامج تشاهد وأيها لا تشاهد أبداً.' },
    { en: 'Use at least three frequency words: always, usually, sometimes, hardly ever, never.', ar: 'استخدم ثلاثة ظروف تكرار على الأقل: always وusually وsometimes وhardly ever وnever.' },
    { en: 'Finish with one sentence about who chooses the programme in your home.', ar: 'اختم بجملة عن من يختار البرنامج في بيتك.' }
  ],
  starters: ['In my home we …', 'I always watch …', 'I hardly ever watch …', 'My father usually …', 'On Friday we …'],
  phrases: ['always', 'usually', 'sometimes', 'hardly ever', 'never', 'every day', 'every evening', 'once a week', 'twice a week', 'on Friday', 'the news', 'a sitcom', 'a soap opera', 'a documentary', 'a game show', 'a talk show', 'a reality show', 'a cartoon'],
  model: [
    'In my home we have one television in the living room.',
    'My father always watches the news at nine o\'clock.',
    'He never watches soap operas because he says they are too long.',
    'My mother usually watches a soap opera in the afternoon.',
    'I sometimes watch a game show with my father after dinner.',
    'I hardly ever watch documentaries. They are interesting but very long.',
    'My little brother always watches cartoons on Friday morning.',
    'On Friday evening my mother chooses the programme, so we watch her soap opera together.'
  ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
  minSeconds: 20, fastSeconds: 5,
  qs: [
    { id: 's1', q: 'What do you watch on TV? Say three kinds of show and how often you watch each one.',
      use: ['I sometimes watch …', 'I never watch …', 'I hardly ever watch …'] },
    { id: 's2', q: 'What was the last thing you watched on TV? Did you like it?',
      use: ['The last thing I watched was …', 'I liked it because …', 'I did not like it because …'] },
    { id: 's3', q: 'Do you relax in your free time? What do you do?',
      use: ['In my free time I usually …', 'I sometimes …'] },
    { id: 's4', q: 'Do you go to the movies? How often do you go?',
      use: ['I go to the movies once a month.', 'I hardly ever go because …'] },
    { id: 's5', q: 'Who chooses the programme on your TV at home?',
      use: ['My father usually chooses …', 'We take turns.'] },
    { id: 's6', q: 'Which show do you never watch? Why?',
      use: ['I never watch … because …', 'I think it is …'] }
  ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
  minTakes: 1,
  audio: 'au-s2-media4.mp3',
  lines: [
    { id: 's01', slow: 'l2s2-s01-slow.wav', who: 'Eric', text: 'This soup is delicious.',
      tip: { en: 'Stress delicious and stop cleanly.', ar: 'شدّد على delicious وتوقف بوضوح.' } },
    { id: 's02', slow: 'l2s2-s02-slow.wav', start: 9.95, end: 12.42, who: 'Eric', text: 'You watch too much TV.',
      tip: { en: 'Stress too much.', ar: 'شدّد على too much.' } },
    { id: 's03', slow: 'l2s2-s03-slow.wav', start: 13.76, end: 15.51, who: 'Mandy', text: 'I hardly ever watch TV.',
      tip: { en: 'hardly ever as one block.', ar: 'hardly ever كتلة واحدة.' } },
    { id: 's04', slow: 'l2s2-s04-slow.wav', who: 'Eric', text: 'Are you serious?',
      tip: { en: 'A question, voice up at the end.', ar: 'سؤال، ارفع صوتك في النهاية.' } },
    { id: 's05', slow: 'l2s2-s05-slow.wav', who: 'Mandy', text: 'Sometimes I watch the morning shows.',
      tip: { en: 'sometimes first, then the shows.', ar: 'sometimes أولاً ثم البرامج.' } },
    { id: 's06', slow: 'l2s2-s06-slow.wav', start: 20.54, end: 22.57, who: 'Mandy', text: 'I usually watch the late movie.',
      tip: { en: 'usually clear, then late movie.', ar: 'usually واضحة ثم late movie.' } },
    { id: 's07', slow: 'l2s2-s07-slow.wav', start: 27.07, end: 28.7, who: 'Eric', text: 'You never talk to me.',
      tip: { en: 'Stress never.', ar: 'شدّد على never.' } },
    { id: 's08', slow: 'l2s2-s08-slow.wav', start: 29.13, end: 33.51, who: 'Mandy', text: 'I talk to you during the commercials.',
      tip: { en: 'Light and quick, like the joke it is.', ar: 'خفيفة وسريعة، فهي طرفة.' } }
  ],
  src: { en: 'Lines from the same recording you heard in Listening, page 46. A single line is spoken by the device voice because the recording has no pauses between the two speakers.', ar: 'سطور من نفس التسجيل الذي سمعته في الاستماع، صفحة 46. السطر الواحد يُقرأ بصوت الجهاز لأن التسجيل لا يتخلله وقفات بين المتحدثين.' }
};

/* ---------- 8. PREPARATION FOR SESSION 3 ---------- */
window.PREP = {
  next: 3,
  vocab: [
    { en: 'always', ar: 'دائماً', pct: 100, ex: 'I always watch the news at nine.', src: 'deck-t' },
    { en: 'usually', ar: 'عادةً', pct: 82, ex: 'I usually watch in the evening.', src: 'deck-t' },
    { en: 'sometimes', ar: 'أحياناً', pct: 35, ex: 'Sometimes I watch the morning shows.', src: 'deck-t' },
    { en: 'hardly ever', ar: 'نادراً جداً', pct: 10, ex: 'I hardly ever watch documentaries.', src: 'deck-t' },
    { en: 'never', ar: 'أبداً', pct: 0, ex: 'I never watch TV at work.', src: 'deck-t' }
  ],
  errorNote: { en: 'Do not put always, hardly ever or never before the subject. Say "I always watch the news", not "Always I watch the news".', ar: 'لا تضع always أو hardly ever أو never قبل الفاعل. قل I always watch the news وليس Always I watch the news.' },
  quiz: [
    { id: 'q1', q: 'Which word means "not at any time"?', o: ['always', 'never', 'sometimes', 'usually'], a: 1,
      why: { en: 'Never is 0 percent: it does not happen at any time.', ar: 'never تعني صفر بالمئة: لا تحدث أبداً.' } },
    { id: 'q2', q: '"I ___ watch TV. Maybe two times a year." Which word fits best?', o: ['always', 'usually', 'hardly ever', 'sometimes'], a: 2,
      why: { en: 'Two times a year is almost never, so hardly ever.', ar: 'مرتان في السنة تعني تقريباً أبداً، أي hardly ever.' } },
    { id: 'q3', q: 'Which sentence is correct?', o: ['Always I watch the news.', 'I always watch the news.', 'I watch always the news.', 'I am always watch the news.'], a: 1,
      why: { en: 'The frequency word goes after the subject and before the main verb.', ar: 'ظرف التكرار يأتي بعد الفاعل وقبل الفعل الرئيسي.' } },
    { id: 'q4', q: 'Put the words from the most to the least often.', o: ['sometimes, usually, always, never, hardly ever', 'always, usually, sometimes, hardly ever, never', 'never, hardly ever, sometimes, usually, always', 'usually, always, never, sometimes, hardly ever'], a: 1,
      why: { en: 'The ladder: always, usually, sometimes, hardly ever, never.', ar: 'السلم: always ثم usually ثم sometimes ثم hardly ever ثم never.' } }
  ],
  pass: 0.75,
  readingTitle: { en: 'Listen again: Mandy and Eric', ar: 'اسمع مرة أخرى: ماندى وإريك' },
  dialogue: [
    { who: 'Mandy and Eric', text: 'Listen again to the conversation from this session before the next class. You do not need to read every word. Listen for the frequency words: always, usually, sometimes, hardly ever and never.', audio: 'au-s2-media4.mp3' }
  ],
  marks: ['always', 'usually', 'sometimes', 'hardly ever', 'never'],
  readQ: { q: 'In the conversation, which word tells you something does not happen at any time?', o: ['always', 'never', 'sometimes', 'usually'], a: 1,
    why: { en: 'Never means 0 percent, so it does not happen at any time.', ar: 'never تعني صفر بالمئة، أي لا تحدث أبداً.' } },
  videoQs: [
    { id: 'v1', q: 'Where does the frequency word go in the sentence?', o: ['Before the main verb, after the subject', 'At the end of the sentence', 'Before the subject', 'Nowhere, it is optional'], a: 0,
      why: { en: 'I always watch the news. The word sits before the verb, after the subject.', ar: 'I always watch the news. الكلمة تأتي قبل الفعل وبعد الفاعل.' } },
    { id: 'v2', q: 'Which word is more often: usually or sometimes?', o: ['usually', 'sometimes', 'They are the same', 'It depends on the verb'], a: 0,
      why: { en: 'usually is about 80 percent, sometimes about 30.', ar: 'usually نحو 80 بالمئة، وsometimes نحو 30.' } },
    { id: 'v3', q: 'Which question asks about frequency?', o: ['Do you watch TV?', 'How often do you watch TV?', 'Where do you watch TV?', 'Who watches TV?'], a: 1,
      why: { en: 'How often asks about frequency. "Do you watch TV?" only asks yes or no.', ar: 'How often تسأل عن التكرار، أما Do you watch TV? فإجابتها نعم أو لا.' } }
  ],
  video: {
    title: { en: 'Watch again: frequency adverbs', ar: 'شاهد مرة أخرى: ظروف التكرار' },
    file: 'final-prep-s2.mp4',
    minutes: 2.7,
    covers: [
      { en: 'The five words from always to never on one scale', ar: 'الكلمات الخمس من always إلى never على مقياس واحد' },
      { en: 'Where the word goes in the sentence, and how to ask with How often', ar: 'مكان الكلمة في الجملة، وكيف تسأل بـ How often' },
      { en: 'Four things to do before the next lecture', ar: 'أربع أشياء تعملها قبل المحاضرة القادمة' }
    ]
  }
};

/* ---------- 10. GAME: How often? ----------
   A solo game inside the grammar part. No timer, no coins, no streak: eight rounds,
   a running score, and the student's own best. The adverbs and the TV words are this
   session's own, so the game teaches nothing new. */
window.GAME_HO = {
  title: { en: 'How often?', ar: 'كم مرة؟' },
  tagline: { en: 'Solo game: read the sentence, read the bar, pick the adverb. No timer.', ar: 'لعبة فردية: اقرأ الجملة والشريط ثم اختر الظرف. بدون مؤقت.' },
  lead: { en: 'Eight rounds on the frequency adverbs from this session. The bar shows how often something happens: tap the adverb that matches it. Your score runs as you play, and your best stays on this page.', ar: 'ثماني جولات على ظروف التكرار في هذه الجلسة. الشريط يبيّن كم مرة يحدث الشيء: اضغط الظرف المطابق. النقاط تزيد أثناء اللعب، وأفضل نتيجة تبقى في هذه الصفحة.' },
  rounds: [
    { id: 'ho1', cue: 'Nadia watches the news every evening, seven days a week.', bar: 100,
      o: ['always', 'usually', 'often', 'sometimes'], a: 0,
      why: { en: 'Seven days a week is every day, so always.', ar: 'سبعة أيام في الأسبوع أي كل يوم: always.' } },
    { id: 'ho2', cue: 'Omar watches cartoons six days out of seven.', bar: 90,
      o: ['usually', 'sometimes', 'hardly ever', 'never'], a: 0,
      why: { en: 'Almost every day, but not every day: usually.', ar: 'تقريباً كل يوم، لكن ليس كل يوم: usually.' } },
    { id: 'ho3', cue: 'Dina watches a documentary four or five times a week.', bar: 70,
      o: ['often', 'never', 'hardly ever', 'always'], a: 0,
      why: { en: 'More than half of the days: often.', ar: 'أكثر من نصف الأيام: often.' } },
    { id: 'ho4', cue: 'Karim watches a film once or twice a week.', bar: 40,
      o: ['sometimes', 'always', 'usually', 'never'], a: 0,
      why: { en: 'Once or twice a week is sometimes.', ar: 'مرة أو مرتين في الأسبوع: sometimes.' } },
    { id: 'ho5', cue: 'My father watches soap operas maybe once a year.', bar: 10,
      o: ['hardly ever', 'often', 'always', 'sometimes'], a: 0,
      why: { en: 'Almost never, so hardly ever.', ar: 'تقريباً لا يحدث: hardly ever.' } },
    { id: 'ho6', cue: 'Sara does not watch TV at all. She has no television.', bar: 0,
      o: ['never', 'hardly ever', 'sometimes', 'usually'], a: 0,
      why: { en: 'Not at any time: never.', ar: 'لا يحدث إطلاقاً: never.' } },
    { id: 'ho7', cue: 'Which sentence puts the adverb in the right place?', bar: null,
      o: ['She usually watches the news at nine.', 'She watches usually the news at nine.', 'She usually watch the news at nine.', 'She is usually watches the news at nine.'], a: 0,
      why: { en: 'The frequency adverb goes after the subject and before the main verb: she usually watches.', ar: 'ظرف التكرار بعد الفاعل وقبل الفعل الرئيسي: she usually watches.' } },
    { id: 'ho8', cue: '___ do you watch TV? — Every evening.', bar: null,
      o: ['How often', 'How many', 'How long', 'How much'], a: 0,
      why: { en: 'How often asks about frequency, and every evening answers it.', ar: 'How often تسأل عن التكرار، وevery evening هي الجواب.' } }
  ]
};
