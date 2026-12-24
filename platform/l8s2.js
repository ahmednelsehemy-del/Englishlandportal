/* Level 8, Session 2. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l8s2';
window.SESSION_LEVEL = 8;
window.SESSION_N = 2;
/* English Land, Level 8, Session 2. The job interview: dynamic and stative verbs, collocations of
   accomplishment, and the language of a professional introduction.
 Built from "Session2 - Job interview.pptx" in the Level 8 folder. The Story part is left out until
 Ahmed approves the arc; the slot stays free so it drops in without renumbering what the student sees. */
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
 n: 2,
 title: { en: 'The job interview: flipping the questions', ar: 'مقابلة العمل: اقلب الأسئلة' },
 unit: { en: 'Work, ambition and the language of a professional introduction', ar: 'الشغل والطموح ولغة التعريف المهني' }
 },
 sessions: [
 { n: 1, title: { en: 'Life in 2050: what will the future look like?', ar: 'الحياة في 2050: المستقبل هيبقى شكله إيه؟' }, src: 'session' },
 { n: 2, title: { en: 'The job interview: flipping the questions', ar: 'مقابلة العمل: اقلب الأسئلة' }, src: 'session' },
 { n: 3, title: { en: 'Smart money', ar: 'فلوس بتفكير' }, src: 'session' },
 { n: 4, title: { en: 'Health and fitness', ar: 'الصحة واللياقة' }, src: 'session' },
 { n: 5, title: { en: 'Food and culture', ar: 'الأكل والثقافة' }, src: 'session' },
 { n: 7, title: { en: 'Friendship and relationships', ar: 'الصداقة والعلاقات' }, src: 'session' }
 ]
};

/* Story is deliberately absent: the Level 8 arc is not approved yet. When it is, 'story' is added
   after 'prep' and nothing above changes. */
window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'leadin', type: 'class', src: 'session',
 title: { en: 'Before we start: your last interview', ar: 'قبل ما نبدأ: آخر مقابلة عمل' },
 lead: { en: 'The session opens with two questions of its own. Answer both out loud before you go on: when was your last job interview in Egypt, and how did you prepare for it? Then one more, the question the session keeps coming back to: is an interview a one-way street where they ask and you answer, or is it a two-way street? Give one reason for your answer.', ar: 'الجلسة بيفتح بسؤالين من عندها. جاوب الاتنين بصوت عالي قبل ما تكمل: آخر مقابلة عمل عملتها في مصر كانت إمتى، وحضّرت ليها إزاي؟ وبعدها سؤال تالت، وهو اللي الجلسة بترجع له: المقابلة طريق واحد هما بيسألوا وإنت بتجاوب، ولا طريق في الاتجاهين؟ ادّي سبب واحد لإجابتك.' },
 ask: ['When was your last job interview in Egypt?', 'How did you prepare for it?', 'Is an interview a one-way street or a two-way street?'],
 tell: ['Say your answer in three sentences: the interview, the preparation, and one thing you would do differently.', 'Then say the one question you were afraid of, and why.'] },

 { id: 'journey', type: 'class', src: 'session',
 title: { en: 'Mona\'s journey', ar: 'حكاية منى' },
 lead: { en: 'Read what Mona says about her own working life, then answer the two questions under it. This is the session\'s own text from the deck.', ar: 'اقرأ اللي منى بتقوله عن حياتها العملية، وبعدها جاوب على السؤالين اللي تحت. ده نص الجلسة نفسه.' },
 quote: { en: 'Last year, I worked in a stagnant role. I decided to set a goal for myself to become an independent freelancer. I faced my fear of failure and eventually rose to the challenge. Now, I run a business in Maadi. I truly take pride in the work I do with my hands.', ar: 'السنة اللي فاتت كنت في وظيفة واقفة مكانها. قررت أحدد لنفسي هدف إني أبقى مستقلة. واجهت خوفي من الفشل وفي الآخر رفعت التحدي. دلوقتي بندير مشروع في المعادي. وأنا فعلًا بفتخر بالشغل اللي بعمله بإيديا.' },
 ask: ['Does Mona feel more confident now or before? Why?', 'Which of the five expressions of accomplishment does she use, and in what order?'],
 tell: ['Then tell the same story about yourself in five sentences, using at least three of the five expressions.'] },

 { id: 'article', type: 'class', src: 'session',
 title: { en: 'Flipping your job interview', ar: 'اقلب مقابلة العمل' },
 lead: { en: 'Read the article once, in one minute, and answer the one question under it before you read it again. The article is the deck\'s own text. Finally! You have landed an interview for a great job in Cairo. You have done your homework, prepared answers for all the usual questions, but is there more? A job interview is not a one-way conversation. The company is looking for the right candidate, but you are also looking for the right job for you. Flip the interview! Be confident and ask the questions that will help you decide if this is the job for you.', ar: 'اقرأ المقال مرة واحدة، في دقيقة، وجاوب على السؤال اللي تحته قبل ما تقراه تاني. المقال نص الجلسة نفسه.' },
 ask: ['What is the author\'s main advice in one sentence?', 'Why should you ask about training opportunities?', 'What does asking about career paths tell the employer?', 'Why ask your interviewer about their own career?'] },

 { id: 'matching', type: 'class', src: 'session',
 title: { en: 'Three business phrases', ar: 'تلات تعبيرات مهنية' },
 lead: { en: 'Match each phrase to its meaning, then say which one you have used yourself.', ar: 'وصّل كل تعبير بمعناه، وبعدها قول أنهي واحد استخدمته بنفسك.' },
 ask: ['What does "land an interview" mean?', 'What does "do your homework" mean here?', 'What does "a two-way street" mean?'],
 tell: ['Say which of the three you would use in an email, and which one only in speech.'] }
 ,{ id: 'dialogue', type: 'clip', src: 'session', audio: 'l8s2-lecture-dlg.mp3',
 title: { en: 'We go way back', ar: 'إحنا من زمان' },
 lead: { en: 'The introduction dialogue from the deck. Read it once, then answer the two questions. Play any line and say it with the voice, then answer the two questions.', ar: 'حوار التعريف من الجلسة. اقراه مرة، وبعدها جاوب على السؤالين. التسجيل بييجي سطر سطر لما الصوت يجهز.' },
 lines: [
 { who: 'Ahmed', en: 'Hi, I do not think we have met. I am Ahmed from the Cairo branch.', ar: 'أهلًا، أظن إننا ما اتقابلناش. أنا أحمد من فرع القاهرة.', start: 0, end: 5.16 },
 { who: 'Layla', en: 'Nice to meet you. I am Layla. Have you met Tarek?', ar: 'أهلًا بيك. أنا ليلى. قابلت طارق؟', start: 5.41, end: 9.97 },
 { who: 'Ahmed', en: 'Tarek? Yeah, we go way back! We studied at AUC together.', ar: 'طارق؟ أكيد، إحنا من زمان! درسنا مع بعض في الجامعة الأمريكية.', start: 10.22, end: 15.26 },
 { who: 'Tarek', en: 'Ahmed! Great to see you again!', ar: 'أحمد! نورت، عامل إيه!', start: 15.51, end: 18.23 }
 ],
 ask: ['Which phrase does Ahmed use to say he has known Tarek for a long time?', 'Which phrase introduces a third person, and who says it?'] },

 { id: 'comments', type: 'class', src: 'session',
 title: { en: 'Two comments on the same article', ar: 'تعليقين على نفس المقال' },
 lead: { en: 'Two people commented under the article. Read both, then answer. Notice how the second one disagrees without being rude.', ar: 'اتنين علّقوا على المقال. اقرأ الاتنين وبعدها جاوب. خد بالك إزاي التاني بيختلف من غير ما يكون قليل الأدب.' },
 quote: { en: 'Comment A: I am sorry, but I think you are being a bit unrealistic. In today\'s market, not all jobs are perfect. Comment B: Thank you for the really useful information. Can you help me with one thing?', ar: 'تعليق أ: آسف، بس أظنك شوية مش واقعي. في السوق النهارده مش كل الوظايف مثالية. تعليق ب: شكرًا على المعلومات المفيدة جدًا. ممكن تساعدني في حاجة واحدة؟' },
 ask: ['Which comment disagrees politely, and which phrase does it use?', 'Which comment shows appreciation, and which phrase?', 'Which softener appears in the disagreement?'] },

 { id: 'fair', type: 'class', src: 'session',
 title: { en: 'The job fair interview', ar: 'مقابلة معرض الوظايف' },
 lead: { en: 'You are at a recruitment fair in Cairo. Do both sides of the interview on your own, out loud. First the candidate, describing current projects with dynamic verbs. Then the HR manager, giving an opinion of the candidate with stative verbs. Two minutes each.', ar: 'إنت في معرض وظايف في القاهرة. اعمل الناحيتين لوحدك بصوت عالي. الأول المرشح وبتوصف مشاريعك الحالية بأفعال الحركة. وبعدها مدير الموارد البشرية وبتدي رأيك في المرشح بأفعال الحالة. دقيقتين لكل ناحية.' },
 ask: ['As the candidate: what are you working on at the moment? Use three dynamic verbs.', 'As the HR manager: what do you believe about this candidate? Use three stative verbs.', 'Which side was harder, and why?'],
 tell: ['Record yourself once, listen to it, and note the one sentence where you used the wrong kind of verb.'] },

 { id: 'rubric', type: 'class', src: 'session',
 title: { en: 'How the writing is marked', ar: 'الكتابة بتتصحح إزاي' },
 lead: { en: 'Read the rubric before you write, so you know what a 4 looks like. Then go to the Writing part and write your comment.', ar: 'اقرأ معايير التصحيح قبل ما تكتب، عشان تعرف الـ 4 شكلها إيه. وبعدها روح لجزء الكتابة واكتب تعليقك.' },
 ask: ['What separates a 3 from a 4?', 'What is the word count you have to hit?', 'Which two phrases must appear in your comment?'],
 tell: ['Say which mark you expect before you write, and check yourself against the rubric after.'] }
];

