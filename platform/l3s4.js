/* Level 3, Session 4. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l3s4';
window.SESSION_LEVEL = 3;
window.SESSION_N = 4;
/* English Land, Level 3, Session 4.: Busy lives,: A night at home.
 src: "session" = from Session4-lvl3.file, "session-t" = transcribed from a picture,
 "audio" = from the recordings, "auth" = written for this session. */
window.COURSE = {
 student: { name: 'Omar' },
 cefr: ['A1', 'A2', 'B1', 'B2'],
 bands: [
 { band: 'A1', levels: [1, 2, 3, 4], now: 3 },
 { band: 'A2', levels: [5, 6, 7, 8] },
 { band: 'B1', levels: [9, 10, 11, 12], sixMonth: true },
 { band: 'B2', levels: [13, 14, 15, 16], goal: true }
 ],
 levelNow: 3,
 session: {
 n: 4,
 title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' },
 unit: { en: 'Busy lives — A night at home', ar: 'الوحدة 10: حياة مشغولة — الدرس A: ليلة في البيت' }
 },
 sessions: [
 { n: 1, title: { en: 'Introduction', ar: 'مقدمة' }, src: 'session' },
 { n: 2, title: { en: 'Session 2', ar: 'الجلسة 2' }, src: 'session' },
 { n: 3, title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' }, src: 'session' },
 { n: 4, title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'auth',
 title: { en: 'Warm-up: six questions for a partner', ar: 'التحضير: ست أسئلة لزميل' },
 lead: { en: 'A warm-up in pairs, on the simple past and questions with did. You ask the questions, you listen to the answers, and then you tell the class one interesting thing you found out about your partner.', ar: 'تحضير في أزواج، على لغة الجلسة دي: الماضي البسيط وأسئلة did. بتسأل الأسئلة، وتسمع الإجابات، وبعدين تقول للفصل حاجة مثيرة عرفتها عن زميلك.' },
 ask: ['What did you do last night?', 'Did you watch anything last night?', 'Who did you talk to yesterday?', 'Did you cook dinner last night, or did you eat out?', 'What time did you go to bed last night?', 'Did you sleep well, or did you stay up late?'],
 tell: ['Tell the class one interesting thing you found out about your partner.', 'Was any answer surprising? Why?'] },

 { id: 'pics1', type: 'pics', src: 'session',
 title: { en: 'Homework check: suggestions for tourists', ar: 'تصحيح الواجب: اقتراحات للسياح' },
 lead: { en: 'This session starts with the homework. Nine sentences about nine places, and one word is missing in each. Read the sentence and say the missing word before you look at the picture below it.', ar: 'الجلسة بيبدأ بالواجب. تسع جمل عن تسع أماكن، وفي كل جملة كلمة ناقصة. اقرا الجملة وقول الكلمة الناقصة قبل ما تبص على الصورة تحتها.' },
 figs: [
 { img: 'img-l3s4-vocab.png', imgClean: 'img-l3s4-vocab-clean2.png',
 cap: { en: 'Vocabulary A: complete these suggestions for tourists. One word is missing in each sentence, and the first one is the example. Type your word, then press Check. The answers appear only after you have tried.', ar: 'التمرين A كمل الاقتراحات دي للسياح. في كل جملة كلمة ناقصة، والأولى مثال. اكتب الكلمة وبعدها اضغط تحقق. الإجابات بتظهر بعد ما تحاول بس.' },
 items: [
   {"q": "In South Korea, visit ___.", "a": ["an island"], "ex": true},
   {"q": "In New York, take pictures from a ___.", "a": ["ferry"]},
   {"q": "In Germany, visit an old ___.", "a": ["castle"]},
   {"q": "See a ___ of a famous writer in Paris.", "a": ["statue"]},
   {"q": "In Rio de Janeiro, spend a day at the ___.", "a": ["beach"]},
   {"q": "In Egypt, walk around the ___.", "a": ["pyramids", "pyramid"]},
   {"q": "In London, see a famous ___.", "a": ["bridge"]},
   {"q": "Go up a ___ and get a good view of Tokyo.", "a": ["tower"]},
   {"q": "Take a ___ of the city in Sydney.", "a": ["tour"]}
 ] }
 ],
 },

 { id: 'words', type: 'phrases', src: 'session',
 title: { en: 'Nine words for tourists', ar: 'تسع كلمات للسياح' },
 lead: { en: 'These are the nine answers from the homework page, with their sentences.', ar: 'دي التسع إجابات من جزء الواجب، بجمل الجلسة نفسها.' },
 items: [
 { en: 'an island', ar: 'جزيرة', ex: 'In South Korea, visit an island.' },
 { en: 'a ferry', ar: 'معدية', ex: 'In New York, take pictures from a ferry.' },
 { en: 'a castle', ar: 'قلعة', ex: 'In Germany, visit an old castle.' },
 { en: 'a statue', ar: 'تمثال', ex: 'See a statue of a famous writer in Paris.' },
 { en: 'a beach', ar: 'شاطئ', ex: 'In Rio de Janeiro, spend a day at the beach.' },
 { en: 'the pyramids', ar: 'الأهرامات', ex: 'In Egypt, walk around the pyramids.' },
 { en: 'a bridge', ar: 'كوبري', ex: 'In London, see a famous bridge.' },
 { en: 'a tower', ar: 'برج', ex: 'Go up a tower and get a good view of Tokyo.' },
 { en: 'a tour', ar: 'جولة', ex: 'Take a tour of the city in Sydney.' }
 ] },

 { id: 'agree', type: 'class', src: 'session',
 title: { en: 'Review: agree on', ar: 'مراجعة: agree on' },
 lead: { en: 'Group work. One person says an idea, the next person answers, and the group has to agree on one answer for each line. Agree on means you all say yes to the same thing.', ar: 'شغل جماعي واحد بيقول فكرة، والتاني بيرد، والمجموعة لازم تتفق على إجابة واحدة لكل سطر. agree on يعني كلكم موافقين على نفس الحاجة.' },
 ask: ['Can you agree on three countries you all want to go to?', 'Can you agree on three tourist attractions you want to see?', 'Can you agree on three types of food you all want to try?', 'Can you agree on two languages you need when you travel abroad?', 'Can you agree on three really good souvenirs to buy?', 'Can you agree on the three best places to visit in your country?'],
 tell: ['Say the answer in a full sentence: We all want to go to Egypt.', 'Which line was the hardest to agree on?'] },

 { id: 'clip1', type: 'clip', src: 'audio',
 title: { en: 'The recording: what did you do last night?', ar: 'التسجيل: عملت إيه امبارح بالليل؟' },
 lead: { en: 'The recording. Six people answer one question: what did you do last night? Two of them had a good night and one of them did not. Every verb in their answers is in the simple past.', ar: 'التسجيل نفسه ل. ست أشخاص بيجاوبوا على سؤال واحد: عملت إيه امبارح بالليل؟ اتنين منهم كانت ليلتهم حلوة وواحد لأ. كل فعل في إجاباتهم في الماضي البسيط.' },
 audio: 'l3s4-a1.mp3',
 lines: [
 { en: 'We asked people: what did you do last night?', ar: 'سألنا ناس: عملتوا إيه امبارح بالليل؟' },
 { en: 'Peter: Well, my wife rented a movie, so we watched that. But I didn\'t like it much.', ar: 'بيتر: مراتي أجّرت فيلم، فاتفرجنا عليه. بس ما عجبنيش قوي.' },
 { en: 'Josh: Let me think. I stayed home, played a video game with some friends, and listened to music. That\'s it.', ar: 'جوش: خليني أفتكر. قعدت في البيت، ولعبت لعبة فيديو مع أصحابي، وسمعت موسيقى. خلاص كده.' },
 { en: 'Mari: I tried to study for a math exam while my roommate practiced her flute.', ar: 'ماري: حاولت أذاكر لامتحان رياضة وزميلي في الأوضة بيتدرب على الفلوت.' },
 { en: 'Stephen: I chatted online with my friend Jay. He\'s living in Italy.', ar: 'ستيفن: اتكلمت أونلاين مع صاحبي جاي. هو عايش في إيطاليا.' },
 { en: 'Rachel: I just worked late and then cleaned the house. You know, the usual.', ar: 'راشيل: بس اتأخرت في الشغل وبعدين نضفت البيت. عادي يعني.' },
 { en: 'Melissa: I didn\'t want to go out, so I invited a couple of friends over and we cooked dinner.', ar: 'ميليسا: ما كنتش عايزة أخرج، فعزمت صاحبين عندي وطبخنا العشا.' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: simple past statements with regular verbs', ar: 'القواعد: الماضي البسيط مع الأفعال المنتظمة' },
 lead: { en: 'This is the grammar box from. Two things to learn: the past of a regular verb is verb + -ed, and the negative is didn\'t + the verb with no ending. The box also shows how the spelling changes: play becomes played, study becomes studied, chat becomes chatted.', ar: 'ده صندوق القواعد من النص. حاجتين تتعلمهم: ماضي الفعل المنتظم هو الفعل + ed، والنفي هو didn\'t + الفعل من غير نهاية. والصندوق بيوضح كمان تغير الكتابة: play تبقى played، و study تبقى studied، و chat تبقى chatted.' },
 rows: [
 { q: 'I played a video game.',
 a: { en: 'Regular verb + -ed: play → played.', ar: 'فعل منتظم + ed: play تبقى played.' } },
 { q: 'She watched a movie.',
 a: { en: 'watch → watched: just add -ed.', ar: 'watch تبقى watched: بنزود ed بس.' } },
 { q: 'They chatted online.',
 a: { en: 'chat → chatted: the final t doubles.', ar: 'chat تبقى chatted: التاء الأخيرة بتتضاعف.' } },
 { q: 'You studied math.',
 a: { en: 'study → studied: a consonant + y changes to -ied.', ar: 'study تبقى studied: ساكن + y بتتحول لـ ied.' } },
 { q: 'She didn\'t want to go out.',
 a: { en: 'The negative is didn\'t + the verb with no -ed.', ar: 'النفي didn\'t + الفعل من غير ed.' } },
 { q: 'We didn\'t cook Chinese food.',
 a: { en: 'didn\'t cook, never didn\'t cooked.', ar: 'didn\'t cook، مش didn\'t cooked أبداً.' } },
 { q: 'I didn\'t want to go out, so I invited a couple of friends over.',
 a: { en: 'One sentence can carry both: a negative and a past verb.', ar: 'جملة واحدة ممكن تشيل الاتنين: نفي وفعل في الماضي.' } }
 ],
 rules: [
 { en: 'Regular past: verb + -ed. play → played, watch → watched, listen → listened.', ar: 'الماضي المنتظم: الفعل + ed. play ← played و watch ← watched و listen ← listened.' },
 { en: 'Spelling: chat → chatted, study → studied, invite → invited, try → tried.', ar: 'الكتابة: chat ← chatted و study ← studied و invite ← invited و try ← tried.' },
 { en: 'Negative: didn\'t + the verb. The verb stays the same: didn\'t watch, didn\'t play, didn\'t like.', ar: 'النفي: didn\'t + الفعل. والفعل يفضل زي ما هو: didn\'t watch و didn\'t play و didn\'t like.' },
 { en: 'didn\'t = did not. The same form for I, you, he, she, we and they.', ar: 'didn\'t = did not. ونفس الشكل مع I و you و he و she و we و they.' },
 { en: 'The -ed ending has three sounds: /t/ in watched, /d/ in played, /ɪd/ in chatted. The next card is that sound.', ar: 'نهاية ed ليها تلات أصوات: /t/ في watched و /d/ في played و /ɪd/ في chatted. والكارت اللي بعده عن الصوت ده.' }
 ], },

 { id: 'clip2', type: 'clip', src: 'audio',
 title: { en: 'Speaking naturally: the -ed endings', ar: 'الكلام الطبيعي: نهايات ed' },
 lead: { en: 'The recording. Three sentences, three different sounds for -ed: /t/ in worked, /d/ in played, and /ɪd/ in chatted. Listen for the extra syllable in the third one.', ar: 'التسجيل نفسه. تلات جمل وتلات أصوات مختلفة لـ ed: /t/ في worked و /d/ في played و /ɪd/ في chatted. اسمع المقطع الزيادة في التالتة.' },
 audio: 'l3s4-a2.mp3',
 lines: [
 { en: 'I worked on Saturday.', ar: 'اشتغلت يوم السبت.' },
 { en: 'We played a game.', ar: 'لعبنا لعبة.' },
 { en: 'I chatted online.', ar: 'اتكلمت أونلاين.' }
 ] },

 { id: 'talk', type: 'class', src: 'session',
 title: { en: 'Talk about it: questions with did', ar: 'اتكلم: أسئلة بـ did' },
 lead: { en: 'Eleven questions, all in the simple past. Answer each one with a full sentence, then ask your partner. The question uses did + the verb, and the answer uses the past form.', ar: 'إحداشر سؤال كلهم في الماضي البسيط. جاوب كل واحد بجملة كاملة، وبعدين اسأل زميلك. السؤال بيستخدم did + الفعل، والإجابة بتستخدم صيغة الماضي.' },
 ask: ['Who cooked last night\'s dinner for you?', 'Did you like the last movie you saw?', 'Did you walk here today?', 'What did you last thank someone for?', 'When was the last time you shopped? Where did you shop?', 'Did you exercise yesterday? For how long did you exercise?', 'What interesting topic did you talk about recently?', 'Which games or sports did you play this month?', 'When you travelled to another city, where did you stay?'],
 tell: ['Answer with the past, not the present: I cooked, I liked, I walked.', 'Then ask your partner the same question.'] },

 {
 "id": "edgame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: /t/, /d/ or /ɪd/",
 "ar": "لعبة: /t/ أم /d/ أم /ɪd/"
 },
 "lead": {
 "en": "Three sounds of -ed. Here are the verbs, and you choose the sound each ending makes.",
 "ar": "الجلسة بيدّي جزء كامل لثلاث أصوات النهاية ed، والجلسة فيها التسجيل بتاعها. دي أفعال الجلسة نفسها، وانت تختار صوت كل نهاية."
 },
 "rules": {
 "en": "Choose the sound for each past verb, then check. One point for each right answer.",
 "ar": "اختار الصوت لكل فعل في الماضي، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "demanded",
 "o": [
 "/t/",
 "/d/",
 "/ɪd/"
 ],
 "a": 2,
 "why": {
 "en": "After d or t the ending is /ɪd/: demanded.",
 "ar": "بعد d أو t النهاية /ɪd/: demanded."
 }
 },
 {
 "q": "fixed",
 "o": [
 "/t/",
 "/d/",
 "/ɪd/"
 ],
 "a": 0,
 "why": {
 "en": "After an unvoiced sound like x the ending is /t/: fixed.",
 "ar": "بعد صوت مهموس زي x النهاية /t/: fixed."
 }
 },
 {
 "q": "prepared",
 "o": [
 "/ɪd/",
 "/t/",
 "/d/"
 ],
 "a": 2,
 "why": {
 "en": "After a voiced sound like r the ending is /d/: prepared.",
 "ar": "بعد صوت مجهور زي r النهاية /d/: prepared."
 }
 },
 {
 "q": "watched",
 "o": [
 "/d/",
 "/t/",
 "/ɪd/"
 ],
 "a": 1,
 "why": {
 "en": "After ch the ending is /t/: watched.",
 "ar": "بعد ch النهاية /t/: watched."
 }
 },
 {
 "q": "uploaded",
 "o": [
 "/t/",
 "/ɪd/",
 "/d/"
 ],
 "a": 1,
 "why": {
 "en": "After d the ending is /ɪd/: uploaded.",
 "ar": "بعد d النهاية /ɪd/: uploaded."
 }
 },
 {
 "q": "wanted",
 "o": [
 "/d/",
 "/ɪd/",
 "/t/"
 ],
 "a": 1,
 "why": {
 "en": "After t the ending is /ɪd/: wanted.",
 "ar": "بعد t النهاية /ɪd/: wanted."
 }
 },
 {
 "q": "washed",
 "o": [
 "/t/",
 "/d/",
 "/ɪd/"
 ],
 "a": 0,
 "why": {
 "en": "After sh the ending is /t/: washed.",
 "ar": "بعد sh النهاية /t/: washed."
 }
 },
 {
 "q": "tried",
 "o": [
 "/t/",
 "/ɪd/",
 "/d/"
 ],
 "a": 2,
 "why": {
 "en": "After a vowel the ending is /d/: tried.",
 "ar": "بعد حرف متحرك النهاية /d/: tried."
 }
 },
 {
 "q": "laughed",
 "o": [
 "/d/",
 "/t/",
 "/ɪd/"
 ],
 "a": 1,
 "why": {
 "en": "After f the ending is /t/: laughed.",
 "ar": "بعد f النهاية /t/: laughed."
 }
 },
 {
 "q": "phoned",
 "o": [
 "/ɪd/",
 "/t/",
 "/d/"
 ],
 "a": 2,
 "why": {
 "en": "After n the ending is /d/: phoned.",
 "ar": "بعد n النهاية /d/: phoned."
 }
 }
 ]
 },
 {
 "id": "warmrp",
 "type": "roleplay",
 "src": "session",
 "title": {
 "en": "Role-play: the six warm-up questions",
 "ar": "تمثيل: أسئلة الإحماء الستة من الجلسة"
 },
 "lead": {
 "en": "Six questions to discuss in pairs. Here, one of you asks and answers, then swap, and the card scores it.",
 "ar": "الجلسة بيبدأ الجلسة بستة أسئلة للنقاش في أزواج. بتتعمل هنا: واحد يسأل ويجاوب، وبعدين اتبادلوا، والكارت بيحسب."
 },
 "rules": {
 "en": "English only. Answer in a full sentence with a reason, and ask one follow-up question of your own. Tick each step when you have done it.",
 "ar": "إنجليزي بس. جاوب بجملة كاملة ومعاها سبب، واسأل سؤال متابعة من عندك. علّم على كل خطوة بعد ما تعملها."
 },
 "done": {
 "en": "Both roles done",
 "ar": "الدورين خلصوا"
 },
 "hint": {
 "en": "Tick each step as you do it",
 "ar": "علّم على كل خطوة بعد ما تعملها"
 },
 "roles": [
 {
 "role": "A: you ask",
 "brief": "Ask the six questions in order.",
 "tasks": [
 "Ask: What is the worst advice you have given?",
 "Ask: Have you ever stalked someone on social media?",
 "Ask: What is one thing you should never say at a wedding?",
 "Ask: What is the worst pickup line you have ever heard?",
 "Ask: Have you ever been on a blind date?",
 "Ask: If you could do anything illegal without getting caught, what would you do?"
 ],
 "phrases": [
 "Have you ever.?",
 "What is the worst. you have ever.?",
 "Why do you think so?"
 ]
 },
 {
 "role": "B: you answer",
 "brief": "Answer each one, then ask it back.",
 "tasks": [
 "Answer the first question with a reason.",
 "Answer the second with yes or no, and say what happened.",
 "Answer the third and say why.",
 "Answer the fourth, or say you have not heard one.",
 "Answer the fifth with a short story.",
 "Answer the sixth, then ask A the same question.",
 "Then swap roles and take the questions."
 ],
 "phrases": [
 "I have never.",
 "Once I.",
 "I think you should never."
 ]
 }
 ]
 },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Grammar: every question in the grammar part again, all in the simple past.', ar: 'قواعد: كل سؤال في جزء القواعد تاني، وكله في الماضي البسيط.' },
 { en: 'Shadowing: listen and speak with the recording on this page.', ar: 'التقليد الصوتي: اسمع واتكلم مع التسجيل مع التسجيل ده.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: "Shadowing: every line in the Shadowing stage, slow first and then natural, until all of them are done.", ar: "التقليد الصوتي: كل سطر في مرحلة Shadowing بتاعة الجلسة دي، البطيء الأول وبعدين الطبيعي، لحد ما تخلصهم كلهم." },
 { en: "Grammar: write five sentences in the simple past about your last weekend, then check them in the grammar part.", ar: "قواعد: اكتب خمس جمل في الماضي البسيط عن آخر ويكند، وبعدين راجعهم في جزء القواعد بتاع الجلسة دي." }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Grammar only: the past of a regular verb with -ed, the negative with didn\'t, questions with did, and the three sounds of -ed.', ar: 'قواعد بس: ماضي الفعل المنتظم بـ ed، والنفي بـ didn\'t، والأسئلة بـ did، وتلات أصوات لـ ed.' },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: 'Words only: what people did last night, and the nine tourist words from the homework page.', ar: 'كلمات بس: اللي عمله الناس امبارح بالليل، وتسع كلمات السياحة من جزء الواجب.' },
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 mc('g1', '-ed', 'I ___ a video game last night.', ['played', 'play', 'plays', 'playing'], 0,
 'Regular past: play + -ed.', 'الماضي المنتظم: play + ed.'),
 mc('g2', '-ed', 'She ___ a movie with her husband.', ['watched', 'watch', 'watchs', 'watching'], 0,
 'watch + -ed is watched.', 'watch + ed تبقى watched.'),
 mc('g3', '-ed', 'They ___ online for an hour.', ['chatted', 'chated', 'chat', 'chatting'], 0,
 'chat doubles the t: chatted.', 'chat بتضاعف التاء: chatted.'),
 mc('g4', '-ed', 'You ___ math all evening.', ['studied', 'studyed', 'studed', 'study'], 0,
 'A consonant + y becomes -ied: studied.', 'ساكن + y بتتحول لـ ied: studied.'),
 mc('g5', '-ed', 'He ___ to study, but his roommate practiced the flute.', ['tried', 'tryed', 'try', 'tries'], 0,
 'try → tried, the same y rule.', 'try تبقى tried بنفس قاعدة الـ y.'),
 mc('g6', '', 'I ___ want to go out, so I stayed home.', ["didn't", "don't", "wasn't", "not"], 0,
 "The past negative is didn't + the verb.", "نفي الماضي هو didn't + الفعل."),
 mc('g7', "didn't", 'We ___ cook dinner. We ordered food.', ["didn't", "don't", "didn't cooked", "not cook"], 0,
 "didn't cook, never didn't cooked.", "didn't cook، مش didn't cooked."),
 mc('g8', "didn't", 'Which sentence is correct?', ["She didn't like the movie.", "She didn't liked the movie.", "She not liked the movie.", "She don't like the movie."], 0,
 "After didn't the verb has no -ed.", "بعد didn't الفعل من غير ed."),
 mc('g9', 'questions', '___ you walk here today?', ['Did', 'Do', 'Are', 'Was'], 0,
 'A past question starts with Did + the verb.', 'سؤال الماضي بيبدأ بـ Did + الفعل.'),
 mc('g10', 'questions', '"Did you like it?" "Yes, I ___."', ['did', 'liked', 'do', 'was'], 0,
 'A short answer repeats did.', 'الإجابة القصيرة بتعيد did.'),
 mc('g11', 'questions', 'What ___ you do last night?', ['did', 'do', 'was', 'are'], 0,
 'did + you + the verb in the base form.', 'did + you + الفعل في صيغته الأساسية.'),
 mc('g12', 'meaning', 'Which sentence is about last night, not now?', ['I worked late.', 'I work late.', 'I am working late.', 'I work late every night.'], 0,
 'Only the past form tells you it was last night.', 'صيغة الماضي بس هي اللي بتقول إنها كانت امبارح بالليل.'),

 mc('v1', 'Last night', 'You watch it at home on a screen.', ['a movie', 'a flute', 'an exam', 'a house'], 0,
 'Peter rented a movie and they watched it.', 'بيتر أجّر فيلم واتفرجوا عليه.'),
 mc('v2', 'Last night', 'You do it with a console or a phone.', ['play a video game', 'cook dinner', 'clean the house', 'chat online'], 0,
 'Josh played a video game with some friends.', 'جوش لعب لعبة فيديو مع أصحابه.'),
 mc('v3', 'Last night', 'You do it when the house is dirty.', ['clean the house', 'rent a movie', 'practice the flute', 'invite friends'], 0,
 'Rachel cleaned the house after work.', 'راشيل نضفت البيت بعد الشغل.'),
 mc('v4', 'Last night', 'You do it before an exam.', ['study', 'cook', 'chat', 'rent'], 0,
 'Mari tried to study for a math exam.', 'ماري حاولت تذاكر لامتحان رياضة.'),
 mc('v5', 'Last night', 'Mari\'s roommate did this while Mari studied.', ['practiced the flute', 'watched a movie', 'cleaned the house', 'cooked dinner'], 0,
 'Her roommate practiced her flute.', 'زميلها في الأوضة تدرب على الفلوت.'),
 mc('v6', 'Last night', 'You do it on a computer with a friend far away.', ['chat online', 'cook dinner', 'work late', 'stay home'], 0,
 'Stephen chatted online with his friend in Italy.', 'ستيفن اتكلم أونلاين مع صاحبه في إيطاليا.'),
 mc('v7', 'Last night', 'Melissa ___ a couple of friends.', ['invited', 'rented', 'practiced', 'watched'], 0,
 'She invited a couple of friends over.', 'هي عزمت صاحبين عندها.'),
 mc('v8', 'Last night', 'Rachel ___ late.', ['worked', 'played', 'chatted', 'studied'], 0,
 'I just worked late, she says.', 'هي بتقول: I just worked late.'),
 mc('v9', 'Last night', 'Melissa and her friends ___ dinner.', ['cooked', 'watched', 'rented', 'practiced'], 0,
 'We cooked dinner, she says.', 'هي بتقول: we cooked dinner.'),
 mc('v10', 'The -ed sound', 'Which verb ends with the /ɪd/ sound?', ['chatted', 'worked', 'played'], 0,
 '/ɪd/ adds a syllable: chat-ted.', '/ɪd/ بتضيف مقطع: chat-ted.'),
 mc('v11', 'The -ed sound', 'Which verb ends with the /t/ sound?', ['worked', 'played', 'chatted'], 0,
 'After a voiceless sound the ending is /t/: worked.', 'بعد صوت مهموس النهاية /t/: worked.'),
 mc('v12', 'The -ed sound', 'Which verb ends with the /d/ sound?', ['played', 'watched', 'wanted'], 0,
 'After a voiced sound the ending is /d/: played.', 'بعد صوت مجهور النهاية /d/: played.')
 ]
};

