/* Level 4, Session 6. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l4s6';
window.SESSION_LEVEL = 4;
window.SESSION_N = 6;
/* English Land, Level 4, Session 6. Unit 3: Health. Lesson C: Really? How come? Conversation
   strategies: encouraging people to talk, and showing surprise. Pages 26 to 32.
   src: "deck" = from Session6-lvl4.pptx, "deck-t" = transcribed from a picture in the deck,
        "audio" = from the deck's own recording, "auth" = written for this session. */
window.COURSE = {
  student: { name: 'Omar' },
  cefr: ['A1', 'A2', 'B1', 'B2'],
  bands: [
    { band: 'A1', levels: [1, 2, 3, 4], now: 4 },
    { band: 'A2', levels: [5, 6, 7, 8] },
    { band: 'B1', levels: [9, 10, 11, 12], sixMonth: true },
    { band: 'B2', levels: [13, 14, 15, 16], goal: true }
  ],
  levelNow: 4,
  session: {
    n: 6,
    title: { en: 'Really? How come? Keeping a conversation going', ar: 'بجد؟ إزاي كده؟ إزاي تخلي الكلام ماشي' },
    unit: { en: 'Unit 3: Health — Lesson C: conversation strategies', ar: 'الوحدة 3: الصحة — الدرس C: استراتيجيات المحادثة' }
  },
  sessions: [
    { n: 1, title: { en: 'Making friends: getting to know you', ar: 'نتعرف على بعض' }, src: 'deck' },
    { n: 2, title: { en: 'Starting a conversation', ar: 'إزاي تبدأ كلام' }, src: 'deck' },
    { n: 3, title: { en: 'Compliments, and saying no nicely', ar: 'المجاملة، والرفض بلطف' }, src: 'deck' },
    { n: 5, title: { en: 'Healthy living, and unhealthy habits', ar: 'حياة صحية، وعادات مش صحية' }, src: 'deck' },
    { n: 6, title: { en: 'Really? How come? Keeping a conversation going', ar: 'بجد؟ إزاي كده؟ إزاي تخلي الكلام ماشي' }, src: 'deck' }
  ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
  { id: 'warm', type: 'class', src: 'deck',
    title: { en: 'Warm-up: why do people get tired?', ar: 'التحضير: الناس بتتعب ليه؟' },
    lead: { en: 'The deck opens Lesson C with one question of its own: why do people get tired? It asks you to brainstorm ideas and make a list, and it gives one example: "People often feel tired when they have a cold." Make your list first, then listen to two people in the recording that follows and find out which reason is Stan\'s.', ar: 'العرض بيفتح الدرس C بسؤال من عنده: الناس بتتعب ليه؟ وبيطلب منك تجمع أفكار وتعمل ليستة، وبيقول مثال: People often feel tired when they have a cold. اعمل ليستتك الأول، وبعدها اسمع الاتنين اللي في التسجيل اللي جاي وتعرف سبب ستان.' },
    ask: ['Why do people get tired? Give three different reasons.', 'Are you tired today? If so, why?', 'What time did you go to bed last night, and what time did you get up?', 'Do you ever feel sleepy after lunch? What do you do about it?'],
    tell: ['Say your list to the class and find the reason that most people in the room share.', 'Then say one thing you do when you feel tired, and one thing you do when you cannot sleep.'] },

  { id: 'clip1', type: 'clip', src: 'audio',
    title: { en: 'The recording: why is Stan tired?', ar: 'التسجيل: ستان تعبان ليه؟' },
    lead: { en: 'The book\'s own recording, page 26. Yuki does two things to keep Stan talking: she comments on what he says, and she asks a follow-up question. Listen for the comments (Really? How come? You\'re kidding! Wow. Gosh.) and for the questions (So, what time do you go to bed?). And listen for the answer to the deck\'s question: why is Stan tired?', ar: 'تسجيل الكتاب نفسه صفحة 26. يوكي بتعمل حاجتين عشان تخلي ستان يكمل كلام: بتعلّق على اللي بيقوله، وبتسأل سؤال تابع. اسمع التعليقات (Really? How come? You\'re kidding! Wow. Gosh.) والأسئلة (So, what time do you go to bed?). واسمع إجابة سؤال العرض: ستان تعبان ليه؟' },
    audio: 'l4s6-a1.mp3',
    lines: [
      { en: 'I\'m so tired.', ar: 'أنا تعبان قوي.' },
      { en: 'Really? How come?', ar: 'بجد؟ إزاي كده؟' },
      { en: 'Well, I\'m working two jobs this semester, so I\'m getting up at, like, 5:30 to study.', ar: 'أصل أنا شغال شغلانتين الترم ده، فبصحى حوالي 5:30 أذاكر.' },
      { en: 'You\'re kidding! Two jobs? Wow.', ar: 'بتهزر! شغلانتين؟ واو.' },
      { en: 'Yeah. Just for a couple of months. I\'m working in a supermarket after class, and then I have my regular job at the restaurant till 11:00.', ar: 'أيوه. بس لكام شهر. بشتغل في سوبرماركت بعد الحصة، وبعدها شغلي العادي في المطعم لحد 11.' },
      { en: 'Oh, that\'s late. So, what time do you go to bed?', ar: 'أوه، ده متأخر. فبتنام الساعة كام؟' },
      { en: 'About 1:00 . . . 1:30.', ar: 'حوالي 1:00... 1:30.' },
      { en: 'Gosh. So you\'re only getting about four hours\' sleep? That\'s not much.', ar: 'يا إلهي. يعني بتاخد حوالي أربع ساعات نوم بس؟ ده مش كتير.' }
    ] },

  { id: 'notice', type: 'pics', src: 'deck-t',
    title: { en: 'Notice: how Yuki keeps Stan talking', ar: 'خد بالك: يوكي بتخلي ستان يكمل إزاي' },
    lead: { en: 'The deck\'s own Notice strip, page 26. Two moves, and you can hear both in the recording. First, comment on what the other person says. Second, ask a follow-up question about it. Find the two comments and the two questions Yuki uses with Stan.', ar: 'شريط Notice بتاع العرض نفسه، صفحة 26. حركتين، وتقدر تسمع الاتنين في التسجيل. الأول: علّق على اللي بيقوله التاني. التاني: اسأل سؤال تابع عنه. لاقي التعليقين والسؤالين اللي يوكي استخدمتهم مع ستان.' },
    figs: [
      { img: 'img-l4s6-notice.png',
        cap: { en: 'From the deck, page 26: Notice how Yuki encourages Stan to continue talking. She comments on what Stan says and asks follow-up questions. Find examples in the conversation. In the blue panel, the deck\'s example pair: "I\'m so tired." / "Really? How come?"', ar: 'من العرض صفحة 26: خد بالك يوكي بتشجع ستان يكمل كلام إزاي. بتعلّق على اللي بيقوله وبتسأل أسئلة تابع. لاقي أمثلة في المحادثة. وفي المربع الأزرق المثال بتاع العرض: I\'m so tired. / Really? How come?' } }
    ],
    note: { en: 'Picture from the deck.', ar: 'الصورة من العرض.' } }

  ,{ id: 'match', type: 'grammar', src: 'deck-t',
    title: { en: 'Match the sentence with the reply', ar: 'وصّل الجملة بالرد' },
    lead: { en: 'The deck\'s own exercise, page 26: match each sentence about sleep with an appropriate reply, then practice with a partner. Every good reply does the same two things: it comments on what the speaker said, and it asks a follow-up question. Read the reply, find the comment and the question in it.', ar: 'تمرين العرض نفسه صفحة 26: وصّل كل جملة عن النوم بالرد المناسب، وبعدها اتدربوا مع بعض. كل رد كويس بيعمل نفس الحاجتين: بيعلّق على كلام المتكلم، وبيعمل سؤال تابع. اقرأ الرد ولاقي فيه التعليق والسؤال.' },
    rows: [
      { q: 'I often stay up until 2:00 or 3:00 a.m.',
        a: { en: 'Really? What do you do all night? (comment: Really? — question: What do you do all night?)', ar: 'Really? What do you do all night? (تعليق: Really? — سؤال: What do you do all night?)' } },
      { q: 'I love sleeping late on weekends.',
        a: { en: 'Me too. What time do you get up on Sundays? (comment: Me too. — question: What time do you get up?)', ar: 'Me too. What time do you get up on Sundays? (تعليق: Me too. — سؤال: What time do you get up?)' } },
      { q: 'I often take a nap during my lunch break.',
        a: { en: 'At work? How long do you sleep? (comment: At work? — question: How long do you sleep?)', ar: 'At work? How long do you sleep? (تعليق: At work? — سؤال: How long do you sleep?)' } },
      { q: 'I only sleep about five hours a night.',
        a: { en: 'That\'s not much. Do you get tired during the day? (comment: That\'s not much. — question: Do you get tired during the day?)', ar: 'That\'s not much. Do you get tired during the day? (تعليق: That\'s not much. — سؤال: Do you get tired during the day?)' } },
      { q: 'I sometimes fall asleep in lectures.',
        a: { en: 'You do? Does the professor notice? (comment: You do? — question: Does the professor notice?)', ar: 'You do? Does the professor notice? (تعليق: You do? — سؤال: Does the professor notice?)' } },
      { q: 'I usually go to bed early during the week.',
        a: { en: 'That\'s good. Do you wake up early, too? (comment: That\'s good. — question: Do you wake up early, too?)', ar: 'That\'s good. Do you wake up early, too? (تعليق: That\'s good. — سؤال: Do you wake up early, too?)' } }
    ],
    rules: [
      { en: 'A comment can be one word: Really? Wow. Gosh. Me too. At work?', ar: 'التعليق ممكن يكون كلمة واحدة: Really? Wow. Gosh. Me too. At work?' },
      { en: 'The follow-up question asks about what the person just said, not about a new topic.', ar: 'السؤال التابع بيسأل عن اللي قاله الشخص حالاً، مش عن موضوع جديد.' },
      { en: 'The deck\'s pair-work example: A I usually stay up until about 11:00, 11:30 during the week. B Really? That\'s not too late. Do you stay up late on weekends?', ar: 'مثال العمل الثنائي في العرض: A I usually stay up until about 11:00, 11:30 during the week. B Really? That\'s not too late. Do you stay up late on weekends?' }
    ],
    noteSrc: { en: 'The six sentences and the six replies are the deck\'s own, page 26. The comments in brackets are written for this session.', ar: 'الست جمل والست ردود من العرض نفسه صفحة 26. والتعليقات بين الأقواس مكتوبة للجلسة دي.' } },

  { id: 'surprise', type: 'phrases', src: 'deck',
    title: { en: 'Showing surprise: the expressions', ar: 'إظهار المفاجأة: التعبيرات' },
    lead: { en: 'The deck\'s page 27, Strategy plus: showing surprise in informal conversations. These are the expressions on its page. The deck has a recording for this exercise (1.29) and it is not in the session file, so say each one out loud yourself, then use them in the six lines of the exercise that follows this card.', ar: 'صفحة 27 في العرض، Strategy plus: إظهار المفاجأة في الكلام العادي. دي التعبيرات اللي على صفحته. العرض فيه تسجيل للتمرين ده (1.29) وهو مش في ملف الجلسة، فقول كل واحد بصوت عالي بنفسك، وبعدها استخدمهم في الست سطور بتوع التمرين اللي بعد الكارت ده.' },
    items: [
      { en: 'Oh!', ar: 'أوه!', ex: 'Oh! You are working two jobs?' },
      { en: 'Gosh!', ar: 'يا إلهي!', ex: 'Gosh! Four hours of sleep?' },
      { en: 'Really?', ar: 'بجد؟', ex: 'Really? How come?' },
      { en: 'Oh, my gosh!', ar: 'يا إلهي!', ex: 'Oh, my gosh! That is a lot.' },
      { en: 'Wow!', ar: 'واو!', ex: 'Wow! Two jobs?' },
      { en: 'You\'re kidding!', ar: 'بتهزر!', ex: 'You\'re kidding! Two jobs?' },
      { en: 'Oh, wow!', ar: 'أوه، واو!', ex: 'Oh, wow! Every single night?' },
      { en: 'Are you serious?', ar: 'إنت بتتكلم بجد؟', ex: 'Are you serious? Only four hours?' },
      { en: 'No way!', ar: 'مستحيل!', ex: 'No way! That is not healthy.' },
      { en: 'No!', ar: 'لأ!', ex: 'No! Every night?' }
    ],
    noteSrc: { en: 'The expressions are the deck\'s own list, page 27. In formal conversations the deck says to use only Oh or Really?. The deck\'s In conversation box: Oh and Really are in the top 50 words, and Wow and Gosh are in the top 500. The example lines are written for this session.', ar: 'التعبيرات من ليستة العرض صفحة 27. وفي الكلام الرسمي العرض بيقول استخدم Oh أو Really? بس. ومربع In conversation في العرض: Oh و Really من أكتر 50 كلمة، و Wow و Gosh من أكتر 500. والأمثلة مكتوبة للجلسة دي.' } },

  { id: 'stress', type: 'pics', src: 'deck-t',
    title: { en: 'Coping with stress: four pictures', ar: 'التعامل مع الضغط: أربع صور' },
    lead: { en: 'The deck\'s page 31, Listening: Coping with stress. Four people, four ways of dealing with stress. The book has two recordings for this page (1.31 and 1.32) and neither is in the session file, so work from the pictures: say what each person is doing, guess one more thing they might do when they feel stressed, then answer for yourself.', ar: 'صفحة 31 في العرض، Listening: Coping with stress. أربعة أشخاص وأربع طرق للتعامل مع الضغط. الكتاب فيه تسجيلين للصفحة دي (1.31 و 1.32) ومفيش واحد منهم في ملف الجلسة، فاشتغل من الصور: قول كل واحد بيعمل إيه، وخمّن حاجة تانية ممكن يعملها لما يحس بضغط، وبعدها جاوب عن نفسك.' },
    figs: [
      { img: 'img-l4s6-stress1.png', cap: { en: 'Picture 1, from the deck: a woman painting at an easel outdoors. What is she doing, and why does that help with stress?', ar: 'صورة 1 من العرض: ست بترسم على ستاند بره. بتعمل إيه، وليه ده بيساعد مع الضغط؟' } },
      { img: 'img-l4s6-stress2.png', cap: { en: 'Picture 2, from the deck: a woman on an exercise bike. She is moving fast. What is the other thing she might do when she is stressed?', ar: 'صورة 2 من العرض: ست على دراجة تمرين. بتتحرك بسرعة. إيه الحاجة التانية اللي ممكن تعملها لما تكون مضغوطة؟' } },
      { img: 'img-l4s6-stress3.png', cap: { en: 'Picture 3, from the deck: a woman sitting quietly on the grass by the water. She is not moving at all. What is she doing with her breathing?', ar: 'صورة 3 من العرض: ست قاعدة بهدوء على النجيلة جنب المية. مش بتتحرك خالص. بتعمل إيه في نفسها؟' } },
      { img: 'img-l4s6-stress4.png', cap: { en: 'Picture 4, from the deck: a man on a mountain bike in the mountains. What kind of exercise is this, and where is it?', ar: 'صورة 4 من العرض: راجل على دراجة جبلية في الجبال. ده نوع رياضة إيه، وفين؟' } }
    ],
    note: { en: 'Pictures from the deck.', ar: 'الصور من العرض.' } }

  ,{ id: 'sweet', type: 'class', src: 'deck',
    title: { en: 'Sweet dreams: ask, and keep asking', ar: 'أحلام حلوة: اسأل، وكمّل تسأل' },
    lead: { en: 'The deck\'s page 28, Strategies: Sweet dreams. Group work on sleep habits. The deck\'s instruction is the whole point of this lesson: find what you have in common, and encourage your classmates to talk by commenting and asking follow-up questions. Use the expressions from the card before this one.', ar: 'صفحة 28 في العرض، Strategies: Sweet dreams. شغل جماعي عن عادات النوم. وتعليمات العرض هي جوهر الدرس ده: لاقوا الحاجات المشتركة بينكم، وشجعوا زمايلكم يتكلموا بالتعليق والأسئلة التابعة. استخدموا التعبيرات اللي في الكارت اللي قبله.' },
    ask: ['What do you do if you can\'t sleep?', 'Do you ever wake up during the night?', 'Are you tired today? If so, why?', 'Do you ever take naps during the daytime?', 'Do you ever have vivid dreams or nightmares?', 'Do you remember your dreams?', 'Do you snore or talk in your sleep?', 'Do you ever fall asleep in front of the TV?'],
    tell: ['Answer three of the questions, and after each answer ask your partner one follow-up question of your own.', 'Then tell the class one thing you and your partner have in common, and one thing that is different.'] },

  { id: 'commas', type: 'how', src: 'deck',
    title: { en: 'If and when: where the comma goes', ar: 'If و when: الفاصلة بتروح فين' },
    lead: { en: 'The deck\'s Help note on page 32, before the writing. It is one small rule with two positions, and it decides whether the comma is there or not.', ar: 'Help note بتاع العرض صفحة 32، قبل الكتابة. قاعدة صغيرة بحالتين، وهي اللي بتحدد الفاصلة تتحط ولا لأ.' },
    facts: [
      { k: { en: 'Comma here', ar: 'فاصلة هنا' }, v: { en: 'If you\'re feeling stressed, try these ideas.', ar: 'If you\'re feeling stressed, try these ideas.' } },
      { k: { en: 'Comma here', ar: 'فاصلة هنا' }, v: { en: 'When you feel stressed, go to the gym.', ar: 'When you feel stressed, go to the gym.' } },
      { k: { en: 'No comma here', ar: 'من غير فاصلة هنا' }, v: { en: 'Go to the gym when you feel stressed.', ar: 'Go to the gym when you feel stressed.' } }
    ],
    rulesTitle: { en: 'The rule', ar: 'القاعدة' },
    rules: [
      { en: 'If the if or when clause comes first, put a comma after it.', ar: 'لو جملة if أو when جت الأول، حط فاصلة بعدها.' },
      { en: 'If the if or when clause comes second, no comma.', ar: 'ولو جملة if أو when جت في الآخر، مفيش فاصلة.' },
      { en: 'The deck\'s two posts on page 32 have the comma missing: "If you get a cold take vitamin C and drink a lot of water." and "When I get stressed I get a lot of colds." Put it back in both.', ar: 'البوستين بتوع العرض صفحة 32 الفاصلة ناقصة فيهم: If you get a cold take vitamin C and drink a lot of water. و When I get stressed I get a lot of colds. رجّعها في الاتنين.' }
    ],
    noteSrc: { en: 'The sentences are the deck\'s own, page 32. The rule is written for this session.', ar: 'الجمل من العرض نفسه صفحة 32. والقاعدة مكتوبة للجلسة دي.' } },

  {
    "id": "matchgame6",
    "type": "game",
    "src": "deck",
    "title": {
      "en": "Game: match the sentence with the reply",
      "ar": "لعبة: وصّل الجملة بالرد"
    },
    "lead": {
      "en": "The deck's own matching exercise on page 26: six statements about sleep, and the reply that comments first and then asks a question. Played here with the deck's own replies.",
      "ar": "تمرين التوصيل من العرض صفحة 26: ست جمل عن النوم، والرد اللي بيعلّق الأول وبعدين يسأل سؤال. بيتلعب هنا بردود العرض نفسها."
    },
    "rules": {
      "en": "Choose the reply that fits, then check. One point for each right answer.",
      "ar": "اختار الرد المناسب، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
    },
    "qs": [
      {
        "q": "\"I often stay up until 2:00 or 3:00 a.m.\"",
        "o": [
          "Me too. What time do you get up on Sundays?",
          "Really? What do you do all night?",
          "At work? How long do you sleep?",
          "You do? Does the professor notice?"
        ],
        "a": 1,
        "why": {
          "en": "Staying up late goes with Really? What do you do all night?",
          "ar": "السهر لآخر الليل بيرد عليه Really? What do you do all night?"
        }
      },
      {
        "q": "\"I love sleeping late on weekends.\"",
        "o": [
          "That's not much. Do you get tired during the day?",
          "At work? How long do you sleep?",
          "Me too. What time do you get up on Sundays?",
          "You do? Does the professor notice?"
        ],
        "a": 2,
        "why": {
          "en": "Loving a lie-in goes with Me too, then the time question.",
          "ar": "حب النوم لحد متأخر بيرد عليه Me too وبعده سؤال الوقت."
        }
      },
      {
        "q": "\"I often take a nap during my lunch break.\"",
        "o": [
          "At work? How long do you sleep?",
          "Me too. What time do you get up on Sundays?",
          "Really? What do you do all night?",
          "That's not much. Do you get tired during the day?"
        ],
        "a": 0,
        "why": {
          "en": "A nap at lunch goes with At work? How long do you sleep?",
          "ar": "قيلولة وقت الغدا بيرد عليها At work? How long do you sleep?"
        }
      },
      {
        "q": "\"I only sleep about five hours a night.\"",
        "o": [
          "You do? Does the professor notice?",
          "At work? How long do you sleep?",
          "Me too. What time do you get up on Sundays?",
          "That's not much. Do you get tired during the day?"
        ],
        "a": 3,
        "why": {
          "en": "Five hours is little, so That's not much, then the tiredness question.",
          "ar": "خمس ساعات قليلة، فـ That's not much وبعدها سؤال التعب."
        }
      },
      {
        "q": "\"I sometimes fall asleep in lectures.\"",
        "o": [
          "Really? What do you do all night?",
          "You do? Does the professor notice?",
          "Me too. What time do you get up on Sundays?",
          "At work? How long do you sleep?"
        ],
        "a": 1,
        "why": {
          "en": "Falling asleep in a lecture goes with You do? Does the professor notice?",
          "ar": "النوم في المحاضرة بيرد عليه You do? Does the professor notice?"
        }
      },
      {
        "q": "Which reply comments first and then asks?",
        "o": [
          "What time do you get up?",
          "Really? What do you do all night?",
          "Do you sleep well?",
          "I sleep eight hours."
        ],
        "a": 1,
        "why": {
          "en": "Really? is the comment, and the question comes after it.",
          "ar": "Really? هي التعليق، والسؤال بييجي بعدها."
        }
      }
    ]
  },
  {
    "id": "sleeprp",
    "type": "roleplay",
    "src": "deck",
    "title": {
      "en": "Role-play: sweet dreams, ask and keep asking",
      "ar": "تمثيل: أحلام حلوة، اسأل وكمّل تسأل"
    },
    "lead": {
      "en": "The deck's group work on page 28. Done here in pairs: ask about sleep habits, comment, and ask a follow-up question every time. The questions are the deck's own.",
      "ar": "الشغل الجماعي في العرض صفحة 28. بيتعمل هنا في أزواج: اسأل عن عادات النوم، وعلّق، واسأل سؤال تابع كل مرة. الأسئلة من العرض نفسه."
    },
    "rules": {
      "en": "English only. Every answer gets a comment and a follow-up question. Tick each step when you have done it, then swap roles.",
      "ar": "إنجليزي بس. كل إجابة معاها تعليق وسؤال تابع. علّم على كل خطوة بعد ما تعملها، وبعدين اتبادلوا الأدوار."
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
        "brief": "Ask, comment, and ask again.",
        "tasks": [
          "Ask: What do you do if you can't sleep?",
          "Comment on the answer, then ask a follow-up question of your own.",
          "Ask: Do you ever wake up during the night?",
          "Comment, then ask: Are you tired today? If so, why?",
          "Ask: Do you ever take naps during the daytime?",
          "Ask: Do you ever have vivid dreams or nightmares?",
          "Find one thing you both do."
        ],
        "phrases": [
          "Really?",
          "Me too.",
          "That's not much.",
          "What about you?"
        ]
      },
      {
        "role": "B: you answer",
        "brief": "Answer honestly, then ask back.",
        "tasks": [
          "Answer the first question in two sentences.",
          "Answer the wake-up question with how often.",
          "Answer the tiredness question with a reason.",
          "Answer about naps.",
          "Answer about dreams, and give one example.",
          "Ask A the same questions, then swap roles."
        ],
        "phrases": [
          "I usually ...",
          "Sometimes I ...",
          "I never ..."
        ]
      }
    ]
  },

  { id: 'home', type: 'home', src: 'deck',
    title: { en: 'Tasks at home', ar: 'مهام المنزل' },
    days: [
      { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
        { en: 'Speaking: the speaking questions again, this time only about sleep: what time you go to bed, what time you get up, and whether you ever take a nap.', ar: 'تحدث: أسئلة التحدث تاني، والمرة دي عن النوم بس: بتنام الساعة كام، وبتصحى الساعة كام، وبتاخد قيلولة ولا لأ.' },
        { en: 'Say the four sleep questions out loud ten times, each one followed by a comment and a follow-up question of your own.', ar: 'قول الأربع أسئلة بتوع النوم بصوت عالي عشر مرات، وكل سؤال وراه تعليق وسؤال تابع من عندك.' }
      ] },
      { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
        { en: 'Shadowing: the Stan and Yuki conversation again, one line at a time, and keep Yuki\'s surprise in your voice.', ar: 'التقليد الصوتي: محادثة ستان ويوكي تاني، سطر سطر، وسيب المفاجأة في صوتك زي يوكي.' },
        { en: 'Write five sentences about your own sleep habits, with one if clause and one when clause, and get the commas right.', ar: 'اكتب خمس جمل عن عادات نومك، فيهم جملة if وجملة when، وخلي الفاصلة صح.' }
      ] }
    ] }
];

