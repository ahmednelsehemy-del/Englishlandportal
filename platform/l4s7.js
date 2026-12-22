/* Level 4, Session 7. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l4s7';
window.SESSION_LEVEL = 4;
window.SESSION_N = 7;
/* English Land, Level 4, Session 7.: Celebrations.: Birthdays. Pages 34 and 35.
 src: "session" = from Session7-lvl4.file, "session-t" = transcribed from a picture,
 "audio" = from the recording, "auth" = written for this session. */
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
 n: 7,
 title: { en: 'Birthdays: what are you going to do?', ar: 'أعياد الميلاد: هتعمل إيه؟' },
 unit: { en: 'Celebrations — Birthdays', ar: 'الوحدة 4: المناسبات — الدرس A: أعياد الميلاد' }
 },
 sessions: [
 { n: 1, title: { en: 'Making friends: getting to know you', ar: 'نتعرف على بعض' }, src: 'session' },
 { n: 2, title: { en: 'Starting a conversation', ar: 'إزاي تبدأ كلام' }, src: 'session' },
 { n: 3, title: { en: 'Compliments, and saying no nicely', ar: 'المجاملة، والرفض بلطف' }, src: 'session' },
 { n: 5, title: { en: 'Healthy living, and unhealthy habits', ar: 'حياة صحية، وعادات مش صحية' }, src: 'session' },
 { n: 6, title: { en: 'Really? How come? Keeping a conversation going', ar: 'بجد؟ إزاي كده؟ إزاي تخلي الكلام ماشي' }, src: 'session' },
 { n: 7, title: { en: 'Birthdays: what are you going to do?', ar: 'أعياد الميلاد: هتعمل إيه؟' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Getting started: when is your birthday?', ar: 'البداية: عيد ميلادك إمتى؟' },
 lead: { en: 'This session opens with one question: when is your birthday? Circle the month and the day, then tell the class. Do that here in words: say the month and the day, and then ask the person next to you. The next card has the recording of the months and the days, so if you are not sure how to say one, listen to it first.', ar: 'الجلسة بيفتح الدرس A بسؤاله هو: عيد ميلادك إمتى؟ وبيطلب منك تحوّط على الشهر واليوم في النص، وبعدها تقول للفصل. اعمل ده هنا بالكلام: قول الشهر واليوم، وبعدها اسأل اللي جنبك. والكارت اللي بعده فيه تسجيل الجلسة نفسها للشهور وأيام الشهر، فلو مش متأكد من نطق حاجة، اسمعه الأول.' },
 ask: ['When is your birthday? Say the month and the day: My birthday is on the. of.', 'Whose birthday is next in your family?', 'What do people in your family usually do on a birthday?', 'Do you have a birthday in the same month as anyone in this class?'],
 tell: ['Say your birthday, then say one thing you are going to do on your next birthday. Use going to.', 'Then tell the class whose birthday comes next in the room, and when.'] },

 { id: 'months', type: 'clip', src: 'audio',
 title: { en: 'The months, and the days of the month', ar: 'الشهور، وأيام الشهر' },
 lead: { en: 'The recording, three minutes and sixteen seconds: first the twelve months, then the thirty-one days of the month. Listen once and follow the lines. Then listen again and say each one out loud with the recording. Two things to notice: the month always starts with a capital letter in writing, and the day of the month is an ordinal, first to thirty-first, not one to thirty-one.', ar: 'تسجيل الجلسة نفسها ل، تلات دقايق وستاشر ثانية: الأول الاتناشر شهر، وبعدها واحد وتلاتين يوم في الشهر. اسمع مرة وتابع السطور. وبعدها اسمع تاني وقول كل واحد بصوت عالي مع التسجيل. خد بالك من حاجتين: الشهر في الكتابة بيبدأ بحرف كبير، ويوم الشهر بيتقال بالترتيب (first لحد thirty-first)، مش one لحد thirty-one.' },
 audio: 'l4s7-m1-months.mp3',
 lines: [
 { en: 'January', ar: 'يناير' }, { en: 'February', ar: 'فبراير' }, { en: 'March', ar: 'مارس' },
 { en: 'April', ar: 'إبريل' }, { en: 'May', ar: 'مايو' }, { en: 'June', ar: 'يونيو' },
 { en: 'July', ar: 'يوليو' }, { en: 'August', ar: 'أغسطس' }, { en: 'September', ar: 'سبتمبر' },
 { en: 'October', ar: 'أكتوبر' }, { en: 'November', ar: 'نوفمبر' }, { en: 'December', ar: 'ديسمبر' },
 { en: 'first, second, third, fourth, fifth', ar: 'الأول، التاني، التالت، الرابع، الخامس' },
 { en: 'sixth, seventh, eighth, ninth, tenth', ar: 'السادس، السابع، التامن، التاسع، العاشر' },
 { en: 'eleventh to nineteenth: add -th to the number', ar: 'من الحداشر للتاسع عشر: زوّد th على الرقم' },
 { en: 'twentieth, twenty-first, twenty-second. thirtieth, thirty-first', ar: 'العشرين، الحادي والعشرين، التاني والعشرين. التلاتين، الواحد وتلاتين' }
 ],
 },

 { id: 'calendar', type: 'pics', src: 'session-t',
 title: { en: 'Alicia and Dave, and their calendar', ar: 'أليسيا وديف، وكالندر العيلة' },
 lead: { en: 'This session\'s: listen to Alicia and her brother Dave, and find the three events on their calendar. Look at the picture first: Alicia is holding a pen, Dave is standing by a wall calendar, and both of them are looking at it. Say what you can see, then guess the three dates before you hear the conversation. The recording is in the listening stage, right after the grammar, and you will check your three guesses there.', ar: ' في الجلسة: اسمع أليسيا وأخوها ديف، ولاقي التلات مناسبات اللي على كالندرهم. بص على الصورة الأول: أليسيا ماسكة قلم، وديف واقف جنب كالندر على الحيطة، والاتنين بيبصوا عليه. قول شايف إيه، وبعدها خمّن التلات تواريخ قبل ما تسمع المحادثة. التسجيل موجود في مرحلة الاستماع، بعد القواعد على طول، وهتتأكد من تخميناتك هناك.' },
 figs: [
 { img: 'img-l4s7-calendar.png',
 cap: { en: 'A young woman with a pen in her hand and a young man standing beside a wall calendar for May. The dates 1, 10 and 23 are marked on it. What is the woman about to write, and why is the man smiling?', ar: 'شابة ماسكة قلم، وشاب واقف جنب كالندر على الحيطة لشهر مايو. التواريخ 1 و 10 و 23 متعلّم عليهم. الست هتكتب إيه، والراجل بيبتسم ليه؟' } }
 ],
 },

 { id: 'grammar', type: 'pics', src: 'session-t',
 title: { en: 'The grammar page: going to, and who gets it', ar: 'قاعدة القواعد: going to، ومين اللي بياخد الحاجة' },
 lead: { en: 'This session\'s, its grammar panel, in full. Two things on one page. First the future with be going to: I am going to buy, she is going to be 50, they are going to have a party, and the question form, what are you going to do? Second the indirect object: buy, give and send take two objects, and the person comes first: buy my mother something. Then the same person as a pronoun: buy her something. Read the panel top to bottom, left to right, and then listen to the recording of it on the next card.', ar: ' في الجلسة، لوحة القواعد كاملة. حاجتين في واحدة. الأول المستقبل بـ be going to: I am going to buy و she is going to be 50 و they are going to have a party، وصيغة السؤال what are you going to do؟ والتاني المفعول غير المباشر: buy و give و send بياخدوا مفعولين، والشخص بييجي الأول: buy my mother something. وبعدها نفس الشخص كضمير: buy her something. اقرأ اللوحة من فوق لتحت، ومن الشمال لليمين، وبعدها اسمع تسجيل الجلسة ليها في الكارت اللي بعده.' },
 figs: [
 { img: 'img-l4s7-grammar.png',
 cap: { en: 'The grammar panel: be going to on the left with its positive, question and short-answer forms, and indirect objects on the right with the pronoun list me, you, him, her, us, them. The recording for this panel is 2.03.', ar: 'لوحة القواعد: be going to على الشمال بالإثبات والسؤال والجواب القصير، والمفعول غير المباشر على اليمين مع الضماير me, you, him, her, us, them. وتسجيل اللوحة دي رقمه 2.03.' } }
 ],
 },{ id: 'grec', type: 'clip', src: 'audio',
 title: { en: 'The grammar recording: going to, and the pronouns', ar: 'تسجيل القواعد: going to، والضمائر' },
 lead: { en: 'The recording, one minute and thirty-one seconds: the grammar panel read aloud, exactly in the order it is printed. Listen once while you read the panel above, then listen again and repeat after it. The last part is the pronouns: me, you, him, her, us, them, after buy, give and send.', ar: 'تسجيل الجلسة نفسها ل، دقيقة وواحد وتلاتين ثانية: لوحة القواعد مقروءة بصوت عالي، بنفس ترتيب الطباعة. اسمع مرة وإنت بتقرأ اللوحة اللي فوق، وبعدها اسمع تاني وردد وراه. الجزء الأخير هو الضماير: me, you, him, her, us, them بعد buy و give و send.' },
 audio: 'l4s7-g1.mp3',
 lines: [
 { en: 'I\'m going to buy something special.', ar: 'هشتري حاجة مميزة.' },
 { en: 'You\'re going to get a present.', ar: 'إنت هتاخد هدية.' },
 { en: 'She\'s going to be 50.', ar: 'هي هتبقى خمسين.' },
 { en: 'We\'re going to send some flowers.', ar: 'هنبعت شوية ورد.' },
 { en: 'They\'re going to have a party.', ar: 'هما هيعملوا حفلة.' },
 { en: 'What are you going to do for your birthday?', ar: 'هتعمل إيه في عيد ميلادك؟' },
 { en: 'I\'m not going to do anything special.', ar: 'مش هعمل حاجة مميزة.' },
 { en: 'Are you going to have a party? Yes, we are. No, we\'re not.', ar: 'هتعملوا حفلة؟ أيوه. لأ.' },
 { en: 'I\'m going to buy my mother something special.', ar: 'هشتري لحاجة ماما حاجة مميزة.' },
 { en: 'Alicia isn\'t going to give Dave anything.', ar: 'أليسيا مش هتدي ديف أي حاجة.' },
 { en: 'Let\'s send mom and dad some flowers.', ar: 'تعالى نبعت لماما وبابا شوية ورد.' },
 { en: 'I\'m going to buy her something special.', ar: 'هشتري لها حاجة مميزة.' },
 { en: 'Let\'s send them some flowers.', ar: 'تعالى نبعت لهم شوية ورد.' }
 ],
 },

 { id: 'naturally', type: 'pics', src: 'session-t',
 title: { en: 'Speaking naturally: going to', ar: 'الكلام الطبيعي: going to' },
 lead: { en: 'This session\'s, Speaking naturally. Three sentences, and the point is how going to is said when people talk fast: it comes out as gonna, or as "goin\' ta", and the going is never as clear as it is in writing. Look at the three sentences, then listen to the recording on the next card. Do not write gonna in your own work: it is speech, not spelling.', ar: ' في الجلسة، Speaking naturally. تلات جمل، والهدف هو إزاي going to بتتقال لما الناس بتتكلم بسرعة: بتطلع gonna، أو goin ta، و going مش واضحة زي الكتابة. بص على التلات جمل، وبعدها اسمع تسجيل الجلسة في الكارت اللي بعده. وما تكتبش gonna في شغلك: دي طريقة كلام، مش كتابة.' },
 figs: [
 { img: 'img-l4s7-speaking.png',
 cap: { en: 'Speaking naturally, going to. Three sentences at the top in red going to, then exercise A, listen and repeat, and exercise B, five questions with words missing. The recordings are 2.04 and 2.05.', ar: 'Speaking naturally, going to. تلات جمل فوق وفيها going to بالأحمر، وبعدها تمرين A اسمع وردد، وتمرين B خمس أسئلة ناقصة كلمات. والتسجيلين 2.04 و 2.05.' } }
 ],
 },

 { id: 'nat1', type: 'clip', src: 'audio',
 title: { en: 'Hear the three sentences, then repeat', ar: 'اسمع التلات جمل، وبعدها ردد' },
 lead: { en: 'The recording, thirty-two seconds: the three sentences from the page, said the way people really say them. Listen, then repeat each one twice. The recording says going to quickly every time, so the words around it are what you hear clearly: what are you, tonight, the movies, stay home.', ar: 'تسجيل الجلسة نفسها، 2.04، اتنين وتلاتين ثانية: التلات جمل من التسجيل، بالطريقة اللي الناس بتقولها فعلاً. اسمع، وبعدها ردد كل جملة مرتين. التسجيل بيقول going to بسرعة كل مرة، فالكلمات اللي حواليها هي اللي بتتسمع بوضوح: what are you و tonight و the movies و stay home.' },
 audio: 'l4s7-s1.mp3',
 lines: [
 { en: 'What are you going to do tonight?', ar: 'هتعمل إيه الليلة؟' },
 { en: 'Are you going to go to the movies?', ar: 'هتروح السينما؟' },
 { en: 'I\'m going to stay home.', ar: 'هقعد في البيت.' }
 ],
 },

 { id: 'nat2', type: 'clip', src: 'audio',
 title: { en: 'The five questions, with the missing words', ar: 'الخمس أسئلة، والكلمات الناقصة' },
 lead: { en: 'The recording, fifty-eight seconds: exercise B, the five questions with words missing. Listen and fill the gaps in your head before you read the lines below, then check. Every gap is the same three words: going to plus a verb. Then answer the five questions about yourself, out loud.', ar: 'تسجيل الجلسة نفسها، 2.05، تمانية وخمسين ثانية: تمرين B، الخمس أسئلة والكلمات الناقصة. اسمع واملا الفراغات في دماغك قبل ما تقرأ السطور اللي تحت، وبعدها صحح. كل فراغ هو نفس التلات كلمات: going to مع فعل. وبعدها جاوب الأسئلة الخمسة عن نفسك، بصوت عالي.' },
 audio: 'l4s7-s2.mp3',
 lines: [
 { en: 'Are you going to send anyone flowers this year?', ar: 'هتبعت لحد ورد السنة دي؟' },
 { en: 'Are you going to buy any expensive gifts this year?', ar: 'هتشتري أي هدايا غالية السنة دي؟' },
 { en: 'Are you going to buy any cards this month?', ar: 'هتشتري أي كروت الشهر ده؟' },
 { en: 'Are you going to celebrate anyone\'s birthday this month?', ar: 'هتحتفل بعيد ميلاد حد الشهر ده؟' },
 { en: 'Who are you going to spend your next birthday with?', ar: 'هتقضي عيد ميلادك الجاي مع مين؟' }
 ],
 },

 { id: 'ask', type: 'class', src: 'session',
 title: { en: 'Ask and answer: the six questions', ar: 'اسأل وجاوب: أسئلة الجلسة الستة' },
 lead: { en: 'This session\'s last page, its own six questions for pairs. Every one of them is about a birthday or an anniversary, so every answer is going to be a going to sentence: I\'m going to get my mother a scarf. Keep the person right after the verb: get my mother a scarf, get her a scarf.', ar: 'آخر في الجلسة، أسئلته الستة للعمل في مجموعات اتنين. كل سؤال منهم عن عيد ميلاد أو مناسبة، فكل إجابة هتكون جملة بـ going to: I\'m going to get my mother a scarf. وخلي الشخص بعد الفعل على طول: get my mother a scarf، و get her a scarf.' },
 ask: ['Are you going to do anything special for your next birthday?', 'Are your parents going to buy you something nice on your next birthday?', 'What are you going to get your friends on their birthdays?', 'Are you and your friends going to send you a birthday card?', 'When are your parents\' birthdays? What gifts are you going to buy them?', 'What are your parents going to do for their anniversary?'],
 tell: ['Answer all six, and use a pronoun in at least two of them: buy them, send her, give him.', 'Then tell the class the one present you are going to buy this year, and who it is for.'] },

 {"id": "rp1", "type": "roleplay", "title": {"en": "Pair work: birthdays and plans", "ar": "شغل زوجين: أعياد الميلاد والخطط"}, "lead": {"en": "The pair work. Seven questions about birthdays and plans, all with going to. Ask them, answer them, then swap.", "ar": "شغل الزوجين في الجلسة، بيتعمل هنا. سبع أسئلة عن أعياد الميلاد والخطط، كلها بـ going to. اسألها، وجاوبها، وبعدين اتبادلوا."}, "rules": {"en": "English only. Answer with going to every time. Tick each question when it has been asked and answered.", "ar": "إنجليزي بس. جاوب بـ going to كل مرة. علّم على كل سؤال بعد ما يتسأل ويتجاوب."}, "done": {"en": "Both roles done", "ar": "الدورين خلصوا"}, "hint": {"en": "Tick each question as you do it", "ar": "علّم على كل سؤال بعد ما تعمله"}, "roles": [{"role": "A: you ask first", "brief": "Ask all seven questions.", "tasks": ["Are you going to do anything special for your next birthday?", "Are your parents going to buy you something nice on your next birthday?", "What are you going to get your friends on their birthdays?", "Are you and your friends going to send a birthday card?", "When are your parents' birthdays?", "What gifts are you going to buy them?", "What are your parents going to do for their anniversary?"], "phrases": ["Are you going to.?", "What are you going to.?", "When are.?"]}, {"role": "B: you answer first", "brief": "Answer every question with going to, then ask it back.", "tasks": ["Answer: anything special for your next birthday?", "Answer: are your parents going to buy you something?", "Answer: what are you going to get your friends?", "Answer: are you going to send a birthday card?", "Answer: when are your parents' birthdays?", "Answer: what gifts are you going to buy them?", "Answer: what are your parents going to do for their anniversary?"], "phrases": ["I'm going to.", "They're going to.", "We're going to.", "What about you?"]}]},
 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks, day one', ar: 'المهام، اليوم الأول' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' },
 t: [
 { en: 'Write your family\'s next three celebrations in a list, with the date of each one in ordinal form: the 3rd, the 21st, the 30th. Then write one going to sentence for each.', ar: 'اكتب تلات مناسبات جاية في عيلتك في ليستة، ومع كل واحدة تاريخها بالترتيب: the 3rd و the 21st و the 30th. وبعدها اكتب جملة going to لكل واحدة.' },
 { en: 'Say the twelve months and the days of the month out loud with the recording on the first card of the lecture, twice.', ar: 'قول الاتناشر شهر وأيام الشهر بصوت عالي مع تسجيل الجلسة اللي في أول كارت في المحاضرة، مرتين.' },
 { en: 'Bring one real present you are going to buy this year to the next class, and say who it is for and why.', ar: 'هات للحصة الجاية هدية حقيقية هتشتريها السنة دي، وقول لمين وليه.' }
 ] }
 ] }
];

