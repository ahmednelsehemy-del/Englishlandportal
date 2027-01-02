/* FU4, Session 2: the content module for one session, in the same shape as l2s1.js.

 Source of every line below:
 session = Session2.file (Starter, Lessons Two, Three and Four)
 book = pages 5, 6 and 7
 auth = composed on the words and structures, because the exercise
 items are printed pages the platform cannot reproduce; nothing here invents a
 word or a structure the lesson does not teach.

 STATUS: the lecture is rebuilt on the deck's own exercises, in the deck's order, with the
 deck's four recordings and its pictures: the photo story (audio 02), true or false, listen
 and number (audio 03), point and say, the family-photo role-play, hello, introduce a friend,
 the days song (audio 04), meet-my-friend, days jump, toys, numbers ten to twenty, the eleven
 colours, listen and point (audio 05), the toy shop. The listening, reading, writing,
 speaking and shadowing stages stay the platform's own design. Every picture is named
 fu4s2-* and a picture that is not there hides itself.
*/
window.SESSION_KEY = 'fu4s2';
window.SESSION_LEVEL = 4;
window.SESSION_N = 2;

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
  "src": "deck p.5-7, Starter Lesson Two to Four",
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
     "en": "Family and Friends 2, Starter, Lesson Two, Three and Four, book pages 5, 6 and 7",
     "ar": "Family and Friends 2، Starter، الدرس ٢ و٣ و٤، صفحات ٥ و٦ و٧"
    }
   },
   {
    "k": {
     "en": "This session",
     "ar": "هذه الجلسة"
    },
    "v": {
     "en": "The photo story of Rosy, Tim and Billy, the family words, greetings and ages, the days song, and the toys, colours and numbers",
     "ar": "قصة روزي وتيم وبيلي المصورة، وكلمات العائلة، والتحية والعمر، وأغنية الأيام، والألعاب والألوان والأرقام"
    }
   },
   {
    "k": {
     "en": "To finish",
     "ar": "لتنهي"
    },
    "v": {
     "en": "Do every card in order, and say your answers out loud",
     "ar": "أنجز كل كارت بالترتيب، وقُل إجاباتك بصوت عالٍ"
    }
   }
  ]
 },
 {
  "id": "story",
  "type": "pics",
  "src": "deck p.5, Lesson Two exercise 1, audio 02",
  "title": {
   "en": "The photo story: Rosy, Tim and Billy",
   "ar": "القصة المصورة: روزي وتيم وبيلي"
  },
  "lead": {
   "en": "Rosy films her family with a video camera. Listen to the story and repeat each line, then act it with a partner.",
   "ar": "روزي بتصور عيلتها بكاميرا. اسمع القصة وكرر كل سطر، وبعدين مثلها مع زميلك."
  },
  "audio": "fu4s2-story-02.mp3",
  "figs": [
   {
    "img": "fu4s2-story.webp",
    "cap": "Hello. My name's Rosy. I've got brown hair. This is my cousin, Tim. He's got green eyes. Hello, everyone! I've got a little brother. His name's Billy. He's two. He's got curly hair. This is Billy's bedroom. He's got lots of teddy bears. Where's Billy? Is he under the bed? No, he isn't. Look! This isn't a teddy bear. It's me! Billy!"
   }
  ]
 },
 {
  "id": "tf",
  "type": "game",
  "src": "deck p.5, Lesson Two exercise 2 and the Family True or False game",
  "title": {
   "en": "True or false: the story",
   "ar": "صح أم خطأ: القصة"
  },
  "lead": {
   "en": "Six sentences about the story. Say true or false, then check. These are the book's own sentences.",
   "ar": "ست جمل عن القصة. قول صح أو خطأ، وبعدين اعمل تحقق. دي جمل الكتاب نفسه."
  },
  "rules": {
   "en": "Read the sentence, choose True or False, then check. One point for each right answer.",
   "ar": "اقرا الجملة، اختار صح أو خطأ، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
  },
  "qs": [
   {
    "q": "Rosy's got brown hair.",
    "o": [
     "True",
     "False"
    ],
    "a": 0,
    "why": {
     "en": "Rosy says she has got brown hair.",
     "ar": "روزي بتقول عندها شعر بني."
    }
   },
   {
    "q": "Tim is Rosy's brother.",
    "o": [
     "True",
     "False"
    ],
    "a": 1,
    "why": {
     "en": "Tim is her cousin, not her brother. Billy is her brother.",
     "ar": "تيم ابن خالتها/عمها، مش أخوها. بيلي هو أخوها."
    }
   },
   {
    "q": "Tim's got brown eyes.",
    "o": [
     "True",
     "False"
    ],
    "a": 1,
    "why": {
     "en": "Tim has got green eyes.",
     "ar": "تيم عنده عيون خضراء."
    }
   },
   {
    "q": "Billy's got curly hair.",
    "o": [
     "True",
     "False"
    ],
    "a": 0,
    "why": {
     "en": "Billy is two and he has got curly hair.",
     "ar": "بيلي عنده سنتين وشعره كيرلي."
    }
   },
   {
    "q": "Billy is four.",
    "o": [
     "True",
     "False"
    ],
    "a": 1,
    "why": {
     "en": "Billy is two.",
     "ar": "بيلي عنده سنتين."
    }
   },
   {
    "q": "Billy is under the bed.",
    "o": [
     "True",
     "False"
    ],
    "a": 1,
    "why": {
     "en": "He is not under the bed. The teddy bear is Billy.",
     "ar": "هو مش تحت السرير. الدبدوب هو بيلي."
    }
   }
  ]
 },
 {
  "id": "familyphoto",
  "type": "pics",
  "src": "deck p.5, Lesson Two exercise 3, audio 03",
  "title": {
   "en": "Listen and number: the family photo",
   "ar": "اسمع ورقّم: صورة العائلة"
  },
  "lead": {
   "en": "Nine people in one photo. Listen to the recording and number them 1 to 9, then check with the game on the next card.",
   "ar": "تسع أشخاص في صورة واحدة. اسمع التسجيل ورقّمهم من ١ لـ٩، وبعدين اتأكد من اللعبة اللي في الكارت اللي بعده."
  },
  "audio": "fu4s2-number-03.mp3",
  "figs": [
   {
    "img": "fu4s2-familyphoto.webp",
    "cap": "One. This is Rosy's mum. She's got curly hair. It's brown. Two. This is Rosy's dad. He's got short black hair. Three. This is Rosy's brother. His name's Billy. He's got short curly hair and brown eyes. Four. This is Rosy. She's Billy's sister. She's got brown hair. It's straight. Five. This is Rosy's grandma. She's got white hair. Six. This is Rosy's grandpa. He's got short white hair. Seven. This is Rosy's aunt. She's got brown hair and green eyes. Eight. This is Rosy's uncle. He's got black hair and brown eyes. Nine. And this is Rosy and Billy's cousin. His name's Tim. He's got short brown hair and green eyes."
   }
  ]
 },
 {
  "id": "whonum",
  "type": "game",
  "src": "deck p.5, Lesson Two exercise 3, audio 03",
  "title": {
   "en": "Who is number one?",
   "ar": "مين رقم واحد؟"
  },
  "lead": {
   "en": "The recording numbers nine people. Answer from what you heard, in the same order.",
   "ar": "التسجيل بيرقّم تسع أشخاص. جاوب من اللي سمعته، بنفس الترتيب."
  },
  "rules": {
   "en": "Choose the person the recording describes, then check.",
   "ar": "اختار الشخص اللي التسجيل بيوصفه، وبعدين اعمل تحقق."
  },
  "qs": [
   {
    "q": "One: curly brown hair. Who is it?",
    "o": [
     "Rosy's mum",
     "Rosy's aunt",
     "Rosy's grandma",
     "Rosy"
    ],
    "a": 0,
    "why": {
     "en": "Number one is Rosy's mum, with curly brown hair.",
     "ar": "رقم واحد ماما روزي، شعرها بني كيرلي."
    }
   },
   {
    "q": "Two: short black hair. Who is it?",
    "o": [
     "Rosy's dad",
     "Rosy's uncle",
     "Rosy's grandpa",
     "Tim"
    ],
    "a": 0,
    "why": {
     "en": "Number two is Rosy's dad.",
     "ar": "رقم اتنين بابا روزي."
    }
   },
   {
    "q": "Three: short curly hair and brown eyes. Who is it?",
    "o": [
     "Billy",
     "Tim",
     "Rosy's dad",
     "Rosy's uncle"
    ],
    "a": 0,
    "why": {
     "en": "Number three is Billy, Rosy's brother.",
     "ar": "رقم تلاتة بيلي، أخو روزي."
    }
   },
   {
    "q": "Four: brown hair, straight. Who is it?",
    "o": [
     "Rosy",
     "Rosy's mum",
     "Rosy's aunt",
     "Rosy's grandma"
    ],
    "a": 0,
    "why": {
     "en": "Number four is Rosy herself.",
     "ar": "رقم أربعة روزي نفسها."
    }
   },
   {
    "q": "Five: white hair. Who is it?",
    "o": [
     "Rosy's grandma",
     "Rosy's grandpa",
     "Rosy's mum",
     "Rosy's aunt"
    ],
    "a": 0,
    "why": {
     "en": "Number five is Rosy's grandma.",
     "ar": "رقم خمسة جدتها."
    }
   },
   {
    "q": "Six: short white hair. Who is it?",
    "o": [
     "Rosy's grandpa",
     "Rosy's grandma",
     "Rosy's dad",
     "Rosy's uncle"
    ],
    "a": 0,
    "why": {
     "en": "Number six is Rosy's grandpa.",
     "ar": "رقم ستة جدها."
    }
   },
   {
    "q": "Seven: brown hair and green eyes. Who is it?",
    "o": [
     "Rosy's aunt",
     "Rosy's mum",
     "Rosy",
     "Rosy's uncle"
    ],
    "a": 0,
    "why": {
     "en": "Number seven is Rosy's aunt.",
     "ar": "رقم سبعة خالتها/عمتها."
    }
   },
   {
    "q": "Eight: black hair and brown eyes. Who is it?",
    "o": [
     "Rosy's uncle",
     "Rosy's dad",
     "Rosy's grandpa",
     "Tim"
    ],
    "a": 0,
    "why": {
     "en": "Number eight is Rosy's uncle.",
     "ar": "رقم تمانية خالها/عمها."
    }
   },
   {
    "q": "Nine: short brown hair and green eyes. Who is it?",
    "o": [
     "Tim",
     "Billy",
     "Rosy's dad",
     "Rosy's uncle"
    ],
    "a": 0,
    "why": {
     "en": "Number nine is Tim, the cousin.",
     "ar": "رقم تسعة تيم، ابن الخال/العم."
    }
   }
  ]
 },
 {
  "id": "point",
  "type": "phrases",
  "src": "deck p.5, Lesson Two exercise 4",
  "title": {
   "en": "Point and say: hair",
   "ar": "أشر وقول: الشعر"
  },
  "lead": {
   "en": "Seven words for hair. Point at somebody in the photo and say a full sentence with I've got, He's got or She's got.",
   "ar": "سبع كلمات عن الشعر. أشر على حد في الصورة وقول جملة كاملة بـ I've got أو He's got أو She's got."
  },
  "pic": "fu4s2-point.webp",
  "items": [
   {
    "en": "long",
    "ar": "طويل"
   },
   {
    "en": "short",
    "ar": "قصير"
   },
   {
    "en": "curly",
    "ar": "كيرلي"
   },
   {
    "en": "straight",
    "ar": "مفرود"
   },
   {
    "en": "brown",
    "ar": "بني"
   },
   {
    "en": "black",
    "ar": "أسود"
   },
   {
    "en": "white",
    "ar": "أبيض"
   }
  ]
 },
 {
  "id": "rpfamily",
  "type": "roleplay",
  "src": "deck p.5, Role-Play: My Family Photo",
  "title": {
   "en": "Role-play: my family photo",
   "ar": "لعب دور: صورة عيلتي"
  },
  "lead": {
   "en": "The deck's role-play. Draw or bring a family photo, then do it in pairs.",
   "ar": "لعب الدور بتاع الديك. ارسم أو هات صورة عيلة، وبعدين اعمله في مجموعات اتنين."
  },
  "rules": {
   "en": "One of you shows the photo and describes one person at a time; the other asks Who's this?",
   "ar": "واحد يعرض الصورة ويوصف شخص واحد كل مرة، والتاني يسأل Who's this?"
  },
  "roles": [
   {
    "role": "A",
    "brief": "Show the photo, one person at a time.",
    "tasks": [
     "Ask Who's this? for each person.",
     "Ask about the hair: Has he got long hair? Has she got curly hair?",
     "Say thank you and ask about one more person."
    ],
    "phrases": [
     "Who's this?",
     "Has he got long hair?",
     "Has she got curly hair?"
    ]
   },
   {
    "role": "B",
    "brief": "Say who each person is and describe the hair.",
    "tasks": [
     "Say This is my mum. She's got curly hair.",
     "Say This is my grandpa. He's got short, white hair.",
     "Describe three people in the photo."
    ],
    "phrases": [
     "This is my mum.",
     "She's got curly hair.",
     "He's got short, white hair."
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
  "id": "hello",
  "type": "phrases",
  "src": "deck p.6, Lesson Three exercise 1",
  "title": {
   "en": "Ask and answer: hello, name, age",
   "ar": "اسأل وجاوب: التحية والاسم والعمر"
  },
  "lead": {
   "en": "The book's three questions. Tap each one, then ask your partner all three.",
   "ar": "التلات أسئلة بتاعة الكتاب. اضغط على كل واحد، وبعدين اسأل زميلك التلاتة."
  },
  "pic": "fu4s2-hello.webp",
  "items": [
   {
    "en": "Hello. How are you?",
    "ar": "أهلاً. كيف حالك؟"
   },
   {
    "en": "I'm fine, thank you.",
    "ar": "أنا بخير، شكراً."
   },
   {
    "en": "What's your name?",
    "ar": "ما اسمك؟"
   },
   {
    "en": "My name's Kim.",
    "ar": "اسمي كيم."
   },
   {
    "en": "How old are you?",
    "ar": "كم عمرك؟"
   },
   {
    "en": "I'm nine.",
    "ar": "عمري تسع سنوات."
   }
  ]
 },
 {
  "id": "friend",
  "type": "phrases",
  "src": "deck p.6, Lesson Three exercise 2",
  "title": {
   "en": "Introduce a friend",
   "ar": "قدّم صديقك"
  },
  "lead": {
   "en": "Look at the two pictures and finish the second one: Her name's ... She's ...",
   "ar": "بص على الصورتين وكمّل التانية: Her name's ... She's ..."
  },
  "pic": "fu4s2-friend.webp",
  "items": [
   {
    "en": "This is my friend.",
    "ar": "هذا صديقي."
   },
   {
    "en": "His name's James.",
    "ar": "اسمه جيمس."
   },
   {
    "en": "He's nine.",
    "ar": "عمره تسع سنوات."
   },
   {
    "en": "Her name's Ann.",
    "ar": "اسمها آن."
   },
   {
    "en": "She's ten.",
    "ar": "عمرها عشر سنوات."
   }
  ]
 },
 {
  "id": "song",
  "type": "pics",
  "src": "deck p.6, Lesson Three exercises 3 and 4, audio 04",
  "title": {
   "en": "The days song: Monday, Tuesday, Wednesday, Jump!",
   "ar": "أغنية الأيام: Monday, Tuesday, Wednesday, Jump!"
  },
  "lead": {
   "en": "Listen and sing. Then sing and do: jump on Wednesday, bump down on Friday, say Hi on Sunday.",
   "ar": "اسمع وغنّي. وبعدين غنّي واعمل: اقفز يوم الأربع، وانزل يوم الجمعة، وقول Hi يوم الحد."
  },
  "audio": "fu4s2-song-04.mp3",
  "figs": [
   {
    "img": "fu4s2-song.webp",
    "cap": "Monday, Tuesday, Wednesday, Jump! Thursday, Friday, Down with a bump! Saturday, Sunday, Let's say 'Hi!' Days of the week. Let's say 'Goodbye!'"
   }
  ]
 },
 {
  "id": "rpmeet",
  "type": "roleplay",
  "src": "deck p.6, Role-Play: Meet My Friend",
  "title": {
   "en": "Role-play: meet my friend",
   "ar": "لعب دور: قابل صديقي"
  },
  "lead": {
   "en": "The deck's role-play, in groups of three: A, B and a new friend C.",
   "ar": "لعب الدور بتاع الديك، في مجموعات تلاتة: A و B وصديق جديد C."
  },
  "rules": {
   "en": "A greets B and asks the questions, B answers and introduces C, then change roles.",
   "ar": "A يسلّم على B ويسأل، و B يجاوب ويقدّم C، وبعدين بدّلوا الأدوار."
  },
  "roles": [
   {
    "role": "A",
    "brief": "You meet B and a new friend.",
    "tasks": [
     "Say Hello. How are you?",
     "Ask What's your name? and How old are you?",
     "Ask about the new friend: How old is she?"
    ],
    "phrases": [
     "Hello. How are you?",
     "What's your name?",
     "How old are you?"
    ]
   },
   {
    "role": "B",
    "brief": "You answer and introduce the new friend.",
    "tasks": [
     "Answer I'm fine, thank you.",
     "Say My name's Kim.",
     "Introduce C: This is my friend. Her name's Ann. She's nine."
    ],
    "phrases": [
     "I'm fine, thank you.",
     "My name's Kim.",
     "This is my friend. Her name's Ann."
    ]
   },
   {
    "role": "C",
    "brief": "You are the new friend.",
    "tasks": [
     "Say Hello. Nice to meet you.",
     "Say your name and your age.",
     "Ask one question back."
    ],
    "phrases": [
     "Hello. Nice to meet you.",
     "My name's ...",
     "I'm nine."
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
  "id": "daysjump",
  "type": "game",
  "src": "deck p.6, Game: Days of the Week Jump!",
  "title": {
   "en": "Days of the Week Jump!",
   "ar": "Days of the Week Jump!"
  },
  "lead": {
   "en": "The deck's game. Say the days in order; on Wednesday you jump, on Friday you bump down, on Sunday you say Hi.",
   "ar": "لعبة الديك. قول الأيام بالترتيب؛ يوم الأربع تقفز، ويوم الجمعة تنزل، ويوم الحد تقول Hi."
  },
  "rules": {
   "en": "Answer the seven questions, then check.",
   "ar": "جاوب على السبعة أسئلة، وبعدين اعمل تحقق."
  },
  "qs": [
   {
    "q": "Which day comes after Monday?",
    "o": [
     "Tuesday",
     "Wednesday",
     "Sunday",
     "Friday"
    ],
    "a": 0,
    "why": {
     "en": "Monday, Tuesday.",
     "ar": "الاثنين، الثلاثاء."
    }
   },
   {
    "q": "Which day comes before Sunday?",
    "o": [
     "Saturday",
     "Friday",
     "Monday",
     "Thursday"
    ],
    "a": 0,
    "why": {
     "en": "Saturday, Sunday.",
     "ar": "السبت، الحد."
    }
   },
   {
    "q": "On which day do you jump in the song?",
    "o": [
     "Wednesday",
     "Monday",
     "Saturday",
     "Sunday"
    ],
    "a": 0,
    "why": {
     "en": "Monday, Tuesday, Wednesday, Jump!",
     "ar": "Monday, Tuesday, Wednesday, Jump!"
    }
   },
   {
    "q": "On which day do you bump down?",
    "o": [
     "Friday",
     "Thursday",
     "Tuesday",
     "Sunday"
    ],
    "a": 0,
    "why": {
     "en": "Thursday, Friday, Down with a bump!",
     "ar": "Thursday, Friday, Down with a bump!"
    }
   },
   {
    "q": "On which day do you say Hi?",
    "o": [
     "Sunday",
     "Saturday",
     "Friday",
     "Wednesday"
    ],
    "a": 0,
    "why": {
     "en": "Saturday, Sunday, Let's say Hi!",
     "ar": "Saturday, Sunday, Let's say Hi!"
    }
   },
   {
    "q": "How many days are there in the week?",
    "o": [
     "Seven",
     "Five",
     "Six",
     "Eight"
    ],
    "a": 0,
    "why": {
     "en": "Monday to Sunday is seven.",
     "ar": "من الاثنين للحد سبعة."
    }
   },
   {
    "q": "Which day is missing: Monday, Tuesday, ___, Thursday?",
    "o": [
     "Wednesday",
     "Friday",
     "Sunday",
     "Saturday"
    ],
    "a": 0,
    "why": {
     "en": "Wednesday comes third.",
     "ar": "الأربع هو التالت."
    }
   }
  ]
 },
 {
  "id": "toys",
  "type": "phrases",
  "src": "deck p.7, Lesson Four exercise 1",
  "title": {
   "en": "Look and say: my toys",
   "ar": "بص وقول: ألعابي"
  },
  "lead": {
   "en": "Seven toys in the picture. Count them: How many cars are there? There are ... cars.",
   "ar": "سبع ألعاب في الصورة. عُدّهم: How many cars are there? There are ... cars."
  },
  "pic": "fu4s2-toys.webp",
  "items": [
   {
    "en": "ball",
    "ar": "كرة"
   },
   {
    "en": "car",
    "ar": "سيارة"
   },
   {
    "en": "train",
    "ar": "قطار"
   },
   {
    "en": "doll",
    "ar": "دمية"
   },
   {
    "en": "teddy",
    "ar": "دبدوب"
   },
   {
    "en": "puzzle",
    "ar": "بازل"
   },
   {
    "en": "bike",
    "ar": "دراجة"
   }
  ]
 },
 {
  "id": "numbers",
  "type": "phrases",
  "src": "deck p.7, Lesson Four exercise 3",
  "title": {
   "en": "Write the numbers: ten to twenty",
   "ar": "اكتب الأرقام: من عشرة لعشرين"
  },
  "lead": {
   "en": "The book's list. Say each number, then write it as a digit in your notebook.",
   "ar": "قائمة الكتاب. قول كل رقم، وبعدين اكتبه بالأرقام في كشكولك."
  },
  "pic": "fu4s2-write.webp",
  "items": [
   {
    "en": "ten",
    "ar": "عشرة"
   },
   {
    "en": "eleven",
    "ar": "حداشر"
   },
   {
    "en": "twelve",
    "ar": "اتناشر"
   },
   {
    "en": "thirteen",
    "ar": "تلتاشر"
   },
   {
    "en": "fourteen",
    "ar": "أربعتاشر"
   },
   {
    "en": "fifteen",
    "ar": "خمستاشر"
   },
   {
    "en": "sixteen",
    "ar": "ستاشر"
   },
   {
    "en": "seventeen",
    "ar": "سبعتاشر"
   },
   {
    "en": "eighteen",
    "ar": "تمنتاشر"
   },
   {
    "en": "nineteen",
    "ar": "تسعتاشر"
   },
   {
    "en": "twenty",
    "ar": "عشرين"
   }
  ]
 },
 {
  "id": "colours",
  "type": "phrases",
  "src": "deck p.7, Lesson Four exercise 2",
  "title": {
   "en": "The colours: eleven words",
   "ar": "الألوان: حداشر كلمة"
  },
  "lead": {
   "en": "The book's colour box, all eleven. Look at the racing cars and say the colour of each number.",
   "ar": "صندوق الألوان بتاع الكتاب، كله حداشر. بص على عربيات السباق وقول لون كل رقم."
  },
  "pic": "fu4s2-cars.webp",
  "items": [
   {
    "en": "red",
    "ar": "أحمر"
   },
   {
    "en": "green",
    "ar": "أخضر"
   },
   {
    "en": "blue",
    "ar": "أزرق"
   },
   {
    "en": "yellow",
    "ar": "أصفر"
   },
   {
    "en": "pink",
    "ar": "زهري"
   },
   {
    "en": "purple",
    "ar": "بنفسجي"
   },
   {
    "en": "black",
    "ar": "أسود"
   },
   {
    "en": "white",
    "ar": "أبيض"
   },
   {
    "en": "brown",
    "ar": "بني"
   },
   {
    "en": "orange",
    "ar": "برتقالي"
   },
   {
    "en": "grey",
    "ar": "رمادي"
   }
  ]
 },
 {
  "id": "point2",
  "type": "pics",
  "src": "deck p.7, Lesson Four exercise 2, audio 05",
  "title": {
   "en": "Listen and point: numbers and colours",
   "ar": "اسمع وأشر: الأرقام والألوان"
  },
  "lead": {
   "en": "Listen to the numbers ten to twenty, point at each car, then ask and answer: What colour is number 18? It's ...",
   "ar": "اسمع الأرقام من عشرة لعشرين، أشر على كل عربية، وبعدين اسأل وجاوب: What colour is number 18? It's ..."
  },
  "audio": "fu4s2-numbers-05.mp3",
  "figs": [
   {
    "img": "fu4s2-cars.webp",
    "cap": "ten, eleven, twelve, thirteen, fourteen, fifteen, sixteen, seventeen, eighteen, nineteen, twenty"
   }
  ]
 },
 {
  "id": "rptoy",
  "type": "roleplay",
  "src": "deck p.7, Role-Play: Toy Shop Count",
  "title": {
   "en": "Role-play: the toy shop",
   "ar": "لعب دور: محل الألعاب"
  },
  "lead": {
   "en": "The deck's role-play. Put toys on the desk: one of you sells, one buys.",
   "ar": "لعب الدور بتاع الديك. حط ألعاب على الترابيزة: واحد يبيع وواحد يشتري."
  },
  "rules": {
   "en": "The customer asks how many and what colour; the shopkeeper counts and answers.",
   "ar": "الزبون يسأل كام ولون إيه؛ البياع يعدّ ويجاوب."
  },
  "roles": [
   {
    "role": "Shopkeeper",
    "brief": "You count the toys and answer.",
    "tasks": [
     "Answer How many cars are there? with There are twelve cars.",
     "Answer What colour is number 18? with It's orange.",
     "Ask the customer: How many teddies do you want?"
    ],
    "phrases": [
     "There are twelve cars.",
     "It's orange.",
     "How many teddies do you want?"
    ]
   },
   {
    "role": "Customer",
    "brief": "You ask about the toys.",
    "tasks": [
     "Ask How many cars are there?",
     "Ask What colour is number 18?",
     "Ask for three teddies."
    ],
    "phrases": [
     "How many cars are there?",
     "What colour is number 18?",
     "Three teddies, please."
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
 }
];;

/* ---------- 2. THE TWO BANKS: grammar and words ---------- */
(function () {
 const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
 window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Every item here asks about this session only: What\'s your name?, How old are you?, His and Her, How many. are there?, and There are. The answer and the reason come after you submit.', ar: 'كل سؤال هنا عن هذه الجلسة فقط: What\'s your name? وHow old are you? وHis وHer وHow many. are there? وThere are. الإجابة والسبب يظهران بعد الإرسال.' },
 vIntro: { en: 'Word questions', ar: 'أسئلة الكلمات' },
 vBody: { en: 'Every item here asks about the toys, the colours and the days of the week. The answer and the reason come after you submit.', ar: 'كل سؤال هنا عن الألعاب والألوان وأيام الأسبوع في هذه الجلسة. الإجابة والسبب يظهران بعد الإرسال.' },
 grammarIds: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8'],
 vocabIds: ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8'],
 bank: [
 mc('g1', 'Meeting somebody new', '___ your name?', ['What\'s', 'Who\'s', 'Where\'s', 'How\'s'], 0,
 'The answer is a name, so the question is "What\'s your name?"',
 'الإجابة اسم، لذلك السؤال "What\'s your name?"'),
 mc('g2', 'About yourself', 'My name ___ Kim.', ['is', 'am', 'are', 'be'], 0,
 'My name is one thing, so it takes is: "My name is Kim."',
 'My name مفرد، لذلك نستخدم is.'),
 mc('g3', 'Asking a friend', 'How old ___ you?', ['are', 'is', 'am', 'do'], 0,
 'You takes are: "How old are you?"',
 'مع you نستخدم are: "How old are you?"'),
 mc('g4', 'About yourself', 'I ___ nine.', ['\'m', '\'s', '\'re', 'be'], 0,
 'About myself I say I\'m: "I\'m nine."',
 'عن نفسي أقول I\'m: "I\'m nine."'),
 mc('g5', 'Introducing a friend', 'This is my friend. ___ name\'s James.', ['His', 'Her', 'Its', 'My'], 0,
 'James is a boy, so it is His.',
 'جيمس ولد، لذلك His.'),
 mc('g6', 'Introducing a friend', 'This is my friend. ___ name\'s Ann.', ['Her', 'His', 'Its', 'My'], 0,
 'Ann is a girl, so it is Her.',
 'آن بنت، لذلك Her.'),
 mc('g7', 'Counting toys', 'How ___ cars are there?', ['many', 'much', 'old', 'colour'], 0,
 'We count things we can see with "How many": "How many cars are there?"',
 'نعدّ الأشياء التي نراها بـ "How many".'),
 mc('g8', 'Counting toys', 'There ___ twelve cars.', ['are', 'is', 'am', 'be'], 0,
 'Twelve cars is more than one, so it is "There are twelve cars."',
 'اثنتا عشرة سيارة أكثر من واحدة، لذلك "There are".'),

 mc('v1', 'In the playground', 'You kick a ___ with your foot.', ['ball', 'doll', 'puzzle', 'teddy'], 0,
 'You kick a ball.',
 'أنت تركل الكرة: ball.'),
 mc('v2', 'In the playground', 'You can ride a ___ to school.', ['bike', 'teddy', 'puzzle', 'doll'], 0,
 'You ride a bike.',
 'أنت تركب الدراجة: bike.'),
 mc('v3', 'In the toy box', 'A ___ goes on tracks and has carriages.', ['train', 'car', 'ball', 'doll'], 0,
 'A train goes on tracks and pulls carriages.',
 'القطار يمشي على القضبان ويسحب عربات: train.'),
 mc('v4', 'In the toy box', 'A soft ___ bear sits on the bed.', ['teddy', 'train', 'bike', 'ball'], 0,
 'The soft bear is a teddy.',
 'الدبدوب الناعم هو teddy.'),
 mc('v5', 'On the table', 'A ___ has got many small pieces.', ['puzzle', 'ball', 'bike', 'doll'], 0,
 'A puzzle is made of many small pieces.',
 'البازل مكوّن من قطع صغيرة كثيرة: puzzle.'),
 mc('v6', 'The colour box', 'A banana is ___.', ['yellow', 'red', 'grey', 'purple'], 0,
 'A banana is yellow.',
 'الموزة صفراء: yellow.'),
 mc('v7', 'The colour box', 'An apple is ___.', ['red', 'yellow', 'orange', 'pink'], 0,
 'An apple is red.',
 'التفاحة حمراء: red.'),
 mc('v8', 'The week', 'Monday, Tuesday, Wednesday, ___.', ['Thursday', 'Friday', 'Sunday', 'Saturday'], 0,
 'The order is Monday, Tuesday, Wednesday, Thursday.',
 'الترتيب: الاثنين، الثلاثاء، الأربعاء، الخميس.')
 ]
 };

 /* One picture per question, keyed by the question's own id, so a shuffled run can never show
 the wrong scene. The two colour pictures open after the answer, because the picture is the answer. */
 window.PRACTICE.pics = {
 g1: 'fu4s2-grammar-1.webp', g2: 'fu4s2-grammar-2.webp', g3: 'fu4s2-grammar-3.webp', g4: 'fu4s2-grammar-4.webp',
 g5: 'fu4s2-grammar-5.webp', g6: 'fu4s2-grammar-6.webp', g7: 'fu4s2-grammar-7.webp', g8: 'fu4s2-grammar-8.webp'
 };
 window.PRACTICE.picsAfter = { v6: 'fu4s2-vocab-yellow.webp', v7: 'fu4s2-vocab-red.webp' };
 window.PRACTICE.cues = {
 g2: 'خلي بالك: الجملة دي عنك انت، انت اللي بتتكلم عن نفسك.',
 g4: 'خلي بالك: الجملة دي عنك انت، انت اللي بتتكلم عن نفسك.'
 };
})();

/* ---------- 3. READING: a new situation, new names, the words ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'Salma\'s birthday box', ar: 'علبة عيد ميلاد سلمى' },
 text: [
 'It is salma\'s birthday. She is nine today.',
 'Her friend Mariam comes to the house. "Hello, Salma! How are you?" she says.',
 '"I\'m fine, thank you," says Salma. "Come in!"',
 'Mariam has got a big box. "This is for you," she says.',
 'In the box there is a teddy. The teddy is brown. A red ball is in its hand.',
 'Salma\'s brother Yousef comes in. He is twelve.',
 '"How many teddies have you got now?" he asks.',
 '"I have got nine teddies," says Salma.',
 'Yousef laughs. "Nine teddies and one red ball. That is ten things."',
 'Salma is happy. "This is my best birthday," she says.'
 ],
 qs: [
 { id: 'r1', q: 'How old is Salma today?', o: ['Nine', 'Ten', 'Twelve', 'Seven'], a: 0,
 why: { en: 'The story says "She is nine today."', ar: 'القصة تقول "She is nine today."' } },
 { id: 'r2', q: 'Who comes to the house?', o: ['Mariam', 'Yousef', 'Salma\'s mum', 'Her teacher'], a: 0,
 why: { en: '"Her friend Mariam comes to the house."', ar: 'صديقتها مريم هي التي تأتي إلى البيت.' } },
 { id: 'r3', q: 'What is in the box?', o: ['A teddy', 'A bike', 'A puzzle', 'A car'], a: 0,
 why: { en: '"In the box there is a teddy."', ar: 'في العلبة دبدوب.' } },
 { id: 'r4', q: 'What colour is the teddy?', o: ['Brown', 'Red', 'Yellow', 'Grey'], a: 0,
 why: { en: '"The teddy is brown."', ar: 'الدبدوب لونه بني.' } },
 { id: 'r5', q: 'How many teddies has Salma got now?', o: ['Nine', 'Ten', 'One', 'Twelve'], a: 0,
 why: { en: 'She says "I have got nine teddies."', ar: 'هي تقول إن عندها تسعة دباديب.' } },
 { id: 'r6', q: 'Who is Yousef?', o: ['Salma\'s brother', 'Salma\'s friend', 'Mariam\'s brother', 'Salma\'s cousin'], a: 0,
 why: { en: '"Salma\'s brother Yousef comes in."', ar: 'يوسف أخو سلمى.' } }
 ],
 personal: { q: { en: 'Now you. Write two sentences about your favourite toy: what it is, and what colour it is.', ar: 'الآن أنت. اكتب جملتين عن لعبتك المفضلة: ما هي، وما لونها.' }, minWords: 8 },
 note: { en: 'Six questions about the story. Read it twice before you answer.', ar: 'ستة أسئلة عن القصة. اقرأها مرتين قبل أن تجيب.' }
};

window.WRITING = {
 "sentences": 5,
 "minWords": 25,
 "needPhrases": 2,
 "prompt": {
  "en": "Write five sentences about a photo of two people in your family. Say who they are, their names, how old they are, and one thing you do together.",
  "ar": "اكتب خمس جمل عن صورة فيها شخصين من عيلتك. قول هما مين، وأسماؤهم، وعمرهم، وحاجة واحدة بتعملوها مع بعض."
 },
 "help": [
  {
   "en": "Start with This is a photo of ...",
   "ar": "ابدأ بـ This is a photo of ..."
  },
  {
   "en": "Give their names and ages: His name's ... He's ten. Her name's ... She's nine.",
   "ar": "قول أسماءهم وأعمارهم: His name's ... He's ten. Her name's ... She's nine."
  },
  {
   "en": "Say one thing you do together: We play ... together.",
   "ar": "قول حاجة بتعملوها مع بعض: We play ... together."
  }
 ],
 "starters": [
  "This is a photo of ...",
  "His name's ...",
  "Her name's ...",
  "He's ...",
  "She's ..."
 ],
 "phrases": [
  "This is a photo",
  "His name's",
  "Her name's",
  "He's nine",
  "He's ten",
  "She's nine",
  "She's ten",
  "We play",
  "together"
 ],
 "model": [
  "This is a photo of my cousins.",
  "His name's Karim.",
  "He's ten years old.",
  "Her name's Nour, and she's nine.",
  "We play football together on Friday."
 ]
};

/* ---------- 4. SPEAKING: say it out loud ---------- */
window.SPEAKING = {
 "minSeconds": 12,
 "fastSeconds": 5,
 "qs": [
  {
   "id": "s1",
   "q": "Say hello and say who is in the photo you brought.",
   "use": [
    "Hello. In my photo there is …",
    "This is …"
   ],
   "model": "Hello. In my photo there is my cousin."
  },
  {
   "id": "s2",
   "q": "Ask somebody about the person in their photo: their name and their age.",
   "use": [
    "What's his name?",
    "What's her name?",
    "How old is he?",
    "How old is she?"
   ],
   "model": "What's her name? How old is she?"
  },
  {
   "id": "s3",
   "q": "Answer about the person in your photo: the name, and how old he or she is.",
   "use": [
    "His name's …",
    "Her name's …",
    "He's …",
    "She's …"
   ],
   "model": "Her name's Nour. She's nine years old."
  },
  {
   "id": "s4",
   "q": "Say three things you have got in your bag and one colour.",
   "use": [
    "I've got a …",
    "My … is …"
   ],
   "model": "I've got a book, a pencil and a bottle. My bottle is blue."
  }
 ],
 "tips": [
  {
   "en": "Say the whole sentence, not one word.",
   "ar": "قل الجملة كاملة وليس كلمة واحدة."
  },
  {
   "en": "His for a boy, Her for a girl.",
   "ar": "His للولد وHer للبنت."
  },
  {
   "en": "He's nine. She's ten. Use the apostrophe.",
   "ar": "He's nine. She's ten. استخدم علامة الاختصار."
  }
 ]
};

/* ---------- 5. LISTENING: a new situation again, played by the device voice ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: the first day",
  "ar": "الاستماع: اليوم الأول"
 },
 "sub": {
  "en": "Three children meet on the first day, then five questions.",
  "ar": "ثلاثة أطفال يتقابلون في اليوم الأول، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "You will hear Yara, Karim and Lina on the first day of class. Listen once without reading, then listen again.",
  "ar": "ستسمع يارا وكريم ولينا في أول يوم دراسي. استمع مرة دون أن تقرأ، ثم استمع مرة أخرى."
 },
 "src": {
  "en": "The lesson's own recording. Tap a line to hear that line on its own.",
  "ar": "تسجيل الدرس نفسه. المس أي سطر لتسمعه لوحده."
 },
 "pass": 0.6,
 "people": {
  "Yara": {
   "en": "Yara",
   "ar": "يارا"
  },
  "Karim": {
   "en": "Karim",
   "ar": "كريم"
  },
  "Lina": {
   "en": "Lina",
   "ar": "لينا"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "It is the first day. Three children say their names and their ages. Listen for the names, the ages and the colour of one bag.",
    "ar": "إنه اليوم الأول. ثلاثة أطفال يقولون أسماءهم وأعمارهم. استمع للأسماء والأعمار ولون شنطة واحدة."
   },
   "phrase": "Hello! My name's Yara. What's your name?",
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
    "en": "\"What's your\" contracts to /wɒts jə/, and the question rises at the end.",
    "ar": "«What's your» بتتقال /wɒts jə/، والسؤال بيطلع في آخره."
   }
  }
 ],
 "dlg": {
  "audio": "fu4s2-listen.mp3",
  "tts": true,
  "note": {
   "en": "Yara, Karim and Lina meet on the first day. Play it twice before the questions.",
   "ar": "يارا وكريم ولينا يتقابلون في اليوم الأول. شغّلها مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "slow": "fu4s2-l1-slow.mp3",
    "who": "Yara",
    "text": "Hello! My name's Yara. What's your name?",
    "start": 0.35,
    "end": 3.91
   },
   {
    "id": "l2",
    "slow": "fu4s2-l2-slow.mp3",
    "who": "Karim",
    "text": "Hi, Yara. I'm Karim.",
    "start": 4.26,
    "end": 6.98
   },
   {
    "id": "l3",
    "slow": "fu4s2-l3-slow.mp3",
    "who": "Yara",
    "text": "How old are you, Karim?",
    "start": 7.33,
    "end": 9.13
   },
   {
    "id": "l4",
    "slow": "fu4s2-l4-slow.mp3",
    "who": "Karim",
    "text": "I'm ten. And you?",
    "start": 9.48,
    "end": 11.24
   },
   {
    "id": "l5",
    "slow": "fu4s2-l5-slow.mp3",
    "who": "Yara",
    "text": "I'm nine. This is my friend. Her name's Lina.",
    "start": 11.59,
    "end": 15.47
   },
   {
    "id": "l6",
    "slow": "fu4s2-l6-slow.mp3",
    "who": "Karim",
    "text": "Hello, Lina. How are you?",
    "start": 15.82,
    "end": 18.26
   },
   {
    "id": "l7",
    "slow": "fu4s2-l7-slow.mp3",
    "who": "Lina",
    "text": "I'm fine, thank you. Welcome to our class!",
    "start": 18.61,
    "end": 22.49
   },
   {
    "id": "l8",
    "slow": "fu4s2-l8-slow.mp3",
    "who": "Karim",
    "text": "Thank you! I've got a new bag. It's blue.",
    "start": 22.84,
    "end": 26.12
   }
  ]
 },
 "qs": [
  {
   "id": "l1q",
   "q": "What is the boy's name?",
   "o": [
    "Karim",
    "Yara",
    "Lina",
    "Omar"
   ],
   "a": 0,
   "why": {
    "en": "He says \"I'm Karim.\"",
    "ar": "يقول \"I'm Karim.\""
   }
  },
  {
   "id": "l2q",
   "q": "How old is Karim?",
   "o": [
    "Ten",
    "Nine",
    "Twelve",
    "Eight"
   ],
   "a": 0,
   "why": {
    "en": "He says \"I'm ten.\"",
    "ar": "يقول \"I'm ten.\""
   }
  },
  {
   "id": "l3q",
   "q": "How old is Yara?",
   "o": [
    "Nine",
    "Ten",
    "Eleven",
    "Seven"
   ],
   "a": 0,
   "why": {
    "en": "She says \"I'm nine.\"",
    "ar": "تقول \"I'm nine.\""
   }
  },
  {
   "id": "l4q",
   "q": "Who is Lina?",
   "o": [
    "Yara's friend",
    "Karim's sister",
    "The teacher",
    "Yara's cousin"
   ],
   "a": 0,
   "why": {
    "en": "Yara says \"This is my friend. Her name's Lina.\"",
    "ar": "يارا تقول \"This is my friend. Her name's Lina.\""
   }
  },
  {
   "id": "l5q",
   "q": "What colour is Karim's bag?",
   "o": [
    "Blue",
    "Red",
    "Green",
    "Black"
   ],
   "a": 0,
   "why": {
    "en": "He says \"I've got a new bag. It's blue.\"",
    "ar": "يقول \"I've got a new bag. It's blue.\""
   }
  }
 ]
};;

window.SHADOW = {
 audio: 'fu4s2-listen.mp3',
 minTakes: 1,
 lines: window.LISTEN.dlg.lines,
 src: { en: 'Say each line after the model, in your own voice. One take of each line is enough to finish.', ar: 'قل كل سطر بعد النموذج بصوتك. تسجيل واحد لكل سطر يكفي لإنهاء المرحلة.' }
};

/* ---------- 6. PREPARATION FOR SESSION 3 ---------- */
window.PREP = {
 "next": 3,
 "vocab": [
  {
   "en": "Hello!",
   "ar": "أهلاً!",
   "pct": 100,
   "ex": "Hello! My name's Yara.",
   "src": "session"
  },
  {
   "en": "What's your name?",
   "ar": "اسمك إيه؟",
   "pct": 95,
   "ex": "Hello! My name's Yara. What's your name?",
   "src": "session"
  },
  {
   "en": "How old are you?",
   "ar": "عندك كام سنة؟",
   "pct": 90,
   "ex": "How old are you, Karim?",
   "src": "session"
  },
  {
   "en": "I'm ten.",
   "ar": "عندي عشر سنين.",
   "pct": 85,
   "ex": "I'm ten. And you?",
   "src": "session"
  },
  {
   "en": "a bag",
   "ar": "شنطة",
   "pct": 75,
   "ex": "Look at the colour of her bag.",
   "src": "session"
  },
  {
   "en": "a toy",
   "ar": "لعبة",
   "pct": 70,
   "ex": "I have a toy in my bag.",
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
   "q": "Which word means \"أهلاً\"?",
   "o": [
    "Hello!",
    "a bag",
    "a toy",
    "I'm ten."
   ],
   "a": 0,
   "why": {
    "en": "Hello! is what you say when you meet someone.",
    "ar": "Hello! هي اللي بتقولها لما تقابل حد."
   }
  },
  {
   "id": "q2",
   "q": "Which question asks about age?",
   "o": [
    "What's your name?",
    "How old are you?",
    "How are you?",
    "Where is my bag?"
   ],
   "a": 1,
   "why": {
    "en": "How old are you? asks for a number of years.",
    "ar": "How old are you? بتسأل عن عدد السنين."
   }
  },
  {
   "id": "q3",
   "q": "You are nine. Which answer is right?",
   "o": [
    "I'm nine.",
    "I'm fine.",
    "I'm Yara.",
    "I'm here."
   ],
   "a": 0,
   "why": {
    "en": "I'm nine gives your age.",
    "ar": "I'm nine بتقول عمرك."
   }
  },
  {
   "id": "q4",
   "q": "Which one is a thing you play with?",
   "o": [
    "a bag",
    "a toy",
    "a colour",
    "a day"
   ],
   "a": 1,
   "why": {
    "en": "A toy is what you play with.",
    "ar": "a toy هي اللي بتلعب بيها."
   }
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "marks": [
  "ball",
  "car",
  "train",
  "doll",
  "teddy",
  "puzzle",
  "bike"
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
   "en": "2 people speak: Sara and Ali.",
   "ar": "2 أشخاص بيتكلموا: Sara و Ali."
  }
 },
 "dialogue": [
  {
   "who": "Sara",
   "text": "My favourite colour is purple.",
   "ar": "لوني المفضل بنفسجي.",
   "audio": "prep-fu4s2-s01.mp3"
  },
  {
   "who": "Ali",
   "text": "I have a red car and a blue bike.",
   "ar": "عندي عربية حمرا وعجلة زرقا.",
   "audio": "prep-fu4s2-s02.mp3"
  },
  {
   "who": "Sara",
   "text": "On Monday I play with my teddy.",
   "ar": "يوم الاتنين بلعب بالدبدوب.",
   "audio": "prep-fu4s2-s03.mp3"
  },
  {
   "who": "Ali",
   "text": "On Friday I ride my bike.",
   "ar": "يوم الجمعة بركب عجلتي.",
   "audio": "prep-fu4s2-s04.mp3"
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
    "Sara",
    "Ali",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Sara speaks first.",
    "ar": "Sara هو أول من يتكلم."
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
    "en": "Two people speak: Sara and Ali.",
    "ar": "شخصان يتكلمان: Sara وAli."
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
  "file": "fu4s2-prep-v2.mp4",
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
