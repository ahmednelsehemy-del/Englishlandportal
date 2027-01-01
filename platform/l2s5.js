/* Level 2, Session 5. The content file for one session, fetched when a student opens it.
 Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l2s5';
window.SESSION_LEVEL = 2;
window.SESSION_N = 5;
/* English Land, Level 2, Session 5. Content module.
 src: "session" = from Session5.file, "session-t" = transcribed from a picture,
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
 n: 5,
 title: { en: 'Time and events: me too, me neither', ar: 'الوقت والمناسبات: أنا أيضاً' },
 unit: { en: 'Lessons B and C: What time is it? / Me too, me neither', ar: 'الوحدة 6، الدرسان B وC: كم الساعة؟ / أنا أيضاً' }
 },
 sessions: [
 { n: 1, title: { en: 'Free time: going out', ar: 'وقت الفراغ: الخروج' }, src: 'session' },
 { n: 2, title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' }, src: 'session' },
 { n: 3, title: { en: 'After class: what people usually do', ar: 'بعد الحصة: ماذا يفعل الناس عادة' }, src: 'session' },
 { n: 4, title: { en: 'Neighborhoods: nice places', ar: 'الأحياء: أماكن جميلة' }, src: 'session' },
 { n: 5, title: { en: 'Time and events: me too, me neither', ar: 'الوقت والمناسبات: أنا أيضاً' }, src: 'session' },
 { n: 6, title: { en: 'Session 6', ar: 'الجلسة 6' } },
 { n: 7, title: { en: 'Session 7', ar: 'الجلسة 7' } }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. STUDY (the lecture) ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: let us play', ar: 'التحضير: لنلعب' },
 lead: { en: 'We start with a game in class. Then, in pairs: what is on in your city this weekend? Say one event you would like to go to, and what time it starts.', ar: 'نبدأ بلعبة في الحصة. ثم في أزواج: ما الفعاليات في مدينتك هذا الأسبوع؟ قل فعالية واحدة تود الذهاب إليها، ووقت بدايتها.' },
 ask: ['What time do you usually go out?', 'What is on in your city this weekend?', 'Do you like to arrive early, on time, or late?'],
 tell: ['Tell the class one thing your partner does at the weekend.'],
 linkLabel: { en: 'Open the game', ar: 'افتح اللعبة' } },

 { id: 'clock', type: 'pics', src: 'session',
 title: { en: 'What time is it?', ar: 'كم الساعة؟' },
 lead: { en: 'Eight clocks. In class you read them one by one: It is eleven o clock. It is ten thirty. The next card gives you the words for every time you need.', ar: 'ثماني ساعات. في الحصة تقرأها واحدة واحدة: إنها الحادية عشرة تماماً. إنها العاشرة والنصف. البطاقة التالية تعطيك كلمات كل وقت تحتاجه.' },
 figs: [
 { img: 'img-s5-image3.webp',
 cap: { en: 'Four clocks: two digital, an alarm clock and a tablet.', ar: 'أربع ساعات: ساعتان رقميتان، وساعة منبه، وجهاز لوحي.' } },
 { img: 'img-s5-image4.webp',
 cap: { en: 'Four more: a pocket watch, a phone, a bedside clock and a wall clock.', ar: 'أربع أخرى: ساعة جيب، وهاتف، وساعة بجوار السرير، وساعة حائط.' } }
 ], },

 { id: 'times', type: 'phrases', src: 'session-t',
 title: { en: 'Saying the time', ar: 'قول الوقت' },
 lead: { en: 'Most times have two ways: the number, or past and to. Say each one out loud, then use it in a sentence about your own week.', ar: 'لمعظم الأوقات طريقتان: الرقم، أو past و to. الكلمات هنا منقولة في الحصة تقول كل واحدة، ثم تستخدمها في جملة عن أسبوعك.' },
 items: [
 { en: 'It is eleven (o clock).', ar: 'إنها الحادية عشرة تماماً.', ex: 'The play starts at eleven o clock.' },
 { en: 'It is two-oh-five. / It is five after two.', ar: 'إنها الثانية وخمس دقائق.', ex: 'It is two-oh-five. We are late.' },
 { en: 'It is four-fifteen. / It is a quarter after four.', ar: 'إنها الرابعة والربع.', ex: 'The cafe opens at four-fifteen.' },
 { en: 'It is ten-thirty.', ar: 'إنها العاشرة والنصف.', ex: 'I finish work at ten-thirty.' },
 { en: 'It is six-forty-five. / It is a quarter to seven.', ar: 'إنها السادسة وخمس وأربعون دقيقة، أي السابعة إلا ربعاً.', ex: 'It is a quarter to seven. The concert starts in fifteen minutes.' },
 { en: 'It is eight-fifty. / It is ten to nine.', ar: 'إنها الثامنة وخمسون، أي التاسعة إلا عشر دقائق.', ex: 'It is ten to nine. We must go now.' },
 { en: 'It is twelve a.m. / It is midnight.', ar: 'إنها الثانية عشرة ليلاً، أي منتصف الليل.', ex: 'The club closes at midnight.' },
 { en: 'It is twelve p.m. / It is noon.', ar: 'إنها الثانية عشرة ظهراً، أي الظهر.', ex: 'The exhibit opens at noon.' }
 ] },

 { id: 'asktime', type: 'pics', src: 'session-t',
 title: { en: 'Ask a partner about the time', ar: 'اسأل زميلك عن الوقت' },
 lead: { en: 'Exercise B, pair work. The eight clocks show 5:15, 8:30, 7:00, 12:00 p.m., 1:05, 12:00 a.m., 9:45 and 3:40. In class you take turns: What time is it? It is a quarter after five.', ar: 'التمرين B، عمل في أزواج. الساعات الثماني تُظهر 5:15 و8:30 و7:00 و12:00 ظهراً و1:05 و12:00 ليلاً و9:45 و3:40. في الحصة تتبادلان السؤال: كم الساعة؟ إنها الخامسة والربع.' },
 figs: [
 { img: 'img-s5-image14.webp',
 cap: { en: 'The eight clocks of exercise B.', ar: 'الساعات الثماني للتمرين B، من الجلسة.' } }
 ], },

 { id: 'weekend', type: 'pics', src: 'session',
 title: { en: 'What is on this weekend?', ar: 'ما الفعاليات هذا الأسبوع؟' },
 lead: { en: 'Listen to the radio show and complete the chart. The answers, from the recording: the concert is at the park and starts at 5:30 p.m. The art exhibit is at the museum, all afternoon on Sunday, and starts at 12:00 noon. The soccer match is at the stadium at 3:30, not at 3:00. The play is at the city theatre on Saturday night and starts at 7:45.', ar: 'اسمع البرنامج الإذاعي وأكمل الجدول. الإجابات من التسجيل: الحفل في الحديقة ويبدأ 5:30 مساءً. معرض الفنون في المتحف طوال عصر الأحد ويبدأ 12:00 ظهراً. مباراة كرة القدم في الاستاد 3:30 وليس 3:00. المسرحية في مسرح المدينة ليلة السبت وتبدأ 7:45.' },
 figs: [
 { img: 'img-s5-image15.webp',
 cap: { en: 'The chart: event, where it is, what time it starts.', ar: 'الجدول: الفعالية، مكانها، ووقت بدايتها.' } }
 ], },

 { id: 'concert', type: 'pics', src: 'session',
 title: { en: 'What time is the concert?', ar: 'في أي ساعة الحفل؟' },
 lead: { en: 'Kyle invites Erin to a free concert at the park. Watch how they find a time that works for both: the concert starts at 7:30, it is 5:30 now, she finishes at about 6:00, so they meet at 7:00, and then earlier, around 6:45, because there are not usually many seats.', ar: 'كايل يدعو إيرين إلى حفل مجاني في الحديقة. لاحظ كيف وجدا وقتاً يناسب الاثنين: الحفل يبدأ 7:30، والساعة الآن 5:30، وهي تنتهي حوالي 6:00، فيتقابلان 7:00، ثم يقدمان الموعد إلى 6:45 لأن المقاعد لا تكون كثيرة عادة.' },
 figs: [
 { img: 'img-s5-image17.webp',
 cap: { en: 'The conversation from, with the times underlined in the reading.', ar: 'المحادثة من، والأوقات مسطّرة في النص.' } }
 ], },

 { id: 'metoo', type: 'phrases', src: 'session-t',
 title: { en: 'Me too and me neither', ar: 'أنا أيضاً' },
 lead: { en: 'Me too answers a positive sentence. Me neither answers a negative one. Two more lines from the cafe conversation, both useful every day.', ar: 'me too ترد على جملة مثبتة، وme neither ترد على جملة منفية. وفي البطاقة سطران آخران من محادثة المقهى، كلاهما مفيد كل يوم.' },
 items: [
 { en: 'I am starving. / Me too.', ar: 'أنا جائع جداً. / وأنا أيضاً.', ex: 'Positive sentence, so me too.' },
 { en: 'I do not usually have breakfast. / No, me neither.', ar: 'لا أفطر عادة. / ولا أنا.', ex: 'Negative sentence, so me neither.' },
 { en: 'I do not have a lot of money with me. / No, me neither.', ar: 'ليس معي مال كثير. / ولا أنا.', ex: 'Negative, so me neither.' },
 { en: 'I really like outdoor cafes. / Me too.', ar: 'أحب المقاهي المفتوحة جداً. / وأنا أيضاً.', ex: 'Positive, so me too.' },
 { en: 'It is on me today.', ar: 'الحساب عليّ اليوم.', ex: 'You say this when you pay for your friend.' },
 { en: 'In that case, let us go there.', ar: 'في هذه الحالة، لنذهب إلى هناك.', ex: 'You say this when you agree after hearing a reason.' }
 ] },

 { id: 'metooex', type: 'pics', src: 'session-t',
 title: { en: 'Write me too or me neither', ar: 'اكتب me too أو me neither' },
 lead: { en: 'Exercise D. The answers, in order: me too, me neither, me neither, me too, me neither, me too. Read each first sentence and ask: is it positive or negative?', ar: 'التمرين D. الإجابات بالترتيب: me too، me neither، me neither، me too، me neither، me too. اقرأ الجملة الأولى واسأل: هل هي مثبتة أم منفية؟' },
 figs: [
 { img: 'img-s5-image19.webp',
 cap: { en: 'Exercise D, six short conversations.', ar: 'التمرين D، ست محادثات قصيرة، من الجلسة.' } }
 ], },

 { id: 'plan', type: 'class', src: 'session-t',
 title: { en: 'Plan with a partner', ar: 'خطّط مع زميلك' },
 lead: { en: 'Pair work C in the reading. Choose one of the three situations, make suggestions and choose a place to go together. In class you do the same with a partner, out loud, using the times you have just practised.', ar: 'العمل في أزواج C في النص. اختر واحدة من المواقف الثلاثة، واقترح، واختارا معاً مكاناً للذهاب. في الحصة تفعل الشيء نفسه مع زميلك بصوت عالٍ، مستخدماً الأوقات التي تدربت عليها. المواقف الثلاثة منقولة من صورة الجلسة.' },
 ask: [
 'It is a beautiful day. Choose a place to sit in the sun.',
 'It is friday night. Choose a place to have some fun.',
 'It is noon and you are hungry. Choose a place to eat together.'
 ],
 tell: ['Say what time you will meet, and why you chose that place.'] },

 { id: 'goth', type: 'pics', src: 'session-t',
 title: { en: 'Let us go there', ar: 'لنذهب إلى هناك' },
 lead: { en: 'Three pairs of people choose a place to go. The answers: 1 a, to shop. 2 a, to have fun. 3 b, to eat. Listen for the reason each time: big department stores are always busy, Jen is not a fan of jazz, and Michael never eats fast food.', ar: 'ثلاثة أزواج يختارون مكاناً للذهاب. الإجابات: 1 a للتسوق، 2 a للترفيه، 3 b للأكل. اسمع السبب في كل مرة: المتاجر الكبيرة دائماً مزدحمة، وجين لا تحب الجاز، ومايكل لا يأكل الطعام السريع أبداً.' },
 figs: [
 { img: 'img-s5-image20.webp',
 cap: { en: 'Exercise A: circle a or b for each pair.', ar: 'التمرين A: ضع دائرة حول a أو b لكل زوج.' } }
 ], },

 { id: 'discuss', type: 'class', src: 'auth',
 title: { en: 'In class: discuss with a partner', ar: 'في الحصة: ناقش مع زميلك' },
 lead: { en: 'You will do this in pairs in the live session. Read the questions now so you are ready. They use the language you have just practised.', ar: 'ستفعل هذا في أزواج في الحصة. اقرأ الأسئلة الآن لتكون مستعداً. الأسئلة دي مكتوبة للجلسة دي، على اللغة اللي اتدربت عليها للتو.' },
 ask: [
 'What time do you usually wake up?',
 'Are you a morning person or a night owl?',
 'Do you like to sleep in at the weekend?',
 'Do you always arrive on time, or do you sometimes oversleep?',
 'If you can go to an event this weekend, where will you go, and what time does it start?',
 'What was the last event you went to? Who did you go with?'
 ],
 tell: ['Tell the class about your partner\'s plan for the weekend.', 'Which answer from your partner was different from yours?'] },

 {"id": "g1", "type": "game", "title": {"en": "Game: present simple, choose the verb", "ar": "لعبة: المضارع البسيط، اختار الفعل"}, "lead": {"en": "The game. This session links to a Present Simple quiz game; these are that game's own sentences, typed and checked on this card.", "ar": "لعبة الجلسة، بتتلعب هنا. الجلسة بيحط لينك لعبة Present Simple؛ دي جمل اللعبة نفسها، بتتكتب وبتتصحح على الكارت ده."}, "rules": {"en": "Type the missing words, then check. One point for each right answer, and you can play again.", "ar": "اكتب الكلمات الناقصة، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."}, "qs": [{"q": "My mother ______ my favourite person.", "a": "is", "why": {"en": "My mother is she, so is.", "ar": "My mother يعني she، فـ is."}}, {"q": "Can you ______ a picture of me?", "a": "draw", "why": {"en": "After can the verb is bare: draw.", "ar": "بعد can الفعل من غير إضافات: draw."}}, {"q": "Elsa ______ Ice and Snow powers.", "a": "has", "why": {"en": "Elsa is she, so has.", "ar": "Elsa يعني she، فـ has."}}, {"q": "He ______ eating burgers.", "a": "loves", "why": {"en": "He takes the -s: loves.", "ar": "He بتاخد s: loves."}}, {"q": "He ______ like seafood.", "a": "doesn't", "why": {"en": "A negative with he: doesn't.", "ar": "النفي مع he: doesn't."}}, {"q": "Luffy ______ very hungry!", "a": "is", "why": {"en": "Luffy is he, so is.", "ar": "Luffy يعني he، فـ is."}}, {"q": "My cat ______ want to take a bath.", "a": "doesn't", "why": {"en": "A negative with my cat: doesn't.", "ar": "النفي مع my cat: doesn't."}}, {"q": "Moana ______ want to stay on the island.", "a": "doesn't", "why": {"en": "A negative with Moana: doesn't.", "ar": "النفي مع Moana: doesn't."}}]},
 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Listening: the recording in the listening part again, and answer its questions without the transcript.', ar: 'استماع: التسجيل في جزء الاستماع تاني، وجاوب أسئلته من غير النص.' },
 { en: 'Say the time out loud every time you look at a clock today. Use the two ways: the number, and past or to.', ar: 'قل الوقت بصوت عالٍ كل مرة تنظر فيها إلى ساعة اليوم. استخدم الطريقتين: الرقم، وpast أو to.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Shadowing: listen again and speak with the recording.', ar: 'التظليل الصوتي: اسمع مرة أخرى وتحدث مع التسجيل.' },
 { en: 'Prepare a short talk about what you are doing right now. You will give it in class.', ar: 'حضّر حديثاً قصيراً عما تفعله الآن. ستقدمه في الحصة.' }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
const fl = (id, ctx, q, acc, why, ar) => ({ id, kind: 'fill', ctx, q, acc, why, ar });
window.PRACTICE = {
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: "Grammar only: telling the time, the prepositions at, on and in, questions with when and what time, and me too and me neither.", ar: "قواعد بس: الساعة، وحروف الجر at و on و in، والأسئلة بـ when و what time، و me too و me neither." },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: "Words only: the events and the places, the concert, the exhibit and the match, and the words for time and tickets.", ar: "كلمات بس: المناسبات والأماكن، الحفلة والمعرض والماتش، وكلمات الوقت والتذاكر." },
 pass: 0.7, draw: 15,
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "Telling the time",
  "q": "___ time does the concert start?",
  "o": [
   "What",
   "Which",
   "How",
   "Who"
  ],
  "a": 0,
  "why": "We ask What time. ? for the clock time.",
  "ar": "نسأل What time. ? عن الساعة.",
  "w": [
   "",
   "Which time is not used to ask the clock time.",
   "How asks about a way or a state, not about the clock.",
   "Who asks about a person."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "Prepositions of time",
  "q": "The concert starts ___ 7:30.",
  "o": [
   "at",
   "in",
   "on",
   "to"
  ],
  "a": 0,
  "why": "A clock time takes at: at 7:30, at noon, at midnight.",
  "ar": "الساعة تأخذ at: at 7:30، at noon، at midnight.",
  "w": [
   "",
   "In is used with parts of the day and with months.",
   "On is used with days and dates.",
   "To is not used before a clock time."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "Prepositions of time",
  "q": "The match is ___ Saturday.",
  "o": [
   "on",
   "in",
   "at",
   "to"
  ],
  "a": 0,
  "why": "A day takes on: on Saturday, on Friday night.",
  "ar": "اليوم يأخذ on: on Saturday، on Friday night.",
  "w": [
   "",
   "In is used with months and parts of the day.",
   "At is used with a clock time.",
   "To is not used with days."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "Prepositions of time",
  "q": "The exhibit is open ___ the afternoon.",
  "o": [
   "in",
   "on",
   "at",
   "to"
  ],
  "a": 0,
  "why": "A part of the day takes in: in the morning, in the afternoon, in the evening. But at night.",
  "ar": "جزء اليوم يأخذ in: in the morning، in the afternoon، in the evening، لكن at night.",
  "w": [
   "",
   "On is used with days and dates.",
   "At is used with a clock time, and at night is the exception.",
   "To is not used with parts of the day."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "Telling the time",
  "q": "It is 6:45. It is a quarter ___ seven.",
  "o": [
   "to",
   "after",
   "past",
   "at"
  ],
  "a": 0,
  "why": "Before the hour we say to: a quarter to seven is 6:45.",
  "ar": "قبل الساعة نقول to: a quarter to seven هي 6:45.",
  "w": [
   "",
   "After would mean 6:45 is after seven, and it is before.",
   "Past is used after the hour, as in a quarter past six.",
   "At is not used in this phrase."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "Telling the time",
  "q": "It is 4:15. It is a quarter ___ four.",
  "o": [
   "after",
   "to",
   "before",
   "at"
  ],
  "a": 0,
  "why": "After the hour we say after: a quarter after four. Past is also correct.",
  "ar": "بعد الساعة نقول after كما في الجلسة: a quarter after four، وpast صحيحة أيضاً.",
  "w": [
   "",
   "To is used before the hour, as in a quarter to five.",
   "Before is not used in this phrase.",
   "At is not used in this phrase."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "Me too / me neither",
  "q": "A: I am really hungry. B: ___",
  "o": [
   "Me too.",
   "Me neither.",
   "Me not.",
   "Not me."
  ],
  "a": 0,
  "why": "The sentence is positive, so we answer Me too.",
  "ar": "الجملة مثبتة، لذلك نجيب Me too.",
  "w": [
   "",
   "Me neither answers a negative sentence.",
   "Me not is not English.",
   "Not me is not used to agree."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "Me too / me neither",
  "q": "A: I do not have a lot of money with me. B: ___",
  "o": [
   "Me neither.",
   "Me too.",
   "So do I.",
   "Me no."
  ],
  "a": 0,
  "why": "The sentence is negative, so we answer Me neither.",
  "ar": "الجملة منفية، لذلك نجيب Me neither.",
  "w": [
   "",
   "Me too answers a positive sentence.",
   "So do I agrees with a positive sentence with do.",
   "Me no is not English."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "Me too / me neither",
  "q": "A: I never eat fast food. B: No, ___",
  "o": [
   "me neither.",
   "me too.",
   "I do.",
   "me either."
  ],
  "a": 0,
  "why": "Never makes the sentence negative, so No, me neither.",
  "ar": "never تجعل الجملة منفية، فنقول No, me neither.",
  "w": [
   "",
   "Me too answers a positive sentence, and never makes this one negative.",
   "I do is positive.",
   "Me either is not the phrase; the phrase is me neither."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "Telling the time",
  "q": "It is 12:00 at night. It is ___.",
  "o": [
   "midnight",
   "noon",
   "the afternoon",
   "the morning"
  ],
  "a": 0,
  "why": "Twelve at night is twelve a.m., or midnight.",
  "ar": "الثانية عشرة ليلاً هي twelve a.m. أو midnight.",
  "w": [
   "",
   "Noon is twelve in the day.",
   "The afternoon is after noon.",
   "The morning is before noon."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "Telling the time",
  "q": "It is 12:00 in the day. It is ___.",
  "o": [
   "noon",
   "midnight",
   "the evening",
   "night"
  ],
  "a": 0,
  "why": "Twelve in the day is twelve p.m., or noon.",
  "ar": "الثانية عشرة نهاراً هي twelve p.m. أو noon.",
  "w": [
   "",
   "Midnight is twelve at night.",
   "The evening is before midnight.",
   "Night is when it is dark, not the exact hour."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "Questions",
  "q": "What time ___ they meet?",
  "o": [
   "do",
   "does",
   "is",
   "are"
  ],
  "a": 0,
  "why": "They takes do: What time do they meet?",
  "ar": "they تأخذ do: What time do they meet?",
  "w": [
   "",
   "Does goes with he, she and it.",
   "Is would need an -ing form or an adjective.",
   "Are would need an -ing form."
  ]
 },
 {
  "id": "g13",
  "kind": "mc",
  "ctx": "Prepositions of time",
  "q": "She finishes work ___ 6:00.",
  "o": [
   "at",
   "on",
   "in",
   "of"
  ],
  "a": 0,
  "why": "A clock time takes at: at 6:00.",
  "ar": "الساعة تأخذ at: at 6:00.",
  "w": [
   "",
   "On is used with days, not with a clock time.",
   "In is used with parts of the day.",
   "Of is not used before a clock time."
  ]
 },
 {
  "id": "g14",
  "kind": "mc",
  "ctx": "Telling the time",
  "q": "8:50 is ten ___ nine.",
  "o": [
   "to",
   "after",
   "past",
   "of"
  ],
  "a": 0,
  "why": "Ten minutes before the hour: ten to nine.",
  "ar": "عشر دقائق قبل الساعة: ten to nine.",
  "w": [
   "",
   "After would mean 8:50 is after nine.",
   "Past is used after the hour.",
   "Of is not used in this phrase."
  ]
 },
 {
  "id": "g15",
  "kind": "mc",
  "ctx": "Me too / me neither",
  "q": "A: I love rock music. B: ___",
  "o": [
   "Me too.",
   "Me neither.",
   "Me not.",
   "No, me neither."
  ],
  "a": 0,
  "why": "I love is positive, so Me too.",
  "ar": "I love مثبتة، فنقول Me too.",
  "w": [
   "",
   "Me neither answers a negative sentence.",
   "Me not is not English.",
   "No, me neither answers a negative sentence."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Events",
  "q": "You listen to music here. It is an event.",
  "o": [
   "a concert",
   "an exhibit",
   "a match",
   "a play"
  ],
  "a": 0,
  "why": "A concert is a music event.",
  "ar": "concert فعالية موسيقية.",
  "w": [
   "",
   "An exhibit shows art or objects.",
   "A match is a sports game.",
   "A play is acted on a stage."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Events",
  "q": "A show of art or objects in a museum is an ___.",
  "o": [
   "exhibit",
   "concert",
   "match",
   "seat"
  ],
  "a": 0,
  "why": "An exhibit shows art or objects.",
  "ar": "exhibit معرض يعرض الفن أو الأشياء.",
  "w": [
   "",
   "A concert is a music event.",
   "A match is a sports game.",
   "A seat is the chair you sit on."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Events",
  "q": "A football game is a ___.",
  "o": [
   "match",
   "play",
   "band",
   "club"
  ],
  "a": 0,
  "why": "A match is a sports game.",
  "ar": "match هي المباراة.",
  "w": [
   "",
   "A play is acted on a stage.",
   "A band is a group of musicians.",
   "A club is a place people go at night."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Events",
  "q": "You watch actors on a stage. It is a ___.",
  "o": [
   "play",
   "match",
   "concert",
   "exhibit"
  ],
  "a": 0,
  "why": "A play is a story acted on a stage.",
  "ar": "play مسرحية يُمثلها الممثلون على المسرح.",
  "w": [
   "",
   "A match is a sports game.",
   "A concert is a music event.",
   "An exhibit shows art or objects."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Places",
  "q": "You watch a play at the city ___.",
  "o": [
   "theatre",
   "stadium",
   "museum",
   "mall"
  ],
  "a": 0,
  "why": "A theatre is the building for plays.",
  "ar": "theatre هو مبنى المسرحيات.",
  "w": [
   "",
   "A stadium is for sports.",
   "A museum shows art or objects.",
   "A mall is a building with shops."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Places",
  "q": "You sit on a ___ at the concert.",
  "o": [
   "seat",
   "ticket",
   "stage",
   "band"
  ],
  "a": 0,
  "why": "A seat is the chair you sit on.",
  "ar": "seat هو المقعد.",
  "w": [
   "",
   "A ticket is what you buy to enter.",
   "A stage is where the actors stand.",
   "A band is a group of musicians."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Music",
  "q": "Three people play music together. They are a ___.",
  "o": [
   "band",
   "seat",
   "play",
   "club"
  ],
  "a": 0,
  "why": "A band is a group of musicians.",
  "ar": "band هي الفرقة الموسيقية.",
  "w": [
   "",
   "A seat is the chair you sit on.",
   "A play is a story acted on a stage.",
   "A club is a place people go at night."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Music",
  "q": "A kind of music with a lot of freedom and feeling. Jen is not a fan of it.",
  "o": [
   "jazz",
   "a seat",
   "a ticket",
   "a match"
  ],
  "a": 0,
  "why": "This session says Jen is not a fan of jazz.",
  "ar": "يقول الجلسة إن جين لا تحب الجاز.",
  "w": [
   "",
   "A seat is the chair you sit on.",
   "A ticket is what you buy to enter.",
   "A match is a sports game."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Places",
  "q": "People go there at night to dance or hear music.",
  "o": [
   "a club",
   "a museum",
   "a stadium",
   "a theatre"
  ],
  "a": 0,
  "why": "A club is a place for music and dancing at night.",
  "ar": "club مكان للموسيقى والرقص ليلاً.",
  "w": [
   "",
   "A museum shows art or objects.",
   "A stadium is for sports.",
   "A theatre is for plays."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Useful words",
  "q": "You are very, very hungry. You say: I am ___.",
  "o": [
   "starving",
   "full",
   "sleepy",
   "thirsty"
  ],
  "a": 0,
  "why": "Starving means very hungry, as in the cafe conversation.",
  "ar": "starving تعني جائع جداً، كما في محادثة المقهى.",
  "w": [
   "",
   "Full means you have eaten enough.",
   "Sleepy means you want to sleep.",
   "Thirsty means you want to drink."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Useful words",
  "q": "You arrive at 7:00 for a concert that starts at 7:00. You arrive ___.",
  "o": [
   "on time",
   "late",
   "early",
   "at midnight"
  ],
  "a": 0,
  "why": "On time means exactly at the right time.",
  "ar": "on time تعني في الوقت المحدد تماماً.",
  "w": [
   "",
   "Late means after the right time.",
   "Early means before the right time.",
   "At midnight is a clock time, not a comment on when you arrived."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Useful words",
  "q": "You sleep too long and wake up late. You ___.",
  "o": [
   "oversleep",
   "sleep in",
   "wake up",
   "stay up"
  ],
  "a": 0,
  "why": "Oversleep means you sleep longer than you wanted.",
  "ar": "oversleep تعني أن تنام أكثر مما أردت.",
  "w": [
   "",
   "Sleep in means to sleep late on purpose, and this is not on purpose.",
   "Wake up means to stop sleeping, not to sleep too long.",
   "Stay up means to go to bed late."
  ]
 },
 {
  "id": "v13",
  "kind": "mc",
  "ctx": "Useful words",
  "q": "Do not worry, it is ___ me today.",
  "o": [
   "on",
   "at",
   "in",
   "to"
  ],
  "a": 0,
  "why": "It is on me today: I pay.",
  "ar": "It is on me today: أنا أدفع.",
  "w": [
   "",
   "At is used with a clock time.",
   "In is used with parts of the day.",
   "To is not used in this phrase."
  ]
 },
 {
  "id": "v14",
  "kind": "mc",
  "ctx": "Events",
  "q": "You pay for a concert with a ___.",
  "o": [
   "ticket",
   "seat",
   "band",
   "stage"
  ],
  "a": 0,
  "why": "You buy a ticket to enter.",
  "ar": "تشتري ticket للدخول.",
  "w": [
   "",
   "A seat is the chair you sit on.",
   "A band is a group of musicians.",
   "A stage is where the actors stand."
  ]
 },
 {
  "id": "v15",
  "kind": "fill",
  "ctx": "Useful words",
  "q": "Ten minutes before nine is ten ___ nine.",
  "acc": [
   "to"
  ],
  "why": "Ten to nine is 8:50.",
  "ar": "ten to nine هي 8:50."
 },
 {
  "id": "v16",
  "kind": "fill",
  "ctx": "Events",
  "q": "A music event in the park is a c___.",
  "acc": [
   "concert"
  ],
  "why": "Concert.",
  "ar": "concert."
 }
]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: what is on this weekend",
  "ar": "الاستماع: ما الفعاليات هذا الأسبوع"
 },
 "lead": {
  "en": "Ross Williams reads the weekend events on the radio. Listen once for the five questions below, then listen again and read the conversation in the reading.",
  "ar": "روس ويليامز يقرأ فعاليات نهاية الأسبوع في الإذاعة. اسمع مرة واحدة للأسئلة الخمسة أدناه، ثم اسمع مرة أخرى واقرأ المحادثة في النص."
 },
 "src": {
  "en": "The recording and the questions are. The four recordings are all here: the radio show, the concert plan, the cafe and the three pairs choosing a place.",
  "ar": "التسجيل والأسئلة تسجيلات الجلسة الأربعة كلها هنا: البرنامج الإذاعي، وخطة الحفل، والمقهى، والأزواج الثلاثة الذين يختارون مكاناً."
 },
 "people": {
  "Ross": {
   "en": "Ross Williams, KYMZ 98.6",
   "ar": "روس ويليامز، كي واي إم زد 98.6"
  }
 },
 "points": [
  {
   "id": "p1",
   "head": {
    "en": "Listen for the four events",
    "ar": "اسمع الفعاليات الأربع"
   },
   "body": {
    "en": "One man, one radio show, four things to do this weekend: a concert, an art exhibit, a soccer match and a play. Do not write yet. Just find the four.",
    "ar": "رجل واحد، وبرنامج إذاعي واحد، وأربعة أشياء لفعلها هذا الأسبوع: حفل، ومعرض فنون، ومباراة كرة قدم، ومسرحية. لا تكتب بعد. اكتفِ بإيجاد الأربعة."
   },
   "phrase": "So, what is on this weekend?",
   "line": "l01",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s5-media1.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s5-media1.mp3"
   },
   "where": {
    "en": "The wh-question falls at the end, and \"what is on\" runs together as /wɒtɪzɒn/.",
    "ar": "سؤال wh بينزل في آخره، و«what is on» بتتقال /wɒtɪzɒn/."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Listen for the times",
    "ar": "اسمع الأوقات"
   },
   "body": {
    "en": "Four times, four events: 5:30 p.m., 12:00 noon, 3:30 and 7:45. One of them changed. Which one? The match was at 3:00 and it is now at 3:30.",
    "ar": "أربعة أوقات، أربع فعاليات: 5:30 مساءً، و12:00 ظهراً، و3:30، و7:45. أحدها تغيّر. أيهما؟ المباراة كانت 3:00 وأصبحت 3:30."
   },
   "phrase": "It starts at 7:45.",
   "line": "l05",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s5-media1.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s5-media1.mp3"
   },
   "where": {
    "en": "The time carries the stress, and the hour and minutes run together: at SEVEN forty-five.",
    "ar": "الوقت هو اللي عليه النبرة، والساعة والدقايق بيمشوا مع بعض: at SEVEN forty-five."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "Listen for two people finding a time",
    "ar": "اسمع شخصين يجدان وقتاً"
   },
   "body": {
    "en": "Kyle and Erin want to go to a concert together. Listen to how the time moves: the concert starts at 7:30, it is 5:30 now, she finishes at about 6:00, they say 7:00, and then 6:45.",
    "ar": "كايل وإيرين يريدان الذهاب إلى حفل معاً. اسمع كيف يتغير الوقت: الحفل يبدأ 7:30، والساعة الآن 5:30، وهي تنتهي حوالي 6:00، فيقولان 7:00، ثم 6:45."
   },
   "phrase": "Kyle and Erin plan an evening out",
   "line": "",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s5-media2.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s5-media2.mp3"
   },
   "where": {
    "en": "The times carry the stress and \"at\" stays weak, /ət/: at /ət/ seven thirty.",
    "ar": "الأوقات عليها النبرة و«at» بتفضل ضعيفة /ət/: at /ət/ seven thirty."
   }
  },
  {
   "id": "p4",
   "head": {
    "en": "Listen for me too and me neither",
    "ar": "اسمع me too وme neither"
   },
   "body": {
    "en": "Two people, one cafe, and two short answers that show they agree. Listen for what comes before each one: a positive sentence takes me too, a negative sentence takes me neither.",
    "ar": "شخصان، ومقهى واحد، وجوابان قصيران يظهران الاتفاق. اسمع ما يأتي قبل كل جواب: الجملة المثبتة تأخذ me too، والمنفية تأخذ me neither."
   },
   "phrase": "Two short answers that agree",
   "line": "",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s5-media3.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s5-media3.mp3"
   },
   "where": {
    "en": "The short answer repeats the other person's verb and takes the stress: \"Me TOO\", \"I DO too\".",
    "ar": "الإجابة القصيرة بتعيد فعل الشخص التاني وعليها النبرة: Me TOO و I DO too."
   }
  },
  {
   "id": "p5",
   "head": {
    "en": "Listen for the reason",
    "ar": "اسمع السبب"
   },
   "body": {
    "en": "Three pairs choose where to go, and each choice has a reason: big department stores are always busy, Jen is not a fan of jazz, and Michael never eats fast food. Listen for the reason, not only the place.",
    "ar": "ثلاثة أزواج يختارون مكاناً، ولكل اختيار سبب: المتاجر الكبيرة مزدحمة دائماً، وجين لا تحب الجاز، ومايكل لا يأكل الطعام السريع أبداً. اسمع السبب، لا المكان فقط."
   },
   "phrase": "Three pairs choose where to go",
   "line": "",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s5-media4.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s5-media4.mp3"
   },
   "where": {
    "en": "Each reason ends on the stressed word: BUSY, JAZZ, PRICE, and the words before it are weak.",
    "ar": "كل سبب بينتهي بالكلمة المشددة: BUSY و JAZZ و PRICE، والكلام اللي قبلها ضعيف."
   }
  }
 ],
 "dlg": {
  "audio": "au-s5-media1.mp3",
  "lines": [
   {
    "id": "l01",
    "start": 0,
    "end": 8.92,
    "who": "Ross",
    "text": "Hi everybody. You are listening to KYMZ on 98.6. My name is Ross Williams. So, what is on this weekend?",
    "tip": {
     "en": "Greet bright and high, then let the question fall: what is ON this WEEKEND? The letters come one at a time, K-Y-M-Z, and 98.6 is ninety-eight point six.",
     "ar": "ابدأ التحية بصوت مرتفع ومشرق، ثم أنزل السؤال: what is ON this WEEKEND؟ الحروف تأتي واحداً واحداً K-Y-M-Z، و98.6 تُقال ninety-eight point six."
    }
   },
   {
    "id": "l02",
    "start": 9.17,
    "end": 23.33,
    "who": "Ross",
    "text": "Okay, now on Saturday night there is a children concert at the park. There is music, dancing, and games. Sounds like a lot of fun. The concert starts at 5:30 p.m. So, that is 5:30 p.m. tomorrow at the park.",
    "tip": {
     "en": "The words that carry this line are Saturday NIGHT and the time. He says the time twice, slowly, so say it the same way: FIVE THIRTY, stress on FIVE.",
     "ar": "الكلمتان المهمتان هنا Saturday NIGHT والوقت. يقول الوقت مرتين ببطء، فقله بنفس الطريقة: FIVE THIRTY والنبر على FIVE."
    }
   },
   {
    "id": "l03",
    "start": 23.58,
    "end": 39.02,
    "who": "Ross",
    "text": "On Sunday, there is an art exhibit at the museum all afternoon. The exhibit is called Computer Crazy. There is work from local artists, so go down to the museum on Sunday. Um, it starts at 12:00 noon. That is 12:00 on Sunday.",
    "tip": {
     "en": "Keep all afternoon flat and quick. Computer Crazy is one phrase with the stress on CRAZY, and twelve noon is two even words.",
     "ar": "قل all afternoon بسرعة وبلا نبر. Computer Crazy عبارة واحدة والنبر على CRAZY، و twelve noon كلمتان متساويتان."
    }
   },
   {
    "id": "l04",
    "start": 39.27,
    "end": 49.07,
    "who": "Ross",
    "text": "Okay, soccer fans, listen up. The 3:00 match on Saturday at the stadium is now at 3:30. That is 3:30 there at the stadium.",
    "tip": {
     "en": "Listen up is sharp, like a call to the crowd. The point of the line is the change, so lean on NOW and on the second 3:30.",
     "ar": "listen up حادة مثل نداء للجمهور. جوهر الجملة هو التغيير، فشدّد على NOW وعلى 3:30 الثانية."
    }
   },
   {
    "id": "l05",
    "start": 49.32,
    "end": 60.76,
    "who": "Ross",
    "text": "Finally, if you like theater, go and see the play Are You Okay? It is on Saturday night at the city theater. They say it is very funny. It starts at 7:45.",
    "tip": {
     "en": "The title rises like a question because it is one: Are You OKAY? Then 7:45 is seven forty-five, stress on FORTY.",
     "ar": "العنوان يرتفع كأنه سؤال لأنه كذلك: Are You OKAY؟ ثم 7:45 تُقال seven forty-five والنبر على FORTY."
    }
   },
   {
    "id": "l06",
    "start": 61.01,
    "end": 66.57,
    "who": "Ross",
    "text": "So, have a great weekend, folks. There is a lot to do in town here this weekend.",
    "tip": {
     "en": "Warm and quick to close. Stress GREAT, and keep folks light, the way a radio host talks to people he cannot see.",
     "ar": "أغلق بحرارة وسرعة. شدّد على GREAT وقل folks بخفة، كما يتحدث مذيع الراديو إلى ناس لا يراهم."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "events",
   "q": {
    "en": "How many events does Ross Williams talk about?",
    "ar": "كم فعالية يتحدث عنها روس ويليامز؟"
   },
   "o": [
    "Four",
    "Three",
    "Five"
   ],
   "a": 0,
   "why": {
    "en": "Four: a concert at the park, an art exhibit at the museum, a soccer match at the stadium and a play at the city theatre.",
    "ar": "أربع: حفل في الحديقة، ومعرض فنون في المتحف، ومباراة في الاستاد، ومسرحية في مسرح المدينة."
   }
  },
  {
   "id": "q2",
   "item": "concert",
   "q": {
    "en": "Where is the children concert, and what time does it start?",
    "ar": "أين حفل الأطفال، وفي أي ساعة يبدأ؟"
   },
   "o": [
    "At the park, at 5:30 p.m.",
    "At the stadium, at 3:30",
    "At the museum, at 12:00 noon"
   ],
   "a": 0,
   "why": {
    "en": "There is a children concert at the park on Saturday night, and it starts at 5:30 p.m.",
    "ar": "هناك حفل للأطفال في الحديقة ليلة السبت، ويبدأ 5:30 مساءً."
   }
  },
  {
   "id": "q3",
   "item": "match",
   "q": {
    "en": "What time is the soccer match on Saturday now?",
    "ar": "في أي ساعة مباراة السبت الآن؟"
   },
   "o": [
    "3:30",
    "3:00",
    "5:30"
   ],
   "a": 0,
   "why": {
    "en": "The 3:00 match at the stadium is now at 3:30.",
    "ar": "مباراة 3:00 في الاستاد أصبحت 3:30."
   }
  },
  {
   "id": "q4",
   "item": "exhibit",
   "q": {
    "en": "What is the name of the art exhibit at the museum?",
    "ar": "ما اسم معرض الفنون في المتحف؟"
   },
   "o": [
    "Computer Crazy",
    "Are You Okay?",
    "Local Artists"
   ],
   "a": 0,
   "why": {
    "en": "The exhibit is called Computer Crazy, and there is work from local artists.",
    "ar": "اسم المعرض Computer Crazy، وفيه أعمال من فنانين محليين."
   }
  },
  {
   "id": "q5",
   "item": "play",
   "q": {
    "en": "Which event is at the city theatre, and when?",
    "ar": "أي فعالية في مسرح المدينة، ومتى؟"
   },
   "o": [
    "The play Are You Okay?, Saturday night at 7:45",
    "The art exhibit, Sunday afternoon",
    "The concert, Saturday at 5:30"
   ],
   "a": 0,
   "why": {
    "en": "The play Are You Okay? is at the city theatre on Saturday night and it starts at 7:45.",
    "ar": "المسرحية Are You Okay? في مسرح المدينة ليلة السبت وتبدأ 7:45."
   }
  }
 ]
};

/* ---------- 4. READING (written for this session) ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'A Friday in the city', ar: 'ليلة جمعة في المدينة' },
 text: [
 'Maya and Dina finish work at 6:00 on Friday. "What time is it now?" Maya asks. "It is a quarter to six," Dina says. "We have fifteen minutes." There is a free concert at the park tonight, and it starts at 7:30. They want to get there early because there are not usually many seats.',
 'Dina is hungry. "I am starving," she says. "Me too," Maya says. "I do not usually have lunch on Fridays." "No, me neither." There is a new cafe next to the park, but Dina thinks it is expensive. "Do not worry," Maya says. "It is on me today."',
 'They get to the park at 7:00 and find two seats near the front. The band plays for two hours. At 9:30 they are tired but happy. "I love this kind of music," Dina says. "Me too," says Maya. "Let us come every Friday."',
 'On Saturday there is a football match at the stadium at 3:30. Dina does not like football. "I am not a big fan," she says. "Me neither," Maya says. "Let us go to the art exhibit at the museum. It opens at noon and it is open all afternoon." They agree to meet at the museum at 2:00.'
 ],
 qs: [
 { id: 'r1', q: 'What time is it when Dina says "It is a quarter to six"?', o: ['5:45', '6:15', '6:00', '5:30'], a: 0,
 why: { en: 'A quarter to six is fifteen minutes before 6:00, so 5:45.', ar: 'a quarter to six هي خمس عشرة دقيقة قبل السادسة، أي 5:45.' } },
 { id: 'r2', q: 'Why do they want to get to the park early?', o: ['There are not usually many seats', 'The concert is expensive', 'They are hungry', 'The park closes early'], a: 0,
 why: { en: 'The first paragraph says there are not usually many seats.', ar: 'الفقرة الأولى تقول إن المقاعد لا تكون كثيرة عادة.' } },
 { id: 'r3', q: 'Who pays at the cafe?', o: ['Maya', 'Dina', 'They pay together', 'Nobody pays'], a: 0,
 why: { en: 'Maya says "It is on me today", so Maya pays.', ar: 'تقول مايا It is on me today، أي مايا تدفع.' } },
 { id: 'r4', q: 'What does Dina say about football?', o: ['She is not a big fan', 'She loves it', 'She plays every week', 'She wants to go to the match'], a: 0,
 why: { en: 'She says "I am not a big fan", and Maya answers "Me neither".', ar: 'تقول I am not a big fan، وتجيب مايا Me neither.' } },
 { id: 'r5', q: 'What time does the concert start, and how long does the band play?', o: ['7:30, two hours', '7:00, two hours', '7:30, one hour', '6:45, three hours'], a: 0,
 why: { en: 'The concert starts at 7:30 and the band plays for two hours.', ar: 'الحفل يبدأ 7:30 والفرقة تعزف ساعتين.' } },
 { id: 'r6', q: 'Where do they agree to meet on Saturday, and what time?', o: ['At the museum, at 2:00', 'At the stadium, at 3:30', 'At the park, at 7:00', 'At the cafe, at noon'], a: 0,
 why: { en: 'The last paragraph says they agree to meet at the museum at 2:00.', ar: 'الفقرة الأخيرة تقول إنهما اتفقا على اللقاء في المتحف الساعة 2:00.' } }
 ],
 personal: {
 q: { en: 'Think about next weekend. Write 3 or 4 sentences about one plan. Give a time, and use me too or me neither once.', ar: 'فكّر في نهاية الأسبوع القادمة. اكتب 3 أو 4 جمل عن خطة واحدة. اذكر وقتاً، واستخدم me too أو me neither مرة واحدة.' },
 minWords: 25,
 model: 'On Friday there is a concert in the park and it starts at 7:30. My friend says "I love this band" and I say "Me too". We meet at the gate at 7:00. I do not like to arrive late.'
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about your plans for this weekend.', ar: 'اكتب فقرة من ثماني جمل عن خططك لنهاية هذا الأسبوع.' },
 help: [
 { en: 'Say what you will do, and give the time of every event.', ar: 'قل ما ستفعله، واذكر وقت كل فعالية.' },
 { en: 'Use at least three of: at 7:30, a quarter to, o clock, it starts at, let us meet, me too, me neither.', ar: 'استخدم ثلاثة على الأقل من: at 7:30 وa quarter to وo clock وit starts at وlet us meet وme too وme neither.' },
 { en: 'Finish with one thing you are not a big fan of, and say what you will do instead.', ar: 'اختم بشيء لا تحبه كثيراً، وقل ما ستفعله بدلاً منه.' }
 ],
 starters: ['On Friday evening I …', 'It starts at …', 'My friend says … and I say me too…', 'We meet at …', 'I am not a big fan of …', 'Instead, we …'],
 phrases: ['at', 'a quarter', 'o clock', 'it starts', 'let us meet', 'me too', 'me neither', 'on saturday', 'on friday', 'in the afternoon'],
 model: [
 'This weekend I have two plans.',
 'On Friday evening there is a concert at the park and it starts at 7:30.',
 'My friend Dina says she loves this band, and I say me too.',
 'We meet at the gate at a quarter to seven because there are not usually many seats.',
 'On Saturday morning I sleep in, and I do not have breakfast.',
 'In the afternoon there is a football match at 3:30, but I am not a big fan of football.',
 'My friend says she is not a fan either, so she says me neither.',
 'Instead, we go to the art exhibit at the museum at 2:00 on Sunday.'
 ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'What time do you usually wake up, and what time do you go out?',
 use: ['I usually wake up at …', 'I go out at about …'] },
 { id: 's2', q: 'Are you a morning person or a night owl? Why?',
 use: ['I am a morning person because …', 'I work best at night …'] },
 { id: 's3', q: 'What is on in your city this weekend? Say one event and its time.',
 use: ['There is a … at …', 'It starts at …', 'It is at the …'] },
 { id: 's4', q: 'Tell me about the last event you went to. What time did it start?',
 use: ['Last month I went to …', 'It started at …', 'I went with …'] },
 { id: 's5', q: 'Your friend says: I do not like fast food. What do you answer? Then say one thing you both like.',
 use: ['Me neither. I …', 'Me too. I love …'] },
 { id: 's6', q: 'Do you always arrive on time, or do you sometimes oversleep?',
 use: ['I always arrive on time because …', 'Sometimes I oversleep and …'] }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'au-s5-media1.mp3',
 lines: [
 { id: 's01', slow: 'l2s5-s01-slow.wav', start: 0, end: 4.93, who: 'Ross Williams', text: 'Hi everybody. You are listening to KYMZ on 98.6.',
 tip: { en: 'Open high and friendly; the letters come one at a time and the number runs on, ninety-eight point six.', ar: 'ابدأ عالياً وودوداً، والحروف تأتي واحداً واحداً، والرقم يتصل: ninety-eight point six.' } },
 { id: 's02', slow: 'l2s5-s02-slow.wav', start: 4.93, end: 8.92, who: 'Ross Williams', text: 'My name is Ross Williams. So, what is on this weekend?',
 tip: { en: 'The name is flat and quick, then the question rises at the end.', ar: 'الاسم بلا نبر وبسرعة، ثم يرتفع السؤال في النهاية.' } },
 { id: 's03', slow: 'l2s5-s03-slow.wav', who: 'Ross Williams', text: 'On Saturday night there is a children concert at the park.',
 tip: { en: 'Stress Saturday NIGHT and PARK; children concert stays light in the middle.', ar: 'شدّد على Saturday NIGHT و PARK، و children concert تبقى خفيفة في الوسط.' } },
 { id: 's04', slow: 'l2s5-s04-slow.wav', who: 'Ross Williams', text: 'There is music, games, and a small market.',
 tip: { en: 'Three things in a row, one beat each, and the voice lifts a little on the last one.', ar: 'ثلاثة أشياء متتابعة، نبضة لكل واحدة، وارفع صوتك قليلاً في الأخيرة.' } },
 { id: 's05', slow: 'l2s5-s05-slow.wav', who: 'Ross Williams', text: 'The concert starts at 5:30 p.m.',
 tip: { en: 'The time is the point: FIVE THIRTY, both words stressed, and p.m. soft.', ar: 'الوقت هو المهم: FIVE THIRTY، والنبر على الكلمتين، و p.m. بهدوء.' } },
 { id: 's06', slow: 'l2s5-s06-slow.wav', start: 17.42, end: 21.81, who: 'Ross Williams', text: 'On Sunday, there is an art exhibit at the museum all afternoon.',
 tip: { en: 'Sunday first, then the long phrase runs to the end without stopping.', ar: 'Sunday أولاً، ثم العبارة الطويلة تمشي إلى النهاية بلا توقف.' } },
 { id: 's07', slow: 'l2s5-s07-slow.wav', start: 35.53, end: 39.94, who: 'Ross Williams', text: 'The 3:00 match on Saturday at the stadium is now at 3:30.',
 tip: { en: 'Two times, and NOW tells you which one is true, so lean on the second 3:30.', ar: 'وقتان، و NOW تحدد الصحيح، فشدّد على 3:30 الثانية.' } },
 { id: 's08', slow: 'l2s5-s08-slow.wav', start: 43.16, end: 54.60, who: 'Ross Williams', text: 'Finally, if you like theater, go and see the play Are You Okay? It is on Saturday night at the city theater. They say it is very funny. It starts at 7:45.', ar: 'أخيراً، لو بتحب المسرح، روح شوف المسرحية Are You Okay؟ بتتعرض السبت بالليل في مسرح المدينة. بيقولوا إنها مضحكة جداً. بتبدأ الساعة سبعة وخمسة وأربعين.',
 tip: { en: 'The title goes up like a question, then 7:45 comes down flat and clear.', ar: 'العنوان يرتفع كسؤال، ثم 7:45 تنزل مسطحة وواضحة.' } }
 ],
 src: { en: 'The recording is the same one you heard in Listening.', ar: 'التسجيل هو نفسه الذي سمعته في الاستماع، من الجلسة.' }
};

/* ---------- 8. PREPARATION FOR SESSION 6 ---------- */
window.PREP = {
 "next": 6,
 "vocab": [
  {
   "en": "apartment buildings",
   "ar": "عمارات سكنية",
   "pct": 100,
   "ex": "some apartment buildings",
   "src": "next"
  },
  {
   "en": "fast-food places",
   "ar": "مطاعم وجبات سريعة",
   "pct": 90,
   "ex": "some fast-food places",
   "src": "next"
  },
  {
   "en": "a museum",
   "ar": "متحف",
   "pct": 80,
   "ex": "a museum",
   "src": "next"
  },
  {
   "en": "a park",
   "ar": "حديقة",
   "pct": 70,
   "ex": "a park",
   "src": "next"
  },
  {
   "en": "restaurants",
   "ar": "مطاعم",
   "pct": 60,
   "ex": "some restaurants",
   "src": "next"
  },
  {
   "en": "a supermarket",
   "ar": "سوق كبير",
   "pct": 50,
   "ex": "a supermarket",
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
   "q": "Which word means \"عمارات سكنية\"?",
   "o": [
    "fast-food places",
    "a park",
    "a museum",
    "apartment buildings"
   ],
   "a": 3,
   "why": {
    "en": "apartment buildings means عمارات سكنية.",
    "ar": "apartment buildings معناها عمارات سكنية."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"مطاعم وجبات سريعة\"?",
   "o": [
    "a museum",
    "fast-food places",
    "apartment buildings",
    "a park"
   ],
   "a": 1,
   "why": {
    "en": "fast-food places means مطاعم وجبات سريعة.",
    "ar": "fast-food places معناها مطاعم وجبات سريعة."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"متحف\"?",
   "o": [
    "a park",
    "a museum",
    "apartment buildings",
    "fast-food places"
   ],
   "a": 1,
   "why": {
    "en": "a museum means متحف.",
    "ar": "a museum معناها متحف."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"حديقة\"?",
   "o": [
    "a museum",
    "fast-food places",
    "a park",
    "apartment buildings"
   ],
   "a": 2,
   "why": {
    "en": "a park means حديقة.",
    "ar": "a park معناها حديقة."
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
   "who": "Tarek",
   "text": "Are there fast-food places near here?",
   "ar": "في مطاعم فاست فود قريبة؟",
   "audio": "prep-l2s5-s01.mp3"
  },
  {
   "who": "Salma",
   "text": "Yes, and a supermarket next to the park.",
   "ar": "أيوه، وسوبر ماركت جنب الجنينة.",
   "audio": "prep-l2s5-s02.mp3"
  },
  {
   "who": "Tarek",
   "text": "I like the museum, but there are no restaurants.",
   "ar": "بحب المتحف، بس مفيش مطاعم.",
   "audio": "prep-l2s5-s03.mp3"
  },
  {
   "who": "Salma",
   "text": "There are apartment buildings and one small park.",
   "ar": "في عمارات وجنينة صغيرة واحدة.",
   "audio": "prep-l2s5-s04.mp3"
  }
 ],
 "marks": [
  "apartment buildings",
  "fast-food places",
  "a museum",
  "a park",
  "restaurants",
  "a supermarket"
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
   "en": "2 people speak: Tarek and Salma.",
   "ar": "2 أشخاص بيتكلموا: Tarek و Salma."
  }
 },
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Tarek",
    "Salma",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Tarek speaks first.",
    "ar": "Tarek هو أول من يتكلم."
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
    "en": "Two people speak: Tarek and Salma.",
    "ar": "شخصان يتكلمان: Tarek وSalma."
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
  "file": "l2s5-prep-v2.mp4",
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
    "en": "L2S4, L2S3",
    "ar": "جلسات فاتت"
   },
   "items": [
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
    },
    {
     "id": "l2s4-g2",
     "q": "___ two nice outdoor cafes.",
     "o": [
      "There are",
      "There's",
      "There is",
      "It is"
     ],
     "a": 0,
     "why": {
      "en": "Two cafes is plural, so we use There are.",
      "ar": "مقهيان اثنان جمع، فنستخدم There are."
     }
    },
    {
     "id": "l2s4-g3",
     "q": "There's ___ mall in Parkview.",
     "o": [
      "no",
      "not",
      "any",
      "none"
     ],
     "a": 0,
     "why": {
      "en": "The negative form is there's no + noun.",
      "ar": "صيغة النفي هي there's no + اسم."
     }
    },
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
    }
   ]
  },
  "d3": {
   "from": {
    "en": "L2S2, L2S1",
    "ar": "جلسات أقدم"
   },
   "items": [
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
    },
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

/* The deck's listening for Session 5 is the concert conversation, so it replaces the radio announcement
   that stood here. The shadowing lines come from the same recording, because a pupil should shadow what
   the part has just asked them to listen to. The announcement stays in the repository unused. */
window.LISTEN = {"title": {"en": "Listening: the concert on Thursday", "ar": "الاستماع: حفلة الخميس"}, "lead": {"en": "Nour and Tarek are going to a concert on Thursday. First learn how the words run together. Then hear the whole conversation. Then answer six questions.", "ar": "نور وطارق رايحين حفلة يوم الخميس. الأول اتعلم إزاي الكلمات بتجري مع بعض. وبعدها اسمع المحادثة كلها. وبعدها جاوب ست أسئلة."}, "src": {"en": "Written and recorded for this session from the deck's own concert conversation. The radio announcement that stood here is not used: it taught nothing the conversation does not.", "ar": "مكتوبة ومسجلة للجلسة دي من محادثة الحفلة بتاعة الجلسة. إعلان الراديو اللي كان هنا مش مستخدم: ماكانش بيعلّم حاجة مش في المحادثة."}, "people": {"Nour": {"en": "Nour", "ar": "نور"}, "Tarek": {"en": "Tarek", "ar": "طارق"}}, "points": [{"id": "p1", "head": {"en": "Words run together", "ar": "الكلمات بتجري مع بعض"}, "body": {"en": "Listen to the meeting place once slowly, then as Nour says it.", "ar": "اسمع مكان المقابلة مرة ببطء، وبعدها زي ما نور بتقولها."}, "phrase": "Let us meet at seven forty-five, in front of the theatre.", "line": "c07", "careful": {"label": {"en": "Word by word", "ar": "كلمة كلمة"}, "audio": "l2s5-join1-slow.mp3"}, "natural": {"label": {"en": "Real speech", "ar": "كلام طبيعي"}, "audio": "l2s5-join1-nat.mp3"}}, {"id": "p2", "head": {"en": "The time in the middle", "ar": "الوقت في النص"}, "body": {"en": "\"At eight o'clock\" then \"I finish work at seven\": listen for the two times, slowly and then at speed.", "ar": "At eight o'clock وبعدها I finish work at seven: اسمع الوقتين، ببطء وبعدها بالسرعة."}, "phrase": "At eight o'clock. But I finish work at seven.", "line": "c03", "careful": {"label": {"en": "Word by word", "ar": "كلمة كلمة"}, "audio": "l2s5-join2-slow.mp3"}, "natural": {"label": {"en": "Real speech", "ar": "كلام طبيعي"}, "audio": "l2s5-join2-nat.mp3"}}], "dlg": {"audio": "eb-l2s5-listen.mp3", "note": {"en": "Two speakers: Nour and Tarek, going to a concert.", "ar": "متحدثان: نور وطارق، رايحين حفلة."}, "lines": [{"id": "c01", "who": "Nour", "text": "Are you coming to the concert on Thursday?", "ar": "انت جاي الحفلة يوم الخميس؟", "start": 2.0, "end": 3.89}, {"id": "c02", "who": "Tarek", "text": "Yes! What time does it start?", "ar": "أيوة! بتبدأ الساعة كام؟", "start": 4.39, "end": 6.36}, {"id": "c03", "who": "Nour", "text": "At eight o'clock. But I finish work at seven.", "ar": "الساعة تمانية. بس أنا بخلص شغل الساعة سبعة.", "start": 6.86, "end": 10.22}, {"id": "c04", "who": "Tarek", "text": "Seven? That is late. Where is the concert?", "ar": "سبعة؟ ده متأخر. الحفلة فين؟", "start": 10.72, "end": 14.55}, {"id": "c05", "who": "Nour", "text": "At the city theatre, next to the park.", "ar": "في المسرح البلدي، جنب الحديقة.", "start": 15.05, "end": 17.09}, {"id": "c06", "who": "Tarek", "text": "Okay. What time do we meet?", "ar": "طيب. نتقابل الساعة كام؟", "start": 17.59, "end": 19.12}, {"id": "c07", "who": "Nour", "text": "Let us meet at seven forty-five, in front of the theatre.", "ar": "نتقابل سبعة وخمسة وأربعين، قدام المسرح.", "start": 19.62, "end": 23.26}, {"id": "c08", "who": "Tarek", "text": "Good. I am starving. Are you hungry?", "ar": "كويس. أنا جعان جداً. انت جعان؟", "start": 23.76, "end": 26.87}, {"id": "c09", "who": "Nour", "text": "Me too. There is a small restaurant next to the theatre.", "ar": "وأنا كمان. في مطعم صغير جنب المسرح.", "start": 27.37, "end": 30.95}, {"id": "c10", "who": "Tarek", "text": "Perfect. We can eat there before the concert.", "ar": "تمام. ناكل هناك قبل الحفلة.", "start": 31.45, "end": 34.02}, {"id": "c11", "who": "Nour", "text": "See you at seven forty-five!", "ar": "أشوفك سبعة وخمسة وأربعين!", "start": 34.52, "end": 36.18}]}, "qs": [{"id": "q1", "item": "start", "q": {"en": "What time does the concert start?", "ar": "الحفلة بتبدأ الساعة كام؟"}, "o": ["Eight o'clock", "Seven o'clock", "Seven forty-five"], "a": 0, "why": {"en": "Nour says \"At eight o'clock.\"", "ar": "نور بتقول: At eight o'clock."}}, {"id": "q2", "item": "work", "q": {"en": "What time does Nour finish work?", "ar": "نور بتخلص شغل الساعة كام؟"}, "o": ["Seven o'clock", "Eight o'clock", "Seven forty-five"], "a": 0, "why": {"en": "\"But I finish work at seven.\"", "ar": "But I finish work at seven."}}, {"id": "q3", "item": "meet", "q": {"en": "What time do they meet?", "ar": "هيتقابلوا الساعة كام؟"}, "o": ["Seven forty-five", "Seven o'clock", "Eight o'clock"], "a": 0, "why": {"en": "\"Let us meet at seven forty-five, in front of the theatre.\"", "ar": "Let us meet at seven forty-five, in front of the theatre."}}, {"id": "q4", "item": "hungry", "q": {"en": "Are they hungry?", "ar": "هم جعانين؟"}, "o": ["Yes, both of them", "No, neither of them", "Only Tarek"], "a": 0, "why": {"en": "Tarek says \"I am starving\" and Nour answers \"Me too.\"", "ar": "طارق بيقول I am starving ونور بترد Me too."}}, {"id": "q5", "item": "where", "q": {"en": "Where will they go before the concert?", "ar": "هيروحوا فين قبل الحفلة؟"}, "o": ["To a small restaurant next to the theatre", "To the park", "Straight to the theatre"], "a": 0, "why": {"en": "\"There is a small restaurant next to the theatre\" and \"We can eat there before the concert.\"", "ar": "في مطعم صغير جنب المسرح، وناكلهناك قبل الحفلة."}}, {"id": "q6", "item": "day", "q": {"en": "What day is the concert?", "ar": "الحفلة يوم إيه؟"}, "o": ["Thursday", "Friday", "Saturday"], "a": 0, "why": {"en": "The first line: \"Are you coming to the concert on Thursday?\"", "ar": "أول سطر: Are you coming to the concert on Thursday?"}}]};
window.SHADOW = {"minTakes": 1, "audio": "eb-l2s5-listen.mp3", "src": {"en": "Eight lines from the conversation, in the order they are spoken.", "ar": "تمانية سطور من المحادثة، بالترتيب اللي اتقالوا بيه."}, "lines": [{"id": "s01", "who": "Nour", "text": "Are you coming to the concert on Thursday?", "ar": "انت جاي الحفلة يوم الخميس؟", "start": 2.0, "end": 3.89}, {"id": "s02", "who": "Nour", "text": "At eight o'clock. But I finish work at seven.", "ar": "الساعة تمانية. بس أنا بخلص شغل الساعة سبعة.", "start": 6.86, "end": 10.22}, {"id": "s03", "who": "Tarek", "text": "Seven? That is late. Where is the concert?", "ar": "سبعة؟ ده متأخر. الحفلة فين؟", "start": 10.72, "end": 14.55}, {"id": "s04", "who": "Nour", "text": "At the city theatre, next to the park.", "ar": "في المسرح البلدي، جنب الحديقة.", "start": 15.05, "end": 17.09}, {"id": "s05", "who": "Nour", "text": "Let us meet at seven forty-five, in front of the theatre.", "ar": "نتقابل سبعة وخمسة وأربعين، قدام المسرح.", "start": 19.62, "end": 23.26}, {"id": "s06", "who": "Tarek", "text": "Good. I am starving. Are you hungry?", "ar": "كويس. أنا جعان جداً. انت جعان؟", "start": 23.76, "end": 26.87}, {"id": "s07", "who": "Nour", "text": "Me too. There is a small restaurant next to the theatre.", "ar": "وأنا كمان. في مطعم صغير جنب المسرح.", "start": 27.37, "end": 30.95}, {"id": "s08", "who": "Nour", "text": "See you at seven forty-five!", "ar": "أشوفك سبعة وخمسة وأربعين!", "start": 34.52, "end": 36.18}]};
