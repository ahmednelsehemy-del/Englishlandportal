/* EB1, Session 4. The content file for one session, fetched when a student opens it.
 Its own session from the EB1 folder: personal information (phone number, email address, ID),
 numbers, and the gym conversation, plus EB1-PreSession4.
 Arabic does more of the work than in Level 2: every instruction, every meaning and every
 pronunciation help is in Arabic first.
 src: "session" = taken from the EB1 Session 4 session
 "auth" = written for this session, in the same shape */
window.SESSION_KEY = 'eb1s4';
window.SESSION_LEVEL = 1;
window.SESSION_N = 4;
window.COURSE = 'EB1';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep', 'story'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'how', type: 'how', src: 'auth',
 title: { en: 'How this session works', ar: 'كيف تعمل هذه الجلسة' },
 facts: [
 { k: { en: 'Your level', ar: 'مستواك' }, v: { en: 'A1, the first step', ar: 'A1، أول خطوة' } },
 { k: { en: 'This session', ar: 'هذه الجلسة' }, v: { en: 'Your personal information: name, phone number, email address', ar: 'بياناتك: الاسم، ورقم التليفون، والإيميل' } },
 { k: { en: 'The words', ar: 'الكلمات' }, v: { en: 'Phone number, email address, breakfast, lunch, cheese, chicken', ar: 'رقم التليفون، الإيميل، الفطار، الغدا، جبنة، فراخ' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Do every part in order. Say every English sentence out loud.', ar: 'أنجز كل جزء بالترتيب. قُل كل جملة إنجليزية بصوت عالٍ.' } },
 { k: { en: 'The order', ar: 'الترتيب' }, v: { en: 'Lecture, grammar, words, listening, reading, writing, speaking, shadowing, preparation, then the story', ar: 'الشرح، ثم القواعد، ثم الكلمات، ثم الاستماع، ثم القراءة، ثم الكتابة، ثم التحدث، ثم التقليد، ثم التحضير، ثم القصة' } }
 ],
 rulesTitle: { en: 'Three things to remember', ar: 'ثلاثة أشياء تذكّرها' },
 rules: [
 { en: 'You do not need to understand every word. Understand the sentence.', ar: 'لست مضطراً لفهم كل كلمة. افهم الجملة.' },
 { en: 'Every answer shows the reason after you choose, in Arabic.', ar: 'كل إجابة تُظهر السبب بعد اختيارك، بالعربية.' },
 { en: 'Nothing here is timed. Take the time you need.', ar: 'لا شيء هنا محدد بوقت. خُذ وقتك.' }
 ] },

 { id: 'numbers', type: 'clip', src: 'session',
 title: { en: 'Listen: numbers and email addresses', ar: 'استمع: الأرقام والإيميلات' },
 lead: { en: 'The recording. Three people give a passport number, an ID number, a phone number and an email address.', ar: 'التسجيل، تمرين B. ثلاثة أشخاص يعطون رقم باسبور، ورقم هوية، ورقم تليفون، وإيميل.' },
 audio: 'eb1s4-ex1b.mp3',
 lines: [
 { en: 'My passport number is 649-321-508.', ar: 'رقم الباسبور بتاعي 649-321-508.' },
 { en: 'My ID number is 259-62-1883.', ar: 'رقم الهوية بتاعي 259-62-1883.' },
 { en: 'My cell phone number is 216-555-7708.', ar: 'رقم الموبايل بتاعي 216-555-7708.' },
 { en: 'My email address is dsmith6@cup.org.', ar: 'إيميلي هو dsmith6@cup.org.' },
 { en: '216-555-7708 is said: two-one-six, five-five-five, seven-seven-oh-eight.', ar: 'الرقم بيتقال: تو-وَن-سِكس، فايف-فايف-فايف، سِفِن-سِفِن-زيرو-إيت.' },
 { en: 'dsmith6@cup.org is said: d-smith-six-at-c-u-p-dot-org.', ar: 'الإيميل بيتقال: دي-سميث-سِكس-آت-سي-يو-بي-دوت-أورج.' }
 ] },

 { id: 'personal', type: 'phrases', src: 'session',
 title: { en: 'The questions about you', ar: 'الأسئلة عنك' },
 lead: { en: 'Five questions. Tap each one to hear it, then answer it about yourself.', ar: 'خمسة أسئلة المس كل واحد لتسمعه، ثم جاوب عليه عن نفسك.' },
 items: [
 { en: 'What\'s your name?', ar: 'اسمك إيه؟' },
 { en: 'What\'s your last name?', ar: 'اسم عائلتك إيه؟' },
 { en: 'What\'s your phone number?', ar: 'رقم تليفونك إيه؟' },
 { en: 'What\'s your email address?', ar: 'إيميلك إيه؟' },
 { en: 'What\'s your ID number?', ar: 'رقم هويتك إيه؟' },
 { en: 'It\'s …', ar: 'هو … (للرد على رقم أو إيميل)' }
 ] },

 { id: 'gym', type: 'clip', src: 'session',
 title: { en: 'Listen: at the gym', ar: 'استمع: في الجيم' },
 lead: { en: 'The recording. Victor Lopez wants a day pass, and the receptionist writes down his name, phone number and email address.', ar: 'التسجيل، تمرين 2A. فيكتور لوبيز عايز تذكرة يوم، والموظفة تكتب اسمه ورقمه وإيمه.' },
 audio: 'eb1s4-gym.mp3',
 lines: [
 { en: 'Hi! Are you a member?', ar: 'أهلاً! أنت عضو؟' },
 { en: 'No, I\'m just here for the day.', ar: 'لا، أنا هنا النهاردة بس.' },
 { en: 'OK. So, what\'s your name, please?', ar: 'حسناً. اسمك إيه من فضلك؟' },
 { en: 'Victor Lopez.', ar: 'فيكتور لوبيز.' },
 { en: 'And what\'s your phone number?', ar: 'ورقم تليفونك؟' },
 { en: 'It\'s 646-555-3048.', ar: 'هو 646-555-3048.' },
 { en: 'And your email address?', ar: 'وإيميلك؟' },
 { en: 'Um … it\'s vlopez6@cup.org.', ar: 'امم … هو vlopez6@cup.org.' },
 { en: 'OK. So it\'s $10 for today. Here\'s your pass.', ar: 'حسناً. يبقى عشرة دولار لليوم. اتفضل التذكرة.' },
 { en: 'Thanks.', ar: 'شكراً.' }
 ] },

 { id: 'form', type: 'grammar', src: 'session',
 title: { en: 'Grammar: It\'s, and the be verb', ar: 'القواعد: It\'s وفعل be' },
 lead: { en: 'A phone number and an email address take It\'s. Then the be verb with I, you, we. Read each pair out loud twice.', ar: 'رقم التليفون والإيميل بنرد عليهم بـ It\'s. وبعدين فعل be مع I وyou وwe. اقرأ كل زوج بصوت عالٍ مرتين.' },
 rows: [
 { q: 'What\'s your phone number?', a: 'It\'s 646-555-3048.' },
 { q: 'What\'s your email address?', a: 'It\'s vlopez6@cup.org.' },
 { q: 'Are you a member?', a: 'No, I\'m not.' },
 { q: 'Are you here for an English class?', a: 'Yes, I am.' },
 { q: 'Are we in the same class?', a: 'No, we aren\'t.' }
 ],
 rules: [
 { en: 'What\'s = What is. The answer starts with It\'s = It is.', ar: 'What\'s معناها What is. والجواب يبدأ بـ It\'s يعني It is.' },
 { en: 'I am, I\'m not, Am I? — you and we take are.', ar: 'I am و I\'m not والسؤال Am I؟ — وyou وwe يأخذان are.' },
 { en: 'In a negative short answer we use the contraction: No, I\'m not. No, we aren\'t.', ar: 'في الإجابة القصيرة المنفية نستخدم الاختصار: No, I\'m not. و No, we aren\'t.' },
 { en: 'In a phone number we say each digit on its own, and 0 is "oh".', ar: 'في رقم التليفون نقول كل رقم لوحده، والصفر بنقوله "oh".' }
 ] },

 { id: 'match', type: 'phrases', src: 'session',
 title: { en: 'How are you doing?', ar: 'How are you doing؟' },
 lead: { en: 'Five answers to learn by heart.', ar: 'من درس D في الجلسة. خمس إجابات تتحفظ.' },
 items: [
 { en: 'How are you doing?', ar: 'إيه أخبارك؟' },
 { en: 'Pretty good.', ar: 'كويس جداً.' },
 { en: 'How about you?', ar: 'وأنت إيه أخبارك؟' },
 { en: 'Concert', ar: 'حفلة موسيقية' },
 { en: 'Vacation', ar: 'إجازة' },
 { en: 'On business', ar: 'في شغل (سفر عمل)' }
 ] },

 { id: 'game', type: 'phrases', src: 'session',
 title: { en: 'The questions game', ar: 'لعبة الأسئلة' },
 lead: { en: 'Eight questions team game. Ask one, answer it, then pass the question on.', ar: 'تمانية أسئلة من لعبة الفرق في الجلسة. اسأل واحداً، أجب، ثم مرّر السؤال.' },
 items: [
 { en: 'Tell me about your family.', ar: 'احكي لي عن عيلتك.' },
 { en: 'What\'s your favorite food?', ar: 'أكلتك المفضلة إيه؟' },
 { en: 'Who is your best friend?', ar: 'مين أعز صاحب ليك؟' },
 { en: 'What\'s your favorite country?', ar: 'بلدك المفضلة إيه؟' },
 { en: 'What do you have for breakfast?', ar: 'بتفطر إيه؟' },
 { en: 'What do you have for lunch?', ar: 'بتتغدّى إيه؟' },
 { en: 'Do you have any pets?', ar: 'عندك حيوانات أليفة؟' },
 { en: 'Who is your favorite family member?', ar: 'مين أحب حد في عيلتك؟' }
 ] },

 {
 "id": "matchgame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: the matching exercise",
 "ar": "لعبة: تمرين التوصيل من الجلسة"
 },
 "lead": {
 "en": "The Match! exercise on. Five of its own pairs, and you choose the meaning of each one.",
 "ar": "تمرين التوصيل Match! من في الجلسة، بيتلعب هنا. خمس أزواج من التمرين نفسه، وانت تختار معنى كل واحد."
 },
 "rules": {
 "en": "Choose the meaning for each phrase, then check. One point for each right answer.",
 "ar": "اختار معنى كل عبارة، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "In the exercise, \"Concert\" means.",
 "o": [
 "a party with music",
 "a holiday",
 "very good",
 "how are you?"
 ],
 "a": 0,
 "why": {
 "en": "This session matches concert with a party with music.",
 "ar": "الجلسة بيوصّل concert بـ a party with music."
 }
 },
 {
 "q": "\"Pretty good\" means.",
 "o": [
 "a party with music",
 "very good",
 "a holiday",
 "and you?"
 ],
 "a": 1,
 "why": {
 "en": "This session matches pretty good with very good.",
 "ar": "الجلسة بيوصّل pretty good بـ very good."
 }
 },
 {
 "q": "\"How about you?\" means.",
 "o": [
 "a holiday",
 "very good",
 "and you?",
 "a party with music"
 ],
 "a": 2,
 "why": {
 "en": "How about you? is and you?",
 "ar": "How about you? معناها and you?."
 }
 },
 {
 "q": "\"Vacation\" means.",
 "o": [
 "a party with music",
 "and you?",
 "very good",
 "a holiday"
 ],
 "a": 3,
 "why": {
 "en": "Vacation is a holiday.",
 "ar": "vacation معناها holiday."
 }
 },
 {
 "q": "\"How are you doing?\" means.",
 "o": [
 "How are you?",
 "And you?",
 "Very good",
 "Goodbye"
 ],
 "a": 0,
 "why": {
 "en": "How are you doing? is another way to say how are you?",
 "ar": "How are you doing? طريقة تانية لقول how are you?."
 }
 }
 ]
 },
 {
 "id": "boxesrp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: the questions game",
 "ar": "تمثيل: لعبة الأسئلة"
 },
 "lead": {
 "en": "This session opens with a team game: answer the questions to get points. Done here, one of you asks and keeps the points, the other answers, then swap. The questions are all here.",
 "ar": "الجلسة بيفتح بلعبة فرق: جاوب الأسئلة وخد نقاط. بتتعمل هنا: واحد يسأل ويحسب النقاط، والتاني يجاوب، وبعدين اتبادلوا. الأسئلة من قائمة الجلسة نفسها."
 },
 "rules": {
 "en": "English only. A full sentence is a point; one word is not. Tick each question you have asked or answered, then swap roles.",
 "ar": "إنجليزي بس. الجملة الكاملة بنقطة، والكلمة الواحدة لأ. علّم على كل سؤال سألته أو جاوبته، وبعدين اتبادلوا الأدوار."
 },
 "done": {
 "en": "Both roles done",
 "ar": "الدورين خلصوا"
 },
 "hint": {
 "en": "Tick each question as you do it",
 "ar": "علّم على كل سؤال بعد ما تعمله"
 },
 "roles": [
 {
 "role": "A: you ask",
 "brief": "Ask the questions, one at a time.",
 "tasks": [
 "Ask: What's your name?",
 "Ask: Where are you from?",
 "Ask: Tell me about your family.",
 "Ask: What's your favourite food?",
 "Ask: Who is your best friend?",
 "Ask: What's your favourite country?",
 "Ask: What do you have for breakfast?",
 "Ask: Do you have any pets?"
 ],
 "phrases": [
 "What's your name?",
 "Tell me about your family.",
 "What's your favourite country?"
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer every question in a full sentence.",
 "tasks": [
 "Answer: My name is.",
 "Answer: I am from.",
 "Answer: My family is.",
 "Answer: My favourite food is.",
 "Answer: My best friend is.",
 "Answer: My favourite country is.",
 "Answer: I have. for breakfast.",
 "Answer: Yes, I have a. / No, I don't have any pets.",
 "Then swap roles and take the questions."
 ],
 "phrases": [
 "My name is.",
 "I am from.",
 "My favourite food is."
 ]
 }
 ]
 },

 { id: 'today', type: 'how', src: 'auth',
 title: { en: 'What you will do today', ar: 'ما ستفعله اليوم' },
 facts: [
 { k: { en: 'First', ar: 'أولاً' }, v: { en: 'Read the numbers, the questions about you, the gym conversation and the form.', ar: 'اقرأ الأرقام، والأسئلة عنك، ومحادثة الجيم، والاستمارة.' } },
 { k: { en: 'Then', ar: 'ثم' }, v: { en: 'Eight grammar questions and eight word questions, with the reason after each answer.', ar: 'تمانية أسئلة قواعد وتمانية أسئلة كلمات، مع السبب بعد كل إجابة.' } },
 { k: { en: 'After that', ar: 'بعد ذلك' }, v: { en: 'A new conversation at a clinic desk, then a short text about a phone number.', ar: 'محادثة جديدة عند مكتب عيادة، ثم نص قصير عن رقم تليفون.' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Five sentences of writing, five spoken answers, eight shadowing lines, the preparation, then the story.', ar: 'خمس جمل كتابة، وخمس إجابات منطوقة، وتمانية أسطر تقليد، ثم التحضير، ثم القصة.' } }
 ],
 rulesTitle: { en: 'Before you start', ar: 'قبل أن تبدأ' },
 rules: [
 { en: 'Read the Arabic first, then the English.', ar: 'اقرأ العربية أولاً، ثم الإنجليزية.' },
 { en: 'If an answer is wrong, read the reason, then try the next one.', ar: 'إذا كانت الإجابة خطأ، اقرأ السبب، ثم تابع.' },
 { en: 'The story is the last part. It waits for you.', ar: 'القصة هي الجزء الأخير. إنها تنتظرك.' }
 ] }
];

/* ---------- 2. PRACTICE ---------- */
window.PRACTICE = {
 pass: 0.7,
 draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 vIntro: { en: 'Word questions', ar: 'أسئلة الكلمات' },
 gBody: { en: 'Every question here tests grammar only: am, are and the contractions, It\'s for a number or an email, and the order of the words in a question. One short line each. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس القواعد فقط: am وare والاختصارات، و It\'s للرقم والإيميل، وترتيب الكلمات في السؤال. كل سؤال سطر قصير، وتظهر الإجابات والأسباب بعد الإرسال.' },
 vBody: { en: 'Every question here tests words only: the personal information words, the meals, and the answers from lesson D. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس الكلمات فقط: كلمات البيانات الشخصية، والوجبات، وإجابات درس D. تظهر الإجابات والأسباب بعد الإرسال.' },
 items: [
 { id: 'g1', kind: 'mc', ctx: { en: 'A phone number', ar: 'رقم تليفون' }, q: 'What\'s your phone number? — ______ 646-555-3048.', o: ['It\'s', 'I\'m', 'You\'re', 'Are'], a: 0,
 why: { en: 'A number is a thing, so the answer starts with It\'s.', ar: 'الرقم شيء، فالجواب يبدأ بـ It\'s.' } },
 { id: 'g2', kind: 'mc', ctx: { en: 'An email address', ar: 'إيميل' }, q: 'What\'s your email address? — ______ vlopez6@cup.org.', o: ['It\'s', 'I\'m', 'We\'re', 'Am'], a: 0,
 why: { en: 'An email address also takes It\'s.', ar: 'الإيميل كذلك يأخذ It\'s.' } },
 { id: 'g3', kind: 'mc', ctx: { en: 'At the gym', ar: 'في الجيم' }, q: 'Are you a member? — No, I ______.', o: ['\'m not', 'aren\'t', 'isn\'t', 'not am'], a: 0,
 why: { en: 'I am not = I\'m not.', ar: 'I am not = I\'m not.' } },
 { id: 'g4', kind: 'mc', ctx: { en: 'Two students', ar: 'طالبان' }, q: 'We ______ in the same class.', o: ['aren\'t', 'am not', 'isn\'t', 'not are'], a: 0,
 why: { en: 'we are not = we aren\'t.', ar: 'we are not = we aren\'t.' } },
 { id: 'g5', kind: 'mc', ctx: { en: 'A question', ar: 'سؤال' }, q: '______ you here for an English class?', o: ['Are', 'Am', 'Is', 'Do'], a: 0,
 why: { en: 'you takes are, and the verb comes first in a question.', ar: 'you تأخذ are، والفعل يأتي أولاً في السؤال.' } },
 { id: 'g6', kind: 'mc', ctx: { en: 'Yourself', ar: 'نفسك' }, q: 'I ______ from Egypt.', o: ['am', 'is', 'are', 'be'], a: 0,
 why: { en: 'I takes am.', ar: 'I تأخذ am.' } },
 { id: 'g7', kind: 'mc', ctx: { en: 'On the phone', ar: 'في التليفون' }, q: 'In a phone number, the digit 0 is said ______.', o: ['oh', 'zero only', 'nothing', 'none'], a: 0,
 why: { en: 'In a phone number 0 is "oh": seven-seven-oh-eight.', ar: 'في رقم التليفون الصفر بنقوله "oh": seven-seven-oh-eight.' } },
 { id: 'g8', kind: 'mc', ctx: { en: 'A short answer', ar: 'إجابة قصيرة' }, q: 'Is it $10 for today? — Yes, ______.', o: ['it is', 'I am', 'you are', 'we are'], a: 0,
 why: { en: 'The short answer repeats the subject and the verb: Yes, it is.', ar: 'الإجابة القصيرة تعيد الفاعل والفعل: Yes, it is.' } },

 { id: 'v1', kind: 'mc', ctx: { en: 'On a form', ar: 'في استمارة' }, q: 'What is your ______ number?', o: ['phone', 'email', 'school', 'name'], a: 0,
 why: { en: 'The fixed question is What is your phone number?', ar: 'السؤال الثابت هو What is your phone number؟' } },
 { id: 'v2', kind: 'mc', ctx: { en: 'On a form', ar: 'في استمارة' }, q: 'What is your ______ address?', o: ['email', 'phone', 'room', 'class'], a: 0,
 why: { en: 'The fixed question is What is your email address?', ar: 'السؤال الثابت هو What is your email address؟' } },
 { id: 'v3', kind: 'mc', ctx: { en: 'In the morning', ar: 'في الصباح' }, q: 'I have bread and ______ for breakfast.', o: ['cheese', 'rice', 'chicken', 'bus'], a: 0,
 why: { en: 'The pre-session sentence is bread and cheese for breakfast.', ar: 'جملة ما قبل الجلسة: bread and cheese for breakfast.' } },
 { id: 'v4', kind: 'mc', ctx: { en: 'In the afternoon', ar: 'بعد الظهر' }, q: 'I have rice and ______ for lunch.', o: ['chicken', 'cheese', 'bread', 'coffee'], a: 0,
 why: { en: 'The pre-session sentence is rice and chicken for lunch.', ar: 'جملة ما قبل الجلسة: rice and chicken for lunch.' } },
 { id: 'v5', kind: 'mc', ctx: { en: 'Going to school', ar: 'الذهاب للمدرسة' }, q: 'I go to school ______ bus.', o: ['by', 'in', 'on', 'with'], a: 0,
 why: { en: 'by bus, by car, by train — by for transport.', ar: 'by bus و by car و by train — بنستخدم by مع المواصلات.' } },
 { id: 'v6', kind: 'mc', ctx: { en: 'From lesson D', ar: 'من درس D' }, q: 'How are you doing? — ______', o: ['Pretty good.', 'Concert.', 'Vacation.', 'On business.'], a: 0,
 why: { en: 'How are you doing? is answered with Pretty good.', ar: 'How are you doing؟ يُجاب عنها بـ Pretty good.' } },
 { id: 'v7', kind: 'mc', ctx: { en: 'From the gym', ar: 'من الجيم' }, q: 'A person who pays to use the gym every month is a ______.', o: ['member', 'pass', 'day', 'receptionist'], a: 0,
 why: { en: 'The receptionist asks "Are you a member?"', ar: 'الموظفة تسأل "Are you a member؟"' } },
 { id: 'v8', kind: 'mc', ctx: { en: 'On the form', ar: 'في الاستمارة' }, q: 'A number on your passport is your ______ number.', o: ['passport', 'phone', 'email', 'ID'], a: 0,
 why: { en: 'The passport number is on the passport; the ID number is on the ID card.', ar: 'رقم الباسبور على الباسبور، ورقم الهوية على الكارت.' } }
 ]
};

/* ---------- 3. LISTENING: a new conversation ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: at the clinic desk",
  "ar": "الاستماع: عند مكتب العيادة"
 },
 "sub": {
  "en": "A new conversation, then five questions.",
  "ar": "محادثة جديدة، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "A man books an appointment at a clinic and gives his name, his phone number and his email. It is not the conversation from the lecture: new people, new place, the same English.",
  "ar": "راجل يحجز ميعاد في عيادة ويعطي اسمه ورقم تليفونه وإيمه. هذه ليست محادثة الشرح: أشخاص جدد ومكان جديد، ونفس الإنجليزية."
 },
 "src": {
  "en": "Written for this session, using the personal-information questions from the lecture.",
  "ar": "مكتوبة لهذه الجلسة، وتستخدم أسئلة البيانات الشخصية من الشرح."
 },
 "pass": 0.6,
 "people": {
  "Salma": {
   "en": "Salma",
   "ar": "سلمى"
  },
  "Tarek": {
   "en": "Tarek",
   "ar": "طارق"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "Listen for three things: the day of the appointment, the phone number, and the email address.",
    "ar": "استمع لتلاتة أشياء: يوم الميعاد، ورقم التليفون، والإيميل."
   },
   "phrase": "Good afternoon. Can I have your name, please?",
   "line": "l1",
   "careful": {
    "label": {
     "en": "One line, slowly",
     "ar": "سطر واحد، ببطء"
    }
   },
   "natural": {
    "label": {
     "en": "The whole conversation",
     "ar": "المحادثة كلها"
    }
   },
   "where": {
    "en": "\"Can I\" runs together as /kənaɪ/ with a weak can, and the voice falls at the end of the request.",
    "ar": "«Can I» بتتقال /kənaɪ/ و can ضعيفة، والصوت بينزل في آخر الطلب."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "eb1s4-talk.mp3",
  "note": {
   "en": "Play it twice before the questions.",
   "ar": "شغّلها مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "start": 0,
    "end": 3.48,
    "who": "Salma",
    "text": "Good afternoon. Can I have your name, please?",
    "ar": "مساء الخير. اسمك إيه من فضلك؟",
    "tip": {
     "en": "Good afternoon flat, then the question rises on please.",
     "ar": "Good afternoon بلا نبر، ثم يرتفع السؤال على please."
    }
   },
   {
    "id": "l2",
    "start": 3.73,
    "end": 7.09,
    "who": "Tarek",
    "text": "Yes. My name is Tarek Fouad.",
    "ar": "أيوه. اسمي طارق فؤاد.",
    "tip": {
     "en": "The two names as one block.",
     "ar": "الاسمين ككتلة واحدة."
    }
   },
   {
    "id": "l3",
    "start": 7.34,
    "end": 12.02,
    "who": "Salma",
    "text": "Thank you, Mr. Fouad. What's your phone number?",
    "ar": "شكراً يا مستر فؤاد. رقم تليفونك إيه؟",
    "tip": {
     "en": "Rise on number.",
     "ar": "ارفع صوتك على number."
    }
   },
   {
    "id": "l4",
    "start": 12.27,
    "end": 19.75,
    "who": "Tarek",
    "text": "It's 0100-555-2231.",
    "ar": "هو 0100-555-2231.",
    "tip": {
     "en": "Say the digits in small groups, with a stop between them.",
     "ar": "قُل الأرقام في مجموعات صغيرة، مع وقفة بينها."
    }
   },
   {
    "id": "l5",
    "start": 20,
    "end": 22.72,
    "who": "Salma",
    "text": "And your email address?",
    "ar": "وإيميلك؟",
    "tip": {
     "en": "Short question, rising at the end.",
     "ar": "سؤال قصير يرتفع في النهاية."
    }
   },
   {
    "id": "l6",
    "start": 22.97,
    "end": 28.69,
    "who": "Tarek",
    "text": "It's tarek.fouad@mail.com.",
    "ar": "هو tarek.fouad@mail.com.",
    "tip": {
     "en": "Slowly: tarek dot fouad at mail dot com.",
     "ar": "ببطء: طارق دوت فؤاد آت ميل دوت كوم."
    }
   },
   {
    "id": "l7",
    "start": 28.94,
    "end": 34.26,
    "who": "Salma",
    "text": "Thank you. Your appointment is on Tuesday at four.",
    "ar": "شكراً. ميعادك يوم التلات الساعة أربعة.",
    "tip": {
     "en": "Stress TUESDAY and FOUR.",
     "ar": "شدّد على TUESDAY و FOUR."
    }
   },
   {
    "id": "l8",
    "start": 34.51,
    "end": 38.11,
    "who": "Tarek",
    "text": "Tuesday at four. Thank you very much!",
    "ar": "التلات الساعة أربعة. شكراً جزيلاً!",
    "tip": {
     "en": "Repeat the day and the time, then fall on thank you.",
     "ar": "أعد اليوم والوقت، ثم أنزل على thank you."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "where",
   "q": {
    "en": "Where are they?",
    "ar": "أين هما؟"
   },
   "o": [
    "At the clinic desk",
    "At the gym",
    "At the library desk",
    "At school"
   ],
   "a": 0,
   "why": {
    "en": "The situation: a clinic, and a man booking an appointment.",
    "ar": "الموقف: عيادة، وراجل يحجز ميعاد."
   }
  },
  {
   "id": "q2",
   "item": "name",
   "q": {
    "en": "What is the man's name?",
    "ar": "ما اسم الرجل؟"
   },
   "o": [
    "Tarek Fouad",
    "Victor Lopez",
    "Tarek Fahmy",
    "Fouad Tarek"
   ],
   "a": 0,
   "why": {
    "en": "He says \"My name is Tarek Fouad.\"",
    "ar": "يقول \"My name is Tarek Fouad.\""
   }
  },
  {
   "id": "q3",
   "item": "phone",
   "q": {
    "en": "What is his phone number?",
    "ar": "ما رقم تليفونه؟"
   },
   "o": [
    "0100-555-2231",
    "0100-555-2312",
    "646-555-3048",
    "0100-555-3221"
   ],
   "a": 0,
   "why": {
    "en": "He says \"It's 0100-555-2231.\"",
    "ar": "يقول \"It's 0100-555-2231.\""
   }
  },
  {
   "id": "q4",
   "item": "when",
   "q": {
    "en": "When is the appointment?",
    "ar": "متى الميعاد؟"
   },
   "o": [
    "Tuesday at four",
    "Tuesday at five",
    "Thursday at four",
    "Monday at four"
   ],
   "a": 0,
   "why": {
    "en": "Salma says \"Your appointment is on Tuesday at four.\"",
    "ar": "سلمى تقول \"Your appointment is on Tuesday at four.\""
   }
  },
  {
   "id": "q5",
   "item": "email",
   "q": {
    "en": "What is his email address?",
    "ar": "ما إيميله؟"
   },
   "o": [
    "tarek.fouad@mail.com",
    "tarekfouad@mail.com",
    "tarek.fouad@cup.org",
    "fouad.tarek@mail.com"
   ],
   "a": 0,
   "why": {
    "en": "He says \"It's tarek.fouad@mail.com.\"",
    "ar": "يقول \"It's tarek.fouad@mail.com.\""
   }
  }
 ]
};

/* ---------- 4. READING: a third situation ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'The number on the card', ar: 'الرقم على الكارت' },
 text: [
 'Hana is at the library. She wants a library card.',
 'The man says, What is your name? Hana says, My name is Hana Kamal.',
 'He says, What is your phone number? Hana says, It is 0111-222-3344.',
 'He says, And your email address? Hana says, It is hana.kamal@mail.com.',
 'The man writes the number on the card. Then he says, I am sorry. This number has ten digits. I need eleven.',
 'Hana looks at her phone and says, Oh! It is 0111-222-3344 and 5 at the end.',
 'The man writes it again and gives her the card. Hana says, Thank you. See you tomorrow.'
 ],
 textAr: [
 'هنا في المكتبة. عايزة كارت عضوية.',
 'الراجل يقول: اسمك إيه؟ هنا تقول: اسمي هنا كمال.',
 'يقول: رقم تليفونك إيه؟ هنا تقول: هو 0111-222-3344.',
 'يقول: وإيميلك؟ هنا تقول: هو hana.kamal@mail.com.',
 'الراجل يكتب الرقم على الكارت. ثم يقول: آسف. الرقم ده عشرة أرقام. أنا محتاج حداشر.',
 'هنا تبص في تليفونها وتقول: آه! هو 0111-222-3344 وخمسة في الآخر.',
 'الراجل يكتبه تاني ويديها الكارت. هنا تقول: شكراً. أشوفك بكرة.'
 ],
 qs: [
 { id: 'r1', q: 'Where is Hana?', qAr: 'أين هنا؟', o: ['At the library', 'At the clinic', 'At the gym', 'At school'], a: 0,
 why: { en: 'The text says "Hana is at the library."', ar: 'النص يقول إن هنا في المكتبة.' } },
 { id: 'r2', q: 'What does Hana want?', qAr: 'ماذا تريد هنا؟', o: ['A library card', 'A day pass', 'A book', 'A new phone'], a: 0,
 why: { en: 'The text says "She wants a library card."', ar: 'النص يقول إنها عايزة كارت عضوية.' } },
 { id: 'r3', q: 'What is wrong with the number the first time?', qAr: 'ما المشكلة في الرقم أول مرة؟', o: ['It has ten digits, not eleven', 'It is the wrong number', 'It is too long', 'It has no zero'], a: 0,
 why: { en: 'The man says "This number has ten digits. I need eleven."', ar: 'الراجل يقول إن الرقم عشرة أرقام وهو محتاج حداشر.' } },
 { id: 'r4', q: 'What is the last digit of the number?', qAr: 'ما آخر رقم في الرقم؟', o: ['5', '4', '1', '0'], a: 0,
 why: { en: 'Hana says "and 5 at the end."', ar: 'هنا تقول إن في الآخر خمسة.' } },
 { id: 'r5', q: 'What does Hana say at the end?', qAr: 'ماذا تقول هنا في النهاية؟', o: ['See you tomorrow', 'Good night', 'Nice to meet you', 'I am late'], a: 0,
 why: { en: 'The text says "See you tomorrow."', ar: 'النص يقول "See you tomorrow."' } }
 ],
 personal: { minWords: 10, en: 'Write two sentences with your phone number and your email address.', ar: 'اكتب جملتين برقم تليفونك وإيميلك.' },
 personalHint: { en: 'Your teacher will read this.', ar: 'معلمك سيقرأ هذا.' }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 5, minWords: 25, needPhrases: 2,
 prompt: { en: 'Write five sentences about yourself: your name, your phone number, your breakfast, and how you go to school.', ar: 'اكتب خمس جمل عن نفسك: اسمك، ورقم تليفونك، وفطارك، وإزاي بتروح المدرسة.' },
 help: [
 { en: 'Start with your name, then your phone number.', ar: 'ابدأ باسمك، ثم رقم تليفونك.' },
 { en: 'Say what you have for breakfast and for lunch.', ar: 'قُل بتفطر إيه وبتتغدّى إيه.' },
 { en: 'Finish with how you go to school.', ar: 'اختم بإزاي بتروح المدرسة.' }
 ],
 starters: ['My name is …', 'My phone number is …', 'I have … for breakfast.', 'I have … for lunch.', 'I go to school by …'],
 phrases: ['my name is', 'my phone number is', 'for breakfast', 'for lunch', 'i go to school', 'by bus'],
 modelAr: [
 'اسمي عمر علي.',
 'رقم تليفوني 0100-123-4567.',
 'بفطر عيش وجبنة.',
 'بتغدّى رز وفراخ.',
 'بروح المدرسة بالأوتوبيس.'
 ],
 model: [
 'My name is Omar Ali.',
 'My phone number is 0100-123-4567.',
 'I have bread and cheese for breakfast.',
 'I have rice and chicken for lunch.',
 'I go to school by bus.'
 ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 15, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'Say your full name and your phone number.', qAr: 'قُل اسمك الكامل ورقم تليفونك.', use: ['My name is …', 'My phone number is …'], model: 'My name is Omar Ali. My phone number is 0100-123-4567.', modelAr: 'اسمي عمر علي. رقم تليفوني 0100-123-4567.' },
 { id: 's2', q: 'Say your email address slowly, part by part.', qAr: 'قُل إيميلك ببطء، جزء جزء.', use: ['My email address is …'], model: 'My email address is omar.ali at mail dot com.', modelAr: 'إيميلي هو omar.ali آت ميل دوت كوم.' },
 { id: 's3', q: 'What do you have for breakfast and for lunch?', qAr: 'بتفطر إيه وبتتغدّى إيه؟', use: ['I have … for breakfast.', 'I have … for lunch.'], model: 'I have bread and cheese for breakfast. I have rice and chicken for lunch.', modelAr: 'بفطر عيش وجبنة. بتغدّى رز وفراخ.' },
 { id: 's4', q: 'How do you go to school or to work?', qAr: 'بتروح المدرسة أو الشغل إزاي؟', use: ['I go to school by …'], model: 'I go to school by bus. My father goes to work by car.', modelAr: 'بروح المدرسة بالأوتوبيس. وأبويا بيروح الشغل بالعربية.' },
 { id: 's5', q: 'You are at a gym. Ask the receptionist two questions.', qAr: 'أنت في جيم. اسأل الموظفة سؤالين.', use: ['How much is a day pass?', 'Are you open today?'], model: 'Hello. How much is a day pass, please? Are you open on Friday?', modelAr: 'أهلاً. تذكرة اليوم بكام من فضلك؟ وانتم فاتحين يوم الجمعة؟' }
 ],
 tips: [
 { en: 'Say the English first, slowly. Arabic is only for thinking.', ar: 'قل الإنجليزية أولاً وببطء. العربية للتفكير فقط.', modelAr: 'ابدأ بالاسم، ثم الرقم، ثم الجملة التي تحتاجها.' },
 { en: 'In a number, leave a small stop after every group of digits.', ar: 'في الرقم، سيب وقفة صغيرة بعد كل مجموعة أرقام.' },
 { en: 'If you stop, start again with your name. Keep going.', ar: 'إذا توقفت، ابدأ من اسمك مرة أخرى. واصل.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'eb1s4-talk.mp3',
 lines: [
 { id: 'l01', slow: 'eb1s4-l01-slow.wav', start: 0, end: 1.28, who: 'Salma', text: 'Good afternoon.', ar: 'مساء الخير.',
 tip: { en: 'Flat and warm; the stress is on NOON.', ar: 'بلا نبر وبدفء، والنبر على NOON.' } },
 { id: 'l02', slow: 'eb1s4-l02-slow.wav', start: 1.75, end: 3.48, who: 'Salma', text: 'Can I have your name, please?', ar: 'اسمك إيه من فضلك؟',
 tip: { en: 'The voice rises at the end.', ar: 'الصوت يرتفع في النهاية.' } },
 { id: 'l03', slow: 'eb1s4-l03-slow.wav', start: 4.7, end: 7, who: 'Tarek', text: 'My name is Tarek Fouad.', ar: 'اسمي طارق فؤاد.',
 tip: { en: 'One block, no pause between the two names.', ar: 'كتلة واحدة، بلا توقف بين الاسمين.' } },
 { id: 'l04', slow: 'eb1s4-l04-slow.wav', start: 10.15, end: 12.02, who: 'Salma', text: 'What\'s your phone number?', ar: 'رقم تليفونك إيه؟',
 tip: { en: 'Rise on number.', ar: 'ارفع صوتك على number.' } },
 { id: 'l05', slow: 'eb1s4-l05-slow.wav', start: 12.27, end: 19.75, who: 'Tarek', text: 'It\'s 0100-555-2231.', ar: 'هو 0100-555-2231.',
 tip: { en: 'Digits in small groups.', ar: 'الأرقام في مجموعات صغيرة.' } },
 { id: 'l06', slow: 'eb1s4-l06-slow.wav', start: 20, end: 22.72, who: 'Salma', text: 'And your email address?', ar: 'وإيميلك؟',
 tip: { en: 'Short, rising at the end.', ar: 'قصير ويرتفع في النهاية.' } },
 { id: 'l07', slow: 'eb1s4-l07-slow.wav', start: 22.97, end: 28.69, who: 'Tarek', text: 'It\'s tarek.fouad@mail.com.', ar: 'هو tarek.fouad@mail.com.',
 tip: { en: 'Slowly, with a stop at dot and at.', ar: 'ببطء، مع وقفة عند dot و at.' } },
 { id: 'l08', slow: 'eb1s4-l08-slow.wav', start: 30.5, end: 34.26, who: 'Salma', text: 'Your appointment is on Tuesday at four.', ar: 'ميعادك يوم التلات الساعة أربعة.',
 tip: { en: 'Stress TUESDAY and FOUR.', ar: 'شدّد على TUESDAY و FOUR.' } }
 ],
 src: { en: 'The same new conversation you heard in Listening: Salma and Tarek at the clinic desk.', ar: 'نفس المحادثة الجديدة التي سمعتها في الاستماع: سلمى وطارق عند مكتب العيادة.' }
};

/* ---------- 8. PREPARATION FOR SESSION 5 ---------- */
window.PREP = {
 "next": 5,
 "title": {
  "en": "Words to memorise before the next session",
  "ar": "كلمات تحفظها قبل الجلسة الجاية"
 },
 "lead": {
  "en": "Six words from the pre-session page, and the seven sentences that use them. Say each one out loud three times.",
  "ar": "ست كلمات من جزء التحضير، والسبع جمل اللي تستخدمها. قُل كل واحدة بصوت عالٍ تلات مرات."
 },
 "vocab": [
  {
   "en": "What's your phone number?",
   "ar": "رقم تليفونك إيه؟",
   "pct": 100,
   "ex": "",
   "src": "next"
  },
  {
   "en": "What's your email address?",
   "ar": "إيميلك إيه؟",
   "pct": 90,
   "ex": "",
   "src": "next"
  },
  {
   "en": "What's your teacher's name?",
   "ar": "اسم مدرّسك إيه؟",
   "pct": 80,
   "ex": "",
   "src": "next"
  },
  {
   "en": "What's your middle initial?",
   "ar": "أول حرف من اسمك الأوسط إيه؟",
   "pct": 70,
   "ex": "",
   "src": "next"
  },
  {
   "en": "Are you a member of the club?",
   "ar": "أنت عضو في النادي؟",
   "pct": 60,
   "ex": "",
   "src": "next"
  },
  {
   "en": "Are you an English student?",
   "ar": "أنت طالب إنجليزي؟",
   "pct": 50,
   "ex": "",
   "src": "next"
  }
 ],
 "video": {
  "title": {
   "en": "Before the next session",
   "ar": "قبل الجلسة القادمة"
  },
  "file": "eb1s4-prep-v2.mp4",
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
 },
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Sam",
    "Hoda",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Sam speaks first.",
    "ar": "Sam هو أول من يتكلم."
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
    "en": "Two people speak: Sam and Hoda.",
    "ar": "شخصان يتكلمان: Sam وHoda."
   }
  }
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "pass": 0.7,
 "quiz": [
  {
   "id": "q1",
   "q": "Which word means \"رقم تليفونك إيه؟\"?",
   "o": [
    "What's your email address?",
    "What's your middle initial?",
    "What's your teacher's name?",
    "What's your phone number?"
   ],
   "a": 3,
   "why": {
    "en": "What's your phone number? means رقم تليفونك إيه؟.",
    "ar": "What's your phone number? معناها رقم تليفونك إيه؟."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"إيميلك إيه؟\"?",
   "o": [
    "What's your teacher's name?",
    "What's your email address?",
    "What's your phone number?",
    "What's your middle initial?"
   ],
   "a": 1,
   "why": {
    "en": "What's your email address? means إيميلك إيه؟.",
    "ar": "What's your email address? معناها إيميلك إيه؟."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"اسم مدرّسك إيه؟\"?",
   "o": [
    "What's your middle initial?",
    "What's your teacher's name?",
    "What's your phone number?",
    "What's your email address?"
   ],
   "a": 1,
   "why": {
    "en": "What's your teacher's name? means اسم مدرّسك إيه؟.",
    "ar": "What's your teacher's name? معناها اسم مدرّسك إيه؟."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"أول حرف من اسمك الأوسط إيه؟\"?",
   "o": [
    "What's your teacher's name?",
    "What's your email address?",
    "What's your middle initial?",
    "What's your phone number?"
   ],
   "a": 2,
   "why": {
    "en": "What's your middle initial? means أول حرف من اسمك الأوسط إيه؟.",
    "ar": "What's your middle initial? معناها أول حرف من اسمك الأوسط إيه؟."
   }
  }
 ],
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "marks": [
  "What's your phone number?",
  "What's your email address?",
  "What's your teacher's name?",
  "What's your middle initial?",
  "Are you a member of the club?",
  "Are you an English student?"
 ],
 "dialogue": [
  {
   "who": "Sam",
   "text": "Are you a member of the club?",
   "ar": "إنت عضو في النادي؟",
   "audio": "prep-eb1s4-s01.mp3"
  },
  {
   "who": "Hoda",
   "text": "Yes, I am. My middle initial is M.",
   "ar": "أيوه. الحرف الأول من اسمي الأوسط M.",
   "audio": "prep-eb1s4-s02.mp3"
  },
  {
   "who": "Sam",
   "text": "What's your teacher's name?",
   "ar": "اسم مدرسك إيه؟",
   "audio": "prep-eb1s4-s03.mp3"
  },
  {
   "who": "Hoda",
   "text": "Mr Kamal. I am an English student here.",
   "ar": "أستاذ كمال. أنا طالبة إنجليزي هنا.",
   "audio": "prep-eb1s4-s04.mp3"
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
   "en": "2 people speak: Sam and Hoda.",
   "ar": "2 أشخاص بيتكلموا: Sam و Hoda."
  }
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true
};

/* ---------- 9. THE STORY, PART FOUR ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 {
 id: 'p4', session: 4, file: 'story-p4.mp4', poster: 'story-p4.jpg',
 line: { en: 'The uncle\'s house', ar: 'بيت العم' },
 qs: [
 { id: 'p4q1', q: 'What does Mansour\'s uncle look like?', o: ['Very old, thin and sad', 'Young and strong', 'Tall and happy', 'Rich and clean'], a: 0,
 why: { en: 'The story says "Mansour\'s uncle is very old" and "He looks thin and sad."', ar: 'القصة تقول إن عمه عجوز جداً وإنه يبدو نحيفاً وحزيناً.' } },
 { id: 'p4q2', q: 'What does the uncle say he cannot do these days?', o: ['Remember anything', 'Walk', 'See', 'Speak'], a: 0,
 why: { en: 'He says "I can\'t remember anything these days."', ar: 'يقول "I can\'t remember anything these days."' } },
 { id: 'p4q3', q: 'What does Mansour make for his uncle?', o: ['Some tea', 'Some bread', 'Some rice', 'Some coffee'], a: 0,
 why: { en: 'The story says "Mansour makes some tea, and his uncle smiles."', ar: 'القصة تقول إن منصور يعمل شاي وعمه يبتسم.' } },
 { id: 'p4q4', q: 'What does Mansour ask his uncle for?', o: ['Some work', 'Five hundred coins', 'A house', 'Some hay'], a: 0,
 why: { en: 'He says "Can you give me some work?"', ar: 'يقول "Can you give me some work؟"' } },
 { id: 'p4q5', q: 'What does the uncle not know?', o: ['Where his money is', 'Who Mansour is', 'What day it is', 'Where the donkey is'], a: 0,
 why: { en: 'The uncle says "I don\'t know where my money is. I can\'t remember."', ar: 'العم يقول إنه لا يعرف أين فلوسه وإنه لا يتذكر.' } }
 ]
 }
 ]
};

/* Spaced retrieval: old language, new situations, three distances. */
window.RETRIEVAL = {
 "title": {
  "en": "Spaced retrieval",
  "ar": "الاسترجاع المتباعد"
 },
 "intro": {
  "en": "Language from earlier sessions, in situations it has never been in. Answer from memory first: the reasons come after you answer.",
  "ar": "لغة من جلسات سابقة في مواقف عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد الإجابة."
 },
 "pools": {
  "d1": {
   "from": {
    "en": "the last session",
    "ar": "الجلسة اللي فاتت"
   },
   "items": [
    {
     "id": "d1a",
     "type": "gap",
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
     "id": "d1b",
     "type": "choose",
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
     "id": "d1c",
     "type": "correct",
     "q": "Which question is written correctly at the counter?",
     "o": [
      "What your email address?",
      "What is your email address?",
      "What are your email address?",
      "Who your email address?"
     ],
     "a": 1,
     "why": {
      "en": "The question needs \"is\" before \"your email address\".",
      "ar": "السؤال محتاج \"is\" قبل \"your email address\"."
     }
    },
    {
     "id": "d1d",
     "type": "gap",
     "q": "\"Are you a customer here?\"  \"Yes, I ___.\"",
     "o": [
      "am",
      "is",
      "are",
      "be"
     ],
     "a": 0,
     "why": {
      "en": "The answer to \"Are you...?\" is \"Yes, I am.\"",
      "ar": "الرد على \"Are you...?\" هو \"Yes, I am.\""
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "three sessions back",
    "ar": "تلات جلسات لورا"
   },
   "items": [
    {
     "id": "d3a",
     "type": "gap",
     "q": "On the balcony: \"___ is your sister today?\"  \"She is much better, thank you.\"",
     "o": [
      "How",
      "What",
      "Who",
      "Where"
     ],
     "a": 0,
     "why": {
      "en": "\"How is she?\" asks about someone's state, and the answer describes it.",
      "ar": "\"How is she?\" بتسأل عن الحال، والرد بيوصفه."
     }
    },
    {
     "id": "d3b",
     "type": "choose",
     "q": "Aya meets the new neighbour. \"Hello. ___ name is Aya.\"",
     "o": [
      "My",
      "I",
      "Me",
      "Mine"
     ],
     "a": 0,
     "why": {
      "en": "Before a name you need \"My\", not \"I\".",
      "ar": "قبل الاسم بتحتاج \"My\" مش \"I\"."
     }
    },
    {
     "id": "d3c",
     "type": "correct",
     "q": "Which line closes the short chat on the balcony?",
     "o": [
      "How are you today?",
      "Catch you later.",
      "What is your number?",
      "This is my sister."
     ],
     "a": 1,
     "why": {
      "en": "\"Catch you later\" is how you take your leave.",
      "ar": "\"Catch you later\" طريقة تمشي بيها."
     }
    },
    {
     "id": "d3d",
     "type": "gap",
     "q": "Fady counts the chairs on the balcony: six and three are ___.",
     "o": [
      "eight",
      "nine",
      "ten",
      "seven"
     ],
     "a": 1,
     "why": {
      "en": "Six and three make nine.",
      "ar": "ستة وتلاتة يساووا تسعة."
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "the start of this level",
    "ar": "أول المستوى"
   },
   "items": [
    {
     "id": "d6a",
     "type": "match",
     "q": "At the bus station, which word belongs with \"goodbye\"?",
     "o": [
      "Hello",
      "See you",
      "Thank you",
      "Please"
     ],
     "a": 1,
     "why": {
      "en": "\"See you\" belongs to the same family as \"goodbye\".",
      "ar": "\"See you\" من نفس عيلة \"goodbye\"."
     }
    },
    {
     "id": "d6b",
     "type": "gap",
     "q": "The driver hands over the ticket. \"Here you are.\"  \"___ you.\"",
     "o": [
      "Thank",
      "Please",
      "Sorry",
      "Hello"
     ],
     "a": 0,
     "why": {
      "en": "\"Thank you\" is the answer when someone hands you something.",
      "ar": "\"Thank you\" هي الرد لما حد يناوله حاجة."
     }
    }
   ]
  }
 },
 "reading": {
  "from": {
   "en": "the last session and three sessions back",
   "ar": "الجلسة اللي فاتت وتلات جلسات لورا"
  },
  "text": [
   "Bassem works at a bicycle shop near the river. A girl comes in with a flat tyre and gives her first name, Aya, and her mobile number. He writes both on a small card and puts it on the handlebar.",
   "While he works, her brother waits outside and counts the bicycles in the window: eight blue ones and two red ones. When the tyre is fixed, Bassem says \"Here you are\", and Aya answers \"Thank you. See you on Saturday.\""
  ],
  "qs": [
   {
    "q": "What does Bassem write on the card?",
    "o": [
     "Her address and her age",
     "Her first name and her mobile number",
     "Her teacher's name",
     "The price of a new bicycle"
    ],
    "a": 1,
    "why": {
     "en": "The passage says he writes her first name and her mobile number.",
     "ar": "النص بيقول إنه بيكتب اسمها الأول ورقم موبايلها."
    }
   },
   {
    "q": "How many bicycles are in the window?",
    "o": [
     "Two",
     "Eight",
     "Ten",
     "Six"
    ],
    "a": 2,
    "why": {
     "en": "Eight blue ones and two red ones make ten.",
     "ar": "تمانية زرقا واتنين حمرا يساووا عشرة."
    }
   },
   {
    "q": "When will Aya come back?",
    "o": [
     "On Saturday",
     "Tomorrow morning",
     "Next month",
     "She will not come back"
    ],
    "a": 0,
    "why": {
     "en": "She says \"See you on Saturday.\"",
     "ar": "هي بتقول \"See you on Saturday.\""
    }
   }
  ]
 },
 "sourceLine": {
  "en": "the last session and earlier sessions of this level",
  "ar": "الجلسة اللي فاتت وجلسات أقدم من نفس المستوى"
 }
};
