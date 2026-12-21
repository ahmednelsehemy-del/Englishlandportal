/* Level 3, Session 2. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l3s2';
window.SESSION_LEVEL = 3;
window.SESSION_N = 2;
/* English Land, Level 3, Session 2.: A wide world,: Countries and international dishes.
 src: "session" = from the Level 3 Session 2 session, "audio" = from the recordings,
 "auth" = written for this session,
 "book" = from the coursebook's unit for this session, not from its slides. The deck for
 Session 2 carries the can/can't work and the countries, but no restaurant, no dish and no
 food anywhere in its 32 slides; the restaurant conversation and the reading come from the
 book's pages. Recorded here so the next person reading this file knows which is which. */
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
 unit: { en: 'A wide world — Countries', ar: 'الوحدة 9: عالم واسع — الدرس B: البلاد' }
 },
 sessions: [
 { n: 1, title: { en: 'A wide world: sightseeing in the rain', ar: 'عالم واسع: نتفرج في المطر' }, src: 'session' },
 { n: 2, title: { en: 'A wide world: countries and international dishes', ar: 'عالم واسع: البلاد والأكل العالمي' }, src: 'session' },
 { n: 3, title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' }, src: 'session' },
 { n: 4, title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: what can you do in your city?', ar: 'التحضير: تعمل إيه في مدينتك؟' },
 lead: { en: 'This session asks two questions: what fun things can you do in your city, and what can\'t you do? Answer with your partner, then tell the class the best idea your partner had.', ar: 'الجلسة بيسأل سؤالين: تعمل إيه في مدينتك من حاجات ممتعة، وإيه اللي ما تقدرش تعمله؟ جاوب مع زميلك، وبعدين قول للفصل أحسن فكرة قالها زميلك.' },
 ask: ['What fun things can you do in your city?', 'What can\'t you do?', 'Can you sit at outdoor cafes at night?', 'Can you see live music at a club?'],
 tell: ['Tell the class one thing your partner can do.', 'Which thing can nobody in the class do?'] },

 { id: 'sentences', type: 'phrases', src: 'audio',
 title: { en: 'Eight sentences with can and can\'t', ar: 'تمانية جمل بـ can و can\'t' },
 lead: { en: 'These are the eight sentences from the recording, in the order the recording says them. The first two are the questions; the rest are the answers.', ar: 'دي التمانية جمل من التسجيل، بالترتيب اللي التسجيل بيقولهم بيه. أول جملتين الأسئلة، والباقي الإجابات.' },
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
 lead: { en: 'The recording walks through the continents and names the countries in each one. Here are the ones most useful to you, in the order the recording says them.', ar: 'تسجيل في الجلسة بيمشي على القارات ويسمي بلاد كل قارة. دي أهمها ليك، بالترتيب اللي التسجيل بيقولهم بيه.' },
 items: [
 { en: 'North America, South America', ar: 'أمريكا الشمالية، أمريكا الجنوبية', ex: 'Canada, the United States and Mexico are in North America.' },
 { en: 'Europe', ar: 'أوروبا', ex: 'Germany, France, Spain, Italy and Russia are in Europe.' },
 { en: 'Africa', ar: 'أفريقيا', ex: 'Morocco, Egypt, Kenya and South Africa are in Africa.' },
 { en: 'Asia', ar: 'آسيا', ex: 'Turkey, India, South Korea, Japan and China are in Asia.' },
 { en: 'Oceania', ar: 'أوقيانوسيا', ex: 'Australia and New Zealand are in Oceania.' },
 { en: 'Antarctica', ar: 'القارة القطبية الجنوبية', ex: 'Antarctica is the last continent in the recording.' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: can, can\'t, and how they sound', ar: 'القواعد: can و can\'t وصوتهم' },
 lead: { en: 'This session spends a whole page on the sound of these two words, because in a sentence can is weak and can\'t is strong. We use both to talk about what is possible, and to make plans.', ar: 'الجلسة عمل جزء كامل لصوت الكلمتين، لأن can في الجملة ضعيفة و can\'t قوية. والاتنين بنستخدمهم للكلام عن الممكن وللتخطيط.' },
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
 ], },

 {
 "id": "cancant",
 "type": "game",
 "src": "auth",
 "title": {
 "en": "Game: can or can't, in your city",
 "ar": "لعبة: can أم can't، في مدينتك"
 },
 "lead": {
 "en": "The opening game, played here: the six sentences of the recording, and the can and can't rules the grammar card teaches.",
 "ar": "اللعبة الافتتاحية، بتتلعب هنا: الست جمل من تسجيل وقواعد can و can't اللي في كارت القواعد."
 },
 "rules": {
 "en": "Choose can or can't so that the sentence is true for the recording, then check. One point for each right answer.",
 "ar": "اختار can أو can't بحيث الجملة تبقى صح حسب التسجيل، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "___ sit at outdoor cafes at night.",
 "o": [
 "You can",
 "You can't"
 ],
 "a": 0,
 "why": {
 "en": "The recording says you can sit at outdoor cafes at night.",
 "ar": "التسجيل بيقول إنك تقدر تقعد في كافيهات برة بالليل."
 }
 },
 {
 "q": "___ go to a show every night.",
 "o": [
 "You can",
 "You can't"
 ],
 "a": 1,
 "why": {
 "en": "Not every night: you can't.",
 "ar": "مش كل ليلة: you can't."
 }
 },
 {
 "q": "___ spend a day at the beach.",
 "o": [
 "You can",
 "You can't"
 ],
 "a": 0,
 "why": {
 "en": "A day at the beach is possible.",
 "ar": "يوم على الشاطئ ممكن."
 }
 },
 {
 "q": "___ see live music at a club.",
 "o": [
 "You can",
 "You can't"
 ],
 "a": 1,
 "why": {
 "en": "In the recording that one is the negative.",
 "ar": "في التسجيل دي الجملة المنفية."
 }
 },
 {
 "q": "___ take a ferry to an island.",
 "o": [
 "You can",
 "You can't"
 ],
 "a": 0,
 "why": {
 "en": "You can take a ferry.",
 "ar": "تقدر تاخد معدية للجزيرة."
 }
 },
 {
 "q": "___ go up a tower.",
 "o": [
 "You can",
 "You can't"
 ],
 "a": 0,
 "why": {
 "en": "You can go up a tower.",
 "ar": "تقدر تطلع برج."
 }
 },
 {
 "q": "Which question asks about possibility?",
 "o": [
 "Can we try somewhere new?",
 "Where do you live?",
 "How old are you?",
 "What is your name?"
 ],
 "a": 0,
 "why": {
 "en": "Can asks if something is possible.",
 "ar": "can بتسأل إذا كان الحاجة ممكنة."
 }
 },
 {
 "q": "After can, the verb is.",
 "o": [
 "the verb with -s",
 "the verb with to",
 "the verb with no to and no -s",
 "the verb in the past"
 ],
 "a": 2,
 "why": {
 "en": "Can takes the bare verb: can go, can sit.",
 "ar": "can بتاخد الفعل مجرد: can go و can sit."
 }
 },
 {
 "q": "Which one is a question word, then can, then the person?",
 "o": [
 "Can you swim?",
 "Where can we go?",
 "You can swim.",
 "We can't go."
 ],
 "a": 1,
 "why": {
 "en": "Where, then can, then we.",
 "ar": "Where وبعدها can وبعدها we."
 }
 },
 {
 "q": "\"I ___ eat spicy food.\" Which is the negative that means it is not possible?",
 "o": [
 "can",
 "can't"
 ],
 "a": 1,
 "why": {
 "en": "Can't is the negative of can.",
 "ar": "can't هي نفي can."
 }
 }
 ]
 },
 {
 "id": "cityrp",
 "type": "roleplay",
 "src": "auth",
 "title": {
 "en": "Role-play: what can you do in your city?",
 "ar": "تمثيل: تعمل إيه في مدينتك؟"
 },
 "lead": {
 "en": "Pair work: the warm-up asks what fun things you can do in your city and what you can't, and the questions answer it. Do it here in pairs, then report to the class.",
 "ar": "مبنية من الجلسة دي، لأن عرضها ما اتسحبش: الإحماء في الجلسة بيسأل تعمل إيه الحاجات الممتعة في مدينتك وإيه اللي ما تقدرش تعمله، وجمل الجلسة بترد. بتتعمل هنا في أزواج، وبعدين تتقال للفصل."
 },
 "rules": {
 "en": "English only. Use can and can't in every answer, and say where. Tick each step when you have done it, then swap roles.",
 "ar": "إنجليزي بس. استخدم can و can't في كل إجابة، وقول المكان. علّم على كل خطوة بعد ما تعملها، وبعدين اتبادلوا الأدوار."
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
 "brief": "Ask about your partner's city.",
 "tasks": [
 "Ask: What fun things can you do in your city?",
 "Ask: What can't you do there?",
 "Ask: Where can you sit at night?",
 "Ask: Can you see live music? Where?",
 "Ask: Can you go to the beach from your city? How?"
 ],
 "phrases": [
 "What can you do in your city?",
 "Can you.?",
 "Where can you.?"
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer with can and can't.",
 "tasks": [
 "Answer: You can. and you can.",
 "Answer: You can't.",
 "Answer: You can sit at.",
 "Answer: Yes, you can. / No, you can't.",
 "Answer: Yes, you can take a.",
 "Then swap roles and ask A."
 ],
 "phrases": [
 "You can go to.",
 "You can't.",
 "You can take a ferry."
 ]
 }
 ]
 },

 { id: 'places', type: 'phrases', src: 'session',
 title: { en: "Count three things you can do in each place", ar: "عد تلات حاجات تقدر تعملها في كل مكان" },
 lead: { en: "The deck\'s own exercise, with its own words. Eight places: for each one you get three things you can do there and one thing you can\'t. Read them, say them after me, then use them in the activity that follows.", ar: "تمرين الديك نفسه، وبكلمات من عنده. تمانية أماكن: كل مكان فيه تلات حاجات تقدر تعملها وحاجة واحدة ما تقدرش. اقراهم، قولهم ورايا، وبعدين استخدمهم في النشاط اللي بعديهم." },
 items: [
 { en: "the beach", ar: "الشاطئ", ex: "You can swim, sit on the sand, play with a ball, but you can\'t ski." },
 { en: "the moon", ar: "القمر", ex: "You can jump very high, see the Earth, walk slowly, but you can\'t live there." },
 { en: "a jungle", ar: "الغابة", ex: "You can see monkeys, hear birds, walk in the trees, but you can\'t see snow." },
 { en: "a museum", ar: "المتحف", ex: "You can see old things, read about history, take photos, but you can\'t swim." },
 { en: "a haunted house", ar: "بيت الأشباح", ex: "You can hear strange sounds, see dark rooms, run out fast, but you can\'t sleep well." },
 { en: "a desert", ar: "الصحراء", ex: "You can ride a camel, see sand, walk for hours, but you can\'t swim." },
 { en: "under the sea", ar: "تحت البحر", ex: "You can see fish, swim with fish, take photos, but you can\'t talk to people." },
 { en: "a castle", ar: "القلعة", ex: "You can see old walls, walk in the garden, take photos, but you can\'t sleep in it every night." }
 ] },

 { id: 'placesdo', type: 'class', src: 'session',
 title: { en: "The eight places: three you can, one you can\'t", ar: "التمانية أماكن: تلاتة تقدر وحاجة ما تقدرش" },
 lead: { en: "The deck asks the class to count three things you can do in each place and then to say what you can\'t do. Do it out loud, with your partner first and then with the whole class. The three things come out as sentences with can, and the one you can\'t as a sentence with can\'t.", ar: "الديك بيطلب من الفصل يعد تلات حاجات تقدر تعملها في كل مكان وبعدين يقول اللي ما يقدرش يعمله. اعملها بصوت عالي، مع زميلك الأول وبعدين مع الفصل كله. التلاتة بيجوا في جمل بـ can، والحاجة اللي ما تقدرش عليها في جملة بـ can\'t." },
 ask: [
 "the beach: say three things you can do there, then one thing you can\'t.",
 "the moon: say three things you can do there, then one thing you can\'t.",
 "a jungle: say three things you can do there, then one thing you can\'t.",
 "a museum: say three things you can do there, then one thing you can\'t.",
 "a haunted house: say three things you can do there, then one thing you can\'t.",
 "a desert: say three things you can do there, then one thing you can\'t.",
 "under the sea: say three things you can do there, then one thing you can\'t.",
 "a castle: say three things you can do there, then one thing you can\'t."
 ],
 tell: ["Tell the class the place where you could think of only two things.", "Which place can nobody in the class find three things for?"] },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Write the eight sentences from with can or can\'t.', ar: 'اكتب التمانية جمل من بـ can أو can\'t.' },
 { en: 'Shadowing: listen again and speak with the recording, on this page.', ar: 'التقليد الصوتي: اسمع تاني واتكلم مع التسجيل مع التسجيل ده.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Write the countries from under their continent.', ar: 'اكتب بلاد تحت كل قارة.' },
 { en: 'Write five things you can do in your city and three you can\'t.', ar: 'اكتب خمس حاجات تقدر تعملها في مدينتك وتلاتة ما تقدرش.' }
 ] }
 ] },
 { id: 'clip', type: 'clip', src: 'book',
 title: { en: 'The recording: restaurant plans', ar: 'التسجيل من النص: خطة المطعم' },
 lead: { en: 'The recording: Richard and his friend try to choose a restaurant. Play it here in the lecture; the listening stage then gives you a new conversation on the same language.', ar: 'التسجيل نفسه اللي الدرس مبني عليه: ريتشارد وصاحبه بيحاولوا يختاروا مطعم. شغّله هنا في المحاضرة، وبعدها مرحلة الاستماع بتديك محادثة جديدة على نفس اللغة.' },
 audio: 'l3s2-a4.mp3',
 lines: [
 { en: 'Do you want to go out for dinner tonight?', ar: 'عايز ناكل برة الليلة؟' },
 { en: 'So, where can we go?', ar: 'طيب نروح فين؟' },
 { en: 'Well, I can always eat Mexican food. It\'s my favorite.', ar: 'أنا دايماً أقدر آكل مكسيكي، ده المفضل عندي.' },
 { en: 'There\'s a good Italian restaurant near my gym. We can go there.', ar: 'فيه مطعم إيطالي كويس جنب الجيم، نقدر نروح.' },
 { en: 'It\'s good, but I eat there a lot. Can we try somewhere new?', ar: 'حلو، بس بياكل هناك كتير. نجرب حاجة جديدة؟' },
 { en: 'Um, I don\'t often eat Thai food. It\'s a little spicy for me.', ar: 'أنا مش باكل تايلاندي كتير، حار شوية عليّا.' },
 { en: 'Maybe we can check out some restaurants online.', ar: 'ممكن نشوف مطاعم أونلاين.' },
 { en: 'It says you can eat all you want at their new buffet.', ar: 'مكتوب تقدر تاكل اللي انت عايزه في البوفيه الجديد.' },
 { en: 'I can\'t eat Indian food. You see, I can\'t eat spicy food.', ar: 'ما أقدرش آكل هندي، أصل أنا ما أقدرش آكل حار.' },
 { en: 'Let\'s go to that new place near the movie theater. You can eat hamburgers, right?', ar: 'يلا نروح المكان الجديد جنب السينما. تقدر تاكل برجر، صح؟' }
 ] },
 { id: 'clip2', type: 'clip', src: 'audio',
 title: { en: 'The recording: can and can\'t', ar: 'التسجيل من النص: can و can\'t' },
 lead: { en: 'The recording: the eight sentences with can and can\'t, four of each. Listen for which ones are long and strong.', ar: 'تسجيل: التمانية جمل بـ can و can\'t، أربعة من كل نوع. اسمع أنهي واحدة طويلة وقوية.' },
 audio: 'l3s2-a2.mp3',
 lines: [
 { en: 'What fun things can you do in your city?', ar: 'تعمل إيه في مدينتك من حاجات ممتعة؟' },
 { en: 'What can\'t you do?', ar: 'وإيه اللي ما تقدرش تعمله؟' },
 { en: 'You can sit at outdoor cafes at night.', ar: 'تقدر تقعد في كافيهات برة بالليل.' },
 { en: 'You can\'t go to a show every night.', ar: 'ما تقدرش تروح عرض كل ليلة.' },
 { en: 'You can spend a day at the beach.', ar: 'تقدر تقضي يوم على الشاطئ.' },
 { en: 'You can\'t see live music at a club.', ar: 'ما تقدرش تسمع موسيقى حية في كلوب.' },
 { en: 'You can take a ferry to an island.', ar: 'تقدر تاخد معدية لجزيرة.' },
 { en: 'You can go up a tower.', ar: 'تقدر تطلع برج.' }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Grammar only: can and can\'t, what you can do in a country, and the difference between the country and the language.', ar: 'قواعد بس: can و can\'t، واللي تقدر تعمله في بلد، والفرق بين البلد واللغة.' },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: 'Words only: the countries, the languages they speak, and the international dishes from the recording.', ar: 'كلمات بس: البلاد واللغات اللي بيتكلموها والأكل العالمي من التسجيل.' },
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 /* the deck's own eight-place exercise, served to every student in its own draw beside the vocabulary */
 extraIds: ['p1','p2','p3','p4','p5','p6','p7','p8'],
 extraDraw: 8,
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "can",
  "q": "What fun things ___ you do in your city?",
  "o": [
   "can",
   "cans",
   "are",
   "do"
  ],
  "a": 0,
  "why": "The question asks what is possible, so it takes can: what can you do.",
  "ar": "السؤال عن اللي ممكن تعمله، فبياخد can: what can you do.",
  "w": [
   "",
   "Can never takes -s.",
   "Are would need an -ing form, and do is a plain verb.",
   "Do would already be the main verb, and the sentence has do later."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "can",
  "q": "You ___ go to the zoo on Mondays. It is closed.",
  "o": [
   "can't",
   "can",
   "don't",
   "aren't"
  ],
  "a": 0,
  "why": "A closed zoo makes it impossible, so can't.",
  "ar": "الجنة مقفولة يوم الاتنين، فمش ممكن، يعني can't.",
  "w": [
   "",
   "Can would say it is possible, and the zoo is closed.",
   "Don't needs a main verb, and go already has its own.",
   "Aren't needs an -ing form or an adjective."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "can",
  "q": "She ___ speak three languages.",
  "o": [
   "can",
   "cans",
   "can to",
   "is can"
  ],
  "a": 0,
  "why": "Can never takes -s, even with she.",
  "ar": "can مبتاخدش -s حتى مع she.",
  "w": [
   "",
   "Can never takes -s, even with he, she or it.",
   "To never comes after can.",
   "Is can puts two verbs together."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "questions",
  "q": "___ we try somewhere new?",
  "o": [
   "Can",
   "Do can",
   "Are",
   "Is"
  ],
  "a": 0,
  "why": "A question with can starts with Can.",
  "ar": "السؤال بـ can بيبدأ بـ Can.",
  "w": [
   "",
   "Do cannot be followed by can.",
   "Are would need an -ing form, and try is a plain verb.",
   "Is goes with he, she and it, not with we."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "questions",
  "q": "Where ___ we go tonight?",
  "o": [
   "can",
   "cans",
   "are go",
   "do can"
  ],
  "a": 0,
  "why": "The question word comes first, then can: where can we go.",
  "ar": "كلمة السؤال بتيجي الأول، وبعدها can: where can we go.",
  "w": [
   "",
   "Can never takes -s.",
   "Are go puts two verbs together with no -ing form.",
   "Do cannot be followed by can."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "can't",
  "q": "I ___ eat spicy food.",
  "o": [
   "can't",
   "don't can",
   "not can",
   "can't to"
  ],
  "a": 0,
  "why": "The negative of can is can't: I can't eat.",
  "ar": "نفي can هو can't: I can't eat.",
  "w": [
   "",
   "Don't cannot be followed by can.",
   "Not cannot stand before can on its own.",
   "To never comes after can't."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "plans",
  "q": "\"We can go to that new place.\" This is ___.",
  "o": [
   "a suggestion",
   "a question about the past",
   "a price",
   "a command"
  ],
  "a": 0,
  "why": "Can here offers a plan, so it is a suggestion.",
  "ar": "can هنا بتقترح خطة، فهي اقتراح.",
  "w": [
   "",
   "There is no question about the past in it.",
   "No money is mentioned.",
   "A command tells someone what to do; this offers a plan."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "sound",
  "q": "In a sentence, which word is weak and short?",
  "o": [
   "can",
   "can't",
   "both",
   "neither"
  ],
  "a": 0,
  "why": "Can is weak and short in a sentence; can't is strong and long.",
  "ar": "can بتبقى ضعيفة وقصيرة في الجملة، و can't قوية وطويلة.",
  "w": [
   "",
   "Can't is the strong, long one.",
   "Only one of the two is weak.",
   "One of them is weak, so neither is wrong."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "meaning",
  "q": "\"I'm not really in the mood for it\" means ___.",
  "o": [
   "I do not want it now",
   "I love it",
   "I cannot eat it",
   "I am not hungry"
  ],
  "a": 0,
  "why": "Not in the mood means you do not feel like it now.",
  "ar": "not in the mood معناها مش حاسس إنك عايزها دلوقتي.",
  "w": [
   "",
   "Loving it is the opposite.",
   "It says nothing about being able to eat.",
   "It is about wanting, not about hunger."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "meaning",
  "q": "\"I eat there a lot\" means ___.",
  "o": [
   "often",
   "never",
   "once a year",
   "not much"
  ],
  "a": 0,
  "why": "A lot means often.",
  "ar": "a lot معناها كتير، يعني على طول.",
  "w": [
   "",
   "Never is the opposite.",
   "Once a year is rare, not a lot.",
   "Not much is the opposite."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "can",
  "q": "Which sentence is correct?",
  "o": [
   "He can't come today.",
   "He can't to come today.",
   "He not can come today.",
   "He doesn't can come today."
  ],
  "a": 0,
  "why": "Can't is followed by the verb with nothing between them.",
  "ar": "بعد can't الفعل بييجي على طول.",
  "w": [
   "",
   "To never comes after can't.",
   "Not comes after can, not before it.",
   "Doesn't cannot be followed by can."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "can",
  "q": "Which question asks about possibility?",
  "o": [
   "Can you eat Indian food?",
   "Are you eating now?",
   "Did you eat?",
   "Is food ready?"
  ],
  "a": 0,
  "why": "Can asks what is possible for you.",
  "ar": "can بتسأل عن اللي ممكن تعمله.",
  "w": [
   "",
   "Are you eating now asks what you are doing at this moment.",
   "Did you eat asks about the past.",
   "Is food ready asks about the food, not about you."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Countries",
  "q": "Which country is in Africa?",
  "o": [
   "Egypt",
   "Italy",
   "Japan",
   "Brazil"
  ],
  "a": 0,
  "why": "Egypt is in Africa.",
  "ar": "مصر في أفريقيا.",
  "w": [
   "",
   "Italy is in Europe.",
   "Japan is in Asia.",
   "Brazil is in South America."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Countries",
  "q": "Which country is in Asia?",
  "o": [
   "South Korea",
   "Spain",
   "Kenya",
   "Canada"
  ],
  "a": 0,
  "why": "South Korea is in Asia.",
  "ar": "كوريا الجنوبية في آسيا.",
  "w": [
   "",
   "Spain is in Europe.",
   "Kenya is in Africa.",
   "Canada is in North America."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Countries",
  "q": "Which two countries are in Oceania?",
  "o": [
   "Australia and New Zealand",
   "Canada and Mexico",
   "Turkey and India",
   "Egypt and Kenya"
  ],
  "a": 0,
  "why": "Australia and New Zealand are in Oceania.",
  "ar": "أستراليا ونيوزيلندا في أوقيانوسيا.",
  "w": [
   "",
   "Canada and Mexico are in North America.",
   "Turkey is in Europe and Asia, and India is in Asia.",
   "Egypt and Kenya are in Africa."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Countries",
  "q": "Which continent is Brazil in?",
  "o": [
   "South America",
   "Europe",
   "Africa",
   "Asia"
  ],
  "a": 0,
  "why": "Brazil is in South America.",
  "ar": "البرازيل في أمريكا الجنوبية.",
  "w": [
   "",
   "Europe is on the other side of the Atlantic.",
   "Africa is across the Atlantic from Brazil.",
   "Asia is far to the east."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Food words",
  "q": "Food from Mexico is ___.",
  "o": [
   "Mexican",
   "Italy",
   "Japanese",
   "Indian"
  ],
  "a": 0,
  "why": "The country is Mexico, so the food is Mexican.",
  "ar": "البلد المكسيك، فالاكل مكسيكي: Mexican.",
  "w": [
   "",
   "Italy is a country, not the word for the food of Mexico.",
   "Japanese is the word for the food of Japan.",
   "Indian is the word for the food of India."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Food words",
  "q": "Food from Italy is ___.",
  "o": [
   "Italian",
   "Italic",
   "Italy food",
   "Italianish"
  ],
  "a": 0,
  "why": "Italian food comes from Italy.",
  "ar": "الأكل الإيطالي هو Italian food.",
  "w": [
   "",
   "Italic is about writing, not food.",
   "Italy food is not English; the word is Italian.",
   "Italianish is not a word."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Food words",
  "q": "Food from Japan is ___.",
  "o": [
   "Japanese",
   "Japan food",
   "Japany",
   "Japanish"
  ],
  "a": 0,
  "why": "Japanese food comes from Japan.",
  "ar": "الأكل الياباني هو Japanese food.",
  "w": [
   "",
   "Japan food is not English; the word is Japanese.",
   "Japany is not a word.",
   "Japanish is not a word."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Food words",
  "q": "Food from Thailand is ___.",
  "o": [
   "Thai",
   "Thailand food",
   "Thaish",
   "Thailish"
  ],
  "a": 0,
  "why": "Thai food comes from Thailand.",
  "ar": "الأكل التايلاندي هو Thai food.",
  "w": [
   "",
   "Thailand food is not English; the word is Thai.",
   "Thaish is not a word.",
   "Thailish is not a word."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Restaurants",
  "q": "A ___ is a meal where you serve yourself and take what you want.",
  "o": [
   "buffet",
   "menu",
   "bill",
   "tip"
  ],
  "a": 0,
  "why": "A meal where you serve yourself is a buffet.",
  "ar": "الأكلة اللي بتاخد منها بنفسك هي buffet.",
  "w": [
   "",
   "A menu is the list of food you choose from.",
   "A bill is the paper you pay.",
   "A tip is extra money for the waiter."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Restaurants",
  "q": "Hot food with a lot of pepper is ___.",
  "o": [
   "spicy",
   "sweet",
   "salty",
   "boring"
  ],
  "a": 0,
  "why": "Hot food with pepper is spicy.",
  "ar": "الأكل الحار بالفلفل هو spicy.",
  "w": [
   "",
   "Sweet is the taste of sugar.",
   "Salty is the taste of salt.",
   "Boring describes something with no interest."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Plans",
  "q": "\"Let's go out for dinner tonight.\" This is ___.",
  "o": [
   "an invitation",
   "a question about yesterday",
   "a price",
   "a command"
  ],
  "a": 0,
  "why": "Let's plus the verb makes an invitation.",
  "ar": "let's وبعدها الفعل بتعمل دعوة.",
  "w": [
   "",
   "There is no question about yesterday in it.",
   "No money is mentioned.",
   "A command tells someone what to do; this invites them."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Plans",
  "q": "\"Can we check out some restaurants online?\" \"Oh, good idea.\" The second person ___.",
  "o": [
   "agrees",
   "refuses",
   "asks the price",
   "changes the subject"
  ],
  "a": 0,
  "why": "Good idea shows agreement.",
  "ar": "good idea بتوري الموافقة.",
  "w": [
   "",
   "Refusing would say no.",
   "There is no question about money.",
   "Changing the subject would move to something else."
  ]
 }
]
};

/* ---------- 3. LISTENING ---------- */
/* A conversation written for the platform: a food festival, and two friends deciding what they can and
 cannot eat. The recording. */
window.LISTEN = {
 "title": {
  "en": "Listening: at the food festival",
  "ar": "الاستماع: في مهرجان الأكل"
 },
 "lead": {
  "en": "A new conversation: two friends at an international food festival, saying what they can and cannot eat.",
  "ar": "محادثة جديدة مكتوبة للجلسة دي: صاحبان في مهرجان أكل عالمي، بيقولوا ياكلوا إيه وما ياكلوش إيه. وهي مش التسجيل؛ التسجيلات في المحاضرة."
 },
 "src": {
  "en": "Written for this session, using can, can't, the countries and the food words from the lecture.",
  "ar": "مكتوبة للجلسة دي، وبتستخدم can و can't والبلاد وكلمات الأكل من المحاضرة."
 },
 "people": {
  "Nour": {
   "en": "Nour",
   "ar": "نور"
  },
  "Karim": {
   "en": "Karim",
   "ar": "كريم"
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
    "en": "Two friends, eight countries, one problem: Karim cannot eat spicy food. Listen for what he can eat and what he cannot, and for what they decide to take home.",
    "ar": "صاحبان، تمان بلاد، ومشكلة واحدة: كريم ما يقدرش ياكل حار. اسمع ياكل إيه وما ياكلش إيه، وقرروا ياخدوا إيه للبيت."
   },
   "phrase": "I can eat almost anything, but I can't eat spicy food.",
   "line": "l02",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "The two forms are not the same length: can is /kən/, can't is /kɑːnt/ and takes the stress.",
    "ar": "الشكلين مش نفس الطول: can بتبقى /kən/، و can't بتبقى /kɑːnt/ وعليها النبرة."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلمات بتتصل إزاي"
   },
   "body": {
    "en": "can is weak and short in a sentence, /kən/, and can't is long and strong, /kɑːnt/. That is the whole difference, and the t is often almost silent. Watch three more joins here: \"I can eat\" is /aɪkən iːt/, with can squeezed into one sound; \"can't eat\" keeps both words clear because the negative is important; and \"what about\" runs together as /ˈwɒtəbaʊt/.",
    "ar": "can ضعيفة وقصيرة في الجملة، و can't طويلة وقوية. وده الفرق كله، والـ t غالباً مش مسموع. وفيه تلات اتصالات: I can eat بيتقالوا كتلة واحدة، و can't eat الكلمتين واضحين لأن النفي مهم، و what about بتتصل."
   },
   "phrase": "There is a Thai stand over there, but you can't eat Thai food, can you?",
   "line": "l06",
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
    "en": "\"can't\" takes the stress, and the tag \"can you?\" rises at the end.",
    "ar": "«can't» عليها النبرة، والسؤال المذيل «can you?» بيطلع في آخره."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The countries and the food",
    "ar": "البلاد والأكل"
   },
   "body": {
    "en": "Every food in this conversation has a country, and the name of the food is often the name of the country with a different ending: Mexico, Mexican; Italy, Italian; Japan, Japanese; Thailand, Thai. Listen for the pair each time.",
    "ar": "كل أكل في المحادثة دي ليه بلد، واسم الأكل غالباً اسم البلد بنهاية مختلفة: Mexico و Mexican، Italy و Italian، Japan و Japanese، Thailand و Thai. اسمع الزوجين كل مرة."
   },
   "phrase": "Then no Indian food for you. What about Mexican?",
   "line": "l03",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "The country name carries the stress: INdian, MEXican, and the words around it are weak.",
    "ar": "اسم البلد هو اللي عليه النبرة: INdian و MEXican، والكلام حواليه ضعيف."
   }
  }
 ],
 "dlg": {
  "audio": "l3s2-listen.mp3",
  "tts": true,
  "note": {
   "en": "Nour and Karim at a food festival in Cairo. Eight countries, one problem. Eight lines.",
   "ar": "نور وكريم في مهرجان أكل في القاهرة. تمان بلاد ومشكلة واحدة. تمان سطور."
  },
  "lines": [
   {
    "id": "l01",
    "who": "Nour",
    "text": "Look at all these countries in one place. What can we try first?",
    "ar": "بص، كل البلاد دي في مكان واحد. نجرب إيه الأول؟",
    "tip": {
     "en": "can is weak; the question rises.",
     "ar": "can ضعيفة، والسؤال يرتفع."
    },
    "start": 0.35,
    "end": 4.55
   },
   {
    "id": "l02",
    "who": "Karim",
    "text": "I can eat almost anything, but I can't eat spicy food.",
    "ar": "أنا أقدر آكل أي حاجة تقريباً، بس ما أقدرش آكل حار.",
    "tip": {
     "en": "can then can't: the second one is longer.",
     "ar": "can وبعدها can't: التانية أطول."
    },
    "start": 4.9,
    "end": 8.78
   },
   {
    "id": "l03",
    "who": "Nour",
    "text": "Then no Indian food for you. What about Mexican?",
    "ar": "يبقى مفيش هندي ليك. والمكسيكي؟",
    "tip": {
     "en": "What about runs together: /ˈwɒtəbaʊt/.",
     "ar": "What about بتتصل."
    },
    "start": 9.13,
    "end": 12.89
   },
   {
    "id": "l04",
    "who": "Karim",
    "text": "Mexican is fine. I love it. Can you eat it?",
    "ar": "المكسيكي تمام، بحبه. وتقدر تاكله؟",
    "tip": {
     "en": "Can you: quick, voice up.",
     "ar": "Can you سريعة والصوت يرتفع."
    },
    "start": 13.24,
    "end": 16.24
   },
   {
    "id": "l05",
    "who": "Nour",
    "text": "Yes, I can. I can eat anything from Italy or Japan too.",
    "ar": "أيوه أقدر. وأقدر آكل أي حاجة من إيطاليا أو اليابان كمان.",
    "tip": {
     "en": "I can, I can: both weak in the middle of the sentence.",
     "ar": "I can مرتين، والاتنين ضعيفة في وسط الجملة."
    },
    "start": 16.59,
    "end": 21.91
   },
   {
    "id": "l06",
    "who": "Karim",
    "text": "There is a Thai stand over there, but you can't eat Thai food, can you?",
    "ar": "فيه ستاند تايلاندي هناك، بس ما تقدرش تاكل تايلاندي، صح؟",
    "tip": {
     "en": "can't is strong; can you at the end rises.",
     "ar": "can't قوية، و can you في الآخر ترتفع."
    },
    "start": 22.26,
    "end": 26.9
   },
   {
    "id": "l07",
    "who": "Nour",
    "text": "I can, but I don't want to. It is very spicy for me too.",
    "ar": "أقدر، بس مش عايزة. هو حار جداً عليّا أنا كمان.",
    "tip": {
     "en": "I can with a strong can: it is the whole answer.",
     "ar": "I can بـ can قوية: هي الإجابة كلها."
    },
    "start": 27.25,
    "end": 32.37
   },
   {
    "id": "l08",
    "who": "Karim",
    "text": "So let's take the Mexican food and the Italian bread, and we can eat at home.",
    "ar": "يبقى ناخد المكسيكي والعيش الإيطالي، ونقدر ناكل في البيت.",
    "tip": {
     "en": "let's take as one word; we can weak again.",
     "ar": "let's take كلمة واحدة، و we can ضعيفة تاني."
    },
    "start": 32.72,
    "end": 38.24
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "place",
   "q": {
    "en": "Where are Nour and Karim?",
    "ar": "نور وكريم فين؟"
   },
   "o": [
    "At a food festival",
    "In a supermarket",
    "At school"
   ],
   "a": 0,
   "why": {
    "en": "They are at a food festival with many countries in one place.",
    "ar": "هم في مهرجان أكل فيه بلاد كتير في مكان واحد."
   }
  },
  {
   "id": "q2",
   "item": "food",
   "q": {
    "en": "What can't Karim eat?",
    "ar": "كريم ما يقدرش ياكل إيه؟"
   },
   "o": [
    "Spicy food",
    "Mexican food",
    "Italian food"
   ],
   "a": 0,
   "why": {
    "en": "He says: I can't eat spicy food.",
    "ar": "بيقول: I can't eat spicy food."
   }
  },
  {
   "id": "q3",
   "item": "food",
   "q": {
    "en": "Which food is impossible for him because it is spicy?",
    "ar": "أنهي أكل مستحيل عليه لأنه حار؟"
   },
   "o": [
    "Indian",
    "Italian",
    "Japanese"
   ],
   "a": 0,
   "why": {
    "en": "Nour says: Then no Indian food for you.",
    "ar": "نور بتقول: يبقى مفيش هندي ليك."
   }
  },
  {
   "id": "q4",
   "item": "food",
   "q": {
    "en": "What does Nour say about Mexican food?",
    "ar": "نور بتقول إيه عن المكسيكي؟"
   },
   "o": [
    "She can eat it",
    "She can't eat it",
    "She does not know it"
   ],
   "a": 0,
   "why": {
    "en": "She answers: Yes, I can.",
    "ar": "بترد: Yes, I can."
   }
  },
  {
   "id": "q5",
   "item": "food",
   "q": {
    "en": "Which two countries' food can Nour eat?",
    "ar": "أكل أنهي بلدين نور تقدر تاكله؟"
   },
   "o": [
    "Italy and Japan",
    "India and Thailand",
    "Turkey and Mexico"
   ],
   "a": 0,
   "why": {
    "en": "She says: I can eat anything from Italy or Japan too.",
    "ar": "بتقول: I can eat anything from Italy or Japan too."
   }
  },
  {
   "id": "q6",
   "item": "food",
   "q": {
    "en": "Can Nour eat Thai food?",
    "ar": "نور تقدر تاكل تايلاندي؟"
   },
   "o": [
    "She can, but she does not want to",
    "She can't at all",
    "She loves it"
   ],
   "a": 0,
   "why": {
    "en": "She says: I can, but I don't want to. It is very spicy for me too.",
    "ar": "بتقول: I can, but I don't want to."
   }
  },
  {
   "id": "q7",
   "item": "plan",
   "q": {
    "en": "What do they decide to take home?",
    "ar": "قرروا ياخدوا إيه للبيت؟"
   },
   "o": [
    "Mexican food and Italian bread",
    "Thai food and Indian food",
    "Nothing"
   ],
   "a": 0,
   "why": {
    "en": "Karim says: let's take the Mexican food and the Italian bread.",
    "ar": "كريم بيقول: let's take the Mexican food and the Italian bread."
   }
  },
  {
   "id": "q8",
   "item": "sound",
   "q": {
    "en": "Which word is longer and stronger?",
    "ar": "أنهي كلمة أطول وأقوى؟"
   },
   "o": [
    "can't",
    "can",
    "the"
   ],
   "a": 0,
   "why": {
    "en": "can't is long and strong; can is weak.",
    "ar": "can't طويلة وقوية، و can ضعيفة."
   }
  },
  {
   "id": "q9",
   "item": "sound",
   "q": {
    "en": "How does \"what about\" sound?",
    "ar": "what about بتتقال إزاي؟"
   },
   "o": [
    "Like one word",
    "Like three words",
    "Like \"what is about\""
   ],
   "a": 0,
   "why": {
    "en": "The two words join: /ˈwɒtəbaʊt/.",
    "ar": "الكلمتين بيتصلوا."
   }
  },
  {
   "id": "q10",
   "item": "countries",
   "q": {
    "en": "Food from Thailand is called ___.",
    "ar": "أكل تايلاند اسمه إيه؟"
   },
   "o": [
    "Thai",
    "Thailand food",
    "Thaish"
   ],
   "a": 0,
   "why": {
    "en": "Thai food, from Thailand.",
    "ar": "Thai food من تايلاند."
   }
  },
 {
  "id": "p1",
  "kind": "mc",
  "ctx": "The eight places",
  "q": "What can't you do at the beach?",
  "o": [
   "swim",
   "sit on the sand",
   "play with a ball",
   "ski"
  ],
  "a": 3,
  "why": "You can swim at the beach. There is no snow, so you cannot ski there.",
  "ar": "تقدر تعوم على الشاطئ. مفيش تلج، فما تقدرش تتزحلق على التلج.",
  "w": [
   "You can swim at the beach, so this is not the thing you cannot do.",
   "You can sit on the sand at the beach, so this is not the thing you cannot do.",
   "You can play with a ball at the beach, so this is not the thing you cannot do.",
   ""
  ]
 },
 {
  "id": "p2",
  "kind": "mc",
  "ctx": "The eight places",
  "q": "What can't you do at the moon?",
  "o": [
   "jump very high",
   "see the Earth",
   "walk slowly",
   "live there"
  ],
  "a": 3,
  "why": "On the moon you can jump very high, but you cannot live there.",
  "ar": "على القمر تقدر تنط عالي جداً، بس ما تقدرش تعيش هناك.",
  "w": [
   "You can jump very high at the moon, so this is not the thing you cannot do.",
   "You can see the Earth at the moon, so this is not the thing you cannot do.",
   "You can walk slowly at the moon, so this is not the thing you cannot do.",
   ""
  ]
 },
 {
  "id": "p3",
  "kind": "mc",
  "ctx": "The eight places",
  "q": "What can't you do at a jungle?",
  "o": [
   "see monkeys",
   "hear birds",
   "walk in the trees",
   "see snow"
  ],
  "a": 3,
  "why": "In a jungle you can see monkeys and hear birds, but you cannot see snow.",
  "ar": "في الغابة تقدر تشوف قرود وتسمع عصافير، بس ما تقدرش تشوف تلج.",
  "w": [
   "You can see monkeys at a jungle, so this is not the thing you cannot do.",
   "You can hear birds at a jungle, so this is not the thing you cannot do.",
   "You can walk in the trees at a jungle, so this is not the thing you cannot do.",
   ""
  ]
 },
 {
  "id": "p4",
  "kind": "mc",
  "ctx": "The eight places",
  "q": "What can't you do at a museum?",
  "o": [
   "see old things",
   "read about history",
   "take photos",
   "swim"
  ],
  "a": 3,
  "why": "In a museum you can see old things and take photos, but you cannot swim.",
  "ar": "في المتحف تقدر تشوف حاجات قديمة وتصوّر، بس ما تقدرش تعوم.",
  "w": [
   "You can see old things at a museum, so this is not the thing you cannot do.",
   "You can read about history at a museum, so this is not the thing you cannot do.",
   "You can take photos at a museum, so this is not the thing you cannot do.",
   ""
  ]
 },
 {
  "id": "p5",
  "kind": "mc",
  "ctx": "The eight places",
  "q": "What can't you do at a haunted house?",
  "o": [
   "hear strange sounds",
   "see dark rooms",
   "run out fast",
   "sleep well"
  ],
  "a": 3,
  "why": "In a haunted house you can hear strange sounds, but you cannot sleep well.",
  "ar": "في بيت الأشباح تقدر تسمع أصوات غريبة، بس ما تقدرش تنام كويس.",
  "w": [
   "You can hear strange sounds at a haunted house, so this is not the thing you cannot do.",
   "You can see dark rooms at a haunted house, so this is not the thing you cannot do.",
   "You can run out fast at a haunted house, so this is not the thing you cannot do.",
   ""
  ]
 },
 {
  "id": "p6",
  "kind": "mc",
  "ctx": "The eight places",
  "q": "What can't you do at a desert?",
  "o": [
   "ride a camel",
   "see sand",
   "walk for hours",
   "swim"
  ],
  "a": 3,
  "why": "In a desert you can ride a camel and see sand, but you cannot swim.",
  "ar": "في الصحراء تقدر تركب جمل وتشوف رمل، بس ما تقدرش تعوم.",
  "w": [
   "You can ride a camel at a desert, so this is not the thing you cannot do.",
   "You can see sand at a desert, so this is not the thing you cannot do.",
   "You can walk for hours at a desert, so this is not the thing you cannot do.",
   ""
  ]
 },
 {
  "id": "p7",
  "kind": "mc",
  "ctx": "The eight places",
  "q": "What can't you do at under the sea?",
  "o": [
   "see fish",
   "swim with fish",
   "take photos",
   "talk to people"
  ],
  "a": 3,
  "why": "Under the sea you can swim with fish and take photos, but you cannot talk to people.",
  "ar": "تحت البحر تقدر تعوم مع السمك وتصوّر، بس ما تقدرش تتكلم مع الناس.",
  "w": [
   "You can see fish at under the sea, so this is not the thing you cannot do.",
   "You can swim with fish at under the sea, so this is not the thing you cannot do.",
   "You can take photos at under the sea, so this is not the thing you cannot do.",
   ""
  ]
 },
 {
  "id": "p8",
  "kind": "mc",
  "ctx": "The eight places",
  "q": "What can't you do at a castle?",
  "o": [
   "see old walls",
   "walk in the garden",
   "take photos",
   "sleep in it every night"
  ],
  "a": 3,
  "why": "In a castle you can see old walls and walk in the garden, but you cannot sleep in it every night.",
  "ar": "في القلعة تقدر تشوف حيطان قديمة وتمشي في الجنينة، بس ما تقدرش تنام فيها كل ليلة.",
  "w": [
   "You can see old walls at a castle, so this is not the thing you cannot do.",
   "You can walk in the garden at a castle, so this is not the thing you cannot do.",
   "You can take photos at a castle, so this is not the thing you cannot do.",
   ""
  ]
 }
 ]
};

/* ---------- 4. READING (the coursebook's unit: the recording's own words, src 'book') ---------- */
window.READING = {
 src: 'book',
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
/* Every line is a sentence from the recording, in the order it is spoken. */
window.SHADOW = {
 minTakes: 1,
 audio: 'l3s2-listen.mp3',
 lines: [
 {"id":"s01","slow":"l3s2-s01-slow.wav","who":"Nour","text":"Look at all these countries in one place. What can we try first?","ar":"بص، كل البلاد دي في مكان واحد. نجرب إيه الأول؟","tip":{"en":"can is weak; the question rises.","ar":"can ضعيفة، والسؤال يرتفع."},"start":0.35,"end":4.55},
 {"id":"s02","slow":"l3s2-s02-slow.wav","who":"Karim","text":"I can eat almost anything, but I can't eat spicy food.","ar":"أنا أقدر آكل أي حاجة تقريباً، بس ما أقدرش آكل حار.","tip":{"en":"can then can't: the second one is longer.","ar":"can وبعدها can't: التانية أطول."},"start":4.9,"end":8.78},
 {"id":"s03","slow":"l3s2-s03-slow.wav","who":"Nour","text":"Then no Indian food for you. What about Mexican?","ar":"يبقى مفيش هندي ليك. والمكسيكي؟","tip":{"en":"What about runs together: /ˈwɒtəbaʊt/.","ar":"What about بتتصل."},"start":9.13,"end":12.89},
 {"id":"s04","slow":"l3s2-s04-slow.wav","who":"Karim","text":"Mexican is fine. I love it. Can you eat it?","ar":"المكسيكي تمام، بحبه. وتقدر تاكله؟","tip":{"en":"Can you: quick, voice up.","ar":"Can you سريعة والصوت يرتفع."},"start":13.24,"end":16.24},
 {"id":"s05","slow":"l3s2-s05-slow.wav","who":"Nour","text":"Yes, I can. I can eat anything from Italy or Japan too.","ar":"أيوه أقدر. وأقدر آكل أي حاجة من إيطاليا أو اليابان كمان.","tip":{"en":"I can, I can: both weak in the middle of the sentence.","ar":"I can مرتين، والاتنين ضعيفة في وسط الجملة."},"start":16.59,"end":21.91},
 {"id":"s06","slow":"l3s2-s06-slow.wav","who":"Karim","text":"There is a Thai stand over there, but you can't eat Thai food, can you?","ar":"فيه ستاند تايلاندي هناك، بس ما تقدرش تاكل تايلاندي، صح؟","tip":{"en":"can't is strong; can you at the end rises.","ar":"can't قوية، و can you في الآخر ترتفع."},"start":22.26,"end":26.9},
 {"id":"s07","slow":"l3s2-s07-slow.wav","who":"Nour","text":"I can, but I don't want to. It is very spicy for me too.","ar":"أقدر، بس مش عايزة. هو حار جداً عليّا أنا كمان.","tip":{"en":"I can with a strong can: it is the whole answer.","ar":"I can بـ can قوية: هي الإجابة كلها."},"start":27.25,"end":32.37},
 {"id":"s08","slow":"l3s2-s08-slow.wav","who":"Karim","text":"So let's take the Mexican food and the Italian bread, and we can eat at home.","ar":"يبقى ناخد المكسيكي والعيش الإيطالي، ونقدر ناكل في البيت.","tip":{"en":"let's take as one word; we can weak again.","ar":"let's take كلمة واحدة، و we can ضعيفة تاني."},"start":32.72,"end":38.24}
 ],
 src: { en: 'Lines from the recording you heard in Listening, in the order they are spoken. This session has no pause between some turns, so the model for each line is the device voice until the line has its own time in the file; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في الاستماع، بالترتيب. التسجيل مفيهوش وقفة بين بعض الأدوار، فالموديل بصوت الجهاز لحد ما يكون للسطر وقته في التسجيل؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 3 ---------- */
/* Session 3 is already live: what language is it from, with a kind of and kind of like. This preparation
 is written from that session's own material, so the two fit together. */
window.PREP = {
 "next": 3,
 "vocab": [
  {
   "en": "a snack",
   "ar": "سناك، أكلة خفيفة",
   "pct": 100,
   "ex": "Kimbap is a kind of snack.",
   "src": "next"
  },
  {
   "en": "a dessert",
   "ar": "حلو",
   "pct": 90,
   "ex": "A crêpe is a kind of dessert.",
   "src": "next"
  },
  {
   "en": "a soup",
   "ar": "شوربة",
   "pct": 80,
   "ex": "Gazpacho is a kind of soup.",
   "src": "next"
  },
  {
   "en": "a drink",
   "ar": "مشروب",
   "pct": 70,
   "ex": "Lassi is a kind of drink.",
   "src": "next"
  },
  {
   "en": "bread",
   "ar": "عيش",
   "pct": 60,
   "ex": "A tortilla is a kind of bread.",
   "src": "next"
  },
  {
   "en": "a sandwich",
   "ar": "ساندوتش",
   "pct": 50,
   "ex": "Hamburger is a kind of sandwich.",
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
   "q": "Which word means \"سناك، أكلة خفيفة\"?",
   "o": [
    "a dessert",
    "a drink",
    "a soup",
    "a snack"
   ],
   "a": 3,
   "why": {
    "en": "a snack means سناك، أكلة خفيفة.",
    "ar": "a snack معناها سناك، أكلة خفيفة."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"حلو\"?",
   "o": [
    "a soup",
    "a dessert",
    "a snack",
    "a drink"
   ],
   "a": 1,
   "why": {
    "en": "a dessert means حلو.",
    "ar": "a dessert معناها حلو."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"شوربة\"?",
   "o": [
    "a drink",
    "a soup",
    "a snack",
    "a dessert"
   ],
   "a": 1,
   "why": {
    "en": "a soup means شوربة.",
    "ar": "a soup معناها شوربة."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"مشروب\"?",
   "o": [
    "a soup",
    "a dessert",
    "a drink",
    "a snack"
   ],
   "a": 2,
   "why": {
    "en": "a drink means مشروب.",
    "ar": "a drink معناها مشروب."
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
   "who": "Rana",
   "text": "Is there a soup today?",
   "ar": "في شوربة النهاردة؟",
   "audio": "prep-l3s2-s01.mp3"
  },
  {
   "who": "Omar",
   "text": "Yes, and bread with a sandwich.",
   "ar": "أيوه، وعيش مع ساندويتش.",
   "audio": "prep-l3s2-s02.mp3"
  },
  {
   "who": "Rana",
   "text": "I want a snack, not a dessert.",
   "ar": "عايزة سناك مش حلو.",
   "audio": "prep-l3s2-s03.mp3"
  },
  {
   "who": "Omar",
   "text": "Take a drink too.",
   "ar": "خد مشروب كمان.",
   "audio": "prep-l3s2-s04.mp3"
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
   "en": "2 people speak: Rana and Omar.",
   "ar": "2 أشخاص بيتكلموا: Rana و Omar."
  }
 },
 "marks": [
  "a snack",
  "a dessert",
  "a soup",
  "a drink",
  "bread",
  "a sandwich"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Rana",
    "Omar",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Rana speaks first.",
    "ar": "Rana هو أول من يتكلم."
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
    "en": "Two people speak: Rana and Omar.",
    "ar": "شخصان يتكلمان: Rana وOmar."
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
  "file": "l3s2-prep-v2.mp4",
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
    "en": "L3S1, L2S7",
    "ar": "جلسات فاتت"
   },
   "items": [
    {
     "id": "l3s1-l2s7-g1",
     "q": "I ___ wear a suit to work. It is the rule.",
     "o": [
      "have to",
      "has to",
      "having to",
      "am have to"
     ],
     "a": 0,
     "why": {
      "en": "I takes have to: I have to wear a suit.",
      "ar": "I تأخذ have to: I have to wear a suit."
     }
    },
    {
     "id": "l3s1-l2s7-g2",
     "q": "She ___ wear a uniform at her school.",
     "o": [
      "has to",
      "have to",
      "haves to",
      "is have to"
     ],
     "a": 0,
     "why": {
      "en": "She takes has to.",
      "ar": "she تأخذ has to."
     }
    },
    {
     "id": "l3s1-l2s7-g3",
     "q": "We ___ wear a uniform. We are lucky.",
     "o": [
      "do not have to",
      "does not have to",
      "are not have to",
      "not have to"
     ],
     "a": 0,
     "why": {
      "en": "The negative of have to is do not have to, or do not hafta in fast speech.",
      "ar": "نفي have to هو do not have to، أو do not hafta في الكلام السريع."
     }
    },
    {
     "id": "l2s7-g1",
     "q": "I ___ wear a suit to work. It is the rule.",
     "o": [
      "have to",
      "has to",
      "having to",
      "am have to"
     ],
     "a": 0,
     "why": {
      "en": "I takes have to: I have to wear a suit.",
      "ar": "I تأخذ have to: I have to wear a suit."
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "L2S6, L2S5",
    "ar": "جلسات أقدم"
   },
   "items": [
    {
     "id": "l2s6-g1",
     "q": "Look! She ___ TV.",
     "o": [
      "is watching",
      "watches",
      "watching",
      "is watch"
     ],
     "a": 0,
     "why": {
      "en": "Something happening now: she is watching.",
      "ar": "شيء يحدث الآن: she is watching."
     }
    },
    {
     "id": "l2s6-g2",
     "q": "What ___ you doing now?",
     "o": [
      "are",
      "do",
      "is",
      "be"
     ],
     "a": 0,
     "why": {
      "en": "You takes are: What are you doing now?",
      "ar": "you تأخذ are: What are you doing now?"
     }
    },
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
    }
   ]
  },
  "d6": {
   "from": {
    "en": "L2S4, L2S3",
    "ar": "مستويات أقدم"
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
  }
 }
};
