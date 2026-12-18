/* EB1, Session 6. The content file for one session, fetched when a student opens it.
 Its own session from the EB1 folder: he/she/they, possessive adjectives, celebrities and family,
 plus EB1-PreSession6.
 src: "session" = taken from the EB1 Session 6 session
 "auth" = written for this session, in the same shape */
window.SESSION_KEY = 'eb1s6';
window.SESSION_LEVEL = 1;
window.SESSION_N = 6;
window.COURSE = 'EB1';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep', 'story'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

window.STUDY = [
 { id: 'how', type: 'how', src: 'auth',
 title: { en: 'How this session works', ar: 'كيف تعمل هذه الجلسة' },
 facts: [
 { k: { en: 'Your level', ar: 'مستواك' }, v: { en: 'A1, the last session of this level', ar: 'A1، آخر جلسة في هذا المستوى' } },
 { k: { en: 'This session', ar: 'هذه الجلسة' }, v: { en: 'He, she and they, and the words that show who owns what', ar: 'he وshe وthey، والكلمات اللي بتوضح ملكية مين' } },
 { k: { en: 'The words', ar: 'الكلمات' }, v: { en: 'Celebrity, football player, matches, exciting, singer, voice', ar: 'مشهور، لاعب كورة، مباريات، حماسي، مغنّي، صوت' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Do every part in order. Say every English sentence out loud.', ar: 'أنجز كل جزء بالترتيب. قُل كل جملة إنجليزية بصوت عالٍ.' } },
 { k: { en: 'The order', ar: 'الترتيب' }, v: { en: 'Lecture, grammar, words, listening, reading, writing, speaking, shadowing, preparation, then the story', ar: 'الشرح، ثم القواعد، ثم الكلمات، ثم الاستماع، ثم القراءة، ثم الكتابة، ثم التحدث، ثم التقليد، ثم التحضير، ثم القصة' } }
 ],
 rulesTitle: { en: 'Three things to remember', ar: 'ثلاثة أشياء تذكّرها' },
 rules: [
 { en: 'You do not need to understand every word. Understand the sentence.', ar: 'لست مضطراً لفهم كل كلمة. افهم الجملة.' },
 { en: 'Every answer shows the reason after you choose, in Arabic.', ar: 'كل إجابة تُظهر السبب بعد اختيارك، بالعربية.' },
 { en: 'Nothing here is timed. Take the time you need.', ar: 'لا شيء هنا محدد بوقت. خُذ وقتك.' }
 ] },

 { id: 'celebrity', type: 'phrases', src: 'session',
 title: { en: 'Talking about a famous person', ar: 'الكلام عن شخص مشهور' },
 lead: { en: 'Four lines for each person: the name, the job, the nationality, and why you like them.', ar: 'أربع جمل لكل شخص: الاسم، والوظيفة، والجنسية، وليه بتحبه.' },
 items: [
 { en: 'He is Johnny Depp.', ar: 'هو جوني ديب.' },
 { en: 'He is an actor.', ar: 'هو ممثل.' },
 { en: 'His movies are great.', ar: 'أفلامه تحفة.' },
 { en: 'He is American.', ar: 'هو أمريكي.' },
 { en: 'Her name is Adele.', ar: 'اسمها أديل.' },
 { en: 'She is a popular singer.', ar: 'هي مغنية مشهورة.' },
 { en: 'She is British.', ar: 'هي بريطانية.' },
 { en: 'Her voice is awesome.', ar: 'صوتها تحفة.' },
 { en: 'They are famous tennis players.', ar: 'هما لاعبو تنس مشهورين.' },
 { en: 'Their matches are always exciting.', ar: 'ماتشاتهم دايماً حماسية.' }
 ] },

 { id: 'poss', type: 'grammar', src: 'session',
 title: { en: 'Possessive adjectives', ar: 'ضمائر الملكية' },
 lead: { en: 'The word before a thing tells you whose it is. Read each pair out loud twice.', ar: 'من تمرين الجلسة. الكلمة اللي قبل الشيء بتقولك بتاع مين. اقرأ كل زوج بصوت عالٍ مرتين.' },
 rows: [
 { q: 'This is my uncle\'s dog.', a: 'It is his dog.' },
 { q: 'These are my sisters\' dolls.', a: 'These are their dolls.' },
 { q: 'These are Mary\'s clothes.', a: 'They are her clothes.' },
 { q: 'This is my father\'s wallet.', a: 'It is his wallet.' },
 { q: 'That is the dog\'s bone.', a: 'It is its bone.' },
 { q: 'Those are my horses\' hay.', a: 'Those are their hay.' },
 { q: 'That is my brothers\' room.', a: 'That is their room.' },
 { q: 'My best friend and I are fans.', a: 'Our favorite team is not very good.' }
 ],
 rules: [
 { en: 'his for a man, her for a woman, its for a thing.', ar: 'his للراجل، وher للست، وits للشيء.' },
 { en: 'their for two or more people, our for me and the others with me.', ar: 'their لاتنين أو أكثر، وour ليّا ولللي معايا.' },
 { en: 'The possessive never takes an apostrophe: his, her, their, our.', ar: 'ضمير الملكية من غير علامة ملكية: his و her و their و our.' }
 ] },

 { id: 'jason', type: 'clip', src: 'session',
 title: { en: 'Listen: Jason\'s blog', ar: 'استمع: بلوج جيسون' },
 lead: { en: 'The recording. Jason writes about four people he knows: a friend in a band, his best friend, his neighbour and his son, and his maths teacher.', ar: 'التسجيل. جيسون بيكتب عن أربع أشخاص يعرفهم: صاحب في فرقة، وأعز صاحب ليه، وجاره وابنه، ومدرّس الرياضيات.' },
 audio: 'eb1s6-jason.mp3',
 lines: [
 { en: 'This is Jenn, a friend from high school.', ar: 'دي جين، صاحبة من الثانوي.' },
 { en: 'She\'s very interesting. She\'s in a band!', ar: 'هي مثيرة للاهتمام جداً. هي في فرقة موسيقية!' },
 { en: 'This is me with my best friend, Ethan.', ar: 'ده أنا مع أعز صاحب ليا، إيثان.' },
 { en: 'He\'s lazy.', ar: 'هو كسول.' },
 { en: 'This is my neighbour and his son.', ar: 'ده جاري وابنه.' },
 { en: 'My neighbour is friendly and outgoing, but his son is quiet and shy.', ar: 'جاري ودود واجتماعي، لكن ابنه هادي وخجول.' },
 { en: 'My maths teacher\'s very smart.', ar: 'مدرّس الرياضيات بتاعي ذكي جداً.' },
 { en: 'And she\'s really nice, too. She\'s always fun in class.', ar: 'وهي لطيفة جداً كمان. دايماً ممتعة في الفصل.' }
 ] },

 { id: 'repeat', type: 'clip', src: 'session',
 title: { en: 'Listen and repeat: whose is it?', ar: 'استمع وكرّر: بتاع مين؟' },
 lead: { en: 'The recording. Listen once, then say each sentence with the recording.', ar: 'التسجيل لجمل الملكية. استمع مرة، ثم قُل كل جملة مع التسجيل.' },
 audio: 'eb1s6-repeat.mp3',
 lines: [
 { en: 'This is my uncle\'s dog. It is his dog.', ar: 'ده كلب عمي. ده كلبه.' },
 { en: 'These are my sisters\' dolls. These are their dolls.', ar: 'دول عرايس أخواتي. دول عراسيهم.' },
 { en: 'These are Mary\'s clothes. They are her clothes.', ar: 'دول هدوم ماري. دي هدومها.' },
 { en: 'This is my father\'s wallet. It is his wallet.', ar: 'ده محفظة أبويا. دي محفظته.' },
 { en: 'That is the dog\'s bone. It is its bone.', ar: 'دي عظمة الكلب. دي عظمته.' },
 { en: 'Those are my horses\' hay. Those are their hay.', ar: 'ده دريس حصني. ده دريسهم.' },
 { en: 'That is my brothers\' room. That is their room.', ar: 'دي أوضة إخواتي. دي أوضتهم.' }
 ] },

 { id: 'detail', type: 'phrases', src: 'session',
 title: { en: 'Give more details', ar: 'زود تفاصيل' },
 lead: { en: 'name, job, age, nationality, and why you like the person. Use one line for each.', ar: 'الاسم، والوظيفة، والسن، والجنسية، وليه بتحبه. استخدم سطر لكل واحدة.' },
 items: [
 { en: 'His name is Mohamed Salah.', ar: 'اسمه محمد صلاح.' },
 { en: 'He is a football player.', ar: 'هو لاعب كورة.' },
 { en: 'He is thirty-one years old.', ar: 'عنده واحد وتلاتين سنة.' },
 { en: 'He is Egyptian.', ar: 'هو مصري.' },
 { en: 'I like him because his matches are exciting.', ar: 'بحبه لأن ماتشاته حماسية.' },
 { en: 'Her voice is awesome.', ar: 'صوتها تحفة.' },
 { en: 'Their matches are always exciting.', ar: 'ماتشاتهم دايماً حماسية.' }
 ] },

 { id: 'family', type: 'phrases', src: 'session',
 title: { en: 'Tell me about your family', ar: 'احكي لي عن عيلتك' },
 lead: { en: 'The questions from the family card. Answer each one about your own family.', ar: 'أسئلة كارت العيلة جاوب كل واحد عن عيلتك.' },
 items: [
 { en: 'Tell me about your family.', ar: 'احكي لي عن عيلتك.' },
 { en: 'Who is your favorite person in your family? Why?', ar: 'مين أحب حد في عيلتك؟ وليه؟' },
 { en: 'What is your mother\'s name?', ar: 'اسم أمك إيه؟' },
 { en: 'What is your father\'s name?', ar: 'اسم أبوك إيه؟' },
 { en: 'Is your family big?', ar: 'عيلتك كبيرة؟' },
 { en: 'Is your brother a student?', ar: 'أخوك طالب؟' },
 { en: 'What is your brother\'s favorite food?', ar: 'أكلة أخوك المفضلة إيه؟' },
 { en: 'Are you happy with your family?', ar: 'انت مبسوط مع عيلتك؟' }
 ] },

 {
 "id": "possgame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: his, her, their, our, its",
 "ar": "لعبة: his و her و their و our و its"
 },
 "lead": {
 "en": "The possessive adjectives, practiced here on the sentences about its celebrities and families. Type the missing word.",
 "ar": "صفات الملكية بتتدرب هنا على جمل الجلسة نفسها عن المشاهير والعائلات. اكتب الكلمة الناقصة."
 },
 "rules": {
 "en": "Type one word in each gap, then check. One point for each right answer, and you can play again.",
 "ar": "اكتب كلمة واحدة في كل فراغ، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."
 },
 "qs": [
 {
 "q": "Johnny Depp is an actor. ___ films are great.",
 "a": "His",
 "why": {
 "en": "Johnny Depp is a man, so his.",
 "ar": "جوني ديب رجل، فـ his."
 }
 },
 {
 "q": "Adele is a singer. ___ voice is awesome.",
 "a": "Her",
 "why": {
 "en": "Adele is a woman, so her.",
 "ar": "أديل ست، فـ her."
 }
 },
 {
 "q": "They are famous tennis players. ___ matches are always exciting.",
 "a": "Their",
 "why": {
 "en": "They is more than one, so their.",
 "ar": "they لأكثر من واحد، فـ their."
 }
 },
 {
 "q": "We are in the same class. ___ teacher is Mr Ahmed.",
 "a": "Our",
 "why": {
 "en": "We takes our.",
 "ar": "we بتاخد our."
 }
 },
 {
 "q": "The cat sleeps in ___ cave.",
 "a": "Its",
 "why": {
 "en": "One animal or thing takes its.",
 "ar": "حيوان أو شيء واحد بياخد its."
 }
 },
 {
 "q": "Sara and Ali are my friends. ___ house is near the school.",
 "a": "Their",
 "why": {
 "en": "Two people, so their.",
 "ar": "اتنين أشخاص، فـ their."
 }
 },
 {
 "q": "I have a brother. ___ name is Omar.",
 "a": "His",
 "why": {
 "en": "Your brother is a man, so his.",
 "ar": "أخوك رجل، فـ his."
 }
 }
 ]
 },
 {
 "id": "celebrp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: your favourite celebrity, and your family",
 "ar": "تمثيل: مشاهيرك المفضلين وعائلتك"
 },
 "lead": {
 "en": "The discussion. One of you asks about the other's favourite celebrity and family, the other answers with his, her, their and our, then swap. The questions are the.",
 "ar": "المناقشة بتتعمل هنا. واحد يسأل عن المشهور المفضل وعن العائلة، والتاني يجاوب بـ his و her و their و our، وبعدين اتبادلوا. الأسئلة أسئلة الجلسة نفسها."
 },
 "rules": {
 "en": "English only. Use his, her, their or our in every answer. Tick each question when you have done it.",
 "ar": "إنجليزي بس. استخدم his أو her أو their أو our في كل إجابة. علّم على كل سؤال بعد ما تعمله."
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
 "brief": "Ask about the celebrity and the family.",
 "tasks": [
 "Ask: Who is your favourite celebrity?",
 "Ask: What is his or her name?",
 "Ask: Is he an actor or a singer?",
 "Ask: Where is he or she from?",
 "Ask: Why do you like him or her?",
 "Ask: Tell me about your family.",
 "Ask: Who is your favourite person in your family, and why?"
 ],
 "phrases": [
 "Who is your favourite celebrity?",
 "Where is he from?",
 "Tell me about your family."
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer with name, job, nationality, reason.",
 "tasks": [
 "Answer: My favourite celebrity is.",
 "Answer: His name is. / Her name is.",
 "Answer: He is an actor. / She is a singer.",
 "Answer: He is American. / She is British.",
 "Answer: I like him because his films are great.",
 "Answer: My family is. Our house is in.",
 "Answer: My favourite person is my mother. Her name is.",
 "Then swap roles and ask your partner."
 ],
 "phrases": [
 "His name is.",
 "Her name is.",
 "Their matches are exciting."
 ]
 }
 ]
 },

 { id: 'today', type: 'how', src: 'auth',
 title: { en: 'What you will do today', ar: 'ما ستفعله اليوم' },
 facts: [
 { k: { en: 'First', ar: 'أولاً' }, v: { en: 'Read the celebrity lines, the possessive sentences, Jason\'s blog and the family questions.', ar: 'اقرأ جمل المشاهير، وجمل الملكية، وبلوج جيسون، وأسئلة العيلة.' } },
 { k: { en: 'Then', ar: 'ثم' }, v: { en: 'Eight grammar questions and eight word questions, with the reason after each answer.', ar: 'تمانية أسئلة قواعد وتمانية أسئلة كلمات، مع السبب بعد كل إجابة.' } },
 { k: { en: 'After that', ar: 'بعد ذلك' }, v: { en: 'A new conversation at a family party, then a short text about a favorite person.', ar: 'محادثة جديدة في حفلة عائلية، ثم نص قصير عن شخص مفضل.' } },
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
 gBody: { en: 'Every question here tests grammar only: he, she and they, is and are, and the possessive words his, her, their and our. One short line each. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس القواعد فقط: he وshe وthey و is و are، وكلمات الملكية his و her و their و our. كل سؤال سطر قصير، وتظهر الإجابات والأسباب بعد الإرسال.' },
 vBody: { en: 'Every question here tests words only: the celebrity words and the family words. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس الكلمات فقط: كلمات المشاهير وكلمات العيلة. تظهر الإجابات والأسباب بعد الإرسال.' },
 items: [
 { id: 'g1', kind: 'mc', ctx: { en: 'About Adele', ar: 'عن أديل' }, q: 'Adele is a singer. ______ voice is awesome.', o: ['Her', 'His', 'Their', 'Our'], a: 0,
 why: { en: 'Adele is a woman, so her voice.', ar: 'أديل ست، فنقول her voice.' } },
 { id: 'g2', kind: 'mc', ctx: { en: 'About Johnny Depp', ar: 'عن جوني ديب' }, q: 'Johnny Depp is an actor. ______ movies are great.', o: ['His', 'Her', 'Their', 'Its'], a: 0,
 why: { en: 'Johnny Depp is a man, so his movies.', ar: 'جوني ديب راجل، فنقول his movies.' } },
 { id: 'g3', kind: 'mc', ctx: { en: 'Two tennis players', ar: 'لاعبان تنس' }, q: 'They are tennis players. ______ matches are exciting.', o: ['Their', 'His', 'Her', 'Our'], a: 0,
 why: { en: 'Two people take their.', ar: 'اتنين يأخذون their.' } },
 { id: 'g4', kind: 'mc', ctx: { en: 'You and me', ar: 'أنا وأنت' }, q: 'My best friend and I are fans. ______ team is not very good.', o: ['Our', 'Their', 'His', 'Her'], a: 0,
 why: { en: 'Me and my friend together take our.', ar: 'أنا وصاحبي مع بعض نأخذ our.' } },
 { id: 'g5', kind: 'mc', ctx: { en: 'A dog', ar: 'كلب' }, q: 'That is the dog\'s bone. It is ______ bone.', o: ['its', 'his', 'her', 'their'], a: 0,
 why: { en: 'A thing takes its.', ar: 'الشيء يأخذ its.' } },
 { id: 'g6', kind: 'mc', ctx: { en: 'About a singer', ar: 'عن مغنية' }, q: 'She ______ a popular singer.', o: ['is', 'are', 'am', 'be'], a: 0,
 why: { en: 'she takes is.', ar: 'she تأخذ is.' } },
 { id: 'g7', kind: 'mc', ctx: { en: 'About two people', ar: 'عن شخصين' }, q: 'They ______ famous tennis players.', o: ['are', 'is', 'am', 'be'], a: 0,
 why: { en: 'they takes are.', ar: 'they تأخذ are.' } },
 { id: 'g8', kind: 'mc', ctx: { en: 'A question', ar: 'سؤال' }, q: '______ is your favorite celebrity?', o: ['Who', 'What', 'Where', 'How'], a: 0,
 why: { en: 'We ask Who about a person.', ar: 'بنسأل بـ Who عن الشخص.' } },

 { id: 'v1', kind: 'mc', ctx: { en: 'A famous person', ar: 'شخص مشهور' }, q: 'My favorite ______ is Mohamed Salah.', o: ['celebrity', 'teacher', 'room', 'class'], a: 0,
 why: { en: 'A celebrity is a famous person.', ar: 'الـ celebrity هو الشخص المشهور.' } },
 { id: 'v2', kind: 'mc', ctx: { en: 'Mohamed Salah', ar: 'محمد صلاح' }, q: 'He is a football ______.', o: ['player', 'singer', 'actor', 'teacher'], a: 0,
 why: { en: 'Salah plays football, so he is a football player.', ar: 'صلاح بيلعب كورة، فهو football player.' } },
 { id: 'v3', kind: 'mc', ctx: { en: 'About a player', ar: 'عن لاعب' }, q: 'His ______ are exciting.', o: ['matches', 'voices', 'songs', 'movies'], a: 0,
 why: { en: 'A player plays matches.', ar: 'اللاعب بيلعب ماتشات.' } },
 { id: 'v4', kind: 'mc', ctx: { en: 'About a song', ar: 'عن أغنية' }, q: 'Her ______ is awesome.', o: ['voice', 'match', 'team', 'player'], a: 0,
 why: { en: 'A singer has a voice.', ar: 'المغنية عندها صوت.' } },
 { id: 'v5', kind: 'mc', ctx: { en: 'Adele', ar: 'أديل' }, q: 'She is a popular ______.', o: ['singer', 'actor', 'player', 'teacher'], a: 0,
 why: { en: 'Adele sings, so she is a singer.', ar: 'أديل بتغني، فهي singer.' } },
 { id: 'v6', kind: 'mc', ctx: { en: 'About a film', ar: 'عن فيلم' }, q: 'Johnny Depp is an ______.', o: ['actor', 'singer', 'player', 'engineer'], a: 0,
 why: { en: 'He acts in films, so he is an actor.', ar: 'هو بيمثل في أفلام، فهو actor.' } },
 { id: 'v7', kind: 'mc', ctx: { en: 'Your family', ar: 'عيلتك' }, q: 'My favorite ______ is my mother.', o: ['person', 'match', 'voice', 'movie'], a: 0,
 why: { en: 'A mother is a person.', ar: 'الأم شخص.' } },
 { id: 'v8', kind: 'mc', ctx: { en: 'About a team', ar: 'عن فريق' }, q: 'Their ______ are always exciting.', o: ['matches', 'voices', 'names', 'rooms'], a: 0,
 why: { en: 'A team plays matches.', ar: 'الفريق بيلعب ماتشات.' } }
 ]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: at a family party",
  "ar": "الاستماع: في حفلة عائلية"
 },
 "sub": {
  "en": "A new conversation, then five questions.",
  "ar": "محادثة جديدة، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "Two cousins talk about the people at a family party: one is a singer, one is a football player, and one is a teacher. It is not the conversation from the lecture: new people, new place, the same English.",
  "ar": "اتنين من العيلة بيتكلموا عن الناس في حفلة عائلية: واحدة مغنية، وواحد لاعب كورة، وواحد مدرّس. هذه ليست محادثة الشرح: أشخاص جدد ومكان جديد، ونفس الإنجليزية."
 },
 "src": {
  "en": "Written for this session, using he, she, they and the possessive words from the lecture.",
  "ar": "مكتوبة لهذه الجلسة، وتستخدم he وshe وthey وكلمات الملكية من الشرح."
 },
 "pass": 0.6,
 "people": {
  "Yasmin": {
   "en": "Yasmin",
   "ar": "ياسمين"
  },
  "Omar": {
   "en": "Omar",
   "ar": "عمر"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "Listen for three things: who the singer is, whose matches are exciting, and where the party is.",
    "ar": "استمع لتلاتة أشياء: مين المغنية، وماتشات مين الحماسية، والحفلة فين."
   },
   "phrase": "Who is that woman near the door?",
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
    "en": "\"Who is\" joins as /huːwɪz/, and a wh-question falls at the end.",
    "ar": "«Who is» بتتقال /huːwɪz/، وسؤال who بينزل في آخره."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "eb1s6-talk.mp3",
  "note": {
   "en": "Play it twice before the questions.",
   "ar": "شغّلها مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "start": 0,
    "end": 2.4,
    "who": "Yasmin",
    "text": "Who is that woman near the door?",
    "ar": "مين الست اللي عند الباب؟",
    "tip": {
     "en": "The question rises on door.",
     "ar": "السؤال يرتفع على door."
    }
   },
   {
    "id": "l2",
    "start": 2.65,
    "end": 6.53,
    "who": "Omar",
    "text": "That is my aunt Layla. She is a singer.",
    "ar": "دي خالتي ليلى. هي مغنية.",
    "tip": {
     "en": "Stress AUNT and SING.",
     "ar": "شدّد على AUNT و SING."
    }
   },
   {
    "id": "l3",
    "start": 6.78,
    "end": 8.54,
    "who": "Yasmin",
    "text": "Is her voice good?",
    "ar": "صوتها حلو؟",
    "tip": {
     "en": "Short question, rising at the end.",
     "ar": "سؤال قصير يرتفع في النهاية."
    }
   },
   {
    "id": "l4",
    "start": 8.79,
    "end": 11.75,
    "who": "Omar",
    "text": "Yes, it is. Her voice is awesome.",
    "ar": "أيوه. صوتها تحفة.",
    "tip": {
     "en": "Fall on awesome.",
     "ar": "أنزل على awesome."
    }
   },
   {
    "id": "l5",
    "start": 12,
    "end": 15.16,
    "who": "Yasmin",
    "text": "And who is the tall man with the children?",
    "ar": "ومين الراجل الطويل اللي مع الأطفال؟",
    "tip": {
     "en": "Rise on children.",
     "ar": "ارفع صوتك على children."
    }
   },
   {
    "id": "l6",
    "start": 15.41,
    "end": 22.01,
    "who": "Omar",
    "text": "He is my cousin Hany. He is a football player, and his matches are exciting.",
    "ar": "ده ابن عمي هاني. هو لاعب كورة، وماتشاته حماسية.",
    "tip": {
     "en": "Two short sentences; stress MATCHES.",
     "ar": "جملتان قصيرتان، وشدّد على MATCHES."
    }
   },
   {
    "id": "l7",
    "start": 22.26,
    "end": 24.82,
    "who": "Yasmin",
    "text": "Their children are very quiet.",
    "ar": "عيالهم هادية جداً.",
    "tip": {
     "en": "Stress QUIET.",
     "ar": "شدّد على QUIET."
    }
   },
   {
    "id": "l8",
    "start": 25.07,
    "end": 28.71,
    "who": "Omar",
    "text": "Yes, they are shy. But they are happy today.",
    "ar": "أيوه، هما خجولين. بس هما مبسوطين النهاردة.",
    "tip": {
     "en": "But lifts the sentence; happy falls.",
     "ar": "But ترفع الجملة، و happy تنزل."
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
    "At a family party",
    "At school",
    "At the gym",
    "At a concert"
   ],
   "a": 0,
   "why": {
    "en": "The situation: a family party, with cousins and aunts.",
    "ar": "الموقف: حفلة عائلية، فيها ولاد العم والخالات."
   }
  },
  {
   "id": "q2",
   "item": "who",
   "q": {
    "en": "Who is Layla?",
    "ar": "من هي ليلى؟"
   },
   "o": [
    "Omar's aunt, a singer",
    "Omar's teacher",
    "Yasmin's sister",
    "A football player"
   ],
   "a": 0,
   "why": {
    "en": "Omar says \"That is my aunt Layla. She is a singer.\"",
    "ar": "عمر يقول إنها خالته ليلى وإنها مغنية."
   }
  },
  {
   "id": "q3",
   "item": "job",
   "q": {
    "en": "What is Hany's job?",
    "ar": "ما وظيفة هاني؟"
   },
   "o": [
    "A football player",
    "A singer",
    "A teacher",
    "A student"
   ],
   "a": 0,
   "why": {
    "en": "Omar says \"He is a football player.\"",
    "ar": "عمر يقول إنه لاعب كورة."
   }
  },
  {
   "id": "q4",
   "item": "kids",
   "q": {
    "en": "How are Hany's children?",
    "ar": "كيف حال عيال هاني؟"
   },
   "o": [
    "Quiet and shy, but happy today",
    "Loud and angry",
    "Sad and tired",
    "Sick"
   ],
   "a": 0,
   "why": {
    "en": "Yasmin says they are very quiet, and Omar says they are shy but happy today.",
    "ar": "ياسمين تقول إنهم هاديين، وعمر يقول إنهم خجولين بس مبسوطين النهاردة."
   }
  },
  {
   "id": "q5",
   "item": "voice",
   "q": {
    "en": "What does Omar say about Layla's voice?",
    "ar": "ماذا يقول عمر عن صوت ليلى؟"
   },
   "o": [
    "It is awesome",
    "It is not good",
    "It is very quiet",
    "He does not know"
   ],
   "a": 0,
   "why": {
    "en": "He says \"Her voice is awesome.\"",
    "ar": "يقول \"Her voice is awesome.\""
   }
  }
 ]
};

/* ---------- 4. READING ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'My favorite person', ar: 'أحب شخص عندي' },
 text: [
 'My name is Salma and this is my family.',
 'My father is a teacher. He is forty-five, and his students love him.',
 'My mother is a nurse. Her voice is quiet, and she is very kind.',
 'My brother Adel is a football player. His matches are always exciting, and he is never tired.',
 'My favorite person is my grandmother. She is seventy, she is not very tall, and her stories are awesome.',
 'Their house is in the village, and we visit them every Friday.'
 ],
 textAr: [
 'اسمي سلمى ودي عيلتي.',
 'أبويا مدرّس. عنده خمسة وأربعين سنة، وطلابه بيحبوه.',
 'أمي ممرضة. صوتها هادي، وهي طيبة جداً.',
 'أخويا عادل لاعب كورة. ماتشاته دايماً حماسية، وهو مش بيتعب أبداً.',
 'أحب شخص عندي هو تيتا. عندها سبعين سنة، ومش طويلة قوي، وحكاياتها تحفة.',
 'بيتهم في القرية، وبنزورهم كل جمعة.'
 ],
 qs: [
 { id: 'r1', q: 'What is Salma\'s father\'s job?', qAr: 'ما وظيفة أبو سلمى؟', o: ['A teacher', 'A nurse', 'A football player', 'A singer'], a: 0,
 why: { en: 'The text says "My father is a teacher."', ar: 'النص يقول إن أباها مدرّس.' } },
 { id: 'r2', q: 'Who is the nurse?', qAr: 'من الممرضة؟', o: ['Her mother', 'Her grandmother', 'Her sister', 'Salma'], a: 0,
 why: { en: 'The text says "My mother is a nurse."', ar: 'النص يقول إن أمها ممرضة.' } },
 { id: 'r3', q: 'What are Adel\'s matches like?', qAr: 'كيف ماتشات عادل؟', o: ['Always exciting', 'Very slow', 'Boring', 'Short'], a: 0,
 why: { en: 'The text says "His matches are always exciting."', ar: 'النص يقول إن ماتشاته دايماً حماسية.' } },
 { id: 'r4', q: 'Who is Salma\'s favorite person?', qAr: 'من أحب شخص عند سلمى؟', o: ['Her grandmother', 'Her father', 'Her brother', 'Her mother'], a: 0,
 why: { en: 'The text says "My favorite person is my grandmother."', ar: 'النص يقول إن أحب شخص عندها تيتا.' } },
 { id: 'r5', q: 'When do they visit the village?', qAr: 'متى يزورون القرية؟', o: ['Every Friday', 'Every Monday', 'Every summer', 'Every day'], a: 0,
 why: { en: 'The text says "we visit them every Friday."', ar: 'النص يقول إنهم بيزوروهم كل جمعة.' } }
 ],
 personal: { minWords: 10, en: 'Write two sentences about your favorite person. Use his or her.', ar: 'اكتب جملتين عن أحب شخص عندك. استخدم his أو her.' },
 personalHint: { en: 'Your teacher will read this.', ar: 'معلمك سيقرأ هذا.' }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 5, minWords: 25, needPhrases: 2,
 prompt: { en: 'Write five sentences about your family and your favorite celebrity.', ar: 'اكتب خمس جمل عن عيلتك ومشهورك المفضل.' },
 help: [
 { en: 'Start with your family: mother, father, brother or sister.', ar: 'ابدأ بعيلتك: الأم، أو الأب، أو الأخ، أو الأخت.' },
 { en: 'Then name your favorite celebrity and the job.', ar: 'ثم اذكر مشهورك المفضل ووظيفته.' },
 { en: 'Finish with why you like them, and use his or her.', ar: 'اختم بليه بتحبه، واستخدم his أو her.' }
 ],
 starters: ['My family is …', 'My mother is a …', 'My favorite celebrity is …', 'He is a …', 'Her … is awesome.'],
 phrases: ['my family is', 'my mother', 'my favorite celebrity is', 'he is a', 'she is a', 'his', 'her'],
 modelAr: [
 'عيلتي كبيرة.',
 'أمي مدرّسة.',
 'مشهوري المفضل محمد صلاح.',
 'هو لاعب كورة.',
 'ماتشاته حماسية.'
 ],
 model: [
 'My family is big.',
 'My mother is a teacher.',
 'My favorite celebrity is Mohamed Salah.',
 'He is a football player.',
 'His matches are exciting.'
 ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 15, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'Tell me about your family in three sentences.', qAr: 'احكي لي عن عيلتك في تلات جمل.', use: ['My family is …', 'My father is …', 'My mother is …'], model: 'My family is big. My father is a driver and my mother is a teacher.', modelAr: 'عيلتي كبيرة. أبويا سواق وأمي مدرّسة.' },
 { id: 's2', q: 'Who is your favorite celebrity? Say the name and the job.', qAr: 'مين مشهورك المفضل؟ قُل الاسم والوظيفة.', use: ['My favorite celebrity is …', 'He is a …', 'She is a …'], model: 'My favorite celebrity is Mohamed Salah. He is a football player.', modelAr: 'مشهوري المفضل محمد صلاح. هو لاعب كورة.' },
 { id: 's3', q: 'Why do you like that person? Use his or her.', qAr: 'ليه بتحب الشخص ده؟ استخدم his أو her.', use: ['His … are …', 'Her … is …'], model: 'I like him because his matches are exciting and he is always happy.', modelAr: 'بحبه لأن ماتشاته حماسية وهو دايماً مبسوط.' },
 { id: 's4', q: 'Who is your favorite person in your family, and why?', qAr: 'مين أحب حد في عيلتك، وليه؟', use: ['My favorite person is …', 'Because …'], model: 'My favorite person is my grandmother, because her stories are awesome.', modelAr: 'أحب شخص عندي تيتا، لأن حكاياتها تحفة.' },
 { id: 's5', q: 'Describe two people in your class: one is quiet, one is funny.', qAr: 'وصف اتنين في فصلك: واحد هادي وواحد مضحك.', use: ['He is …', 'She is …', 'They are …'], model: 'Ahmed is quiet and shy. Mona is funny, and her jokes are great.', modelAr: 'أحمد هادي وخجول. منى مضحكة، ونكتها حلوة.' }
 ],
 tips: [
 { en: 'Say the English first, slowly. Arabic is only for thinking.', ar: 'قل الإنجليزية أولاً وببطء. العربية للتفكير فقط.', modelAr: 'ابدأ بالاسم، ثم الوظيفة، ثم السبب.' },
 { en: 'his for a man, her for a woman, their for two or more.', ar: 'his للراجل، وher للست، وtheir لاتنين أو أكثر.' },
 { en: 'If you stop, start again with the name. Keep going.', ar: 'إذا توقفت، ابدأ من الاسم مرة أخرى. واصل.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'eb1s6-talk.mp3',
 lines: [
 { id: 'l01', slow: 'eb1s6-l01-slow.wav', start: 0.00, end: 2.40, who: 'Yasmin', text: 'Who is that woman near the door?', ar: 'مين الست اللي عند الباب؟',
 tip: { en: 'The voice rises on door.', ar: 'الصوت يرتفع على door.' } },
 { id: 'l02', slow: 'eb1s6-l02-slow.wav', start: 2.93, end: 4.62, who: 'Omar', text: 'That is my aunt Layla.', ar: 'دي خالتي ليلى.',
 tip: { en: 'Stress AUNT and LAY.', ar: 'شدّد على AUNT و LAY.' } },
 { id: 'l03', slow: 'eb1s6-l03-slow.wav', start: 5.11, end: 6.23, who: 'Omar', text: 'She is a singer.', ar: 'هي مغنية.',
 tip: { en: 'One block, falling at the end.', ar: 'كتلة واحدة تنزل في النهاية.' } },
 { id: 'l04', slow: 'eb1s6-l04-slow.wav', start: 6.78, end: 8.54, who: 'Yasmin', text: 'Is her voice good?', ar: 'صوتها حلو؟',
 tip: { en: 'Short, rising at the end.', ar: 'قصير ويرتفع في النهاية.' } },
 { id: 'l05', slow: 'eb1s6-l05-slow.wav', start: 10.54, end: 11.43, who: 'Omar', text: 'Her voice is awesome.', ar: 'صوتها تحفة.',
 tip: { en: 'Fall on awesome.', ar: 'أنزل على awesome.' } },
 { id: 'l06', slow: 'eb1s6-l06-slow.wav', start: 12.00, end: 15.16, who: 'Yasmin', text: 'Who is the tall man with the children?', ar: 'مين الراجل الطويل اللي مع الأطفال؟',
 tip: { en: 'Rise on children.', ar: 'ارفع صوتك على children.' } },
 { id: 'l07', slow: 'eb1s6-l07-slow.wav', start: 15.70, end: 21.59, who: 'Omar', text: 'He is my cousin Hany. He is a football player, and his matches are exciting.', ar: 'ده ابن عمي هاني. هو لاعب كرة قدم، وماتشاته حماسية.',
 tip: { en: 'Stress MATCHES.', ar: 'شدّد على MATCHES.' } },
 { id: 'l08', slow: 'eb1s6-l08-slow.wav', start: 25.35, end: 28.33, who: 'Omar', text: 'Yes, they are shy. But they are happy today.', ar: 'أيوه، هما خجولين. بس مبسوطين النهاردة.',
 tip: { en: 'But lifts the sentence; happy falls.', ar: 'But ترفع الجملة، و happy تنزل.' } }
 ],
 src: { en: 'The same new conversation you heard in Listening: Yasmin and Omar at the family party.', ar: 'نفس المحادثة الجديدة التي سمعتها في الاستماع: ياسمين وعمر في الحفلة العائلية.' }
};

/* ---------- 8. PREPARATION FOR THE NEXT LEVEL ---------- */
window.PREP = {
 "next": "exam",
 "title": {
  "en": "Before the exam",
  "ar": "قبل الامتحان"
 },
 "lead": {
  "en": "Six words from the pre-session page, and the seven sentences that use them. Say each one out loud three times.",
  "ar": "ست كلمات من جزء التحضير، والسبع جمل اللي تستخدمها. قُل كل واحدة بصوت عالٍ تلات مرات."
 },
 "vocab": [
  {
   "en": "celebrity",
   "ar": "مشهور / مشهورة",
   "pct": 100,
   "ex": "Who is your favorite celebrity?",
   "src": "session"
  },
  {
   "en": "football player",
   "ar": "لاعب كورة",
   "pct": 100,
   "ex": "He is a football player.",
   "src": "session"
  },
  {
   "en": "matches",
   "ar": "مباريات",
   "pct": 100,
   "ex": "His matches are exciting.",
   "src": "session"
  },
  {
   "en": "exciting",
   "ar": "حماسي / مثير",
   "pct": 100,
   "ex": "His matches are exciting.",
   "src": "session"
  },
  {
   "en": "singer",
   "ar": "مغنّي / مغنّية",
   "pct": 100,
   "ex": "She is a popular singer.",
   "src": "session"
  },
  {
   "en": "voice",
   "ar": "صوت",
   "pct": 100,
   "ex": "Her voice is awesome.",
   "src": "session"
  }
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Adel",
    "Rami",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Adel speaks first.",
    "ar": "Adel هو أول من يتكلم."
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
    "en": "Two people speak: Adel and Rami.",
    "ar": "شخصان يتكلمان: Adel وRami."
   }
  }
 ],
 "errorNote": {
  "en": "The mistake we hear most: \"Her is a singer\" for a man, or \"his\" for a woman. Look at the person first, then choose his or her.",
  "ar": "الغلطة الأشهر: تقول her لراجل أو his لست. بص على الشخص الأول، وبعدين اختار his أو her."
 },
 "pass": 0.7,
 "quiz": [
  {
   "id": "pq1",
   "q": "My favorite ______ is Mohamed Salah.",
   "o": [
    "celebrity",
    "teacher",
    "singer",
    "room"
   ],
   "a": 0,
   "why": {
    "en": "A famous person is a celebrity.",
    "ar": "الشخص المشهور هو celebrity."
   }
  },
  {
   "id": "pq2",
   "q": "______ matches are exciting.",
   "o": [
    "His",
    "Her",
    "Their",
    "Our"
   ],
   "a": 0,
   "why": {
    "en": "For one man we say his matches.",
    "ar": "لراجل واحد بنقول his matches."
   }
  },
  {
   "id": "pq3",
   "q": "Her ______ is awesome.",
   "o": [
    "voice",
    "match",
    "team",
    "player"
   ],
   "a": 0,
   "why": {
    "en": "A singer has a voice.",
    "ar": "المغنية عندها صوت."
   }
  }
 ],
 "readingTitle": {
  "en": "A new conversation with the words for the exam",
  "ar": "محادثة جديدة بكلمات الامتحان"
 },
 "marks": [],
 "dialogue": [
  {
   "who": "Adel",
   "text": "Who is your favourite celebrity?",
   "ar": "مين المشهور المفضل عندك؟",
   "audio": "prep-eb1s6-s01.mp3"
  },
  {
   "who": "Rami",
   "text": "A football player. His matches are exciting.",
   "ar": "لاعب كورة. ماتشاته مشوقة.",
   "audio": "prep-eb1s6-s02.mp3"
  },
  {
   "who": "Adel",
   "text": "My favourite is a singer with a strong voice.",
   "ar": "المفضل عندي مغنية صوتها قوي.",
   "audio": "prep-eb1s6-s03.mp3"
  },
  {
   "who": "Rami",
   "text": "Good choice.",
   "ar": "اختيار حلو.",
   "audio": "prep-eb1s6-s04.mp3"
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
   "en": "2 people speak: Adel and Rami.",
   "ar": "2 أشخاص بيتكلموا: Adel و Rami."
  }
 },
 "task": {
  "en": "Write your five sentences again from memory, then check them against your writing part.",
  "ar": "اكتب جملك الخمس من الذاكرة، ثم قارنها بما كتبته في جزء الكتابة."
 },
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {
   "en": "Before the exam",
   "ar": "قبل الامتحان"
  },
  "file": "eb1s6-prep-v2.mp4",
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

