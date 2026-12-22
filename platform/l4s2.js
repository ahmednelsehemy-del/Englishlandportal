/* Level 4, Session 2. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l4s2';
window.SESSION_LEVEL = 4;
window.SESSION_N = 2;
/* English Land, Level 4, Session 2.: Making friends,: starting a conversation, and the
 small talk of.
 src: "session" = from Session2-lvl4.file, "session-t" = transcribed from a picture,
 "audio" = from the recordings, "auth" = written for this session. */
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
 n: 2,
 title: { en: 'Starting a conversation', ar: 'إزاي تبدأ كلام' },
 unit: { en: 'Making friends — starting a conversation', ar: 'الوحدة 1: تكوين صداقات — الدرس C: بداية الكلام' }
 },
 sessions: [
 { n: 1, title: { en: 'Making friends: getting to know you', ar: 'نتعرف على بعض' }, src: 'session' },
 { n: 2, title: { en: 'Starting a conversation', ar: 'إزاي تبدأ كلام' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: homework check', ar: 'التحضير: تصحيح الواجب' },
 lead: { en: 'This session starts by checking the homework from Session 1, and the words on the page are the ones you needed: college, job, major, movies, only child, parents, TV. Answer each one about yourself, then tell the class one thing you found out about your partner.', ar: 'الجلسة بيبدأ بتصحيح واجب الجلسة 1، والكلمات اللي في المهمة هي اللي احتجتها: college و job و major و movies و only child و parents و TV. جاوب كل واحدة عن نفسك، وبعدين قول للفصل حاجة عرفتها عن زميلك.' },
 ask: ['Where do you study, and what is your major?', 'Do you have a job? What do you do?', 'Do you have brothers and sisters, or are you an only child?', 'Where do your parents live?', 'What do you watch on TV, or do you watch movies?'],
 tell: ['Tell the class one new thing you found out about your partner.', 'Which of these questions was the most interesting to answer?'] },

 { id: 'pics1', type: 'pics', src: 'session-t',
 title: { en: 'You and me: be, with contractions', ar: 'إنت وأنا: be مع الاختصارات' },
 lead: { en: 'The page. Koji and Isabel meet before class and the conversation is all be: I am, you are, they are, it is. In speech almost every one of them becomes a contraction: I\'m, you\'re, they\'re, it\'s, isn\'t, aren\'t.', ar: ' كوجي وإيزابيل بيتقابلوا قبل الكلاس والمحادثة كلها be: I am و you are و they are و it is. وفي الكلام تقريباً كلهم بيبقوا اختصارات: I\'m و you\'re و they\'re و it\'s و isn\'t و aren\'t.' },
 figs: [
 { img: 'img-l4s2-youandme.png',
 cap: { en: 'Complete the conversation with the verb be, using contractions where possible. Type each answer in the box, then press Check. The answers appear only after you have tried.', ar: 'كمل المحادثة بفعل be، وبالاختصارات لو ينفع. اكتب كل إجابة في الخانة، وبعدها اضغط تحقق. الإجابات بتظهر بعد ما تحاول بس.' },
 items: [
   {"q": "Koji: Hi. ___ Koji.", "a": ["I'm"], "ex": true},
   {"q": "Isabel: Hi. I ___ Isabel.", "a": ["'m", "am"]},
   {"q": "Where ___ you from, Koji?", "a": ["are"]},
   {"q": "Koji: I ___ from Japan. How about you?", "a": ["'m", "am"]},
   {"q": "Isabel: I ___ from Mexico.", "a": ["'m", "am"]},
   {"q": "Koji: Oh, my friends Manuel and Rosa ___ from Mexico, too.", "a": ["are"]},
   {"q": "Isabel: Really? ___ they here now?", "a": ["Are"]},
   {"q": "Koji: No, they ___ not.", "a": ["are", "aren't"]},
   {"q": "Uh, I guess they ___ late.", "a": ["are"]},
   {"q": "Isabel: ___ the teacher here?", "a": ["Is"]},
   {"q": "Koji: Yes, she ___.", "a": ["is"]},
   {"q": "She ___ over there.", "a": ["'s", "is"]},
   {"q": "Isabel: She looks nice. What ___ her name?", "a": ["'s", "is"]},
   {"q": "Koji: I think it ___ Ms. Barnes.", "a": ["'s", "is"]}
 ] }
 ],
 },

 { id: 'pics2', type: 'pics', src: 'session-t',
 title: { en: 'About you: six questions to unscramble', ar: 'عنك: ست أسئلة رتبها' },
 lead: { en: 'The other page. Six questions with their words in the wrong order, and one is done: name / What\'s / first / your becomes What\'s your first name? Put the other five in order, then answer every question about yourself.', ar: 'النص التانية ست أسئلة كلماتها مبعوترة، وواحدة معمولة: name / What\'s / first / your تبقى What\'s your first name؟ رتّب الخمسة التانية، وبعدين جاوب كل سؤال عن نفسك.' },
 figs: [
 { img: 'img-l4s2-aboutyou.png',
 cap: { en: 'Unscramble each question, type it in the box, then press Check. The first one is the example. When the six are right, answer each question out loud about yourself.', ar: 'رتّب كل سؤال، اكتبه في الخانة، وبعدها اضغط تحقق. الأول مثال. لما الستة يبقوا صح، جاوب كل سؤال بصوت عالي عن نفسك.' },
 items: [
   {"q": "name / What's / first / your ?", "a": ["What's your first name?", "What is your first name?", "Whats your first name?"], "ex": true},
   {"q": "full-time / a / Do / have / you / job ?", "a": ["Do you have a full-time job?", "Do you have a full time job?"]},
   {"q": "live / best friend / Does / your / nearby ?", "a": ["Does your best friend live nearby?"]},
   {"q": "weekends / What / do / on / you / do ?", "a": ["What do you do on weekends?", "What do you do at weekends?"]},
   {"q": "does / your neighbor / What / for a living / do ?", "a": ["What does your neighbor do for a living?", "What does your neighbour do for a living?"]},
   {"q": "live / Do / alone / you ?", "a": ["Do you live alone?"]}
 ] }
 ],
 },

 { id: 'clip1', type: 'clip', src: 'audio',
 title: { en: 'The recording: Eve and Chris', ar: 'التسجيل: إيف وكريس' },
 lead: { en: 'The recording. Eve and Chris are in a queue with other people and neither of them knows the other. Listen to how they start: the weather, the crowd, then a question about the music, and then names.', ar: 'التسجيل نفسه، الدرس C. إيف وكريس واقفين في طابور مع ناس تانيين وكل واحد ما يعرفش التاني. اسمع بدأوا إزاي: الجو، والزحمة، وبعدها سؤال عن الموسيقى، وبعدها الأسماء.' },
 audio: 'l4s2-a1.mp3',
 lines: [
 { en: 'Ooh, it\'s cold tonight.', ar: 'الليلة برد.' },
 { en: 'Yeah, it is. But actually, I kind of like cold weather.', ar: 'أيوه. بس أنا في الحقيقة بحب الجو البارد.' },
 { en: 'You do? Really?', ar: 'بجد؟' },
 { en: 'Boy, there are a lot of people out here tonight.', ar: 'في ناس كتير برة الليلة.' },
 { en: 'Yeah, it gets pretty crowded on weekends. Do you come here a lot?', ar: 'أيوه، بيتزحم في الويك إند. بتيجي هنا كتير؟' },
 { en: 'Uh, yeah, I do actually. So, are you a big hip-hop fan?', ar: 'أيوه باجي. إنتي من عشاق الهيب هوب؟' },
 { en: 'Yeah, I am. Are you? Actually, no, but my brother\'s in the band tonight.', ar: 'أيوه. وإنت؟ لأ بصراحة، بس أخويا في الباند الليلة.' },
 { en: 'Oh, really? Cool. By the way, my name\'s Chris. Nice to meet you. I\'m Eve.', ar: 'بجد؟ جامد. بالمناسبة اسمي كريس. تشرفنا. أنا إيف.' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: how a conversation starts, and the questions in it', ar: 'القواعد: الكلام بيبدأ إزاي والأسئلة اللي جواه' },
 lead: { en: 'Three things. First, a conversation starts with something both people can see: the weather, the crowd, the music, the food. Second, the first question is short and easy: Do you come here a lot? Are you a big hip-hop fan? Third, the small words carry the conversation: actually, by the way, really, cool. And the answer to a yes or no question is not just yes: it is yes, I do, or no, I\'m not, with a reason after it.', ar: 'تلات حاجات في الجلسة دي. الأول: الكلام بيبدأ بحاجة الاتنين شايفينها: الجو، أو الزحمة، أو الموسيقى، أو الأكل. التاني: أول سؤال قصير وسهل: Do you come here a lot؟ Are you a big hip-hop fan؟ التالت: الكلمات الصغيرة هي اللي ماشية بالكلام: actually و by the way و really و cool. والإجابة على سؤال أيوه/لأ مش أيوه بس: بتبقى yes, I do أو no, I\'m not، ومعاها سبب.' },
 rows: [
 { q: 'Ooh, it\'s cold tonight.',
 a: { en: 'An opener about something both people feel. The other person agrees first: yeah, it is.', ar: 'بداية عن حاجة الاتنين حاسينها. والتاني بيوافق الأول: yeah, it is.' } },
 { q: 'Do you come here a lot?',
 a: { en: 'The first question is short, easy and about the place.', ar: 'أول سؤال قصير وسهل وعن المكان.' } },
 { q: 'Are you a big hip-hop fan?',
 a: { en: 'be + person + noun: are you a fan?', ar: 'be + الشخص + اسم: are you a fan؟' } },
 { q: 'Yeah, I do actually.',
 a: { en: 'actually softens the answer and adds information.', ar: 'actually بتلطف الإجابة وبتزود معلومة.' } },
 { q: 'By the way, my name\'s Chris.',
 a: { en: 'by the way introduces a new, small piece of information.', ar: 'by the way بتقدم معلومة جديدة صغيرة.' } },
 { q: 'You do? Really?',
 a: { en: 'Repeating the other person\'s verb shows you are listening.', ar: 'تكرار فعل الشخص التاني بيوضح إنك بتسمع.' } },
 { q: 'I\'m Eve. Nice to meet you.',
 a: { en: 'Names come at the end of the opener, not the beginning.', ar: 'الأسماء بتيجي في آخر البداية مش في أولها.' } }
 ],
 rules: [
 { en: 'Start with something you can both see or feel: the weather, the crowd, the music, the food.', ar: 'ابدأ بحاجة الاتنين شايفينها أو حاسينها: الجو أو الزحمة أو الموسيقى أو الأكل.' },
 { en: 'Then one short question: Do you come here a lot? Are you a big fan?', ar: 'وبعدها سؤال قصير: Do you come here a lot؟ Are you a big fan؟' },
 { en: 'Answer with the verb of the question: Yes, I do. No, I\'m not. Never just yes.', ar: 'جاوب بفعل السؤال: Yes, I do و No, I\'m not. ومش أيوه بس.' },
 { en: 'actually adds a fact, by the way adds a new topic, really shows surprise.', ar: 'actually بتزود حقيقة، و by the way بتفتح موضوع جديد، و really بتوضح الاستغراب.' },
 ], },

 { id: 'clip2', type: 'clip', src: 'audio',
 title: { en: 'The recording: six answers at a party', ar: 'التسجيل: ست إجابات في حفلة' },
 lead: { en: 'The recording. Six people answer six different conversation openers at Tom\'s party, and you only hear the answers. Listen for what each answer tells you the opener was.', ar: 'التسجيل نفسه تمرين A. ست أشخاص بيجاوبوا على ست بدايات مختلفة في حفلة توم، وإنت بتسمع الإجابات بس. اسمع كل إجابة بتقولك إيه عن البداية اللي قبلها.' },
 audio: 'l4s2-a2.mp3',
 lines: [
 { en: 'Yeah, it\'s fun. Tom always has good parties. There\'s always great music and wonderful food. Actually, he has a party like once a month.', ar: 'أيوه حلوة. توم دايمًا حفلاته حلوة. فيه موسيقى وأكل رائع. في الحقيقة بيعمل حفلة تقريباً كل شهر.' },
 { en: 'Well, there\'s a lot of people in here. Plus, Tom\'s cooking, so that doesn\'t help either. I guess we could open a window. It is pretty warm.', ar: 'في ناس كتير هنا. وكمان توم بيطبخ، فده مش مساعد. نقدر نفتح شباك. الجو حر.' },
 { en: 'Well, actually, I\'m his sister. Well, one of his sisters.', ar: 'أنا في الحقيقة أخته. واحدة من أخواته.' },
 { en: 'Yeah, they do. Tom\'s a great cook. This cheesecake is really good. It has peanut butter in it.', ar: 'أيوه. توم بيطبخ حلو. التشيز كيك ده حلو قوي. فيه زبدة فول سوداني.' },
 { en: 'No, not really. I think a lot of these people are Tom\'s friends from work, so I don\'t know them. I just know Tom from the gym.', ar: 'لأ مش كتير. أظن ناس كتير هنا أصحاب توم من الشغل، فأنا ما أعرفهمش. أنا أعرف توم من الجيم.' },
 { en: 'Yeah, it is. I like it. Who is it? Do you know? There are so many new bands these days.', ar: 'أيوه. أنا بحبه. مين ده؟ تعرفه؟ فيه باندات جديدة كتير الأيام دي.' }
 ] },

 { id: 'clip3', type: 'clip', src: 'audio',
 title: { en: 'The recording: six conversations at Tom\'s party', ar: 'التسجيل: ست محادثات في حفلة توم' },
 lead: { en: 'The recording. Six things to find out about Tom: he has a party once a month, he cooks, he takes photographs, he has four sisters, he is allergic to peanuts, and he sings in a band.', ar: 'التسجيل نفسه تمرين B، المحادثات كاملة. ست حاجات تعرفها عن توم: بيعمل حفلة كل شهر، وبيطبخ، وبيصوّر، وعنده أربع أخوات، وعنده حساسية من الفول السوداني، وبيغني في باند.' },
 audio: 'l4s2-a3.mp3',
 lines: [
 { en: 'This is a great party. Yeah, it\'s fun. Tom always has good parties. Actually, he has a party like once a month.', ar: 'الحفلة حلوة. أيوه حلوة. توم دايمًا حفلاته حلوة. في الحقيقة بيعمل حفلة كل شهر تقريباً.' },
 { en: 'And I always meet really interesting people. Actually, I met a friend of mine, Angela, at one of Tom\'s parties.', ar: 'ودايمًا بقابل ناس مثيرة. في الحقيقة قابلت صاحبتي أنجيلا في حفلة من حفلات توم.' },
 { en: 'Is it me or is it really hot in here? Well, there\'s a lot of people in here. Plus, Tom\'s cooking, so that doesn\'t help either.', ar: 'هو الجو حر هنا ولا أنا؟ في ناس كتير. وكمان توم بيطبخ، فده مش مساعد.' },
 { en: 'Look at all these photographs he has up. They\'re gorgeous. Actually, Tom took these all himself.', ar: 'بص على الصور دي كلها. جميلة. في الحقيقة توم صوّرهم كلهم بنفسه.' },
 { en: 'Hi, I\'m Jeff. Are you a friend of Tom\'s? Well, actually, I\'m his sister. How many sisters does he have? Actually, there are four of us.', ar: 'أهلاً أنا جيف. إنتي صاحبة توم؟ أنا في الحقيقة أخته. عنده كام أخت؟ احنا أربعة.' },
 { en: 'This cheesecake is really good. It has peanut butter in it. Actually, I think that\'s black sesame. Tom\'s allergic to peanuts.', ar: 'التشيز كيك ده حلو قوي. فيه زبدة فول سوداني. أظن ده سمسم أسود. توم عنده حساسية من الفول السوداني.' },
 { en: 'I don\'t really know anyone here. Do you? No, not really. I just know Tom from the gym. Actually, Tom\'s training to run a marathon this year.', ar: 'أنا ما أعرفش حد هنا. وإنتي؟ لأ مش كتير. أنا أعرف توم من الجيم. في الحقيقة توم بيتدرب يجري ماراثون السنة دي.' },
 { en: 'Great music, huh? Yeah, it is. Who is it? Do you know? Actually, maybe it\'s Tom. He sings in a band, you know.', ar: 'الموسيقى حلوة، صح؟ أيوه. مين ده؟ تعرفه؟ يمكن يكون توم. هو بيغني في باند.' }
 ] },

 { id: 'talk', type: 'class', src: 'session',
 title: { en: 'Discuss: which topics did they talk about?', ar: 'ناقش: اتكلموا في أنهي مواضيع؟' },
 lead: { en: 'This session asks what topics Eve and Chris talked about. Answer that first, then do the same thing yourselves: start a conversation with someone in the class you do not know well, using only things you can both see.', ar: 'الجلسة بيسأل إتكلموا في أنهي مواضيع. جاوب ده الأول، وبعدين اعملوا نفس الحاجة: ابدأ كلام مع حد في الفصل ما تعرفهوش كويس، باستخدام حاجات الاتنين شايفينها بس.' },
 ask: ['What topics did Eve and Chris talk about?', 'What did you find out about Tom at his party?', 'Which opener would you use in a queue, and which at a party?', 'How do you answer "Do you come here a lot?" if the answer is no?'],
 tell: ['Start a conversation with someone in the room and keep it going for one minute.', 'Then tell the class the one thing you found out about them.'] },

 {
 "id": "agreegame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: agree with too and either",
 "ar": "لعبة: وافق بـ too و either"
 },
 "lead": {
 "en": "This session gives a page of short agreements: I do too, I don't either, I can too, I can't either, I'm not either. Here is that page played as a game, with the kinds of sentence.",
 "ar": "الجلسة بيدي جزء كامل من الموافقات القصيرة: I do too و I don't either و I can too و I can't either و I'm not either. دي النص بتتلعب هنا كلعبة، بنفس أنواع جمل الجلسة."
 },
 "rules": {
 "en": "Someone says the sentence. Choose the reply that agrees with them, then check. One point for each right answer.",
 "ar": "حد بيقول الجملة. اختار الرد اللي بيوافقه، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "\"I love hip-hop.\"",
 "o": [
 "I do too.",
 "I don't either.",
 "I'm not either.",
 "I can't either."
 ],
 "a": 0,
 "why": {
 "en": "A positive sentence with a verb takes I do too.",
 "ar": "جملة مثبتة بفعل بتاخد I do too."
 }
 },
 {
 "q": "\"I don't like jazz.\"",
 "o": [
 "I do too.",
 "I don't either.",
 "I can too.",
 "I'm not either."
 ],
 "a": 1,
 "why": {
 "en": "A negative sentence with a verb takes I don't either.",
 "ar": "جملة منفية بفعل بتاخد I don't either."
 }
 },
 {
 "q": "\"I'm not a big fan of country music.\"",
 "o": [
 "I do too.",
 "I can too.",
 "I'm not either.",
 "I don't either."
 ],
 "a": 2,
 "why": {
 "en": "With be, the agreement is I'm not either.",
 "ar": "مع be الموافقة هي I'm not either."
 }
 },
 {
 "q": "\"I can play the guitar.\"",
 "o": [
 "I can't either.",
 "I can too.",
 "I don't either.",
 "I'm not either."
 ],
 "a": 1,
 "why": {
 "en": "With can, the positive agreement is I can too.",
 "ar": "مع can الموافقة المثبتة هي I can too."
 }
 },
 {
 "q": "\"I can't sing well.\"",
 "o": [
 "I can too.",
 "I do too.",
 "I'm not either.",
 "I can't either."
 ],
 "a": 3,
 "why": {
 "en": "With can, the negative agreement is I can't either.",
 "ar": "مع can الموافقة المنفية هي I can't either."
 }
 },
 {
 "q": "\"I don't have a full-time job.\"",
 "o": [
 "I don't either.",
 "I do too.",
 "I can too.",
 "I'm not either."
 ],
 "a": 0,
 "why": {
 "en": "A negative with do takes I don't either.",
 "ar": "النفي مع do بياخد I don't either."
 }
 },
 {
 "q": "\"I go to the movies every weekend.\"",
 "o": [
 "I don't either.",
 "I do too.",
 "I can too.",
 "I'm not either."
 ],
 "a": 1,
 "why": {
 "en": "A positive with go takes I do too.",
 "ar": "المثبت مع go بياخد I do too."
 }
 },
 {
 "q": "\"I'm a student here.\"",
 "o": [
 "I do too.",
 "I don't either.",
 "I am too.",
 "I can't either."
 ],
 "a": 2,
 "why": {
 "en": "With be the agreement is I am too; this session writes it short as I'm too.",
 "ar": "مع be الموافقة هي I am too، والجلسة بيكتبها مختصرة I'm too."
 }
 }
 ]
 },
 {
 "id": "party_rp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: start a conversation with a stranger",
 "ar": "تمثيل: ابدأ كلام مع حد ما تعرفهوش"
 },
 "lead": {
 "en": "The task: start a conversation with someone in the class you do not know well, using only things you can both see, and keep it going with comments and short questions. The questions on the card are the.",
 "ar": "مهمة الجلسة نفسها: ابدأ كلام مع حد في الفصل ما تعرفهوش كويس، باستخدام حاجات الاتنين شايفينها بس، وكمّل الكلام بالتعليقات والأسئلة القصيرة. الأسئلة اللي على الكارت من الجلسة نفسها."
 },
 "rules": {
 "en": "English only. Open with something you can both see, then ask the questions. Answer with yes, I do or no, I'm not and a reason. Tick each step when you have done it.",
 "ar": "إنجليزي بس. ابدأ بحاجة الاتنين شايفينها، وبعدين اسأل الأسئلة. جاوب بـ yes, I do أو no, I'm not ومعاها سبب. علّم على كل خطوة بعد ما تعملها."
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
 "role": "A: you start",
 "brief": "Open the conversation, then ask.",
 "tasks": [
 "Start with something you can both see: the room, the weather, the music, the food.",
 "Ask: Do you have a full-time job?",
 "Ask: Does your best friend live nearby?",
 "Ask: What do you do on weekends?",
 "Ask: What does your neighbor do for a living?",
 "Ask: Do you live alone?",
 "Agree with one of the answers: I do too, or I don't either."
 ],
 "phrases": [
 "Do you come here a lot?",
 "Are you a big hip-hop fan?",
 "By the way."
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer, add a reason, then ask back.",
 "tasks": [
 "Answer the opening with a comment of your own.",
 "Answer: Yes, I do. / No, I don't. Then say why.",
 "Answer: Yes, he does. / No, she doesn't.",
 "Answer about your weekends in two sentences.",
 "Answer about your neighbor.",
 "Answer: Yes, I do. / No, I live with my family.",
 "Ask A one of the same questions, then swap roles."
 ],
 "phrases": [
 "Yes, I do.",
 "No, I'm not.",
 "Really? Why?"
 ]
 }
 ]
 },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Listening: the recording in the listening part again, and answer its questions without the transcript.', ar: 'استماع: التسجيل في جزء الاستماع تاني، وجاوب أسئلته من غير النص.' },
 { en: 'Listen to the recording again and write the six topics Eve and Chris talked about.', ar: 'اسمع تسجيل تاني واكتب الست مواضيع اللي إيف وكريس اتكلموا فيها.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Write ten conversation openers you could use in your city: in a queue, in a cafe, at a bus stop, at a party.', ar: 'اكتب عشر بدايات كلام تقدر تستخدمها في مدينتك: في طابور، وفي كافيه، وفي موقف، وفي حفلة.' },
 { en: 'Shadowing: the recording, the Eve and Chris conversation.', ar: 'التقليد الصوتي: تسجيل، محادثة إيف وكريس.' }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Grammar only: be or do in a question, do and does, the contractions, the short answers, and where actually and by the way go.', ar: 'قواعد بس: be ولا do في السؤال، و do و does، والاختصارات، والإجابات القصيرة، ومكان actually و by the way.' },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: 'Words only: the party and small-talk words from the recordings, and what actually and by the way do in a sentence.', ar: 'كلمات بس: كلمات الحفلة والكلام الخفيف من التسجيلات، و actually و by the way بيعملوا إيه في الجملة.' },
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "be or do",
  "q": "___ you come here a lot?",
  "o": [
   "Do",
   "Are",
   "Does",
   "Is"
  ],
  "a": 0,
  "why": "Come is a main verb, so the question takes do: do you come.",
  "ar": "come فعل أساسي، فالسؤال بياخد do: do you come.",
  "w": [
   "",
   "Are needs a noun or an adjective after it, not the verb come.",
   "Does goes with he, she and it, not with you.",
   "Is goes with he, she and it, and it cannot stand before come."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "be or do",
  "q": "___ you a big hip-hop fan?",
  "o": [
   "Are",
   "Do",
   "Does",
   "Is"
  ],
  "a": 0,
  "why": "A fan is a noun, so the question uses be: are you a fan.",
  "ar": "fan اسم، فالسؤال بياخد be: are you a fan.",
  "w": [
   "",
   "Do needs a main verb, and there is none in this sentence.",
   "Does goes with he, she and it, not with you.",
   "Is goes with he, she and it. With you the form is are."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "be or do",
  "q": "___ your sister live nearby?",
  "o": [
   "Does",
   "Do",
   "Is",
   "Are"
  ],
  "a": 0,
  "why": "Your sister is she, so the question takes does and live stays plain.",
  "ar": "أختك = she، فالسؤال بياخد does و live تفضل زي ما هي.",
  "w": [
   "",
   "Do goes with I, you, we and they. Your sister is she.",
   "Is cannot stand before the main verb live.",
   "Are goes with you, we and they, and it cannot stand before live."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "short answers",
  "q": "\"Do you like jazz?\" \"Yes, I ___.\"",
  "o": [
   "do",
   "am",
   "is",
   "does"
  ],
  "a": 0,
  "why": "The question used do, so the short answer repeats do.",
  "ar": "السؤال كان بـ do، فالإجابة القصيرة بتعيد do.",
  "w": [
   "",
   "Am answers a question with be, and this one used do.",
   "Is goes with he, she and it, and it answers a question with be.",
   "Does goes with he, she and it, not with I."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "short answers",
  "q": "\"Are you a student here?\" \"No, I ___.\"",
  "o": [
   "'m not",
   "don't",
   "doesn't",
   "not"
  ],
  "a": 0,
  "why": "The question used are, so the negative short answer is I'm not.",
  "ar": "السؤال كان بـ are، فالنفي القصير I'm not.",
  "w": [
   "",
   "Don't answers a question with a main verb, and this one used be.",
   "Doesn't goes with he, she and it, and it answers a question with a main verb.",
   "Not cannot stand alone as an answer. English needs the verb with it."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "short answers",
  "q": "\"Does Tom cook?\" \"Yes, he ___.\"",
  "o": [
   "does",
   "do",
   "is",
   "cooks"
  ],
  "a": 0,
  "why": "The question used does, so the answer repeats does. Cook stays plain.",
  "ar": "السؤال كان بـ does، فالإجابة بتعيد does. و cook تفضل زي ما هي.",
  "w": [
   "",
   "Do goes with I, you, we and they, not with he.",
   "Is answers a question with be, and this one has the main verb cook.",
   "Cooks repeats the whole verb. A short answer repeats only the auxiliary."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "short answers",
  "q": "\"It's cold tonight.\" \"Yeah, it ___.\"",
  "o": [
   "is",
   "does",
   "do",
   "are"
  ],
  "a": 0,
  "why": "The sentence used be, so the answer repeats is.",
  "ar": "الجملة كان فيها be، فالإجابة بتعيد is.",
  "w": [
   "",
   "Does answers a sentence with a main verb, and this one has be.",
   "Do goes with I, you, we and they, not with it.",
   "Are goes with you, we and they, not with it."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "contractions",
  "q": "___ a student here, and my sister is too.",
  "o": [
   "I'm",
   "Im",
   "I'am",
   "I is"
  ],
  "a": 0,
  "why": "I am becomes I'm, with the apostrophe where the a was.",
  "ar": "I am بتبقى I'm، والفاصلة بتاخد مكان الـ a.",
  "w": [
   "",
   "Im has no apostrophe. A contraction always keeps one.",
   "I'am puts the apostrophe in the wrong place. It replaces the a, not the space.",
   "I is is wrong: I takes am."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "contractions",
  "q": "They ___ coming to the party tonight.",
  "o": [
   "aren't",
   "are'nt",
   "arent",
   "don't"
  ],
  "a": 0,
  "why": "Are not becomes aren't, with the apostrophe where the o was.",
  "ar": "are not بتبقى aren't، والفاصلة بتاخد مكان الـ o.",
  "w": [
   "",
   "Are'nt puts the apostrophe in the wrong place.",
   "Arent has no apostrophe. A contraction always keeps one.",
   "Don't would need a main verb after it, and coming already has be."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "word order",
  "q": "Put the question in order: here / a lot / do / come / you",
  "o": [
   "Do you come here a lot?",
   "Do you here come a lot?",
   "You do come here a lot?",
   "Come you here a lot do?"
  ],
  "a": 0,
  "why": "A question with do is do + the person + the verb + the rest: do you come here a lot.",
  "ar": "السؤال بـ do بيبقى do + الشخص + الفعل + الباقي: do you come here a lot.",
  "w": [
   "",
   "Here cannot come before the verb. The verb follows the person.",
   "A question with do needs do at the front, before the person.",
   "Do goes at the front of the question, never at the end."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "small words",
  "q": "You have just met someone, and you add one more thing about yourself: \"___, my name's Chris.\"",
  "o": [
   "By the way",
   "Actually",
   "Really",
   "Either"
  ],
  "a": 0,
  "why": "By the way adds a small new piece of information.",
  "ar": "By the way بتضيف معلومة صغيرة جديدة.",
  "w": [
   "",
   "Actually corrects something, and here nothing is being corrected.",
   "Really shows surprise, not a new piece of information.",
   "Either agrees with a negative sentence, and this sentence is not negative."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "small words",
  "q": "\"I kind of like cold weather.\" \"You do? ___\"",
  "o": [
   "Really?",
   "Actually?",
   "Either?",
   "Too?"
  ],
  "a": 0,
  "why": "Really? shows surprise at what the other person said.",
  "ar": "Really? بتوري الاستغراب من كلام الشخص التاني.",
  "w": [
   "",
   "Actually? is not used to show surprise. Actually corrects or adds a fact.",
   "Either is not a question on its own. It agrees with a negative.",
   "Too is not a question. It agrees with a positive sentence."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Party words",
  "q": "There were two hundred people in one small room and we could not move. It was very ___.",
  "o": [
   "crowded",
   "gorgeous",
   "allergic",
   "noisy"
  ],
  "a": 0,
  "why": "A place with too many people in it is crowded.",
  "ar": "المكان اللي فيه ناس كتير أوي بيبقى crowded.",
  "w": [
   "",
   "Gorgeous means very beautiful. It describes how something looks.",
   "Allergic is about a bad reaction to something, and it takes to.",
   "Noisy is about sound. The sentence is about the number of people."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Party words",
  "q": "She goes to every concert and knows all the songs. She is a big ___.",
  "o": [
   "fan",
   "band",
   "club",
   "gym"
  ],
  "a": 0,
  "why": "A person who loves a kind of music and follows it is a fan.",
  "ar": "الشخص اللي بيحب نوع موسيقى وبيتابعه هو fan.",
  "w": [
   "",
   "A band is the group that plays the music, not the person listening.",
   "A club is a group people join, or a place people go at night.",
   "A gym is a place where people exercise."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Party words",
  "q": "Four people are playing music together at the party. They are a ___.",
  "o": [
   "band",
   "fan",
   "gym",
   "club"
  ],
  "a": 0,
  "why": "A group of people who play music together is a band.",
  "ar": "مجموعة الناس اللي بيعزفوا مع بعض هي band.",
  "w": [
   "",
   "A fan is one person who loves the music.",
   "A gym is a place where people exercise.",
   "A club is a group people join, or a place people go at night."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Food",
  "q": "For dessert we had a sweet cake made with soft cheese. It was a ___.",
  "o": [
   "cheesecake",
   "peanut",
   "marathon",
   "gym"
  ],
  "a": 0,
  "why": "A sweet cake made with soft cheese is a cheesecake.",
  "ar": "الكيكة الحلوة اللي بتتعمل بجبنة طرية هي cheesecake.",
  "w": [
   "",
   "A peanut is a small nut, not a cake.",
   "A marathon is a race of about forty-two kilometres.",
   "A gym is a place where people exercise."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Food",
  "q": "Every time he eats peanuts he becomes ill. He is ___ to them.",
  "o": [
   "allergic",
   "crowded",
   "gorgeous",
   "broke"
  ],
  "a": 0,
  "why": "When a food makes you ill, you are allergic to it.",
  "ar": "لما أكل بيخليك تعبان، تبقى allergic ليه.",
  "w": [
   "",
   "Crowded describes a place with too many people in it.",
   "Gorgeous means very beautiful.",
   "Broke means having no money."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Food",
  "q": "It is a small nut, and some people cannot eat it at all. It is a ___.",
  "o": [
   "peanut",
   "cheesecake",
   "band",
   "gym"
  ],
  "a": 0,
  "why": "The small nut that many people cannot eat is a peanut.",
  "ar": "البندقة الصغيرة اللي ناس كتير مش بتقدر تاكلها هي peanut.",
  "w": [
   "",
   "A cheesecake is a sweet cake, not a nut.",
   "A band is a group of people who play music.",
   "A gym is a place where people exercise."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Sport",
  "q": "She ran forty-two kilometres on Sunday. She ran a ___.",
  "o": [
   "marathon",
   "gym",
   "club",
   "season"
  ],
  "a": 0,
  "why": "A race of about forty-two kilometres is a marathon.",
  "ar": "سباق حوالي ٤٢ كيلومتر هو marathon.",
  "w": [
   "",
   "A gym is a place, not a race.",
   "A club is a group people join.",
   "A season is one of the four parts of the year."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Sport",
  "q": "He goes there every morning to exercise. It is a ___.",
  "o": [
   "gym",
   "band",
   "club",
   "marathon"
  ],
  "a": 0,
  "why": "A place where people go to exercise is a gym.",
  "ar": "المكان اللي الناس بتروحه عشان تتمرن هو gym.",
  "w": [
   "",
   "A band is a group of people who play music.",
   "A club is a group people join, or a place people go at night.",
   "A marathon is a race, not a place."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Describing",
  "q": "The photographs of the party are beautiful. They are ___.",
  "o": [
   "gorgeous",
   "crowded",
   "allergic",
   "broke"
  ],
  "a": 0,
  "why": "Gorgeous means very beautiful.",
  "ar": "gorgeous معناها جميل جداً.",
  "w": [
   "",
   "Crowded describes a place with too many people, not how a photograph looks.",
   "Allergic is about a bad reaction to something.",
   "Broke means having no money."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Time",
  "q": "He has a party about twelve times a year. He has one ___.",
  "o": [
   "once a month",
   "once a week",
   "once a year",
   "every day"
  ],
  "a": 0,
  "why": "Twelve times a year is once a month.",
  "ar": "١٢ مرة في السنة يعني مرة كل شهر.",
  "w": [
   "",
   "Once a week would be about fifty-two times a year.",
   "Once a year would be one party, not twelve.",
   "Every day would be about three hundred and sixty-five."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Small words",
  "q": "Someone thinks you are a student, and you correct them: \"___, I'm the teacher.\"",
  "o": [
   "Actually",
   "By the way",
   "Really",
   "Either"
  ],
  "a": 0,
  "why": "Actually corrects what someone believes, often gently.",
  "ar": "Actually بتصحح اللي حد فاكره، وبتخفف التصحيح.",
  "w": [
   "",
   "By the way adds a new piece of information; it does not correct.",
   "Really shows surprise. It does not correct anyone.",
   "Either agrees with a negative sentence."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Small words",
  "q": "I ___ like cold weather, but only a little.",
  "o": [
   "kind of",
   "really",
   "very",
   "too"
  ],
  "a": 0,
  "why": "Kind of makes the sentence softer: a little, not very much.",
  "ar": "kind of بتلطّف الجملة: شوية، مش أوي.",
  "w": [
   "",
   "Really makes it stronger, and the sentence says only a little.",
   "Very makes it stronger too.",
   "Too before like would mean also, and the sentence does not mean also."
  ]
 }
]
};

/* ---------- 3. LISTENING: a new conversation, same target language ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: a queue at this sessionshop",
  "ar": "الاستماع: طابور في المكتبة"
 },
 "lead": {
  "en": "A new conversation: two people wait in the same queue and start talking about the queue, this session and the weather.",
  "ar": "محادثة جديدة مكتوبة للجلسة دي: شخصين واقفين في نفس الطابور وبيبدأوا يتكلموا عن الطابور والنص والجو. وهي مش التسجيل؛ التسجيلات في المحاضرة."
 },
 "src": {
  "en": "Written for this session, using the openers, the do and are questions, the short answers, and actually, by the way and really from the lecture.",
  "ar": "مكتوبة للجلسة دي، وبتستخدم البدايات، وأسئلة do و are، والإجابات القصيرة، و actually و by the way و really من المحاضرة."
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
    "en": "Nour and Karim are in a long queue outside a bookshop on a cold evening. Listen for three things: what they are both waiting for, what Karim says about this session, and the thing they both dislike.",
    "ar": "نور وكريم في طابور طويل برة مكتبة في ليلة باردة. اسمع تلات حاجات: الاتنين مستنيين إيه، وكريم قال إيه عن النص، والحاجة اللي الاتنين ما بيحبهاش."
   },
   "phrase": "It's cold tonight, isn't it? Are you waiting for this session signing too?",
   "line": "l01",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "The tag \"isn't it?\" rises a little at the end, and \"Are you\" runs together as /əjə/.",
    "ar": "السؤال المذيل «isn't it?» بيطلع شوية في آخره، و«Are you» بتتقال /əjə/."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلمات بتتصل إزاي"
   },
   "body": {
    "en": "Three joins. First, the opener with a question on the end: \"It's cold, isn't it?\" rises a little on the last two words. Second, \"do you\" runs together as /dʒə/, so \"Do you read a lot?\" sounds like \"Dja read a lot?\". Third, the short answer is one beat: \"Yeah, I do\", \"No, I'm not\", and the small words are quick and quiet: actually, by the way, kind of.",
    "ar": "تلات وصلات. الأول: البداية بسؤال في الآخر: It's cold, isn't it؟ بترتفع شوية في آخر كلمتين. التاني: do you بتتصل /dʒə/، فـ Do you read a lot؟ بتتقال Dja read a lot؟. التالت: الإجابة القصيرة نبضة واحدة: Yeah, I do و No, I'm not، والكلمات الصغيرة سريعة وهادية: actually و by the way و kind of."
   },
   "phrase": "I'm Nour. Do you read a lot, or is this your first one?",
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
    "en": "\"Do you\" runs together as /dʒə/, and the choice question rises on the first part and falls at the end.",
    "ar": "«Do you» بتتقال /dʒə/، وسؤال الاختيار بيطلع في أوله وينزل في آخره."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The answers",
    "ar": "الإجابات"
   },
   "body": {
    "en": "Listen for the moment they stop talking about the queue and start talking about themselves: that is where a conversation really starts. Then answer the questions.",
    "ar": "اسمع اللحظة اللي بطلوا فيها يتكلموا عن الطابور وبدأوا يتكلموا عن نفسهم: هنا الكلام بيبدأ بجد. وبعدها جاوب الأسئلة."
   },
   "phrase": "Me too. But I don't read on the metro. It gets really crowded.",
   "line": "l05",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"Me too\" is short with the stress on \"too\", and the \"don't\" in the next sentence is stressed too.",
    "ar": "«Me too» قصيرة والنبرة على too، و«don't» في الجملة اللي بعدها عليها نبرة كمان."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "l4s2-listen.mp3",
  "note": {
   "en": "Nour and Karim wait in the same queue on a cold evening. Ten lines.",
   "ar": "نور وكريم واقفين في نفس الطابور في ليلة باردة. عشر سطور."
  },
  "lines": [
   {
    "id": "l01",
    "start": 0,
    "end": 4.28,
    "who": "Nour",
    "text": "It's cold tonight, isn't it? Are you waiting for this session signing too?",
    "ar": "الليلة برد، صح؟ إنت مستني حفل توقيع النص كمان؟",
    "tip": {
     "en": "The end rises: isn't it?",
     "ar": "الآخر بيطلع: isn't it؟"
    }
   },
   {
    "id": "l02",
    "start": 4.73,
    "end": 8.81,
    "who": "Karim",
    "text": "Yeah, I am. I've been here for an hour. My name's Karim.",
    "ar": "أيوه. أنا هنا من ساعة. اسمي كريم.",
    "tip": {
     "en": "Yeah, I am: the short answer.",
     "ar": "Yeah, I am: الإجابة القصيرة."
    }
   },
   {
    "id": "l03",
    "start": 9.26,
    "end": 13.78,
    "who": "Nour",
    "text": "I'm Nour. Do you read a lot, or is this your first one?",
    "ar": "أنا نور. بتقرأ كتير ولا ده أول واحد؟",
    "tip": {
     "en": "Do you joins: /dʒə/.",
     "ar": "Do you بتتصل: /dʒə/."
    }
   },
   {
    "id": "l04",
    "start": 14.23,
    "end": 18.75,
    "who": "Karim",
    "text": "I do actually. I read on the metro every morning. What about you?",
    "ar": "بقرأ في الحقيقة. بقرأ في المترو كل صباح. وإنتي؟",
    "tip": {
     "en": "actually comes after the short answer.",
     "ar": "actually بتيجي بعد الإجابة القصيرة."
    }
   },
   {
    "id": "l05",
    "start": 19.2,
    "end": 24.04,
    "who": "Nour",
    "text": "Me too. But I don't read on the metro. It gets really crowded.",
    "ar": "وأنا كمان. بس ما بقراش في المترو. بيتزحم قوي.",
    "tip": {
     "en": "Me too, then a negative.",
     "ar": "Me too، وبعدها نفي."
    }
   },
   {
    "id": "l06",
    "start": 24.49,
    "end": 28.93,
    "who": "Karim",
    "text": "I don't either. I listen to music instead. Are you a big reader?",
    "ar": "وأنا كمان لأ. أنا بسمع موسيقى بدالها. إنتي قارية كبيرة؟",
    "tip": {
     "en": "I don't either agrees with the negative.",
     "ar": "I don't either موافقة على النفي."
    }
   },
   {
    "id": "l07",
    "start": 29.38,
    "end": 33.98,
    "who": "Nour",
    "text": "Not really. This is my second book this year, actually.",
    "ar": "مش أوي. ده تاني كتاب ليا السنة دي في الحقيقة.",
    "tip": {
     "en": "Not really is a soft no.",
     "ar": "Not really رفض لطيف."
    }
   },
   {
    "id": "l08",
    "start": 34.43,
    "end": 37.87,
    "who": "Karim",
    "text": "By the way, the queue is moving. Do you want to go first?",
    "ar": "بالمناسبة، الطابور بيتحرك. تحبي تدخلي الأول؟",
    "tip": {
     "en": "by the way opens a new, small point.",
     "ar": "by the way بتفتح نقطة جديدة صغيرة."
    }
   },
   {
    "id": "l09",
    "start": 38.32,
    "end": 42.72,
    "who": "Nour",
    "text": "No, it's fine. You were here first. Are you from this city?",
    "ar": "لأ، خلاص. إنت هنا قبلي. إنت من المدينة دي؟",
    "tip": {
     "en": "Are you is weak: /əjə/.",
     "ar": "Are you ضعيفة: /əjə/."
    }
   },
   {
    "id": "l10",
    "start": 43.17,
    "end": 47.61,
    "who": "Karim",
    "text": "No, I'm not. I moved here last year, and I'm still finding good bookshops.",
    "ar": "لأ. انتقلت هنا السنة اللي فاتت، ولسه بدور على مكتبات حلوة.",
    "tip": {
     "en": "No, I'm not: the short negative answer.",
     "ar": "No, I'm not: الإجابة المنفية القصيرة."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "Where are Nour and Karim?",
   "o": [
    "In a queue outside a bookshop",
    "At a party",
    "In a cafe"
   ],
   "a": 0,
   "why": {
    "en": "They are waiting for a book signing.",
    "ar": "مستنيين حفل توقيع كتاب."
   }
  },
  {
   "id": "q2",
   "q": "How long has Karim been there?",
   "o": [
    "For an hour",
    "For ten minutes",
    "Since the morning"
   ],
   "a": 0,
   "why": {
    "en": "I've been here for an hour.",
    "ar": "أنا هنا من ساعة."
   }
  },
  {
   "id": "q3",
   "q": "When does Karim read?",
   "o": [
    "On the metro every morning",
    "At night at home",
    "In this shop"
   ],
   "a": 0,
   "why": {
    "en": "I read on the metro every morning.",
    "ar": "بقرأ في المترو كل صباح."
   }
  },
  {
   "id": "q4",
   "q": "What do they both dislike about the metro?",
   "o": [
    "It gets crowded",
    "It is cold",
    "It is expensive"
   ],
   "a": 0,
   "why": {
    "en": "It gets really crowded, and Karim says I don't either.",
    "ar": "بيتزحم قوي، وكريم بيقول وأنا كمان."
   }
  },
  {
   "id": "q5",
   "q": "Is Nour a big reader?",
   "o": [
    "Not really, it is her second book this year",
    "Yes, she reads every day",
    "No, she never reads"
   ],
   "a": 0,
   "why": {
    "en": "She says: not really, my second book this year.",
    "ar": "بتقول: مش أوي، تاني كتاب السنة دي."
   }
  },
  {
   "id": "q6",
   "q": "Who is from this city?",
   "o": [
    "Nour is, Karim moved here last year",
    "Karim is, Nour moved here",
    "Neither of them"
   ],
   "a": 0,
   "why": {
    "en": "Karim says: no, I'm not, I moved here last year.",
    "ar": "كريم بيقول: لأ، انتقلت هنا السنة اللي فاتت."
   }
  }
 ]
};

/* ---------- 4. READING ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'What Tom found out at his own party', ar: 'توم عرف إيه في حفلته' },
 text: [
 'Tom has a party about once a month, and it is always crowded. He cooks for everyone, and the food is good: the cheesecake is the first thing people talk about. He takes photographs too, and the ones on his wall are his own. He is training to run a marathon this year, so he is often at the gym, and that is how he met half of the people in the room.',
 'At the party, six small conversations started in six different ways. One guest said the music was great, and the answer was that Tom sings in a band. Another asked if the room was hot, and it was, because Tom was cooking. One person asked a woman if she was a friend of Tom\'s, and she said, actually, I\'m his sister, one of four. A guest looked at the cheesecake and said it had peanut butter in it, and someone said no, that is black sesame, because Tom is allergic to peanuts.',
 'The last two conversations are the most useful. One guest said he did not know anyone, and the other said she did not either, and then they found out they both know Tom from the gym. Another guest asked about the music, and the answer was maybe it is Tom himself. Nobody said anything clever. They said what they could both see, asked one short question, and answered with a little more than yes.'
 ],
 qs: [
 { id: 'r1', q: 'How often does Tom have a party?',
 o: ['About once a month', 'Every weekend', 'Once a year'], a: 0,
 why: { en: 'He has a party like once a month.', ar: 'بيعمل حفلة تقريباً كل شهر.' } },
 { id: 'r2', q: 'Who took the photographs on the wall?',
 o: ['Tom himself', 'A friend of Tom\'s', 'A photographer from work'], a: 0,
 why: { en: 'Tom took these all himself.', ar: 'توم صوّرهم كلهم بنفسه.' } },
 { id: 'r3', q: 'How many sisters does Tom have?',
 o: ['Four', 'One', 'Two'], a: 0,
 why: { en: 'There are four of us, she says.', ar: 'بتقول: احنا أربعة.' } },
 { id: 'r4', q: 'Why was the room hot?',
 o: ['There were a lot of people and Tom was cooking', 'The window was broken', 'The music was loud'], a: 0,
 why: { en: 'A lot of people, plus Tom\'s cooking.', ar: 'ناس كتير، وكمان توم بيطبخ.' } },
 { id: 'r5', q: 'What is Tom allergic to?',
 o: ['Peanuts', 'Cheesecake', 'Black sesame'], a: 0,
 why: { en: 'Tom is allergic to peanuts.', ar: 'توم عنده حساسية من الفول السوداني.' } },
 { id: 'r6', q: 'What did the guests do to start a conversation?',
 o: ['They said what they could both see and asked one short question', 'They told a long story', 'They asked for a phone number'], a: 0,
 why: { en: 'They said what they could both see, then one short question.', ar: 'قالوا اللي الاتنين شايفينه، وبعدها سؤال قصير.' } }
 ],
 personal: {
 q: { en: 'Write four sentences about a party or a queue you were in: where it was, what you said to start a conversation, and what you found out about the person.', ar: 'اكتب أربع جمل عن حفلة أو طابور كنت فيه: كان فين، وقلت إيه عشان تبدأ كلام، وعرفت إيه عن الشخص.' },
 help: [
 { en: 'Start with: Last month I was at …', ar: 'ابدأ بـ: Last month I was at …' },
 { en: 'Then the opener: It was crowded, so I said …', ar: 'وبعدها البداية: It was crowded, so I said …' },
 { en: 'Finish with the question and the answer: I asked: Do you …? She said: Yes, I do.', ar: 'وخلّص بالسؤال والإجابة: I asked: Do you …؟ She said: Yes, I do.' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about a conversation you started with someone you did not know: where you were, what you said first, the questions you asked, and what you found out.', ar: 'اكتب فقرة من تماني جمل عن محادثة بدأتها مع حد ما تعرفهوش: كنت فين، وقلت إيه الأول، والأسئلة اللي سألتها، وعرفت إيه.' },
 help: [
 { en: 'First sentence: where and when. Last week I was in a long queue at the bank.', ar: 'أول جملة: فين وإمتى. الأسبوع اللي فات كنت في طابور طويل في البنك.' },
 { en: 'Then the opener, about something you could both see: It was really hot, so I said …', ar: 'وبعدها البداية، عن حاجة الاتنين شايفينها: It was really hot, so I said …' },
 { en: 'Use at least three of: Do you …? Are you …? actually, by the way, really, me too, I don\'t either.', ar: 'استخدم تلاتة على الأقل من: Do you …؟ Are you …؟ actually و by the way و really و me too و I don\'t either.' }
 ],
 starters: ['Last week I was in a long queue at the bank.', 'It was really hot, so I said: It\'s hot today, isn\'t it?', 'I asked: Do you come here a lot?', 'She said: Yes, I do, actually.', 'By the way, my name is …', 'I found out that she …', 'We both …', 'I don\'t either, she said.'],
 phrases: ['Do you', 'Are you', 'actually', 'by the way', 'me too', 'either'],
 model: 'Last week I was in a long queue at the bank, and the man in front of me looked at his watch three times. It was really hot, so I said: It\'s hot today, isn\'t it? He said: Yeah, it is, and he smiled. Then I asked: Do you come here a lot? He said: Yes, I do, actually, every week for my father. By the way, my name is Karim, I said, and he told me his name was Adel. I found out that he works in a school and he lives two streets away from me. We both hate waiting in queues, and we both drink a lot of tea, so we talked until the door opened.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 tips: [
 { en: 'Start with something you can both see, then ask one short question.', ar: 'ابدأ بحاجة الاتنين شايفينها، وبعدها اسأل سؤال قصير.' },
 { en: 'Answer with the verb of the question: Yes, I do. No, I\'m not.', ar: 'جاوب بفعل السؤال: Yes, I do و No, I\'m not.' },
 { en: 'Add one small word: actually, by the way, or really.', ar: 'زود كلمة صغيرة: actually أو by the way أو really.' }
 ],
 qs: [
 { id: 's1', q: 'You are in a queue at the bank. What do you say first?',
 qAr: 'إنت في طابور في البنك. بتقول إيه الأول؟',
 use: ['It\'s … today, isn\'t it?', 'Are you waiting for …?'],
 model: 'It\'s really hot today, isn\'t it? Are you waiting for the same window?',
 modelAr: 'الجو حر قوي النهاردة، صح؟ إنت مستني نفس الشباك؟' },
 { id: 's2', q: 'You meet a new neighbour in the lift. Ask two questions.',
 qAr: 'قابلت جار جديد في الأسانسير. اسأل سؤالين.',
 use: ['Do you live …?', 'Are you from …?'],
 model: 'Do you live on this floor? Are you from this city, or did you move here?',
 modelAr: 'إنت ساكن في الدور ده؟ إنت من المدينة دي ولا انتقلت هنا؟' },
 { id: 's3', q: 'Someone says "I don\'t watch much TV." What do you say?',
 qAr: 'حد قال أنا ما بتفرجش على تلفزيون كتير. بتقول إيه؟',
 use: ['I don\'t either.', 'Me too.'],
 model: 'I don\'t either. I listen to music instead, actually.',
 modelAr: 'وأنا كمان. أنا بسمع موسيقى بدالها في الحقيقة.' },
 { id: 's4', q: 'Someone says "I love this song." What do you say?',
 qAr: 'حد قال أنا بحب الأغنية دي. بتقول إيه؟',
 use: ['Me too.', 'I do too.'],
 model: 'Me too. Do you know the band? I think they are new.',
 modelAr: 'وأنا كمان. تعرف الباند؟ أظنهم جداد.' },
 { id: 's5', q: 'Introduce yourself at the end of a short conversation.',
 qAr: 'عرّف نفسك في آخر محادثة قصيرة.',
 use: ['By the way, my name\'s …', 'Nice to meet you.'],
 model: 'By the way, my name\'s Nour. Nice to meet you. Are you here every week?',
 modelAr: 'بالمناسبة اسمي نور. تشرفنا. إنت هنا كل أسبوع؟' },
 { id: 's6', q: 'Tell the class about a conversation you started with a stranger.',
 qAr: 'احكي للفصل عن محادثة بدأتها مع حد غريب.',
 use: ['I said …', 'I asked …', 'I found out …'],
 model: 'Last month I was at the airport and I said: It\'s a long wait, isn\'t it? I asked the man if he was flying to Cairo, and he said yes, he was. I found out he works with my cousin.',
 modelAr: 'الشهر اللي فات كنت في المطار وقلت: الانتظار طويل، صح؟ سألت الراجل إذا كان مسافر القاهرة، وقال أيوه. عرفت إنه بيشتغل مع ابن خالتي.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'l4s2-listen.mp3',
 lines: [
 {"id":"s01","slow":"l4s2-s01-slow.wav","who":"Nour","text":"It's cold tonight, isn't it? Are you waiting for this session signing too?","ar":"الليلة برد، صح؟ إنت مستني حفل توقيع النص كمان؟","tip":{"en":"The end rises: isn't it?","ar":"الآخر بيطلع: isn't it؟"},"start":0,"end":4.28},
 {"id":"s02","slow":"l4s2-s02-slow.wav","who":"Karim","text":"Yeah, I am. I've been here for an hour. My name's Karim.","ar":"أيوه. أنا هنا من ساعة. اسمي كريم.","tip":{"en":"Yeah, I am: the short answer.","ar":"Yeah, I am: الإجابة القصيرة."},"start":4.73,"end":8.81},
 {"id":"s03","slow":"l4s2-s03-slow.wav","who":"Nour","text":"I'm Nour. Do you read a lot, or is this your first one?","ar":"أنا نور. بتقرأ كتير ولا ده أول واحد؟","tip":{"en":"Do you joins: /dʒə/.","ar":"Do you بتتصل: /dʒə/."},"start":9.26,"end":13.78},
 {"id":"s04","slow":"l4s2-s04-slow.wav","who":"Karim","text":"I do actually. I read on the metro every morning. What about you?","ar":"بقرأ في الحقيقة. بقرأ في المترو كل صباح. وإنتي؟","tip":{"en":"actually comes after the short answer.","ar":"actually بتيجي بعد الإجابة القصيرة."},"start":14.23,"end":18.75},
 {"id":"s05","slow":"l4s2-s05-slow.wav","who":"Nour","text":"Me too. But I don't read on the metro. It gets really crowded.","ar":"وأنا كمان. بس ما بقراش في المترو. بيتزحم قوي.","tip":{"en":"Me too, then a negative.","ar":"Me too، وبعدها نفي."},"start":19.2,"end":24.04},
 {"id":"s06","slow":"l4s2-s06-slow.wav","who":"Karim","text":"I don't either. I listen to music instead. Are you a big reader?","ar":"وأنا كمان لأ. أنا بسمع موسيقى بدالها. إنتي قارية كبيرة؟","tip":{"en":"I don't either agrees with the negative.","ar":"I don't either موافقة على النفي."},"start":24.49,"end":28.93},
 {"id":"s07","slow":"l4s2-s07-slow.wav","who":"Nour","text":"Not really. This is my second book this year, actually.","ar":"مش أوي. ده تاني كتاب ليا السنة دي في الحقيقة.","tip":{"en":"Not really is a soft no.","ar":"Not really رفض لطيف."},"start":29.38,"end":33.98},
 {"id":"s08","slow":"l4s2-s08-slow.wav","who":"Karim","text":"By the way, the queue is moving. Do you want to go first?","ar":"بالمناسبة، الطابور بيتحرك. تحبي تدخلي الأول؟","tip":{"en":"by the way opens a new, small point.","ar":"by the way بتفتح نقطة جديدة صغيرة."},"start":34.43,"end":37.87}
 ],
 src: { en: 'Lines from the recording you heard in the lecture, in the order they are spoken. The recording has no pause after each line, so the model for each line is the device voice; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في المحاضرة، بالترتيب. التسجيل مفيهوش وقفة بعد كل سطر، فالموديل بصوت الجهاز؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 3 ---------- */
/* Session 3 of Level 4 is the next part of: compliments as an opener, saying no in a friendly way,
 the hobbies on, and Sara and Greg talking about theirs. Read from the Level 4 Session 3 session. */
window.PREP = {
 "next": 3,
 "vocab": [
  {
   "en": "hobby",
   "ar": "هواية",
   "pct": 100,
   "ex": "What are Sara's hobbies?",
   "src": "session"
  },
  {
   "en": "photography",
   "ar": "التصوير",
   "pct": 90,
   "ex": "Are you into photography?",
   "src": "session"
  },
  {
   "en": "be into",
   "ar": "مهتم بـ",
   "pct": 80,
   "ex": "Are you into photography?",
   "src": "session"
  },
  {
   "en": "be good at",
   "ar": "شاطر في",
   "pct": 70,
   "ex": "Are you good at fixing things?",
   "src": "session"
  },
  {
   "en": "be interested in",
   "ar": "مهتم بـ",
   "pct": 60,
   "ex": "Are you interested in sports?",
   "src": "session"
  },
  {
   "en": "martial arts",
   "ar": "الفنون القتالية",
   "pct": 50,
   "ex": "Do you do any martial arts?",
   "src": "session"
  },
  {
   "en": "board games",
   "ar": "ألعاب الطاولة",
   "pct": 40,
   "ex": "Do you like to play board games?",
   "src": "session"
  },
  {
   "en": "fix things",
   "ar": "يصلّح حاجات",
   "pct": 30,
   "ex": "Are you good at fixing things?",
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
   "q": "Which word means \"هواية\"?",
   "o": [
    "photography",
    "be good at",
    "be into",
    "hobby"
   ],
   "a": 3,
   "why": {
    "en": "hobby means هواية.",
    "ar": "hobby معناها هواية."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"التصوير\"?",
   "o": [
    "be into",
    "photography",
    "hobby",
    "be good at"
   ],
   "a": 1,
   "why": {
    "en": "photography means التصوير.",
    "ar": "photography معناها التصوير."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"مهتم بـ\"?",
   "o": [
    "be good at",
    "be into",
    "hobby",
    "photography"
   ],
   "a": 1,
   "why": {
    "en": "be into means مهتم بـ.",
    "ar": "be into معناها مهتم بـ."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"شاطر في\"?",
   "o": [
    "be into",
    "photography",
    "be good at",
    "hobby"
   ],
   "a": 2,
   "why": {
    "en": "be good at means شاطر في.",
    "ar": "be good at معناها شاطر في."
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
   "who": "Hazem",
   "text": "Are you into photography?",
   "ar": "إنت بتحب التصوير؟",
   "audio": "prep-l4s2-s01.mp3"
  },
  {
   "who": "Mona",
   "text": "Not really. Board games are my hobby.",
   "ar": "مش قوي. ألعاب الطاولة هي هوايتي.",
   "audio": "prep-l4s2-s02.mp3"
  },
  {
   "who": "Hazem",
   "text": "I am good at fixing things, and interested in martial arts.",
   "ar": "أنا شاطر في التصليح، ومهتم بالفنون القتالية.",
   "audio": "prep-l4s2-s03.mp3"
  },
  {
   "who": "Mona",
   "text": "Then we have something in common.",
   "ar": "يبقى بينا حاجة مشتركة.",
   "audio": "prep-l4s2-s04.mp3"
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
   "en": "2 people speak: Hazem and Mona.",
   "ar": "2 أشخاص بيتكلموا: Hazem و Mona."
  }
 },
 "marks": [
  "hobbies",
  "photography",
  "be into",
  "be good at",
  "martial arts",
  "board games",
  "fix things",
  "interested in"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Hazem",
    "Mona",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Hazem speaks first.",
    "ar": "Hazem هو أول من يتكلم."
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
    "en": "Two people speak: Hazem and Mona.",
    "ar": "شخصان يتكلمان: Hazem وMona."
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
  "file": "l4s2-prep-v2.mp4",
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
    "en": "L4S1, L3S7",
    "ar": "جلسات فاتت"
   },
   "items": [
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
    },
    {
     "id": "l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g2",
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
     "id": "l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g3",
     "q": "A crêpe is kind of ___ a pancake.",
     "o": [
      "like",
      "as",
      "of",
      "from"
     ],
     "a": 0,
     "why": {
      "en": "The fixed phrase is kind of like.",
      "ar": "العبارة الثابتة هي kind of like."
     }
    },
    {
     "id": "l3s7-l3s6-l3s5-l3s4-l3s3-g1",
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
    "en": "L3S6, L3S5",
    "ar": "جلسات أقدم"
   },
   "items": [
    {
     "id": "l3s6-l3s5-l3s4-l3s3-g1",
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
     "id": "l3s6-l3s5-l3s4-l3s3-g2",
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
     "id": "l3s5-l3s4-l3s3-g1",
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
     "id": "l3s5-l3s4-l3s3-g2",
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
    "en": "L3S4, L3S3",
    "ar": "مستويات أقدم"
   },
   "items": [
    {
     "id": "l3s4-l3s3-g1",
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
     "id": "l3s4-l3s3-g2",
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
     "id": "l3s3-g1",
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