/* ---------- 2. GRAMMAR AND VOCABULARY ---------- */
window.PRACTICE = {"pass":0.7,"draw":15,"gBody":{"en":"Every item here tests the same grammar: dynamic verbs with -ing, stative verbs without it, and the short answers that go with both. They are set in a staff room, a bank, a job fair and a payslip, never in the same sentences as the lecture.","ar":"كل سؤال هنا بيختبر نفس القاعدة: أفعال الحركة بـ ing، وأفعال الحالة من غيرها، والإجابات القصيرة اللي بتمشي مع الاتنين. المواقف في غرفة المدرسين وبنك ومعرض وظايف وكشف راتب، مش نفس جمل المحاضرة."},"vBody":{"en":"Every item here tests the session own words: the five expressions of accomplishment, the three business phrases from the article, and the words the interview adds, in new sentences about work.","ar":"كل سؤال هنا على كلمات الجلسة: خمس عبارات الإنجاز، وتلات عبارات من المقال، والكلمات اللي المقابلة بتضيفها، في جمل جديدة عن الشغل."},"gIntro":{"en":"Dynamic verbs describe an action in progress and take -ing. Stative verbs describe a feeling, a thought or a fact, and rarely take -ing.","ar":"أفعال الحركة بتوصف فعل بيحصل دلوقتي وبتاخد ing. أفعال الحالة بتوصف إحساس أو فكرة أو حقيقة، ونادرًا بتاخد ing."},"vIntro":{"en":"The expressions of accomplishment, the three business phrases from the article, and the words the interview adds: go way back, training opportunities, career path and the softeners.","ar":"عبارات الإنجاز، وتلات عبارات من المقال، والكلمات اللي المقابلة بتضيفها: go way back و training opportunities و career path و softeners."},"bank":[{"id":"g1","kind":"mc","ctx":"In the interview","q":"She ___ in Nile Towers this month, so she is easy to reach.","o":["is working","works always","work","working"],"a":0,"why":"A current project in progress takes the continuous: is working.","ar":"مشروع حالي شغال عليه بياخد المضارع المستمر: is working.","w":["","Works always puts the adverb in the wrong place; the adverb goes before the verb: always works.","Work is the bare form, and she needs is working here.","Working has no auxiliary, so it cannot be the whole verb of the sentence."]},{"id":"g2","kind":"mc","ctx":"Giving an opinion","q":"I ___ she is qualified for the role.","o":["believe","am believing","believing","believes"],"a":0,"why":"Believe is stative, so it stays in the simple form with I.","ar":"believe فعل حالة، فبيفضل في الصيغة البسيطة مع I.","w":["","Believe is stative, so it does not take the continuous: am believing is not English here.","Believing has no auxiliary and cannot stand as the verb.","Believes goes with he, she and it; with I the form is believe."]},{"id":"g3","kind":"mc","ctx":"Correcting a sentence","q":"Which sentence is right?","o":["I am knowing the manager.","I know the manager.","I knowing the manager.","I knows the manager."],"a":1,"why":"Know is stative and does not take -ing.","ar":"know فعل حالة ومش بياخد ing.","w":["I am knowing puts a stative verb in the continuous, which English does not do.","","I knowing has no auxiliary and no tense.","I knows takes the he, she, it ending after I."]},{"id":"g4","kind":"mc","ctx":"Right now","q":"Right now she ___ of accepting the offer.","o":["thinks","is thinking","think","thinking"],"a":1,"why":"Think as a mental process in progress takes the continuous.","ar":"think بمعنى التفكير الجاري بياخد المضارع المستمر.","w":["Thinks is the simple form, and right now asks for the action in progress.","","Think goes with I, you, we and they; with she it needs the -s or the continuous.","Thinking has no auxiliary, so it cannot be the verb."]},{"id":"g5","kind":"mc","ctx":"A fact","q":"The office ___ in Maadi, near the metro.","o":["is","is being","are","be"],"a":0,"why":"A fact about a place takes the simple form.","ar":"حقيقة عن مكان بتاخد الصيغة البسيطة.","w":["","Is being would describe temporary behaviour, not the fact of where the office is.","The office is singular, so it takes is.","Be is the base form and needs is here."]},{"id":"g6","kind":"mc","ctx":"Error correction","q":"Find the mistake: \"She is wanting to start the training in Alexandria.\"","o":["is wanting","to start","the training","in Alexandria"],"a":0,"why":"Want is stative: she wants.","ar":"want فعل حالة: she wants.","w":["","To start is correct: want takes the infinitive.","The training is correct: the definite article names the course already mentioned.","In Alexandria is correct: in is the preposition for a city."]},{"id":"g7","kind":"mc","ctx":"In the interview","q":"I ___ a goal for myself last year and I ___ to the challenge.","o":["set / rose","am setting / am rising","setted / rised","setting / rising"],"a":0,"why":"Both are finished actions in the past, so both take the past form.","ar":"الاتنين أحداث خلصت في الماضي، فبياخدوا صيغة الماضي.","w":["","Last year is finished time, so the continuous of now does not fit.","Set and rise are irregular: setted and rised are not words.","Setting and rising are participles with no auxiliary and no past tense."]},{"id":"g8","kind":"mc","ctx":"Describing a project","q":"He ___ his own business now, and he ___ pride in it.","o":["runs / takes","is running / is taking","run / take","running / taking"],"a":0,"why":"Run a business and take pride are facts about now, in the simple form.","ar":"run a business و take pride حقائق عن دلوقتي، في الصيغة البسيطة.","w":["","Run a business and take pride state a settled fact, not an action in progress, so the simple form fits here.","He takes the -s ending: runs and takes.","Running and taking are participles with no auxiliary."]},{"id":"v1","kind":"mc","ctx":"Business phrases","q":"She worked hard and finally ___ an interview at the bank.","o":["landed","won","caught","took"],"a":0,"why":"Land an interview means to get one successfully.","ar":"land an interview معناها إنك تحصل على مقابلة.","w":["","You win a prize or a competition, not an interview.","Catch is for a bus, a train or an illness, not an interview.","Take an interview is not the phrase; you land an interview."]},{"id":"v2","kind":"mc","ctx":"Business phrases","q":"Before the interview, do your ___ on the company.","o":["homework","housework","work","home"],"a":0,"why":"Do your homework means to prepare and research.","ar":"do your homework معناها تحضّر وتدور.","w":["","Housework is cleaning the house, not preparing for an interview.","Work on its own does not make the phrase; the phrase is do your homework.","Home is a place, and do your home is not a phrase."]},{"id":"v3","kind":"mc","ctx":"Business phrases","q":"An interview should be a ___ street: both sides ask questions.","o":["two-way","one-way","long","short"],"a":0,"why":"A two-way street means both people act together.","ar":"two-way street معناها الطرفين بيعملوا حاجة مع بعض.","w":["","A one-way street is the opposite: only one side acts.","Long describes length, not who acts.","Short describes length, not who acts."]},{"id":"v4","kind":"mc","ctx":"Accomplishment","q":"She ___ her fear of failure and started again.","o":["faced","met","looked","saw"],"a":0,"why":"Face a fear means to confront it.","ar":"face a fear معناها تواجهه.","w":["","Meet a fear is not the phrase; you meet a person or a deadline.","Look at a fear is not the phrase, and looked would need at.","See is noticing something with your eyes, not confronting a fear."]},{"id":"v5","kind":"mc","ctx":"Accomplishment","q":"He ___ a goal for the new year.","o":["set","put","made","did"],"a":0,"why":"Set a goal is the fixed collocation.","ar":"set a goal هي التركيبة الثابتة.","w":["","Put a goal is not the phrase.","Make a goal is not the collocation English uses here; you set a goal.","Do a goal is not a phrase."]},{"id":"v6","kind":"mc","ctx":"Accomplishment","q":"The team ___ to the challenge and finished the project.","o":["rose","raised","rised","lifted"],"a":0,"why":"Rise to the challenge means to meet it well.","ar":"rise to the challenge معناها تقابل التحدي كويس.","w":["","Raise needs an object: you raise something, and nothing is raised here.","Rised is not a word; rise is irregular: rise, rose, risen.","Lift needs an object too, and it is not this phrase."]},{"id":"v7","kind":"mc","ctx":"Accomplishment","q":"She ___ a business in Maadi with her own hands.","o":["runs","works","does","makes"],"a":0,"why":"Run a business means to manage it.","ar":"run a business معناها تديره.","w":["","Work a business is not the phrase.","Do a business is not the phrase.","Make a business is not the phrase; you run a business."]},{"id":"v8","kind":"mc","ctx":"Accomplishment","q":"I ___ pride in the work I do.","o":["take","make","get","do"],"a":0,"why":"Take pride in is the fixed phrase.","ar":"take pride in هي العبارة الثابتة.","w":["","Make pride in is not a phrase.","Get pride in is not a phrase.","Do pride in is not a phrase; the fixed phrase is take pride in."]},{"id":"g9","kind":"mc","ctx":"In the interview","q":"I ___ what you mean, but I see it differently.","o":["understand","am understanding","understanding","understands"],"a":0,"why":"Understand is stative, so it stays in the simple form.","ar":"understand فعل حالة، فبيفضل في الصيغة البسيطة.","w":["","Understand is stative, so it does not take the continuous.","Understanding has no auxiliary and cannot be the verb.","Understands goes with he, she and it, not with I."]},{"id":"g10","kind":"mc","ctx":"Describing a project","q":"He ___ a new job at the moment.","o":["is looking for","looks for","look for","looking for"],"a":0,"why":"At the moment asks for the action in progress, so it takes is looking for.","ar":"at the moment بيطلب الفعل اللي بيحصل دلوقتي، فبياخد is looking for.","w":["","Looks for is the simple form, and at the moment asks for the action in progress.","Look for goes with I, you, we and they; with he it needs looks for or the continuous.","Looking for has no auxiliary, so it cannot be the verb."]},{"id":"g11","kind":"mc","ctx":"Correcting a sentence","q":"Which sentence is right?","o":["She is having two brothers.","She has two brothers.","She having two brothers.","She have two brothers."],"a":1,"why":"Have for possession is stative, so it stays in the simple form: she has.","ar":"have بمعنى الملكية فعل حالة، فبيفضل بسيط: she has.","w":["Have for possession is stative, so it does not take the continuous.","","Having has no auxiliary and no tense.","Have goes with I, you, we and they; she takes has."]},{"id":"g12","kind":"mc","ctx":"Accomplishment","q":"He ___ to the challenge and ___ the project last month.","o":["rose / finished","rises / finishes","rising / finishing","rised / finished"],"a":0,"why":"Last month is finished time, so both verbs take the past form.","ar":"last month وقت خلص، فالفعلين في الماضي.","w":["","Rises and finishes are present forms, and last month is finished time.","Rising and finishing are participles with no auxiliary and no past tense.","Rised is not a word; rise is irregular: rise, rose, risen."]},{"id":"v9","kind":"mc","ctx":"Meeting people","q":"We ___ way back: we studied at the same school.","o":["go","come","get","walk"],"a":0,"why":"Go way back means you have known each other a long time.","ar":"go way back معناها إنكم تعرفوا بعض من زمان.","w":["","Come way back is not the phrase.","Get way back is not the phrase.","Walk way back is about walking, not about knowing someone for years."]},{"id":"v10","kind":"mc","ctx":"The interview","q":"She asked about ___ opportunities, because she wants to learn more in the job.","o":["training","train","trained","trainer"],"a":0,"why":"Training opportunities is the phrase: training comes before the noun.","ar":"training opportunities هي العبارة: training بتيجي قبل الاسم.","w":["","Train is the verb, and the phrase needs the noun before opportunities.","Trained is the past form of the verb.","A trainer is the person who trains, not the opportunities."]},{"id":"v11","kind":"mc","ctx":"The interview","q":"He asked about his ___ path: what he could become in five years.","o":["career","carrier","caring","cars"],"a":0,"why":"Career path is the phrase for the jobs you move through.","ar":"career path هي العبارة للوظايف اللي بتتنقل بينها.","w":["","A carrier is something that carries goods or a signal.","Caring is looking after someone.","Cars is the vehicle, and it does not go with path here."]},{"id":"v12","kind":"mc","ctx":"Disagreeing politely","q":"\"A bit\" and \"a little\" are ___ : they make a disagreement softer.","o":["softeners","softness","soft","softly"],"a":0,"why":"A softener is a word that makes what you say less direct.","ar":"softener هي الكلمة اللي بتخلي كلامك أقل مباشرة.","w":["","Softness is the noun for being soft, not the name for a word that softens.","Soft is the adjective.","Softly is the adverb, and it describes how you speak, not the word itself."]}]};