/* ---------- 9. THE STORY, PART SIX ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 {
 id: 'p6', session: 6, file: 'story-p6.mp4', poster: 'story-p6.jpg',
 line: { en: 'The donkey scratches the ground', ar: 'الحمار بيحك الأرض' },
 qs: [
 { id: 'p6q1', q: 'Where do Mansour and the donkey walk?', o: ['To the house', 'To the market', 'To the sea', 'To the school'], a: 0,
 why: { en: 'The story says "Mansour and the donkey walk to the house."', ar: 'القصة تقول إن منصور والحمار مشوا للبيت.' } },
 { id: 'p6q2', q: 'What does Mansour want to do?', o: ['Marry Marissa', 'Buy a new donkey', 'Sell the house', 'Find his money'], a: 0,
 why: { en: 'The story says "I want to marry Marissa."', ar: 'القصة تقول إنه عايز يتجوز ماريزا.' } },
 { id: 'p6q3', q: 'What does the donkey do when it is not hungry and not thirsty?', o: ['It scratches the ground again', 'It sleeps', 'It runs away', 'It eats the hay'], a: 0,
 why: { en: 'The story says "It just scratches the ground again."', ar: 'القصة تقول إنه بيحك الأرض تاني.' } },
 { id: 'p6q4', q: 'What does Mansour give the donkey?', o: ['Some hay and some water', 'Some bread', 'Some coins', 'A new house'], a: 0,
 why: { en: 'He gives it some hay, then some water.', ar: 'يدي له دريس، وبعدين ميه.' } },
 { id: 'p6q5', q: 'What does Mansour ask the donkey at the end?', o: ['Are you telling me something?', 'Are you hungry?', 'Are you thirsty?', 'Where is the money?'], a: 0,
 why: { en: 'The last caption is "\'Are you telling me something?\' asks Mansour."', ar: 'آخر جملة في القصة: "Are you telling me something؟"' } }
 ]
 }
 ]
};

/* Spaced retrieval: old language, new situations. */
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
     "id": "d1b",
     "type": "choose",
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
     "id": "d1c",
     "type": "correct",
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
     "id": "d1d",
     "type": "gap",
     "q": "\"Do you watch his ___?\"  \"Yes, every Saturday.\"",
     "o": [
      "matches",
      "songs",
      "letters",
      "members"
     ],
     "a": 0,
     "why": {
      "en": "A football player plays in matches.",
      "ar": "لاعب الكورة بيلعب ماتشات."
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
     "q": "At the ticket desk: \"What is your ___ name?\"  \"It is Shaheen.\"",
     "o": [
      "last",
      "first",
      "full",
      "middle"
     ],
     "a": 0,
     "why": {
      "en": "\"Shaheen\" is the family name, so the question asks for the last name.",
      "ar": "\"Shaheen\" اسم العائلة، فالسؤال بيطلب الاسم الأخير."
     }
    },
    {
     "id": "d3b",
     "type": "choose",
     "q": "The form asks how to reach the buyer. \"My ___ number is 0111 903 4420.\"",
     "o": [
      "phone",
      "letter",
      "match",
      "member"
     ],
     "a": 0,
     "why": {
      "en": "A number with eleven digits is a phone number.",
      "ar": "رقم من حداشر رقم هو رقم تليفون."
     }
    },
    {
     "id": "d3c",
     "type": "correct",
     "q": "Which question asks for the email correctly?",
     "o": [
      "What is your email?",
      "What are your email?",
      "Who is your email?",
      "Where is your email?"
     ],
     "a": 0,
     "why": {
      "en": "The question needs is before your email.",
      "ar": "السؤال محتاج is قبل your email."
     }
    },
    {
     "id": "d3d",
     "type": "gap",
     "q": "Four friends buy tickets in the morning and five in the evening. That is ___ tickets.",
     "o": [
      "eight",
      "nine",
      "ten",
      "seven"
     ],
     "a": 1,
     "why": {
      "en": "Four and five make nine.",
      "ar": "أربعة وخمسة يساووا تسعة."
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
   "Outside the stadium, Sabah sells programmes before the match. Each buyer writes a last name and a phone number on a small form, so she can call them about the next game.",
   "Her favourite player is a goalkeeper from Brazil, and she keeps his photograph behind the counter. Four people buy a programme in the morning and five in the evening. She watches the second half from the top of the stand."
  ],
  "qs": [
   {
    "q": "What does each buyer write on the form?",
    "o": [
     "A last name and a phone number",
     "An email address only",
     "The name of the goalkeeper",
     "The price of a ticket"
    ],
    "a": 0,
    "why": {
     "en": "The passage says each buyer writes a last name and a phone number.",
     "ar": "النص بيقول كل مشتري بيكتب اسم عائلة ورقم تليفون."
    }
   },
   {
    "q": "Who is Sabah's favourite player?",
    "o": [
     "A singer from Brazil",
     "A goalkeeper from Brazil",
     "A teacher at the school",
     "Her brother"
    ],
    "a": 1,
    "why": {
     "en": "The passage says her favourite player is a goalkeeper from Brazil.",
     "ar": "النص بيقول لاعبها المفضل حارس مرمى من البرازيل."
    }
   },
   {
    "q": "How many programmes does she sell that day?",
    "o": [
     "Four",
     "Five",
     "Nine",
     "Two"
    ],
    "a": 2,
    "why": {
     "en": "Four in the morning and five in the evening make nine.",
     "ar": "أربعة الصبح وخمسة بالليل يساووا تسعة."
    }
   }
  ]
 },
 "sourceLine": {
  "en": "the last session and earlier sessions of this level",
  "ar": "الجلسة اللي فاتت وجلسات أقدم من نفس المستوى"
 }
};
