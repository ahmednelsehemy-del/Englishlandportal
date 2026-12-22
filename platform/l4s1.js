/* Level 4, Session 1. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l4s1';
window.SESSION_LEVEL = 4;
window.SESSION_N = 1;
/* English Land, Level 4, Session 1.: Making friends,: asking questions with the simple
 present, and: favourite things and the responses with too and either.
 src: "session" = from Session1-lvl4.file, "session-t" = transcribed from a picture,
 "audio" = from the recordings, "auth" = written for this session. */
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
 unit: { en: 'Making friends — questions with the simple present', ar: 'الوحدة 1: تكوين صداقات — الدرس A: أسئلة المضارع البسيط' }
 },
 sessions: [
 { n: 1, title: { en: 'Making friends: getting to know you', ar: 'نتعرف على بعض' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'pics', src: 'session-t',
 title: { en: 'Warm-up: where do people make friends?', ar: 'التحضير: الناس بتتعرف على بعض فين؟' },
 lead: { en: 'This session opens with four pictures and one question: what can you see in the pictures? Look at all four first and say what is happening in each one. Then this session asks where people make friends, and which questions you can ask a new friend about each of these: school or work, home and family, free time, favourite things. In pairs, ask and answer, then tell the class what you found out about your partner.', ar: 'الجلسة بيبدأ بأربع صور وسؤال: شايف إيه في الصور؟ بص على الأربعة الأول وقول بيحصل إيه في كل واحدة. وبعدين الجلسة بيسأل الناس بتتعرف على بعض فين، وإيه الأسئلة اللي تقدر تسألها لصاحب جديد عن كل حاجة من دول: المدرسة أو الشغل، والبيت والعيلة، ووقت الفراغ، والحاجات المفضلة. في أزواج، اسأل وجاوب، وبعدين قول للفصل عرفت إيه عن زميلك.' },
 figs: [
 { img: 'img-l4s1-p1.png', cap: { en: 'A woman standing beside a table where two men are talking. This is school or work.', ar: 'ست واقفة جنب ترابيزة وراجلين بيتكلموا. دي المدرسة أو الشغل.' } },
 { img: 'img-l4s1-p2.png', cap: { en: 'A family sitting together outside, a ball in front of them. This is home and family.', ar: 'عيلة قاعدين مع بعض برة، وكورة قدامهم. دي البيت والعيلة.' } },
 { img: 'img-l4s1-p3.png', cap: { en: 'Two women with cups of tea in a kitchen, talking. This is free time.', ar: 'ستين بكوبايات شاي في مطبخ وبيتكلموا. ده وقت الفراغ.' } },
 { img: 'img-l4s1-p4.png', cap: { en: 'Two men in a workshop, one holding a guitar. This is favourite things.', ar: 'راجلين في ورشة، واحد ماسك جيتار. دي الحاجات المفضلة.' } }
 ],
 note: { en: '', ar: 'الصور الأربعة من الجلسة.' } },

 { id: 'pics1', type: 'pics', src: 'session',
 title: { en: ': Making friends', ar: 'الوحدة 1: تكوين صداقات' },
 lead: { en: 'The unit opener. Four lessons: ask questions to get to know your classmates with the simple present, talk about your favourite things and answer with too and either, start conversations with people you do not know, and read and write about small talk. This session is the first two.', ar: 'بداية الجلسة أربع دروس: اسأل أسئلة تعرف بها زمايلك باستخدام المضارع البسيط، واتكلم عن حاجاتك المفضلة ورد بـ too و either، وابدأ كلام مع ناس ما تعرفهاش، واقرا واكتب عن الكلام العابر. والجلسة دي أول درسین.' },
 figs: [
 { img: 'img-l4s1-unit.png',
 cap: { en: 'Making friends.: ask questions to get to know your classmates using the simple present.: talk about your favourite things, and use responses with too and either to show what you have in common.', ar: 'الوحدة 1 تكوين صداقات. الدرس A: اسأل أسئلة تعرف بها زمايلك بالمضارع البسيط. الدرس B: اتكلم عن حاجاتك المفضلة، واستخدم too و either عشان توضح اللي بينكم من شبه.' } }
 ],
 },

 { id: 'pics2', type: 'pics', src: 'session-t',
 title: { en: 'How well do you know your new classmates?', ar: 'تعرف زمايلك الجدد قد إيه؟' },
 lead: { en: 'The survey page, and it is the heart. Four boxes, and each box asks about a different part of a person: your name, home and family, lifestyle, and friends. Write the questions for your partner, ask them, and keep the answers for the speaking stage.', ar: 'استبيان الجلسة وهي قلب الجلسة دي. أربع خانات، وكل خانة بتسأل عن جزء مختلف من الشخص: اسمك، والبيت والعيلة، وأسلوب حياتك، وأصحابك. اكتب الأسئلة لزميلك، واسأله، واحتفظ بالإجابات لمرحلة الكلام.' },
 figs: [
 { img: 'img-l4s1-survey.png',
 cap: { en: 'How well do you know your new classmates? Your name: what is your name, what does your name mean, are you named after someone, do you like your name, do you have a middle name. Home and family: where do you live, do you like your neighbourhood, do you live alone or with your family, where are your parents from. Lifestyle: are you a full-time student, what is your major, what do you do for a living, how do you get to work or class, how long does it take. Friends: do you often make friends online, what is your best friend like, what does your best friend do, what do you and your friends do when you get together.', ar: 'تعرف زمايلك الجدد قد إيه؟ اسمك: اسمك إيه، واسمك معناه إيه، ومتسمى على حد، وبتحب اسمك، وعندك اسم أوسط. البيت والعيلة: ساكن فين، وبتحب حيك، وساكن لوحدك ولا مع عيلتك، وأهلك منين. أسلوب حياتك: طالب متفرغ، وتخصصك إيه، وبتشتغل إيه، وبتروح الشغل أو الكلية إزاي، والطريق بياخد قد إيه. أصحابك: بتكوّن أصحاب أونلاين كتير، وأعز صاحب ليك شكله إيه، وبيعمل إيه، وبتعملوا إيه لما تتقابلوا.' } }
 ],
 },

 { id: 'clip1', type: 'clip', src: 'audio',
 title: { en: 'The recording: be or do, the short answers', ar: 'التسجيل: be ولا do، والإجابات القصيرة' },
 lead: { en: 'The recording. One question starts with be: Are you from a big family? The other starts with do or does: Do you have any brothers and sisters? Listen for the two short answers: Yes, I am and Yes, I do.', ar: 'التسجيل نفسه، مراجعة لنمطين من الأسئلة جنب بعض. سؤال يبدأ بـ be: Are you from a big family؟ وسؤال يبدأ بـ do أو does: Do you have any brothers and sisters؟ اسمع الإجابتين القصيرتين: Yes, I am و Yes, I do.' },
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

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: be or do', ar: 'القواعد: be ولا do' },
 lead: { en: 'Two question types. Who someone is, or how they are, uses be. What someone does uses do or does. The short answer repeats the verb of the question.', ar: 'نوعين سؤال. مين الشخص أو حاله: be. واللي بيعمله: do أو does. والإجابة القصيرة بتعيد فعل السؤال.' },
 rows: [
 { q: 'Are you from a big family? Yes, I am.',
 a: { en: 'be + person: the short answer repeats am, is or are.', ar: 'be + الشخص: الإجابة القصيرة بتعيد am أو is أو are.' } },
 { q: 'Do you have any brothers and sisters? Yes, I do.',
 a: { en: 'do + person + the plain verb: the short answer repeats do.', ar: 'do + الشخص + الفعل الأساسي: والإجابة بتعيد do.' } },
 { q: 'Does he go to college? Yes, he does.',
 a: { en: 'With he, she and it the question uses does and the verb loses its -s.', ar: 'مع he و she و it السؤال بـ does والفعل بيفقد الـ s.' } }
 ],
 rules: [
 { en: 'Who someone is, or how they are: be. What someone does: do or does.', ar: 'مين الشخص أو حاله: be. واللي بيعمله: do أو does.' },
 { en: "Short answers: Yes, I am. No, I'm not. Yes, I do. No, I don't. Yes, he does. No, he doesn't.", ar: "الإجابات القصيرة: Yes, I am و No, I'm not و Yes, I do و No, I don't و Yes, he does و No, he doesn't." }
 ] },

 { id: 'grammar2', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: the short answer with too and either', ar: 'القواعد: الرد القصير بـ too و either' },
 lead: { en: 'When you have something in common with someone, the answer is short. Too comes after a positive verb, either after a negative one. So am I and neither am I say the same thing in a more formal way.', ar: 'لما يبقى بينك وبين حد حاجة مشتركة، الرد بيبقى قصير. too بعد الفعل المثبت، و either بعد الفعل المنفي. و So am I و neither am I نفس المعنى بشكل أرقى.' },
 rows: [
 { q: 'I love shopping. I do too.',
 a: { en: 'The same positive: too, after am, do or can.', ar: 'نفس المثبت: too بعد am أو do أو can.' } },
 { q: "I don't watch much television. I don't either.",
 a: { en: 'The same negative: either, after the negative verb.', ar: 'نفس المنفي: either بعد الفعل المنفي.' } },
 { q: "I can't afford anything new. I can't either.",
 a: { en: "can't either, not can't too.", ar: "can't either، مش can't too." } },
 { q: "I'm not an animal lover. Neither am I.",
 a: { en: "Neither am I and I'm not either mean the same thing.", ar: "Neither am I و I'm not either نفس المعنى." } }
 ],
 rules: [
 { en: 'The same positive: I am too, I do too, I can too. So am I, so do I.', ar: 'نفس المثبت: I am too و I do too و I can too. و So am I و so do I.' },
 { en: "The same negative: I'm not either, I don't either, I can't either. Neither am I, neither do I.", ar: "نفس المنفي: I'm not either و I don't either و I can't either. و Neither am I و neither do I." }
 ] },

 { id: 'beorgame', type: 'game', src: 'auth',
 title: { en: 'Game: be, do or can?', ar: 'لعبة: be ولا do ولا can؟' },
 lead: { en: 'The deck\'s revision game, played here instead of on an outside site: the short answers with too and either, so am I, so do I, neither am I, neither do I.', ar: 'لعبة المراجعة بتاعة الديك، بتتلعب هنا بدل موقع برة: الردود القصيرة بـ too و either، زي so am I و so do I و neither am I و neither do I.' },
 rules: { en: 'Choose the answer that agrees with the sentence, then check. One point for each right answer, and you can play again.', ar: 'اختار الرد اللي يتفق مع الجملة، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني.' },
 qs: [
 {
  "q": "I am happy. Which answer agrees?",
  "o": ["So am I", "So do I", "Neither am I", "So can I"],
  "a": 0,
  "why": {
   "en": "The sentence uses be (am), so the agreeing answer uses be: So am I.",
   "ar": "الجملة فيها be (am)، فالرد المتفق بيستخدم be: So am I."
  }
 },
 {
  "q": "I love Egypt. Which answer agrees?",
  "o": ["So do I", "So am I", "Neither do I", "So can I"],
  "a": 0,
  "why": {
   "en": "Love is an ordinary verb, so the answer uses do: So do I.",
   "ar": "love فعل عادي، فالرد بيستخدم do: So do I."
  }
 },
 {
  "q": "I can speak English. Which answer agrees?",
  "o": ["So can I", "So do I", "So am I", "Neither can I"],
  "a": 0,
  "why": {
   "en": "The sentence uses can, so the answer uses can: So can I.",
   "ar": "الجملة فيها can، فالرد بيستخدم can: So can I."
  }
 },
 {
  "q": "I am not happy. Which answer agrees?",
  "o": ["Neither am I", "So am I", "Neither do I", "Me too"],
  "a": 0,
  "why": {
   "en": "The sentence is negative with be, so the agreeing answer is Neither am I.",
   "ar": "الجملة منفية بـ be، فالرد المتفق Neither am I."
  }
 },
 {
  "q": "I don't have a car. Which answer agrees?",
  "o": ["Neither do I", "Neither am I", "So do I", "So have I"],
  "a": 0,
  "why": {
   "en": "The sentence is negative with do, so the answer is Neither do I.",
   "ar": "الجملة منفية بـ do، فالرد Neither do I."
  }
 },
 {
  "q": "I can't swim. Which answer agrees?",
  "o": ["Neither can I", "Neither do I", "So can I", "Neither am I"],
  "a": 0,
  "why": {
   "en": "The sentence is negative with can, so the answer is Neither can I.",
   "ar": "الجملة منفية بـ can، فالرد Neither can I."
  }
 },
 {
  "q": "I have a brother. Which answer agrees?",
  "o": ["So do I", "So am I", "Neither do I", "So can I"],
  "a": 0,
  "why": {
   "en": "Have here is an ordinary verb in the present simple, so the answer is So do I.",
   "ar": "have هنا فعل عادي في المضارع البسيط، فالرد So do I."
  }
 },
 {
  "q": "I'm not from Cairo. Which answer agrees?",
  "o": ["Neither am I", "Neither do I", "So am I", "Me too"],
  "a": 0,
  "why": {
   "en": "The sentence is negative with be, so the answer is Neither am I.",
   "ar": "الجملة منفية بـ be، فالرد Neither am I."
  }
 },
 {
  "q": "I like football. Which answer agrees?",
  "o": ["So do I", "So am I", "Neither do I", "So like I"],
  "a": 0,
  "why": {
   "en": "Like is an ordinary verb, so the answer uses do: So do I.",
   "ar": "like فعل عادي، فالرد بيستخدم do: So do I."
  }
 },
 {
  "q": "I don't eat meat. Which answer agrees?",
  "o": ["Neither do I", "Neither am I", "So do I", "Me too"],
  "a": 0,
  "why": {
   "en": "The sentence is negative with do, so the answer is Neither do I.",
   "ar": "الجملة منفية بـ do، فالرد Neither do I."
  }
 }
 ] },

 { id: 'clip2', type: 'clip', src: 'audio',
 title: { en: 'The recording: Miranda answers six questions', ar: 'التسجيل: ميراندا بتجاوب ست أسئلة' },
 lead: { en: 'The recording. Miranda answers six questions about herself: her favourite season, music, going out on weeknights, pets, her family and her weekends. Listen for the questions she is answering, because the questions themselves are this session\'s next activity.', ar: 'التسجيل نفسه. ميراندا بتجاوب ست أسئلة عن نفسها: الفصل المفضل، والموسيقى، والخروج في أيام الأسبوع، والحيوانات، وعيلتها، والويك إند. اسمع هي بتجاوب على أنهي أسئلة، لأن الأسئلة نفسها هي نشاط الجلسة اللي بعد كده.' },
 audio: 'l4s1-a2.mp3',
 lines: [
 { en: 'What is your favourite season? Well, spring is nice, but it\'s not really my favourite. I like winter here. It\'s really cold, but it\'s sunny and the sky is blue every day.', ar: 'إيه فصلك المفضل؟ الربيع حلو، بس مش المفضل عندي بجد. أنا بحب الشتا هنا. بارد جداً، بس الشمس طالعة والسماء زرقا كل يوم.' },
 { en: 'What is your favourite band? Wow, that\'s a hard one. I listen to a lot of different music, but I like Toy. They\'re really good, and they\'re not very well known.', ar: 'إيه الباند المفضل؟ سؤال صعب. بسمع موسيقى كتير مختلفة، بس بحب توي. هما حلوين جداً، ومش مشهورين قوي.' },
 { en: 'Do you ever go out on weeknights? Not really. Sometimes after work I go out for dinner with a friend, but usually I just go straight home.', ar: 'بتخرج في أيام الأسبوع؟ مش كتير. ساعات بعد الشغل بخرج أتعشى مع صاحب، بس عادةً بروح البيت على طول.' },
 { en: 'Do you have any pets? Well, I live in an apartment and we can\'t have them there. But I love animals, so I\'d like a cat. My apartment\'s pretty small, so I have a goldfish.', ar: 'عندك حيوانات؟ ساكنة في شقة وما ينفعش نربيهم. بس بحب الحيوانات، فنفسي في قطة. الشقة صغيرة، فعندي سمكة.' },
 { en: 'How much time do you spend with your family? Actually, these days not much. My parents live about an hour from here by car, so I usually only see them on holidays. I call my mom every Sunday, though.', ar: 'بتقضي وقت قد إيه مع عيلتك؟ الأيام دي مش كتير. أهلي ساكنين على بعد ساعة بالعربية، فبشوفهم في المناسبات بس. بس بكلّم أمي كل حد.' },
 { en: 'What do you usually do on the weekends? Oh, I don\'t really do anything special. I usually meet up with a friend or two and we go out for coffee and chat. ', ar: 'بتعمل إيه عادةً في الويك إند؟ ما بعملش حاجة مميزة. عادةً بتقابل مع صاحب أو اتنين ونخرج نشرب قهوة ونتكلم. ساعات ليلة الجمعة أو السبت نروح كلوب ونرقص.' }
 ] },

 { id: 'clip3', type: 'clip', src: 'audio',
 title: { en: 'The recording: things in common', ar: 'التسجيل: حاجات مشتركة' },
 lead: { en: 'The recording. Three short conversations between friends who find out they agree. Listen for the four short answers: I\'m not either, I don\'t either, I do too, I can\'t either, and one I am too.', ar: 'التسجيل نفسه، الدرس B. تلات محادثات قصيرة بين أصحاب بيكتشفوا إنهم متفقين. اسمع الإجابات القصيرة: I\'m not either و I don\'t either و I do too و I can\'t either، وواحدة I am too.' },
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

 { id: 'talk', type: 'class', src: 'session',
 title: { en: 'Discuss the questions with your partner', ar: 'ناقش الأسئلة مع زميلك' },
 lead: { en: 'Six questions. These are the questions Miranda answered, so you have already heard one person\'s answers. Answer them yourself, then find one thing you and your partner have in common and say it with too or either.', ar: 'ست أسئلة دي نفس الأسئلة اللي ميراندا جاوبتها، فسمعت إجابات شخص واحد. جاوبها بنفسك، وبعدين لاقي حاجة مشتركة بينك وبين زميلك وقولها بـ too أو either.' },
 ask: ['Do you have any pets?', 'Do you ever go out on weeknights?', 'What\'s your favourite band?', 'What\'s your favourite season?', 'How much time do you spend with your family?', 'What do you usually do on the weekends?'],
 tell: ['Find one thing you and your partner have in common and say it: I do too, or I don\'t either.', 'Tell the class one difference between you and your partner.'] },

 {"id": "g1", "type": "game", "title": {"en": "Game: so am I, me too", "ar": "لعبة: so am I و me too"}, "lead": {"en": "The game. Each sentence on the left is said to you. Choose the answer this session teaches. One point for each right answer, and you can try again.", "ar": "لعبة الجلسة، بتتلعب هنا. كل جملة بتتقالك، واختار الإجابة اللي النص بيعلمها. نقطة لكل إجابة صح، وتقدر تعيد."}, "rules": {"en": "Four sentences. One right answer each. Your score is kept on this card.", "ar": "أربع جمل. إجابة صح واحدة لكل جملة. درجتك محفوظة على الكارت ده."}, "qs": [{"q": "I am happy.", "o": ["So do I.", "So am I.", "Neither am I."], "a": 1, "why": {"en": "am goes with am: So am I, or Me too.", "ar": "am بترد عليها am: So am I أو Me too."}}, {"q": "I love Egypt.", "o": ["I do too.", "I am too.", "So am I."], "a": 0, "why": {"en": "A verb in the simple present takes do: I do too, or So do I.", "ar": "الفعل في المضارع البسيط بياخد do: I do too أو So do I."}}, {"q": "I can speak English.", "o": ["So do I.", "Me neither.", "So can I."], "a": 2, "why": {"en": "can goes with can: So can I, or I can too.", "ar": "can بترد عليها can: So can I أو I can too."}}, {"q": "I am not happy.", "o": ["So am I.", "Neither am I.", "Me too."], "a": 1, "why": {"en": "A negative takes neither: Neither am I, or I am not either.", "ar": "النفي بياخد neither: Neither am I أو I am not either."}}]},
 {"id": "rp1", "type": "roleplay", "title": {"en": "Role-play: your first day in the class", "ar": "تمثيل: أول يوم في الكلاس"}, "lead": {"en": "The pair work. Two roles, five tasks each. Do them out loud with a partner, tick each one as you do it, then swap roles.", "ar": "شغل الزوجين في الجلسة، بيتعمل هنا. دورين وخمس مهام لكل دور. اعملوها بصوت عالي مع زميل، وعلّم على كل مهمة بعد ما تعملها، وبعدين اتبادلوا الأدوار."}, "rules": {"en": "Speak only in English. Use the phrases under each role. Tick a task only after you have said it.", "ar": "اتكلم إنجليزي بس. استخدم العبارات اللي تحت كل دور. علّم على المهمة بعد ما تقولها."}, "done": {"en": "Both roles done", "ar": "الدورين خلصوا"}, "hint": {"en": "Tick each task as you do it", "ar": "علّم على كل مهمة بعد ما تعملها"}, "roles": [{"role": "A: you are new in the class", "brief": "You do not know anyone here. You start the conversation.", "tasks": ["Say hello and ask if the seat is free.", "Ask if B is in this class too.", "Ask B whether they work or study.", "Answer B with Me too or I do too.", "Say goodbye using one of the phrases."], "phrases": ["Are you.?", "Do you.?", "Me too.", "I do too."]}, {"role": "B: you started last month", "brief": "Answer A, then ask one question back.", "tasks": ["Answer A's first question.", "Say whether you work or study.", "Ask A if they like music.", "Answer with I do too or I don't either.", "Say goodbye and give your name."], "phrases": ["I do too.", "I don't either.", "So do I.", "Neither do I."]}]},
 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Grammar: every question in the grammar part again, and say why each answer is right.', ar: 'قواعد: كل سؤال في جزء القواعد تاني، وقول ليه كل إجابة صح.' },
 { en: 'Prepare a short presentation: What is a friend?', ar: 'حضّر عرض قصير: إيه هو الصاحب؟' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: "Shadowing: every line in the Shadowing stage, slow first and then natural, until all of them are done.", ar: "التقليد الصوتي: كل سطر في مرحلة Shadowing بتاعة الجلسة دي، البطيء الأول وبعدين الطبيعي، لحد ما تخلصهم كلهم." },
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
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "be or do",
  "q": "___ you from a big family?",
  "o": [
   "Are",
   "Do",
   "Does",
   "Is"
  ],
  "a": 0,
  "why": "Who someone is, or where they are from, uses be: are you.",
  "ar": "السؤال عن الشخص نفسه أو مصدره بياخد be: are you.",
  "w": [
   "",
   "Do asks about an action or a habit, and there is no main verb here: you cannot say \"Do you from a big family?\".",
   "Does goes with he, she and it, not with you.",
   "Is goes with he, she and it. With you the form is are."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "be or do",
  "q": "___ you have any brothers and sisters?",
  "o": [
   "Do",
   "Are",
   "Does",
   "Is"
  ],
  "a": 0,
  "why": "What someone has is a verb of its own, so the question uses do: do you have.",
  "ar": "اللي حد عنده ده فعل لوحده، فالسؤال بياخد do: do you have.",
  "w": [
   "",
   "Are would need a noun or an adjective after it, not the verb have.",
   "Does goes with he, she and it, not with you.",
   "Is goes with he, she and it, and it cannot stand before have."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "be or do",
  "q": "___ he go to college?",
  "o": [
   "Does",
   "Do",
   "Is",
   "Are"
  ],
  "a": 0,
  "why": "He takes does, and the main verb goes back to its plain form: does he go.",
  "ar": "مع he بنستخدم does، والفعل الأساسي يرجع لصيغته الأصلية: does he go.",
  "w": [
   "",
   "Do goes with I, you, we and they. With he the form is does.",
   "Is cannot stand before a main verb such as go.",
   "Are goes with you, we and they, and it cannot stand before go either."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "be or do",
  "q": "\"Are you a full-time student?\" \"Yes, I ___.\"",
  "o": [
   "am",
   "do",
   "is",
   "are"
  ],
  "a": 0,
  "why": "The short answer repeats the verb of the question, and the question used are: yes, I am.",
  "ar": "الإجابة القصيرة بتعيد فعل السؤال، والسؤال كان بـ are: yes, I am.",
  "w": [
   "",
   "Do answers a question that used do, not one that used be.",
   "Is goes with he, she and it, not with I.",
   "Are becomes am when the answer is about I."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "be or do",
  "q": "\"Do you and your friends get together a lot?\" \"Yes, we ___.\"",
  "o": [
   "do",
   "are",
   "does",
   "did"
  ],
  "a": 0,
  "why": "The question used do, so the short answer repeats do: yes, we do.",
  "ar": "السؤال كان بـ do، فالإجابة القصيرة بتعيد do: yes, we do.",
  "w": [
   "",
   "Are would answer a question with be, and this question has a main verb.",
   "Does goes with he, she and it, not with we.",
   "Did is the past, and the question is about now."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "be or do",
  "q": "\"Does your sister live nearby?\" \"No, she ___.\"",
  "o": [
   "doesn't",
   "isn't",
   "don't",
   "aren't"
  ],
  "a": 0,
  "why": "The question used does, so the negative short answer is doesn't.",
  "ar": "السؤال كان بـ does، فالنفي القصير بيبقى doesn't.",
  "w": [
   "",
   "Isn't answers a question with be, and this one has the main verb live.",
   "Don't goes with I, you, we and they, not with she.",
   "Aren't goes with you, we and they, not with she."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "too / either",
  "q": "\"I love shopping.\" \"I ___.\"",
  "o": [
   "do too",
   "am too",
   "don't either",
   "can too"
  ],
  "a": 0,
  "why": "Love is a main verb, so the agreement uses do: I do too.",
  "ar": "love فعل أساسي، فالموافقة بتاخد do: I do too.",
  "w": [
   "",
   "Am too answers a sentence with be, and this sentence has the verb love.",
   "Don't either agrees with a negative sentence, and this one is positive.",
   "Can too answers a sentence with can, and this one has no can."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "too / either",
  "q": "\"I'm not an animal lover.\" \"___\"",
  "o": [
   "I'm not either.",
   "I'm not too.",
   "I don't either.",
   "I am too."
  ],
  "a": 0,
  "why": "A negative sentence with be takes I'm not either, or the more formal neither am I.",
  "ar": "جملة منفية بـ be بتاخد I'm not either، أو الأكثر رسمية neither am I.",
  "w": [
   "",
   "Too never follows a negative. After not the word is either.",
   "Don't either answers a negative with a main verb, and this sentence used be.",
   "I am too contradicts the speaker instead of agreeing with them."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "too / either",
  "q": "\"I can't afford anything new.\" \"___\"",
  "o": [
   "I can't either.",
   "I can't too.",
   "I don't either.",
   "I'm not either."
  ],
  "a": 0,
  "why": "The sentence is negative and uses can, so the agreement is I can't either.",
  "ar": "الجملة منفية وبها can، فالموافقة I can't either.",
  "w": [
   "",
   "Too cannot follow a negative. After not the word is either.",
   "Don't either answers a negative with a main verb, and this one used can.",
   "I'm not either answers a negative with be, and this one used can."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "too / either",
  "q": "\"I don't watch much television.\" \"___\"",
  "o": [
   "I don't either.",
   "I don't too.",
   "I do too.",
   "I'm not either."
  ],
  "a": 0,
  "why": "A negative with do takes I don't either, or neither do I.",
  "ar": "النفي بـ do بياخد I don't either، أو neither do I.",
  "w": [
   "",
   "Too cannot follow a negative. After not the word is either.",
   "I do too agrees with a positive sentence, and this one is negative.",
   "I'm not either answers a negative with be, and this one used do."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "too / either",
  "q": "Which sentence means the same as \"Me neither\"?",
  "o": [
   "Neither am I.",
   "So am I.",
   "I am too.",
   "Me too."
  ],
  "a": 0,
  "why": "Me neither agrees with a negative, and so does neither am I.",
  "ar": "Me neither بتوافق على جملة منفية، وكذلك neither am I.",
  "w": [
   "",
   "So am I agrees with a positive sentence.",
   "I am too agrees with a positive sentence.",
   "Me too agrees with a positive sentence."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "questions",
  "q": "Where ___ your mom work?",
  "o": [
   "does",
   "do",
   "is",
   "are"
  ],
  "a": 0,
  "why": "Your mom is one person, so the question takes does and work stays plain.",
  "ar": "مامتك شخص واحد، فالسؤال بياخد does و work تفضل زي ما هي.",
  "w": [
   "",
   "Do goes with I, you, we and they. Your mom is she.",
   "Is cannot stand before the main verb work.",
   "Are goes with you, we and they, and it cannot stand before work."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Family",
  "q": "My cousin has no brothers and sisters at all. She is an ___.",
  "o": [
   "only child",
   "old child",
   "only student",
   "alone child"
  ],
  "a": 0,
  "why": "A child with no brothers or sisters is an only child. The article is an because only starts with a vowel sound.",
  "ar": "الطفل اللي مفيش له إخوات هو an only child. وبنستخدم an لأن only بتبدأ بصوت متحرك.",
  "w": [
   "",
   "Old describes age, not how many children there are in the family.",
   "Student is about school. Here the sentence describes her place in the family.",
   "Alone is not used before child in English. The fixed phrase is only child."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Family",
  "q": "We have no school in July and August. Those two months are the summer ___.",
  "o": [
   "holidays",
   "weeknights",
   "errands",
   "seasons"
  ],
  "a": 0,
  "why": "The long break from school in summer is the summer holidays.",
  "ar": "الإجازة الطويلة من المدرسة في الصيف هي summer holidays.",
  "w": [
   "",
   "Weeknights are the evenings from Monday to Thursday, not two whole months.",
   "Errands are small jobs such as going to the bank or the shop.",
   "Summer is one of the seasons, but the break itself is the holiday."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Study",
  "q": "She has classes from nine to five every day and no job at all. She is a ___ student.",
  "o": [
   "full-time",
   "part-time",
   "only",
   "free-time"
  ],
  "a": 0,
  "why": "A student who studies all day and does not work is a full-time student.",
  "ar": "الطالب اللي بيدرس طول اليوم ومبيشتغلش هو full-time student.",
  "w": [
   "",
   "Part-time is the opposite: a few hours of study, often around a job.",
   "Only is about one thing and nothing else. It does not describe how many hours you study.",
   "Free-time is about the hours you are not working, not about a way of studying."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Study",
  "q": "He works in a shop in the morning and takes classes at night. He is a ___ student.",
  "o": [
   "part-time",
   "full-time",
   "weeknight",
   "holiday"
  ],
  "a": 0,
  "why": "Study that fits around a job is part-time study.",
  "ar": "الدراسة اللي بتتماشى مع شغل هي دراسة part-time.",
  "w": [
   "",
   "Full-time would mean classes all day and no job.",
   "Weeknight is a time of day, not a way of studying.",
   "Holiday is a break from study, not a way of studying."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Study",
  "q": "She studies English at university. English is her ___.",
  "o": [
   "major",
   "season",
   "band",
   "holiday"
  ],
  "a": 0,
  "why": "The main subject you study at university is your major.",
  "ar": "التخصص الأساسي اللي بتدرسه في الجامعة هو الـ major.",
  "w": [
   "",
   "A season is part of the year: spring, summer, autumn or winter.",
   "A band is a group of people who play music.",
   "A holiday is a day or a period when you do not work or study."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Free time",
  "q": "On Fridays my friends and I ___ at a café near the school.",
  "o": [
   "get together",
   "get up",
   "get home",
   "get on"
  ],
  "a": 0,
  "why": "To meet people and spend time with them is to get together.",
  "ar": "إنك تقابل ناس وتقضي وقت معاهم هو get together.",
  "w": [
   "",
   "Get up means to leave your bed in the morning.",
   "Get home means to arrive at your house.",
   "Get on is used with a bus or a train, or about a good relationship, not about meeting at a café."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Free time",
  "q": "I call my mother every Sunday and we ___ for an hour.",
  "o": [
   "catch up",
   "catch a bus",
   "catch a cold",
   "get up"
  ],
  "a": 0,
  "why": "To catch up is to talk to someone after a time apart and hear their news.",
  "ar": "catch up معناه تتكلم مع حد بعد فترة وتحكيله أخبارك.",
  "w": [
   "",
   "Catch a bus means to take a bus. You cannot do that on the phone.",
   "Catch a cold means to become ill with a cold.",
   "Get up is about leaving your bed, not about a phone call."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Free time",
  "q": "There is a small orange fish in a bowl in her room. It is a ___.",
  "o": [
   "goldfish",
   "season",
   "club",
   "holiday"
  ],
  "a": 0,
  "why": "A small orange fish kept in a bowl is a goldfish.",
  "ar": "السمكة الصغيرة البرتقالية اللي بتتحط في طاسة هي goldfish.",
  "w": [
   "",
   "A season is one of the four parts of the year.",
   "A club is a group of people who meet to do something together.",
   "A holiday is a day or a period when you do not work or study."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Free time",
  "q": "Spring, summer, autumn and winter are the four ___ of the year.",
  "o": [
   "seasons",
   "holidays",
   "weeknights",
   "bands"
  ],
  "a": 0,
  "why": "The four parts of the year are the seasons.",
  "ar": "الأربع أجزاء بتاعة السنة هي seasons.",
  "w": [
   "",
   "Holidays are days off. Spring and winter are not days off.",
   "Weeknights are evenings in the working week.",
   "Bands are groups of musicians."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Things in common",
  "q": "Every time a cat comes near me, I sneeze and my eyes water. I am ___ to cats.",
  "o": [
   "allergic",
   "broke",
   "noisy",
   "strict"
  ],
  "a": 0,
  "why": "When something makes you sneeze or makes your eyes water, you are allergic to it.",
  "ar": "لما حاجة بتخليك تعطس أو عينك تدمع، تبقى allergic ليها.",
  "w": [
   "",
   "Broke means you have no money.",
   "Noisy describes a place or a thing that makes a lot of sound. It is not used with to.",
   "Strict describes a person who insists on the rules."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Things in common",
  "q": "I cannot come to the café this week. I have no money at all. I am completely ___.",
  "o": [
   "broke",
   "allergic",
   "noisy",
   "strict"
  ],
  "a": 0,
  "why": "To be broke is to have no money at all.",
  "ar": "تكون broke يعني مفيش معاك فلوس خالص.",
  "w": [
   "",
   "Allergic is about a bad reaction to something, not about money.",
   "Noisy is about sound.",
   "Strict is about a person and the rules they insist on."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Things in common",
  "q": "The dog next door barks from morning to night. It is very ___.",
  "o": [
   "noisy",
   "broke",
   "allergic",
   "strict"
  ],
  "a": 0,
  "why": "A thing that makes a lot of sound is noisy.",
  "ar": "الحاجة اللي بتعمل صوت كتير هي noisy.",
  "w": [
   "",
   "Broke is about having no money.",
   "Allergic is about a bad reaction to something.",
   "Strict describes a person who insists on the rules, not a dog that barks."
  ]
 }
]
};

/* ---------- 3. LISTENING ---------- */
/* A conversation written for the platform. The recording. */
window.LISTEN = {
 "title": {
  "en": "Listening: two new classmates",
  "ar": "الاستماع: زميلين جداد"
 },
 "lead": {
  "en": "A new conversation: two people meet on the first day of a class and find out what they have in common.",
  "ar": "محادثة جديدة مكتوبة للجلسة دي: شخصين بيتقابلوا أول يوم في كلاس ويعرفوا إيه اللي بينهم من شبه. وهي مش التسجيل؛ التسجيلات في المحاضرة."
 },
 "src": {
  "en": "Written for this session, using be and do questions, the short answers, and the responses with too and either from the lecture. It is recorded: Salma and Ziad are two different voices, a woman and a man, so you can tell who is speaking with your eyes shut.",
  "ar": "مكتوبة للجلسة دي، وبتستخدم أسئلة be و do، والإجابات القصيرة، والردود بـ too و either من المحاضرة. وهي متسجلة: سلمى وزياد بصوتين مختلفين، ست وراجل، فتقدر تعرف مين اللي بيتكلم وعينك مقفولة."
 },
 "people": {
  "Salma": {
   "en": "Salma",
   "ar": "سلمى"
  },
  "Ziad": {
   "en": "Ziad",
   "ar": "زياد"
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
    "en": "It is the first day of a new class. Salma and Ziad sit next to each other and ask questions to get to know each other. Listen for three things: what Ziad does, what they both like, and the one thing they both do not do.",
    "ar": "أول يوم في كلاس جديد. سلمى وزياد قاعدين جنب بعض وبيسألوا أسئلة عشان يتعرفوا. اسمع تلات حاجات: زياد بيعمل إيه، وإيه اللي الاتنين بيحبوه، والحاجة الواحدة اللي الاتنين ما بيعملوهاش."
   },
   "phrase": "Hi, is this seat free? Are you in this class too?",
   "line": "l01",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"Are you\" runs together as /əjə/, and the question rises on \"too\".",
    "ar": "«Are you» بتتقال /əjə/، والسؤال بيطلع عند too."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلمات بتتصل إزاي"
   },
   "body": {
    "en": "Three joins. First, \"do you\" runs together as /dʒə/, so \"Do you work?\" sounds like \"Dja work?\" and \"What do you do?\" like \"Whadja do?\". Second, \"are you\" is weak too: /əjə/, so \"Are you a student?\" comes out almost as one word. Third, the answer is short and it leans on the same verb: \"Yes, I do\", \"No, I'm not\", \"I do too\", \"I don't either\". The verb in the answer is the verb you heard in the question.",
    "ar": "تلات وصلات. الأول: do you بتتصل /dʒə/، فـ Do you work؟ بتتقال Dja work؟ و What do you do؟ بتتقال Whadja do؟. التاني: are you ضعيفة كمان /əjə/، فـ Are you a student؟ بتطلع تقريباً كلمة واحدة. التالت: الإجابة قصيرة وبتتسند على نفس الفعل: Yes, I do و No, I'm not و I do too و I don't either. والفعل في الإجابة هو نفسه اللي سمعته في السؤال."
   },
   "phrase": "I'm Salma. Do you work, or are you a full-time student?",
   "line": "l03",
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
    "en": "\"Do you\" runs together as /dʒə/, so \"Do you work\" sounds like \"Dja work\".",
    "ar": "«Do you» بتتقال /dʒə/، فـ Do you work بتسمعها Dja work."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The answers",
    "ar": "الإجابات"
   },
   "body": {
    "en": "Listen for the moment one of them says \"me too\" or \"I don't either\". That is the point of the whole lesson: you ask, you listen, and then you say what you have in common.",
    "ar": "اسمع اللحظة اللي واحد فيهم بيقول me too أو I don't either. دي فكرة الدرس كله: بتسأل، وتسمع، وبعدين تقول إيه اللي بينكم من شبه."
   },
   "phrase": "I don't either. Not before coffee.",
   "line": "l08",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "The stress falls on \"either\", and \"don't\" stays weak before it: I don't EIther.",
    "ar": "النبرة على either، و«don't» بتفضل ضعيفة قبلها: I don't EIther."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "l4s1-listen.mp3",
  "note": {
   "en": "Salma and Ziad meet on the first day of an evening class. Ten lines.",
   "ar": "سلمى وزياد اتقابلوا أول يوم في كلاس مسائي. عشر سطور."
  },
  "lines": [
   {
    "id": "l01",
    "start": 0,
    "end": 3.84,
    "who": "Salma",
    "text": "Hi, is this seat free? Are you in this class too?",
    "ar": "أهلاً، الكرسي ده فاضي؟ إنت في الكلاس ده كمان؟",
    "tip": {
     "en": "Are you is weak: /əjə/.",
     "ar": "Are you ضعيفة: /əjə/."
    }
   },
   {
    "id": "l02",
    "start": 4.29,
    "end": 8.13,
    "who": "Ziad",
    "text": "Yes, I am. It's my first day. My name's Ziad.",
    "ar": "أيوه. ده أول يوم ليا. اسمي زياد.",
    "tip": {
     "en": "Yes, I am: the short answer repeats am.",
     "ar": "Yes, I am: الإجابة القصيرة بتعيد am."
    }
   },
   {
    "id": "l03",
    "start": 8.58,
    "end": 13.02,
    "who": "Salma",
    "text": "I'm Salma. Do you work, or are you a full-time student?",
    "ar": "أنا سلمى. بتشتغل ولا طالب متفرغ؟",
    "tip": {
     "en": "Do you joins: /dʒə/.",
     "ar": "Do you بتتصل: /dʒə/."
    }
   },
   {
    "id": "l04",
    "start": 13.47,
    "end": 17.43,
    "who": "Ziad",
    "text": "I work in the morning, so I'm a part-time student. What about you?",
    "ar": "بشتغل الصبح، فأنا طالب جزء من الوقت. وإنتي؟",
    "tip": {
     "en": "What about you rises at the end.",
     "ar": "What about you بترتفع في الآخر."
    }
   },
   {
    "id": "l05",
    "start": 17.88,
    "end": 22,
    "who": "Salma",
    "text": "Me too. I'm a nurse, and I study here in the evening.",
    "ar": "وأنا كمان. أنا ممرضة، وبدرس هنا بالليل.",
    "tip": {
     "en": "Me too: the same, in two words.",
     "ar": "Me too: نفس الحاجة في كلمتين."
    }
   },
   {
    "id": "l06",
    "start": 22.45,
    "end": 25.89,
    "who": "Ziad",
    "text": "Do you like music? I listen to a lot of music when I drive.",
    "ar": "بتحبي الموسيقى؟ أنا بسمع موسيقى كتير وأنا بسوق.",
    "tip": {
     "en": "Do you again: /dʒə/.",
     "ar": "Do you تاني: /dʒə/."
    }
   },
   {
    "id": "l07",
    "start": 26.34,
    "end": 30.7,
    "who": "Salma",
    "text": "I do too. But I don't like loud music in the morning.",
    "ar": "وأنا كمان. بس ما بحبش الموسيقى العالية الصبح.",
    "tip": {
     "en": "I do too, then the negative: don't like.",
     "ar": "I do too، وبعدها النفي: don't like."
    }
   },
   {
    "id": "l08",
    "start": 31.15,
    "end": 33.71,
    "who": "Ziad",
    "text": "I don't either. Not before coffee.",
    "ar": "وأنا كمان لأ. مش قبل القهوة.",
    "tip": {
     "en": "I don't either agrees with a negative.",
     "ar": "I don't either موافقة على نفي."
    }
   },
   {
    "id": "l09",
    "start": 34.16,
    "end": 38.16,
    "who": "Salma",
    "text": "Are you good at English? I'm not, but I'm trying.",
    "ar": "إنت شاطر في الإنجليزي؟ أنا لأ، بس بحاول.",
    "tip": {
     "en": "I'm not: the short negative answer.",
     "ar": "I'm not: الإجابة المنفية القصيرة."
    }
   },
   {
    "id": "l10",
    "start": 38.61,
    "end": 42.17,
    "who": "Ziad",
    "text": "I'm not either. That's why we are here, right?",
    "ar": "وأنا كمان لأ. عشان كده احنا هنا، صح؟",
    "tip": {
     "en": "I'm not either, then a short question: right?",
     "ar": "I'm not either، وبعدها سؤال قصير: right؟"
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "Where are Salma and Ziad?",
   "o": [
    "In a class, on the first day",
    "In a cafe, at lunch",
    "At work, in the morning"
   ],
   "a": 0,
   "why": {
    "en": "Ziad says: it's my first day.",
    "ar": "زياد بيقول: it's my first day."
   }
  },
  {
   "id": "q2",
   "q": "What does Ziad do in the morning?",
   "o": [
    "He works",
    "He studies",
    "He sleeps"
   ],
   "a": 0,
   "why": {
    "en": "I work in the morning, he says.",
    "ar": "بيقول: I work in the morning."
   }
  },
  {
   "id": "q3",
   "q": "Is Ziad a full-time student?",
   "o": [
    "No, he is a part-time student",
    "Yes, he is",
    "He is not a student"
   ],
   "a": 0,
   "why": {
    "en": "So I'm a part-time student.",
    "ar": "فأنا طالب جزء من الوقت."
   }
  },
  {
   "id": "q4",
   "q": "What is Salma's job?",
   "o": [
    "She is a nurse",
    "She is a teacher",
    "She is a driver"
   ],
   "a": 0,
   "why": {
    "en": "I'm a nurse, and I study here in the evening.",
    "ar": "أنا ممرضة، وبدرس هنا بالليل."
   }
  },
  {
   "id": "q5",
   "q": "What do they both like?",
   "o": [
    "Music",
    "Loud music in the morning",
    "Coffee before class"
   ],
   "a": 0,
   "why": {
    "en": "I do too, Salma says about music.",
    "ar": "سلمى بتقول I do too عن الموسيقى."
   }
  },
  {
   "id": "q6",
   "q": "What do they both not like?",
   "o": [
    "Loud music in the morning",
    "Music when driving",
    "English classes"
   ],
   "a": 0,
   "why": {
    "en": "I don't like loud music in the morning. I don't either.",
    "ar": "ما بحبش الموسيقى العالية الصبح. وأنا كمان."
   }
  },
  {
   "id": "q7",
   "q": "Who is good at English?",
   "o": [
    "Neither of them",
    "Salma",
    "Ziad"
   ],
   "a": 0,
   "why": {
    "en": "I'm not, and I'm not either: neither of them is.",
    "ar": "I'm not و I'm not either: ولا واحد فيهم."
   }
  },
  {
   "id": "q8",
   "q": "How does Salma answer \"Do you work\"?",
   "o": [
    "Me too",
    "I don't either",
    "So am I"
   ],
   "a": 0,
   "why": {
    "en": "She is a nurse, so she says me too.",
    "ar": "هي ممرضة، فبتقول me too."
   }
  },
  {
   "id": "q9",
   "q": "In \"Do you work?\", how do the two words sound?",
   "o": [
    "Like one word: /dʒə/",
    "Like two clear words",
    "Like \"do you\" slowly"
   ],
   "a": 0,
   "why": {
    "en": "Do you runs together in fast speech.",
    "ar": "Do you بتتصل في الكلام السريع."
   }
  },
  {
   "id": "q10",
   "q": "Which answer agrees with a negative?",
   "o": [
    "I don't either",
    "I do too",
    "Me too"
   ],
   "a": 0,
   "why": {
    "en": "Either agrees with a negative; too agrees with a positive.",
    "ar": "either للاتفاق على نفي، و too للاتفاق على مثبت."
   }
  }
 ]
};

/* ---------- 4. READING ---------- */
/* The text retells Miranda's six answers from The recording. No new events. */
window.READING = {
 pass: 0.6,
 title: { en: 'Miranda answers six questions', ar: 'ميراندا بتجاوب ست أسئلة' },
 text: [
 'Miranda lives in an apartment in a cold city, and she answered six questions about herself. Her favourite season is not spring: she likes winter, because it is cold but sunny and the sky is blue every day. She listens to a lot of different music and she likes a band called Toy, who are good but not very well known. She does not really have a favourite band.',
 'She does not often go out on weeknights. Sometimes she goes out for dinner with a friend after work, but usually she goes straight home, gets home at seven or eight, has dinner and watches TV. She cannot have a pet in her apartment, so she has a goldfish, and she would like a cat one day.',
 'She does not spend much time with her family these days. Her parents live about an hour away by car, so she sees them on holidays, but she calls her mother every Sunday and they catch up. On the weekends she does nothing special: she meets a friend for coffee, and sometimes on Friday or Saturday night they have dinner together and talk about their week.'
 ],
 qs: [
 { id: 'r1', q: 'What is Miranda\'s favourite season?',
 o: ['Winter', 'Spring', 'Summer'], a: 0,
 why: { en: 'She likes winter: cold, but sunny.', ar: 'بتحب الشتا: بارد بس مشمس.' } },
 { id: 'r2', q: 'Does she have a favourite band?',
 o: ['No, she doesn\'t really have one', 'Yes, Toy', 'Yes, a band from her city'], a: 0,
 why: { en: 'She likes Toy but says she does not have a favourite.', ar: 'بتحب توي بس بتقول مفيش باند مفضل.' } },
 { id: 'r3', q: 'What does she usually do after work?',
 o: ['She goes straight home', 'She calls her mother', 'She visits her parents'], a: 0,
 why: { en: 'Usually I just go straight home.', ar: 'عادةً بروح البيت على طول.' } },
 { id: 'r4', q: 'Why does she have a goldfish and not a cat?',
 o: ['Her apartment is small and she cannot have pets', 'She does not like cats', 'A cat is too expensive'], a: 0,
 why: { en: 'They cannot have pets there, and the apartment is small.', ar: 'ما ينفعش يربوا حيوانات هناك، والشقة صغيرة.' } },
 { id: 'r5', q: 'How often does she see her parents?',
 o: ['On holidays', 'Every weekend', 'Every Sunday'], a: 0,
 why: { en: 'She sees them on holidays but calls her mother every Sunday.', ar: 'بتشوفهم في المناسبات بس بتكلم أمها كل حد.' } },
 { id: 'r6', q: 'What does she do on Saturday night sometimes?',
 o: ['She has dinner with a friend', 'She studies English', 'She visits her parents'], a: 0,
 why: { en: 'Sometimes she has dinner with a friend at the weekend.', ar: 'ساعات بتتعشى مع صاحبتها في الويك إند.' } }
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
/* Every line is a sentence from the recording, in the order it is spoken. */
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
 src: { en: 'Lines from the recording you heard in the lecture, in the order they are spoken. The recording has no pause between the conversations, so the model for each line is the device voice; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في المحاضرة، بالترتيب. التسجيل مفيهوش وقفة بين المحادثات، فالموديل بصوت الجهاز؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 2 ---------- */
/* Session 2 of Level 4 stays in: the contractions of be, do and does questions, and the responses
 with too and either, then the listening about Eve and Chris. Read from the Level 4 Session 2 session. */
window.PREP = {
 "next": 2,
 "vocab": [
  {
   "en": "major",
   "ar": "التخصص",
   "pct": 100,
   "ex": "We are English majors.",
   "src": "session"
  },
  {
   "en": "only child",
   "ar": "وحيد",
   "pct": 90,
   "ex": "I am an only child.",
   "src": "session"
  },
  {
   "en": "full-time job",
   "ar": "شغل كامل",
   "pct": 80,
   "ex": "Do you have a full-time job?",
   "src": "session"
  },
  {
   "en": "for a living",
   "ar": "كشغل",
   "pct": 70,
   "ex": "What does your neighbour do for a living?",
   "src": "session"
  },
  {
   "en": "nearby",
   "ar": "قريب",
   "pct": 60,
   "ex": "Does your best friend live nearby?",
   "src": "session"
  },
  {
   "en": "live alone",
   "ar": "ساكن لوحدك",
   "pct": 50,
   "ex": "Do you live alone?",
   "src": "session"
  },
  {
   "en": "weekends",
   "ar": "الويك إند",
   "pct": 40,
   "ex": "What do you do on weekends?",
   "src": "session"
  },
  {
   "en": "in common",
   "ar": "مشترك",
   "pct": 30,
   "ex": "What do these friends have in common?",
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
   "q": "Which word means \"التخصص\"?",
   "o": [
    "only child",
    "for a living",
    "full-time job",
    "major"
   ],
   "a": 3,
   "why": {
    "en": "major means التخصص.",
    "ar": "major معناها التخصص."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"وحيد\"?",
   "o": [
    "full-time job",
    "only child",
    "major",
    "for a living"
   ],
   "a": 1,
   "why": {
    "en": "only child means وحيد.",
    "ar": "only child معناها وحيد."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"شغل كامل\"?",
   "o": [
    "for a living",
    "full-time job",
    "major",
    "only child"
   ],
   "a": 1,
   "why": {
    "en": "full-time job means شغل كامل.",
    "ar": "full-time job معناها شغل كامل."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"كشغل\"?",
   "o": [
    "full-time job",
    "only child",
    "for a living",
    "major"
   ],
   "a": 2,
   "why": {
    "en": "for a living means كشغل.",
    "ar": "for a living معناها كشغل."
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
   "who": "Rami",
   "text": "What do you do for a living?",
   "ar": "بتشتغل إيه؟",
   "audio": "prep-l4s1-s01.mp3"
  },
  {
   "who": "Yasmin",
   "text": "I have a full-time job nearby. I live alone.",
   "ar": "عندي شغل فُل تايم قريب. ساكنة لوحدي.",
   "audio": "prep-l4s1-s02.mp3"
  },
  {
   "who": "Rami",
   "text": "I am an only child. On weekends I rest.",
   "ar": "أنا وحيد. في الويكند برتاح.",
   "audio": "prep-l4s1-s03.mp3"
  },
  {
   "who": "Yasmin",
   "text": "We have that in common.",
   "ar": "إحنا مشتركين في ده.",
   "audio": "prep-l4s1-s04.mp3"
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
   "en": "2 people speak: Rami and Yasmin.",
   "ar": "2 أشخاص بيتكلموا: Rami و Yasmin."
  }
 },
 "marks": [
  "major",
  "only child",
  "full-time job",
  "for a living",
  "nearby",
  "live alone",
  "weekends",
  "in common"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Rami",
    "Yasmin",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Rami speaks first.",
    "ar": "Rami هو أول من يتكلم."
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
    "en": "Two people speak: Rami and Yasmin.",
    "ar": "شخصان يتكلمان: Rami وYasmin."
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
  "file": "l4s1-prep-v2.mp4",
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
    "en": "L3S7, L3S6",
    "ar": "جلسات فاتت"
   },
   "items": [
    {
     "id": "l3s7-l3s6-l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    },
    {
     "id": "l3s7-l3s6-l3s5-l3s4-l3s3-g2",
     "q": "A crêpe is a kind of ___.",
     "o": [
      "dessert",
      "a dessert",
      "desserts",
      "the dessert"
     ],
     "a": 0,
     "why": {
      "en": "No article after a kind of.",
      "ar": "بدون أداة بعد a kind of."
     }
    },
    {
     "id": "l3s7-l3s6-l3s5-l3s4-l3s3-g3",
     "q": "A crêpe is kind of ___ a pancake.",
     "o": [
      "like",
      "as",
      "of",
      "from"
     ],
     "a": 0,
     "why": {
      "en": "The fixed phrase is kind of like.",
      "ar": "العبارة الثابتة هي kind of like."
     }
    },
    {
     "id": "l3s6-l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "L3S5, L3S4",
    "ar": "جلسات أقدم"
   },
   "items": [
    {
     "id": "l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    },
    {
     "id": "l3s5-l3s4-l3s3-g2",
     "q": "A crêpe is a kind of ___.",
     "o": [
      "dessert",
      "a dessert",
      "desserts",
      "the dessert"
     ],
     "a": 0,
     "why": {
      "en": "No article after a kind of.",
      "ar": "بدون أداة بعد a kind of."
     }
    },
    {
     "id": "l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    },
    {
     "id": "l3s4-l3s3-g2",
     "q": "A crêpe is a kind of ___.",
     "o": [
      "dessert",
      "a dessert",
      "desserts",
      "the dessert"
     ],
     "a": 0,
     "why": {
      "en": "No article after a kind of.",
      "ar": "بدون أداة بعد a kind of."
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "L3S3, L3S2",
    "ar": "مستويات أقدم"
   },
   "items": [
    {
     "id": "l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    },
    {
     "id": "l3s3-g2",
     "q": "A crêpe is a kind of ___.",
     "o": [
      "dessert",
      "a dessert",
      "desserts",
      "the dessert"
     ],
     "a": 0,
     "why": {
      "en": "No article after a kind of.",
      "ar": "بدون أداة بعد a kind of."
     }
    },
    {
     "id": "l3s2-l3s1-l2s7-g1",
     "q": "I ___ wear a suit to work. It is the rule.",
     "o": [
      "have to",
      "has to",
      "having to",
      "am have to"
     ],
     "a": 0,
     "why": {
      "en": "I takes have to: I have to wear a suit.",
      "ar": "I تأخذ have to: I have to wear a suit."
     }
    }
   ]
  }
 }
};