/* ---------- 2. GRAMMAR AND VOCABULARY ---------- */
window.PRACTICE = {
 pass: 0.7,
 draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Grammar only: be going to in statements, questions and short answers, and the indirect object with buy, give and send.', ar: 'قواعد بس: be going to في الإثبات والسؤال والجواب القصير، والمفعول غير المباشر مع buy و give و send.' },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: 'Words only: celebrations, presents and dates, from pages 34 and 35.', ar: 'كلمات بس: المناسبات والهدايا والتواريخ، من صفحتين 34 و 35 في الجلسة.' },
 grammarIds: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8', 'g9', 'g10', 'g11', 'g12'],
 vocabIds: ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8', 'v9', 'v10', 'v11', 'v12'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "be going to",
  "q": "She ___ be 50 on the first.",
  "o": [
   "is going to",
   "are going to",
   "going to",
   "is go to"
  ],
  "a": 0,
  "why": "She takes is, and going follows it: she is going to be.",
  "ar": "she بتاخد is، وبعدها going: she is going to be.",
  "w": [
   "",
   "Are goes with they, we and you, not with she.",
   "Going to needs the verb be before it.",
   "Is go to is not English: the form after be is going."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "be going to",
  "q": "They ___ have a party on the tenth.",
  "o": [
   "are going to",
   "is going to",
   "am going to",
   "going to"
  ],
  "a": 0,
  "why": "They takes are: they are going to have a party.",
  "ar": "they بتاخد are: they are going to have a party.",
  "w": [
   "",
   "Is goes with he, she and it, not with they.",
   "Am goes with I only.",
   "Going to needs be before it."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "be going to",
  "q": "___ you going to buy her something?",
  "o": [
   "Are",
   "Do",
   "Is",
   "Have"
  ],
  "a": 0,
  "why": "The question moves be to the front: are you going to buy.",
  "ar": "السؤال بيقدم be في الأول: are you going to buy.",
  "w": [
   "",
   "Do needs a plain verb, and going is the -ing form.",
   "Is goes with he, she and it, not with you.",
   "Have is not used to make this question."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "be going to",
  "q": "\"Are you going to have a party?\" \"No, we ___.\"",
  "o": [
   "aren't",
   "don't",
   "not",
   "isn't"
  ],
  "a": 0,
  "why": "The short answer repeats be: no, we are not, so aren't.",
  "ar": "الإجابة القصيرة بتعيد be: no, we are not، يعني aren't.",
  "w": [
   "",
   "Don't answers a question with a main verb.",
   "Not cannot stand alone as an answer.",
   "Isn't goes with he, she and it, not with we."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "be going to",
  "q": "I ___ do anything special this year.",
  "o": [
   "am not going to",
   "not going to",
   "don't going to",
   "amn't going to"
  ],
  "a": 0,
  "why": "The negative puts not after be: I am not going to.",
  "ar": "النفي بيحط not بعد be: I am not going to.",
  "w": [
   "",
   "Not going to has no verb be.",
   "Don't cannot be followed by going to.",
   "Amn't is not used in standard English."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "be going to",
  "q": "We ___ them some flowers next week.",
  "o": [
   "are going to send",
   "send",
   "sent",
   "sends"
  ],
  "a": 0,
  "why": "Next week is the future, so the sentence takes are going to send.",
  "ar": "next week مستقبل، فالجملة بتاخد are going to send.",
  "w": [
   "",
   "The simple present states a habit; next week needs going to.",
   "Sent is the past.",
   "Sends goes with he, she and it, not with we."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "indirect object",
  "q": "I'm going to buy ___.",
  "o": [
   "my mother something special",
   "something special my mother",
   "to my mother something special",
   "my mother to something special"
  ],
  "a": 0,
  "why": "The person comes first, then the thing: buy my mother something special.",
  "ar": "الشخص بييجي الأول وبعده الحاجة: buy my mother something special.",
  "w": [
   "",
   "The person comes before the thing.",
   "To is not used when the person comes first.",
   "The thing comes last, and to is not used here."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "indirect object",
  "q": "Let's send ___ some flowers.",
  "o": [
   "them",
   "they",
   "their",
   "theirs"
  ],
  "a": 0,
  "why": "After send the person is an object pronoun: them.",
  "ar": "بعد send الشخص بيبقى ضمير مفعول: them.",
  "w": [
   "",
   "They is a subject pronoun.",
   "Their is possessive and needs a noun after it.",
   "Theirs is possessive and stands alone."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "indirect object",
  "q": "Alicia isn't going to give Dave anything. She isn't going to give ___ anything.",
  "o": [
   "him",
   "he",
   "his",
   "himself"
  ],
  "a": 0,
  "why": "Dave is the person receiving, so the object pronoun is him.",
  "ar": "Dave هو الشخص اللي بياخد، فضمير المفعول him.",
  "w": [
   "",
   "He is a subject pronoun.",
   "His is possessive.",
   "Himself is reflexive, and it would mean Dave gives to Dave."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "indirect object pronouns",
  "q": "I'm going to buy my sister a card. I'm going to buy ___ a card.",
  "o": [
   "her",
   "she",
   "hers",
   "herself"
  ],
  "a": 0,
  "why": "My sister becomes her.",
  "ar": "my sister بتبقى her.",
  "w": [
   "",
   "She is a subject pronoun.",
   "Hers is possessive and stands alone.",
   "Herself is reflexive."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "indirect object pronouns",
  "q": "Let's send mom and dad some flowers. Let's send ___ some flowers.",
  "o": [
   "them",
   "us",
   "him",
   "they"
  ],
  "a": 0,
  "why": "Two people become them.",
  "ar": "شخصين بيبقوا them.",
  "w": [
   "",
   "Us would mean the speaker and others, not mom and dad.",
   "Him is one male person.",
   "They is a subject pronoun."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "dates",
  "q": "My birthday is on the ___ of May.",
  "o": [
   "twenty-first",
   "twenty-one",
   "twenty-oneth",
   "twentieth-first"
  ],
  "a": 0,
  "why": "A day of the month takes an ordinal: the twenty-first of May.",
  "ar": "يوم الشهر بياخد رقم ترتيبي: the twenty-first of May.",
  "w": [
   "",
   "A day of the month takes an ordinal, not a cardinal number.",
   "Twenty-oneth is not a word.",
   "The ordinal of twenty-one is twenty-first, not twentieth-first."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "birthday",
  "q": "We sing and give presents on the day she was born. It is her ___.",
  "o": [
   "birthday",
   "anniversary",
   "holiday",
   "card"
  ],
  "a": 0,
  "why": "The day you were born, celebrated every year, is your birthday.",
  "ar": "اليوم اللي اتولدت فيه وبيتحتفل بيه كل سنة هو birthday.",
  "w": [
   "",
   "An anniversary repeats the date of an event such as a wedding.",
   "A holiday is a day off work or school.",
   "A card is the folded paper you write in."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "anniversary",
  "q": "They married on 3 June, and every 3 June they celebrate the same date. It is their ___.",
  "o": [
   "anniversary",
   "birthday",
   "present",
   "party"
  ],
  "a": 0,
  "why": "The same date as an important event, every year after it, is an anniversary.",
  "ar": "نفس تاريخ مناسبة مهمة كل سنة بعديها هو anniversary.",
  "w": [
   "",
   "A birthday is the day a person was born.",
   "A present is something you give.",
   "A party is the celebration itself, not the date."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "present",
  "q": "You give it to someone in a box with paper around it. It is a ___.",
  "o": [
   "present",
   "card",
   "necklace",
   "calendar"
  ],
  "a": 0,
  "why": "Something you give someone is a present.",
  "ar": "الحاجة اللي بتديها لحد هي present.",
  "w": [
   "",
   "A card is folded paper with a message, not a box.",
   "A necklace is jewellery you wear.",
   "A calendar shows the days and months."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "celebrate",
  "q": "You have a party and a cake for a good day. You ___ it.",
  "o": [
   "celebrate",
   "invite",
   "send",
   "write"
  ],
  "a": 0,
  "why": "To celebrate is to do something special for a good day.",
  "ar": "celebrate معناها تعمل حاجة مميزة ليوم حلو.",
  "w": [
   "",
   "Invite means ask people to come.",
   "Send means post or give something.",
   "Write means put words on paper."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "invite",
  "q": "You ask twenty people to come to your party. You ___ them.",
  "o": [
   "invite",
   "celebrate",
   "give",
   "buy"
  ],
  "a": 0,
  "why": "To invite is to ask someone to come.",
  "ar": "invite معناها تطلب من حد يجي.",
  "w": [
   "",
   "Celebrate is what you do at the party, not the asking.",
   "Give is what you do with a present.",
   "Buy is what you do in a shop."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "necklace",
  "q": "She wears it around her neck. It is a ___.",
  "o": [
   "necklace",
   "card",
   "present",
   "flower"
  ],
  "a": 0,
  "why": "Jewellery you wear around your neck is a necklace.",
  "ar": "الحلي اللي بتتلبس في الرقبة هي necklace.",
  "w": [
   "",
   "A card is folded paper with a message.",
   "A present is any gift.",
   "A flower is a plant, not jewellery."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "flowers",
  "q": "It is her birthday, so we send her ___: red roses.",
  "o": [
   "flowers",
   "a necklace",
   "a calendar",
   "an anniversary"
  ],
  "a": 0,
  "why": "Roses are flowers, and flowers are a common present.",
  "ar": "الورد هو flowers، والورد هدية شائعة.",
  "w": [
   "",
   "A necklace is jewellery, and roses are not jewellery.",
   "A calendar shows the days and months.",
   "An anniversary is a date, not something you send."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "card",
  "q": "You write a message in it and give it with the present. It is a ___.",
  "o": [
   "card",
   "necklace",
   "flower",
   "cake"
  ],
  "a": 0,
  "why": "Folded paper with a message inside is a card.",
  "ar": "الورقة المطوية اللي فيها رسالة هي card.",
  "w": [
   "",
   "A necklace is jewellery you wear.",
   "A flower is a plant.",
   "A cake is food."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "dates",
  "q": "The 23rd of May is ___.",
  "o": [
   "the twenty-third",
   "the twenty-three",
   "the twenty and third",
   "the twenty-threeth"
  ],
  "a": 0,
  "why": "23rd is the twenty-third.",
  "ar": "23rd هي the twenty-third.",
  "w": [
   "",
   "A day of the month takes an ordinal, not a cardinal number.",
   "And is not used inside the ordinal.",
   "Twenty-threeth is not a word; three becomes third."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "dates",
  "q": "Which month comes after August?",
  "o": [
   "September",
   "October",
   "July",
   "June"
  ],
  "a": 0,
  "why": "The order is August, September, October.",
  "ar": "الترتيب: أغسطس، سبتمبر، أكتوبر.",
  "w": [
   "",
   "October comes after September, not straight after August.",
   "July comes before August.",
   "June comes before July."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "dates",
  "q": "The first day of the month is ___.",
  "o": [
   "the 1st",
   "the 1th",
   "the 1nd",
   "the 1rd"
  ],
  "a": 0,
  "why": "First is written 1st.",
  "ar": "أول يوم بيتكتب 1st.",
  "w": [
   "",
   "1th is not the ending for first.",
   "1nd is not the ending for first.",
   "1rd is not the ending for first."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "party",
  "q": "To have a party you need people, food and ___.",
  "o": [
   "a place",
   "a present",
   "a card",
   "a calendar"
  ],
  "a": 0,
  "why": "A party is people together, usually with food, in a place.",
  "ar": "الحفلة ناس مع بعض، وغالباً أكل، في مكان.",
  "w": [
   "",
   "A present is a gift, and a party does not need one to happen.",
   "A card is a message on paper.",
   "A calendar shows the dates."
  ]
 }
]
};
/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: Alicia and Dave, and their mother's birthday",
  "ar": "الاستماع: أليسيا وديف، وعيد ميلاد مامتهم"
 },
 "lead": {
  "en": "The conversation, exercise C: Alicia and her brother Dave, in front of the calendar on the wall. Three events are on that calendar and the two of them work through all three. Listen once for the three events, and once for who is going to do what.",
  "ar": "محادثة الجلسة نفسها، تمرين C: أليسيا وأخوها ديف، قدام الكالندر اللي على الحيطة. تلات مناسبات على الكالندر، والاتنين بيمشوا عليهم واحدة واحدة. اسمع مرة للتلات مناسبات، ومرة لمين هيعمل إيه."
 },
 "src": {
  "en": "The recording for, 2.02, with the two speakers: a woman for Alicia and a man for Dave. The file opens with the page announcement, which runs to 8.6 seconds, and the conversation starts at 9 seconds. Each line below carries the exact point in the file where it starts.",
  "ar": "تسجيل الجلسة نفسها ل، 2.02، بصوتين من النص: ست لأليسيا وراجل لديف. التسجيل بيبدأ بإعلان النص من النص، وبيكمل لحد 8.6 ثانية، والمحادثة بتبدأ عند 9 ثانية. وكل سطر تحت معاه بالظبط مكان بدايته في الملف."
 },
 "people": {
  "Alicia": {
   "en": "Alicia",
   "ar": "أليسيا"
  },
  "Dave": {
   "en": "Dave",
   "ar": "ديف"
  }
 },
 "points": [
  {
   "id": "p1",
   "head": {
    "en": "Before you listen",
    "ar": "قبل ما تسمع"
   },
   "body": {
    "en": "Three events are on the calendar. Listen and write down the three dates and what each one is. The dates are in the conversation as ordinals: the first, the tenth, the twenty-third. Do not read the transcript first; the whole point of the exercise is to hear the three dates.",
    "ar": "تلات مناسبات على الكالندر. اسمع واكتب التلات تواريخ وكل واحدة إيه. التواريخ في المحادثة بالترتيب: the first و the tenth و the twenty-third. ما تقراش النص الأول؛ كل هدف التمرين إنك تسمع التلات تواريخ."
   },
   "phrase": "It's mom's birthday on the first, remember? She's going to be 50.",
   "line": "l01",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"going to\" becomes /ɡənə/, and \"remember?\" rises at the end.",
    "ar": "«going to» بتبقى /ɡənə/، و«remember?» بتطلع في آخرها."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How they talk about a plan",
    "ar": "إزاي بيتكلموا عن خطة"
   },
   "body": {
    "en": "Everything they plan takes be going to, not will: I'm going to buy her something special, she's going to be 50, we're going to send them some flowers. The difference matters here. Going to is for something already decided, a plan in their heads; will would sound like a promise made on the spot. Listen for how many going to sentences they use in seven lines.",
    "ar": "كل حاجة بيخططوا ليها بـ be going to، مش will: I'm going to buy her something special و she's going to be 50 و we're going to send them some flowers. والفرق مهم هنا. going to لحاجة متقررة خلاص، خطة في دماغهم؛ أما will فبتطلع وعد اتقال في اللحظة. اسمع هما استخدموا كام جملة going to في سبع سطور."
   },
   "phrase": "I'm going to buy her something special, like a necklace.",
   "line": "l03",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "natural": {
    "label": {
     "en": "The whole conversation",
     "ar": "المحادثة كلها"
    }
   },
   "where": {
    "en": "\"buy her\" runs together as /baɪə/, and \"going to\" becomes /ɡənə/.",
    "ar": "«buy her» بتتقال /baɪə/، و«going to» بتبقى /ɡənə/."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "Who gets what",
    "ar": "مين هياخد إيه"
   },
   "body": {
    "en": "This is where the indirect object lives. Buy her something special: her is Alicia's mother, and she comes straight after the verb. Send them some flowers: them is mom and dad. Give Dave anything: Dave is the person, so he comes before anything. Every present in this conversation is said person first, thing second.",
    "ar": "هنا المفعول غير المباشر. buy her something special: الـ her دي مامتهم، وبتيجي بعد الفعل على طول. و send them some flowers: الـ them دي ماما وبابا. و give Dave anything: ديف هو الشخص، فبييجي قبل anything. كل هدية في المحادثة بتتقال الشخص الأول والحاجة التانية."
   },
   "phrase": "We? You mean I do. Let's, um, send them some flowers.",
   "line": "l05",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"send them\" runs together as /senəm/, and the stress falls on \"flowers\".",
    "ar": "«send them» بتتقال /senəm/، والنبرة على flowers."
   }
  },
  {
   "id": "p4",
   "head": {
    "en": "The last line, and why it is funny",
    "ar": "السطر الأخير، وليه مضحك"
   },
   "body": {
    "en": "Dave's birthday is on the twenty-third, and Alicia answers with the same present he gave her: nothing. The joke works because she uses the same pattern as before, going to get you something, and then takes it away. Listen to the last two lines together, then answer the questions.",
    "ar": "عيد ميلاد ديف في التالت والعشرين، وأليسيا بترد بنفس الهدية اللي هو ديهالها: ولا حاجة. النكتة شغالة لأنها بتستخدم نفس الشكل اللي قبله، going to get you something، وبعدها بتشيله. اسمع السطرين الأخيرين مع بعض، وبعدها جاوب الأسئلة."
   },
   "phrase": "Yeah, I know. I'm going to get you the same thing you got me. Nothing.",
   "line": "l07",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"get you\" runs together as /ɡetʃə/, and \"Nothing\" takes the strongest stress.",
    "ar": "«get you» بتتقال /ɡetʃə/، و«Nothing» عليها أقوى نبرة."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "l4s7-a1.mp3",
  "lines": [
   {
    "id": "l01",
    "start": 0.15,
    "end": 4.17,
    "who": "Alicia",
    "text": "It's mom's birthday on the first, remember? She's going to be 50.",
    "ar": "عيد ميلاد ماما في الأول، فاكرة؟ هتبقى خمسين.",
    "tip": {
     "en": "going to be 50: a plan that is certain.",
     "ar": "going to be 50: حاجة متأكد منها."
    }
   },
   {
    "id": "l02",
    "start": 4.67,
    "end": 7.21,
    "who": "Dave",
    "text": "Oh, that's right. What are you going to get her?",
    "ar": "أوه، صح. هتجيبلها إيه؟",
    "tip": {
     "en": "get her: the person comes right after the verb.",
     "ar": "get her: الشخص بييجي بعد الفعل على طول."
    }
   },
   {
    "id": "l03",
    "start": 8.04,
    "end": 14.42,
    "who": "Alicia",
    "text": "I'm going to buy her something special, like a necklace. Then it's mom and dad's anniversary on the tenth.",
    "ar": "هشتري لها حاجة مميزة، زي قلادة. وبعدها عيد جواز ماما وبابا في العاشر.",
    "tip": {
     "en": "buy her something: person, then thing.",
     "ar": "buy her something: الشخص وبعده الحاجة."
    }
   },
   {
    "id": "l04",
    "start": 14.78,
    "end": 17.67,
    "who": "Dave",
    "text": "Right. We usually give them something.",
    "ar": "صح. إحنا عادةً بنديهم حاجة.",
    "tip": {
     "en": "usually: this is a habit, so no going to.",
     "ar": "usually: دي عادة، فمفيش going to."
    }
   },
   {
    "id": "l05",
    "start": 18.01,
    "end": 22.93,
    "who": "Alicia",
    "text": "We? You mean I do. Let's, um, send them some flowers.",
    "ar": "إحنا؟ يعني أنا اللي بدي. تعالى، أمم، نبعتلهم شوية ورد.",
    "tip": {
     "en": "Let's send them: a suggestion, with them for mom and dad.",
     "ar": "Let's send them: اقتراح، والـ them لماما وبابا."
    }
   },
   {
    "id": "l06",
    "start": 23.27,
    "end": 26.59,
    "who": "Dave",
    "text": "Okay. And it's my birthday on the twenty-third.",
    "ar": "ماشي. وعيد ميلادي أنا في التالت والعشرين.",
    "tip": {
     "en": "twenty-third: the ordinal, not twenty-three.",
     "ar": "twenty-third: بالترتيب، مش twenty-three."
    }
   },
   {
    "id": "l07",
    "start": 27.07,
    "end": 32.16,
    "who": "Alicia",
    "text": "Yeah, I know. I'm going to get you the same thing you got me. Nothing.",
    "ar": "أيوه، عارفة. هجيبلك نفس الحاجة اللي جبتها لي. ولا حاجة.",
    "tip": {
     "en": "get you. you got me: the same pattern, turned round.",
     "ar": "get you. you got me: نفس الشكل، بس بالعكس."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "What are the three events on the calendar?",
   "o": [
    "Their mother's birthday on the first, their parents' anniversary on the tenth, and Dave's birthday on the twenty-third.",
    "Two birthdays and a wedding.",
    "A birthday, a holiday and an exam."
   ],
   "a": 0,
   "why": {
    "en": "It's mom's birthday on the first. mom and dad's anniversary on the tenth. it's my birthday on the twenty-third.",
    "ar": "عيد ميلاد ماما في الأول. وعيد جواز ماما وبابا في العاشر. وعيد ميلادي في التالت والعشرين."
   }
  },
  {
   "id": "q2",
   "q": "How old is their mother going to be?",
   "o": [
    "50",
    "40",
    "60"
   ],
   "a": 0,
   "why": {
    "en": "She's going to be 50.",
    "ar": "هتبقى خمسين."
   }
  },
  {
   "id": "q3",
   "q": "What is Alicia going to buy her mother?",
   "o": [
    "Something special, like a necklace.",
    "Some flowers.",
    "A card and nothing else."
   ],
   "a": 0,
   "why": {
    "en": "I'm going to buy her something special, like a necklace.",
    "ar": "هشتري لها حاجة مميزة، زي قلادة."
   }
  },
  {
   "id": "q4",
   "q": "What do they decide to send their parents for the anniversary?",
   "o": [
    "Some flowers.",
    "A necklace.",
    "A card."
   ],
   "a": 0,
   "why": {
    "en": "Let's, um, send them some flowers.",
    "ar": "تعالى نبعتلهم شوية ورد."
   }
  },
  {
   "id": "q5",
   "q": "Who does the giving, according to Dave and Alicia?",
   "o": [
    "Alicia says she is the one who does it.",
    "Dave says he always does it.",
    "Their mother does it herself."
   ],
   "a": 0,
   "why": {
    "en": "Dave: We usually give them something. Alicia: We? You mean I do.",
    "ar": "ديف: إحنا عادةً بنديهم حاجة. أليسيا: إحنا؟ يعني أنا اللي بدي."
   }
  },
  {
   "id": "q6",
   "q": "What is Alicia going to get Dave for his birthday?",
   "o": [
    "Nothing - the same thing he got her.",
    "A necklace.",
    "Some flowers."
   ],
   "a": 0,
   "why": {
    "en": "I'm going to get you the same thing you got me. Nothing.",
    "ar": "هجيبلك نفس الحاجة اللي جبتها لي. ولا حاجة."
   }
  }
 ]
};
/* ---------- 4. READING ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'The Birthday Nobody Planned', ar: 'عيد الميلاد اللي محدش خطط له' },
 text: [
 'My grandmother is ninety-one, and for sixty years she has done the same thing on her birthday: nothing. No party, no cake, no presents. She says a birthday is a day like any other, and that a person who wants a party can arrange one himself. So this year my cousin Dina decided to arrange one for her, and she did not tell anybody in the family.',
 'Dina is going to fly in from Dubai on the Thursday. My uncle is going to drive down from Alexandria with his three children. I am going to buy the cake, and my brother is going to get the flowers, because he works near the market. Nobody is going to say a word to my grandmother until the Saturday afternoon.',
 'There was one problem: my grandmother cannot keep a secret, but she can smell one. On the Tuesday she called my mother and asked why everybody was suddenly free at the weekend. My mother said nothing, which in our family is the loudest possible answer.',
 'On the Saturday, twenty-two people arrived at her building in one hour. The neighbour on the ground floor let them all in and said nothing, because she had been told. My grandmother opened the door in her house clothes, looked at the whole family in the corridor, and said one sentence: who is going to make the tea for all these people?',
 'Then she started crying, and then she started giving orders. Dina was going to sit with her, my uncle was going to move the furniture, and I was going to cut the cake. The flowers went on the table, and my brother, who had carried them across the city, got no thank you at all, which he says is normal.',
 'At the end of the evening she told me that a birthday is a day like any other, and that this one had been a day like no other. She is going to be ninety-two next year. She has already asked Dina what she is going to do.'
 ],
 qs: [
 { id: 'r1', q: 'What has the grandmother done on her birthday for sixty years?',
 o: ['Nothing at all: no party, no cake, no presents.', 'A small party with the family.', 'She goes to Dubai.'], a: 0,
 why: { en: 'For sixty years she has done the same thing on her birthday: nothing.', ar: 'ستين سنة بتعمل نفس الحاجة في عيد ميلادها: ولا حاجة.' } },
 { id: 'r2', q: 'Who is going to buy the cake?',
 o: ['The writer.', 'Dina.', 'The uncle from Alexandria.'], a: 0,
 why: { en: 'I am going to buy the cake, and my brother is going to get the flowers.', ar: 'أنا هشتري التورتة، وأخويا هيجيب الورد.' } },
 { id: 'r3', q: 'How did the grandmother find out something was happening?',
 o: ['She noticed everybody was suddenly free at the weekend.', 'Dina told her on the phone.', 'The neighbour told her.'], a: 0,
 why: { en: 'She asked why everybody was suddenly free at the weekend.', ar: 'سألت ليه الكل فاضي في الويك إند فجأة.' } },
 { id: 'r4', q: 'What was the first thing she said when she opened the door?',
 o: ['Who is going to make the tea for all these people?', 'Thank you, Dina.', 'Why is nobody wearing a suit?'], a: 0,
 why: { en: 'She looked at the whole family and said: who is going to make the tea for all these people?', ar: 'بصت للعيلة كلها وقالت: مين هيعمل شاي للناس دي كلها؟' } },
 { id: 'r5', q: 'What happened after she started crying?',
 o: ['She started giving orders to everybody.', 'She asked everybody to leave.', 'She went to her room.'], a: 0,
 why: { en: 'Then she started crying, and then she started giving orders.', ar: 'وبعدها عيّطت، وبعدها بدأت تدي أوامر.' } },
 { id: 'r6', q: 'What has she already asked Dina about next year?',
 o: ['What she is going to do.', 'Who is going to pay.', 'When she is going to fly in.'], a: 0,
 why: { en: 'She has already asked Dina what she is going to do.', ar: 'سألت دينا خلاص هتعمل إيه.' } }
 ],
 personal: {
 q: { en: 'Write four sentences about the next celebration in your family. One with going to and a plan. One with going to and a question. One with an indirect object: buy someone something, or send someone something. One with a pronoun instead of the name.', ar: 'اكتب أربع جمل عن المناسبة الجاية في عيلتك. جملة بـ going to وخطة. وجملة سؤال بـ going to. وجملة فيها مفعول غير مباشر: buy someone something أو send someone something. وجملة بضمير بدل الاسم.' },
 help: [
 { en: 'Next month we are going to.', ar: 'الشهر الجاي إحنا هـ.' },
 { en: 'Are you going to. ?', ar: 'إنت هـ. ؟' },
 { en: 'I am going to buy my. something.', ar: 'هشتري لـ. حاجة.' },
 { en: 'I am going to send her / him / them.', ar: 'هبعت لها / له / لهم.' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8,
 minWords: 70,
 needPhrases: 3,
 prompt: { en: 'Write about your next family celebration: eight sentences, and every plan in it uses be going to. Say which celebration it is and the date in ordinal form, say what three people are going to do, and give at least one present with the person first: I am going to buy my mother a scarf, or send her some flowers. Use at least three of the phrases below.', ar: 'اكتب عن المناسبة الجاية في عيلتك: تماني جمل، وكل خطة فيها بـ be going to. قول المناسبة إيه وتاريخها بالترتيب، وقول تلاتة هيعملوا إيه، وادي هدية واحدة على الأقل والشخص قبلها: I am going to buy my mother a scarf أو send her some flowers. واستخدم تلاتة على الأقل من العبارات اللي تحت.' },
 help: [
 { en: 'Open with the event and the date: Next month, on the twenty-first of.', ar: 'ابدأ بالمناسبة والتاريخ: الشهر الجاي، في الواحد والعشرين من.' },
 { en: 'Then three people and their plans: My sister is going to., my father is going to.', ar: 'وبعدها تلاتة وخططهم: أختي هـ. ، وبابا هـ.' },
 { en: 'Then the presents, person first: I am going to buy my mother something, and send my uncle a card.', ar: 'وبعدها الهدايا، والشخص الأول: هشتري لماما حاجة، وهبعت لعمي كارت.' },
 { en: 'Finish with one thing you are not going to do, and why.', ar: 'اختم بحاجة واحدة مش هتعملها، وليه.' }
 ],
 starters: [
 'Next month, on the. of., my family is going to.',
 'My. is going to.',
 'We are going to buy. for.',
 'I am going to send. a.',
 'Are you going to.? I am, and my. is going to.',
 'Nobody is going to.',
 'My. is going to get. something.',
 'I am not going to., because.'
 ],
 phrases: ['is going to', 'are going to', 'I am going to buy', 'send them', 'buy her', 'on the twenty-first', 'not going to', 'for the anniversary'],
 model: 'Next month, on the tenth of March, my family is going to celebrate my parents\' anniversary. My sister is going to book a table at a restaurant near the river, and my father is going to drive my mother there without telling her where they are going. I am going to buy my mother some flowers, and I am going to send my uncle a card, because he cannot come. My brother is going to get them a photograph of the whole family, and my aunt is going to make a cake. Nobody is going to say anything to my mother until the evening. I am not going to take any photographs with my phone, because last year I spent the whole dinner looking at it.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20,
 fastSeconds: 5,
 tips: [
 { en: 'Every plan is a going to sentence, and the person comes before the thing: buy her something, send them a card.', ar: 'كل خطة جملة going to، والشخص بييجي قبل الحاجة: buy her something و send them a card.' },
 { en: 'Say the date as an ordinal: on the third, on the twenty-first.', ar: 'قول التاريخ بالترتيب: on the third و on the twenty-first.' },
 { en: 'If you stop, ask the other person: are you going to do anything special?', ar: 'لو وقفت، اسأل التاني: are you going to do anything special؟' }
 ],
 qs: [
 { id: 's1', q: 'Are you going to do anything special for your next birthday?', qAr: 'هتعمل حاجة مميزة في عيد ميلادك الجاي؟',
 use: ['I am going to.', 'I am not going to.'],
 model: 'My next birthday is on the twenty-second of September, and I am not going to do anything big. I am going to have dinner with my family at home, and my mother is going to make the same cake she makes every year. I am going to invite two friends, because I do not like big parties.',
 modelAr: 'عيد ميلادي الجاي في التاني والعشرين من سبتمبر، ومش هعمل حاجة كبيرة. هتعشى مع عيلتي في البيت، وماما هتعمل نفس التورتة اللي بتعملها كل سنة. وهعزم صاحبين، لأني مش بحب الحفلات الكبيرة.' },
 { id: 's2', q: 'What are you going to get your friends on their birthdays?', qAr: 'هتجيب إيه لأصحابك في أعياد ميلادهم؟',
 use: ['I am going to get. something.', 'I am going to buy them.'],
 model: 'I am going to buy my best friend a book every year, because she reads more than anybody I know. For my other friends I usually buy them something small, like a good pen or a notebook, and I am going to send them a card too. I am not going to buy expensive presents, because it makes people uncomfortable.',
 modelAr: 'هشتري لصحبتي كتاب كل سنة، لأنها بتقرأ أكتر من أي حد أعرفه. ولأصحابي التانيين عادةً بشتري لهم حاجة صغيرة، زي قلم كويس أو نوت بوك، وهبعتلهم كارت كمان. ومش هشتري هدايا غالية، لأنها بتخلي الناس محرجين.' },
 { id: 's3', q: 'When are your parents\' birthdays, and what are you going to buy them?', qAr: 'أعياد ميلاد والديك إمتى، وهتشتري لهم إيه؟',
 use: ['My mother\'s birthday is on the.', 'I am going to buy her.'],
 model: 'My mother\'s birthday is on the fourteenth of February, which is difficult, because it is the same week as Valentine\'s Day. I am going to buy her a scarf this year, and I am going to send her some flowers on the day, because I work late. My father\'s birthday is on the third of August, and I am going to get him a new wallet.',
 modelAr: 'عيد ميلاد ماما في الأربعتاشر من فبراير، وده صعب، لأنه نفس أسبوع عيد الحب. هشتريلها طرحة السنة دي، وهبعتلها ورد في اليوم، لأني بشتغل لوقت متأخر. وعيد ميلاد بابا في التالت من أغسطس، وهجيبه محفظة جديدة.' },
 { id: 's4', q: 'What are your parents going to do for their anniversary?', qAr: 'والديك هيعملوا إيه في عيد جوازهم؟',
 use: ['They are going to.', 'I am going to send them.'],
 model: 'They are going to go to the sea for three days, I think, because my father has been talking about it for a month. My sister and I are going to send them some flowers on the morning of the day, and we are going to buy them a photograph of all of us. They are not going to have a big party, because my mother hates being the centre of attention.',
 modelAr: 'هيروحوا البحر تلات أيام، أنا شايف، لأن بابا بيتكلم عن ده من شهر. وأنا وأختي هنبعتلهم ورد صباح اليوم، وهنشتري لهم صورة لينا كلنا. ومش هيعملوا حفلة كبيرة، لأن ماما بتكره تكون مركز الاهتمام.' },
 { id: 's5', q: 'Are you and your friends going to send cards this year, or is a message enough?', qAr: 'إنت وأصحابك هتبعتوا كروت السنة دي، ولا رسالة كفاية؟',
 use: ['I think a message is.', 'I am going to send.'],
 model: 'For most friends a message is enough, I think, because everybody writes on the same day anyway. But I am going to send a card to my grandmother and to my old teacher, because they are the two people who really keep them. A card costs almost nothing and it stays on the table for a week.',
 modelAr: 'لمعظم الأصحاب رسالة كفاية، أنا شايف، لأن الكل بيكتب في نفس اليوم برضه. بس هبعت كارت لجدتي وللمدرس القديم بتاعي، لأنهم الاتنين اللي بيحتفظوا بيهم فعلاً. والكارت تكلفته ولا حاجة وبيقعد على الترابيزة أسبوع.' },
 { id: 's6', q: 'Tell me about a birthday you remember. What happened?', qAr: 'احكيلي عن عيد ميلاد فاكره. حصل فيه إيه؟',
 use: ['I remember.', 'We were going to., but.'],
 model: 'I remember my tenth birthday, because everything went wrong. We were going to have a party in the garden, but it rained for two hours, so twenty children sat in our living room. My mother was going to bring the cake at five, and the baker called to say it was not ready. We ate biscuits and watched television, and it was the best birthday I can remember.',
 modelAr: 'فاكر عيد ميلادي العاشر، لأن كل حاجة مشيت غلط. كنا هنعمل حفلة في الجنينة، بس الدنيا أمطرت ساعتين، فقعد عشرين طفل في الصالة. وماما كانت هتجيب التورتة الساعة خمسة، والمخبز كلم يقول لسه مش جاهزة. أكلنا بسكوت واتفرجنا على التلفزيون، وكان أحلى عيد ميلاد فاكره.' }
 ]
};
/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'l4s7-a1.mp3',
 lines: [
 { id: 's01', slow: 'l4s7-s01-slow.wav', start: 0.15, end: 4.17, who: 'Alicia', text: 'It\'s mom\'s birthday on the first, remember? She\'s going to be 50.', ar: 'عيد ميلاد ماما في الأول، فاكرة؟ هتبقى خمسين.',
 tip: { en: 'birthday and first carry the beat; going to runs quickly.', ar: 'birthday و first عليهم النبر؛ و going to بتتقال بسرعة.' } },
 { id: 's02', slow: 'l4s7-s02-slow.wav', start: 4.67, end: 7.21, who: 'Dave', text: 'What are you going to get her?', ar: 'هتجيبلها إيه؟',
 tip: { en: 'The question rises on get her.', ar: 'السؤال بيطلع على get her.' } },
 { id: 's03', slow: 'l4s7-s03-slow.wav', start: 8.04, end: 11.26, who: 'Alicia', text: 'I\'m going to buy her something special, like a necklace.', ar: 'هشتري لها حاجة مميزة، زي قلادة.',
 tip: { en: 'SPECIAL is the strong word; necklace is slow and clear.', ar: 'SPECIAL هي الكلمة القوية؛ و necklace بطيئة وواضحة.' } },
 { id: 's04', slow: 'l4s7-s04-slow.wav', start: 11.90, end: 14.42, who: 'Alicia', text: 'Then it\'s mom and dad\'s anniversary on the tenth.', ar: 'وبعدها عيد جواز ماما وبابا في العاشر.',
 tip: { en: 'anniversary is the long word: an-ni-VER-sa-ry.', ar: 'anniversary أطول كلمة: an-ni-VER-sa-ry.' } },
 { id: 's05', slow: 'l4s7-s05-slow.wav', start: 16.07, end: 17.67, who: 'Dave', text: 'We usually give them something.', ar: 'إحنا عادةً بنديهم حاجة.',
 tip: { en: 'usually is quick and unstressed.', ar: 'usually سريعة ومن غير نبر.' } },
 { id: 's06', slow: 'l4s7-s06-slow.wav', start: 20.81, end: 22.93, who: 'Alicia', text: 'Let\'s send them some flowers.', ar: 'تعالى نبعتلهم شوية ورد.',
 tip: { en: 'send them joins into one sound: send-em.', ar: 'send them بيتقالوا كصوت واحد: send-em.' } },
 { id: 's07', slow: 'l4s7-s07-slow.wav', start: 24.66, end: 26.59, who: 'Dave', text: 'And it\'s my birthday on the twenty-third.', ar: 'وعيد ميلادي أنا في التالت والعشرين.',
 tip: { en: 'twenty-third falls at the end.', ar: 'twenty-third بتنزل في الآخر.' } },
 { id: 's08', slow: 'l4s7-s08-slow.wav', start: 28.75, end: 32.16, who: 'Alicia', text: 'I\'m going to get you the same thing you got me. Nothing.', ar: 'هجيبلك نفس الحاجة اللي جبتها لي. ولا حاجة.',
 tip: { en: 'A pause before Nothing, then one flat word.', ar: 'وقفة قبل Nothing، وبعدها كلمة واحدة هادية.' } }
 ],
 src: { en: 'Eight lines from the recording for, in the order they are spoken, with the exact point in the file where each one starts. The file opens with the page announcement, so the first line here begins at 19 seconds. The two speakers are the actors, a woman and a man.', ar: 'تمانية سطور من تسجيل الجلسة نفسها ل، بالترتيب اللي بيتقالوا بيه، ومع كل واحد بالظبط مكان بدايته في الملف. التسجيل بيبدأ بإعلان النص، فأول سطر هنا بيبدأ عند 19 ثانية. والمتكلمين هما ممثلين النص، ست وراجل.' }
};

/* ---------- 8. THE END OF THE LEVEL ---------- */
/* Session 7 is the last session of Level 4, so the preparation looks back over the level instead of
 forward to a session 8. The words and the questions here review pages 34 and 35. */
window.PREP = {
 "next": "exam",
 "vocab": [
  {
   "en": "birthday",
   "ar": "عيد ميلاد",
   "pct": 100,
   "ex": "It's mom's birthday on the first.",
   "src": "audio"
  },
  {
   "en": "anniversary",
   "ar": "عيد جواز / ذكرى سنوية",
   "pct": 90,
   "ex": "It's mom and dad's anniversary on the tenth.",
   "src": "audio"
  },
  {
   "en": "present",
   "ar": "هدية",
   "pct": 80,
   "ex": "You're going to get a present.",
   "src": "audio"
  },
  {
   "en": "card",
   "ar": "كارت",
   "pct": 70,
   "ex": "Are you going to buy any cards this month?",
   "src": "audio"
  },
  {
   "en": "flowers",
   "ar": "ورد",
   "pct": 60,
   "ex": "Let's send them some flowers.",
   "src": "audio"
  },
  {
   "en": "celebrate",
   "ar": "يحتفل",
   "pct": 50,
   "ex": "Are you going to celebrate anyone's birthday this month?",
   "src": "audio"
  },
  {
   "en": "going to",
   "ar": "هيعمل (خطة)",
   "pct": 40,
   "ex": "I'm going to buy her something special.",
   "src": "session"
  },
  {
   "en": "the twenty-third",
   "ar": "التالت والعشرين",
   "pct": 30,
   "ex": "It's my birthday on the twenty-third.",
   "src": "audio"
  }
 ],
 "errorNote": {
  "en": "The mistake to watch is the order of the two objects. The person comes first: buy my mother something, send them some flowers. Not buy something my mother. The second mistake is will instead of going to: a plan that is already decided takes going to, so I am going to buy her a present, not I will buy her a present. The third is the date: the day of the month is an ordinal, on the twenty-first, never on the twenty-one.",
  "ar": "الغلطة اللي خد بالك منها هي ترتيب المفعولين. الشخص بييجي الأول: buy my mother something و send them some flowers. مش buy something my mother. والتانية will بدل going to: الخطة المتقررة خلاص بـ going to، فـ I am going to buy her a present، مش I will buy her a present. والتالتة التاريخ: يوم الشهر بالترتيب، on the twenty-first، مش on the twenty-one."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "\"I'm going to buy ___ something special.\" (for my mother)",
   "o": [
    "her",
    "she",
    "hers"
   ],
   "a": 0,
   "why": {
    "en": "After buy the person is an object pronoun: her.",
    "ar": "بعد buy الشخص ضمير مفعول: her."
   }
  },
  {
   "id": "q2",
   "q": "Which is right?",
   "o": [
    "We are going to send them some flowers.",
    "We are going to send some flowers them.",
    "We going to send them some flowers."
   ],
   "a": 0,
   "why": {
    "en": "Person first, and be is never dropped: we are going to.",
    "ar": "الشخص الأول، و be مش بيتشال: we are going to."
   }
  },
  {
   "id": "q3",
   "q": "\"My birthday is on the ___ of May.\" (23)",
   "o": [
    "twenty-third",
    "twenty-three",
    "twenty and third"
   ],
   "a": 0,
   "why": {
    "en": "The day of the month is an ordinal.",
    "ar": "يوم الشهر بالترتيب."
   }
  },
  {
   "id": "q4",
   "q": "\"A: Are you going to have a party? B: No, we ___.\"",
   "o": [
    "aren't",
    "don't",
    "not"
   ],
   "a": 0,
   "why": {
    "en": "The short answer repeats be: no, we are not, so aren't.",
    "ar": "الجواب القصير بيكرر be: no, we are not، يعني aren't."
   }
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "A new conversation with the words for the exam",
  "ar": "محادثة جديدة بكلمات الامتحان"
 },
 "dialogue": [
  {
   "who": "Tarek",
   "text": "It is my mother's birthday on the twenty-third.",
   "ar": "عيد ميلاد أمي يوم 23.",
   "audio": "prep-l4s7-s01.mp3"
  },
  {
   "who": "Salma",
   "text": "What present are you going to buy?",
   "ar": "هتشتري هدية إيه؟",
   "audio": "prep-l4s7-s02.mp3"
  },
  {
   "who": "Tarek",
   "text": "Flowers and a card. We are going to celebrate at home.",
   "ar": "ورد وكارت. هنتحتفل في البيت.",
   "audio": "prep-l4s7-s03.mp3"
  },
  {
   "who": "Salma",
   "text": "And your anniversary is the same week.",
   "ar": "وعيد جوازكم نفس الأسبوع.",
   "audio": "prep-l4s7-s04.mp3"
  }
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
 "marks": [
  "birthday",
  "anniversary",
  "present",
  "card",
  "flowers",
  "celebrate",
  "going to",
  "the twenty-third"
 ],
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
  "en": "Before the exam",
  "ar": "قبل الامتحان"
 },
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {
   "en": "Before the exam",
   "ar": "قبل الامتحان"
  },
  "file": "l4s7-prep-v2.mp4",
  "minutes": 2,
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
    "en": "L4S6, L4S5",
    "ar": "جلسات فاتت"
   },
   "items": [
    {
     "id": "l4s6-g1",
     "q": "Which sentence has the comma in the right place?",
     "o": [
      "If you feel stressed, take a break.",
      "If you feel stressed take a break.",
      "If, you feel stressed take a break."
     ],
     "a": 0,
     "why": {
      "en": "The if clause comes first, so a comma follows it.",
      "ar": "جملة if جت الأول، فبعدها فاصلة."
     }
    },
    {
     "id": "l4s6-g2",
     "q": "Which sentence needs no comma?",
     "o": [
      "Take a break if you feel stressed.",
      "Take a break, if you feel stressed.",
      "Take a break if, you feel stressed."
     ],
     "a": 0,
     "why": {
      "en": "The if clause comes second, so no comma.",
      "ar": "جملة if جت في الآخر، فمفيش فاصلة."
     }
    },
    {
     "id": "l4s6-g3",
     "q": "When you feel stressed ___ go to the gym.",
     "o": [
      ", ",
      " and ",
      " but "
     ],
     "a": 0,
     "why": {
      "en": "The when clause comes first, so a comma follows it.",
      "ar": "جملة when جت الأول، فبعدها فاصلة."
     }
    },
    {
     "id": "l4s5-l4s4-l4s3-l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "L4S4, L4S3",
    "ar": "جلسات أقدم"
   },
   "items": [
    {
     "id": "l4s4-l4s3-l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    },
    {
     "id": "l4s4-l4s3-l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g2",
     "q": "A crêpe is a kind of ___.",
     "o": [
      "dessert",
      "a dessert",
      "desserts",
      "the dessert"
     ],
     "a": 0,
     "why": {
      "en": "No article after a kind of.",
      "ar": "بدون أداة بعد a kind of."
     }
    },
    {
     "id": "l4s3-l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    },
    {
     "id": "l4s3-l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g2",
     "q": "A crêpe is a kind of ___.",
     "o": [
      "dessert",
      "a dessert",
      "desserts",
      "the dessert"
     ],
     "a": 0,
     "why": {
      "en": "No article after a kind of.",
      "ar": "بدون أداة بعد a kind of."
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "L4S2, L4S1",
    "ar": "مستويات أقدم"
   },
   "items": [
    {
     "id": "l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    },
    {
     "id": "l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g2",
     "q": "A crêpe is a kind of ___.",
     "o": [
      "dessert",
      "a dessert",
      "desserts",
      "the dessert"
     ],
     "a": 0,
     "why": {
      "en": "No article after a kind of.",
      "ar": "بدون أداة بعد a kind of."
     }
    },
    {
     "id": "l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    }
   ]
  }
 }
};
