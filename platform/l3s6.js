/* Level 3, Session 6. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l3s6';
window.SESSION_LEVEL = 3;
window.SESSION_N = 6;
/* English Land, Level 3, Session 6. and D, then Looking back.
 src: "session" = from Session6-lvl3.file, "session-t" = transcribed from a picture,
 "audio" = from the recordings, "auth" = written for this session. */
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
 n: 6,
 title: { en: 'My first: looking back', ar: 'أول مرة: ننظر لورا' },
 unit: { en: 'Looking back — My first', ar: 'الوحدة 11: ننظر لورا — الدرس A: أول مرة' }
 },
 sessions: [
 { n: 1, title: { en: 'Introduction', ar: 'مقدمة' }, src: 'session' },
 { n: 2, title: { en: 'Session 2', ar: 'الجلسة 2' }, src: 'session' },
 { n: 3, title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' }, src: 'session' },
 { n: 4, title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' }, src: 'session' },
 { n: 5, title: { en: 'A busy week: news, good and bad', ar: 'أسبوع مشغول: أخبار حلوة ووحشة' }, src: 'session' },
 { n: 6, title: { en: 'My first: looking back', ar: 'أول مرة: ننظر لورا' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'pics', src: 'session',
 title: { en: 'Warm-up: the firsts you remember', ar: 'التحضير: أول مرة فاكرها' },
 lead: { en: 'This session opens with three pictures, below: my first friend, my first home, my first pet. In pairs, say what you remember about each one, and then about other firsts: your first teacher, your first job, your first trip. Use the past of be: it was, they were, it was not.', ar: 'الجلسة بيبدأ بتلات صور: أول صاحب، وأول بيت، وأول حيوان. في أزواج، قول فاكر إيه عن كل واحدة، وبعدين عن أول مرة تانية: أول مدرس، وأول شغل، وأول سفر. واستخدم ماضي be: it was و they were و it was not.' },
 figs: [
 { img: 'img-l3s6-firsts.png',
 cap: { en: 'My first friend, my first home, my first pet, and the question under them: what do you remember about these things?', ar: 'أول صاحب، وأول بيت، وأول حيوان، والسؤال تحتهم: فاكر إيه عن الحاجات دي؟' } }
 ],
 ask: ['What do you remember about your first friend?', 'What do you remember about your first home?', 'Did you have a pet? What was its name?', 'Who was your first English teacher?', 'What was your first job, or your first day at work?'],
 tell: ['Tell the class one thing your partner remembers.', 'Which first was the happiest, and which was the hardest?'] },

 { id: 'pics1', type: 'pics', src: 'session',
 title: { en: 'Three firsts, three pictures', ar: 'تلات أول مرة، تلات صور' },
 lead: { en: 'The page: my first friend, my first home, my first pet, and the question under it: what do you remember about these things?', ar: 'الأول صاحب، وأول بيت، وأول حيوان، والسؤال تحتها: فاكر إيه عن الحاجات دي؟' },
 figs: [
 { img: 'img-l3s6-firsts.png',
 cap: { en: 'My first friend, my first home, my first pet. Before you begin: what do you remember about these things? What other firsts do you remember?', ar: 'أول صاحب وأول بيت وأول حيوان. قبل ما تبدأ: فاكر إيه عن الحاجات دي؟ وفاكر أول مرة إيه تانية؟' } }
 ],
 },

 { id: 'pics2', type: 'pics', src: 'session-t',
 title: { en: 'Jenna\'s week, in the past', ar: 'أسبوع جينا في الماضي' },
 lead: { en: 'The page. Eight pairs of sentences about Jenna\'s week, and in each pair one sentence is positive and one is negative. This is the past with did not: she saw a movie, she didn\'t see a play.', ar: ' تمانية أزواج من الجمل عن أسبوع جينا، وفي كل زوج جملة مثبتة وجملة منفية. ده الماضي بـ did not: she saw a movie و she didn\'t see a play.' },
 figs: [
 { img: 'img-l3s6-planner.png',
 cap: { en: 'Complete the sentences about Jenna with the simple past of buy, do, go, have, make, read, see and write.', ar: 'كمل الجمل عن جينا بالماضي البسيط لـ buy و do و go و have و make و read و see و write.' } }
 ],
 },

 { id: 'clip1', type: 'clip', src: 'audio',
 title: { en: 'The recording: do you remember your first teacher?', ar: 'التسجيل: فاكر أول مدرس ليك؟' },
 lead: { en: 'The recording. Two students talk about firsts: Ryan\'s first teacher and Melissa\'s first job. Listen for was and were: she was strict, we were all quiet, I was only sixteen.', ar: 'التسجيل نفسه. طالبين بيتكلموا عن أول مرة: أول مدرس لريان وأول شغل لميليسا. اسمع was و were: she was strict و we were all quiet و I was only sixteen.' },
 audio: 'l3s6-a1.mp3',
 lines: [
 { en: 'We interviewed two students about some firsts in their lives. Do you remember your first teacher?', ar: 'قابلنا طالبين وسألناهم عن أول مرة في حياتهم. فاكر أول مدرس ليك؟' },
 { en: 'Kind of. I remember her name was Ms. Johnson and that we were all scared of her.', ar: 'تقريباً. فاكر إن اسمها كان مس جونسون وإن كلنا كنا خايفين منها.' },
 { en: 'Was she strict? Yeah, she was very strict. It was awful. I was so unhappy that year. I was only five.', ar: 'كانت متشددة؟ أيوه، كانت متشددة جداً. كان فظيع. كنت تعبان قوي السنة دي. كان عندي خمس سنين بس.' },
 { en: 'The other kids weren\'t too happy either. We were all very quiet in her class.', ar: 'والأطفال التانيين ما كانوش مبسوطين كمان. كلنا كنا ساكتين جداً في فصلها.' },
 { en: 'Do you remember your first job? Yeah. I had a part-time job in a restaurant. I was a server. I was young, only 16.', ar: 'فاكر أول شغل ليك؟ أيوه. كان عندي شغل بارت تايم في مطعم. كنت ويتر. كنت صغير، ستاشر سنة بس.' },
 { en: 'I remember that on my first day things were really busy and I was very nervous.', ar: 'فاكرة إن في أول يوم كان الشغل مليان قوي وكنت متوترة جداً.' },
 { en: 'I made a lot of embarrassing mistakes and my boss wasn\'t too pleased.', ar: 'عملت أخطاء محرجة كتير ومديري ما كانش مبسوط.' },
 { en: 'What about the customers? Were they nice? Yes, they were. I guess because I was new.', ar: 'والزباين؟ كانوا لطفاء؟ أيوه كانوا. أظن لأني كنت جديد.' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: the past of be, and past questions', ar: 'القواعد: ماضي be وأسئلة الماضي' },
 lead: { en: 'This session turns on two things. The past of be is was and were, and the negative is wasn\'t and weren\'t: she was strict, we weren\'t happy, were they nice? And a past question about a trip uses did with the plain verb: where did you go, what did you do, how long were you there?', ar: 'الجلسة دي مبنية على حاجتين. ماضي be هو was و were، والنفي wasn\'t و weren\'t: she was strict و we weren\'t happy و were they nice؟ وسؤال الماضي عن رحلة بيستخدم did مع الفعل الأساسي: where did you go و what did you do و how long were you there؟' },
 rows: [
 { q: 'I was only five.',
 a: { en: 'I, he, she and it take was.', ar: 'I و he و she و it بياخدوا was.' } },
 { q: 'We were all very quiet in her class.',
 a: { en: 'You, we and they take were.', ar: 'you و we و they بياخدوا were.' } },
 { q: 'She was very strict. It was awful.',
 a: { en: 'was + an adjective describes how it was.', ar: 'was + صفة بتوصف الحاجة كانت إزاي.' } },
 { q: 'The other kids weren\'t too happy either.',
 a: { en: 'The negative is wasn\'t and weren\'t.', ar: 'النفي wasn\'t و weren\'t.' } },
 { q: 'Were they nice? Yes, they were.',
 a: { en: 'A question with be puts was or were first, and the short answer repeats it.', ar: 'السؤال بـ be بيبدأ بـ was أو were، والإجابة القصيرة بتعيدها.' } },
 { q: 'Where did you go exactly? We went to Hawaii.',
 a: { en: 'A past question with did takes the plain verb; the answer uses the past.', ar: 'سؤال الماضي بـ did بياخد الفعل الأساسي، والإجابة بالماضي.' } },
 { q: 'What was the weather like? It was hot.',
 a: { en: 'What was it like? asks for a description, and the answer is was + adjective.', ar: 'What was it like? بتسأل عن وصف، والإجابة was + صفة.' } }
 ],
 rules: [
 { en: 'was: I, he, she, it. were: you, we, they.', ar: 'was مع I و he و she و it، و were مع you و we و they.' },
 { en: 'Negative: wasn\'t, weren\'t. Question: Was she strict? Were they nice?', ar: 'النفي wasn\'t و weren\'t. والسؤال Was she strict؟ Were they nice؟' },
 { en: 'Short answers with be: Yes, she was. No, they weren\'t.', ar: 'الإجابات القصيرة بـ be: Yes, she was و No, they weren\'t.' },
 { en: 'Past questions about a trip: Where did you go? What did you do? How long were you there?', ar: 'أسئلة الماضي عن رحلة: Where did you go؟ What did you do؟ How long were you there؟' },
 { en: 'How was your vacation? and What was the weather like? are the two questions the next recording answers.', ar: 'How was your vacation? و What was the weather like? هما السؤالين اللي التسجيل الجاي بيجاوبهم.' }
 ], },

 { id: 'clip2', type: 'clip', src: 'audio',
 title: { en: 'The recording: Jason\'s vacation', ar: 'التسجيل: أجازة جيسون' },
 lead: { en: 'The recording. Jason is back from Hawaii and a colleague asks him four questions about the trip. Listen for the questions with did and for the answers in the past.', ar: 'التسجيل نفسه. جيسون رجع من هاواي وزميل بيسأله أربع أسئلة عن الرحلة. اسمع الأسئلة بـ did والإجابات في الماضي.' },
 audio: 'l3s6-a2.mp3',
 lines: [
 { en: 'Great picture. When did you get back? Last night.', ar: 'صورة حلوة. رجعت إمتى؟ امبارح بالليل.' },
 { en: 'So, how was your vacation? Oh, it was wonderful.', ar: 'إيه أخبار الأجازة؟ كانت رائعة.' },
 { en: 'Where did you go exactly? We went to Hawaii.', ar: 'رحت فين بالظبط؟ رحنا هاواي.' },
 { en: 'Wow. What was the weather like? It was hot, but not too hot.', ar: 'واو. الجو كان إيه؟ كان حر، بس مش حر قوي.' },
 { en: 'So, what did you do there? We went to the beach every day, and I went parasailing.', ar: 'عملتوا إيه هناك؟ رحنا البحر كل يوم، وأنا عملت باراسيلينج.' },
 { en: 'I didn\'t want to come home. Well, I\'m glad you did. I have a ton of work for you.', ar: 'ما كنتش عايز أرجع. طيب أنا مبسوط إنك رجعت. عندي شغل كتير ليك.' }
 ] },

 { id: 'clip3', type: 'clip', src: 'audio',
 title: { en: 'The recording: memories of trips', ar: 'التسجيل: ذكريات رحلات' },
 lead: { en: 'The recording. Six people remember a trip, and each one uses get: got lost, got scared, got a camera, got sick, got along, got his autograph, got a sunburn. Listen for what happened in each one.', ar: 'التسجيل نفسه. ست أشخاص بيفتكروا رحلة، وكل واحد بيستخدم get: got lost و got scared و got a camera و got sick و got along و got his autograph و got a sunburn. اسمع حصل إيه في كل واحدة.' },
 audio: 'l3s6-a3.mp3',
 lines: [
 { en: 'I went hiking with a friend in Peru and we got lost. We got really scared when it got dark.', ar: 'رحت هايكنج مع صاحب في بيرو وضعنا. خفنا قوي لما الدنيا ظلمت.' },
 { en: 'I got a new camera from my mom for my trip to Africa.', ar: 'خدت كاميرا جديدة من أمي لرحلتي لأفريقيا.' },
 { en: 'I got sick on our honeymoon right after we got married.', ar: 'مرضت في شهر العسل بعد جوازنا على طول.' },
 { en: 'I went on a trip across Canada with a friend. It was awful. We didn\'t get along.', ar: 'رحت رحلة عبر كندا مع صاحب. كانت فظيعة. ما اتفقناش.' },
 { en: 'I went to see a band in Miami. I met the lead singer and I got his autograph.', ar: 'رحت أشوف باند في ميامي. قابلت المطرب الرئيسي وخدت توقيعه.' },
 { en: 'I went snorkeling in Thailand. It was great, but I got a bad sunburn.', ar: 'رحت سنوركلينج في تايلاند. كانت رائعة، بس اتحرقت من الشمس جامد.' }
 ] },

 { id: 'pics3', type: 'pics', src: 'session-t',
 title: { en: 'Read and sum up: Friday, May 28', ar: 'اقرا ولخص: الجمعة 28 مايو' },
 lead: { en: 'This session ends with a blog post. Peter Miller writes about a crazy day: he woke up early, fell asleep again, missed the start of his exam, and the teacher never came. Read it and sum it up in three sentences, in the past.', ar: 'الجلسة بينتهي ببوست بلوج من النص. بيتر ميلر بيكتب عن يوم مجنون: صحي بدري، ونام تاني، وفوّت بداية الامتحان، والمدرس ما جاش. اقراه ولخصه في تلات جمل في الماضي.' },
 figs: [
 { img: 'img-l3s6-blog.png',
 cap: { en: 'The blog post for Friday, May 28, by Peter Miller, about his first exam day and his birthday.', ar: 'بوست الجمعة 28 مايو لبيتر ميلر، عن يوم امتحانه وعيد ميلاده.' } }
 ],
 },

 { id: 'talk', type: 'class', src: 'session',
 title: { en: 'Discussion: your firsts', ar: 'مناقشة: أول مرة عندك' },
 lead: { en: 'This session closes with a discussion. Tell the class about a first of your own, and answer the questions the class asks. Use was and were for the description and the past for the events.', ar: 'الجلسة بيقفل بمناقشة. احكي للفصل عن أول مرة عندك، وجاوب أسئلة الفصل. استخدم was و were للوصف والماضي للأحداث.' },
 ask: ['What was your first day at school like?', 'Who was your first friend, and are you still in touch?', 'What was the first trip you remember? How old were you?', 'Were you a quiet child or a loud one?', 'What was the first thing you bought with your own money?'],
 tell: ['Tell the class one first you remember well.', 'Say what it was like in three sentences: it was, we were, they weren\'t.'] },

 {
 "id": "begame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: was, were, wasn't, weren't",
 "ar": "لعبة: was و were و wasn't و weren't"
 },
 "lead": {
 "en": "The past of be. Choose the missing word in each sentence about firsts.",
 "ar": "كارت القواعد في الجلسة هو ماضي فعل be. الجمل دي مبنية على كلام التسجيلات عن أول مرة، وانت تختار الكلمة الناقصة."
 },
 "rules": {
 "en": "Type one word in each gap, then check. One point for each right answer, and you can play again.",
 "ar": "اكتب كلمة واحدة في كل فراغ، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."
 },
 "qs": [
 {
 "q": "Ryan's first teacher ___ very kind to him.",
 "a": "was",
 "why": {
 "en": "One person in the past takes was.",
 "ar": "شخص واحد في الماضي بياخد was."
 }
 },
 {
 "q": "Melissa's first job ___ in a restaurant.",
 "a": "was",
 "why": {
 "en": "One job, one person: was.",
 "ar": "وظيفة واحدة وشخص واحد: was."
 }
 },
 {
 "q": "Jason ___ in Hawaii last week.",
 "a": "was",
 "why": {
 "en": "Jason is one person, so was.",
 "ar": "جيسون شخص واحد، فـ was."
 }
 },
 {
 "q": "The beaches ___ beautiful.",
 "a": "were",
 "why": {
 "en": "Beaches is plural, so were.",
 "ar": "beaches جمع، فـ were."
 }
 },
 {
 "q": "His friends ___ not at the airport.",
 "a": "were",
 "why": {
 "en": "Friends is plural: they were not there.",
 "ar": "friends جمع: they were not there."
 }
 },
 {
 "q": "I ___ not at school yesterday.",
 "a": "was",
 "why": {
 "en": "With I the past is was, and the negative is wasn't.",
 "ar": "مع I الماضي was، والنفي wasn't."
 }
 },
 {
 "q": "___ you at home last night?",
 "a": "Were",
 "why": {
 "en": "A past question with you starts with were.",
 "ar": "سؤال في الماضي مع you بيبدأ بـ were."
 }
 },
 {
 "q": "Where ___ you go on vacation?",
 "a": "did",
 "why": {
 "en": "A past question with a main verb takes did.",
 "ar": "سؤال في الماضي مع فعل أساسي بياخد did."
 }
 },
 {
 "q": "What ___ the weather like?",
 "a": "was",
 "why": {
 "en": "The weather is one thing, so was.",
 "ar": "الطقس شيء واحد، فـ was."
 }
 },
 {
 "q": "They ___ not go to the beach. It rained.",
 "a": "did",
 "why": {
 "en": "The negative past of go is didn't go.",
 "ar": "النفي في الماضي لـ go هو didn't go."
 }
 }
 ]
 },
 {
 "id": "firstsrp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: tell the class about a first",
 "ar": "تمثيل: احكي للفصل عن أول مرة"
 },
 "lead": {
 "en": "A discussion about firsts, in pairs: your first teacher, your first job, and a first you remember. Then swap and tell the class one thing about your partner.",
 "ar": "الجلسة بيقفل الجلسة بمناقشة عن أول مرة. بتتعمل هنا في أزواج بأسئلة الجلسة نفسها: أول مدرس، وأول شغل، وأول مرة تفتكرها. وبعدين اتبادلوا وقولوا للفصل حاجة عن زميلكم."
 },
 "rules": {
 "en": "English only. Use was, were and did in your answers. Tick each step when you have done it.",
 "ar": "إنجليزي بس. استخدم was و were و did في إجاباتك. علّم على كل خطوة بعد ما تعملها."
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
 "brief": "Ask about firsts.",
 "tasks": [
 "Ask: Do you remember your first teacher? What was he or she like?",
 "Ask: What was your first job or your first school like?",
 "Ask: Where were you, and how old were you?",
 "Ask: Do you have a similar situation to Ryan or Melissa? Tell me about it."
 ],
 "phrases": [
 "Do you remember your first.?",
 "What was it like?",
 "Where were you?"
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer with was and were.",
 "tasks": [
 "Answer about your first teacher: who, and what he or she was like.",
 "Answer about your first job or school.",
 "Say where you were and how old you were.",
 "Tell one first of your own, in three sentences.",
 "Then swap roles and ask A."
 ],
 "phrases": [
 "My first teacher was.",
 "I was. years old.",
 "It was."
 ]
 }
 ]
 },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Speaking: the speaking questions again, this time about your first job or your first trip.', ar: 'تحدث: أسئلة التحدث تاني، والمرة دي عن أول شغل أو أول سفر ليك.' },
 { en: 'Listen to the recording again and answer the two questions this session asks: why was Ryan scared, and why was Melissa nervous?', ar: 'اسمع تسجيل تاني وجاوب السؤالين اللي النص بيسألهم: ليه ريان كان خايف، وليه ميليسا كانت متوترة؟' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Write five firsts of your own in the past: your first teacher, your first job, your first trip.', ar: 'اكتب خمس أول مرة عندك في الماضي: أول مدرس، وأول شغل، وأول سفر.' },
 { en: 'Shadowing: the recording, the two students talking about their firsts.', ar: 'التقليد الصوتي: تسجيل، الطالبين اللي بيتكلموا عن أول مرة عندهم.' }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Grammar only: was and were, wasn\'t and weren\'t, short answers with be, and past questions about a trip.', ar: 'قواعد بس: was و were و wasn\'t و weren\'t، والإجابات القصيرة بـ be، وأسئلة الماضي عن رحلة.' },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: 'Words only: firsts, first jobs, and the trip memories from the recording.', ar: 'كلمات بس: أول مرة، وأول شغل، وذكريات الرحلات من تسجيل.' },
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "was / were",
  "q": "I ___ only five years old that year.",
  "o": [
   "was",
   "were",
   "am",
   "did"
  ],
  "a": 0,
  "why": "I takes was in the past.",
  "ar": "I بتاخد was في الماضي.",
  "w": [
   "",
   "Were goes with you, we and they.",
   "Am is the present, and that year is past.",
   "Did needs a main verb after it."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "was / were",
  "q": "We ___ all very quiet in her class.",
  "o": [
   "were",
   "was",
   "are",
   "did"
  ],
  "a": 0,
  "why": "We takes were.",
  "ar": "we بتاخد were.",
  "w": [
   "",
   "Was goes with I, he, she and it, not with we.",
   "Are is the present, and the class was in the past.",
   "Did needs a main verb after it."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "was / were",
  "q": "She ___ very strict.",
  "o": [
   "was",
   "were",
   "is",
   "did"
  ],
  "a": 0,
  "why": "She takes was.",
  "ar": "she بتاخد was.",
  "w": [
   "",
   "Were goes with you, we and they.",
   "Is is the present, and the sentence is about the past.",
   "Did needs a main verb after it."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "was / were",
  "q": "The other kids ___ too happy.",
  "o": [
   "weren't",
   "wasn't",
   "aren't",
   "don't"
  ],
  "a": 0,
  "why": "The negative of were is weren't, and kids is plural.",
  "ar": "نفي were هو weren't، و kids جمع.",
  "w": [
   "",
   "Wasn't goes with one person or thing.",
   "Aren't is the present.",
   "Don't needs a main verb."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "was / were",
  "q": "My boss ___ too pleased with my mistakes.",
  "o": [
   "wasn't",
   "weren't",
   "isn't",
   "didn't"
  ],
  "a": 0,
  "why": "My boss is one person, so the negative is wasn't.",
  "ar": "مديرك شخص واحد، فالنفي wasn't.",
  "w": [
   "",
   "Weren't goes with two or more.",
   "Isn't is the present.",
   "Didn't needs a main verb, and pleased is an adjective here."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "was / were",
  "q": "\"___ they nice?\" \"Yes, they ___.\"",
  "o": [
   "Were / were",
   "Was / was",
   "Were / was",
   "Did / did"
  ],
  "a": 0,
  "why": "They takes were in the question and in the short answer.",
  "ar": "they بتاخد were في السؤال وفي الإجابة القصيرة.",
  "w": [
   "",
   "Was goes with one person or thing, not with they.",
   "The short answer must match the question: were with they.",
   "Did would need a main verb, and nice is an adjective."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "was / were",
  "q": "Where ___ you go exactly?",
  "o": [
   "did",
   "was",
   "were",
   "do"
  ],
  "a": 0,
  "why": "Go is a main verb, so the past question takes did.",
  "ar": "go فعل أساسي، فسؤال الماضي بياخد did.",
  "w": [
   "",
   "Was cannot stand before a main verb.",
   "Were cannot stand before a main verb either.",
   "Do is the present, and the trip is over."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "was / were",
  "q": "What ___ the weather like?",
  "o": [
   "was",
   "were",
   "did",
   "is"
  ],
  "a": 0,
  "why": "The weather is one thing, so it takes was.",
  "ar": "الطقس حاجة واحدة، فبياخد was.",
  "w": [
   "",
   "Were goes with two or more things.",
   "Did needs a main verb, and the sentence has like, not a verb.",
   "Is is the present, and the trip is over."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "was / were",
  "q": "How long ___ you there?",
  "o": [
   "were",
   "was",
   "did",
   "are"
  ],
  "a": 0,
  "why": "You takes were.",
  "ar": "you بتاخد were.",
  "w": [
   "",
   "Was goes with I, he, she and it.",
   "Did needs a main verb, and there is none here.",
   "Are is the present."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "past questions",
  "q": "What ___ you do on your vacation?",
  "o": [
   "did",
   "was",
   "were",
   "do"
  ],
  "a": 0,
  "why": "Do is a main verb, so the past question takes did.",
  "ar": "do فعل أساسي، فسؤال الماضي بياخد did.",
  "w": [
   "",
   "Was cannot stand before a main verb.",
   "Were cannot stand before a main verb.",
   "Do is the present, and the vacation is over."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "past questions",
  "q": "\"Did you get back last night?\" \"Yes, I ___.\"",
  "o": [
   "did",
   "was",
   "were",
   "got"
  ],
  "a": 0,
  "why": "The short answer repeats the auxiliary: yes, I did.",
  "ar": "الإجابة القصيرة بتعيد الفعل المساعد: yes, I did.",
  "w": [
   "",
   "Was answers a question with was.",
   "Were answers a question with were.",
   "Got repeats the whole verb; the short answer repeats only the auxiliary."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "was / were",
  "q": "Last year we went to Hawaii. The trip ___ wonderful.",
  "o": [
   "was",
   "were",
   "did",
   "is"
  ],
  "a": 0,
  "why": "The trip is one thing, so it takes was.",
  "ar": "الرحلة حاجة واحدة، فبتاخد was.",
  "w": [
   "",
   "Were goes with two or more things.",
   "Did needs a main verb, and wonderful is an adjective.",
   "Is is the present, and the trip was last year."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Firsts",
  "q": "Your first teacher was very ___: she gave a lot of homework and nobody talked.",
  "o": [
   "strict",
   "nervous",
   "exhausted",
   "wonderful"
  ],
  "a": 0,
  "why": "A teacher who makes and enforces rules is strict.",
  "ar": "المعلمة اللي بتعمل قواعد وبتطبقها هي strict.",
  "w": [
   "",
   "Nervous means worried, and it describes how you feel, not the rules.",
   "Exhausted means very tired.",
   "Wonderful means very good, and the sentence describes rules."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Firsts",
  "q": "Before an exam you feel ___.",
  "o": [
   "nervous",
   "strict",
   "quiet",
   "awful"
  ],
  "a": 0,
  "why": "Worried before an exam is nervous.",
  "ar": "القلق قبل الامتحان هو nervous.",
  "w": [
   "",
   "Strict describes a person who enforces rules.",
   "Quiet means making no noise.",
   "Awful means very bad, and the sentence is about a feeling."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Firsts",
  "q": "You work a few hours a day, not all week. It is a ___ job.",
  "o": [
   "part-time",
   "full-time",
   "first-time",
   "one-time"
  ],
  "a": 0,
  "why": "A job of a few hours a day is part-time.",
  "ar": "الشغل اللي ساعات قليلة في اليوم هو part-time.",
  "w": [
   "",
   "Full-time is the whole week.",
   "First-time describes the first occasion, not the hours.",
   "One-time describes something that happened once, not a job of a few hours."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Firsts",
  "q": "In a restaurant, the person who brings the food is a ___.",
  "o": [
   "server",
   "customer",
   "boss",
   "chef"
  ],
  "a": 0,
  "why": "The person who brings the food is the server.",
  "ar": "اللي بيجيب الأكل هو server.",
  "w": [
   "",
   "A customer is the person who eats.",
   "A boss is the manager.",
   "A chef cooks the food, but does not bring it to the table."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Trips",
  "q": "You walk a long way in the mountains. You go ___.",
  "o": [
   "hiking",
   "snorkeling",
   "parasailing",
   "camping"
  ],
  "a": 0,
  "why": "A long walk in the mountains is hiking.",
  "ar": "المشي الطويل في الجبال هو hiking.",
  "w": [
   "",
   "Snorkeling is swimming with a mask and looking under the water.",
   "Parasailing is flying behind a boat.",
   "Camping is sleeping in a tent."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Trips",
  "q": "You cannot find the way. You get ___.",
  "o": [
   "lost",
   "sick",
   "married",
   "tired"
  ],
  "a": 0,
  "why": "When you cannot find the way, you get lost.",
  "ar": "لما متعرفش الطريق، تبقى got lost.",
  "w": [
   "",
   "Sick means ill.",
   "Married means having a husband or wife.",
   "Tired means needing sleep."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Trips",
  "q": "You swim with a mask and look under the water. It is ___.",
  "o": [
   "snorkeling",
   "hiking",
   "camping",
   "parasailing"
  ],
  "a": 0,
  "why": "Swimming with a mask to look under the water is snorkeling.",
  "ar": "العوم بقناع والنظر تحت المية هو snorkeling.",
  "w": [
   "",
   "Hiking is walking in the mountains.",
   "Camping is sleeping in a tent.",
   "Parasailing is flying behind a boat, above the water."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Trips",
  "q": "The sun burns your skin. You get a bad ___.",
  "o": [
   "sunburn",
   "autograph",
   "vacation",
   "souvenir"
  ],
  "a": 0,
  "why": "Skin burned by the sun is sunburn.",
  "ar": "الجلد اللي بيتحرق من الشمس هو sunburn.",
  "w": [
   "",
   "An autograph is a famous person's signature.",
   "A vacation is the trip itself.",
   "A souvenir is something you buy to remember the trip."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Trips",
  "q": "A famous singer writes his name for you. You get his ___.",
  "o": [
   "autograph",
   "sunburn",
   "picture",
   "souvenir"
  ],
  "a": 0,
  "why": "A famous person's signature is an autograph.",
  "ar": "توقيع المشهور هو autograph.",
  "w": [
   "",
   "Sunburn is burned skin.",
   "A picture is a photograph or a drawing.",
   "A souvenir is something you buy to remember a trip."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Trips",
  "q": "You and your friend are happy together. You ___.",
  "o": [
   "get along",
   "get lost",
   "get sick",
   "get married"
  ],
  "a": 0,
  "why": "Being happy together is getting along.",
  "ar": "إنكم مبسوطين مع بعض يعني get along.",
  "w": [
   "",
   "Get lost means you cannot find the way.",
   "Get sick means you become ill.",
   "Get married means you have a wedding."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Trips",
  "q": "You fly through the air over the sea behind a boat. It is ___.",
  "o": [
   "parasailing",
   "snorkeling",
   "hiking",
   "camping"
  ],
  "a": 0,
  "why": "Flying behind a boat over the sea is parasailing.",
  "ar": "الطيران ورا مركب فوق البحر هو parasailing.",
  "w": [
   "",
   "Snorkeling is under the water, not in the air.",
   "Hiking is walking in the mountains.",
   "Camping is sleeping in a tent."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Trips",
  "q": "A holiday trip is a ___.",
  "o": [
   "vacation",
   "server",
   "sunburn",
   "customer"
  ],
  "a": 0,
  "why": "A holiday trip is a vacation.",
  "ar": "رحلة الإجازة هي vacation.",
  "w": [
   "",
   "A server is the person who brings food.",
   "Sunburn is burned skin.",
   "A customer is the person who buys."
  ]
 }
]
};

/* ---------- 3. LISTENING ---------- */
/* A conversation written for the platform. The recording. */
window.LISTEN = {
 "title": {
  "en": "Listening: two firsts, and Nada and Amir's first day",
  "ar": "الاستماع: أول مرتين، وأول يوم لنضى وأمير"
 },
 "lead": {
  "en": "Two recordings. The deck's own first: Ryan on his first teacher, Melissa on her first job, with was and were throughout. Then a new conversation on the same language.",
  "ar": "تسجيلين. الأول بتاع الديك: رايان عن أول مدرّسة، وميليسا عن أول شغل، وكله بـ was و were. وبعدين محادثة جديدة على نفس اللغة."
 },
 "src": {
  "en": "Written for this session, using was and were, past questions with did, and the first-job words from the lecture.",
  "ar": "مكتوبة للجلسة دي، وبتستخدم was و were وأسئلة الماضي بـ did وكلمات أول شغل من المحاضرة."
 },
 "people": {
  "Nada": {
   "en": "Nada",
   "ar": "ندى"
  },
  "Amir": {
   "en": "Amir",
   "ar": "أمير"
  },
  "Ryan": {
   "en": "Ryan",
   "ar": "رايان"
  },
  "Melissa": {
   "en": "Melissa",
   "ar": "ميليسا"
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
    "en": "Nada started a new job last week. Amir started his first job ten years ago. Listen for how each first day was, what went wrong for each one, and who helped them.",
    "ar": "ندى بدأت شغل جديد الأسبوع اللي فات. أمير بدأ أول شغل ليه عشر سنين. اسمع أول يوم كل واحد كان إزاي، وحصل إيه وحش لكل واحد، ومين ساعدهم."
   },
   "phrase": "Hard, honestly. The first day was awful. I was so nervous that I forgot everybody's name.",
   "line": "l02",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"was\" is weak inside the sentence, /wəz/, and the stress falls on \"awful\" and \"nervous\".",
    "ar": "«was» ضعيفة جوه الجملة /wəz/، والنبرة على awful و nervous."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلمات بتتصل إزاي"
   },
   "body": {
    "en": "Two things to hear. First, was and were are weak inside a sentence: /wəz/ and /wə/, so \"it was awful\" sounds like \"it wuz awful\" and \"we were busy\" like \"we wuh busy\". The stress falls on the word that carries the meaning: AWFUL, BUSY. Second, a past question joins too: \"what did you\" is /wɒdʒə/ and \"did you\" is /dɪdʒə/, so \"Did you like it?\" sounds like \"didja like it\".",
    "ar": "حاجتين تسمعهم. الأول: was و were ضعاف جوة الجملة: /wəz/ و /wə/، فـ it was awful بتتقال it wuz awful و we were busy بتتقال we wuh busy. والنبر على الكلمة اللي فيها المعنى: AWFUL و BUSY. التاني: سؤال الماضي بيتصل كمان: what did you بتتقال /wɒdʒə/ و did you بتتقال /dɪdʒə/، فـ Did you like it؟ بتتقال didja like it."
   },
   "phrase": "What did you do then?",
   "line": "l08",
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
    "en": "\"did you\" runs together as /dɪdʒə/, and the wh-question falls at the end.",
    "ar": "«did you» بتتقال /dɪdʒə/، وسؤال wh بينزل في آخره."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The answers",
    "ar": "الإجابات"
   },
   "body": {
    "en": "Both of them answer a past question in the past, and both of them answer a question about be with was or were: Were they nice? Yes, they were. Listen for which answer goes with which question.",
    "ar": "الاتنين بيجاوبوا سؤال الماضي بالماضي، والاتنين بيجاوبوا سؤال be بـ was أو were: Were they nice؟ Yes, they were. اسمع أنهي إجابة مع أنهي سؤال."
   },
   "phrase": "Were the people nice to you?",
   "line": "l03",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"Were\" is weak, /wə/, and the yes/no question rises at the end.",
    "ar": "«Were» ضعيفة /wə/، وسؤال أيوه/لأ بيطلع في آخره."
   }
  }
 ],
 "dlg": {
  "audio": "l3s6-listen.mp3",
  "tts": true,
  "note": {
   "en": "Two recordings. First the deck's own: Ryan remembers his first teacher and Melissa her first job. Then a new conversation on the same language.",
   "ar": "تسجيلين. الأول بتاع الديك: رايان بيفتكر أول مدرّسة ليه وميليسا أول شغل ليها. وبعدين محادثة جديدة على نفس اللغة."
  },
  "lines": [
   {
    "id": "l01",
    "who": "Amir",
    "text": "So, how was your first week?",
    "ar": "إيه أخبار أول أسبوع ليكي؟",
    "tip": {
     "en": "was is weak: /wəz/.",
     "ar": "was ضعيفة: /wəz/."
    },
    "start": 0.35,
    "end": 2.79
   },
   {
    "id": "l02",
    "who": "Nada",
    "text": "Hard, honestly. The first day was awful. I was so nervous that I forgot everybody's name.",
    "ar": "صعب بصراحة. أول يوم كان فظيع. كنت متوترة لدرجة إني نسيت أسماء كل الناس.",
    "tip": {
     "en": "The stress falls on AWFUL and NERVOUS.",
     "ar": "النبر على AWFUL و NERVOUS."
    },
    "start": 3.14,
    "end": 9.1
   },
   {
    "id": "l03",
    "who": "Amir",
    "text": "Were the people nice to you?",
    "ar": "كانوا الناس لطفاء معاكي؟",
    "tip": {
     "en": "Were at the start of the question, voice up.",
     "ar": "Were في أول السؤال، والصوت يرتفع."
    },
    "start": 9.45,
    "end": 11.21
   },
   {
    "id": "l04",
    "who": "Nada",
    "text": "Yes, they were. A woman called Salma showed me everything and she was very patient.",
    "ar": "أيوه كانوا. ست اسمها سلمى وراتني كل حاجة وكانت صبورة جداً.",
    "tip": {
     "en": "Yes, they were: the short answer repeats were.",
     "ar": "Yes, they were: الإجابة القصيرة بتعيد were."
    },
    "start": 11.56,
    "end": 17.96
   },
   {
    "id": "l05",
    "who": "Amir",
    "text": "My first day was bad too. I was sixteen and I worked as a server in a restaurant.",
    "ar": "أول يوم ليا كان وحش كمان. كان عندي ستاشر سنة واشتغلت ويتر في مطعم.",
    "tip": {
     "en": "was bad, was sixteen, worked: three past forms.",
     "ar": "was bad و was sixteen و worked: تلات صيغ ماضي."
    },
    "start": 18.31,
    "end": 23.75
   },
   {
    "id": "l06",
    "who": "Nada",
    "text": "Did you make mistakes?",
    "ar": "عملت أخطاء؟",
    "tip": {
     "en": "Did you joins: /dɪdʒə/.",
     "ar": "Did you بتتصل: /dɪdʒə/."
    },
    "start": 24.1,
    "end": 25.46
   },
   {
    "id": "l07",
    "who": "Amir",
    "text": "A lot. I dropped a plate in front of the whole restaurant and my boss wasn't happy at all.",
    "ar": "كتير. وقعت طبق قدام المطعم كله ومديري ما كانش مبسوط خالص.",
    "tip": {
     "en": "wasn't happy: the negative of was.",
     "ar": "wasn't happy: نفي was."
    },
    "start": 25.81,
    "end": 31.69
   },
   {
    "id": "l08",
    "who": "Nada",
    "text": "What did you do then?",
    "ar": "عملت إيه ساعتها؟",
    "tip": {
     "en": "What did you joins: /wɒdʒə/.",
     "ar": "What did you بتتصل: /wɒdʒə/."
    },
    "start": 32.04,
    "end": 33.48
   },
   {
    "id": "l09",
    "who": "Amir",
    "text": "I said sorry and I cleaned it up. Then an old waiter helped me and we got along well after that.",
    "ar": "اتأسفت ونضفت. وبعدين ويتر كبير ساعدني واتفقنا كويس بعد كده.",
    "tip": {
     "en": "got along: get becomes got in the past.",
     "ar": "got along: get بتبقى got في الماضي."
    },
    "start": 33.83,
    "end": 40.95
   },
   {
    "id": "l10",
    "who": "Nada",
    "text": "So a bad first day is normal. Good. I feel better now.",
    "ar": "يعني أول يوم وحش حاجة عادية. كويس. أنا حاسة أحسن دلوقتي.",
    "tip": {
     "en": "Light voice at the end: she is joking.",
     "ar": "صوت خفيف في الآخر: هي بتهزر."
    },
    "start": 41.3,
    "end": 45.1
   }
  ],
  "tracks": [
   {
    "id": "firsts",
    "label": {
     "en": "The deck's recording: Ryan's first teacher and Melissa's first job",
     "ar": "تسجيل الديك: أول مدرّسة لرايان وأول شغل لميليسا"
    },
    "audio": "l3s6-a1.mp3",
    "lines": [
     {
      "en": "The recording: do you remember your first teacher?",
      "ar": "التسجيل: فاكر أول مدرس ليك؟"
     },
     {
      "en": "The recording. Two students talk about firsts: Ryan's first teacher and Melissa's first job. Listen for was and were: she was strict, we were all quiet, I was only sixteen.",
      "ar": "التسجيل نفسه. طالبين بيتكلموا عن أول مرة: أول مدرس لريان وأول شغل لميليسا. اسمع was و were: she was strict و we were all quiet و I was only sixteen."
     },
     {
      "en": "We interviewed two students about some firsts in their lives. Do you remember your first teacher?",
      "ar": "قابلنا طالبين وسألناهم عن أول مرة في حياتهم. فاكر أول مدرس ليك؟"
     },
     {
      "en": "Kind of. I remember her name was Ms. Johnson and that we were all scared of her.",
      "ar": "تقريباً. فاكر إن اسمها كان مس جونسون وإن كلنا كنا خايفين منها."
     },
     {
      "en": "Was she strict? Yeah, she was very strict. It was awful. I was so unhappy that year. I was only five.",
      "ar": "كانت متشددة؟ أيوه، كانت متشددة جداً. كان فظيع. كنت تعبان قوي السنة دي. كان عندي خمس سنين بس."
     },
     {
      "en": "The other kids weren't too happy either. We were all very quiet in her class.",
      "ar": "والأطفال التانيين ما كانوش مبسوطين كمان. كلنا كنا ساكتين جداً في فصلها."
     },
     {
      "en": "Do you remember your first job? Yeah. I had a part-time job in a restaurant. I was a server. I was young, only 16.",
      "ar": "فاكر أول شغل ليك؟ أيوه. كان عندي شغل بارت تايم في مطعم. كنت ويتر. كنت صغير، ستاشر سنة بس."
     },
     {
      "en": "I remember that on my first day things were really busy and I was very nervous.",
      "ar": "فاكرة إن في أول يوم كان الشغل مليان قوي وكنت متوترة جداً."
     },
     {
      "en": "I made a lot of embarrassing mistakes and my boss wasn't too pleased.",
      "ar": "عملت أخطاء محرجة كتير ومديري ما كانش مبسوط."
     },
     {
      "en": "What about the customers? Were they nice? Yes, they were. I guess because I was new.",
      "ar": "والزباين؟ كانوا لطفاء؟ أيوه كانوا. أظن لأني كنت جديد."
     }
    ]
   },
   {
    "id": "nada",
    "label": {
     "en": "The new conversation: Nada and Amir's first day",
     "ar": "المحادثة الجديدة: أول يوم لنضى وأمير"
    },
    "audio": "l3s6-listen.mp3",
    "lines": [
     {
      "id": "l01",
      "who": "Amir",
      "text": "So, how was your first week?",
      "ar": "إيه أخبار أول أسبوع ليكي؟",
      "tip": {
       "en": "was is weak: /wəz/.",
       "ar": "was ضعيفة: /wəz/."
      },
      "start": 0.35,
      "end": 2.79
     },
     {
      "id": "l02",
      "who": "Nada",
      "text": "Hard, honestly. The first day was awful. I was so nervous that I forgot everybody's name.",
      "ar": "صعب بصراحة. أول يوم كان فظيع. كنت متوترة لدرجة إني نسيت أسماء كل الناس.",
      "tip": {
       "en": "The stress falls on AWFUL and NERVOUS.",
       "ar": "النبر على AWFUL و NERVOUS."
      },
      "start": 3.14,
      "end": 9.1
     },
     {
      "id": "l03",
      "who": "Amir",
      "text": "Were the people nice to you?",
      "ar": "كانوا الناس لطفاء معاكي؟",
      "tip": {
       "en": "Were at the start of the question, voice up.",
       "ar": "Were في أول السؤال، والصوت يرتفع."
      },
      "start": 9.45,
      "end": 11.21
     },
     {
      "id": "l04",
      "who": "Nada",
      "text": "Yes, they were. A woman called Salma showed me everything and she was very patient.",
      "ar": "أيوه كانوا. ست اسمها سلمى وراتني كل حاجة وكانت صبورة جداً.",
      "tip": {
       "en": "Yes, they were: the short answer repeats were.",
       "ar": "Yes, they were: الإجابة القصيرة بتعيد were."
      },
      "start": 11.56,
      "end": 17.96
     },
     {
      "id": "l05",
      "who": "Amir",
      "text": "My first day was bad too. I was sixteen and I worked as a server in a restaurant.",
      "ar": "أول يوم ليا كان وحش كمان. كان عندي ستاشر سنة واشتغلت ويتر في مطعم.",
      "tip": {
       "en": "was bad, was sixteen, worked: three past forms.",
       "ar": "was bad و was sixteen و worked: تلات صيغ ماضي."
      },
      "start": 18.31,
      "end": 23.75
     },
     {
      "id": "l06",
      "who": "Nada",
      "text": "Did you make mistakes?",
      "ar": "عملت أخطاء؟",
      "tip": {
       "en": "Did you joins: /dɪdʒə/.",
       "ar": "Did you بتتصل: /dɪdʒə/."
      },
      "start": 24.1,
      "end": 25.46
     },
     {
      "id": "l07",
      "who": "Amir",
      "text": "A lot. I dropped a plate in front of the whole restaurant and my boss wasn't happy at all.",
      "ar": "كتير. وقعت طبق قدام المطعم كله ومديري ما كانش مبسوط خالص.",
      "tip": {
       "en": "wasn't happy: the negative of was.",
       "ar": "wasn't happy: نفي was."
      },
      "start": 25.81,
      "end": 31.69
     },
     {
      "id": "l08",
      "who": "Nada",
      "text": "What did you do then?",
      "ar": "عملت إيه ساعتها؟",
      "tip": {
       "en": "What did you joins: /wɒdʒə/.",
       "ar": "What did you بتتصل: /wɒdʒə/."
      },
      "start": 32.04,
      "end": 33.48
     },
     {
      "id": "l09",
      "who": "Amir",
      "text": "I said sorry and I cleaned it up. Then an old waiter helped me and we got along well after that.",
      "ar": "اتأسفت ونضفت. وبعدين ويتر كبير ساعدني واتفقنا كويس بعد كده.",
      "tip": {
       "en": "got along: get becomes got in the past.",
       "ar": "got along: get بتبقى got في الماضي."
      },
      "start": 33.83,
      "end": 40.95
     },
     {
      "id": "l10",
      "who": "Nada",
      "text": "So a bad first day is normal. Good. I feel better now.",
      "ar": "يعني أول يوم وحش حاجة عادية. كويس. أنا حاسة أحسن دلوقتي.",
      "tip": {
       "en": "Light voice at the end: she is joking.",
       "ar": "صوت خفيف في الآخر: هي بتهزر."
      },
      "start": 41.3,
      "end": 45.1
     }
    ]
   }
  ]
 },
 "qs": [
  {
   "id": "f1",
   "track": "firsts",
   "q": {
    "en": "What does Ryan remember about his first teacher?",
    "ar": "رايان بيفتكر إيه عن أول مدرّسة ليه؟"
   },
   "o": [
    "Her name was Ms. Johnson and she was very strict",
    "She was kind and made the class laugh",
    "She gave the class a present"
   ],
   "a": 0,
   "why": {
    "en": "Ryan remembers her name was Ms. Johnson and that she was very strict: they were all scared of her.",
    "ar": "رايان بيفتكر إن اسمها مس جونسون وإنها كانت صارمة جداً: كلهم كانوا خايفين منها."
   }
  },
  {
   "id": "f2",
   "track": "firsts",
   "q": {
    "en": "What does Melissa remember about her first job?",
    "ar": "ميليسا بتفتكر إيه عن أول شغل ليها؟"
   },
   "o": [
    "She was a server in a restaurant and made embarrassing mistakes",
    "She worked in a shop and liked it",
    "She was a cook in a big hotel"
   ],
   "a": 0,
   "why": {
    "en": "Melissa had a part-time job in a restaurant, she was a server, and on her first day she made a lot of embarrassing mistakes.",
    "ar": "ميليسا كان عندها شغل بارت تايم في مطعم، وكانت ويتر، وأول يوم عملت غلطات محرجة كتير."
   }
  },
  {
   "id": "f3",
   "track": "firsts",
   "q": {
    "en": "How old was Ryan in his first teacher's class?",
    "ar": "كان عند رايان كام سنة في فصل أول مدرّسة؟"
   },
   "o": [
    "Five",
    "Six",
    "Ten"
   ],
   "a": 0,
   "why": {
    "en": "Ryan says: I was only five.",
    "ar": "رايان بيقول: كان عندي خمس سنين بس."
   }
  },
  {
   "id": "f4",
   "track": "firsts",
   "q": {
    "en": "How old was Melissa in her first job?",
    "ar": "كان عند ميليسا كام سنة في أول شغل؟"
   },
   "o": [
    "Sixteen",
    "Eighteen",
    "Twenty"
   ],
   "a": 0,
   "why": {
    "en": "Melissa says: I was young, only 16.",
    "ar": "ميليسا بتقول: كنت صغيرة، ستاشر سنة بس."
   }
  },
  {
   "id": "q1",
   "q": "When did Nada start her job?",
   "o": [
    "Last week",
    "Ten years ago",
    "Last month"
   ],
   "a": 0,
   "why": {
    "en": "Amir asks about her first week, and she started last week.",
    "ar": "أمير بيسأل عن أول أسبوع، وهي بدأت الأسبوع اللي فات."
   },
   "track": "nada"
  },
  {
   "id": "q2",
   "q": "How was Nada's first day?",
   "o": [
    "Awful",
    "Wonderful",
    "Quiet"
   ],
   "a": 0,
   "why": {
    "en": "She says: the first day was awful.",
    "ar": "بتقول: the first day was awful."
   },
   "track": "nada"
  },
  {
   "id": "q3",
   "q": "What did Nada forget?",
   "o": [
    "Everybody's name",
    "Her password",
    "Her phone"
   ],
   "a": 0,
   "why": {
    "en": "I forgot everybody's name, she says.",
    "ar": "بتقول: I forgot everybody's name."
   },
   "track": "nada"
  },
  {
   "id": "q4",
   "q": "Who helped Nada?",
   "o": [
    "A woman called Salma",
    "Her boss",
    "Amir"
   ],
   "a": 0,
   "why": {
    "en": "A woman called Salma showed me everything.",
    "ar": "ست اسمها سلمى وراتني كل حاجة."
   },
   "track": "nada"
  },
  {
   "id": "q5",
   "q": "How old was Amir on his first day of work?",
   "o": [
    "Sixteen",
    "Eighteen",
    "Twenty"
   ],
   "a": 0,
   "why": {
    "en": "I was sixteen, he says.",
    "ar": "بيقول: I was sixteen."
   },
   "track": "nada"
  },
  {
   "id": "q6",
   "q": "What was Amir's job?",
   "o": [
    "A server in a restaurant",
    "A teacher",
    "A driver"
   ],
   "a": 0,
   "why": {
    "en": "I worked as a server in a restaurant.",
    "ar": "اشتغلت ويتر في مطعم."
   },
   "track": "nada"
  },
  {
   "id": "q7",
   "q": "What did Amir drop?",
   "o": [
    "A plate",
    "A glass",
    "A tray of food"
   ],
   "a": 0,
   "why": {
    "en": "I dropped a plate in front of the whole restaurant.",
    "ar": "وقعت طبق قدام المطعم كله."
   },
   "track": "nada"
  },
  {
   "id": "q8",
   "q": "How did his boss feel?",
   "o": [
    "He wasn't happy at all",
    "He was very kind",
    "He was not there"
   ],
   "a": 0,
   "why": {
    "en": "My boss wasn't happy at all.",
    "ar": "مديري ما كانش مبسوط خالص."
   },
   "track": "nada"
  },
  {
   "id": "q9",
   "q": "Who helped Amir?",
   "o": [
    "An old waiter",
    "A customer",
    "His mother"
   ],
   "a": 0,
   "why": {
    "en": "Then an old waiter helped me.",
    "ar": "ويتر كبير ساعدني."
   },
   "track": "nada"
  },
  {
   "id": "q10",
   "q": "In \"it was awful\", how does \"was\" sound?",
   "o": [
    "Short and weak: /wəz/",
    "Long and strong",
    "Like \"were\""
   ],
   "a": 0,
   "why": {
    "en": "was is weak inside a sentence; the stress is on awful.",
    "ar": "was ضعيفة جوة الجملة، والنبر على awful."
   },
   "track": "nada"
  }
 ]
};
window.READING = {
 pass: 0.6,
 title: { en: 'Two students, two firsts', ar: 'طالبين، أول مرتين' },
 text: [
 'this session interviewed two students about some firsts in their lives. The first question was about their first teacher. Ryan remembers that his teacher was called Ms. Johnson and that all the children were scared of her. She was very strict, and it was awful. He was only five that year, and he was so unhappy. The other kids were not too happy either, and they were all very quiet in her class.',
 'The second question was about a first job. Melissa had a part-time job in a restaurant, and she was a server. She was young, only sixteen. On her first day things were really busy and she was very nervous, so she made a lot of embarrassing mistakes and her boss was not too pleased. The customers were nice to her, she thinks because she was new.'
 ],
 qs: [
 { id: 'r1', q: 'What was Ryan\'s teacher\'s name?',
 o: ['Ms. Johnson', 'Ms. Jones', 'Mrs. Smith'], a: 0,
 why: { en: 'Her name was Ms. Johnson.', ar: 'اسمها كان مس جونسون.' } },
 { id: 'r2', q: 'How old was Ryan that year?',
 o: ['Five', 'Six', 'Ten'], a: 0,
 why: { en: 'He says: I was only five.', ar: 'بيقول: I was only five.' } },
 { id: 'r3', q: 'How were the children in her class?',
 o: ['Very quiet', 'Very loud', 'Very happy'], a: 0,
 why: { en: 'We were all very quiet in her class.', ar: 'كلنا كنا ساكتين جداً في فصلها.' } },
 { id: 'r4', q: 'What was Melissa\'s first job?',
 o: ['A server in a restaurant', 'A teacher', 'A shop assistant'], a: 0,
 why: { en: 'She had a part-time job in a restaurant and she was a server.', ar: 'كان عندها شغل بارت تايم في مطعم وكانت ويتر.' } },
 { id: 'r5', q: 'How old was she?',
 o: ['Sixteen', 'Eighteen', 'Twenty'], a: 0,
 why: { en: 'I was young, only 16.', ar: 'كنت صغيرة، ستاشر سنة بس.' } },
 { id: 'r6', q: 'How were the customers?',
 o: ['Nice', 'Unfriendly', 'Very quiet'], a: 0,
 why: { en: 'Yes, they were nice, she says.', ar: 'بتقول أيوه كانوا لطفاء.' } }
 ],
 personal: {
 q: { en: 'Write four sentences about a first of your own: your first day at school or at work. Say how it was and what happened.', ar: 'اكتب أربع جمل عن أول مرة عندك: أول يوم في المدرسة أو في الشغل. قول كان إزاي وحصل إيه.' },
 help: [
 { en: 'Start with: My first day was …', ar: 'ابدأ بـ: My first day was …' },
 { en: 'Use was and were to describe: it was hard, the people were kind.', ar: 'استخدم was و were للوصف: it was hard و the people were kind.' },
 { en: 'Then the events in the past: I made, I forgot, I met.', ar: 'وبعدها الأحداث في الماضي: I made و I forgot و I met.' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about a first you remember: your first day at school, your first job, or your first trip. Say how it was, what happened, and who helped you.', ar: 'اكتب فقرة من تماني جمل عن أول مرة فاكرها: أول يوم في المدرسة، أو أول شغل، أو أول سفر. قول كان إزاي، وحصل إيه، ومين ساعدك.' },
 help: [
 { en: 'Use was and were to describe: it was awful, the people were nice.', ar: 'استخدم was و were للوصف: it was awful و the people were nice.' },
 { en: 'Use the past for what happened: I made, I dropped, I forgot, I met.', ar: 'استخدم الماضي للي حصل: I made و I dropped و I forgot و I met.' },
 { en: 'Say who helped you: a woman called Salma helped me.', ar: 'قول مين ساعدك: a woman called Salma helped me.' }
 ],
 starters: ['My first day was …', 'I was … years old…', 'The people were …', 'I made a mistake: …', 'Then someone helped me…', 'After that, I …'],
 phrases: ['was', 'were', 'first day', 'after that', 'helped me'],
 model: 'My first day at work was in 2019. I was twenty-three years old and I was very nervous. The office was big and the people were kind, but I forgot everybody\'s name in the first hour. I made two mistakes in my first report, and my manager wasn\'t happy. Then a colleague called Hoda helped me and showed me how to do it. We got along well after that. Now I am not nervous at all, and I remember every name.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 tips: [
 { en: 'Describe with was and were, then tell the events in the past.', ar: 'وصف بـ was و were، وبعدين احكي الأحداث في الماضي.' },
 { en: 'Answer a past question in the past: I went, I made, I met.', ar: 'جاوب سؤال الماضي بالماضي: I went و I made و I met.' },
 { en: 'If you stop, say how you felt: I was nervous, I was happy.', ar: 'لو وقفت، قول إحساسك: I was nervous و I was happy.' }
 ],
 qs: [
 { id: 's1', q: 'What do you remember about your first teacher?',
 qAr: 'فاكر إيه عن أول مدرس ليك؟',
 use: ['She was …', 'We were …'],
 model: 'My first teacher was called Mrs. Mona. She was strict but she was very kind, and we were all a little scared of her. I remember she read us a story every Thursday.',
 modelAr: 'أول مدرسة ليا كانت مس منى. كانت متشددة بس طيبة جداً، وكلنا كنا خايفين منها شوية. فاكر إنها كانت تقرالنا قصة كل خميس.' },
 { id: 's2', q: 'What was your first job, and how was your first day?',
 qAr: 'أول شغل ليك كان إيه، وأول يوم كان إزاي؟',
 use: ['I worked as …', 'It was …'],
 model: 'My first job was in a clothes shop. I was eighteen and I was a shop assistant. My first day was long and I was very tired, but the people were nice.',
 modelAr: 'أول شغل ليا كان في محل هدوم. كان عندي تمنتاشر سنة وكنت بائع. أول يوم كان طويل وكنت تعبان قوي، بس الناس كانوا لطفاء.' },
 { id: 's3', q: 'What was your first trip away from home?',
 qAr: 'أول سفر ليك بعيد عن البيت كان إيه؟',
 use: ['I went to …', 'It was …'],
 model: 'My first trip was to Alexandria with my family. I was ten, and the sea was cold. We went to the beach every day and I got a bad sunburn.',
 modelAr: 'أول سفرة ليا كانت إسكندرية مع عيلتي. كان عندي عشر سنين، والبحر كان بارد. رحنا البحر كل يوم واتحرقت من الشمس جامد.' },
 { id: 's4', q: 'Were you a quiet child or a loud one?',
 qAr: 'كنت طفل هادي ولا صوتك عالي؟',
 use: ['I was …', 'My family said I was …'],
 model: 'I was a quiet child at school and a loud one at home. My teachers said I was very shy, but my family said I was the loudest person in the house.',
 modelAr: 'كنت هادي في المدرسة وصوتي عالي في البيت. المدرسين قالوا إني كنت خجول جداً، بس عيلتي قالت إني كنت أعلى صوت في البيت.' },
 { id: 's5', q: 'What was the first thing you bought with your own money?',
 qAr: 'أول حاجة اشتريتها بفلوسك؟',
 use: ['I bought …', 'I was … years old.'],
 model: 'I bought a small radio when I was fifteen. I saved for two months and I was so happy when I paid for it.',
 modelAr: 'اشتريت راديو صغير لما كان عندي خمستاشر سنة. وفرت شهرين وكنت مبسوط جداً لما دفعته.' },
 { id: 's6', q: 'Was there a first that was hard for you? What happened?',
 qAr: 'كان فيه أول مرة كانت صعبة عليك؟ حصل إيه؟',
 use: ['My first … was hard because …', 'I was …'],
 model: 'My first exam in English was hard. I was very nervous and I forgot the words, so I got a low mark. The second one was much better.',
 modelAr: 'أول امتحان إنجليزي كان صعب. كنت متوتر جداً ونسيت الكلمات، فجبت درجة قليلة. التاني كان أحسن بكتير.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
/* Every line is a sentence from the recording, in the order it is spoken. */
window.SHADOW = {
 minTakes: 1,
 audio: 'l3s6-listen.mp3',
 lines: [
 {"id":"s01","slow":"l3s6-s01-slow.wav","who":"Amir","text":"So, how was your first week?","ar":"إيه أخبار أول أسبوع ليكي؟","tip":{"en":"was is weak: /wəz/.","ar":"was ضعيفة: /wəz/."},"start":0.35,"end":2.79},
 {"id":"s02","slow":"l3s6-s02-slow.wav","who":"Nada","text":"Hard, honestly. The first day was awful. I was so nervous that I forgot everybody's name.","ar":"صعب بصراحة. أول يوم كان فظيع. كنت متوترة لدرجة إني نسيت أسماء كل الناس.","tip":{"en":"The stress falls on AWFUL and NERVOUS.","ar":"النبر على AWFUL و NERVOUS."},"start":3.14,"end":9.1},
 {"id":"s03","slow":"l3s6-s03-slow.wav","who":"Amir","text":"Were the people nice to you?","ar":"كانوا الناس لطفاء معاكي؟","tip":{"en":"Were at the start of the question, voice up.","ar":"Were في أول السؤال، والصوت يرتفع."},"start":9.45,"end":11.21},
 {"id":"s04","slow":"l3s6-s04-slow.wav","who":"Nada","text":"Yes, they were. A woman called Salma showed me everything and she was very patient.","ar":"أيوه كانوا. ست اسمها سلمى وراتني كل حاجة وكانت صبورة جداً.","tip":{"en":"Yes, they were: the short answer repeats were.","ar":"Yes, they were: الإجابة القصيرة بتعيد were."},"start":11.56,"end":17.96},
 {"id":"s05","slow":"l3s6-s05-slow.wav","who":"Amir","text":"My first day was bad too. I was sixteen and I worked as a server in a restaurant.","ar":"أول يوم ليا كان وحش كمان. كان عندي ستاشر سنة واشتغلت ويتر في مطعم.","tip":{"en":"was bad, was sixteen, worked: three past forms.","ar":"was bad و was sixteen و worked: تلات صيغ ماضي."},"start":18.31,"end":23.75},
 {"id":"s06","slow":"l3s6-s06-slow.wav","who":"Nada","text":"Did you make mistakes?","ar":"عملت أخطاء؟","tip":{"en":"Did you joins: /dɪdʒə/.","ar":"Did you بتتصل: /dɪdʒə/."},"start":24.1,"end":25.46},
 {"id":"s07","slow":"l3s6-s07-slow.wav","who":"Amir","text":"A lot. I dropped a plate in front of the whole restaurant and my boss wasn't happy at all.","ar":"كتير. وقعت طبق قدام المطعم كله ومديري ما كانش مبسوط خالص.","tip":{"en":"wasn't happy: the negative of was.","ar":"wasn't happy: نفي was."},"start":25.81,"end":31.69},
 {"id":"s08","slow":"l3s6-s08-slow.wav","who":"Nada","text":"What did you do then?","ar":"عملت إيه ساعتها؟","tip":{"en":"What did you joins: /wɒdʒə/.","ar":"What did you بتتصل: /wɒdʒə/."},"start":32.04,"end":33.48},
 {"id":"s09","slow":"l3s6-s09-slow.wav","who":"Amir","text":"I said sorry and I cleaned it up. Then an old waiter helped me and we got along well after that.","ar":"اتأسفت ونضفت. وبعدين ويتر كبير ساعدني واتفقنا كويس بعد كده.","tip":{"en":"got along: get becomes got in the past.","ar":"got along: get بتبقى got في الماضي."},"start":33.83,"end":40.95},
 {"id":"s10","slow":"l3s6-s10-slow.wav","who":"Nada","text":"So a bad first day is normal. Good. I feel better now.","ar":"يعني أول يوم وحش حاجة عادية. كويس. أنا حاسة أحسن دلوقتي.","tip":{"en":"Light voice at the end: she is joking.","ar":"صوت خفيف في الآخر: هي بتهزر."},"start":41.3,"end":45.1}
 ],
 src: { en: 'Lines from the recording you heard in the lecture, in the order they are spoken. The recording has no pause between the speakers, so the model for each line is the device voice; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في المحاضرة، بالترتيب. التسجيل مفيهوش وقفة بين المتحدثين، فالموديل بصوت الجهاز؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 7 ---------- */
/* Session 7 of Level 3 is the pages 75 to 77 on vacations: the questions about a trip, and the
 memories of trips with get. Read from the Level 3 Session 7 session. */
window.PREP = {
 "next": 7,
 "vocab": [
  {
   "en": "got home",
   "ar": "وصلت البيت",
   "pct": 100,
   "ex": "We got home at midnight.",
   "src": "next"
  },
  {
   "en": "got sick",
   "ar": "مرضت",
   "pct": 90,
   "ex": "I got sick on the second day.",
   "src": "next"
  },
  {
   "en": "went to bed",
   "ar": "نمت",
   "pct": 80,
   "ex": "I went to bed early.",
   "src": "next"
  },
  {
   "en": "got a gift",
   "ar": "خدت هدية",
   "pct": 70,
   "ex": "I got a gift from my mother.",
   "src": "next"
  },
  {
   "en": "went hiking",
   "ar": "رحت هايكنج",
   "pct": 60,
   "ex": "We went hiking in the mountains.",
   "src": "next"
  },
  {
   "en": "went biking",
   "ar": "رحت بالعجلة",
   "pct": 50,
   "ex": "They went biking along the river.",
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
   "q": "Which word means \"وصلت البيت\"?",
   "o": [
    "got sick",
    "got a gift",
    "went to bed",
    "got home"
   ],
   "a": 3,
   "why": {
    "en": "got home means وصلت البيت.",
    "ar": "got home معناها وصلت البيت."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"مرضت\"?",
   "o": [
    "went to bed",
    "got sick",
    "got home",
    "got a gift"
   ],
   "a": 1,
   "why": {
    "en": "got sick means مرضت.",
    "ar": "got sick معناها مرضت."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"نمت\"?",
   "o": [
    "got a gift",
    "went to bed",
    "got home",
    "got sick"
   ],
   "a": 1,
   "why": {
    "en": "went to bed means نمت.",
    "ar": "went to bed معناها نمت."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"خدت هدية\"?",
   "o": [
    "went to bed",
    "got sick",
    "got a gift",
    "got home"
   ],
   "a": 2,
   "why": {
    "en": "got a gift means خدت هدية.",
    "ar": "got a gift معناها خدت هدية."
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
   "who": "Tamer",
   "text": "I got home late and went to bed.",
   "ar": "وصلت البيت متأخر ونمت.",
   "audio": "prep-l3s6-s01.mp3"
  },
  {
   "who": "Nada",
   "text": "I went hiking and got sick after.",
   "ar": "طلعت جبل واتعبت بعدها.",
   "audio": "prep-l3s6-s02.mp3"
  },
  {
   "who": "Tamer",
   "text": "My sister got a gift from her boss.",
   "ar": "أختي خدت هدية من مديرها.",
   "audio": "prep-l3s6-s03.mp3"
  },
  {
   "who": "Nada",
   "text": "We went biking on Friday.",
   "ar": "إحنا رحنا بالعجلة يوم الجمعة.",
   "audio": "prep-l3s6-s04.mp3"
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
   "en": "2 people speak: Tamer and Nada.",
   "ar": "2 أشخاص بيتكلموا: Tamer و Nada."
  }
 },
 "marks": [
  "got home",
  "got sick",
  "went to bed",
  "got a gift",
  "went hiking",
  "went biking"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Tamer",
    "Nada",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Tamer speaks first.",
    "ar": "Tamer هو أول من يتكلم."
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
    "en": "Two people speak: Tamer and Nada.",
    "ar": "شخصان يتكلمان: Tamer وNada."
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
  "file": "l3s6-prep-v2.mp4",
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
   "en": "L3S5",
   "ar": "جلسات قريبة"
  },
  "items": [
   {
    "id": "l3s6-r1",
    "q": "___ you finish the report yesterday?",
    "o": [
     "Did",
     "Do",
     "Were",
     "Are"
    ],
    "a": 0,
    "why": {
     "en": "A past question with a main verb takes did, and finish stays finish.",
     "ar": "السؤال في الماضي بفعل أساسي بياخد did، وfinish تفضل زي ما هي."
    }
   },
   {
    "id": "l3s6-r2",
    "q": "I ___ work late last week. We had a report.",
    "o": [
     "had to",
     "have to",
     "has to",
     "having to"
    ],
    "a": 0,
    "why": {
     "en": "Last week is past, so it is had to.",
     "ar": "last week ماضي، فبنقول had to."
    }
   },
   {
    "id": "l3s6-r3",
    "q": "He ___ a taxi to the airport yesterday.",
    "o": [
     "took",
     "takes",
     "taken",
     "tooking"
    ],
    "a": 0,
    "why": {
     "en": "The past of take is took.",
     "ar": "ماضي take هو took."
    }
   },
   {
    "id": "l3s6-r4",
    "q": "— I lost my phone on the bus. — ___",
    "o": [
     "I'm sorry to hear that",
     "Congratulations",
     "That's amazing",
     "Well done"
    ],
    "a": 0,
    "why": {
     "en": "Bad news gets I'm sorry to hear that.",
     "ar": "الخبر الوحش بيرد عليه بـ I'm sorry to hear that."
    }
   }
  ]
 },
 "d3": {
  "from": {
   "en": "L3S4, L3S3",
   "ar": "جلسات أقدم"
  },
  "items": [
   {
    "id": "l3s6-r5",
    "q": "My brother ___ dinner last night.",
    "o": [
     "cooked",
     "cook",
     "cooking",
     "cooks"
    ],
    "a": 0,
    "why": {
     "en": "Last night is past, so the verb takes -ed: cooked.",
     "ar": "last night ماضي، فالفعل بياخد -ed: cooked."
    }
   },
   {
    "id": "l3s6-r6",
    "q": "She ___ chat online last night. She was busy.",
    "o": [
     "didn't",
     "doesn't",
     "don't",
     "wasn't"
    ],
    "a": 0,
    "why": {
     "en": "The negative of a past main verb is didn't, and chat stays chat.",
     "ar": "النفي في الماضي بـ didn't، وchat تفضل زي ما هي."
    }
   },
   {
    "id": "l3s6-r7",
    "q": "___ you play a video game yesterday?",
    "o": [
     "Did",
     "Do",
     "Were",
     "Are"
    ],
    "a": 0,
    "why": {
     "en": "Play is a main verb, so the past question starts with Did.",
     "ar": "play فعل أساسي، فالسؤال في الماضي يبدأ بـ Did."
    }
   },
   {
    "id": "l3s6-r8",
    "q": "This drink is kind of ___ tea.",
    "o": [
     "like",
     "as",
     "of",
     "from"
    ],
    "a": 0,
    "why": {
     "en": "The fixed phrase is kind of like.",
     "ar": "التعبير الثابت هو kind of like."
    }
   }
  ]
 },
 "d6": {
  "from": {
   "en": "L3S2, L3S1",
   "ar": "جلسات أقدم"
  },
  "items": [
   {
    "id": "l3s6-r9",
    "q": "In Japan most people speak ___.",
    "o": [
     "Japanese",
     "Japan",
     "a Japanese",
     "Japans"
    ],
    "a": 0,
    "why": {
     "en": "The language is Japanese; Japan is the country.",
     "ar": "اللغة هي Japanese، وJapan هي البلد."
    }
   },
   {
    "id": "l3s6-r10",
    "q": "Mexican food is often ___.",
    "o": [
     "spicy",
     "spice",
     "a spice",
     "spicier"
    ],
    "a": 0,
    "why": {
     "en": "The adjective is spicy: the food is spicy.",
     "ar": "الصفة هي spicy: الأكل spicy."
    }
   },
   {
    "id": "l3s6-r11",
    "q": "___ take an umbrella. It is raining.",
    "o": [
     "Let's",
     "Let",
     "Lets",
     "We let's"
    ],
    "a": 0,
    "why": {
     "en": "A suggestion with let us is Let's.",
     "ar": "الاقتراح بـ Let's."
    }
   },
   {
    "id": "l3s6-r12",
    "q": "You ___ take a ferry from here. The bridge is closed.",
    "o": [
     "can",
     "can to",
     "cans",
     "are can"
    ],
    "a": 0,
    "why": {
     "en": "Can never takes to, and it never takes -s.",
     "ar": "can مابياخدش to ولا -s."
    }
   }
  ]
 }
}
};
