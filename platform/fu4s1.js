/* FU4, Session 1: the content module for one session, in the same shape as l2s1.js.

 Source of every line below:
 session = FU4/Session1.file (Starter, Lesson One)
 book = (Lesson One) and (Lesson Two)
 auth = composed on the words and structures, because the exercise
 items are printed pages the platform cannot reproduce; nothing here invents a
 word or a structure the lesson does not teach.

 STATUS: staged, not published, and not yet walked.
 - listen and shadow have no audio yet: the tracks 01-03 are not in Drive, so their
 lines point at file names that do not exist. Either we generate the lines with the
 approved voice and Ahmed drags the mp3s in, or the listen part is dropped from the kids
 shape. Do not publish this session until that is settled.
 - the session's level identity is not settled either: FU4 is A1 level 4 in the 32-level
 path he described, and the path still shows 16 levels.
*/
window.SESSION_KEY = 'fu4s1';
window.SESSION_LEVEL = 4;
window.SESSION_N = 1;

window.COURSE = {
 student: { name: 'Friend' },
 cefr: ['A1', 'A2', 'B1', 'B2'],
 bands: [
 { band: 'A1', levels: [1, 2, 3, 4, 5, 6, 7, 8], now: 4 },
 { band: 'A2', levels: [9, 10, 11, 12, 13, 14, 15, 16] },
 { band: 'B1', levels: [17, 18, 19, 20, 21, 22, 23, 24] },
 { band: 'B2', levels: [25, 26, 27, 28, 29, 30, 31, 32] }
 ],
 levelNow: 4,
 session: {
 n: 1,
 title: { en: 'Welcome back! Meet my family', ar: 'أهلاً بعودتك! تعرّف على عائلتي' },
 unit: { en: 'Starter, Lesson One', ar: 'التمهيدي، الدرس الأول' }
 },
 sessions: [
 { n: 1, title: { en: 'Welcome back! Meet my family', ar: 'أهلاً بعودتك! تعرّف على عائلتي' }, src: 'session' },
 { n: 2, title: { en: 'Session 2', ar: 'الجلسة 2' } },
 { n: 3, title: { en: 'Session 3', ar: 'الجلسة 3' } },
 { n: 4, title: { en: 'Session 4', ar: 'الجلسة 4' } },
 { n: 5, title: { en: 'Session 5', ar: 'الجلسة 5' } },
 { n: 6, title: { en: 'Session 6', ar: 'الجلسة 6' } },
 { n: 7, title: { en: 'Session 7', ar: 'الجلسة 7' } }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep', 'story'];


/* ---------- 10. THE STORY: seven painted parts, watched in order ----------
 The seven videos are not in the repository yet. Until they are, the part shows one calm line
 instead of an empty player. When the files land, each entry takes:
 { id: 'p1', file: 'story-p1.mp4', poster: 'story-p1.webp', line: { en: '.', ar: '.' } }
 and the part plays them in order, one at a time, in the same shell as every other part. */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 {
 id: 'p1', session: 1, file: 'story-p1.mp4', poster: 'story-p1.webp',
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
 },
 { id: 'p2', session: 2, file: 'story-p2.mp4', poster: 'story-p2.webp',
 line: { en: 'Five hundred coins', ar: 'خمسمائة عملة' },
 qs: [
 { id: 'p2q1', q: 'Does Marissa\'s father like Mansour?', o: ['Yes, he does.', 'No, he doesn\'t.', 'He is angry with him.', 'The story does not say.'], a: 0,
 why: { en: 'The story says "Marissa\'s father likes Mansour."', ar: 'القصة تقول "Marissa\'s father likes Mansour."' } },
 { id: 'p2q2', q: 'How much money does Mansour have?', o: ['Twenty coins', 'Five hundred coins', 'Fifty coins', 'No money at all'], a: 0,
 why: { en: 'Mansour answers "Twenty coins."', ar: 'منصور يرد "Twenty coins."' } },
 { id: 'p2q3', q: 'How much does Marissa\'s father want?', o: ['Five hundred coins', 'Twenty coins', 'Fifty coins', 'One hundred coins'], a: 0,
 why: { en: 'He says "Come back when you have five hundred."', ar: 'يقول "Come back when you have five hundred."' } },
 { id: 'p2q4', q: 'What can Mansour do when he has that money?', o: ['Marry Marissa', 'Buy the big house', 'Take her to the market', 'Come back tomorrow'], a: 0,
 why: { en: 'He says "Then you can marry Marissa."', ar: 'يقول "Then you can marry Marissa."' } },
 { id: 'p2q5', q: 'Who does Mansour think can give him the money?', o: ['His rich uncle', 'His father', 'Marissa\'s father', 'A friend at the market'], a: 0,
 why: { en: 'He thinks "My rich uncle! Perhaps he can give me some money."', ar: 'يفكر "My rich uncle! Perhaps he can give me some money."' } }
 ] },
 { id: 'p3', session: 3, file: 'story-p3.mp4', poster: 'story-p3.webp',
 line: { en: 'Poor donkey', ar: 'مسكين يا حمار' },
 qs: [
 { id: 'p3q1', q: 'What does the uncle\'s house look like?', o: ['Old and broken', 'New and big', 'Small and new', 'White and clean'], a: 0,
 why: { en: 'The story says "Everything is old." and "Everything is broken."', ar: 'القصة تقول "Everything is old." و"Everything is broken."' } },
 { id: 'p3q2', q: 'What colour is the uncle\'s donkey?', o: ['White', 'Brown', 'Grey', 'Black'], a: 0,
 why: { en: 'The story says "Mansour sees his uncle\'s white donkey."', ar: 'القصة تقول "Mansour sees his uncle\'s white donkey."' } },
 { id: 'p3q3', q: 'Who does Mansour give some coins to?', o: ['A farmer', 'His uncle', 'Marissa', 'A man in the town'], a: 0,
 why: { en: 'The story says "Mansour gives some coins to a farmer."', ar: 'القصة تقول "Mansour gives some coins to a farmer."' } },
 { id: 'p3q4', q: 'What does Mansour ask for the donkey?', o: ['Some hay', 'Some water', 'Some money', 'A blanket'], a: 0,
 why: { en: 'He says "Can I have some hay for this donkey, please."', ar: 'يقول "Can I have some hay for this donkey, please."' } },
 { id: 'p3q5', q: 'What does the donkey do after it eats?', o: ['It scratches the ground with one foot', 'It runs away', 'It goes to sleep', 'It eats more hay'], a: 0,
 why: { en: 'The story says "Then it scratches the ground with one foot."', ar: 'القصة تقول "Then it scratches the ground with one foot."' } }
 ] },
 { id: 'p4', session: 4, file: 'story-p4.mp4', poster: 'story-p4.webp',
 line: { en: 'I can\'t remember', ar: 'لا أتذكر' },
 qs: [
 { id: 'p4q1', q: 'How does Mansour\'s uncle look?', o: ['Thin and sad', 'Big and strong', 'Young and happy', 'Tall and rich'], a: 0,
 why: { en: 'The story says "He looks thin and sad."', ar: 'القصة تقول "He looks thin and sad."' } },
 { id: 'p4q2', q: 'What can\'t the uncle remember?', o: ['Where his money is', 'Mansour\'s name', 'His donkey\'s name', 'The way to town'], a: 0,
 why: { en: 'He says "I don\'t know where my money is. I can\'t remember."', ar: 'يقول "I don\'t know where my money is. I can\'t remember."' } },
 { id: 'p4q3', q: 'What does Mansour ask his uncle for?', o: ['Some work', 'Five hundred coins', 'Some food', 'The donkey'], a: 0,
 why: { en: 'Mansour says "Can you give me some work?"', ar: 'منصور يقول "Can you give me some work?"' } },
 { id: 'p4q4', q: 'How long do they look for the money?', o: ['All day', 'One hour', 'Two days', 'A week'], a: 0,
 why: { en: 'The story says "They look all day."', ar: 'القصة تقول "They look all day."' } },
 { id: 'p4q5', q: 'What does the uncle say he must do tomorrow?', o: ['Sell his donkey', 'Sell his house', 'Find the money', 'Go to town'], a: 0,
 why: { en: 'He says "Tomorrow I must sell my donkey."', ar: 'يقول "Tomorrow I must sell my donkey."' } }
 ] },
 { id: 'p5', session: 5, file: 'story-p5.mp4', poster: 'story-p5.webp',
 line: { en: 'You are a good boy', ar: 'أنت ولد طيب' },
 qs: [
 { id: 'p5q1', q: 'Where do Mansour and his uncle go the next day?', o: ['Into town', 'To Marissa\'s house', 'To Mansour\'s home', 'To the school'], a: 0,
 why: { en: 'The story says "So the next day they walk into town."', ar: 'القصة تقول "So the next day they walk into town."' } },
 { id: 'p5q2', q: 'Who wants to buy the donkey in town?', o: ['No one', 'A farmer', 'Marissa\'s father', 'Two men'], a: 0,
 why: { en: 'The story says "But no one wants the donkey."', ar: 'القصة تقول "But no one wants the donkey."' } },
 { id: 'p5q3', q: 'Who buys the donkey in the end?', o: ['Mansour', 'A farmer', 'Two men', 'Marissa'], a: 0,
 why: { en: 'Mansour says "Sell your donkey to me."', ar: 'منصور يقول "Sell your donkey to me."' } },
 { id: 'p5q4', q: 'What does Mansour have after he buys the donkey?', o: ['The donkey and no money', 'Five hundred coins', 'The donkey and the coins', 'Nothing at all'], a: 0,
 why: { en: 'The story says "But Mansour has no money now. He only has the donkey."', ar: 'القصة تقول "But Mansour has no money now. He only has the donkey."' } },
 { id: 'p5q5', q: 'What do the two men tell Mansour?', o: ['His uncle is dead', 'His uncle is rich', 'His uncle is looking for him', 'The house is sold'], a: 0,
 why: { en: 'They say "Your uncle is dead!"', ar: 'يقولان "Your uncle is dead!"' } }
 ] },
 { id: 'p6', session: 6, file: 'story-p6.mp4', poster: 'story-p6.webp',
 line: { en: 'Are you telling me something?', ar: 'هل تخبرني بشيء؟' },
 qs: [
 { id: 'p6q1', q: 'Who does Mansour think about on the way?', o: ['Marissa', 'His uncle', 'His mother', 'The farmer'], a: 0,
 why: { en: 'The story says "Mansour thinks about Marissa."', ar: 'القصة تقول "Mansour thinks about Marissa."' } },
 { id: 'p6q2', q: 'What does Mansour give the donkey to eat?', o: ['Some hay', 'Some water', 'Some bread', 'Some grass'], a: 0,
 why: { en: 'The story says "He gives the donkey some hay."', ar: 'القصة تقول "He gives the donkey some hay."' } },
 { id: 'p6q3', q: 'What does the donkey do instead of eating and drinking?', o: ['It scratches the ground', 'It runs away', 'It lies down', 'It eats hungrily'], a: 0,
 why: { en: 'The story says "It just scratches the ground again."', ar: 'القصة تقول "It just scratches the ground again."' } },
 { id: 'p6q4', q: 'What does Mansour ask the donkey?', o: ['"Are you telling me something?"', '"Are you hungry?"', '"Are you thirsty?"', '"Do you want to go home?"'], a: 0,
 why: { en: 'He asks "Are you telling me something?"', ar: 'يسأل "Are you telling me something?"' } },
 { id: 'p6q5', q: 'Where do they stop?', o: ['At the house', 'In town', 'At Marissa\'s house', 'By the river'], a: 0,
 why: { en: 'The story says "At last they come to the house."', ar: 'القصة تقول "At last they come to the house."' } }
 ] },
 { id: 'p7', session: 7, file: 'story-p7.mp4', poster: 'story-p7.webp',
 line: { en: 'The box in the ground', ar: 'الصندوق في الأرض' },
 qs: [
 { id: 'p7q1', q: 'What does Mansour dig with?', o: ['An old spade', 'His hands', 'A stick', 'A knife'], a: 0,
 why: { en: 'The story says "There is an old spade by the house."', ar: 'القصة تقول "There is an old spade by the house."' } },
 { id: 'p7q2', q: 'What does Mansour find in the ground?', o: ['A box full of money', 'An old spade', 'A key', 'The donkey\'s food'], a: 0,
 why: { en: 'The story says "A box full of money."', ar: 'القصة تقول "A box full of money."' } },
 { id: 'p7q3', q: 'Whose money is it?', o: ['His uncle\'s', 'Marissa\'s', 'The farmer\'s', 'The donkey\'s'], a: 0,
 why: { en: 'The story says "His uncle\'s money."', ar: 'القصة تقول "His uncle\'s money."' } },
 { id: 'p7q4', q: 'What does Mansour do at the end?', o: ['He marries Marissa', 'He sells the donkey', 'He leaves the house', 'He sells watermelons again'], a: 0,
 why: { en: 'The story says "Mansour marries Marissa."', ar: 'القصة تقول "Mansour marries Marissa."' } },
 { id: 'p7q5', q: 'What does the donkey wear at the wedding?', o: ['A suit', 'A hat', 'A red scarf', 'A new collar'], a: 0,
 why: { en: 'The story says "The donkey has a suit too."', ar: 'القصة تقول "The donkey has a suit too."' } }
 ] }
 ]
};
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. STUDY: the cards a child reads before anything else ---------- */
window.STUDY = [
 {
  "id": "how",
  "type": "how",
  "src": "deck p.4-5, Starter Lesson One and Lesson Two",
  "title": {
   "en": "How this session works",
   "ar": "كيف تعمل هذه الجلسة"
  },
  "facts": [
   {
    "k": {
     "en": "Your level",
     "ar": "مستواك"
    },
    "v": {
     "en": "A1 for children, level 4",
     "ar": "A1 للأطفال، المستوى 4 (FU4)"
    }
   },
   {
    "k": {
     "en": "The deck",
     "ar": "الديك"
    },
    "v": {
     "en": "Family and Friends 2, Starter, Lesson One and Lesson Two, book pages 4 and 5",
     "ar": "Family and Friends 2، Starter، الدرس الأول والتاني، صفحتا ٤ و٥"
    }
   },
   {
    "k": {
     "en": "This session",
     "ar": "هذه الجلسة"
    },
    "v": {
     "en": "The Welcome song in two verses, the video tour story with Rosy and Billy, and the words for the family and the classroom",
     "ar": "أغنية Welcome في مقطعين، وقصة الجولة بالفيديو مع روزي وبيلي، وكلمات العيلة والفصل"
    }
   },
   {
    "k": {
     "en": "To finish",
     "ar": "لتنهي"
    },
    "v": {
     "en": "Do every card in order, and sing and say the lines out loud",
     "ar": "أنجز كل كارت بالترتيب، وغنّي وقول السطور بصوت عالٍ"
    }
   }
  ]
 },
 {
  "id": "family",
  "type": "phrases",
  "src": "deck p.4, the words the story uses",
  "title": {
   "en": "The family words",
   "ar": "كلمات العيلة"
  },
  "lead": {
   "en": "Nine people in the story. Point at each one and say the word.",
   "ar": "تسع أشخاص في القصة. أشر على كل واحد وقول الكلمة."
  },
  "items": [
   {
    "en": "mum",
    "ar": "ماما"
   },
   {
    "en": "dad",
    "ar": "بابا"
   },
   {
    "en": "brother",
    "ar": "أخ"
   },
   {
    "en": "sister",
    "ar": "أخت"
   },
   {
    "en": "grandma",
    "ar": "جدة"
   },
   {
    "en": "grandpa",
    "ar": "جد"
   },
   {
    "en": "aunt",
    "ar": "خالة / عمة"
   },
   {
    "en": "uncle",
    "ar": "خال / عم"
   },
   {
    "en": "cousin",
    "ar": "ابن/بنت الخال أو العم"
   }
  ]
 },
 {
  "id": "song",
  "type": "pics",
  "src": "deck p.4, Lesson One exercise 1, audio 01",
  "title": {
   "en": "Listen and sing: the Welcome song",
   "ar": "اسمع وغنّي: أغنية Welcome"
  },
  "lead": {
   "en": "The deck's song, both verses. Listen once, then sing verse one with the recording, then verse two.",
   "ar": "أغنية الديك، المقطعين. اسمع مرة، وبعدين غنّي المقطع الأول مع التسجيل، وبعدين التاني."
  },
  "audio": "fu4s1-aud1.mp3",
  "figs": [
   {
    "img": "fu4s1-ex1.webp",
    "cap": "Welcome back, to all our friends. Fun and learning, never end! Welcome back, it's a happy day. A day for learning, a day for play!"
   }
  ]
 },
 {
  "id": "singdo",
  "type": "game",
  "src": "deck p.4, Lesson One exercise 2, audio 01",
  "title": {
   "en": "Sing and do: which line comes next?",
   "ar": "غنّي واعمل: أنهي سطر بعده؟"
  },
  "lead": {
   "en": "The deck's second exercise: sing the song again with the actions. Answer these six questions from the song, then sing it with the actions.",
   "ar": "تمرين الديك التاني: غنّي الأغنية تاني مع الحركات. جاوب على الست أسئلة من الأغنية، وبعدين غنّيها مع الحركات."
  },
  "rules": {
   "en": "Choose the line that comes next in the song, then check.",
   "ar": "اختار السطر اللي بعده في الأغنية، وبعدين اعمل تحقق."
  },
  "qs": [
   {
    "q": "Welcome back, ___",
    "o": [
     "to all our friends",
     "a happy day",
     "a day for play",
     "never end"
    ],
    "a": 0,
    "why": {
     "en": "Verse one: Welcome back, to all our friends.",
     "ar": "المقطع الأول: Welcome back, to all our friends."
    }
   },
   {
    "q": "Fun and learning, ___",
    "o": [
     "never end!",
     "a day for play",
     "it's a happy day",
     "welcome back"
    ],
    "a": 0,
    "why": {
     "en": "Fun and learning, never end!",
     "ar": "Fun and learning, never end!"
    }
   },
   {
    "q": "Welcome back, ___",
    "o": [
     "it's a happy day",
     "to all our friends",
     "never end",
     "fun and learning"
    ],
    "a": 0,
    "why": {
     "en": "Verse two starts Welcome back, it's a happy day.",
     "ar": "المقطع التاني بيبدأ Welcome back, it's a happy day."
    }
   },
   {
    "q": "A day for learning, ___",
    "o": [
     "a day for play!",
     "never end",
     "it's a happy day",
     "to all our friends"
    ],
    "a": 0,
    "why": {
     "en": "A day for learning, a day for play!",
     "ar": "A day for learning, a day for play!"
    }
   },
   {
    "q": "How many verses does the song have?",
    "o": [
     "Two",
     "One",
     "Three",
     "Four"
    ],
    "a": 0,
    "why": {
     "en": "The deck has two verses, one for each exercise.",
     "ar": "الديك فيه مقطعين، واحد لكل تمرين."
    }
   },
   {
    "q": "Which line is in the first verse only?",
    "o": [
     "To all our friends",
     "It's a happy day",
     "A day for play",
     "Welcome back"
    ],
    "a": 0,
    "why": {
     "en": "To all our friends is in verse one; the other lines are in verse two.",
     "ar": "To all our friends في المقطع الأول؛ الباقي في التاني."
    }
   }
  ]
 },
 {
  "id": "story",
  "type": "pics",
  "src": "deck p.4, Lesson One exercise 3, audio 02",
  "title": {
   "en": "The video tour: Rosy's new classroom",
   "ar": "الجولة بالفيديو: فصل روزي الجديد"
  },
  "lead": {
   "en": "Rosy films the new classroom and the new things. Listen and read, then say each line with the recording.",
   "ar": "روزي بتصور الفصل الجديد والحاجات الجديدة. اسمع واقرا، وبعدين قول كل سطر مع التسجيل."
  },
  "audio": "fu4s1-aud2.mp3",
  "figs": [
   {
    "img": "fu4s1-story.webp",
    "cap": "Look at the classroom. These are your new tables and chairs. Those are your new pegs. Animal pegs! That is our new whiteboard. And this is the new computer. Look! Wow! Do you like our new things? Yes, we do. And is this a new teddy, Rosy? No ... This is my new pencil case. Look, new pencils and pens!"
   }
  ]
 },
 {
  "id": "rp",
  "type": "roleplay",
  "src": "deck p.4, Role-Play: Video Tour, Meet My Family",
  "title": {
   "en": "Role-play: the video tour",
   "ar": "لعب دور: الجولة بالفيديو"
  },
  "lead": {
   "en": "The deck's role-play. One of you is the camera, one is the guide.",
   "ar": "لعب الدور بتاع الديك. واحد الكاميرا وواحد المرشد."
  },
  "rules": {
   "en": "The guide introduces a family member and describes them; the camera asks Where's ...?",
   "ar": "المرشد يقدّم فرد من العيلة ويوصفه؛ الكاميرا تسأل Where's ...?"
  },
  "roles": [
   {
    "role": "The camera",
    "brief": "You film and ask.",
    "tasks": [
     "Say Hello. My name's Rosy.",
     "Ask Where's Billy? Is he under the bed?",
     "Ask about one more person."
    ],
    "phrases": [
     "Hello. My name's Rosy.",
     "Where's Billy?",
     "Is he under the bed?"
    ]
   },
   {
    "role": "The guide",
    "brief": "You show the family and describe them.",
    "tasks": [
     "Say This is my cousin, Tim. He's got green eyes.",
     "Say I've got a little brother. His name's Billy.",
     "Answer No, he isn't, or Yes, he is."
    ],
    "phrases": [
     "This is my cousin, Tim.",
     "He's got green eyes.",
     "No, he isn't."
    ]
   }
  ],
  "done": {
   "en": "Role-play done",
   "ar": "اللعب خلص"
  },
  "hint": {
   "en": "Tick each line as you say it.",
   "ar": "علّم على كل سطر لما تقوله."
  }
 },
 {
  "id": "wheregame",
  "type": "game",
  "src": "deck p.4, Game: Where's Billy?",
  "title": {
   "en": "Game: where's Billy?",
   "ar": "لعبة: بيلي فين؟"
  },
  "lead": {
   "en": "The deck's game. Billy hides, the class hides a teddy, and Billy guesses where it is.",
   "ar": "لعبة الديك. بيلي بيستخبى، والفصل بيخبي دبدوب، وبيلي بيخمّن هو فين."
  },
  "rules": {
   "en": "Answer the nine questions, then check.",
   "ar": "جاوب على التسع أسئلة، وبعدين اعمل تحقق."
  },
  "qs": [
   {
    "q": "Is he under the bed?",
    "o": [
     "No, he isn't.",
     "Yes, he is.",
     "Yes, they are.",
     "No, she isn't."
    ],
    "a": 0,
    "why": {
     "en": "Billy is not under the bed; the teddy bear is Billy.",
     "ar": "بيلي مش تحت السرير؛ الدبدوب هو بيلي."
    }
   },
   {
    "q": "Is he under the desk?",
    "o": [
     "No, he isn't.",
     "Yes, he is.",
     "Yes, they are.",
     "No, it isn't."
    ],
    "a": 0,
    "why": {
     "en": "The answer to Is he ...? is Yes, he is or No, he isn't.",
     "ar": "الرد على Is he ...? هو Yes, he is أو No, he isn't."
    }
   },
   {
    "q": "Is he in the bag?",
    "o": [
     "No, he isn't.",
     "Yes, he is.",
     "Yes, she is.",
     "No, they aren't."
    ],
    "a": 0,
    "why": {
     "en": "He takes he, not she.",
     "ar": "بياخد he مش she."
    }
   },
   {
    "q": "Is he on the chair?",
    "o": [
     "Yes, he is.",
     "Yes, they are.",
     "No, she isn't.",
     "No, it isn't."
    ],
    "a": 0,
    "why": {
     "en": "On the chair is a place, and he is on it.",
     "ar": "On the chair مكان، وهو عليها."
    }
   },
   {
    "q": "Where's the teddy?",
    "o": [
     "It's under the desk.",
     "He's under the desk.",
     "They're under the desk.",
     "She's under the desk."
    ],
    "a": 0,
    "why": {
     "en": "The teddy is a thing, so it takes it.",
     "ar": "الدبدوب حاجة، فبياخد it."
    }
   },
   {
    "q": "Is Billy under the bed in the story?",
    "o": [
     "No, he isn't.",
     "Yes, he is.",
     "Yes, she is.",
     "No, it isn't."
    ],
    "a": 0,
    "why": {
     "en": "In the story he is not; he is the teddy bear.",
     "ar": "في القصة لأ؛ هو الدبدوب."
    }
   },
   {
    "q": "Where's the bag?",
    "o": [
     "It's on the table.",
     "He's on the table.",
     "They're on the table.",
     "She's on the table."
    ],
    "a": 0,
    "why": {
     "en": "A bag is a thing, so it takes it.",
     "ar": "الشنطة حاجة، فبتاخد it."
    }
   },
   {
    "q": "Are the books under the chair?",
    "o": [
     "Yes, they are.",
     "Yes, it is.",
     "No, he isn't.",
     "Yes, she is."
    ],
    "a": 0,
    "why": {
     "en": "Books is plural, so they are.",
     "ar": "الكتب جمع، فـ they are."
    }
   },
   {
    "q": "Is Rosy under the bed?",
    "o": [
     "No, she isn't.",
     "No, he isn't.",
     "Yes, he is.",
     "No, it isn't."
    ],
    "a": 0,
    "why": {
     "en": "Rosy is a girl, so she.",
     "ar": "روزي بنت، فـ she."
    }
   }
  ]
 },
 {
  "id": "act",
  "type": "pics",
  "src": "deck p.5, Lesson Two exercise 1, audio 02",
  "title": {
   "en": "Listen again and act the story",
   "ar": "اسمع تاني ومثّل القصة"
  },
  "lead": {
   "en": "The deck's Lesson Two exercise: listen to the story again, repeat each line, then act it with a partner.",
   "ar": "تمرين الدرس التاني في الديك: اسمع القصة تاني، كرر كل سطر، وبعدين مثلها مع زميلك."
  },
  "audio": "fu4s1-aud2.mp3",
  "figs": [
   {
    "img": "fu4s1-act.webp",
    "cap": "Look at the classroom. These are your new tables and chairs. Those are your new pegs. Animal pegs! That is our new whiteboard. And this is the new computer. Look! Wow! Do you like our new things? Yes, we do. And is this a new teddy, Rosy? No ... This is my new pencil case. Look, new pencils and pens!"
   }
  ]
 }
];

