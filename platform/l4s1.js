/* Level 4, Session 1. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l4s1';
window.SESSION_LEVEL = 4;
window.SESSION_N = 1;
/* English Land, Level 4, Session 1. Unit 1: Making friends, Lesson A: asking questions with the simple
   present, and Lesson B: favourite things and the responses with too and either.
   src: "deck" = from Session1-lvl4.pptx, "deck-t" = transcribed from a picture in the deck,
        "audio" = from the deck's own recordings, "auth" = written for this session. */
window.COURSE = {
  student: { name: 'Omar' },
  cefr: ['A1', 'A2', 'B1', 'B2'],
  bands: [
    { band: 'A1', levels: [1, 2, 3, 4], now: 4 },
    { band: 'A2', levels: [5, 6, 7, 8] },
    { band: 'B1', levels: [9, 10, 11, 12], sixMonth: true },
    { band: 'B2', levels: [13, 14, 15, 16], goal: true }
  ],
  levelNow: 4,
  session: {
    n: 1,
    title: { en: 'Making friends: getting to know you', ar: 'نتعرف على بعض' },
    unit: { en: 'Unit 1: Making friends — Lesson A: questions with the simple present', ar: 'الوحدة 1: تكوين صداقات — الدرس A: أسئلة المضارع البسيط' }
  },
  sessions: [
    { n: 1, title: { en: 'Making friends: getting to know you', ar: 'نتعرف على بعض' }, src: 'deck' }
  ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
  { id: 'warm', type: 'pics', src: 'deck-t',
    title: { en: 'Warm-up: where do people make friends?', ar: 'التحضير: الناس بتتعرف على بعض فين؟' },
    lead: { en: 'The deck opens with four pictures and one question: what can you see in the pictures? Look at all four first and say what is happening in each one. Then the deck asks where people make friends, and which questions you can ask a new friend about each of these: school or work, home and family, free time, favourite things. In pairs, ask and answer, then tell the class what you found out about your partner.', ar: 'العرض بيبدأ بأربع صور وسؤال: شايف إيه في الصور؟ بص على الأربعة الأول وقول بيحصل إيه في كل واحدة. وبعدين العرض بيسأل الناس بتتعرف على بعض فين، وإيه الأسئلة اللي تقدر تسألها لصاحب جديد عن كل حاجة من دول: المدرسة أو الشغل، والبيت والعيلة، ووقت الفراغ، والحاجات المفضلة. في أزواج، اسأل وجاوب، وبعدين قول للفصل عرفت إيه عن زميلك.' },
    figs: [
      { img: 'img-l4s1-p1.png', cap: { en: 'Picture 1, from the deck: a woman standing beside a table where two men are talking. This is school or work.', ar: 'الصورة 1 من العرض: ست واقفة جنب ترابيزة وراجلين بيتكلموا. دي المدرسة أو الشغل.' } },
      { img: 'img-l4s1-p2.png', cap: { en: 'Picture 2, from the deck: a family sitting together outside, a ball in front of them. This is home and family.', ar: 'الصورة 2 من العرض: عيلة قاعدين مع بعض برة، وكورة قدامهم. دي البيت والعيلة.' } },
      { img: 'img-l4s1-p3.png', cap: { en: 'Picture 3, from the deck: two women with cups of tea in a kitchen, talking. This is free time.', ar: 'الصورة 3 من العرض: ستين بكوبايات شاي في مطبخ وبيتكلموا. ده وقت الفراغ.' } },
      { img: 'img-l4s1-p4.png', cap: { en: 'Picture 4, from the deck: two men in a workshop, one holding a guitar. This is favourite things.', ar: 'الصورة 4 من العرض: راجلين في ورشة، واحد ماسك جيتار. دي الحاجات المفضلة.' } }
    ],
    note: { en: 'The four pictures from the deck, page 1.', ar: 'الصور الأربعة من العرض، صفحة 1.' } },

  { id: 'pics1', type: 'pics', src: 'deck',
    title: { en: 'Unit 1: Making friends', ar: 'الوحدة 1: تكوين صداقات' },
    lead: { en: 'The unit opener from the deck. Four lessons: ask questions to get to know your classmates with the simple present, talk about your favourite things and answer with too and either, start conversations with people you do not know, and read and write about small talk. This session is the first two.', ar: 'صفحة بداية الوحدة من العرض. أربع دروس: اسأل أسئلة تعرف بها زمايلك باستخدام المضارع البسيط، واتكلم عن حاجاتك المفضلة ورد بـ too و either، وابدأ كلام مع ناس ما تعرفهاش، واقرا واكتب عن الكلام العابر. والجلسة دي أول درسین.' },
    figs: [
      { img: 'img-l4s1-unit.png',
        cap: { en: 'From the deck: Unit 1 Making friends. Lesson A: ask questions to get to know your classmates using the simple present. Lesson B: talk about your favourite things, and use responses with too and either to show what you have in common.', ar: 'من العرض: الوحدة 1 تكوين صداقات. الدرس A: اسأل أسئلة تعرف بها زمايلك بالمضارع البسيط. الدرس B: اتكلم عن حاجاتك المفضلة، واستخدم too و either عشان توضح اللي بينكم من شبه.' } }
    ],
    note: { en: 'Picture from the deck.', ar: 'الصورة من العرض.' } },

  { id: 'pics2', type: 'pics', src: 'deck-t',
    title: { en: 'How well do you know your new classmates?', ar: 'تعرف زمايلك الجدد قد إيه؟' },
    lead: { en: 'The survey page from the deck, and it is the heart of this session. Four boxes, and each box asks about a different part of a person: your name, home and family, lifestyle, and friends. Write the questions for your partner, ask them, and keep the answers for the speaking stage.', ar: 'صفحة الاستبيان من العرض، وهي قلب الجلسة دي. أربع خانات، وكل خانة بتسأل عن جزء مختلف من الشخص: اسمك، والبيت والعيلة، وأسلوب حياتك، وأصحابك. اكتب الأسئلة لزميلك، واسأله، واحتفظ بالإجابات لمرحلة الكلام.' },
    figs: [
      { img: 'img-l4s1-survey.png',
        cap: { en: 'From the deck: How well do you know your new classmates? Your name: what is your name, what does your name mean, are you named after someone, do you like your name, do you have a middle name. Home and family: where do you live, do you like your neighbourhood, do you live alone or with your family, where are your parents from. Lifestyle: are you a full-time student, what is your major, what do you do for a living, how do you get to work or class, how long does it take. Friends: do you often make friends online, what is your best friend like, what does your best friend do, what do you and your friends do when you get together.', ar: 'من العرض: تعرف زمايلك الجدد قد إيه؟ اسمك: اسمك إيه، واسمك معناه إيه، ومتسمى على حد، وبتحب اسمك، وعندك اسم أوسط. البيت والعيلة: ساكن فين، وبتحب حيك، وساكن لوحدك ولا مع عيلتك، وأهلك منين. أسلوب حياتك: طالب متفرغ، وتخصصك إيه، وبتشتغل إيه، وبتروح الشغل أو الكلية إزاي، والطريق بياخد قد إيه. أصحابك: بتكوّن أصحاب أونلاين كتير، وأعز صاحب ليك شكله إيه، وبيعمل إيه، وبتعملوا إيه لما تتقابلوا.' } }
    ],
    note: { en: 'Picture from the deck.', ar: 'الصورة من العرض.' } },

  { id: 'clip1', type: 'clip', src: 'audio',
    title: { en: 'The recording: be or do, the short answers', ar: 'التسجيل: be ولا do، والإجابات القصيرة' },
    lead: { en: 'The book\'s own recording for page 3, a review of two question patterns side by side. One question starts with be: Are you from a big family? The other starts with do or does: Do you have any brothers and sisters? Listen for the two short answers: Yes, I am and Yes, I do.', ar: 'تسجيل الكتاب نفسه صفحة 3، مراجعة لنمطين من الأسئلة جنب بعض. سؤال يبدأ بـ be: Are you from a big family؟ وسؤال يبدأ بـ do أو does: Do you have any brothers and sisters؟ اسمع الإجابتين القصيرتين: Yes, I am و Yes, I do.' },
    audio: 'l4s1-a1.mp3',
    lines: [
      { en: 'Are you from a big family? Yes, I am. I\'m one of six children. No, I\'m not. There are only two of us.', ar: 'إنت من عيلة كبيرة؟ أيوه. أنا واحد من ستة. لأ. احنا اتنين بس.' },
      { en: 'Are you and your friends full-time students? Yes, we are. We\'re English majors. No, we\'re not. We\'re part-time students.', ar: 'إنت وأصحابك طلبة متفرغين؟ أيوه. احنا في قسم إنجليزي. لأ. احنا طلبة جزء من الوقت.' },
      { en: 'What\'s your name? Is it Leo? Yes, it is. My name\'s Leo Green. No, it\'s not. It\'s Joe.', ar: 'اسمك إيه؟ ليو؟ أيوه. اسمي ليو جرين. لأ. اسمي جو.' },
      { en: 'Where are your parents from? Are they from Peru? Yes, they are. They\'re from Lima. No, they\'re not. My parents aren\'t from Peru.', ar: 'أهلك منين؟ من بيرو؟ أيوه. من ليما. لأ. أهلي مش من بيرو.' },
      { en: 'Do you have any brothers and sisters? Yes, I do. I have a brother. No, I don\'t. I\'m an only child.', ar: 'عندك إخوات؟ أيوه. عندي أخ. لأ. أنا وحيد.' },
      { en: 'Do you and your friends get together a lot? Yes, we do. We go out all the time. No, we don\'t. We don\'t have time.', ar: 'إنت وأصحابك بتتقابلوا كتير؟ أيوه. بنخرج على طول. لأ. ما عندناش وقت.' },
      { en: 'What does your brother do? Does he go to college? Yes, he does. He goes to the same college as me. No, he doesn\'t. He works at a bank.', ar: 'أخوك بيعمل إيه؟ بيروح الكلية؟ أيوه. بيروح نفس كليتي. لأ. بيشتغل في بنك.' },
      { en: 'Where do your parents live? Do they live nearby? Yes, they do. They live near here. No, they don\'t. They don\'t live around here.', ar: 'أهلك ساكنين فين؟ قريبين؟ أيوه. ساكنين قريب. لأ. ما ساكنينش هنا.' }
    ] },

  { id: 'grammar', type: 'grammar', src: 'deck-t',
    title: { en: 'Grammar: be or do, and the answers with too and either', ar: 'القواعد: be ولا do، والردود بـ too و either' },
    lead: { en: 'Two things from this session. First, a question about who someone is or how they are uses be: Are you a student? Yes, I am. A question about what someone does uses do or does: Do you have a brother? Yes, I do. Second, when you have something in common with someone, the answer is short: I am too, I do too, I can too, and for a negative I\'m not either, I don\'t either, I can\'t either. So am I and neither am I say the same thing in a more formal way.', ar: 'حاجتين في الجلسة دي. الأول: السؤال عن الشخص نفسه أو حاله بيستخدم be: Are you a student؟ Yes, I am. والسؤال عن اللي بيعمله بيستخدم do أو does: Do you have a brother؟ Yes, I do. التاني: لما يكون بينك وبين حد حاجة مشتركة، الرد بيبقى قصير: I am too و I do too و I can too، وفي النفي I\'m not either و I don\'t either و I can\'t either. و so am I و neither am I نفس المعنى بشكل أكتر رسمية.' },
    rows: [
      { q: 'Are you from a big family? Yes, I am.',
        a: { en: 'be + person: the short answer repeats am, is or are.', ar: 'be + الشخص: الإجابة القصيرة بتعيد am أو is أو are.' } },
      { q: 'Do you have any brothers and sisters? Yes, I do.',
        a: { en: 'do + person + the plain verb: the short answer repeats do.', ar: 'do + الشخص + الفعل الأساسي: والإجابة بتعيد do.' } },
      { q: 'Does he go to college? Yes, he does.',
        a: { en: 'With he, she and it the question uses does and the verb loses its -s.', ar: 'مع he و she و it السؤال بـ does والفعل بيفقد الـ s.' } },
      { q: 'I love shopping. I do too.',
        a: { en: 'The same positive: too, after am, do or can.', ar: 'نفس المثبت: too بعد am أو do أو can.' } },
      { q: 'I don\'t watch much television. I don\'t either.',
        a: { en: 'The same negative: either, after the negative verb.', ar: 'نفس المنفي: either بعد الفعل المنفي.' } },
      { q: 'I can\'t afford anything new. I can\'t either.',
        a: { en: 'can\'t either, not can\'t too.', ar: 'can\'t either، مش can\'t too.' } },
      { q: 'I\'m not an animal lover. Neither am I.',
        a: { en: 'Neither am I and I\'m not either mean the same thing.', ar: 'Neither am I و I\'m not either نفس المعنى.' } }
    ],
    rules: [
      { en: 'Who someone is, or how they are: be. What someone does: do or does.', ar: 'مين الشخص أو حاله: be. واللي بيعمله: do أو does.' },
      { en: 'Short answers: Yes, I am. No, I\'m not. Yes, I do. No, I don\'t. Yes, he does. No, he doesn\'t.', ar: 'الإجابات القصيرة: Yes, I am و No, I\'m not و Yes, I do و No, I don\'t و Yes, he does و No, he doesn\'t.' },
      { en: 'The same positive: I am too, I do too, I can too. So am I, so do I.', ar: 'نفس المثبت: I am too و I do too و I can too. و So am I و so do I.' },
      { en: 'The same negative: I\'m not either, I don\'t either, I can\'t either. Neither am I, neither do I.', ar: 'نفس المنفي: I\'m not either و I don\'t either و I can\'t either. و Neither am I و neither do I.' },
      { en: 'Two of the questions on the deck\'s question list are written wrongly and the class is meant to fix them: "Where does you mom work" should be "Where does your mom work", and "Does your sister live nearby" is right but "Are your parents from here" takes are, not do.', ar: 'سؤالين في قائمة أسئلة العرض مكتوبين غلط والفصل المفروض يصلحهم: Where does you mom work صحتها Where does your mom work، و Are your parents from here بتاخد are مش do.' }
    ],
    noteSrc: { en: 'The sentences are the recording\'s and the deck\'s own. The explanations are written for this session.', ar: 'الجمل من التسجيل والعرض. والشرح مكتوب للجلسة دي.' } },

  { id: 'clip2', type: 'clip', src: 'audio',
    title: { en: 'The recording: Miranda answers six questions', ar: 'التسجيل: ميراندا بتجاوب ست أسئلة' },
    lead: { en: 'The book\'s own recording for page 3. Miranda answers six questions about herself: her favourite season, music, going out on weeknights, pets, her family and her weekends. Listen for the questions she is answering, because the questions themselves are the deck\'s next activity.', ar: 'تسجيل الكتاب نفسه صفحة 3. ميراندا بتجاوب ست أسئلة عن نفسها: الفصل المفضل، والموسيقى، والخروج في أيام الأسبوع، والحيوانات، وعيلتها، والويك إند. اسمع هي بتجاوب على أنهي أسئلة، لأن الأسئلة نفسها هي نشاط العرض اللي بعد كده.' },
    audio: 'l4s1-a2.mp3',
    lines: [
      { en: 'What is your favourite season? Well, spring is nice, but it\'s not really my favourite. I like winter here. It\'s really cold, but it\'s sunny and the sky is blue every day.', ar: 'إيه فصلك المفضل؟ الربيع حلو، بس مش المفضل عندي بجد. أنا بحب الشتا هنا. بارد جداً، بس الشمس طالعة والسماء زرقا كل يوم.' },
      { en: 'What is your favourite band? Wow, that\'s a hard one. I listen to a lot of different music, but I like Toy. They\'re really good, and they\'re not very well known.', ar: 'إيه الباند المفضل؟ سؤال صعب. بسمع موسيقى كتير مختلفة، بس بحب توي. هما حلوين جداً، ومش مشهورين قوي.' },
      { en: 'Do you ever go out on weeknights? Not really. Sometimes after work I go out for dinner with a friend, but usually I just go straight home.', ar: 'بتخرج في أيام الأسبوع؟ مش كتير. ساعات بعد الشغل بخرج أتعشى مع صاحب، بس عادةً بروح البيت على طول.' },
      { en: 'Do you have any pets? Well, I live in an apartment and we can\'t have them there. But I love animals, so I\'d like a cat. My apartment\'s pretty small, so I have a goldfish.', ar: 'عندك حيوانات؟ ساكنة في شقة وما ينفعش نربيهم. بس بحب الحيوانات، فنفسي في قطة. الشقة صغيرة، فعندي سمكة.' },
      { en: 'How much time do you spend with your family? Actually, these days not much. My parents live about an hour from here by car, so I usually only see them on holidays. I call my mom every Sunday, though.', ar: 'بتقضي وقت قد إيه مع عيلتك؟ الأيام دي مش كتير. أهلي ساكنين على بعد ساعة بالعربية، فبشوفهم في المناسبات بس. بس بكلّم أمي كل حد.' },
      { en: 'What do you usually do on the weekends? Oh, I don\'t really do anything special. I usually meet up with a friend or two and we go out for coffee and chat. Sometimes on Friday or Saturday night we go to a club and dance.', ar: 'بتعمل إيه عادةً في الويك إند؟ ما بعملش حاجة مميزة. عادةً بتقابل مع صاحب أو اتنين ونخرج نشرب قهوة ونتكلم. ساعات ليلة الجمعة أو السبت نروح كلوب ونرقص.' }
    ] },

  { id: 'clip3', type: 'clip', src: 'audio',
    title: { en: 'The recording: things in common', ar: 'التسجيل: حاجات مشتركة' },
    lead: { en: 'The book\'s own recording for page 4, Lesson B. Three short conversations between friends who find out they agree. Listen for the four short answers: I\'m not either, I don\'t either, I do too, I can\'t either, and one I am too.', ar: 'تسجيل الكتاب نفسه صفحة 4، الدرس B. تلات محادثات قصيرة بين أصحاب بيكتشفوا إنهم متفقين. اسمع الإجابات القصيرة: I\'m not either و I don\'t either و I do too و I can\'t either، وواحدة I am too.' },
    audio: 'l4s1-a3.mp3',
    lines: [
      { en: 'Dogs are so noisy, and they always wreck things. I\'m just not an animal lover, I guess.', ar: 'الكلاب صوتها عالي وبتخرب كل حاجة. أظن أنا مش بحب الحيوانات.' },
      { en: 'Well, I\'m not either. I\'m allergic to dogs and cats.', ar: 'وأنا كمان مش بحبهم. عندي حساسية من الكلاب والقطط.' },
      { en: 'I don\'t watch much television. No, I don\'t either. I mean, I watch pro football.', ar: 'أنا ما بتفرجش على تلفزيون كتير. وأنا كمان لأ. قصدي بتفرج على كرة القدم الاحترافية.' },
      { en: 'Yeah, I do too, but that\'s about it.', ar: 'أيوه وأنا كمان، بس ده كل حاجة.' },
      { en: 'I love shopping. I can shop for hours. Too bad I can\'t afford anything new.', ar: 'أنا بحب التسوق. أقدر أتسوق ساعات. للأسف ما أقدرش أشتري حاجة جديدة.' },
      { en: 'I know. I can\'t either. I\'m broke.', ar: 'أنا عارف. وأنا كمان ما أقدرش. أنا مفلس.' },
      { en: 'Yeah, I am too.', ar: 'أيوه، وأنا كمان.' }
    ] },

  { id: 'talk', type: 'class', src: 'deck',
    title: { en: 'Discuss the questions with your partner', ar: 'ناقش الأسئلة مع زميلك' },
    lead: { en: 'Six questions from the deck. These are the questions Miranda answered, so you have already heard one person\'s answers. Answer them yourself, then find one thing you and your partner have in common and say it with too or either.', ar: 'ست أسئلة من العرض. دي نفس الأسئلة اللي ميراندا جاوبتها، فسمعت إجابات شخص واحد. جاوبها بنفسك، وبعدين لاقي حاجة مشتركة بينك وبين زميلك وقولها بـ too أو either.' },
    ask: ['Do you have any pets?', 'Do you ever go out on weeknights?', 'What\'s your favourite band?', 'What\'s your favourite season?', 'How much time do you spend with your family?', 'What do you usually do on the weekends?'],
    tell: ['Find one thing you and your partner have in common and say it: I do too, or I don\'t either.', 'Tell the class one difference between you and your partner.'] },

  {"id": "g1", "type": "game", "title": {"en": "Game: so am I, me too", "ar": "لعبة: so am I و me too"}, "lead": {"en": "The deck's game, played here. Each sentence on the left is said to you. Choose the answer the book teaches. One point for each right answer, and you can try again.", "ar": "لعبة العرض، بتتلعب هنا. كل جملة بتتقالك، واختار الإجابة اللي الكتاب بيعلمها. نقطة لكل إجابة صح، وتقدر تعيد."}, "rules": {"en": "Four sentences. One right answer each. Your score is kept on this card.", "ar": "أربع جمل. إجابة صح واحدة لكل جملة. درجتك محفوظة على الكارت ده."}, "qs": [{"q": "I am happy.", "o": ["So do I.", "So am I.", "Neither am I."], "a": 1, "why": {"en": "am goes with am: So am I, or Me too.", "ar": "am بترد عليها am: So am I أو Me too."}}, {"q": "I love Egypt.", "o": ["I do too.", "I am too.", "So am I."], "a": 0, "why": {"en": "A verb in the simple present takes do: I do too, or So do I.", "ar": "الفعل في المضارع البسيط بياخد do: I do too أو So do I."}}, {"q": "I can speak English.", "o": ["So do I.", "Me neither.", "So can I."], "a": 2, "why": {"en": "can goes with can: So can I, or I can too.", "ar": "can بترد عليها can: So can I أو I can too."}}, {"q": "I am not happy.", "o": ["So am I.", "Neither am I.", "Me too."], "a": 1, "why": {"en": "A negative takes neither: Neither am I, or I am not either.", "ar": "النفي بياخد neither: Neither am I أو I am not either."}}]},
  {"id": "rp1", "type": "roleplay", "title": {"en": "Role-play: your first day in the class", "ar": "تمثيل: أول يوم في الكلاس"}, "lead": {"en": "The deck's pair work, done here. Two roles, five tasks each. Do them out loud with a partner, tick each one as you do it, then swap roles.", "ar": "شغل الزوجين في العرض، بيتعمل هنا. دورين وخمس مهام لكل دور. اعملوها بصوت عالي مع زميل، وعلّم على كل مهمة بعد ما تعملها، وبعدين اتبادلوا الأدوار."}, "rules": {"en": "Speak only in English. Use the phrases under each role. Tick a task only after you have said it.", "ar": "اتكلم إنجليزي بس. استخدم العبارات اللي تحت كل دور. علّم على المهمة بعد ما تقولها."}, "done": {"en": "Both roles done", "ar": "الدورين خلصوا"}, "hint": {"en": "Tick each task as you do it", "ar": "علّم على كل مهمة بعد ما تعملها"}, "roles": [{"role": "A: you are new in the class", "brief": "You do not know anyone here. You start the conversation.", "tasks": ["Say hello and ask if the seat is free.", "Ask if B is in this class too.", "Ask B whether they work or study.", "Answer B with Me too or I do too.", "Say goodbye using one of the phrases."], "phrases": ["Are you ...?", "Do you ...?", "Me too.", "I do too."]}, {"role": "B: you started last month", "brief": "Answer A, then ask one question back.", "tasks": ["Answer A's first question.", "Say whether you work or study.", "Ask A if they like music.", "Answer with I do too or I don't either.", "Say goodbye and give your name."], "phrases": ["I do too.", "I don't either.", "So do I.", "Neither do I."]}]},
  { id: 'home', type: 'home', src: 'deck',
    title: { en: 'Tasks at home', ar: 'مهام المنزل' },
    days: [
      { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
        { en: 'Grammar: every question in the grammar part again, and say why each answer is right.', ar: 'قواعد: كل سؤال في جزء القواعد تاني، وقول ليه كل إجابة صح.' },
        { en: 'Prepare a short presentation: What is a friend?', ar: 'حضّر عرض قصير: إيه هو الصاحب؟' }
      ] },
      { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
        { en: 'Shadowing task: the Christmas gifts conversation on esl-lab.', ar: 'مهمة التقليد الصوتي: محادثة هدايا الكريسماس على esl-lab.', link: 'https://www.esl-lab.com/easy/christmas-gifts/', linkLabel: { en: 'Open the conversation', ar: 'افتح المحادثة' } },
        { en: 'Write five questions you can ask a new classmate, using be for two of them and do or does for three.', ar: 'اكتب خمس أسئلة تسألها لزميل جديد، اتنين بـ be وتلاتة بـ do أو does.' }
      ] }
    ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
  pass: 0.7, draw: 15,
  gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
  gBody: { en: 'Grammar only: be or do in questions, the short answers, does with he and she, and the responses with too, either and neither.', ar: 'قواعد بس: be ولا do في الأسئلة، والإجابات القصيرة، و does مع he و she، والردود بـ too و either و neither.' },
  vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
  vBody: { en: 'Words only: family and student words, the free-time words from the recordings, and the words for what friends have in common.', ar: 'كلمات بس: كلمات العيلة والدراسة، وكلمات وقت الفراغ من التسجيلات، وكلمات الحاجات المشتركة بين الأصحاب.' },
  grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
  vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
  bank: [
    mc('g1', 'be or do', '___ you from a big family?', ['Are', 'Do', 'Does', 'Is'], 0,
      'The question is about who you are, so be: are you.', 'السؤال عن الشخص نفسه، فبنستخدم be: are you.'),
    mc('g2', 'be or do', '___ you have any brothers and sisters?', ['Do', 'Are', 'Does', 'Is'], 0,
      'The question is about what you have, so do.', 'السؤال عن اللي عندك، فبنستخدم do.'),
    mc('g3', 'be or do', '___ he go to college?', ['Does', 'Do', 'Is', 'Are'], 0,
      'he takes does, and go loses its -s.', 'he بتاخد does، والفعل بيفقد الـ s.'),
    mc('g4', 'be or do', '"Are you a full-time student?" "Yes, I ___."', ['am', 'do', 'is', 'are'], 0,
      'The short answer repeats the verb of the question: am.', 'الإجابة القصيرة بتعيد فعل السؤال: am.'),
    mc('g5', 'be or do', '"Do you and your friends get together a lot?" "Yes, we ___."', ['do', 'are', 'does', 'did'], 0,
      'The question used do, so the answer repeats do.', 'السؤال بـ do، فالإجابة بتعيد do.'),
    mc('g6', 'be or do', '"Does your sister live nearby?" "No, she ___."', ["doesn't", "isn't", "don't", "aren't"], 0,
      'The negative short answer for she is doesn\'t.', 'الإجابة المنفية لـ she هي doesn\'t.'),
    mc('g7', 'too / either', '"I love shopping." "I ___."', ['do too', 'am too', 'don\'t either', 'can too'], 0,
      'The verb is love, so the answer uses do: I do too.', 'الفعل love، فالإجابة بـ do: I do too.'),
    mc('g8', 'too / either', '"I\'m not an animal lover." "___"', ["I'm not either.", "I'm not too.", 'I don\'t either.', 'I am too.'], 0,
      'A negative with be takes I\'m not either, or neither am I.', 'النفي بـ be بياخد I\'m not either أو neither am I.'),
    mc('g9', 'too / either', '"I can\'t afford anything new." "___"', ["I can't either.", 'I can\'t too.', 'I don\'t either.', "I'm not either."], 0,
      'can\'t takes either, never too.', 'can\'t بتاخد either، مش too.'),
    mc('g10', 'too / either', '"I don\'t watch much television." "___"', ["I don't either.", 'I don\'t too.', 'I do too.', "I'm not either."], 0,
      'A negative with do takes I don\'t either.', 'النفي بـ do بياخد I don\'t either.'),
    mc('g11', 'too / either', 'Which sentence says the same as "Me neither"?', ['Neither am I.', 'So am I.', 'I am too.', 'Me too.'], 0,
      'Me neither and neither am I both agree with a negative.', 'Me neither و neither am I الاتنين موافقة على نفي.'),
    mc('g12', 'questions', 'Which question is written correctly?', ['Where does your mom work?', 'Where does you mom work?', 'Where do your mom works?', 'Where your mom works?'], 0,
      'does + your mom + the plain verb.', 'does + your mom + الفعل الأساسي.'),

    mc('v1', 'Family', 'You have no brothers and sisters. You are an ___.', ['only child', 'old child', 'alone child'], 0,
      'I\'m an only child, the recording says.', 'التسجيل بيقول: I\'m an only child.'),
    mc('v2', 'Family', 'Your parents live about an hour away, so you only see them on ___.', ['holidays', 'weeknights', 'errands'], 0,
      'I usually only see them on holidays.', 'بشوفهم في المناسبات بس.'),
    mc('v3', 'Study', 'You study all week and you do not work. You are a ___ student.', ['full-time', 'part-time', 'only'], 0,
      'Are you and your friends full-time students?', 'Are you and your friends full-time students؟'),
    mc('v4', 'Study', 'You study and work, so you are a ___ student.', ['part-time', 'full-time', 'middle'], 0,
      'We\'re part-time students, the recording says.', 'التسجيل بيقول: We\'re part-time students.'),
    mc('v5', 'Study', 'Your main subject at university is your ___.', ['major', 'season', 'band'], 0,
      'We\'re English majors.', 'احنا في قسم إنجليزي.'),
    mc('v6', 'Free time', 'You meet your friends and go out together. You ___ a lot.', ['get together', 'get up', 'get home'], 0,
      'Do you and your friends get together a lot?', 'Do you and your friends get together a lot؟'),
    mc('v7', 'Free time', 'You call your mother and tell her your news. You ___.', ['catch up', 'catch a bus', 'catch a cold'], 0,
      'I call my mom every Sunday and we catch up.', 'بكلّم أمي كل حد ونتكلم عن أخبارنا.'),
    mc('v8', 'Free time', 'A small fish in a bowl at home is a ___.', ['goldfish', 'season', 'club'], 0,
      'I have a goldfish, Miranda says.', 'ميراندا بتقول: I have a goldfish.'),
    mc('v9', 'Free time', 'Spring, summer, autumn and winter are the four ___.', ['seasons', 'bands', 'holidays'], 0,
      'What\'s your favourite season?', 'What\'s your favourite season؟'),
    mc('v10', 'Things in common', 'Dogs make you sneeze and your eyes water. You are ___ to them.', ['allergic', 'broke', 'noisy'], 0,
      'I\'m allergic to dogs and cats.', 'عندي حساسية من الكلاب والقطط.'),
    mc('v11', 'Things in common', 'You have no money at all. You are ___.', ['broke', 'allergic', 'noisy'], 0,
      'I can\'t afford anything new. I\'m broke.', 'ما أقدرش أشتري حاجة جديدة. أنا مفلس.'),
    mc('v12', 'Things in common', 'A dog barks all day and knocks things over. It is ___.', ['noisy', 'broke', 'strict'], 0,
      'Dogs are so noisy, the conversation says.', 'المحادثة بتقول: Dogs are so noisy.')
  ]
};

/* ---------- 3. LISTENING ---------- */
/* A conversation written for the platform. The book's recordings are the clip cards in the lecture; this
   is a different story on the same language, and the explanation of how the words join comes first. */
window.LISTEN = {
  title: { en: 'Listening: two new classmates', ar: 'الاستماع: زميلين جداد' },
  lead: { en: 'A new conversation, written for this session: two people meet on the first day of a class and find out what they have in common. It is not the book\'s recording; those are in the lecture.', ar: 'محادثة جديدة مكتوبة للجلسة دي: شخصين بيتقابلوا أول يوم في كلاس ويعرفوا إيه اللي بينهم من شبه. وهي مش تسجيل الكتاب؛ التسجيلات في المحاضرة.' },
  src: { en: 'Written for this session, using be and do questions, the short answers, and the responses with too and either from the lecture. It is recorded: Salma and Ziad are two different voices, a woman and a man, so you can tell who is speaking with your eyes shut.', ar: 'مكتوبة للجلسة دي، وبتستخدم أسئلة be و do، والإجابات القصيرة، والردود بـ too و either من المحاضرة. وهي متسجلة: سلمى وزياد بصوتين مختلفين، ست وراجل، فتقدر تعرف مين اللي بيتكلم وعينك مقفولة.' },
  people: { Salma: { en: 'Salma', ar: 'سلمى' }, Ziad: { en: 'Ziad', ar: 'زياد' } },
  points: [
    { id: 'p1',
      head: { en: 'Before you listen', ar: 'قبل ما تسمع' },
      body: { en: 'It is the first day of a new class. Salma and Ziad sit next to each other and ask questions to get to know each other. Listen for three things: what Ziad does, what they both like, and the one thing they both do not do.', ar: 'أول يوم في كلاس جديد. سلمى وزياد قاعدين جنب بعض وبيسألوا أسئلة عشان يتعرفوا. اسمع تلات حاجات: زياد بيعمل إيه، وإيه اللي الاتنين بيحبوه، والحاجة الواحدة اللي الاتنين ما بيعملوهاش.' },
      phrase: 'Do you ...? / Are you ...?',
      careful: { label: { en: 'One line at a time', ar: 'سطر سطر' } },
      where: { en: 'The lines are under the conversation, in order, with the Arabic meaning of each one.', ar: 'السطور تحت المحادثة، بالترتيب، ومع كل واحد معناه بالعربي.' } },
    { id: 'p2',
      head: { en: 'How the words join', ar: 'الكلمات بتتصل إزاي' },
      body: { en: 'Three joins. First, "do you" runs together as /dʒə/, so "Do you work?" sounds like "Dja work?" and "What do you do?" like "Whadja do?". Second, "are you" is weak too: /əjə/, so "Are you a student?" comes out almost as one word. Third, the answer is short and it leans on the same verb: "Yes, I do", "No, I\'m not", "I do too", "I don\'t either". The verb in the answer is the verb you heard in the question.', ar: 'تلات وصلات. الأول: do you بتتصل /dʒə/، فـ Do you work؟ بتتقال Dja work؟ و What do you do؟ بتتقال Whadja do؟. التاني: are you ضعيفة كمان /əjə/، فـ Are you a student؟ بتطلع تقريباً كلمة واحدة. التالت: الإجابة قصيرة وبتتسند على نفس الفعل: Yes, I do و No, I\'m not و I do too و I don\'t either. والفعل في الإجابة هو نفسه اللي سمعته في السؤال.' },
      phrase: 'Do you / Are you',
      careful: { label: { en: 'One line at a time', ar: 'سطر سطر' } },
      natural: { label: { en: 'The whole conversation', ar: 'المحادثة كلها' } },
      where: { en: 'Say "Do you work?" and "Are you a student?" five times each, quickly, until the two words become one.', ar: 'قول Do you work؟ و Are you a student؟ خمس مرات كل واحدة بسرعة، لحد ما الكلمتين يبقوا كلمة واحدة.' } },
    { id: 'p3',
      head: { en: 'The answers', ar: 'الإجابات' },
      body: { en: 'Listen for the moment one of them says "me too" or "I don\'t either". That is the point of the whole lesson: you ask, you listen, and then you say what you have in common.', ar: 'اسمع اللحظة اللي واحد فيهم بيقول me too أو I don\'t either. دي فكرة الدرس كله: بتسأل، وتسمع، وبعدين تقول إيه اللي بينكم من شبه.' },
      phrase: 'Me too. / I don\'t either.',
      careful: { label: { en: 'One line at a time', ar: 'سطر سطر' } },
      where: { en: 'Then answer the questions. The transcript is there if you need it.', ar: 'وبعدها جاوب الأسئلة، والنص موجود لو احتجته.' } }
  ],
  dlg: {
    tts: true,
    audio: 'l4s1-listen.mp3',
    note: { en: 'Salma and Ziad meet on the first day of an evening class. Ten lines.', ar: 'سلمى وزياد اتقابلوا أول يوم في كلاس مسائي. عشر سطور.' },
    lines: [
      { id: 'l01', start: 0, end: 3.84, who: 'Salma', text: 'Hi, is this seat free? Are you in this class too?',
        ar: 'أهلاً، الكرسي ده فاضي؟ إنت في الكلاس ده كمان؟',
        tip: { en: 'Are you is weak: /əjə/.', ar: 'Are you ضعيفة: /əjə/.' } },
      { id: 'l02', start: 4.29, end: 8.13, who: 'Ziad', text: 'Yes, I am. It\'s my first day. My name\'s Ziad.',
        ar: 'أيوه. ده أول يوم ليا. اسمي زياد.',
        tip: { en: 'Yes, I am: the short answer repeats am.', ar: 'Yes, I am: الإجابة القصيرة بتعيد am.' } },
      { id: 'l03', start: 8.58, end: 13.02, who: 'Salma', text: 'I\'m Salma. Do you work, or are you a full-time student?',
        ar: 'أنا سلمى. بتشتغل ولا طالب متفرغ؟',
        tip: { en: 'Do you joins: /dʒə/.', ar: 'Do you بتتصل: /dʒə/.' } },
      { id: 'l04', start: 13.47, end: 17.43, who: 'Ziad', text: 'I work in the morning, so I\'m a part-time student. What about you?',
        ar: 'بشتغل الصبح، فأنا طالب جزء من الوقت. وإنتي؟',
        tip: { en: 'What about you rises at the end.', ar: 'What about you بترتفع في الآخر.' } },
      { id: 'l05', start: 17.88, end: 22, who: 'Salma', text: 'Me too. I\'m a nurse, and I study here in the evening.',
        ar: 'وأنا كمان. أنا ممرضة، وبدرس هنا بالليل.',
        tip: { en: 'Me too: the same, in two words.', ar: 'Me too: نفس الحاجة في كلمتين.' } },
      { id: 'l06', start: 22.45, end: 25.89, who: 'Ziad', text: 'Do you like music? I listen to a lot of music when I drive.',
        ar: 'بتحبي الموسيقى؟ أنا بسمع موسيقى كتير وأنا بسوق.',
        tip: { en: 'Do you again: /dʒə/.', ar: 'Do you تاني: /dʒə/.' } },
      { id: 'l07', start: 26.34, end: 30.7, who: 'Salma', text: 'I do too. But I don\'t like loud music in the morning.',
        ar: 'وأنا كمان. بس ما بحبش الموسيقى العالية الصبح.',
        tip: { en: 'I do too, then the negative: don\'t like.', ar: 'I do too، وبعدها النفي: don\'t like.' } },
      { id: 'l08', start: 31.15, end: 33.71, who: 'Ziad', text: 'I don\'t either. Not before coffee.',
        ar: 'وأنا كمان لأ. مش قبل القهوة.',
        tip: { en: 'I don\'t either agrees with a negative.', ar: 'I don\'t either موافقة على نفي.' } },
      { id: 'l09', start: 34.16, end: 38.16, who: 'Salma', text: 'Are you good at English? I\'m not, but I\'m trying.',
        ar: 'إنت شاطر في الإنجليزي؟ أنا لأ، بس بحاول.',
        tip: { en: 'I\'m not: the short negative answer.', ar: 'I\'m not: الإجابة المنفية القصيرة.' } },
      { id: 'l10', start: 38.61, end: 42.17, who: 'Ziad', text: 'I\'m not either. That\'s why we are here, right?',
        ar: 'وأنا كمان لأ. عشان كده احنا هنا، صح؟',
        tip: { en: 'I\'m not either, then a short question: right?', ar: 'I\'m not either، وبعدها سؤال قصير: right؟' } }
    ]
  },
  qs: [
    { id: 'q1', q: 'Where are Salma and Ziad?',
      o: ['In a class, on the first day', 'In a cafe, at lunch', 'At work, in the morning'], a: 0,
      why: { en: 'Ziad says: it\'s my first day.', ar: 'زياد بيقول: it\'s my first day.' } },
    { id: 'q2', q: 'What does Ziad do in the morning?',
      o: ['He works', 'He studies', 'He sleeps'], a: 0,
      why: { en: 'I work in the morning, he says.', ar: 'بيقول: I work in the morning.' } },
    { id: 'q3', q: 'Is Ziad a full-time student?',
      o: ['No, he is a part-time student', 'Yes, he is', 'He is not a student'], a: 0,
      why: { en: 'So I\'m a part-time student.', ar: 'فأنا طالب جزء من الوقت.' } },
    { id: 'q4', q: 'What is Salma\'s job?',
      o: ['She is a nurse', 'She is a teacher', 'She is a driver'], a: 0,
      why: { en: 'I\'m a nurse, and I study here in the evening.', ar: 'أنا ممرضة، وبدرس هنا بالليل.' } },
    { id: 'q5', q: 'What do they both like?',
      o: ['Music', 'Loud music in the morning', 'Coffee before class'], a: 0,
      why: { en: 'I do too, Salma says about music.', ar: 'سلمى بتقول I do too عن الموسيقى.' } },
    { id: 'q6', q: 'What do they both not like?',
      o: ['Loud music in the morning', 'Music when driving', 'English classes'], a: 0,
      why: { en: 'I don\'t like loud music in the morning. I don\'t either.', ar: 'ما بحبش الموسيقى العالية الصبح. وأنا كمان.' } },
    { id: 'q7', q: 'Who is good at English?',
      o: ['Neither of them', 'Salma', 'Ziad'], a: 0,
      why: { en: 'I\'m not, and I\'m not either: neither of them is.', ar: 'I\'m not و I\'m not either: ولا واحد فيهم.' } },
    { id: 'q8', q: 'How does Salma answer "Do you work"?',
      o: ['Me too', 'I don\'t either', 'So am I'], a: 0,
      why: { en: 'She is a nurse, so she says me too.', ar: 'هي ممرضة، فبتقول me too.' } },
    { id: 'q9', q: 'In "Do you work?", how do the two words sound?',
      o: ['Like one word: /dʒə/', 'Like two clear words', 'Like "do you" slowly'], a: 0,
      why: { en: 'Do you runs together in fast speech.', ar: 'Do you بتتصل في الكلام السريع.' } },
    { id: 'q10', q: 'Which answer agrees with a negative?',
      o: ['I don\'t either', 'I do too', 'Me too'], a: 0,
      why: { en: 'Either agrees with a negative; too agrees with a positive.', ar: 'either للاتفاق على نفي، و too للاتفاق على مثبت.' } }
  ]
};

/* ---------- 4. READING ---------- */
/* The text retells Miranda's six answers from the book's own recording for page 3. No new events. */
window.READING = {
  pass: 0.6,
  title: { en: 'Miranda answers six questions', ar: 'ميراندا بتجاوب ست أسئلة' },
  text: [
    'Miranda lives in an apartment in a cold city, and she answered six questions about herself. Her favourite season is not spring: she likes winter, because it is cold but sunny and the sky is blue every day. She listens to a lot of different music and she likes a band called Toy, who are good but not very well known. She does not really have a favourite band.',
    'She does not often go out on weeknights. Sometimes she goes out for dinner with a friend after work, but usually she goes straight home, gets home at seven or eight, has dinner and watches TV. She cannot have a pet in her apartment, so she has a goldfish, and she would like a cat one day.',
    'She does not spend much time with her family these days. Her parents live about an hour away by car, so she sees them on holidays, but she calls her mother every Sunday and they catch up. On the weekends she does nothing special: she meets a friend for coffee, and sometimes on Friday or Saturday night they go to a club and dance.'
  ],
  qs: [
    { id: 'r1', q: 'What is Miranda\'s favourite season?',
      o: ['Winter', 'Spring', 'Summer'], a: 0,
      why: { en: 'She likes winter: cold, but sunny.', ar: 'بتحب الشتا: بارد بس مشمس.' } },
    { id: 'r2', q: 'Does she have a favourite band?',
      o: ['No, she doesn\'t really have one', 'Yes, Toy', 'Yes, a band from her city'], a: 0,
      why: { en: 'She likes Toy but says she does not have a favourite.', ar: 'بتحب توي بس بتقول مفيش باند مفضل.' } },
    { id: 'r3', q: 'What does she usually do after work?',
      o: ['She goes straight home', 'She goes to a club', 'She visits her parents'], a: 0,
      why: { en: 'Usually I just go straight home.', ar: 'عادةً بروح البيت على طول.' } },
    { id: 'r4', q: 'Why does she have a goldfish and not a cat?',
      o: ['Her apartment is small and she cannot have pets', 'She does not like cats', 'A cat is too expensive'], a: 0,
      why: { en: 'They cannot have pets there, and the apartment is small.', ar: 'ما ينفعش يربوا حيوانات هناك، والشقة صغيرة.' } },
    { id: 'r5', q: 'How often does she see her parents?',
      o: ['On holidays', 'Every weekend', 'Every Sunday'], a: 0,
      why: { en: 'She sees them on holidays but calls her mother every Sunday.', ar: 'بتشوفهم في المناسبات بس بتكلم أمها كل حد.' } },
    { id: 'r6', q: 'What does she do on Saturday night sometimes?',
      o: ['She goes to a club and dances', 'She studies English', 'She visits her family'], a: 0,
      why: { en: 'Sometimes we go to a club and dance.', ar: 'ساعات نروح كلوب ونرقص.' } }
  ],
  personal: {
    q: { en: 'Write four sentences about yourself, answering two of Miranda\'s questions: your favourite season, your music, your weeknights, or your weekends.', ar: 'اكتب أربع جمل عن نفسك، بتجاوب على سؤالين من أسئلة ميراندا: فصلك المفضل، أو موسيقاك، أو أيام الأسبوع، أو الويك إند.' },
    help: [
      { en: 'Start with: My favourite season is …', ar: 'ابدأ بـ: My favourite season is …' },
      { en: 'Use do and don\'t for what you do: I usually go … I don\'t often go …', ar: 'استخدم do و don\'t لللي بتعمله: I usually go … I don\'t often go …' },
      { en: 'Then one thing you have in common with a friend.', ar: 'وبعدها حاجة مشتركة بينك وبين صاحبك.' }
    ]
  }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
  sentences: 8, minWords: 60, needPhrases: 3,
  prompt: { en: 'Write a paragraph of eight sentences about a new classmate: what you asked them, what they told you, and three things you have in common.', ar: 'اكتب فقرة من تماني جمل عن زميل جديد: سألته إيه، وقالك إيه، وتلات حاجات بينكم من شبه.' },
  help: [
    { en: 'Ask with be and with do: Are you …? Do you …?', ar: 'اسأل بـ be و do: Are you …؟ Do you …؟' },
    { en: 'Answer in the short way: yes, she is, no, he doesn\'t.', ar: 'جاوب بالطريقة القصيرة: yes, she is و no, he doesn\'t.' },
    { en: 'Say what you have in common: I do too, I don\'t either.', ar: 'قول إيه اللي بينكم: I do too و I don\'t either.' }
  ],
  starters: ['I met a new classmate today.', 'I asked: Are you …?', 'She said: Yes, I am.', 'I asked: Do you …?', 'We both …', 'I do too, and she doesn\'t either.'],
  phrases: ['Are you', 'Do you', 'me too', 'either', 'we both'],
  model: 'I met a new classmate today, on the first day of the class. I asked her: Are you a full-time student? She said: No, I\'m not, I work in a shop in the morning. Then I asked: Do you like music? She said: Yes, I do, and I do too. We both like quiet music and we both drink a lot of coffee. She doesn\'t like loud music in the morning, and I don\'t either. We have two things in common already. I think we are going to be friends.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
  minSeconds: 20, fastSeconds: 5,
  tips: [
    { en: 'Ask with be and with do, then answer in the short way.', ar: 'اسأل بـ be و do، وبعدها جاوب بالطريقة القصيرة.' },
    { en: 'Say what you have in common: I do too, I don\'t either.', ar: 'قول إيه اللي بينكم: I do too و I don\'t either.' },
    { en: 'If you stop, ask your partner another question from the survey.', ar: 'لو وقفت، اسأل زميلك سؤال تاني من الاستبيان.' }
  ],
  qs: [
    { id: 's1', q: 'What is your name, and what does your name mean?',
      qAr: 'اسمك إيه، واسمك معناه إيه؟',
      use: ['My name is …', 'It means …'],
      model: 'My name is Omar. It is an Arabic name and it means long life. My parents chose it because my grandfather had the same name.',
      modelAr: 'اسمي عمر. اسم عربي ومعناه طول العمر. أهلي اختاروه لأن جدي كان بنفس الاسم.' },
    { id: 's2', q: 'Are you a full-time student, or do you work?',
      qAr: 'إنت طالب متفرغ ولا بتشتغل؟',
      use: ['I\'m a … student.', 'I work in …'],
      model: 'I\'m a part-time student. I work in a bank in the morning, and I study English here in the evening.',
      modelAr: 'أنا طالب جزء من الوقت. بشتغل في بنك الصبح، وبدرس إنجليزي هنا بالليل.' },
    { id: 's3', q: 'Where do you live, and do you like your neighbourhood?',
      qAr: 'ساكن فين، وبتحب حيك؟',
      use: ['I live in …', 'Yes, I do, because …'],
      model: 'I live in Nasr City with my family. Yes, I do, because there are a lot of shops and it is quiet at night.',
      modelAr: 'ساكن في مدينة نصر مع عيلتي. أيوه بحبه، لأن فيه دكاكين كتير وهادي بالليل.' },
    { id: 's4', q: 'Do you have any pets?',
      qAr: 'عندك حيوانات؟',
      use: ['Yes, I do. I have …', 'No, I don\'t.'],
      model: 'No, I don\'t, but my sister has a cat. I like cats, but I\'m allergic to them.',
      modelAr: 'لأ. بس أختي عندها قطة. أنا بحب القطط بس عندي حساسية منها.' },
    { id: 's5', q: 'What do you usually do on the weekends?',
      qAr: 'بتعمل إيه عادةً في الويك إند؟',
      use: ['I usually …', 'I don\'t …'],
      model: 'I usually meet my friends for coffee, and sometimes we go to the cinema. I don\'t study on Friday.',
      modelAr: 'عادةً بقابل أصحابي على قهوة، وساعات نروح السينما. ما بذاكرش يوم الجمعة.' },
    { id: 's6', q: 'Find one thing you have in common with your partner and say it.',
      qAr: 'لاقي حاجة مشتركة بينك وبين زميلك وقولها.',
      use: ['I do too.', 'I don\'t either.', 'So am I.'],
      model: 'My partner likes football and I do too. She doesn\'t drink coffee at night and I don\'t either.',
      modelAr: 'زميلي بيحب الكورة وأنا كمان. وهي ما بتشربش قهوة بالليل وأنا كمان.' }
  ]
};

/* ---------- 7. SHADOWING ---------- */
/* Every line is a sentence from the deck's own recording for page 4, in the order it is spoken. */
window.SHADOW = {
  minTakes: 1,
  audio: 'l4s1-listen.mp3',
  lines: [
      {"id":"s01","slow":"l4s1-s01-slow.wav","who":"Salma","text":"Hi, is this seat free? Are you in this class too?","ar":"أهلاً، الكرسي ده فاضي؟ إنت في الكلاس ده كمان؟","tip":{"en":"Are you is weak: /əjə/.","ar":"Are you ضعيفة: /əjə/."},"start":0,"end":3.84},
      {"id":"s02","slow":"l4s1-s02-slow.wav","who":"Ziad","text":"Yes, I am. It's my first day. My name's Ziad.","ar":"أيوه. ده أول يوم ليا. اسمي زياد.","tip":{"en":"Yes, I am: the short answer repeats am.","ar":"Yes, I am: الإجابة القصيرة بتعيد am."},"start":4.29,"end":8.13},
      {"id":"s03","slow":"l4s1-s03-slow.wav","who":"Salma","text":"I'm Salma. Do you work, or are you a full-time student?","ar":"أنا سلمى. بتشتغل ولا طالب متفرغ؟","tip":{"en":"Do you joins: /dʒə/.","ar":"Do you بتتصل: /dʒə/."},"start":8.58,"end":13.02},
      {"id":"s04","slow":"l4s1-s04-slow.wav","who":"Ziad","text":"I work in the morning, so I'm a part-time student. What about you?","ar":"بشتغل الصبح، فأنا طالب جزء من الوقت. وإنتي؟","tip":{"en":"What about you rises at the end.","ar":"What about you بترتفع في الآخر."},"start":13.47,"end":17.43},
      {"id":"s05","slow":"l4s1-s05-slow.wav","who":"Salma","text":"Me too. I'm a nurse, and I study here in the evening.","ar":"وأنا كمان. أنا ممرضة، وبدرس هنا بالليل.","tip":{"en":"Me too: the same, in two words.","ar":"Me too: نفس الحاجة في كلمتين."},"start":17.88,"end":22},
      {"id":"s06","slow":"l4s1-s06-slow.wav","who":"Ziad","text":"Do you like music? I listen to a lot of music when I drive.","ar":"بتحبي الموسيقى؟ أنا بسمع موسيقى كتير وأنا بسوق.","tip":{"en":"Do you again: /dʒə/.","ar":"Do you تاني: /dʒə/."},"start":22.45,"end":25.89},
      {"id":"s07","slow":"l4s1-s07-slow.wav","who":"Salma","text":"I do too. But I don't like loud music in the morning.","ar":"وأنا كمان. بس ما بحبش الموسيقى العالية الصبح.","tip":{"en":"I do too, then the negative: don't like.","ar":"I do too، وبعدها النفي: don't like."},"start":26.34,"end":30.7},
      {"id":"s08","slow":"l4s1-s08-slow.wav","who":"Ziad","text":"I don't either. Not before coffee.","ar":"وأنا كمان لأ. مش قبل القهوة.","tip":{"en":"I don't either agrees with a negative.","ar":"I don't either موافقة على نفي."},"start":31.15,"end":33.71}
    ],
  src: { en: 'Lines from the recording you heard in the lecture, page 4, in the order they are spoken. The recording has no pause between the conversations, so the model for each line is the device voice; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في المحاضرة، صفحة 4، بالترتيب. التسجيل مفيهوش وقفة بين المحادثات، فالموديل بصوت الجهاز؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 2 ---------- */
/* Session 2 of Level 4 stays in Unit 1: the contractions of be, do and does questions, and the responses
   with too and either, then the listening about Eve and Chris. Read from the Level 4 Session 2 deck. */
window.PREP = {
  next: 2,
  vocab: [
    { en: 'major', ar: 'التخصص', pct: 100, ex: 'We are English majors.', src: 'deck' },
    { en: 'only child', ar: 'وحيد', pct: 90, ex: 'I am an only child.', src: 'deck' },
    { en: 'full-time job', ar: 'شغل كامل', pct: 80, ex: 'Do you have a full-time job?', src: 'deck' },
    { en: 'for a living', ar: 'كشغل', pct: 70, ex: 'What does your neighbour do for a living?', src: 'deck' },
    { en: 'nearby', ar: 'قريب', pct: 60, ex: 'Does your best friend live nearby?', src: 'deck' },
    { en: 'live alone', ar: 'ساكن لوحدك', pct: 50, ex: 'Do you live alone?', src: 'deck' },
    { en: 'weekends', ar: 'الويك إند', pct: 40, ex: 'What do you do on weekends?', src: 'deck' },
    { en: 'in common', ar: 'مشترك', pct: 30, ex: 'What do these friends have in common?', src: 'deck' }
  ],
  errorNote: { en: 'The mistake to watch is the verb in the short answer. A question with be takes be: Are you a student? Yes, I am. A question with do or does takes do or does: Do you work? Yes, I do. And when you agree with a negative, the word is either, not too: I can\'t either, never I can\'t too.', ar: 'الغلطة اللي خد بالك منها هي الفعل في الإجابة القصيرة. السؤال بـ be بياخد be: Are you a student؟ Yes, I am. والسؤال بـ do أو does بياخد do أو does: Do you work؟ Yes, I do. ولما توافق على نفي، الكلمة either مش too: I can\'t either، مش I can\'t too.' },
  quiz: [
    { id: 'q1', q: '"___ your sister live nearby?" "No, she doesn\'t."', o: ['Does', 'Do', 'Is', 'Are'], a: 0,
      why: { en: 'she takes does, and the answer is doesn\'t.', ar: 'she بتاخد does، والإجابة doesn\'t.' } },
    { id: 'q2', q: '"Are you from here?" "No, I ___."', o: ["'m not", "don't", "doesn't", 'not'], a: 0,
      why: { en: 'The question used are, so the answer is I\'m not.', ar: 'السؤال بـ are، فالإجابة I\'m not.' } },
    { id: 'q3', q: '"I don\'t have a car." "___"', o: ["I don't either.", 'I don\'t too.', 'Me too.', 'So do I.'], a: 0,
      why: { en: 'A negative takes either.', ar: 'النفي بياخد either.' } },
    { id: 'q4', q: '"I can sing well." "___"', o: ['I can too.', 'I can either.', "I don't either.", "I'm not either."], a: 0,
      why: { en: 'A positive takes too.', ar: 'المثبت بياخد too.' } }
  ],
  pass: 0.75,
  readingTitle: { en: 'Listen again: what do they have in common?', ar: 'اسمع تاني: إيه اللي بينهم من شبه؟' },
  dialogue: [
    { who: 'The book', text: 'In Session 2 the class checks the homework and works on the contractions of be: I am becomes I\'m, you are becomes you\'re, it is becomes it\'s. Then questions with do and does, and the responses with too and either: I do too, I don\'t either, I\'m not either, I can too. After that you listen to a conversation about Eve and Chris and answer three questions: what is the weather like, is Eve a hip-hop fan, is Chris a hip-hop fan. Before the class, say these out loud: Do you have a full-time job? and Does your best friend live nearby?' }
  ],
  readQ: { q: '"I\'m not a morning person." Which answer agrees?',
    o: ['Neither am I.', 'So am I.', 'I do too.', 'Me too.'], a: 0,
    why: { en: 'A negative with be takes neither am I, or I\'m not either.', ar: 'النفي بـ be بياخد neither am I أو I\'m not either.' } },
  marks: ['major', 'only child', 'full-time job', 'for a living', 'nearby', 'live alone', 'weekends', 'in common'],
  videoQs: []
};
