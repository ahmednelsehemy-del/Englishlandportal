/* EB1, Session 1. The content file for one session, fetched when a student opens it.
 One set of material serves both level names he asked for: the preparatory EB1 and the older-student
 Level 1. Both point at this file, so there is one place to correct and no second copy to drift.
 Arabic does more of the work than in Level 2: every instruction, every meaning and every
 pronunciation help is in Arabic first, because these students cannot read an English instruction yet.
 src: "session" = taken from the EB1 session session (the slides and their own recordings)
 "auth" = written for this session, in the same shape */
window.SESSION_KEY = 'eb1s1';
window.SESSION_LEVEL = 1;
window.SESSION_N = 1;
window.COURSE = 'EB1';

window.STAGES = ['lecture', 'home', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep', 'story'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. STUDY ---------- */
window.STUDY = [
 { id: 'how', type: 'how', src: 'auth',
 title: { en: 'How this session works', ar: 'كيف تعمل هذه الجلسة' },
 facts: [
 { k: { en: 'Your level', ar: 'مستواك' }, v: { en: 'A1, the first step', ar: 'A1، أول خطوة' } },
 { k: { en: 'This session', ar: 'هذه الجلسة' }, v: { en: 'The course, the first month, and how to introduce yourself', ar: 'الكورس، وأول شهر، وكيف تعرّف بنفسك' } },
 { k: { en: 'The words', ar: 'الكلمات' }, v: { en: 'The verb to be, the numbers one to ten, and the words you use to talk about yourself', ar: 'فعل to be، والأرقام من واحد إلى عشرة، والكلمات التي تستخدمها عن نفسك' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Do every part in order. Say every English sentence out loud.', ar: 'أنجز كل جزء بالترتيب. قُل كل جملة إنجليزية بصوت عالٍ.' } },
 { k: { en: 'The order', ar: 'الترتيب' }, v: { en: 'Lecture, grammar, words, listening, reading, writing, speaking, shadowing, preparation, then the story', ar: 'الشرح، ثم القواعد، ثم الكلمات، ثم الاستماع، ثم القراءة، ثم الكتابة، ثم التحدث، ثم التقليد، ثم التحضير، ثم القصة' } }
 ],
 rulesTitle: { en: 'Three things to remember', ar: 'ثلاثة أشياء تذكّرها' },
 rules: [
 { en: 'You do not need to understand every word. Understand the sentence.', ar: 'لست مضطراً لفهم كل كلمة. افهم الجملة.' },
 { en: 'Every answer shows the reason after you choose, in Arabic.', ar: 'كل إجابة تُظهر السبب بعد اختيارك، بالعربية.' },
 { en: 'Nothing here is timed. Take the time you need.', ar: 'لا شيء هنا محدد بوقت. خُذ وقتك.' }
 ] },

 { id: 'be', type: 'grammar', src: 'session',
 title: { en: 'The verb to be: am, is, are', ar: 'فعل الكينونة: am وis وare' },
 lead: { en: 'In Arabic we say أنا عمر without a verb. In English the verb is always there: I AM Omar.', ar: 'في العربية نقول "أنا عمر" بدون فعل. في الإنجليزية الفعل موجود دائماً: I AM Omar.' },
 rows: [
 { q: 'I am Omar.', a: 'أنا عمر. (مع I نستخدم am دائماً)' },
 { q: 'You are my friend.', a: 'أنت صديقي. (مع you نستخدم are)' },
 { q: 'He is Ali.', a: 'هو علي. (مع he نستخدم is)' },
 { q: 'She is Sara.', a: 'هي سارة. (مع she نستخدم is)' },
 { q: 'We are students.', a: 'نحن طلاب. (مع we نستخدم are)' }
 ],
 rules: [
 { en: 'I am · you are · he is · she is · we are · they are.', ar: 'I am · you are · he is · she is · we are · they are.' },
 { en: 'In speech we join them: I\'m, you\'re, he\'s, she\'s.', ar: 'في الكلام ندمجها: I\'m وyou\'re وhe\'s وshe\'s.' },
 { en: 'The question turns the verb to the front: Are you Omar? Is she Sara?', ar: 'السؤال يقدّم الفعل: Are you Omar? وIs she Sara?' }
 ] },

 { id: 'numbers', type: 'phrases', src: 'session',
 title: { en: 'Numbers one to ten', ar: 'الأرقام من واحد إلى عشرة' },
 lead: { en: 'Say the number, then your age with it: I am eleven.', ar: 'قُل الرقم، ثم عمرك معه: I am eleven.' },
 items: [
 { en: 'one, two, three', ar: 'واحد، اثنان، ثلاثة' },
 { en: 'four, five, six', ar: 'أربعة، خمسة، ستة' },
 { en: 'seven, eight, nine, ten', ar: 'سبعة، ثمانية، تسعة، عشرة' },
 { en: 'I am eleven years old.', ar: 'عمري أحد عشر عاماً.' },
 { en: 'How old are you?', ar: 'كم عمرك؟' }
 ] },

 { id: 'intro10', type: 'phrases', src: 'session',
 title: { en: 'Introduce yourself in ten sentences', ar: 'عرّف بنفسك في عشر جمل' },
 lead: { en: 'Fill the blanks with your own information, say all ten sentences out loud, then write them in the writing part.', ar: 'هذا هو التدريب الموجود في الجلسة. املأ الفراغات بمعلوماتك، قُل الجمل العشر بصوت عالٍ، ثم اكتبها في جزء الكتابة.' },
 items: [
 { en: 'My name is …', ar: 'اسمي … (اكتب اسمك)' },
 { en: 'I am … years old.', ar: 'عمري … سنة. (اكتب عمرك بالأرقام الإنجليزية)' },
 { en: 'I am a student in primary / preparatory / secondary school.', ar: 'أنا طالب في المدرسة الابتدائية / الإعدادية / الثانوية. (اختر مرحلتك)' },
 { en: 'I am from Egypt.', ar: 'أنا من مصر.' },
 { en: 'I live in …', ar: 'أسكن في … (اكتب مدينتك أو قريتك)' },
 { en: 'I have one brother and one sister.', ar: 'عندي أخ واحد وأخت واحدة. (غيّر الأعداد حسب عائلتك)' },
 { en: 'My favourite food is …', ar: 'طعامي المفضل هو …' },
 { en: 'I also like …', ar: 'أحب أيضاً … (طعام آخر أو نشاط)' },
 { en: 'My favourite colour is …', ar: 'لوني المفضل هو …' },
 { en: 'In my free time, I …', ar: 'في وقت فراغي، أنا … (اقرأ، ألعب كرة القدم، أشاهد التلفاز، أرسم)' }
 ] },

 {
 "id": "emoji",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: the film from the emoji",
 "ar": "لعبة: الفيلم من الإيموجي"
 },
 "lead": {
 "en": "The opening game. This session plays it from a video: you see emoji, and you say the film. Here the emoji are on the card and you choose the film.",
 "ar": "لعبة بداية الجلسة، بتتلعب هنا. الجلسة بيلعبها من فيديو: تشوف إيموجي وتقول الفيلم. هنا الإيموجي على الكارت وانت تختار الفيلم."
 },
 "rules": {
 "en": "Six films. Choose the film the emoji show, then check. One point for each right answer.",
 "ar": "ستة أفلام. اختار الفيلم اللي الإيموجي بتظهره، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "🦁👑 Which film is this?",
 "o": [
 "Frozen",
 "Cars",
 "The Lion King",
 "Finding Nemo"
 ],
 "a": 2,
 "why": {
 "en": "A lion and a crown: The Lion King.",
 "ar": "أسد وتاج: The Lion King."
 }
 },
 {
 "q": "❄️👸 Which film is this?",
 "o": [
 "Frozen",
 "Cars",
 "Spider-Man",
 "The Lion King"
 ],
 "a": 0,
 "why": {
 "en": "Snow and a princess: Frozen.",
 "ar": "تلج وأميرة: Frozen."
 }
 },
 {
 "q": "🐠🌊 Which film is this?",
 "o": [
 "Cars",
 "Frozen",
 "Jurassic Park",
 "Finding Nemo"
 ],
 "a": 3,
 "why": {
 "en": "A fish in the sea: Finding Nemo.",
 "ar": "سمكة في البحر: Finding Nemo."
 }
 },
 {
 "q": "🕷️🦸 Which film is this?",
 "o": [
 "Cars",
 "Spider-Man",
 "Frozen",
 "The Lion King"
 ],
 "a": 1,
 "why": {
 "en": "A spider and a hero: Spider-Man.",
 "ar": "عنكبوت وبطل: Spider-Man."
 }
 },
 {
 "q": "🚗🏁 Which film is this?",
 "o": [
 "Spider-Man",
 "Frozen",
 "Cars",
 "Finding Nemo"
 ],
 "a": 2,
 "why": {
 "en": "Cars and a race: Cars.",
 "ar": "عربيات وسباق: Cars."
 }
 },
 {
 "q": "🦖🌴 Which film is this?",
 "o": [
 "Jurassic Park",
 "Cars",
 "Spider-Man",
 "The Lion King"
 ],
 "a": 0,
 "why": {
 "en": "A dinosaur and trees: Jurassic Park.",
 "ar": "ديناصور وشجر: Jurassic Park."
 }
 }
 ]
 },
 {
 "id": "pairs",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: ask your partner, then tell the class",
 "ar": "تمثيل: اسأل زميلك، وبعدين احكي للفصل"
 },
 "lead": {
 "en": "The pairs part. Ask the questions on the card, answer your partner's, then tell the class one sentence about your partner. The questions are the.",
 "ar": "جزء العمل في أزواج بيتعمل هنا. اسأل الأسئلة اللي على الكارت، وجاوب أسئلة زميلك، وبعدين قول للفصل جملة واحدة عن زميلك. الأسئلة أسئلة الجلسة نفسها."
 },
 "rules": {
 "en": "English only. The teacher does it first with one student as a model. Ask every question in your list, then swap roles. Tick each step when you have done it.",
 "ar": "إنجليزي بس. المدرس بيعملها الأول مع طالب كمثال. اسأل كل الأسئلة اللي في قائمتك، وبعدين اتبادلوا الأدوار. علّم على كل خطوة بعد ما تعملها."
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
 "brief": "Ask your partner these questions, one at a time.",
 "tasks": [
 "Ask: What's your name?",
 "Ask: Where are you from?",
 "Ask: Where do you live?",
 "Ask: How old are you?",
 "Ask: What is your favourite food?",
 "Ask: What is your favourite film?"
 ],
 "phrases": [
 "What's your name?",
 "Where are you from?",
 "How old are you?"
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer in a full sentence, then ask the same question back.",
 "tasks": [
 "Answer: My name is.",
 "Answer: I am from.",
 "Answer: I live in.",
 "Answer: I am. years old.",
 "Answer: My favourite food is.",
 "Answer: My favourite film is.",
 "Tell the class one sentence about your partner: My partner is Sara. She is from Cairo."
 ],
 "phrases": [
 "My name is.",
 "I am from.",
 "I live in."
 ]
 }
 ]
 },

 { id: 'today', type: 'how', src: 'auth',
 title: { en: 'What you will do today', ar: 'ما ستفعله اليوم' },
 facts: [
 { k: { en: '1 and 2', ar: '1 و2' }, v: { en: 'Grammar and words: am, is, are, and the greetings', ar: 'القواعد والكلمات: am وis وare، والتحيات' } },
 { k: { en: '3', ar: '3' }, v: { en: 'Listening: two short conversations from the recording', ar: 'الاستماع: محادثتان قصيرتان من التسجيل نفسه' } },
 { k: { en: '4 and 5', ar: '4 و5' }, v: { en: 'Reading and writing: a girl introduces herself, then you write your ten sentences about yourself', ar: 'القراءة والكتابة: بنت تعرّف بنفسها، ثم تكتب جملك العشر عن نفسك' } },
 { k: { en: '6 and 7', ar: '6 و7' }, v: { en: 'Speaking and shadowing: say your own sentences, then copy the recording', ar: 'التحدث والتقليد: قل جملك، ثم قلّد التسجيل' } },
 { k: { en: '8', ar: '8' }, v: { en: 'Preparation, then the story', ar: 'التحضير، ثم القصة' } }
 ],
 rulesTitle: { en: 'Before you start', ar: 'قبل أن تبدأ' },
 rules: [
 { en: 'Read the Arabic first, then the English.', ar: 'اقرأ العربية أولاً، ثم الإنجليزية.' },
 { en: 'If an answer is wrong, read the reason, then try the next one.', ar: 'إذا كانت الإجابة خطأ، اقرأ السبب، ثم تابع.' },
 { en: 'The story is the last part. It waits for you.', ar: 'القصة هي الجزء الأخير. إنها تنتظرك.' }
 ] }
];

