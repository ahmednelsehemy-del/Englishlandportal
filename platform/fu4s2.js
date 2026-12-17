/* FU4, Session 2: the content module for one session, in the same shape as l2s1.js.

 Source of every line below:
 session = Session2.file (Starter, Lessons Two, Three and Four)
 book = pages 5, 6 and 7
 auth = composed on the words and structures, because the exercise
 items are printed pages the platform cannot reproduce; nothing here invents a
 word or a structure the lesson does not teach.

 STATUS: built, pictures not yet uploaded. Every new picture is named fu4s2-* so it can
 never overwrite a session 1 file. A picture that is not there yet hides itself, so the
 session reads correctly with no drawings at all.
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
 { id: 'p1', file: 'story-p1.mp4', poster: 'story-p1.jpg', line: { en: '.', ar: '.' } }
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
 title: { en: 'How this session works', ar: 'كيف تعمل هذه الجلسة' },
 facts: [
 { k: { en: 'Your level', ar: 'مستواك' }, v: { en: 'A1 for children, level 4', ar: 'A1 للأطفال، المستوى 4 (FU4)' } },
 { k: { en: 'This session', ar: 'هذه الجلسة' }, v: { en: 'Saying hello, saying how old you are, and naming your toys', ar: 'تقول أهلاً، وتقول عمرك، وتسمّي ألعابك' } },
 { k: { en: 'The words', ar: 'الكلمات' }, v: { en: 'The family words, the days of the week, the toys and the colours', ar: 'كلمات العائلة، وأيام الأسبوع، والألعاب، والألوان' } },
 { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Do every part, and say your answers out loud', ar: 'أنجز كل جزء، وقُل إجاباتك بصوت عالٍ' } }
 ],
 rulesTitle: { en: 'In our class', ar: 'في حصتنا' },
 rules: [
 { en: 'Say hello in English when you come in.', ar: 'قل أهلاً بالإنجليزية عندما تدخل.' },
 { en: 'Ask your friend "How are you?" and listen to the answer.', ar: 'اسأل صديقك "How are you?" واستمع للإجابة.' },
 { en: 'Count the toys out loud, not in your head.', ar: 'عُدّ الألعاب بصوت عالٍ، لا في سرك.' },
 { en: 'If you do not know, say "I do not know yet".', ar: 'إذا لم تعرف قل: "I do not know yet".' }
 ]
 },
 /* the family card is the same cast as session 1, on purpose: same pictures, same words */
 { id: 'family', type: 'phrases', src: 'book',
 title: { en: 'My family again', ar: 'عائلتي مرة أخرى' },
 lead: { en: 'These are the same people as last time. Point at each one and say the word.', ar: 'هؤلاء نفس الأشخاص المرة الماضية. أشر إلى كل واحد وقل الكلمة.' },
 items: [
 { en: 'mum', img: 'vocab-mum.png', ar: 'ماما' }, { en: 'dad', img: 'vocab-dad.png', ar: 'بابا' },
 { en: 'brother', img: 'vocab-brother.png', ar: 'أخ' }, { en: 'sister', img: 'vocab-sister.png', ar: 'أخت' },
 { en: 'grandma', img: 'vocab-grandma.png', ar: 'جدة' }, { en: 'grandpa', img: 'vocab-grandpa.png', ar: 'جد' },
 { en: 'aunt', img: 'vocab-aunt.png', ar: 'خالة / عمة' }, { en: 'uncle', img: 'vocab-uncle.png', ar: 'خال / عم' },
 { en: 'cousin', img: 'vocab-cousin.png', ar: 'ابن/بنت الخال أو العم' }
 ]
 },
 { id: 'hair', type: 'grammar', src: 'book',
 title: { en: 'I\'ve got. He\'s got.', ar: 'أنا عندي. هو عنده.' },
 lead: { en: 'This is how we describe somebody in the family.', ar: 'هكذا نصف شخصاً في العائلة.' },
 rows: [
 { q: 'I\'ve got brown hair.', a: 'أنا عندي شعر بني.' },
 { q: 'She\'s got long, black hair.', a: 'هي عندها شعر طويل أسود.' },
 { q: 'He\'s got short, brown hair.', a: 'هو عنده شعر قصير بني.' },
 { q: 'Grandma\'s got white hair.', a: 'الجدة عندها شعر أبيض.' },
 { q: 'Tim\'s got green eyes.', a: 'تيم عنده عيون خضراء.' }
 ],
 rules: [
 { en: 'I\'ve got for yourself. He\'s got and She\'s got for other people.', ar: 'I\'ve got لنفسك، وHe\'s got وShe\'s got للآخرين.' },
 { en: 'Long, short, curly, straight, brown, black, white come before hair.', ar: 'الصفات تأتي قبل كلمة hair.' }
 ]
 },
 { id: 'hello', type: 'phrases', src: 'book',
 title: { en: 'Hello. How are you?', ar: 'أهلاً. كيف حالك؟' },
 lead: { en: 'Four questions you will use every day. Tap each one and say it back.', ar: 'أربعة أسئلة ستستخدمها كل يوم. اضغط على كل واحد وقلها بعده.' },
 items: [
 { en: 'Hello. How are you?', ar: 'أهلاً. كيف حالك؟' },
 { en: 'I\'m fine, thank you.', ar: 'أنا بخير، شكراً.' },
 { en: 'What\'s your name?', ar: 'ما اسمك؟' },
 { en: 'My name\'s Kim.', ar: 'اسمي كيم.' },
 { en: 'How old are you?', ar: 'كم عمرك؟' },
 { en: 'I\'m nine.', ar: 'عمري تسع سنوات.' }
 ]
 },
 { id: 'friend', type: 'phrases', src: 'book',
 title: { en: 'This is my friend', ar: 'هذا صديقي' },
 lead: { en: 'Introduce a friend to somebody new. His for a boy, Her for a girl.', ar: 'قدّم صديقك لشخص جديد. His للولد وHer للبنت.' },
 items: [
 { en: 'This is my friend.', ar: 'هذا صديقي.' },
 { en: 'His name\'s James.', ar: 'اسمه جيمس.' },
 { en: 'Her name\'s Ann.', ar: 'اسمها آن.' },
 { en: 'He\'s nine.', ar: 'عمره تسع سنوات.' },
 { en: 'She\'s ten.', ar: 'عمرها عشر سنوات.' }
 ]
 },
 { id: 'days', type: 'phrases', src: 'book',
 title: { en: 'The days of the week', ar: 'أيام الأسبوع' },
 lead: { en: 'Seven days, in order. Say them with me, then say them alone.', ar: 'سبعة أيام بالترتيب. قلها معي، ثم قلها وحدك.' },
 items: [
 { en: 'Monday', ar: 'الاثنين' }, { en: 'Tuesday', ar: 'الثلاثاء' }, { en: 'Wednesday', ar: 'الأربعاء' },
 { en: 'Thursday', ar: 'الخميس' }, { en: 'Friday', ar: 'الجمعة' }, { en: 'Saturday', ar: 'السبت' },
 { en: 'Sunday', ar: 'الأحد' }
 ]
 },
 { id: 'toys', type: 'phrases', src: 'book',
 title: { en: 'My toys', ar: 'ألعابي' },
 lead: { en: 'Seven toys. Point at each picture and say the word.', ar: 'سبع ألعاب. أشر إلى كل صورة وقل الكلمة.' },
 items: [
 { en: 'ball', img: 'fu4s2-vocab-ball.png', ar: 'كرة' },
 { en: 'car', img: 'fu4s2-vocab-car.png', ar: 'سيارة' },
 { en: 'train', img: 'fu4s2-vocab-train.png', ar: 'قطار' },
 { en: 'doll', img: 'fu4s2-vocab-doll.png', ar: 'دمية' },
 { en: 'teddy', img: 'fu4s2-vocab-teddy.png', ar: 'دبدوب' },
 { en: 'puzzle', img: 'fu4s2-vocab-puzzle.png', ar: 'بازل' },
 { en: 'bike', img: 'fu4s2-vocab-bike.png', ar: 'دراجة' }
 ]
 },
 { id: 'colours', type: 'phrases', src: 'book',
 title: { en: 'The colours', ar: 'الألوان' },
 lead: { en: 'Six colours. Then count: how many things are there?', ar: 'ستة ألوان. ثم عُدّ: كم شيئاً هناك؟' },
 items: [
 { en: 'red', img: 'fu4s2-vocab-red.png', ar: 'أحمر' },
 { en: 'yellow', img: 'fu4s2-vocab-yellow.png', ar: 'أصفر' },
 { en: 'pink', img: 'fu4s2-vocab-pink.png', ar: 'زهري' },
 { en: 'purple', img: 'fu4s2-vocab-purple.png', ar: 'بنفسجي' },
 { en: 'orange', img: 'fu4s2-vocab-orange.png', ar: 'برتقالي' },
 { en: 'grey', img: 'fu4s2-vocab-grey.png', ar: 'رمادي' }
 ]
 },
 {
 "id": "wordsgame2",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: my toys, my colours, my days",
 "ar": "لعبة: ألعابي وألواني وأيامي"
 },
 "lead": {
 "en": "The words for toys, colours and the days of the week.",
 "ar": "كلمات الجلسة عن الألعاب والألوان وأيام الأسبوع، بتتلعب هنا."
 },
 "rules": {
 "en": "Choose the word, then check. One point for each right answer.",
 "ar": "اختار الكلمة، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "You can kick it and throw it. What is it?",
 "o": [
 "ball",
 "doll",
 "puzzle",
 "train"
 ],
 "a": 0,
 "why": {
 "en": "A ball is for kicking and throwing.",
 "ar": "الكورة للشوت والرمي."
 }
 },
 {
 "q": "It goes on tracks and says choo choo. What is it?",
 "o": [
 "car",
 "train",
 "bike",
 "teddy"
 ],
 "a": 1,
 "why": {
 "en": "A train goes on tracks.",
 "ar": "القطر بيمشي على قضبان."
 }
 },
 {
 "q": "You can hug it and it is soft. What is it?",
 "o": [
 "puzzle",
 "car",
 "teddy",
 "ball"
 ],
 "a": 2,
 "why": {
 "en": "A teddy is soft and you hug it.",
 "ar": "الدبدوب طري وبتعانقه."
 }
 },
 {
 "q": "You put the pieces together. What is it?",
 "o": [
 "doll",
 "train",
 "ball",
 "puzzle"
 ],
 "a": 3,
 "why": {
 "en": "A puzzle is the pieces you put together.",
 "ar": "البازل قطع بتجمعها."
 }
 },
 {
 "q": "Which colour is the colour of the sun?",
 "o": [
 "yellow",
 "red",
 "purple",
 "grey"
 ],
 "a": 0,
 "why": {
 "en": "The sun is yellow.",
 "ar": "الشمس صفراء."
 }
 },
 {
 "q": "Which colour do you get when you mix red and blue?",
 "o": [
 "pink",
 "purple",
 "yellow",
 "grey"
 ],
 "a": 1,
 "why": {
 "en": "Red and blue make purple.",
 "ar": "أحمر وأزرق بيعملوا بنفسجي."
 }
 },
 {
 "q": "Which day comes after Monday?",
 "o": [
 "Sunday",
 "Friday",
 "Tuesday",
 "Wednesday"
 ],
 "a": 2,
 "why": {
 "en": "Monday, Tuesday.",
 "ar": "الاثنين ثم الثلاثاء."
 }
 },
 {
 "q": "Which day comes before Sunday?",
 "o": [
 "Monday",
 "Thursday",
 "Tuesday",
 "Saturday"
 ],
 "a": 3,
 "why": {
 "en": "Saturday, Sunday.",
 "ar": "السبت ثم الأحد."
 }
 },
 {
 "q": "Kim says: I'm nine. How old is she?",
 "o": [
 "ten",
 "eleven",
 "nine"
 ],
 "a": 2,
 "why": {
 "en": "I'm nine means nine years old.",
 "ar": "I'm nine معناها عمرها تسع سنين."
 }
 }
 ]
 }
];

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
 g1: 'fu4s2-grammar-1.png', g2: 'fu4s2-grammar-2.png', g3: 'fu4s2-grammar-3.png', g4: 'fu4s2-grammar-4.png',
 g5: 'fu4s2-grammar-5.png', g6: 'fu4s2-grammar-6.png', g7: 'fu4s2-grammar-7.png', g8: 'fu4s2-grammar-8.png'
 };
 window.PRACTICE.picsAfter = { v6: 'fu4s2-vocab-yellow.png', v7: 'fu4s2-vocab-red.png' };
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
 sentences: 5, minWords: 25, needPhrases: 2,
 prompt: { en: 'Write five sentences: hello, your name, how old you are, and one friend with his or her name and age.', ar: 'اكتب خمس جمل: أهلاً، اسمك، كم عمرك، وصديق واحد باسمه وعمره.' },
 help: [
 { en: 'Start with Hello and your name.', ar: 'ابدأ بـ Hello واسمك.' },
 { en: 'Say how old you are with I\'m.', ar: 'قل عمرك باستخدام I\'m.' },
 { en: 'Introduce a friend with This is my friend and His or Her name\'s.', ar: 'قدّم صديقك بـ This is my friend وHis أو Her name\'s.' }
 ],
 starters: ['Hello. My name\'s …', 'I\'m … years old.', 'This is my friend.', 'His name\'s …', 'Her name\'s …'],
 phrases: ['My name\'s', 'I\'m nine', 'I\'m ten', 'This is my friend', 'His name\'s', 'Her name\'s', 'He\'s nine', 'She\'s ten', 'How are you?', 'I\'m fine'],
 model: [
 'Hello. My name\'s Ali.',
 'I\'m nine years old.',
 'This is my friend. His name\'s Omar.',
 'He\'s ten.',
 'We play with our cars every Friday.'
 ]
};

