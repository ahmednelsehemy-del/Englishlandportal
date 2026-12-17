/* FU4, Session 1: the content module for one session, in the same shape as l2s1.js.

   Source of every line below:
     deck  = FU4/Session1.pptx (Family and Friends 2, Starter, Lesson One)
     book  = Family and Friends 2 Class Book, page 4 (Lesson One) and page 5 (Lesson Two)
     auth  = composed on the book's own words and structures, because the book's exercise
             items are printed pages the platform cannot reproduce; nothing here invents a
             word or a structure the lesson does not teach.

   STATUS: staged, not published, and not yet walked.
   - listen and shadow have no audio yet: the book's tracks 01-03 are not in Drive, so their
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
    { n: 1, title: { en: 'Welcome back! Meet my family', ar: 'أهلاً بعودتك! تعرّف على عائلتي' }, src: 'deck' },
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
     { id: 'p1', file: 'story-p1.mp4', poster: 'story-p1.jpg', line: { en: '...', ar: '...' } }
   and the part plays them in order, one at a time, in the same shell as every other part. */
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
    },
    { id: 'p2', session: 2, file: 'story-p2.mp4', poster: 'story-p2.jpg',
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
    { id: 'p3', session: 3, file: 'story-p3.mp4', poster: 'story-p3.jpg',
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
    { id: 'p4', session: 4, file: 'story-p4.mp4', poster: 'story-p4.jpg',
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
    { id: 'p5', session: 5, file: 'story-p5.mp4', poster: 'story-p5.jpg',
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
    { id: 'p6', session: 6, file: 'story-p6.mp4', poster: 'story-p6.jpg',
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
    { id: 'p7', session: 7, file: 'story-p7.mp4', poster: 'story-p7.jpg',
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
  { id: 'how', type: 'how', src: 'auth',
    title: { en: 'How this level works', ar: 'كيف يعمل هذا المستوى' },
    facts: [
      { k: { en: 'Your level', ar: 'مستواك' }, v: { en: 'A1 for children, level 4 (FU4)', ar: 'A1 للأطفال، المستوى 4 (FU4)' } },
      { k: { en: 'Sessions', ar: 'الجلسات' }, v: { en: 'Seven sessions, one story at the end', ar: 'سبع جلسات، وقصة في النهاية' } },
      { k: { en: 'Each session', ar: 'كل جلسة' }, v: { en: 'Nine small parts. Finish one to open the next', ar: 'تسعة أجزاء صغيرة. أنهِ جزءاً ليُفتح التالي' } },
      { k: { en: 'To finish a session', ar: 'لإنهاء الجلسة' }, v: { en: 'Do every part, and say your answers out loud', ar: 'أنجز كل جزء، وقُل إجاباتك بصوت عالٍ' } }
    ],
    rulesTitle: { en: 'In our class', ar: 'في حصتنا' },
    rules: [
      { en: 'Speak English, even a little.', ar: 'تحدث بالإنجليزية، ولو قليلاً.' },
      { en: 'Listen to your friend and wait your turn.', ar: 'استمع لصديقك وانتظر دورك.' },
      { en: 'Say the words out loud, not in your head.', ar: 'قل الكلمات بصوت عالٍ، لا في سرك.' },
      { en: 'If you do not know, say "I do not know yet".', ar: 'إذا لم تعرف قل: "I do not know yet".' }
    ]
  },
  { id: 'family', type: 'phrases', src: 'book',
    title: { en: 'My family', ar: 'عائلتي' },
    lead: { en: 'These are the people in Rosy\'s family, from the picture on page 5. Point at each one and say the word.', ar: 'هؤلاء أفراد عائلة روزي، من الصورة في صفحة 5. أشر إلى كل واحد وقل الكلمة.' },
    items: [
      { en: 'mum', img: 'vocab-mum.png', ar: 'ماما' }, { en: 'dad', img: 'vocab-dad.png', ar: 'بابا' },
      { en: 'brother', img: 'vocab-brother.png', ar: 'أخ' }, { en: 'sister', img: 'vocab-sister.png', ar: 'أخت' },
      { en: 'grandma', img: 'vocab-grandma.png', ar: 'جدة' }, { en: 'grandpa', img: 'vocab-grandpa.png', ar: 'جد' },
      { en: 'aunt', img: 'vocab-aunt.png', ar: 'خالة / عمة' }, { en: 'uncle', img: 'vocab-uncle.png', ar: 'خال / عم' },
      { en: 'cousin', img: 'vocab-cousin.png', ar: 'ابن/بنت الخال أو العم' }
    ]
  },
  { id: 'got', type: 'grammar', src: 'book',
    title: { en: 'I\'ve got ... He\'s got ...', ar: 'أنا عندي ... هو عنده ...' },
    lead: { en: 'We use have got to say what someone has. Read each line aloud twice.', ar: 'نستخدم have got للحديث عما يملكه شخص. اقرأ كل سطر بصوت عالٍ مرتين.' },
    rows: [
      { q: 'I\'ve got brown hair.', a: 'أنا عندي شعر بني.' },
      { q: 'He\'s got green eyes.', a: 'هو عنده عيون خضراء.' },
      { q: 'She\'s got curly hair.', a: 'هي عندها شعر مجعد.' },
      { q: 'Billy\'s got lots of teddy bears.', a: 'بيلي عنده دببة كثيرة.' }
    ],
    rules: [
      { en: "I have got = I\'ve got.", ar: 'أقول I\'ve got وليس I have got في الكلام العادي.' },
      { en: "He has got = He\'s got. She has got = She\'s got.", ar: 'مع he و she نقول He\'s got و She\'s got، ولا نقول He have got.' }
    ]
  },
  { id: 'where', type: 'phrases', src: 'deck',
    title: { en: 'Where\'s Billy?', ar: 'أين بيلي؟' },
    lead: { en: 'This is the question from the game in the lesson. The answer is short: Yes, he is. / No, he isn\'t.', ar: 'هذا سؤال اللعبة في الدرس. الإجابة قصيرة.' },
    items: [
      { en: 'Where\'s Billy?', ar: 'أين بيلي؟' },
      { en: 'Is he under the bed?', ar: 'هل هو تحت السرير؟' },
      { en: 'Yes, he is.', ar: 'نعم.' },
      { en: 'No, he isn\'t.', ar: 'لا.' },
      { en: 'bed', img: 'vocab-bed.png', ar: 'سرير' }, { en: 'table', img: 'vocab-table.png', ar: 'ترابيزة' },
      { en: 'chair', img: 'vocab-chair.png', ar: 'كرسي' }, { en: 'bag', img: 'vocab-bag.png', ar: 'شنطة' }
    ]
  },
  { id: 'comic', type: 'pics', src: 'book',
    title: { en: 'The video tour: six pictures', ar: '\u062c\u0648\u0644\u0629 \u0627\u0644\u0641\u064a\u062f\u064a\u0648: \u0633\u062a \u0635\u0648\u0631' },
    lead: { en: 'Rosy films her family. Look at each picture and read its line aloud, in order.', ar: '\u0631\u0648\u0632\u064a \u062a\u0635\u0648\u0651\u0631 \u0639\u0627\u0626\u0644\u062a\u0647\u0627. \u0627\u0646\u0638\u0631 \u0644\u0643\u0644 \u0635\u0648\u0631\u0629 \u0648\u0627\u0642\u0631\u0623 \u0633\u0637\u0631\u0647\u0627 \u0628\u0635\u0648\u062a \u0639\u0627\u0644\u064d\u060c \u0628\u0627\u0644\u062a\u0631\u062a\u064a\u0628.' },
    audio: 'fu4s1-story.mp3', /* the book's own track 02: the six panels read aloud, in order */
    figs: [
      { img: 'fu4s1-comic-1.jpg', cap: { en: '1. Hello. My name\'s Rosy. I\'ve got brown hair.', ar: '1. \u0645\u0631\u062d\u0628\u0627\u064b. \u0627\u0633\u0645\u064a \u0631\u0648\u0632\u064a. \u0639\u0646\u062f\u064a \u0634\u0639\u0631 \u0628\u0646\u064a.' } },
      { img: 'fu4s1-comic-2.jpg', cap: { en: '2. This is my cousin, Tim. He\'s got green eyes.', ar: '2. \u0647\u0630\u0627 \u0627\u0628\u0646 \u0639\u0645\u064a \u062a\u064a\u0645. \u0639\u0646\u062f\u0647 \u0639\u064a\u0648\u0646 \u062e\u0636\u0631\u0627\u0621.' } },
      { img: 'fu4s1-comic-3.jpg', cap: { en: '3. I\'ve got a little brother. His name\'s Billy. He\'s two. He\'s got curly hair.', ar: '3. \u0639\u0646\u062f\u064a \u0623\u062e \u0635\u063a\u064a\u0631. \u0627\u0633\u0645\u0647 \u0628\u064a\u0644\u064a. \u0639\u0645\u0631\u0647 \u0633\u0646\u062a\u0627\u0646. \u0639\u0646\u062f\u0647 \u0634\u0639\u0631 \u0645\u062c\u0639\u062f.' } },
      { img: 'fu4s1-comic-4.jpg', cap: { en: '4. This is Billy\'s bedroom. He\'s got lots of teddy bears.', ar: '4. \u0647\u0630\u0647 \u063a\u0631\u0641\u0629 \u0628\u064a\u0644\u064a. \u0639\u0646\u062f\u0647 \u062f\u0628\u0628\u0629 \u0643\u062b\u064a\u0631\u0629.' } },
      { img: 'fu4s1-comic-5.jpg', cap: { en: '5. Where\'s Billy? Is he under the bed? No, he isn\'t.', ar: '5. \u0623\u064a\u0646 \u0628\u064a\u0644\u064a\u061f \u0647\u0644 \u0647\u0648 \u062a\u062d\u062a \u0627\u0644\u0633\u0631\u064a\u0631\u061f \u0644\u0627.' } },
      { img: 'fu4s1-comic-6.jpg', cap: { en: '6. Look! This isn\'t a teddy bear. It\'s me! Billy!', ar: '6. \u0627\u0646\u0638\u0631! \u0647\u0630\u0627 \u0644\u064a\u0633 \u062f\u0628\u0627\u064b. \u0625\u0646\u0647 \u0623\u0646\u0627! \u0628\u064a\u0644\u064a!' } }
    ]
  },
  { id: 'familypic', type: 'pics', src: 'book',
    title: { en: 'Rosy\'s family', ar: '\u0639\u0627\u0626\u0644\u0629 \u0631\u0648\u0632\u064a' },
    /* the page's own listen-and-number recording: one to nine, the people in the picture, in this order */
    audio: 'fu4s1-track03.mp3',
    lead: { en: 'The family picture from page 5. Play the recording, then point at each person in the order it numbers them.', ar: '\u0635\u0648\u0631\u0629 \u0627\u0644\u0639\u0627\u0626\u0644\u0629 \u0645\u0646 \u0635\u0641\u062d\u0629 5. \u0634\u063a\u0651\u0644 \u0627\u0644\u062a\u0633\u062c\u064a\u0644\u060c \u062b\u0645 \u0623\u0634\u0631 \u0625\u0644\u0649 \u0643\u0644 \u0634\u062e\u0635 \u0628\u0627\u0644\u062a\u0631\u062a\u064a\u0628 \u0627\u0644\u0630\u064a \u064a\u0631\u0642\u0651\u0645\u0647.' },
    figs: [
      { img: 'fu4s1-family.jpg', cap: { en: '1 mum · 2 dad · 3 Billy · 4 Rosy · 5 grandma · 6 grandpa · 7 aunt · 8 uncle · 9 cousin Tim', ar: '1 \u0645\u0627\u0645\u0627 · 2 \u0628\u0627\u0628\u0627 · 3 \u0628\u064a\u0644\u064a · 4 \u0631\u0648\u0632\u064a · 5 \u0627\u0644\u062c\u062f\u0629 · 6 \u0627\u0644\u062c\u062f · 7 \u0627\u0644\u062e\u0627\u0644\u0629 · 8 \u0627\u0644\u062e\u0627\u0644 · 9 \u062a\u064a\u0645 \u0627\u0628\u0646 \u0627\u0644\u0639\u0645' } }
    ]
  },
  { id: 'song', type: 'clip', src: 'book',
    title: { en: 'The welcome song', ar: '\u0623\u063a\u0646\u064a\u0629 \u0627\u0644\u062a\u0631\u062d\u064a\u0628' },
    lead: { en: 'This is the song the class sings. Play it and sing along.', ar: '\u0647\u0630\u0647 \u0627\u0644\u0623\u063a\u0646\u064a\u0629 \u0627\u0644\u062a\u064a \u064a\u063a\u0646\u064a\u0647\u0627 \u0627\u0644\u0635\u0641. \u0634\u063a\u0651\u0644\u0647\u0627 \u0648\u063a\u0646\u0650 \u0645\u0639\u0647\u0627.' },
    audio: 'fu4s1-song.mp3',
    lines: [
      'Welcome back, to all our friends.',
      'Fun and learning never end!',
      'Welcome back, it\'s a happy day.',
      'A day for learning, a day for play!'
    ],
    note: { en: 'Family and Friends 2, Class Book page 4, track 01, the book\'s own recording.', ar: '\u0641\u0627\u0645\u064a\u0644\u064a \u0623\u0646\u062f \u0641\u0631\u064a\u0646\u062f\u0632 2\u060c \u0635\u0641\u062d\u0629 4\u060c \u0627\u0644\u062a\u0633\u062c\u064a\u0644 01.' }
  },
  {
    "id": "wheregame",
    "type": "game",
    "src": "deck",
    "title": {
      "en": "Game: where is Billy?",
      "ar": "لعبة: بيلي فين؟"
    },
    "lead": {
      "en": "The deck's own question and answer game, played here: where is Billy, and the short answers Yes, he is and No, he isn't.",
      "ar": "لعبة السؤال والجواب من العرض، بتتلعب هنا: بيلي فين، والإجابات القصيرة Yes, he is و No, he isn't."
    },
    "rules": {
      "en": "Choose the answer, then check. One point for each right answer.",
      "ar": "اختار الإجابة، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
    },
    "qs": [
    {
      "q": "Billy is under the bed. Is he under the bed?",
      "o": [
        "Yes, he is.",
        "No, he isn't."
      ],
      "a": 0,
      "why": {
        "en": "He is under the bed, so yes.",
        "ar": "هو تحت السرير، فالإجابة yes."
      }
    },
    {
      "q": "Billy is on the chair. Is he under the bed?",
      "o": [
        "Yes, he is.",
        "No, he isn't."
      ],
      "a": 1,
      "why": {
        "en": "He is on the chair, not under the bed.",
        "ar": "هو على الكرسي، مش تحت السرير."
      }
    },
    {
      "q": "You sleep in it. What is it?",
      "o": [
        "table",
        "chair",
        "bed",
        "bag"
      ],
      "a": 2,
      "why": {
        "en": "You sleep in a bed.",
        "ar": "بتنام في السرير."
      }
    },
    {
      "q": "You eat on it. What is it?",
      "o": [
        "bag",
        "bed",
        "chair",
        "table"
      ],
      "a": 3,
      "why": {
        "en": "You eat at a table.",
        "ar": "بتاكل على الترابيزة."
      }
    },
    {
      "q": "You sit on it. What is it?",
      "o": [
        "chair",
        "bed",
        "bag",
        "table"
      ],
      "a": 0,
      "why": {
        "en": "You sit on a chair.",
        "ar": "بتقعد على الكرسي."
      }
    },
    {
      "q": "You carry your books in it. What is it?",
      "o": [
        "table",
        "bag",
        "bed",
        "chair"
      ],
      "a": 1,
      "why": {
        "en": "You carry books in a bag.",
        "ar": "بتشيل كتبك في الشنطة."
      }
    },
    {
      "q": "\"___ Billy?\" He is under the bed.",
      "o": [
        "Where's",
        "Who's",
        "What's"
      ],
      "a": 0,
      "why": {
        "en": "Where asks about a place.",
        "ar": "where بتسأل عن المكان."
      }
    },
    {
      "q": "Rosy says: I've got brown hair. What colour is her hair?",
      "o": [
        "green",
        "brown",
        "red"
      ],
      "a": 1,
      "why": {
        "en": "The deck says brown hair.",
        "ar": "العرض بيقول brown hair."
      }
    },
    {
      "q": "Tim is Rosy's ___.",
      "o": [
        "brother",
        "dad",
        "cousin"
      ],
      "a": 2,
      "why": {
        "en": "The deck says: This is my cousin, Tim.",
        "ar": "العرض بيقول: This is my cousin, Tim."
      }
    }
  ]
  }
];

/* ---------- 2-3. PRACTICE: grammar and words ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });

window.PRACTICE = {
  pass: 0.7, draw: 15,
  gIntro: { en: 'Grammar questions', ar: '\u0623\u0633\u0626\u0644\u0629 \u0627\u0644\u0642\u0648\u0627\u0639\u062f' },
  gBody: { en: 'Every item here asks about this lesson only: I\'ve got, He\'s got, She\'s got, and Where\'s ...? with Yes, he is. / No, he isn\'t. The answer and the reason come after you submit.', ar: '\u0643\u0644 \u0633\u0624\u0627\u0644 \u0647\u0646\u0627 \u0639\u0646 \u0642\u0648\u0627\u0639\u062f \u0647\u0630\u0627 \u0627\u0644\u062f\u0631\u0633 \u0641\u0642\u0637: I\'ve got \u0648 He\'s got \u0648 She\'s got \u0648 Where\'s ...? \u0645\u0639 Yes, he is. / No, he isn\'t.' },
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
    mc('v5', 'The game', 'You carry your books in a …', ['bag', 'bed', 'chair', 'table'], 0,
      'You carry books in a bag.',
      'تحمل كتبك في شنطة: bag.'),
    mc('v6', 'The game', 'You sit on a …', ['chair', 'bag', 'bed', 'table'], 0,
      'You sit on a chair.',
      'تجلس على كرسي: chair.'),
    mc('v7', 'Describing hair', 'Rosy\'s hair is not straight. It is …', ['curly', 'long', 'black', 'short'], 0,
      'The opposite of straight is curly, and that is how the book describes Rosy\'s brother.',
      'عكس straight هو curly، وهكذا يصف الكتاب شعر أخ روزي.'),
    mc('v8', 'Describing eyes', 'Tim\'s eyes are …', ['green', 'curly', 'short', 'long'], 0,
      'The book says "He\'s got green eyes." Colour, not shape.',
      'الكتاب يقول "He\'s got green eyes." لون وليس شكلاً.')
  ]
};

/* One picture per question, keyed by the question's own id, so a shuffled run can never show the
   wrong scene. The two describing-word pictures open after the answer, because the picture is the
   answer. */
window.PRACTICE.pics = {
  g1: 'grammar-1.png', g2: 'grammar-2.png', g3: 'grammar-3.png', g4: 'grammar-4.png',
  g5: 'grammar-5.png', g6: 'grammar-6.png', g7: 'grammar-7.png', g8: 'grammar-8.png'
};
window.PRACTICE.picsAfter = { v7: 'vocab-curly.png', v8: 'vocab-green.png' };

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

/* ---------- 6. SPEAKING: the role-play from the deck ---------- */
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
  title: { en: 'Listening: at the school gate', ar: '\u0627\u0644\u0627\u0633\u062a\u0645\u0627\u0639: \u0639\u0646\u062f \u0628\u0627\u0628 \u0627\u0644\u0645\u062f\u0631\u0633\u0629' },
  sub: { en: 'Two children talk at the school gate, then five questions.', ar: '\u0637\u0641\u0644\u0627\u0646 \u064a\u062a\u0643\u0644\u0645\u0627\u0646 \u0639\u0646\u062f \u0628\u0627\u0628 \u0627\u0644\u0645\u062f\u0631\u0633\u0629\u060c \u062b\u0645 \u062e\u0645\u0633\u0629 \u0623\u0633\u0626\u0644\u0629.' },
  lead: { en: 'You will hear Hana and Omar at the school gate. Listen once without reading, then listen again.', ar: '\u0633\u062a\u0633\u0645\u0639 \u0647\u0646\u0627 \u0648\u0639\u0645\u0631 \u0639\u0646\u062f \u0628\u0627\u0628 \u0627\u0644\u0645\u062f\u0631\u0633\u0629. \u0627\u0633\u062a\u0645\u0639 \u0645\u0631\u0629 \u062f\u0648\u0646 \u0623\u0646 \u062a\u0642\u0631\u0623\u060c \u062b\u0645 \u0627\u0633\u062a\u0645\u0639 \u0645\u0631\u0629 \u0623\u062e\u0631\u0649.' },
  src: { en: 'A conversation written for this lesson. It is played by the device voice for now, one line at a time, and a recorded version can replace it with the same lines.', ar: '\u0645\u062d\u0627\u062f\u062b\u0629 \u0643\u062a\u0628\u062a \u0644\u0647\u0630\u0627 \u0627\u0644\u062f\u0631\u0633. \u062a\u064f\u0634\u063a\u0651\u0644 \u0627\u0644\u0622\u0646 \u0628\u0635\u0648\u062a \u0627\u0644\u062c\u0647\u0627\u0632\u060c \u0633\u0637\u0631\u0627\u064b \u0633\u0637\u0631\u0627\u064b\u060c \u0648\u064a\u0645\u0643\u0646 \u0627\u0633\u062a\u0628\u062f\u0627\u0644\u0647 \u0628\u062a\u0633\u062c\u064a\u0644 \u0628\u0646\u0641\u0633 \u0627\u0644\u0633\u0637\u0648\u0631.' },
  pass: 0.6,
  people: {
    Hana: { en: 'Hana', ar: '\u0647\u0646\u0627' },
    Omar: { en: 'Omar', ar: '\u0639\u0645\u0631' }
  },
  points: [
    { head: { en: 'Before you listen', ar: '\u0642\u0628\u0644 \u0623\u0646 \u062a\u0633\u062a\u0645\u0639' },
      body: { en: 'Two children meet at the school gate. Hana has got a new bag. Listen for the colour, and for where everybody is.', ar: '\u0637\u0641\u0644\u0627\u0646 \u064a\u0644\u062a\u0642\u064a\u0627\u0646 \u0639\u0646\u062f \u0628\u0627\u0628 \u0627\u0644\u0645\u062f\u0631\u0633\u0629. \u0647\u0646\u0627 \u0645\u0639\u0647\u0627 \u0634\u0646\u0637\u0629 \u062c\u062f\u064a\u062f\u0629. \u0627\u0633\u062a\u0645\u0639 \u0644\u0644\u0648\u0646\u060c \u0648\u0644\u0645\u0643\u0627\u0646 \u0643\u0644 \u0648\u0627\u062d\u062f.' },
      phrase: 'I\'ve got a new bag. Where\'s your sister? She\'s under the tree.',
      careful: { label: { en: 'One line, slowly', ar: '\u0633\u0637\u0631 \u0648\u0627\u062d\u062f\u060c \u0628\u0628\u0637\u0621' } },
      natural: { label: { en: 'The whole conversation', ar: '\u0627\u0644\u0645\u062d\u0627\u062f\u062b\u0629 \u0643\u0644\u0647\u0627' } },
      where: { en: 'Say each line out loud after you hear it. Nobody is listening but you.', ar: '\u0642\u0644 \u0643\u0644 \u0633\u0637\u0631 \u0628\u0635\u0648\u062a \u0639\u0627\u0644\u064d \u0628\u0639\u062f \u0623\u0646 \u062a\u0633\u0645\u0639\u0647. \u0644\u0627 \u0623\u062d\u062f \u064a\u0633\u0645\u0639\u0643 \u063a\u064a\u0631\u0643.' } }
  ],
  dlg: {
    tts: true,
    /* the recorded conversation, once it is in the repo: the same eight lines, in order, with
       each line's own start and end inside the file. If the file is missing, the device voice
       below keeps working and nothing breaks. */
    audio: 'fu4s1-gate.mp3',
    note: { en: 'Hana and Omar meet at the school gate. Play it twice before the questions.', ar: '\u0647\u0646\u0627 \u0648\u0639\u0645\u0631 \u064a\u0644\u062a\u0642\u064a\u0627\u0646 \u0639\u0646\u062f \u0628\u0627\u0628 \u0627\u0644\u0645\u062f\u0631\u0633\u0629. \u0634\u063a\u0651\u0644\u0647\u0627 \u0645\u0631\u062a\u064a\u0646 \u0642\u0628\u0644 \u0627\u0644\u0623\u0633\u0626\u0644\u0629.' },
    lines: [
      { id: 'l1', who: 'Hana', text: 'Hello, Omar! I\'ve got a new bag.', start: 0.00, end: 3.21 },
      { id: 'l2', who: 'Omar', text: 'A new bag? What colour is it?', start: 4.49, end: 6.72 },
      { id: 'l3', who: 'Hana', text: 'It\'s blue. Look! My books are in it.', start: 7.98, end: 11.33 },
      { id: 'l4', who: 'Omar', text: 'I\'ve got a big bag too. My football is in my bag.', start: 12.60, end: 16.22 },
      { id: 'l5', who: 'Hana', text: 'Where\'s your sister? Is she at home?', start: 17.48, end: 19.95 },
      { id: 'l6', who: 'Omar', text: 'No, she isn\'t. She\'s under the tree. She\'s got a small red bag.', start: 21.21, end: 26.24 },
      { id: 'l7', who: 'Hana', text: 'Your sister is funny! Where\'s my bag now?', start: 27.51, end: 30.67 },
      { id: 'l8', who: 'Omar', text: 'It\'s on the chair! Your bag is on the chair.', start: 31.98, end: 34.78 }
    ]
  },
  qs: [
    { id: 'l1q', q: 'What colour is Hana\'s new bag?', o: ['Blue', 'Red', 'Green', 'Black'], a: 0,
      why: { en: 'She says "It\'s blue."', ar: '\u062a\u0642\u0648\u0644 "It\'s blue."' } },
    { id: 'l2q', q: 'What is in Omar\'s bag?', o: ['A football', 'Books', 'A lunch', 'A pencil case'], a: 0,
      why: { en: 'He says "My football is in my bag."', ar: '\u064a\u0642\u0648\u0644 "My football is in my bag."' } },
    { id: 'l3q', q: 'Where is Omar\'s sister?', o: ['Under the tree', 'At home', 'On the chair', 'In the kitchen'], a: 0,
      why: { en: 'He says "She\'s under the tree."', ar: '\u064a\u0642\u0648\u0644 "She\'s under the tree."' } },
    { id: 'l4q', q: 'Is Omar\'s sister at home?', o: ['No, she isn\'t.', 'Yes, she is.', 'Yes, she\'s in the kitchen.', 'The conversation does not say.'], a: 0,
      why: { en: '"No, she isn\'t," says Omar.', ar: '\u0639\u0645\u0631 \u064a\u0642\u0648\u0644 "No, she isn\'t."' } },
    { id: 'l5q', q: 'Where is Hana\'s bag at the end?', o: ['On the chair', 'Under the tree', 'In her hand', 'On the table'], a: 0,
      why: { en: 'Omar says "It\'s on the chair!"', ar: '\u0639\u0645\u0631 \u064a\u0642\u0648\u0644 "It\'s on the chair!"' } }
  ]
};

window.SHADOW = {
  minTakes: 1,
  lines: window.LISTEN.dlg.lines,
  src: { en: 'Say each line after the model, in your own voice. One take of each line is enough to finish.', ar: 'قل كل سطر بعد النموذج بصوتك. تسجيل واحد لكل سطر يكفي لإنهاء المرحلة.' }
};

/* ---------- 8. PREPARATION FOR SESSION 2 ---------- */
window.PREP = {
  next: 2,
  vocab: [
    { en: 'long', ar: 'طويل', pct: 80, ex: 'She\'s got long hair.', src: 'book' },
    { en: 'short', ar: 'قصير', pct: 85, ex: 'He\'s got short hair.', src: 'book' },
    { en: 'curly', ar: 'مجعد', pct: 60, ex: 'Billy\'s got curly hair.', src: 'book' },
    { en: 'straight', ar: 'مستقيم (مفرود)', pct: 55, ex: 'Her hair is straight.', src: 'book' },
    { en: 'brown', ar: 'بني', pct: 90, ex: 'Rosy\'s got brown hair.', src: 'book' },
    { en: 'black', ar: 'أسود', pct: 85, ex: 'My hair is black.', src: 'book' },
    { en: 'white', ar: 'أبيض', pct: 75, ex: 'Grandma\'s got white hair.', src: 'book' }
  ],
  errorNote: { en: 'Do not say "He have got". Say "He\'s got".', ar: 'لا تقل "He have got". قل "He\'s got".' },
  quiz: [
    { id: 'q1', q: 'Which is correct?', o: ['She\'s got long hair.', 'She have got long hair.', 'She got long hair.', 'She\'s have long hair.'], a: 0,
      why: { en: 'She is she, so it is She\'s got.', ar: 'she تأخذ She\'s got.' } },
    { id: 'q2', q: 'Which word is the opposite of straight?', o: ['curly', 'long', 'brown', 'short'], a: 0,
      why: { en: 'Straight hair and curly hair are opposites.', ar: 'straight وcurly متضادتان.' } },
    { id: 'q3', q: 'Which word describes a colour?', o: ['brown', 'curly', 'long', 'short'], a: 0,
      why: { en: 'Brown is a colour. The others describe shape or length.', ar: 'brown لون، والباقي شكل أو طول.' } },
    { id: 'q4', q: 'Grandma has got ___ hair.', o: ['white', 'green', 'long', 'eyes'], a: 0,
      why: { en: 'The book says Grandma has got white hair.', ar: 'الكتاب يقول إن الجدة عندها شعر أبيض.' } }
  ],
  pass: 0.75,
  readingTitle: { en: 'Listen and say: Rosy\'s family', ar: '\u0627\u0633\u062a\u0645\u0639 \u0648\u0642\u0644: \u0639\u0627\u0626\u0644\u0629 \u0631\u0648\u0632\u064a' },
  marks: ['long', 'short', 'curly', 'straight', 'brown', 'black', 'white'],
  extraAudio: { file: 'fu4s1-track03.mp3', note: { en: 'The page\'s listen and number: one to nine, the people in Rosy\'s family. Listen and point at the picture.', ar: '\u0627\u0633\u062a\u0645\u0639 \u0648\u0631\u0642\u0651\u0645: \u0645\u0646 \u0648\u0627\u062d\u062f \u0625\u0644\u0649 \u062a\u0633\u0639\u0629\u060c \u0623\u0641\u0631\u0627\u062f \u0639\u0627\u0626\u0644\u0629 \u0631\u0648\u0632\u064a. \u0627\u0633\u062a\u0645\u0639 \u0648\u0623\u0634\u0631 \u0625\u0644\u0649 \u0627\u0644\u0635\u0648\u0631\u0629.' } },
  readQ: { q: 'What does Rosy\'s mum look like?', o: ['She\'s got curly hair.', 'She\'s got straight hair.', 'She\'s got short hair.', 'She\'s got black hair.'], a: 0,
    why: { en: 'The recording says "This is Rosy\'s mum. She\'s got curly hair."', ar: '\u0627\u0644\u062a\u0633\u062c\u064a\u0644 \u064a\u0642\u0648\u0644 "This is Rosy\'s mum. She\'s got curly hair."' } },
  dialogue: [
    { who: 'Teacher', text: 'Long hair. Short hair.', audio: 'fu4s1-p01.mp3' },
    { who: 'Teacher', text: 'Curly hair. Straight hair.', audio: 'fu4s1-p02.mp3' },
    { who: 'Teacher', text: 'Brown hair. Black hair. White hair.', audio: 'fu4s1-p03.mp3' },
    { who: 'Rosy', text: 'This is Rosy\'s mum. She\'s got curly hair.', audio: 'fu4s1-p04.mp3' },
    { who: 'Rosy', text: 'This is Rosy\'s dad. He\'s got short hair.', audio: 'fu4s1-p05.mp3' }
  ]
};