window.LISTEN = {
 title: { en: 'Listening: a queue at the recruitment fair', ar: 'الاستماع: طابور في معرض الوظايف' },
 lead: { en: 'A new conversation, written for this session: two people meet in the queue at a recruitment fair in Cairo and start talking about the jobs they are looking for. The transcript stays closed until you answer.', ar: 'محادثة جديدة مكتوبة للجلسة دي: شخصين اتقابلوا في الطابور في معرض وظايف في القاهرة وبدأوا يتكلموا عن الشغل اللي بيدوروا عليه. النص مقفول لحد ما تجاوب.' },
 src: { en: 'Written for this session, using the dynamic and stative verbs, the five expressions of accomplishment, and the polite disagreement phrases from the lecture.', ar: 'مكتوبة للجلسة دي، وبتستخدم أفعال الحركة والحالة، وتعبيرات الإنجاز الخمسة، وعبارات الاختلاف المؤدب من المحاضرة.' },
 people: { Nadia: { en: 'Nadia, an HR manager', ar: 'نادية، مديرة موارد بشرية' }, Mostafa: { en: 'Mostafa, a candidate', ar: 'مصطفى، مرشح' } },
 audio: 'l8s2-listen.mp3',
 dlg: { audio: 'l8s2-listen.mp3', lines: [
  { id: 'l01', who: 'Nadia', start: 0.0, end: 4.76, slow: 'l8s2-l01-slow.wav', en: 'Is this your first fair this year? The queue is longer than last time.', ar: 'ده أول معرض ليك السنة دي؟ الطابور أطول من المرة اللي فاتت.' },
  { id: 'l02', who: 'Mostafa', start: 5.01, end: 12.33, slow: 'l8s2-l02-slow.wav', en: 'It is. I am looking for a role in marketing. I am currently working on two campaigns, so I know the work well.', ar: 'أيوه. بدور على وظيفة في التسويق. حاليًا بشتغل على حملتين، فأنا عارف الشغل كويس.' },
  { id: 'l03', who: 'Nadia', start: 12.58, end: 18.1, slow: 'l8s2-l03-slow.wav', en: 'Good. I believe the team needs someone like that. What did you do before?', ar: 'كويس. أنا شايفة إن الفريق محتاج حد زي كده. عملت إيه قبل كده؟' },
  { id: 'l04', who: 'Mostafa', start: 18.35, end: 28.59, slow: 'l8s2-l04-slow.wav', en: 'Last year I set a goal for myself and faced my fear of a career change. I rose to the challenge and now I run a small project on my own.', ar: 'السنة اللي فاتت حددت لنفسي هدف وواجهت خوفي من تغيير المجال. رفعت التحدي ودلوقتي بندير مشروع صغير لوحدي.' },
  { id: 'l05', who: 'Nadia', start: 28.84, end: 35.24, slow: 'l8s2-l05-slow.wav', en: 'I am sorry, but I think you are being a bit unrealistic about the salary at this stage.', ar: 'آسفة، بس أظنك شوية مش واقعي بخصوص المرتب في المرحلة دي.' },
  { id: 'l06', who: 'Mostafa', start: 35.49, end: 42.65, slow: 'l8s2-l06-slow.wav', en: 'Thank you for the really useful information. Can you help me with one thing: what does the training look like?', ar: 'شكرًا على المعلومة المفيدة جدًا. ممكن تساعدني في حاجة واحدة: التدريب شكله إيه؟' },
  { id: 'l07', who: 'Nadia', start: 42.9, end: 52.26, slow: 'l8s2-l07-slow.wav', en: 'Six weeks, and you will be working with a senior colleague. I am meeting candidates until four. Do you know the office in Maadi?', ar: 'ست أسابيع، وهتشتغل مع زميل أقدم. أنا بمقابل المرشحين لحد أربعة. تعرف المكتب اللي في المعادي؟' },
  { id: 'l08', who: 'Mostafa', start: 52.51, end: 58.59, slow: 'l8s2-l08-slow.wav', en: 'I do. I take pride in arriving early, so I will be there at half past three.', ar: 'أعرفه. أنا بفتخر إني بوصل بدري، فهكون هناك تلاتة ونص.' }
 ]},
 qs: [
  { id: 'q1', q: 'What is Mostafa looking for?', o: ['A role in marketing', 'A job in a bank', 'A training course only', 'A job in another country'], a: 0,
    why: { en: 'He says "I am looking for a role in marketing."', ar: 'هو بيقول "I am looking for a role in marketing".' } },
  { id: 'q2', q: 'Which expression of accomplishment does Mostafa use first?', o: ['take pride in', 'set a goal', 'rise to the challenge', 'run a business'], a: 1,
    why: { en: 'He says "I set a goal for myself" before the others.', ar: 'بيقول "I set a goal for myself" قبل الباقي.' } },
  { id: 'q3', q: 'How does Nadia disagree with him?', o: ['You are wrong.', 'I am sorry, but I think you are being a bit unrealistic.', 'That is not true at all.', 'I do not want to talk about it.'], a: 1,
    why: { en: 'That is her line, with the softener "a bit".', ar: 'دي جملتها، وفيها التخفيف "a bit".' } },
  { id: 'q4', q: 'When is Mostafa going to the office?', o: ['At four', 'At half past three', 'At six weeks', 'Tomorrow morning'], a: 1,
    why: { en: 'He says he will be there at half past three.', ar: 'بيقول هيكون هناك تلاتة ونص.' } }
 ]
};

