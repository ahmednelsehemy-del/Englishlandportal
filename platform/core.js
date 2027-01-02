/* English Land prototype: core (state, i18n, router, shared widgets) */
(function () {
  const EL = (window.EL = { views: {}, binders: [] });
  /* The list of parts belongs to the session file, which loads after this script. Reading it through
     this proxy means a part added by a session file is seen at once, instead of a copy taken at load. */
  EL.liveStages = () => new Proxy([], {
    get(t, k) { const a = window.STAGES || []; const v = a[k]; return typeof v === 'function' ? v.bind(a) : v; },
    has(t, k) { return k in (window.STAGES || []); },
    ownKeys() { return Object.keys(window.STAGES || []); },
    getOwnPropertyDescriptor(t, k) { const a = window.STAGES || []; return Object.getOwnPropertyDescriptor(a, k) || { configurable: true, enumerable: true, value: a[k] }; }
  });

  /* Progress belongs to the student who made it, not to the browser. The key carries the signed-in
     student id, so a second student on the same device starts from nothing instead of inheriting the
     first one's parts. The old key had no student in it: it cannot be attributed to anybody, so it is
     removed rather than guessed at. */
  const LEGACY_KEY = 'el-' + (window.SESSION_KEY || 'l2s1') + '-v1';
  const sid = () => {
    try {
      const a = window.API && API.auth && API.auth();
      const id = a && a.role === 'student' && a.student ? String(a.student.id || '').trim() : '';
      if (id) return id.replace(/[^A-Za-z0-9_-]/g, '');
    } catch (e) {}
    try { return String(sessionStorage.getItem('el-plat-tid') || '').replace(/[^A-Za-z0-9_-]/g, ''); } catch (e) { return ''; }
  };
  const KEY = () => 'el-' + (window.SESSION_KEY || 'l2s1') + (sid() ? '-' + sid() : '') + '-v1';
  try { if (sid()) localStorage.removeItem(LEGACY_KEY); } catch (e) {}

  /* ---------- state ---------- */
  const freshState = () => ({
    lang: 'en',
    demoShort: false,
    seeded: true,
    points: 0, streakN: 0, streakLast: null, seals: [],
    hist: [
      { label: 'Placement', score: 48, seed: true },
      { label: 'L1·S5', score: 61, seed: true },
      { label: 'L1·S6', score: 66, seed: true },
      { label: 'L1·S7', score: 64, seed: true },
      { label: 'L1 test', score: 72, seed: true }
    ],
    stages: {
      lecture: { seen: [], done: false, checks: {}, graded: false },
      grammar: { attempts: [], run: null, last: null, done: false },
      vocab: { attempts: [], run: null, last: null, done: false },
      listen: { pre: false, heard: false, unlock: false, ans: {}, done: false },
      reading: { attempts: [], run: null, last: null, personal: '', done: false },
      writing: { text: '', tries: 0, done: false, result: null },
      speaking: { answers: {}, submitted: false, done: false },
      shadowing: { takes: {}, done: false },
      home: { ans: {}, text: '', done: false },
      retrieval: { ans: {}, set: null, wrong: [], attempts: [], last: null, done: false },
      prep: { flipped: [], quiz: null, readAns: null, videoDone: false, vq: {}, done: false },
      story: { watched: [], ans: {}, done: false }
    },
    approvals: [],
    release: { 1: true, 2: false },
    awarded: {}
  });
  let S;
  try { S = JSON.parse(localStorage.getItem(KEY())); } catch (e) { S = null; }
  if (!S || !S.stages) S = freshState();
  /* a saved state made before a part existed has no key for it, and the router and the page both
     ask for that key: fill in every part the session declares, once, on load */
  if (S && S.stages) (window.STAGES || []).forEach((id) => { if (!S.stages[id]) S.stages[id] = { done: false }; });
  { const F = freshState(); /* keep older saved state working after new fields were added */
    if (!Array.isArray(S.seals)) S.seals = F.seals;
    if (typeof S.points !== 'number') S.points = 0;
    if (typeof S.streakN !== 'number') S.streakN = 0;
    if (typeof S.streakLast === 'undefined') S.streakLast = null; }
  EL.S = S;
  EL.fresh = freshState;
  EL.save = () => { try { localStorage.setItem(KEY(), JSON.stringify(EL.S)); } catch (e) {} };
  /* The listening questions open only once the conversation has played to its end. A student whose
     connection will not start the recording has one plain way through, and the fact that it was
     used is kept with the part so the teacher sees it. */
  EL.heardNow = (viaUnlock) => {
    const L = EL.S && EL.S.stages && EL.S.stages.listen;
    if (!L) return;
    if (L.heard && !(viaUnlock && !L.unlock)) return;
    L.heard = true;
    if (viaUnlock) L.unlock = true;
    EL.save(); try { EL.render(); } catch (e) {}
  };
  EL.reset = () => { EL.S = freshState(); EL.save(); EL.blobs.clear(); idbClear(); };

  /* ---------- i18n ---------- */
  const T = {
    en: {
      appName: 'English Land', level2: 'Level 2', session: 'Session', sessionOf: 'Session 1 of 7',
      path: 'Path', progress: 'Progress', learned: 'Learned', back: 'Back', close: 'Close', next: 'Next', prev: 'Previous', continue: 'Continue',
      yourPath: 'Your path to B2', youAreHere: 'You are here', sixMonthGoal: 'Six-month goal', courseGoal: 'Course goal', levelDone: 'Done',
      levelNow: 'Level 2 · A2', levelNowSub: 'Level 2 builds on A1. Session 1 is in progress.',
      sevenSessions: 'Level 2 sessions', exam: 'Level exam', examSub: 'Opens after five sessions', locked: 'Locked', open: 'Open', done: 'Completed', inProgress: 'In progress', available: 'Not yet started',
      opensAfter: 'Opens after Session {n}', startCont: 'Continue', stageOf: 'Part {n} of {t}',
      points: 'Points', streak: 'Day streak', seals: 'Seals', bandNow: 'You are here', band6: 'In six months', bandGoal: 'Course goal',
      scoreTrend: 'Score trend', scoreTrendSub: 'Your latest scores out of 100', passMark: 'Pass mark', sample: 'Earlier points are sample data for this prototype.',
      skills: 'Four skills', skillSub: 'From your work so far', speaking: 'Speaking', writing: 'Writing', reading: 'Reading', listening: 'Listening', sinceStart: 'since the start of the level',
      assessment: 'Level check', assessmentSub: 'A short test after five sessions. All four skills.', assessmentLocked: 'Opens after five sessions',
      learnedSoFar: 'What you have learned', learnedSub: 'In plain words. Grey lines are coming up.', coming: 'Coming up',
      toolsBtn: 'Prototype tools', tools: 'Prototype tools', toolsNote: 'These controls are for the design review only.',
      demoShort: 'Shorten the speaking minimum to 5 seconds', teacherView: 'Open the teacher view', resetAll: 'Reset all progress', ffTitle: 'Fast-forward', ffNote: 'Mark the earlier stages done, so you can see this one.', ffGo: 'Go',
      teacher: 'Teacher view', teacherSub: 'What the teacher sees for this student', student: 'Student', stageStatus: 'Stage status', submitted: 'Submitted work', requests: 'Approval requests', none: 'Nothing yet.', approve: 'Approve', sendBack: 'Ask to redo', approved: 'Approved by teacher', redo: 'Teacher asked for a redo', pending: 'Waiting for the teacher', score: 'Score', attempts: 'Attempts', best: 'Best', takes: 'takes',
      st_lecture: 'The lecture', st_home: 'Home study', st_grammar: 'Grammar', st_vocab: 'Vocabulary', st_listen: 'Listening', st_reading: 'Reading', st_writing: 'Writing', st_speaking: 'Speaking', st_shadowing: 'Shadowing', st_retrieval: 'Spaced retrieval', st_prep: 'Preparation for the next session',
      sd_lecture: 'The lecture, with questions on the reading and pictures.', sd_grammar: 'Questions on the grammar only, in varied contexts.', sd_vocab: 'Questions on the words and phrases only.', sd_listen: 'The audio, then its own questions.', sd_reading: 'A short text. Think, search, infer.', sd_writing: 'One short paragraph of your own sentences.', sd_speaking: 'Questions, at least twenty seconds each.', sd_shadowing: 'Listen, record, compare, try again.', sd_prep: 'Words, the video for next time, and questions on it.',
      lockedHint: 'Cannot start yet. Finish "{s}" first.', lockedToast: 'This stage is locked. Finish "{s}" first.', nextLocked: 'Session 2 stays locked until all nine parts are done.', nextOpen: 'Session 2 is open.',
      stagesDone: '{n} of 9 parts done',
      start: 'Start', retry: 'Try again', review: 'Review', submit: 'Submit', seeKey: 'See the key', finish: 'Finish', backToSession: 'Back to the session', saved: 'Saved',
      cardOf: 'Card {a} of {b}', mustAnswer: 'Answer every question to continue.',
      answerAll: 'Answer all the questions first', yourAnswer: 'Your answer', correctAnswer: 'Correct answer', why: 'Why', inArabic: 'العربية', inEnglish: 'English', showMistakes: 'Mistakes only', showAll: 'All', noMistakes: 'No mistakes. Well done.',
      passed: 'Passed', notYet: 'Not yet', gateShut: 'The next stage stays closed until you reach {p}%.', gateOpen: 'The next stage is open.', youScored: 'You scored', outOf: 'out of', attemptN: 'Attempt {n}',
      // practice
      pIntro: 'Practice', pIntroBody: 'Answer {n} questions. Each one is a new situation. The key comes after you submit.', pBank: 'Every attempt draws a new set from a bank of {b} questions.',
      question: 'Question', typeAnswer: 'Type your answer', chooseOne: 'Choose one', submitAll: 'Submit answers', unanswered: 'No answer',
      // reading
      rIntro: 'Reading', rIntroBody: 'Read the text once, slowly. Every answer is in the text.', readText: 'Read the text', toQuestions: 'Go to the questions', rPersonal: 'About you', rPersonalHint: 'Write at least {n} words. Your teacher will read it.', words: 'words', rNeedWords: 'Write at least {n} words.', rTextBack: 'Show the text',
      // writing
      wIntro: 'Writing', wLimits: 'What this task needs:', wLimitsBody: '{s} sentences, at least {w} words, and at least {p} of the phrases below.', wLimSent: '{n} sentences', wLimWords: 'at least {n} words', wLimPhr: 'at least {n} of the phrases below', wAnd: ' and ', wCount: 'Sentences', wWords: 'Words', wPhrases: 'Lesson phrases used', wCheck: 'Check and submit', wIssues: 'Fix these first', wHelp: 'Ideas', wStarters: 'Starters you can use', wNeedSent: 'Write {n} sentences. You have {c}.', wNeedWords: 'Write at least {n} words. You have {c}.', wNeedPhr: 'Use {n} phrases from the lesson. You used {c}.', wCap: 'Start every sentence with a capital letter.', wDot: 'End every sentence with a full stop.', wI: 'Write I with a capital letter.', wSent: 'Your writing is with your teacher.', wAuto: 'Automatic check. Your teacher will also read it.', wPressContinue: 'Press Continue when you have read the check. That closes this part.', wYours: 'Your writing', wModel: 'A model answer', wModelWhy: 'What makes it work', wPlaceholder: 'Start writing here…',
      wWhy1: 'The first sentence introduces the topic.', wWhy2: 'The middle sentences give one fact each.', wWhy3: 'The last sentence finishes it.', wWhy4: 'Use the phrases from the lesson.',
      // speaking
      spIntro: 'Speaking', spIntroBody: '{n} questions. Speak for at least {s} seconds each. You can keep going, and you can record again.', spMin: 'Speak for at least {s} seconds. You can keep going.', spAtLeast: 'at least', spMinOk: 'Long enough. Keep going or stop when you like.', spTips: 'How to keep going', spRec: 'Record', spStop: 'Stop', spKeep: 'Keep this answer', spAgain: 'Record again', spShort: 'Too short. You need {s} seconds. Record again.', spLong: 'Long enough.', spSeconds: 'seconds', spAnswered: 'answered', spSubmit: 'Send to teacher', spSay: 'Try to say', spModel: 'A model answer', spYourRec: 'Your recording', spNeed: 'Answer all {n} questions to send them.', spSentTeacher: 'Your answers are with your teacher.', spMic: 'We could not use the microphone. Allow it for this page.', spRecording: 'Recording',
      // shadowing
      shIntro: 'Shadowing', shIntroBody: 'Listen to the line. Say it the same way. Record, then compare.', shLine: 'Line {a} of {b}', lsTrLocked: 'The transcript is locked until you have listened. Listen first, then read.', shModel: 'Model', shSlow: 'Broken up, slowly', shNatural: 'Connected, natural', shSlowNote: 'First the line broken into pieces, slowly. Then the same line the way people really say it, joined up. Listen to both, then say it yourself.', shYou: 'You', shRecord: 'Record a take', shTake: 'Take', shNoTake: 'No take yet', shBoth: 'Play model, then you', shTakes: '{a} of {b} takes', shTipTitle: 'Listen for',
      ask: 'Ask my teacher to approve', askNote: 'Can\'t record? Your teacher can approve this stage.', askSent: 'Request sent. Your teacher will decide.', approvedByT: 'Your teacher approved this stage.',
      // prep
      prIntro: 'Preparation for the next session', prVocab: 'Words to memorise', prVocabHint: 'Tap a word to see the meaning and an example. Open all {n}.', prQuiz: 'Quick check', prRead: 'Read the new conversation', prTapLine: 'Tap play on any line to hear it.', prVideo: 'Preparation video', prVideoStatus: 'Video in production', prVideoHint: 'Watch it here, on a phone or a computer. The questions below open when you have watched it, or from 80 per cent of it.', prCantWatch: 'I cannot watch it', prCantWatchNote: 'If the video will not play on your connection, press this once and the questions open. Your teacher sees that you used it.', prGateNote: 'The questions open when you have watched the video, or from 80 per cent of it. If it will not play, use the button.', prWatched: 'I watched it', stRead: 'I have read it', forTeacher: 'For the teacher', stWatched: 'Watched', stGateNote: 'The questions open when the story has played to the end, or from 80 per cent of it.', stCantPlay: 'I cannot play it', stCantPlayNote: 'If the recording will not play on your connection, press this once and the questions open. Your teacher sees that you used it.', stUnlockTag: 'opened without watching', prCovers: 'This video will cover', prMin: 'About {n} minute', prScale: 'Always to never', prError: 'Common mistake', prAllFlipped: 'Open all {n} words first.', prToFinish: 'Finish these first:', st_story: 'The story', sd_story: 'Watch the story, one part at a time.', storyQTitle: 'Questions on this part', storyQNote: 'Answer all of them to go on.', storyQDone: '{a} of {b} answered', storySoon: 'The story is on its way. Your teacher opens it here.', storyWatchFirst: 'Watch this part to the end first.', storyPart: 'Part {n} of {t}',
      // complete
      doneTitle: 'Session 1 is complete', doneBody: 'Seven stages done. You earned the Session 1 seal.', doneNext: 'Session 2 is now open.', toMap: 'Back to your map', toS2: 'Open Session 2',
      s2Title: 'Session 2', s2Body: 'This is where the Session 2 lecture would start. The prototype ends here.', s2Locked: 'Session 2 is locked. Finish all nine parts of Session 1 first.',
      // misc
      mic: 'Microphone', play: 'Play', pause: 'Pause', speed: 'Speed', transcript: 'Transcript', showTranscript: 'Show the transcript', hideTranscript: 'Hide the transcript', correct: 'Correct', wrong: 'Not quite', source: 'Source', ask1: 'Ask a partner', tell1: 'Tell the class', toHear: 'Listen first. Then answer.', checkNow: 'Check', listenChecks: 'Listening checks', finishStudy: 'Finish study', example: 'Example', tapEnlarge: 'Tap to flip', sayIt: 'Hear it', playAll: 'Play the conversation', wbBlank: 'blank', wbCheck: 'Check', wbShow: 'Show answers', wbAfterTry: 'Check first, then you can see the answers.', wbEmpty: 'still empty', wbWrong: 'to fix'
    },
    ar: {
      appName: 'إنجلش لاند', level2: 'المستوى 2', session: 'الجلسة', sessionOf: 'الجلسة 1 من 7',
      path: 'المسار', progress: 'التقدم', learned: 'ما تعلمته', back: 'رجوع', close: 'إغلاق', next: 'التالي', prev: 'السابق', continue: 'متابعة',
      yourPath: 'طريقك إلى B2', youAreHere: 'أنت هنا', sixMonthGoal: 'هدف ستة أشهر', courseGoal: 'هدف الدورة', levelDone: 'تم',
      levelNow: 'المستوى 2 · A2', levelNowSub: 'المستوى 2 يبني على A1. الجلسة 1 قيد التنفيذ.',
      sevenSessions: 'جلسات المستوى 2', exam: 'امتحان المستوى', examSub: 'يفتح بعد خمس جلسات', locked: 'مغلقة', open: 'مفتوحة', done: 'مكتملة', inProgress: 'قيد التنفيذ', available: 'لم تبدأ بعد',
      opensAfter: 'تفتح بعد الجلسة {n}', startCont: 'متابعة', stageOf: 'الجزء {n} من {t}',
      points: 'النقاط', streak: 'أيام متتالية', seals: 'الأختام', bandNow: 'أنت هنا', band6: 'بعد ستة أشهر', bandGoal: 'هدف الدورة',
      scoreTrend: 'اتجاه الدرجات', scoreTrendSub: 'أحدث درجاتك من 100', passMark: 'درجة النجاح', sample: 'النقاط السابقة بيانات تجريبية في هذا النموذج.',
      skills: 'المهارات الأربع', skillSub: 'من عملك حتى الآن', speaking: 'التحدث', writing: 'الكتابة', reading: 'القراءة', listening: 'الاستماع', sinceStart: 'منذ بداية المستوى',
      assessment: 'اختبار المستوى', assessmentSub: 'اختبار قصير بعد خمس جلسات للمهارات الأربع.', assessmentLocked: 'يفتح بعد خمس جلسات',
      learnedSoFar: 'ما تعلمته حتى الآن', learnedSub: 'بكلمات بسيطة. الأسطر الرمادية قادمة.', coming: 'قادم',
      toolsBtn: 'أدوات النموذج', tools: 'أدوات النموذج', toolsNote: 'هذه الأدوات لمراجعة التصميم فقط.',
      demoShort: 'تقصير الحد الأدنى للتحدث إلى 5 ثوانٍ', teacherView: 'افتح واجهة المعلم', resetAll: 'إعادة ضبط كل التقدم', ffTitle: 'تقديم سريع', ffNote: 'علّم المراحل السابقة كمنتهية لترى هذه المرحلة.', ffGo: 'اذهب',
      teacher: 'واجهة المعلم', teacherSub: 'ما يراه المعلم لهذا الطالب', student: 'الطالب', stageStatus: 'حالة المراحل', submitted: 'الأعمال المسلَّمة', requests: 'طلبات الموافقة', none: 'لا شيء بعد.', approve: 'موافقة', sendBack: 'طلب إعادة', approved: 'وافق المعلم', redo: 'طلب المعلم الإعادة', pending: 'بانتظار المعلم', score: 'الدرجة', attempts: 'المحاولات', best: 'الأفضل', takes: 'تسجيلات',
      st_lecture: 'المحاضرة', st_home: 'مذاكرة البيت', st_grammar: 'القواعد', st_vocab: 'المفردات', st_listen: 'الاستماع', st_reading: 'القراءة', st_writing: 'الكتابة', st_speaking: 'التحدث', st_shadowing: 'التقليد الصوتي', st_retrieval: 'الاسترجاع المتباعد', st_prep: 'التحضير للجلسة القادمة',
      sd_lecture: 'المحاضرة، ومعها أسئلة على النص والصور.', sd_grammar: 'أسئلة على القواعد فقط، في مواقف مختلفة.', sd_vocab: 'أسئلة على الكلمات والعبارات فقط.', sd_listen: 'التسجيل، ثم أسئلته الخاصة.', sd_reading: 'نص قصير. فكّر واستنتج.', sd_writing: 'فقرة قصيرة من جمل من عندك.', sd_speaking: 'ستة أسئلة، دقيقة لكل سؤال.', sd_shadowing: 'استمع وسجّل وقارن وأعد المحاولة.', sd_prep: 'كلمات وفيديو الجلسة القادمة وأسئلة عليه.',
      lockedHint: 'لا يمكن البدء بعد. أنهِ "{s}" أولاً.', lockedToast: 'هذه المرحلة مغلقة. أنهِ "{s}" أولاً.', nextLocked: 'تبقى الجلسة 2 مغلقة حتى تنتهي الأجزاء التسعة.', nextOpen: 'الجلسة 2 مفتوحة.',
      stagesDone: 'أُنجز {n} من 9 أجزاء',
      start: 'ابدأ', retry: 'حاول مرة أخرى', review: 'مراجعة', submit: 'إرسال', seeKey: 'اعرض الإجابات', finish: 'إنهاء', backToSession: 'العودة إلى الجلسة', saved: 'تم الحفظ',
      cardOf: 'البطاقة {a} من {b}', mustAnswer: 'أجب عن كل الأسئلة للمتابعة.',
      answerAll: 'أجب عن كل الأسئلة أولاً', yourAnswer: 'إجابتك', correctAnswer: 'الإجابة الصحيحة', why: 'السبب', inArabic: 'العربية', inEnglish: 'English', showMistakes: 'الأخطاء فقط', showAll: 'الكل', noMistakes: 'لا أخطاء. أحسنت.',
      passed: 'ناجح', notYet: 'ليس بعد', gateShut: 'تبقى المرحلة التالية مغلقة حتى تصل إلى {p}%.', gateOpen: 'المرحلة التالية مفتوحة.', youScored: 'درجتك', outOf: 'من', attemptN: 'المحاولة {n}',
      pIntro: 'التدريب', pIntroBody: 'أجب عن {n} أسئلة، كل سؤال في موقف جديد. تظهر الإجابات بعد الإرسال.', pBank: 'كل محاولة تسحب مجموعة جديدة من بنك فيه {b} سؤالاً.',
      question: 'السؤال', typeAnswer: 'اكتب إجابتك', chooseOne: 'اختر واحدة', submitAll: 'إرسال الإجابات', unanswered: 'بلا إجابة',
      rIntro: 'القراءة', rIntroBody: 'اقرأ النص مرة واحدة ببطء. كل الإجابات موجودة في النص.', readText: 'اقرأ النص', toQuestions: 'اذهب إلى الأسئلة', rPersonal: 'عنك', rPersonalHint: 'اكتب {n} كلمة على الأقل. سيقرأها معلمك.', words: 'كلمة', rNeedWords: 'اكتب {n} كلمة على الأقل.', rTextBack: 'اعرض النص',
      wIntro: 'الكتابة', wLimits: 'المهمة دي محتاجة:', wLimitsBody: '{s} جمل، و{w} كلمة على الأقل، و{p} عبارات على الأقل من اللي تحت.', wLimSent: '{n} جمل', wLimWords: '{n} كلمة على الأقل', wLimPhr: '{n} عبارات على الأقل من اللي تحت', wAnd: ' و', wCount: 'الجمل', wWords: 'الكلمات', wPhrases: 'عبارات الدرس المستخدمة', wCheck: 'تحقق وأرسل', wIssues: 'أصلح هذه أولاً', wHelp: 'أفكار', wStarters: 'بدايات يمكنك استخدامها', wNeedSent: 'اكتب {n} جمل. لديك {c}.', wNeedWords: 'اكتب {n} كلمة على الأقل. لديك {c}.', wNeedPhr: 'استخدم {n} عبارات من الدرس. استخدمت {c}.', wCap: 'ابدأ كل جملة بحرف كبير.', wDot: 'أنهِ كل جملة بنقطة.', wI: 'اكتب I بحرف كبير.', wSent: 'كتابتك عند معلمك.', wAuto: 'تحقق تلقائي. سيقرأها معلمك أيضاً.', wPressContinue: 'اضغط "متابعة" بعد ما تقرأ التحقق. كده الجزء ده يخلص.', wYours: 'كتابتك', wModel: 'إجابة نموذجية', wModelWhy: 'ما الذي يجعلها جيدة', wPlaceholder: 'ابدأ الكتابة هنا…',
      wWhy1: 'الجملة الأولى تقدم الموضوع.', wWhy2: 'الجمل في النص تعطي كل واحدة معلومة واحدة.', wWhy3: 'الجملة الأخيرة تختم الموضوع.', wWhy4: 'استخدم عبارات الدرس.',
      spIntro: 'التحدث', spIntroBody: '{n} أسئلة. تحدّث {s} ثانية على الأقل عن كل سؤال. يمكنك أن تواصل، ويمكنك التسجيل مرة أخرى.', spMin: 'تحدّث {s} ثانية على الأقل. يمكنك أن تواصل.', spAtLeast: 'على الأقل', spMinOk: 'المدة كافية. واصل أو أوقف متى شئت.', spTips: 'كيف تواصل الكلام', spRec: 'سجّل', spStop: 'إيقاف', spKeep: 'احتفظ بهذه الإجابة', spAgain: 'سجّل مرة أخرى', spShort: 'قصيرة جداً. تحتاج إلى {s} ثانية. سجّل مرة أخرى.', spLong: 'المدة كافية.', spSeconds: 'ثانية', spAnswered: 'تمت الإجابة', spSubmit: 'أرسل إلى المعلم', spSay: 'حاول أن تقول', spModel: 'إجابة نموذجية', spYourRec: 'تسجيلك', spNeed: 'أجب عن كل الأسئلة ({n}) لإرسالها.', spSentTeacher: 'إجاباتك عند معلمك.', spMic: 'تعذّر استخدام الميكروفون. اسمح به لهذه الصفحة.', spRecording: 'جارٍ التسجيل',
      shIntro: 'التقليد الصوتي', shIntroBody: 'استمع إلى الجملة. قلها بنفس الطريقة. سجّل ثم قارن.', shLine: 'الجملة {a} من {b}', lsTrLocked: 'النص مقفول لحد ما تسمع. اسمع الأول، وبعدها اقرأ.', lsCantHear: 'مش سامع؟', lsCantHearNote: 'لو التسجيل مش راضي يشتغل عندك، اضغط هنا مرة واحدة والأسئلة هتتفتح. معلمك هيشوف إنك استعملتها.', lsGateNote: 'الأسئلة بتتفتح لما المحادثة تخلص للآخر.', lsUnlockedTag: 'اتفتحت من غير سماع', shModel: 'النموذج', shSlow: 'مقطّعة، ببطء', shNatural: 'موصولة، طبيعي', shSlowNote: 'الأول السطر مقطّع وبطء. وبعدها نفس السطر زي ما الناس بتقوله فعلاً، موصول. اسمع الاتنين، وبعدها قوله إنت.', shYou: 'أنت', shRecord: 'سجّل محاولة', shTake: 'المحاولة', shNoTake: 'لا توجد محاولة بعد', shBoth: 'شغّل النموذج ثم صوتك', shTakes: '{a} من {b} محاولات', shTipTitle: 'انتبه إلى',
      ask: 'اطلب موافقة معلمي', askNote: 'لا تستطيع التسجيل؟ يمكن لمعلمك الموافقة على هذه المرحلة.', askSent: 'تم إرسال الطلب. سيقرر معلمك.', approvedByT: 'وافق معلمك على هذه المرحلة.',
      prIntro: 'التحضير للجلسة القادمة', prVocab: 'كلمات للحفظ', prVocabHint: 'اضغط على الكلمة لترى المعنى ومثالاً. افتح الكلمات كلها ({n}).', prQuiz: 'اختبار سريع', prRead: 'اقرأ المحادثة الجديدة', prTapLine: 'اضغط على علامة التشغيل في أي سطر لتسمعه.', prVideo: 'فيديو التحضير', prVideoStatus: 'الفيديو قيد الإنتاج', prVideoHint: 'شاهده هنا، على الموبايل أو الكمبيوتر. الأسئلة اللي تحت بتتفتح لما تتفرج عليه، أو من 80 بالمية منه.', prCantWatch: 'مش قادر أشغّل الفيديو', prCantWatchNote: 'لو الفيديو مش بيشتغل على النت عندك، اضغط هنا مرة واحدة والأسئلة هتفتح. معلمك هيشوف إنك استخدمتها.', prGateNote: 'الأسئلة بتفتح لما تتفرج على الفيديو، أو من 80 بالمية منه. ولو مش بيشتغل، استخدم الزرار.', prWatched: 'شاهدته', stRead: 'قرأتها', forTeacher: 'للمعلم', stWatched: 'اتشاهدت', stGateNote: 'الأسئلة بتفتح لما القصة تتشغل لآخرها، أو من 80 بالمية منها.', stCantPlay: 'مش قادر أشغلها', stCantPlayNote: 'لو التسجيل مش راضي يشتغل عندك، اضغط هنا مرة واحدة والأسئلة هتتفتح. معلمك هيشوف إنك استعملتها.', stUnlockTag: 'اتفتحت من غير مشاهدة', prCovers: 'سيشرح هذا الفيديو', prMin: 'حوالي {n} دقيقة', prScale: 'من always إلى never', prError: 'خطأ شائع', prAllFlipped: 'افتح كل الكلمات ({n}) أولاً.', prToFinish: 'أكمل هذه أولاً:', st_story: 'القصة', sd_story: 'شاهد القصة، جزء جزء.', storyQTitle: 'أسئلة على الجزء ده', storyQNote: 'جاوب على الأسئلة كلها لتكمل.', storyQDone: '{a} من {b}', storySoon: 'القصة جاية. معلمك هيفتحها هنا.', storyWatchFirst: 'شاهد الجزء ده للآخر الأول.', storyPart: 'الجزء {n} من {t}',
      doneTitle: 'اكتملت الجلسة 1', doneBody: 'انتهت الأجزاء التسعة. حصلت على ختم الجلسة 1.', doneNext: 'الجلسة 2 مفتوحة الآن.', toMap: 'العودة إلى خريطتك', toS2: 'افتح الجلسة 2',
      s2Title: 'الجلسة 2', s2Body: 'هنا تبدأ محاضرة الجلسة 2. ينتهي النموذج عند هذه النقطة.', s2Locked: 'الجلسة 2 مغلقة. أنهِ الأجزاء التسعة من الجلسة 1 أولاً.',
      mic: 'الميكروفون', play: 'تشغيل', pause: 'إيقاف مؤقت', speed: 'السرعة', transcript: 'النص المكتوب', showTranscript: 'اعرض النص المكتوب', hideTranscript: 'أخفِ النص المكتوب', correct: 'صحيح', wrong: 'ليس تماماً', source: 'المصدر', ask1: 'اسأل زميلاً', tell1: 'أخبر الصف', toHear: 'استمع أولاً ثم أجب.', checkNow: 'تحقق', listenChecks: 'أسئلة الاستماع', finishStudy: 'إنهاء الدراسة', example: 'مثال', tapEnlarge: 'اضغط للقلب', sayIt: 'اسمعها', playAll: 'شغّل المحادثة', wbBlank: 'فراغ', wbCheck: 'تحقق', wbShow: 'اعرض الإجابات', wbAfterTry: 'جرّب الأول، وبعدها تشوف الإجابات.', wbEmpty: 'فاضية', wbWrong: 'غلط'
    }
  };
  EL.T = T;
  const t = (k, vars) => {
    let s = (T[EL.S.lang] && T[EL.S.lang][k]) || T.en[k] || k;
    if (vars) for (const v in vars) s = s.replace(new RegExp('\\{' + v + '\\}', 'g'), vars[v]);
    return s;
  };
  /* EL.enOnly: the lecture is English only (Arabic scaffolding tapers off by Level 5) */
  /* the Arabic toggle stops at the shell: content is English everywhere, chrome follows the toggle */
  EL.enContent = true;
  const L = (x) => (x == null ? '' : typeof x === 'string' ? x : ((EL.enContent || EL.enOnly) ? x.en : x[EL.S.lang]) || x.en || '');
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const en = (s, cls) => `<span class="en ${cls || ''}" dir="ltr" lang="en">${s}</span>`;
  Object.assign(EL, { t, L, esc, en });

  /* ---------- icons ---------- */
  const P = {
    book: '<path d="M3.5 5.5A1.5 1.5 0 0 1 5 4h6v15H5a1.5 1.5 0 0 0-1.5 1.5z"/><path d="M20.5 5.5A1.5 1.5 0 0 0 19 4h-6v15h6a1.5 1.5 0 0 1 1.5 1.5z"/>',
    list: '<path d="M10 6.5h10M10 12h10M10 17.5h10"/><path d="M4 6.5l1.2 1.2L7.4 5.3M4 12l1.2 1.2 2.2-2.4M4 17.5l1.2 1.2 2.2-2.4"/>',
    read: '<path d="M6 3.5h8.5L19 8v12.5H6z"/><path d="M14 3.5V8h5M9 12h7M9 15.5h7"/>',
    pen: '<path d="M4 20l1-4.2L16.3 4.5a2.1 2.1 0 0 1 3 3L8 18.8z"/><path d="M14.5 6.3l3 3"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
    wave: '<path d="M3 12h1.5M7 8v8M11 4.5v15M15 8v8M19 10.5v3M21 12h-.5"/>',
    fwd: '<path d="M4.5 12h14M13 6l6 6-6 6"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    x: '<path d="M6 6l12 12M18 6L6 18"/>',
    play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="7" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.6" height="14" rx="1" fill="currentColor" stroke="none"/>',
    left: '<path d="M15 5l-7 7 7 7"/>',
    right: '<path d="M9 5l7 7-7 7"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.3 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.3-3.5-8.5s1-6 3.5-8.5z"/>',
    retry: '<path d="M20 11a8 8 0 1 0-2.3 6"/><path d="M20 4.5V11h-6.5"/>',
    flag: '<path d="M6 21V4M6 5h11l-2.5 4L17 13H6"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    chart: '<path d="M4 19.5h16M6.5 16l4-5 3 3 5-7"/>',
    spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    seal: '<circle cx="12" cy="10" r="6"/><path d="M8.5 15.5L7 21l5-2.5L17 21l-1.5-5.5M9.5 10l1.8 1.8L15 8"/>',
    gear: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2.5M12 18.5V21M3 12h2.5M18.5 12H21M5.6 5.6l1.8 1.8M16.6 16.6l1.8 1.8M18.4 5.6l-1.8 1.8M7.4 16.6l-1.8 1.8"/>',
    video: '<rect x="3.5" y="6" width="12" height="12" rx="2"/><path d="M15.5 10.5l5-2.5v8l-5-2.5z"/>',
    ear: '<path d="M7 9.5a5 5 0 0 1 10 0c0 3-3 3.5-3 6.5a2.5 2.5 0 0 1-5 0"/><path d="M10 9.5a2 2 0 0 1 4 0"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>'
  };
  const icon = (n, cls) => `<svg class="ic ${cls || ''}" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${P[n] || ''}</svg>`;
  EL.icon = icon;
  EL.stageIcon = { lecture: 'book', grammar: 'list', vocab: 'spark', listen: 'ear', reading: 'read', writing: 'pen', speaking: 'mic', shadowing: 'wave', prep: 'video', story: 'flag' };

  /* which session this engine instance is showing: the content file sets it, so links and the
     back button follow the session the student opened instead of always pointing at Session 1 */
  EL.SKEY = window.SESSION_N || 1;
  EL.SP = '#/session/' + EL.SKEY;

  /* ---------- gating ---------- */
  const STAGES = EL.liveStages();
  const stageDone = (id) => !!(EL.S.stages[id] && EL.S.stages[id].done) || approvalStatus(id) === 'approved' || !!(window.SHELL && SHELL.sheetDone && SHELL.sheetDone(id));
  const approvalStatus = (id) => { const a = (EL.S.approvals || []).filter((x) => x.stage === id).pop(); return a ? a.status : null; };
  EL.stageDone = stageDone; EL.approvalStatus = approvalStatus;
  EL.stageStatus = (id) => {
    if (stageDone(id)) return 'done';
    /* the test account previews in any order: it is never held back by the part before */
    if (window.SHELL && SHELL.freePass && SHELL.freePass()) return 'open';
    const i = STAGES.indexOf(id);
    for (let j = 0; j < i; j++) if (!stageDone(STAGES[j])) return 'locked';
    return 'open';
  };
  EL.released = (n) => !!(EL.S.release && EL.S.release[n]);
  EL.sessionState = (n) => {
    if (n === 1) {
      if (!EL.released(1)) return 'unreleased';
      if (EL.sessionDone()) return 'done';
      return EL.doneCount() || EL.S.stages.lecture.seen.length ? 'progress' : 'ready';
    }
    if (n === 2) {
      if (!EL.sessionDone()) return 'locked';
      return EL.released(2) ? 'ready' : 'unreleased';
    }
    return 'locked';
  };
  EL.currentStage = () => STAGES.find((s) => !stageDone(s)) || null;
  EL.doneCount = () => STAGES.filter(stageDone).length;
  EL.sessionDone = () => EL.doneCount() === STAGES.length;
  EL.award = (id, pts) => {
    if (EL.S.awarded[id]) return;
    EL.S.awarded[id] = true; EL.S.points += pts;
  };
  const dayStr = (t) => new Date(t).toLocaleDateString('en-CA');
  EL.touchDay = () => {
    const today = dayStr(Date.now()), yest = dayStr(Date.now() - 864e5);
    if (EL.S.streakLast === today) return;
    EL.S.streakN = EL.S.streakLast === yest ? (EL.S.streakN || 0) + 1 : 1;
    EL.S.streakLast = today;
  };
  EL.earn = (n) => { EL.S.points += n; EL.touchDay(); };
  /* Points: 20 for the lecture, 10 for each other part, so a full lecture is 100.
     Streak: a day counts when at least one part is completed that day.
     Seals: the lecture done, the level done (four sessions), a seven-day streak. */
  EL.SEALS = ['lecture', 'level', 'streak'];
  EL.sealsCheck = () => {
    const add = (id) => { EL.S.seals = EL.S.seals || []; if (!EL.S.seals.includes(id)) EL.S.seals.push(id); };
    if (EL.sessionDone()) add('lecture');
    if (EL.S.levelDone) add('level'); /* set only by whatever completes a level (the end-of-level exam), never by counting sessions */
    if ((EL.S.streakN || 0) >= 7) add('streak');
  };
  EL.complete = (id) => {
    const was = !!(EL.S.stages[id] && EL.S.stages[id].done);
    EL.S.stages[id].done = true;
    EL.award(id, id === 'lecture' ? 20 : 10); EL.touchDay(); EL.sealsCheck();
    EL.save();
    if (window.SHELL && window.SHELL.onStageDone) { try { window.SHELL.onStageDone(id); } catch (e) {} }
    if (!was) EL.victory(); /* once, at the moment a card is finished: never on load, never again on reopening */
  };
  EL.pushScore = (label, pct) => { EL.S.hist.push({ label, score: Math.round(pct) }); };

  /* the victory sting: two seconds, once, when a card is finished. Created on the tap, so it is never
     loaded or played before a finish, and never loops */
  const VIC = {};
  EL.victory = () => {
    try {
      if (!VIC.a) { VIC.a = new Audio('au-victory.mp3'); VIC.a.preload = 'auto'; VIC.a.volume = 0.9; VIC.a.loop = false; }
      VIC.a.currentTime = 0;
      const p = VIC.a.play(); if (p && p.catch) p.catch(() => {});
    } catch (e) {}
  };

  /* ---------- feedback sounds: one for a right answer, a different one for a wrong answer ---------- */
  const SFX = {};
  /* the two feedback ticks: one Audio element per sound, created on the first tap (so iOS lets it play),
     at full volume. The source files sit at -3 dBFS peak; if they ever drop back to a whisper, check the files first */
  /* ---------- the speaker ----------
     One voice for the whole platform, the device's own. Every tap cancels what is playing first, so a
     child drumming on a word hears one word, not a queue. It is started inside the tap itself, because
     iOS only allows speech that begins in a gesture, and it never throws: no voice simply means quiet. */
  const SPK = { voice: null, pool: [] };
  /* the English voices this device has, in a stable order, with one entry per distinct voice:
     a conversation needs two of them, so the pool is the thing that matters, not one favourite */
  const pickPool = () => {
    try {
      const vs = (window.speechSynthesis.getVoices() || []).filter((v) => /^en/i.test(v.lang));
      const seen = {}, out = [];
      vs.sort((a, b) => (/en-GB/i.test(a.lang) ? -1 : 0) - (/en-GB/i.test(b.lang) ? -1 : 0) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0));
      vs.forEach((v) => { const k = v.name + '|' + v.lang; if (!seen[k]) { seen[k] = 1; out.push(v); } });
      return out;
    } catch (e) { return []; }
  };
  const pickVoice = () => pickPool()[0] || null;
  if (window.speechSynthesis) {
    try {
      SPK.pool = pickPool(); SPK.voice = SPK.pool[0] || null;
      /* iOS fills the voice list a moment after load: keep the whole pool for later taps */
      window.speechSynthesis.addEventListener('voiceschanged', () => { SPK.pool = pickPool(); SPK.voice = SPK.pool[0] || null; });
    } catch (e) {}
  }
  /* Two people in a conversation must not sound like one person. Each speaker takes a different
     voice from the device's own list; when a device has only one English voice, the second speaker
     is pitched away from the first, which is the best that device can do. */
  /* The order a question's choices are shown in. Shuffled once and then kept, so the right answer is
     not always in the same place and the page never reshuffles under the student's finger. */
  EL.order = (key, n) => {
    const st = EL.S.orders || (EL.S.orders = {});
    const cur = st[key];
    if (!Array.isArray(cur) || cur.length !== n) { st[key] = EL.shuffle(Array.from({ length: n }, (_, i) => i)); EL.save(); }
    return st[key];
  };
  EL.speakerVoice = (idx) => {
    const pool = SPK.pool.length ? SPK.pool : pickPool();
    if (!pool.length) return null;
    if (pool.length === 1) return pool[0];
    const i = Math.max(0, Math.min(pool.length - 1, idx || 0));
    return pool[i % pool.length];
  };
  /* which speaker a line belongs to, in the order the speakers first appear in the conversation */
  EL.whoIndex = (who, lines) => {
    const seen = [];
    (lines || []).forEach((l) => { if (seen.indexOf(l.who) < 0) seen.push(l.who); });
    const i = seen.indexOf(who);
    return i < 0 ? 0 : i;
  };
  EL.speakerPitch = (idx) => {
    const pool = SPK.pool.length ? SPK.pool : pickPool();
    if (pool.length > 1) return 1;
    return (idx || 0) === 0 ? 1.12 : 0.82;
  };
  /* one sound at a time: any new sound, and any move to another card, stops whatever is playing.
     The device voice and the recordings are two different machines, so both are stopped together. */
  EL.stopAll = () => {
    try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
    EL.stopAudio();
    if (EL._dlgA) { try { EL._dlgA.pause(); } catch (e) {} }
  };
  EL.say = (text, btn, onEnd, opts) => {
    try {
      const syn = window.speechSynthesis, U = window.SpeechSynthesisUtterance;
      if (!syn || !U || !text) return;
      EL.stopAll();
      syn.cancel();
      const ut = new U(String(text));
      const who = (opts && opts.who) || 0;
      const v = EL.speakerVoice(who) || pickVoice();
      if (v) { ut.voice = v; }
      ut.lang = v ? v.lang : 'en-GB'; /* the language alone is enough for iOS to pick an English voice */
      ut.rate = 0.9; ut.pitch = (opts && opts.pitch) || EL.speakerPitch(who);
      if (btn && btn.classList) {
        ut.onstart = () => btn.classList.add('speaking');
        ut.onend = () => { btn.classList.remove('speaking'); if (onEnd) onEnd(); };
        ut.onerror = () => { btn.classList.remove('speaking'); if (onEnd) onEnd(); };
        btn.classList.add('speaking'); /* the pressed look starts with the tap, not with the sound */
        setTimeout(() => btn.classList.remove('speaking'), 4000);
      }
      if (!btn && onEnd) { ut.onend = onEnd; ut.onerror = onEnd; }
      syn.speak(ut);
    } catch (e) { if (onEnd) onEnd(); }
  };

  EL.sfx = (kind) => {
    try {
      const src = kind === 'correct' ? 'au-fb-correct.mp3' : 'au-fb-wrong.mp3';
      let a = SFX[src];
      if (!a) { a = SFX[src] = new Audio(src); a.preload = 'auto'; a.volume = 1; }
      a.currentTime = 0; const p = a.play(); if (p && p.catch) p.catch(() => {});
    } catch (e) {}
  };

  /* ---------- recordings (memory + IndexedDB) ---------- */
  EL.blobs = new Map();
  let db = null;
  const idb = () => new Promise((res) => {
    if (db) return res(db);
    try {
      const r = indexedDB.open('el-proto', 1);
      r.onupgradeneeded = () => r.result.createObjectStore('rec');
      r.onsuccess = () => { db = r.result; res(db); };
      r.onerror = () => res(null);
    } catch (e) { res(null); }
  });
  const idbPut = async (k, v) => { const d = await idb(); if (!d) return; try { d.transaction('rec', 'readwrite').objectStore('rec').put(v, k); } catch (e) {} };
  const idbClear = async () => { const d = await idb(); if (!d) return; try { d.transaction('rec', 'readwrite').objectStore('rec').clear(); } catch (e) {} };
  EL.loadBlobs = async () => {
    const d = await idb(); if (!d) return;
    await new Promise((res) => {
      try {
        const q = d.transaction('rec').objectStore('rec').openCursor();
        q.onsuccess = () => { const c = q.result; if (c) { EL.blobs.set(c.key, { url: URL.createObjectURL(c.value.blob), dur: c.value.dur, blob: c.value.blob }); c.continue(); } else res(); };
        q.onerror = () => res();
      } catch (e) { res(); }
    });
  };
  EL.putBlob = (key, blob, dur) => { EL.blobs.set(key, { url: URL.createObjectURL(blob), dur, blob }); idbPut(key, { blob, dur });
    /* the same take goes to the site's own storage, so the teacher can hear it without a link */
    try { if (window.SHELL && window.SHELL.uploadTake) window.SHELL.uploadTake(key, blob, dur); } catch (e) {} };

  /* recorder */
  const REC = { mr: null, stream: null, chunks: [], t0: 0, timer: null };
  EL.rec = {
    supported: () => !!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia && window.MediaRecorder),
    start: async (onTick) => {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const types = ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg'];
      const mt = types.find((x) => MediaRecorder.isTypeSupported(x));
      const mr = mt ? new MediaRecorder(stream, { mimeType: mt }) : new MediaRecorder(stream);
      REC.stream = stream; REC.mr = mr; REC.chunks = [];
      mr.ondataavailable = (e) => e.data && e.data.size && REC.chunks.push(e.data);
      mr.start(250);
      REC.t0 = performance.now();
      clearInterval(REC.timer);
      REC.timer = setInterval(() => onTick && onTick((performance.now() - REC.t0) / 1000), 200);
    },
    stop: () => new Promise((res) => {
      clearInterval(REC.timer);
      const mr = REC.mr; if (!mr) return res(null);
      const dur = (performance.now() - REC.t0) / 1000;
      mr.onstop = () => {
        REC.stream && REC.stream.getTracks().forEach((tr) => tr.stop());
        const blob = new Blob(REC.chunks, { type: mr.mimeType || 'audio/webm' });
        REC.mr = null; res({ blob, dur });
      };
      try { mr.stop(); } catch (e) { res(null); }
    }),
    active: () => !!REC.mr
  };

  /* ---------- audio player widget ---------- */
  const fmt = (s) => { s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
  EL.fmt = fmt;
  EL.player = (src, opts) => {
    opts = opts || {};
    return `<div class="player ${opts.compact ? 'compact' : ''}" data-src="${esc(src)}" dir="ltr">
      <button class="pl-btn" type="button" aria-label="${esc(t('play'))}">${icon('play')}</button>
      <div class="pl-mid"><input class="pl-range" type="range" min="0" max="1000" value="0" aria-label="${esc(opts.label || 'audio')}"><div class="pl-time"><span class="pl-cur">0:00</span><span class="pl-dur">${opts.dur ? fmt(opts.dur) : '0:00'}</span></div></div>
      ${opts.speed ? `<button class="pl-speed" type="button" aria-label="${esc(t('speed'))}">1×</button>` : ''}
    </div>`;
  };
  const audios = new Set();
  /* one ticker for every player on the page: the bar and the time follow the audio even when a
     timeupdate is late or a re-render has just swapped the controls, and a seek moves them at once */
  EL.syncPlayers = () => {
    let stale = false;
    audios.forEach((a) => {
      const u = a._ui;
      if (!u || !u.p || !u.p.isConnected) { if (u && !a.paused) stale = true; return; }
      const d = isFinite(a.duration) && a.duration > 0 ? a.duration : 0;
      if (d) { u.rg.value = Math.round((a.currentTime / d) * 1000); u.dur.textContent = fmt(d); }
      u.cur.textContent = fmt(a.currentTime || 0);
      if (!a.paused) { u.btn.innerHTML = icon('pause'); u.p.classList.add('on'); }
    });
    /* a re-render can replace the controls while the sound plays: the new ones are pointed at the
       recording again here, so the bar never sits still next to a playing voice */
    if (stale) { try { EL.bindPlayers(document); } catch (e) {} }
  };
  if (!EL._syncTimer) EL._syncTimer = setInterval(() => { try { EL.syncPlayers(); } catch (e) {} }, 250);
  EL.stopAudio = () => { audios.forEach((a) => { try { a.pause(); } catch (e) {} }); };
  /* one Audio object per source, held outside the view: a re-render re-points the controls at it
     and never remounts the recording, so answering a question does not stop the audio */
  const mkAudio = (src) => {
    const a = new Audio(src); a.preload = 'metadata'; a._ui = null;
    const known = (x) => (isFinite(x.duration) && x.duration > 0 ? x.duration : 0);
    a.addEventListener('loadedmetadata', () => { const u = a._ui; if (u && known(a)) u.dur.textContent = fmt(a.duration); });
    /* a recording whose file is missing must not sit there looking ready to play */
    a.addEventListener('error', () => {
      const u = a._ui; if (!u || !u.p) return;
      u.p.classList.add('pl-missing');
      const note = u.p.querySelector('.pl-note') || u.p.appendChild(document.createElement('span'));
      note.className = 'pl-note muted xs';
      note.textContent = (EL.S && EL.S.lang === 'ar') ? 'التسجيل مش موجود' : 'Recording missing';
      /* a file that will not load is not something the student can wait out: the questions open,
         and the part keeps the mark that it was opened without hearing it */
      if (u.p && u.p.closest && u.p.closest('[data-heard-watch]')) { try { EL.heardNow(true); } catch (e) {} }
    });
    a.addEventListener('timeupdate', () => { const u = a._ui; if (!u) return; const d = known(a); if (d) u.rg.value = (a.currentTime / d) * 1000; u.cur.textContent = fmt(a.currentTime);
      /* a recording that has reached its last two seconds has been heard. Waiting only for the
         ended event left the questions shut whenever the browser stopped the sound a moment
         early: a phone call, a locked screen, a stalled stream, or a tap on pause at the end. */
      const watched = !!(u.p && u.p.closest && u.p.closest('[data-heard-watch]'));
      const far = !!(d && (a.currentTime >= d * 0.8 || a.currentTime >= d - 2));
      if (watched && far) { try { EL.heardNow(); } catch (e) {} } });
    a.addEventListener('ended', () => { const u = a._ui; if (!u) return; u.btn.innerHTML = icon('play'); u.p.classList.remove('on'); u.rg.value = 0; u.p.dispatchEvent(new CustomEvent('plended', { bubbles: true })); });
    a.addEventListener('pause', () => { const u = a._ui; if (!u) return; u.btn.innerHTML = icon('play'); u.p.classList.remove('on'); });
    a.addEventListener('play', () => { try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {} audios.forEach((o) => { if (o !== a) o.pause(); }); if (EL._dlgA && EL._dlgA !== a) { try { EL._dlgA.pause(); } catch (e) {} } const u = a._ui; if (!u) return; u.btn.innerHTML = icon('pause'); u.p.classList.add('on'); u.p.dispatchEvent(new CustomEvent('plplay', { bubbles: true })); });
    return a;
  };
  EL.bindPlayers = (root) => {
    const store = EL.audioStore || (EL.audioStore = new Map());
    (root || document).querySelectorAll('.player').forEach((p) => {
      if (p._bound) return; p._bound = true;
      let src = p.dataset.src;
      if (src.startsWith('blob:') === false && src.startsWith('rec:')) { const b = EL.blobs.get(src.slice(4)); src = b ? b.url : ''; }
      let a = store.get(src);
      if (!a) { a = mkAudio(src); store.set(src, a); audios.add(a); }
      p._audio = a;
      /* the card that holds the conversation: its end is what opens the questions */
      if (p.closest && p.closest('[data-heard-watch]')) {
        p.addEventListener('plended', () => { try { EL.heardNow(); } catch (e) {} });
      }
      const btn = p.querySelector('.pl-btn'), rg = p.querySelector('.pl-range'), cur = p.querySelector('.pl-cur'), dur = p.querySelector('.pl-dur'), sp = p.querySelector('.pl-speed');
      a._ui = { btn: btn, rg: rg, cur: cur, dur: dur, sp: sp, p: p };
      const known = (x) => (isFinite(x.duration) && x.duration > 0 ? x.duration : 0);
      btn.onclick = () => { if (a.paused) { a._stopAt = null; a._armEnd = null; a.play().catch(() => {}); } else a.pause(); };
      const seek = () => { const d = known(a); if (!d) return; a._stopAt = null; a._armEnd = null; a.currentTime = (rg.value / 1000) * d; cur.textContent = fmt(a.currentTime); };
      rg.oninput = seek; rg.onchange = seek;
      if (sp) sp.onclick = () => { const r = a.playbackRate === 1 ? 0.75 : 1; a.playbackRate = r; sp.textContent = r === 1 ? '1×' : '0.75×'; };
      /* put the new controls in step with a recording that may already be running */
      if (!a.paused) { btn.innerHTML = icon('pause'); p.classList.add('on'); }
      cur.textContent = fmt(a.currentTime || 0);
      if (known(a)) { dur.textContent = fmt(a.duration); rg.value = (a.currentTime / a.duration) * 1000; }
    });
  };
  EL.uploadAudio = (file) => new Promise((res) => {
    const url = URL.createObjectURL(file), a = new Audio();
    a.preload = 'metadata';
    a.onloadedmetadata = () => { const d = isFinite(a.duration) ? a.duration : 0; res({ blob: file, dur: d }); };
    a.onerror = () => res({ blob: file, dur: 0 });
    a.src = url;
  });
  EL.playerEl = (root, sel) => root.querySelector(sel || '.player');
  /* A picture that will not load used to be deleted from the page, so a broken file looked like a
     lesson with no picture. It now says it is missing, in the student's own language. */
  EL.imgMissing = (img) => {
    try {
      const el = document.createElement('span');
      el.className = 'img-missing';
      el.textContent = (EL.S && EL.S.lang === 'ar') ? 'الصورة مش موجودة' : 'Picture missing';
      if (img && img.parentNode) img.parentNode.replaceChild(el, img);
    } catch (e) {}
  };

  /* a stage's own picture: one illustration at the top of the stage, drawn from the book.
     A session that has no picture simply does not set the key, so nothing renders. */
  /* the meaning of an English sentence, in Arabic, opened by the student when they need it.
     The English stays the line being learned; this sits under it as a reference. */
  EL.mean = (ar) => {
    if (!ar) return '';
    const s = String(ar).replace(/&/g, '&amp;').replace(/</g, '&lt;');
    return `<details class="mean"><summary>المعنى</summary><p dir="rtl" lang="ar">${s}</p></details>`;
  };
  EL.pic = (src, cls) => {
    if (!src) return '';
    const s = String(src).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    return `<figure class="stage-pic${cls ? ' ' + cls : ''}"><img src="${s}" alt="" loading="lazy" onerror="this.parentNode.style.display='none'"></figure>`;
  };

  /* The recorded conversation. One file holds all the lines, so a line is played by seeking to its
     own start and stopping at its own end. If the file is not there, the device voice takes over:
     the first failure marks it broken and every later tap reads the line out instead. */
  EL.dlgBroken = false;
  /* One line of the recording, whichever stage defines it: the listening transcript's lines first,
     then the shadowing lines, which are shorter and carry their own start and end in the same file.
     Returns the line and the dialogue it belongs to, or null when the line is not in a recording. */
  EL.dlgLine = (id) => {
    const D = window.LISTEN, dg = D && D.dlg;
    const l = dg && (dg.lines || []).find((x) => x.id === id);
    if (l) return { line: l, dg: dg };
    const Sh = window.SHADOW, s = Sh && (Sh.lines || []).find((x) => x.id === id);
    if (s) return { line: s, dg: { audio: Sh.audio, lines: Sh.lines } };
    return null;
  };
  EL.dlgAudioEl = (src) => {
    /* one recording, one element: the player on the card and the line taps share it, so the
       progress bar follows a line and a line tap never plays over the whole file */
    const store = EL.audioStore || (EL.audioStore = new Map());
    let a = store.get(src);
    if (a) { EL._dlgA = a; return a; }
    a = new Audio(src); a.preload = 'metadata'; a._stopAt = null;
    a.addEventListener('error', () => { EL.dlgBroken = true; try { EL.render(); } catch (e) {} });
    a.addEventListener('timeupdate', () => { if (a._stopAt != null && a.currentTime >= a._stopAt) { a.pause(); a._stopAt = null; } });
    a.addEventListener('play', () => { try { store.forEach((o) => { if (o !== a) o.pause(); }); } catch (e) {} try { EL.stopAudio(); } catch (e) {} });
    store.set(src, a);
    EL._dlgA = a;
    return a;
  };
  EL.dlgPlay = (from, dg, end, onFail) => {
    const a = EL.dlgAudioEl(dg.audio);
    /* every tap is a fresh attempt: one network hiccup costs one tap, not the recording, and a tap
       that does get the file playing brings the player back on screen */
    const wasBroken = !!EL.dlgBroken;
    EL.dlgBroken = false;
    if (wasBroken) a.addEventListener('play', function back() { a.removeEventListener('play', back); try { EL.render(); } catch (e) {} });
    EL.stopAll();
    /* the element may have been made by the player on the card, so the stop rule is attached here,
       once, where it is always the same element the taps play */
    if (!a._stopWired) {
      a._stopWired = true;
      a.addEventListener('timeupdate', () => {
        /* the stop point is armed only once the seek has landed on the line, so a position left
           over from the previous line can never pause the new one before it starts */
        if (a._armEnd != null && Math.abs(a.currentTime - a._armFrom) < 0.5) { a._stopAt = a._armEnd; a._armEnd = null; }
        if (a._stopAt != null && a.currentTime >= a._stopAt) { a.pause(); a._stopAt = null; }
      });
    }
    a._stopAt = null;
    a._armFrom = from || 0;
    a._armEnd = (end == null ? null : end);
    if (end != null) a.addEventListener('seeked', function armed() { a.removeEventListener('seeked', armed); if (a._armEnd != null) { a._stopAt = a._armEnd; a._armEnd = null; } }, { once: true });
    let fell = false;
    const fail = () => { if (fell) return; fell = true; EL.dlgBroken = true; if (onFail) { try { onFail(); } catch (e) {} } };
    a.addEventListener('error', fail, { once: true });
    try { a.currentTime = from || 0; } catch (e) {}
    const go = () => {
      let p = null;
      try { p = a.play(); } catch (e) { fail(); return; }
      if (p && p.catch) p.catch(() => fail());
    };
    if (a.readyState >= 1) go(); else a.addEventListener('loadedmetadata', function once() { a.removeEventListener('loadedmetadata', once); go(); });
  };

  /* ---------- toast ---------- */
  EL.toast = (msg) => {
    let el = document.getElementById('toast');
    if (!el) { el = document.createElement('div'); el.id = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
    el.textContent = msg; el.classList.add('show');
    clearTimeout(EL._tt); EL._tt = setTimeout(() => { el.classList.remove('show'); el.textContent = ''; }, 3200);
  };

  /* ---------- shared bits ---------- */
  EL.shuffle = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  EL.norm = (s) => String(s || '').toLowerCase().replace(/[’‘`]/g, "'").replace(/\s+/g, ' ').trim().replace(/[.!?]+$/, '');
  EL.pct = (n, d) => (d ? Math.round((n / d) * 100) : 0);
  EL.logo = () => `<img class="logo" src="img-logo.webp" alt="English Land" width="88" height="34">`;
  EL.langBtn = () => `<button class="chip-btn" type="button" data-act="lang" aria-label="Language">${icon('globe')}<span>${EL.S.lang === 'en' ? 'العربية' : 'English'}</span></button>`;
  EL.bar = (opts) => `<header class="topbar">
      ${opts.back ? `<a class="icon-btn" href="${opts.back}" aria-label="${esc(t('back'))}">${icon('left', 'flip')}</a>` : `<span class="brand">${EL.logo()}</span>`}
      <div class="tb-title">${opts.title || ''}</div>
      <div class="tb-end">${opts.end || ''}<button class="icon-btn" type="button" data-act="help" aria-label="help">${icon('help')}</button>${opts.noLang ? '' : EL.langBtn()}</div>
    </header>${opts.progress != null ? `<div class="prog" role="progressbar" aria-valuenow="${Math.round(opts.progress * 100)}" aria-valuemin="0" aria-valuemax="100"><i style="width:${Math.round(opts.progress * 100)}%"></i></div>` : ''}`;
  EL.stageName = (id) => t('st_' + id);
  /* the mascot always speaks Egyptian Arabic, so a stage name inside its sentence is always the Arabic one */
  EL.stageNameAr = (id) => (T.ar['st_' + id] || EL.stageName(id));

  /* ---------- router ---------- */
  const view = () => document.getElementById('view');
  EL.go = (h) => { if (location.hash === h) EL.render(); else location.hash = h; };
  EL.route = () => {
    const p = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    return p;
  };
  /* the recording keeps playing through a re-render: its state lives here, above the view */
  EL.captureAudio = () => Array.from(document.querySelectorAll('audio')).map((a) => ({ src: a.currentSrc || a.src, t: a.currentTime, playing: !a.paused && !a.ended }));
  EL.restoreAudio = (snap) => {
    if (!snap || !snap.length) return;
    document.querySelectorAll('audio').forEach((a) => {
      const s2 = snap.find((x) => x.src === (a.currentSrc || a.src));
      if (!s2) return;
      try { if (s2.t > 0) a.currentTime = s2.t; } catch (e) {}
      if (s2.playing) { const p = a.play(); if (p && p.catch) p.catch(() => {}); }
    });
  };
  /* the shell owns the page frame; the engine only fills it. paint() is the one place that puts HTML
     on screen, so a stage re-render keeps a recording playing and keeps the binder list working. */
  EL.paint = (html) => {
    const audioSnap = EL.captureAudio();
    const root = view();
    root.innerHTML = html;
    root.classList.remove('enter'); void root.offsetWidth; root.classList.add('enter');
    window.scrollTo(0, 0);
    EL.bindPlayers(root);
    EL.restoreAudio(audioSnap);
    EL.binders.forEach((b) => b(root, EL.route()));
  };
  /* one stage as HTML, for the shell to place in its own frame */
  EL.stageHtml = (st, sub) => (EL.views[st] ? EL.views[st](sub) : '');
  EL.render = () => {
    /* inside the platform the shell decides what is on screen, including which stage */
    if (window.SHELL && window.SHELL.render) { window.SHELL.render(); return; }
    /* leaving the view stops the recording; a re-render of the same view (answering a question,
       ticking an option) leaves it running, because the Audio object lives above the view */
    if (EL._vk !== location.hash) EL.stopAudio();
    EL._vk = location.hash;
    const p = EL.route();
    const root = view();
    document.documentElement.lang = EL.S.lang;
    document.documentElement.dir = EL.S.lang === 'ar' ? 'rtl' : 'ltr';
    let html;
    if (!p.length || p[0] === 'welcome') html = EL.views.welcome();
    else if (p[0] === 'login') html = EL.views.login();
    else if (p[0] === 'home') html = EL.views.home();
    else if (p[0] === 'map') html = EL.views.map(p[1]);
    else if (p[0] === 'teacher') html = EL.views.teacher();
    else if (p[0] === 'session') {
      const n = +p[1] || 1;
      if (n !== 1) html = EL.views.session2(n);
      else if (!EL.released(1)) html = EL.views.unreleased(1);
      else if (!p[2]) html = EL.views.session();
      else if (p[2] === 'complete') html = EL.sessionDone() ? EL.views.complete() : (EL.go(EL.SP + ''), '');
      else {
        const st = p[2];
        if (STAGES.indexOf(st) < 0) html = EL.views.session();
        else if (EL.stageStatus(st) === 'locked') {
          const before = STAGES[STAGES.findIndex((s) => !stageDone(s))];
          EL.toast(t('lockedToast', { s: EL.stageName(before) }));
          history.replaceState(null, '', EL.SP + ''); html = EL.views.session();
        } else html = EL.views[st](p[3]);
      }
    } else html = EL.views.map();
    const audioSnap = EL.captureAudio();
    root.innerHTML = html;
    root.classList.remove('enter'); void root.offsetWidth; root.classList.add('enter');
    window.scrollTo(0, 0);
    EL.bindPlayers(root);
    EL.restoreAudio(audioSnap);
    EL.binders.forEach((b) => b(root, p));
  };
  /* a new stage is a new chance for the recording: the broken mark lasts only as long as the view
     that hit it, so a student who moves on and comes back gets the player again */
  window.addEventListener('hashchange', () => { EL.dlgBroken = false; EL.stopAll(); EL.render(); });
  window.addEventListener('pagehide', () => EL.stopAll());
  /* a phone hides the page for a call, a screenshot or the app switcher: the lesson must not stop
     under the student, so only leaving the page itself stops the sound */
  document.addEventListener('visibilitychange', () => {});
  /* a recording from the dialogue player and a recording from a card player are two different
     elements, so each system tells the other to stop before it starts */
  EL.quiet = () => { EL.stopAudio(); if (EL._dlgA) { try { EL._dlgA.pause(); } catch (e) {} } };


  /* global actions */
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-act]');
    if (!a) return;
    const act = a.dataset.act;
    if (act === 'lang') { EL.S.lang = EL.S.lang === 'en' ? 'ar' : 'en'; EL.save(); if (window.SHELL && window.SHELL.setLang) window.SHELL.setLang(EL.S.lang); else EL.render(); }
    else if (act === 'tools') EL.openTools();
    else if (act === 'locked') EL.toast(a.dataset.msg);
  });
})();
