/* Level 8, Session 1. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l8s1';
window.SESSION_LEVEL = 8;
window.SESSION_N = 1;
/* English Land, Level 8, Session 1. The future: talking about what will, might and is going to happen.
 Built from Session1.file in the Level 8 folder library. This session is nine slides and it
 carries no audio files at all: its one recording is the video on, and the lines in the
 lecture come from that video's own soundtrack, transcribed here.
 src: "session" = from Session1.file, "video" = from the video's own soundtrack, "auth" = written for
 this session. */
window.COURSE = {
 student: { name: 'Omar' },
 cefr: ['A1', 'A2', 'B1', 'B2'],
 bands: [
 { band: 'A1', levels: [1, 2, 3, 4] },
 { band: 'A2', levels: [5, 6, 7, 8], now: 8 },
 { band: 'B1', levels: [9, 10, 11, 12], sixMonth: true },
 { band: 'B2', levels: [13, 14, 15, 16], goal: true }
 ],
 levelNow: 8,
 session: {
 n: 1,
 title: { en: 'Life in 2050: what will the future look like?', ar: 'الحياة في 2050: المستقبل هيبقى شكله إيه؟' },
 unit: { en: 'The future: predictions, hopes and fears', ar: 'المستقبل: التوقعات والأحلام والمخاوف' }
 },
 sessions: [
 { n: 1, title: { en: 'Life in 2050: what will the future look like?', ar: 'الحياة في 2050: المستقبل هيبقى شكله إيه؟' }, src: 'session' },
 { n: 2, title: { en: 'The job interview', ar: 'مقابلة العمل' }, src: 'session' },
 { n: 3, title: { en: 'Smart money', ar: 'فلوس بتفكير' }, src: 'session' },
 { n: 4, title: { en: 'Health and fitness', ar: 'الصحة واللياقة' }, src: 'session' },
 { n: 5, title: { en: 'Food and culture', ar: 'الأكل والثقافة' }, src: 'session' },
 { n: 7, title: { en: 'Friendship and relationships', ar: 'الصداقة والعلاقات' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'pics', type: 'pics', src: 'session',
 title: { en: 'Lead-in: what can you see in these pictures?', ar: 'التحضير: شايف إيه في الصور دي؟' },
 lead: { en: 'This session opens with three pictures and one question of its own: what can you see in these pictures? Look at each one and say what is happening, who is doing it, and what it has to do with the future. Then this session asks its second question: how do you envision the world and society evolving in the next few decades? Answer that one too, in three sentences, before you go on.', ar: 'الجلسة بيفتح بتلات صور وسؤال من عنده: شايف إيه في الصور دي؟ بص على كل صورة وقول بيحصل إيه، ومين اللي بيعمله، وإيه علاقته بالمستقبل. وبعدها الجلسة بيسأل سؤاله التاني: إزاي تتخيل العالم والمجتمع يتطوروا في الكام عقد الجايين؟ جاوب على ده كمان، في تلات جمل، قبل ما تكمل.' },
 figs: [
 { img: 'img-l8s1-vr.jpg',
 cap: { en: 'A woman wearing a virtual reality headset, with her hands out in front of her. What is she looking at, and where is she really?', ar: 'ست لابسة نضارة واقع افتراضي، وإيديها ممدودة قدامها. هي بصّة على إيه، وهي أصلاً فين؟' } },
 { img: 'img-l8s1-network.png',
 cap: { en: 'A group of people around a laptop, with lines drawn from one screen to another. What do the lines show, and why is that about the future?', ar: 'مجموعة ناس حوالين لاب توب، وفي خطوط مرسومة من شاشة لشاشة. الخطوط بتوري إيه، وليه ده عن المستقبل؟' } },
 { img: 'img-l8s1-world.jpg',
 cap: { en: 'People working on laptops, with a map of the world behind them. Where are these people working, and where is their office?', ar: 'ناس بتشتغل على لاب توب، وخريطة العالم وراهم. الناس دول بيشتغلوا فين، ومكتبهم فين؟' } }
 ],
 note: { en: 'The three pictures are the, from and.', ar: 'التلات صور من الجلسة نفسها، من الجزء والجزء.' } },

 { id: 'leadin', type: 'class', src: 'session',
 title: { en: 'Two questions before the video', ar: 'سؤالين قبل الفيديو' },
 lead: { en: 'Two lead-in questions. Answer the first one about the pictures, then the second one about the world. Keep your answers short: one idea, one reason.', ar: 'سؤالين الجلسة في أول الجلسة، بكلامه هو. جاوب الأول عن الصور، وبعدها التاني عن العالم. وخلّي إجابتك قصيرة: فكرة واحدة، وسبب واحد.' },
 ask: ['What can you see in these pictures?', 'How do you envision the world and society evolving in the next few decades?', 'Which of the three pictures is closest to your own life today?', 'Which one is furthest from it?'],
 tell: ['Say your three-sentence answer to the second question out loud, then listen to a classmate and find one thing you both said.', 'Then say the one change you are most sure about, and the one you are least sure about. Use I am sure that. and I am not sure that.'] },

 { id: 'video', type: 'video', src: 'video',
 title: { en: 'The video: life in 2050', ar: 'الفيديو: الحياة في 2050' },
 lead: { en: 'The recording, nine minutes and fifty seconds. It goes through eight areas of life and says what each one may look like in 2050: nanotechnology, 3D printing, medicine, transport, space, artificial intelligence, education, the metaverse, money and the home. Watch it once without stopping. Then read the ten lines below, which are the video\'s own words, in the order they are spoken.', ar: 'تسجيل الجلسة نفسها، تسع دقايق وخمسين ثانية، وهو التسجيل الوحيد في الجلسة دي. بيمشي على تمانية مجالات في الحياة ويقول كل واحد شكله ممكن يبقى إيه في 2050: النانو تكنولوجي، الطباعة ثلاثية الأبعاد، الطب، المواصلات، الفضاء، الذكاء الاصطناعي، التعليم، الميتافيرس، الفلوس، والبيت. اتفرج عليه مرة من غير ما توقف. وبعدها اقرأ العشر سطور اللي تحت، وهي كلام الفيديو نفسه، بالترتيب اللي بيتقال بيه.' },
 file: 'l8s1-video.mp4',
 poster: 'img-l8s1-poster.jpg',
 lines: [
 { en: 'I was curious about what the next 30 years would look like, so I did a little digging into what life might look like in 2050 for us.', ar: 'كنت عايز أعرف التلاتين سنة الجايين هيبقوا شكلهم إيه، فدورت شوية في الحياة ممكن تبقى إزاي في 2050.' },
 { en: 'Experts in the field believe that nanobots will, in the future, be fitted into our brains to connect us to the virtual world more readily and faster.', ar: 'الخبراء في المجال بيؤمنوا إن النانوبوتس في المستقبل هتتركب في مخنا عشان توصّلنا بالعالم الافتراضي أسرع وأسهل.' },
 { en: 'With the use of brain-computer interface technology, the mind and computer will be one.', ar: 'باستخدام تكنولوجيا الربط بين المخ والكمبيوتر، العقل والكمبيوتر هيبقوا حاجة واحدة.' },
 { en: 'Right now, we have 3D printed tools and homes. In the future, we will be able to print more tools and perhaps even some modes of transportation.', ar: 'دلوقتي عندنا أدوات وبيوت مطبوعة ثلاثية الأبعاد. في المستقبل هنقدر نطبع أدوات أكتر، ويمكن حتى وسايل مواصلات.' },
 { en: 'By 2050, the finality of death may be a thing of the past.', ar: 'بحلول 2050، نهائية الموت ممكن تبقى حاجة من الماضي.' },
 { en: 'It is not much of a stretch to believe that by 2050, the technology for fully automated vehicles will exist.', ar: 'مش بعيد نصدق إن بحلول 2050 هتكون موجودة تكنولوجيا العربيات اللي بتمشي لوحدها بالكامل.' },
 { en: 'By 2050, space tourism will also be a reality for those who can afford it.', ar: 'بحلول 2050، السياحة في الفضاء هيبقى ليها وجود حقيقي للي يقدر يدفع.' },
 { en: 'Experts in the field believe that AI will surpass the processing power of living brains.', ar: 'الخبراء بيؤمنوا إن الذكاء الاصطناعي هيتخطى قوة معالجة المخ البشري.' },
 { en: 'By 2050, completely digital schools will be commonplace, and more than 70% of the student population will be enrolled in online degrees.', ar: 'بحلول 2050، المدارس الرقمية بالكامل هتبقى عادية، وأكتر من 70% من الطلبة هيكونوا في شهادات أونلاين.' },
 { en: 'Cash will most likely no longer be used in 2050. All transactions will be done virtually.', ar: 'الفلوس الكاش على الأغلب مش هتستخدم في 2050. كل المعاملات هتتعمل إلكتروني.' }
 ],
 },

 { id: 'sum', type: 'class', src: 'session',
 title: { en: 'Summary: what could you understand?', ar: 'الملخص: فهمت إيه؟' },
 lead: { en: 'The deck asks for one thing: sum up what you could understand from the video. Do it in five sentences, and name the three areas you found most surprising. The discussion question in the deck is the same job in a different way, so do both here.', ar: 'الجزء في الجلسة بيطلب حاجة واحدة: لخّص اللي فهمته من الفيديو. اعملها في خمس جمل، وسمّي التلات مجالات اللي فاجأتك أكتر. وسؤال المناقشة في الجزء هو نفس الشغل بطريقة تانية، فاعمل الاتنين هنا.' },
 ask: ['Sum up what you could understand from the video, in five sentences.', 'Which three predictions surprised you most, and why?', 'Which prediction do you think will not happen?', 'Which one do you want to happen?', 'Which one do you not want to happen?'],
 tell: ['Say your five-sentence summary to the class, then say the one prediction you would put money on, and the one you would not.', 'Then find a classmate whose summary named a different area, and tell the class which of the two predictions is more likely, using will, might or probably.'] },{ id: 'lang', type: 'phrases', src: 'video',
 title: { en: 'Useful language: saying how sure you are', ar: 'لغة مفيدة: بتقول إنت متأكد قد إيه' },
 lead: { en: 'This part says "let\'s check some useful language together". These are the phrases the video and the twenty questions use, and they are what you need for every stage after this one. Say each one out loud, then use three of them in the discussion that follows.', ar: 'الجزء في الجلسة بيقول let\'s check some useful language together. العبارات دي هي اللي الفيديو وأسئلة الجلسة العشرين بيستخدموها، وهي اللي محتاجها في كل مرحلة بعد كده. قول كل واحدة بصوت عالي، وبعدها استخدم تلاتة منهم في المناقشة اللي جاية.' },
 items: [
 { en: 'will + verb', ar: 'هيحصل (توقع واثق)', ex: 'The world will be very different by 2050.' },
 { en: 'is / are going to + verb', ar: 'هيحصل لأن الحاجة بدأت خلاص', ex: 'AI is going to change the job market.' },
 { en: 'might + verb', ar: 'ممكن يحصل (مش متأكد)', ex: 'Cars might drive themselves in ten years.' },
 { en: 'may + verb', ar: 'ممكن يحصل (رسمي شوية)', ex: 'Death may be a thing of the past.' },
 { en: 'will probably + verb', ar: 'على الأغلب هيحصل', ex: 'The future will probably be worse.' },
 { en: 'will most likely + verb', ar: 'على الأغلب قوي هيحصل', ex: 'Cash will most likely no longer be used.' },
 { en: 'by 2050', ar: 'بحلول 2050', ex: 'By 2050, schools will be digital.' },
 { en: 'in the next few decades', ar: 'في الكام عقد الجايين', ex: 'How will society evolve in the next few decades?' },
 { en: 'I doubt that.', ar: 'أشك إن', ex: 'I doubt that we will live on Mars.' },
 { en: 'I imagine.', ar: 'أتخيل إن', ex: 'I imagine robots will teach some classes.' },
 { en: 'Experts believe that.', ar: 'الخبراء بيقولوا إن', ex: 'Experts believe that AI will surpass the human brain.' },
 { en: 'the more., the more.', ar: 'كل ما. كل ما.', ex: 'The more we get connected, the more we stay apart.' }
 ],
 },

 { id: 'q1', type: 'class', src: 'session',
 title: { en: 'Discussion, first ten: you and your future', ar: 'مناقشة، العشرة الأولى: إنت ومستقبلك' },
 lead: { en: 'The deck, all ten of its questions, in its own words. Work in pairs. Answer, then ask your partner one follow-up question about the answer, the way you learned to do in Level 4. Use will, might or probably in every answer, and say how sure you are.', ar: 'الجزء في الجلسة، كل أسئلته العشرة، بكلامه هو. اشتغلوا في مجموعات اتنين. جاوب، وبعدها اسأل صاحبك سؤال تابع عن إجابته، بالطريقة اللي اتعلمتها في المستوى 4. استخدم will أو might أو probably في كل إجابة، وقول إنت متأكد قد إيه.' },
 ask: ['How often do you think about the future?', 'What do you hope for your own future?', 'What comes to mind when you think about your future?', 'What fears do you have for the future?', 'Where do you see yourself in ten, twenty and fifty years from now?', 'What futuristic things from science fiction movies do you want to happen in real life?', 'Barack Obama said "The best is yet to come". Do you agree?', 'What will the world\'s biggest problem be in the future?', 'Do you believe politicians who promise a great future? Why (not)?', 'What does the past teach us about the future?'],
 tell: ['Answer five of the ten, and after each one say how sure you are: I am sure that., I think. will., it might., I doubt that.', 'Then tell the class the one answer your partner gave that you did not expect.'] },

 { id: 'q2', type: 'class', src: 'session',
 title: { en: 'Discussion, second ten: the world and other people', ar: 'مناقشة، العشرة التانية: العالم والناس' },
 lead: { en: 'The deck, its other ten questions, in its own words. These are harder, because they are about other people and about the past. Keep the same three moves: answer, ask a follow-up, say how sure you are.', ar: 'الجزء في الجلسة، العشرة أسئلة التانية، بكلامه هو. دول أصعب، لأنهم عن ناس تانية وعن الماضي. خلّي نفس التلات حركات: جاوب، واسأل سؤال تابع، وقول إنت متأكد قد إيه.' },
 ask: ['How would you like to influence the future?', 'Does the expression "the good old days" mean that the future will probably be worse?', 'Are you optimistic or pessimistic about the future? Why?', 'What do you think about the future of where you live?', 'What are your plans for the immediate, near and far future?', 'What would you plan for your children\'s future?', 'When you were younger, what did you think about your future?', 'What technology will we be using in the future?', 'What are some major changes the world will see in the future?', 'Would you like to live 100 years in the future or the past? Why?'],
 tell: ['Answer four of the ten, and use a different future form in each answer: will, going to, might, may.', 'Then say which question was the hardest to answer, and why.'] },

 {"id": "rp1", "type": "roleplay", "title": {"en": "Pair work: how will the world change?", "ar": "شغل زوجين: العالم هيتغير إزاي؟"}, "lead": {"en": "This session asks you to present your ideas on how the world and society will change in the next few decades. Do it here with a partner, using the language this session teaches.", "ar": "الجلسة بيطلب منك تعرض أفكارك عن تغيّر العالم والمجتمع في العقود الجاية. اعملها هنا مع زميل، باللغة اللي الجلسة بتعلمها."}, "rules": {"en": "English only. Every prediction uses will, might or is going to. Tick each task when you have said it.", "ar": "إنجليزي بس. كل توقع بـ will أو might أو is going to. علّم على كل مهمة بعد ما تقولها."}, "done": {"en": "Both roles done", "ar": "الدورين خلصوا"}, "hint": {"en": "Tick each task as you do it", "ar": "علّم على كل مهمة بعد ما تعملها"}, "roles": [{"role": "A: you present first", "brief": "Give your view, then take questions.", "tasks": ["Say how you think the world will change in the next few decades.", "Give one example from the video.", "Say which change you think is best, and why.", "Ask your partner one question about their view."], "phrases": ["I think. will.", "In my opinion.", "For example.", "What do you think?"]}, {"role": "B: you respond", "brief": "React to A, then give your own view.", "tasks": ["Say one thing you agree with.", "Say one thing you doubt, with I doubt that.", "Give one example of your own.", "Ask A which change worries them most."], "phrases": ["I agree that.", "I doubt that.", "It might.", "I'm sure."]}]},
 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks, day one', ar: 'المهام، اليوم الأول' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' },
 t: [
 { en: 'Write the narrative story this session asks for: a time you were worried about something in the future. Eight sentences, past tenses for the story and will or might for the ending. The writing stage below has the plan, the starters and a model.', ar: 'اكتب القصة اللي الجلسة بيطلبها: مرة كنت قلقان من حاجة في المستقبل. تماني جمل، ماضي في الحكاية و will أو might في الآخر. مرحلة الكتابة تحت فيها الخطة والبدايات ومثال.' },
 { en: "Write three predictions of your own about 2050, using will or might.", ar: "اكتب تلات توقعات من عندك عن 2050 مش موجودة في فيديو الجلسة، بـ will أو might." },
 { en: "Shadowing: every line in the Shadowing stage, slow first and then natural, until all of them are done.", ar: "التقليد الصوتي: كل سطر في مرحلة Shadowing بتاعة الجلسة دي، البطيء الأول وبعدين الطبيعي، لحد ما تخلصهم كلهم." },
 { en: 'Bring your three predictions to the next class and say which one you think will really happen.', ar: 'هات توقعاتك التلاتة للحصة الجاية وقول أنهي واحدة فيهم هتحصل فعلاً.' }
 ] }
 ] }
];
/* ---------- 2. GRAMMAR AND VOCABULARY ---------- */
window.PRACTICE = {"pass":0.7,"draw":15,"gIntro":{"en":"Grammar questions","ar":"أسئلة القواعد"},"gBody":{"en":"Grammar only: will and going to, might and may, by and in with a year, if with the future, and where probably goes in the sentence.","ar":"قواعد بس: will و going to، و might و may، و by و in مع السنة، و if مع المستقبل، وفين مكان probably في الجملة."},"vIntro":{"en":"Vocabulary questions","ar":"أسئلة المفردات"},"vBody":{"en":"Words only: the ten areas of life in the video, from nanotechnology to the smart home.","ar":"كلمات بس: العشرة مجالات في الفيديو، من النانو تكنولوجي للبيت الذكي."},"grammarIds":["g1","g2","g3","g4","g5","g6","g7","g8","g9","g10","g11","g12"],"vocabIds":["v1","v2","v3","v4","v5","v6","v7","v8","v9","v10","v11","v12"],"bank":[{"id":"g1","kind":"mc","ctx":"will / going to","q":"A: The phone is ringing. B: I ___ answer it.","o":["will","am going to","might to"],"a":0,"why":"A decision made now, as you speak, takes will.","ar":"قرار بيتاخد دلوقتي وإنت بتتكلم بياخد will.","w":["","Am going to is for a plan made before you speak, and this decision is made now.","Might cannot take to: it is might answer it."]},{"id":"g2","kind":"mc","ctx":"will / going to","q":"Look at those clouds. It ___ rain.","o":["is going to","will","might to"],"a":0,"why":"You can see the evidence now, so the plan is already there: going to.","ar":"إنت شايف الدليل قدامك، فالخطة موجودة خلاص: going to.","w":["","Will says you are sure, but the clouds are the evidence that the rain is already coming.","Might cannot take to: it is might rain."]},{"id":"g3","kind":"mc","ctx":"will / going to","q":"A: I cannot open this file. B: I ___ help you.","o":["will","am going to","going to"],"a":0,"why":"An offer made at the moment of speaking takes will.","ar":"الجلسة اللي بيتقال في اللحظة بياخد will.","w":["","Am going to needs a plan made earlier, and this offer is made now.","Going to without am has no auxiliary, so it cannot be the verb."]},{"id":"g4","kind":"mc","ctx":"will / going to","q":"We ___ visit my aunt on Friday. We booked the tickets.","o":["are going to","will","might"],"a":0,"why":"It is already planned, so going to.","ar":"الحاجة متخططة خلاص، فـ going to.","w":["","Will suggests a decision made now, and the tickets are already booked.","Might says you are not sure, and the tickets are booked."]},{"id":"g5","kind":"mc","ctx":"might / may","q":"I am not sure about the weather. It ___ rain later.","o":["might","will","is going to"],"a":0,"why":"You are not sure, so might. Will and going to say you are sure.","ar":"إنت مش متأكد، فـ might. أما will و going to فمعناهم إنك متأكد.","w":["","Will says you are sure, and the sentence says you are not sure.","Is going to says you are sure, and the sentence says you are not sure."]},{"id":"g6","kind":"mc","ctx":"might / may","q":"Which sentence says the least?","o":["Robots may teach some classes.","Robots will teach some classes.","Robots are going to teach some classes."],"a":0,"why":"May is the weakest of the three, so it says the least.","ar":"may أضعف واحدة من التلاتة، فبتقول أقل حاجة.","w":["","Will is a strong claim, so it says more than may.","Are going to is also strong, and it says more than may."]},{"id":"g7","kind":"mc","ctx":"by / in","q":"___ 2050, every school will have tablets. (it will be finished before then)","o":["By","In","At"],"a":0,"why":"By a year means at or before that year.","ar":"by مع السنة معناها عند السنة دي أو قبلها.","w":["","In a year means during that year, not before it.","At is for a clock time or a point, not for a year with a deadline."]},{"id":"g8","kind":"mc","ctx":"by / in","q":"Life ___ 2050 will be very different. (that is the period)","o":["in","by","on"],"a":0,"why":"In a year means during that year, inside that period.","ar":"in مع السنة معناها جواها، في الفترة دي.","w":["","By a year means at or before that year, not during it.","On is for a day or a date, not for a year as a period."]},{"id":"g9","kind":"mc","ctx":"if + future","q":"If it ___ tomorrow, we will stay at home.","o":["rains","will rain","is raining"],"a":0,"why":"After if, use the present, not will.","ar":"بعد if بنستخدم المضارع، مش will.","w":["","After if the clause takes the present, not will.","Is raining is present continuous, and the sentence is about a general possibility."]},{"id":"g10","kind":"mc","ctx":"if + future","q":"If cars drive themselves, there ___ fewer accidents.","o":["will be","are","were"],"a":0,"why":"The if clause takes the present and the other half takes will.","ar":"جملة if بتاخد المضارع، والنص التاني بياخد will.","w":["","Are is present, and the result half of the sentence takes will.","Were is past, and the sentence looks forward."]},{"id":"g11","kind":"mc","ctx":"the more. the more","q":"The more we get connected, ___ we stay apart.","o":["the more","more","the most"],"a":0,"why":"The pattern is the more., the more.","ar":"الشكل هو the more. the more.","w":["","More alone does not make the pattern: it is the more, the more.","The most is the superlative, and the pattern needs the comparative."]},{"id":"g12","kind":"mc","ctx":"probably","q":"Where does probably go?","o":["The future will probably be worse.","The future probably will be worse.","Probably the future will be worse it."],"a":0,"why":"Probably goes after will and before the verb.","ar":"probably بتيجي بعد will وقبل الفعل.","w":["","Probably goes after will, not before it.","It at the end has nothing to refer to, and probably is in the wrong place."]},{"id":"v1","kind":"mc","ctx":"nanotechnology","q":"Nanotechnology works with things that are ___.","o":["extremely small","extremely large","extremely old"],"a":0,"why":"Nano means very, very small: nanobots go into the brain.","ar":"نانو معناها صغير قوي: النانوبوتس بتدخل المخ.","w":["","Nano means very small, not large.","Age has nothing to do with the word nanotechnology."]},{"id":"v2","kind":"mc","ctx":"3D printing","q":"A 3D printer makes ___.","o":["solid objects, one layer at a time","paper copies of documents","photographs of objects"],"a":0,"why":"It builds an object layer by layer, in three dimensions.","ar":"بيصنع الحاجة طبقة ورا طبقة، بتلات أبعاد.","w":["","A printer that only copies paper is an ordinary printer.","A photograph is flat, and this printer builds an object."]},{"id":"v3","kind":"mc","ctx":"self-driving","q":"A self-driving car ___.","o":["moves without a person driving it","drives only at night","drives itself to the garage for repairs"],"a":0,"why":"Self-driving means the car drives itself.","ar":"self-driving معناها العربية بتسوق نفسها.","w":["","Nothing in self-driving is about the time of day.","Driving to a garage is a destination, not the meaning of self-driving."]},{"id":"v4","kind":"mc","ctx":"artificial intelligence","q":"Artificial intelligence is ___.","o":["machines doing work that needs thinking","intelligence from another country","a kind of computer screen"],"a":0,"why":"AI is machines doing jobs that need human thinking.","ar":"الذكاء الاصطناعي ماكينات بتعمل شغل محتاج تفكير.","w":["","Artificial means made by people, not from another country.","A screen is hardware, not intelligence."]},{"id":"v5","kind":"mc","ctx":"online degree","q":"If you do an online degree, you ___.","o":["study for a university qualification on the internet","buy a certificate","study only at the university"],"a":0,"why":"It is a real qualification, taught over the internet.","ar":"شهادة حقيقية، بس بتتدرس على الإنترنت.","w":["","Buying a certificate is not studying, and an online degree is a real course.","Online means over the internet, not at the university building."]},{"id":"v6","kind":"mc","ctx":"the metaverse","q":"The metaverse is ___.","o":["a computer-made world you go into with avatars","a new social media app for photos","a kind of virtual reality headset"],"a":0,"why":"It is a virtual environment where your avatar meets other avatars.","ar":"بيئة افتراضية الآفاتار بتاعك بيقابل فيها آفاتارات تانية.","w":["","The metaverse is a place you enter, not an app for photographs.","A headset is the equipment you use to enter it, not the world itself."]},{"id":"v7","kind":"mc","ctx":"cashless","q":"A cashless shop ___.","o":["takes no notes or coins","gives you cash back","is cheaper than other shops"],"a":0,"why":"Cashless means no paper money and no coins.","ar":"cashless معناها مفيش فلوس ورق ولا عملات.","w":["","Cash back is money out, and cashless is about taking no cash.","Price has nothing to do with the word cashless."]},{"id":"v8","kind":"mc","ctx":"smart home","q":"A smart home ___.","o":["controls itself with sensors and AI","is a home with a fast internet connection","is a home built by a computer"],"a":0,"why":"It senses what you need and works without commands.","ar":"بيحس بإنت محتاج إيه وبيشتغل من غير أوامر.","w":["","Fast internet is not what makes a home smart; it is the sensors and the AI.","The house is built by people; smart means how it runs."]},{"id":"v9","kind":"mc","ctx":"hologram","q":"A hologram is ___.","o":["a picture made of light that looks three-dimensional","a very large television","a photograph printed on glass"],"a":0,"why":"It is light, not glass or paper, and it looks solid.","ar":"دي نور، مش زجاج ولا ورق، وبتشكل حاجة مجسمة.","w":["","Size is not what makes a hologram; it is the light.","A hologram is light, not a print on glass."]},{"id":"v10","kind":"mc","ctx":"colony","q":"A colony on Mars is ___.","o":["a group of people living there, far from home","a laboratory with no people in it","a holiday hotel"],"a":0,"why":"A colony is a group of settlers living in a new place.","ar":"الكولوني مجموعة ناس عايشة في مكان جديد بعيد.","w":["","A colony has people living in it.","A hotel is a short stay, and a colony is where people settle."]},{"id":"v11","kind":"mc","ctx":"decade","q":"Two decades is ___.","o":["twenty years","two years","two hundred years"],"a":0,"why":"A decade is ten years, so two are twenty.","ar":"العقد عشرة سنين، فاتنين عشرين سنة.","w":["","Two decades is two times ten, so it is not two years.","Two hundred years would be twenty decades."]},{"id":"v12","kind":"mc","ctx":"prediction","q":"A prediction is ___.","o":["a statement about what will happen","a report about what happened","a question about the present"],"a":0,"why":"You predict the future, so a prediction is about what will happen.","ar":"إنت بتتوقع المستقبل، فالتوقع عن اللي هيحصل.","w":["","A report about the past looks back, and a prediction looks forward.","A prediction is not a question, and it is not about the present."]}]};
/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: two classmates and a plan for 2050",
  "ar": "الاستماع: زميلين وخطة لـ 2050"
 },
 "lead": {
  "en": "A new conversation. The teacher asks the class to write one prediction about their city in 2050. Karim has bigger news than a prediction: he is going to leave in September. Salma does not believe he will come back. Count how many future forms the two of them use, and write down every join you hear.",
  "ar": "محادثة جديدة مكتوبة للجلسة دي. المدرس طلب من الفصل يكتبوا توقع واحد عن مدينتهم في 2050. كريم عنده خبر أكبر من توقع: هو هيسافر في سبتمبر. وسلمى مش مصدقة إنه هيرجع. عدّ كام صيغة مستقبل استخدموها، واكتب كل أداة ربط تسمعها."
 },
 "src": {
  "en": "Written for this session. It uses the future forms from the video and the questions: will, going to, might, may, probably, by 2050, and the more., the more. The conversation itself is not.",
  "ar": "مكتوبة للجلسة دي. بتستخدم صيغ المستقبل من الفيديو ومن أسئلة الجلسة نفسها: will و going to و might و may و probably و by 2050 و the more. the more. أما المحادثة نفسها فمش من الجلسة."
 },
 "people": {
  "Salma": {
   "en": "Salma",
   "ar": "سلمى"
  },
  "Karim": {
   "en": "Karim",
   "ar": "كريم"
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
    "en": "Two classmates, after the lesson, in the corridor. Listen for three things: where Karim is going in September, what he says he will do when he comes back, and the one thing Salma says she doubts.",
    "ar": "زميلين، بعد الحصة، في الكوريدور. اسمع تلات حاجات: كريم رايح فين في سبتمبر، وبيقول هيعمل إيه لما يرجع، والحاجة الواحدة اللي سلمى بتقول إنها بتشك فيها."
   },
   "phrase": "I did not do it. I have bigger news. I am going to leave in September.",
   "line": "l02",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"going to\" becomes /ɡənə/, and \"September\" carries the stress.",
    "ar": "«going to» بتبقى /ɡənə/، والنبرة على September."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "The joins, first: reason and result",
    "ar": "أدوات الربط الأول: السبب والنتيجة"
   },
   "body": {
    "en": "Two joins carry most of this conversation. Because gives the reason, and it can come in the middle: I am going to leave, because I got a place on the course. So gives the result, and it always comes before the result: I got a place on the course, so I am going to leave. The reason can also come first with so: I got a place, so. Read the four pairs below out loud before you play the recording, and notice that because and so say the same fact from two sides.",
    "ar": "فيه أداتين ربط شايلين أغلب المحادثة دي. because بتدي السبب، وممكن تيجي في النص: I am going to leave, because I got a place on the course. و so بتدي النتيجة، وبتيجي دايماً قبل النتيجة: I got a place on the course, so I am going to leave. والسبب ممكن ييجي الأول مع so. اقرأ الأربع أزواج اللي تحت بصوت عالي قبل ما تشغّل التسجيل، وخد بالك إن because و so بيقولوا نفس الحقيقة من ناحيتين."
   },
   "phrase": "I got a place on a course in Berlin, so I am going to leave in September.",
   "line": "l04",
   "careful": {
    "label": {
     "en": "Read the pairs first",
     "ar": "اقرأ الأزواج الأول"
    }
   },
   "natural": {
    "label": {
     "en": "Then the conversation",
     "ar": "وبعدها المحادثة"
    }
   },
   "where": {
    "en": "\"got a\" runs together as /ɡɒtə/, and \"so\" stays weak before the result.",
    "ar": "«got a» بتتقال /ɡɒtə/، و«so» بتفضل ضعيفة قبل النتيجة."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The joins, second: if, but, so that, which means",
    "ar": "أدوات الربط التانية: if و but و so that و which means"
   },
   "body": {
    "en": "If sets the condition and the other half says the result: If I pass the exam, I will start in September. After if there is no will, only the present. But turns the sentence round: I will come back, but maybe not to live. So that gives the purpose, and it takes can or will: I am saving money so that I can pay the first month. Which means explains what the fact in front of it involves: the course is two years, which means I will be away for a long time.",
    "ar": "if بتحط الشرط والنص التاني بيقول النتيجة: If I pass the exam, I will start in September. وبعد if مفيش will، مضارع بس. و but بتلف الجملة: I will come back, but maybe not to live. و so that بتدي الهدف، وبتاخد can أو will: I am saving money so that I can pay the first month. و which means بتفسر يعني إيه الحقيقة اللي قبلها: the course is two years, which means I will be away for a long time."
   },
   "phrase": "If you pass the exam, you will start in September? That is four weeks away.",
   "line": "l05",
   "careful": {
    "label": {
     "en": "No will after if",
     "ar": "مفيش will بعد if"
    }
   },
   "natural": {
    "label": {
     "en": "The whole conversation",
     "ar": "المحادثة كلها"
    }
   },
   "where": {
    "en": "\"If you\" runs together as /ɪfjə/, and the echo question rises at the end.",
    "ar": "«If you» بتتقال /ɪfjə/، وسؤال الاستغراب بيطلع في آخره."
   }
  },
  {
   "id": "p4",
   "head": {
    "en": "The future forms, and what to do after",
    "ar": "صيغ المستقبل، وبعدها تعمل إيه"
   },
   "body": {
    "en": "Four forms, and each one says something different about how sure the speaker is. Going to: it is planned or already starting (I am going to leave in September). Will: a prediction, said with confidence (you will hate the winter). Might and may: possible, not sure (I might come back at Christmas). Probably and most likely sit with will and make it softer (I will probably stay two years). Listen once for the joins, once for the forms, then answer the questions.",
    "ar": "أربع صيغ، وكل واحدة بتقول حاجة مختلفة عن مدى تأكد المتكلم. going to: متخططة أو بدأت خلاص (I am going to leave in September). will: توقع بيتقال بثقة (you will hate the winter). might و may: ممكن، مش متأكد (I might come back at Christmas). و probably و most likely بيقعدوا مع will وبيخففوه (I will probably stay two years). اسمع مرة لأدوات الربط، ومرة للصيغ، وبعدها جاوب الأسئلة."
   },
   "phrase": "So you will come back after two years?",
   "line": "l07",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"will\" is weak here, /wɪl/, and the question rises on \"years\".",
    "ar": "«will» ضعيفة هنا /wɪl/، والسؤال بيطلع عند years."
   }
  }
 ],
 "dlg": {
  "audio": "l8s1-listen.mp3",
  "tts": true,
  "note": {
   "en": "Salma and Karim are in the same class. Ten lines.",
   "ar": "سلمى وكريم في نفس الفصل. عشر سطر."
  },
  "lines": [
   {
    "id": "l01",
    "who": "Salma",
    "text": "So what did you write for the 2050 homework? I wrote about the metro. It will probably reach the airport by then.",
    "ar": "فكتبت إيه في واجب 2050؟ أنا كتبت عن المترو. على الأغلب هيوصل المطار بحلول الوقت ده.",
    "tip": {
     "en": "will probably: sure, but not certain.",
     "ar": "will probably: متأكد، بس مش قوي."
    },
    "start": 0.35,
    "end": 8.11
   },
   {
    "id": "l02",
    "who": "Karim",
    "text": "I did not do it. I have bigger news. I am going to leave in September.",
    "ar": "أنا ما عملتهوش. عندي خبر أكبر. أنا هسافر في سبتمبر.",
    "tip": {
     "en": "going to: it is planned and paid for.",
     "ar": "going to: متخططة ومدفوع فيها."
    },
    "start": 8.46,
    "end": 13.82
   },
   {
    "id": "l03",
    "who": "Salma",
    "text": "Leave? Why? You only started in January.",
    "ar": "تسافر؟ ليه؟ إنت بدأت في يناير بس.",
    "tip": {
     "en": "The short question asks for the reason.",
     "ar": "السؤال القصير بيسأل عن السبب."
    },
    "start": 14.17,
    "end": 18.49
   },
   {
    "id": "l04",
    "who": "Karim",
    "text": "I got a place on a course in Berlin, so I am going to leave in September, because the course is two years.",
    "ar": "جالي مكان في كورس في برلين، فهسافر في سبتمبر، لأن الكورس سنتين.",
    "tip": {
     "en": "so gives the result, because gives the reason.",
     "ar": "so بتدي النتيجة، و because بتدي السبب."
    },
    "start": 18.84,
    "end": 26.72
   },
   {
    "id": "l05",
    "who": "Salma",
    "text": "If you pass the exam, you will start in September? That is four weeks away.",
    "ar": "لو نجحت في الامتحان هتبدأ في سبتمبر؟ ده أربع أسابيع بعيد.",
    "tip": {
     "en": "If plus the present, then will: no will after if.",
     "ar": "if مع المضارع، وبعدها will: مفيش will بعد if."
    },
    "start": 27.07,
    "end": 33.43
   },
   {
    "id": "l06",
    "who": "Karim",
    "text": "If I pass, I will start in September. And I might not come back at Christmas, because the flights are expensive.",
    "ar": "لو نجحت، هبدأ في سبتمبر. وممكن ما أرجعش في الكريسماس، لأن الطيران غالي.",
    "tip": {
     "en": "might not: possible, but you are not sure.",
     "ar": "might not: ممكن، بس إنت مش متأكد."
    },
    "start": 33.78,
    "end": 42.06
   },
   {
    "id": "l07",
    "who": "Salma",
    "text": "So you will come back after two years?",
    "ar": "فهرجع بعد سنتين؟",
    "tip": {
     "en": "So here is a conclusion, not a result.",
     "ar": "so هنا استنتاج، مش نتيجة."
    },
    "start": 42.41,
    "end": 45.53
   },
   {
    "id": "l08",
    "who": "Karim",
    "text": "I will come back, but maybe not to live. I am saving money so that I can pay the first month of rent in Berlin.",
    "ar": "هرجع، بس يمكن مش أعيش هنا. بجمع فلوس عشان أقدر أدفع أول شهر إيجار في برلين.",
    "tip": {
     "en": "so that plus can gives the purpose.",
     "ar": "so that مع can بتدي الهدف."
    },
    "start": 45.88,
    "end": 52.44
   },
   {
    "id": "l09",
    "who": "Salma",
    "text": "The course is two years, which means you will be away for a long time. I doubt that you will come back at all.",
    "ar": "الكورس سنتين، وده معناه إنك هتبقى بعيد فترة طويلة. أنا أشك إنك هترجع أصلاً.",
    "tip": {
     "en": "which means explains the fact before it; I doubt that plus will.",
     "ar": "which means بتفسر الحقيقة اللي قبلها؛ و I doubt that مع will."
    },
    "start": 52.79,
    "end": 60.27
   },
   {
    "id": "l10",
    "who": "Karim",
    "text": "The more I think about it, the more I want to try. Write your metro prediction, and I will send you a photo of Berlin in September.",
    "ar": "كل ما أفكر فيها، كل ما أحب أجرب. اكتبي توقعك عن المترو، وأنا هبعتلك صورة لبرلين في سبتمبر.",
    "tip": {
     "en": "The more., the more.: two changes that move together.",
     "ar": "the more. the more.: تغييرين بيتحركوا مع بعض."
    },
    "start": 60.62,
    "end": 68.66
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "What is Karim going to do in September?",
   "o": [
    "He is going to leave for a two-year course in Berlin.",
    "He is going to start a new job in Cairo.",
    "He is going to take the exam again."
   ],
   "a": 0,
   "why": {
    "en": "I got a place on a course in Berlin, so I am going to leave in September, because the course is two years.",
    "ar": "جالي مكان في كورس في برلين، فهسافر في سبتمبر، لأن الكورس سنتين."
   }
  },
  {
   "id": "q2",
   "q": "What does he say about Christmas?",
   "o": [
    "He might not come back, because the flights are expensive.",
    "He will definitely come back for Christmas.",
    "He is going to spend Christmas in Cairo."
   ],
   "a": 0,
   "why": {
    "en": "And I might not come back at Christmas, because the flights are expensive.",
    "ar": "وممكن ما أرجعش في الكريسماس، لأن الطيران غالي."
   }
  },
  {
   "id": "q3",
   "q": "Why is he saving money?",
   "o": [
    "So that he can pay the first month of rent in Berlin.",
    "So that he can pay for the exam.",
    "So that he can fly home at Christmas."
   ],
   "a": 0,
   "why": {
    "en": "I am saving money so that I can pay the first month of rent in Berlin.",
    "ar": "بجمع فلوس عشان أقدر أدفع أول شهر إيجار في برلين."
   }
  },
  {
   "id": "q4",
   "q": "What does Salma doubt?",
   "o": [
    "That he will come back at all.",
    "That he will pass the exam.",
    "That the metro will reach the airport."
   ],
   "a": 0,
   "why": {
    "en": "I doubt that you will come back at all.",
    "ar": "أنا أشك إنك هترجع أصلاً."
   }
  },
  {
   "id": "q5",
   "q": "Which join does Karim use to give a purpose?",
   "o": [
    "so that",
    "so",
    "because"
   ],
   "a": 0,
   "why": {
    "en": "I am saving money so that I can pay. - so that plus can is the purpose.",
    "ar": "so that مع can بتدي الهدف."
   }
  },
  {
   "id": "q6",
   "q": "What does \"which means\" do in line 9?",
   "o": [
    "It explains what the fact before it involves.",
    "It gives the reason for the fact before it.",
    "It asks a question about the fact before it."
   ],
   "a": 0,
   "why": {
    "en": "The course is two years, which means you will be away for a long time - it spells out the result of the fact.",
    "ar": "الكورس سنتين، وده معناه إنك هتبقى بعيد - بتفسر نتيجة الحقيقة دي."
   }
  }
 ]
};
/* ---------- 4. READING ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'The Future We Were Promised', ar: 'المستقبل اللي وعدونا بيه' },
 text: [
 'In 1962, a cartoon called The Jetsons showed a family living in the sky. They had a robot cleaner, video phones and a car that folded into a briefcase. Sixty years later, two of those three things exist in some form, and the car still does not. Predictions about the future are like that: some arrive early, some arrive late, and some never arrive at all.',
 'The predictions that came true are usually the boring ones. Nobody made a film about paying for coffee with a phone, but that is the change that touched everybody. The video you watched in the lecture says cash will most likely disappear by 2050. In Sweden, most people already use almost no cash, so this prediction is not really a prediction: it is a description of something that has started.',
 'The predictions that fail usually fail for one reason: they are about a machine, and they forget the people. Self-driving cars were promised for 2020. They exist, but only in a few cities, because a car that drives itself has to understand a pedestrian who waves, a police officer who points, and a road that is being repaired. Engineers call this the last five per cent, and the last five per cent takes decades.',
 'There is a second reason a prediction can fail. It can be right and still not change anything, because it is too expensive. The video says that by 2050 space tourism will be a reality for those who can afford it. That sentence carries its own answer. A technology that only the very rich can buy is not a change in society; it is a new hobby for a small group of people.',
 'So what should you do with a prediction? Two things. First, ask what has already started. If the first part exists, the second part will probably arrive. Second, ask who pays. If the answer is nobody, the prediction will stay in the video. A prediction with a date and no money behind it is a wish.',
 'None of this means the future will be small. It means the future is made of things that are already here, growing slowly. The world of 2050 is being built now, in a laboratory, in a shop, in a classroom. You will not wake up in it one morning. You will walk into it, one ordinary decision at a time.'
 ],
 qs: [
 { id: 'r1', q: 'What happened to the three things the article says The Jetsons promised?',
 o: ['Two exist in some form, and the car still does not.', 'All three exist today.', 'None of them exist today.'], a: 0,
 why: { en: 'They had a robot cleaner, video phones and a car that folded into a briefcase. Sixty years later, two of those three things exist in some form, and the car still does not.', ar: 'كان عندهم مكنسة روبوت وفيديو فون وعربية بتتقفل في شنطة. بعد ستين سنة، اتنين من التلاتة موجودين بشكل ما، والعربية لسه لأ.' } },
 { id: 'r2', q: 'Why does the article say the cash prediction is not really a prediction?',
 o: ['Because in Sweden most people already use almost no cash.', 'Because nobody uses cash anywhere.', 'Because the video was made in Sweden.'], a: 0,
 why: { en: 'In Sweden, most people already use almost no cash, so this prediction is not really a prediction: it is a description of something that has started.', ar: 'في السويد معظم الناس ما بيستخدموش كاش تقريباً، فالتوقع ده مش توقع: ده وصف لحاجة بدأت.' } },
 { id: 'r3', q: 'Why are self-driving cars not everywhere yet?',
 o: ['A self-driving car has to understand people and roads that are not simple.', 'The technology does not exist at all.', 'Nobody wants to buy them.'], a: 0,
 why: { en: 'A car that drives itself has to understand a pedestrian who waves, a police officer who points, and a road that is being repaired.', ar: 'العربية اللي بتسوق نفسها لازم تفهم واحد بيرفع إيده، وظابط بيرشّد، وطريق بيتصلح.' } },
 { id: 'r4', q: 'What is wrong with the space tourism prediction, according to the article?',
 o: ['A technology only the very rich can buy does not change society.', 'Space tourism will never exist.', 'The video gives no date for it.'], a: 0,
 why: { en: 'A technology that only the very rich can buy is not a change in society; it is a new hobby for a small group of people.', ar: 'تكنولوجيا الأغنياء بس مش تغيير في المجتمع؛ دي هواية جديدة لمجموعة صغيرة.' } },
 { id: 'r5', q: 'What two questions should you ask about a prediction?',
 o: ['What has already started, and who pays?', 'When is the date, and who wrote it?', 'Is it in a film, and is it in the news?'], a: 0,
 why: { en: 'First, ask what has already started. Second, ask who pays.', ar: 'الأول: اسأل إيه اللي بدأ خلاص. والتاني: اسأل مين اللي بيدفع.' } },
 { id: 'r6', q: 'What does the last paragraph say about how the future arrives?',
 o: ['Slowly, through ordinary decisions, not in one morning.', 'Suddenly, all at once, in one year.', 'Only through big inventions by engineers.'], a: 0,
 why: { en: 'You will not wake up in it one morning. You will walk into it, one ordinary decision at a time.', ar: 'مش هتصحى تلاقي نفسك فيه يوم. إنت هتمشي نحوه، قرار عادي ورا قرار عادي.' } }
 ],
 personal: {
 q: { en: 'Write four sentences about a prediction you believe. One sentence with will about the world. One sentence with might about your own life. One sentence with if and no will after it. One sentence that says who pays, or who does not.', ar: 'اكتب أربع جمل عن توقع إنت مؤمن بيه. جملة بـ will عن العالم. وجملة بـ might عن حياتك إنت. وجملة بـ if ومن غير will بعدها. وجملة تقول مين اللي هيدفع، أو مين مش هيدفع.' },
 help: [
 { en: 'By 2050. will.', ar: 'بحلول 2050. هـ.' },
 { en: 'I might. in the next few years.', ar: 'ممكن أنا. في الكام سنة الجايين.' },
 { en: 'If., I will.', ar: 'لو. ، أنا هـ.' },
 { en: 'The people who pay for this are.', ar: 'الناس اللي هيدفعوا الحاجة دي هما.' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8,
 minWords: 70,
 needPhrases: 3,
 prompt: { en: 'Write a narrative story about a time you were worried about something in the future. Eight sentences. Tell it in the past, then end it with what you think now, using will or might. Use at least three of the phrases below, and keep the joins right: so before the result, because before the reason, no will after if.', ar: 'مهمة الجلسة نفسها من المهام: اكتب قصة عن مرة كنت قلقان من حاجة في المستقبل. تماني جمل. احكيها في الماضي، واختمها باللي بتفكر فيه دلوقتي، بـ will أو might. استخدم تلاتة على الأقل من العبارات اللي تحت، وخلي أدوات الربط صح: so قبل النتيجة، و because قبل السبب، ومفيش will بعد if.' },
 help: [
 { en: 'Start with the situation and the date: Two years ago, in my last year of school.', ar: 'ابدأ بالموقف والتاريخ: من سنتين، في آخر سنة ليا في المدرسة.' },
 { en: 'Say what you were worried about, and why: I was worried that., because.', ar: 'قول كنت قلقان من إيه، وليه: كنت قلقان إن. ، لأن.' },
 { en: 'Say what you did about it, with so: I talked to my father, so I.', ar: 'قول عملت إيه في الموضوع، بـ so: كلمت بابا، فـ.' },
 { en: 'End with now, not then: Today I think. / I might. / I doubt that.', ar: 'اختم بالدلوقتي مش وقتها: النهاردة أنا شايف. / ممكن. / أنا أشك إن.' }
 ],
 starters: [
 'Two years ago, I was really worried about…',
 'I was worried that I would not…',
 'The reason was simple:…',
 'I could not sleep for a week, so…',
 'My mother told me that…',
 'In the end…',
 'Today I think that…',
 'I might still., but I doubt that…'
 ],
 phrases: ['I was worried that', 'the reason was', 'so I decided to', 'in the end', 'I might', 'I doubt that', 'by the time', 'the more I thought about it'],
 model: 'Two years ago, in my last year of school, I was really worried about the final exam. I was worried that I would not get the grade I needed, because my English was the weakest subject on my report. I could not sleep for a week, so I decided to do something about it. I talked to my teacher and she gave me a plan: twenty minutes of listening every day. In the end, I passed, and I passed well. Today I think that the worry was bigger than the problem. I might take another big exam next year, but I doubt that I will lose sleep over it again.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20,
 fastSeconds: 5,
 tips: [
 { en: 'Answer, then say how sure you are: I am sure that., I think. will., it might., I doubt that.', ar: 'جاوب، وبعدها قول إنت متأكد قد إيه: I am sure that …، I think … will …، it might …، I doubt that …' },
 { en: 'Give one reason with because, and one result with so.', ar: 'ادي سبب واحد بـ because، ونتيجة واحدة بـ so.' },
 { en: 'If you stop, ask your partner the same question back.', ar: 'لو وقفت، اسأل صاحبك نفس السؤال.' }
 ],
 qs: [
 { id: 's1', q: 'What technology will we be using in the future?', qAr: 'إحنا هنستخدم أنهي تكنولوجيا في المستقبل؟',
 use: ['We will probably.', 'I think we might.'],
 model: 'I think we will probably use our voices for everything. We already talk to our phones, so in ten years we will talk to our homes and our cars too. I doubt that we will stop using screens completely, because we like looking at things.',
 modelAr: 'أنا شايف إننا على الأغلب هنستخدم صوتنا في كل حاجة. إحنا أصلاً بنتكلم مع موبايلاتنا، فبعد عشر سنين هنتكلم مع بيوتنا وعربياتنا كمان. وأنا أشك إننا هنبطل شاشات خالص، لأننا بنحب نبص على الحاجات.' },
 { id: 's2', q: 'What are some major changes the world will see in the future?', qAr: 'إيه أهم التغييرات اللي العالم هيشوفها في المستقبل؟',
 use: ['The biggest change will be.', 'A lot of jobs are going to.'],
 model: 'The biggest change will be in work, I think. A lot of jobs are going to disappear, and new ones will appear that nobody can name today. That means people will change careers more than once, so schools will have to teach adults too, not only children.',
 modelAr: 'أكبر تغيير هيكون في الشغل، أنا شايف. كتير من الوظايف هتختفي، ووظايف جديدة هتظهر محدش يعرف اسمها النهاردة. وده معناه إن الناس هتغير مهنتها أكتر من مرة، فالمدارس هتضطر تعلم كبار كمان، مش أطفال بس.' },
 { id: 's3', q: 'Where do you see yourself in ten years from now?', qAr: 'شايف نفسك فين بعد عشر سنين؟',
 use: ['In ten years, I will.', 'I hope I will., but I might.'],
 model: 'In ten years I will be forty-two. I hope I will be running my own small business, but I might still be working for somebody else, and that is fine too. The one thing I am sure about is that I will still be in Cairo, because my family is here.',
 modelAr: 'بعد عشر سنين هبقى اتنين وأربعين. أتمنى أكون بشغل مشروعي الصغير، وممكن أكون لسه بشتغل عند حد، وده عادي برضه. الحاجة الوحيدة اللي أنا متأكد منها إني هبقى لسه في القاهرة، لأن عيلتي هنا.' },
 { id: 's4', q: 'What fears do you have for the future?', qAr: 'عندك إيه مخاوف من المستقبل؟',
 use: ['I am afraid that.', 'My biggest fear is.'],
 model: 'My biggest fear is that the good jobs will need skills that only rich people can learn. If education stays expensive, the gap will get bigger, and that is a problem for everybody, not only for poor families. I am also afraid that we will stop talking to each other face to face.',
 modelAr: 'أكبر خوف عندي إن الشغل الكويس هيحتاج مهارات الأغنياء بس يقدروا يتعلموها. لو التعليم فضل غالي، الفرق هيكبر، وده مشكلة للكل، مش للأسر الغنية بس. وخايف كمان إننا نبطّل نتكلم مع بعض وش لوش.' },
 { id: 's5', q: 'Are you optimistic or pessimistic about the future? Why?', qAr: 'إنت متفائل ولا متشائم عن المستقبل؟ وليه؟',
 use: ['I am optimistic about., but pessimistic about.', 'I think. will get better, because.'],
 model: 'I am optimistic about medicine and pessimistic about the environment. Medicine will probably cure things that killed my grandfather, and that is a real gain. But the environment is different: the more we produce, the more we damage, and I do not see a government that is ready to pay the price.',
 modelAr: 'أنا متفائل عن الطب ومتشائم عن البيئة. الطب على الأغلب هيعالج حاجات قتلت جدي، وده مكسب حقيقي. بس البيئة حاجة تانية: كل ما ننتج أكتر، كل ما نأذي أكتر، ومش شايف حكومة مستعدة تدفع التمن.' },
 { id: 's6', q: 'What would you plan for your children\'s future?', qAr: 'هتخطط إيه لمستقبل ولادك؟',
 use: ['I would.', 'The most important thing will be.'],
 model: 'I would plan two things: a language and a skill. A language, because work will cross borders, and a skill with their hands, because a machine will do the easy work. The most important thing will be teaching them how to learn, because the job they train for might not exist when they finish.',
 modelAr: 'هخطط لحاجتين: لغة ومهارة. لغة، لأن الشغل هيعدي الحدود، ومهارة بإيديهم، لأن الماكينة هتعمل الشغل السهل. وأهم حاجة هتكون إني أعلمهم إزاي يتعلموا، لأن الوظيفة اللي هيتدربوا عليها ممكن ما تكونش موجودة لما يخلصوا.' }
 ]
};
/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 audio: 'l8s1-listen.mp3',
 minTakes: 1,
 lines: [
 {"id":"s01","slow":"l8s1-s01-slow.wav","who":"Salma","text":"So what did you write for the 2050 homework? I wrote about the metro. It will probably reach the airport by then.","ar":"فكتبت إيه في واجب 2050؟ أنا كتبت عن المترو. على الأغلب هيوصل المطار بحلول الوقت ده.","tip":{"en":"will probably: sure, but not certain.","ar":"will probably: متأكد، بس مش قوي."},"start":0.35,"end":8.11},
 {"id":"s02","slow":"l8s1-s02-slow.wav","who":"Karim","text":"I did not do it. I have bigger news. I am going to leave in September.","ar":"أنا ما عملتهوش. عندي خبر أكبر. أنا هسافر في سبتمبر.","tip":{"en":"going to: it is planned and paid for.","ar":"going to: متخططة ومدفوع فيها."},"start":8.46,"end":13.82},
 {"id":"s03","slow":"l8s1-s03-slow.wav","who":"Salma","text":"Leave? Why? You only started in January.","ar":"تسافر؟ ليه؟ إنت بدأت في يناير بس.","tip":{"en":"The short question asks for the reason.","ar":"السؤال القصير بيسأل عن السبب."},"start":14.17,"end":18.49},
 {"id":"s04","slow":"l8s1-s04-slow.wav","who":"Karim","text":"I got a place on a course in Berlin, so I am going to leave in September, because the course is two years.","ar":"جالي مكان في كورس في برلين، فهسافر في سبتمبر، لأن الكورس سنتين.","tip":{"en":"so gives the result, because gives the reason.","ar":"so بتدي النتيجة، و because بتدي السبب."},"start":18.84,"end":26.72},
 {"id":"s05","slow":"l8s1-s05-slow.wav","who":"Salma","text":"If you pass the exam, you will start in September? That is four weeks away.","ar":"لو نجحت في الامتحان هتبدأ في سبتمبر؟ ده أربع أسابيع بعيد.","tip":{"en":"If plus the present, then will: no will after if.","ar":"if مع المضارع، وبعدها will: مفيش will بعد if."},"start":27.07,"end":33.43},
 {"id":"s06","slow":"l8s1-s06-slow.wav","who":"Karim","text":"If I pass, I will start in September. And I might not come back at Christmas, because the flights are expensive.","ar":"لو نجحت، هبدأ في سبتمبر. وممكن ما أرجعش في الكريسماس، لأن الطيران غالي.","tip":{"en":"might not: possible, but you are not sure.","ar":"might not: ممكن، بس إنت مش متأكد."},"start":33.78,"end":42.06},
 {"id":"s07","slow":"l8s1-s07-slow.wav","who":"Salma","text":"So you will come back after two years?","ar":"فهرجع بعد سنتين؟","tip":{"en":"So here is a conclusion, not a result.","ar":"so هنا استنتاج، مش نتيجة."},"start":42.41,"end":45.53},
 {"id":"s08","slow":"l8s1-s08-slow.wav","who":"Karim","text":"I will come back, but maybe not to live. I am saving money so that I can pay the first month of rent in Berlin.","ar":"هرجع، بس يمكن مش أعيش هنا. بجمع فلوس عشان أقدر أدفع أول شهر إيجار في برلين.","tip":{"en":"so that plus can gives the purpose.","ar":"so that مع can بتدي الهدف."},"start":45.88,"end":52.44},
 {"id":"s09","slow":"l8s1-s09-slow.wav","who":"Salma","text":"The course is two years, which means you will be away for a long time. I doubt that you will come back at all.","ar":"الكورس سنتين، وده معناه إنك هتبقى بعيد فترة طويلة. أنا أشك إنك هترجع أصلاً.","tip":{"en":"which means explains the fact before it; I doubt that plus will.","ar":"which means بتفسر الحقيقة اللي قبلها؛ و I doubt that مع will."},"start":52.79,"end":60.27},
 {"id":"s10","slow":"l8s1-s10-slow.wav","who":"Karim","text":"The more I think about it, the more I want to try. Write your metro prediction, and I will send you a photo of Berlin in September.","ar":"كل ما أفكر فيها، كل ما أحب أجرب. اكتبي توقعك عن المترو، وأنا هبعتلك صورة لبرلين في سبتمبر.","tip":{"en":"The more., the more.: two changes that move together.","ar":"the more. the more.: تغييرين بيتحركوا مع بعض."},"start":60.62,"end":68.66}
 ],
 src: { en: 'Eight lines from the video you watched in the lecture, in the order they are spoken, cut down to their first half where the sentence was long. That video is the only recording this session has. It has no pauses for shadowing, so the model for each line is the device voice; the video itself plays at the top of the lecture, and you can stop it on any of these lines and say the line with it.', ar: 'تمانية سطور من الفيديو اللي اتفرجت عليه في المحاضرة، بالترتيب اللي بيتقالوا بيه، ومقصوصة على نصها الأول لو الجملة كانت طويلة. الفيديو ده هو التسجيل الوحيد في الجلسة. مفيش فيه وقفات للترديد، فالموديل لكل سطر بصوت الجهاز؛ والفيديو نفسه بيتشغل فوق في المحاضرة، وتقدر توقفه على أي سطر من دول وتقوله معاه.' }
};

/* ---------- 8. PREPARATION FOR SESSION 2 ---------- */
/* Session 2 of Level 8 is "The job interview". This preparation reviews Session 1's own material,
 the future forms and the words from the video, and gets the student ready to talk about work. */
