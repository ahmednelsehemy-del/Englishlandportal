/* Level 2, Session 4. The content file for one session, fetched when a student opens it.
   Loaded by the shell before the stage engine, so the engine always has exactly one session in front of it. */
window.SESSION_KEY = 'l2s4';
window.SESSION_LEVEL = 2;
window.SESSION_N = 4;
/* English Land, Level 2, Session 4. Content module.
   src: "deck" = from Level2 - Session4.pptx, "deck-t" = transcribed from a picture in the deck,
        "auth" = written for this session, not in the deck. */
window.COURSE = {
  student: { name: 'Omar' },
  cefr: ['A1', 'A2', 'B1', 'B2'],
  bands: [
    { band: 'A1', levels: [1, 2, 3, 4], now: 2 },
    { band: 'A2', levels: [5, 6, 7, 8] },
    { band: 'B1', levels: [9, 10, 11, 12], sixMonth: true },
    { band: 'B2', levels: [13, 14, 15, 16], goal: true }
  ],
  levelNow: 2,
  session: {
    n: 4,
    title: { en: 'Neighborhoods: nice places', ar: 'الأحياء: أماكن جميلة' },
    unit: { en: 'Unit 6, Lesson A: Nice places', ar: 'الوحدة 6، الدرس A: أماكن جميلة' }
  },
  sessions: [
    { n: 1, title: { en: 'Free time: going out', ar: 'وقت الفراغ: الخروج' }, src: 'deck' },
    { n: 2, title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' }, src: 'deck' },
    { n: 3, title: { en: 'After class: what people usually do', ar: 'بعد الحصة: ماذا يفعل الناس عادة' }, src: 'deck' },
    { n: 4, title: { en: 'Neighborhoods: nice places', ar: 'الأحياء: أماكن جميلة' }, src: 'deck' },
    { n: 5, title: { en: 'Session 5', ar: 'الجلسة 5' } },
    { n: 6, title: { en: 'Session 6', ar: 'الجلسة 6' } },
    { n: 7, title: { en: 'Session 7', ar: 'الجلسة 7' } }
  ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. STUDY (the lecture) ---------- */
window.STUDY = [
  { id: 'warm', type: 'class', src: 'deck',
    title: { en: 'Warm-up: let us play', ar: 'التحضير: لنلعب' },
    lead: { en: 'We start with a game in class. Then, in pairs: how do you like your neighborhood? Say one thing you like and one thing you would change.', ar: 'نبدأ بلعبة في الحصة. ثم في أزواج: كيف تحب حيّك؟ قل شيئاً واحداً تحبه وشيئاً تريد تغييره.' },
    ask: ['How do you like your neighborhood?', 'What do you like about it?', 'What would you change?'],
    tell: ['Tell the class one thing your partner likes about their neighborhood.'],
    linkLabel: { en: 'Open the game', ar: 'افتح اللعبة' } },

  { id: 'places', type: 'pics', src: 'deck',
    title: { en: 'Places in a city', ar: 'أماكن في المدينة' },
    lead: { en: 'What places can you see in the pictures? Do you have any of them in your city?', ar: 'ما الأماكن التي تراها في الصور؟ هل يوجد أي منها في مدينتك؟' },
    figs: [
      { img: 'img-s4-image6.jpg',
        cap: { en: 'Four places from the deck: a mall, a stadium, a museum and a park.', ar: 'أربعة أماكن من العرض: مول، استاد، متحف، وحديقة.' } }
    ],
    note: { en: 'Pictures from the deck, page 52.', ar: 'الصور من العرض، صفحة 52.' } },

  { id: 'parkview', type: 'pics', src: 'deck',
    title: { en: 'Look at Parkview', ar: 'انظر إلى باركفيو' },
    lead: { en: 'Look at the picture. Do you like Parkview? Why? In class you tell a partner about your own neighborhood.', ar: 'انظر إلى الصورة. هل تحب باركفيو؟ لماذا؟ في الحصة تحكي لزميلك عن حيّك أنت.' },
    figs: [
      { img: 'img-s4-image7.jpg',
        cap: { en: 'Parkview, the neighborhood three people talk about in the listening.', ar: 'باركفيو، الحيّ الذي يتحدث عنه ثلاثة أشخاص في الاستماع.' } }
    ],
    note: { en: 'Picture from the deck, page 54.', ar: 'الصورة من العرض، صفحة 54.' } },

  { id: 'planner', type: 'pics', src: 'deck',
    title: { en: 'A week in the planner', ar: 'أسبوع في المفكرة' },
    lead: { en: 'Read the weekly planner and the eight sentences. Are they true or false? The deck gives the answers F, T, F, F, F, T, T. In class you correct the false ones.', ar: 'اقرأ مفكرة الأسبوع والجمل الثماني. هل هي صحيحة أم خاطئة؟ إجابات العرض F ثم T ثم F ثم F ثم F ثم T ثم T. في الحصة تصحح الجمل الخاطئة.' },
    figs: [
      { img: 'img-s4-image4.jpg',
        cap: { en: 'The weekly planner and the true or false sentences, from the deck, page 53.', ar: 'مفكرة الأسبوع وجمل الصواب والخطأ، من العرض صفحة 53.' } }
    ] },

  { id: 'grammar', type: 'grammar', src: 'deck-t',
    title: { en: 'Grammar: there is, there are', ar: 'القواعد: هناك (there is / there are)' },
    lead: { en: 'One thing: there is, or there\'s. More than one: there are. Add a, some, a couple of, a lot of or no. Adjectives go before the noun: a small park, a beautiful pool.', ar: 'شيء واحد: there is أو there\'s. أكثر من واحد: there are. أضف a أو some أو a couple of أو a lot of أو no. الصفة تأتي قبل الاسم: a small park، a beautiful pool.' },
    rows: [
      { q: 'There\'s a park in my neighborhood.', a: 'One park. Singular with a.' },
      { q: 'There\'s an outdoor cafe.', a: 'One cafe. Use an before a vowel sound.' },
      { q: 'There\'s no mall.', a: 'Zero malls. No replaces a or an in the negative.' },
      { q: 'There are a lot of restaurants.', a: 'Many restaurants. Plural with a lot of.' },
      { q: 'There are some outdoor cafes.', a: 'A few, not many. Plural with some.' },
      { q: 'There are a couple of movie theaters.', a: 'Two or three. Plural with a couple of.' },
      { q: 'There are no clubs.', a: 'Zero clubs. No, not not any, after there are.' },
      { q: 'There is a small park.', a: 'The adjective small goes before the noun park.' }
    ],
    rules: [
      { en: 'Singular: there is, or the short form there\'s. Plural: there are.', ar: 'المفرد: there is أو there\'s. الجمع: there are.' },
      { en: 'Negative: there\'s no mall, there are no clubs. Do not say "there isn\'t a mall" in this exercise.', ar: 'النفي: there\'s no mall وthere are no clubs. لا تقل there isn\'t a mall في هذا التمرين.' },
      { en: 'The adjective comes before the noun: a small gym, an expensive restaurant, a big supermarket.', ar: 'الصفة قبل الاسم: a small gym، an expensive restaurant، a big supermarket.' }
    ],
    noteSrc: { en: 'Grammar recording from the deck, page 55. The explanations are written for this session.', ar: 'تسجيل القواعد من العرض صفحة 55، والشرح مكتوب لهذه الجلسة.' } },

  { id: 'match', type: 'pics', src: 'deck',
    title: { en: 'Match the two parts', ar: 'وصّل الجزأين' },
    lead: { en: 'Exercise A. Match the two parts of the sentences about Parkview. The deck gives the answers: 1 d, 2 c, 3 e, 4 b, 5 a.', ar: 'التمرين A. وصّل جزأي الجمل عن باركفيو. إجابات العرض: 1 d، 2 c، 3 e، 4 b، 5 a.' },
    figs: [
      { img: 'img-s4-image13.jpg',
        cap: { en: 'Exercise A from the deck, page 54: there\'s a, there\'s no, there are no, there are a couple of, there are a lot of.', ar: 'التمرين A من العرض صفحة 54: there\'s a، there\'s no، there are no، there are a couple of، there are a lot of.' } }
    ] },

  { id: 'class', type: 'class', src: 'deck',
    title: { en: 'In class: discuss with a partner', ar: 'في الحصة: ناقش مع زميلك' },
    lead: { en: 'You will do this in pairs in the live session. Read the questions now so you are ready.', ar: 'ستفعل هذا في أزواج في الحصة. اقرأ الأسئلة الآن لتكون مستعداً.' },
    ask: [
      'Do you like your neighborhood? What do you like about it?',
      'Have you met any of your neighbors? How did you meet?',
      'When someone moves into a neighborhood, should they introduce themselves to their new neighbors? Why or why not?',
      'Do you ever help your neighbors? Do they ever help you? How?',
      'Was there a greater "sense of community" between neighbors in the past? If so, what has changed?',
      'Have you ever had a problem neighbor? How were they annoying?',
      'If you listen outside at night, what sounds will you hear around your home?',
      'Does your neighborhood have all the facilities you need? What would you like to add?'
    ],
    tell: ['Tell the class about your partner\'s neighborhood.', 'Which answer from your partner surprised you?'] },

  {"id": "g1", "type": "game", "title": {"en": "Game: present simple", "ar": "لعبة: المضارع البسيط"}, "lead": {"en": "The deck's game, played here. The deck links to a Present Simple quiz game; this is that game's own questions, typed and checked on this card.", "ar": "لعبة العرض، بتتلعب هنا. العرض بيحط لينك لعبة Present Simple؛ دي أسئلة اللعبة نفسها، بتتكتب وبتتصحح على الكارت ده."}, "rules": {"en": "Type the missing words, then check. One point for each right answer, and you can play again.", "ar": "اكتب الكلمات الناقصة، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."}, "qs": [{"q": "He ______ (earn) a lot of money every month.", "a": "earns", "why": {"en": "he takes the -s: earns.", "ar": "he بتاخد s: earns."}}, {"q": "Janet always ______ (want) to be a singer.", "a": "wants", "why": {"en": "she takes the -s: wants.", "ar": "she بتاخد s: wants."}}, {"q": "She doesn't ______ (live) with her parents.", "a": "live", "why": {"en": "After doesn't the verb has no -s.", "ar": "بعد doesn't الفعل من غير s."}}, {"q": "Bees ______ (make) honey.", "a": "make", "why": {"en": "Bees is plural, so no -s.", "ar": "Bees جمع، فمفيش s."}}, {"q": "The Sun ______ (rise) in the East and ______ (set) in the West.", "a": "rises sets", "why": {"en": "The Sun is one thing, so rises and sets.", "ar": "الشمس واحدة، فـ rises و sets."}}, {"q": "My friend and I ______ (go) to the cinema very often.", "a": "go", "why": {"en": "Two people, so go with no -s.", "ar": "اتنين، فـ go من غير s."}}, {"q": "My mother ______ (not want) me to go out at night.", "a": "doesn't want", "why": {"en": "A negative with she takes doesn't and the verb has no -s.", "ar": "النفي مع she بـ doesn't والفعل من غير s."}}]},
  { id: 'home', type: 'home', src: 'deck',
    title: { en: 'Tasks at home', ar: 'مهام المنزل' },
    days: [
      { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
        { en: 'Grammar: every question in the grammar part again: there is and there are.', ar: 'قواعد: كل سؤال في جزء القواعد تاني: there is و there are.' },
        { en: 'Watch this video about there\'s and there are.', ar: 'شاهد هذا الفيديو عن there\'s وthere are.', link: 'https://www.youtube.com/watch?v=eho1gm_rekU', linkLabel: { en: 'Open the video', ar: 'افتح الفيديو' } }
      ] },
      { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
        { en: 'Shadowing: listen again and speak with the recording.', ar: 'التظليل الصوتي: اسمع مرة أخرى وتحدث مع التسجيل.' },
        { en: 'Write five sentences about your neighborhood with there is and there are.', ar: 'اكتب خمس جمل عن حيّك باستخدام there is وthere are.' }
      ] }
    ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
const fl = (id, ctx, q, acc, why, ar) => ({ id, kind: 'fill', ctx, q, acc, why, ar });
window.PRACTICE = {
  gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
  gBody: { en: "Grammar only: there is and there are, the quantifiers some, any, a lot of and a few, the articles, adjective order, and questions about a neighbourhood.", ar: "قواعد بس: there is و there are، وكلمات الكمية some و any و a lot of و a few، وأدوات التعريف، وترتيب الصفات، وأسئلة عن الحي." },
  vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
  vBody: { en: "Words only: the places in a neighbourhood, the mall, the stadium, the gallery, the park and the outdoor cafe.", ar: "كلمات بس: أماكن الحي، المول والاستاد والجاليري والحديقة والكافيه اللي برة." },
  pass: 0.7, draw: 15,
  grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
  vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
  bank: [
    mc('g1', 'Parkview', '___ a big supermarket in Parkview.', ['There\'s', 'There are', 'It has', 'They have'], 0,
      'One supermarket, so we use the singular: There\'s a big supermarket.', 'سوق واحد كبير، لذلك نستخدم المفرد: There\'s a big supermarket.'),
    mc('g2', 'Parkview', '___ two nice outdoor cafes.', ['There are', 'There\'s', 'There is', 'It is'], 0,
      'Two cafes is plural, so we use There are.', 'مقهيان اثنان جمع، فنستخدم There are.'),
    mc('g3', 'Negatives', 'There\'s ___ mall in Parkview.', ['no', 'not', 'any', 'none'], 0,
      'The negative form is there\'s no + noun.', 'صيغة النفي هي there\'s no + اسم.'),
    mc('g4', 'Negatives', 'There are ___ clubs in my neighborhood.', ['no', 'not', 'a', 'some'], 0,
      'Plural negative: there are no clubs.', 'النفي مع الجمع: there are no clubs.'),
    mc('g5', 'Quantifiers', 'There are ___ movie theaters. Maybe two or three.', ['a couple of', 'a lot of', 'no', 'a'], 0,
      'A couple of means two or three.', 'a couple of تعني اثنين أو ثلاثة.'),
    mc('g6', 'Quantifiers', 'There are ___ restaurants. Too many to count.', ['a lot of', 'a couple of', 'no', 'an'], 0,
      'A lot of means many.', 'a lot of تعني كثيراً.'),
    mc('g7', 'Articles', 'There\'s ___ outdoor cafe near the park.', ['an', 'a', 'some', 'any'], 0,
      'Outdoor starts with a vowel sound, so we use an.', 'outdoor تبدأ بصوت متحرك، فنستخدم an.'),
    mc('g8', 'Adjective order', 'There\'s a ___ in the park.', ['new swimming pool', 'swimming new pool', 'pool new swimming', 'pool swimming new'], 0,
      'The adjective goes before the noun: a new swimming pool.', 'الصفة قبل الاسم: a new swimming pool.'),
    mc('g9', 'Adjective order', 'There are some ___ stores.', ['expensive', 'expensively', 'expense', 'expensives'], 0,
      'The adjective expensive comes before the noun stores, and adjectives do not take -s.', 'الصفة expensive قبل الاسم stores، والصفة لا تأخذ s.'),
    mc('g10', 'There is or it is', 'Parkview is convenient. ___ a big supermarket.', ['There\'s', 'It\'s', 'There are', 'They are'], 0,
      'We are naming a thing that exists, so There\'s a big supermarket. It\'s would describe Parkview itself.', 'نذكر شيئاً موجوداً، فنقول There\'s a big supermarket، أما It\'s فتصف باركفيو نفسه.'),
    mc('g11', 'Questions', '___ a mall near your house?', ['Is there', 'There is', 'Are there', 'Has there'], 0,
      'In a question the verb comes first: Is there a mall?', 'في السؤال يأتي الفعل أولاً: Is there a mall?'),
    mc('g12', 'Questions', '___ any clubs in your neighborhood?', ['Are there', 'Is there', 'There are', 'Have there'], 0,
      'Clubs is plural, so the question is Are there any clubs?', 'clubs جمع، فالسؤال Are there any clubs?'),
    mc('v1', 'Places', 'You buy food and many other things here. It is big.', ['a supermarket', 'a stadium', 'a museum', 'a club'], 0,
      'A supermarket sells food and household things.', 'supermarket يبيع الطعام وأشياء المنزل.'),
    mc('v2', 'Places', 'A very big building for sports, with thousands of seats.', ['a stadium', 'a mall', 'a cafe', 'a pool'], 0,
      'A stadium is for sports and big crowds.', 'stadium مكان للرياضة والجماهير.'),
    mc('v3', 'Places', 'You look at art or history here.', ['a museum', 'a mall', 'a pool', 'a cafe'], 0,
      'A museum shows art, history or science.', 'museum يعرض الفن أو التاريخ أو العلوم.'),
    mc('v4', 'Places', 'A big building with many shops inside.', ['a mall', 'a park', 'a museum', 'a stadium'], 0,
      'A mall is a shopping centre with many stores.', 'mall مركز تسوق فيه متاجر كثيرة.'),
    mc('v5', 'Places', 'You can sit outside, drink coffee and talk.', ['an outdoor cafe', 'a swimming pool', 'a museum', 'a stadium'], 0,
      'An outdoor cafe is outside, with tables and coffee.', 'outdoor cafe في الخارج بطاولات وقهوة.'),
    mc('v6', 'Places', 'You watch a film here.', ['a movie theater', 'a mall', 'a park', 'a club'], 0,
      'A movie theater shows films.', 'movie theater يعرض الأفلام.'),
    mc('v7', 'Places', 'You swim here.', ['a swimming pool', 'a stadium', 'a museum', 'a mall'], 0,
      'A swimming pool is for swimming.', 'swimming pool مكان السباحة.'),
    mc('v8', 'Places', 'Green place with trees and grass, for walking.', ['a park', 'a mall', 'a stadium', 'a pool'], 0,
      'A park has trees, grass and paths.', 'park فيه أشجار وعشب وممرات.'),
    mc('v9', 'Vocabulary', 'Parkview is ___ : everything is near, and the metro is there.', ['convenient', 'boring', 'expensive', 'noisy'], 0,
      'Convenient means easy and near, with no trouble.', 'convenient تعني سهل وقريب بلا مشقة.'),
    mc('v10', 'Vocabulary', 'There is no place to go. It is ___.', ['boring', 'convenient', 'beautiful', 'cheap'], 0,
      'Boring means there is nothing interesting to do.', 'boring تعني لا يوجد ما هو ممتع.'),
    mc('v11', 'Vocabulary', 'A ___ is a person who lives near you.', ['neighbor', 'stranger', 'visitor', 'teacher'], 0,
      'A neighbor lives in the same area.', 'neighbor هو من يسكن في نفس المنطقة.'),
    mc('v12', 'Vocabulary', 'There is a lot of fast food. The restaurants are not ___.', ['expensive', 'cheap', 'small', 'quiet'], 0,
      'If there is a lot of cheap fast food, the restaurants are not expensive.', 'إذا كان هناك طعام سريع رخيص كثير، فالمطاعم ليست غالية.'),
    fl('v13', 'Vocabulary', 'A big building with many shops inside is a m___.', ['mall'], 'Mall: a shopping centre.', 'mall: مركز تسوق.'),
    fl('v14', 'Vocabulary', 'You swim here: a swimming p___.', ['pool'], 'Swimming pool.', 'swimming pool.'),
    fl('v15', 'Vocabulary', 'Parkview is c___ : the supermarket and the stores are near.', ['convenient'], 'Convenient: near and easy.', 'convenient: قريب وسهل.'),
    mc('g13', 'There is / there are', 'Which sentence is correct?', ['There are some nice stores.', 'There is some nice stores.', 'There are a nice stores.', 'There have some nice stores.'], 0,
      'Stores is plural: there are some nice stores.', 'stores جمع: there are some nice stores.'),
    mc('g14', 'Meaning', 'There are a couple of movie theaters. How many?', ['Two or three', 'Ten or more', 'None', 'One'], 0,
      'A couple of means two or three.', 'a couple of تعني اثنين أو ثلاثة.')
  ]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
  title: { en: 'Listening: Amy, Paul and Stacy', ar: 'الاستماع: إيمي وبول وستايسي' },
  lead: { en: 'Three people talk about the neighborhood called Parkview. Do they like it? Listen once for the five questions below, then listen again and read the conversation in your book.', ar: 'ثلاثة أشخاص يتحدثون عن حيّ اسمه باركفيو. هل يحبونه؟ اسمع مرة واحدة للأسئلة الخمسة أدناه، ثم اسمع مرة أخرى واقرأ المحادثة في كتابك.' },
  src: { en: 'The recording and the questions are from the deck, pages 54 and 55.', ar: 'التسجيل والأسئلة من العرض صفحتي 54 و55.' },
  people: { Amy: { en: 'Amy Johnson, 32, medical researcher', ar: 'إيمي جونسون، 32، باحثة طبية' }, Paul: { en: 'Paul Johnson, 33, stockbroker', ar: 'بول جونسون، 33، سمسار بورصة' }, Stacy: { en: 'Stacy King, 19, college student', ar: 'ستايسي كينج، 19، طالبة جامعية' } },
  points: [
    { id: 'p1',
      head: { en: 'Listen for who likes Parkview', ar: 'اسمع من يحب باركفيو' },
      body: { en: 'Three people answer the same question: how do you like your neighborhood? Two of them like Parkview and one does not. Listen for the words convenient, nice and boring.', ar: 'ثلاثة أشخاص يجيبون عن السؤال نفسه: كيف تحب حيّك؟ اثنان يحبان باركفيو وواحد لا. اسمع الكلمات convenient وnice وboring.' },
      phrase: 'It is convenient. It is nice. It is boring.',
      careful: { label: { en: 'Word by word', ar: 'كلمة كلمة' }, audio: 'au-s4-media1.mp3' },
      natural: { label: { en: 'Real speech', ar: 'كلام طبيعي' }, audio: 'au-s4-media1.mp3' },
      where: { en: 'Listen to the whole recording here, then read it in your book on page 54.', ar: 'اسمع التسجيل كله هنا، ثم اقرأه في كتابك صفحة 54.' } },
    { id: 'p2',
      head: { en: 'Listen for there is and there are', ar: 'اسمع there is وthere are' },
      body: { en: 'The second time, listen for what each person says about places: there is a big supermarket, there are two outdoor cafes, there is no mall, there are no fast food places.', ar: 'في المرة الثانية اسمع ما يقوله كل شخص عن الأماكن: there is a big supermarket، there are two outdoor cafes، there is no mall، there are no fast food places.' },
      phrase: 'There is no mall. We need a mall.',
      careful: { label: { en: 'Word by word', ar: 'كلمة كلمة' }, audio: 'au-s4-media1.mp3' },
      natural: { label: { en: 'Real speech', ar: 'كلام طبيعي' }, audio: 'au-s4-media1.mp3' },
      where: { en: 'The places they name are on the map in your book, page 54.', ar: 'الأماكن التي يذكرونها على الخريطة في كتابك صفحة 54.' } }
  ],
  dlg: {
    audio: 'au-s4-media1.mp3',
    note: { en: 'Three speakers: Amy Johnson, Paul Johnson and Stacy King. The recording is printed in your book, page 54.', ar: 'ثلاثة متحدثين: إيمي جونسون وبول جونسون وستايسي كينج. التسجيل مطبوع في كتابك صفحة 54.' },
    lines: [
      { id: 'l01', start: 0, end: 2.8, who: 'Amy', text: 'Well, Parkview is convenient.', tip: { en: 'Say "Well" softly, then start the sentence. It means Parkview is convenient.', ar: 'قل "Well" بهدوء ثم ابدأ الجملة. المعنى: باركفيو مريح.' } },
      { id: 'l02', start: 3.05, end: 6.89, who: 'Amy', text: 'There\'s a big supermarket and some nice stores.', tip: { en: 'There\'s is short for There is. Do not say two separate words.', ar: 'There\'s اختصار There is. لا تنطقها كلمتين منفصلتين.' } },
      { id: 'l03', start: 7.14, end: 9.54, who: 'Amy', text: 'But there\'s no mall.', tip: { en: 'Let your voice fall on no; it denies that a mall exists.', ar: 'انزل بنبرتك على no، فهي تنفي وجود المول.' } },
      { id: 'l04', start: 9.79, end: 11.43, who: 'Paul', text: 'Um, it\'s nice.', tip: { en: 'Say "Um" short. It is a natural hesitation in speech.', ar: 'قل "Um" قصيرة، فهي تردد طبيعي في الكلام.' } },
      { id: 'l05', start: 11.68, end: 17.28, who: 'Paul', text: 'There are two nice outdoor cafés and a couple of movie theaters.', tip: { en: 'There are with plurals, then keep outdoor cafés together.', ar: 'There are مع الجمع، ثم الصق outdoor cafés كوحدة واحدة.' } },
      { id: 'l06', start: 17.53, end: 20.65, who: 'Paul', text: 'There\'s a new swimming pool in the park.', tip: { en: 'Make swimming pool one word, with the stress on new.', ar: 'اجعل swimming pool كلمة واحدة، والنبرة على new.' } },
      { id: 'l07', start: 20.9, end: 24.42, who: 'Paul', text: 'We have a beautiful little park. Yeah, it\'s good.', tip: { en: 'Say beautiful little park at a natural speed, then Yeah with a smile.', ar: 'قل beautiful little park بسرعة طبيعية، ثم Yeah بابتسامة.' } },
      { id: 'l08', start: 24.67, end: 27.67, who: 'Stacy', text: 'Parkview is boring.', tip: { en: 'Let your voice fall on boring. It is the complaint.', ar: 'انزل بنبرتك على boring، فهي الشكوى.' } },
      { id: 'l09', start: 27.92, end: 30.56, who: 'Stacy', text: 'There\'s no place to go.', tip: { en: 'Keep no place to go as one block, with the stress on no.', ar: 'no place to go كتلة واحدة، والنبرة على no.' } },
      { id: 'l10', start: 30.81, end: 37.77, who: 'Stacy', text: 'There\'s no mall, no fast food places, just a lot of expensive restaurants.', tip: { en: 'Count the three things in one rhythm, and lift your voice a little on expensive.', ar: 'عدّ الأشياء الثلاثة بإيقاع واحد، وارفع صوتك قليلاً على expensive.' } }
    ]
  },
  qs: [
    { id: 'q1', item: 'people',
      q: { en: 'How many people speak about Parkview?', ar: 'كم شخصاً يتحدث عن باركفيو؟' },
      o: ['Three people', 'Two people', 'Four people'], a: 0,
      why: { en: 'Three: Amy Johnson, Paul Johnson and Stacy King.', ar: 'ثلاثة: إيمي جونسون وبول جونسون وستايسي كينج.' } },
    { id: 'q2', item: 'amy',
      q: { en: 'What does Amy like about Parkview?', ar: 'ما الذي تحبه إيمي في باركفيو؟' },
      o: ['It is convenient: a big supermarket and some nice stores', 'It has a big mall', 'It has a lot of fast food places'], a: 0,
      why: { en: 'She says Parkview is convenient. There is a big supermarket and some nice stores, but there is no mall.', ar: 'تقول إن باركفيو convenient، فيه سوق كبير ومتاجر جيدة، لكن لا يوجد مول.' } },
    { id: 'q3', item: 'paul',
      q: { en: 'What does Paul say about Parkview?', ar: 'ماذا يقول بول عن باركفيو؟' },
      o: ['There are two outdoor cafes and a couple of movie theaters', 'There is no swimming pool', 'The restaurants are expensive'], a: 0,
      why: { en: 'He says there are two nice outdoor cafes, a couple of movie theaters, and a new swimming pool in the park.', ar: 'يقول إن هناك مقهيين خارجيين وسينماتين أو ثلاث، ومسبحاً جديداً في الحديقة.' } },
    { id: 'q4', item: 'stacy',
      q: { en: 'Why does Stacy think Parkview is boring?', ar: 'لماذا ترى ستايسي أن باركفيو ممل؟' },
      o: ['There is no mall and no fast food places', 'There are no parks', 'There are no schools'], a: 0,
      why: { en: 'She says there is no mall, no fast food places, just a lot of expensive restaurants, and a small park.', ar: 'تقول لا يوجد مول ولا مطاعم سريعة، فقط مطاعم غالية كثيرة وحديقة صغيرة.' } },
    { id: 'q5', item: 'who',
      q: { en: 'Who likes Parkview?', ar: 'من يحب باركفيو؟' },
      o: ['Amy and Paul', 'Stacy only', 'All three of them'], a: 0,
      why: { en: 'Amy says it is convenient and Paul says it is nice. Stacy says it is boring.', ar: 'إيمي تقول إنه convenient وبول يقول إنه nice، أما ستايسي فتقول إنه boring.' } }
  ]
};

/* ---------- 4. READING (written for this session) ---------- */
window.READING = {
  pass: 0.6,
  title: { en: 'Two neighborhoods', ar: 'حيّان' },
  text: [
    'Huda lives in Old Town. There is a big market near her house, and there are a lot of small shops in the streets. There is a museum and a beautiful old mosque, but there is no mall and there are no fast food places. "I do not need them," she says. "There is a park for the children, and there are a couple of good cafes."',
    'Her brother Fady moved to New Town last year. There is a mall with eighty stores, there are three movie theaters and there is a big swimming pool. There are a lot of restaurants, but most of them are expensive. There is a stadium, and on Friday there are thousands of people in the streets.',
    'Fady likes New Town because it is convenient. Huda visited him once. "There is everything there," she says, "but there are no small shops, and I do not know my neighbors." In Old Town she knows everybody: the baker, the man in the market, the family next door.',
    'Now Fady is not sure. There is a lot to do in New Town, but there is no one to do it with. Last month he started saying hello to the man in the lift. "There is a small cafe near my building," he says. "I think I will go there on Sunday."'
  ],
  qs: [
    { id: 'r1', q: 'What is there near Huda\'s house in Old Town?', o: ['A big market and a lot of small shops', 'A mall with eighty stores', 'A stadium', 'Three movie theaters'], a: 0,
      why: { en: 'The first paragraph says there is a big market near her house and there are a lot of small shops.', ar: 'الفقرة الأولى تقول إن هناك سوقاً كبيراً قريباً من بيتها ومتاجر صغيرة كثيرة.' } },
    { id: 'r2', q: 'What is missing in Old Town?', o: ['A mall and fast food places', 'A park', 'A museum', 'Cafes'], a: 0,
      why: { en: 'There is no mall and there are no fast food places, and Huda says she does not need them.', ar: 'لا يوجد مول ولا مطاعم سريعة، وتقول هدى إنها لا تحتاجها.' } },
    { id: 'r3', q: 'What does Fady like about New Town?', o: ['It is convenient', 'It is quiet', 'It is old', 'It is cheap'], a: 0,
      why: { en: 'The text says Fady likes New Town because it is convenient.', ar: 'النص يقول إن فادي يحب نيو تاون لأنها convenient.' } },
    { id: 'r4', q: 'What does Huda not like about New Town?', o: ['There are no small shops and she does not know her neighbors', 'There are no restaurants', 'There is no swimming pool', 'There is no stadium'], a: 0,
      why: { en: 'She says there is everything there, but there are no small shops and she does not know her neighbors.', ar: 'تقول إن كل شيء موجود، لكن لا توجد متاجر صغيرة ولا تعرف جيرانها.' } },
    { id: 'r5', q: 'Why is Fady not sure about New Town now?', o: ['There is a lot to do, but there is no one to do it with', 'The restaurants are too cheap', 'There is too much noise', 'He wants to move back to Old Town'], a: 0,
      why: { en: 'The last paragraph says there is a lot to do in New Town, but there is no one to do it with.', ar: 'الفقرة الأخيرة تقول إن هناك الكثير لفعله لكن لا أحد ليفعله معه.' } },
    { id: 'r6', q: 'What does Fady plan to do on Sunday?', o: ['Go to a small cafe near his building', 'Visit Huda in Old Town', 'Move to another neighborhood', 'Go to the stadium'], a: 0,
      why: { en: 'He says there is a small cafe near his building and he will go there on Sunday.', ar: 'يقول إن هناك مقهى صغيراً قريباً من مبناه وسيذهب هناك الأحد.' } }
  ],
  personal: {
    q: { en: 'Think about your neighborhood. What is there? Write 3 or 4 sentences with there is and there are.', ar: 'فكّر في حيّك. ماذا يوجد فيه؟ اكتب 3 أو 4 جمل باستخدام there is وthere are.' },
    minWords: 25,
    model: 'In my neighborhood there is a big supermarket and there are a lot of small shops. There is a park near my house, but there is no mall. There are two cafes and a swimming pool. There are no clubs.'
  }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
  sentences: 8, minWords: 60, needPhrases: 3,
  prompt: { en: 'Write a paragraph of eight sentences about your neighborhood.', ar: 'اكتب فقرة من ثماني جمل عن حيّك.' },
  help: [
    { en: 'Say what there is and what there is not.', ar: 'قل ما يوجد وما لا يوجد.' },
    { en: 'Use at least three of: there\'s a, there\'s no, there are some, there are a couple of, there are a lot of, there are no.', ar: 'استخدم ثلاثة على الأقل من: there\'s a وthere\'s no وthere are some وthere are a couple of وthere are a lot of وthere are no.' },
    { en: 'Finish with one thing you would like to add to your neighborhood.', ar: 'اختم بشيء تريد إضافته إلى حيّك.' }
  ],
  starters: ['In my neighborhood there is …', 'There are a lot of …', 'There is no …', 'I like my neighborhood because …', 'I would like to add …', 'There is a big supermarket near my flat, and …'],
  phrases: ['there is a', 'there\'s a', 'there is no', 'there\'s no', 'there are some', 'there are a couple of', 'there are a lot of', 'there are no', 'a mall', 'a stadium', 'a museum', 'a park', 'a supermarket', 'an outdoor cafe', 'a movie theater', 'a swimming pool', 'neighbors'],
  model: [
    'My neighborhood is called Heliopolis.',
    'There is a big supermarket near my house and there are a lot of small shops.',
    'There is a park where children play after school.',
    'There are a couple of cafes in my street, and there are two nice restaurants.',
    'There is no mall in my neighborhood, so we go to the city centre.',
    'There are no clubs for young people.',
    'My neighbors are friendly, and there is a small mosque at the end of the street.',
    'I would like to add a swimming pool for the children.'
  ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
  minSeconds: 20, fastSeconds: 5,
  qs: [
    { id: 's1', q: 'Do you like your neighborhood? What do you like about it?',
      use: ['I like my neighborhood because …', 'There is a …', 'There are some …'] },
    { id: 's2', q: 'Have you met any of your neighbors? How did you meet?',
      use: ['I have met …', 'We met when …'] },
    { id: 's3', q: 'Do you ever help your neighbors? Do they ever help you? How?',
      use: ['I sometimes help …', 'They helped me when …'] },
    { id: 's4', q: 'If you listen outside at night, what sounds will you hear around your home?',
      use: ['At night I hear …', 'There are cars and …'] },
    { id: 's5', q: 'Does your neighborhood have all the facilities you need? What would you like to add?',
      use: ['There is no …', 'I would like to add …'] },
    { id: 's6', q: 'Have you ever had a problem neighbor? How were they annoying?',
      use: ['Once I had a neighbor who …', 'They were annoying because …'] }
  ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
  minTakes: 1,
  audio: 'au-s4-media1.mp3',
  lines: [
    { id: 's01', slow: 'l2s4-s01-slow.wav', start: 0, end: 2.8, who: 'Amy', text: 'Well, Parkview is convenient.',
      tip: { en: 'Say the whole sentence calmly. The voice falls at the end.', ar: 'قل الجملة كاملة بهدوء. النبرة تنزل في آخرها.' } },
    { id: 's02', slow: 'l2s4-s02-slow.wav', start: 3.05, end: 6.89, who: 'Amy', text: 'There\'s a big supermarket and some nice stores.',
      tip: { en: 'There\'s is one word. Do not split it.', ar: 'There\'s كلمة واحدة. لا تفصلها.' } },
    { id: 's03', slow: 'l2s4-s03-slow.wav', start: 7.14, end: 9.54, who: 'Amy', text: 'But there\'s no mall.',
      tip: { en: 'Make no short and clear.', ar: 'no قصيرة وواضحة.' } },
    { id: 's04', slow: 'l2s4-s04-slow.wav', start: 11.68, end: 15.13, who: 'Paul', text: 'There are two nice outdoor cafés.',
      tip: { en: 'There are with plurals, then outdoor cafés together.', ar: 'There are مع الجمع، ثم outdoor cafés معاً.' } },
    { id: 's05', slow: 'l2s4-s05-slow.wav', start: 17.53, end: 20.65, who: 'Paul', text: 'There\'s a new swimming pool in the park.',
      tip: { en: 'swimming pool is one word, with the stress on new.', ar: 'swimming pool كلمة واحدة، والنبرة على new.' } },
    { id: 's06', slow: 'l2s4-s06-slow.wav', start: 20.9, end: 23.46, who: 'Paul', text: 'We have a beautiful little park.',
      tip: { en: 'Say the three adjectives in one rhythm, without stopping.', ar: 'قل الصفات الثلاث بإيقاع واحد دون توقف.' } },
    { id: 's07', slow: 'l2s4-s07-slow.wav', start: 24.67, end: 30.56, who: 'Stacy', text: 'Parkview is boring. There\'s no place to go.', ar: 'باركفيو مملة. مفيش مكان تروحه.',
      tip: { en: 'Two sentences. A short pause between them, and fall on boring.', ar: 'جملتان. توقف قصير بينهما وانزل على boring.' } },
    { id: 's08', slow: 'l2s4-s08-slow.wav', start: 30.81, end: 37.77, who: 'Stacy', text: 'There\'s no mall, no fast food places, just a lot of expensive restaurants.',
      tip: { en: 'Keep the same rhythm, and lift a little on expensive.', ar: 'نفس الإيقاع، وارفع قليلاً على expensive.' } }
  ],
  src: { en: 'The recording is the same one you heard in Listening, from the book, page 54. A single line is spoken by the device voice because the recording has no pauses between speakers.', ar: 'التسجيل هو نفسه الذي سمعته في الاستماع، من الكتاب صفحة 54. السطر الواحد يُقرأ بصوت الجهاز لأن التسجيل لا يتخلله وقفات بين المتحدثين.' }
};

/* ---------- 8. PREPARATION FOR SESSION 5 ---------- */
window.PREP = {
  next: 5,
  vocab: [
    { en: 'There\'s a …', ar: 'يوجد …', pct: 100, ex: 'There\'s a big supermarket.', src: 'deck-t' },
    { en: 'There are some …', ar: 'يوجد بعض …', pct: 85, ex: 'There are some outdoor cafes.', src: 'deck-t' },
    { en: 'a couple of', ar: 'اثنان أو ثلاثة', pct: 70, ex: 'There are a couple of movie theaters.', src: 'deck-t' },
    { en: 'a lot of', ar: 'كثير من', pct: 55, ex: 'There are a lot of restaurants.', src: 'deck-t' },
    { en: 'There\'s no …', ar: 'لا يوجد …', pct: 40, ex: 'There\'s no mall.', src: 'deck-t' }
  ],
  errorNote: { en: 'One thing takes there\'s, more than one takes there are. Say "there\'s a park", not "there are a park", and "there are no clubs", not "there\'s no clubs".', ar: 'الشيء الواحد يأخذ there\'s، وأكثر من واحد يأخذ there are. قل there\'s a park وليس there are a park، وthere are no clubs وليس there\'s no clubs.' },
  quiz: [
    { id: 'q1', q: '___ two nice cafes in my street.', o: ['There are', 'There\'s', 'There is', 'It is'], a: 0,
      why: { en: 'Two cafes is plural, so there are.', ar: 'مقهيان جمع، فنقول there are.' } },
    { id: 'q2', q: 'There\'s ___ mall in Parkview.', o: ['no', 'not', 'any', 'none'], a: 0,
      why: { en: 'The negative is there\'s no + noun.', ar: 'النفي هو there\'s no + اسم.' } },
    { id: 'q3', q: 'There are a ___ of movie theaters.', o: ['couple', 'lot', 'some', 'much'], a: 0,
      why: { en: 'A couple of means two or three.', ar: 'a couple of تعني اثنين أو ثلاثة.' } },
    { id: 'q4', q: 'Which sentence is correct?', o: ['There is a new swimming pool.', 'There is a swimming new pool.', 'There are a new swimming pool.', 'There have a new swimming pool.'], a: 0,
      why: { en: 'Adjectives go before the noun, and one pool takes there is.', ar: 'الصفة قبل الاسم، والمسبح الواحد يأخذ there is.' } }
  ],
  pass: 0.75,
  readingTitle: { en: 'Listen again: Amy, Paul and Stacy', ar: 'اسمع مرة أخرى: إيمي وبول وستايسي' },
  dialogue: [
    { who: 'Amy, Paul and Stacy', text: 'Listen again to the recording from this session before the next class. Listen for there is and there are, and for the words convenient, nice and boring.', audio: 'au-s4-media1.mp3' }
  ],
  marks: ['convenient', 'boring', 'mall', 'park', 'supermarket'],
  readQ: { q: 'Which word tells you that Parkview has everything near it?', o: ['convenient', 'boring', 'expensive', 'quiet'], a: 0,
    why: { en: 'Amy says Parkview is convenient: the supermarket and the stores are near.', ar: 'تقول إيمي إن باركفيو convenient: السوق والمتاجر قريبة.' } },
  videoQs: [
    { id: 'v1', q: 'What time does the concert start?', o: ['At 7:45', 'At 5:30', 'At 10:00', 'At 4:15'], a: 0,
      why: { en: 'The video says: It starts at 7:45.', ar: 'الفيديو بيقول: It starts at 7:45.' } },
    { id: 'v2', q: 'How do you say 4:15 the other way?', o: ['a quarter after four', 'a quarter to four', 'four to fifteen', 'half past four'], a: 0,
      why: { en: 'Four-fifteen is also a quarter after four.', ar: 'four-fifteen هي نفسها a quarter after four.' } },
    { id: 'v3', q: 'Which one comes after a negative sentence?', o: ['Me neither', 'Me too', 'Me also', 'So do I'], a: 0,
      why: { en: 'After a negative sentence we say me neither.', ar: 'بعد الجملة المنفية بنقول me neither.' } },
    { id: 'v4', q: 'What is missing in "What time the concert starts?"', o: ['does', 'is', 'a subject', 'nothing'], a: 0,
      why: { en: 'The question needs does: What time does the concert start?', ar: 'السؤال محتاج does: What time does the concert start؟' } }
  ],
  video: {
    title: { en: 'Watch before Session 5: the time, and me too / me neither', ar: 'شاهد قبل الجلسة 5: الساعة، و me too و me neither' },
    file: 'final-prep-s4.mp4',
    minutes: 2.3,
    covers: [
      { en: 'The time two ways: four-fifteen and a quarter after four', ar: 'الساعة بطريقتين: four-fifteen و a quarter after four' },
      { en: 'What time does it start? and the answer with at', ar: 'What time does it start؟ والجواب بـ at' },
      { en: 'Me too after a positive sentence, me neither after a negative', ar: 'Me too بعد الجملة المثبتة، و me neither بعد المنفية' }
    ] }
};
