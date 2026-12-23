/* Level 2, Session 6. The content file for one session, fetched when a student opens it.
 Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l2s6';
window.SESSION_LEVEL = 2;
window.SESSION_N = 6;
/* English Land, Level 2, Session 6. Content module.
 src: "session" = from Session6.file, "session-t" = transcribed from a picture,
 "auth" = written for this session, not. */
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
 unit: { en: 'Away for the weekend', ar: 'الوحدة 7، الدرس A: بعيداً في نهاية الأسبوع' }
 },
 sessions: [
 { n: 1, title: { en: 'Free time: going out', ar: 'وقت الفراغ: الخروج' }, src: 'session' },
 { n: 2, title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' }, src: 'session' },
 { n: 3, title: { en: 'After class: what people usually do', ar: 'بعد الحصة: ماذا يفعل الناس عادة' }, src: 'session' },
 { n: 4, title: { en: 'Neighborhoods: nice places', ar: 'الأحياء: أماكن جميلة' }, src: 'session' },
 { n: 5, title: { en: 'Time and events: me too, me neither', ar: 'الوقت والمناسبات: أنا أيضاً' }, src: 'session' },
 { n: 6, title: { en: 'Away for the weekend: what are you doing?', ar: 'بعيداً في نهاية الأسبوع: ماذا تفعل الآن؟' }, src: 'session' },
 { n: 7, title: { en: 'Session 7', ar: 'الجلسة 7' } }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. STUDY (the lecture) ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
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

 { id: 'places', type: 'phrases', src: 'session-t',
 title: { en: 'Homework check: places around you', ar: 'مراجعة الواجب: أماكن حوالي' },
 lead: { en: 'These are the twelve words from the box. Say each one with a, an or some, and say what you can see in your own street.', ar: ' من النص، دي الكلمات الاثنتا عشرة من الصندوق، منقولة قول كل واحدة بـ a أو an أو some، وقول شايف إيه في شارعك.' },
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

 { id: 'kayo', type: 'pics', src: 'session-t',
 title: { en: 'Kayo\'s day: write the times', ar: 'يوم كايو: اكتب الأوقات' },
 lead: { en: 'Exercise B. Read about Kayo\'s day and write each time in numbers. The answers: her bus comes at 7:55, she gets home at 9:15, she gets up at 6:25, she goes for lunch at 12:00, she starts work at 8:45, she meets her brother at 5:35, she eats breakfast at 7:20, she leaves work at 5:10, and she goes to bed at 10:30.', ar: 'التمرين B. اقرأ عن يوم كايو واكتب كل وقت بالأرقام. الإجابات من الكلمات في النص: الباص 7:55، تعود للبيت 9:15، تستيقظ 6:25، الغداء 12:00، تبدأ العمل 8:45، تقابل أخوها 5:35، الفطور 7:20، تترك العمل 5:10، وتنام 10:30.' },
 figs: [
 { img: 'img-s6-image7.jpg',
 cap: { en: 'Exercise B: nine sentences with the time in words.', ar: 'التمرين B: تسع جمل والوقت مكتوب بالكلمات.' } }
 ], },

 { id: 'weather', type: 'pics', src: 'session',
 title: { en: 'Seasons and weather', ar: 'الفصول والطقس' },
 lead: { en: 'Look at the six pictures and match them to the seasons: spring, summer, fall, winter, the rainy season and the dry season. Read from the pictures: 1 summer, 2 spring, 3 the rainy season, 4 fall, 5 winter, 6 the dry season. The weather words: It is hot and humid. It is warm and sunny. It is cool. It is often cloudy. It rains. It snows.', ar: 'انظر إلى الصور الست وطابقها مع الفصول: الربيع والصيف والخريف والشتاء وموسم الأمطار وموسم الجفاف. من الصور: 1 الصيف، 2 الربيع، 3 موسم الأمطار، 4 الخريف، 5 الشتاء، 6 موسم الجفاف. كلمات الطقس الجو حار ورطب، دافئ ومشمس، بارد قليلاً، غالباً غائم، تمطر، تثلج.' },
 figs: [
 { img: 'img-s6-image13.jpg',
 cap: { en: 'Six pictures and the weather words.', ar: 'ست صور وكلمات الطقس، من الجلسة.' } }
 ], },

 { id: 'voicemail', type: 'pics', src: 'session',
 title: { en: 'Anita\'s voicemail', ar: 'رسائل أنيتا الصوتية' },
 lead: { en: 'It is 2:30 p.m. on Saturday. Anita is at work in San Francisco. She usually relaxes on Saturdays, but she is working this weekend. Right now she is taking a break and listening to her voicemail, and all her friends are having fun: Yoko is skiing at a ski resort in Lake Tahoe and it is snowing there, Bill and Marcos are at the beach in Santa Cruz and they are not swimming because it is too cold and cloudy, and Nathan is in San Jose watching Katie and Rob play tennis in the sun.', ar: 'الساعة 2:30 بعد الظهر يوم السبت. أنيتا في العمل في سان فرانسيسكو. عادة تستريح السبت، لكنها تعمل هذا الأسبوع. الآن تأخذ استراحة وتسمع رسائلها، وكل أصدقائها يستمتعون: يوكو تتزلج في منتجع في بحيرة تاهو والثلج ينزل هناك، وبيل وماركوس على الشاطئ في سانتا كروز ولا يسبحان لأن الجو بارد وغائم، وناثان في سان خوسيه يشاهد كاتي وروب يلعبان التنس في الشمس.' },
 figs: [
 { img: 'img-s6-image15.jpg',
 cap: { en: 'The page with the four voicemails.', ar: 'الرسائل الأربع.' } }
 ], },

 { id: 'anita', type: 'pics', src: 'session-t',
 title: { en: 'What are Anita and her friends doing?', ar: 'ماذا تفعل أنيتا وأصدقاؤها؟' },
 lead: { en: 'Exercise C. Circle the correct words. The answers: 1 she is working, 2 I am skiing, 3 we are not, 4 They are playing tennis. Notice that each answer is about now, so it is the present continuous, not the simple present.', ar: 'التمرين C. ضع دائرة حول الكلمات الصحيحة. الإجابات: 1 she is working، 2 I am skiing، 3 we are not، 4 They are playing tennis. لاحظ أن كل إجابة عن الآن، فهي المضارع المستمر لا البسيط.' },
 figs: [
 { img: 'img-s6-image16.jpg',
 cap: { en: 'Exercise C, four sentences from the voicemails.', ar: 'التمرين C، أربع جمل من الرسائل.' } }
 ], },

 { id: 'grammar', type: 'grammar', src: 'session-t',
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
 ], },

 { id: 'gpage', type: 'pics', src: 'session',
 title: { en: 'The grammar page in the reading', ar: 'قاعدة القواعد في النص' },
 lead: { en: 'The same table in the reading: the subject and be, then the verb with -ing, then the rest of the sentence. Read one line aloud, then change the person and say it again.', ar: 'الجدول نفسه في النص: الفاعل وbe، ثم الفعل مع ing، ثم بقية الجملة. اقرأ سطراً بصوت عالٍ، ثم غيّر الشخص وقلها مرة أخرى.' },
 figs: [
 { img: 'img-s6-image17.jpg',
 cap: { en: 'Present continuous statements, the spelling box and the contractions note.', ar: 'جمل المضارع المستمر، وصندوق الإملاء، وملاحظة الاختصارات.' } }
 ], },

 { id: 'sports', type: 'pics', src: 'session-t',
 title: { en: 'What are they doing? Sports', ar: 'ماذا يفعلون؟ الرياضات' },
 lead: { en: 'Nine sports, all in the present continuous. Playing: basketball, football, volleyball. Doing: aerobics, weight training, karate. Bowling, running, biking. Say what each person is doing, then say what you are doing these days.', ar: 'تسع رياضات، كلها في المضارع المستمر. مع playing: كرة السلة وكرة القدم والكرة الطائرة. ومع doing: التمارين الرياضية والأثقال والكاراتيه. ثم البولينج والجري والدراجات. قل ما يفعله كل شخص، ثم قل ما تفعله أنت هذه الأيام.' },
 figs: [
 { img: 'img-s6-image20.jpg',
 cap: { en: 'Nine pictures: three with playing, three with doing, three with -ing only.', ar: 'تسع صور: ثلاث مع playing، وثلاث مع doing، وثلاث بـ ing فقط.' } }
 ], },

 { id: 'perfect', type: 'pics', src: 'session',
 title: { en: 'Talk about it: your perfect day', ar: 'تحدث: يومك المثالي' },
 lead: { en: 'Imagine you are having a perfect day. Answer the four questions: Where are you? What is the weather like? Who are you with? What are you doing? this session\'s model: "On my perfect day, I am at the beach. It is very hot and I am sleeping."', ar: 'تخيل أنك تعيش يوماً مثالياً. أجب عن الأسئلة الأربعة: أين أنت؟ كيف الطقس؟ مع من أنت؟ ماذا تفعل؟ مثال النص: في يومي المثالي أكون على الشاطئ، الجو حار جداً وأنا نائم.' },
 figs: [
 { img: 'img-s6-image19.jpg',
 cap: { en: 'The four questions and the model answer.', ar: 'الأسئلة الأربعة والإجابة النموذجية، من الجلسة.' } }
 ], },

 { id: 'carl', type: 'pics', src: 'session',
 title: { en: 'Is Carl studying?', ar: 'هل يدرس كارل؟' },
 lead: { en: 'Carl tells his father he is working very hard this semester, but right now he is watching a baseball game, the Yankees against the Red Sox. Listen to how the present continuous lets him say one thing and do another.', ar: 'كارل يقول لوالده إنه يعمل بجد هذا الفصل، لكنه الآن يشاهد مباراة بيسبول بين اليانكيز وريد سوكس. لاحظ كيف يسمح له المضارع المستمر أن يقول شيئاً ويفعل آخر.' },
 figs: [
 { img: 'img-s6-image21.jpg',
 cap: { en: 'The conversation is in the reading.', ar: 'المحادثة من، مطبوعة في النص.' } }
 ], },

 {"id": "g1", "type": "game", "title": {"en": "Game: present simple or present continuous", "ar": "لعبة: المضارع البسيط ولا المستمر"}, "lead": {"en": "The game. This session links to a present simple and present continuous game; these are that game's own sentences, typed and checked on this card.", "ar": "لعبة الجلسة، بتتلعب هنا. الجلسة بيحط لينك لعبة بين المضارع البسيط والمستمر؛ دي جمل اللعبة نفسها، بتتكتب وبتتصحح على الكارت ده."}, "rules": {"en": "Type the missing words, then check. One point for each right answer, and you can play again.", "ar": "اكتب الكلمات الناقصة، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."}, "qs": [{"q": "She ______ (not/cook) fish for dinner today.", "a": "isn't cooking", "why": {"en": "Today and right now take the continuous: isn't cooking.", "ar": "today ودلوقتي بياخدوا المستمر: isn't cooking."}}, {"q": "Tina ______ (usually/wear) a dress to school.", "a": "usually wears", "why": {"en": "Usually is a habit, so the simple present: usually wears.", "ar": "usually عادة، فالمضارع البسيط: usually wears."}}, {"q": "My mum ______ (often/clean) the house on Saturdays.", "a": "often cleans", "why": {"en": "Often is a habit, so the simple present: often cleans.", "ar": "often عادة، فالمضارع البسيط: often cleans."}}]},
 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Words: every word in the words part, say each one with a, an or some.', ar: 'كلمات: كل كلمة في جزء الكلمات، قول كل واحدة بـ a أو an أو some.' },
 { en: "Grammar: write six sentences about what people around you are doing right now, then check them in the grammar part.", ar: "قواعد: اكتب ست جمل عن اللي الناس حواليك بيعملوه دلوقتي، وبعدين راجعهم في جزء القواعد بتاع الجلسة دي." }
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
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "Present continuous",
  "q": "Look! She ___ TV.",
  "o": [
   "is watching",
   "watches",
   "watching",
   "is watch"
  ],
  "a": 0,
  "why": "Something happening now: she is watching.",
  "ar": "شيء يحدث الآن: she is watching.",
  "w": [
   "",
   "Watches is the simple present, and Look! shows it is happening now.",
   "Watching has no be before it.",
   "Is watch needs the -ing form."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "Present continuous",
  "q": "What ___ you doing now?",
  "o": [
   "are",
   "do",
   "is",
   "be"
  ],
  "a": 0,
  "why": "You takes are: What are you doing now?",
  "ar": "you تأخذ are: What are you doing now?",
  "w": [
   "",
   "Do needs a plain verb, and doing is the -ing form.",
   "Is goes with he, she and it, not with you.",
   "Be cannot start this question on its own."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "Negatives",
  "q": "They ___ swimming today. It is too cold.",
  "o": [
   "are not",
   "is not",
   "do not",
   "not"
  ],
  "a": 0,
  "why": "They take \'are\', and the negative is \'are not\', or aren't.",
  "ar": "they تأخذ are، والنفي are not أو aren't.",
  "w": [
   "",
   "Is not goes with he, she and it.",
   "Do not needs a plain verb, and swimming is the -ing form.",
   "Not cannot stand alone before the verb."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "Weather",
  "q": "It ___ right now. Take an umbrella.",
  "o": [
   "is raining",
   "rains",
   "raining",
   "is rain"
  ],
  "a": 0,
  "why": "Weather happening now: it is raining.",
  "ar": "الطقس الآن: it is raining.",
  "w": [
   "",
   "Rains is the simple present, and right now means it is happening now.",
   "Raining has no be before it.",
   "Is rain needs the -ing form."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "Negatives",
  "q": "I ___ working today. It is a holiday.",
  "o": [
   "am not",
   "is not",
   "are not",
   "do not"
  ],
  "a": 0,
  "why": "I takes am, so the negative is I am not working.",
  "ar": "I تأخذ am، فالنفي I am not working.",
  "w": [
   "",
   "Is not goes with he, she and it.",
   "Are not goes with you, we and they.",
   "Do not needs a plain verb."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "Spelling",
  "q": "She is ___ lunch with a friend.",
  "o": [
   "having",
   "haveing",
   "have",
   "haves"
  ],
  "a": 0,
  "why": "Have drops the e before -ing: having.",
  "ar": "have تحذف الـ e قبل ing: having.",
  "w": [
   "",
   "Haveing keeps the e, and have drops it before -ing.",
   "Have is the plain verb and needs be before it here.",
   "Haves is not a word."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "Spelling",
  "q": "They are ___ in the ocean.",
  "o": [
   "swimming",
   "swiming",
   "swim",
   "swims"
  ],
  "a": 0,
  "why": "Swim doubles the m: swimming.",
  "ar": "swim تضاعف الحرف m: swimming.",
  "w": [
   "",
   "Swiming has one m, and swim doubles it.",
   "Swim is the plain verb and needs be before it here.",
   "Swims goes with he, she and it in the simple present."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "Questions",
  "q": "___ they playing tennis?",
  "o": [
   "Are",
   "Is",
   "Do",
   "Does"
  ],
  "a": 0,
  "why": "They takes are: Are they playing tennis?",
  "ar": "they تأخذ are: Are they playing tennis?",
  "w": [
   "",
   "Is goes with he, she and it, not with they.",
   "Do needs a plain verb, and playing is the -ing form.",
   "Does goes with he, she and it."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "Simple or continuous",
  "q": "Anita usually relaxes on Saturdays, but today she ___.",
  "o": [
   "is working",
   "works",
   "work",
   "is work"
  ],
  "a": 0,
  "why": "Usually is the simple present, but today is happening now: she is working.",
  "ar": "usually مع المضارع البسيط، لكن today يحدث الآن: she is working.",
  "w": [
   "",
   "Works is the simple present, and today contrasts with usually.",
   "Work is the plain form and needs be before it here.",
   "Is work needs the -ing form."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "Negatives",
  "q": "We ___ not swimming. It is too cold.",
  "o": [
   "are",
   "is",
   "do",
   "am"
  ],
  "a": 0,
  "why": "We takes are: we are not swimming.",
  "ar": "we تأخذ are: we are not swimming.",
  "w": [
   "",
   "Is goes with he, she and it, not with we.",
   "Do needs a plain verb, and swimming is the -ing form.",
   "Am goes with I only."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "Present continuous",
  "q": "Which sentence is correct?",
  "o": [
   "She is working this weekend.",
   "She working this weekend.",
   "She is work this weekend.",
   "She are working this weekend."
  ],
  "a": 0,
  "why": "The present continuous needs be + verb-ing: she is working.",
  "ar": "المضارع المستمر يحتاج be + الفعل مع ing: she is working.",
  "w": [
   "",
   "She working has no be.",
   "She is work needs the -ing form after is.",
   "She are puts are with she."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "Present continuous",
  "q": "Right now I ___ a break.",
  "o": [
   "am taking",
   "take",
   "taking",
   "is taking"
  ],
  "a": 0,
  "why": "I takes am: I am taking a break.",
  "ar": "I تأخذ am: I am taking a break.",
  "w": [
   "",
   "Take is the simple present, and right now means it is happening now.",
   "Taking has no be before it.",
   "Is taking goes with he, she and it, not with I."
  ]
 },
 {
  "id": "g13",
  "kind": "mc",
  "ctx": "Negatives",
  "q": "He ___ working today. He is on holiday.",
  "o": [
   "is not",
   "are not",
   "do not",
   "not"
  ],
  "a": 0,
  "why": "He takes \'is\', so the negative is \'is not\', or isn't.",
  "ar": "he تأخذ is، فالنفي is not أو isn't.",
  "w": [
   "",
   "Are not goes with you, we and they.",
   "Do not needs a plain verb, and working is the -ing form.",
   "Not cannot stand alone before the verb."
  ]
 },
 {
  "id": "g14",
  "kind": "mc",
  "ctx": "Simple or continuous",
  "q": "Which sentence is about right now?",
  "o": [
   "It is snowing in Lake Tahoe.",
   "It usually snows in winter.",
   "It snows every year.",
   "It never snows here."
  ],
  "a": 0,
  "why": "Only the first is happening now: it is snowing.",
  "ar": "الأولى وحدها عن الآن: it is snowing.",
  "w": [
   "",
   "Usually snows is a habit, not something happening now.",
   "Every year is a habit.",
   "Never snows is also a habit."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Weather",
  "q": "Water is falling from the sky all day. It is ___.",
  "o": [
   "rainy",
   "snowy",
   "icy",
   "sunny"
  ],
  "a": 0,
  "why": "Rainy means it rains a lot.",
  "ar": "rainy تعني أن المطر ينزل كثيراً.",
  "w": [
   "",
   "Snowy means it snows.",
   "Icy means covered with ice.",
   "Sunny means the sun is shining."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Weather",
  "q": "White flakes are falling. It is ___.",
  "o": [
   "snowy",
   "rainy",
   "humid",
   "warm"
  ],
  "a": 0,
  "why": "Snowy means it snows.",
  "ar": "snowy تعني أن الثلج ينزل.",
  "w": [
   "",
   "Rainy means it rains.",
   "Humid means the air is wet.",
   "Warm means it is not cold."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Weather",
  "q": "The air is wet and heavy. It is hot and ___.",
  "o": [
   "humid",
   "icy",
   "cool",
   "dry"
  ],
  "a": 0,
  "why": "Humid means the air has a lot of water in it.",
  "ar": "humid تعني أن الهواء فيه رطوبة كثيرة.",
  "w": [
   "",
   "Icy means covered with ice.",
   "Cool means a little cold.",
   "Dry means there is no water in the air."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Weather",
  "q": "It is not hot and not cold. It is ___.",
  "o": [
   "warm",
   "icy",
   "freezing",
   "snowy"
  ],
  "a": 0,
  "why": "Warm is between cool and hot.",
  "ar": "warm بين البارد والحار.",
  "w": [
   "",
   "Icy means covered with ice.",
   "Freezing means very cold.",
   "Snowy means it snows."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Weather",
  "q": "There is ice on the road. It is ___.",
  "o": [
   "icy",
   "humid",
   "sunny",
   "warm"
  ],
  "a": 0,
  "why": "Icy means covered with ice.",
  "ar": "icy تعني مغطى بالجليد.",
  "w": [
   "",
   "Humid means the air is wet.",
   "Sunny means the sun is shining.",
   "Warm means it is not cold."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Weather",
  "q": "You cannot see the sun. It is ___.",
  "o": [
   "cloudy",
   "sunny",
   "dry",
   "warm"
  ],
  "a": 0,
  "why": "Cloudy means there are many clouds.",
  "ar": "cloudy تعني أن الغيوم كثيرة.",
  "w": [
   "",
   "Sunny means there is no cloud.",
   "Dry means there is no rain.",
   "Warm is about heat, not about the sun."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Weekend",
  "q": "Yoko is skiing at a ___ in Lake Tahoe.",
  "o": [
   "ski resort",
   "beach",
   "mall",
   "post office"
  ],
  "a": 0,
  "why": "A ski resort is a place for skiing.",
  "ar": "ski resort مكان للتزلج.",
  "w": [
   "",
   "The beach is sand by the sea, with no snow.",
   "A mall is a building with shops.",
   "A post office sends letters."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Weekend",
  "q": "Bill and Marcos are at the ___, next to the sea.",
  "o": [
   "beach",
   "museum",
   "club",
   "stadium"
  ],
  "a": 0,
  "why": "The beach is the sand next to the sea.",
  "ar": "beach هو الرمل بجانب البحر.",
  "w": [
   "",
   "A museum shows art or objects.",
   "A club is a place people go at night.",
   "A stadium is for sports."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Phones",
  "q": "Anita is listening to her ___.",
  "o": [
   "voicemail",
   "mailbox",
   "radio",
   "alarm"
  ],
  "a": 0,
  "why": "A voicemail is a message you leave on a phone.",
  "ar": "voicemail رسالة تتركها على الهاتف.",
  "w": [
   "",
   "A mailbox is where letters arrive.",
   "A radio plays music and news.",
   "An alarm wakes you at a set time."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Sports",
  "q": "They are doing ___: jumping and stretching to music.",
  "o": [
   "aerobics",
   "karate",
   "bowling",
   "biking"
  ],
  "a": 0,
  "why": "Aerobics is exercise to music.",
  "ar": "aerobics تمارين على الموسيقى.",
  "w": [
   "",
   "Karate is a fighting sport.",
   "Bowling is rolling a ball at pins.",
   "Biking is riding a bicycle."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Sports",
  "q": "They are doing ___: a Japanese fighting sport.",
  "o": [
   "karate",
   "aerobics",
   "running",
   "weight training"
  ],
  "a": 0,
  "why": "Karate is a fighting sport from Japan.",
  "ar": "karate رياضة قتالية من اليابان.",
  "w": [
   "",
   "Aerobics is exercise to music.",
   "Running is moving fast on your feet.",
   "Weight training uses heavy weights."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Sports",
  "q": "They are doing ___: lifting heavy weights.",
  "o": [
   "weight training",
   "bowling",
   "volleyball",
   "biking"
  ],
  "a": 0,
  "why": "Weight training uses heavy weights.",
  "ar": "weight training يستخدم الأثقال.",
  "w": [
   "",
   "Bowling is rolling a ball at pins.",
   "Volleyball is a game with a ball over a net.",
   "Biking is riding a bicycle."
  ]
 },
 {
  "id": "v13",
  "kind": "mc",
  "ctx": "Sports",
  "q": "They are ___: rolling a heavy ball at pins.",
  "o": [
   "bowling",
   "running",
   "swimming",
   "skiing"
  ],
  "a": 0,
  "why": "Bowling: a heavy ball and ten pins.",
  "ar": "bowling: كرة ثقيلة وعشر قوارير.",
  "w": [
   "",
   "Running is moving fast on your feet.",
   "Swimming is in the water.",
   "Skiing is on snow."
  ]
 },
 {
  "id": "v14",
  "kind": "fill",
  "ctx": "Weather",
  "q": "It is not hot and not cold. It is w___.",
  "acc": [
   "warm"
  ],
  "why": "Warm.",
  "ar": "warm."
 },
 {
  "id": "v15",
  "kind": "fill",
  "ctx": "Present continuous",
  "q": "They are ___ (play) tennis in the sun.",
  "acc": [
   "playing"
  ],
  "why": "Play becomes playing.",
  "ar": "play تصبح playing."
 }
]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: three voicemails",
  "ar": "الاستماع: ثلاث رسائل صوتية"
 },
 "lead": {
  "en": "Anita is at work on Saturday while her friends are away for the weekend. Listen to the three voicemails, answer the five questions, then listen again and read the page in the reading.",
  "ar": "أنيتا في العمل يوم السبت بينما أصدقاؤها بعيدون في نهاية الأسبوع. اسمع الرسائل الثلاث، أجب عن الأسئلة الخمسة، ثم اسمع مرة أخرى واقرأ النص."
 },
 "src": {
  "en": "The recording and the questions are. The second recording, the call with Carl and his father, is the third listen-for point below.",
  "ar": "التسجيل والأسئلة والتسجيل الثاني، مكالمة كارل ووالده، هو نقطة الاستماع الثالثة أدناه."
 },
 "people": {
  "Narrator": {
   "en": "Narrator",
   "ar": "الراوي"
  },
  "Yoko": {
   "en": "Yoko, at a ski resort",
   "ar": "يوكو، في منتجع تزلج"
  },
  "Bill": {
   "en": "Bill, at the beach",
   "ar": "بيل، على الشاطئ"
  },
  "Nathan": {
   "en": "Nathan, at the tennis courts",
   "ar": "ناثان، في ملاعب التنس"
  }
 },
 "points": [
  {
   "id": "p1",
   "head": {
    "en": "Listen for the weather",
    "ar": "اسمع الطقس"
   },
   "body": {
    "en": "Each friend is in a different place, and each place has different weather. Listen for snowing, cold and cloudy, and nice and sunny.",
    "ar": "كل صديق في مكان مختلف، ولكل مكان طقس مختلف. اسمع snowing وcold and cloudy وnice and sunny."
   },
   "phrase": "It is snowing right now.",
   "line": "l02",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s6-media1.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s6-media1.mp3"
   },
   "where": {
    "en": "\"It is\" is said quickly as /ɪts/, and the stress is on \"snowing\".",
    "ar": "«It is» بتتقال بسرعة /ɪts/، والنبرة على snowing."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Listen for what each person is doing",
    "ar": "اسمع ما يفعله كل شخص"
   },
   "body": {
    "en": "Every voicemail says what people are doing at that moment: skiing, not swimming, playing tennis, watching. That is the present continuous doing its job.",
    "ar": "كل رسالة تقول ما يفعله الناس في تلك اللحظة: skiing وnot swimming وplaying tennis وwatching. هذا عمل المضارع المستمر."
   },
   "phrase": "We are not swimming. It is too cold.",
   "line": "l03",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s6-media1.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s6-media1.mp3"
   },
   "where": {
    "en": "\"We are not\" runs together, and \"not\" takes the stress so the negative is clear: we are NOT swimming.",
    "ar": "«We are not» بيمشوا مع بعض، و«not» عليها النبرة عشان النفي يبان: we are NOT swimming."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "Listen to a father who knows",
    "ar": "اسمع أباً يعرف الحقيقة"
   },
   "body": {
    "en": "Carl says he is working very hard this semester, and that is true. But right now he is watching baseball, and his father hears it. Listen for the two tenses in one short call.",
    "ar": "كارل يقول إنه يعمل بجد هذا الفصل، وهذا صحيح. لكنه الآن يشاهد البيسبول، ووالده يسمع ذلك. اسمع الزمنين في مكالمة قصيرة."
   },
   "phrase": "Carl's phone call",
   "line": "",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s6-media2.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s6-media2.mp3"
   },
   "where": {
    "en": "The present continuous carries the stress: he is WATCHing baseball, and the words around it are weak.",
    "ar": "المضارع المستمر هو اللي عليه النبرة: he is WATCHing baseball، والكلام حواليه ضعيف."
   }
  }
 ],
 "dlg": {
  "audio": "au-s6-media1.mp3",
  "lines": [
   {
    "id": "l01",
    "start": 0,
    "end": 18.24,
    "who": "Narrator",
    "text": "It is 2:30 p.m. on Saturday, and Anita is at work in San Francisco. She usually relaxes on Saturdays, but she is working this weekend. Right now, she is taking a break and listening to her voicemail. All her friends are having fun.",
    "tip": {
     "en": "Read it as a narrator: even and calm. The day and the time open the scene, and the surprise is that she is WORKING this weekend, so lean on that.",
     "ar": "اقرأها كراوٍ: هادئ ومسطح. اليوم والوقت يفتحان المشهد، والمفاجأة أنها WORKING هذا الأسبوع، فشدّد عليها."
    }
   },
   {
    "id": "l02",
    "start": 18.49,
    "end": 40.41,
    "who": "Yoko",
    "text": "Saturday, 8:45 a.m. Hi Anita, this is Yoko. I am calling from a ski resort in Lake Tahoe. Lisa and I are skiing today. It is so beautiful here, and there is lots of snow. It is snowing right now. I am sorry you are working. What is the weather like in San Francisco? Give me a call. Bye.",
    "tip": {
     "en": "Yoko is happy and quick. Stress SKIING and LOTS of snow, keep sorry you are working soft, and let the question about San Francisco rise at the end.",
     "ar": "يوكو سعيدة وسريعة. شدّد على SKIING و LOTS of snow، وقل sorry you are working بهدوء، ودع سؤال سان فرانسيسكو يرتفع في النهاية."
    }
   },
   {
    "id": "l03",
    "start": 40.66,
    "end": 54.54,
    "who": "Bill",
    "text": "Saturday, 10:20 a.m. Hi, it is Bill. Listen, Marcos and I are at the beach in Santa Cruz. Come and join us. Do not worry, we are not swimming. It is too cold and cloudy. See you.",
    "tip": {
     "en": "Bill is relaxed, and the whole message is an invitation. Do not worry is quick and light, and COLD is the strong word that explains why they are not swimming.",
     "ar": "بيل هادئ والرسالة كلها دعوة. Do not worry سريعة وخفيفة، و COLD هي الكلمة القوية التي تفسر لماذا لا يسبحون."
    }
   },
   {
    "id": "l04",
    "start": 54.79,
    "end": 70.39,
    "who": "Nathan",
    "text": "Saturday, 11:15 a.m. Hey Anita, this is Nathan. I am in San Jose with Katie and Rob. They are playing tennis, and I am watching. It is nice and sunny. I hope it is not raining there. Call me. Bye.",
    "tip": {
     "en": "Nathan is bright and chatty. Stress SUNNY, and let the hope that it is not raining there fall a little, the way a real wish does.",
     "ar": "ناثان مشرق وودود. شدّد على SUNNY، ودع الأمل ألا تمطر هناك ينزل قليلاً كما يفعل التمني الحقيقي."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "g1", "item": "people",
   "q": {"en": "How many speakers are there?", "ar": "كم متحدثاً هناك؟"},
   "o": ["Four", "Three", "Two"],
   "a": 0,
   "why": {"en": "The narrator, then Yoko, Bill and Nathan: four speakers.", "ar": "الراوي، وبعده يوكو وبيل وناثان: أربعة متحدثين."}
  },
  {
   "id": "g2", "item": "relationship",
   "q": {"en": "What is the relationship between them?", "ar": "إيه علاقة المتحدثين ببعض؟"},
   "o": ["Friends", "A teacher and her students", "Colleagues at work"],
   "a": 0,
   "why": {"en": "They are friends: they invite Anita to join them and ask about her weekend.", "ar": "أصحاب: بيعزموا أنيتا تنضم ليهم وبيعرفوا عن ويك إندها."}
  },
  {
   "id": "g3", "item": "channel",
   "q": {"en": "Are they talking face to face or on the phone?", "ar": "بيتكلموا وش لوش ولا على التليفون؟"},
   "o": ["On the phone", "Face to face", "On the radio"],
   "a": 0,
   "why": {"en": "They are voicemail messages, so on the phone, not face to face.", "ar": "رسايل فويس ميل، يعني على التليفون مش وش لوش."}
  },
  {
   "id": "q1",
   "item": "count",
   "q": {
    "en": "How many voicemails does Anita listen to?",
    "ar": "كم رسالة صوتية تسمع أنيتا؟"
   },
   "o": [
    "Three",
    "Two",
    "Four"
   ],
   "a": 0,
   "why": {
    "en": "Three: Yoko, Bill and Nathan.",
    "ar": "ثلاث: يوكو وبيل وناثان."
   }
  },
  {
   "id": "q2",
   "item": "yoko",
   "q": {
    "en": "What is Yoko doing today?",
    "ar": "ماذا تفعل يوكو اليوم؟"
   },
   "o": [
    "She is skiing at a ski resort",
    "She is swimming at the beach",
    "She is playing tennis"
   ],
   "a": 0,
   "why": {
    "en": "She is calling from a ski resort in Lake Tahoe, and she and Lisa are skiing.",
    "ar": "تتصل من منتجع تزلج في بحيرة تاهو، وهي وليزا تتزلجان."
   }
  },
  {
   "id": "q3",
   "item": "weather",
   "q": {
    "en": "What is the weather like at the beach in Santa Cruz?",
    "ar": "كيف الطقس على الشاطئ في سانتا كروز؟"
   },
   "o": [
    "Cold and cloudy",
    "Hot and sunny",
    "Snowing"
   ],
   "a": 0,
   "why": {
    "en": "Bill says it is too cold and cloudy, so they are not swimming.",
    "ar": "يقول بيل إن الجو بارد وغائم، لذلك لا يسبحان."
   }
  },
  {
   "id": "q4",
   "item": "nathan",
   "q": {
    "en": "What are Katie and Rob doing?",
    "ar": "ماذا تفعل كاتي وروب؟"
   },
   "o": [
    "They are playing tennis",
    "They are watching TV",
    "They are swimming"
   ],
   "a": 0,
   "why": {
    "en": "Nathan says they are playing tennis and he is watching.",
    "ar": "يقول ناثان إنهما يلعبان التنس وهو يشاهد."
   }
  },
  {
   "id": "q5",
   "item": "anita",
   "q": {
    "en": "Where is Anita, and what is she doing?",
    "ar": "أين أنيتا، وماذا تفعل؟"
   },
   "o": [
    "At work in San Francisco; she is working this weekend",
    "At the beach with Bill",
    "At home, relaxing"
   ],
   "a": 0,
   "why": {
    "en": "She usually relaxes on Saturdays, but she is at work in San Francisco this weekend.",
    "ar": "عادة تستريح السبت، لكنها في العمل في سان فرانسيسكو هذا الأسبوع."
   }
  }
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
 'At four o\'clock Nadia finishes work. It is raining in the city and she does not have an umbrella. She is standing at the bus stop when her phone rings. It is salma. "We are having dinner at the fish restaurant tonight. Are you coming?" Nadia is smiling for the first time all day. "I am coming," she says. "I am not working tomorrow."'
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
 starters: ['Right now I am …', 'My friend is …', 'They are not …', 'It is … today…', 'At the moment I am not …'],
 phrases: ['i am', 'is working', 'is playing', 'are not', 'is not', 'it is raining', 'right now', 'at the moment', 'today'],
 model: [
 'It is saturday afternoon and I am at home.',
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
 src: { en: 'The recording is the call with Carl and his father.', ar: 'التسجيل هو مكالمة كارل ووالده، من الجلسة.' }
};

/* ---------- 8. PREPARATION FOR SESSION 7 ---------- */
window.PREP = {
 "next": 7,
 "vocab": [
  {
   "en": "How much is this?",
   "ar": "بكم هذا؟",
   "pct": 100,
   "ex": "How much is this bag?",
   "src": "session-t"
  },
  {
   "en": "How much are these?",
   "ar": "بكم هذه؟",
   "pct": 85,
   "ex": "How much are these shoes?",
   "src": "session-t"
  },
  {
   "en": "I am looking for a jacket.",
   "ar": "أبحث عن جاكيت.",
   "pct": 70,
   "ex": "I am looking for a jacket for the winter.",
   "src": "auth"
  },
  {
   "en": "What are you doing now?",
   "ar": "ماذا تفعل الآن؟",
   "pct": 55,
   "ex": "What are you doing now? Are you busy?",
   "src": "session"
  },
  {
   "en": "It is rainy.",
   "ar": "الجو ممطر.",
   "pct": 40,
   "ex": "Take an umbrella, it is rainy.",
   "src": "session"
  }
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "Which word means \"بكم هذا؟\"?",
   "o": [
    "How much are these?",
    "What are you doing now?",
    "I am looking for a jacket.",
    "How much is this?"
   ],
   "a": 3,
   "why": {
    "en": "How much is this? means بكم هذا؟.",
    "ar": "How much is this? معناها بكم هذا؟."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"بكم هذه؟\"?",
   "o": [
    "I am looking for a jacket.",
    "How much are these?",
    "How much is this?",
    "What are you doing now?"
   ],
   "a": 1,
   "why": {
    "en": "How much are these? means بكم هذه؟.",
    "ar": "How much are these? معناها بكم هذه؟."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"أبحث عن جاكيت.\"?",
   "o": [
    "What are you doing now?",
    "I am looking for a jacket.",
    "How much is this?",
    "How much are these?"
   ],
   "a": 1,
   "why": {
    "en": "I am looking for a jacket. means أبحث عن جاكيت..",
    "ar": "I am looking for a jacket. معناها أبحث عن جاكيت.."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"ماذا تفعل الآن؟\"?",
   "o": [
    "I am looking for a jacket.",
    "How much are these?",
    "What are you doing now?",
    "How much is this?"
   ],
   "a": 2,
   "why": {
    "en": "What are you doing now? means ماذا تفعل الآن؟.",
    "ar": "What are you doing now? معناها ماذا تفعل الآن؟."
   }
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "dialogue": [
  {
   "who": "Walid",
   "text": "I am looking for a jacket.",
   "ar": "أنا بدور على جاكيت.",
   "audio": "prep-l2s6-s01.mp3"
  },
  {
   "who": "Amira",
   "text": "How much is this one?",
   "ar": "ده بكام؟",
   "audio": "prep-l2s6-s02.mp3"
  },
  {
   "who": "Walid",
   "text": "And how much are these shoes?",
   "ar": "والجزمة دي بكام؟",
   "audio": "prep-l2s6-s03.mp3"
  },
  {
   "who": "Amira",
   "text": "It is rainy today, so take the coat too.",
   "ar": "النهاردة مطرة، خد البالطو كمان.",
   "audio": "prep-l2s6-s04.mp3"
  }
 ],
 "marks": [
  "What are you doing",
  "right now",
  "is working",
  "are playing",
  "how much"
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
   "en": "2 people speak: Walid and Amira.",
   "ar": "2 أشخاص بيتكلموا: Walid و Amira."
  }
 },
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Walid",
    "Amira",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Walid speaks first.",
    "ar": "Walid هو أول من يتكلم."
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
    "en": "Two people speak: Walid and Amira.",
    "ar": "شخصان يتكلمان: Walid وAmira."
   }
  }
 ],
 "title": {
  "en": "Words to memorise before the next session",
  "ar": "كلمات تحفظها قبل الجلسة الجاية"
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {
   "en": "Before the next session",
   "ar": "قبل الجلسة القادمة"
  },
  "file": "l2s6-prep-v2.mp4",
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
 }
};


/* Spaced retrieval: drawn item by item from the earlier sessions of this track, with the same answers
   and the same reasons those sessions use. */
window.RETRIEVAL = {
 "title": {
  "en": "Spaced retrieval",
  "ar": "الاسترجاع المتباعد"
 },
 "intro": {
  "en": "Language from earlier sessions and earlier levels, in situations it has never been in. Answer from memory first: the reasons come after you answer.",
  "ar": "لغة من جلسات ومستويات فاتت، في مواقف عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد الإجابة."
 },
 "pools": {
  "d1": {
   "from": {
    "en": "L2S5, L2S4",
    "ar": "جلسات فاتت"
   },
   "items": [
    {
     "id": "l2s5-g1",
     "q": "___ time does the concert start?",
     "o": [
      "What",
      "Which",
      "How",
      "Who"
     ],
     "a": 0,
     "why": {
      "en": "We ask What time. ? for the clock time.",
      "ar": "نسأل What time. ? عن الساعة."
     }
    },
    {
     "id": "l2s5-g2",
     "q": "The concert starts ___ 7:30.",
     "o": [
      "at",
      "in",
      "on",
      "to"
     ],
     "a": 0,
     "why": {
      "en": "A clock time takes at: at 7:30, at noon, at midnight.",
      "ar": "الساعة تأخذ at: at 7:30، at noon، at midnight."
     }
    },
    {
     "id": "l2s5-g3",
     "q": "The match is ___ Saturday.",
     "o": [
      "on",
      "in",
      "at",
      "to"
     ],
     "a": 0,
     "why": {
      "en": "A day takes on: on Saturday, on Friday night.",
      "ar": "اليوم يأخذ on: on Saturday، on Friday night."
     }
    },
    {
     "id": "l2s4-g1",
     "q": "___ a big supermarket in Parkview.",
     "o": [
      "There's",
      "There are",
      "It has",
      "They have"
     ],
     "a": 0,
     "why": {
      "en": "One supermarket, so we use the singular: There's a big supermarket.",
      "ar": "سوق واحد كبير، لذلك نستخدم المفرد: There's a big supermarket."
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "L2S3, L2S2",
    "ar": "جلسات أقدم"
   },
   "items": [
    {
     "id": "l2s3-g1",
     "q": "___ do you do after class? \"I usually go home.\"",
     "o": [
      "What",
      "Where",
      "When",
      "Who"
     ],
     "a": 0,
     "why": {
      "en": "The answer describes an activity, so the question word is What.",
      "ar": "الإجابة تصف نشاطاً، فكلمة السؤال هي What."
     }
    },
    {
     "id": "l2s3-g2",
     "q": "Which is the softer second question?",
     "o": [
      "I mean, do you go somewhere nice?",
      "Where you go?",
      "You go somewhere nice?",
      "Do you go somewhere nice you?"
     ],
     "a": 0,
     "why": {
      "en": "The second question starts with \"I mean,\" and keeps the question word order.",
      "ar": "السؤال الثاني يبدأ بـ I mean ويحافظ على ترتيب السؤال."
     }
    },
    {
     "id": "l2s2-v1",
     "q": "Which show tells you what happened in the world today?",
     "o": [
      "the news",
      "a sitcom",
      "a cartoon",
      "a game show"
     ],
     "a": 0,
     "why": {
      "en": "The news reports what happened. A sitcom is a funny story with the same people every week.",
      "ar": "النشرة الإخبارية تنقل ما حدث. أما sitcom فهي قصة كوميدية بنفس الأشخاص كل أسبوع."
     }
    },
    {
     "id": "l2s2-v2",
     "q": "My mother never misses her ___. It is a long drama about one family.",
     "o": [
      "soap opera",
      "documentary",
      "game show",
      "talk show"
     ],
     "a": 0,
     "why": {
      "en": "A soap opera is a long drama about the same family or group.",
      "ar": "soap opera دراما طويلة عن نفس العائلة أو المجموعة."
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "L2S1",
    "ar": "مستويات أقدم"
   },
   "items": [
    {
     "id": "l2s1-p1",
     "q": "___ do you meet your friends? \"Once or twice a week.\"",
     "o": [
      "How often",
      "How many",
      "How long",
      "Who"
     ],
     "a": 0,
     "why": {
      "en": "\"Once or twice a week\" says how many times, so the question is How often.",
      "ar": "\"Once or twice a week\" تدل على عدد المرات، لذلك السؤال هو How often."
     }
    },
    {
     "id": "l2s1-p2",
     "q": "___ do you usually have lunch? \"At two o'clock.\"",
     "o": [
      "When",
      "Where",
      "Who",
      "How often"
     ],
     "a": 0,
     "why": {
      "en": "A time answer needs When. Where asks about a place.",
      "ar": "الإجابة بوقت تحتاج إلى When، أما Where فتسأل عن المكان."
     }
    }
   ]
  }
 }
};