/* ---------- 4. SPEAKING: say it out loud ---------- */
window.SPEAKING = {
 minSeconds: 12, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'Say hello and give your name and your age.',
 use: ['Hello. My name\'s …', 'I\'m … years old.'],
 model: 'Hello. My name\'s Ali. I\'m nine years old.' },
 { id: 's2', q: 'Ask somebody their name and their age, then answer for yourself.',
 use: ['What\'s your name?', 'How old are you?', 'My name\'s …', 'I\'m …'],
 model: 'What\'s your name? How old are you? My name\'s Ali and I\'m nine.' },
 { id: 's3', q: 'Introduce a friend: his name or her name, and how old he or she is.',
 use: ['This is my friend.', 'His name\'s …', 'Her name\'s …', 'He\'s …', 'She\'s …'],
 model: 'This is my friend. Her name\'s Ann. She\'s ten.' },
 { id: 's4', q: 'Say four toys you have got and one colour.',
 use: ['I\'ve got a …', 'My … is …'],
 model: 'I\'ve got a ball, a car, a bike and a teddy. My bike is red.' }
 ],
 tips: [
 { en: 'Say the whole sentence, not one word.', ar: 'قل الجملة كاملة وليس كلمة واحدة.' },
 { en: 'His for a boy, Her for a girl.', ar: 'His للولد وHer للبنت.' },
 { en: 'Speak slowly. The words matter more than the speed.', ar: 'تحدث ببطء. الكلمات أهم من السرعة.' }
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
  "en": "A conversation written for this lesson. It is played by the device voice for now, one line at a time, and a recorded version can replace it with the same lines.",
  "ar": "محادثة كتبت لهذا الدرس. تُشغّل الآن بصوت الجهاز، سطراً سطراً، ويمكن استبدالها بتسجيل بنفس السطور."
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
    "slow": "fu4s2-l1-slow.wav",
    "who": "Yara",
    "text": "Hello! My name's Yara. What's your name?",
    "start": 0.35,
    "end": 3.91
   },
   {
    "id": "l2",
    "slow": "fu4s2-l2-slow.wav",
    "who": "Karim",
    "text": "Hi, Yara. I'm Karim.",
    "start": 4.26,
    "end": 6.98
   },
   {
    "id": "l3",
    "slow": "fu4s2-l3-slow.wav",
    "who": "Yara",
    "text": "How old are you, Karim?",
    "start": 7.33,
    "end": 9.13
   },
   {
    "id": "l4",
    "slow": "fu4s2-l4-slow.wav",
    "who": "Karim",
    "text": "I'm ten. And you?",
    "start": 9.48,
    "end": 11.24
   },
   {
    "id": "l5",
    "slow": "fu4s2-l5-slow.wav",
    "who": "Yara",
    "text": "I'm nine. This is my friend. Her name's Lina.",
    "start": 11.59,
    "end": 15.47
   },
   {
    "id": "l6",
    "slow": "fu4s2-l6-slow.wav",
    "who": "Karim",
    "text": "Hello, Lina. How are you?",
    "start": 15.82,
    "end": 18.26
   },
   {
    "id": "l7",
    "slow": "fu4s2-l7-slow.wav",
    "who": "Lina",
    "text": "I'm fine, thank you. Welcome to our class!",
    "start": 18.61,
    "end": 22.49
   },
   {
    "id": "l8",
    "slow": "fu4s2-l8-slow.wav",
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
};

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
   "id": "l1",
   "slow": "fu4s2-l1-slow.wav",
   "who": "Yara",
   "text": "Hello! My name's Yara. What's your name?",
   "start": 0.35,
   "end": 3.91
  },
  {
   "id": "l2",
   "slow": "fu4s2-l2-slow.wav",
   "who": "Karim",
   "text": "Hi, Yara. I'm Karim.",
   "start": 4.26,
   "end": 6.98
  },
  {
   "id": "l3",
   "slow": "fu4s2-l3-slow.wav",
   "who": "Yara",
   "text": "How old are you, Karim?",
   "start": 7.33,
   "end": 9.13
  },
  {
   "id": "l4",
   "slow": "fu4s2-l4-slow.wav",
   "who": "Karim",
   "text": "I'm ten. And you?",
   "start": 9.48,
   "end": 11.24
  },
  {
   "id": "l5",
   "slow": "fu4s2-l5-slow.wav",
   "who": "Yara",
   "text": "I'm nine. This is my friend. Her name's Lina.",
   "start": 11.59,
   "end": 15.47
  },
  {
   "id": "l6",
   "slow": "fu4s2-l6-slow.wav",
   "who": "Karim",
   "text": "Hello, Lina. How are you?",
   "start": 15.82,
   "end": 18.26
  },
  {
   "id": "l7",
   "slow": "fu4s2-l7-slow.wav",
   "who": "Lina",
   "text": "I'm fine, thank you. Welcome to our class!",
   "start": 18.61,
   "end": 22.49
  },
  {
   "id": "l8",
   "slow": "fu4s2-l8-slow.wav",
   "who": "Karim",
   "text": "Thank you! I've got a new bag. It's blue.",
   "start": 22.84,
   "end": 26.12
  }
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "Which word means \"undefined\"?",
   "o": [
    null,
    null,
    null,
    null
   ],
   "a": 0,
   "why": {
    "en": "undefined means undefined.",
    "ar": "undefined معناها undefined."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"undefined\"?",
   "o": [
    null,
    null,
    null,
    null
   ],
   "a": 0,
   "why": {
    "en": "undefined means undefined.",
    "ar": "undefined معناها undefined."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"undefined\"?",
   "o": [
    null,
    null,
    null,
    null
   ],
   "a": 0,
   "why": {
    "en": "undefined means undefined.",
    "ar": "undefined معناها undefined."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"undefined\"?",
   "o": [
    null,
    null,
    null,
    null
   ],
   "a": 0,
   "why": {
    "en": "undefined means undefined.",
    "ar": "undefined معناها undefined."
   }
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "The conversation you will hear in Session 3",
  "ar": "المحادثة اللي هتسمعها في الجلسة 3"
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
   "en": "2 people speak: Tarek, Hana.",
   "ar": "2 أشخاص بيتكلموا: Tarek، Hana."
  }
 },
 "dialogue": [
  {
   "who": "Tarek",
   "text": "Morning. Are you into running, or is the treadmill just a good place to think?",
   "ar": "صباح الخير. إنت بتحبي الجري ولا المشاية مجرد مكان حلو للتفكير؟",
   "audio": "l4s3-s01-slow.wav"
  },
  {
   "who": "Hana",
   "text": "Both, actually. I run three times a week, but I am not really into races.",
   "ar": "الاتنين في الحقيقة. بجري تلات مرات في الأسبوع، بس مش بحب السباقات أوي.",
   "audio": "l4s3-s02-slow.wav"
  },
  {
   "who": "Tarek",
   "text": "Me neither. I am more of a bike person. Do you live in this building?",
   "ar": "وأنا كمان لأ. أنا بحب العجلة أكتر. إنتي ساكنة في العمارة دي؟",
   "audio": "l4s3-s03-slow.wav"
  },
  {
   "who": "Hana",
   "text": "I do. Third floor. Are you good at anything else, or only bikes?",
   "ar": "أيوه. الدور التالت. إنت شاطر في حاجة تانية ولا العجل بس؟",
   "audio": "l4s3-s04-slow.wav"
  },
  {
   "who": "Tarek",
   "text": "I am good at fixing things, actually. Bikes, doors, phones. Anything with screws.",
   "ar": "أنا شاطر في التصليح في الحقيقة. عجل، أبواب، موبايلات. أي حاجة فيها مسامير.",
   "audio": "l4s3-s05-slow.wav"
  }
 ],
 "title": {
  "en": "Words to memorise before Session 3",
  "ar": "كلمات تحفظها قبل الجلسة 3"
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "videoQs": [],
 "videoNote": {
  "en": "The video for Session 3 is not available yet. The words and the conversation above are from that session.",
  "ar": "فيديو الجلسة 3 مش متاح لسه. الكلمات والمحادثة اللي فوق من الجلسة دي."
 }
};
