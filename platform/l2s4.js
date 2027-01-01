/* Level 2, Session 4. The content file for one session, fetched when a student opens it.
 Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l2s4';
window.SESSION_LEVEL = 2;
window.SESSION_N = 4;
/* English Land, Level 2, Session 4. Content module.
 src: "session" = from Level2 - Session4.file, "session-t" = transcribed from a picture,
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
 n: 4,
 title: { en: 'Neighborhoods: nice places', ar: 'الأحياء: أماكن جميلة' },
 unit: { en: 'Nice places', ar: 'الوحدة 6، الدرس A: أماكن جميلة' }
 },
 sessions: [
 { n: 1, title: { en: 'Free time: going out', ar: 'وقت الفراغ: الخروج' }, src: 'session' },
 { n: 2, title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' }, src: 'session' },
 { n: 3, title: { en: 'After class: what people usually do', ar: 'بعد الحصة: ماذا يفعل الناس عادة' }, src: 'session' },
 { n: 4, title: { en: 'Neighborhoods: nice places', ar: 'الأحياء: أماكن جميلة' }, src: 'session' },
 { n: 5, title: { en: 'Session 5', ar: 'الجلسة 5' } },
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
 lead: { en: 'We start with a game in class. Then, in pairs: how do you like your neighborhood? Say one thing you like and one thing you would change.', ar: 'نبدأ بلعبة في الحصة. ثم في أزواج: كيف تحب حيّك؟ قل شيئاً واحداً تحبه وشيئاً تريد تغييره.' },
 ask: ['How do you like your neighborhood?', 'What do you like about it?', 'What would you change?'],
 tell: ['Tell the class one thing your partner likes about their neighborhood.'],
 linkLabel: { en: 'Open the game', ar: 'افتح اللعبة' } },

 { id: 'places', type: 'pics', src: 'session',
 title: { en: 'Places in a city', ar: 'أماكن في المدينة' },
 lead: { en: 'What places can you see in the pictures? Do you have any of them in your city?', ar: 'ما الأماكن التي تراها في الصور؟ هل يوجد أي منها في مدينتك؟' },
 figs: [
 { img: 'img-s4-image6.webp',
 cap: { en: 'Four places: a mall, a stadium, a museum and a park.', ar: 'أربعة أماكن مول، استاد، متحف، وحديقة.' } }
 ],
 note: { en: 'Pictures.', ar: 'الصور من الجلسة.' } },

 { id: 'parkview', type: 'pics', src: 'session',
 title: { en: 'Look at Parkview', ar: 'انظر إلى باركفيو' },
 lead: { en: 'Look at the picture. Do you like Parkview? Why? In class you tell a partner about your own neighborhood.', ar: 'انظر إلى الصورة. هل تحب باركفيو؟ لماذا؟ في الحصة تحكي لزميلك عن حيّك أنت.' },
 figs: [
 { img: 'img-s4-image7.webp',
 cap: { en: 'Parkview, the neighborhood three people talk about in the listening.', ar: 'باركفيو، الحيّ الذي يتحدث عنه ثلاثة أشخاص في الاستماع.' } }
 ],
 },

 { id: 'planner', type: 'pics', src: 'session',
 title: { en: 'A week in the planner', ar: 'أسبوع في المفكرة' },
 lead: { en: 'Read the weekly planner and the eight sentences. Are they true or false? This session gives the answers F, T, F, F, F, T, T. In class you correct the false ones.', ar: 'اقرأ مفكرة الأسبوع والجمل الثماني. هل هي صحيحة أم خاطئة؟ إجابات الجلسة F ثم T ثم F ثم F ثم F ثم T ثم T. في الحصة تصحح الجمل الخاطئة.' },
 figs: [
 { img: 'img-s4-image4.webp',
 cap: { en: 'The weekly planner and the true or false sentences.', ar: 'مفكرة الأسبوع وجمل الصواب والخطأ، من الجلسة.' } }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: there is, there are', ar: 'القواعد: هناك (there is / there are)' },
 lead: { en: 'One thing: there is, or there\'s. More than one: there are. Add a, some, a couple of, a lot of or no. Adjectives go before the noun: a small park, a beautiful pool.', ar: 'شيء واحد: there is أو there\'s. أكثر من واحد: there are. أضف a أو some أو a couple of أو a lot of أو no. الصفة تأتي قبل الاسم: a small park، a beautiful pool.' },
 rows: [
 { q: 'There\'s a park in my neighborhood.', a: 'One park. Singular with a.' },
 { q: 'There\'s an outdoor cafe.', a: 'One cafe. Use an before a vowel sound.' },
 { q: 'There\'s no mall.', a: 'Zero malls. No replaces a or an in the negative.' },
 { q: 'There are a lot of restaurants.', a: 'Many restaurants. Plural with a lot of.' },
 { q: 'There are some outdoor cafes.', a: 'A few, not many. Plural with some.' },
 { q: 'There are a couple of movie theaters.', a: 'Two or three. Plural with a couple of.' },
 { q: 'There are no gyms.', a: 'Zero gyms. No, not not any, after there are.' },
 { q: 'There is a small park.', a: 'The adjective small goes before the noun park.' }
 ],
 rules: [
 { en: 'Singular: there is, or the short form there\'s. Plural: there are.', ar: 'المفرد: there is أو there\'s. الجمع: there are.' },
 { en: 'Negative: there\'s no mall, there are no gyms. Do not say "there isn\'t a mall" in this exercise.', ar: 'النفي: there\'s no mall وthere are no gyms. لا تقل there isn\'t a mall في هذا التمرين.' },
 { en: 'The adjective comes before the noun: a small gym, an expensive restaurant, a big supermarket.', ar: 'الصفة قبل الاسم: a small gym، an expensive restaurant، a big supermarket.' }
 ], },

 { id: 'match', type: 'pics', src: 'session',
 title: { en: 'Match the two parts', ar: 'وصّل الجزأين' },
 lead: { en: 'Exercise A. Match the two parts of the sentences about Parkview. This session gives the answers: 1 d, 2 c, 3 e, 4 b, 5 a.', ar: 'التمرين A. وصّل جزأي الجمل عن باركفيو. إجابات الجلسة: 1 d، 2 c، 3 e، 4 b، 5 a.' },
 figs: [
 { img: 'img-s4-image13.webp',
 cap: { en: 'Exercise A: there\'s a, there\'s no, there are no, there are a couple of, there are a lot of.', ar: 'التمرين A there\'s a، there\'s no، there are no، there are a couple of، there are a lot of.' } }
 ] },

 { id: 'class', type: 'class', src: 'session',
 title: { en: 'In class: discuss with a partner', ar: 'في الحصة: ناقش مع زميلك' },
 lead: { en: 'You will do this in pairs in the live session. Read the questions now so you are ready.', ar: 'ستفعل هذا في أزواج في الحصة. اقرأ الأسئلة الآن لتكون مستعداً.' },
 ask: [
 'Do you like your neighborhood? What do you like about it?',
 'Have you met any of your neighbors? How did you meet?',
 'When someone moves into a neighborhood, should they introduce themselves to their new neighbors? Why or why not?',
 'Do you ever help your neighbors? Do they ever help you? How?',
 'Was there a greater "sense of community" between neighbors in the past? If so, what has changed?',
 'Have you ever had a problem neighbor? How were they annoying?',
 'If you listen outside at night, what sounds will you hear around your home?',
 'Does your neighborhood have all the facilities you need? What would you like to add?'
 ],
 tell: ['Tell the class about your partner\'s neighborhood.', 'Which answer from your partner surprised you?'] },

{"id": "g1", "type": "game", "title": {"en": "Game: there is and there are", "ar": "لعبة: there is و there are"}, "lead": {"en": "The game, played here. The deck links to a Present Simple quiz, which does not belong in a lesson about there is and there are, so this is that game's shape with this session's grammar.", "ar": "اللعبة، بتتلعب هنا. الجلسة بتحط لينك لعبة Present Simple، ودي مش من درس there is و there are، فدي نفس شكل اللعبة بقواعد الجلسة دي."}, "rules": {"en": "Type the missing words, then check. One point for each right answer, and you can play again.", "ar": "اكتب الكلمات الناقصة، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."}, "qs": [{"q": "______ a park near my house.", "a": "There is", "why": {"en": "One park: there is.", "ar": "حديقة واحدة: there is."}}, {"q": "______ two restaurants on my street.", "a": "There are", "why": {"en": "Two restaurants: there are.", "ar": "مطعمين: there are."}}, {"q": "______ a mall in your neighborhood?", "a": "Is there", "why": {"en": "A question about one thing: Is there.", "ar": "سؤال عن حاجة واحدة: Is there."}}, {"q": "______ any gyms near here?", "a": "Are there", "why": {"en": "A question about a plural: Are there.", "ar": "سؤال عن جمع: Are there."}}, {"q": "______ no supermarket in my area.", "a": "There is", "why": {"en": "One supermarket, negative: there is no.", "ar": "سوبر ماركت واحد، منفي: there is no."}}, {"q": "______ a lot of cafes downtown.", "a": "There are", "why": {"en": "A lot of with a plural: there are.", "ar": "a lot of مع جمع: there are."}}, {"q": "______ an outdoor cafe on the corner.", "a": "There is", "why": {"en": "One cafe, and an before a vowel: there is an.", "ar": "مقهى واحد، و an قبل حرف متحرك: there is an."}}]},
 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Grammar: every question in the grammar part again: there is and there are.', ar: 'قواعد: كل سؤال في جزء القواعد تاني: there is و there are.' },
 { en: "Grammar: describe your street in six sentences with there's, there are and there isn't.", ar: "قواعد: اوصف شارعك في ست جمل بـ there's و there are و there isn't." }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Shadowing: listen again and speak with the recording.', ar: 'التظليل الصوتي: اسمع مرة أخرى وتحدث مع التسجيل.' },
 { en: 'Write five sentences about your neighborhood with there is and there are.', ar: 'اكتب خمس جمل عن حيّك باستخدام there is وthere are.' }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
const fl = (id, ctx, q, acc, why, ar) => ({ id, kind: 'fill', ctx, q, acc, why, ar });
window.PRACTICE = {
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: "Grammar only: there is and there are, the quantifiers some, any, a lot of and a few, the articles, adjective order, and questions about a neighbourhood.", ar: "قواعد بس: there is و there are، وكلمات الكمية some و any و a lot of و a few، وأدوات التعريف، وترتيب الصفات، وأسئلة عن الحي." },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: "Words only: the places in a neighbourhood, the mall, the stadium, the gallery, the park and the outdoor cafe.", ar: "كلمات بس: أماكن الحي، المول والاستاد والجاليري والحديقة والكافيه اللي برة." },
 pass: 0.7, draw: 15,
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "Parkview",
  "q": "___ a big supermarket in Parkview.",
  "o": [
   "There's",
   "There are",
   "It has",
   "They have"
  ],
  "a": 0,
  "why": "One supermarket, so we use the singular: There's a big supermarket.",
  "ar": "سوق واحد كبير، لذلك نستخدم المفرد: There's a big supermarket.",
  "w": [
   "",
   "'There are' is for two or more, and this is one supermarket.",
   "It has needs a subject before it, and the sentence starts with the place.",
   "They have needs a plural subject, and there is only one supermarket."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "Parkview",
  "q": "___ two nice outdoor cafes.",
  "o": [
   "There are",
   "There's",
   "There is",
   "It is"
  ],
  "a": 0,
  "why": "Two cafes is plural, so we use There are.",
  "ar": "مقهيان اثنان جمع، فنستخدم There are.",
  "w": [
   "",
   "There's is for one thing, and this is two cafes.",
   "'There is' is also for one thing.",
   "It is would describe one thing, not two cafes that exist."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "Negatives",
  "q": "There's ___ mall in Parkview.",
  "o": [
   "no",
   "not",
   "any",
   "none"
  ],
  "a": 0,
  "why": "The negative form is there's no + noun.",
  "ar": "صيغة النفي هي there's no + اسم.",
  "w": [
   "",
   "Not needs a verb after it, and there is none here.",
   "Any is used in questions and negatives with not, not with there's on its own.",
   "None stands alone and cannot come before a noun."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "Negatives",
  "q": "There are ___ clubs in my neighborhood.",
  "o": [
   "no",
   "not",
   "a",
   "some"
  ],
  "a": 0,
  "why": "Plural negative: there are no gyms.",
  "ar": "النفي مع الجمع: there are no clubs.",
  "w": [
   "",
   "Not needs a verb after it.",
   "A is singular, and clubs is plural.",
   "Some would make the sentence positive, and the sentence says there are none."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "Quantifiers",
  "q": "There are ___ movie theaters. Maybe two or three.",
  "o": [
   "a couple of",
   "a lot of",
   "no",
   "a"
  ],
  "a": 0,
  "why": "A couple of means two or three.",
  "ar": "a couple of تعني اثنين أو ثلاثة.",
  "w": [
   "",
   "A lot of means many, and the sentence says two or three.",
   "No means none, and the sentence names two or three.",
   "A is singular, and movie theaters is plural."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "Quantifiers",
  "q": "There are ___ restaurants. Too many to count.",
  "o": [
   "a lot of",
   "a couple of",
   "no",
   "an"
  ],
  "a": 0,
  "why": "A lot of means many.",
  "ar": "a lot of تعني كثيراً.",
  "w": [
   "",
   "A couple of means two or three, not too many to count.",
   "No means none.",
   "An is singular, and restaurants is plural."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "Articles",
  "q": "There's ___ outdoor cafe near the park.",
  "o": [
   "an",
   "a",
   "some",
   "any"
  ],
  "a": 0,
  "why": "Outdoor starts with a vowel sound, so we use an.",
  "ar": "outdoor تبدأ بصوت متحرك، فنستخدم an.",
  "w": [
   "",
   "A comes before a consonant sound, and outdoor starts with a vowel sound.",
   "Some is not used with a singular countable noun.",
   "Any is used in questions and negatives."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "Adjective order",
  "q": "There's a ___ in the park.",
  "o": [
   "new swimming pool",
   "swimming new pool",
   "pool new swimming",
   "pool swimming new"
  ],
  "a": 0,
  "why": "The adjective goes before the noun: a new swimming pool.",
  "ar": "الصفة قبل الاسم: a new swimming pool.",
  "w": [
   "",
   "The adjective comes before the noun, and new describes the pool.",
   "Pool is the noun, so it cannot come before swimming.",
   "This order puts the noun first and the adjectives after it."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "Adjective order",
  "q": "There are some ___ stores.",
  "o": [
   "expensive",
   "expensively",
   "expense",
   "expensives"
  ],
  "a": 0,
  "why": "The adjective expensive comes before the noun stores, and adjectives do not take -s.",
  "ar": "الصفة expensive قبل الاسم stores، والصفة لا تأخذ s.",
  "w": [
   "",
   "Expensively is an adverb, and it describes a verb, not a noun.",
   "Expense is a noun, and it cannot describe stores.",
   "Adjectives never take -s in English."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "There is or it is",
  "q": "Parkview is convenient. ___ a big supermarket.",
  "o": [
   "There's",
   "It's",
   "There are",
   "They are"
  ],
  "a": 0,
  "why": "We are naming a thing that exists, so There's a big supermarket. It's would describe Parkview itself.",
  "ar": "نذكر شيئاً موجوداً، فنقول There's a big supermarket، أما It's فتصف باركفيو نفسه.",
  "w": [
   "",
   "It's would describe Parkview itself, and the sentence names a supermarket.",
   "'There are' is for two or more things.",
   "They are needs a plural subject that was already named."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "Questions",
  "q": "___ a mall near your house?",
  "o": [
   "Is there",
   "There is",
   "Are there",
   "Has there"
  ],
  "a": 0,
  "why": "In a question the verb comes first: Is there a mall?",
  "ar": "في السؤال يأتي الفعل أولاً: Is there a mall?",
  "w": [
   "",
   "'There is' is a statement, and this sentence is a question.",
   "Are there is for two or more things, and this is one mall.",
   "Has there is not used to ask if something exists."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "Questions",
  "q": "___ any clubs in your neighborhood?",
  "o": [
   "Are there",
   "Is there",
   "There are",
   "Have there"
  ],
  "a": 0,
  "why": "Clubs is plural, so the question is Are there any clubs?",
  "ar": "gyms جمع، فالسؤال Are there any gyms?",
  "w": [
   "",
   "Is there is for one thing, and clubs is plural.",
   "'There are' is a statement, not a question.",
   "Have there is not used to ask if something exists."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Places",
  "q": "You buy food and many other things here. It is big.",
  "o": [
   "a supermarket",
   "a stadium",
   "a museum",
   "a club"
  ],
  "a": 0,
  "why": "A supermarket sells food and household things.",
  "ar": "supermarket يبيع الطعام وأشياء المنزل.",
  "w": [
   "",
   "A stadium is for sports.",
   "A museum shows art or history.",
   "A club is a group people join, or a place people go at night."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Places",
  "q": "A very big building for sports, with thousands of seats.",
  "o": [
   "a stadium",
   "a mall",
   "a cafe",
   "a pool"
  ],
  "a": 0,
  "why": "A stadium is for sports and big crowds.",
  "ar": "stadium مكان للرياضة والجماهير.",
  "w": [
   "",
   "A mall is a building with shops.",
   "A cafe is a small place for coffee.",
   "A pool is for swimming."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Places",
  "q": "You look at art or history here.",
  "o": [
   "a museum",
   "a mall",
   "a pool",
   "a cafe"
  ],
  "a": 0,
  "why": "A museum shows art, history or science.",
  "ar": "museum يعرض الفن أو التاريخ أو العلوم.",
  "w": [
   "",
   "A mall is for shopping.",
   "A pool is for swimming.",
   "A cafe is for coffee and food."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Places",
  "q": "A big building with many shops inside.",
  "o": [
   "a mall",
   "a park",
   "a museum",
   "a stadium"
  ],
  "a": 0,
  "why": "A mall is a shopping centre with many stores.",
  "ar": "mall مركز تسوق فيه متاجر كثيرة.",
  "w": [
   "",
   "A park is open ground with trees.",
   "A museum shows art or history.",
   "A stadium is for sports."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Places",
  "q": "You can sit outside, drink coffee and talk.",
  "o": [
   "an outdoor cafe",
   "a swimming pool",
   "a museum",
   "a stadium"
  ],
  "a": 0,
  "why": "An outdoor cafe is outside, with tables and coffee.",
  "ar": "outdoor cafe في الخارج بطاولات وقهوة.",
  "w": [
   "",
   "A swimming pool is for swimming.",
   "A museum shows art or history.",
   "A stadium is for sports."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Places",
  "q": "You watch a film here.",
  "o": [
   "a movie theater",
   "a mall",
   "a park",
   "a club"
  ],
  "a": 0,
  "why": "A movie theater shows films.",
  "ar": "movie theater يعرض الأفلام.",
  "w": [
   "",
   "A mall is for shopping.",
   "A park is open ground with trees.",
   "A club is a group people join."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Places",
  "q": "You swim here.",
  "o": [
   "a swimming pool",
   "a stadium",
   "a museum",
   "a mall"
  ],
  "a": 0,
  "why": "A swimming pool is for swimming.",
  "ar": "swimming pool مكان السباحة.",
  "w": [
   "",
   "A stadium is for sports.",
   "A museum shows art or history.",
   "A mall is for shopping."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Places",
  "q": "Green place with trees and grass, for walking.",
  "o": [
   "a park",
   "a mall",
   "a stadium",
   "a pool"
  ],
  "a": 0,
  "why": "A park has trees, grass and paths.",
  "ar": "park فيه أشجار وعشب وممرات.",
  "w": [
   "",
   "A mall is a building with shops.",
   "A stadium is for sports.",
   "A pool is for swimming."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Vocabulary",
  "q": "Parkview is ___: everything is near, and the metro is there.",
  "o": [
   "convenient",
   "boring",
   "expensive",
   "noisy"
  ],
  "a": 0,
  "why": "Convenient means easy and near, with no trouble.",
  "ar": "convenient تعني سهل وقريب بلا مشقة.",
  "w": [
   "",
   "Boring means there is nothing interesting to do.",
   "Expensive means it costs a lot.",
   "Noisy means full of sound."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Vocabulary",
  "q": "There is no place to go. It is ___.",
  "o": [
   "boring",
   "convenient",
   "beautiful",
   "cheap"
  ],
  "a": 0,
  "why": "Boring means there is nothing interesting to do.",
  "ar": "boring تعني لا يوجد ما هو ممتع.",
  "w": [
   "",
   "Convenient means easy and near.",
   "Beautiful means pleasant to look at.",
   "Cheap means it does not cost much."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Vocabulary",
  "q": "A ___ is a person who lives near you.",
  "o": [
   "neighbor",
   "stranger",
   "visitor",
   "teacher"
  ],
  "a": 0,
  "why": "A neighbor lives in the same area.",
  "ar": "neighbor هو من يسكن في نفس المنطقة.",
  "w": [
   "",
   "A stranger is someone you do not know.",
   "A visitor comes to see you for a time.",
   "A teacher works at a school."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Vocabulary",
  "q": "There is a lot of fast food. The restaurants are not ___.",
  "o": [
   "expensive",
   "cheap",
   "small",
   "quiet"
  ],
  "a": 0,
  "why": "If there is a lot of cheap fast food, the restaurants are not expensive.",
  "ar": "إذا كان هناك طعام سريع رخيص كثير، فالمطاعم ليست غالية.",
  "w": [
   "",
   "Cheap is the opposite: it says the food costs little, so not expensive fits.",
   "Small is about size, not price.",
   "Quiet is about sound, not price."
  ]
 },
 {
  "id": "v13",
  "kind": "fill",
  "ctx": "Vocabulary",
  "q": "A big building with many shops inside is a m___.",
  "acc": [
   "mall"
  ],
  "why": "Mall: a shopping centre.",
  "ar": "mall: مركز تسوق."
 },
 {
  "id": "v14",
  "kind": "fill",
  "ctx": "Vocabulary",
  "q": "You swim here: a swimming p___.",
  "acc": [
   "pool"
  ],
  "why": "Swimming pool.",
  "ar": "swimming pool."
 },
 {
  "id": "v15",
  "kind": "fill",
  "ctx": "Vocabulary",
  "q": "Parkview is c___: the supermarket and the stores are near.",
  "acc": [
   "convenient"
  ],
  "why": "Convenient: near and easy.",
  "ar": "convenient: قريب وسهل."
 },
 {
  "id": "g13",
  "kind": "mc",
  "ctx": "There is / there are",
  "q": "Which sentence is correct?",
  "o": [
   "There are some nice stores.",
   "There is some nice stores.",
   "There are a nice stores.",
   "There have some nice stores."
  ],
  "a": 0,
  "why": "Stores is plural: there are some nice stores.",
  "ar": "stores جمع: there are some nice stores.",
  "w": [
   "",
   "'There is' is for one thing, and stores is plural.",
   "A is singular and cannot come before plural stores.",
   "There have is not used to say something exists."
  ]
 },
 {
  "id": "g14",
  "kind": "mc",
  "ctx": "Meaning",
  "q": "There are a couple of movie theaters. How many?",
  "o": [
   "Two or three",
   "Ten or more",
   "None",
   "One"
  ],
  "a": 0,
  "why": "A couple of means two or three.",
  "ar": "a couple of تعني اثنين أو ثلاثة.",
  "w": [
   "",
   "Ten or more is a lot of, not a couple of.",
   "None means no theaters at all.",
   "One is a single theater, and a couple of means two or three."
  ]
 }
]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: Amy, Paul and Stacy",
  "ar": "الاستماع: إيمي وبول وستايسي"
 },
 "lead": {
  "en": "Three people talk about the neighborhood called Parkview. Do they like it? Listen once for the five questions below, then listen again and read the conversation in the reading.",
  "ar": "ثلاثة أشخاص يتحدثون عن حيّ اسمه باركفيو. هل يحبونه؟ اسمع مرة واحدة للأسئلة الخمسة أدناه، ثم اسمع مرة أخرى واقرأ المحادثة في النص."
 },
 "src": {
  "en": "The recording and the questions are, pages 54 and 55.",
  "ar": "التسجيل والأسئلة من الجلسة صفحتي 54 و55."
 },
 "people": {
  "Amy": {
   "en": "Amy Johnson, 32, medical researcher",
   "ar": "إيمي جونسون، 32، باحثة طبية"
  },
  "Paul": {
   "en": "Paul Johnson, 33, stockbroker",
   "ar": "بول جونسون، 33، سمسار بورصة"
  },
  "Stacy": {
   "en": "Stacy King, 19, college student",
   "ar": "ستايسي كينج، 19، طالبة جامعية"
  }
 },
 "points": [
  {
   "id": "p1",
   "head": {
    "en": "Listen for who likes Parkview",
    "ar": "اسمع من يحب باركفيو"
   },
   "body": {
    "en": "Three people answer the same question: how do you like your neighborhood? Two of them like Parkview and one does not. Listen for the words convenient, nice and boring.",
    "ar": "ثلاثة أشخاص يجيبون عن السؤال نفسه: كيف تحب حيّك؟ اثنان يحبان باركفيو وواحد لا. اسمع الكلمات convenient وnice وboring."
   },
   "phrase": "Well, Parkview is convenient.",
   "line": "l01",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s4-media1.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s4-media1.mp3"
   },
   "where": {
    "en": "The voice falls on \"convenient\", the word that carries the answer, and \"Well\" is said quickly and low.",
    "ar": "الصوت بينزل على convenient، الكلمة اللي فيها الإجابة، و«Well» بتتقال بسرعة وبصوت واطي."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Listen for there is and there are",
    "ar": "اسمع there is وthere are"
   },
   "body": {
    "en": "The second time, listen for what each person says about places: there is a big supermarket, there are two outdoor cafes, there is no mall, there are no fast food places.",
    "ar": "في المرة الثانية اسمع ما يقوله كل شخص عن الأماكن: there is a big supermarket، there are two outdoor cafes، there is no mall، there are no fast food places."
   },
   "phrase": "But there's no mall.",
   "line": "l03",
   "careful": {
    "label": {
     "en": "Word by word",
     "ar": "كلمة كلمة"
    },
    "audio": "au-s4-media1.mp3"
   },
   "natural": {
    "label": {
     "en": "Real speech",
     "ar": "كلام طبيعي"
    },
    "audio": "au-s4-media1.mp3"
   },
   "where": {
    "en": "\"there's no\" runs together as /ðeəz nəʊ/, and the stress lands on \"mall\", the thing that is missing.",
    "ar": "«there's no» بتتقال /ðeəz nəʊ/، والنبرة على mall، الحاجة اللي مش موجودة."
   }
  }
 ],
 "dlg": {
  "audio": "au-s4-media1.mp3",
  "lines": [
   {
    "id": "l01",
    "start": 0,
    "end": 2.8,
    "who": "Amy",
    "text": "Well, Parkview is convenient.",
    "tip": {
     "en": "Say \"Well\" softly, then start the sentence. It means Parkview is convenient.",
     "ar": "قل \"Well\" بهدوء ثم ابدأ الجملة. المعنى: باركفيو مريح."
    }
   },
   {
    "id": "l02",
    "start": 3.05,
    "end": 6.89,
    "who": "Amy",
    "text": "There's a big supermarket and some nice stores.",
    "tip": {
     "en": "There's is short for There is. Do not say two separate words.",
     "ar": "There's اختصار There is. لا تنطقها كلمتين منفصلتين."
    }
   },
   {
    "id": "l03",
    "start": 7.14,
    "end": 9.54,
    "who": "Amy",
    "text": "But there's no mall.",
    "tip": {
     "en": "Let your voice fall on no; it denies that a mall exists.",
     "ar": "انزل بنبرتك على no، فهي تنفي وجود المول."
    }
   },
   {
    "id": "l04",
    "start": 9.79,
    "end": 11.43,
    "who": "Paul",
    "text": "Um, it's nice.",
    "tip": {
     "en": "Say \"Um\" short. It is a natural hesitation in speech.",
     "ar": "قل \"Um\" قصيرة، فهي تردد طبيعي في الكلام."
    }
   },
   {
    "id": "l05",
    "start": 11.68,
    "end": 17.28,
    "who": "Paul",
    "text": "There are two nice outdoor cafés and a couple of movie theaters.",
    "tip": {
     "en": "There are with plurals, then keep outdoor cafés together.",
     "ar": "There are مع الجمع، ثم الصق outdoor cafés كوحدة واحدة."
    }
   },
   {
    "id": "l06",
    "start": 17.53,
    "end": 20.65,
    "who": "Paul",
    "text": "There's a new swimming pool in the park.",
    "tip": {
     "en": "Make swimming pool one word, with the stress on new.",
     "ar": "اجعل swimming pool كلمة واحدة، والنبرة على new."
    }
   },
   {
    "id": "l07",
    "start": 20.9,
    "end": 24.42,
    "who": "Paul",
    "text": "We have a beautiful little park. Yeah, it's good.",
    "tip": {
     "en": "Say beautiful little park at a natural speed, then Yeah with a smile.",
     "ar": "قل beautiful little park بسرعة طبيعية، ثم Yeah بابتسامة."
    }
   },
   {
    "id": "l08",
    "start": 24.67,
    "end": 27.67,
    "who": "Stacy",
    "text": "Parkview is boring.",
    "tip": {
     "en": "Let your voice fall on boring. It is the complaint.",
     "ar": "انزل بنبرتك على boring، فهي الشكوى."
    }
   },
   {
    "id": "l09",
    "start": 27.92,
    "end": 30.56,
    "who": "Stacy",
    "text": "There's no place to go.",
    "tip": {
     "en": "Keep no place to go as one block, with the stress on no.",
     "ar": "no place to go كتلة واحدة، والنبرة على no."
    }
   },
   {
    "id": "l10",
    "start": 30.81,
    "end": 37.77,
    "who": "Stacy",
    "text": "There's no mall, no fast food places, just a lot of expensive restaurants.",
    "tip": {
     "en": "Count the three things in one rhythm, and lift your voice a little on expensive.",
     "ar": "عدّ الأشياء الثلاثة بإيقاع واحد، وارفع صوتك قليلاً على expensive."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "people",
   "q": {
    "en": "How many people speak about Parkview?",
    "ar": "كم شخصاً يتحدث عن باركفيو؟"
   },
   "o": [
    "Three people",
    "Two people",
    "Four people"
   ],
   "a": 1,
   "why": {
    "en": "Two voices: a woman and a man. There is no third speaker.",
    "ar": "صوتين: ست وراجل. مفيش متكلم تالت."
   }
  },
  {
   "id": "q2",
   "item": "amy",
   "q": {
    "en": "What does the woman like about Parkview?",
    "ar": "الست بتحب إيه في Parkview؟"
   },
   "o": [
    "It is convenient: a big supermarket and some nice stores",
    "It has a big mall",
    "It has a lot of fast food places"
   ],
   "a": 0,
   "why": {
    "en": "She says Parkview is convenient. There is a big supermarket and some nice stores, but there is no mall.",
    "ar": "تقول إن باركفيو convenient، فيه سوق كبير ومتاجر جيدة، لكن لا يوجد مول."
   }
  },
  {
   "id": "q3",
   "item": "paul",
   "q": {
    "en": "What does the man say about Parkview?",
    "ar": "الراجل بيقول إيه عن Parkview؟"
   },
   "o": [
    "There are two outdoor cafes and a couple of movie theaters",
    "There is no swimming pool",
    "The restaurants are expensive"
   ],
   "a": 0,
   "why": {
    "en": "He says there are two nice outdoor cafes, a couple of movie theaters, and a new swimming pool in the park.",
    "ar": "يقول إن هناك مقهيين خارجيين وسينماتين أو ثلاث، ومسبحاً جديداً في الحديقة."
   }
  },
  {
   "id": "q4",
   "item": "stacy",
   "q": {
    "en": "Why does the woman think Parkview is boring?",
    "ar": "ليه الست شايفة Parkview مملة؟"
   },
   "o": [
    "There is no mall and no fast food places",
    "There are no parks",
    "There are no schools"
   ],
   "a": 0,
   "why": {
    "en": "She says there is no mall, no fast food places, just a lot of expensive restaurants, and a small park.",
    "ar": "تقول لا يوجد مول ولا مطاعم سريعة، فقط مطاعم غالية كثيرة وحديقة صغيرة."
   }
  },
  {
   "id": "q5",
   "item": "who",
   "q": {
    "en": "Who likes Parkview?",
    "ar": "من يحب باركفيو؟"
   },
   "o": [
    "The man likes it; the woman finds it boring",
    "The woman only",
    "Both of them"
   ],
   "a": 0,
   "why": {
    "en": "He lists the cafes, the theaters and the new pool; she says it is boring, with no mall and no fast food.",
    "ar": "هو بيعد الكافيهات والسينمات والحمام الجديد؛ وهي بتقول مملة، مفيش مول ولا أكل سريع."
   }
  }
 ]
};
window.READING = {
 pass: 0.6,
 title: { en: 'Two neighborhoods', ar: 'حيّان' },
 text: [
 'Huda lives in Old Town. There is a big market near her house, and there are a lot of small shops in the streets. There is a museum and a beautiful old mosque, but there is no mall and there are no fast food places. "I do not need them," she says. "There is a park for the children, and there are a couple of good cafes."',
 'Her brother Fady moved to New Town last year. There is a mall with eighty stores, there are three movie theaters and there is a big swimming pool. There are a lot of restaurants, but most of them are expensive. There is a stadium, and on Friday there are thousands of people in the streets.',
 'Fady likes New Town because it is convenient. Huda visited him once. "There is everything there," she says, "but there are no small shops, and I do not know my neighbors." In Old Town she knows everybody: the baker, the man in the market, the family next door.',
 'Now Fady is not sure. There is a lot to do in New Town, but there is no one to do it with. Last month he started saying hello to the man in the lift. "There is a small cafe near my building," he says. "I think I will go there on Sunday."'
 ],
 qs: [
 { id: 'r1', q: 'What is there near Huda\'s house in Old Town?', o: ['A big market and a lot of small shops', 'A mall with eighty stores', 'A stadium', 'Three movie theaters'], a: 0,
 why: { en: 'The first paragraph says there is a big market near her house and there are a lot of small shops.', ar: 'الفقرة الأولى تقول إن هناك سوقاً كبيراً قريباً من بيتها ومتاجر صغيرة كثيرة.' } },
 { id: 'r2', q: 'What is missing in Old Town?', o: ['A mall and fast food places', 'A park', 'A museum', 'Cafes'], a: 0,
 why: { en: 'There is no mall and there are no fast food places, and Huda says she does not need them.', ar: 'لا يوجد مول ولا مطاعم سريعة، وتقول هدى إنها لا تحتاجها.' } },
 { id: 'r3', q: 'What does Fady like about New Town?', o: ['It is convenient', 'It is quiet', 'It is old', 'It is cheap'], a: 0,
 why: { en: 'The text says Fady likes New Town because it is convenient.', ar: 'النص يقول إن فادي يحب نيو تاون لأنها convenient.' } },
 { id: 'r4', q: 'What does Huda not like about New Town?', o: ['There are no small shops and she does not know her neighbors', 'There are no restaurants', 'There is no swimming pool', 'There is no stadium'], a: 0,
 why: { en: 'She says there is everything there, but there are no small shops and she does not know her neighbors.', ar: 'تقول إن كل شيء موجود، لكن لا توجد متاجر صغيرة ولا تعرف جيرانها.' } },
 { id: 'r5', q: 'Why is Fady not sure about New Town now?', o: ['There is a lot to do, but there is no one to do it with', 'The restaurants are too cheap', 'There is too much noise', 'He wants to move back to Old Town'], a: 0,
 why: { en: 'The last paragraph says there is a lot to do in New Town, but there is no one to do it with.', ar: 'الفقرة الأخيرة تقول إن هناك الكثير لفعله لكن لا أحد ليفعله معه.' } },
 { id: 'r6', q: 'What does Fady plan to do on Sunday?', o: ['Go to a small cafe near his building', 'Visit Huda in Old Town', 'Move to another neighborhood', 'Go to the stadium'], a: 0,
 why: { en: 'He says there is a small cafe near his building and he will go there on Sunday.', ar: 'يقول إن هناك مقهى صغيراً قريباً من مبناه وسيذهب هناك الأحد.' } }
 ],
 personal: {
 q: { en: 'Think about your neighborhood. What is there? Write 3 or 4 sentences with there is and there are.', ar: 'فكّر في حيّك. ماذا يوجد فيه؟ اكتب 3 أو 4 جمل باستخدام there is وthere are.' },
 minWords: 25,
 model: 'In my neighborhood there is a big supermarket and there are a lot of small shops. There is a park near my house, but there is no mall. There are two cafes and a swimming pool. There are no clubs.'
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about your neighborhood.', ar: 'اكتب فقرة من ثماني جمل عن حيّك.' },
 help: [
 { en: 'Say what there is and what there is not.', ar: 'قل ما يوجد وما لا يوجد.' },
 { en: 'Use at least three of: there\'s a, there\'s no, there are some, there are a couple of, there are a lot of, there are no.', ar: 'استخدم ثلاثة على الأقل من: there\'s a وthere\'s no وthere are some وthere are a couple of وthere are a lot of وthere are no.' },
 { en: 'Finish with one thing you would like to add to your neighborhood.', ar: 'اختم بشيء تريد إضافته إلى حيّك.' }
 ],
 starters: ['In my neighborhood there is …', 'There are a lot of …', 'There is no …', 'I like my neighborhood because …', 'I would like to add …', 'There is a big supermarket near my flat, and …'],
 phrases: ['there is a', 'there\'s a', 'there is no', 'there\'s no', 'there are some', 'there are a couple of', 'there are a lot of', 'there are no', 'a mall', 'a stadium', 'a museum', 'a park', 'a supermarket', 'an outdoor cafe', 'a movie theater', 'a swimming pool', 'neighbors'],
 model: [
 'My neighborhood is called Heliopolis.',
 'There is a big supermarket near my house and there are a lot of small shops.',
 'There is a park where children play after school.',
 'There are a couple of cafes in my street, and there are two nice restaurants.',
 'There is no mall in my neighborhood, so we go to the city centre.',
 'There are no clubs for young people.',
 'My neighbors are friendly, and there is a small mosque at the end of the street.',
 'I would like to add a swimming pool for the children.'
 ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'Do you like your neighborhood? What do you like about it?',
 use: ['I like my neighborhood because …', 'There is a …', 'There are some …'] },
 { id: 's2', q: 'Have you met any of your neighbors? How did you meet?',
 use: ['I have met …', 'We met when …'] },
 { id: 's3', q: 'Do you ever help your neighbors? Do they ever help you? How?',
 use: ['I sometimes help …', 'They helped me when …'] },
 { id: 's4', q: 'If you listen outside at night, what sounds will you hear around your home?',
 use: ['At night I hear …', 'There are cars and …'] },
 { id: 's5', q: 'Does your neighborhood have all the facilities you need? What would you like to add?',
 use: ['There is no …', 'I would like to add …'] },
 { id: 's6', q: 'Have you ever had a problem neighbor? How were they annoying?',
 use: ['Once I had a neighbor who …', 'They were annoying because …'] }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'au-s4-media1.mp3',
 lines: [
 { id: 's01', slow: 'l2s4-s01-slow.mp3', start: 0, end: 2.8, who: 'Amy', text: 'Well, Parkview is convenient.',
 tip: { en: 'Say the whole sentence calmly. The voice falls at the end.', ar: 'قل الجملة كاملة بهدوء. النبرة تنزل في آخرها.' } },
 { id: 's02', slow: 'l2s4-s02-slow.mp3', start: 3.05, end: 6.89, who: 'Amy', text: 'There\'s a big supermarket and some nice stores.',
 tip: { en: 'There\'s is one word. Do not split it.', ar: 'There\'s كلمة واحدة. لا تفصلها.' } },
 { id: 's03', slow: 'l2s4-s03-slow.mp3', start: 7.14, end: 9.54, who: 'Amy', text: 'But there\'s no mall.',
 tip: { en: 'Make no short and clear.', ar: 'no قصيرة وواضحة.' } },
 { id: 's04', slow: 'l2s4-s04-slow.mp3', start: 11.68, end: 15.13, who: 'Paul', text: 'There are two nice outdoor cafés.',
 tip: { en: 'There are with plurals, then outdoor cafés together.', ar: 'There are مع الجمع، ثم outdoor cafés معاً.' } },
 { id: 's05', slow: 'l2s4-s05-slow.mp3', start: 17.53, end: 20.65, who: 'Paul', text: 'There\'s a new swimming pool in the park.',
 tip: { en: 'swimming pool is one word, with the stress on new.', ar: 'swimming pool كلمة واحدة، والنبرة على new.' } },
 { id: 's06', slow: 'l2s4-s06-slow.mp3', start: 20.9, end: 23.46, who: 'Paul', text: 'We have a beautiful little park.',
 tip: { en: 'Say the three adjectives in one rhythm, without stopping.', ar: 'قل الصفات الثلاث بإيقاع واحد دون توقف.' } },
 { id: 's07', slow: 'l2s4-s07-slow.mp3', start: 24.67, end: 30.56, who: 'Stacy', text: 'Parkview is boring. There\'s no place to go.', ar: 'باركفيو مملة. مفيش مكان تروحه.',
 tip: { en: 'Two sentences. A short pause between them, and fall on boring.', ar: 'جملتان. توقف قصير بينهما وانزل على boring.' } },
 { id: 's08', slow: 'l2s4-s08-slow.mp3', start: 30.81, end: 37.77, who: 'Stacy', text: 'There\'s no mall, no fast food places, just a lot of expensive restaurants.',
 tip: { en: 'Keep the same rhythm, and lift a little on expensive.', ar: 'نفس الإيقاع، وارفع قليلاً على expensive.' } }
 ],
 src: { en: 'The recording is the same one you heard in Listening. A single line is spoken by the device voice because the recording has no pauses between speakers.', ar: 'التسجيل هو نفسه الذي سمعته في الاستماع، من النص. السطر الواحد يُقرأ بصوت الجهاز لأن التسجيل لا يتخلله وقفات بين المتحدثين.' }
};

/* ---------- 8. PREPARATION FOR SESSION 5 ---------- */
window.PREP = {
 "next": 5,
 "vocab": [
  {
   "en": "It is eleven (o clock).",
   "ar": "إنها الحادية عشرة تماماً.",
   "pct": 100,
   "ex": "The play starts at eleven o clock.",
   "src": "next"
  },
  {
   "en": "It is ten-thirty.",
   "ar": "إنها العاشرة والنصف.",
   "pct": 90,
   "ex": "I finish work at ten-thirty.",
   "src": "next"
  },
  {
   "en": "It is eight-fifty. / It is ten to nine.",
   "ar": "إنها الثامنة وخمسون، أي التاسعة إلا عشر دقائق.",
   "pct": 80,
   "ex": "It is ten to nine. We must go now.",
   "src": "next"
  },
  {
   "en": "It is twelve a.m. / It is midnight.",
   "ar": "إنها الثانية عشرة ليلاً، أي منتصف الليل.",
   "pct": 70,
   "ex": "The club closes at midnight.",
   "src": "next"
  },
  {
   "en": "It is twelve p.m. / It is noon.",
   "ar": "إنها الثانية عشرة ظهراً، أي الظهر.",
   "pct": 60,
   "ex": "The exhibit opens at noon.",
   "src": "next"
  },
  {
   "en": "I am starving. / Me too.",
   "ar": "أنا جائع جداً. / وأنا أيضاً.",
   "pct": 50,
   "ex": "Positive sentence, so me too.",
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
   "q": "Which word means \"إنها الحادية عشرة تماماً.\"?",
   "o": [
    "It is ten-thirty.",
    "It is twelve a.m. / It is midnight.",
    "It is eight-fifty. / It is ten to nine.",
    "It is eleven (o clock)."
   ],
   "a": 3,
   "why": {
    "en": "It is eleven (o clock). means إنها الحادية عشرة تماماً..",
    "ar": "It is eleven (o clock). معناها إنها الحادية عشرة تماماً.."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"إنها العاشرة والنصف.\"?",
   "o": [
    "It is eight-fifty. / It is ten to nine.",
    "It is ten-thirty.",
    "It is eleven (o clock).",
    "It is twelve a.m. / It is midnight."
   ],
   "a": 1,
   "why": {
    "en": "It is ten-thirty. means إنها العاشرة والنصف..",
    "ar": "It is ten-thirty. معناها إنها العاشرة والنصف.."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"إنها الثامنة وخمسون، أي التاسعة إلا عشر دقائق.\"?",
   "o": [
    "It is twelve a.m. / It is midnight.",
    "It is eight-fifty. / It is ten to nine.",
    "It is eleven (o clock).",
    "It is ten-thirty."
   ],
   "a": 1,
   "why": {
    "en": "It is eight-fifty. / It is ten to nine. means إنها الثامنة وخمسون، أي التاسعة إلا عشر دقائق..",
    "ar": "It is eight-fifty. / It is ten to nine. معناها إنها الثامنة وخمسون، أي التاسعة إلا عشر دقائق.."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"إنها الثانية عشرة ليلاً، أي منتصف الليل.\"?",
   "o": [
    "It is eight-fifty. / It is ten to nine.",
    "It is ten-thirty.",
    "It is twelve a.m. / It is midnight.",
    "It is eleven (o clock)."
   ],
   "a": 2,
   "why": {
    "en": "It is twelve a.m. / It is midnight. means إنها الثانية عشرة ليلاً، أي منتصف الليل..",
    "ar": "It is twelve a.m. / It is midnight. معناها إنها الثانية عشرة ليلاً، أي منتصف الليل.."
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
   "who": "Sherif",
   "text": "The film starts at ten to nine.",
   "ar": "الفيلم يبدأ تمانية وخمسين.",
   "audio": "prep-l2s4-s01.mp3"
  },
  {
   "who": "Dina",
   "text": "I finish work at eight-fifty.",
   "ar": "أنا بخلص شغل تمانية وخمسين.",
   "audio": "prep-l2s4-s02.mp3"
  },
  {
   "who": "Sherif",
   "text": "Meet me at ten-thirty, after the film.",
   "ar": "قابليني عشرة ونص بعد الفيلم.",
   "audio": "prep-l2s4-s03.mp3"
  },
  {
   "who": "Dina",
   "text": "At midnight? I am starving by then.",
   "ar": "الساعة 12 بالليل؟ هكون جعانة قوي.",
   "audio": "prep-l2s4-s04.mp3"
  }
 ],
 "marks": [
  "It is eleven (o clock).",
  "It is ten-thirty.",
  "It is eight-fifty. / It is ten to nine.",
  "It is twelve a.m. / It is midnight.",
  "It is twelve p.m. / It is noon.",
  "I am starving. / Me too."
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
   "en": "2 people speak: Sherif and Dina.",
   "ar": "2 أشخاص بيتكلموا: Sherif و Dina."
  }
 },
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Sherif",
    "Dina",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Sherif speaks first.",
    "ar": "Sherif هو أول من يتكلم."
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
    "en": "Two people speak: Sherif and Dina.",
    "ar": "شخصان يتكلمان: Sherif وDina."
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
  "file": "l2s4-prep-v2.mp4",
  "minutes": 2,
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
    "en": "L2S3, L2S2",
    "ar": "جلسات فاتت"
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
     "id": "l2s3-g3",
     "q": "Where ___ she work?",
     "o": [
      "does",
      "do",
      "is",
      "are"
     ],
     "a": 0,
     "why": {
      "en": "She is one person, so we use does, and the verb stays work.",
      "ar": "she شخص واحد، لذلك نستخدم does، والفعل يبقى work."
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
    },
    {
     "id": "l2s2-v3",
     "q": "In a ___, people answer questions and can win money.",
     "o": [
      "game show",
      "cartoon",
      "the news",
      "sitcom"
     ],
     "a": 0,
     "why": {
      "en": "A game show is a competition with questions and prizes.",
      "ar": "game show مسابقة أسئلة وجوائز."
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "L2S1",
    "ar": "جلسات أقدم"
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
