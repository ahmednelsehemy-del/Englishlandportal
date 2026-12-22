/* Level 4, Session 5. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l4s5';
window.SESSION_LEVEL = 4;
window.SESSION_N = 5;
/* English Land, Level 4, Session 5.: Health.: healthy living, and: unhealthy
 habits and aches and pains.
 src: "session" = from Session5-lvl4.file, "session-t" = transcribed from a picture,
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
 n: 5,
 title: { en: 'Healthy living, and unhealthy habits', ar: 'حياة صحية، وعادات مش صحية' },
 unit: { en: 'Health — healthy living and unhealthy habits', ar: 'الوحدة 3: الصحة — الدرس A: حياة صحية، والدرس B: عادات مش صحية' }
 },
 sessions: [
 { n: 1, title: { en: 'Making friends: getting to know you', ar: 'نتعرف على بعض' }, src: 'session' },
 { n: 2, title: { en: 'Starting a conversation', ar: 'إزاي تبدأ كلام' }, src: 'session' },
 { n: 3, title: { en: 'Compliments, and saying no nicely', ar: 'المجاملة، والرفض بلطف' }, src: 'session' },
 { n: 5, title: { en: 'Healthy living, and unhealthy habits', ar: 'حياة صحية، وعادات مش صحية' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: homework, then things in common', ar: 'التحضير: الواجب، وبعدها حاجات مشتركة' },
 lead: { en: 'This session checks the homework from Session 3 first, with the words on its own page: music, running, photography, fashion, technology, water sports, pets. Then it plays a game about things in common. Ask each other about these, and find the one thing you share.', ar: 'الجلسة بيصحح واجب الجلسة 3 الأول، وبكلمات صفحته: music و running و photography و fashion و technology و water sports و pets. وبعدها بيلعبوا لعبة عن الحاجات المشتركة. اسألوا بعض عن دول، ولاقوا الحاجة الواحدة اللي بينكم.' },
 ask: ['Are you into music? What kind?', 'Do you run, or do any water sports?', 'Do you take photos, or do you follow fashion?', 'Do you have any pets?', 'What technology do you use every day?'],
 tell: ['Find one thing the whole group has in common, and say it in one sentence.', 'Then tell the class which of these is the most popular in the room.'] },

 { id: 'pics1', type: 'pics', src: 'session-t',
 title: { en: 'Before you begin: how do you stay healthy?', ar: 'قبل ما تبدأ: إنت بتحافظ على صحتك إزاي؟' },
 lead: { en: 'The opening page for. Six pictures and six things people do to stay healthy. Match each picture to the thing it shows, then answer for yourself: which of these do you do, and what else can you do?', ar: 'بداية الجلسة في الجلسة. ست صور وست حاجات بيعملها الناس عشان يفضلوا أصحاء. وصّل كل صورة بالحاجة اللي بتوريها، وبعدها جاوب عن نفسك: أنهي واحدة منهم بتعملها، وإيه تاني تقدر تعمله؟' },
 figs: [
 { img: 'img-l4s5-stayhealthy.png',
 cap: { en: 'The pictures are eating a salad, lifting weights, playing basketball, stretching, sleeping, and getting a checkup. The six things are Eat plenty of fruits and vegetables. / Go to the gym and work out. / Play sports. / Take regular breaks to cope with stress. / Sleep at least seven hours a night. / Get a checkup once a year.', ar: 'الصور هي أكل سلطة، ورفع أثقال، ولعب باسكت، وتمدد، ونوم، وكشف عند الدكتور. والست حاجات هي Eat plenty of fruits and vegetables. و Go to the gym and work out. و Play sports. و Take regular breaks to cope with stress. و Sleep at least seven hours a night. و Get a checkup once a year.' } }
 ],
 },

 { id: 'clip1', type: 'clip', src: 'audio',
 title: { en: 'The recording: six people on the street', ar: 'التسجيل: ست أشخاص في الشارع' },
 lead: { en: 'The recording. Six people answer one question: are you doing anything to stay healthy? Listen for who is healthy and who is not, and for the grammar they use to say it: I don\'t eat red meat at all, I\'m doing karate, I\'m not getting any exercise.', ar: 'التسجيل نفسه. ست أشخاص بيجاوبوا على سؤال واحد: بتعمل حاجة عشان تفضل صحي؟ اسمع مين صحي ومين لأ، واسمع القواعد اللي بيستخدموها: I don\'t eat red meat at all و I\'m doing karate و I\'m not getting any exercise.' },
 audio: 'l4s5-a1.mp3',
 lines: [
 { en: 'Well, I generally don\'t eat a lot of junk food, and I don\'t eat red meat at all.', ar: 'أنا عموماً ما باكلش أكل سريع كتير، وما باكلش لحمة حمراء خالص.' },
 { en: 'And right now I\'m doing karate. It\'s getting me in shape quick.', ar: 'ودلوقتي بتدرب كاراتيه. بيدخلني في الفورمة بسرعة.' },
 { en: 'Not really. I kind of eat everything I want. I don\'t do anything to stay in shape. I\'m just lucky, I guess.', ar: 'مش أوي. باكل كل اللي أنا عايزاه. ما بعملش حاجة عشان أفضل في الفورمة. أنا محظوظة بس.' },
 { en: 'Um, to be honest, I\'m not doing anything right now. I\'m studying for exams this month, so I\'m eating a lot of snacks, and I\'m not getting any exercise at all.', ar: 'بصراحة أنا ما بعملش حاجة دلوقتي. بذاكر للامتحانات الشهر ده، فباكل سناكس كتير، وما بعملش أي رياضة خالص.' },
 { en: 'Um, right now I\'m trying to lose weight before my school reunion, so I\'m drinking these diet drinks for dinner.', ar: 'دلوقتي بحاول أخس قبل حفلة زمايل المدرسة، فبشرب مشروبات دايت على العشاء.' },
 { en: 'Well, I walk everywhere I go because I don\'t have a car, so I think I get enough exercise.', ar: 'أنا بمشي في كل حتة بروحها لأن معنديش عربية، فأظن باخد رياضة كفاية.' },
 { en: 'Yeah, we exercise six days a week. We go swimming every other day, and in between we go to the gym.', ar: 'أيوه، بنتمرن ست أيام في الأسبوع. بنروح نسبح يوم بعد يوم، وبينهم بنروح الجيم.' },
 { en: 'And once in a while we go hiking.', ar: 'ومن وقت للتاني بنروح نمشي في الجبال.' }
 ] },

 { id: 'clip2', type: 'clip', src: 'audio',
 title: { en: 'The recording: four unhealthy habits', ar: 'التسجيل: أربع عادات مش صحية' },
 lead: { en: 'The recording. Four people name one unhealthy habit each: fast food at the desk, eight cups of coffee, video games all night, and too much television. Listen for what each one says they want to do about it: cut down, give up, or drink more water.', ar: 'التسجيل نفسه. أربعة أشخاص كل واحد بيسمي عادة مش صحية: أكل سريع على المكتب، وتمانية كوبايات قهوة، وألعاب فيديو ليل كامل، وتلفزيون كتير. اسمع كل واحد بيقول عايز يعمل إيه: يقلل، أو يبطل، أو يشرب مياه أكتر.' },
 audio: 'l4s5-a2.mp3',
 lines: [
 { en: 'Well, sometimes I don\'t have time to eat a healthy lunch. Like today, I\'m eating at my desk and I\'m having fast food.', ar: 'ساعات معنديش وقت أكل غدا صحي. زي النهاردة، باكل على مكتبي وباكل أكل سريع.' },
 { en: 'I know it\'s bad, but I don\'t have time for anything else. I really want to cut down on fast food.', ar: 'عارف إنه وحش، بس معنديش وقت لحاجة تانية. عايز أقلل الأكل السريع بجد.' },
 { en: 'I\'m drinking too much coffee these days. I think it\'s because we\'re so stressed at work.', ar: 'بشرب قهوة كتير الأيام دي. أظن لأننا مضغوطين قوي في الشغل.' },
 { en: 'So yeah, I\'m drinking like eight cups a day. That\'s a lot, I know. So yeah, I need to give up coffee.', ar: 'فأيوه، بشرب تقريباً تمانية كوبايات في اليوم. ده كتير، أنا عارفة. فعايزة أبطل قهوة.' },
 { en: 'Well, I don\'t think I have any unhealthy habits, but my mom thinks I spend too much time playing video games.', ar: 'أنا مش فاكر عندي عادات وحشة، بس أمي شايفة إني بقضي وقت كتير في ألعاب الفيديو.' },
 { en: 'Like on the weekends, I often play them all night. Right now, I\'m playing this new game with my brother.', ar: 'زي في الويك إند، كتير بلعب طول الليل. دلوقتي بلعب اللعبة الجديدة دي مع أخويا.' },
 { en: 'Well, my husband says I\'m not exercising enough these days, but when I get home from work, I\'m always tired.', ar: 'جوزي بيقول إني ما بتمرنش كفاية الأيام دي، بس لما برجع من الشغل ببقى تعبانة دايماً.' },
 { en: 'I mean, I\'m doing some exercise, like I go jogging once a week, but yeah, it\'s not good to watch TV every night.', ar: 'يعني بعمل شوية رياضة، بجري مرة في الأسبوع، بس أيوه مش حلو تتفرج على تلفزيون كل ليلة.' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: simple present and present continuous', ar: 'القواعد: المضارع البسيط والمضارع المستمر' },
 lead: { en: 'This unit\'s grammar, straight from the interviews. The simple present is what you do in general: I don\'t eat red meat, I walk everywhere. The present continuous is what you are doing now, or these days: I\'m doing karate, I\'m studying for exams this month, I\'m drinking eight cups a day. The frequency words sit with the simple present: every other day, once in a while, hardly ever, always.', ar: 'قواعد الوحدة دي، من المقابلات نفسها. المضارع البسيط هو اللي بتعمله عموماً: I don\'t eat red meat و I walk everywhere. والمضارع المستمر هو اللي بتعمله دلوقتي أو الأيام دي: I\'m doing karate و I\'m studying for exams this month و I\'m drinking eight cups a day. وكلمات التكرار بتيجي مع المضارع البسيط: every other day و once in a while و hardly ever و always.' },
 rows: [
 { q: 'I generally don\'t eat a lot of junk food.',
 a: { en: 'A habit, so the simple present. generally says how often.', ar: 'عادة، فبنستخدم المضارع البسيط. و generally بتقول قد إيه.' } },
 { q: 'Right now I\'m doing karate.',
 a: { en: 'Happening around now, so the present continuous.', ar: 'بيحصل دلوقتي، فبنستخدم المضارع المستمر.' } },
 { q: 'I\'m studying for exams this month.',
 a: { en: 'A temporary period: this month, these days.', ar: 'فترة مؤقتة: الشهر ده، الأيام دي.' } },
 { q: 'I\'m not getting any exercise at all.',
 a: { en: 'The negative of the continuous: am not + -ing.', ar: 'نفي المستمر: am not + الفعل بـ ing.' } },
 { q: 'We go swimming every other day.',
 a: { en: 'every other day = one day yes, one day no.', ar: 'every other day يعني يوم ويوم.' } },
 { q: 'Once in a while we go hiking.',
 a: { en: 'once in a while = sometimes, not often.', ar: 'once in a while يعني من وقت للتاني، مش كتير.' } },
 { q: 'I hardly ever get headaches, but I have one now.',
 a: { en: 'hardly ever = almost never. And now sends you to the continuous or the present.', ar: 'hardly ever يعني تقريباً أبداً. و now بتحولك للمضارع الحالي.' } }
 ],
 rules: [
 { en: 'A habit or a general fact: simple present. I don\'t eat red meat.', ar: 'عادة أو حقيقة عامة: مضارع بسيط. I don\'t eat red meat.' },
 { en: 'Now, or these days: present continuous. I\'m doing karate.', ar: 'دلوقتي أو الأيام دي: مضارع مستمر. I\'m doing karate.' },
 { en: 'Frequency words: always, often, sometimes, hardly ever, never, every other day, once in a while.', ar: 'كلمات التكرار: always و often و sometimes و hardly ever و never و every other day و once in a while.' },
 { en: 'cut down on something = do less of it. give up something = stop it completely.', ar: 'cut down on يعني أقلل منه. و give up يعني أبطل خالص.' },
 { en: 'Health problems with if and when: if I get a bad cold, I drink hot vinegar with honey.', ar: 'المشاكل الصحية بـ if و when: if I get a bad cold, I drink hot vinegar with honey.' }
 ], },

 { id: 'clip3', type: 'clip', src: 'audio',
 title: { en: 'The recording: aches and pains, listen and repeat', ar: 'التسجيل: الأوجاع والآلام، اسمع وكرر' },
 lead: { en: 'The recording. Eight health problems, each one in a sentence. Listen and repeat: this is the vocabulary of the doctor\'s waiting room, and the pronunciation matters more than the spelling.', ar: 'التسجيل نفسه. تمان مشاكل صحية، كل واحدة في جملة. اسمع وكرر: دي كلمات غرفة انتظار الدكتور، والنطق أهم من الكتابة.' },
 audio: 'l4s5-a3.mp3',
 lines: [
 { en: 'I have a fever. I think I\'m getting the flu.', ar: 'عندي سخونية. أظن جالي أنفلونزا.' },
 { en: 'I have a bad cough. I\'m coughing a lot.', ar: 'عندي كحة وحشة. بكح كتير.' },
 { en: 'I have a stomachache. I often get stomachaches.', ar: 'بطني بتوجعني. كتير بتوجعني بطني.' },
 { en: 'I have a toothache.', ar: 'سناني بتوجعني.' },
 { en: 'I hardly ever get headaches, but I have one now.', ar: 'تقريباً ما بصدعش، بس عندي صداع دلوقتي.' },
 { en: 'I have a cold and a sore throat.', ar: 'عندي برد وزور وجعني.' },
 { en: 'I get a lot of colds.', ar: 'بيجالي برد كتير.' },
 { en: 'I feel sick. I often get sick when I eat shellfish.', ar: 'حاسس إني تعبان. كتير بتعب لما آكل جمبري.' },
 { en: 'I have allergies. I\'m sneezing all the time and my eyes itch.', ar: 'عندي حساسية. بعطس طول الوقت وعيني بتحكني.' }
 ] },

 { id: 'clip4', type: 'clip', src: 'audio',
 title: { en: 'The recording: Nora calls Ken', ar: 'التسجيل: نورا بتكلم كين' },
 lead: { en: 'The recording. Nora calls Ken, who has a bad cold, and offers to make him something. Listen for what she offers, and for how he says no without being rude.', ar: 'التسجيل نفسه. نورا بتكلم كين اللي عنده برد وحش، وبتقول تعمله حاجة. اسمع بتقول تعمله إيه، واسمعه بيرفض إزاي من غير ما يبقى قليل الأدب.' },
 audio: 'l4s5-a4.mp3',
 lines: [
 { en: 'Hello?', ar: 'ألو؟' },
 { en: 'Hi, Ken. How are you feeling?', ar: 'أهلاً كين. حاسس إيه؟' },
 { en: 'Awful. I still have this terrible cold.', ar: 'وحش. لسه عندي البرد الوحش ده.' },
 { en: 'That\'s too bad. Are you taking anything for it?', ar: 'وحش قوي. بتاخد حاجة ليه؟' },
 { en: 'Just some cold medicine.', ar: 'أدوية برد بس.' },
 { en: 'Hmm. I never take that stuff when I have a cold, but if I get a really bad cold, I drink hot vinegar with honey. I can make you some.', ar: 'أنا عمرى ما باخد الحاجات دي لما بيجالي برد، بس لو البرد بقى وحش قوي بشرب خل سخن بالعسل. أقدر أعملك شوية.' },
 { en: 'Oh, no thanks. I don\'t feel that bad.', ar: 'لأ شكراً. أنا مش تعبان للدرجة دي.' }
 ] },

 { id: 'talk', type: 'class', src: 'session',
 title: { en: 'Discuss: who is healthy, and which habits are unhealthy?', ar: 'ناقش: مين صحي، وأنهي عادات مش صحية؟' },
 lead: { en: 'This session asks two questions of its own: which of the six people on the street has a healthy lifestyle, and which of the habits in the interviews are unhealthy. Answer both, then turn them on yourselves.', ar: 'الجلسة بيسأل سؤالين: مين من الست أشخاص اللي في الشارع عنده حياة صحية، وأنهي عادات في المقابلات مش صحية. جاوبوا الاتنين، وبعدها اسألوا نفسكم.' },
 ask: ['Who do you think has a healthy lifestyle, and why?', 'Which habits in the interviews are unhealthy?', 'Are you doing anything to stay healthy?', 'What is one habit you want to cut down on?'],
 tell: ['Say one thing you do that is healthy and one you want to change.', 'Then ask your partner: are you doing anything to stay healthy?'] },

 {"id": "g1", "type": "game", "title": {"en": "Game: things in common", "ar": "لعبة: حاجات مشتركة"}, "lead": {"en": "This session opens with a quiz game called Things in common. It is now, with the same sentences. Each sentence is said to you, and you choose the answer that agrees.", "ar": "الجلسة بيبدأ بلعبة اسمها Things in common. بتتلعب هنا دلوقتي بنفس الجمل. كل جملة بتتقالك، واختار الإجابة اللي توافق عليها."}, "rules": {"en": "Seven sentences. One right answer each. One point for each right answer, and you can play again.", "ar": "سبع جمل. إجابة صح واحدة لكل جملة. نقطة لكل إجابة صح، وتقدر تلعب تاني."}, "qs": [{"q": "I like vegetables.", "o": ["I do too.", "I am too.", "I don't either."], "a": 0, "why": {"en": "A verb in the simple present takes do: I do too, or So do I.", "ar": "الفعل في المضارع البسيط بياخد do: I do too أو So do I."}}, {"q": "I am a student.", "o": ["I do too.", "I am too.", "I don't either."], "a": 1, "why": {"en": "am goes with am: I am too, or So am I.", "ar": "am بترد عليها am: I am too أو So am I."}}, {"q": "I can draw beautiful pictures.", "o": ["I am too.", "I do too.", "I can too."], "a": 2, "why": {"en": "can goes with can: I can too, or So can I.", "ar": "can بترد عليها can: I can too أو So can I."}}, {"q": "I don't eat meat.", "o": ["I can too.", "I don't either.", "I do too."], "a": 1, "why": {"en": "A negative takes either: I don't either, or Neither do I.", "ar": "النفي بياخد either: I don't either أو Neither do I."}}, {"q": "I can't sleep at night.", "o": ["I can too.", "I don't either.", "I can't either."], "a": 2, "why": {"en": "can't goes with can't: I can't either, or Neither can I.", "ar": "can't بترد عليها can't: I can't either أو Neither can I."}}, {"q": "I'm not athletic.", "o": ["I'm not either.", "I don't either.", "I can't either."], "a": 0, "why": {"en": "A negative with be takes be: I'm not either, or Neither am I.", "ar": "النفي بـ be بياخد be: I'm not either أو Neither am I."}}, {"q": "I work a lot.", "o": ["I'm not either.", "I do too.", "I can too."], "a": 1, "why": {"en": "work is a verb in the simple present, so: I do too.", "ar": "work فعل في المضارع البسيط، فالإجابة I do too."}}]},
 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Grammar: every question in the grammar part again: simple present against present continuous.', ar: 'قواعد: كل سؤال في جزء القواعد تاني: المضارع البسيط مقابل المستمر.' },
 { en: 'Write the six health problems from in sentences about your own family.', ar: 'اكتب المشاكل الصحية الستة من في جمل عن عيلتك.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Reading: the passage in the reading part again, and answer its questions without looking.', ar: 'قراءة: القطعة في جزء القراءة تاني، وجاوب أسئلتها من غير ما تبص.' },
 { en: 'Write a paragraph about how to keep a healthy lifestyle.', ar: 'اكتب فقرة عن إزاي تحافظ على حياة صحية.' },
 { en: 'Shadowing: the donating cars page on esl-lab.', ar: 'التقليد الصوتي: التبرع بالعربيات على esl-lab.' }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Grammar only: simple present against present continuous, the frequency words, and cut down on and give up.', ar: 'قواعد بس: المضارع البسيط مقابل المستمر، وكلمات التكرار، و cut down on و give up.' },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: 'Words only: health and habits from the recordings, and the aches and pains from.', ar: 'كلمات بس: الصحة والعادات من التسجيلات، والأوجاع من.' },
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "simple or continuous",
  "q": "I generally ___ a lot of junk food.",
  "o": [
   "don't eat",
   "am not eating",
   "not eat",
   "doesn't eat"
  ],
  "a": 0,
  "why": "Generally marks a habit, so the simple present with don't.",
  "ar": "generally بتدل على عادة، فالـ simple present بـ don't.",
  "w": [
   "",
   "Generally is a habit, not something happening now, so the continuous does not fit.",
   "Not eat has no auxiliary. English needs do not.",
   "Doesn't goes with he, she and it, not with I."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "simple or continuous",
  "q": "Right now I ___ karate.",
  "o": [
   "am doing",
   "do",
   "doing",
   "does"
  ],
  "a": 0,
  "why": "Right now means these days, so the present continuous: am doing.",
  "ar": "right now معناها الأيام دي، فالـ present continuous: am doing.",
  "w": [
   "",
   "Right now is temporary, so the simple present does not fit.",
   "Doing has no auxiliary. English needs am.",
   "Does goes with he, she and it, not with I."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "simple or continuous",
  "q": "I ___ for exams this month, so I am eating a lot of snacks.",
  "o": [
   "am studying",
   "study",
   "studies",
   "studied"
  ],
  "a": 0,
  "why": "This month is a temporary period, so the continuous: am studying.",
  "ar": "this month فترة مؤقتة، فالـ continuous: am studying.",
  "w": [
   "",
   "This month is temporary, so the simple present does not fit here.",
   "Studies goes with he, she and it, not with I.",
   "Studied is the past, and the sentence is about this month."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "simple or continuous",
  "q": "She ___ everywhere because she does not have a car.",
  "o": [
   "walks",
   "is walking",
   "walk",
   "walking"
  ],
  "a": 0,
  "why": "A general fact about her takes the simple present, and she adds -s: walks.",
  "ar": "حقيقة عامة عنها بتاخد simple present، و she بتزود -s: walks.",
  "w": [
   "",
   "A general fact is not something happening now, so the continuous does not fit.",
   "Walk goes with I, you, we and they. She needs -s.",
   "Walking has no auxiliary."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "simple or continuous",
  "q": "We ___ swimming every other day.",
  "o": [
   "go",
   "are going",
   "goes",
   "going"
  ],
  "a": 0,
  "why": "Every other day is a habit, so the simple present: go.",
  "ar": "every other day عادة، فالـ simple present: go.",
  "w": [
   "",
   "Every other day is a habit, so the continuous does not fit.",
   "Goes goes with he, she and it, not with we.",
   "Going has no auxiliary."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "simple or continuous",
  "q": "I ___ any exercise at all right now.",
  "o": [
   "'m not getting",
   "don't get",
   "not getting",
   "isn't getting"
  ],
  "a": 0,
  "why": "Right now is temporary, and the negative continuous is I'm not getting.",
  "ar": "right now مؤقت، والنفي المستمر هو I'm not getting.",
  "w": [
   "",
   "Right now is temporary, so the simple present does not fit.",
   "Not getting has no auxiliary.",
   "Isn't goes with he, she and it, not with I."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "frequency",
  "q": "We go swimming ___: Monday, Wednesday, Friday.",
  "o": [
   "every other day",
   "once in a while",
   "hardly ever",
   "always"
  ],
  "a": 0,
  "why": "Every other day is one day on, one day off: Monday, Wednesday, Friday.",
  "ar": "every other day يعني يوم ويوم: الاثنين والأربع والجمعة.",
  "w": [
   "",
   "Once in a while means sometimes, and these are three fixed days a week.",
   "Hardly ever means almost never, and this is three times a week.",
   "Always would mean every day."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "frequency",
  "q": "___ we go hiking, maybe twice a year.",
  "o": [
   "Once in a while",
   "Always",
   "Every day",
   "Every other day"
  ],
  "a": 0,
  "why": "Twice a year is occasionally, which is once in a while.",
  "ar": "مرتين في السنة يعني من وقت للتاني، وده once in a while.",
  "w": [
   "",
   "Always contradicts twice a year.",
   "Every day contradicts twice a year.",
   "Every other day would be about a hundred and eighty times a year."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "frequency",
  "q": "I ___ get headaches. Almost never.",
  "o": [
   "hardly ever",
   "always",
   "often",
   "every other day"
  ],
  "a": 0,
  "why": "Hardly ever means almost never.",
  "ar": "hardly ever معناها تقريباً أبداً.",
  "w": [
   "",
   "Always contradicts almost never.",
   "Often contradicts almost never.",
   "Every other day contradicts almost never."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "habits",
  "q": "You eat less fast food than before, but you still eat some. You ___.",
  "o": [
   "cut down on it",
   "give it up",
   "take it up",
   "get over it"
  ],
  "a": 0,
  "why": "Cut down on means do less of it, which is what the sentence describes.",
  "ar": "cut down on معناها تقلل منه، وده اللي الجملة بتقوله.",
  "w": [
   "",
   "Give up means stop completely, and you still eat some.",
   "Take up means start doing it, and you are eating less, not more.",
   "Get over means recover from an illness."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "habits",
  "q": "You stop coffee completely. You ___.",
  "o": [
   "give it up",
   "cut down on it",
   "get over it",
   "take it up"
  ],
  "a": 0,
  "why": "Give up means stop completely.",
  "ar": "give up معناها تبطل خالص.",
  "w": [
   "",
   "Cut down on means do less, not stop completely.",
   "Get over means recover from an illness.",
   "Take up means start doing something."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "if / when",
  "q": "___ I get a bad cold, I drink hot vinegar with honey.",
  "o": [
   "If",
   "Because of",
   "During",
   "Until"
  ],
  "a": 0,
  "why": "If introduces the situation that brings the result.",
  "ar": "if بتقدم الموقف اللي بيجيب النتيجة.",
  "w": [
   "",
   "Because of comes before a noun, not before a whole sentence.",
   "During comes before a noun such as the winter, not before a sentence.",
   "Until would mean you keep drinking it up to the cold, not when it happens."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Health",
  "q": "Burgers and chips are quick to buy and bad for you. They are ___.",
  "o": [
   "junk food",
   "a checkup",
   "a snack",
   "a fever"
  ],
  "a": 0,
  "why": "Food that is quick and unhealthy is junk food.",
  "ar": "الأكل السريع وغير الصحي هو junk food.",
  "w": [
   "",
   "A checkup is an examination by a doctor.",
   "A snack is a small amount of food between meals; it is not about being unhealthy.",
   "A fever is a high body temperature."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Health",
  "q": "She exercises every day and her body looks strong and good. She is ___.",
  "o": [
   "in shape",
   "in stress",
   "in a fever",
   "in a cough"
  ],
  "a": 0,
  "why": "To be in shape is to be fit and strong.",
  "ar": "تكون in shape يعني ليقاقتك حلوة وقويتك كويسة.",
  "w": [
   "",
   "In stress is not the phrase; the phrase is under stress.",
   "In a fever is not English; you have a fever.",
   "In a cough is not English; you have a cough."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Health",
  "q": "He wants to be thinner, so he is trying to ___ weight.",
  "o": [
   "lose",
   "cut",
   "give",
   "take"
  ],
  "a": 0,
  "why": "Lose weight is the phrase for becoming thinner.",
  "ar": "lose weight هي العبارة اللي معناها تخس.",
  "w": [
   "",
   "Cut is used with down on for habits, not with weight.",
   "Give is used with up for stopping something.",
   "Take is used with up for starting something."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Health",
  "q": "Once a year a doctor examines you to see that all is well. You get a ___.",
  "o": [
   "checkup",
   "cough",
   "snack",
   "fever"
  ],
  "a": 0,
  "why": "A yearly examination by a doctor is a checkup.",
  "ar": "الفحص السنوي عند الدكتور هو checkup.",
  "w": [
   "",
   "A cough is a health problem, not an examination.",
   "A snack is a small amount of food.",
   "A fever is a high body temperature."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Health",
  "q": "She has too much work and too much worry. She is under ___.",
  "o": [
   "stress",
   "shape",
   "weight",
   "a checkup"
  ],
  "a": 0,
  "why": "Too much work and worry puts you under stress.",
  "ar": "شغل كتير وقلق كتير بيحطك تحت stress.",
  "w": [
   "",
   "In shape is about being fit, and the phrase is in shape, not under shape.",
   "Weight is about how heavy you are.",
   "A checkup is an examination by a doctor."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Aches",
  "q": "My head hurts. I have a ___.",
  "o": [
   "headache",
   "stomachache",
   "toothache",
   "sore throat"
  ],
  "a": 0,
  "why": "Pain in the head is a headache.",
  "ar": "وجع الراس هو headache.",
  "w": [
   "",
   "A stomachache is pain in the stomach.",
   "A toothache is pain in a tooth.",
   "A sore throat is pain in the throat."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Aches",
  "q": "My throat hurts and it is hard to speak. I have a ___.",
  "o": [
   "sore throat",
   "cough",
   "fever",
   "headache"
  ],
  "a": 0,
  "why": "A throat that hurts is a sore throat.",
  "ar": "الزور اللي بيوجع هو sore throat.",
  "w": [
   "",
   "A cough is air coming out of the chest with a loud sound.",
   "A fever is a high body temperature.",
   "A headache is pain in the head."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Aches",
  "q": "My body is very hot and I think I am getting the flu. I have a ___.",
  "o": [
   "fever",
   "cough",
   "cold",
   "headache"
  ],
  "a": 0,
  "why": "A body that is too hot with the flu is a fever.",
  "ar": "الجسم السخن أوي مع الإنفلونزا معناه fever.",
  "w": [
   "",
   "A cough is air coming out of the chest with a loud sound.",
   "A cold gives you a runny nose, but the sentence is about heat.",
   "A headache is pain in the head, not heat."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Aches",
  "q": "Air comes out of my chest with a loud sound. I have a bad ___.",
  "o": [
   "cough",
   "fever",
   "checkup",
   "cold"
  ],
  "a": 0,
  "why": "Air coming out with a loud sound is a cough.",
  "ar": "الهوا اللي بيطلع بصوت عالي هو cough.",
  "w": [
   "",
   "A fever is a high body temperature.",
   "A checkup is an examination by a doctor.",
   "A cold is an illness with a runny nose, not a sound."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Aches",
  "q": "Flowers make me sneeze and my eyes itch. I have ___.",
  "o": [
   "allergies",
   "a cold",
   "a fever",
   "a cough"
  ],
  "a": 0,
  "why": "Sneezing and itching eyes from flowers are allergies.",
  "ar": "العطس وحكة العين من الزهور هي allergies.",
  "w": [
   "",
   "A cold is an illness you catch from someone, not a reaction to flowers.",
   "A fever is a high body temperature.",
   "A cough is air coming out with a loud sound."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Aches",
  "q": "Shellfish makes me ill. Shellfish does not ___ me.",
  "o": [
   "agree with",
   "cut down on",
   "work out",
   "get over"
  ],
  "a": 0,
  "why": "Food that makes you ill does not agree with you.",
  "ar": "الأكل اللي بيعيّشك مش بيتفق معاك: does not agree with you.",
  "w": [
   "",
   "Cut down on is about doing less of something.",
   "Work out means exercise, or to end well.",
   "Get over means recover from an illness."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Habits",
  "q": "He plays video games all night and sleeps three hours. That is an ___ habit.",
  "o": [
   "unhealthy",
   "unlucky",
   "unhappy",
   "unkind"
  ],
  "a": 0,
  "why": "A habit that is bad for your health is unhealthy.",
  "ar": "العادة اللي بتضر صحتك هي unhealthy.",
  "w": [
   "",
   "Unlucky is about luck, not health.",
   "Unhappy is about feelings.",
   "Unkind is about how you treat people."
  ]
 }
]
};

/* ---------- 3. LISTENING: a new conversation, same target language ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: two colleagues at lunch",
  "ar": "الاستماع: زميلين على الغدا"
 },
 "lead": {
  "en": "A new conversation: two colleagues eat lunch together and find out how healthy each of them really is.",
  "ar": "محادثة جديدة مكتوبة للجلسة دي: زميلين بياكلوا الغدا مع بعض وعرفوا كل واحد فيهم صحي قد إيه بجد. وهي مش التسجيل؛ التسجيلات في المحاضرة."
 },
 "src": {
  "en": "Written for this session, using the simple present for habits, the present continuous for these days, and the frequency words from the lecture.",
  "ar": "مكتوبة للجلسة دي، وبتستخدم المضارع البسيط للعادات، والمستمر للأيام دي، وكلمات التكرار من المحاضرة."
 },
 "people": {
  "Dina": {
   "en": "Dina",
   "ar": "دينا"
  },
  "Sherif": {
   "en": "Sherif",
   "ar": "شريف"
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
    "en": "Dina and Sherif share a table at lunch. Listen for three things: the habit Sherif is trying to change, the exercise Dina does, and who sleeps less than seven hours.",
    "ar": "دينا وشريف قاعدين على نفس الترابيزة في الغدا. اسمع تلات حاجات: العادة اللي شريف بيحاول يغيرها، والرياضة اللي دينا بتعملها، ومين بينام أقل من سبع ساعات."
   },
   "phrase": "And coffee? I am drinking eight cups a day these days, and I want to cut down.",
   "line": "l06",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"want to\" becomes /wɒnə/, and \"these days\" carries the stress.",
    "ar": "«want to» بتبقى /wɒnə/، و«these days» عليها النبرة."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلمات بتتصل إزاي"
   },
   "body": {
    "en": "Three joins. First, the contraction carries the tense: \"I'm trying\" and \"I'm not sleeping\" are two beats, and the -ing is quiet. Second, frequency words are unstressed and fast: \"every other day\", \"once in a while\", \"hardly ever\". Third, \"cut down on\" runs together as one word, with the stress on DOWN.",
    "ar": "تلات وصلات. الأول: الاختصار بيشيل الزمن: I'm trying و I'm not sleeping نغمتين، والـ ing هادية. التاني: كلمات التكرار من غير نبر وسريعة: every other day و once in a while و hardly ever. التالت: cut down on بتتصل كلمة واحدة، والنبر على DOWN."
   },
   "phrase": "I hardly ever go to the gym. I play basketball once in a while, that is all.",
   "line": "l05",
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
    "en": "\"hardly ever\" and \"once in a while\" carry the stress, and \"to\" is weak: /tə/.",
    "ar": "«hardly ever» و«once in a while» عليهم النبرة، و«to» ضعيفة: /tə/."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The answers",
    "ar": "الإجابات"
   },
   "body": {
    "en": "Listen for the moment one of them admits a bad habit without being asked twice: that is where the real language of this unit lives. Then answer the questions.",
    "ar": "اسمع اللحظة اللي واحد فيهم بيعترف بعادة وحشة من غير ما حد يسأله تاني: هنا لغة الوحدة دي الحقيقية. وبعدها جاوب الأسئلة."
   },
   "phrase": "You sound like my doctor. But you are right, actually.",
   "line": "l10",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"you are\" is said /jə/, and \"right\" takes the stress.",
    "ar": "«you are» بتتقال /jə/، والنبرة على right."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "l4s5-listen.mp3",
  "note": {
   "en": "Dina and Sherif eat lunch at the same table. Ten lines.",
   "ar": "دينا وشريف بياكلوا على نفس الترابيزة. عشر سطور."
  },
  "lines": [
   {
    "id": "l01",
    "start": 0,
    "end": 4.8,
    "who": "Dina",
    "text": "Is that all you are eating? That is a very small lunch.",
    "ar": "ده كل اللي بتاكله؟ ده غدا صغير قوي.",
    "tip": {
     "en": "are eating: the continuous for today.",
     "ar": "are eating: مستمر لليوم."
    }
   },
   {
    "id": "l02",
    "start": 5.25,
    "end": 11.13,
    "who": "Sherif",
    "text": "I am trying to lose weight before my sister's wedding, so I am eating salad every day.",
    "ar": "بحاول أخس قبل فرح أختي، فباكل سلطة كل يوم.",
    "tip": {
     "en": "I am trying runs together as I'm trying.",
     "ar": "I am trying بتتصل I'm trying."
    }
   },
   {
    "id": "l03",
    "start": 11.58,
    "end": 16.42,
    "who": "Dina",
    "text": "Good for you. Do you exercise too, or only salad?",
    "ar": "برافو عليك. بتتمرن كمان ولا سلطة بس؟",
    "tip": {
     "en": "Do you becomes /dʒə/.",
     "ar": "Do you بتبقى /dʒə/."
    }
   },
   {
    "id": "l04",
    "start": 16.87,
    "end": 22.11,
    "who": "Sherif",
    "text": "I go to the gym every other day, and I walk to work. What about you?",
    "ar": "بروح الجيم يوم ويوم، وبمشي للشغل. وإنتي؟",
    "tip": {
     "en": "every other day: two quick beats.",
     "ar": "every other day: نغمتين سريعين."
    }
   },
   {
    "id": "l05",
    "start": 22.56,
    "end": 28.76,
    "who": "Dina",
    "text": "I hardly ever go to the gym. I play basketball once in a while, that is all.",
    "ar": "أنا تقريباً ما بروحش الجيم. بلعب باسكت من وقت للتاني، وده كل حاجة.",
    "tip": {
     "en": "hardly ever is fast and flat.",
     "ar": "hardly ever سريعة ومستوية."
    }
   },
   {
    "id": "l06",
    "start": 29.21,
    "end": 35.13,
    "who": "Sherif",
    "text": "And coffee? I am drinking eight cups a day these days, and I want to cut down.",
    "ar": "والقهوة؟ بشرب تمانية كوبايات في اليوم الأيام دي، وعايز أقلل.",
    "tip": {
     "en": "cut down: stress DOWN.",
     "ar": "cut down: النبر على DOWN."
    }
   },
   {
    "id": "l07",
    "start": 35.58,
    "end": 42.5,
    "who": "Dina",
    "text": "I gave up coffee last year. I drink water now, and I sleep seven hours every night.",
    "ar": "أنا بطلت القهوة السنة اللي فاتت. بشرب مياه دلوقتي، وبنام سبع ساعات كل ليلة.",
    "tip": {
     "en": "gave up: the past of give up.",
     "ar": "gave up: ماضي give up."
    }
   },
   {
    "id": "l08",
    "start": 42.95,
    "end": 49.31,
    "who": "Sherif",
    "text": "Seven hours? I am not sleeping more than five this month. I have exams.",
    "ar": "سبع ساعات؟ أنا ما بنامش أكتر من خمسة الشهر ده. عندي امتحانات.",
    "tip": {
     "en": "I am not sleeping runs together.",
     "ar": "I am not sleeping بتتصل."
    }
   },
   {
    "id": "l09",
    "start": 49.76,
    "end": 54.2,
    "who": "Dina",
    "text": "Then cut down on the coffee, not the sleep. Sleep is the healthy part.",
    "ar": "طب قلل القهوة، مش النوم. النوم هو الجزء الصحي.",
    "tip": {
     "en": "The advice falls on SLEEP.",
     "ar": "النصيحة بتنزل على SLEEP."
    }
   },
   {
    "id": "l10",
    "start": 54.65,
    "end": 59.85,
    "who": "Sherif",
    "text": "You sound like my doctor. But you are right, actually.",
    "ar": "إنتي بتتكلمي زي الدكتور بتاعي. بس إنتي صح في الحقيقة.",
    "tip": {
     "en": "actually at the end softens the agreement.",
     "ar": "actually في الآخر بتلطف الموافقة."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "What is Sherif eating?",
   "o": [
    "A salad",
    "A sandwich",
    "Fast food"
   ],
   "a": 0,
   "why": {
    "en": "He is eating salad every day.",
    "ar": "باكل سلطة كل يوم."
   }
  },
  {
   "id": "q2",
   "q": "Why is he trying to lose weight?",
   "o": [
    "Before his sister's wedding",
    "For a school reunion",
    "For a checkup"
   ],
   "a": 0,
   "why": {
    "en": "Before my sister's wedding, he says.",
    "ar": "بيقول: قبل فرح أختي."
   }
  },
  {
   "id": "q3",
   "q": "How often does Sherif go to the gym?",
   "o": [
    "Every other day",
    "Every day",
    "Once in a while"
   ],
   "a": 0,
   "why": {
    "en": "I go to the gym every other day.",
    "ar": "بروح الجيم يوم ويوم."
   }
  },
  {
   "id": "q4",
   "q": "What exercise does Dina do?",
   "o": [
    "Basketball once in a while",
    "The gym every day",
    "Swimming"
   ],
   "a": 0,
   "why": {
    "en": "I play basketball once in a while.",
    "ar": "بلعب باسكت من وقت للتاني."
   }
  },
  {
   "id": "q5",
   "q": "How much coffee is Sherif drinking?",
   "o": [
    "Eight cups a day",
    "Two cups a day",
    "None"
   ],
   "a": 0,
   "why": {
    "en": "Eight cups a day these days.",
    "ar": "تمانبة كوبايات في اليوم الأيام دي."
   }
  },
  {
   "id": "q6",
   "q": "What does Dina tell him to cut down on?",
   "o": [
    "Coffee, not sleep",
    "Sleep, not coffee",
    "Salad"
   ],
   "a": 0,
   "why": {
    "en": "Cut down on the coffee, not the sleep.",
    "ar": "قلل القهوة، مش النوم."
   }
  }
 ]
};

/* ---------- 4. READING ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'Six people, one question', ar: 'ست أشخاص وسؤال واحد' },
 text: [
 'Six people were asked the same question on the street: are you doing anything to stay healthy? Brian answered with two habits, not one: he generally does not eat junk food, and he does not eat red meat at all. Right now he is doing karate, and he says it is getting him in shape quick.',
 'Lisa is honest about it. She eats everything she wants and does nothing to stay in shape; she says she is just lucky. Michael is the opposite kind of honest: this month he is studying for exams, so he is eating a lot of snacks and he is not getting any exercise at all. Carmen is trying to lose weight before her school reunion, and her dinner is a diet drink.',
 'Mei Ling does not think about exercise at all, and that is exactly why she gets it: she walks everywhere because she does not have a car. The Parks are the healthiest of the six. They exercise six days a week, they go swimming every other day, they go to the gym in between, and once in a while they go hiking.'
 ],
 qs: [
 { id: 'r1', q: 'What does Brian not eat at all?',
 o: ['Red meat', 'Junk food', 'Vegetables'], a: 0,
 why: { en: 'I don\'t eat red meat at all.', ar: 'ما باكلش لحمة حمراء خالص.' } },
 { id: 'r2', q: 'What is Brian doing right now?',
 o: ['Karate', 'Swimming', 'Jogging'], a: 0,
 why: { en: 'Right now I\'m doing karate.', ar: 'دلوقتي بتدرب كاراتي.' } },
 { id: 'r3', q: 'Why is Michael not exercising?',
 o: ['He is studying for exams this month', 'He is ill', 'He does not like sport'], a: 0,
 why: { en: 'I\'m studying for exams this month.', ar: 'بذاكر للامتحانات الشهر ده.' } },
 { id: 'r4', q: 'What is Carmen doing before her school reunion?',
 o: ['Trying to lose weight', 'Running every day', 'Sleeping more'], a: 0,
 why: { en: 'I\'m trying to lose weight.', ar: 'بحاول أخس.' } },
 { id: 'r5', q: 'Why does Mei Ling get enough exercise?',
 o: ['She walks everywhere', 'She goes to the gym', 'She swims'], a: 0,
 why: { en: 'She walks because she has no car.', ar: 'بتمشي لأن معندهاش عربية.' } },
 { id: 'r6', q: 'How often do the Parks exercise?',
 o: ['Six days a week', 'Every other day only', 'Once in a while'], a: 0,
 why: { en: 'We exercise six days a week.', ar: 'بنتمرن ست أيام في الأسبوع.' } }
 ],
 personal: {
 q: { en: 'Write four sentences about your own habits: one thing you do every day, one thing you are doing these days, one thing you hardly ever do, and one thing you want to cut down on.', ar: 'اكتب أربع جمل عن عاداتك: حاجة بتعملها كل يوم، وحاجة بتعملها الأيام دي، وحاجة تقريباً ما بتعملهاش، وحاجة عايز تقلل منها.' },
 help: [
 { en: 'Every day: I. every day.', ar: 'كل يوم: I … every day.' },
 { en: 'These days: I am. these days.', ar: 'الأيام دي: I am … these days.' },
 { en: 'Cutting down: I want to cut down on.', ar: 'التقليل: I want to cut down on …' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about your health: what you do every day, what you are doing these days, what you want to cut down on, and what you do to stay healthy.', ar: 'اكتب فقرة من تماني جمل عن صحتك: بتعمل إيه كل يوم، وبتعمل إيه الأيام دي، وعايز تقلل من إيه، وبتعمل إيه عشان تفضل صحي.' },
 help: [
 { en: 'First sentence: a habit. I usually.', ar: 'أول جملة: عادة. I usually …' },
 { en: 'Then a temporary thing: These days I am.', ar: 'وبعدها حاجة مؤقتة: These days I am …' },
 { en: 'Use at least three of: every day, every other day, once in a while, hardly ever, cut down on, give up.', ar: 'استخدم تلاتة على الأقل من: every day و every other day و once in a while و hardly ever و cut down on و give up.' }
 ],
 starters: ['I usually.', 'Every other day I.', 'These days I am.', 'I hardly ever.', 'I want to cut down on.', 'I gave up. last year.', 'I sleep about. hours a night.', 'I think I am.'],
 phrases: ['every other day', 'once in a while', 'hardly ever', 'cut down on', 'give up', 'these days'],
 model: 'I usually walk to work, because it is only twenty minutes and I do not like the metro. Every other day I go to the gym after work, and I do about forty minutes there. These days I am trying to eat more vegetables, so I am cooking at home more often. I hardly ever drink coffee after five in the afternoon, because I sleep badly when I do. I want to cut down on sugar, but I still eat chocolate at the weekend. I gave up fizzy drinks last year and I do not miss them. I sleep about seven hours a night, and I get a checkup once a year. I think I am healthier than I was two years ago.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 tips: [
 { en: 'Say what you do in general, then what you are doing these days.', ar: 'قول اللي بتعمله عموماً، وبعدها اللي بتعمله الأيام دي.' },
 { en: 'Use one frequency word in every answer.', ar: 'استخدم كلمة تكرار في كل إجابة.' },
 { en: 'If you stop, ask: what about you?', ar: 'لو وقفت، اسأل: what about you؟' }
 ],
 qs: [
 { id: 's1', q: 'Are you doing anything to stay healthy?',
 qAr: 'بتعمل حاجة عشان تفضل صحي؟',
 use: ['I. every day.', 'Right now I am.'],
 model: 'I walk everywhere and I play football once a week. Right now I am trying to sleep seven hours a night, because I am always tired.',
 modelAr: 'بمشي في كل حتة وبلعب كورة مرة في الأسبوع. ودلوقتي بحاول أنام سبع ساعات، لأني تعبان دايماً.' },
 { id: 's2', q: 'What is one unhealthy habit you have?',
 qAr: 'إيه عادة وحشة عندك؟',
 use: ['I. too much.', 'I want to cut down on.'],
 model: 'I drink too much tea with sugar, maybe six cups a day. I want to cut down on sugar, not on tea.',
 modelAr: 'بشرب شاي بسكر كتير، يمكن ست كوبايات في اليوم. عايز أقلل السكر مش الشاي.' },
 { id: 's3', q: 'How often do you exercise?',
 qAr: 'بتتمرن قد إيه؟',
 use: ['Every other day.', 'Once in a while.'],
 model: 'I go to the gym every other day, and once in a while I go swimming with my brother on Friday.',
 modelAr: 'بروح الجيم يوم ويوم، ومن وقت للتاني بروح أسبح مع أخويا يوم الجمعة.' },
 { id: 's4', q: 'What do you do when you have a bad cold?',
 qAr: 'بتعمل إيه لما بيجالك برد وحش؟',
 use: ['If I get a bad cold, I.', 'I hardly ever.'],
 model: 'If I get a bad cold, I drink hot water with lemon and honey, and I sleep. I hardly ever take medicine.',
 modelAr: 'لو جالي برد وحش بشرب مية سخنة بليمون وعسل، وبنام. تقريباً ما باخدش دوا.' },
 { id: 's5', q: 'Which habit from the interviews is the worst, and why?',
 qAr: 'أنهي عادة من المقابلات أسوأ، وليه؟',
 use: ['I think. is the worst', 'Because.'],
 model: 'I think sleeping five hours is the worst, because you cannot fix anything else when you are that tired.',
 modelAr: 'أظن النوم خمس ساعات أسوأ حاجة، لأنك ما تقدرش تصلح أي حاجة تانية وإنت تعبان كده.' },
 { id: 's6', q: 'Give the class one tip for staying healthy.',
 qAr: 'ادي الفصل نصيحة واحدة عشان يفضلوا أصحاء.',
 use: ['My tip is.', 'You should.'],
 model: 'My tip is simple: walk for twenty minutes after dinner. You do not need a gym, and you sleep better.',
 modelAr: 'نصيحتي بسيطة: امشي عشرين دقيقة بعد العشا. مش محتاج جيم، وبتنام أحسن.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'l4s5-listen.mp3',
 lines: [
 {"id":"s01","slow":"l4s5-s01-slow.wav","who":"Dina","text":"Is that all you are eating? That is a very small lunch.","ar":"ده كل اللي بتاكله؟ ده غدا صغير قوي.","tip":{"en":"are eating: the continuous for today.","ar":"are eating: مستمر لليوم."},"start":0,"end":4.8},
 {"id":"s02","slow":"l4s5-s02-slow.wav","who":"Sherif","text":"I am trying to lose weight before my sister's wedding, so I am eating salad every day.","ar":"بحاول أخس قبل فرح أختي، فباكل سلطة كل يوم.","tip":{"en":"I am trying runs together as I'm trying.","ar":"I am trying بتتصل I'm trying."},"start":5.25,"end":11.13},
 {"id":"s03","slow":"l4s5-s03-slow.wav","who":"Dina","text":"Good for you. Do you exercise too, or only salad?","ar":"برافو عليك. بتتمرن كمان ولا سلطة بس؟","tip":{"en":"Do you becomes /dʒə/.","ar":"Do you بتبقى /dʒə/."},"start":11.58,"end":16.42},
 {"id":"s04","slow":"l4s5-s04-slow.wav","who":"Sherif","text":"I go to the gym every other day, and I walk to work. What about you?","ar":"بروح الجيم يوم ويوم، وبمشي للشغل. وإنتي؟","tip":{"en":"every other day: two quick beats.","ar":"every other day: نغمتين سريعين."},"start":16.87,"end":22.11},
 {"id":"s05","slow":"l4s5-s05-slow.wav","who":"Dina","text":"I hardly ever go to the gym. I play basketball once in a while, that is all.","ar":"أنا تقريباً ما بروحش الجيم. بلعب باسكت من وقت للتاني، وده كل حاجة.","tip":{"en":"hardly ever is fast and flat.","ar":"hardly ever سريعة ومستوية."},"start":22.56,"end":28.76},
 {"id":"s06","slow":"l4s5-s06-slow.wav","who":"Sherif","text":"And coffee? I am drinking eight cups a day these days, and I want to cut down.","ar":"والقهوة؟ بشرب تمانية كوبايات في اليوم الأيام دي، وعايز أقلل.","tip":{"en":"cut down: stress DOWN.","ar":"cut down: النبر على DOWN."},"start":29.21,"end":35.13},
 {"id":"s07","slow":"l4s5-s07-slow.wav","who":"Dina","text":"I gave up coffee last year. I drink water now, and I sleep seven hours every night.","ar":"أنا بطلت القهوة السنة اللي فاتت. بشرب مياه دلوقتي، وبنام سبع ساعات كل ليلة.","tip":{"en":"gave up: the past of give up.","ar":"gave up: ماضي give up."},"start":35.58,"end":42.5},
 {"id":"s08","slow":"l4s5-s08-slow.wav","who":"Sherif","text":"Seven hours? I am not sleeping more than five this month. I have exams.","ar":"سبع ساعات؟ أنا ما بنامش أكتر من خمسة الشهر ده. عندي امتحانات.","tip":{"en":"I am not sleeping runs together.","ar":"I am not sleeping بتتصل."},"start":42.95,"end":49.31}
 ],
 src: { en: 'Lines from the recording you heard in the lecture, in the order they are spoken. The recording has no pause after each line, so the model for each line is the device voice; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في المحاضرة، بالترتيب. التسجيل مفيهوش وقفة بعد كل سطر، فالموديل بصوت الجهاز؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 6 ---------- */