/* ---------- 2. GRAMMAR AND VOCABULARY PRACTICE ---------- */
window.PRACTICE = {
  pass: 0.7,
  draw: 15,
  gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
  gBody: { en: 'Grammar only: where the comma goes with if and when, and the question forms you need for a follow-up question.', ar: 'قواعد بس: الفاصلة مع if و when، وصيغة السؤال اللي محتاجها للسؤال التابع.' },
  vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
  vBody: { en: 'Words only: sleep, stress and surprise, from pages 26 to 32 of the deck.', ar: 'كلمات بس: النوم والضغط والمفاجأة، من صفحات 26 لـ 32 في العرض.' },
  grammarIds: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9', 'g10', 'g11', 'g12'],
  vocabIds: ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9', 'v10', 'v11', 'v12'],
  bank: [
    { id: 'g1', kind: 'mc', ctx: 'if / when',
      q: 'Which sentence has the comma in the right place?',
      o: ['If you feel stressed, take a break.', 'If you feel stressed take a break.', 'If, you feel stressed take a break.'],
      a: 0, why: 'The if clause comes first, so a comma follows it.', ar: 'جملة if جت الأول، فبعدها فاصلة.' },
    { id: 'g2', kind: 'mc', ctx: 'if / when',
      q: 'Which sentence needs no comma?',
      o: ['Take a break if you feel stressed.', 'Take a break, if you feel stressed.', 'Take a break if, you feel stressed.'],
      a: 0, why: 'The if clause comes second, so no comma.', ar: 'جملة if جت في الآخر، فمفيش فاصلة.' },
    { id: 'g3', kind: 'mc', ctx: 'if / when',
      q: 'When you feel stressed ___ go to the gym.',
      o: [', ', ' and ', ' but '],
      a: 0, why: 'The when clause comes first, so a comma follows it.', ar: 'جملة when جت الأول، فبعدها فاصلة.' },
    { id: 'g4', kind: 'mc', ctx: 'follow-up questions',
      q: 'A: I\'m so tired. B: Really? ___?',
      o: ['How come', 'How comes', 'Why come'],
      a: 0, why: 'How come is the fixed phrase that asks for the reason.', ar: 'How come عبارة ثابتة بتسأل عن السبب.' },
    { id: 'g5', kind: 'mc', ctx: 'follow-up questions',
      q: 'A: I go to bed at about two. B: ___ you get up early, too?',
      o: ['Do', 'Are', 'Does'],
      a: 0, why: 'get up is a plain verb, so the question takes do with you.', ar: 'get up فعل عادي، فالسؤال بياخد do مع you.' },
    { id: 'g6', kind: 'mc', ctx: 'follow-up questions',
      q: 'A: I\'m so tired. B: ___ you sleeping at all?',
      o: ['Are', 'Do', 'Does'],
      a: 0, why: 'sleeping is the -ing form, so the question takes be.', ar: 'sleeping فعل بـ ing، فالسؤال بياخد be.' },
    { id: 'g7', kind: 'mc', ctx: 'follow-up questions',
      q: 'A: I never hear my alarm clock. B: So how ___ you wake up?',
      o: ['do', 'are', 'does'],
      a: 0, why: 'wake up is a plain verb, so the question takes do.', ar: 'wake up فعل عادي، فالسؤال بياخد do.' },
    { id: 'g8', kind: 'mc', ctx: 'showing surprise',
      q: 'A: I have the same dream every night. B: Every ___ night?',
      o: ['single', 'only', 'one'],
      a: 0, why: 'Every single night is the strong form the book uses.', ar: 'Every single night هي الصيغة القوية اللي بيستخدمها الكتاب.' },
    { id: 'g9', kind: 'mc', ctx: 'showing surprise',
      q: 'A: I often fall asleep on the subway. B: ___! Do you ever miss your stop?',
      o: ['Really', 'Please', 'Sorry'],
      a: 0, why: 'Really shows surprise, and then the follow-up question comes.', ar: 'Really بتوري المفاجأة، وبعدها السؤال التابع.' },
    { id: 'g10', kind: 'mc', ctx: 'follow-up questions',
      q: 'A: I can\'t fall asleep without music. B: No way! What ___ you listen to?',
      o: ['do', 'are', 'does'],
      a: 0, why: 'listen is a plain verb, so the question takes do.', ar: 'listen فعل عادي، فالسؤال بياخد do.' },
    { id: 'g11', kind: 'mc', ctx: 'follow-up questions',
      q: 'A: I sleep for 12 or 13 hours. B: ___ that only on weekends?',
      o: ['Is', 'Does', 'Are'],
      a: 0, why: 'that is singular, so the question takes is.', ar: 'that مفرد، فالسؤال بياخد is.' },
    { id: 'g12', kind: 'mc', ctx: 'follow-up questions',
      q: 'Which one is a follow-up question, not a comment?',
      o: ['What time do you go to bed?', 'That\'s not much.', 'Gosh.'],
      a: 0, why: 'A question asks about what the person said; the other two only comment.', ar: 'السؤال بيسأل عن اللي قاله الشخص؛ والاتنين التانيين تعليق بس.' }

    ,{ id: 'v1', kind: 'mc', ctx: '',
      q: 'To go to bed later than usual, and stay awake, is to ___.',
      o: ['stay up', 'get up', 'wake up'],
      a: 0, why: 'I often stay up until 2:00 or 3:00 a.m.', ar: 'بسهر لحد 2 أو 3 الفجر.' },
    { id: 'v2', kind: 'mc', ctx: 'Sleep',
      q: 'To sleep longer in the morning than you usually do is to ___.',
      o: ['sleep late', 'sleep early', 'fall asleep'],
      a: 0, why: 'I love sleeping late on weekends.', ar: 'بحب أنام لوقت متأخر في الويك إند.' },
    { id: 'v3', kind: 'mc', ctx: 'Sleep',
      q: 'A short sleep in the middle of the day is ___.',
      o: ['a nap', 'a dream', 'an alarm'],
      a: 0, why: 'I often take a nap during my lunch break.', ar: 'كتير باخد قيلولة في بريك الغدا.' },
    { id: 'v4', kind: 'mc', ctx: '',
      q: 'If you ___ in a lecture, you are asleep in class.',
      o: ['fall asleep', 'wake up', 'stay up'],
      a: 0, why: 'I sometimes fall asleep in lectures.', ar: 'ساعات بنام في المحاضرات.' },
    { id: 'v5', kind: 'mc', ctx: 'Sleep',
      q: 'Your alarm rings at 6:00. At 6:05 you ___.',
      o: ['wake up', 'fall asleep', 'take a nap'],
      a: 0, why: 'Do you wake up early, too?', ar: 'بتصحى بدري كمان؟' },
    { id: 'v6', kind: 'mc', ctx: 'Sleep',
      q: 'You are asleep on the train and you do not hear your station. You ___ your stop.',
      o: ['miss', 'catch', 'lose'],
      a: 0, why: 'Do you ever miss your stop?', ar: 'بيحصل إنك تعدي محطتك؟' },
    { id: 'v7', kind: 'mc', ctx: 'Sleep',
      q: 'A dream that is very clear and strong is a ___ dream.',
      o: ['vivid', 'quiet', 'light'],
      a: 0, why: 'Do you ever have vivid dreams or nightmares?', ar: 'بيحصل إنك تحلم أحلام واضحة قوي أو كوابيس؟' },
    { id: 'v8', kind: 'mc', ctx: 'Sleep',
      q: 'A bad dream that frightens you is a ___.',
      o: ['nightmare', 'nap', 'snore'],
      a: 0, why: 'Do you ever have nightmares?', ar: 'بيحصل إنك تحلم كوابيس؟' },
    { id: 'v9', kind: 'mc', ctx: 'Sleep',
      q: 'To breathe noisily through your nose while you sleep is to ___.',
      o: ['snore', 'sigh', 'yawn'],
      a: 0, why: 'Do you snore or talk in your sleep?', ar: 'بتشخر أو بتتكلم وإنت نايم؟' },
    { id: 'v10', kind: 'mc', ctx: 'Stress',
      q: 'To deal with a difficult situation and not break down is to ___ it.',
      o: ['cope with', 'give up', 'cut down on'],
      a: 0, why: 'The deck\'s page 31 title: Coping with stress.', ar: 'عنوان صفحة 31 في العرض: Coping with stress.' },
    { id: 'v11', kind: 'mc', ctx: 'Stress',
      q: 'When work is stressing you out, the deck says to take a few deep ___.',
      o: ['breaths', 'breaks', 'walks'],
      a: 0, why: 'Take a few deep breaths in between tasks.', ar: 'خد كام نفس عميق بين المهام.' },
    { id: 'v12', kind: 'mc', ctx: 'Health',
      q: 'Food like crisps, sweets and burgers, quick and not healthy, is ___.',
      o: ['junk food', 'a snack', 'a side dish'],
      a: 0, why: 'Don\'t snack on junk food.', ar: 'ما تتسناكش على أكل سريع.' }
  ]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
  title: { en: 'Listening: two colleagues at the coffee machine', ar: 'الاستماع: زميلين عند ماكينة القهوة' },
  lead: { en: 'A new conversation, written for this session. Nour notices that Hany looks exhausted, and she does exactly what Yuki does in the book: she comments, and she asks a follow-up question, again and again, until he tells her the whole story. Count how many times she does it.', ar: 'محادثة جديدة مكتوبة للجلسة دي. نور لاحظت إن هاني شكله تعبان قوي، وعملت بالظبط زي يوكي في الكتاب: بتعلّق، وبتسأل سؤال تابع، مرة ورا مرة، لحد ما قالها الحكاية كلها. عدّ عملتها كام مرة.' },
  src: { en: 'Written for this session. It uses the deck\'s own surprise expressions (Really? How come? You\'re kidding! Gosh. No way!) and its follow-up question forms from pages 26 and 27, and the stress and sleep words from pages 28 and 31.', ar: 'مكتوبة للجلسة دي. بتستخدم تعبيرات المفاجأة من العرض نفسه (Really? How come? You\'re kidding! Gosh. No way!) وصيغ الأسئلة التابعة من صفحتين 26 و27، وكلمات النوم والضغط من صفحتين 28 و31.' },
  people: { Nour: { en: 'Nour', ar: 'نور' }, Hany: { en: 'Hany', ar: 'هاني' } },
  points: [
    { id: 'p1',
      head: { en: 'Before you listen', ar: 'قبل ما تسمع' },
      body: { en: 'Two colleagues meet at the coffee machine at work. Listen for three things: why Hany is not sleeping, what he has to pay for, and the one piece of advice Nour gives him at the end.', ar: 'زميلين قابلوا بعض عند ماكينة القهوة في الشغل. اسمع تلات حاجات: هاني مش بينام ليه، وبيعمل إيه عشان يدفع، والنصيحة الواحدة اللي نور قالتهاله في الآخر.' },
      phrase: 'You look exhausted.',
      careful: { label: { en: 'One line at a time', ar: 'سطر سطر' } },
      where: { en: 'The lines are under the conversation, in order, with the Arabic meaning of each one.', ar: 'السطور تحت المحادثة، بالترتيب، ومع كل واحد معناه بالعربي.' } },
    { id: 'p2',
      head: { en: 'How Nour keeps him talking', ar: 'نور بتخليه يكمل إزاي' },
      body: { en: 'Three moves. First she comments: You look exhausted. Then she shows surprise: Really? You\'re kidding! Gosh. No way! Then every time, she asks about the detail he just gave her: How come two jobs? Four hours a night? So when do you sleep?', ar: 'تلات حركات. الأول بتعلّق: You look exhausted. وبعدها بتوري مفاجأة: Really? You\'re kidding! Gosh. No way! وبعد كل مرة بتسأل عن التفصيلة اللي قالها حالاً: How come two jobs? Four hours a night? So when do you sleep?' },
      phrase: 'How come ...?',
      careful: { label: { en: 'One line at a time', ar: 'سطر سطر' } },
      natural: { label: { en: 'The whole conversation', ar: 'المحادثة كلها' } },
      where: { en: 'Say "Really? How come?" five times, with the surprise rising on Really and falling on come.', ar: 'قول Really? How come? خمس مرات، والمفاجأة تطلع على Really وتنزل على come.' } },
    { id: 'p3',
      head: { en: 'The advice at the end', ar: 'النصيحة في الآخر' },
      body: { en: 'Nour gives one piece of advice, and it is not "work less". Listen for it, then answer the questions. The transcript stays on the page if you need it.', ar: 'نور بتدي نصيحة واحدة، ومش "اشتغل أقل". اسمعها، وبعدها جاوب الأسئلة. والنص موجود في الصفحة لو احتجته.' },
      phrase: 'That\'s good advice.',
      careful: { label: { en: 'One line at a time', ar: 'سطر سطر' } },
      where: { en: 'Then answer the questions, and say which of Nour\'s questions was the best follow-up, and why.', ar: 'وبعدها جاوب الأسئلة، وقول أنهي سؤال من أسئلة نور كان أحسن سؤال تابع، وليه.' } }
  ],
  dlg: {
    tts: true,
    audio: 'l4s6-listen.mp3',
    note: { en: 'Nour and Hany work in the same office. Twelve lines.', ar: 'نور وهاني في نفس المكتب. اتناشر سطر.' },
    lines: [
      { id: 'l01', start: 0, end: 3.28, who: 'Nour', text: 'You look exhausted. Are you sleeping at all?', ar: 'شكلك تعبان قوي. إنت بتنام أصلاً؟',
        tip: { en: 'exhausted is stronger than tired.', ar: 'exhausted أقوى من tired.' } },
      { id: 'l02', start: 3.73, end: 9.49, who: 'Hany', text: 'Not much. I am working two jobs this month, so I am getting up at five.', ar: 'مش كتير. شغال شغلانتين الشهر ده، فبصحى الساعة خمسة.',
        tip: { en: 'so joins the reason to the result.', ar: 'so بتربط السبب بالنتيجة.' } },
      { id: 'l03', start: 9.94, end: 12.82, who: 'Nour', text: 'Really? How come two jobs?', ar: 'بجد؟ إزاي شغلانتين؟',
        tip: { en: 'How come is flat, and it asks for the reason.', ar: 'How come بنغمة هادية، وبتسأل عن السبب.' } },
      { id: 'l04', start: 13.27, end: 19.15, who: 'Hany', text: 'My brother is getting married in June, and I am paying for half of it.', ar: 'أخويا بيتجوز في يونيو، وأنا بدفع نص التكاليف.',
        tip: { en: 'am paying: it is happening these weeks.', ar: 'am paying: بيحصل الأيام دي.' } },
      { id: 'l05', start: 19.6, end: 23.24, who: 'Nour', text: 'You are kidding! That is a lot of money.', ar: 'بتهزر! ده مبلغ كبير.',
        tip: { en: 'You are kidding! is surprise, not a question.', ar: 'You are kidding! مفاجأة، مش سؤال.' } },
      { id: 'l06', start: 23.69, end: 31.25, who: 'Hany', text: 'I know. And I am studying for an exam too, so I go to bed at about two.', ar: 'عارف. وكمان بذاكر لامتحان، فبنام حوالي الساعة اتنين.',
        tip: { en: 'go to bed at about two: no preposition before the time.', ar: 'go to bed at about two: مفيش حرف جر قبل الوقت.' } },
      { id: 'l07', start: 31.7, end: 35.3, who: 'Nour', text: 'Gosh. So you are getting four hours a night?', ar: 'يا إلهي. يعني بتاخد أربع ساعات نوم في الليلة؟',
        tip: { en: 'So repeats his fact back to him before the question.', ar: 'So بترجع تفصيلته قبل السؤال.' } },
      { id: 'l08', start: 35.75, end: 42.63, who: 'Hany', text: 'About that. And I cannot sleep late at the weekend either, because I have a class on Saturday morning.', ar: 'حوالي كده. وما بقدرش أنام لوقت متأخر في الويك إند كمان، لأن عندي حصة صباح السبت.',
        tip: { en: 'cannot sleep late: the negative of sleep late.', ar: 'cannot sleep late: نفي sleep late.' } },
      { id: 'l09', start: 43.08, end: 48.64, who: 'Nour', text: 'No way! That is not healthy. What are you doing about it?', ar: 'مستحيل! ده مش صحي. بتعمل إيه في الموضوع؟',
        tip: { en: 'No way! then a real question.', ar: 'No way! وبعدها سؤال حقيقي.' } },
      { id: 'l10', start: 49.09, end: 52.33, who: 'Hany', text: 'Nothing yet. Do you have any ideas?', ar: 'ولا حاجة لحد دلوقتي. عندك أفكار؟',
        tip: { en: 'any ideas, not some ideas, in a question.', ar: 'any ideas مش some ideas في السؤال.' } },
      { id: 'l11', start: 52.78, end: 58.34, who: 'Nour', text: 'Take a nap after work, even twenty minutes. And do not drink coffee after four.', ar: 'خد قيلولة بعد الشغل، ولو عشرين دقيقة. وما تشربش قهوة بعد الأربعة.',
        tip: { en: 'The imperative is the advice form: take, do not drink.', ar: 'صيغة الأمر هي صيغة النصيحة: take و do not drink.' } },
      { id: 'l12', start: 58.79, end: 63.79, who: 'Hany', text: 'That is good advice. I will try the nap first.', ar: 'دي نصيحة حلوة. هجرب القيلولة الأول.',
        tip: { en: 'I will try: a plan, so will.', ar: 'I will try: خطة، فبنستخدم will.' } }
    ]
  },
  qs: [
    { id: 'q1', q: 'Why is Hany getting up at five?',
      o: ['He is working two jobs this month.', 'He has a class at five.', 'He cannot sleep.'], a: 0,
      why: { en: 'I am working two jobs this month, so I am getting up at five.', ar: 'شغال شغلانتين الشهر ده، فبصحى خمسة.' } },
    { id: 'q2', q: 'Why is he working two jobs?',
      o: ['He is paying for half of his brother\'s wedding.', 'He is buying a car.', 'He is paying for an exam.'], a: 0,
      why: { en: 'My brother is getting married in June, and I am paying for half of it.', ar: 'أخويا بيتجوز في يونيو، وأنا بدفع نص التكاليف.' } },
    { id: 'q3', q: 'What time does he go to bed?',
      o: ['About two.', 'About five.', 'About eleven.'], a: 0,
      why: { en: 'I go to bed at about two.', ar: 'بنام حوالي الساعة اتنين.' } },
    { id: 'q4', q: 'Why can he not sleep late at the weekend?',
      o: ['He has a class on Saturday morning.', 'He works on Saturday morning.', 'He has an exam on Saturday.'], a: 0,
      why: { en: 'I cannot sleep late at the weekend either, because I have a class on Saturday morning.', ar: 'ما بقدرش أنام لوقت متأخر في الويك إند، لأن عندي حصة صباح السبت.' } },
    { id: 'q5', q: 'What is Nour\'s advice?',
      o: ['Take a nap after work, and no coffee after four.', 'Give up the second job.', 'Go to bed at eleven every night.'], a: 0,
      why: { en: 'Take a nap after work, even twenty minutes. And do not drink coffee after four.', ar: 'خد قيلولة بعد الشغل، وما تشربش قهوة بعد الأربعة.' } },
    { id: 'q6', q: 'Which of these does Nour say?',
      o: ['No way! That is not healthy.', 'You should work less.', 'I am sorry to hear that.'], a: 0,
      why: { en: 'No way! is the deck\'s surprise expression, and then she asks what he is doing about it.', ar: 'No way! من تعبيرات العرض، وبعدها سألته بيعمل إيه في الموضوع.' } }
  ]
};