/* ---------- 4. READING ---------- */
window.READING = {
 title: { en: 'Reading: the job ad', ar: 'القراءة: إعلان الوظيفة' },
 lead: { en: 'Read the job ad once, then answer the four questions. Every answer is in the ad itself.', ar: 'اقرأ إعلان الوظيفة مرة، وبعدها جاوب على الأسئلة الأربعة. كل إجابة موجودة في الإعلان نفسه.' },
 src: { en: 'The ad is the deck\'s own text, rewritten in full sentences so nothing is missing.', ar: 'الإعلان نص الجلسة نفسه، مكتوب بجمل كاملة عشان ما يكونش ناقص.' },
 passage: [
  'Tour guide wanted. A small company in Downtown Cairo is looking for a tour guide for short walking tours around the main places of interest in the area. The guide also advises visitors on restaurants and shopping.',
  'Requirements. You have a university degree. You have at least one year of experience with groups. You speak English well and you know the history of Downtown. You are friendly, you are patient, and you can work at the weekend.',
  'The work is four hours a day, five days a week. Training is provided in the first month. The salary is discussed at the interview, and the company pays travel inside Cairo.'
 ],
   pass: 0.7,
qs: [
  { id: 'r1', q: 'What two things does the guide advise visitors about?', o: ['Hotels and flights', 'Restaurants and shopping', 'Museums and tickets', 'Buses and trains'], a: 1,
    why: { en: 'The ad says the guide advises on restaurants and shopping.', ar: 'الإعلان بيقول إن المرشد بينصح عن المطاعم والتسوق.' } },
  { id: 'r2', q: 'How much experience with groups does the ad ask for?', o: ['No experience', 'At least one year', 'Three years', 'Five years'], a: 1,
    why: { en: 'The requirements say at least one year of experience with groups.', ar: 'المتطلبات بتقول سنة خبرة على الأقل مع مجموعات.' } },
  { id: 'r3', q: 'When does the guide have to be able to work?', o: ['At night only', 'At the weekend', 'In the first month only', 'On Fridays only'], a: 1,
    why: { en: 'The ad says you can work at the weekend.', ar: 'الإعلان بيقول تقدر تشتغل في الويك إند.' } },
  { id: 'r4', q: 'What does the company pay for besides the salary?', o: ['Food', 'Travel inside Cairo', 'A phone', 'A hotel'], a: 1,
    why: { en: 'The ad says the company pays travel inside Cairo.', ar: 'الإعلان بيقول الشركة بتدفع المواصلات جوه القاهرة.' } }
 ]
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 title: { en: 'Writing: your comment on the article', ar: 'الكتابة: تعليقك على المقال' },
 lead: { en: 'Write a comment of 50 to 75 words under the Flipping your interview article. Use one phrase to agree, one to disagree politely, and one softener. Then check yourself against the rubric.', ar: 'اكتب تعليق من 50 لـ 75 كلمة تحت مقال اقلب مقابلة العمل. استخدم عبارة واحدة للاتفاق، وواحدة للاختلاف المؤدب، وواحدة للتخفيف. وبعدها راجع نفسك على معايير التصحيح.' },
 min: 50, max: 75,
 must: ['one phrase of agreement', 'one phrase of polite disagreement', 'one softener (a bit / a little)'],
 rubric: [
  { mark: 4, en: 'Outstanding content, perfect tone, no errors.' },
  { mark: 3, en: 'Clear opinion, minor slips.' },
  { mark: 2, en: 'Tone too casual, many errors.' },
  { mark: 1, en: 'Task incomplete.' }
 ],
 model: 'I agree with the main idea: an interview is a two-way street, and asking questions shows confidence. I am sorry, but I think the article is a bit optimistic about small companies, because they often have no training plan. Thank you for the useful examples. Next time I will prepare two questions before I go in.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 title: { en: 'Speaking: the interview at the fair', ar: 'التحدث: المقابلة في المعرض' },
 lead: { en: 'Record yourself doing the interview twice: once as the candidate and once as the HR manager. Two minutes each. Use at least three of the five expressions of accomplishment, and keep the polite disagreement phrase for the manager.', ar: 'سجّل نفسك وانت بتعمل المقابلة مرتين: مرة مرشح ومرة مدير موارد بشرية. دقيقتين لكل مرة. استخدم على الأقل تلاتة من تعبيرات الإنجاز الخمسة، وخلي عبارة الاختلاف المؤدب للمدير.' },
 need: 90,
 prompts: [
  'Candidate: tell me about a project you are working on now.',
  'Candidate: what did you do last year that you are proud of?',
  'Manager: what do you believe about this candidate, and what is one concern?',
  'Manager: disagree politely with one thing the candidate said.'
 ]
};