/* Session 6 continues: the health problems with if and when, and the comment questions with
 Really? and Oh!. The words here are the ones this unit has used so far; the check is its grammar. */
window.PREP = {
 "next": 6,
 "vocab": [
  {
   "en": "Oh!",
   "ar": "أوه!",
   "pct": 100,
   "ex": "Oh! You are working two jobs?",
   "src": "next"
  },
  {
   "en": "Gosh!",
   "ar": "يا إلهي!",
   "pct": 90,
   "ex": "Gosh! Four hours of sleep?",
   "src": "next"
  },
  {
   "en": "Really?",
   "ar": "بجد؟",
   "pct": 80,
   "ex": "Really? How come?",
   "src": "next"
  },
  {
   "en": "Oh, my gosh!",
   "ar": "يا إلهي!",
   "pct": 70,
   "ex": "Oh, my gosh! That is a lot.",
   "src": "next"
  },
  {
   "en": "Wow!",
   "ar": "واو!",
   "pct": 60,
   "ex": "Wow! Two jobs?",
   "src": "next"
  },
  {
   "en": "You're kidding!",
   "ar": "بتهزر!",
   "pct": 50,
   "ex": "You're kidding! Two jobs?",
   "src": "next"
  }
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "Which word means \"أوه!\"?",
   "o": [
    "Gosh!",
    "Oh, my gosh!",
    "Really?",
    "Oh!"
   ],
   "a": 3,
   "why": {
    "en": "Oh! means أوه!.",
    "ar": "Oh! معناها أوه!."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"يا إلهي!\"?",
   "o": [
    "Really?",
    "Gosh!",
    "Oh!",
    "Oh, my gosh!"
   ],
   "a": 1,
   "why": {
    "en": "Gosh! means يا إلهي!.",
    "ar": "Gosh! معناها يا إلهي!."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"بجد؟\"?",
   "o": [
    "Oh, my gosh!",
    "Really?",
    "Oh!",
    "Gosh!"
   ],
   "a": 1,
   "why": {
    "en": "Really? means بجد؟.",
    "ar": "Really? معناها بجد؟."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"يا إلهي!\"?",
   "o": [
    "Really?",
    "Gosh!",
    "Oh, my gosh!",
    "Oh!"
   ],
   "a": 2,
   "why": {
    "en": "Oh, my gosh! means يا إلهي!.",
    "ar": "Oh, my gosh! معناها يا إلهي!."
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
   "who": "Ghada",
   "text": "Oh! You look tired.",
   "ar": "أوه! شكلك تعبان.",
   "audio": "prep-l4s5-s01.mp3"
  },
  {
   "who": "Maged",
   "text": "Gosh! I slept four hours.",
   "ar": "يا خبر! نمت أربع ساعات.",
   "audio": "prep-l4s5-s02.mp3"
  },
  {
   "who": "Ghada",
   "text": "Really? You're kidding!",
   "ar": "بجد؟ بتهزر!",
   "audio": "prep-l4s5-s03.mp3"
  },
  {
   "who": "Maged",
   "text": "Wow! I need a holiday.",
   "ar": "واو! محتاج أجازة.",
   "audio": "prep-l4s5-s04.mp3"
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
   "en": "2 people speak: Ghada and Maged.",
   "ar": "2 أشخاص بيتكلموا: Ghada و Maged."
  }
 },
 "marks": [
  "Oh!",
  "Gosh!",
  "Really?",
  "Oh, my gosh!",
  "Wow!",
  "You're kidding!"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Ghada",
    "Maged",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Ghada speaks first.",
    "ar": "Ghada هو أول من يتكلم."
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
    "en": "Two people speak: Ghada and Maged.",
    "ar": "شخصان يتكلمان: Ghada وMaged."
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
  "file": "l4s5-prep-v2.mp4",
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
    "en": "L4S4, L4S3",
    "ar": "جلسات فاتت"
   },
   "items": [
    {
     "id": "l4s4-l4s3-l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g1",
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
     "id": "l4s4-l4s3-l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g2",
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
     "id": "l4s4-l4s3-l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g3",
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
     "id": "l4s3-l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g1",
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
    "en": "L4S2, L4S1",
    "ar": "جلسات أقدم"
   },
   "items": [
    {
     "id": "l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g1",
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
     "id": "l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g2",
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
     "id": "l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g1",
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
     "id": "l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g2",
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
    "en": "L3S7, L3S6",
    "ar": "مستويات أقدم"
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
  }
 }
};