/* ---------- 2-3. PRACTICE: grammar and words ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });

window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: '\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0642\u0648\u0627\u0639\u062f' },
 gBody: { en: 'Every item here asks about this lesson only: I\'ve got, He\'s got, She\'s got, and Where\'s.? with Yes, he is. / No, he isn\'t. The answer and the reason come after you submit.', ar: '\u0643\u0644 \u0633\u0624\u0627\u0644 \u0647\u0646\u0627 \u0639\u0646 \u0642\u0648\u0627\u0639\u062f \u0647\u0630\u0627 \u0627\u0644\u062f\u0631\u0633 \u0641\u0642\u0637: I\'ve got \u0648 He\'s got \u0648 She\'s got \u0648 Where\'s.? \u0645\u0639 Yes, he is. / No, he isn\'t.' },
 vIntro: { en: 'Word questions', ar: '\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0643\u0644\u0645\u0627\u062a' },
 vBody: { en: 'Every item here asks about the family words and the bedroom words in this lesson: mum, dad, brother, sister, cousin, bed, table, chair, bag. The answer and the reason come after you submit.', ar: '\u0643\u0644 \u0633\u0624\u0627\u0644 \u0647\u0646\u0627 \u0639\u0646 \u0643\u0644\u0645\u0627\u062a \u0627\u0644\u0639\u0627\u0626\u0644\u0629 \u0648\u0643\u0644\u0645\u0627\u062a \u0627\u0644\u063a\u0631\u0641\u0629 \u0641\u064a \u0647\u0630\u0627 \u0627\u0644\u062f\u0631\u0633.' },
 grammarIds: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8'],
 vocabIds: ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8'],
 bank: [
 mc('g1', 'Looking at a photo', 'Rosy ___ brown hair.', ['\'s got', 'got', 'have', 'is got'], 0,
 'Rosy is she, so we say she\'s got: "Rosy\'s got brown hair."',
 'روزي تعني she، لذلك نقول she\'s got: "Rosy\'s got brown hair."'),
 mc('g2', 'Talking about Tim', 'Tim ___ green eyes.', ['\'s got', 'have got', 'got', 'is'], 0,
 'Tim is he: "Tim\'s got green eyes."',
 'تيم تعني he: "Tim\'s got green eyes."'),
 mc('g3', 'About yourself', '___ got a little brother.', ['I\'ve', 'I\'m', 'He\'s', 'She\'s'], 0,
 'About myself I say I\'ve got: "I\'ve got a little brother."',
 'عن نفسي أقول I\'ve got: "I\'ve got a little brother."'),
 mc('g4', 'Asking about Billy', '___ Billy? "He\'s under the bed."', ['Where\'s', 'Who\'s', 'What\'s', 'How\'s'], 0,
 'The answer says where, so the question is Where\'s.',
 'الإجابة تقول المكان، لذلك السؤال Where\'s.'),
 mc('g5', 'The game', 'Is he under the chair?', ['Yes, he is.', 'Yes, he does.', 'Yes, he has.', 'Yes, it is.'], 0,
 'A question with Is is answered with is: "Yes, he is."',
 'السؤال بـ Is يُجاب بـ is: "Yes, he is."'),
 mc('g6', 'The game again', 'Is he under the table?', ['No, he isn\'t.', 'No, he doesn\'t.', 'No, he not.', 'No, he aren\'t.'], 0,
 'The short negative answer is "No, he isn\'t."',
 'الإجابة السلبية القصيرة هي "No, he isn\'t."'),
 mc('g7', 'Describing grandma', 'This is Rosy\'s grandma. ___ got white hair.', ['She\'s', 'He\'s', 'It\'s', 'They\'ve'], 0,
 'Grandma is she: "She\'s got white hair."',
 'الجدة تعني she: "She\'s got white hair."'),
 mc('g8', 'Describing dad', 'This is Rosy\'s dad. He\'s got ___ hair.', ['short', 'shortly', 'shorter', 'shorts'], 0,
 'After has got we describe with the adjective: short hair.',
 'بعد has got نصف بالصفة: short hair.'),

 mc('v1', 'Family picture', 'Your mother\'s mother is your …', ['grandma', 'aunt', 'sister', 'cousin'], 0,
 'Your mother\'s mother is your grandma.',
 'أم أمك هي جدتك: grandma.'),
 mc('v2', 'Family picture', 'Your father\'s brother is your …', ['uncle', 'cousin', 'grandpa', 'brother'], 0,
 'Your father\'s brother is your uncle.',
 'أخ أبيك هو عمك: uncle.'),
 mc('v3', 'Family picture', 'Your aunt\'s son is your …', ['cousin', 'brother', 'uncle', 'nephew'], 0,
 'Your aunt\'s son is your cousin.',
 'ابن عمتك أو خالتك هو cousin.'),
 mc('v4', 'Billy\'s room', 'Billy sleeps in a …', ['bed', 'bag', 'table', 'chair'], 0,
 'You sleep in a bed.',
 'أنت تنام في سرير: bed.'),
 mc('v5', 'The game', 'You carry the readings in a …', ['bag', 'bed', 'chair', 'table'], 0,
 'You carry books in a bag.',
 'تحمل كتبك في شنطة: bag.'),
 mc('v6', 'The game', 'You sit on a …', ['chair', 'bag', 'bed', 'table'], 0,
 'You sit on a chair.',
 'تجلس على كرسي: chair.'),
 mc('v7', 'Describing hair', 'Rosy\'s hair is not straight. It is …', ['curly', 'long', 'black', 'short'], 0,
 'The opposite of straight is curly, and that is how this session describes Rosy\'s brother.',
 'عكس straight هو curly، وهكذا يصف النص شعر أخ روزي.'),
 mc('v8', 'Describing eyes', 'Tim\'s eyes are …', ['green', 'curly', 'short', 'long'], 0,
 'this session says "He\'s got green eyes." Colour, not shape.',
 'النص يقول "He\'s got green eyes." لون وليس شكلاً.')
 ]
};

/* One picture per question, keyed by the question's own id, so a shuffled run can never show the
 wrong scene. The two describing-word pictures open after the answer, because the picture is the
 answer. */
