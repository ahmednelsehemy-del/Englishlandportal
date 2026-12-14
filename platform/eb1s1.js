/* EB1, Session 1. The content file for one session, fetched when a student opens it.
   One set of material serves both level names he asked for: the preparatory EB1 and the older-student
   Level 1. Both point at this file, so there is one place to correct and no second copy to drift.
   Arabic does more of the work than in Level 2: every instruction, every meaning and every
   pronunciation help is in Arabic first, because these students cannot read an English instruction yet.
   src: "deck" = taken from the EB1 session deck (the Unit 1 Lesson A slides and their own recordings)
        "auth" = written for this session, in the same shape */
window.SESSION_KEY = 'eb1s1';
window.SESSION_LEVEL = 1;
window.SESSION_N = 1;
window.COURSE = 'EB1';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep', 'story'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. STUDY ---------- */
window.STUDY = [
  { id: 'game', type: 'pics', src: 'deck',
    title: { en: 'Picture game: what is this?', ar: 'لعبة الصور: ما هذا؟' },
    lead: { en: 'Ten pictures from the deck. Say the English word before you read it. Then check under the picture.', ar: 'عشر صور من العرض. قُل الكلمة بالإنجليزية قبل أن تقرأها، ثم تحقق تحت الصورة.' },
    figs: [
      { img: 'eb1s1-game-car.jpg', cap: { en: 'a car', ar: 'سيارة' },
    words: [
      { en: 'a car', pron: 'كار', ar: 'سيارة', ok: true },
      { en: 'a bus', pron: 'باص', ar: 'أتوبيس' },
      { en: 'a bike', pron: 'بايك', ar: 'دراجة' },
      { en: 'a train', pron: 'ترين', ar: 'قطار' },
      { en: 'a plane', pron: 'بلين', ar: 'طائرة' }
    ]
    },
      { img: 'eb1s1-game-dog.jpg', cap: { en: 'a dog', ar: 'كلب' },
    words: [
      { en: 'a dog', pron: 'دوج', ar: 'كلب', ok: true },
      { en: 'a cat', pron: 'كات', ar: 'قطة' },
      { en: 'a bird', pron: 'بيرد', ar: 'عصفور' },
      { en: 'a cow', pron: 'كاو', ar: 'بقرة' },
      { en: 'a horse', pron: 'هورس', ar: 'حصان' }
    ]
    },
      { img: 'eb1s1-game-snake.jpg', cap: { en: 'a snake', ar: 'ثعبان' },
    words: [
      { en: 'a snake', pron: 'سنيك', ar: 'ثعبان', ok: true },
      { en: 'a fish', pron: 'فيش', ar: 'سمكة' },
      { en: 'a frog', pron: 'فروج', ar: 'ضفدع' },
      { en: 'a mouse', pron: 'ماوس', ar: 'فأر' },
      { en: 'a bird', pron: 'بيرد', ar: 'عصفور' }
    ]
    },
      { img: 'eb1s1-game-oldman.jpg', cap: { en: 'an old man', ar: 'رجل عجوز' },
    words: [
      { en: 'an old man', pron: 'أولد مان', ar: 'رجل عجوز', ok: true },
      { en: 'a boy', pron: 'بوي', ar: 'ولد' },
      { en: 'a girl', pron: 'جيرل', ar: 'بنت' },
      { en: 'a baby', pron: 'بيبي', ar: 'رضيع' },
      { en: 'a young man', pron: 'يونج مان', ar: 'شاب' }
    ]
    },
      { img: 'eb1s1-game-hospital.jpg', cap: { en: 'a hospital', ar: 'مستشفى' },
    words: [
      { en: 'a hospital', pron: 'هوسبيتل', ar: 'مستشفى', ok: true },
      { en: 'a school', pron: 'سكول', ar: 'مدرسة' },
      { en: 'a shop', pron: 'شوب', ar: 'دكان' },
      { en: 'a house', pron: 'هاوس', ar: 'بيت' },
      { en: 'a hotel', pron: 'هوتيل', ar: 'فندق' }
    ]
    },
      { img: 'eb1s1-game-food.jpg', cap: { en: 'pasta', ar: 'مكرونة' },
    words: [
      { en: 'pasta', pron: 'باستا', ar: 'مكرونة', ok: true },
      { en: 'bread', pron: 'بريد', ar: 'خبز' },
      { en: 'rice', pron: 'رايس', ar: 'أرز' },
      { en: 'milk', pron: 'ميلك', ar: 'لبن' },
      { en: 'an egg', pron: 'إج', ar: 'بيضة' }
    ]
    },
      { img: 'eb1s1-game-sheep.jpg', cap: { en: 'sheep', ar: 'خراف' },
    words: [
      { en: 'sheep', pron: 'شيب', ar: 'خراف', ok: true },
      { en: 'a goat', pron: 'جوت', ar: 'معزة' },
      { en: 'a horse', pron: 'هورس', ar: 'حصان' },
      { en: 'a duck', pron: 'داك', ar: 'بطة' },
      { en: 'a cow', pron: 'كاو', ar: 'بقرة' }
    ]
    },
      { img: 'eb1s1-game-children.jpg', cap: { en: 'children', ar: 'أطفال' },
    words: [
      { en: 'children', pron: 'تشيلدرن', ar: 'أطفال', ok: true },
      { en: 'a man', pron: 'مان', ar: 'رجل' },
      { en: 'women', pron: 'ويمن', ar: 'نساء' },
      { en: 'babies', pron: 'بيبيز', ar: 'رُضّع' },
      { en: 'teachers', pron: 'تيتشرز', ar: 'مدرسون' }
    ]
    },
      { img: 'eb1s1-game-player.jpg', cap: { en: 'a football player', ar: 'لاعب كرة قدم' },
    words: [
      { en: 'a football player', pron: 'فوتبول بلاير', ar: 'لاعب كرة قدم', ok: true },
      { en: 'a teacher', pron: 'تيتشر', ar: 'مدرس' },
      { en: 'a doctor', pron: 'دكتور', ar: 'طبيب' },
      { en: 'a driver', pron: 'درايفر', ar: 'سائق' },
      { en: 'a farmer', pron: 'فارمر', ar: 'فلاح' }
    ]
    },
      { img: 'eb1s1-game-man.jpg', cap: { en: 'a man', ar: 'رجل' },
    words: [
      { en: 'a man', pron: 'مان', ar: 'رجل', ok: true },
      { en: 'a woman', pron: 'وومان', ar: 'امرأة' },
      { en: 'a boy', pron: 'بوي', ar: 'ولد' },
      { en: 'a girl', pron: 'جيرل', ar: 'بنت' },
      { en: 'a baby', pron: 'بيبي', ar: 'رضيع' }
    ]
    },
    ] },

  { id: 'how', type: 'how', src: 'auth',
    title: { en: 'How this session works', ar: 'كيف تعمل هذه الجلسة' },
    facts: [
      { k: { en: 'Your level', ar: 'مستواك' }, v: { en: 'A1, the first step', ar: 'A1، أول خطوة' } },
      { k: { en: 'This session', ar: 'هذه الجلسة' }, v: { en: 'Hello and goodbye: your name, where you are from, and how to meet someone', ar: 'التحية والوداع: اسمك، ومن أين أنت، وكيف تقابل شخصاً جديداً' } },
      { k: { en: 'The words', ar: 'الكلمات' }, v: { en: 'Greetings, the numbers one to ten, and the verb to be', ar: 'التحيات، والأرقام من واحد إلى عشرة، وفعل to be' } },
      { k: { en: 'To finish', ar: 'لتنهي' }, v: { en: 'Do every part in order. Say every English sentence out loud.', ar: 'أنجز كل جزء بالترتيب. قُل كل جملة إنجليزية بصوت عالٍ.' } },
      { k: { en: 'The order', ar: 'الترتيب' }, v: { en: 'Lecture, grammar, words, listening, reading, writing, speaking, shadowing, preparation, then the story', ar: 'الشرح، ثم القواعد، ثم الكلمات، ثم الاستماع، ثم القراءة، ثم الكتابة، ثم التحدث، ثم التقليد، ثم التحضير، ثم القصة' } }
    ],
    rulesTitle: { en: 'Three things to remember', ar: 'ثلاثة أشياء تذكّرها' },
    rules: [
      { en: 'You do not need to understand every word. Understand the sentence.', ar: 'لست مضطراً لفهم كل كلمة. افهم الجملة.' },
      { en: 'Every answer shows the reason after you choose, in Arabic.', ar: 'كل إجابة تُظهر السبب بعد اختيارك، بالعربية.' },
      { en: 'Nothing here is timed. Take the time you need.', ar: 'لا شيء هنا محدد بوقت. خُذ وقتك.' }
    ] },

  { id: 'hello', type: 'phrases', src: 'deck',
    title: { en: 'Hello and goodbye', ar: 'التحية والوداع' },
    lead: { en: 'Say hello at the right time of day, and say goodbye the same way. Tap each line to hear it.', ar: 'قُل التحية في وقتها المناسب، وقُل الوداع بنفس الطريقة. المس كل سطر لتسمعه.' },
    items: [
      { en: 'Hello.', ar: 'مرحباً. (في أي وقت)' },
      { en: 'Hi.', ar: 'أهلاً. (بين الأصدقاء)' },
      { en: 'Good morning.', ar: 'صباح الخير. (قبل الظهر)' },
      { en: 'Good afternoon.', ar: 'مساء الخير. (بعد الظهر)' },
      { en: 'Good evening.', ar: 'مساء الخير. (بعد المغرب)' },
      { en: 'Goodbye.', ar: 'إلى اللقاء.' },
      { en: 'Bye. See you tomorrow.', ar: 'سلام. أراك غداً.' },
      { en: 'Good night.', ar: 'تصبح على خير. (قبل النوم)' }
    ] },

  { id: 'meet', type: 'phrases', src: 'deck',
    title: { en: 'Meeting someone new', ar: 'مقابلة شخص جديد' },
    lead: { en: 'Four short sentences. Say your name, then ask for the other person\'s name.', ar: 'أربع جمل قصيرة. قل اسمك، ثم اسأل عن اسم الشخص الآخر.' },
    items: [
      { en: 'I am Omar.', ar: 'أنا عمر.' },
      { en: 'My name is Sara.', ar: 'اسمي سارة.' },
      { en: 'What is your name?', ar: 'ما اسمك؟' },
      { en: 'Nice to meet you.', ar: 'تشرّفت بمعرفتك.' },
      { en: 'How are you?', ar: 'كيف حالك؟' },
      { en: 'I am fine, thank you.', ar: 'أنا بخير، شكراً.' }
    ] },

  { id: 'be', type: 'grammar', src: 'deck',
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

  { id: 'numbers', type: 'phrases', src: 'deck',
    title: { en: 'Numbers one to ten', ar: 'الأرقام من واحد إلى عشرة' },
    lead: { en: 'Say the number, then your age with it: I am eleven.', ar: 'قُل الرقم، ثم عمرك معه: I am eleven.' },
    items: [
      { en: 'one, two, three', ar: 'واحد، اثنان، ثلاثة' },
      { en: 'four, five, six', ar: 'أربعة، خمسة، ستة' },
      { en: 'seven, eight, nine, ten', ar: 'سبعة، ثمانية، تسعة، عشرة' },
      { en: 'I am eleven years old.', ar: 'عمري أحد عشر عاماً.' },
      { en: 'How old are you?', ar: 'كم عمرك؟' }
    ] },

  { id: 'class', type: 'phrases', src: 'auth',
    title: { en: 'In class, in English', ar: 'في الحصة، بالإنجليزية' },
    lead: { en: 'Five sentences that save you when you do not understand. Learn them by heart.', ar: 'خمس جمل تنقذك عندما لا تفهم. احفظها.' },
    items: [
      { en: 'I do not understand.', ar: 'أنا لا أفهم.' },
      { en: 'Can you repeat that, please?', ar: 'هل يمكنك إعادتها، من فضلك؟' },
      { en: 'How do you say this in English?', ar: 'كيف نقول هذا بالإنجليزية؟' },
      { en: 'Sorry, I am late.', ar: 'آسف، أنا متأخر.' },
      { en: 'Can I ask a question?', ar: 'هل يمكنني أن أسأل؟' }
    ] },

  { id: 'p2a', type: 'clip', src: 'deck',
    title: { en: 'Listen: the page 2 conversation', ar: 'استمع: محادثة صفحة 2' },
    lead: { en: 'The book\'s own recording of the page 2 conversation. Two pairs meet: Matt and Sarah, then Rob and Sandra.', ar: 'تسجيل الكتاب لمحادثة صفحة 2. زوجان يتقابلان: مات وسارة، ثم روب وساندرا.' },
    audio: 'eb1s1-listen.mp3',
    lines: [
      { en: 'Good morning, Sarah. How are you?', ar: 'صباح الخير يا سارة. كيف حالك؟' },
      { en: 'Good. How are you, Matt?', ar: 'بخير. وكيف حالك يا مات؟' },
      { en: 'I am fine, thanks.', ar: 'أنا بخير، شكراً.' },
      { en: 'Hello. I am Rob Jones.', ar: 'مرحباً. أنا روب جونز.' },
      { en: 'Hi, I am Sandra Davis.', ar: 'أهلاً، أنا ساندرا ديفيس.' },
      { en: 'Nice to meet you.', ar: 'تشرّفت بمعرفتك.' }
    ] },

  { id: 'p2pics', type: 'pics', src: 'deck',
    title: { en: 'The pictures of the page 2 conversation', ar: 'صور محادثة صفحة 2' },
    lead: { en: 'Look at the two pairs while you listen. Point at the person who is talking.', ar: 'انظر إلى الزوجين وأنت تستمع. أشِر إلى الشخص الذي يتكلم.' },
    figs: [
      { img: 'eb1s1-pic-p2a.png', cap: { en: 'Matt and Sarah say good morning.', ar: 'مات وسارة يقولان صباح الخير.' } },
      { img: 'eb1s1-pic-p2b.png', cap: { en: 'Rob and Sandra meet for the first time.', ar: 'روب وساندرا يتقابلان لأول مرة.' } }
    ] },

  { id: 'p3a', type: 'clip', src: 'deck',
    title: { en: 'Listen: hello or goodbye?', ar: 'استمع: تحية أم وداع؟' },
    lead: { en: 'From the book, page 3. Listen and decide: is each person saying hello, or saying goodbye?', ar: 'من الكتاب، صفحة 3. استمع وقرّر: هل يقول الشخص تحية أم وداعاً؟' },
    audio: 'eb1s1-listen2.mp3',
    lines: [
      { en: 'Good night.', ar: 'تصبح على خير. (وداع قبل النوم)' },
      { en: 'Good night.', ar: 'تصبح على خير. (الرد)' },
      { en: 'Have a good evening.', ar: 'أتمنى لك مساءً سعيداً. (وداع)' },
      { en: 'Thank you. You too.', ar: 'شكراً. وأنت أيضاً. (رد)' },
      { en: 'Bye. See you tomorrow.', ar: 'سلام. أراك غداً. (وداع)' },
      { en: 'Bye. See you.', ar: 'سلام. أراك. (وداع)' }
    ] },

  { id: 'p3b', type: 'clip', src: 'deck',
    title: { en: 'Listen: six short conversations', ar: 'استمع: ست محادثات قصيرة' },
    lead: { en: 'From the book, page 3. Each conversation has a first line and the right answer. Listen and check.', ar: 'من الكتاب، صفحة 3. كل محادثة فيها سطر أول وردّ صحيح. استمع وتحقق.' },
    audio: 'eb1s1-listen3.mp3',
    lines: [
      { en: 'Goodbye. — Have a nice evening. — Thank you. You too.', ar: 'إلى اللقاء. — أتمنى لك مساءً جميلاً. — شكراً. وأنت أيضاً.' },
      { en: 'Hey Oscar, how are you? — Good, thanks.', ar: 'أهلاً أوسكار، كيف حالك؟ — بخير، شكراً.' },
      { en: 'See you later. — Okay. Have a good day.', ar: 'أراك لاحقاً. — حسناً. أتمنى لك يوماً سعيداً.' },
      { en: 'Hello, I am Emma. — Nice to meet you.', ar: 'مرحباً، أنا إيما. — تشرّفت بمعرفتك.' },
      { en: 'Good morning. — Hi. How are you?', ar: 'صباح الخير. — أهلاً. كيف حالك؟' },
      { en: 'Good night. Have a good weekend. — Bye. See you next week.', ar: 'تصبح على خير. أتمنى لك عطلة سعيدة. — سلام. أراك الأسبوع القادم.' }
    ] },

  { id: 'p3pics', type: 'pics', src: 'deck',
    title: { en: 'The pictures of the page 3 conversations', ar: 'صور محادثات صفحة 3' },
    lead: { en: 'Three pictures from the book. Find the conversation each one shows.', ar: 'ثلاث صور من الكتاب. اعرف المحادثة التي تُظهرها كل صورة.' },
    figs: [
      { img: 'eb1s1-pic-p3a.png', cap: { en: 'Two people say goodbye in an office.', ar: 'شخصان يتبادلان الوداع في مكتب.' } },
      { img: 'eb1s1-pic-p3b.png', cap: { en: 'Two people meet and say hello.', ar: 'شخصان يتقابلان ويتبادلان التحية.' } },
      { img: 'eb1s1-pic-p3c.png', cap: { en: 'A short conversation at the door.', ar: 'محادثة قصيرة عند الباب.' } }
    ] },

  { id: 'intro10', type: 'phrases', src: 'deck',
    title: { en: 'Introduce yourself in ten sentences', ar: 'عرّف بنفسك في عشر جمل' },
    lead: { en: 'This is the task from the session file. Fill the blanks with your own information, say all ten sentences out loud, then write them in the writing part.', ar: 'هذا هو التدريب الموجود في ملف الجلسة. املأ الفراغات بمعلوماتك، قُل الجمل العشر بصوت عالٍ، ثم اكتبها في جزء الكتابة.' },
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

  { id: 'today', type: 'how', src: 'auth',
    title: { en: 'What you will do today', ar: 'ما ستفعله اليوم' },
    facts: [
      { k: { en: '1 and 2', ar: '1 و2' }, v: { en: 'Grammar and words: am, is, are, and the greetings', ar: 'القواعد والكلمات: am وis وare، والتحيات' } },
      { k: { en: '3', ar: '3' }, v: { en: 'Listening: two short conversations from the book\'s own recording', ar: 'الاستماع: محادثتان قصيرتان من تسجيل الكتاب نفسه' } },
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
      why: { en: 'My name is... gives the name.', ar: 'My name is... تعطي الاسم.' } },
    { id: 'v7', kind: 'mc', ctx: { en: 'The number', ar: 'الرقم' }, q: 'Which number is seven?', o: ['7', '9', '6', '4'], a: 0,
      why: { en: 'Seven is 7.', ar: 'seven تعني 7.' } },
    { id: 'v8', kind: 'mc', ctx: { en: 'Asking back', ar: 'السؤال بالمقابل' }, q: 'Someone says "How are you?" What do you answer?', o: ['I am fine, thank you.', 'My name is Ali.', 'Good night.', 'I am from Cairo.'], a: 0,
      why: { en: 'How are you asks about your state, so you answer I am fine.', ar: 'How are you تسأل عن الحال، فنجيب I am fine.' } }
  ],
  cues: {
    g2: 'خلي بالك: you تأخذ are دائماً، ولو كانت لشخص واحد.',
    g5: 'في السؤال، الفعل يسبق الفاعل: Are you...?'
  }
};

/* ---------- 3. LISTENING: the book's own recording, Unit 1 Lesson A ---------- */
window.LISTEN = {
  title: { en: 'Listening: at the school gate', ar: 'الاستماع: عند باب المدرسة' },
  sub: { en: 'A new conversation, then five questions.', ar: 'محادثة جديدة، ثم خمسة أسئلة.' },
  lead: { en: 'Two students meet at the school gate on the first day. It is not the conversation from the lecture: new people, new place, the same English.', ar: 'طالبان يتقابلان عند باب المدرسة في أول يوم. هذه ليست محادثة الشرح: أشخاص جدد ومكان جديد، ونفس الإنجليزية.' },
  src: { en: 'Written for this session, using the greetings and the verb to be from the lecture.', ar: 'مكتوبة لهذه الجلسة، وتستخدم التحيات وفعل to be من الشرح.' },
  pass: 0.6,
  people: { Nadia: { en: 'Nadia', ar: 'نادية' }, Peter: { en: 'Peter', ar: 'بيتر' } },
  points: [
    { head: { en: 'Before you listen', ar: 'قبل أن تستمع' },
      body: { en: 'Listen for three things: the greeting, the two names, and how old the new student is.', ar: 'استمع لثلاثة أشياء: التحية، والاسمين، وعمر الطالب الجديد.' },
      phrase: 'Good afternoon. Are you Peter?',
      careful: { label: { en: 'One line, slowly', ar: 'سطر واحد، ببطء' } },
      natural: { label: { en: 'The whole conversation', ar: 'المحادثة كلها' } },
      where: { en: 'Say each line out loud after you hear it.', ar: 'قُل كل سطر بصوت عالٍ بعد أن تسمعه.' } }
  ],
  dlg: {
    tts: true,
    audio: 'eb1s1-newtalk.mp3',
    note: { en: 'Play it twice before the questions.', ar: 'شغّلها مرتين قبل الأسئلة.' },
    lines: [
      { id: 'l1', who: 'Nadia', text: 'Good afternoon. Are you Peter?',
        ar: 'مساء الخير. هل أنت بيتر؟',
        tip: { en: 'The question rises: are you PEter? Keep good afternoon flat.', ar: 'السؤال يرتفع: are you PEter؟ وقل good afternoon بلا نبر.' } },
      { id: 'l2', who: 'Peter', text: 'Yes, I am. And you are …?',
        ar: 'نعم، أنا هو. وأنتِ …؟',
        tip: { en: 'Short yes, then leave the question open at the end.', ar: 'نعم قصيرة، ثم اترك السؤال مفتوحاً في النهاية.' } },
      { id: 'l3', who: 'Nadia', text: 'I am Nadia. Nice to meet you.',
        ar: 'أنا نادية. تشرّفت بمعرفتك.',
        tip: { en: 'Stress naDIA, then say nice to meet you as one block.', ar: 'شدّد على naDIA، ثم قل nice to meet you ككتلة واحدة.' } },
      { id: 'l4', who: 'Peter', text: 'Nice to meet you, Nadia. How are you?',
        ar: 'تشرّفت بمعرفتك يا نادية. كيف حالك؟',
        tip: { en: 'Say the name in the middle, then the question rises.', ar: 'قل الاسم في الوسط، ثم يرتفع السؤال.' } },
      { id: 'l5', who: 'Nadia', text: 'I am fine, thank you. Are you a new student?',
        ar: 'أنا بخير، شكراً. هل أنت طالب جديد؟',
        tip: { en: 'Two sentences: the first falls, the second rises.', ar: 'جملتان: الأولى تنزل والثانية ترتفع.' } },
      { id: 'l6', who: 'Peter', text: 'Yes, I am. I am twelve years old.',
        ar: 'نعم. عمري اثنا عشر عاماً.',
        tip: { en: 'Stress TWELVE, and say years old softly after it.', ar: 'شدّد على TWELVE، وقل years old بهدوء بعدها.' } },
      { id: 'l7', who: 'Nadia', text: 'Welcome to our school. See you tomorrow.',
        ar: 'أهلاً بك في مدرستنا. أراك غداً.',
        tip: { en: 'Warm and quick; the last two words fall like a goodbye.', ar: 'دافئة وسريعة، والكلمتان الأخيرتان تنزلان كالوداع.' } }
    ]
  },
  qs: [
    { id: 'q1', item: 'time', q: { en: 'What time of day is it?', ar: 'أي وقت من اليوم؟' },
      o: ['Afternoon', 'Morning', 'Evening', 'Night'], a: 0,
      why: { en: 'Nadia says "Good afternoon."', ar: 'نادية تقول "Good afternoon."' } },
    { id: 'q2', item: 'names', q: { en: 'What are the two names?', ar: 'ما الاسمان؟' },
      o: ['Nadia and Peter', 'Sarah and Matt', 'Rob and Sandra', 'Emma and Oscar'], a: 0,
      why: { en: 'The girl is Nadia and the new student is Peter.', ar: 'البنت نادية والطالب الجديد بيتر.' } },
    { id: 'q3', item: 'age', q: { en: 'How old is Peter?', ar: 'كم عمر بيتر؟' },
      o: ['Twelve', 'Eleven', 'Ten', 'Thirteen'], a: 0,
      why: { en: 'He says "I am twelve years old."', ar: 'يقول "I am twelve years old."' } },
    { id: 'q4', item: 'new', q: { en: 'Is Peter a new student?', ar: 'هل بيتر طالب جديد؟' },
      o: ['Yes, he is.', 'No, he is not.', 'He is a teacher.', 'The conversation does not say.'], a: 0,
      why: { en: 'Nadia asks and he answers "Yes, I am."', ar: 'تسأل نادية فيجيب "Yes, I am."' } },
    { id: 'q5', item: 'where', q: { en: 'Where are they talking?', ar: 'أين يتحدثان؟' },
      o: ['At the school gate', 'In a shop', 'At home', 'In a car'], a: 0,
      why: { en: 'The title and the situation: the first day, at the school gate.', ar: 'العنوان والموقف: أول يوم عند باب المدرسة.' } }
  ]
};

/* ---------- 4. READING: a short text in the book's shape ---------- */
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
  audio: 'eb1s1-newtalk.mp3',
  lines: [
    { id: 'l01', who: 'Nadia', text: 'Good afternoon.', ar: 'مساء الخير.',
      tip: { en: 'Flat and warm; the stress is on NOON.', ar: 'بلا نبر وبدفء، والنبر على NOON.' } },
    { id: 'l02', who: 'Nadia', text: 'Are you Peter?', ar: 'هل أنت بيتر؟',
      tip: { en: 'The voice rises at the end.', ar: 'الصوت يرتفع في النهاية.' } },
    { id: 'l03', who: 'Peter', text: 'Yes, I am.', ar: 'نعم، أنا هو.',
      tip: { en: 'Two short words, then stop. Do not add anything.', ar: 'كلمتان قصيرتان ثم توقف. لا تضف شيئاً.' } },
    { id: 'l04', who: 'Nadia', text: 'I am Nadia. Nice to meet you.', ar: 'أنا نادية. تشرّفت بمعرفتك.',
      tip: { en: 'Stress naDIA; the second sentence is one block.', ar: 'شدّد على naDIA، والجملة الثانية كتلة واحدة.' } },
    { id: 'l05', who: 'Peter', text: 'How are you?', ar: 'كيف حالك؟',
      tip: { en: 'Rise on you.', ar: 'ارفع صوتك على you.' } },
    { id: 'l06', who: 'Nadia', text: 'I am fine, thank you.', ar: 'أنا بخير، شكراً.',
      tip: { en: 'I am runs together as I\'m in fast speech.', ar: 'I am تندمج إلى I\'m في الكلام السريع.' } },
    { id: 'l07', who: 'Peter', text: 'I am twelve years old.', ar: 'عمري اثنا عشر عاماً.',
      tip: { en: 'Stress TWELVE; years old is soft after it.', ar: 'شدّد على TWELVE، وyears old هادئة بعدها.' } },
    { id: 'l08', who: 'Nadia', text: 'See you tomorrow.', ar: 'أراك غداً.',
      tip: { en: 'One block, falling at the end.', ar: 'كتلة واحدة تنزل في النهاية.' } }
  ],
  src: { en: 'The same new conversation you heard in Listening: Nadia and Peter at the school gate.', ar: 'نفس المحادثة الجديدة التي سمعتها في الاستماع: نادية وبيتر عند باب المدرسة.' }
};

/* ---------- 8. PREPARATION FOR SESSION 2 ---------- */
window.PREP = {
  next: 2,
  title: { en: 'Words to memorise before Session 2', ar: 'كلمات تحفظها قبل الجلسة 2' },
  lead: { en: 'Five words and one sentence. Say each one out loud three times.', ar: 'خمس كلمات وجملة واحدة. قُل كل واحدة بصوت عالٍ ثلاث مرات.' },
  vocab: [
    { en: 'Good afternoon.', ar: 'مساء الخير. (بعد الظهر)', pct: 100, ex: 'Good afternoon, Mrs Hana.', src: 'deck' },
    { en: 'Good evening.', ar: 'مساء الخير. (بعد المغرب)', pct: 100, ex: 'Good evening, sir.', src: 'deck' },
    { en: 'See you tomorrow.', ar: 'أراك غداً.', pct: 100, ex: 'Bye! See you tomorrow.', src: 'deck' },
    { en: 'Have a good evening.', ar: 'أتمنى لك مساءً سعيداً.', pct: 100, ex: 'Goodbye. Have a good evening.', src: 'deck' },
    { en: 'Nice to meet you.', ar: 'تشرّفت بمعرفتك.', pct: 100, ex: 'Nice to meet you, Sandra.', src: 'deck' }
  ],
  video: {
    file: 'eb1s1-presession.mp4',
    title: { en: 'Before Session 1: say who you are', ar: 'قبل الجلسة 1: قُل من أنت' },
    minutes: 3.5,
    covers: [
      { en: 'The greetings, and which one belongs to which time of day', ar: 'التحيات، وكل تحية لأي وقت في اليوم' },
      { en: 'am, is and are, and why "I from Egypt" is not English', ar: 'am وis وare، وليه I from Egypt مش إنجليزي صح' },
      { en: 'Five sentences that introduce you, said slowly and then together', ar: 'خمس جمل تعرّفك، تتقال بهدوء وبعدين مع بعض' }
    ]
  },
  videoQs: [
    { id: 'vq1', q: 'The video says: بالعربي بنقول أنا من مصر من غير فعل. How do you say it in English?', o: ['I am from Egypt.', 'I from Egypt.', 'Me from Egypt.', 'Am from Egypt.'], a: 0,
      why: { en: 'English needs the verb: I am from Egypt.', ar: 'الإنجليزي محتاج الفعل: I am from Egypt.' } },
    { id: 'vq2', q: 'Which one is correct for your age?', o: ['I am eleven.', 'I am eleven years.', 'I have eleven.', 'I eleven.'], a: 0,
      why: { en: 'The age comes without years: I am eleven.', ar: 'السن من غير years: I am eleven.' } },
    { id: 'vq3', q: 'When do you say Good morning?', o: ['In the morning.', 'After noon.', 'At night.', 'At any time.'], a: 0,
      why: { en: 'Good morning is for the morning only. After noon it is Good afternoon.', ar: 'Good morning للصبح بس، وبعد الضهر Good afternoon.' } },
    { id: 'vq4', q: 'How many sentences does the video ask you to say about yourself?', o: ['Five.', 'Three.', 'Seven.', 'Ten.'], a: 0,
      why: { en: 'Five sentences: hello, your name, your age, where you are from, and nice to meet you.', ar: 'خمس جمل: التحية، اسمك، سنك، منين، وNice to meet you.' } }
  ],
  errorNote: { en: 'The mistake we hear most: "I from Egypt", with no am. English needs the verb: I am from Egypt.', ar: 'الغلطة الأشهر: I from Egypt من غير am. الإنجليزي محتاج الفعل: I am from Egypt.' },
  quiz: [
    { id: 'pq1', q: 'Which one is correct?', o: ['I am from Egypt.', 'I from Egypt.', 'Me from Egypt.', 'Am from Egypt.'], a: 0,
      why: { en: 'English needs the verb: I am from Egypt.', ar: 'الإنجليزي محتاج الفعل: I am from Egypt.' } },
    { id: 'pq2', q: 'How old are you? — which answer is right?', o: ['I am eleven.', 'I am eleven years.', 'I have eleven.', 'I eleven.'], a: 0,
      why: { en: 'The age comes without years.', ar: 'السن من غير years.' } },
    { id: 'pq3', q: 'Someone says Nice to meet you. What do you answer?', o: ['Nice to meet you too.', 'Me too.', 'Thank you.', 'Yes, I am.'], a: 0,
      why: { en: 'The full answer is Nice to meet you too.', ar: 'الرد الكامل Nice to meet you too.' } }
  ],
  readingTitle: { en: 'Listen, then answer: at the school gate', ar: 'استمع ثم أجب: عند باب المدرسة' },
  marks: [],
  dialogue: [
    { who: 'Nadia and Peter', text: 'Good afternoon. Are you Peter? Yes, I am. And you are? I am Nadia. Nice to meet you. Nice to meet you, Nadia. How are you? I am fine, thank you. Are you a new student? Yes, I am. I am twelve years old. Welcome to our school. See you tomorrow.', audio: 'eb1s1-newtalk.mp3' }
  ],
  readQ: { q: 'How old is Peter?', o: ['Twelve', 'Eleven', 'Ten', 'Thirteen'], a: 0,
    why: { en: 'He says "I am twelve years old."', ar: 'يقول "I am twelve years old."' } },
  task: { en: 'Write your five sentences again from memory, then check them against your writing part.', ar: 'اكتب جملك الخمس من الذاكرة، ثم قارنها بما كتبته في جزء الكتابة.' }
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