/* ---------- 3. LISTENING ---------- */
/* A conversation written for the platform. The recording. */
window.LISTEN = {
 "title": {
  "en": "Listening: a very long night",
  "ar": "الاستماع: ليلة طويلة قوي"
 },
 "lead": {
  "en": "A new conversation: two colleagues at work in the morning, one of them did too much last night and the other one did nothing.",
  "ar": "محادثة جديدة مكتوبة للجلسة دي: زميلين في الشغل الصبح، واحد عمل حاجات كتير قوي امبارح بالليل والتاني ما عملش حاجة. وهي مش التسجيل؛ التسجيل في المحاضرة."
 },
 "src": {
  "en": "Written for this session, using the simple past, didn't and the -ed endings from the lecture.",
  "ar": "مكتوبة للجلسة دي، وبتستخدم الماضي البسيط و didn't ونهايات ed من المحاضرة."
 },
 "people": {
  "Dina": {
   "en": "Dina",
   "ar": "دينا"
  },
  "Bassem": {
   "en": "Bassem",
   "ar": "باسم"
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
    "en": "It is nine in the morning and Bassem looks tired. Dina asks him about last night. Listen for four things he did, one thing he did not do, and what Dina did instead.",
    "ar": "الساعة تسعة الصبح وباسم شكله تعبان. دينا بتسأله عن امبارح بالليل. اسمع أربع حاجات عملها، وحاجة واحدة ما عملهاش، ودينا عملت إيه هي."
   },
   "phrase": "Good morning. You look tired. What did you do last night?",
   "line": "l01",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"did you\" runs together as /dɪdʒə/, so \"What did you do\" sounds like \"Whadja do\".",
    "ar": "«did you» بتتقال /dɪdʒə/، فـ What did you do بتسمعها Whadja do."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلمات بتتصل إزاي"
   },
   "body": {
    "en": "Three joins carry this conversation. First, \"what did you\" runs together as /wɒdʒə/ and \"did you\" as /dɪdʒə/: \"What did you do?\" sounds like \"wodja do\", and \"Did you sleep?\" like \"didja sleep\". Second, didn't takes the verb with no ending: \"I didn't sleep\", never \"I didn't slept\". Third, the -ed ending has three sounds and only one of them adds a syllable: /t/ in worked and watched, /d/ in played and cleaned, /ɪd/ in wanted and invited. \"Last night\" is /lɑːs naɪt/, the t moving onto the next word.",
    "ar": "تلات وصلات في المحادثة دي. الأول: what did you بتتصل /wɒdʒə/ و did you بتتصل /dɪdʒə/، فـ What did you do؟ بتتقال wodja do، و Did you sleep؟ بتتقال didja sleep. التاني: didn't بياخد الفعل من غير نهاية: I didn't sleep، مش I didn't slept. التالت: نهاية ed ليها تلات أصوات وواحد بس فيهم بيزود مقطع: /t/ في worked و watched، و /d/ في played و cleaned، و /ɪd/ في wanted و invited. و last night بتتقال /lɑːs naɪt/ والتاء بتنتقل للكلمة اللي بعدها."
   },
   "phrase": "I didn't sleep at all. What did you do? Did you stay home?",
   "line": "l10",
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
    "en": "\"didn't\" keeps its t, and both \"did you\"s run together as /dɪdʒə/.",
    "ar": "«didn't» الـ t بتفضل، والـ did you الاتنين بيتقالوا /dɪdʒə/."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The answers",
    "ar": "الإجابات"
   },
   "body": {
    "en": "A past question with did takes a short answer with did too: \"Yes, I did\" and \"No, I didn't\". Listen for the two answers Dina gives, and for the one question Bassem asks her back at the end.",
    "ar": "سؤال الماضي بـ did بياخد إجابة قصيرة بـ did كمان: Yes, I did و No, I didn't. اسمع الإجابتين اللي دينا بتديهم، والسؤال اللي باسم بيسألهولها في الآخر."
   },
   "phrase": "Yes, I did. And I listened to music while I cooked.",
   "line": "l04",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "The -ed ending has two sounds here: listened ends /d/, cooked ends /t/.",
    "ar": "نهاية -ed ليها صوتين هنا: listened بتخلص /d/، و cooked بتخلص /t/."
   }
  }
 ],
 "dlg": {
  "audio": "l3s4-listen.mp3",
  "tts": true,
  "note": {
   "en": "Dina and Bassem work in the same office. Bassem had a very long night. Ten lines.",
   "ar": "دينا وباسم في نفس المكتب. باسم كانت ليلته طويلة قوي. عشر سطور."
  },
  "lines": [
   {
    "id": "l01",
    "who": "Dina",
    "text": "Good morning. You look tired. What did you do last night?",
    "ar": "صباح الخير. شكلك تعبان. عملت إيه امبارح بالليل؟",
    "tip": {
     "en": "What did you runs together: /wɒdʒə/.",
     "ar": "What did you بتتصل: /wɒdʒə/."
    },
    "start": 0.35,
    "end": 5.51
   },
   {
    "id": "l02",
    "who": "Bassem",
    "text": "I didn't sleep much. I studied for the test and then cleaned the flat.",
    "ar": "ما نمتش كتير. ذاكرت للامتحان وبعدين نضفت الشقة.",
    "tip": {
     "en": "didn't sleep, never didn't slept.",
     "ar": "didn't sleep، مش didn't slept."
    },
    "start": 5.86,
    "end": 10.54
   },
   {
    "id": "l03",
    "who": "Dina",
    "text": "You cleaned the flat at midnight?",
    "ar": "نضفت الشقة نص الليل؟",
    "tip": {
     "en": "The question repeats his words: a surprise, voice up.",
     "ar": "السؤال بيعيد كلامه: استغراب، والصوت يرتفع."
    },
    "start": 10.89,
    "end": 13.17
   },
   {
    "id": "l04",
    "who": "Bassem",
    "text": "Yes, I did. And I listened to music while I cooked.",
    "ar": "أيوه عملت. وسمعت موسيقى وأنا بطخ.",
    "tip": {
     "en": "listened and cooked are both /d/.",
     "ar": "listened و cooked الاتنين /d/."
    },
    "start": 13.52,
    "end": 18.12
   },
   {
    "id": "l05",
    "who": "Dina",
    "text": "What did you cook?",
    "ar": "طبخت إيه؟",
    "tip": {
     "en": "cook is /ʊ/, short and round.",
     "ar": "cook فيها /ʊ/ قصيرة ومستديرة."
    },
    "start": 18.47,
    "end": 19.83
   },
   {
    "id": "l06",
    "who": "Bassem",
    "text": "I tried a new pasta recipe. I didn't like it, but my brother loved it.",
    "ar": "جربت وصفة مكرونة جديدة. ما عجبتنيش، بس أخويا حبها.",
    "tip": {
     "en": "tried is /d/; didn't like, not didn't liked.",
     "ar": "tried فيها /d/، و didn't like مش didn't liked."
    },
    "start": 20.18,
    "end": 25.54
   },
   {
    "id": "l07",
    "who": "Dina",
    "text": "Did you invite anyone?",
    "ar": "عزمت حد؟",
    "tip": {
     "en": "Did you runs together: /dɪdʒə/.",
     "ar": "Did you بتتصل: /dɪdʒə/."
    },
    "start": 25.89,
    "end": 27.89
   },
   {
    "id": "l08",
    "who": "Bassem",
    "text": "I invited two friends over, and they stayed until two in the morning.",
    "ar": "عزمت صاحبين عندي، وقعدوا لحد اتنين الصبح.",
    "tip": {
     "en": "invited has the extra syllable /ɪd/.",
     "ar": "invited فيها المقطع الزيادة /ɪd/."
    },
    "start": 28.24,
    "end": 33.12
   },
   {
    "id": "l09",
    "who": "Dina",
    "text": "So you worked, cooked, cleaned and talked until two. No wonder you are tired.",
    "ar": "يعني اشتغلت وطبخت ونضفت واتكلمت لحد اتنين. مش غريبة إنك تعبان.",
    "tip": {
     "en": "Four past verbs in one line: keep the endings clear.",
     "ar": "أربع أفعال ماضي في سطر واحد: خلّي النهايات واضحة."
    },
    "start": 33.47,
    "end": 40.15
   },
   {
    "id": "l10",
    "who": "Bassem",
    "text": "I didn't sleep at all. What did you do? Did you stay home?",
    "ar": "ما نمتش خالص. أنت عملت إيه؟ قعدت في البيت؟",
    "tip": {
     "en": "Two questions, two rises. The second one joins: didja.",
     "ar": "سؤالين وارتفاعين. والتاني بيتصل: didja."
    },
    "start": 40.5,
    "end": 44.5
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "What time of day is the conversation?",
   "o": [
    "In the morning, at work",
    "At night, at home",
    "In the afternoon, in a cafe"
   ],
   "a": 0,
   "why": {
    "en": "Dina says good morning and they are at work.",
    "ar": "دينا بتقول صباح الخير وهما في الشغل."
   }
  },
  {
   "id": "q2",
   "q": "How much did Bassem sleep?",
   "o": [
    "Not much",
    "Eight hours",
    "All night"
   ],
   "a": 0,
   "why": {
    "en": "He says: I didn't sleep much.",
    "ar": "هو بيقول: I didn't sleep much."
   }
  },
  {
   "id": "q3",
   "q": "What did Bassem do first?",
   "o": [
    "He studied for the test",
    "He cleaned the flat",
    "He cooked dinner"
   ],
   "a": 0,
   "why": {
    "en": "He studied, and then he cleaned the flat.",
    "ar": "ذاكر، وبعدين نضف الشقة."
   }
  },
  {
   "id": "q4",
   "q": "What did he listen to while he cooked?",
   "o": [
    "Music",
    "The radio news",
    "Nothing"
   ],
   "a": 0,
   "why": {
    "en": "He says: I listened to music while I cooked.",
    "ar": "هو بيقول: I listened to music while I cooked."
   }
  },
  {
   "id": "q5",
   "q": "Did Bassem like his pasta?",
   "o": [
    "No, he didn't",
    "Yes, he did",
    "He didn't cook pasta"
   ],
   "a": 0,
   "why": {
    "en": "He says: I didn't like it.",
    "ar": "هو بيقول: I didn't like it."
   }
  },
  {
   "id": "q6",
   "q": "Who liked the pasta?",
   "o": [
    "His brother",
    "Dina",
    "Nobody"
   ],
   "a": 0,
   "why": {
    "en": "But my brother loved it, he says.",
    "ar": "بيقول: my brother loved it."
   }
  },
  {
   "id": "q7",
   "q": "Who did Bassem invite?",
   "o": [
    "Two friends",
    "His brother",
    "His teacher"
   ],
   "a": 0,
   "why": {
    "en": "He invited two friends over.",
    "ar": "عزم صاحبين عنده."
   }
  },
  {
   "id": "q8",
   "q": "When did his friends leave?",
   "o": [
    "At two in the morning",
    "At midnight",
    "At nine"
   ],
   "a": 0,
   "why": {
    "en": "They stayed until two in the morning.",
    "ar": "قعدوا لحد اتنين الصبح."
   }
  },
  {
   "id": "q9",
   "q": "In \"What did you do?\", how do the two words \"did you\" sound?",
   "o": [
    "Like one word: /dɪdʒə/",
    "Like two clear words",
    "Like \"did juice\""
   ],
   "a": 0,
   "why": {
    "en": "did you runs together as /dɪdʒə/ in fast speech.",
    "ar": "did you بتتصل /dɪdʒə/ في الكلام السريع."
   }
  },
  {
   "id": "q10",
   "q": "Which of these words has an extra syllable in the -ed ending?",
   "o": [
    "invited",
    "worked",
    "cleaned"
   ],
   "a": 0,
   "why": {
    "en": "invited is /ɪd/: in-vi-ted. worked is /t/ and cleaned is /d/.",
    "ar": "invited فيها /ɪd/، و worked فيها /t/ و cleaned فيها /d/."
   }
  }
 ]
};