window.PRACTICE.pics = {
 g1: 'grammar-1.webp', g2: 'grammar-2.webp', g3: 'grammar-3.webp', g4: 'grammar-4.webp',
 g5: 'grammar-5.webp', g6: 'grammar-6.webp', g7: 'grammar-7.webp', g8: 'grammar-8.webp'
};
window.PRACTICE.picsAfter = { v7: 'vocab-curly.webp', v8: 'vocab-green.webp' };

/* A word to the child when the sentence is about himself, so no answer looks right by accident.
 Keyed by question id like the pictures. */
window.PRACTICE.cues = {
 g3: '\u062e\u0644\u064a \u0628\u0627\u0644\u0643: \u0627\u0644\u062c\u0645\u0644\u0629 \u062f\u064a \u0639\u0646\u0643 \u0627\u0646\u062a\u060c \u0627\u0646\u062a \u0627\u0644\u0644\u064a \u0628\u062a\u062a\u0643\u0644\u0645 \u0639\u0646 \u0646\u0641\u0633\u0643.'
};

/* ---------- 4. READING: the comic, read as a story ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'Nour\'s new bag', ar: '\u0634\u0646\u0637\u0629 \u0646\u0648\u0631 \u0627\u0644\u062c\u062f\u064a\u062f\u0629' },
 text: [
 'Nour has got a new school bag. It is green. "I\'ve got my books and my lunch in my bag," she says.',
 'Her brother Adam has got a big blue bag. "My bag is under the table," he says.',
 'But Nour\'s bag is not under the table. It is not on the chair. It is not on the bed.',
 '"Where\'s my bag?" asks Nour.',
 'Grandma comes in. She\'s got white hair and small glasses. "Is it in the kitchen?" she asks.',
 '"No, it isn\'t," says Nour.',
 'Grandma looks at Adam. "Where\'s Adam?" she asks. "Is he in the garden?"',
 '"No, he isn\'t," says Nour. "He\'s under the table!"',
 'Adam laughs. "Look! Your bag is on the chair. My football is in it!"',
 'Nour is happy. "Now I can go to school."'
 ],
 qs: [
 { id: 'r1', q: 'What colour is Nour\'s bag?', o: ['Green', 'Blue', 'Red', 'White'], a: 0,
 why: { en: 'The story says "It is green."', ar: '\u0627\u0644\u0642\u0635\u0629 \u062a\u0642\u0648\u0644 "It is green."' } },
 { id: 'r2', q: 'Where is Adam\'s bag?', o: ['Under the table', 'On the chair', 'On the bed', 'In the kitchen'], a: 0,
 why: { en: 'He says "My bag is under the table."', ar: '\u064a\u0642\u0648\u0644 "My bag is under the table."' } },
 { id: 'r3', q: 'Where is Nour\'s bag at the end?', o: ['On the chair', 'Under the table', 'On the bed', 'In the kitchen'], a: 0,
 why: { en: 'Adam says "Your bag is on the chair."', ar: '\u0622\u062f\u0645 \u064a\u0642\u0648\u0644 "Your bag is on the chair."' } },
 { id: 'r4', q: 'Who has got white hair and small glasses?', o: ['Grandma', 'Nour', 'Adam', 'Nour\'s mother'], a: 0,
 why: { en: '"She\'s got white hair and small glasses," says the story about Grandma.', ar: '\u0627\u0644\u0642\u0635\u0629 \u062a\u0642\u0648\u0644 \u0639\u0646 \u0627\u0644\u062c\u062f\u0629: "She\'s got white hair and small glasses."' } },
 { id: 'r5', q: 'Is Adam in the garden?', o: ['No, he isn\'t.', 'Yes, he is.', 'Yes, he\'s in the kitchen.', 'The story does not say.'], a: 0,
 why: { en: 'Nour says "No, he isn\'t." He is under the table.', ar: '\u0646\u0648\u0631 \u062a\u0642\u0648\u0644 "No, he isn\'t." \u0647\u0648 \u062a\u062d\u062a \u0627\u0644\u0637\u0631\u0628\u064a\u0632\u0629.' } },
 { id: 'r6', q: 'What is in Nour\'s bag at the end?', o: ['Adam\'s football', 'Nour\'s books', 'Grandma\'s glasses', 'Nothing'], a: 0,
 why: { en: 'Adam says "My football is in it!"', ar: '\u0622\u062f\u0645 \u064a\u0642\u0648\u0644 "My football is in it!"' } }
 ],
 personal: { q: { en: 'Now you. Write two sentences about your bag: what colour it is, and what is in it.', ar: '\u0627\u0644\u0622\u0646 \u0623\u0646\u062a. \u0627\u0643\u062a\u0628 \u062c\u0645\u0644\u062a\u064a\u0646 \u0639\u0646 \u0634\u0646\u0637\u062a\u0643: \u0644\u0648\u0646\u0647\u0627\u060c \u0648\u0645\u0627\u0630\u0627 \u0641\u064a\u0647\u0627.' }, minWords: 8 },
 note: { en: 'Six questions about the story. Read it twice before you answer.', ar: '\u0633\u062a\u0629 \u0623\u0633\u0626\u0644\u0629 \u0639\u0646 \u0627\u0644\u0642\u0635\u0629. \u0627\u0642\u0631\u0623\u0647\u0627 \u0645\u0631\u062a\u064a\u0646 \u0642\u0628\u0644 \u0623\u0646 \u062a\u062c\u064a\u0628.' }
};

window.WRITING = {
 sentences: 5, minWords: 25, needPhrases: 2,
 prompt: { en: 'Write five sentences about your family. Use I\'ve got and He\'s got or She\'s got.', ar: 'اكتب خمس جمل عن عائلتك. استخدم I\'ve got وHe\'s got أو She\'s got.' },
 help: [
 { en: 'Start with your name and your age.', ar: 'ابدأ باسمك وعمرك.' },
 { en: 'Name one person and describe them: hair, eyes, age.', ar: 'اذكر شخصاً واحداً وصفه: الشعر، العيون، العمر.' },
 { en: 'Finish with one sentence about what you do together.', ar: 'اختم بجملة عما تفعلونه معاً.' }
 ],
 starters: ['My name is …', 'I\'ve got …', 'This is my …', 'He\'s got …', 'She\'s got …'],
 phrases: ['I\'ve got', 'He\'s got', 'She\'s got', 'brown hair', 'black hair', 'curly hair', 'green eyes', 'brown eyes', 'my brother', 'my sister', 'my cousin', 'my mum', 'my dad'],
 model: [
 'My name is Ali and I am nine.',
 'I\'ve got black hair and brown eyes.',
 'This is my brother. His name is Omar.',
 'He\'s got short curly hair and he is six.',
 'We play football in the street every Friday.'
 ]
};

/* ---------- 6. SPEAKING: the role-play ---------- */
window.SPEAKING = {
 minSeconds: 12, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'You are the guide. Introduce yourself: your name, your hair, your eyes.',
 use: ['Hello. My name\'s …', 'I\'ve got … hair.', 'I\'ve got … eyes.'],
 model: 'Hello. My name\'s Ali. I\'ve got black hair and brown eyes.' },
 { id: 's2', q: 'Introduce one person in your family and describe them.',
 use: ['This is my …', 'His name\'s …', 'He\'s got …'],
 model: 'This is my brother. His name\'s Omar. He\'s got short curly hair and green eyes.' },
 { id: 's3', q: 'Ask the game question, then answer it.',
 use: ['Where\'s …?', 'Is he under the …?', 'Yes, he is.', 'No, he isn\'t.'],
 model: 'Where\'s Billy? Is he under the bed? No, he isn\'t. Is he under the chair? Yes, he is!' },
 { id: 's4', q: 'Say the four things in your room that the game uses: bed, table, chair, bag.',
 use: ['There is a bed.', 'I\'ve got a bag.'],
 model: 'In my room there is a bed and a chair. I\'ve got a bag under the table.' }
 ],
 tips: [
 { en: 'Say the whole sentence, not one word.', ar: 'قل الجملة كاملة وليس كلمة واحدة.' },
 { en: 'He\'s got for a boy, She\'s got for a girl.', ar: 'He\'s got للولد وShe\'s got للبنت.' },
 { en: 'Smile at the camera. This is a video tour!', ar: 'ابتسم للكاميرا. هذه جولة فيديو!' }
 ]
};