/* ---------- 2. PRACTICE: eight grammar questions and eight word questions ---------- */
window.PRACTICE = {
 pass: 0.7,
 draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 vIntro: { en: 'Word questions', ar: 'أسئلة الكلمات' },
 gBody: { en: 'Every question here tests grammar only: am, is and are, and the order of the words in a question. One short line each. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس القواعد فقط: am وis وare وترتيب الكلمات في السؤال. كل سؤال سطر واحد قصير، وتظهر الإجابات والأسباب بعد الإرسال.' },
 vBody: { en: 'Every question here tests words only: the greetings, the numbers one to ten, and the words we used in the lecture. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس الكلمات فقط: التحيات والأرقام من واحد إلى عشرة والكلمات التي استخدمناها في المحاضرة. تظهر الإجابات والأسباب بعد الإرسال.' },
 items: [
 { id: 'g1', kind: 'mc', ctx: { en: 'Your name', ar: 'اسمك' }, q: '___ am Omar.', o: ['I', 'You', 'He', 'She'], a: 0,
 why: { en: 'The verb am goes with I only.', ar: 'الفعل am يأتي مع I فقط.' } },
 { id: 'g2', kind: 'mc', ctx: { en: 'Your friend', ar: 'صديقك' }, q: 'You ___ my friend.', o: ['are', 'am', 'is', 'be'], a: 0,
 why: { en: 'The verb are goes with you.', ar: 'الفعل are يأتي مع you.' } },
 { id: 'g3', kind: 'mc', ctx: { en: 'A boy', ar: 'ولد' }, q: 'He ___ Ali.', o: ['is', 'am', 'are', 'be'], a: 0,
 why: { en: 'The verb is goes with he and she.', ar: 'الفعل is يأتي مع he وshe.' } },
 { id: 'g4', kind: 'mc', ctx: { en: 'A girl', ar: 'بنت' }, q: 'She ___ Sara.', o: ['is', 'am', 'are', 'be'], a: 0,
 why: { en: 'The verb is goes with she.', ar: 'الفعل is يأتي مع she.' } },
 { id: 'g5', kind: 'mc', ctx: { en: 'A question', ar: 'سؤال' }, q: '___ you Omar?', o: ['Are', 'Is', 'Am', 'Do'], a: 0,
 why: { en: 'In a question the verb comes first: Are you Omar?', ar: 'في السؤال يتقدم الفعل: Are you Omar?' } },
 { id: 'g6', kind: 'mc', ctx: { en: 'Short form', ar: 'الصيغة المختصرة' }, q: 'I ___ fine, thank you.', o: ['am', 'is', 'are', 'be'], a: 0,
 why: { en: 'I am, or the short form I\'m.', ar: 'I am، أو المختصرة I\'m.' } },
 { id: 'g7', kind: 'mc', ctx: { en: 'More than one', ar: 'أكثر من واحد' }, q: 'We ___ students.', o: ['are', 'am', 'is', 'be'], a: 0,
 why: { en: 'The verb are goes with we and they.', ar: 'الفعل are يأتي مع we وthey.' } },
 { id: 'g8', kind: 'mc', ctx: { en: 'A greeting', ar: 'تحية' }, q: '___ morning, teacher.', o: ['Good', 'Well', 'Fine', 'Nice'], a: 0,
 why: { en: 'The fixed greeting is Good morning.', ar: 'التحية الثابتة هي Good morning.' } },

 { id: 'v1', kind: 'mc', ctx: { en: 'In the morning', ar: 'في الصباح' }, q: 'Which greeting do you say at nine in the morning?', o: ['Good morning', 'Good night', 'Good evening', 'Goodbye'], a: 0,
 why: { en: 'Morning is before twelve. Good morning.', ar: 'الصباح قبل الثانية عشرة، فنقول Good morning.' } },
 { id: 'v2', kind: 'mc', ctx: { en: 'Before you sleep', ar: 'قبل النوم' }, q: 'Which one do you say when you go to bed?', o: ['Good night', 'Good morning', 'Hello', 'Nice to meet you'], a: 0,
 why: { en: 'Good night is for the end of the day, before sleeping.', ar: 'Good night تُقال في نهاية اليوم قبل النوم.' } },
 { id: 'v3', kind: 'mc', ctx: { en: 'First time you meet', ar: 'أول مرة تقابل فيها' }, q: 'Which sentence do you say when you meet someone new?', o: ['Nice to meet you', 'See you tomorrow', 'I am late', 'Good night'], a: 0,
 why: { en: 'Nice to meet you is only for the first time.', ar: 'Nice to meet you تُقال في أول لقاء فقط.' } },
 { id: 'v4', kind: 'mc', ctx: { en: 'Your age', ar: 'عمرك' }, q: 'How do you answer "How old are you?"', o: ['I am eleven.', 'I am fine.', 'My name is Ali.', 'I am from Cairo.'], a: 0,
 why: { en: 'The question asks your age, so the answer is a number.', ar: 'السؤال عن العمر، فالإجابة رقم.' } },
 { id: 'v5', kind: 'mc', ctx: { en: 'You did not hear', ar: 'لم تسمع' }, q: 'You did not understand. What do you say?', o: ['Can you repeat that, please?', 'Nice to meet you.', 'Good morning.', 'I am fine.'], a: 0,
 why: { en: 'Can you repeat that, please asks for the words again.', ar: 'Can you repeat that, please تطلب إعادة الكلام.' } },
 { id: 'v6', kind: 'mc', ctx: { en: 'Your name', ar: 'اسمك' }, q: 'Which sentence tells someone your name?', o: ['My name is Sara.', 'How are you?', 'I am fine.', 'See you tomorrow.'], a: 0,
 why: { en: 'My name is. gives the name.', ar: 'My name is. تعطي الاسم.' } },
 { id: 'v7', kind: 'mc', ctx: { en: 'The number', ar: 'الرقم' }, q: 'Which number is seven?', o: ['7', '9', '6', '4'], a: 0,
 why: { en: 'Seven is 7.', ar: 'seven تعني 7.' } },
 { id: 'v8', kind: 'mc', ctx: { en: 'Asking back', ar: 'السؤال بالمقابل' }, q: 'Someone says "How are you?" What do you answer?', o: ['I am fine, thank you.', 'My name is Ali.', 'Good night.', 'I am from Cairo.'], a: 0,
 why: { en: 'How are you asks about your state, so you answer I am fine.', ar: 'How are you تسأل عن الحال، فنجيب I am fine.' } }
 ],
 cues: {
 g2: 'خلي بالك: you تأخذ are دائماً، ولو كانت لشخص واحد.',
 g5: 'في السؤال، الفعل يسبق الفاعل: Are you.?'
 }
};