/* ---------- 4. READING ---------- */
/* The text retells the six answers from The recording. No new events. */
window.READING = {
 pass: 0.6,
 title: { en: 'Six people, one question', ar: 'ست أشخاص وسؤال واحد' },
 text: [
 'We asked people one question: what did you do last night? Peter rented a movie with his wife, and they watched it together. But he didn\'t like it much. Josh stayed home. He played a video game with some friends and listened to music. That was his whole night, and he was happy with it.',
 'Mari tried to study for a math exam, but her roommate practiced her flute in the same room, so it was not easy. Stephen chatted online with his friend Jay, who lives in Italy. Rachel worked late and then cleaned the house. That is her usual evening, she says.',
 'Melissa didn\'t want to go out, so she invited a couple of friends over and they cooked dinner together. So of the six people, four stayed home, one worked, and one studied.'
 ],
 qs: [
 { id: 'r1', q: 'What question did they ask everybody?',
 o: ['What did you do last night?', 'Where did you go last night?', 'Who did you meet last night?'], a: 0,
 why: { en: 'That is the question the recording asks.', ar: 'ده السؤال اللي التسجيل بيسأله.' } },
 { id: 'r2', q: 'Why didn\'t Peter enjoy the movie?',
 o: ['He didn\'t like it much', 'He didn\'t watch it', 'His wife didn\'t rent it'], a: 0,
 why: { en: 'He says: but I didn\'t like it much.', ar: 'بيقول: but I didn\'t like it much.' } },
 { id: 'r3', q: 'What two things did Josh do at home?',
 o: ['He played a video game and listened to music', 'He cooked and cleaned', 'He studied and chatted'], a: 0,
 why: { en: 'He stayed home, played a video game and listened to music.', ar: 'قعد في البيت ولعب لعبة فيديو وسمع موسيقى.' } },
 { id: 'r4', q: 'Why was studying difficult for Mari?',
 o: ['Her roommate practiced the flute in the same room', 'The exam was very hard', 'She was tired'], a: 0,
 why: { en: 'Her roommate practiced her flute while she studied.', ar: 'زميلها في الأوضة كان بيتدرب على الفلوت وهي بتذاكر.' } },
 { id: 'r5', q: 'Where does Stephen\'s friend Jay live?',
 o: ['In Italy', 'In Egypt', 'In India'], a: 0,
 why: { en: 'He is living in Italy, Stephen says.', ar: 'ستيفن بيقول إنه عايش في إيطاليا.' } },
 { id: 'r6', q: 'What did Melissa do instead of going out?',
 o: ['She invited friends over and they cooked dinner', 'She watched a movie alone', 'She worked late'], a: 0,
 why: { en: 'She didn\'t want to go out, so she invited a couple of friends over.', ar: 'ما كنتش عايزة تخرج فعزمت صاحبين عندها.' } }
 ],
 personal: {
 q: { en: 'Write four sentences about your last night: two things you did and two things you didn\'t do.', ar: 'اكتب أربع جمل عن ليلتك اللي فاتت: حاجتين عملتهم وحاجتين ما عملتهمش.' },
 help: [
 { en: 'Start with: Last night I …', ar: 'ابدأ بـ: Last night I …' },
 { en: 'Then the negative: I didn\'t …', ar: 'وبعدها النفي: I didn\'t …' },
 { en: 'Say what time: at nine, at midnight, until two.', ar: 'وقول الساعة: at nine و at midnight و until two.' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about last night or last weekend: three things you did, two things you didn\'t do, and what another person did.', ar: 'اكتب فقرة من تماني جمل عن امبارح بالليل أو الويك إند اللي فات: تلات حاجات عملتها، وحاجتين ما عملتهمش، وحاجة حد تاني عملها.' },
 help: [
 { en: 'Put every verb in the past: watched, played, cooked, cleaned.', ar: 'خلي كل فعل في الماضي: watched و played و cooked و cleaned.' },
 { en: 'Use didn\'t + the verb for what you did not do.', ar: 'استخدم didn\'t + الفعل للحاجة اللي ما عملهاش.' },
 { en: 'Say when: at nine, in the evening, until midnight, after dinner.', ar: 'قول إمتى: at nine و in the evening و until midnight و after dinner.' }
 ],
 starters: ['Last night I …', 'I didn\'t …', 'My friend …', 'We … until …', 'After that, I …', 'It was a long night.'],
 phrases: ['last night', 'didn\'t', 'until', 'after that', 'in the end'],
 model: 'Last night I stayed home, because I was tired. I cooked pasta and I listened to music in the kitchen. I didn\'t go out, and I didn\'t watch a movie. My brother called me at nine and we chatted for half an hour. After that I studied English for the test on Monday. I didn\'t finish everything, but I tried. I went to bed at midnight. It was a quiet night, and I liked it.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 tips: [
 { en: 'Answer in the past: I cooked, I didn\'t cook.', ar: 'أجب في الماضي: I cooked و I didn\'t cook.' },
 { en: 'Use didn\'t + the verb for the negative.', ar: 'استخدم didn\'t + الفعل في النفي.' },
 { en: 'If you stop, add when: at nine, until two.', ar: 'لو وقفت، زود إمتى: at nine و until two.' }
 ],
 qs: [
 { id: 's1', q: 'What did you do last night?',
 qAr: 'عملت إيه امبارح بالليل؟',
 use: ['I …', 'I didn\'t …'],
 model: 'Last night I cooked dinner and I watched a film with my family. I didn\'t study, because I was very tired.',
 modelAr: 'امبارح بالليل طبخت العشا واتفرجت على فيلم مع عيلتي. وما ذاكرتش لأني كنت تعبان قوي.' },
 { id: 's2', q: 'Who cooked last night\'s dinner for you?',
 qAr: 'مين طبخلك العشا امبارح؟',
 use: ['My mother cooked …', 'I cooked …'],
 model: 'My mother cooked dinner last night. She made rice and chicken, and we ate together at eight.',
 modelAr: 'أمي طبخت العشا امبارح. عملت رز وفراخ، وأكلنا مع بعض الساعة تمانية.' },
 { id: 's3', q: 'Did you like the last movie you saw?',
 qAr: 'عجبك آخر فيلم شفته؟',
 use: ['Yes, I did. / No, I didn\'t.', 'It was …'],
 model: 'Yes, I did. I watched a comedy last week and I liked it a lot. My friend didn\'t like it, but I did.',
 modelAr: 'أيوه عجبني. اتفرجت على كوميدي الأسبوع اللي فات وعجبني قوي. صاحبي ما عجبوش، بس أنا عجبني.' },
 { id: 's4', q: 'When did you last shop, and where did you shop?',
 qAr: 'آخر مرة شريت إمتى، وشريت منين؟',
 use: ['I shopped …', 'I went to …'],
 model: 'I shopped on Friday. I went to the supermarket near my house and I bought food for the week.',
 modelAr: 'شريت يوم الجمعة. رحت السوبر ماركت اللي جنب البيت واشتريت أكل للأسبوع.' },
 { id: 's5', q: 'Did you exercise yesterday? For how long did you exercise?',
 qAr: 'اتمرنت امبارح؟ اتمرنت قد إيه؟',
 use: ['Yes, I did. I exercised for …', 'No, I didn\'t.'],
 model: 'Yes, I did. I walked for thirty minutes in the evening, and then I practiced English for twenty minutes.',
 modelAr: 'أيوه. مشيت تلاتين دقيقة بالليل، وبعدين اتدربت إنجليزي عشرين دقيقة.' },
 { id: 's6', q: 'What interesting topic did you talk about recently?',
 qAr: 'اتكلمت في موضوع مثير إيه قريب؟',
 use: ['I talked about …', 'We chatted about …'],
 model: 'I talked about travelling with a friend yesterday. He visited Turkey last year and he told me about Istanbul.',
 modelAr: 'اتكلمت عن السفر مع صاحب امبارح. هو زار تركيا السنة اللي فاتت وحكالي عن إسطنبول.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
/* Every line is a sentence from the recording, in the order it is spoken. */
window.SHADOW = {
 minTakes: 1,
 audio: 'l3s4-listen.mp3',
 lines: [
 {"id":"s01","slow":"l3s4-s01-slow.wav","who":"Dina","text":"Good morning. You look tired. What did you do last night?","ar":"صباح الخير. شكلك تعبان. عملت إيه امبارح بالليل؟","tip":{"en":"What did you runs together: /wɒdʒə/.","ar":"What did you بتتصل: /wɒdʒə/."},"start":0.35,"end":5.51},
 {"id":"s02","slow":"l3s4-s02-slow.wav","who":"Bassem","text":"I didn't sleep much. I studied for the test and then cleaned the flat.","ar":"ما نمتش كتير. ذاكرت للامتحان وبعدين نضفت الشقة.","tip":{"en":"didn't sleep, never didn't slept.","ar":"didn't sleep، مش didn't slept."},"start":5.86,"end":10.54},
 {"id":"s03","slow":"l3s4-s03-slow.wav","who":"Dina","text":"You cleaned the flat at midnight?","ar":"نضفت الشقة نص الليل؟","tip":{"en":"The question repeats his words: a surprise, voice up.","ar":"السؤال بيعيد كلامه: استغراب، والصوت يرتفع."},"start":10.89,"end":13.17},
 {"id":"s04","slow":"l3s4-s04-slow.wav","who":"Bassem","text":"Yes, I did. And I listened to music while I cooked.","ar":"أيوه عملت. وسمعت موسيقى وأنا بطخ.","tip":{"en":"listened and cooked are both /d/.","ar":"listened و cooked الاتنين /d/."},"start":13.52,"end":18.12},
 {"id":"s05","slow":"l3s4-s05-slow.wav","who":"Dina","text":"What did you cook?","ar":"طبخت إيه؟","tip":{"en":"cook is /ʊ/, short and round.","ar":"cook فيها /ʊ/ قصيرة ومستديرة."},"start":18.47,"end":19.83},
 {"id":"s06","slow":"l3s4-s06-slow.wav","who":"Bassem","text":"I tried a new pasta recipe. I didn't like it, but my brother loved it.","ar":"جربت وصفة مكرونة جديدة. ما عجبتنيش، بس أخويا حبها.","tip":{"en":"tried is /d/; didn't like, not didn't liked.","ar":"tried فيها /d/، و didn't like مش didn't liked."},"start":20.18,"end":25.54},
 {"id":"s07","slow":"l3s4-s07-slow.wav","who":"Dina","text":"Did you invite anyone?","ar":"عزمت حد؟","tip":{"en":"Did you runs together: /dɪdʒə/.","ar":"Did you بتتصل: /dɪdʒə/."},"start":25.89,"end":27.89},
 {"id":"s08","slow":"l3s4-s08-slow.wav","who":"Bassem","text":"I invited two friends over, and they stayed until two in the morning.","ar":"عزمت صاحبين عندي، وقعدوا لحد اتنين الصبح.","tip":{"en":"invited has the extra syllable /ɪd/.","ar":"invited فيها المقطع الزيادة /ɪd/."},"start":28.24,"end":33.12},
 {"id":"s09","slow":"l3s4-s09-slow.wav","who":"Dina","text":"So you worked, cooked, cleaned and talked until two. No wonder you are tired.","ar":"يعني اشتغلت وطبخت ونضفت واتكلمت لحد اتنين. مش غريبة إنك تعبان.","tip":{"en":"Four past verbs in one line: keep the endings clear.","ar":"أربع أفعال ماضي في سطر واحد: خلّي النهايات واضحة."},"start":33.47,"end":40.15},
 {"id":"s10","slow":"l3s4-s10-slow.wav","who":"Bassem","text":"I didn't sleep at all. What did you do? Did you stay home?","ar":"ما نمتش خالص. أنت عملت إيه؟ قعدت في البيت؟","tip":{"en":"Two questions, two rises. The second one joins: didja.","ar":"سؤالين وارتفاعين. والتاني بيتصل: didja."},"start":40.5,"end":44.5}
 ],
 src: { en: 'Lines from the recording you heard in the lecture, in the order they are spoken. The recording has no pause between the speakers, so the model for each line is the device voice; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في المحاضرة، بالترتيب. التسجيل مفيهوش وقفة بين المتحدثين، فالموديل بصوت الجهاز؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 5 ---------- */
/* Session 5 of Level 3 stays in and goes further: the -ed endings again, with the three sounds,
 and then the news conversations, good news and bad news. Read from the Level 3 Session 5 session. */
window.PREP = {
 "next": 5,
 "vocab": [
  {
   "en": "fixed",
   "ar": "صلّح",
   "pct": 100,
   "ex": "He fixed the car on Saturday.",
   "src": "session"
  },
  {
   "en": "prepared",
   "ar": "حضّر",
   "pct": 90,
   "ex": "She prepared dinner for six people.",
   "src": "session"
  },
  {
   "en": "uploaded",
   "ar": "رفع على النت",
   "pct": 80,
   "ex": "I uploaded the photos last night.",
   "src": "session"
  },
  {
   "en": "wanted",
   "ar": "أراد",
   "pct": 70,
   "ex": "They wanted to go out, but it rained.",
   "src": "session"
  },
  {
   "en": "washed",
   "ar": "غسل",
   "pct": 60,
   "ex": "I washed the dishes after dinner.",
   "src": "session"
  },
  {
   "en": "laughed",
   "ar": "ضحك",
   "pct": 50,
   "ex": "We laughed at his story.",
   "src": "session"
  },
  {
   "en": "phoned",
   "ar": "اتصل",
   "pct": 40,
   "ex": "She phoned her mother in the evening.",
   "src": "session"
  },
  {
   "en": "demanded",
   "ar": "طالب بإصرار",
   "pct": 30,
   "ex": "He demanded an answer.",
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
   "q": "Which word means \"صلّح\"?",
   "o": [
    "prepared",
    "wanted",
    "uploaded",
    "fixed"
   ],
   "a": 3,
   "why": {
    "en": "fixed means صلّح.",
    "ar": "fixed معناها صلّح."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"حضّر\"?",
   "o": [
    "uploaded",
    "prepared",
    "fixed",
    "wanted"
   ],
   "a": 1,
   "why": {
    "en": "prepared means حضّر.",
    "ar": "prepared معناها حضّر."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"رفع على النت\"?",
   "o": [
    "wanted",
    "uploaded",
    "fixed",
    "prepared"
   ],
   "a": 1,
   "why": {
    "en": "uploaded means رفع على النت.",
    "ar": "uploaded معناها رفع على النت."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"أراد\"?",
   "o": [
    "uploaded",
    "prepared",
    "wanted",
    "fixed"
   ],
   "a": 2,
   "why": {
    "en": "wanted means أراد.",
    "ar": "wanted معناها أراد."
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
   "who": "Nabil",
   "text": "I fixed the printer and phoned the company.",
   "ar": "صلّحت الطابعة واتصلت بالشركة.",
   "audio": "prep-l3s4-s01.mp3"
  },
  {
   "who": "Soha",
   "text": "I prepared the report and uploaded it.",
   "ar": "حضّرت التقرير ورفعته.",
   "audio": "prep-l3s4-s02.mp3"
  },
  {
   "who": "Nabil",
   "text": "We laughed at the old photos.",
   "ar": "ضحكنا على الصور القديمة.",
   "audio": "prep-l3s4-s03.mp3"
  },
  {
   "who": "Soha",
   "text": "I washed the cups and wanted to go home.",
   "ar": "غسلت المجات وعايزة أروح البيت.",
   "audio": "prep-l3s4-s04.mp3"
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
   "en": "2 people speak: Nabil and Soha.",
   "ar": "2 أشخاص بيتكلموا: Nabil و Soha."
  }
 },
 "marks": [
  "fixed",
  "prepared",
  "uploaded",
  "wanted",
  "washed",
  "laughed",
  "phoned",
  "demanded"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Nabil",
    "Soha",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Nabil speaks first.",
    "ar": "Nabil هو أول من يتكلم."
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
    "en": "Two people speak: Nabil and Soha.",
    "ar": "شخصان يتكلمان: Nabil وSoha."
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
  "file": "l3s4-prep-v2.mp4",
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
    "en": "L3S3, L3S2",
    "ar": "جلسات فاتت"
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
     "id": "l3s3-g3",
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
  },
  "d3": {
   "from": {
    "en": "L3S1, L2S7",
    "ar": "جلسات أقدم"
   },
   "items": [
    {
     "id": "l3s1-l2s7-g1",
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
    },
    {
     "id": "l3s1-l2s7-g2",
     "q": "She ___ wear a uniform at her school.",
     "o": [
      "has to",
      "have to",
      "haves to",
      "is have to"
     ],
     "a": 0,
     "why": {
      "en": "She takes has to.",
      "ar": "she تأخذ has to."
     }
    },
    {
     "id": "l2s7-g1",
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
    },
    {
     "id": "l2s7-g2",
     "q": "She ___ wear a uniform at her school.",
     "o": [
      "has to",
      "have to",
      "haves to",
      "is have to"
     ],
     "a": 0,
     "why": {
      "en": "She takes has to.",
      "ar": "she تأخذ has to."
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "L2S6, L2S5",
    "ar": "مستويات أقدم"
   },
   "items": [
    {
     "id": "l2s6-g1",
     "q": "Look! She ___ TV.",
     "o": [
      "is watching",
      "watches",
      "watching",
      "is watch"
     ],
     "a": 0,
     "why": {
      "en": "Something happening now: she is watching.",
      "ar": "شيء يحدث الآن: she is watching."
     }
    },
    {
     "id": "l2s6-g2",
     "q": "What ___ you doing now?",
     "o": [
      "are",
      "do",
      "is",
      "be"
     ],
     "a": 0,
     "why": {
      "en": "You takes are: What are you doing now?",
      "ar": "you تأخذ are: What are you doing now?"
     }
    },
    {
     "id": "l2s5-g1",
     "q": "___ time does the concert start?",
     "o": [
      "What",
      "Which",
      "How",
      "Who"
     ],
     "a": 0,
     "why": {
      "en": "We ask What time. ? for the clock time.",
      "ar": "نسأل What time. ? عن الساعة."
     }
    }
   ]
  }
 }
};