/* ---------- 4. READING ---------- */
window.READING = {
  pass: 0.6,
  title: { en: 'Rethink Your Way to Great Health', ar: 'غيّر طريقتك لحياة صحية' },
  text: [
    'Let\'s face it: many of us are not too healthy. We often take an "all or nothing" approach to health. If we can\'t exercise every day, follow a healthy diet, or manage our stress levels, then we give up and do nothing. However, looking after our health doesn\'t have to take a lot of time and effort. It just takes a little thought. Follow these simple ideas and rethink your way to better health!',
    'First, get moving. How much are you exercising these days? Not a lot? Research shows not exercising is really bad for your health. If you can\'t afford to go to the gym, go running. Skip the elevator and take the stairs; don\'t take the bus or train all the way, walk. Or, try exercising while you watch TV.',
    'Second, don\'t forget to take a break from work sometimes. Our bodies can\'t go, go, go all day! We need to take regular breaks. If work is stressing you out, take a few deep breaths in between tasks. Try a relaxation technique, like meditation, or take a relaxing ten-minute walk.',
    'Next, be sure to make good food choices. When you get stressed, do you reach for a cookie? Don\'t snack on junk food. Plan ahead and keep healthy snacks like fruit or nuts nearby. When you go shopping, buy only healthy foods for your next meal. If you have to order fast food, choose something light, go easy on the dressings, and add a healthy side dish like a salad or fruit.',
    'Finally, remember to sleep well. Don\'t fall asleep with the TV on. When you go to bed, make sure your room is quiet, cool, and dark. Research shows it\'s the best way to get a good night\'s sleep.',
    'With simple changes like these, you can rethink your way to great health, one choice at a time. It\'s up to you!'
  ],
  qs: [
    { id: 'r1', q: 'Why do some people stop exercising and eating well?',
      o: ['They take an all or nothing approach, so if they cannot do everything they give up.', 'They do not know what to do.', 'They have no time at all.'], a: 0,
      why: { en: 'If we can\'t exercise every day, follow a healthy diet, or manage our stress levels, then we give up and do nothing.', ar: 'لو مش قادرين نتمرن كل يوم أو ناكل صحي، ببساطة بنستسلم وما نعملش حاجة.' } },
    { id: 'r2', q: 'What relaxation technique does the article mention?',
      o: ['Meditation.', 'Yoga in a studio.', 'Swimming.'], a: 0,
      why: { en: 'Try a relaxation technique, like meditation, or take a relaxing ten-minute walk.', ar: 'جرب حاجة للاسترخاء، زي التأمل، أو خد مشوار عشر دقايق.' } },
    { id: 'r3', q: 'What are some examples of healthy snacks from the article?',
      o: ['Fruit or nuts.', 'Cookies and crisps.', 'Chocolate and biscuits.'], a: 0,
      why: { en: 'Keep healthy snacks like fruit or nuts nearby.', ar: 'خلي حواليك سناكس صحية زي الفاكهة أو المكسرات.' } },
    { id: 'r4', q: 'What healthy options do you have when you eat fast food?',
      o: ['Choose something light, go easy on the dressings, and add a salad or fruit.', 'Order two small meals.', 'Eat it fast and walk afterwards.'], a: 0,
      why: { en: 'Choose something light, go easy on the dressings, and add a healthy side dish like a salad or fruit.', ar: 'اختار حاجة خفيفة، وقلل الدريسنج، وزوّد طبق جنب زي سلطة أو فاكهة.' } },
    { id: 'r5', q: 'What kinds of things can you do to get more exercise?',
      o: ['Go running, take the stairs instead of the elevator, walk part of the way, or exercise while you watch TV.', 'Go to the gym every day.', 'Only play sport at the weekend.'], a: 0,
      why: { en: 'If you can\'t afford to go to the gym, go running. Skip the elevator and take the stairs...', ar: 'لو مش قادر تروح الجيم، اجرِ. سيب الأسانسير واطلع السلم...' } },
    { id: 'r6', q: 'What can help you get a good night\'s sleep?',
      o: ['A room that is quiet, cool and dark, and no TV.', 'A long walk before bed.', 'A cup of coffee at night.'], a: 0,
      why: { en: 'Don\'t fall asleep with the TV on... make sure your room is quiet, cool, and dark.', ar: 'ما تنامش والتلفزيون شغال... وخلي أوضتك هادية وباردة ومظلمة.' } }
  ],
  personal: {
    q: { en: 'Write four sentences about your own health, using the article\'s own pattern. One sentence with if first and a comma. One sentence with when second and no comma. One thing you already do. One thing you want to change.', ar: 'اكتب أربع جمل عن صحتك، بنفس شكل المقال. جملة فيها if في الأول وفاصلة. وجملة فيها when في الآخر ومن غير فاصلة. وحاجة بتعملها فعلاً. وحاجة عايز تغيرها.' },
    help: [
      { en: 'If I feel stressed, I ...', ar: 'If I feel stressed, I …' },
      { en: 'I ... when I get home from work.', ar: 'I … when I get home from work.' },
      { en: 'I already ... every day.', ar: 'I already … every day.' },
      { en: 'I want to cut down on ...', ar: 'I want to cut down on …' }
    ]
  }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
  sentences: 8,
  minWords: 60,
  needPhrases: 3,
  prompt: { en: 'The deck\'s page 32: Susana writes "I get colds all the time. Any suggestions?" Write your own answer to Susana, as a post: eight sentences of advice. Use two if or when clauses and get the commas right, and use at least three of the phrases below.', ar: 'صفحة 32 في العرض: سوزانا كتبت I get colds all the time. Any suggestions? اكتب إجابتك إنت لسوزانا، كبوست: تماني جمل نصيحة. استخدم جملتين بـ if أو when وخلي الفاصلة صح، واستخدم تلاتة على الأقل من العبارات اللي تحت.' },
  help: [
    { en: 'Open with a comment on her problem: I get colds all the time too, so I know how you feel.', ar: 'ابدأ بتعليق على مشكلتها: I get colds all the time too, so I know how you feel.' },
    { en: 'Then two suggestions, each with if or when: If you feel stressed, ... / When you get a cold, ...', ar: 'وبعدها نصيحتين، كل واحدة بـ if أو when: If you feel stressed, … / When you get a cold, …' },
    { en: 'Finish with one more suggestion and a friendly line.', ar: 'اختم بنصيحة كمان وسطر ودود.' }
  ],
  starters: [
    'I get colds all the time too, so ...',
    'If you feel stressed, ...',
    'When you get a cold, ...',
    'Try to ...',
    'Get plenty of sleep if ...',
    'Take more breaks when ...',
    'And do not forget to ...',
    'I hope you feel better soon.'
  ],
  phrases: ['if you feel stressed', 'when you get a cold', 'take a break', 'get plenty of sleep', 'drink a lot of water', 'try exercising more'],
  model: 'I get colds all the time too, so I know how you feel. If you feel stressed, take a break and do not sit at your desk all day. When you get a cold, drink a lot of water and get plenty of sleep. Try exercising more, even a short walk after work. If you cannot sleep, do not drink coffee after four. Take more breaks when work is busy, because stress makes colds worse. And eat fruit every day. I hope you feel better soon.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
  minSeconds: 20,
  fastSeconds: 5,
  tips: [
    { en: 'Answer, then ask your partner a follow-up question about their answer.', ar: 'جاوب، وبعدها اسأل صاحبك سؤال تابع عن إجابته.' },
    { en: 'Show surprise before you ask: Really? Gosh. No way!', ar: 'وري مفاجأة قبل ما تسأل: Really? Gosh. No way!' },
    { en: 'If you stop, say: how about you?', ar: 'لو وقفت، قول: how about you؟' }
  ],
  qs: [
    { id: 's1', q: 'What time do you go to bed, and what time do you get up?', qAr: 'بتنام الساعة كام، وبتصحى الساعة كام؟',
      use: ['I go to bed at ...', 'I get up at ...'],
      model: 'I usually go to bed at about midnight, and I get up at seven. On Fridays I stay up later, maybe until two, because there is no work the next day.',
      modelAr: 'عادةً بنام حوالي نص الليل، وبصحى سبعة. يوم الجمعة بسهر لوقت متأخر، يمكن لحد اتنين، لأن مفيش شغل تاني يوم.' },
    { id: 's2', q: 'Do you ever feel tired during the day? What do you do about it?', qAr: 'بيحصل تحس بتعب في النهار؟ وبتعمل إيه؟',
      use: ['I sometimes ...', 'When I feel tired, I ...'],
      model: 'Yes, usually after lunch. When I feel tired at work, I take a short walk and drink water. I do not drink coffee after four, because then I cannot sleep at night.',
      modelAr: 'أيوه، عادةً بعد الغدا. لما أحس بتعب في الشغل، باخد مشوار قصير وبشرب مية. وما بشربش قهوة بعد الأربعة، لأن بعدها ما بقدرش أنام بالليل.' },
    { id: 's3', q: 'What do you do to cope with stress?', qAr: 'بتعمل إيه عشان تتعامل مع الضغط؟',
      use: ['I cope with stress by ...', 'When work is stressing me out, I ...'],
      model: 'I cope with stress by running twice a week. When work is stressing me out, I take a few deep breaths between tasks, and I take a proper break at lunch. My brother paints, and that works for him.',
      modelAr: 'بتعامل مع الضغط بالجري مرتين في الأسبوع. ولما الشغل يضغطني، باخد كام نفس عميق بين المهام، وباخد بريك حقيقي في الغدا. وأخويا بيرسم، وده بينفع معاه.' },
    { id: 's4', q: 'Do you ever take naps during the day?', qAr: 'بتاخد قيلولة في النهار؟',
      use: ['I never ...', 'I sometimes take a nap ...'],
      model: 'I never take a nap at work, but at the weekend I sometimes sleep for twenty minutes after lunch. If I sleep longer than that, I cannot sleep at night.',
      modelAr: 'عمر ما باخد قيلولة في الشغل، بس في الويك إند ساعات بنام عشرين دقيقة بعد الغدا. ولو نمت أكتر من كده، ما بقدرش أنام بالليل.' },
    { id: 's5', q: 'Do you remember your dreams? Do you ever have nightmares?', qAr: 'بتفتكر أحلامك؟ وبيحصل تحلم كوابيس؟',
      use: ['I hardly ever ...', 'I sometimes have ...'],
      model: 'I hardly ever remember my dreams, but when I do, they are usually about work. I do not have nightmares, but my sister talks in her sleep and she snores, so she wakes up tired.',
      modelAr: 'تقريباً ما بفتكرش أحلامي، بس لما بفتكرها بتكون عن الشغل. ما بحلمش كوابيس، بس أختي بتتكلم وهي نايمة وبتشخر، فبتصحى تعبانة.' },
    { id: 's6', q: 'Ask me three questions about my sleep, the way Yuki asks Stan.', qAr: 'اسألني تلات أسئلة عن نومي، بنفس طريقة يوكي مع ستان.',
      use: ['Really? How come?', 'So, what time ...?', 'Do you ever ...?'],
      model: 'You look tired. Are you sleeping at all? Really? How come? So, what time do you go to bed? Do you ever take a nap during the day?',
      modelAr: 'شكلك تعبان. إنت بتنام أصلاً؟ بجد؟ إزاي كده؟ فبتنام الساعة كام؟ وبيحصل تاخد قيلولة في النهار؟' }
  ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
  minTakes: 1,
  audio: 'l4s6-listen.mp3',
  lines: [
      {"id":"s01","slow":"l4s6-s01-slow.wav","who":"Nour","text":"You look exhausted. Are you sleeping at all?","ar":"شكلك تعبان قوي. إنت بتنام أصلاً؟","tip":{"en":"exhausted is stronger than tired.","ar":"exhausted أقوى من tired."},"start":0,"end":3.28},
      {"id":"s02", "slow":"l4s6-s02-slow.wav","who":"Hany","text":"Not much. I am working two jobs this month, so I am getting up at five.","ar":"مش كتير. شغال شغلانتين الشهر ده، فبصحى الساعة خمسة.","tip":{"en":"so joins the reason to the result.","ar":"so بتربط السبب بالنتيجة."},"start":3.73,"end":9.49},
      {"id":"s03","slow":"l4s6-s03-slow.wav","who":"Nour","text":"Really? How come two jobs?","ar":"بجد؟ إزاي شغلانتين؟","tip":{"en":"How come is flat, and it asks for the reason.","ar":"How come بنغمة هادية، وبتسأل عن السبب."},"start":9.94,"end":12.82},
      {"id":"s04","slow":"l4s6-s04-slow.wav","who":"Hany","text":"My brother is getting married in June, and I am paying for half of it.","ar":"أخويا بيتجوز في يونيو، وأنا بدفع نص التكاليف.","tip":{"en":"am paying: it is happening these weeks.","ar":"am paying: بيحصل الأيام دي."},"start":13.27,"end":19.15},
      {"id":"s05","slow":"l4s6-s05-slow.wav","who":"Nour","text":"You are kidding! That is a lot of money.","ar":"بتهزر! ده مبلغ كبير.","tip":{"en":"You are kidding! is surprise, not a question.","ar":"You are kidding! مفاجأة، مش سؤال."},"start":19.6,"end":23.24},
      {"id":"s06","slow":"l4s6-s06-slow.wav","who":"Hany","text":"I know. And I am studying for an exam too, so I go to bed at about two.","ar":"عارف. وكمان بذاكر لامتحان، فبنام حوالي الساعة اتنين.","tip":{"en":"go to bed at about two: no preposition before the time.","ar":"go to bed at about two: مفيش حرف جر قبل الوقت."},"start":23.69,"end":31.25},
      {"id":"s07","slow":"l4s6-s07-slow.wav","who":"Nour","text":"Gosh. So you are getting four hours a night?","ar":"يا إلهي. يعني بتاخد أربع ساعات نوم في الليلة؟","tip":{"en":"So repeats his fact back to him before the question.","ar":"So بترجع تفصيلته قبل السؤال."},"start":31.7,"end":35.3},
      {"id":"s08","slow":"l4s6-s08-slow.wav","who":"Hany","text":"About that. And I cannot sleep late at the weekend either, because I have a class on Saturday morning.","ar":"حوالي كده. وما بقدرش أنام لوقت متأخر في الويك إند كمان، لأن عندي حصة صباح السبت.","tip":{"en":"cannot sleep late: the negative of sleep late.","ar":"cannot sleep late: نفي sleep late."},"start":35.75,"end":42.63}
    ],
  src: { en: 'Lines from the recording you heard in the lecture, page 26, in the order they are spoken. The recording starts with the book\'s own page announcement before the conversation, so the first spoken line of the dialogue comes a few seconds in. The recording has no pause between the speakers, so the model for each line is the device voice; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في المحاضرة، صفحة 26، بالترتيب. التسجيل بيبدأ بإعلان الصفحة من الكتاب قبل المحادثة، فأول سطر في الحوار بييجي بعد كام ثانية. والتسجيل مفيهوش وقفة بين المتكلمين، فالموديل لكل سطر بصوت الجهاز؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 7 ---------- */
/* Session 7 of Level 4 continues Unit 3, from the Level 4 Session 7 deck. The vocabulary and the
   questions here review Session 6's own pages, 26 to 32. */
window.PREP = {
  next: 7,
  vocab: [
    { en: 'stay up', ar: 'يسهر', pct: 100, ex: 'I often stay up until 2:00 or 3:00 a.m.', src: 'deck' },
    { en: 'take a nap', ar: 'ياخد قيلولة', pct: 90, ex: 'I often take a nap during my lunch break.', src: 'deck' },
    { en: 'fall asleep', ar: 'ينام من غير ما يحس', pct: 80, ex: 'I sometimes fall asleep in lectures.', src: 'deck' },
    { en: 'wake up', ar: 'يصحى', pct: 70, ex: 'Do you wake up early, too?', src: 'deck' },
    { en: 'How come?', ar: 'إزاي كده؟ ليه؟', pct: 60, ex: 'Really? How come?', src: 'audio' },
    { en: 'cope with', ar: 'يتعامل مع', pct: 50, ex: 'Coping with stress.', src: 'deck' },
    { en: 'vivid dream', ar: 'حلم واضح قوي', pct: 40, ex: 'Do you ever have vivid dreams?', src: 'deck' },
    { en: 'junk food', ar: 'أكل سريع غير صحي', pct: 30, ex: 'Don\'t snack on junk food.', src: 'deck' }
  ],
  errorNote: { en: 'The mistake to watch is the comma. If the if or when clause comes first, the comma is there: If you feel stressed, take a break. If it comes second, there is no comma: Take a break if you feel stressed. The second mistake is the follow-up question: it asks about the detail the person just gave you, not about a new topic.', ar: 'الغلطة اللي خد بالك منها هي الفاصلة. لو جملة if أو when جت الأول، الفاصلة موجودة: If you feel stressed, take a break. ولو جت في الآخر، مفيش فاصلة: Take a break if you feel stressed. والغلطة التانية هي السؤال التابع: بيسأل عن التفصيلة اللي قالها الشخص حالاً، مش عن موضوع جديد.' },
  quiz: [
    { id: 'q1', q: '"___ you feel stressed, take a break."', o: ['If', 'If,', 'When,'], a: 0,
      why: { en: 'The comma comes after the clause, not after the word if.', ar: 'الفاصلة بعد الجملة، مش بعد كلمة if.' } },
    { id: 'q2', q: '"A: I\'m so tired. B: Really? ___?"', o: ['How come', 'How comes', 'Why come'], a: 0,
      why: { en: 'How come is fixed; it never takes an s.', ar: 'How come ثابتة؛ ما بتاخدش s.' } },
    { id: 'q3', q: '"A: I go to bed at two. B: ___ you get up early too?"', o: ['Do', 'Are', 'Does'], a: 0,
      why: { en: 'get up is a plain verb, so the question takes do.', ar: 'get up فعل عادي، فالسؤال بياخد do.' } },
    { id: 'q4', q: 'Which sentence needs no comma?', o: ['Go to the gym when you feel stressed.', 'When you feel stressed, go to the gym.', 'Go to the gym, when you feel stressed.'], a: 0,
      why: { en: 'The when clause is second here, so no comma.', ar: 'جملة when في الآخر هنا، فمفيش فاصلة.' } }
  ],
  pass: 0.75,
  readingTitle: { en: 'Listen again: why is Stan tired?', ar: 'اسمع تاني: ستان تعبان ليه؟' },
  dialogue: [
    { who: 'A', text: 'You look exhausted. Are you sleeping at all?', ar: 'شكلك تعبان قوي. إنت بتنام أصلاً؟' },
    { who: 'B', text: 'Not much. I am working two jobs, so I get up at five. I go to bed at about two.', ar: 'مش كتير. شغال شغلانتين، فبصحى خمسة. وبنام حوالي اتنين.' },
    { who: 'A', text: 'Gosh. That is not much. What are you doing about it?', ar: 'يا إلهي. ده مش كتير. بتعمل إيه في الموضوع؟' }
  ],
  readQ: { q: '"___ I feel stressed, I take a break." Which word, and is there a comma?',
    o: ['If, and yes, after the clause', 'If, and no comma', 'When, and a comma after When'], a: 0,
    why: { en: 'The if clause is first, so a comma follows the whole clause.', ar: 'جملة if في الأول، فالفاصلة بعد الجملة كلها.' } },
  marks: ['stay up', 'take a nap', 'fall asleep', 'wake up', 'How come?', 'cope with', 'vivid dream', 'junk food'],
  videoQs: []
};
