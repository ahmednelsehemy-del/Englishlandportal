/* Level 3, Session 5. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l3s5';
window.SESSION_LEVEL = 3;
window.SESSION_N = 5;
/* English Land, Level 3, Session 5.: Busy lives, and C.
 src: "session" = from Session5-lvl3.file, "session-t" = transcribed from a picture,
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
 n: 5,
 title: { en: 'A busy week: news, good and bad', ar: 'أسبوع مشغول: أخبار حلوة ووحشة' },
 unit: { en: 'Busy lives — Lessons B and C', ar: 'الوحدة 10: حياة مشغولة — الدروس B و C' }
 },
 sessions: [
 { n: 1, title: { en: 'Introduction', ar: 'مقدمة' }, src: 'session' },
 { n: 2, title: { en: 'Session 2', ar: 'الجلسة 2' }, src: 'session' },
 { n: 3, title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' }, src: 'session' },
 { n: 4, title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' }, src: 'session' },
 { n: 5, title: { en: 'A busy week: news, good and bad', ar: 'أسبوع مشغول: أخبار حلوة ووحشة' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: five things you did yesterday', ar: 'التحضير: خمس حاجات عملتها امبارح' },
 lead: { en: 'In pairs. One of you says five things you did yesterday, then the other one does the same, and then each of you tells the class about your partner. Everything in the past.', ar: 'في أزواج. واحد يقول خمس حاجات عملها امبارح، والتاني يعمل نفس الحاجة، وبعدين كل واحد يحكي للفصل عن زميله. وكل حاجة في الماضي.' },
 ask: ['What did you do yesterday morning?', 'What did you do in the afternoon?', 'What did you do in the evening?', 'Did you work or study yesterday?', 'Did you go anywhere?'],
 tell: ['Tell the class three things your partner did yesterday.', 'Which of the five was the most interesting?'] },

 { id: 'lastweek', type: 'pics', src: 'session-t',
 title: { en: 'Last week: tick what you did', ar: 'الأسبوع اللي فات: علّم على اللي عملته' },
 lead: { en: 'This is the page. Nine things people did last week, all in the past, and most of them are irregular: bought, had, made, saw, read, went, took, got, met, did, wrote. Tick the ones you did, then say a full sentence for each tick.', ar: 'دي تسع حاجات عملها ناس الأسبوع اللي فات، كلها في الماضي، وأغلبها شاذة: bought و had و made و saw و read و went و took و got و met و did و wrote. علّم على اللي عملته، وبعدين قول جملة كاملة لكل واحدة علّمت عليها.' },
 figs: [
 { img: 'img-l3s5-lastweek.webp',
 cap: { en: 'Last week. I bought a sweater, I had a piano lesson, I made a lot of phone calls, I saw three movies, I read a couple of books, I went to a party, I took an exam and got an A, I met someone interesting, I did a lot of work and I wrote three reports.', ar: 'الأسبوع اللي فات. اشتريت بلوفر، وخدت درس بيانو، وعملت مكالمات كتير، وشفت تلات أفلام، وقريت كتابين، ورحت حفلة، وخدت امتحان وجبت A، وقابلت حد مثير، وعملت شغل كتير وكتبت تلات تقارير.' } }
 ],
 },

 { id: 'ed', type: 'pics', src: 'session-t',
 title: { en: 'Pronunciation: the three sounds of -ed', ar: 'النطق: تلات أصوات لـ ed' },
 lead: { en: 'This session spends a whole page on this. The ending -ed has three sounds, and the sound depends on the last sound of the verb. After t or d it is /ɪd/ and it adds a syllable: wanted, needed. After the voiceless sounds it is /t/: helped, looked, washed, watched, laughed, kissed, fixed. After the voiced sounds it is /d/: called, cleaned, offered, loved, used, followed, enjoyed. The next card is the recording that practises it.', ar: 'الجلسة بيصرف جزء كامل على ده. نهاية ed ليها تلات أصوات، والصوت بيعتمد على آخر صوت في الفعل. بعد t أو d بتبقى /ɪd/ وبتزود مقطع: wanted و needed. وبعد الأصوات المهموسة بتبقى /t/: helped و looked و washed و watched و laughed و kissed و fixed. وبعد الأصوات المجهورة بتبقى /d/: called و cleaned و offered و loved و used و followed و enjoyed. والكارت اللي بعده هو التسجيل اللي بيتدرب عليه.' },
 figs: [
 { img: 'img-l3s5-ed.webp',
 cap: { en: 'The pronunciation chart: /ɪd/ after t and d, /t/ after the voiceless sounds, /d/ after the voiced sounds.', ar: 'جدول النطق /ɪd/ بعد t و d، و /t/ بعد الأصوات المهموسة، و /d/ بعد الأصوات المجهورة.' } }
 ],
 },

 { id: 'edgame', type: 'game', src: 'auth',
 title: { en: 'Game: T, D or ID?', ar: 'لعبة: T ولا D ولا ID؟' },
 lead: { en: 'The deck\'s own pronunciation game, played here instead of on an outside site: the ten -ed words from the deck\'s list, and the ending sound each one takes.', ar: 'لعبة النطق بتاعة الديك، بتتلعب هنا بدل موقع برة: العشر كلمات اللي آخرها -ed من لستة الديك، وصوت النهاية لكل واحدة.' },
 rules: { en: 'Choose the ending sound, then check. One point for each right answer, and you can play again.', ar: 'اختار صوت النهاية، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني.' },
 qs: [
 {
  "q": "tried: which ending sound?",
  "o": ["/t/", "/d/", "/ɪd/"],
  "a": 1,
  "why": {
   "en": "Try ends in a vowel sound, and after a vowel the ending is /d/.",
   "ar": "tried آخرها صوت متحرك، وبعد المتحرك النهاية /d/."
  }
 },
 {
  "q": "demanded: which ending sound?",
  "o": ["/t/", "/d/", "/ɪd/"],
  "a": 2,
  "why": {
   "en": "Demand ends in /d/, and after t or d the ending is its own syllable: /ɪd/.",
   "ar": "demanded آخرها /d/، وبعد الـ t أو الـ d النهاية بتاخد مقطع لوحدها: /ɪd/."
  }
 },
 {
  "q": "fixed: which ending sound?",
  "o": ["/t/", "/d/", "/ɪd/"],
  "a": 0,
  "why": {
   "en": "Fix ends in /ks/, a voiceless sound, so the ending is /t/.",
   "ar": "fixed آخرها /ks/ صوت مهموس، فالنهاية /t/."
  }
 },
 {
  "q": "watched: which ending sound?",
  "o": ["/t/", "/d/", "/ɪd/"],
  "a": 0,
  "why": {
   "en": "Watch ends in /tʃ/, a voiceless sound, so the ending is /t/.",
   "ar": "watched آخرها /tʃ/ صوت مهموس، فالنهاية /t/."
  }
 },
 {
  "q": "prepared: which ending sound?",
  "o": ["/t/", "/d/", "/ɪd/"],
  "a": 1,
  "why": {
   "en": "Prepare ends in /r/, a voiced sound, so the ending is /d/.",
   "ar": "prepared آخرها /r/ صوت مجهور، فالنهاية /d/."
  }
 },
 {
  "q": "washed: which ending sound?",
  "o": ["/t/", "/d/", "/ɪd/"],
  "a": 0,
  "why": {
   "en": "Wash ends in /ʃ/, a voiceless sound, so the ending is /t/.",
   "ar": "washed آخرها /ʃ/ صوت مهموس، فالنهاية /t/."
  }
 },
 {
  "q": "laughed: which ending sound?",
  "o": ["/t/", "/d/", "/ɪd/"],
  "a": 0,
  "why": {
   "en": "Laugh ends in /f/, a voiceless sound, so the ending is /t/.",
   "ar": "laughed آخرها /f/ صوت مهموس، فالنهاية /t/."
  }
 },
 {
  "q": "phoned: which ending sound?",
  "o": ["/t/", "/d/", "/ɪd/"],
  "a": 1,
  "why": {
   "en": "Phone ends in /n/, a voiced sound, so the ending is /d/.",
   "ar": "phoned آخرها /n/ صوت مجهور، فالنهاية /d/."
  }
 },
 {
  "q": "uploaded: which ending sound?",
  "o": ["/t/", "/d/", "/ɪd/"],
  "a": 2,
  "why": {
   "en": "Upload ends in /d/, and after t or d the ending is its own syllable: /ɪd/.",
   "ar": "uploaded آخرها /d/، وبعد الـ t أو الـ d النهاية بتاخد مقطع لوحدها: /ɪd/."
  }
 },
 {
  "q": "wanted: which ending sound?",
  "o": ["/t/", "/d/", "/ɪd/"],
  "a": 2,
  "why": {
   "en": "Want ends in /t/, and after t or d the ending is its own syllable: /ɪd/.",
   "ar": "wanted آخرها /t/، وبعد الـ t أو الـ d النهاية بتاخد مقطع لوحدها: /ɪd/."
  }
 }
 ] },

 { id: 'clip1', type: 'clip', src: 'audio',
 title: { en: 'The recording: listen and repeat the -ed verbs', ar: 'التسجيل: اسمع وكرر أفعال ed' },
 lead: { en: 'The recording. Six verbs, six sentences. Three of them end in /t/ or /d/ and three have the extra syllable /ɪd/. Listen first, then say each line with the recording.', ar: 'التسجيل نفسه تمرين B. ست أفعال وست جمل. تلاتة منهم بينتهوا بـ /t/ أو /d/ وتلاتة فيهم المقطع الزيادة /ɪd/. اسمع الأول، وبعدين قول كل سطر مع التسجيل.' },
 audio: 'l3s5-a1.mp3',
 lines: [
 { en: 'Talked. I talked to some friends from college.', ar: 'اتكلمت. اتكلمت مع أصحاب من الكلية.' },
 { en: 'Visited. Then I visited a classmate.', ar: 'زرت. وبعدين زرت زميل.' },
 { en: 'Invited. She invited me over.', ar: 'عزمت. هي عزمتني عندها.' },
 { en: 'Stayed. I stayed a couple of hours.', ar: 'قعدت. قعدت كام ساعة.' },
 { en: 'Watched. We watched a movie together.', ar: 'اتفرجنا. اتفرجنا على فيلم مع بعض.' },
 { en: 'Enjoyed. I really enjoyed my evening.', ar: 'استمتعت. استمتعت بليلتي بجد.' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: past questions, short answers, and had to', ar: 'القواعد: أسئلة الماضي والإجابات القصيرة و had to' },
 lead: { en: 'Two things from the recordings. A past question with did takes a short answer with did, and the answer can be long or short: Yes, I did. No, I didn\'t. And when something was necessary, English says had to: I had to work late every night. The verb after had to stays in its plain form.', ar: 'حاجتين من تسجيلات الجلسة دي. سؤال الماضي بـ did بياخد إجابة قصيرة بـ did، والإجابة ممكن تبقى طويلة أو قصيرة: Yes, I did و No, I didn\'t. ولما تكون حاجة ضرورية، الإنجليزي بيقول had to: I had to work late every night. والفعل بعد had to يفضل في صيغته الأساسية.' },
 rows: [
 { q: 'Did you have a busy week?',
 a: { en: 'A past question: Did + person + the plain verb.', ar: 'سؤال ماضي: Did + الشخص + الفعل الأساسي.' } },
 { q: 'Oh, yes, I did.',
 a: { en: 'The short answer repeats did, not the verb.', ar: 'الإجابة القصيرة بتعيد did مش الفعل.' } },
 { q: 'Did you write any reports? Reports? No, I didn\'t.',
 a: { en: 'No, I didn\'t: the negative short answer.', ar: 'No, I didn\'t: الإجابة القصيرة المنفية.' } },
 { q: 'I had to work late every night.',
 a: { en: 'had to + the plain verb, for something necessary in the past.', ar: 'had to + الفعل الأساسي، لحاجة كانت ضرورية في الماضي.' } },
 { q: 'So, how did your interview go?',
 a: { en: 'How did it go? asks about a past event, and it is one fixed phrase.', ar: 'How did it go? بتسأل عن حاجة في الماضي، وهي عبارة ثابتة.' } },
 { q: 'I got the job. You did? Thank goodness.',
 a: { en: 'You did? repeats the news with surprise before the response.', ar: 'You did? بتعيد الخبر باستغراب قبل الرد.' } },
 { q: 'I failed. Oh, you did? I\'m sorry to hear that.',
 a: { en: 'Good news and bad news take different answers: Congratulations, Good for you, or I\'m sorry to hear that.', ar: 'الخبر الحلو والوحش ليهم ردود مختلفة: Congratulations أو Good for you، أو I\'m sorry to hear that.' } }
 ],
 rules: [
 { en: 'Past question: Did + person + verb. Did you write? Did she go?', ar: 'سؤال الماضي: Did + الشخص + الفعل.' },
 { en: 'Short answer: Yes, I did. / No, I didn\'t. The verb does not come back.', ar: 'الإجابة القصيرة: Yes, I did / No, I didn\'t، والفعل ما بيرجعش.' },
 { en: 'had to + the plain verb for what was necessary: I had to work late.', ar: 'had to + الفعل الأساسي للضروري: I had to work late.' },
 { en: 'Good news: That\'s great. Congratulations. Good for you. Thank goodness.', ar: 'الخبر الحلو: That\'s great و Congratulations و Good for you و Thank goodness.' },
 { en: 'Bad news: I\'m sorry to hear that. That\'s too bad.', ar: 'الخبر الوحش: I\'m sorry to hear that و That\'s too bad.' },
 { en: 'The -ed ending has three sounds: /ɪd/ in wanted, /t/ in watched, /d/ in played.', ar: 'نهاية ed ليها تلات أصوات: /ɪd/ في wanted و /t/ في watched و /d/ في played.' }
 ], },

 { id: 'clip2', type: 'clip', src: 'audio',
 title: { en: 'The recording: May Lay takes a survey', ar: 'التسجيل: ماي لاي بتاخد استبيان' },
 lead: { en: 'The recording. May Lay is taking an online survey about her week, and every question is a past question with did. Listen for her short answers, yes or no, and for the long answer she gives after some of them.', ar: 'التسجيل نفسه. ماي لاي بتاخد استبيان أونلاين عن أسبوعها، وكل سؤال سؤال ماضي بـ did. اسمع إجاباتها القصيرة، أيوه أو لأ، والإجابة الطويلة اللي بتديها بعد بعضها.' },
 audio: 'l3s5-a2.mp3',
 lines: [
 { en: 'Hey May Lay. What are you doing?', ar: 'يا ماي لاي. بتعملي إيه؟' },
 { en: 'Oh, I\'m just taking a survey online.', ar: 'بس باخد استبيان أونلاين.' },
 { en: 'Did you have a busy week? Oh, yes, I did.', ar: 'كان عندك أسبوع مشغول؟ أيوه.' },
 { en: 'Did you have to work late every night? Yes, I did. I always work late.', ar: 'كان لازم تتأخري في الشغل كل ليلة؟ أيوه. أنا دايمًا بتأخر.' },
 { en: 'Did you write any reports? Reports? No, I didn\'t. Not this week.', ar: 'كتبتي تقارير؟ تقارير؟ لأ. مش الأسبوع ده.' },
 { en: 'Did you get a lot of emails? I got about a hundred emails on Monday, about 75 on Tuesday.', ar: 'وصلك إيميلات كتير؟ وصلني حوالي مية إيميل الاتنين، وحوالي 75 التلات.' },
 { en: 'Did you have any appointments? Yep, my boss, my assistant, and four or five other people I work with.', ar: 'كان عندك مواعيد؟ أيوه، مديري ومساعدي وأربعة أو خمسة من زمايلي.' },
 { en: 'Did you make a lot of phone calls? No, I didn\'t. These days I just send a lot of emails.', ar: 'عملتي مكالمات كتير؟ لأ. الأيام دي ببعت إيميلات كتير بس.' },
 { en: 'Did you go to any meetings? No, I didn\'t.', ar: 'حضرتي اجتماعات؟ لأ.' },
 { en: 'Well, we had a meeting this morning, but you forgot it. Oh my gosh, I\'m sorry. I think maybe I\'m working too hard.', ar: 'احنا كان عندنا اجتماع الصبح، بس إنتي نسيتيه. يا إلهي، أنا آسفة. أظن أنا بشتغل أكتر من اللازم.' }
 ] },

 { id: 'clip3', type: 'clip', src: 'audio',
 title: { en: 'The recording: good news, bad news', ar: 'التسجيل: أخبار حلوة وأخبار وحشة' },
 lead: { en: 'The recording. Four short conversations. Two of them are good news and two are bad news, and the answer is different each time: Thank goodness, Congratulations, I\'m sorry to hear that.', ar: 'التسجيل نفسه. أربع محادثات قصيرة. اتنين منهم أخبار حلوة واتنين وحشة، والرد بيختلف في كل مرة: Thank goodness و Congratulations و I\'m sorry to hear that.' },
 audio: 'l3s5-a3.mp3',
 lines: [
 { en: 'Thank goodness it\'s Friday. Yeah, I\'m exhausted.', ar: 'الحمد لله إن النهاردة الجمعة. أيوه، أنا مهدود.' },
 { en: 'Me too. I had a cold all week. You did? I\'m sorry to hear that.', ar: 'وأنا كمان. كنت مزكوم الأسبوع كله. بجد؟ أنا آسف أسمع كده.' },
 { en: 'So, how did your interview at the hospital go? Great. I got the job.', ar: 'إيه أخبار المقابلة في المستشفى؟ تمام. خدت الشغل.' },
 { en: 'You did? Thank goodness. I know you really wanted it.', ar: 'بجد؟ الحمد لله. أنا عارف إنك كنت عايزها قوي.' },
 { en: 'Yeah, I start on Monday. That\'s great. Congratulations.', ar: 'أيوه، ببدأ الاتنين. ده عظيم. مبروك.' },
 { en: 'Hey, happy birthday. Did you have a nice day? Yeah, thanks. I went out for lunch with some friends.', ar: 'كل سنة وانت طيب. كان يوم حلو؟ أيوه شكراً. خرجت أتغدى مع أصحابي.' },
 { en: 'You did? Nice.', ar: 'بجد؟ حلو.' },
 { en: 'Did you take your driver\'s test yesterday? Yeah, I failed.', ar: 'خدت اختبار السواقة امبارح؟ أيوه، سقطت.' },
 { en: 'Oh, you did? I\'m sorry to hear that. I can take it again next month, though. Yeah? Well, good luck.', ar: 'بجد؟ أنا آسف أسمع كده. بس أقدر أخده تاني الشهر الجاي. بجد؟ طيب، حظ سعيد.' }
 ] },

 { id: 'clip4', type: 'clip', src: 'audio',
 title: { en: 'The recording: a good week and a bad week', ar: 'التسجيل: أسبوع حلو وأسبوع وحش' },
 lead: { en: 'The recording. Three people tell a friend about their week: Laura worked late on a big report, Tyler sold a painting, and Lewis lost his job. Listen for what was necessary (had to) and for what happened (got, made, wrote, lost).', ar: 'التسجيل نفسه. تلات أشخاص بيحكوا لصاحبهم عن أسبوعهم: لورا اتأخرت في تقرير كبير، وتايلر باع لوحة، ولويس خسر شغله. اسمع الحاجة الضرورية (had to) واللي حصل (got و made و wrote و lost).' },
 audio: 'l3s5-a4.mp3',
 lines: [
 { en: 'Hi Laura. How are things going? Pretty good, but boy, thank goodness it\'s Friday. I\'m exhausted.', ar: 'أهلاً لورا. الدنيا ماشية إزاي؟ كويسة، بس الحمد لله إن النهاردة الجمعة. أنا مهدودة.' },
 { en: 'On Monday my boss said I had to write a big report, and I had to finish it Thursday.', ar: 'الاتنين مديري قال لازم أكتب تقرير كبير، ولازم أخلصه الخميس.' },
 { en: 'So I worked late Monday, Tuesday and Wednesday night. Did you finish it on time? Yeah, thank goodness.', ar: 'فاتأخرت الاتنين والتلات وأربع بالليل. خلصتيه في الوقت؟ أيوه الحمد لله.' },
 { en: 'But then my boss said I had to change some things. I didn\'t have a minute to relax all week.', ar: 'بس بعدين مديري قال لازم أغير حاجات. ما كانش عندي دقيقة أرتاح الأسبوع كله.' },
 { en: 'I\'m sorry to hear that. But the good news is my boss loved the report.', ar: 'أنا آسف أسمع كده. بس الخبر الحلو إن مديري حب التقرير.' },
 { en: 'Hey Tyler, how are things? Actually, really good. I just got some great news.', ar: 'يا تايلر، الدنيا ماشية إزاي؟ في الحقيقة كويسة قوي. جالي خبر عظيم.' },
 { en: 'I finished a painting of my sister and my teacher loved it. She wanted to put it in an art exhibit, and now she wants to buy it.', ar: 'خلصت لوحة لأختي ومدرستي حبتها. عايزة تحطها في معرض، ودلوقتي عايزة تشتريها.' },
 { en: 'For $1,000. I just sold a painting for $1,000. That\'s amazing.', ar: 'بألف دولار. أنا لسه بايع لوحة بألف دولار. ده مذهل.' },
 { en: 'Lewis, how are you? Things aren\'t going too well, I guess.', ar: 'لويس، إنت عامل إيه؟ الدنيا مش ماشية كويس أظن.' },
 { en: 'Last Friday the store closed, just like that. We all lost our jobs overnight. And now I can\'t pay my credit card bill.', ar: 'الجمعة اللي فاتت المحل قفل، كده على طول. كلنا خسرنا شغلنا في ليلة. ودلوقتي ما أقدرش أدفع فاتورة الكريدت كارد.' }
 ] },

 { id: 'check', type: 'class', src: 'session',
 title: { en: 'In pairs: can you pronounce these words?', ar: 'في أزواج: تقدر تنطق الكلمات دي؟' },
 lead: { en: 'This session gives this list for pairs. Read each word and decide which of the three sounds the -ed has, then say it in a sentence. The last line is the one to be careful with: two of these words are said almost the same.', ar: 'الجلسة بيدي القائمة دي للأزواج. اقرا كل كلمة وقرر نهاية ed فيها أنهي صوت من التلاتة، وبعدين قولها في جملة. والسطر الأخير خد بالك منه: كلمتين منهم بيتقالوا تقريباً زي بعض.' },
 ask: ['demanded', 'fixed', 'prepared', 'watched', 'uploaded', 'wanted', 'washed', 'tried', 'laughed', 'phoned'],
 tell: ['Say each word, then the sound: /ɪd/, /t/ or /d/.', 'Which pair sounds the most similar to you?'] },

 {
 "id": "pastgame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: the simple past of these verbs",
 "ar": "لعبة: الماضي البسيط للأفعال دي"
 },
 "lead": {
 "en": "This session revises the simple past with a game from an outside site. That game is rebuilt here from the verbs, the ones on its last-week page and its pronunciation page.",
 "ar": "الجلسة بيراجع الماضي البسيط بلعبة. اللعبة اتبنت هنا من أفعال الجلسة نفسها، اللي في لأسبوع اللي فات والنطق."
 },
 "rules": {
 "en": "Type the past of the verb in brackets, then check. One point for each right answer, and you can play again.",
 "ar": "اكتب ماضي الفعل اللي بين القوسين، وبعدين اعمل تحقق. نقطة لكل إجابة صح، وتقدر تلعب تاني."
 },
 "qs": [
 {
 "q": "Last week I ___ (invite) my friends over.",
 "a": "invited",
 "why": {
 "en": "Invite takes -d: invited.",
 "ar": "invite بتاخد d: invited."
 }
 },
 {
 "q": "She ___ (play) chess with her brother.",
 "a": "played",
 "why": {
 "en": "A vowel before the y keeps the y: played.",
 "ar": "حرف متحرك قبل الـ y فبتفضل y: played."
 }
 },
 {
 "q": "We ___ (stay) at home last night.",
 "a": "stayed",
 "why": {
 "en": "Stay becomes stayed.",
 "ar": "stay بتبقى stayed."
 }
 },
 {
 "q": "They ___ (walk) to school yesterday.",
 "a": "walked",
 "why": {
 "en": "Walk takes -ed: walked, and the ending sounds like /t/.",
 "ar": "walk بتاخد ed: walked، والنهاية بتتنطق /t/."
 }
 },
 {
 "q": "I ___ (watch) a movie last night.",
 "a": "watched",
 "why": {
 "en": "Watch takes -ed: watched, with the /t/ sound.",
 "ar": "watch بتاخد ed: watched، بصوت /t/."
 }
 },
 {
 "q": "My mother ___ (cook) dinner for us.",
 "a": "cooked",
 "why": {
 "en": "Cook takes -ed: cooked, with the /t/ sound.",
 "ar": "cook بتاخد ed: cooked، بصوت /t/."
 }
 },
 {
 "q": "She ___ (study) English at school.",
 "a": "studied",
 "why": {
 "en": "A consonant before the y changes it to i: studied.",
 "ar": "حرف ساكن قبل الـ y بيحولها i: studied."
 }
 },
 {
 "q": "He ___ (clean) his room on Friday.",
 "a": "cleaned",
 "why": {
 "en": "Clean takes -ed: cleaned, with the /d/ sound.",
 "ar": "clean بتاخد ed: cleaned، بصوت /d/."
 }
 },
 {
 "q": "They ___ (not watch) the match.",
 "a": "didn't watch",
 "why": {
 "en": "After didn't the verb stays in the base form: didn't watch.",
 "ar": "بعد didn't الفعل بيفضل في صورته الأصلية: didn't watch."
 }
 },
 {
 "q": "I ___ (not call) my friend yesterday.",
 "a": "didn't call",
 "why": {
 "en": "The past is in didn't, so call stays as it is.",
 "ar": "الماضي في didn't، فـ call بتفضل زي ما هي."
 }
 }
 ]
 },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Listening: the recording in the listening part again, and answer its questions without the transcript.', ar: 'استماع: التسجيل في جزء الاستماع تاني، وجاوب أسئلته من غير النص.' },
 { en: 'Listen to the recording on again and repeat the six sentences out loud.', ar: 'اسمع تسجيل تاني وكرر الست جمل بصوت عالي.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Reading: the passage in the reading part again, and its questions.', ar: 'قراءة: القطعة في جزء القراءة تاني، وأسئلتها.' },
 { en: "Shadowing: every line in the Shadowing stage, slow first and then natural, until all of them are done.", ar: "التقليد الصوتي: كل سطر في مرحلة Shadowing بتاعة الجلسة دي، البطيء الأول وبعدين الطبيعي، لحد ما تخلصهم كلهم." }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Grammar only: past questions with did, short answers, had to, the irregular past, and the answers to good and bad news.', ar: 'قواعد بس: أسئلة الماضي بـ did، والإجابات القصيرة، و had to، والماضي الشاذ، والردود على الأخبار الحلوة والوحشة.' },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: 'Words only: the busy week, the survey words, and the news words from the recordings.', ar: 'كلمات بس: الأسبوع المشغول، وكلمات الاستبيان، وكلمات الأخبار من التسجيلات.' },
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "past questions",
  "q": "___ you have a busy week?",
  "o": [
   "Did",
   "Do",
   "Are",
   "Was"
  ],
  "a": 0,
  "why": "The week is over, so the past question takes Did.",
  "ar": "الأسبوع خلص، فسؤال الماضي بياخد Did.",
  "w": [
   "",
   "Do is the present, and the sentence is about last week.",
   "Are would need an -ing form, and have is a plain verb.",
   "Was cannot stand before the verb have."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "did",
  "q": "Did you ___ any reports?",
  "o": [
   "write",
   "wrote",
   "written",
   "writing"
  ],
  "a": 0,
  "why": "After did the verb stays plain: did you write.",
  "ar": "بعد did الفعل بيفضل زي ما هو: did you write.",
  "w": [
   "",
   "Wrote is the past, and did already carries the past.",
   "Written is the past participle and needs have before it.",
   "Writing needs be before it."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "short answers",
  "q": "\"Did you get a lot of emails?\" \"Yes, I ___.\"",
  "o": [
   "did",
   "got",
   "do",
   "was"
  ],
  "a": 0,
  "why": "The short answer repeats the auxiliary: yes, I did.",
  "ar": "الإجابة القصيرة بتعيد الفعل المساعد: yes, I did.",
  "w": [
   "",
   "Got repeats the whole verb; the short answer repeats only the auxiliary.",
   "Do is the present, and the question was past.",
   "Was goes with I, but the question used did."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "short answers",
  "q": "\"Did you go to any meetings?\" \"No, I ___.\"",
  "o": [
   "didn't",
   "don't",
   "wasn't",
   "not"
  ],
  "a": 0,
  "why": "The negative short answer is no, I didn't.",
  "ar": "النفي القصير هو no, I didn't.",
  "w": [
   "",
   "Don't is the present, and the question was past.",
   "Wasn't answers a question with was.",
   "Not cannot stand alone as an answer."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "had to",
  "q": "I ___ work late every night last week.",
  "o": [
   "had to",
   "have to",
   "must",
   "had"
  ],
  "a": 0,
  "why": "What was necessary in the past is had to plus the plain verb.",
  "ar": "اللي كان لازم في الماضي هو had to + الفعل.",
  "w": [
   "",
   "Have to is the present, and the sentence is about last week.",
   "Must has no past form, and the sentence is past.",
   "Had needs to before the verb."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "had to",
  "q": "She ___ finish the report on Thursday.",
  "o": [
   "had to",
   "has to",
   "had",
   "must to"
  ],
  "a": 0,
  "why": "Had to does not change with he or she.",
  "ar": "had to مبتتغيرش مع he أو she.",
  "w": [
   "",
   "Has to is the present, and Thursday has passed.",
   "Had needs to before the verb.",
   "Must never takes to."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "irregular past",
  "q": "I ___ a lot of phone calls last week.",
  "o": [
   "made",
   "maked",
   "make",
   "making"
  ],
  "a": 0,
  "why": "Make is irregular: make → made.",
  "ar": "make فعل شاذ: make → made.",
  "w": [
   "",
   "Maked adds -ed to an irregular verb.",
   "Make is the present, and the sentence is past.",
   "Making needs be before it."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "irregular past",
  "q": "She ___ the job at the hospital.",
  "o": [
   "got",
   "getted",
   "get",
   "gotten"
  ],
  "a": 0,
  "why": "Get is irregular: get → got.",
  "ar": "get فعل شاذ: get → got.",
  "w": [
   "",
   "Getted adds -ed to an irregular verb.",
   "Get is the present, and the sentence is past.",
   "Gotten is the past participle and needs have before it."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "irregular past",
  "q": "We ___ to a party on Saturday.",
  "o": [
   "went",
   "goed",
   "go",
   "gone"
  ],
  "a": 0,
  "why": "Go is irregular: go → went.",
  "ar": "go فعل شاذ: go → went.",
  "w": [
   "",
   "Goed adds -ed to an irregular verb.",
   "Go is the present, and Saturday has passed.",
   "Gone is the past participle and needs have before it."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "news",
  "q": "\"I got the job.\" \"___\"",
  "o": [
   "Congratulations.",
   "I am sorry to hear that.",
   "That is too bad.",
   "Good luck with the test."
  ],
  "a": 0,
  "why": "A new job is good news, so congratulations.",
  "ar": "شغل جديد خبر حلو، فبنقول congratulations.",
  "w": [
   "",
   "I am sorry to hear that answers bad news.",
   "That is too bad answers bad news.",
   "Good luck with the test is for an exam, not a new job."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "news",
  "q": "\"I failed my driver's test.\" \"___\"",
  "o": [
   "I'm sorry to hear that.",
   "Congratulations.",
   "Good for you.",
   "Thank goodness."
  ],
  "a": 0,
  "why": "Bad news takes I am sorry to hear that.",
  "ar": "الخبر الوحش بياخد I'm sorry to hear that.",
  "w": [
   "",
   "Congratulations answers good news.",
   "Good for you answers good news.",
   "Thank goodness answers good news."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "news",
  "q": "\"I had a cold all week.\" \"You did? ___\"",
  "o": [
   "I'm sorry to hear that.",
   "Congratulations.",
   "That is great.",
   "Good for you."
  ],
  "a": 0,
  "why": "A cold is bad news, so the answer is sympathy.",
  "ar": "البرد خبر وحش، فالإجابة بتعاطف.",
  "w": [
   "",
   "Congratulations answers good news.",
   "That is great answers good news.",
   "Good for you answers good news."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Busy week",
  "q": "You are very tired after a long week. You are ___.",
  "o": [
   "exhausted",
   "excited",
   "expensive",
   "exact"
  ],
  "a": 0,
  "why": "Very tired is exhausted.",
  "ar": "التعب الشديد هو exhausted.",
  "w": [
   "",
   "Excited means happy about something that is coming.",
   "Expensive means it costs a lot of money.",
   "Exact means precise, with nothing extra."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Busy week",
  "q": "You write it at work and your boss reads it.",
  "o": [
   "a report",
   "a survey",
   "an exhibit",
   "a bill"
  ],
  "a": 0,
  "why": "A report is written at work for your boss.",
  "ar": "الـ report بيتكتب في الشغل ومديرك بيقراه.",
  "w": [
   "",
   "A survey is a set of questions people answer.",
   "An exhibit is a display in a museum.",
   "A bill is the paper you pay for something."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Busy week",
  "q": "You meet someone at a fixed time and place.",
  "o": [
   "an appointment",
   "an exhibit",
   "a survey",
   "a cold"
  ],
  "a": 0,
  "why": "A meeting at a fixed time is an appointment.",
  "ar": "الميعاد في وقت ومكان محدد هو appointment.",
  "w": [
   "",
   "An exhibit is a display in a museum.",
   "A survey is a set of questions.",
   "A cold is an illness."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Busy week",
  "q": "You answer questions about yourself online.",
  "o": [
   "a survey",
   "a report",
   "a bill",
   "an exhibit"
  ],
  "a": 0,
  "why": "A set of questions you answer is a survey.",
  "ar": "مجموعة أسئلة بتجاوب عليها هي survey.",
  "w": [
   "",
   "A report is written for your boss.",
   "A bill is the paper you pay.",
   "An exhibit is a display in a museum."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "News",
  "q": "Your friend tells you about her new job. You say ___.",
  "o": [
   "Congratulations",
   "I am sorry to hear that",
   "That is too bad",
   "Good luck"
  ],
  "a": 0,
  "why": "A new job is good news, so you say congratulations.",
  "ar": "شغل جديد خبر حلو، فبتقول congratulations.",
  "w": [
   "",
   "I am sorry to hear that answers bad news.",
   "That is too bad answers bad news.",
   "Good luck is for something that has not happened yet."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "News",
  "q": "Your friend tells you he lost his job. You say ___.",
  "o": [
   "I am sorry to hear that",
   "Congratulations",
   "Good for you",
   "How exciting"
  ],
  "a": 0,
  "why": "Losing a job is bad news, so you say I am sorry to hear that.",
  "ar": "فقدان الشغل خبر وحش، فبتقول I'm sorry to hear that.",
  "w": [
   "",
   "Congratulations answers good news.",
   "Good for you answers good news.",
   "How exciting answers good news."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "News",
  "q": "Tyler sold a painting. His friend says ___.",
  "o": [
   "That is amazing",
   "I am sorry to hear that",
   "That is too bad",
   "Thank goodness it is Friday"
  ],
  "a": 0,
  "why": "Selling a painting is good news, so that is amazing fits.",
  "ar": "بيع لوحة خبر حلو، فـ that is amazing بتليق.",
  "w": [
   "",
   "I am sorry to hear that answers bad news.",
   "That is too bad answers bad news.",
   "Thank goodness it is Friday is about the end of the week, not about the painting."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "News",
  "q": "A shop closes and everybody loses their job ___.",
  "o": [
   "overnight",
   "on time",
   "for lunch",
   "at night"
  ],
  "a": 0,
  "why": "Losing your job suddenly, in one night, is losing it overnight.",
  "ar": "إنك تخسر شغلك فجأة في ليلة واحدة هو overnight.",
  "w": [
   "",
   "On time means not late.",
   "For lunch means during the lunch break.",
   "At night only says the time of day; overnight means suddenly, in one night."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "The -ed sound",
  "q": "Which word ends in /ɪd/?",
  "o": [
   "wanted",
   "watched",
   "played",
   "laughed"
  ],
  "a": 0,
  "why": "After t or d the ending adds a syllable: wanted, with /ɪd/.",
  "ar": "بعد t أو d النهاية بتضيف مقطع: wanted بـ /ɪd/.",
  "w": [
   "",
   "Watched ends with /t/.",
   "Played ends with /d/.",
   "Laughed ends with /t/."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "The -ed sound",
  "q": "Which word ends in /t/?",
  "o": [
   "washed",
   "cleaned",
   "enjoyed",
   "visited"
  ],
  "a": 0,
  "why": "After a voiceless sound the ending is /t/: washed.",
  "ar": "بعد صوت مهموس النهاية /t/: washed.",
  "w": [
   "",
   "Cleaned ends with /d/.",
   "Enjoyed ends with /d/.",
   "Visited ends with /ɪd/ and adds a syllable."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "The -ed sound",
  "q": "Which word ends in /d/?",
  "o": [
   "enjoyed",
   "visited",
   "laughed",
   "washed"
  ],
  "a": 0,
  "why": "After a voiced sound the ending is /d/: enjoyed.",
  "ar": "بعد صوت مجهور النهاية /d/: enjoyed.",
  "w": [
   "",
   "Visited ends with /ɪd/ and adds a syllable.",
   "Laughed ends with /t/.",
   "Washed ends with /t/."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Last week",
  "q": "I ___ an exam and got an A.",
  "o": [
   "took",
   "taked",
   "take",
   "taken"
  ],
  "a": 0,
  "why": "Take is irregular: take → took.",
  "ar": "take فعل شاذ: take → took.",
  "w": [
   "",
   "Taked adds -ed to an irregular verb.",
   "Take is the present, and the exam is over.",
   "Taken is the past participle and needs have before it."
  ]
 }
]
};

/* ---------- 3. LISTENING ---------- */
/* A conversation written for the platform. The recording. */
window.LISTEN = {
 "title": {
  "en": "Listening: good news and bad, and Hala's week",
  "ar": "الاستماع: أخبار حلوة ووحشة، وأسبوع هالة"
 },
 "lead": {
  "en": "Two recordings. The deck's own first: four short conversations, two good news and two bad, and a different answer to each. Then a new conversation on the same language.",
  "ar": "تسجيلين. الأول بتاع الديك: أربع محادثات قصيرة، اتنين أخبار حلوة واتنين وحشة، ورد مختلف لكل واحدة. وبعدين محادثة جديدة على نفس اللغة."
 },
 "src": {
  "en": "Written for this session, using past questions with did, short answers, had to and the answers to news from the lecture.",
  "ar": "مكتوبة للجلسة دي، وبتستخدم أسئلة الماضي بـ did والإجابات القصيرة و had to والردود على الأخبار من المحاضرة."
 },
 "people": {
  "Hala": {
   "en": "Hala",
   "ar": "هالة"
  },
  "Sherif": {
   "en": "Sherif",
   "ar": "شريف"
  },
  "Tyler": {
   "en": "Tyler",
   "ar": "تايلر"
  },
  "May": {
   "en": "May",
   "ar": "مي"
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
    "en": "Hala and Sherif have not met for a week. Sherif starts with bad news and Hala answers it, then Hala gives her own news. Listen for what happened to Sherif, what Hala did, and the two different answers they give each other.",
    "ar": "هالة وشريف ما اتقابلوش أسبوع. شريف بيبدأ بخبر وحش وهالة بترد عليه، وبعدين هالة بتقول خبرها هي. اسمع حصل لشريف إيه، وهالة عملت إيه، والردين المختلفين اللي كل واحد ديهم للتاني."
   },
   "phrase": "Sherif! I didn't see you last week. How did it go?",
   "line": "l01",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"did it\" runs together as /dɪdɪt/, so \"How did it go\" sounds like one word.",
    "ar": "«did it» بتتقال /dɪdɪt/، فـ How did it go بتسمعها كلمة واحدة."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلمات بتتصل إزاي"
   },
   "body": {
    "en": "Three joins. First, \"did you\" runs together as /dɪdʒə/ and \"how did it\" as /haʊdɪdɪt/, so \"How did it go?\" comes out almost as one word: how-did-it-go. Second, the \"to\" in \"had to\" is weak: /hætə/, so \"I had to work\" sounds like \"I hatto work\", and the stress falls on work. Third, the voice tells you which news it is: good news rises and gets louder (I passed my driving test), and bad news falls and gets quieter (I missed my sister's wedding).",
    "ar": "تلات وصلات. الأول: did you بتتصل /dɪdʒə/ و how did it بتتصل /haʊdɪdɪt/، فـ How did it go؟ بتطلع تقريباً كلمة واحدة. التاني: to في had to ضعيفة /hætə/، فـ I had to work بتتقال زي I hatto work، والنبر على work. التالت: الصوت بيقولك الخبر نوعه إيه: الخبر الحلو بيرتفع وبيبقى أعلى، والخبر الوحش بينزل وبيبقى أهدى."
   },
   "phrase": "Not great, actually. I had to work all weekend, so I missed my sister's wedding.",
   "line": "l02",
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
    "en": "\"had to\" runs together as /hædtə/, and the stress falls on \"weekend\" and \"wedding\".",
    "ar": "«had to» بتتقال /hædtə/، والنبرة على weekend و wedding."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The answers",
    "ar": "الإجابات"
   },
   "body": {
    "en": "Both of them answer the same way: first You did? with surprise, then the response that fits the news. Listen for which response goes with which piece of news, and for the short answers with did at the end.",
    "ar": "الاتنين بيردوا بنفس الطريقة: الأول You did? باستغراب، وبعدين الرد اللي يناسب الخبر. اسمع أنهي رد مع أنهي خبر، والإجابات القصيرة بـ did في الآخر."
   },
   "phrase": "You did? I'm sorry to hear that.",
   "line": "l03",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"You did?\" is an echo question: it rises sharply on \"did\".",
    "ar": "«You did?» سؤال استغراب: بيطلع بحدة عند did."
   }
  }
 ],
 "dlg": {
  "audio": "l3s5-listen.mp3",
  "tts": true,
  "note": {
   "en": "Two recordings. First the deck's own: four short conversations, two good news and two bad. Then a new conversation on the same language.",
   "ar": "تسجيلين. الأول بتاع الديك: أربع محادثات قصيرة، اتنين أخبار حلوة واتنين وحشة. وبعدين محادثة جديدة على نفس اللغة."
  },
  "lines": [
   {
    "id": "l01",
    "who": "Hala",
    "text": "Sherif! I didn't see you last week. How did it go?",
    "ar": "شريف! ما شفتكش الأسبوع اللي فات. الدنيا مشيت إزاي؟",
    "tip": {
     "en": "How did it joins: /haʊdɪdɪt/.",
     "ar": "How did it بتتصل: /haʊdɪdɪt/."
    },
    "start": 0.35,
    "end": 4.47
   },
   {
    "id": "l02",
    "who": "Sherif",
    "text": "Not great, actually. I had to work all weekend, so I missed my sister's wedding.",
    "ar": "مش حلو بصراحة. كان لازم أشتغل الويك إند كله، ففاتتني فرح أختي.",
    "tip": {
     "en": "had to is weak: /hætə/. The voice falls: bad news.",
     "ar": "had to ضعيفة: /hætə/. والصوت ينزل: خبر وحش."
    },
    "start": 4.82,
    "end": 11.3
   },
   {
    "id": "l03",
    "who": "Hala",
    "text": "You did? I'm sorry to hear that.",
    "ar": "بجد؟ أنا آسفة أسمع كده.",
    "tip": {
     "en": "You did? rises; the answer falls.",
     "ar": "You did? بترتفع، والرد بينزل."
    },
    "start": 11.65,
    "end": 14.37
   },
   {
    "id": "l04",
    "who": "Sherif",
    "text": "Yeah. My boss had to finish a project, and I had to stay with him.",
    "ar": "أيوه. مديري كان لازم يخلص مشروع، وأنا كان لازم أستنى معاه.",
    "tip": {
     "en": "Two had to in one line: keep them weak.",
     "ar": "اتنين had to في سطر: خليهم ضعاف."
    },
    "start": 14.72,
    "end": 19.48
   },
   {
    "id": "l05",
    "who": "Hala",
    "text": "That's too bad. But listen, I have news too. I passed my driving test.",
    "ar": "ده وحش. بس اسمع، أنا عندي خبر كمان. نجحت في اختبار السواقة.",
    "tip": {
     "en": "The voice rises on passed: good news.",
     "ar": "الصوت بيرتفع على passed: خبر حلو."
    },
    "start": 19.83,
    "end": 27.67
   },
   {
    "id": "l06",
    "who": "Sherif",
    "text": "You did? That's great. Congratulations!",
    "ar": "بجد؟ ده عظيم. مبروك!",
    "tip": {
     "en": "Congratulations is long: keep every syllable.",
     "ar": "Congratulations طويلة: طلع كل مقطع."
    },
    "start": 28.02,
    "end": 32.22
   },
   {
    "id": "l07",
    "who": "Hala",
    "text": "Thanks. I failed it twice before, so this time I practiced every day.",
    "ar": "شكراً. سقطت فيها مرتين قبل كده، فالمرة دي اتدربت كل يوم.",
    "tip": {
     "en": "failed and practiced both end in /t/.",
     "ar": "failed و practiced الاتنين بينتهوا بـ /t/."
    },
    "start": 32.57,
    "end": 38.09
   },
   {
    "id": "l08",
    "who": "Sherif",
    "text": "Good for you. Did you drive here today?",
    "ar": "برافو عليكي. سوّقتي لحد هنا النهاردة؟",
    "tip": {
     "en": "Did you joins: /dɪdʒə/.",
     "ar": "Did you بتتصل: /dɪdʒə/."
    },
    "start": 38.44,
    "end": 41.32
   },
   {
    "id": "l09",
    "who": "Hala",
    "text": "No, I didn't. I don't have a car yet. But I drove my father's car on Sunday.",
    "ar": "لأ. لسه ما عنديش عربية. بس سوّقت عربية بابا يوم الحد.",
    "tip": {
     "en": "drove is irregular; didn't takes the plain verb.",
     "ar": "drove شاذة، و didn't بياخد الفعل الأساسي."
    },
    "start": 41.67,
    "end": 46.63
   },
   {
    "id": "l10",
    "who": "Sherif",
    "text": "Nice. So next week you can drive me to work.",
    "ar": "حلو. يعني الأسبوع الجاي تقدر تسوقني للشغل.",
    "tip": {
     "en": "A joke at the end: the voice stays light and rises.",
     "ar": "نكتة في الآخر: الصوت يفضل خفيف ويرتفع."
    },
    "start": 46.98,
    "end": 50.46
   }
  ],
  "tracks": [
   {
    "id": "news",
    "label": {
     "en": "The deck's recording: good news, bad news",
     "ar": "تسجيل الديك: أخبار حلوة وأخبار وحشة"
    },
    "audio": "l3s5-a3.mp3",
    "lines": [
     {
      "en": "The recording: good news, bad news",
      "ar": "التسجيل: أخبار حلوة وأخبار وحشة"
     },
     {
      "en": "The recording. Four short conversations. Two of them are good news and two are bad news, and the answer is different each time: Thank goodness, Congratulations, I'm sorry to hear that.",
      "ar": "التسجيل نفسه. أربع محادثات قصيرة. اتنين منهم أخبار حلوة واتنين وحشة، والرد بيختلف في كل مرة: Thank goodness و Congratulations و I\\'m sorry to hear that."
     },
     {
      "en": "Thank goodness it's Friday. Yeah, I'm exhausted.",
      "ar": "الحمد لله إن النهاردة الجمعة. أيوه، أنا مهدود."
     },
     {
      "en": "Me too. I had a cold all week. You did? I'm sorry to hear that.",
      "ar": "وأنا كمان. كنت مزكوم الأسبوع كله. بجد؟ أنا آسف أسمع كده."
     },
     {
      "en": "So, how did your interview at the hospital go? Great. I got the job.",
      "ar": "إيه أخبار المقابلة في المستشفى؟ تمام. خدت الشغل."
     },
     {
      "en": "You did? Thank goodness. I know you really wanted it.",
      "ar": "بجد؟ الحمد لله. أنا عارف إنك كنت عايزها قوي."
     },
     {
      "en": "Yeah, I start on Monday. That's great. Congratulations.",
      "ar": "أيوه، ببدأ الاتنين. ده عظيم. مبروك."
     },
     {
      "en": "Hey, happy birthday. Did you have a nice day? Yeah, thanks. I went out for lunch with some friends.",
      "ar": "كل سنة وانت طيب. كان يوم حلو؟ أيوه شكراً. خرجت أتغدى مع أصحابي."
     },
     {
      "en": "You did? Nice.",
      "ar": "بجد؟ حلو."
     },
     {
      "en": "Did you take your driver's test yesterday? Yeah, I failed.",
      "ar": "خدت اختبار السواقة امبارح؟ أيوه، سقطت."
     },
     {
      "en": "Oh, you did? I'm sorry to hear that. I can take it again next month, though. Yeah? Well, good luck.",
      "ar": "بجد؟ أنا آسف أسمع كده. بس أقدر أخده تاني الشهر الجاي. بجد؟ طيب، حظ سعيد."
     }
    ]
   },
   {
    "id": "hala",
    "label": {
     "en": "The new conversation: Hala and Sherif",
     "ar": "المحادثة الجديدة: هالة وشريف"
    },
    "audio": "l3s5-listen.mp3",
    "lines": [
     {
      "id": "l01",
      "who": "Hala",
      "text": "Sherif! I didn't see you last week. How did it go?",
      "ar": "شريف! ما شفتكش الأسبوع اللي فات. الدنيا مشيت إزاي؟",
      "tip": {
       "en": "How did it joins: /haʊdɪdɪt/.",
       "ar": "How did it بتتصل: /haʊdɪdɪt/."
      },
      "start": 0.35,
      "end": 4.47
     },
     {
      "id": "l02",
      "who": "Sherif",
      "text": "Not great, actually. I had to work all weekend, so I missed my sister's wedding.",
      "ar": "مش حلو بصراحة. كان لازم أشتغل الويك إند كله، ففاتتني فرح أختي.",
      "tip": {
       "en": "had to is weak: /hætə/. The voice falls: bad news.",
       "ar": "had to ضعيفة: /hætə/. والصوت ينزل: خبر وحش."
      },
      "start": 4.82,
      "end": 11.3
     },
     {
      "id": "l03",
      "who": "Hala",
      "text": "You did? I'm sorry to hear that.",
      "ar": "بجد؟ أنا آسفة أسمع كده.",
      "tip": {
       "en": "You did? rises; the answer falls.",
       "ar": "You did? بترتفع، والرد بينزل."
      },
      "start": 11.65,
      "end": 14.37
     },
     {
      "id": "l04",
      "who": "Sherif",
      "text": "Yeah. My boss had to finish a project, and I had to stay with him.",
      "ar": "أيوه. مديري كان لازم يخلص مشروع، وأنا كان لازم أستنى معاه.",
      "tip": {
       "en": "Two had to in one line: keep them weak.",
       "ar": "اتنين had to في سطر: خليهم ضعاف."
      },
      "start": 14.72,
      "end": 19.48
     },
     {
      "id": "l05",
      "who": "Hala",
      "text": "That's too bad. But listen, I have news too. I passed my driving test.",
      "ar": "ده وحش. بس اسمع، أنا عندي خبر كمان. نجحت في اختبار السواقة.",
      "tip": {
       "en": "The voice rises on passed: good news.",
       "ar": "الصوت بيرتفع على passed: خبر حلو."
      },
      "start": 19.83,
      "end": 27.67
     },
     {
      "id": "l06",
      "who": "Sherif",
      "text": "You did? That's great. Congratulations!",
      "ar": "بجد؟ ده عظيم. مبروك!",
      "tip": {
       "en": "Congratulations is long: keep every syllable.",
       "ar": "Congratulations طويلة: طلع كل مقطع."
      },
      "start": 28.02,
      "end": 32.22
     },
     {
      "id": "l07",
      "who": "Hala",
      "text": "Thanks. I failed it twice before, so this time I practiced every day.",
      "ar": "شكراً. سقطت فيها مرتين قبل كده، فالمرة دي اتدربت كل يوم.",
      "tip": {
       "en": "failed and practiced both end in /t/.",
       "ar": "failed و practiced الاتنين بينتهوا بـ /t/."
      },
      "start": 32.57,
      "end": 38.09
     },
     {
      "id": "l08",
      "who": "Sherif",
      "text": "Good for you. Did you drive here today?",
      "ar": "برافو عليكي. سوّقتي لحد هنا النهاردة؟",
      "tip": {
       "en": "Did you joins: /dɪdʒə/.",
       "ar": "Did you بتتصل: /dɪdʒə/."
      },
      "start": 38.44,
      "end": 41.32
     },
     {
      "id": "l09",
      "who": "Hala",
      "text": "No, I didn't. I don't have a car yet. But I drove my father's car on Sunday.",
      "ar": "لأ. لسه ما عنديش عربية. بس سوّقت عربية بابا يوم الحد.",
      "tip": {
       "en": "drove is irregular; didn't takes the plain verb.",
       "ar": "drove شاذة، و didn't بياخد الفعل الأساسي."
      },
      "start": 41.67,
      "end": 46.63
     },
     {
      "id": "l10",
      "who": "Sherif",
      "text": "Nice. So next week you can drive me to work.",
      "ar": "حلو. يعني الأسبوع الجاي تقدر تسوقني للشغل.",
      "tip": {
       "en": "A joke at the end: the voice stays light and rises.",
       "ar": "نكتة في الآخر: الصوت يفضل خفيف ويرتفع."
      },
      "start": 46.98,
      "end": 50.46
     }
    ]
   }
  ]
 },
 "qs": [
  {
   "id": "n1",
   "track": "news",
   "q": {
    "en": "Which two conversations are good news?",
    "ar": "أنهي محادثتين أخبارهم حلوة؟"
   },
   "o": [
    "The job and the birthday",
    "The cold and the driver's test",
    "The birthday and the cold",
    "The job and the driver's test"
   ],
   "a": 0,
   "why": {
    "en": "Getting a job and a birthday lunch are good news; the cold and failing the test are bad news.",
    "ar": "خد الشغل وعيد الميلاد أخبار حلوة، والزكام والرسوب في الاختبار أخبار وحشة."
   }
  },
  {
   "id": "n2",
   "track": "news",
   "q": {
    "en": "What is the news in the first conversation?",
    "ar": "إيه الخبر في المحادثة الأولى؟"
   },
   "o": [
    "Someone had a cold all week",
    "Someone got a new job",
    "Someone failed a test"
   ],
   "a": 0,
   "why": {
    "en": "The speaker says: I had a cold all week.",
    "ar": "المتحدث بيقول: كنت مزكوم الأسبوع كله."
   }
  },
  {
   "id": "n3",
   "track": "news",
   "q": {
    "en": "What is the news in the second conversation?",
    "ar": "إيه الخبر في المحادثة التانية؟"
   },
   "o": [
    "Someone got a job at a hospital",
    "Someone had a birthday",
    "Someone failed a test"
   ],
   "a": 0,
   "why": {
    "en": "The interview at the hospital went well: I got the job.",
    "ar": "المقابلة في المستشفى كانت كويسة: خدت الشغل."
   }
  },
  {
   "id": "n4",
   "track": "news",
   "q": {
    "en": "What is the news in the third conversation?",
    "ar": "إيه الخبر في المحادثة التالتة؟"
   },
   "o": [
    "Someone had a birthday lunch with friends",
    "Someone got a job",
    "Someone had a cold"
   ],
   "a": 0,
   "why": {
    "en": "It was a birthday, and the speaker went out for lunch with some friends.",
    "ar": "كان عيد ميلاد، والمتحدث خرج غدا مع صحابه."
   }
  },
  {
   "id": "n5",
   "track": "news",
   "q": {
    "en": "What is the news in the fourth conversation?",
    "ar": "إيه الخبر في المحادثة الرابعة؟"
   },
   "o": [
    "Someone failed the driver's test",
    "Someone passed the driver's test",
    "Someone started a new job"
   ],
   "a": 0,
   "why": {
    "en": "The speaker says: I failed, and can take it again next month.",
    "ar": "المتحدث بيقول: رسبت، وتقدر يعيدها الشهر الجاي."
   }
  },
  {
   "id": "q1",
   "q": "When did Hala and Sherif last meet?",
   "o": [
    "A week ago",
    "Yesterday",
    "A month ago"
   ],
   "a": 0,
   "why": {
    "en": "Hala says: I didn't see you last week.",
    "ar": "هالة بتقول: I didn't see you last week."
   },
   "track": "hala"
  },
  {
   "id": "q2",
   "q": "What did Sherif have to do at the weekend?",
   "o": [
    "Work",
    "Travel",
    "Study"
   ],
   "a": 0,
   "why": {
    "en": "He says: I had to work all weekend.",
    "ar": "بيقول: I had to work all weekend."
   },
   "track": "hala"
  },
  {
   "id": "q3",
   "q": "What did Sherif miss?",
   "o": [
    "His sister's wedding",
    "A football match",
    "A meeting"
   ],
   "a": 0,
   "why": {
    "en": "So I missed my sister's wedding.",
    "ar": "فاتتني فرح أختي."
   },
   "track": "hala"
  },
  {
   "id": "q4",
   "q": "Why did Sherif stay with his boss?",
   "o": [
    "His boss had to finish a project",
    "His boss was ill",
    "They had a meeting"
   ],
   "a": 0,
   "why": {
    "en": "My boss had to finish a project, and I had to stay with him.",
    "ar": "مديري كان لازم يخلص مشروع، وأنا كان لازم أستنى معاه."
   },
   "track": "hala"
  },
  {
   "id": "q5",
   "q": "What is Hala's news?",
   "o": [
    "She passed her driving test",
    "She got a new job",
    "She bought a car"
   ],
   "a": 0,
   "why": {
    "en": "I passed my driving test, she says.",
    "ar": "بتقول: I passed my driving test."
   },
   "track": "hala"
  },
  {
   "id": "q6",
   "q": "How many times did Hala fail before?",
   "o": [
    "Twice",
    "Once",
    "Three times"
   ],
   "a": 0,
   "why": {
    "en": "I failed it twice before.",
    "ar": "سقطت فيها مرتين قبل كده."
   },
   "track": "hala"
  },
  {
   "id": "q7",
   "q": "Did Hala drive to the meeting today?",
   "o": [
    "No, she didn't",
    "Yes, she did",
    "She walked"
   ],
   "a": 0,
   "why": {
    "en": "No, I didn't. I don't have a car yet.",
    "ar": "لأ. لسه ما عنديش عربية."
   },
   "track": "hala"
  },
  {
   "id": "q8",
   "q": "Whose car did she drive on Sunday?",
   "o": [
    "Her father's",
    "Her sister's",
    "Sherif's"
   ],
   "a": 0,
   "why": {
    "en": "I drove my father's car on Sunday.",
    "ar": "سوّقت عربية بابا يوم الحد."
   },
   "track": "hala"
  },
  {
   "id": "q9",
   "q": "What does Sherif say after Hala's good news?",
   "o": [
    "That's great. Congratulations!",
    "I'm sorry to hear that.",
    "That's too bad."
   ],
   "a": 0,
   "why": {
    "en": "Good news takes congratulations.",
    "ar": "الخبر الحلو بياخد مبروك."
   },
   "track": "hala"
  },
  {
   "id": "q10",
   "q": "In \"I had to work\", how does \"had to\" sound?",
   "o": [
    "Like one weak word: /hætə/",
    "Like two strong words",
    "Like \"had two\""
   ],
   "a": 0,
   "why": {
    "en": "The to is weak, so had to sounds like hatto.",
    "ar": "الـ to ضعيفة، فـ had to بتتقال زي hatto."
   },
   "track": "hala"
  }
 ]
};
window.READING = {
 pass: 0.6,
 title: { en: 'Three weeks, three stories', ar: 'تلات أسابيع، تلات حكايات' },
 text: [
 'Laura had a hard week. On Monday her boss said she had to write a big report, and she had to finish it on Thursday. So she worked late on Monday, Tuesday and Wednesday night, and she finished it on time. Then her boss said she had to change some things, and she worked late again on Thursday and all day Friday. She did not have a minute to relax.',
 'The good news came at the end: her boss loved the report, and she is going to present it at an important meeting next week. Tyler had a better week. He finished a painting of his sister, his teacher loved it, and she put it in an art exhibit. Then she bought it for $1,000.',
 'Lewis had a bad week. He got a job at a department store two months ago, and last month he bought new clothes, a computer and an expensive phone, all with a credit card. Last Friday the store closed and everybody lost their jobs overnight. Now he cannot pay his credit card bill.'
 ],
 qs: [
 { id: 'r1', q: 'What did Laura\'s boss ask her to write?',
 o: ['A big report', 'A letter', 'A book'], a: 0,
 why: { en: 'She had to write a big report.', ar: 'كان لازم تكتب تقرير كبير.' } },
 { id: 'r2', q: 'When did she have to finish it?',
 o: ['On Thursday', 'On Monday', 'Next week'], a: 0,
 why: { en: 'She had to finish it on Thursday.', ar: 'كان لازم تخلصه الخميس.' } },
 { id: 'r3', q: 'How did the story end for Laura?',
 o: ['Her boss loved the report', 'She lost her job', 'She changed jobs'], a: 0,
 why: { en: 'The good news is that her boss loved the report.', ar: 'الخبر الحلو إن مديرها حب التقرير.' } },
 { id: 'r4', q: 'What did Tyler\'s teacher do with his painting?',
 o: ['She put it in an exhibit and bought it', 'She sold it to a museum', 'She kept it at school'], a: 0,
 why: { en: 'She wanted to put it in an art exhibit, and then she bought it.', ar: 'عايزة تحطها في معرض، وبعدين اشترتها.' } },
 { id: 'r5', q: 'How much did Tyler get for the painting?',
 o: ['$1,000', '$100', '$10,000'], a: 0,
 why: { en: 'For $1,000, he says.', ar: 'بيقول: for $1,000.' } },
 { id: 'r6', q: 'Why did Lewis lose his job?',
 o: ['The store closed', 'He was late every day', 'He changed cities'], a: 0,
 why: { en: 'Last Friday the store closed, and everybody lost their jobs overnight.', ar: 'الجمعة اللي فاتت المحل قفل، وكلهم خسروا شغلهم في ليلة.' } }
 ],
 personal: {
 q: { en: 'Write four sentences about a good week or a bad week you had. Say what happened and how you answered when someone asked about it.', ar: 'اكتب أربع جمل عن أسبوع حلو أو وحش عدى عليك. قول حصل إيه، ورديت إزاي لما حد سألك عنه.' },
 help: [
 { en: 'Start with: Last month I had …', ar: 'ابدأ بـ: Last month I had …' },
 { en: 'Use had to for what was necessary: I had to work late.', ar: 'استخدم had to للضروري: I had to work late.' },
 { en: 'Say what people answered: Congratulations. I\'m sorry to hear that.', ar: 'قول الناس ردوا إيه: Congratulations و I\'m sorry to hear that.' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about a week you remember, good or bad: what happened, what you had to do, and what people said when you told them.', ar: 'اكتب فقرة من تماني جمل عن أسبوع فاكره، حلو أو وحش: حصل إيه، وكان لازم تعمل إيه، والناس قالت إيه لما حكيتلهم.' },
 help: [
 { en: 'Use the past: worked, wrote, made, got, lost, went.', ar: 'استخدم الماضي: worked و wrote و made و got و lost و went.' },
 { en: 'Use had to + the verb for what was necessary.', ar: 'استخدم had to + الفعل للضروري.' },
 { en: 'Finish with what someone said: she said congratulations, or I am sorry to hear that.', ar: 'اختم باللي حد قاله: she said congratulations أو I am sorry to hear that.' }
 ],
 starters: ['Last month I had …', 'I had to …', 'Then my boss said …', 'In the end, …', 'My friend said …', 'It was a hard week…', 'Last week I …'],
 phrases: ['had to', 'last week', 'in the end', 'congratulations', 'sorry to hear'],
 model: 'Last month I had a very hard week. I had to write a big report for my boss, and I had to finish it on Thursday. So I worked late on Monday, Tuesday and Wednesday. On Thursday my boss said I had to change some things, and I worked all day Friday too. I didn\'t have a minute to relax. But the report was good, and my boss loved it. She said congratulations, and I am going to present it next week. My friend said I am sorry to hear that you worked so hard, and then he bought me dinner.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 tips: [
 { en: 'Answer with did and had to: I had to work, I didn\'t sleep.', ar: 'أجب بـ did و had to: I had to work و I didn\'t sleep.' },
 { en: 'Give the news first, then what happened.', ar: 'قول الخبر الأول، وبعدين اللي حصل.' },
 { en: 'If you stop, answer with the news response: I\'m sorry to hear that.', ar: 'لو وقفت، رد برد الخبر: I\'m sorry to hear that.' }
 ],
 qs: [
 { id: 's1', q: 'Did you have a busy week? What did you have to do?',
 qAr: 'كان عندك أسبوع مشغول؟ كان لازم تعمل إيه؟',
 use: ['Yes, I did. I had to …', 'No, I didn\'t.'],
 model: 'Yes, I did. I had to work late on Tuesday and Wednesday, and I had to finish a report for my manager.',
 modelAr: 'أيوه. كان لازم أتأخر التلات والأربع، وكان لازم أخلص تقرير لمديري.' },
 { id: 's2', q: 'Did you get a lot of emails this week?',
 qAr: 'وصلك إيميلات كتير الأسبوع ده؟',
 use: ['Yes, I did. I got …', 'No, I didn\'t.'],
 model: 'Yes, I did. I got about forty emails on Sunday and thirty on Monday. Most of them were from work.',
 modelAr: 'أيوه. وصلني حوالي أربعين إيميل الحد وتلاتين الاتنين. معظمهم من الشغل.' },
 { id: 's3', q: 'Did you go to any meetings or appointments this week?',
 qAr: 'حضرت اجتماعات أو مواعيد الأسبوع ده؟',
 use: ['Yes, I did. I had …', 'No, I didn\'t.'],
 model: 'Yes, I did. I had two appointments on Wednesday, one with my boss and one with a client.',
 modelAr: 'أيوه. كان عندي موعدين الأربع، واحد مع مديري وواحد مع عميل.' },
 { id: 's4', q: 'Tell me about a piece of good news you heard recently.',
 qAr: 'حكالي عن خبر حلو سمعته قريب.',
 use: ['My friend told me …', 'I said congratulations.'],
 model: 'My friend told me he got a new job in a bank. I said congratulations, and he said he starts next month.',
 modelAr: 'صاحبي قاللي إنه خد شغل جديد في بنك. قلتله مبروك، وقاللي بيبدأ الشهر الجاي.' },
 { id: 's5', q: 'Tell me about a piece of bad news, and how you answered.',
 qAr: 'حكالي عن خبر وحش، ورديت إزاي.',
 use: ['He told me …', 'I said I\'m sorry to hear that.'],
 model: 'A friend told me he failed his driving test. I said I\'m sorry to hear that, and I told him he can take it again next month.',
 modelAr: 'صاحب قاللي إنه سقط في اختبار السواقة. قلتله أنا آسف أسمع كده، وقولتله يقدر يخده تاني الشهر الجاي.' },
 { id: 's6', q: 'What did you have to do last week that you didn\'t want to do?',
 qAr: 'كان لازم تعمل إيه الأسبوع اللي فات وإنت ما كنتش عايزه؟',
 use: ['I had to …', 'I didn\'t want to, but …'],
 model: 'I had to clean the flat on Friday, and I didn\'t want to. But my family came on Saturday, so I had to do it.',
 modelAr: 'كان لازم أنضف الشقة الجمعة، وما كنتش عايز. بس عيلتي جت السبت، فكان لازم أعملها.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
/* Every line is a sentence from the recording, in the order it is spoken. */
window.SHADOW = {
 minTakes: 1,
 audio: 'l3s5-listen.mp3',
 lines: [
 {"id":"s01","slow":"l3s5-s01-slow.mp3","who":"Hala","text":"Sherif! I didn't see you last week. How did it go?","ar":"شريف! ما شفتكش الأسبوع اللي فات. الدنيا مشيت إزاي؟","tip":{"en":"How did it joins: /haʊdɪdɪt/.","ar":"How did it بتتصل: /haʊdɪdɪt/."},"start":0.35,"end":4.47},
 {"id":"s02","slow":"l3s5-s02-slow.mp3","who":"Sherif","text":"Not great, actually. I had to work all weekend, so I missed my sister's wedding.","ar":"مش حلو بصراحة. كان لازم أشتغل الويك إند كله، ففاتتني فرح أختي.","tip":{"en":"had to is weak: /hætə/. The voice falls: bad news.","ar":"had to ضعيفة: /hætə/. والصوت ينزل: خبر وحش."},"start":4.82,"end":11.3},
 {"id":"s03","slow":"l3s5-s03-slow.mp3","who":"Hala","text":"You did? I'm sorry to hear that.","ar":"بجد؟ أنا آسفة أسمع كده.","tip":{"en":"You did? rises; the answer falls.","ar":"You did? بترتفع، والرد بينزل."},"start":11.65,"end":14.37},
 {"id":"s04","slow":"l3s5-s04-slow.mp3","who":"Sherif","text":"Yeah. My boss had to finish a project, and I had to stay with him.","ar":"أيوه. مديري كان لازم يخلص مشروع، وأنا كان لازم أستنى معاه.","tip":{"en":"Two had to in one line: keep them weak.","ar":"اتنين had to في سطر: خليهم ضعاف."},"start":14.72,"end":19.48},
 {"id":"s05","slow":"l3s5-s05-slow.mp3","who":"Hala","text":"That's too bad. But listen, I have news too. I passed my driving test.","ar":"ده وحش. بس اسمع، أنا عندي خبر كمان. نجحت في اختبار السواقة.","tip":{"en":"The voice rises on passed: good news.","ar":"الصوت بيرتفع على passed: خبر حلو."},"start":19.83,"end":27.67},
 {"id":"s06","slow":"l3s5-s06-slow.mp3","who":"Sherif","text":"You did? That's great. Congratulations!","ar":"بجد؟ ده عظيم. مبروك!","tip":{"en":"Congratulations is long: keep every syllable.","ar":"Congratulations طويلة: طلع كل مقطع."},"start":28.02,"end":32.22},
 {"id":"s07","slow":"l3s5-s07-slow.mp3","who":"Hala","text":"Thanks. I failed it twice before, so this time I practiced every day.","ar":"شكراً. سقطت فيها مرتين قبل كده، فالمرة دي اتدربت كل يوم.","tip":{"en":"failed and practiced both end in /t/.","ar":"failed و practiced الاتنين بينتهوا بـ /t/."},"start":32.57,"end":38.09},
 {"id":"s08","slow":"l3s5-s08-slow.mp3","who":"Sherif","text":"Good for you. Did you drive here today?","ar":"برافو عليكي. سوّقتي لحد هنا النهاردة؟","tip":{"en":"Did you joins: /dɪdʒə/.","ar":"Did you بتتصل: /dɪdʒə/."},"start":38.44,"end":41.32},
 {"id":"s09","slow":"l3s5-s09-slow.mp3","who":"Hala","text":"No, I didn't. I don't have a car yet. But I drove my father's car on Sunday.","ar":"لأ. لسه ما عنديش عربية. بس سوّقت عربية بابا يوم الحد.","tip":{"en":"drove is irregular; didn't takes the plain verb.","ar":"drove شاذة، و didn't بياخد الفعل الأساسي."},"start":41.67,"end":46.63},
 {"id":"s10","slow":"l3s5-s10-slow.mp3","who":"Sherif","text":"Nice. So next week you can drive me to work.","ar":"حلو. يعني الأسبوع الجاي تقدر تسوقني للشغل.","tip":{"en":"A joke at the end: the voice stays light and rises.","ar":"نكتة في الآخر: الصوت يفضل خفيف ويرتفع."},"start":46.98,"end":50.46}
 ],
 src: { en: 'Lines from the recording you heard in the lecture, in the order they are spoken. The recording has no pause between the conversations, so the model for each line is the device voice; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في المحاضرة، بالترتيب. التسجيل مفيهوش وقفة بين المحادثات، فالموديل بصوت الجهاز؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 6 ---------- */
/* Session 6 of Level 3 finishes: a weekly planner in the past, responding to news, and a blog
 about a crazy day. Read from the Level 3 Session 6 session. */
window.PREP = {
 "next": 6,
 "vocab": [
  {
   "en": "Good for you!",
   "ar": "برافو عليك!",
   "pct": 100,
   "ex": "I bought a new TV today. Good for you!",
   "src": "session"
  },
  {
   "en": "Congratulations!",
   "ar": "مبروك!",
   "pct": 90,
   "ex": "My wife had a baby girl last night. Congratulations!",
   "src": "session"
  },
  {
   "en": "Good luck!",
   "ar": "حظ سعيد!",
   "pct": 80,
   "ex": "I have a job interview today. Good luck!",
   "src": "session"
  },
  {
   "en": "Happy birthday!",
   "ar": "كل سنة وانت طيب!",
   "pct": 70,
   "ex": "I am 25 today! Happy birthday!",
   "src": "session"
  },
  {
   "en": "Thank goodness!",
   "ar": "الحمد لله!",
   "pct": 60,
   "ex": "I finally passed my English exam. Thank goodness!",
   "src": "session"
  },
  {
   "en": "I'm sorry to hear that.",
   "ar": "أنا آسف أسمع كده.",
   "pct": 50,
   "ex": "I didn't get the job I wanted. I'm sorry to hear that.",
   "src": "session"
  },
  {
   "en": "a planner",
   "ar": "مفكرة أسبوعية",
   "pct": 40,
   "ex": "Read Jenna's planner for the week.",
   "src": "session"
  },
  {
   "en": "an appointment",
   "ar": "موعد",
   "pct": 30,
   "ex": "She had a doctor's appointment at two.",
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
   "q": "Which word means \"برافو عليك!\"?",
   "o": [
    "Congratulations!",
    "Happy birthday!",
    "Good luck!",
    "Good for you!"
   ],
   "a": 3,
   "why": {
    "en": "Good for you! means برافو عليك!.",
    "ar": "Good for you! معناها برافو عليك!."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"مبروك!\"?",
   "o": [
    "Good luck!",
    "Congratulations!",
    "Good for you!",
    "Happy birthday!"
   ],
   "a": 1,
   "why": {
    "en": "Congratulations! means مبروك!.",
    "ar": "Congratulations! معناها مبروك!."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"حظ سعيد!\"?",
   "o": [
    "Happy birthday!",
    "Good luck!",
    "Good for you!",
    "Congratulations!"
   ],
   "a": 1,
   "why": {
    "en": "Good luck! means حظ سعيد!.",
    "ar": "Good luck! معناها حظ سعيد!."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"كل سنة وانت طيب!\"?",
   "o": [
    "Good luck!",
    "Congratulations!",
    "Happy birthday!",
    "Good for you!"
   ],
   "a": 2,
   "why": {
    "en": "Happy birthday! means كل سنة وانت طيب!.",
    "ar": "Happy birthday! معناها كل سنة وانت طيب!."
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
   "who": "Fady",
   "text": "Congratulations! I heard about the job.",
   "ar": "مبروك! سمعت عن الشغل.",
   "audio": "prep-l3s5-s01.mp3"
  },
  {
   "who": "Rania",
   "text": "Thank goodness! I have an appointment at four.",
   "ar": "الحمد لله! عندي ميعاد الساعة أربعة.",
   "audio": "prep-l3s5-s02.mp3"
  },
  {
   "who": "Fady",
   "text": "Good luck with the dentist.",
   "ar": "بالتوفيق مع الدكتور.",
   "audio": "prep-l3s5-s03.mp3"
  },
  {
   "who": "Rania",
   "text": "I'm sorry to hear that you waited an hour.",
   "ar": "آسفة إنك استنيت ساعة.",
   "audio": "prep-l3s5-s04.mp3"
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
   "en": "2 people speak: Fady and Rania.",
   "ar": "2 أشخاص بيتكلموا: Fady و Rania."
  }
 },
 "marks": [
  "Good for you",
  "Congratulations",
  "Good luck",
  "Happy birthday",
  "Thank goodness",
  "Sorry to hear that",
  "planner",
  "appointment"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Fady",
    "Rania",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Fady speaks first.",
    "ar": "Fady هو أول من يتكلم."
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
    "en": "Two people speak: Fady and Rania.",
    "ar": "شخصان يتكلمان: Fady وRania."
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
  "file": "l3s5-prep-v2.mp4",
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
   "en": "L3S4",
   "ar": "جلسات قريبة"
  },
  "items": [
   {
    "id": "l3s5-r1",
    "q": "___ she study for the exam yesterday?",
    "o": [
     "Did",
     "Does",
     "Was",
     "Is"
    ],
    "a": 0,
    "why": {
     "en": "Study is a main verb, so the past question starts with Did.",
     "ar": "study فعل أساسي، فالسؤال في الماضي يبدأ بـ Did."
    }
   },
   {
    "id": "l3s5-r2",
    "q": "We ___ the house last Saturday.",
    "o": [
     "cleaned",
     "clean",
     "cleaning",
     "cleans"
    ],
    "a": 0,
    "why": {
     "en": "Last Saturday is past, so the verb takes -ed: cleaned.",
     "ar": "last Saturday ماضي، فالفعل بياخد -ed: cleaned."
    }
   },
   {
    "id": "l3s5-r3",
    "q": "He ___ practise the flute. He was at work.",
    "o": [
     "didn't",
     "doesn't",
     "don't",
     "wasn't"
    ],
    "a": 0,
    "why": {
     "en": "The negative of a past main verb is didn't, and practise stays practise.",
     "ar": "النفي في الماضي بـ didn't، وpractise تفضل زي ما هي."
    }
   },
   {
    "id": "l3s5-r4",
    "q": "They ___ dinner for ten people last night.",
    "o": [
     "cooked",
     "cook",
     "cooking",
     "cooks"
    ],
    "a": 0,
    "why": {
     "en": "Last night is past, so the verb takes -ed: cooked.",
     "ar": "last night ماضي، فالفعل بياخد -ed: cooked."
    }
   }
  ]
 },
 "d3": {
  "from": {
   "en": "L3S3",
   "ar": "جلسات أقدم"
  },
  "items": [
   {
    "id": "l3s5-r5",
    "q": "A sandwich is a kind of ___.",
    "o": [
     "snack",
     "drink",
     "soup",
     "dessert"
    ],
    "a": 0,
    "why": {
     "en": "A sandwich is food you eat between meals: a kind of snack.",
     "ar": "الساندويتش أكل بين الوجبات: a kind of snack."
    }
   },
   {
    "id": "l3s5-r6",
    "q": "The guitar is a kind of ___.",
    "o": [
     "instrument",
     "snack",
     "drink",
     "dessert"
    ],
    "a": 0,
    "why": {
     "en": "A guitar is something you play music on: an instrument.",
     "ar": "الجيتار آلة موسيقية: instrument."
    }
   },
   {
    "id": "l3s5-r7",
    "q": "This bread is kind of ___ a cake. It is sweet.",
    "o": [
     "like",
     "as",
     "of",
     "from"
    ],
    "a": 0,
    "why": {
     "en": "The fixed phrase is kind of like.",
     "ar": "التعبير الثابت هو kind of like."
    }
   },
   {
    "id": "l3s5-r8",
    "q": "Bread is a kind of ___.",
    "o": [
     "food",
     "drink",
     "dessert",
     "instrument"
    ],
    "a": 0,
    "why": {
     "en": "Bread is something you eat, so it is food.",
     "ar": "العيش أكل، فهو food."
    }
   }
  ]
 },
 "d6": {
  "from": {
   "en": "L3S2, L3S1",
   "ar": "جلسات أقدم"
  },
  "items": [
   {
    "id": "l3s5-r9",
    "q": "In Thailand most people speak ___.",
    "o": [
     "Thai",
     "Thailand",
     "a Thai",
     "Thais"
    ],
    "a": 0,
    "why": {
     "en": "The language is Thai; Thailand is the country.",
     "ar": "اللغة هي Thai، وThailand هي البلد."
    }
   },
   {
    "id": "l3s5-r10",
    "q": "Thai food is often ___.",
    "o": [
     "spicy",
     "spice",
     "a spice",
     "spicier"
    ],
    "a": 0,
    "why": {
     "en": "The adjective is spicy: the food is spicy.",
     "ar": "الصفة هي spicy: الأكل spicy."
    }
   },
   {
    "id": "l3s5-r11",
    "q": "___ take the ferry. It is faster.",
    "o": [
     "Let's",
     "Let",
     "Lets",
     "We let's"
    ],
    "a": 0,
    "why": {
     "en": "A suggestion with let us is Let's.",
     "ar": "الاقتراح بـ Let's."
    }
   },
   {
    "id": "l3s5-r12",
    "q": "It is raining. You ___ go sightseeing without an umbrella.",
    "o": [
     "can't",
     "can",
     "don't can",
     "not can"
    ],
    "a": 0,
    "why": {
     "en": "Without an umbrella you are not able: can't.",
     "ar": "من غير شمسية مش قادر: can't."
    }
   }
  ]
 }
}
};