/* ---------- 5b. LISTENING: no audio yet (see the status note at the top) ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: at the school gate",
  "ar": "الاستماع: عند باب المدرسة"
 },
 "sub": {
  "en": "Two children talk at the school gate, then five questions.",
  "ar": "طفلان يتكلمان عند باب المدرسة، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "You will hear Hana and Omar at the school gate. Listen once without reading, then listen again.",
  "ar": "ستسمع هنا وعمر عند باب المدرسة. استمع مرة دون أن تقرأ، ثم استمع مرة أخرى."
 },
 "src": {
  "en": "The lesson's own recording. Tap a line to hear that line on its own.",
  "ar": "تسجيل الدرس نفسه. المس أي سطر لتسمعه لوحده."
 },
 "pass": 0.6,
 "people": {
  "Hana": {
   "en": "Hana",
   "ar": "هنا"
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
    "en": "Two children meet at the school gate. Hana has got a new bag. Listen for the colour, and for where everybody is.",
    "ar": "طفلان يلتقيان عند باب المدرسة. هنا معها شنطة جديدة. استمع للون، ولمكان كل واحد."
   },
   "phrase": "No, she isn't. She's under the tree. She's got a small red bag.",
   "line": "l6",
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
    "en": "\"isn't\" is said clearly and takes the stress, while \"she's\" stays short and weak: /ʃiːz/.",
    "ar": "«isn't» بتتقال واضحة وعليها النبرة، و«she's» بتفضل قصيرة وضعيفة: /ʃiːz/."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "fu4s1-gate.mp3",
  "note": {
   "en": "Hana and Omar meet at the school gate. Play it twice before the questions.",
   "ar": "هنا وعمر يلتقيان عند باب المدرسة. شغّلها مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "who": "Hana",
    "text": "Hello, Omar! I've got a new bag.",
    "start": 0,
    "end": 3.21
   },
   {
    "id": "l2",
    "who": "Omar",
    "text": "A new bag? What colour is it?",
    "start": 4.49,
    "end": 6.72
   },
   {
    "id": "l3",
    "who": "Hana",
    "text": "It's blue. Look! My books are in it.",
    "start": 7.98,
    "end": 11.33
   },
   {
    "id": "l4",
    "who": "Omar",
    "text": "I've got a big bag too. My football is in my bag.",
    "start": 12.6,
    "end": 16.22
   },
   {
    "id": "l5",
    "who": "Hana",
    "text": "Where's your sister? Is she at home?",
    "start": 17.48,
    "end": 19.95
   },
   {
    "id": "l6",
    "who": "Omar",
    "text": "No, she isn't. She's under the tree. She's got a small red bag.",
    "start": 21.21,
    "end": 26.24
   },
   {
    "id": "l7",
    "who": "Hana",
    "text": "Your sister is funny! Where's my bag now?",
    "start": 27.51,
    "end": 30.67
   },
   {
    "id": "l8",
    "who": "Omar",
    "text": "It's on the chair! Your bag is on the chair.",
    "start": 31.98,
    "end": 34.78
   }
  ]
 },
 "qs": [
  {
   "id": "l1q",
   "q": "What colour is Hana's new bag?",
   "o": [
    "Blue",
    "Red",
    "Green",
    "Black"
   ],
   "a": 0,
   "why": {
    "en": "She says \"It's blue.\"",
    "ar": "تقول \"It's blue.\""
   }
  },
  {
   "id": "l2q",
   "q": "What is in Omar's bag?",
   "o": [
    "A football",
    "Books",
    "A lunch",
    "A pencil case"
   ],
   "a": 0,
   "why": {
    "en": "He says \"My football is in my bag.\"",
    "ar": "يقول \"My football is in my bag.\""
   }
  },
  {
   "id": "l3q",
   "q": "Where is Omar's sister?",
   "o": [
    "Under the tree",
    "At home",
    "On the chair",
    "In the kitchen"
   ],
   "a": 0,
   "why": {
    "en": "He says \"She's under the tree.\"",
    "ar": "يقول \"She's under the tree.\""
   }
  },
  {
   "id": "l4q",
   "q": "Is Omar's sister at home?",
   "o": [
    "No, she isn't.",
    "Yes, she is.",
    "Yes, she's in the kitchen.",
    "The conversation does not say."
   ],
   "a": 0,
   "why": {
    "en": "\"No, she isn't,\" says Omar.",
    "ar": "عمر يقول \"No, she isn't.\""
   }
  },
  {
   "id": "l5q",
   "q": "Where is Hana's bag at the end?",
   "o": [
    "On the chair",
    "Under the tree",
    "In her hand",
    "On the table"
   ],
   "a": 0,
   "why": {
    "en": "Omar says \"It's on the chair!\"",
    "ar": "عمر يقول \"It's on the chair!\""
   }
  }
 ]
};;

window.SHADOW = {
 minTakes: 1,
 lines: window.LISTEN.dlg.lines,
 src: { en: 'Say each line after the model, in your own voice. One take of each line is enough to finish.', ar: 'قل كل سطر بعد النموذج بصوتك. تسجيل واحد لكل سطر يكفي لإنهاء المرحلة.' }
};

/* ---------- 8. PREPARATION FOR SESSION 2 ---------- */
window.PREP = {
 "next": 2,
 "vocab": [
  {
   "en": "long",
   "ar": "طويل",
   "pct": 80,
   "ex": "She's got long hair.",
   "src": "book"
  },
  {
   "en": "short",
   "ar": "قصير",
   "pct": 85,
   "ex": "He's got short hair.",
   "src": "book"
  },
  {
   "en": "curly",
   "ar": "مجعد",
   "pct": 60,
   "ex": "Billy's got curly hair.",
   "src": "book"
  },
  {
   "en": "straight",
   "ar": "مستقيم (مفرود)",
   "pct": 55,
   "ex": "Her hair is straight.",
   "src": "book"
  },
  {
   "en": "brown",
   "ar": "بني",
   "pct": 90,
   "ex": "Rosy's got brown hair.",
   "src": "book"
  },
  {
   "en": "black",
   "ar": "أسود",
   "pct": 85,
   "ex": "My hair is black.",
   "src": "book"
  },
  {
   "en": "white",
   "ar": "أبيض",
   "pct": 75,
   "ex": "Grandma's got white hair.",
   "src": "book"
  }
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "Which word means \"طويل\"?",
   "o": [
    "short",
    "straight",
    "curly",
    "long"
   ],
   "a": 3,
   "why": {
    "en": "long means طويل.",
    "ar": "long معناها طويل."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"قصير\"?",
   "o": [
    "curly",
    "short",
    "long",
    "straight"
   ],
   "a": 1,
   "why": {
    "en": "short means قصير.",
    "ar": "short معناها قصير."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"مجعد\"?",
   "o": [
    "straight",
    "curly",
    "long",
    "short"
   ],
   "a": 1,
   "why": {
    "en": "curly means مجعد.",
    "ar": "curly معناها مجعد."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"مستقيم (مفرود)\"?",
   "o": [
    "curly",
    "short",
    "straight",
    "long"
   ],
   "a": 2,
   "why": {
    "en": "straight means مستقيم (مفرود).",
    "ar": "straight معناها مستقيم (مفرود)."
   }
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "marks": [
  "long",
  "short",
  "curly",
  "straight",
  "brown",
  "black",
  "white"
 ],
 "extraAudio": {
  "file": "fu4s1-track03.mp3"
 },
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
   "en": "2 people speak: Lina and Adam.",
   "ar": "2 أشخاص بيتكلموا: Lina و Adam."
  }
 },
 "dialogue": [
  {
   "who": "Lina",
   "text": "My sister has long curly hair.",
   "ar": "أختي شعرها طويل ومموج.",
   "audio": "prep-fu4s1-s01.mp3"
  },
  {
   "who": "Adam",
   "text": "My hair is short and straight.",
   "ar": "شعري قصير ومفرود.",
   "audio": "prep-fu4s1-s02.mp3"
  },
  {
   "who": "Lina",
   "text": "Is your bag black or brown?",
   "ar": "شنطتك سودا ولا بني؟",
   "audio": "prep-fu4s1-s03.mp3"
  },
  {
   "who": "Adam",
   "text": "White. My shoes are black.",
   "ar": "بيضا. وجزمتي سودا.",
   "audio": "prep-fu4s1-s04.mp3"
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
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Lina",
    "Adam",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Lina speaks first.",
    "ar": "Lina هو أول من يتكلم."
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
    "en": "Two people speak: Lina and Adam.",
    "ar": "شخصان يتكلمان: Lina وAdam."
   }
  }
 ],
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {
   "en": "Before the next session",
   "ar": "قبل الجلسة القادمة"
  },
  "file": "fu4s1-prep-v2.mp4",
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
