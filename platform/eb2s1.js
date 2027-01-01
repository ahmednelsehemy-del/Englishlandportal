/* EB2, Session 1. The content file for one session, fetched when a student opens it.
 Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'eb2s1';
window.SESSION_LEVEL = 2;
window.SESSION_N = 1;
/* English Land, EB2, Session 1. Content module.
 src: "session" = from the EB2 Session1 session, "audio" = from the recordings,
 "auth" = written for this session. */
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
 n: 1,
 title: { en: 'Welcome: you, your class and your numbers', ar: 'أهلاً بيك: أنت وفصلك والأرقام' },
 unit: { en: 'Welcome', ar: 'الوحدة 1: أهلاً' }
 },
 sessions: [
 { n: 1, title: { en: 'Welcome: you, your class and your numbers', ar: 'أهلاً بيك: أنت وفصلك والأرقام' }, src: 'session' },
 { n: 2, title: { en: 'Pronouns, days of the week and the time', ar: 'الضمائر وأيام الأسبوع والوقت' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: three truths and a lie', ar: 'التحضير: تلات حاجات صح وكدبة' },
 lead: { en: 'Hello, and welcome to EB2. We start with a game. Write three things about yourself that are true and one that is not. Read them to the class, and the class asks questions to find the lie.', ar: 'أهلاً بيك في EB2. بنبدأ بلعبة. اكتب تلات حاجات عنك صح وواحدة كدبة. اقرأهم على الفصل، والفصل يسأل أسئلة عشان يلاقي الكدبة.' },
 ask: ['Where are you from?', 'How old are you?', 'What do you do?', 'What is your favourite food?'],
 tell: ['Read your four sentences to the class.', 'Which sentence did the class think was the lie?'] },

 { id: 'intro', type: 'phrases', src: 'session',
 title: { en: 'Introduce yourself', ar: 'عرّف نفسك' },
 lead: { en: 'These are the sentences, with your own information in the gaps. Say all of them out loud once before you go on.', ar: 'دي جمل الجلسة، وبتحط معلوماتك في الفراغات. قولهم كلهم بصوت عالي مرة قبل ما تكمل.' },
 items: [
 { en: 'Hello. My name is …', ar: 'أهلاً. اسمي …', ex: 'Hello. My name is Ahmed.' },
 { en: 'I am … years old.', ar: 'عمري … سنة.', ex: 'I am 29 years old.' },
 { en: 'I am from Egypt.', ar: 'أنا من مصر.', ex: 'I am from Egypt.' },
 { en: 'I live in the city of …', ar: 'أنا ساكن في مدينة …', ex: 'I live in the city of Kafr Elzayat.' },
 { en: 'I am a student. / I am an English teacher.', ar: 'أنا طالب. / أنا مدرس إنجليزي.', ex: 'I am an English teacher.' },
 { en: 'My favourite food is …', ar: 'أكلتي المفضلة هي …', ex: 'My favourite food is pizza.' },
 { en: 'My favourite colour is …', ar: 'لوني المفضل هو …', ex: 'My favourite colour is blue.' }
 ] },

 { id: 'family', type: 'class', src: 'session',
 title: { en: 'Talk about the family in the model', ar: 'اتكلم عن العيلة اللي في النموذج' },
 lead: { en: 'This session gives a model: "I have a small family. My family consists of three members: my parents and my brother. My father is Nazih. He is 58 years old." Answer the questions about that family, the one in the model.', ar: 'الجلسة بيدي نموذج: عيلتي صغيرة، وبتتكون من تلات أفراد: أبوي وأمي وأخويا. أبوي اسمه نزيه وعمره 58 سنة. جاوب الأسئلة عن العيلة اللي في النموذج دي.' },
 ask: ['How many people are in the family?', 'What is the father\'s name? How old is he?', 'Who are the three members of the family?', 'Is the family big or small?'],
 tell: ['Say the model family again in four sentences.', 'Add one sentence about the brother, with his.'] },

 { id: 'pics1', type: 'pics', src: 'session',
 title: { en: 'Classroom language', ar: 'لغة الفصل' },
 lead: { en: 'Two short conversations. One student asks what a thing is, the other asks how to spell a word. Listen to them in the Listening stage.', ar: 'محادثتين قصيرتين من النص. طالب بيسأل الحاجة دي إيه بالإنجليزي، والتاني بيسأل الكلمة بتتكتب إزاي. هتسمعهم في مرحلة الاستماع، ودي النص بتاعتهم.' },
 figs: [
 { img: 'img-eb2s1-classroom.webp', imgClean: 'img-eb2s1-classroom-clean.webp',
 cap: { en: 'Exercise 5 is a listening pair. Play the recording and follow the two pictures: in the first, one student asks what an object is in English and the other answers; in the second, one student asks how to spell a word and the other spells it out letter by letter. Then do both conversations yourselves, first with the pencil and the book, then with three things on your desk.', ar: 'التمرين 5 حوارين استماع. شغّل التسجيل وتابع الصورتين: في الأولى طالب بيسأل عن حاجة بالإنجليزي والتاني بيجاوب، وفي التانية طالب بيسأل عن تهجية كلمة والتاني بيتهجى حرف حرف. وبعدها اعملوا الحوارين بنفسكم، الأول بالقلم والكتاب، وبعدين بتلات حاجات على المكتب.' } }
 ],
 },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: there is, there are, and a date', ar: 'القواعد: there is و there are والتاريخ' },
 lead: { en: 'One thing takes there is. Two or more things take there are. And a birthday is a date: on, then the month, then an ordinal number.', ar: 'حاجة واحدة بتاخد there is، واتنين أو أكتر بياخدوا there are. وعيد الميلاد تاريخ: on وبعده الشهر وبعده رقم ترتيبي.' },
 rows: [
 { q: 'In my class, there is a teacher, a clock and a computer.',
 a: { en: 'There is, then the first thing. The other things follow in the same sentence.', ar: 'there is وبعدها أول حاجة، والباقي بيكمل في نفس الجملة.' } },
 { q: 'There are five desks and five students.',
 a: { en: 'More than one thing takes there are.', ar: 'أكتر من حاجة بياخد there are.' } },
 { q: 'What\'s this in English?',
 a: { en: 'The question for a thing you do not know the word for.', ar: 'السؤال عن حاجة مش عارف كلمتها.' } },
 { q: 'How do you spell book? B-O-O-K.',
 a: { en: 'Spell asks for the letters, one by one.', ar: 'spell بتسأل عن الحروف واحدة واحدة.' } },
 { q: 'My birthday is on November 4th.',
 a: { en: 'on + month + ordinal number.', ar: 'on + الشهر + رقم ترتيبي.' } },
 { q: 'It is an orange pencil.',
 a: { en: 'a before a consonant sound, an before a vowel sound.', ar: 'a قبل صوت ساكن، و an قبل صوت متحرك.' } }
 ],
 rules: [
 { en: 'One thing: there is a desk. Two or more: there are five desks.', ar: 'حاجة واحدة: there is a desk. اتنين أو أكتر: there are five desks.' },
 { en: 'a pencil, a book, a desk — but an eraser, an orange pencil, an English teacher.', ar: 'a مع pencil و book و desk، لكن an مع eraser و orange pencil و English teacher.' },
 { en: 'For a date use on: on November 4th, on the third of May. Never in November 4th.', ar: 'مع التاريخ بنستخدم on: on November 4th. مش in November 4th.' },
 { en: 'Numbers: thirteen is 13, thirty is 30. The -teen numbers carry the stress at the end, the -ty numbers at the front.', ar: 'الأرقام: thirteen هي 13 و thirty هي 30. أرقام teen النبر في الآخر، وأرقام ty النبر في الأول.' }
 ], },

 { id: 'numbers', type: 'phrases', src: 'audio',
 title: { en: 'Numbers and ordinals', ar: 'الأرقام والترتيب' },
 lead: { en: 'This session has two recordings for these: one for the numbers from zero to thirty-one, and one for the ordinal numbers. You hear both in the Listening stage.', ar: 'الجلسة فيه تسجيلين لهم: واحد للأرقام من صفر لـ 31، وواحد للأرقام الترتيبية. هتسمع الاتنين في الاستماع.' },
 items: [
 { en: 'ten, twenty, thirty', ar: 'عشرة، عشرين، تلاتين', ex: 'Thirty-one is the last number in the recording.' },
 { en: 'thirteen / thirty', ar: 'تلاتاشر / تلاتين', ex: 'Thirteen carries the stress at the end.' },
 { en: 'first, second, third', ar: 'الأول، التاني، التالت', ex: 'Third is the ordinal of three.' },
 { en: 'twentieth, twenty-first', ar: 'العشرين، الحادي والعشرين', ex: 'Twenty-first is the ordinal of twenty-one.' },
 { en: 'the tenth month', ar: 'الشهر العاشر', ex: 'October is the tenth month.' }
 ] },

 { id: 'months', type: 'phrases', src: 'audio',
 title: { en: 'The twelve months', ar: 'الاتناشر شهر' },
 lead: { en: 'The recording says all twelve in order. Say them with it in the Listening stage, then use one for your birthday.', ar: 'تسجيل الجلسة بيقول الاتناشر بالترتيب. قولهم معاه في الاستماع، وبعدين استخدم واحد في عيد ميلادك.' },
 items: [
 { en: 'January, February, March', ar: 'يناير، فبراير، مارس', ex: 'January is the first month.' },
 { en: 'April, May, June', ar: 'أبريل، مايو، يونيو', ex: 'My birthday is in June.' },
 { en: 'July, August, September', ar: 'يوليو، أغسطس، سبتمبر', ex: 'September is the ninth month.' },
 { en: 'October, November, December', ar: 'أكتوبر، نوفمبر، ديسمبر', ex: 'My birthday is on November 4th.' }
 ] },

 {"id": "rp1", "type": "roleplay", "title": {"en": "Game: three truths and a lie", "ar": "لعبة: تلات حقيقة وكدبة"}, "lead": {"en": "The opening game. Four sentences about yourself, three true and one false. Your partner guesses the false one. Then swap.", "ar": "لعبة بداية الجلسة، بتتلعب هنا. أربع جمل عن نفسك، تلاتة صح وواحدة كدب. زميلك يخمّن الكدبة، وبعدين اتبادلوا."}, "rules": {"en": "English only. Write the four sentences first, then say them. Do not show your list. Tick each step when you have done it.", "ar": "إنجليزي بس. اكتب الأربع جمل الأول، وبعدين قولهم. متوريش الورقة. علّم على كل خطوة بعد ما تعملها."}, "done": {"en": "Both roles done", "ar": "الدورين خلصوا"}, "hint": {"en": "Tick each step as you do it", "ar": "علّم على كل خطوة بعد ما تعملها"}, "roles": [{"role": "A: you tell, B guesses", "brief": "Four sentences about you, three true and one false.", "tasks": ["Write four sentences about yourself: name, age, city, family, or your class.", "Read all four to your partner without saying which is false.", "Say which one was false after your partner guesses.", "Ask your partner one question about their sentences."], "phrases": ["My name is.", "I am. years old.", "I live in.", "That one is false."]}, {"role": "B: you listen and guess", "brief": "Listen to all four, then guess the false one.", "tasks": ["Listen to all four sentences.", "Guess which sentence is false.", "Say why you think so.", "Then swap and play the other way round."], "phrases": ["I think number. is false.", "Is it.?", "You're right.", "No, that one is true."]}]},
 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Introduce yourself in writing, with the sentences from this lecture.', ar: 'عرّف نفسك كتابةً بجمل المحاضرة دي.' },
 { en: 'Talk about your family: four sentences, with names and ages.', ar: 'اتكلم عن عيلتك: أربع جمل فيها أسماء وأعمار.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Write the numbers 1 to 31 in words, then the ordinals first to thirty-first.', ar: 'اكتب الأرقام من 1 لـ 31 بالحروف، وبعدين الترتيبية من first لـ thirty-first.' },
 { en: 'Shadowing: listen again and speak with the recording, on this page.', ar: 'التقليد الصوتي: اسمع تاني واتكلم مع التسجيل مع التسجيل ده.' },
 { en: "Numbers: count from 0 to 100 out loud, then say the ordinal numbers for 1st to 31st, which are in the grammar part.", ar: "الأرقام: اعد من 0 لـ 100 بصوت عالي، وبعدين قول الأرقام الترتيبية من 1 لـ 31، وهي موجودة في جزء القواعد بتاع الجلسة دي." }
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
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "In my class",
  "q": "___ a teacher, a clock and a computer in my class.",
  "o": [
   "There is",
   "There are",
   "There have",
   "It is"
  ],
  "a": 0,
  "why": "The list starts with one thing, so there is.",
  "ar": "القائمة بتبدأ بحاجة واحدة، فبنقول there is.",
  "w": [
   "",
   "'There are' is for more than one thing, and this list starts with one teacher.",
   "There have is not English. English says there is or there are.",
   "It is would need a noun that it refers to."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "In my class",
  "q": "___ five desks and five students in my class.",
  "o": [
   "There are",
   "There is",
   "There have",
   "It is"
  ],
  "a": 0,
  "why": "Five desks is more than one, so there are.",
  "ar": "خمس ديسكات أكتر من واحد، فبنقول there are.",
  "w": [
   "",
   "'There is' is for one thing.",
   "There have is not English.",
   "It is would need a noun that it refers to."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "a / an",
  "q": "It is ___ orange pencil.",
  "o": [
   "an",
   "a",
   "the",
   "some"
  ],
  "a": 0,
  "why": "Orange starts with a vowel sound, so an.",
  "ar": "orange بتبدأ بصوت متحرك، فبنقول an.",
  "w": [
   "",
   "A comes before a consonant sound, and orange starts with a vowel sound.",
   "The is for something already named, and this is the first mention.",
   "Some is not used with a singular countable noun."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "a / an",
  "q": "It is ___ eraser.",
  "o": [
   "an",
   "a",
   "the",
   "two"
  ],
  "a": 0,
  "why": "Eraser starts with a vowel sound, so an eraser.",
  "ar": "eraser بتبدأ بصوت متحرك، فبنقول an eraser.",
  "w": [
   "",
   "A comes before a consonant sound.",
   "The is for something already named.",
   "Two would mean two erasers, and the noun is singular."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "a / an",
  "q": "It is ___ book.",
  "o": [
   "a",
   "an",
   "the",
   "some"
  ],
  "a": 0,
  "why": "Book starts with a consonant sound, so a book.",
  "ar": "book بتبدأ بصوت ساكن، فبنقول a book.",
  "w": [
   "",
   "An comes before a vowel sound, and book starts with a consonant sound.",
   "The is for something already named.",
   "Some is not used with a singular countable noun."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "Classroom question",
  "q": "___ this in English? \"An orange pencil.\"",
  "o": [
   "What's",
   "Who's",
   "Where's",
   "How's"
  ],
  "a": 0,
  "why": "We ask what is this in English to get the name of a thing.",
  "ar": "بنسأل what is this in English عشان نعرف اسم الحاجة.",
  "w": [
   "",
   "Who's asks about a person.",
   "Where's asks about a place.",
   "How's asks about how someone is."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "Classroom question",
  "q": "How do you ___ book? B-O-O-K.",
  "o": [
   "spell",
   "say",
   "write",
   "read"
  ],
  "a": 0,
  "why": "Spell asks for the letters, one by one.",
  "ar": "spell بتسأل عن الحروف واحدة واحدة.",
  "w": [
   "",
   "Say asks for the word itself, not the letters.",
   "Write is about putting words on paper.",
   "Read is about understanding written words."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "Dates",
  "q": "My birthday is ___ November 4th.",
  "o": [
   "on",
   "in",
   "at",
   "of"
  ],
  "a": 0,
  "why": "A full date takes on: on November 4th.",
  "ar": "التاريخ الكامل بياخد on: on November 4th.",
  "w": [
   "",
   "In is used with a month alone, not with a date.",
   "At is used with a clock time.",
   "Of is not used before a date."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "Dates",
  "q": "My birthday is ___ November.",
  "o": [
   "in",
   "on",
   "at",
   "to"
  ],
  "a": 0,
  "why": "A month alone takes in: in November.",
  "ar": "الشهر لوحده بياخد in: in November.",
  "w": [
   "",
   "On is used with a full date, not with a month alone.",
   "At is used with a clock time.",
   "To is not used for months."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "Ordinals",
  "q": "November is the ___ month of the year.",
  "o": [
   "eleventh",
   "eleven",
   "eleventh of",
   "eleven th"
  ],
  "a": 0,
  "why": "The position of a month uses an ordinal: the eleventh month.",
  "ar": "ترتيب الشهر بياخد رقم ترتيبي: the eleventh month.",
  "w": [
   "",
   "Eleven is a number, not a position.",
   "Eleventh of is not used in this phrase.",
   "Eleven th is not a word; the ending is written onto the word."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "Ordinals",
  "q": "What is the ordinal of twenty-one?",
  "o": [
   "twenty-first",
   "twenty-one th",
   "twenty-oneth",
   "twenty-one"
  ],
  "a": 0,
  "why": "Twenty-one becomes twenty-first.",
  "ar": "twenty-one بتبقى twenty-first.",
  "w": [
   "",
   "Twenty-one th is not a word.",
   "Twenty-oneth is not a word.",
   "Twenty-one is the number, not the position."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "Numbers",
  "q": "Which number is thirty-one?",
  "o": [
   "31",
   "13",
   "30",
   "21"
  ],
  "a": 0,
  "why": "Thirty-one is 31.",
  "ar": "thirty-one هي 31.",
  "w": [
   "",
   "13 is thirteen.",
   "30 is thirty.",
   "21 is twenty-one."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Classroom words",
  "q": "You write in it. It has pages.",
  "o": [
   "a notebook",
   "a chair",
   "an eraser",
   "a clock"
  ],
  "a": 0,
  "why": "A notebook has pages you write on.",
  "ar": "الـ notebook فيه ورق بتكتب عليه.",
  "w": [
   "",
   "You sit on a chair.",
   "You rub out with an eraser.",
   "A clock shows the time."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Classroom words",
  "q": "You sit on it.",
  "o": [
   "a chair",
   "a desk",
   "a pen",
   "a book"
  ],
  "a": 0,
  "why": "You sit on a chair.",
  "ar": "انت بتقعد على chair.",
  "w": [
   "",
   "You work at a desk; you do not sit on it.",
   "You write with a pen.",
   "You read a book."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Classroom words",
  "q": "You keep your pens and pencils in it.",
  "o": [
   "a pencil case",
   "a backpack",
   "a notebook",
   "a desk"
  ],
  "a": 0,
  "why": "A pencil case holds pens and pencils.",
  "ar": "الـ pencil case بتشيل الأقلام والرصاص.",
  "w": [
   "",
   "A backpack is for books and everything else, not just pens.",
   "A notebook is for writing in.",
   "A desk is the table you work at."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Classroom words",
  "q": "You carry the readings to school in it.",
  "o": [
   "a backpack",
   "a pencil case",
   "an eraser",
   "a chair"
  ],
  "a": 0,
  "why": "A backpack is the bag you carry on your back.",
  "ar": "الـ backpack هي الشنطة اللي بتشيلها على ضهرك.",
  "w": [
   "",
   "A pencil case is only for pens and pencils.",
   "An eraser rubs out pencil.",
   "A chair is something you sit on."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Classroom words",
  "q": "You rub out a mistake with it.",
  "o": [
   "an eraser",
   "a pen",
   "a ruler",
   "a book"
  ],
  "a": 0,
  "why": "An eraser rubs out pencil.",
  "ar": "الـ eraser بتمسح الرصاص.",
  "w": [
   "",
   "A pen writes in ink and cannot be rubbed out.",
   "A ruler is for drawing straight lines.",
   "A book is for reading."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Classroom words",
  "q": "You write with it, in ink.",
  "o": [
   "a pen",
   "a pencil",
   "an eraser",
   "a desk"
  ],
  "a": 0,
  "why": "A pen writes in ink.",
  "ar": "الـ pen بيكتب بحبر.",
  "w": [
   "",
   "A pencil writes in graphite, not ink.",
   "An eraser rubs out; it does not write.",
   "A desk is the table you work at."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Months",
  "q": "Which month comes after March?",
  "o": [
   "April",
   "May",
   "February",
   "June"
  ],
  "a": 0,
  "why": "The order is March, April, May.",
  "ar": "الترتيب: مارس، أبريل، مايو.",
  "w": [
   "",
   "May comes after April.",
   "February comes before March.",
   "June comes after May."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Months",
  "q": "Which is the last month of the year?",
  "o": [
   "December",
   "November",
   "January",
   "October"
  ],
  "a": 0,
  "why": "December is the twelfth month.",
  "ar": "ديسمبر هو الشهر الاتناشر.",
  "w": [
   "",
   "November is the month before December.",
   "January is the first month.",
   "October comes before November."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Numbers",
  "q": "Which number is thirteen?",
  "o": [
   "13",
   "30",
   "31",
   "3"
  ],
  "a": 0,
  "why": "Thirteen is 13.",
  "ar": "thirteen هي 13.",
  "w": [
   "",
   "30 is thirty.",
   "31 is thirty-one.",
   "3 is three."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Numbers",
  "q": "What comes after twenty-nine?",
  "o": [
   "thirty",
   "twenty-ten",
   "thirty-one",
   "twenty"
  ],
  "a": 0,
  "why": "Twenty-nine, then thirty, then thirty-one.",
  "ar": "تسعة وعشرين، وبعدها تلاتين، وبعدها واحد وتلاتين.",
  "w": [
   "",
   "Twenty-ten is not a number in English.",
   "Thirty-one comes after thirty, not straight after twenty-nine.",
   "Twenty comes before twenty-nine."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Family",
  "q": "My father's father is my ___.",
  "o": [
   "grandfather",
   "uncle",
   "brother",
   "son"
  ],
  "a": 0,
  "why": "Your father's father is your grandfather.",
  "ar": "أبو أبوك هو جدك: grandfather.",
  "w": [
   "",
   "An uncle is your parent's brother.",
   "A brother is your parents' son.",
   "A son is your child."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Introducing yourself",
  "q": "Which sentence introduces you correctly?",
  "o": [
   "I am from Egypt.",
   "I from Egypt am.",
   "I am Egypt from.",
   "Egypt I am from."
  ],
  "a": 0,
  "why": "Subject, then am, then from and the country.",
  "ar": "الفاعل، وبعده am، وبعده from والبلد.",
  "w": [
   "",
   "The words are in the wrong order.",
   "From and the country come after am, not before it.",
   "The subject comes first in English."
  ]
 }
]
};

/* ---------- 3. LISTENING ---------- */
/* Four recordings, in the order: classroom language the numbers
 from zero to thirty-one the ordinals the months. Each one opens with the
 instruction, read aloud, and that instruction is shown as the first line of the transcript. */
window.LISTEN = {
 "title": {
  "en": "Listening: classroom language, numbers and months",
  "ar": "الاستماع: لغة الفصل والأرقام والشهور"
 },
 "lead": {
  "en": "Four recordings. Each one starts with the instruction, read aloud, and then the words. Listen to the instruction as part of the recording: it tells you which exercise it is.",
  "ar": "أربع تسجيلات من النص. كل واحد بيبدأ بتعليمات النص بصوت عالي، وبعدها الكلام. اسمع التعليمات كجزء من التسجيل: هي اللي بتقولك التمرين إيه."
 },
 "src": {
  "en": "The four recordings are this session's own audio, tracks 5 to 8. Nothing here is a new conversation.",
  "ar": "التسجيلات الأربعة هي صوت الجلسة نفسها، من التراك 5 للتراك 8. مفيش هنا محادثة جديدة."
 },
 "people": {
  "A": {
   "en": "Student A",
   "ar": "الطالب A"
  },
  "B": {
   "en": "Student B",
   "ar": "الطالب B"
  },
  "Book": {
   "en": "this session",
   "ar": "النص"
  }
 },
 "points": [
  {
   "id": "p1",
   "head": {
    "en": "First: classroom language ()",
    "ar": "الأول: لغة الفصل (تراك 5)"
   },
   "body": {
    "en": "Two short conversations. In the first, one student asks what a thing is. In the second, one student asks how to spell a word. Listen and answer: what is the object, and how is the word spelled?",
    "ar": "محادثتين قصيرتين. في الأولى طالب بيسأل الحاجة دي إيه، وفي التانية طالب بيسأل الكلمة بتتكتب إزاي. اسمع وجاوب: الحاجة إيه، والكلمة بتتكتب إزاي؟"
   },
   "phrase": "How do you spell book?",
   "line": "l04",
   "careful": {
    "label": {
     "en": "The classroom recording",
     "ar": "تسجيل الفصل"
    },
    "audio": "eb2s1-a1.mp3"
   },
   "natural": {
    "label": {
     "en": "The same recording again",
     "ar": "نفس التسجيل تاني"
    },
    "audio": "eb2s1-a1.mp3"
   },
   "where": {
    "en": "\"do you\" runs together as /dʒə/, so \"How do you\" sounds like \"Howdja\", and the question rises at the end.",
    "ar": "«do you» بتتقال /dʒə/، فـ How do you بتبقى Howdja، والسؤال بيطلع في آخره."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Second: the numbers ()",
    "ar": "التاني: الأرقام (تراك 6)"
   },
   "body": {
    "en": "Every number from zero to thirty-one, one after another. Listen for the pairs that sound alike: thirteen and thirty, fourteen and forty.",
    "ar": "كل رقم من صفر لـ 31 ورا بعض. اسمع الأزواج اللي بتتشابه: thirteen و thirty، و fourteen و forty."
   },
   "phrase": "The numbers, zero to thirty-one",
   "line": "",
   "careful": {
    "label": {
     "en": "The numbers",
     "ar": "الأرقام"
    },
    "audio": "eb2s1-a2.mp3"
   },
   "natural": {
    "label": {
     "en": "The same recording again",
     "ar": "نفس التسجيل تاني"
    },
    "audio": "eb2s1-a2.mp3"
   },
   "where": {
    "en": "Thirteen and thirty differ only in where the stress falls: thirTEEN, THIRty. The same for fourteen and forty.",
    "ar": "thirteen و thirty الفرق بينهم في النبرة بس: thirTEEN و THIRty. ونفس الحكاية في fourteen و forty."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "Third: the ordinals ()",
    "ar": "التالت: الأرقام الترتيبية (تراك 7)"
   },
   "body": {
    "en": "First to twelfth, then twentieth, twenty-first and thirtieth. Listen for the ending: first, second, third are different, and from fourth on it is -th.",
    "ar": "من first لـ twelfth، وبعدها twentieth و twenty-first و thirtieth. اسمع النهاية: first و second و third مختلفين، ومن fourth النهاية th."
   },
   "phrase": "The ordinal numbers",
   "line": "",
   "careful": {
    "label": {
     "en": "The ordinals",
     "ar": "الترتيبية"
    },
    "audio": "eb2s1-a3.mp3"
   },
   "natural": {
    "label": {
     "en": "The same recording again",
     "ar": "نفس التسجيل تاني"
    },
    "audio": "eb2s1-a3.mp3"
   },
   "where": {
    "en": "First, second and third are their own words; from fourth on the ending is -th, said /θ/.",
    "ar": "first و second و third كلمات لوحدها، ومن fourth وانت طالع النهاية -th وبتتقال /θ/."
   }
  },
  {
   "id": "p4",
   "head": {
    "en": "Fourth: the months ()",
    "ar": "الرابع: الشهور (تراك 8)"
   },
   "body": {
    "en": "All twelve months in order. Say them with the recording, then answer: which month is tenth, and which is last?",
    "ar": "الاتناشر شهر بالترتيب. قولهم مع التسجيل، وبعدين جاوب: الشهر العاشر مين، والأخير مين؟"
   },
   "phrase": "The twelve months",
   "line": "",
   "careful": {
    "label": {
     "en": "The months",
     "ar": "الشهور"
    },
    "audio": "eb2s1-a4.mp3"
   },
   "natural": {
    "label": {
     "en": "The same recording again",
     "ar": "نفس التسجيل تاني"
    },
    "audio": "eb2s1-a4.mp3"
   },
   "where": {
    "en": "Each month is stressed on its first syllable: JANuary, FEBruary, SEPtember.",
    "ar": "كل شهر النبرة على أوله: JANuary و FEBruary و SEPtember."
   }
  }
 ],
 "dlg": {
  "audio": "eb2s1-a1.mp3",
  "lines": [
   {
    "id": "l01",
    "who": "Book",
    "text": "Track five. Welcome one. Exercise five.",
    "tip": {
     "en": "the instruction, read aloud. It tells you the exercise before the conversation starts.",
     "ar": "تعليمات النص بصوت عالي. بتقولك التمرين قبل ما الكلام يبدأ."
    }
   },
   {
    "id": "l02",
    "who": "A",
    "text": "What's this in English?",
    "tip": {
     "en": "One question, voice up at the end.",
     "ar": "سؤال واحد، والصوت يرتفع في الآخر."
    }
   },
   {
    "id": "l03",
    "who": "B",
    "text": "An orange pencil.",
    "tip": {
     "en": "an orange runs together; pencil falls.",
     "ar": "an orange متصلة، و pencil تنزل."
    }
   },
   {
    "id": "l04",
    "who": "A",
    "text": "How do you spell book?",
    "tip": {
     "en": "spell carries the stress.",
     "ar": "spell عليها النبر."
    }
   },
   {
    "id": "l05",
    "who": "B",
    "text": "B, O, O, K.",
    "tip": {
     "en": "Four letters, one at a time, with a small pause between them.",
     "ar": "أربع حروف، واحد واحد، ووقفة صغيرة بينهم."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "classroom",
   "q": {
    "en": "What is the object in the first conversation?",
    "ar": "الحاجة في المحادثة الأولى إيه؟"
   },
   "o": [
    "An orange pencil",
    "A red pen",
    "A blue book"
   ],
   "a": 0,
   "why": {
    "en": "The answer is: An orange pencil.",
    "ar": "الإجابة: An orange pencil."
   }
  },
  {
   "id": "q2",
   "item": "classroom",
   "q": {
    "en": "How do you spell book?",
    "ar": "كلمة book بتتكتب إزاي؟"
   },
   "o": [
    "B-O-O-K",
    "B-O-K",
    "B-O-O-C-K"
   ],
   "a": 0,
   "why": {
    "en": "The recording spells it B, O, O, K.",
    "ar": "التسجيل بيقول B, O, O, K."
   }
  },
  {
   "id": "q3",
   "item": "classroom",
   "q": {
    "en": "Which two questions do you hear?",
    "ar": "أنهي سؤالين بتسمعهم؟"
   },
   "o": [
    "What's this in English? and How do you spell book?",
    "What's your name? and How old are you?",
    "Where are you from? and What do you do?"
   ],
   "a": 0,
   "why": {
    "en": "The two questions are about a thing and about spelling.",
    "ar": "السؤالين عن حاجة وعن التهجئة."
   }
  },
  {
   "id": "q4",
   "item": "numbers",
   "q": {
    "en": "What is the last number in the numbers recording?",
    "ar": "آخر رقم في تسجيل الأرقام إيه؟"
   },
   "o": [
    "Thirty-one",
    "Thirty",
    "Twenty-one"
   ],
   "a": 0,
   "why": {
    "en": "The recording counts to thirty-one.",
    "ar": "التسجيل بيعد لـ 31."
   }
  },
  {
   "id": "q5",
   "item": "numbers",
   "q": {
    "en": "Which number do you hear: 13 or 30?",
    "ar": "أنهي رقم بتسمعه: 13 ولا 30؟"
   },
   "o": [
    "Both are in the recording",
    "Only 13",
    "Only 30"
   ],
   "a": 0,
   "why": {
    "en": "The recording counts every number from zero, so both thirteen and thirty are in it.",
    "ar": "التسجيل بيعد كل رقم من صفر، فالاتنين موجودين."
   }
  },
  {
   "id": "q6",
   "item": "ordinals",
   "q": {
    "en": "What is the ordinal of three?",
    "ar": "الرقم الترتيبي لـ 3 إيه؟"
   },
   "o": [
    "Third",
    "Threeth",
    "Thirth"
   ],
   "a": 0,
   "why": {
    "en": "The recording says first, second, third.",
    "ar": "التسجيل بيقول first و second و third."
   }
  },
  {
   "id": "q7",
   "item": "ordinals",
   "q": {
    "en": "What is the ordinal of twenty-one?",
    "ar": "الرقم الترتيبي لـ 21 إيه؟"
   },
   "o": [
    "Twenty-first",
    "Twenty-oneth",
    "Twenty-one"
   ],
   "a": 0,
   "why": {
    "en": "Twenty-one becomes twenty-first.",
    "ar": "twenty-one بتبقى twenty-first."
   }
  },
  {
   "id": "q8",
   "item": "ordinals",
   "q": {
    "en": "Which ordinal comes last in that recording?",
    "ar": "آخر رقم ترتيبي في التسجيل إيه؟"
   },
   "o": [
    "Thirtieth",
    "Twelfth",
    "Twentieth"
   ],
   "a": 0,
   "why": {
    "en": "The recording ends with thirtieth.",
    "ar": "التسجيل بينتهي بـ thirtieth."
   }
  },
  {
   "id": "q9",
   "item": "months",
   "q": {
    "en": "What is the first month in the recording?",
    "ar": "أول شهر في التسجيل إيه؟"
   },
   "o": [
    "January",
    "February",
    "March"
   ],
   "a": 0,
   "why": {
    "en": "The months are said in order, and January is first.",
    "ar": "الشهور بتتقال بالترتيب، و January الأول."
   }
  },
  {
   "id": "q10",
   "item": "months",
   "q": {
    "en": "What is the tenth month?",
    "ar": "الشهر العاشر إيه؟"
   },
   "o": [
    "October",
    "November",
    "September"
   ],
   "a": 0,
   "why": {
    "en": "January is one, so October is ten.",
    "ar": "يناير واحد، فأكتوبر عشرة."
   }
  },
  {
   "id": "q11",
   "item": "months",
   "q": {
    "en": "What is the last month in the recording?",
    "ar": "آخر شهر في التسجيل إيه؟"
   },
   "o": [
    "December",
    "November",
    "January"
   ],
   "a": 0,
   "why": {
    "en": "The recording ends with December.",
    "ar": "التسجيل بينتهي بـ December."
   }
  },
  {
   "id": "q12",
   "item": "months",
   "q": {
    "en": "How many months do you hear?",
    "ar": "كام شهر بتسمع؟"
   },
   "o": [
    "Twelve",
    "Ten",
    "Eleven"
   ],
   "a": 0,
   "why": {
    "en": "All twelve months are in the recording.",
    "ar": "الاتناشر شهر كلهم في التسجيل."
   }
  }
 ]
};

/* ---------- 4. READING (written for this session, from the sentences) ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'My first day in class', ar: 'أول يوم ليا في الفصل' },
 text: [
 'Hello. My name is Ahmed. I am twenty-nine years old. I am from Egypt, and I live in the city of Kafr Elzayat. I am a student, and this is my first English class. My teacher is Miss Mona. She is thirty-five years old.',
 'In my class there is a teacher, a clock, a computer and a board. There are five desks and five students. My desk is near the window. In my backpack there is a notebook, a book, a pencil case, a pen and an eraser. My pencil case is blue.',
 'There are twenty students in the school this year, and thirty-one in the other class. The numbers in English are not difficult, but thirteen and thirty sound almost the same. Today we count from zero to thirty-one, and then we learn the ordinals: first, second, third. My birthday is on November 4th, so November is my favourite month. There are twelve months in the year, and December is the last one.'
 ],
 qs: [
 { id: 'r1', q: 'How old is Ahmed?',
 o: ['Twenty-nine', 'Thirty-five', 'Nineteen', 'Thirty-one'], a: 0,
 why: { en: 'The text says he is twenty-nine years old.', ar: 'النص بيقول عمره تسعة وعشرين.' } },
 { id: 'r2', q: 'Where does he live?',
 o: ['In the city of Kafr Elzayat', 'In Cairo', 'In Alexandria', 'In Giza'], a: 0,
 why: { en: 'The text says he lives in the city of Kafr Elzayat.', ar: 'النص بيقول ساكن في مدينة كفر الزيات.' } },
 { id: 'r3', q: 'What is in his backpack?',
 o: ['A notebook, a book, a pencil case, a pen and an eraser', 'A clock and a computer', 'Five desks and five students'], a: 0,
 why: { en: 'The second paragraph lists the things in his backpack.', ar: 'الفقرة التانية بتعد حاجات الشنطة.' } },
 { id: 'r4', q: 'Which two numbers sound almost the same?',
 o: ['Thirteen and thirty', 'Three and third', 'Twelve and twenty', 'First and fourth'], a: 0,
 why: { en: 'The text says thirteen and thirty sound almost the same.', ar: 'النص بيقول thirteen و thirty بيتشابهوا.' } },
 { id: 'r5', q: 'When is his birthday?',
 o: ['On November 4th', 'On the fourth of December', 'In January', 'On November 14th'], a: 0,
 why: { en: 'The text says his birthday is on November 4th.', ar: 'النص بيقول عيد ميلاده 4 نوفمبر.' } },
 { id: 'r6', q: 'Which month is the last one in the year?',
 o: ['December', 'November', 'October', 'January'], a: 0,
 why: { en: 'The text says December is the last month.', ar: 'النص بيقول December آخر شهر.' } }
 ],
 personal: {
 q: { en: 'Write four sentences about your own class: what is in it, how many students, and what is in your bag.', ar: 'اكتب أربع جمل عن فصلك: فيه إيه، وكام طالب، وفيه إيه في شنطتك.' },
 help: [
 { en: 'Start with: In my class there is … / there are …', ar: 'ابدأ بـ: In my class there is … أو there are …' },
 { en: 'Then: In my bag there is …', ar: 'وبعدها: In my bag there is …' },
 { en: 'Say a number: There are twenty students.', ar: 'قول رقم: There are twenty students.' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 50, needPhrases: 2,
 prompt: { en: 'Write a paragraph of eight sentences introducing yourself to a new class: your name, your age, your city, your family, your class, and your birthday.', ar: 'اكتب فقرة من تماني جمل تعرّف نفسك فيها لفصل جديد: اسمك، وسنك، ومدينتك، وعيلتك، وفصلك، وعيد ميلادك.' },
 help: [
 { en: 'Start with this sentence: Hello. My name is …', ar: 'ابدأ بجملة الجلسة نفسها: Hello. My name is …' },
 { en: 'Use there is and there are for your class.', ar: 'استخدم there is و there are لفصلك.' },
 { en: 'Finish with a date: My birthday is on …', ar: 'اختم بتاريخ: My birthday is on …' }
 ],
 starters: ['Hello. My name is …', 'I am … years old…', 'I am from …', 'I live in …', 'In my class there is …', 'There are … students…', 'In my bag there is …', 'My birthday is on …'],
 phrases: ['there is', 'there are', 'My name is', 'I am from', 'My birthday is on'],
 model: 'Hello. My name is Ahmed. I am twenty-nine years old. I am from Egypt and I live in the city of Kafr Elzayat. My family is small: my parents and my brother. In my class there is a teacher, a clock and a computer. There are five desks and five students. In my bag there is a notebook, a pen and an eraser. My birthday is on November 4th.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 tips: [
 { en: 'Answer in full sentences, not one word.', ar: 'أجب بجمل كاملة وليس بكلمة واحدة.' },
 { en: 'Use there is and there are when you talk about your class.', ar: 'استخدم there is و there are لما تتكلم عن فصلك.' },
 { en: 'Say the numbers and the date out loud: twenty-nine, November 4th.', ar: 'قول الأرقام والتاريخ بصوت عالي: twenty-nine و November 4th.' }
 ],
 qs: [
 { id: 's1', q: 'Introduce yourself: your name, your age and your city.',
 qAr: 'عرّف نفسك: اسمك وسنك ومدينتك.',
 use: ['My name is …', 'I am … years old.', 'I am from …'],
 model: 'Hello. My name is Omar. I am nineteen years old. I am from Egypt and I live in Cairo.',
 modelAr: 'أهلاً. اسمي عمر. عمري تسعتاشر سنة. أنا من مصر وساكن في القاهرة.' },
 { id: 's2', q: 'Tell me about your family: how many people, and who they are.',
 qAr: 'احكيلي عن عيلتك: كام فرد، ومين هما.',
 use: ['My family is …', 'There are … people in my family.', 'My father is …'],
 model: 'My family is small. There are four people in my family: my father, my mother, my sister and me. My father is fifty years old.',
 modelAr: 'عيلتي صغيرة. فيها أربعة: أبوي وأمي وأختي وأنا. أبوي عمره خمسين سنة.' },
 { id: 's3', q: 'What is in your classroom? Use there is and there are.',
 qAr: 'فيه إيه في فصلك؟ استخدم there is و there are.',
 use: ['In my class there is …', 'There are … desks.'],
 model: 'In my class there is a teacher, a board and a clock. There are twenty desks and twenty students.',
 modelAr: 'في فصلي فيه مدرس وسبورة وساعة. وفيه عشرين ديسك وعشرين طالب.' },
 { id: 's4', q: 'What is in your bag right now?',
 qAr: 'فيه إيه في شنطتك دلوقتي؟',
 use: ['In my bag there is …', 'There are …'],
 model: 'In my bag there is a notebook, a pen and an eraser. There are two books and a pencil case.',
 modelAr: 'في شنطتي نوت بوك وقلم وأستيكة. وفيه كتابين ومقلمة.' },
 { id: 's5', q: 'When is your birthday? Say the month and the ordinal.',
 qAr: 'عيد ميلادك امتى؟ قول الشهر والرقم الترتيبي.',
 use: ['My birthday is on …', 'It is in …'],
 model: 'My birthday is on March 21st. It is in March, and it is the twenty-first day.',
 modelAr: 'عيد ميلادي 21 مارس. في شهر مارس، واليوم الحادي والعشرين.' },
 { id: 's6', q: 'Count from twenty-five to thirty-one, then say the ordinals from first to fifth.',
 qAr: 'اعد من خمسة وعشرين لواحد وتلاتين، وبعدين قول الترتيبية من first لـ fifth.',
 use: ['Twenty-five, twenty-six …', 'First, second, third …'],
 model: 'Twenty-five, twenty-six, twenty-seven, twenty-eight, twenty-nine, thirty, thirty-one. First, second, third, fourth, fifth.',
 modelAr: 'خمسة وعشرين، ستة وعشرين. وبعدين الأول والتاني والتالت والرابع والخامس.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
/* The first four lines are the recording, in the order they are spoken. The last
 four are the introduction sentences from the book, read by the device voice because this session
 has no recording of them. */
window.SHADOW = {
 minTakes: 1,
 audio: 'eb2s1-a1.mp3',
 lines: [
 { id: 's01', who: 'A', text: 'What\'s this in English?',
 ar: 'دي إيه بالإنجليزي؟',
 tip: { en: 'One question, voice up at the end.', ar: 'سؤال واحد، والصوت يرتفع في الآخر.' } },
 { id: 's02', who: 'B', text: 'An orange pencil.',
 ar: 'قلم رصاص برتقالي.',
 tip: { en: 'an orange runs together, then pencil falls.', ar: 'an orange متصلة، وبعدها pencil تنزل.' } },
 { id: 's03', who: 'A', text: 'How do you spell book?',
 ar: 'كلمة book بتتكتب إزاي؟',
 tip: { en: 'spell carries the stress; the voice rises on book.', ar: 'spell عليها النبر، والصوت يرتفع على book.' } },
 { id: 's04', who: 'B', text: 'B, O, O, K.',
 ar: 'B، O، O، K.',
 tip: { en: 'Four letters, one at a time, with a small pause between them.', ar: 'أربع حروف واحد واحد، ووقفة صغيرة بينهم.' } },
 { id: 's05', who: 'Ahmed', text: 'Hello. My name is Ahmed.',
 ar: 'أهلاً. اسمي أحمد.',
 tip: { en: 'Hello is warm and low; the name rises a little.', ar: 'Hello دافية ومنخفضة، والاسم يرتفع شوية.' } },
 { id: 's06', who: 'Ahmed', text: 'I am twenty-nine years old.',
 ar: 'عمري تسعة وعشرين سنة.',
 tip: { en: 'twenty-nine in one piece, then years old falls.', ar: 'twenty-nine كلمة واحدة، وبعدها years old تنزل.' } },
 { id: 's07', who: 'Ahmed', text: 'I live in the city of Kafr Elzayat.',
 ar: 'أنا ساكن في مدينة كفر الزيات.',
 tip: { en: 'the city of runs quickly; the name is clear.', ar: 'the city of سريعة، والاسم واضح.' } },
 { id: 's08', who: 'Ahmed', text: 'My birthday is on November 4th.',
 ar: 'عيد ميلادي 4 نوفمبر.',
 tip: { en: 'November 4th: the month, then the ordinal, then a fall.', ar: 'November 4th: الشهر ثم الترتيبي ثم نزول.' } }
 ],
 src: { en: 'Lines 1 to 4 are the recording you heard in Listening, in order. Lines 5 to 8 are this session\'s own introduction sentences from the book, spoken by the device voice because this session has no recording of them.', ar: 'السطور 1 لـ 4 هي التسجيل اللي سمعته في الاستماع، بالترتيب. والسطور 5 لـ 8 هي جمل التعريف بصوت الجهاز لأن الجلسة مفيهوش تسجيل لها.' }
};

/* ---------- 8. PREPARATION FOR SESSION 2 ---------- */
/* Session 2 of EB2 is pronouns with am, is and are, the days of the week, and the time.
 The words and the grammar here are from the EB2 Session2 session. No video exists for it yet. */
window.PREP = {
 "next": "exam",
 "vocab": [
  {
   "en": "a cartoon",
   "ar": "كرتون",
   "pct": 100,
   "ex": "My little brother watches cartoons every morning.",
   "src": "next"
  },
  {
   "en": "a soap opera",
   "ar": "مسلسل درامي طويل",
   "pct": 90,
   "ex": "My mother never misses her soap opera.",
   "src": "next"
  },
  {
   "en": "a talk show",
   "ar": "برنامج حواري",
   "pct": 80,
   "ex": "I sometimes watch a talk show at night.",
   "src": "next"
  },
  {
   "en": "a game show",
   "ar": "برنامج مسابقات",
   "pct": 70,
   "ex": "We usually watch a game show on Friday.",
   "src": "next"
  },
  {
   "en": "a documentary",
   "ar": "فيلم وثائقي",
   "pct": 60,
   "ex": "I hardly ever watch documentaries. They are long.",
   "src": "next"
  },
  {
   "en": "a reality show",
   "ar": "برنامج واقعي",
   "pct": 50,
   "ex": "She always watches a reality show after dinner.",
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
   "q": "Which word means \"كرتون\"?",
   "o": [
    "a soap opera",
    "a game show",
    "a talk show",
    "a cartoon"
   ],
   "a": 3,
   "why": {
    "en": "a cartoon means كرتون.",
    "ar": "a cartoon معناها كرتون."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"مسلسل درامي طويل\"?",
   "o": [
    "a talk show",
    "a soap opera",
    "a cartoon",
    "a game show"
   ],
   "a": 1,
   "why": {
    "en": "a soap opera means مسلسل درامي طويل.",
    "ar": "a soap opera معناها مسلسل درامي طويل."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"برنامج حواري\"?",
   "o": [
    "a game show",
    "a talk show",
    "a cartoon",
    "a soap opera"
   ],
   "a": 1,
   "why": {
    "en": "a talk show means برنامج حواري.",
    "ar": "a talk show معناها برنامج حواري."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"برنامج مسابقات\"?",
   "o": [
    "a talk show",
    "a soap opera",
    "a game show",
    "a cartoon"
   ],
   "a": 2,
   "why": {
    "en": "a game show means برنامج مسابقات.",
    "ar": "a game show معناها برنامج مسابقات."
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
   "who": "Hany",
   "text": "Do you watch the game show at eight?",
   "ar": "بتتفرج على برنامج المسابقات الساعة تمانية؟",
   "audio": "prep-eb2s1-s01.mp3"
  },
  {
   "who": "Sara",
   "text": "No. I watch a documentary about Egypt.",
   "ar": "لأ. أنا بتفرج على فيلم وثائقي عن مصر.",
   "audio": "prep-eb2s1-s02.mp3"
  },
  {
   "who": "Hany",
   "text": "My sister watches a soap opera every night.",
   "ar": "أختي بتتفرج على مسلسل كل ليلة.",
   "audio": "prep-eb2s1-s03.mp3"
  },
  {
   "who": "Sara",
   "text": "I prefer a cartoon with my son.",
   "ar": "أنا بفضل كرتون مع ابني.",
   "audio": "prep-eb2s1-s04.mp3"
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
   "en": "2 people speak: Hany and Sara.",
   "ar": "2 أشخاص بيتكلموا: Hany و Sara."
  }
 },
 "marks": [
  "a cartoon",
  "a soap opera",
  "a talk show",
  "a game show",
  "a documentary",
  "a reality show"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Hany",
    "Sara",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Hany speaks first.",
    "ar": "Hany هو أول من يتكلم."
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
    "en": "Two people speak: Hany and Sara.",
    "ar": "شخصان يتكلمان: Hany وSara."
   }
  }
 ],
 "title": {
  "en": "Before the exam",
  "ar": "قبل الامتحان"
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {
   "en": "Before the exam",
   "ar": "قبل الامتحان"
  },
  "file": "eb2s1-prep-v2.mp4",
  "minutes": 1,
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
    "en": "EB1S6, EB1S5",
    "ar": "جلسات فاتت"
   },
   "items": [
    {
     "id": "eb1s6-d1a",
     "q": "In the queue for tickets: \"Who is your favourite ___?\"  \"A goalkeeper from Brazil.\"",
     "o": [
      "football player",
      "singer",
      "letter",
      "member"
     ],
     "a": 0,
     "why": {
      "en": "A goalkeeper plays football, so the person is a football player.",
      "ar": "حارس المرمى بيلعب كورة، يبقى هو football player."
     }
    },
    {
     "id": "eb1s6-d1b",
     "q": "\"She is my favourite ___.\"  \"I love her songs.\"",
     "o": [
      "football player",
      "singer",
      "teacher",
      "actor"
     ],
     "a": 1,
     "why": {
      "en": "Someone with songs is a singer.",
      "ar": "اللي عندها أغاني دي مغنية."
     }
    },
    {
     "id": "eb1s6-d1c",
     "q": "Which line names the person correctly?",
     "o": [
      "He is a famous actor.",
      "He are a famous actor.",
      "He am a famous actor.",
      "He be a famous actor."
     ],
     "a": 0,
     "why": {
      "en": "With \"he\" the verb is \"is\".",
      "ar": "مع \"he\" الفعل بيبقى \"is\"."
     }
    },
    {
     "id": "eb1s5-d1a",
     "q": "At the photography club: \"Is she a ___ of this club?\"  \"Yes, she is.\"",
     "o": [
      "member",
      "letter",
      "initial",
      "teacher"
     ],
     "a": 0,
     "why": {
      "en": "Someone who belongs to a club is a member.",
      "ar": "اللي بينتمي لنادي اسمه member."
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "EB1S4, EB1S3",
    "ar": "جلسات أقدم"
   },
   "items": [
    {
     "id": "eb1s4-d1a",
     "q": "At the repair counter: \"___ your surname, please?\"  \"It is Shawky.\"",
     "o": [
      "What is",
      "What are",
      "Who is",
      "Where is"
     ],
     "a": 0,
     "why": {
      "en": "A surname is one thing, so the question is \"What is your surname?\".",
      "ar": "اسم العائلة حاجة واحدة، فالسؤال \"What is your surname?\"."
     }
    },
    {
     "id": "eb1s4-d1b",
     "q": "Mariam writes her mobile number on the ticket. \"My mobile number ___ 0122 447 9031.\"",
     "o": [
      "are",
      "is",
      "am",
      "be"
     ],
     "a": 1,
     "why": {
      "en": "One number takes \"is\".",
      "ar": "رقم واحد بياخد \"is\"."
     }
    },
    {
     "id": "eb1s3-d1a",
     "q": "At the library desk: \"What is your ___ name?\"  \"It is Ragab.\"",
     "o": [
      "full",
      "family",
      "middle",
      "last"
     ],
     "a": 0,
     "why": {
      "en": "The whole name, first and last, is the full name.",
      "ar": "الاسم كله، الأول والأخير، هو الاسم الكامل."
     }
    },
    {
     "id": "eb1s3-d1b",
     "q": "The librarian asks for the letter in the middle of the name. \"My middle ___ is M.\"",
     "o": [
      "name",
      "letter",
      "initial",
      "word"
     ],
     "a": 2,
     "why": {
      "en": "A single letter taken from a name is an initial.",
      "ar": "حرف واحد من الاسم اسمه initial."
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "EB1S2",
    "ar": "مستويات أقدم"
   },
   "items": [
    {
     "id": "eb1s2-d1a",
     "q": "At the bus stop a man turns to you: \"Hello. ___ is your name?\"  \"My name is Nader.\"",
     "o": [
      "What",
      "Who",
      "How",
      "Where"
     ],
     "a": 0,
     "why": {
      "en": "A name is asked for with \"What is your name?\".",
      "ar": "الاسم بيتسأل عنه بـ \"What is your name?\"."
     }
    },
    {
     "id": "eb1s2-d1b",
     "q": "A woman greets her neighbour in the morning: \"___ morning, Fouad.\"",
     "o": [
      "Good",
      "Well",
      "Fine",
      "Nice"
     ],
     "a": 0,
     "why": {
      "en": "The morning greeting is \"Good morning\".",
      "ar": "تحية الصبح هي \"Good morning\"."
     }
    }
   ]
  }
 }
};