/* ---------- 8. SHADOWING ---------- */
window.SHADOW = {
 audio: 'l8s2-listen.mp3',
 minTakes: 1,
 lines: [
 {"id":"l01","slow":"l8s2-l01-slow.wav","who":"Nadia","text":"Is this your first fair this year? The queue is longer than last time.","ar":"ده أول معرض ليك السنة دي؟ الطابور أطول من المرة اللي فاتت.","tip":{"en":"\"this year\" with the present perfect idea: the fair is still going on.","ar":"\"this year\" مع فكرة المضارع التام: المعرض لسه شغال."},"start":0,"end":4.76},
 {"id":"l02","slow":"l8s2-l02-slow.wav","who":"Mostafa","text":"It is. I am looking for a role in marketing. I am currently working on two campaigns, so I know the work well.","ar":"أيوه. بدور على وظيفة في التسويق. حاليًا بشتغل على حملتين، فأنا عارف الشغل كويس.","tip":{"en":"\"am looking for\" and \"am working on\": actions happening now, so the continuous form.","ar":"\"am looking for\" و \"am working on\": أفعال بتحصل دلوقتي، فبنستخدم الصيغة المستمرة."},"start":5.01,"end":12.33},
 {"id":"l03","slow":"l8s2-l03-slow.wav","who":"Nadia","text":"Good. I believe the team needs someone like that. What did you do before?","ar":"كويس. أنا شايفة إن الفريق محتاج حد زي كده. عملت إيه قبل كده؟","tip":{"en":"\"I believe\" is stative: no -ing. \"needs\" agrees with \"the team\".","ar":"\"I believe\" فعل حالة: مفيش -ing. و \"needs\" بتاخد s مع \"the team\"."},"start":12.58,"end":18.1},
 {"id":"l04","slow":"l8s2-l04-slow.wav","who":"Mostafa","text":"Last year I set a goal for myself and faced my fear of a career change. I rose to the challenge and now I run a small project on my own.","ar":"السنة اللي فاتت حددت لنفسي هدف وواجهت خوفي من تغيير المجال. رفعت التحدي ودلوقتي بندير مشروع صغير لوحدي.","tip":{"en":"\"set a goal\" and \"faced my fear\" are past simple; \"am running\" is happening now.","ar":"\"set a goal\" و \"faced my fear\" ماضي بسيط؛ و \"am running\" بتحصل دلوقتي."},"start":18.35,"end":28.59},
 {"id":"l05","slow":"l8s2-l05-slow.wav","who":"Nadia","text":"I am sorry, but I think you are being a bit unrealistic about the salary at this stage.","ar":"آسفة، بس أظنك شوية مش واقعي بخصوص المرتب في المرحلة دي.","tip":{"en":"\"I am sorry, but I think...\" is the polite disagreement, then the point itself.","ar":"\"I am sorry, but I think...\" هي الاختلاف المؤدب، وبعدها النقطة نفسها."},"start":28.84,"end":35.24},
 {"id":"l06","slow":"l8s2-l06-slow.wav","who":"Mostafa","text":"Thank you for the really useful information. Can you help me with one thing: what does the training look like?","ar":"شكرًا على المعلومة المفيدة جدًا. ممكن تساعدني في حاجة واحدة: التدريب شكله إيه؟","tip":{"en":"\"Thank you for the really useful information\": thank you for plus the noun.","ar":"\"Thank you for the really useful information\": thank you for وبعدها الاسم."},"start":35.49,"end":42.65},
 {"id":"l07","slow":"l8s2-l07-slow.wav","who":"Nadia","text":"Six weeks, and you will be working with a senior colleague. I am meeting candidates until four. Do you know the office in Maadi?","ar":"ست أسابيع، وهتشتغل مع زميل أقدم. أنا بمقابل المرشحين لحد أربعة. تعرف المكتب اللي في المعادي؟","tip":{"en":"\"will be working\" is the future continuous: in progress at a future time.","ar":"\"will be working\" مستقبل مستمر: شغل جاري في وقت في المستقبل."},"start":42.9,"end":52.26},
 {"id":"l08","slow":"l8s2-l08-slow.wav","who":"Mostafa","text":"I do. I take pride in arriving early, so I will be there at half past three.","ar":"أعرفه. أنا بفتخر إني بوصل بدري، فهكون هناك تلاتة ونص.","tip":{"en":"\"I take pride in arriving\": take pride in plus the -ing form.","ar":"\"I take pride in arriving\": take pride in وبعدها الفعل بـ -ing."},"start":52.51,"end":58.59}
 ],
 src: { en: 'The eight lines of this session\'s own listening conversation, in the order they are spoken. The recording is the conversation itself; there are no gaps left for repeating, so each line also has its own slow file. Play the slow file, say the line with it twice, then play the full conversation and say the line where it falls.', ar: 'تمانية سطور محادثة الاستماع بتاعة الجلسة دي، بالترتيب اللي بيتقالوا بيه. التسجيل هو المحادثة نفسها؛ مفيش فراغات مخصصة للترديد، فكل سطر ليه ملف بطيء لوحده. شغّل الملف البطيء وقول السطر معاه مرتين، وبعدين شغّل المحادثة كاملة وقول السطر في مكانه.' }
};