window.PREP = {
 "next": "exam",
 "vocab": [
  {
   "en": "prediction",
   "ar": "توقع",
   "pct": 100,
   "ex": "A prediction with a date and no money behind it is a wish.",
   "src": "auth"
  },
  {
   "en": "by 2050",
   "ar": "بحلول 2050",
   "pct": 90,
   "ex": "By 2050, schools will be digital.",
   "src": "video"
  },
  {
   "en": "in the next few decades",
   "ar": "في الكام عقد الجايين",
   "pct": 80,
   "ex": "How will society evolve in the next few decades?",
   "src": "session"
  },
  {
   "en": "artificial intelligence",
   "ar": "الذكاء الاصطناعي",
   "pct": 70,
   "ex": "AI will surpass the processing power of living brains.",
   "src": "video"
  },
  {
   "en": "self-driving",
   "ar": "بيسوق نفسه",
   "pct": 60,
   "ex": "The technology for fully automated vehicles will exist.",
   "src": "video"
  },
  {
   "en": "career change",
   "ar": "تغيير المهنة",
   "pct": 50,
   "ex": "Some of us will definitely need to consider a career change.",
   "src": "video"
  },
  {
   "en": "job market",
   "ar": "سوق العمل",
   "pct": 40,
   "ex": "The job market will also face radical change.",
   "src": "video"
  },
  {
   "en": "I doubt that",
   "ar": "أشك إن",
   "pct": 30,
   "ex": "I doubt that you will come back at all.",
   "src": "auth"
  }
 ],
 "errorNote": {
  "en": "Two mistakes to watch. First, will after if: If I pass, I will start - never If I will pass. Second, going to and will are not the same: going to is for a plan that already exists (I am going to leave in September, I have the place), and will is for a decision made now or a prediction (I will help you, it will probably rain). If you are not sure, might is always safe.",
  "ar": "غلطتين خد بالك منهم. الأولى: will بعد if: If I pass, I will start، مش If I will pass أبداً. والتانية: going to و will مش زي بعض: going to لخطة موجودة خلاص (هسافر في سبتمبر، والمكان جالي)، و will لقرار بيتاخد دلوقتي أو توقع (هساعدك، على الأغلب هتمطر). ولو مش متأكد، might أأمن حاجة."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "\"If I ___ the exam, I will start in September.\"",
   "o": [
    "pass",
    "will pass",
    "passed"
   ],
   "a": 0,
   "why": {
    "en": "After if, use the present, never will.",
    "ar": "بعد if بنستخدم المضارع، مش will."
   }
  },
  {
   "id": "q2",
   "q": "\"Look at those clouds. It ___ rain.\"",
   "o": [
    "is going to",
    "will",
    "might to"
   ],
   "a": 0,
   "why": {
    "en": "You can see the evidence, so going to.",
    "ar": "إنت شايف الدليل، فـ going to."
   }
  },
  {
   "id": "q3",
   "q": "Which sentence is the least sure?",
   "o": [
    "It may rain.",
    "It will rain.",
    "It is going to rain."
   ],
   "a": 0,
   "why": {
    "en": "May is the weakest of the three.",
    "ar": "may أضعف واحدة من التلاتة."
   }
  },
  {
   "id": "q4",
   "q": "\"___ 2050, every school will have tablets.\" (finished before then)",
   "o": [
    "By",
    "In",
    "At"
   ],
   "a": 0,
   "why": {
    "en": "By a year means at or before it.",
    "ar": "by مع السنة معناها عندها أو قبلها."
   }
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "A new conversation with the words for the exam",
  "ar": "محادثة جديدة بكلمات الامتحان"
 },
 "dialogue": [
  {
   "who": "Nour",
   "text": "What is your prediction for 2050?",
   "ar": "توقعك إيه لـ2050؟",
   "audio": "prep-l8s1-s01.mp3"
  },
  {
   "who": "Karim",
   "text": "Self-driving cars, and artificial intelligence in every job.",
   "ar": "عربيات بتسوق نفسها، وذكاء اصطناعي في كل شغل.",
   "audio": "prep-l8s1-s02.mp3"
  },
  {
   "who": "Nour",
   "text": "In the next few decades the job market will change.",
   "ar": "في العقود الجاية سوق الشغل هيتغير.",
   "audio": "prep-l8s1-s03.mp3"
  },
  {
   "who": "Karim",
   "text": "I doubt that a career change will be easy.",
   "ar": "أشك إن تغيير المهنة هيبقى سهل.",
   "audio": "prep-l8s1-s04.mp3"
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
   "en": "2 people speak: Nour and Karim.",
   "ar": "2 أشخاص بيتكلموا: Nour و Karim."
  }
 },
 "marks": [
  "prediction",
  "by 2050",
  "in the next few decades",
  "artificial intelligence",
  "self-driving",
  "career change",
  "job market",
  "I doubt that"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Nour",
    "Karim",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Nour speaks first.",
    "ar": "Nour هو أول من يتكلم."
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
    "en": "Two people speak: Nour and Karim.",
    "ar": "شخصان يتكلمان: Nour وKarim."
   }
  }
 ],
 "title": {
  "en": "Before the exam",
  "ar": "قبل الامتحان"
 },
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {
   "en": "Before the exam",
   "ar": "قبل الامتحان"
  },
  "file": "l8s1-prep-v2.mp4",
  "minutes": 2,
  "covers": [
   {
    "en": "The words you have just learned",
    "ar": "كلمات الجلسة التي أنهيتها"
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

/* Spaced retrieval: earlier levels, three organised distances. */
window.RETRIEVAL = {
 "title": {
  "en": "Spaced retrieval",
  "ar": "الاسترجاع المتباعد"
 },
 "intro": {
  "en": "Language from earlier sessions and earlier levels, in situations it has never been in. Answer from memory first: the reasons come after you answer.",
  "ar": "لغة من جلسات ومستويات فاتت، في مواقف عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد الإجابة."
 },
 "sourceLine": {
  "en": "earlier levels",
  "ar": "مستويات فاتت"
 },
 "pools": {
  "d1": {
   "from": {
    "en": "the level before this one",
    "ar": "المستوى اللي قبل ده"
   },
   "items": [
    {
     "id": "d1a",
     "type": "gap",
     "q": "At a family lunch: \"What are you ___ do next year?\"  \"I am going to study again.\"",
     "o": [
      "going to",
      "go to",
      "went to",
      "go"
     ],
     "a": 0,
     "why": {
      "en": "Plans use \"going to\" plus the verb.",
      "ar": "الخطط بتستخدم \"going to\" والفعل."
     }
    },
    {
     "id": "d1b",
     "type": "choose",
     "q": "\"I ___ work at nine every day, so I sleep early.\"",
     "o": [
      "have to",
      "has to",
      "having to",
      "had to"
     ],
     "a": 0,
     "why": {
      "en": "With \"I\" the form is \"have to\".",
      "ar": "مع \"I\" الشكل هو \"have to\"."
     }
    },
    {
     "id": "d1c",
     "type": "correct",
     "q": "Which sentence is about a habit that is bad for you?",
     "o": [
      "I walk to work every day.",
      "I eat sweets every night.",
      "I sleep eight hours.",
      "I drink water."
     ],
     "a": 1,
     "why": {
      "en": "Sweets every night is the unhealthy habit.",
      "ar": "حلويات كل ليلة هي العادة غير الصحية."
     }
    },
    {
     "id": "d1d",
     "type": "gap",
     "q": "At an interview: \"Why do you want this ___?\"  \"Because I like working with people.\"",
     "o": [
      "job",
      "jobs",
      "working",
      "employ"
     ],
     "a": 0,
     "why": {
      "en": "One position is \"this job\".",
      "ar": "وظيفة واحدة بتبقى \"this job\"."
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "three levels back",
    "ar": "تلات مستويات لورا"
   },
   "items": [
    {
     "id": "d3a",
     "type": "gap",
     "q": "On Monday morning: \"Where ___ you go last night?\"  \"To my cousin's house.\"",
     "o": [
      "did",
      "do",
      "are",
      "was"
     ],
     "a": 0,
     "why": {
      "en": "A finished past action uses \"did\" in the question.",
      "ar": "حدث خلص في الماضي بياخد \"did\" في السؤال."
     }
    },
    {
     "id": "d3b",
     "type": "choose",
     "q": "\"We ___ a film about the sea last week.\"",
     "o": [
      "watch",
      "watched",
      "watching",
      "watches"
     ],
     "a": 1,
     "why": {
      "en": "\"Last week\" is finished, so the verb takes -ed.",
      "ar": "\"Last week\" خلص، فالفعل بياخد ed."
     }
    },
    {
     "id": "d3c",
     "type": "correct",
     "q": "Which line says where someone went on vacation?",
     "o": [
      "I go to Alexandria every year.",
      "I went to Alexandria last summer.",
      "I am going to Alexandria.",
      "I will go to Alexandria."
     ],
     "a": 1,
     "why": {
      "en": "\"Last summer\" is finished, so the past form is used.",
      "ar": "\"Last summer\" خلص، فبيتستخدم الماضي."
     }
    },
    {
     "id": "d3d",
     "type": "gap",
     "q": "A dish from another country arrived at the table. \"Where is this ___ from?\"",
     "o": [
      "dish",
      "dishes",
      "foods",
      "plates"
     ],
     "a": 0,
     "why": {
      "en": "One plate of food is a dish.",
      "ar": "طبق واحد اسمه dish."
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "six levels back",
    "ar": "ست مستويات لورا"
   },
   "items": [
    {
     "id": "d6a",
     "type": "gap",
     "q": "At the door: \"___ is your name?\"  \"It is Abeer.\"",
     "o": [
      "What",
      "Who",
      "How",
      "Where"
     ],
     "a": 0,
     "why": {
      "en": "A name is asked for with \"What is your name?\".",
      "ar": "الاسم بيتسأل عنه بـ \"What is your name?\"."
     }
    },
    {
     "id": "d6b",
     "type": "choose",
     "q": "\"___ a small shop near my house.\"",
     "o": [
      "There is",
      "There are",
      "It is",
      "They are"
     ],
     "a": 0,
     "why": {
      "en": "One shop takes \"There is\".",
      "ar": "محل واحد بياخد \"There is\"."
     }
    }
   ]
  }
 },
 "reading": {
  "from": {
   "en": "earlier levels",
   "ar": "مستويات فاتت"
  },
  "text": [
   "Last summer Hosny went to the sea with two friends. They stayed in a small hotel, ate fish every evening and swam before breakfast. He did not take many photographs, because he lost his phone on the second day.",
   "Next summer he is going to go again, but this time he has to work in July, so the trip is going to be in August. Abeer, his sister, is going to come too. She wants to see the same hotel and the same small restaurant near the beach."
  ],
  "qs": [
   {
    "q": "Where did Hosny go last summer?",
    "o": [
     "To the sea",
     "To the mountains",
     "To his cousin's house",
     "To the office"
    ],
    "a": 0,
    "why": {
     "en": "The passage says he went to the sea with two friends.",
     "ar": "النص بيقول إنه راح البحر مع صاحبين."
    }
   },
   {
    "q": "Why did he not take many photographs?",
    "o": [
     "He did not like the sea",
     "He lost his phone",
     "He forgot the camera at home",
     "The hotel had no photographs"
    ],
    "a": 1,
    "why": {
     "en": "The passage says he lost his phone on the second day.",
     "ar": "النص بيقول إنه ضيّع تليفونه في اليوم التاني."
    }
   },
   {
    "q": "When is the next trip going to be?",
    "o": [
     "In July",
     "In August",
     "Next week",
     "In the winter"
    ],
    "a": 1,
    "why": {
     "en": "He has to work in July, so the trip is going to be in August.",
     "ar": "لازم يشتغل في يوليو، فالرحلة هتبقى في أغسطس."
    }
   }
  ]
 }
};
