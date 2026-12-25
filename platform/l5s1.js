/* Level 5 Session 1 - Orientation and Getting to Know Each Other.
   The deck is two files: "Orientation session.pptx" (the welcome, the course,
   the level, the rules, where the material lives, the tasks at home) and
   "Getting to Know Each Other - A2 Conversation" (the speaking handout: the
   warm-up, twenty conversation questions in five sets, the useful language
   table, and find someone who).
   The session keeps everything the two files carry and changes three things:
   the tasks at home no longer point at a video or a web page, the material
   lives on the platform rather than in Drive, and the listening is this
   class's own first evening.
   The listening (83.25 s, four voices), the six slow clips and the preparation
   video for Session 2 (51.00 s, six cards, poster reads قبل الجلسة ٢) are in
   this folder, and every window below is measured from the recording: sixteen
   lines from 2.00 to 81.25, half a second between turns, and a full second
   where the class moves to a new question. The script they were recorded from
   is audio-scripts/l5s1.txt. The preparation words have no clips, so
   wordsAudio is off.
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'l5s1';
window.SESSION_N = 1;

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];

window.STUDY = [
  {
    id: 'aboutme',
    type: 'class',
    src: 'Orientation deck, About me',
    title: { en: 'About me', ar: 'عني أنا' },
    lead: {
      en: 'The deck opens with the class guessing things about their teacher. Guess first, then check.',
      ar: 'الديك بيفتح والفصل بيخمّن حاجات عن المدرس. خمّن الأول، وبعدين اتأكد.'
    },
    ask: [
      "What's the teacher's name?",
      'How old is he?',
      "What's his favourite colour?",
      "What's his favourite food?",
      "What's his favourite film?",
      'Where do you think he lives?'
    ],
    tell: [
      {
        en: 'His name is Ahmed, he is 31, his favourite colour is black, and he lives in Cairo. His favourite food is duck and stuffed vegetables, and his favourite film is X-large.',
        ar: 'اسمه أحمد، عنده ٣١ سنة، لونه المفضل أسود، وساكن في القاهرة. أكله المفضل بط ومحشي، وفيلمه المفضل X-large.'
      },
      {
        en: 'Now turn the questions round: your partner asks you the same six, and you answer with your own facts. Nobody is right or wrong here; the point is to speak on the first evening.',
        ar: 'دلوقتي اعكس الأسئلة: زميلك يسألك نفس الستة، وتجاوب بحقايقك انت. مفيش صح وغلط هنا؛ المقصود إنك تتكلم أول يوم.'
      }
    ]
  },
  {
    id: 'partner',
    type: 'class',
    src: 'Orientation deck, Ask your partner',
    title: { en: 'Ask your partner, then tell the class', ar: 'اسأل زميلك، وبعدين قول للفصل' },
    lead: {
      en: 'Eight questions, in pairs, then one of you tells the class about the other. Notice how the questions change when you talk about somebody else.',
      ar: 'تمانية أسئلة، في أزواج، وبعدين واحد فيكم يقول للفصل عن التاني. خد بالك الأسئلة بتتغير إزاي لما تتكلم عن حد تاني.'
    },
    ask: [
      "What's your name?",
      'What do you do for a living?',
      'How old are you?',
      "What's your favourite food?",
      "What's your favourite colour?",
      "What's your favourite film?",
      'Where are you from?',
      'Where do you live?'
    ],
    tell: [
      {
        en: 'When you tell the class, you and your become he or she and his or her: What is his name? What does she do? Where does he live?',
        ar: 'لما تقول للفصل، you و your بيبقوا he أو she و his أو her: What is his name? What does she do? Where does he live?'
      },
      {
        en: 'Use the person\'s name first, then the pronoun: This is Mona. She is a nurse, and she lives in Tanta.',
        ar: 'قول اسم الشخص الأول، وبعدين الضمير: دي منى. هي ممرضة، وساكنة في طنطا.'
      }
    ]
  },
  {
    id: 'course',
    type: 'class',
    src: 'Orientation deck, About the course and About the level',
    title: { en: 'The course and this level', ar: 'الكورس والمستوى ده' },
    lead: {
      en: 'The deck\'s own numbers: how long the course runs, where it ends, and what this level asks of you.',
      ar: 'أرقام الديك نفسها: الكورس بياخد قد إيه، وبينتهي فين، والمستوى ده بيطلب منك إيه.'
    },
    ask: [
      'How long should this course last?',
      "What's the ultimate goal of the course?",
      'What is our level according to CEFR?',
      "What's our goal for the next four months?",
      'How many sessions should we have for one level?',
      'How many sessions should you attend to take the level test?'
    ],
    tell: [
      {
        en: 'About seven months, from A2 to C1. This level is A2, and the goal for the next four months is B2.',
        ar: 'حوالي سبع شهور، من A2 لـ C1. المستوى ده A2، والهدف في الأربع شهور الجاية B2.'
      },
      {
        en: 'Seven sessions and an exam session in a level, and you attend five sessions to sit the level test. The tasks of each session are part of the session, not extra work.',
        ar: 'سبع جلسات وجلسة امتحان في المستوى، وبتحضر خمس جلسات عشان تدخل امتحان المستوى. مهام كل جلسة جزء من الجلسة، مش شغل زيادة.'
      }
    ]
  },
  {
    id: 'rules',
    type: 'class',
    src: 'Orientation deck, About the rules',
    title: { en: 'The rules of this room', ar: 'قواعد الأوضة دي' },
    lead: {
      en: 'Six rules, and the deck\'s own words for each one.',
      ar: 'ست قواعد، وبنفس كلام الديك.'
    },
    ask: [
      'We cannot be late for more than fifteen minutes.',
      'We speak only English in the class.',
      'We do the tasks by the deadline.',
      'We respect each other.',
      'We try to say everything in English, even in the break and on WhatsApp.',
      'We turn the camera on in the session.'
    ],
    tell: [
      {
        en: 'The last rule is the one that decides whether this works: English in the room, in the break, and in the group. When you do not have the word, use the sentence from the useful language table further down this page.',
        ar: 'القاعدة الأخيرة هي اللي بتحدد إذا كان ده هينفع: إنجليزي في الأوضة، وفي البريكة، وفي الجروب. لما متلاقيش الكلمة، استخدم الجملة اللي في جدول اللغة المفيدة تحت في الصفحة دي.'
      }
    ]
  }
  ,{
    id: 'where',
    type: 'class',
    src: 'Orientation deck, How to find your materials',
    title: { en: 'Where your material lives', ar: 'المواد بتاعتك فين' },
    lead: {
      en: 'The deck says: go to the website, open your account, and the material is there. That is this page. Nothing in this course is opened from a Drive folder or a link any more.',
      ar: 'الديك بيقول: افتح الموقع، افتح حسابك، والمواد هناك. دي الصفحة دي. مفيش حاجة في الكورس ده بتتفتح من فولدر درايف أو لينك تاني.'
    },
    ask: [
      'Which stage of this session are you in now?',
      'What comes after the lecture?',
      'Where do you listen to the recording?',
      'Where do you write your paragraph?',
      'What has to be done before the next stage opens?'
    ],
    tell: [
      {
        en: 'Every session has ten stages: lecture, grammar, vocabulary, listening, reading, writing, speaking, shadowing, retrieval and preparation. A stage opens when the one before it is done, so nothing is skipped by accident.',
        ar: 'كل جلسة فيها عشر مراحل: المحاضرة، القواعد، الكلمات، الاستماع، القراءة، الكتابة، التحدث، التظليل، الاسترجاع، والتحضير. المرحلة بتفتح لما اللي قبلها يخلص، فمفيش حاجة بتتخطى بالغلط.'
      },
      {
        en: 'Your teacher sees which stages you finished and how you answered. That is the tracker, and it is how the class moves at the same speed.',
        ar: 'مدرسك شايف أنهي مراحل خلصتها وجاوبت إزاي. ده التراكر، وبيه الفصل بيمشي بنفس السرعة.'
      }
    ]
  },
  {
    id: 'language',
    type: 'grammar',
    src: 'Getting to Know Each Other, Useful language',
    title: { en: 'Useful language for the first evening', ar: 'لغة مفيدة لأول ليلة' },
    lead: {
      en: 'The handout\'s own table. These six groups are what keeps a conversation alive when your English runs out.',
      ar: 'جدول المذكرة نفسه. الست مجموعات دول هما اللي بيخلوا الكلام ماشي لما إنجليزيك يخلص.'
    },
    rows: [
      { q: 'Answer yes or no', a: 'Yes, I do. / No, I don\'t. / Yes, I have. / No, I haven\'t.' },
      { q: 'Say what you like', a: 'I really like... / I love... / I\'m into...' },
      { q: 'Say what you don\'t like', a: 'I don\'t like... / I don\'t really like... / I hate...' },
      { q: 'Say how often', a: 'always / usually / sometimes / never' },
      { q: 'Ask back', a: 'And you? / What about you? / How about you?' },
      { q: 'Show interest', a: 'Really? / That\'s nice! / Me too! / Cool!' },
      { q: 'Ask for help', a: 'Sorry, can you repeat that? / What does ... mean? / Can you speak more slowly, please?' }
    ],
    rules: [
      {
        en: 'A short answer repeats the verb of the question: Do you have a pet? Yes, I do. Have you been to Alexandria? Yes, I have.',
        ar: 'الإجابة القصيرة بتعيد فعل السؤال: Do you have a pet? Yes, I do. Have you been to Alexandria? Yes, I have.'
      },
      {
        en: 'Always ask back once: And you? A conversation where only one person answers is an interview, not a conversation.',
        ar: 'اسأل back مرة كل مرة: And you? الكلام اللي واحد بس بيجاوب فيه مش كلام، ده تحقيق.'
      },
      {
        en: 'When you do not understand, say so in English instead of in Arabic: Sorry, can you repeat that? That is the sentence this class uses most.',
        ar: 'لما متفهمش، قولها بالإنجليزي مش بالعربي: Sorry, can you repeat that? دي أكتر جملة هتتقال في الفصل ده.'
      }
    ]
  },
  {
    id: 'find',
    type: 'class',
    src: 'Getting to Know Each Other, Find someone who',
    title: { en: 'Find someone who', ar: 'لاقي حد بيعمل كده' },
    lead: {
      en: 'The handout\'s last part. Turn each line into a question, walk round the room, and write a name only when somebody says yes.',
      ar: 'آخر جزء في المذكرة. حوّل كل سطر لسؤال، لف في الأوضة، واكتب اسم بس لما حد يقول أيوه.'
    },
    ask: [
      'has a brother',
      'lives near the school',
      'can cook',
      'likes football',
      'has a pet',
      'gets up before seven o\'clock',
      'has been to another country',
      'drinks tea every day',
      'plays a musical instrument',
      'has a birthday this month'
    ],
    tell: [
      {
        en: 'Do you have a brother? Yes, I do. Then ask one more question: what is his name? Write both the name and the extra answer.',
        ar: 'Do you have a brother? أيوه. بعدها اسأل سؤال كمان: اسمه إيه؟ اكتب الاسم والإجابة الزيادة.'
      },
      {
        en: 'At the end, tell the class two interesting things you learned: Ahmed can cook, and he makes very good koshari.',
        ar: 'في الآخر قول للفصل حاجتين لطيفين عرفتهم: أحمد بيعرف يطبخ، وبيعمل كشري حلو جدًا.'
      }
    ]
  },
  {
    id: 'home',
    type: 'home',
    src: 'Orientation deck, Tasks at home',
    title: { en: 'Tasks at home', ar: 'مهام البيت' },
    days: [
      {
        d: { en: 'Day 1', ar: 'اليوم الأول' },
        t: [
          { en: 'Write the six sentences about yourself from the writing stage, and read them aloud twice.', ar: 'اكتب الست جمل عن نفسك من مرحلة الكتابة، واقرأهم بصوت عالي مرتين.' },
          { en: 'Shadow three lines of the recording: once with the text, once without.', ar: 'ظلل تلات جمل من التسجيل: مرة بالنص ومرة من غيره.' }
        ]
      },
      {
        d: { en: 'Day 2', ar: 'اليوم التاني' },
        t: [
          { en: 'Do the preparation stage for Session 2: the words for childhood, then the quiz.', ar: 'اعمل مرحلة التحضير للجلسة ٢: كلمات الطفولة، وبعدها الكويز.' },
          { en: 'Answer the five conversation questions in the speaking stage out loud, one minute each.', ar: 'جاوب الخمس أسئلة في مرحلة التحدث بصوت عالي، دقيقة لكل واحد.' }
        ]
      }
    ]
  }
];

window.PRACTICE = {
  pass: 0.7,
  draw: 15,
  gIntro: { en: 'Questions, and the short answers that go with them', ar: 'الأسئلة، والإجابات القصيرة اللي بتمشي معاها' },
  gBody: {
    en: 'A question in the present simple starts with do or does, and the verb after them stays in its base form: Do you work? Does she work? A question with be puts be first: Are you a student? Where are you from? The short answer repeats the first word of the question: Yes, I do. No, she doesn\'t. Yes, I am.',
    ar: 'السؤال في المضارع البسيط بيبدأ بـ do أو does، والفعل بعدهم بيفضل في شكله الأساسي: Do you work? Does she work? والسؤال بـ be بيحط be الأول: Are you a student? Where are you from? والإجابة القصيرة بتعيد أول كلمة في السؤال: Yes, I do. No, she doesn\'t. Yes, I am.'
  },
  vIntro: { en: 'The words of the first evening', ar: 'كلمات أول ليلة' },
  vBody: {
    en: 'Twelve words the class used tonight: where you live, what you do, what you like, and the three sentences you need when you do not understand.',
    ar: 'اتناشر كلمة الفصل استخدمها الليلة: ساكن فين، بتعمل إيه، بتحب إيه، والتلات جمل اللي تحتاجهم لما متفهمش.'
  },
  bank: [
    {
      id: 'g1', kind: 'mc', ctx: 'Present simple question with you',
      q: '___ you have any brothers or sisters?',
      o: ['Do', 'Are', 'Does', 'Have'], a: 0,
      why: 'A present simple question with you takes do plus the base verb.',
      ar: 'سؤال المضارع البسيط مع you بياخد do والفعل الأساسي.',
      w: ['', 'Are asks about a description with be, not about having.', 'Does is for he, she and it, never for you.', 'Have would ask about an experience, and it needs a past participle after it.']
    },
    {
      id: 'g2', kind: 'mc', ctx: 'Third person question',
      q: '___ your sister work in the hospital?',
      o: ['Does', 'Do', 'Is', 'Has'], a: 0,
      why: 'Your sister is she, so the question takes does and the verb stays as work.',
      ar: 'أختك يعني she، فالسؤال بياخد does والفعل بيفضل work.',
      w: ['', 'Do goes with I, you, we and they.', 'Is would need an -ing verb or an adjective after it.', 'Has asks about possession, not about where somebody works.']
    },
    {
      id: 'g3', kind: 'mc', ctx: 'Be from',
      q: 'Where ___ you from?',
      o: ['are', 'do', 'does', 'is'], a: 0,
      why: 'Be from asks about somebody\'s town or country, and you takes are.',
      ar: 'Be from بيسأل عن بلدك أو مدينتك، و you بتاخد are.',
      w: ['', 'From needs the verb be; do from is not English.', 'Does is for he, she and it.', 'Is goes with he, she and it, not with you.']
    },
    {
      id: 'g4', kind: 'mc', ctx: 'Wh-question in the present simple',
      q: 'What time ___ you get up in the morning?',
      o: ['do', 'are', 'does', 'have'], a: 0,
      why: 'Get up is present simple, so a wh-question with you takes do.',
      ar: 'Get up مضارع بسيط، فسؤال wh مع you بياخد do.',
      w: ['', 'Are would need an -ing form: What time are you getting up?', 'Does goes with he, she and it.', 'Have would ask about possession.']
    },
    {
      id: 'g5', kind: 'mc', ctx: 'How do you come to class?',
      q: 'How ___ you come to class?',
      o: ['do', 'are', 'does', 'is'], a: 0,
      why: 'Come is a present simple verb, so the question takes do.',
      ar: 'Come فعل مضارع بسيط، فالسؤال بياخد do.',
      w: ['', 'Are come is not English: be cannot stand before a base verb.', 'Does goes with he, she and it.', 'Is come is not English for the same reason.']
    },
    {
      id: 'g6', kind: 'mc', ctx: 'Be in a question with a noun',
      q: '___ you a student, or do you work?',
      o: ['Are', 'Do', 'Does', 'Is'], a: 0,
      why: 'The question describes you with a noun, so it uses be: Are you a student?',
      ar: 'السؤال بيوصفك باسم، فبيستخدم be: Are you a student?',
      w: ['', 'Do you a student has no verb: do needs an action verb after it.', 'Does goes with he, she and it.', 'Is goes with he, she and it.']
    },
    {
      id: 'g7', kind: 'mc', ctx: 'Present continuous question',
      q: 'Why ___ you learning English?',
      o: ['are', 'do', 'is', 'have'], a: 0,
      why: 'Learning is an -ing form, so the question is present continuous with be.',
      ar: 'Learning شكل -ing، فالسؤال مضارع مستمر بـ be.',
      w: ['', 'Do you learning mixes do with an -ing form.', 'Is goes with he, she and it.', 'Have you learning is not a question form in English.']
    },
    {
      id: 'g8', kind: 'mc', ctx: 'Short answer with do',
      q: '"Do you have a pet?" "Yes, ___ ."',
      o: ['I do', 'I have', 'I am', 'I does'], a: 0,
      why: 'A short answer repeats the word the question started with: do.',
      ar: 'الإجابة القصيرة بتعيد الكلمة اللي السؤال بدأ بيها: do.',
      w: ['', 'I have repeats the main verb, but the short answer repeats do.', 'I am answers a question that used be.', 'I does is not a correct form: does goes with he, she and it.']
    },
    {
      id: 'g9', kind: 'mc', ctx: 'Short answer with does',
      q: '"Does he play football?" "No, ___ ."',
      o: ['he doesn\'t', 'he don\'t', 'he isn\'t', 'he not'], a: 0,
      why: 'The question used does, so the short answer uses doesn\'t.',
      ar: 'السؤال استخدم does، فالإجابة القصيرة بتستخدم doesn\'t.',
      w: ['', 'He don\'t uses the wrong form for he.', 'He isn\'t would answer a question that used be.', 'He not is not a sentence in English.']
    },
    {
      id: 'g10', kind: 'mc', ctx: 'How do you spell that?',
      q: '"How do you spell your family name?" "___ ."',
      o: ['S-H-E-H-E-M-Y', 'I spell very good', 'From Shehemy', 'Yes, I do'], a: 0,
      why: 'Spelling a name means saying its letters one by one.',
      ar: 'تهجئة الاسم معناها تقول حروفه واحد واحد.',
      w: ['', 'The answer to how do you spell is the letters, not a comment about your spelling.', 'From answers where, not how do you spell.', 'Yes, I do answers a yes or no question.']
    },
    {
      id: 'g11', kind: 'mc', ctx: 'House or flat',
      q: '___ she live in a house or a flat?',
      o: ['Does', 'Do', 'Is', 'Has'], a: 0,
      why: 'Live is present simple and she is third person, so the question takes does.',
      ar: 'Live مضارع بسيط و she شخص تالت، فالسؤال بياخد does.',
      w: ['', 'Do goes with I, you, we and they.', 'Is living would be the continuous form; is live is not English.', 'Has live is not a question form.']
    },
    {
      id: 'g12', kind: 'mc', ctx: 'Talking about somebody else',
      q: 'When you tell the class about your partner, "Where do you live?" becomes ___ .',
      o: ['Where does he live?', 'Where do he live?', 'Where he lives?', 'Where is he live?'], a: 0,
      why: 'He takes does, and the main verb stays in the base form.',
      ar: 'he بتاخد does، والفعل الأساسي بيفضل زي ما هو.',
      w: ['', 'Do is wrong with he.', 'A question in English needs do or be before the person; without them it is a statement.', 'Is live mixes be with a base verb.']
    }
    ,
    {
      id: 'v1', kind: 'mc', ctx: 'spell',
      q: '"How do you ___ your family name?" "S-H-E-H-E-M-Y."',
      o: ['spell', 'say', 'speak', 'tell'], a: 0,
      why: 'Spelling a word means saying its letters one by one.',
      ar: 'تهجئة الكلمة معناها تقول حروفها واحد واحد.',
      w: ['', 'Say is for the word itself: say your name.', 'Speak is for a language, or for speaking in general.', 'Tell needs a person after it: tell me your name.']
    },
    {
      id: 'v2', kind: 'mc', ctx: 'flat',
      q: 'There are eight families in our building, and each one has a ___ on its own floor.',
      o: ['flat', 'house', 'garden', 'garage'], a: 0,
      why: 'A flat is a set of rooms on one floor of a building, where one family lives.',
      ar: 'flat شقة: مجموعة أوض في دور واحد في عمارة، بتسكنها عيلة واحدة.',
      w: ['', 'A house is a whole building, not one floor of a building.', 'A garden is the land outside, not rooms.', 'A garage is where you keep a car.']
    },
    {
      id: 'v3', kind: 'mc', ctx: 'favourite',
      q: '"Which is your ___ subject at school?" "Science, I think."',
      o: ['favourite', 'famous', 'funny', 'free'], a: 0,
      why: 'Favourite means the one you like most.',
      ar: 'favourite معناها اللي بتحبه أكتر.',
      w: ['', 'Famous means known by many people.', 'Funny means it makes you laugh.', 'Free means it costs nothing.']
    },
    {
      id: 'v4', kind: 'mc', ctx: 'cook',
      q: 'She is a very good ___ : she makes bread every morning.',
      o: ['cook', 'cooker', 'kitchen', 'meal'], a: 0,
      why: 'A cook is a person who makes food.',
      ar: 'cook هو الشخص اللي بيعمل الأكل.',
      w: ['', 'A cooker is the machine you cook on, not the person.', 'A kitchen is the room.', 'A meal is the food you eat, not the person who makes it.']
    },
    {
      id: 'v5', kind: 'mc', ctx: 'pet',
      q: '"Do you have a ___ ?" "Yes, a cat called Simba."',
      o: ['pet', 'farm', 'zoo', 'wild'], a: 0,
      why: 'A pet is an animal that lives with you at home.',
      ar: 'pet حيوان أليف بيعيش معاك في البيت.',
      w: ['', 'A farm is a place, not an animal.', 'A zoo is a place where wild animals are kept.', 'Wild describes animals that live away from people.']
    },
    {
      id: 'v6', kind: 'mc', ctx: 'holiday',
      q: 'Every August we go to Alexandria for our ___ : ten days, no work.',
      o: ['holiday', 'weekend', 'evening', 'lesson'], a: 0,
      why: 'A holiday is time away from work, longer than a weekend.',
      ar: 'holiday إجازة: وقت بعيد عن الشغل، أطول من الويك إند.',
      w: ['', 'A weekend is two days, not ten.', 'An evening is part of one day.', 'A lesson is a class.']
    },
    {
      id: 'v7', kind: 'mc', ctx: 'weekend',
      q: 'Saturday and Sunday are the ___ in Egypt.',
      o: ['weekend', 'holiday', 'weekdays', 'evening'], a: 0,
      why: 'The weekend is the two days at the end of the week.',
      ar: 'weekend هما اليومين اللي في آخر الأسبوع.',
      w: ['', 'A holiday is a longer time away from work.', 'The weekdays are the working days, Sunday to Thursday here.', 'An evening is part of a day, not two days.']
    },
    {
      id: 'v8', kind: 'mc', ctx: 'repeat',
      q: '"Sorry, can you ___ that?" "Yes: my name is Nadia."',
      o: ['repeat', 'return', 'reply', 'remember'], a: 0,
      why: 'Repeat means say it again.',
      ar: 'repeat معناها قولها تاني.',
      w: ['', 'Return means go back to a place.', 'Reply means answer.', 'Remember means keep something in your mind.']
    },
    {
      id: 'v9', kind: 'mc', ctx: 'slowly',
      q: 'He walks very ___ , so we always wait for him at the corner.',
      o: ['slowly', 'quickly', 'quietly', 'early'], a: 0,
      why: 'Slowly means not fast, which is why the others wait for him.',
      ar: 'slowly معناها مش سريع، وعشان كده الباقي بيستنوه.',
      w: ['', 'Quickly means fast, and then nobody would be waiting.', 'Quietly is about noise, not speed.', 'Early is about time, not speed.']
    },
    {
      id: 'v10', kind: 'mc', ctx: 'nurse',
      q: 'My sister is a ___ : she works nights at the hospital and gives the patients their medicine.',
      o: ['nurse', 'engineer', 'customer', 'tourist'], a: 0,
      why: 'A nurse looks after patients and gives them their medicine.',
      ar: 'nurse ممرضة: بتهتم بالمرضى وبتديهم الدوا.',
      w: ['', 'An engineer designs machines and buildings.', 'A customer buys something in a shop.', 'A tourist visits another country on holiday.']
    },
    {
      id: 'v11', kind: 'mc', ctx: 'customer',
      q: 'The shop is busy today: every ___ wants something different.',
      o: ['customer', 'neighbour', 'manager', 'passenger'], a: 0,
      why: 'A customer is a person who buys something in a shop.',
      ar: 'customer عميل: شخص بيشتري من محل.',
      w: ['', 'A neighbour lives near you.', 'The manager runs the shop; he does not come in to buy.', 'A passenger travels in a bus, a train or a car.']
    },
    {
      id: 'v12', kind: 'mc', ctx: 'tourist',
      q: 'In summer many ___ come to Egypt and visit the Pyramids.',
      o: ['tourists', 'customers', 'students', 'neighbours'], a: 0,
      why: 'Tourists travel to another place on holiday.',
      ar: 'tourists سواح: بيسافروا لبلد تاني في إجازة.',
      w: ['', 'Customers buy things; the sentence is about visiting.', 'Students study at school or university.', 'Neighbours live near you; they do not come from another country to visit.']
    }
  ]
};

window.LISTEN = {
  title: { en: 'The first evening', ar: 'أول ليلة' },
  lead: {
    en: 'The class meets for the first time: a teacher and three students in one room, introducing themselves. Listen for the spelling, the towns, the jobs and the reasons.',
    ar: 'الفصل بيتقابل أول مرة: مدرسة وتلات طلبة في أوضة واحدة، بيتعرفوا على بعض. اسمع للتهجئة، والبلاد، والشغل، والأسباب.'
  },
  src: {
    en: 'the session\'s own recording: the first evening of this class, four people in the room together',
    ar: 'تسجيل الجلسة نفسها: أول ليلة في الفصل ده، أربعة في الأوضة مع بعض'
  },
  people: {
    Teacher: { en: 'Hoda, the teacher, running the first evening', ar: 'هدى، المدرسة، بتدير أول ليلة' },
    Omar: { en: 'Omar, a student who works in his father\'s shop', ar: 'عمر، طالب بيشتغل في محل أبوه' },
    Nadia: { en: 'Nadia, a nurse at the hospital in the next town', ar: 'نادية، ممرضة في مستشفى البلد اللي جنبهم' },
    Youssef: { en: 'Youssef, an engineering student', ar: 'يوسف، طالب هندسة' }
  },
  points: [
    {
      id: 'p1',
      head: { en: 'Before you listen', ar: 'قبل ما تسمع' },
      body: {
        en: 'Four people, one classroom, the first evening. Before you hear it, look at the four names and say what each student will need to say about himself or herself: a name, a town, a job, and a reason for learning English.',
        ar: 'أربعة ناس، فصل واحد، أول ليلة. قبل ما تسمع، بص على الأربع أسماء وقول كل طالب محتاج يقول إيه عن نفسه: اسم، وبلد، وشغل، وسبب لتعلم الإنجليزي.'
      },
      phrase: 'why are you learning english?',
      line: 'l11',
      say: { start: 46.35, end: 51.34 }
    },
    {
      id: 'p2',
      head: { en: 'While you listen', ar: 'وانت بتسمع' },
      body: {
        en: 'One name is spelled letter by letter. Write the letters as you hear them, and notice how the teacher asks: How do you spell that?',
        ar: 'اسم واحد بيتهجى حرف حرف. اكتب الحروف وانت بتسمع، وخد بالك المدرسة بتسأل إزاي: How do you spell that?'
      },
      phrase: 'how do you spell that?',
      line: 'l03',
      say: { start: 12.05, end: 15.13 }
    },
    {
      id: 'p3',
      head: { en: 'After you listen', ar: 'بعد ما تسمع' },
      body: {
        en: 'The last two lines are the two sentences this class will use every evening. Say them with the recording, then use them in the speaking stage without looking.',
        ar: 'آخر جملتين هما الجملتين اللي الفصل ده هيستخدمهم كل ليلة. قولهم مع التسجيل، وبعدين استخدمهم في مرحلة التحدث من غير ما تبص.'
      },
      phrase: 'sorry, can you repeat that?',
      line: 'l16',
      say: { start: 73.85, end: 81.25 }
    }
  ],
  dlg: {
    audio: 'l5s1-listen.mp3',
    lines: [
      { id: 'l01', who: 'Teacher', start: 2, end: 8.65, text: 'Good evening, everyone. Welcome to A2. My name is Hoda, and I teach this group.', ar: 'مساء الخير يا جماعة. أهلاً بيكم في A2. اسمي هدى، وأنا بدرّس المجموعة دي.' },
      { id: 'l02', who: 'Omar', start: 9.15, end: 11.55, text: 'Good evening. My name is Omar.', ar: 'مساء الخير. اسمي عمر.' },
      { id: 'l03', who: 'Teacher', start: 12.05, end: 15.13, text: 'How do you spell that? O-M-A-R?', ar: 'بتهجى إزاي؟ O-M-A-R؟' },
      { id: 'l04', who: 'Omar', start: 15.63, end: 23.06, text: 'Yes, O-M-A-R. I\'m from Kafr El Zayyat, and I work in my father\'s shop.', ar: 'أيوه، O-M-A-R. أنا من كفر الزيات، وبشتغل في محل أبوي.' },
      { id: 'l05', who: 'Teacher', start: 23.56, end: 26.52, text: 'Thank you, Omar. And you?', ar: 'شكراً يا عمر. وانت؟' },
      { id: 'l06', who: 'Nadia', start: 27.02, end: 30.71, text: 'I\'m Nadia. I\'m a nurse at the hospital in the next town.', ar: 'أنا نادية. أنا ممرضة في المستشفى في البلد اللي جنبنا.' },
      { id: 'l07', who: 'Teacher', start: 31.21, end: 33.21, text: 'How do you come to class, Nadia?', ar: 'بتبجي الفصل إزاي يا نادية؟' },
      { id: 'l08', who: 'Nadia', start: 33.71, end: 36.55, text: 'By bus. It takes about twenty minutes.', ar: 'بالأتوبيس. بتاخد حوالي عشرين دقيقة.' },
      { id: 'l09', who: 'Teacher', start: 37.05, end: 40.05, text: 'Good. And you, at the back?', ar: 'تمام. وانت، اللي ورا؟' },
      { id: 'l10', who: 'Youssef', start: 40.55, end: 45.35, text: 'I\'m Youssef. I\'m a student. I study engineering, and I live with my family near the school.', ar: 'أنا يوسف. أنا طالب. بدرس هندسة، وساكن مع عيلتي قريب من المدرسة.' },
      { id: 'l11', who: 'Teacher', start: 46.35, end: 51.34, text: 'Now one question for everybody: why are you learning English?', ar: 'دلوقتي سؤال للكل: بتتعلموا إنجليزي ليه؟' },
      { id: 'l12', who: 'Omar', start: 51.84, end: 55.89, text: 'I want to speak to customers in the shop. Some of them are tourists.', ar: 'عايز أتكلم مع العملاء في المحل. بعضهم سواح.' },
      { id: 'l13', who: 'Nadia', start: 56.39, end: 60.35, text: 'I want to read medical books in English. Many of them are only in English.', ar: 'عايزة أقرا كتب طبية بالإنجليزي. كتير منها بالإنجليزي بس.' },
      { id: 'l14', who: 'Youssef', start: 60.85, end: 64.78, text: 'I want to study abroad one day, so I need English at university.', ar: 'عايز أدرس بره يوم من الأيام، فمحتاج إنجليزي في الجامعة.' },
      { id: 'l15', who: 'Teacher', start: 65.78, end: 73.35, text: 'Those are good reasons. Remember: in this room we speak English, even when it is difficult.', ar: 'دي أسباب حلوة. افتكروا: في الأوضة دي بنتكلم إنجليزي، حتى لما يكون صعب.' },
      { id: 'l16', who: 'Teacher', start: 73.85, end: 81.25, text: 'And if you don\'t understand, say: Sorry, can you repeat that? We will say it again more slowly.', ar: 'ولو متفهمتوش، قولوا: Sorry, can you repeat that? هنقولها تاني بشكل أبطأ.' }
    ]
  },
  qs: [
    { id: 'q1', q: 'How many people speak in the recording?',
      o: ['Four: a teacher and three students', 'Three: a teacher and two students', 'Two: a teacher and a student', 'Five: a teacher and four students'],
      a: 0,
      why: { en: 'Hoda, Omar, Nadia and Youssef all speak: four people in the room.', ar: 'هدى وعمر ونادية ويوسف كلهم بيتكلموا: أربعة في الأوضة.' }
    },
    { id: 'q2', q: 'How does Omar spell his name?',
      o: ['O-M-A-R', 'O-M-A-R-E', 'O-M-E-R', 'O-M-A-H-R'],
      a: 0,
      why: { en: 'He says: Yes, O-M-A-R.', ar: 'هو بيقول: Yes, O-M-A-R.' }
    },
    { id: 'q3', q: 'Where is Omar from?',
      o: ['Kafr El Zayyat', 'Cairo', 'Tanta', 'Alexandria'],
      a: 0,
      why: { en: 'He says: I\'m from Kafr El Zayyat.', ar: 'بيقول: I\'m from Kafr El Zayyat.' }
    },
    { id: 'q4', q: 'What does Nadia do?',
      o: ['She is a nurse', 'She is a teacher', 'She is a student', 'She works in a shop'],
      a: 0,
      why: { en: 'She says: I\'m a nurse at the hospital in the next town.', ar: 'بتقول: I\'m a nurse at the hospital in the next town.' }
    },
    { id: 'q5', q: 'How does Nadia come to class?',
      o: ['By bus', 'By car', 'On foot', 'By train'],
      a: 0,
      why: { en: 'She says: By bus. It takes about twenty minutes.', ar: 'بتقول: By bus. It takes about twenty minutes.' }
    },
    { id: 'q6', q: 'Why is Youssef learning English?',
      o: ['He wants to study abroad one day', 'He wants to work in a shop', 'He wants to read medical books', 'He wants to teach English'],
      a: 0,
      why: { en: 'He says: I want to study abroad one day, so I need English at university.', ar: 'بيقول: I want to study abroad one day, so I need English at university.' }
    }
  ]
};

window.READING = {
  title: { en: 'Reading: ten minutes a day', ar: 'القراءة: عشر دقايق في اليوم' },
  lead: {
    en: 'A short article from a language school magazine, about a man who started English at thirty-five. Read it once without stopping, then answer the six questions.',
    ar: 'مقال قصير من مجلة مدرسة لغات، عن راجل بدأ إنجليزي وعنده خمسة وتلاتين. اقراه مرة من غير ما تقف، وبعدين جاوب الست أسئلة.'
  },
  src: {
    en: 'written for this session: the same idea as the handout\'s useful language, in a story',
    ar: 'مكتوب للجلسة دي: نفس فكرة اللغة المفيدة في المذكرة، لكن في حكاية'
  },
  passage: [
    'Sayed started learning English at thirty-five, when his son came home from school with an English book and asked him a question he could not answer. He did not join a class at first. He downloaded a short recording of a conversation and listened to it on the bus every morning, ten minutes each way.',
    'After a month he knew every word of that recording, so he changed it for another one. He says the listening was the easy part. The difficult part was speaking, because there was nobody at home to speak to. Then he found a neighbour who worked in a hotel and wanted to practise, and the two of them met in the street outside their building twice a week and talked for twenty minutes, in English, about their day. His neighbour corrected him, and he corrected his neighbour, and neither of them was embarrassed.',
    'Two years later Sayed passed a B1 exam. He still listens on the bus, he still meets his neighbour, and he says the only rule he follows is this: ten minutes every day is better than two hours on Friday.'
  ],
  personal: {
    q: {
      en: 'Now write about yourself, in four sentences: how you study English during the week, where you listen or read, who you practise with, and one thing you are going to change after reading about Sayed.',
      ar: 'اكتب عن نفسك في أربع جمل: بتدرس إنجليزي إزاي خلال الأسبوع، وبتسمع أو بتقرا فين، وبتتمرن مع مين، وحاجة واحدة هتغيرها بعد ما قريت عن سايد.'
    },
    help: [
      { en: 'Start with: I usually study English ...', ar: 'ابدأ بـ: I usually study English ...' },
      { en: 'Use a frequency word: always, usually, sometimes, never.', ar: 'استخدم كلمة تكرار: always أو usually أو sometimes أو never.' },
      { en: 'Finish with: I am going to ... , because ...', ar: 'اختم بـ: I am going to ... , because ...' }
    ]
  },
    pass: 0.7,
qs: [
    { id: 'r1', q: 'Why did Sayed start learning English?',
      o: ['His son asked him a question he could not answer', 'His manager told him to', 'He wanted a job in a hotel', 'He wanted to pass an exam for work'],
      a: 0,
      why: { en: 'The first sentence says his son came home with an English book and asked him a question he could not answer.', ar: 'أول جملة بتقول إن ابنه رجع البيت بكتاب إنجليزي وسأله سؤال معرفش يجاوبه.' }
    },
    { id: 'r2', q: 'What did he do on the bus every morning?',
      o: ['He listened to a short recording', 'He read the newspaper', 'He wrote new words in a notebook', 'He spoke to his neighbour'],
      a: 0,
      why: { en: 'He listened to a short recording of a conversation, ten minutes each way.', ar: 'كان بيسمع تسجيل قصير لكلام، عشر دقايق في كل اتجاه.' }
    },
    { id: 'r3', q: 'What was the difficult part for him?',
      o: ['Speaking', 'Listening', 'Reading', 'Writing'],
      a: 0,
      why: { en: 'He says the listening was the easy part, and the difficult part was speaking.', ar: 'بيقول إن السماع كان السهل، والصعب كان الكلام.' }
    },
    { id: 'r4', q: 'Who did he practise with?',
      o: ['A neighbour who worked in a hotel', 'His son', 'A teacher at a language school', 'A man from his office'],
      a: 0,
      why: { en: 'He found a neighbour who worked in a hotel and wanted to practise.', ar: 'لاقى جار بيشتغل في فندق وعايز يتمرن.' }
    },
    { id: 'r5', q: 'How often did the two of them meet?',
      o: ['Twice a week', 'Every day', 'Once a month', 'Every Friday'],
      a: 0,
      why: { en: 'They met twice a week and talked for twenty minutes.', ar: 'كانوا بيتقابلوا مرتين في الأسبوع ويتكلموا عشرين دقيقة.' }
    },
    { id: 'r6', q: 'What is the one rule Sayed follows?',
      o: ['Ten minutes every day is better than two hours on Friday', 'Never study at the weekend', 'Always study with a teacher', 'Change the recording every week'],
      a: 0,
      why: { en: 'His last sentence gives his only rule: ten minutes every day is better than two hours on Friday.', ar: 'آخر جملة بتقول قاعدته الوحيدة: عشر دقايق كل يوم أحسن من ساعتين يوم الجمعة.' }
    }
  ]
};

window.WRITING = {
  title: { en: 'Writing: six sentences about you', ar: 'الكتابة: ست جمل عنك' },
  lead: {
    en: 'The handout asks you to complete six sentences about yourself and read them to a partner. Write them here first: forty to seventy words, and every sentence true.',
    ar: 'المذكرة بتطلب منك تكمل ست جمل عن نفسك وتقرأهم لزميلك. اكتبهم هنا الأول: من أربعين لسبعين كلمة، وكل جملة صح.'
  },
  min: 40,
  max: 70,
  must: [
    'all six sentences from the handout: name, town, home, job or study, one thing you like, one thing you do not like',
    'two of the useful expressions: I really like / I\'m into / I don\'t really like / I hate',
    'one frequency word: always, usually, sometimes or never'
  ],
  rubric: [
    'Six sentences, each one complete, with a subject and a verb.',
    'The verb after I is in the right form: I live, I work, I study, I like.',
    'Two useful expressions used correctly, not just copied.',
    'One frequency word in the right place: before the main verb, after be.',
    'Spelling of the words from this session: nurse, customer, tourist, favourite, weekend.'
  ],
  model: 'My name is Hassan, and I spell it H-A-S-S-A-N. I am from Tanta, and I live in a flat near the station with my family. I am a student, and I study engineering at the university. I really like football, and I usually play it with my cousins on Friday. I don\'t really like getting up early, but I never miss the bus.',
  checklist: [
    'Six sentences, and every one of them is true about me.',
    'I used two useful expressions from the table.',
    'I used one frequency word, in the right place.',
    'I checked the spelling of the words from this session.',
    'I read it aloud once before I sent it.'
  ]
};

window.SPEAKING = {
  title: { en: 'Speaking: twenty questions, five at a time', ar: 'التحدث: عشرين سؤال، خمسة كل مرة' },
  lead: {
    en: 'The handout\'s five sets of conversation questions. One minute for each answer, and always ask the question back: And you?',
    ar: 'الخمس مجموعات بتاعت أسئلة الكلام في المذكرة. دقيقة لكل إجابة، واسأل السؤال back دايمًا: And you?'
  },
  need: 60,
  prompts: [
    'Family and home: Do you have any brothers or sisters? How many people are there in your family? Do you live in a house or a flat? Who do you live with?',
    'Every day: What time do you get up? Are you a student, or do you work? How do you come to class? What do you usually do in the evening?',
    'Free time: What do you like doing at the weekend? Do you play any sports? What kind of music do you like? What is your favourite film?',
    'Food and favourites: What is your favourite food? Can you cook? What can you make? What is your favourite colour, season or day of the week? Do you have a pet?',
    'Travel and the future: Have you ever been to another country? Where would you like to go on holiday? Why are you learning English? What do you want to do next year?'
  ]
};

window.SHADOW = {
  audio: 'l5s1-listen.mp3',
  minTakes: 1,
  note: {
    en: 'Six lines, one per clip, in the voice of the line it comes from. Each window is that line\'s own measured window in the recording.',
    ar: 'ست جمل، واحدة لكل مقطع، بصوت صاحب الجملة. كل نافذة هي نافذة الجملة المقاسة في التسجيل.'
  },
  lines: [
    { id: 's01', who: 'Omar', slow: 'l5s1-s01-slow.wav', text: 'Yes, O-M-A-R. I\'m from Kafr El Zayyat, and I work in my father\'s shop.', start: 15.63, end: 23.06, ref: 'l04' },
    { id: 's02', who: 'Nadia', slow: 'l5s1-s02-slow.wav', text: 'I\'m Nadia. I\'m a nurse at the hospital in the next town.', start: 27.02, end: 30.71, ref: 'l06' },
    { id: 's03', who: 'Nadia', slow: 'l5s1-s03-slow.wav', text: 'By bus. It takes about twenty minutes.', start: 33.71, end: 36.55, ref: 'l08' },
    { id: 's04', who: 'Youssef', slow: 'l5s1-s04-slow.wav', text: 'I\'m Youssef. I\'m a student. I study engineering, and I live with my family near the school.', start: 40.55, end: 45.35, ref: 'l10' },
    { id: 's05', who: 'Omar', slow: 'l5s1-s05-slow.wav', text: 'I want to speak to customers in the shop. Some of them are tourists.', start: 51.84, end: 55.89, ref: 'l12' },
    { id: 's06', who: 'Youssef', slow: 'l5s1-s06-slow.wav', text: 'I want to study abroad one day, so I need English at university.', start: 60.85, end: 64.78, ref: 'l14' }
  ]
};

window.RETRIEVAL = {
  title: { en: 'Spaced retrieval', ar: 'الاسترجاع المتباعد' },
  intro: {
    en: 'Language from the levels before this one, in sentences it has never been in. Answer from memory first: the reasons come after you answer.',
    ar: 'لغة من المستويات اللي قبل كده، في جمل عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد ما تجاوب.'
  },
  sourceLine: { en: 'Levels 2, 3 and 4', ar: 'المستويات ٢ و٣ و٤' },
  pools: {
    d1: {
      items: [
        { id: 'd1a', type: 'gap', q: '"She ___ to work by bus every day."', o: ['goes', 'go', 'going', 'is go'], a: 0, why: { en: 'She is third person, so the present simple verb takes -es.', ar: 'she شخص تالت، فالفعل في المضارع البسيط بياخد -es.' } },
        { id: 'd1b', type: 'gap', q: '"I ___ my homework before dinner, and my brother never does his."', o: ['always do', 'do always', 'am always do', 'always doing'], a: 0, why: { en: 'A frequency adverb goes before the main verb: I always do.', ar: 'ظرف التكرار بيجي قبل الفعل الأساسي: I always do.' } },
        { id: 'd1c', type: 'gap', q: '"We ___ visit my grandmother next Friday; my mother has the tickets."', o: ['are going to', 'go to', 'going', 'will to'], a: 0, why: { en: 'A plan already decided takes be going to.', ar: 'الخطة اللي اتقررت خلاص بتاخد be going to.' } },
        { id: 'd1d', type: 'gap', q: '"He can ___ very fast, but he can\'t swim."', o: ['run', 'runs', 'running', 'to run'], a: 0, why: { en: 'After can the verb stays in its base form.', ar: 'بعد can الفعل بيفضل في شكله الأساسي.' } }
      ]
    },
    d3: {
      items: [
        { id: 'd3a', type: 'gap', q: '"Right now she ___ dinner, so she can\'t answer the phone."', o: ['is cooking', 'cooks', 'cook', 'cooking'], a: 0, why: { en: 'Right now needs the present continuous: is cooking.', ar: 'right now بتحتاج المضارع المستمر: is cooking.' } },
        { id: 'd3b', type: 'gap', q: '"How ___ do you go to the club?" "Twice a week."', o: ['often', 'many', 'much', 'long'], a: 0, why: { en: 'How often asks about frequency, and twice a week is a frequency.', ar: 'how often بتسأل عن التكرار، و twice a week تكرار.' } },
        { id: 'd3c', type: 'gap', q: '"My brother is a good driver: he drives very ___."', o: ['carefully', 'careful', 'carefulness', 'care'], a: 0, why: { en: 'A verb is described by an adverb: drives carefully.', ar: 'الفعل بيتوصف بظرف: drives carefully.' } },
        { id: 'd3d', type: 'gap', q: '"There ___ some milk in the fridge, but there aren\'t any eggs."', o: ['is', 'are', 'be', 'been'], a: 0, why: { en: 'Milk is uncountable, so it takes there is.', ar: 'milk غير معدود، فبياخد there is.' } }
      ]
    },
    d6: {
      items: [
        { id: 'd6a', type: 'gap', q: '"She is the ___ student in the class: she always finishes first."', o: ['fastest', 'faster', 'fast', 'most fast'], a: 0, why: { en: 'One person against the whole class takes the superlative: the fastest.', ar: 'شخص واحد مقابل الفصل كله بياخد التفضيل: the fastest.' } },
        { id: 'd6b', type: 'gap', q: '"I have lived in this street ___ 2019."', o: ['since', 'for', 'from', 'during'], a: 0, why: { en: 'Since goes with the point the time started: since 2019.', ar: 'since بتيجي مع نقطة بداية الوقت: since 2019.' } },
        { id: 'd6c', type: 'gap', q: '"If it ___ tomorrow, we will stay at home."', o: ['rains', 'will rain', 'rained', 'is rain'], a: 0, why: { en: 'After if, the present simple carries the future meaning.', ar: 'بعد if المضارع البسيط بيحمل معنى المستقبل.' } },
        { id: 'd6d', type: 'gap', q: '"He told me he ___ tired, and then he went home."', o: ['was', 'is', 'were', 'be'], a: 0, why: { en: 'After told, the past is reported in the past: he was tired.', ar: 'بعد told الماضي بيتبلغ بالماضي: he was tired.' } }
      ]
    }
  },
  reading: {
    from: { en: 'Level 4', ar: 'المستوى ٤' },
    text: ['Adel and Samir live in the same building and work in the same office, and every morning they walk to the bus stop together. Adel is usually the first one down, because his children leave for school early. Samir is often late, and Adel waits for him at the door. Last month Samir decided to change his routine: he is going to get up half an hour earlier, and he is going to have breakfast at home instead of in the office. Adel has heard this plan before, so he says nothing and waits at the door, as always.'],
    qs: [
      { q: 'What do Adel and Samir do every morning?', o: ['They walk to the bus stop together', 'They drive to work together', 'They have breakfast in the office', 'They take their children to school'], a: 0, why: { en: 'The text says they walk to the bus stop together every morning.', ar: 'النص بيقول إنهم بيمشوا للموقف مع بعض كل صباح.' } },
      { q: 'Why is Adel usually the first one down?', o: ['His children leave for school early', 'He gets up earlier than everybody', 'He does not have breakfast', 'He works closer to home'], a: 0, why: { en: 'The text gives the reason: his children leave for school early.', ar: 'النص بيقول السبب: ولاده بيخرجوا للمدرسة بدري.' } },
      { q: 'What is Samir going to change?', o: ['He is going to get up half an hour earlier', 'He is going to change his job', 'He is going to move to another building', 'He is going to stop taking the bus'], a: 0, why: { en: 'He is going to get up half an hour earlier and have breakfast at home.', ar: 'هيصبح بدري نص ساعة وهيفطر في البيت.' } }
    ]
  }
};

window.PREP = {
  title: { en: 'Before Session 2: the years when you were a child', ar: 'قبل الجلسة ٢: سنين الطفولة' },
  next: { level: 5, session: 2, title: { en: 'Childhood: where you were born, where you grew up', ar: 'الطفولة: اتولدت فين، وكبرت فين' } },
  pass: 0.7,
  marks: ['childhood', 'kindergarten', 'subject', 'bilingual'],
  errorNote: {
    en: 'This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.',
    ar: 'ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني.'
  },
  vocab: [
    { en: 'be born', ar: 'يتولد', pct: 100, ex: 'I was born in Tanta, in the hospital near the river.', def: 'To come into the world, in a named place and year.', src: 'session' },
    { en: 'grow up', ar: 'يكبر / يتربى', pct: 100, ex: 'She grew up in a small town, and she moved to Cairo at eighteen.', def: 'To spend your childhood and become an adult, in a place.', src: 'session' },
    { en: 'childhood', ar: 'الطفولة', pct: 100, ex: 'He talks about his childhood a lot: the street, the games, the neighbours.', def: 'The time when you were a child.', src: 'session' },
    { en: 'kindergarten', ar: 'حضانة / روضة', pct: 100, ex: 'My first day at kindergarten, I cried at the door.', def: 'The first school for very young children, before primary school.', src: 'session' },
    { en: 'subject', ar: 'مادة دراسية', pct: 100, ex: 'Science was my favourite subject, and history was the hardest.', def: 'One of the things you study at school: maths, science, Arabic.', src: 'session' },
    { en: 'bilingual', ar: 'بيتكلم لغتين', pct: 100, ex: 'Her children are bilingual: Arabic at home, English at school.', def: 'Speaking two languages.', src: 'session' },
    { en: 'multilingual', ar: 'بيتكلم أكتر من لغتين', pct: 100, ex: 'The guide at the museum is multilingual: Arabic, English and French.', def: 'Speaking three or more languages.', src: 'session' },
    { en: 'argue', ar: 'يتخانق بالكلام', pct: 100, ex: 'My brother and I argued about the television every evening.', def: 'To speak angrily with somebody because you disagree.', src: 'session' }
  ],
  quiz: [
    { id: 'p1', q: '"I ___ in Tanta, in the hospital near the river."', o: ['was born', 'grew up', 'was borned', 'am born'], a: 0, why: { en: 'Be born is fixed: I was born. It is never borned.', ar: 'be born ثابتة: I was born. مفيش borned.' } },
    { id: 'p2', q: '"She ___ in a small town, and she moved to Cairo at eighteen."', o: ['grew up', 'grew', 'was grown', 'grow up'], a: 0, why: { en: 'Grow up in the past is grew up.', ar: 'grow up في الماضي بتبقى grew up.' } },
    { id: 'p3', q: '"Science was my favourite ___ , and history was the hardest."', o: ['subject', 'object', 'lesson time', 'homework'], a: 0, why: { en: 'A subject is one of the things you study at school.', ar: 'subject مادة دراسية من اللي بتدرسها في المدرسة.' } },
    { id: 'p4', q: '"Her children are ___ : Arabic at home, English at school."', o: ['bilingual', 'multilingual', 'kindergarten', 'childhood'], a: 0, why: { en: 'Two languages is bilingual; three or more is multilingual.', ar: 'لغتين bilingual، وتلاتة أو أكتر multilingual.' } },
    { id: 'p5', q: '"My brother and I ___ about the television every evening."', o: ['argued', 'argue with', 'were argue', 'arguing'], a: 0, why: { en: 'The past of argue is argued, and it needs no extra word.', ar: 'ماضي argue هو argued، ومش محتاج كلمة زيادة.' } }
  ],
  dialogue: [
    { who: 'Karim', text: 'Uncle Adel, were you born here, in this street?', ar: 'عم عادل، انت اتولدت هنا، في الشارع ده؟', audio: 'prep-l5s1-s01.mp3' },
    { who: 'Adel', text: 'No, I was born in Tanta, in the hospital near the river. I was four when my father moved here for work.', ar: 'لأ، اتولدت في طنطا، في المستشفى اللي جنب النيل. كان عندي أربع سنين لما أبويا اتنقل هنا للشغل.', audio: 'prep-l5s1-s02.mp3' },
    { who: 'Karim', text: 'So you grew up in this building?', ar: 'يعني كبرت في العمارة دي؟', audio: 'prep-l5s1-s03.mp3' },
    { who: 'Adel', text: 'In this building, yes. My childhood was in this street: football until dark, and a kindergarten run by a neighbour on the ground floor.', ar: 'في العمارة دي، أيوه. طفولتي كانت في الشارع ده: كورة لحد ما يضلم، وحضانة كانت جارتنا بتعملها في الدور الأرضي.', audio: 'prep-l5s1-s04.mp3' },
    { who: 'Karim', text: 'And school? Which subject did you like?', ar: 'والمدرسة؟ كنت بتحب أنهي مادة؟', audio: 'prep-l5s1-s05.mp3' },
    { who: 'Adel', text: 'Science. My nephew is bilingual now, Arabic and English, and he explains the science to me.', ar: 'العلوم. ابن أخويا بقى بيتكلم لغتين، عربي وإنجليزي، وهو اللي بيشرحلي العلوم.', audio: 'prep-l5s1-s06.mp3' }
  ],
  
  readingTitle: { en: 'The conversation: where Adel grew up', ar: 'المحادثة: عادل كبر فين' },
  readQ: {
    q: 'Where was Adel born?',
    o: ['In Tanta, in the hospital near the river', 'In this street', 'In Cairo', 'In the building where he lives now'],
    a: 0,
    why: { en: 'Adel says: I was born in Tanta, in the hospital near the river.', ar: 'عادل بيقول: اتولدت في طنطا، في المستشفى اللي جنب النيل.' }
  },
  video: {
    file: 'l5s1-prep.mp4',
    poster: 'l5s1-prep-poster.jpg',
    covers: [
      { en: 'the title: before Session 2, childhood and the place you were born', ar: 'العنوان: قبل الجلسة ٢، الطفولة والمكان اللي اتولدت فيه' },
      { en: 'was born, with the town after it: I was born in Tanta', ar: 'was born، والبلد بعدها: I was born in Tanta' },
      { en: 'grew up, with the place after it: I grew up in a small town', ar: 'grew up، والمكان بعدها: I grew up in a small town' },
      { en: 'kindergarten: the first school, before primary school', ar: 'kindergarten: أول مدرسة، قبل الابتدائي' },
      { en: 'the subjects you study at school', ar: 'المواد اللي بتدرسها في المدرسة' },
      { en: 'bilingual for two languages, multilingual for three or more', ar: 'bilingual للغتين، و multilingual لتلاتة أو أكتر' }
    ]
  },
  dialoguePending: false,
  wordsAudio: false,
  videoQs: [
    { id: 'v1', q: 'What does the video say childhood is?', o: ['The years when you were a child', 'The years at university', 'The first year at work', 'The year you were born'], a: 0, why: { en: 'The video says childhood is the years when you were a child.', ar: 'الفيديو بيقول إن الطفولة هي السنين اللي كنت فيها طفل.' } },
    { id: 'v2', q: 'Which two verbs does the video put with a place?', o: ['was born and grew up', 'lived and worked', 'came and went', 'studied and played'], a: 0, why: { en: 'I was born in Tanta. I grew up in a small town.', ar: 'I was born in Tanta. I grew up in a small town.' } },
    { id: 'v3', q: 'What is kindergarten?', o: ['The first school for very young children', 'The last year of primary school', 'A subject at school', 'A language'], a: 0, why: { en: 'The video calls it the first school for very young children, before primary school.', ar: 'الفيديو بيقول إنها أول مدرسة للأطفال الصغيرين، قبل الابتدائي.' } },
    { id: 'v4', q: 'How many languages does a multilingual person speak?', o: ['Three or more', 'Exactly two', 'One', 'Four only'], a: 0, why: { en: 'Two is bilingual; three or more is multilingual.', ar: 'اتنين bilingual، وتلاتة أو أكتر multilingual.' } }
  ]
};