/* ---------- 9. SPACED RETRIEVAL ---------- */
window.RETRIEVAL = {"title":{"en":"Spaced retrieval","ar":"الاسترجاع المتباعد"},"intro":{"en":"Language from earlier sessions and earlier levels, in situations it has never been in. Answer from memory first: the reasons come after you answer.","ar":"لغة من جلسات ومستويات فاتت، في مواقف عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد الإجابة."},"sourceLine":{"en":"the last session and earlier levels","ar":"الجلسة اللي فاتت ومستويات فاتت"},"pools":{"d1":{"from":{"en":"the last session","ar":"الجلسة اللي فاتت"},"items":[{"id":"d1a","type":"gap","q":"At a bus stop: \"By 2050, cars ___ drive themselves.\"  \"I hope so.\"","o":["will","are","did","were"],"a":0,"why":{"en":"A prediction about the future uses will.","ar":"التوقع عن المستقبل بياخد will."}},{"id":"d1b","type":"choose","q":"\"The meeting ___ at nine tomorrow, probably.\"","o":["might start","started","starting","starts yesterday"],"a":0,"why":{"en":"Might shows a prediction that is not certain.","ar":"might بتوري توقع مش مؤكد."}},{"id":"d1c","type":"correct","q":"Which sentence is about a plan?","o":["I will probably visit my aunt.","I am going to visit my aunt on Friday.","I visited my aunt.","I visit my aunt every Friday."],"a":1,"why":{"en":"Going to with a fixed day is a plan.","ar":"going to مع يوم محدد خطة."}},{"id":"d1d","type":"gap","q":"At the office: \"She ___ finish the report yesterday, but she was ill.\"","o":["was going to","will","is going to","goes to"],"a":0,"why":{"en":"A plan for the past that did not happen takes \"was going to\".","ar":"الخطة اللي كانت للامبارح ومعملتهاش بتاخد \"was going to\"."}},{"id":"d1e","type":"gap","q":"At work: \"I ___ the doctor at four tomorrow. It is booked.\"","o":["am seeing","see","saw","have seen"],"a":0,"why":{"en":"An arrangement already made takes the present continuous: am seeing.","ar":"الموعد اللي اتحدد خلاص بياخد المضارع المستمر: am seeing."}}]},"d3":{"from":{"en":"earlier levels","ar":"مستويات فاتت"},"items":[{"id":"d3a","type":"gap","q":"At a family lunch: \"Where ___ you go last summer?\"  \"To Alexandria.\"","o":["did","do","are","was"],"a":0,"why":{"en":"A finished past action takes did in the question.","ar":"حدث خلص في الماضي بياخد did في السؤال."}},{"id":"d3b","type":"choose","q":"\"I ___ to the gym twice a week, but this week I am busy.\"","o":["go","am going","went","going"],"a":0,"why":{"en":"A habit takes the simple present.","ar":"العادة بتاخد المضارع البسيط."}},{"id":"d3c","type":"correct","q":"Which question asks about a rule at work?","o":["Do you have to wear a uniform?","Do you wearing a uniform?","Are you have to wear a uniform?","You have to wear a uniform?"],"a":0,"why":{"en":"The question form is do you have to.","ar":"صيغة السؤال do you have to."}},{"id":"d3d","type":"gap","q":"At the market: \"I ___ three kilos of oranges yesterday.\"","o":["bought","buy","buys","am buying"],"a":0,"why":{"en":"\"Yesterday\" is finished time, so the past simple.","ar":"\"Yesterday\" وقت خلص، فالماضي البسيط."}},{"id":"d3e","type":"gap","q":"At home: \"We ___ to the sea last August, and it rained every day.\"","o":["went","go","are going","have gone"],"a":0,"why":{"en":"\"Last August\" is finished time, so the past simple.","ar":"\"Last August\" وقت خلص، فالماضي البسيط."}}]},"d6":{"items":[{"id":"d6a","type":"gap","q":"At the door: \"___ is your phone number?\"","o":["What","Who","How","Where"],"a":0,"why":{"en":"A number is asked for with \"What\".","ar":"الرقم بيتسأل عنه بـ \"What\"."}},{"id":"d6b","type":"gap","q":"In class: \"___ books are on the desk?\"","o":["How many","How much","What","Which"],"a":0,"why":{"en":"A countable plural takes \"How many\".","ar":"الجمع المعدود بياخد \"How many\"."}},{"id":"d6c","type":"gap","q":"At the shop: \"___ is this shirt?\"  \"Two hundred pounds.\"","o":["How much","How many","What","Which"],"a":0,"why":{"en":"A price is asked for with \"How much\".","ar":"السعر بيتسأل عنه بـ \"How much\"."}},{"id":"d6d","type":"gap","q":"At the station: \"___ does the bus leave?\"  \"At seven.\"","o":["What time","What","Which","Who"],"a":0,"why":{"en":"A clock time is asked for with \"What time\".","ar":"الساعة بيتسأل عنها بـ \"What time\"."}}]}},"reading":{"from":{"en":"the last session and earlier levels","ar":"الجلسة اللي فاتت ومستويات فاتت"},"text":["Next year Hosny is going to move to a flat near his office, because he has to start work at eight. He will probably sell his car and go to work by metro.","Last summer he went to the sea with his family and stayed in a small hotel. He did not like the long drive, so he is going to take the train this time. His sister is going to come with him again."],"personal": {"q": {"en": "Write four sentences about a job you would like to apply for: what it asks for, what you can already do, and what you would need to learn.", "ar": "اكتب أربع جمل عن وظيفة نفسك تقدم لها: بتطلب إيه، وانت بتعرف تعمل إيه دلوقتي، وهتحتاج تتعلم إيه."}, "help": [{"en": "Start with: I would like to apply for ...", "ar": "ابدأ بـ: ..."}, {"en": "Use the words from the job ad: experience, requirements, apply.", "ar": "استخدم كلمة من كلمات الجلسة."}]}, "qs":[{"q":"Why is Hosny going to move?","o":["Because the rent is cheap","Because he has to start work at eight","Because he lost his job","Because his sister asked him to"],"a":1,"why":{"en":"The passage says he is going to move because he has to start work at eight.","ar":"النص بيقول إنه هينقل لأنه لازم يبدأ شغل الساعة تمانية."}},{"q":"How did he travel to the sea last summer?","o":["By train","By car","By metro","By bus"],"a":1,"why":{"en":"He did not like the long drive, so last time it was by car.","ar":"هو ما حبش السواقة الطويلة، يبقى المرة اللي فاتت كانت بالعربية."}},{"q":"How is he going to travel this time?","o":["By train","By car","By plane","He is not going"],"a":0,"why":{"en":"He is going to take the train this time.","ar":"هو هيركب القطر المرة دي."}}]}};