/* ---------- 3. LISTENING: the recording, ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: after the first class",
  "ar": "الاستماع: بعد أول حصة"
 },
 "sub": {
  "en": "A new conversation, then five questions.",
  "ar": "محادثة جديدة، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "Two students meet in the schoolyard after the first English class. It is not the conversation from the lecture: new people, new place, the same English.",
  "ar": "طالبان يتقابلان في فناء المدرسة بعد أول حصة إنجليزي. هذه ليست محادثة الشرح: أشخاص جدد ومكان جديد، ونفس الإنجليزية."
 },
 "src": {
  "en": "Written for this session, using the verb to be and the words from the lecture.",
  "ar": "مكتوبة لهذه الجلسة، وتستخدم فعل to be وكلمات الشرح."
 },
 "pass": 0.6,
 "people": {
  "Salma": {
   "en": "Salma",
   "ar": "سلمى"
  },
  "Karim": {
   "en": "Karim",
   "ar": "كريم"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "Listen for three things: the two names, where Karim is from, and what he likes.",
    "ar": "استمع لثلاثة أشياء: الاسمين، ومن أين كريم، وما يحبه."
   },
   "phrase": "Hi! Are you in the new English class?",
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
    "en": "\"Are you\" runs together as one sound, /əjə/, and the voice rises on the last word, \"class\".",
    "ar": "«Are you» بتتقال كصوت واحد /əjə/، والصوت بيطلع في آخر كلمة class."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "eb1s1-talk.mp3",
  "note": {
   "en": "Play it twice before the questions.",
   "ar": "شغّلها مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "start": 0.24,
    "end": 3.25,
    "who": "Salma",
    "text": "Hi! Are you in the new English class?",
    "ar": "أهلاً! هل أنت في فصل الإنجليزي الجديد؟",
    "tip": {
     "en": "Hi is short and warm; the question rises at the end.",
     "ar": "Hi قصيرة ودافئة، والسؤال يرتفع في النهاية."
    }
   },
   {
    "id": "l2",
    "start": 4.31,
    "end": 8.38,
    "who": "Karim",
    "text": "Yes, I am. My name is Karim.",
    "ar": "نعم. اسمي كريم.",
    "tip": {
     "en": "Short yes, then the name as one block.",
     "ar": "نعم قصيرة، ثم الاسم ككتلة واحدة."
    }
   },
   {
    "id": "l3",
    "start": 9.31,
    "end": 12.06,
    "who": "Salma",
    "text": "I am Salma. Where are you from?",
    "ar": "أنا سلمى. من أين أنت؟",
    "tip": {
     "en": "Stress SALma; the question rises on from.",
     "ar": "شدّد على SALma، والسؤال يرتفع على from."
    }
   },
   {
    "id": "l4",
    "start": 13.08,
    "end": 17.52,
    "who": "Karim",
    "text": "I am from Tanta. I live in Cairo now.",
    "ar": "أنا من طنطا. أسكن في القاهرة الآن.",
    "tip": {
     "en": "Two sentences: the first falls, the second stays flat.",
     "ar": "جملتان: الأولى تنزل والثانية بلا نبر."
    }
   },
   {
    "id": "l5",
    "start": 18.73,
    "end": 21.92,
    "who": "Salma",
    "text": "Me too! What is your favourite subject?",
    "ar": "وأنا أيضاً! ما مادتك المفضلة؟",
    "tip": {
     "en": "Me too quick and high; the question rises on subject.",
     "ar": "Me too سريعة ومرتفعة، والسؤال يرتفع على subject."
    }
   },
   {
    "id": "l6",
    "start": 22.77,
    "end": 26.83,
    "who": "Karim",
    "text": "English. I like reading short stories.",
    "ar": "الإنجليزية. أحب قراءة القصص القصيرة.",
    "tip": {
     "en": "Stress ENGlish, then the second sentence flows.",
     "ar": "شدّد على ENGlish، ثم تسير الجملة الثانية."
    }
   },
   {
    "id": "l7",
    "start": 27.86,
    "end": 29.83,
    "who": "Salma",
    "text": "Great. See you on Thursday!",
    "ar": "عظيم. أراك الخميس!",
    "tip": {
     "en": "Great is quick; the goodbye falls.",
     "ar": "Great سريعة، والوداع ينزل."
    }
   },
   {
    "id": "l8",
    "start": 30.8,
    "end": 31.5,
    "who": "Karim",
    "text": "See you!",
    "ar": "أراك!",
    "tip": {
     "en": "Two words, falling.",
     "ar": "كلمتان تنزلان."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "where",
   "q": {
    "en": "Where are they talking?",
    "ar": "أين يتحدثان؟"
   },
   "o": [
    "In the schoolyard",
    "At the school gate",
    "In a shop",
    "At home"
   ],
   "a": 0,
   "why": {
    "en": "The situation: after the first English class, in the schoolyard.",
    "ar": "الموقف: بعد أول حصة إنجليزي في فناء المدرسة."
   }
  },
  {
   "id": "q2",
   "item": "names",
   "q": {
    "en": "What are the two names?",
    "ar": "ما الاسمان؟"
   },
   "o": [
    "Salma and Karim",
    "Nadia and Peter",
    "Hoda and Youssef",
    "Matt and Sarah"
   ],
   "a": 0,
   "why": {
    "en": "The girl is Salma and the boy is Karim.",
    "ar": "البنت سلمى والولد كريم."
   }
  },
  {
   "id": "q3",
   "item": "from",
   "q": {
    "en": "Where is Karim from?",
    "ar": "من أين كريم؟"
   },
   "o": [
    "Tanta",
    "Cairo",
    "Alexandria",
    "Giza"
   ],
   "a": 0,
   "why": {
    "en": "He says \"I am from Tanta.\"",
    "ar": "يقول \"I am from Tanta.\""
   }
  },
  {
   "id": "q4",
   "item": "fav",
   "q": {
    "en": "What is Karim's favourite subject?",
    "ar": "ما مادة كريم المفضلة؟"
   },
   "o": [
    "English",
    "Maths",
    "Science",
    "Arabic"
   ],
   "a": 0,
   "why": {
    "en": "He says \"English. I like reading short stories.\"",
    "ar": "يقول \"English. I like reading short stories.\""
   }
  },
  {
   "id": "q5",
   "item": "when",
   "q": {
    "en": "When will they meet again?",
    "ar": "متى سيتقابلان مرة أخرى؟"
   },
   "o": [
    "On Thursday",
    "Tomorrow",
    "On Friday",
    "Next month"
   ],
   "a": 0,
   "why": {
    "en": "Salma says \"See you on Thursday!\"",
    "ar": "سلمى تقول \"See you on Thursday!\""
   }
  }
 ]
};

/* ---------- 4. READING: a short text in the shape ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'All about Khalida', ar: 'كل شيء عن خالدة' },
 text: [
 'My name is Khalida. I am eleven years old. I am from Egypt, and I live in Cairo with my family.',
 'I am a student. I go to a big school. My favourite subject is English, and my favourite colour is blue.',
 'I have one brother. His name is Ali. He is nine. We go to school together every morning.',
 'After school I do my homework, and then I help my mother at home. I like football, and I play with my brother in the street.',
 'On Friday we visit my grandmother. She makes lunch for all the family. I love Friday.'
 ],
 textAr: [
 'اسمي خالدة. عمري أحد عشر عاماً. أنا من مصر، وأسكن في القاهرة مع أسرتي.',
 'أنا طالبة. أذهب إلى مدرسة كبيرة. مادتي المفضلة هي الإنجليزية، ولوني المفضل هو الأزرق.',
 'عندي أخ واحد. اسمه علي. عمره تسع سنوات. نذهب إلى المدرسة معاً كل صباح.',
 'بعد المدرسة أعمل واجباتي، ثم أساعد أمي في البيت. أحب كرة القدم، وألعب مع أخي في الشارع.',
 'يوم الجمعة نزور جدتي. تطبخ الغداء لكل الأسرة. أحب يوم الجمعة.'
 ],
 note: { en: 'Five questions about the text. Every answer is in the text.', ar: 'خمسة أسئلة عن النص. كل إجابة موجودة في النص.' },
 qs: [
 { id: 'r1', q: 'How old is Khalida?', o: ['Eleven', 'Nine', 'Twelve', 'Ten'], a: 0,
 why: { en: 'The text says "I am eleven years old."', ar: 'النص يقول "I am eleven years old."' } },
 { id: 'r2', q: 'Where does she live?', o: ['In Cairo', 'In Alexandria', 'In Giza', 'In London'], a: 0,
 why: { en: 'She says "I live in Cairo with my family."', ar: 'تقول "I live in Cairo with my family."' } },
 { id: 'r3', q: 'What is her favourite subject?', o: ['English', 'Maths', 'Arabic', 'Science'], a: 0,
 why: { en: 'She says "My favourite subject is English."', ar: 'تقول "My favourite subject is English."' } },
 { id: 'r4', q: 'Who is Ali?', o: ['Her brother', 'Her father', 'Her teacher', 'Her friend'], a: 0,
 why: { en: 'She says "I have one brother. His name is Ali."', ar: 'تقول "I have one brother. His name is Ali."' } },
 { id: 'r5', q: 'What happens on Friday?', o: ['They visit their grandmother.', 'They go to school.', 'They play football.', 'They do homework.'], a: 0,
 why: { en: 'The last line says "On Friday we visit my grandmother."', ar: 'السطر الأخير يقول "On Friday we visit my grandmother."' } }
 ],
 personal: {
 q: { en: 'Now write about yourself, in three or four sentences: your name, your age, where you are from, and one thing you like.', ar: 'اكتب الآن عن نفسك في ثلاث أو أربع جمل: اسمك، وعمرك، ومن أين أنت، وشيء واحد تحبه.' },
 minWords: 15,
 hint: { en: 'Use the text as a model. Change the words to your own.', ar: 'استخدم النص كقالب، وغيّر الكلمات إلى معلوماتك.' }
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 10, minWords: 40, needPhrases: 3,
 prompt: { en: 'Write the ten sentences that introduce you, from the lecture card.', ar: 'اكتب الجمل العشر التي تعرّف بنفسك، من كارت الشرح.' },
 help: [
 { en: 'Use the ten lines from the lecture card, in the same order.', ar: 'استخدم الأسطر العشرة من كارت الشرح بنفس الترتيب.' },
 { en: 'Fill every blank with your own information, not with the model.', ar: 'املأ كل فراغ بمعلوماتك أنت، لا بمعلومات النموذج.' },
 { en: 'Say each sentence out loud before you write it.', ar: 'قُل كل جملة بصوت عالٍ قبل أن تكتبها.' }
 ],
 starters: ['My name is …', 'I am … years old.', 'I am a student in … school.', 'I am from Egypt.', 'I live in …', 'I have …', 'My favourite food is …', 'I also like …', 'My favourite colour is …', 'In my free time, I …'],
 phrases: ['my name is', 'I am', 'years old', 'I am from', 'I live in', 'I have', 'my favourite', 'I also like', 'in my free time', 'student'],
 modelAr: [
 'اسمي عمر.',
 'عمري اثنا عشر عاماً.',
 'أنا طالب في المدرسة الابتدائية.',
 'أنا من مصر.',
 'أسكن في كفر الزيات.',
 'عندي أخ واحد وأخت واحدة.',
 'طعامي المفضل هو الكشري.',
 'أحب البيتزا أيضاً.',
 'لوني المفضل هو الأزرق.',
 'في وقت فراغي، ألعب كرة القدم مع أخي.'
 ],
 model: [
 'My name is Omar.',
 'I am twelve years old.',
 'I am a student in primary school.',
 'I am from Egypt.',
 'I live in Kafr Elzayat.',
 'I have one brother and one sister.',
 'My favourite food is koshari.',
 'I also like pizza.',
 'My favourite colour is blue.',
 'In my free time, I play football with my brother.'
 ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 15, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'What is your name?', qAr: 'ما اسمك؟', use: ['My name is …', 'I am …'], model: 'My name is Omar. I am twelve years old. I am a student.', modelAr: 'اسمي عمر. عمري اثنا عشر عاماً. أنا طالب.' },
 { id: 's2', q: 'Where are you from, and where do you live?', qAr: 'من أين أنت، وأين تسكن؟', use: ['I am from …', 'I live in …'], model: 'I am from Egypt. I live in Cairo with my family. My school is near my house.', modelAr: 'أنا من مصر. أسكن في القاهرة مع أسرتي. مدرستي قريبة من بيتي.' },
 { id: 's3', q: 'How old are you?', qAr: 'كم عمرك؟', use: ['I am … years old.'], model: 'I am twelve years old. My brother is nine. We go to school together.', modelAr: 'عمري اثنا عشر عاماً. أخي عمره تسع سنوات. نذهب إلى المدرسة معاً.' },
 { id: 's4', q: 'What is your favourite food or colour?', qAr: 'ما طعامك المفضل أو لونك المفضل؟', use: ['My favourite … is …'], model: 'My favourite food is koshari. My favourite colour is blue. I like football too.', modelAr: 'طعامي المفضل هو الكشري. لوني المفضل هو الأزرق. أحب كرة القدم أيضاً.' },
 { id: 's5', q: 'Someone new joins your class. What do you say to them?', qAr: 'طالب جديد ينضم إلى فصلك. ماذا تقول له؟', use: ['Hello.', 'My name is …', 'Nice to meet you.', 'How are you?'], model: 'Hello. My name is Omar. Nice to meet you. How are you? This is my friend Ali. He is in our class.' }
 ],
 tips: [
 { en: 'Say the sentence in English first, slowly. Arabic is only for thinking.', ar: 'قل الجملة بالإنجليزية أولاً وببطء. العربية للتفكير فقط.', modelAr: 'مرحباً. اسمي عمر. تشرّفت بمعرفتك. كيف حالك؟ هذا صديقي علي. هو في فصلنا.' },
 { en: 'You may read your writing from the last part out loud here.', ar: 'يمكنك أن تقرأ ما كتبته في الجزء السابق بصوت عالٍ هنا.' },
 { en: 'If you stop, start again from your name. Keep going.', ar: 'إذا توقفت، ابدأ من اسمك مرة أخرى. واصل.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'eb1s1-talk.mp3',
 lines: [
 { id: 'l01', slow: 'eb1s1-l01-slow.wav', start: 0.24, end: 1.08, who: 'Salma', text: 'Hi!', ar: 'أهلاً!',
 tip: { en: 'Short and warm, a small rise.', ar: 'قصيرة ودافئة، بارتفاع صغير.' } },
 { id: 'l02', slow: 'eb1s1-l02-slow.wav', start: 1.35, end: 3.25, who: 'Salma', text: 'Are you in the new English class?', ar: 'هل أنت في فصل الإنجليزي الجديد؟',
 tip: { en: 'The voice rises at the end.', ar: 'الصوت يرتفع في النهاية.' } },
 { id: 'l03', slow: 'eb1s1-l03-slow.wav', start: 4.31, end: 5.71, who: 'Karim', text: 'Yes, I am.', ar: 'نعم.',
 tip: { en: 'Two short words, then stop.', ar: 'كلمتان قصيرتان ثم توقف.' } },
 { id: 'l04', slow: 'eb1s1-l04-slow.wav', start: 6.34, end: 8.38, who: 'Karim', text: 'My name is Karim.', ar: 'اسمي كريم.',
 tip: { en: 'One block, stress KArim.', ar: 'كتلة واحدة، وشدّد على KArim.' } },
 { id: 'l05', slow: 'eb1s1-l05-slow.wav', start: 10.92, end: 12.06, who: 'Salma', text: 'Where are you from?', ar: 'من أين أنت؟',
 tip: { en: 'Rise on from.', ar: 'ارفع صوتك على from.' } },
 { id: 'l06', slow: 'eb1s1-l06-slow.wav', start: 13.08, end: 15.00, who: 'Karim', text: 'I am from Tanta.', ar: 'أنا من طنطا.',
 tip: { en: 'I am runs together as I\'m in fast speech.', ar: 'I am تندمج إلى I\'m في الكلام السريع.' } },
 { id: 'l07', slow: 'eb1s1-l07-slow.wav', start: 20.03, end: 21.92, who: 'Salma', text: 'What is your favourite subject?', ar: 'ما مادتك المفضلة؟',
 tip: { en: 'Rise on subject.', ar: 'ارفع صوتك على subject.' } },
 { id: 'l08', slow: 'eb1s1-l08-slow.wav', start: 28.70, end: 29.83, who: 'Salma', text: 'See you on Thursday!', ar: 'أراك الخميس!',
 tip: { en: 'One block, falling at the end.', ar: 'كتلة واحدة تنزل في النهاية.' } }
 ],
 src: { en: 'The same new conversation you heard in Listening: Salma and Karim in the schoolyard.', ar: 'نفس المحادثة الجديدة التي سمعتها في الاستماع: سلمى وكريم في فناء المدرسة.' }
};

/* ---------- 8. PREPARATION FOR SESSION 2 ---------- */
window.PREP = {
 "next": 2,
 "title": {
  "en": "Words to memorise before the next session",
  "ar": "كلمات تحفظها قبل الجلسة الجاية"
 },
 "lead": {
  "en": "Five words and one sentence. Say each one out loud three times.",
  "ar": "خمس كلمات وجملة واحدة. قُل كل واحدة بصوت عالٍ ثلاث مرات."
 },
 "vocab": [
  {
   "en": "A car",
   "ar": "سيارة",
   "pct": 100,
   "ex": "",
   "src": "next"
  },
  {
   "en": "a bus",
   "ar": "أتوبيس",
   "pct": 90,
   "ex": "",
   "src": "next"
  },
  {
   "en": "a bike",
   "ar": "دراجة",
   "pct": 80,
   "ex": "",
   "src": "next"
  },
  {
   "en": "a train",
   "ar": "قطار",
   "pct": 70,
   "ex": "",
   "src": "next"
  },
  {
   "en": "a plane",
   "ar": "طائرة",
   "pct": 60,
   "ex": "",
   "src": "next"
  },
  {
   "en": "A dog",
   "ar": "كلب",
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
  "file": "eb1s1-prep-v2.mp4",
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
    "Sami",
    "Layla",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Sami speaks first.",
    "ar": "Sami هو أول من يتكلم."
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
    "en": "Two people speak: Sami and Layla.",
    "ar": "شخصان يتكلمان: Sami وLayla."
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
   "q": "Which word means \"سيارة\"?",
   "o": [
    "a bus",
    "a train",
    "a bike",
    "A car"
   ],
   "a": 3,
   "why": {
    "en": "A car means سيارة.",
    "ar": "A car معناها سيارة."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"أتوبيس\"?",
   "o": [
    "a bike",
    "a bus",
    "A car",
    "a train"
   ],
   "a": 1,
   "why": {
    "en": "a bus means أتوبيس.",
    "ar": "a bus معناها أتوبيس."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"دراجة\"?",
   "o": [
    "a train",
    "a bike",
    "A car",
    "a bus"
   ],
   "a": 1,
   "why": {
    "en": "a bike means دراجة.",
    "ar": "a bike معناها دراجة."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"قطار\"?",
   "o": [
    "a bike",
    "a bus",
    "a train",
    "A car"
   ],
   "a": 2,
   "why": {
    "en": "a train means قطار.",
    "ar": "a train معناها قطار."
   }
  }
 ],
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "marks": [
  "A car",
  "a bus",
  "a bike",
  "a train",
  "a plane",
  "A dog"
 ],
 "dialogue": [
  {
   "who": "Sami",
   "text": "No bus today. I go by train.",
   "ar": "مفيش أتوبيس النهاردة. أنا بروح بالقطر.",
   "audio": "prep-eb1s1-s01.mp3"
  },
  {
   "who": "Layla",
   "text": "My car is at my sister's. I walk with my dog.",
   "ar": "عربيتي عند أختي. أنا بمشي مع كلبي.",
   "audio": "prep-eb1s1-s02.mp3"
  },
  {
   "who": "Sami",
   "text": "A bike is faster than a bus.",
   "ar": "العجلة أسرع من الأتوبيس.",
   "audio": "prep-eb1s1-s03.mp3"
  },
  {
   "who": "Layla",
   "text": "Then buy a plane! Ha!",
   "ar": "يبقى اشتري طيارة! ها!",
   "audio": "prep-eb1s1-s04.mp3"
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
   "en": "2 people speak: Sami and Layla.",
   "ar": "2 أشخاص بيتكلموا: Sami و Layla."
  }
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true
};

/* ---------- 9. STORY: part one of the seven, one part for this session ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 {
 id: 'p1', session: 1, file: 'story-p1.mp4', poster: 'story-p1.jpg',
 line: { en: 'The girl with brown eyes', ar: 'البنت ذات العيون البنية' },
 qs: [
 { id: 'p1q1', q: 'What does Mansour come to sell?', o: ['Watermelons', 'Flowers', 'Bread', 'Clothes'], a: 0,
 why: { en: 'The story says "Mansour comes to sell watermelons."', ar: 'القصة تقول "Mansour comes to sell watermelons."' } },
 { id: 'p1q2', q: 'What colour are the watermelons?', o: ['Green', 'Red', 'Yellow', 'Brown'], a: 0,
 why: { en: 'The story says "Big green watermelons!"', ar: 'القصة تقول "Big green watermelons!"' } },
 { id: 'p1q3', q: 'What is the girl\'s name?', o: ['Marissa', 'Yasmin', 'Amina', 'Salma'], a: 0,
 why: { en: 'The story says "The girl\'s name is Marissa."', ar: 'القصة تقول إن اسم البنت مريسة.' } },
 { id: 'p1q4', q: 'Where does Mansour go the next day?', o: ['To Marissa\'s house', 'To the market', 'To the big house', 'To sell more watermelons'], a: 0,
 why: { en: 'The story says "The next day, Mansour goes to Marissa\'s house."', ar: 'القصة تقول "The next day, Mansour goes to Marissa\'s house."' } },
 { id: 'p1q5', q: 'Who opens the door?', o: ['Marissa\'s father', 'Marissa', 'Marissa\'s mother', 'Mansour'], a: 0,
 why: { en: 'The story says "Marissa\'s father opens the door."', ar: 'القصة تقول إن أبا مريسة هو الذي فتح الباب.' } }
 ]
 }
 ]
};

/* Home study: the same language as the lecture, in a context of its own, with a new conversation
   the student has never heard. Nothing here repeats the lecture or the preparation. */
window.HOME = {
  title: { en: 'Home study', ar: 'مذاكرة البيت' },
  intro: { en: 'The same words and the same patterns as the lecture, in a place the lecture never goes: the school gate on the first morning.', ar: 'نفس الكلمات ونفس التراكيب اللي في المحاضرة، بس في مكان المحاضرة ماوصلتلوش: بوابة المدرسة أول الصبح.' },
  pendingAudio: true,
  note: { en: 'Listen once without reading, then listen again and read. Two parents meet at the school gate.', ar: 'اسمع مرة من غير قراءة، وبعدين اسمع واقرأ. أب وأم بيتقابلوا على بوابة المدرسة.' },
  dialogue: [
    { who: 'Hoda', text: "Good morning. My name's Hoda. My son is number seven.", audio: 'home-eb1s1-h01.mp3' },
    { who: 'Sameh', text: "Good morning, Hoda. I'm Sameh. My daughter is number ten.", audio: 'home-eb1s1-h02.mp3' },
    { who: 'Hoda', text: 'How are you today?', audio: 'home-eb1s1-h03.mp3' },
    { who: 'Sameh', text: "I'm fine, thank you. Goodbye, and see you tomorrow.", audio: 'home-eb1s1-h04.mp3' }
  ],
  quiz: [
    { q: 'Who speaks first?', o: ['Hoda', 'Sameh', 'The teacher', 'A child'], a: 0,
      why: { en: 'Hoda speaks first: good morning, my name is Hoda.', ar: 'هدى أول من يتكلم: صباح الخير، اسمي هدى.' } },
    { q: 'Where are they?', o: ['At the school gate', 'At the airport', 'In a shop', 'At the doctor'], a: 0,
      why: { en: 'They talk about their children and the school list, so they are at the school gate.', ar: 'بيتكلموا عن أولادهم وعن قائمة المدرسة، يبقى هم على بوابة المدرسة.' } },
    { q: 'What number is Sameh\'s daughter?', o: ['Ten', 'Seven', 'Two', 'One'], a: 0,
      why: { en: 'Sameh says: my daughter is number ten.', ar: 'سامح بيقول: بنتي رقم عشرة.' } }
  ],
  task: {
    title: { en: 'Write two lines', ar: 'اكتب سطرين' },
    body: { en: 'Write a short greeting between two people you know: hello, your name, how are you, goodbye. Two lines only.', ar: 'اكتب تحية قصيرة بين شخصين تعرفهم: أهلاً، اسمك، إزيك، سلام. سطرين بس.' },
    ph: { en: 'Hello. My name is ...', ar: 'أهلاً. اسمي ...' },
    save: { en: 'Save my two lines', ar: 'احفظ السطرين' }
  }
};