/* ---------- 10. PREPARATION FOR SESSION 3 ---------- */
window.PREP = {
 "title": {
  "en": "Before Session 3: smart money",
  "ar": "قبل الجلسة 3: الفلوس الذكية"
 },
 "next": "session",
 "pass": 0.75,
 "marks": [
  "budget",
  "income",
  "expense",
  "save",
  "splurge",
  "debt",
  "invest",
  "afford"
 ],
 "errorNote": {
  "en": "Two things to watch. First, splurge and invest are not the same: splurging takes money out and nothing comes back, investing puts money where something returns. Second, afford takes can: I can afford the van, not I afford the van, and after cannot it is the base verb: we cannot afford it.",
  "ar": "خد بالك من حاجتين. الأول، splurge و invest مش زي بعض: التبذير بيمشي فلوس وما يرجعش حاجة، والاستثمار بيحط فلوس في حاجة بترجّع. والتاني، afford بتاخد can: I can afford the van، مش I afford the van، وبعد cannot بيجي الفعل الأساسي: we cannot afford it."
 },
 "vocab": [
  {
   "en": "budget",
   "ar": "ميزانية",
   "pct": 100,
   "ex": "We made a budget for the workshop before we bought anything.",
   "def": "A plan for how you will spend and save your money.",
   "src": "session"
  },
  {
   "en": "income",
   "ar": "الدخل",
   "pct": 92,
   "ex": "Our income is steady in winter and slow in summer.",
   "def": "The money you earn or receive regularly.",
   "src": "session"
  },
  {
   "en": "expense",
   "ar": "مصروف",
   "pct": 84,
   "ex": "A new saw is a big expense, but we need it.",
   "def": "Money that you spend on something.",
   "src": "session"
  },
  {
   "en": "save",
   "ar": "يوفّر",
   "pct": 76,
   "ex": "We save a part of every order.",
   "def": "To keep money for future use instead of spending it.",
   "src": "session"
  },
  {
   "en": "splurge",
   "ar": "يبذر على حاجة غالية",
   "pct": 68,
   "ex": "He splurged on good chairs for the waiting room.",
   "def": "To spend a lot of money on something enjoyable.",
   "src": "session"
  },
  {
   "en": "debt",
   "ar": "دَين",
   "pct": 60,
   "ex": "We took no loan, so we have no debt.",
   "def": "Money that you owe to another person or a bank.",
   "src": "session"
  },
  {
   "en": "invest",
   "ar": "يستثمر",
   "pct": 52,
   "ex": "We invest in tools that last ten years.",
   "def": "To put money into something, hoping to earn more later.",
   "src": "session"
  },
  {
   "en": "afford",
   "ar": "يقدر يدفع",
   "pct": 44,
   "ex": "After this order we can afford the van.",
   "def": "To have enough money to pay for something.",
   "src": "session"
  }
 ],
 "readingTitle": {
  "en": "A new conversation with the words for Session 3",
  "ar": "محادثة جديدة بكلمات الجلسة 3"
 },
 "readQ": {
  "id": "read1",
  "q": "Who is asking the questions in this conversation?",
  "o": [
   "Kamal, the retired accountant",
   "Hassan, the workshop owner",
   "A bank clerk",
   "A customer"
  ],
  "a": 0,
  "why": {
   "en": "Kamal asks and Hassan answers: Kamal is the retired accountant next door.",
   "ar": "كمال بيسأل وحسن بيجاوب: كمال هو المحاسب المعاش اللي جنبه."
  }
 },
 "wordsAudio": false,
 "dialoguePending": false,
 "dialogue": [
  {
   "who": "Hassan",
   "text": "Kamal, come and see. This order is the biggest we have ever had, and I do not know where to start.",
   "ar": "كمال، تعالى شوف. الطلبية دي أكبر حاجة جت لنا، ومش عارف أبدأ منين.",
   "audio": "l8s2-prep-s3-01.mp3"
  },
  {
   "who": "Kamal",
   "text": "Start with the numbers, not with the wood. What is your income this month, and what is one expense you cannot avoid?",
   "ar": "ابدأ بالأرقام مش بالخشب. دخلك الشهر ده إيه، وإيه المصروف اللي مش تقدر تستغنى عنه؟",
   "audio": "l8s2-prep-s3-02.mp3"
  },
  {
   "who": "Hassan",
   "text": "Income is one big order. The expense I cannot avoid is the wood itself. The rest I can move.",
   "ar": "الدخل طلبية كبيرة. والمصروف اللي مش أقدر أستغنى عنه هو الخشب نفسه. الباقي أقدر أحركه.",
   "audio": "l8s2-prep-s3-03.mp3"
  },
  {
   "who": "Kamal",
   "text": "Then write a budget tonight: one line for the wood, one for the men's wages, one for what you save. A budget is a plan, not a wish.",
   "ar": "يبقى اكتب ميزانية النهاردة: سطر للخشب، وسطر لأجور الرجالة، وسطر للي توفّره. الميزانية خطة، مش أمنية.",
   "audio": "l8s2-prep-s3-04.mp3"
  },
  {
   "who": "Hassan",
   "text": "And the bank called again about a loan. I said no. I do not want debt over my head in a slow summer.",
   "ar": "والبنك اتصل تاني بخصوص قرض. قلت لأ. مش عايز دَين فوق دماغي في صيف بطيء.",
   "audio": "l8s2-prep-s3-05.mp3"
  },
  {
   "who": "Kamal",
   "text": "That is the right answer. Save first, then invest in the one tool that earns for you, not in the three that look nice.",
   "ar": "ده الرد الصح. وفّر الأول، وبعدين استثمر في العدة اللي بتكسبلك، مش في التلاتة اللي شكلها حلو.",
   "audio": "l8s2-prep-s3-06.mp3"
  },
  {
   "who": "Hassan",
   "text": "But I want to splurge on one thing: good chairs for the waiting room, so the customers stay and order again.",
   "ar": "بس عايز أبذر على حاجة واحدة: كراسي كويسة لقاعة الانتظار، عشان الزباين يقعدوا ويطلبوا تاني.",
   "audio": "l8s2-prep-s3-07.mp3"
  },
  {
   "who": "Kamal",
   "text": "That is not splurging, that is investing. Splurging is money that leaves and never comes back. Chairs bring customers back.",
   "ar": "ده مش تبذير، ده استثمار. التبذير فلوس بتمشي وما ترجعش. الكراسي بترجّع الزباين.",
   "audio": "l8s2-prep-s3-08.mp3"
  },
  {
   "who": "Hassan",
   "text": "So after this order we can afford the van, and the van is the thing that carries the next order.",
   "ar": "يعني بعد الطلبية دي نقدر ندفع تمن العربية، والعربية هي اللي هتشيل الطلبية الجاية.",
   "audio": "l8s2-prep-s3-09.mp3"
  }
 ],
 "quiz": [
  {
   "id": "q1",
   "q": "\"We cannot ___ a new van this year.\"",
   "o": [
    "afford",
    "invest",
    "save"
   ],
   "a": 0,
   "why": {
    "en": "Afford means to have enough money to pay for something.",
    "ar": "afford معناها إنك معاك فلوس كفاية تدفع."
   }
  },
  {
   "id": "q2",
   "q": "Money you owe to a bank is your ___.",
   "o": [
    "debt",
    "income",
    "budget"
   ],
   "a": 0,
   "why": {
    "en": "Debt is money you owe.",
    "ar": "debt هي الفلوس اللي عليك."
   }
  },
  {
   "id": "q3",
   "q": "Which one puts money where something comes back?",
   "o": [
    "invest",
    "splurge",
    "spend"
   ],
   "a": 0,
   "why": {
    "en": "Investing puts money where it can earn more later.",
    "ar": "الاستثمار بيحط فلوس في حاجة تقدر تكسب أكتر بعدين."
   }
  },
  {
   "id": "q4",
   "q": "\"Our ___ is steady in winter and slow in summer.\"",
   "o": [
    "income",
    "expense",
    "debt"
   ],
   "a": 0,
   "why": {
    "en": "Income is the money that comes in regularly.",
    "ar": "income هي الفلوس اللي بتدخل بانتظام."
   }
  }
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Hassan",
    "Kamal",
    "A customer",
    "The bank clerk"
   ],
   "a": 0,
   "why": {
    "en": "Hassan speaks first: he calls Kamal to come and see the order.",
    "ar": "حسن أول من يتكلم: بينادي كمال يجي يشوف الطلبية."
   }
  },
  {
   "id": "vq2",
   "q": "What does Hassan refuse?",
   "o": [
    "A loan from the bank",
    "The big order",
    "The new chairs"
   ],
   "a": 0,
   "why": {
    "en": "He refuses the loan because he does not want debt in a slow summer.",
    "ar": "بيرفض القرض لأنه مش عايز دَين في صيف بطيء."
   }
  },
  {
   "id": "vq3",
   "q": "What does Kamal call the good chairs?",
   "o": [
    "An investment",
    "A splurge",
    "An expense"
   ],
   "a": 0,
   "why": {
    "en": "Kamal says the chairs are investing, because they bring customers back.",
    "ar": "كمال بيقول الكراسي استثمار، لأنها بترجّع الزباين."
   }
  }
 ],
 "video": {
  "title": {
   "en": "Before Session 3: smart money",
   "ar": "قبل الجلسة 3: الفلوس الذكية"
  },
  "file": "l8s2-prep-s3.mp4",
  "length": {"en": "1 minute 20", "ar": "دقيقة و20 ثانية"},
  "covers": [
   {
    "en": "The eight money words",
    "ar": "كلمات الفلوس التمانية"
   },
   {
    "en": "A new conversation, written for this part",
    "ar": "محادثة جديدة مكتوبة للجزء ده"
   },
   {
    "en": "A quick check and a reading question",
    "ar": "اختبار سريع وسؤال قراءة"
   }
  ]
 }
};
