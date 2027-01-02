/* English Land platform: the shell.

   The shell owns the frames a student moves between: the welcome, the sign-in, the home screen that
   says what to do next, the sixteen-level path, one session page, and the teacher's screen. It does not
   know how a stage works. A stage is a row in STAGE_REGISTRY, and the stage itself is rendered by the
   stage engine (engine/), which is loaded only when a student opens a session that has content.

   Why it is split this way: a stage can be replaced without the shell moving, and a session's content
   is one file fetched when it is opened, so the phone downloads the lecture it is about to do and
   nothing else.
*/
(function () {
  const SH = (window.SHELL = {});
  const view = () => document.getElementById('view');

  /* ---------- the nine stages, in order, with the name the sheet uses for each ---------- */
  const STAGES = [
    { key: 'lecture', sheet: 'lecture', icon: 'book' },
    { key: 'grammar', sheet: 'grammar', icon: 'list' },
    { key: 'vocab', sheet: 'vocabulary', icon: 'spark' },
    { key: 'listen', sheet: 'listening', icon: 'ear' },
    { key: 'reading', sheet: 'reading', icon: 'read' },
    { key: 'writing', sheet: 'writing', icon: 'pen' },
    { key: 'speaking', sheet: 'speaking', icon: 'mic' },
    { key: 'shadowing', sheet: 'shadowing', icon: 'wave' },
    { key: 'retrieval', sheet: 'retrieval', icon: 'repeat' },
    { key: 'prep', sheet: 'prep', icon: 'video' },
    { key: 'story', sheet: 'story', icon: 'flag' }
  ];
  SH.STAGES = STAGES;
  const stageBy = (k) => STAGES.find((s) => s.key === k) || null;
  /* the parts a session actually has: the session's own content file says which ones exist, so a part
     that is held back (listening and shadowing until the audio exists) is not shown at all */
  const PARTS = () => (window.STAGES && window.STAGES.length ? STAGES.filter((s) => window.STAGES.indexOf(s.key) >= 0) : STAGES);
  SH.sheetStage = (k) => (stageBy(k) || {}).sheet || k;

  /* ---------- words ---------- */
  const T = {
    en: {
      appName: 'English Land', wlEyebrow: 'English Land Academy',
      wlH1: 'English, in the order your class actually runs.', wlLead: 'Sixteen levels, A1 to B2. A lecture opens after the live class, so nobody works ahead.',
      wlSignin: 'Sign in', savingNow: 'Saving…', notSaved: 'Not saved yet', queueTitle: 'Not saved yet.', queueShort: '{n} part(s) waiting to be sent — tap for detail.', queueNote: '{n} part(s) are finished here but have not reached your teacher yet. Keep this page open, or come back to it later, and they will go by themselves.', retrySave: 'Try again', queueSaved: 'Saved to your teacher.', susTitle: 'Your account is on hold', susBody: 'The office has paused your lessons until the payment is recorded. Nothing you finished is lost.', susWhat: 'Talk to the office at the academy, or ask your parent to call them. When it is settled, sign in again and your work is here.', wlFoot: 'Your teacher gives you your login.',
      lgH1: 'Sign in', lgSub: 'Use the ID and password your teacher gave you.', lgId: 'Your ID', lgPass: 'Password', lgGo: 'Sign in', lgErr: 'That ID and password did not match. Check them and try again.', lgNeed: 'Write your ID and password.',
      hbHi: 'Welcome back', hbNext: 'Next', hbGo: 'Continue', hbClass: 'Your class', hbCourse: 'Course', hbGroup: 'Group', hbSchedule: 'Class time', hbTeacher: 'Teacher', hbProgress: '{n} of {t} parts done', hbProgressN: '{n} parts done', hbPay: 'Payment', hbSync: 'Saved here, sending…', hbOffline: 'Saved here. It will send when you are back online.', hbAll: 'You finished this session.', hbPath: 'Your path', hbTeacher2: 'Teacher screen', hbNone: 'Nothing to open yet', hbNoneBody: 'Your level does not have a lecture on the platform yet. The lecture built so far is Level 2, Session 1.', hbPreview: 'Open Level 2, Session 1', hbPreviewOn: 'Preview: Level {l}, Session {n}. Your own level is not built yet.',
      pthTitle: 'Your path to B2', pthSub: 'Sixteen levels. Four in each band.', pthNow: 'You are here', lvl: 'Level', sess: 'Session',
      stOpen: 'Open', stLocked: 'Locked', stDone: 'Done', stDeck: 'Not built yet', stNone: 'No material yet', stWhy: 'Opens after the session before it', chipLocked: 'Level {l}, Session {n}. You are in Level {m}: this opens when you move up to Level {l}.',
      sesTitle: 'Session', sesBack: 'Path', sesNotOpen: 'Your teacher has not opened this lecture yet.', sesLocked: 'This session has no material on the platform yet.', sesStageLocked: 'Finish "{s}" first.', sesParts: '{n} of {t} parts done', sesOpening: 'Opening the session', sesSlow: 'It is taking longer than usual. If nothing happens, try again.',
      tTitle: 'Teacher', tStudents: 'Your students', tNote: 'Attendance and grades come from the sheet. Part-by-part progress arrives with the new script.',
      tRelease: 'Open a lecture', tReleaseNote: 'Pick a group and a lecture, then open it. Students in that group can work on it right away.',
      tRelOpen: 'Open for students', tRelClose: 'Close it', tRelIsOpen: 'open now', tRelIsClosed: 'closed now',
      tRelSending: 'Sending to the sheet…', tRelSaved: 'Saved to the sheet:', tRelFailed: 'The sheet did not accept it. Try again.',
      tRelNoPass: 'Sign in again so your password is at hand for the sheet.', tRelGroup: 'Group', tRelLecture: 'Lecture',
      tTrk: 'Progress for this group', tTrkLoad: 'Show progress', tTrkParts: '{n} of {t} parts', tTrkBest: 'best {n}', tTrkBestOf: 'best {n} of {m}',
      tTrkPartNames: { lecture: 'the lecture', grammar: 'grammar', vocab: 'vocabulary', listen: 'listening', reading: 'reading', writing: 'writing', speaking: 'speaking', shadowing: 'shadowing', retrieval: 'spaced retrieval', prep: 'preparation for the next session', story: 'the story' },
      tTrkMiss: 'not done: {s}', tTrkWOpen: 'Open the writing', tTrkWNone: 'The paragraph was not sent with this result.', tTrkFeedback: 'Your feedback', tTrkScore: '{n} of {m}',
      tGroupEmpty: 'No students in this group yet.', tGroupIn: 'In this group ({n})',
      tTrkNone: 'Nobody in this group has started this lecture yet.', tTrkWaiting: 'Loading from the sheet…', tTrkBad: 'The sheet did not answer.',
      signOut: 'Sign out', back: 'Back', soon: 'Coming', retry: 'Try again', none: 'Nothing yet', netErr: 'No connection to the school server right now.', wRubric: 'How your teacher marks it', partFailed: 'This part could not open', partFailedBody: 'The part did not load, and it is not your connection. Your work in the other parts is safe. Go back to the session and try again.'
    },
    ar: {
      appName: 'إنجلش لاند', wlEyebrow: 'أكاديمية إنجلش لاند',
      wlH1: 'إنجليزي بترتيب حصتك.', wlLead: 'ستة عشر مستوى من A1 إلى B2. تُفتح المحاضرة بعد الحصة المباشرة حتى لا يتقدم أحد.',
      wlSignin: 'تسجيل الدخول', savingNow: 'جارٍ الحفظ…', notSaved: 'لسه متحفظش', queueTitle: 'لسه متحفظش.', queueShort: '{n} جزء مستني يتبعت — اضغط للتفاصيل.', queueNote: '{n} جزء خلصته هنا ولسه موصلش لمعلمك. سيب الصفحة مفتوحة أو ارجع لها بعدين، وهيروحوا لوحدهم.', retrySave: 'جرّب تاني', queueSaved: 'اتحفظ لمعلمك.', susTitle: 'حسابك موقوف مؤقتاً', susBody: 'المكتب وقّف الدروس لحد ما الدفع يتسجل. أي حاجة خلصتها محفوظة.', susWhat: 'كلّم المكتب في الأكاديمية، أو خلّي والدك أو والدتك يتصلوا بيهم. أول ما الموضوع يتحل، سجّل الدخول تاني وشغلك موجود.', wlFoot: 'معلمك هو من يعطيك بيانات الدخول.',
      lgH1: 'تسجيل الدخول', lgSub: 'استخدم الـ ID وكلمة المرور من معلمك.', lgId: 'الـ ID', lgPass: 'كلمة المرور', lgGo: 'دخول', lgErr: 'الـ ID أو كلمة المرور غير صحيحة. راجعها وحاول مرة أخرى.', lgNeed: 'اكتب الـ ID وكلمة المرور.',
      hbHi: 'أهلاً بعودتك', hbNext: 'التالي', hbGo: 'متابعة', hbClass: 'فصلك', hbCourse: 'الكورس', hbGroup: 'المجموعة', hbSchedule: 'موعد الحصة', hbTeacher: 'المعلم', hbProgress: 'أُنجز {n} من {t} أجزاء', hbProgressN: 'أُنجز {n} جزءاً', hbPay: 'الدفع', hbSync: 'محفوظ هنا، جارٍ الإرسال…', hbOffline: 'محفوظ هنا. سيُرسل عند عودة الاتصال.', hbAll: 'أنهيت هذه الجلسة.', hbPath: 'المسار', hbTeacher2: 'شاشة المعلم', hbNone: 'لا يوجد ما يُفتح بعد', hbNoneBody: 'مستواك ليس له محاضرة على المنصة بعد. المحاضرة المبنية حتى الآن هي المستوى 2، الجلسة 1.', hbPreview: 'افتح المستوى 2، الجلسة 1', hbPreviewOn: 'معاينة: المستوى {l}، الجلسة {n}. مستواك لم يُبنَ بعد.',
      pthTitle: 'طريقك إلى B2', pthSub: 'ستة عشر مستوى، أربعة في كل نطاق.', pthNow: 'أنت هنا', lvl: 'المستوى', sess: 'الجلسة',
      stOpen: 'مفتوحة', stLocked: 'مغلقة', stDone: 'تم', stDeck: 'لم تُبنَ بعد', stNone: 'لا يوجد محتوى بعد', stWhy: 'تفتح بعد الجلسة التي قبلها', chipLocked: 'المستوى {l}، الجلسة {n}. أنت في المستوى {m}: دي بتفتح لما تنتقل للمستوى {l}.',
      sesTitle: 'الجلسة', sesBack: 'المسار', sesNotOpen: 'معلمك لم يفتح هذه المحاضرة بعد.', sesLocked: 'هذه الجلسة ليس لها محتوى على المنصة بعد.', sesStageLocked: 'أنهِ "{s}" أولاً.', sesParts: 'أُنجز {n} من {t} أجزاء', sesOpening: 'بنجهّز الجلسة', sesSlow: 'التحميل بياخد وقت أكتر من العادي. لو مفيش حاجة بتحصل، جرّب تاني.',
      tTitle: 'المعلم', tStudents: 'طلابك', tNote: 'الحضور والدرجات من الشيت. تقدم المراحل يصل مع السكربت الجديد.',
      tRelease: 'افتح محاضرة', tReleaseNote: 'اختر المجموعة والمحاضرة ثم افتحها. طلاب المجموعة يقدروا يشتغلوا عليها بعد كده.',
      tRelOpen: 'افتح للطلاب', tRelClose: 'أغلقها', tRelIsOpen: 'مفتوحة الآن', tRelIsClosed: 'مغلقة الآن',
      tRelSending: 'جارٍ الإرسال للشيت…', tRelSaved: 'تم الحفظ في الشيت:', tRelFailed: 'الشيت لم يقبل الطلب. جرّب تاني.',
      tRelNoPass: 'سجّل الدخول تاني عشان كلمة السر تكون متاحة للشيت.', tRelGroup: 'المجموعة', tRelLecture: 'المحاضرة',
      tTrk: 'تقدم المجموعة', tTrkLoad: 'اعرض التقدم', tTrkParts: '{n} من {t} أجزاء', tTrkBest: 'أفضل {n}', tTrkBestOf: 'أفضل {n} من {m}',
      tTrkPartNames: { lecture: 'المحاضرة', grammar: 'القواعد', vocab: 'المفردات', listen: 'الاستماع', reading: 'القراءة', writing: 'الكتابة', speaking: 'التحدث', shadowing: 'التقليد الصوتي', retrieval: 'الاسترجاع المتباعد', prep: 'التحضير للجلسة القادمة', story: 'القصة' },
      tTrkMiss: 'لم يُنجز: {s}', tTrkWOpen: 'افتح الكتابة', tTrkWNone: 'الفقرة لم تُرسل مع هذه النتيجة.', tTrkFeedback: 'ملاحظاتك', tTrkScore: '{n} من {m}',
      tGroupEmpty: 'مفيش طلاب في المجموعة دي لسه.', tGroupIn: 'في المجموعة ({n})',
      tTrkNone: 'محدش في المجموعة بدأ المحاضرة دي لسه.', tTrkWaiting: 'جارٍ القراءة من الشيت…', tTrkBad: 'الشيت لم يجب.',
      signOut: 'خروج', back: 'رجوع', soon: 'قريباً', retry: 'حاول مرة أخرى', none: 'لا شيء بعد', netErr: 'لا اتصال بخادم المدرسة الآن.', wRubric: 'الأستاذ بيصحح إزاي', partFailed: 'الجزء ده مش عارف يفتح', partFailedBody: 'الجزء مش اتحمل، وده مش بسبب النت. شغلك في باقي الأجزاء زي ما هو. ارجع للجلسة وجرب تاني.'
    }
  };
  const L = () => SH.S.lang;
  /* ---------- the level exam: strings ---------- */
  Object.assign(T.en, {
    exTitle: 'Level', exName: 'exam', exBack: 'Path', exMin: 'minutes', exQs: 'questions', exPass: 'You need {n}% to pass',
    exStart: 'Start the exam', exResume: 'Continue the exam', exAgain: 'Take it again', exTime: 'Time left', exAnswered: '{a} of {b} answered',
    exSubmit: 'Submit', exNeedAll: 'Answer every question first', exRead: 'Read this first',
    exScore: 'Your score', exPassed: 'You passed Level {n}. The level is sealed.', exFailed: 'Not yet. You need {n}%. Read the reasons below and take it again.',
    exReview: 'The key and the reasons', exYour: 'Your answer', exRight: 'Correct answer', exNoAns: 'No answer',
    exOut: 'Time is up. The exam was submitted with the answers you had.',
    exLoading: 'Opening the exam', exSealed: 'Sealed', exNotTaken: 'Exam', exFailedChip: 'Exam: {n}%'
  });
  Object.assign(T.ar, {
    exTitle: 'المستوى', exName: 'اختبار', exBack: 'المسار', exMin: 'دقيقة', exQs: 'سؤالاً', exPass: 'تحتاج {n}% للنجاح',
    exStart: 'ابدأ الاختبار', exResume: 'أكمل الاختبار', exAgain: 'أعد الاختبار', exTime: 'الوقت المتبقي', exAnswered: 'أجبت {a} من {b}',
    exSubmit: 'تسليم', exNeedAll: 'أجب عن كل الأسئلة أولاً', exRead: 'اقرأ هذا أولاً',
    exScore: 'نتيجتك', exPassed: 'نجحت في المستوى {n}. تم ختم المستوى.', exFailed: 'ليس بعد. تحتاج {n}%. اقرأ الأسباب أدناه ثم أعد الاختبار.',
    exReview: 'المفتاح والأسباب', exYour: 'إجابتك', exRight: 'الإجابة الصحيحة', exNoAns: 'بلا إجابة',
    exOut: 'انتهى الوقت. سُلّم الاختبار بالإجابات الموجودة.',
    exLoading: 'جارٍ فتح الاختبار', exSealed: 'مختوم', exNotTaken: 'اختبار', exFailedChip: 'الاختبار: {n}%'
  });
  const t = (k, v) => {
    let s = (T[L()] && T[L()][k]) || (T.en[k] || k);
    if (v) Object.keys(v).forEach((x) => { s = s.split('{' + x + '}').join(v[x]); });
    return s;
  };
  SH.t = t;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  /* a Latin name or line inside an Arabic sentence: keep it Latin, keep the direction right */
  const en = (s) => '<span class="en" dir="ltr">' + esc(s) + '</span>';
  SH.esc = esc; SH.en = en;

  const P = {
    book: '<path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5A2.5 2.5 0 0 1 6.5 18H20"/>',
    list: '<path d="M8 6h12M8 12h12M8 18h12M4 6h.01M4 12h.01M4 18h.01"/>',
    spark: '<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>',
    ear: '<path d="M7 9.5a5 5 0 0 1 10 0c0 3-3 3.5-3 6.5a2.5 2.5 0 0 1-5 0"/><path d="M10 9.5a2 2 0 0 1 4 0"/>',
    read: '<path d="M4 5h7v14H4zM13 5h7v14h-7z"/>',
    pen: '<path d="M4 20l4-1 10-10-3-3L5 16z"/><path d="M14 6l3 3"/>',
    mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/>',
    wave: '<path d="M3 12h1.5M7 8v8M11 4.5v15M15 8v8M19 10.5v3M21 12h-.5"/>',
    video: '<rect x="3.5" y="6" width="12" height="12" rx="2"/><path d="M15.5 10.5l5-2.5v8l-5-2.5z"/>',
    right: '<path d="M9 5l7 7-7 7"/>', left: '<path d="M15 5l-7 7 7 7"/>',
    lock: '<rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.5 3.5 5.3 3.5 8.5s-1 6-3.5 8.5c-2.5-2.5-3.5-5.3-3.5-8.5s1-6 3.5-8.5z"/>',
    user: '<circle cx="12" cy="8.5" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
    chart: '<path d="M4 19.5h16M6.5 16l4-5 3 3 5-7"/>',
    cloud: '<path d="M7 18a4 4 0 0 1 .6-7.95A5.5 5.5 0 0 1 18 11.5a3.5 3.5 0 0 1-.5 6.5z"/>'
  };
  const icon = (n, cls) => '<svg class="ic ' + (cls || '') + '" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (P[n] || '') + '</svg>';
  SH.icon = icon;
  const logo = () => '<img class="logo" src="img-logo.webp" alt="English Land" width="88" height="34">';
  const langBtn = () => '<button class="chip-btn" type="button" data-act="lang" aria-label="Language">' + icon('globe') + '<span>' + (L() === 'en' ? 'العربية' : 'English') + '</span></button>';
  const bar = (o) => '<header class="topbar">' +
    (o.back ? '<a class="icon-btn" href="' + o.back + '" aria-label="' + esc(t('back')) + '">' + icon('left', 'flip') + '</a>' : '<span class="brand">' + logo() + '</span>') +
    '<div class="tb-title">' + (o.title || '') + '</div>' +
    '<div class="tb-end">' + (o.end || '') + langBtn() + '</div></header>';
  SH.bar = bar;

  /* ---------- state ---------- */
  SH.S = { lang: (function () { try { return localStorage.getItem('el-plat-lang') || 'en'; } catch (e) { return 'en'; } })() };
  const saveLang = () => { try { localStorage.setItem('el-plat-lang', SH.S.lang); } catch (e) {} };
  const auth = () => API.auth();
  /* the signed-in student's own id, the one thing progress is keyed by */
  SH.studentId = () => {
    const a = auth();
    return (a && a.role === 'student' && a.student) ? String(a.student.id || '').trim() : '';
  };
  const isStudent = () => { const a = auth(); return !!(a && a.role === 'student'); };
  const isTeacher = () => { const a = auth(); return !!(a && a.role && a.role !== 'student'); };
  SH.auth = auth;

  /* ---------- an account on hold ---------- */
  /* The office puts a student on hold by leaving the payment cell at "has not paid". The sign-in answer
     is the only place that cell reaches the platform, so that is what this reads. One switch, below,
     turns the whole screen off again without touching anything else. */
  const SUSPEND_ON_UNPAID = false; /* the user asked for the screen to stay dormant: no real student is locked out */
  SH.suspended = () => {
    if (!SUSPEND_ON_UNPAID) return null;
    const a = auth(); if (!a || a.role !== 'student') return null;
    const pay = String((a.student && (a.student.payment || a.student.Payment)) || '');
    return /لم\s*يدع|لم\s*يدفع/.test(pay) ? pay : null;
  };
  SH.suspendedHtml = () => bar({ title: '<span>' + t('susTitle') + '</span>', end: '<button class="icon-btn" type="button" data-act="signout" aria-label="' + esc(t('signOut')) + '">' + icon('user') + '</button>' }) +
    '<main class="page narrow center"><div class="big-mc">' + ((window.EL && EL.mascot) ? EL.mascot('waiting', 150) : '') + '</div>' +
    '<h1>' + esc(t('susTitle')) + '</h1>' +
    '<p class="lead">' + esc(t('susBody')) + '</p>' +
    '<p class="muted sm">' + esc(t('susWhat')) + '</p>' +
    '<button class="btn ghost" type="button" data-act="signout">' + esc(t('signOut')) + '</button></main>';

  /* ---------- which session a student is in ---------- */
  /* A student's own level. While the platform has one built lecture, the review opens it as a preview:
     the level switches, and the screens say so, instead of pretending a Level 8 student is in Level 2. */
  const PKEY = 'el-plat-preview';
  /* a preview level only counts while the review layer is on: a student whose browser still holds an old
     preview key goes back to their own level instead of sitting inside a review of Level 2. */
  SH.preview = () => { try { return (SH.freePass && SH.freePass()) && API.dev() ? (+localStorage.getItem(PKEY) || 0) : 0; } catch (e) { return 0; } };
  SH.setPreview = (lvl) => { try { localStorage.setItem(PKEY, String(lvl)); } catch (e) {} };
  SH.clearPreview = () => { try { localStorage.removeItem(PKEY); } catch (e) {} };
  SH.ownLevel = () => { const a = auth(); return (a && a.student && LEVELS.levelOf(a.student.course)) || 1; };
  /* the track comes from the course code in the sheet: FU/Phonics = kids, EB/SC = prep, Level = adult.
     A student only ever sees the path of their own track. A preview walk is always an adult level. */
  SH.ownTrack = () => { const fv = SH.freeView(); if (fv) return fv.track; const a = auth(); return LEVELS.trackOf(a && a.student && a.student.course); };
  SH.track = () => (SH.preview() ? 'adult' : SH.ownTrack());
  SH.ownCourse = () => {
    const fv = SH.freeView();
    if (fv && fv.track === 'prep') return fv.token; /* the picked EB level names itself, not the student's real course */
    const a = auth();
    const c = String((a && a.student && a.student.course) || '').trim();
    /* SC1 is the old spelling of EB1: the sheet still carries it in the Course column for a few
       students, but their groups read EB1-G1 and every recording and deck sits in the EB1 folder.
       One level, one name, so a release key or a level label never asks for SC1. */
    return /^sc\s*1$/i.test(c) ? 'EB1' : c;
  };
  /* the student's own course name belongs on their own level only: on a prep path EB1 and EB3 are
     shown beside their own EB2, and each one has to keep its own name. */
  SH.levelName = (lvl) => { const n = lvl === undefined ? SH.level() : +lvl; return LEVELS.nameOf(SH.track(), n, n === SH.level() ? SH.ownCourse() : null); };
  SH.trackName = () => { const n = LEVELS.trackName[SH.track()] || {}; return n[L()] || n.en || ''; };
  SH.level = () => { const fv = SH.freeView(); return SH.preview() || (fv ? fv.level : 0) || SH.ownLevel(); };
  SH.sessionNow = () => LEVELS.firstBuilt(SH.level(), SH.track()) || 1;
  SH.sessionNewest = () => { const L2 = SH.level(); let last = SH.sessionNow(); for (let i = 1; i <= LEVELS.perLevel; i++) { if (LEVELS.session(L2, i, SH.track()).state === 'built') last = i; } return last; };
  SH.lectureKey = (n) => 'L' + n;

  /* ---------- the one test account ----------
     S100 is the office's test student. It is the exact id and nothing else: no wildcard, no prefix,
     no rule that would catch any other id. It opens every session of every level so the whole
     platform can be walked without touching a release row, and it can pick any level or track.
     Every other account goes through the same gate it always did. */
  const FREE_ID = 'S100';
  const FKEY = 'el-plat-free';
  SH.freePass = () => {
    const a = auth();
    if (!(a && a.role === 'student' && String((a.student && a.student.id) || '').trim() === FREE_ID)) return false;
    /* the gate test: with ?gate=1 this one account is an ordinary student in whatever group and course
       its row names, so the release gate and the order of the parts can be walked for real. The switch
       is read from the address bar and only ever for FREE_ID, so no real student can reach it. */
    try { if (/[?&]gate=1(&|$)/.test(location.search)) return false; } catch (e) {}
    return true;
  };
  SH.freeView = () => {
    if (!SH.freePass()) return null;
    try {
      /* the token is a level number for the adult and kids tracks, and the course name itself for the
         preparatory track, where the levels are called EB1, EB2, EB3 and so on */
      const m = /^(kids|prep|adult):([A-Za-z0-9-]+)$/.exec(String(localStorage.getItem(FKEY) || ''));
      if (!m) return null;
      let token = m[2];
      /* a stored preparatory token can arrive as the levels key (2-7) instead of the course name
         (EB2). The two must open the same session, so the key is read as the course name it stands
         for; otherwise the prep track is lost and a built session reports that it has no material. */
      const pair = /^(\d+)-(\d+)$/.exec(token);
      if (m[1] === 'prep' && pair) token = 'EB' + pair[1];
      return { track: m[1], token: token, level: /^\d+$/.test(token) ? +token : LEVELS.levelOf(token) };
    } catch (e) { return null; }
  };
  SH.setFreeView = (track, token) => { try { localStorage.setItem(FKEY, String(track) + ':' + String(token || '1')); } catch (e) {} };
  /* the test account's way back to a clean session: the ticks it made on this device are dropped, so a
     review never starts on yesterday's progress */
  SH.resetThisSession = () => {
    try {
      const key = window.SESSION_KEY || '';
      const id = (SH.studentId && SH.studentId()) || '';
      if (key) localStorage.removeItem('el-' + key + (id ? '-' + id : '') + '-v1');
      localStorage.removeItem('el-plat-acks-v1');
    } catch (e) {}
    try { if (window.EL && EL.reset) EL.reset(); } catch (e) {}
    SH.toast(L() === 'ar' ? 'اتنضفت الجلسة' : 'Session cleared');
    SH.render();
  };
  SH.clearFreeView = () => { try { localStorage.removeItem(FKEY); } catch (e) {} };

  /* how long is this file: ask the server, where the bytes land, instead of decoding it here.
     The browser cannot always read a recording's length (some do not decode mp3 at all), and a child
     must never be told his file is "? seconds". Returns 0 when the server cannot read it either. */
  SH.probeSeconds = async (file) => {
    try {
      const a = auth(); if (!a || !a.student) return 0;
      const bin = await new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = rej; r.readAsDataURL(file); });
      const r = await fetch('/api/audio', { method: 'POST', headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ id: a.student.id, pass: API.passFor(a.student.id), probe: true, type: file.type || 'audio/mpeg', data: bin }) });
      const out = await r.json().catch(() => ({}));
      return +out.seconds || 0;
    } catch (e) { return 0; }
  };
  /* what the sheet has actually taken for a part: saved, still sending, or given up */
  SH.saveState = (key) => {
    try {
      const st = stageBy(key); const stage = (st && st.sheet) || key;
      if (!window.API || !API.stateOf) return 'saved';
      return API.stateOf(SH.lectureKey(SH.sessionNow()), stage);
    } catch (e) { return 'saved'; }
  };

  /* a part the sheet says is finished stays finished, whichever browser the child opens next */
  SH.sheetDone = (key) => {
    try { const st = stageBy(key); const d = SH.doneStages(); return !!d[(st && st.sheet) || key]; } catch (e) { return false; }
  };

  /* the stages the sheet says are finished for this session */
  SH.doneStages = () => {
    const a = auth(); if (!a || a.role !== 'student') return {};
    /* the test walk is a review of the platform, not a student's record: the sheet never fills it in */
    if (SH.freePass()) return {};
    const course = String(a.student.course || '').toLowerCase();
    const lecture = SH.lectureKey(SH.sessionNow());
    /* the session on screen, so a row written for one session can never complete another */
    const lvl = SH.level(), sn = SH.sessionNow();
    const out = {};
    (API.tasks(a.student.id) || []).forEach((row) => {
      const c = String(row['Course'] || row.course || '').toLowerCase();
      const l = String(row['Lecture'] || row.lecture || '');
      const st = String(row['Stage'] || row.stage || '').toLowerCase();
      const status = String(row['Status'] || row.status || '').toLowerCase();
      if (c !== course || l !== lecture || status !== 'done') return;
      /* rows the platform wrote carry the level and session they belong to; a row that names
         another session is another session's work and must not count here */
      let d = null;
      try { d = JSON.parse(row['Detail'] || row.detail || '{}'); } catch (e) { d = null; }
      if (d && d.level != null && +d.level !== +lvl) return;
      if (d && d.session != null && +d.session !== +sn) return;
      out[st] = row;
    });
    return out;
  };
  SH.doneCount = () => { const d = SH.doneStages(); return PARTS().filter((s) => d[s.sheet]).length; };
  SH.nextStage = () => { const d = SH.doneStages(); return (PARTS().find((s) => !d[s.sheet]) || {}).key || null; };

  /* ---------- content and engine, loaded on demand ---------- */
  const loaded = { content: {}, engine: null, current: null };
  /* One file, one load. Two opens in the same moment used to add the same script twice, and the
     second copy threw "Identifier 'mc' has already been declared", which the screen reported as a
     lost connection. The map keeps the first promise and hands it to everyone who asks. */
  const BUILD = '202612464';
  /* A tab opened before a deploy keeps the engine it loaded in memory: the files are versioned, but
     nothing in an old page asks the server whether a newer build exists. This checks the deployed
     build number every few minutes and on every return to the tab, and reloads once when it differs,
     so a phone that was left open never keeps running an engine from before a fix. */
  SH.buildWatch = () => {
    const check = async () => {
      try {
        const r = await fetch('build.txt?t=' + Date.now(), { cache: 'no-store' });
        if (!r.ok) return;
        const live = (await r.text()).trim();
        if (live && live !== BUILD && !sessionStorage.getItem('el-reloaded-' + live)) {
          sessionStorage.setItem('el-reloaded-' + live, '1');
          location.reload();
        }
      } catch (e) {}
    };
    setTimeout(check, 20000);
    setInterval(check, 300000);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
  };
  SH.buildWatch();
  const injected = {};
  const inject = (src) => {
    if (injected[src]) return injected[src];
    injected[src] = new Promise((res, rej) => {
      const s = document.createElement('script');
      /* a file cached from a build before this one would run the old code on a phone that never
         reloads, so every injected file carries the build it belongs to */
      s.src = src + '?v=' + BUILD; s.async = false;
      /* a file that never answers is a screen that never paints, so a load gets a limit of its own */
      const timer = setTimeout(() => { delete injected[src]; rej(new Error('slow ' + src)); }, 15000);
      s.onload = () => { clearTimeout(timer); res(true); };
      s.onerror = () => { clearTimeout(timer); delete injected[src]; rej(new Error('load ' + src)); };
      document.head.appendChild(s);
    });
    return injected[src];
  };
  const ensureContent = async (key) => {
    if (loaded.content[key]) return;
    await inject(key + '.js');
    loaded.content[key] = true;
  };
  const ensureEngine = async (key) => {
    if (loaded.engine === key) return;
    if (loaded.engine && loaded.engine !== key) { location.reload(); return; }
    for (const f of ['core', 'views', 'flows', 'mascot', 'guide']) await inject(f + '.js');
    if (window.EL && EL.S) {
      EL.S.lang = SH.S.lang;
      /* a passed level exam is the only thing that seals a level, so it survives the engine loading later */
      if (SH.examPassed(SH.level()) && !EL.S.levelDone) { EL.S.levelDone = true; if (EL.sealsCheck) EL.sealsCheck(); }
      EL.save();
    }
    loaded.engine = key;
  };
  /* ---------- the story part ----------
     A story arrives as its own file beside the session's content file: <key>-story.js sets window.STORY,
     the same shape the FU4 sessions use. Nothing in the session module changes when a story is supplied,
     and a session that has no story keeps the parts it has. The story is always the last part: the stage
     registry already lists it after everything else. */
  const hasStory = () => !!(window.STORY && Array.isArray(window.STORY.parts) && window.STORY.parts.length);
  /* The part is added in exactly two cases, and never by accident:
     - the session declares it itself (FU4 does, with its story inside the module);
     - a story file was supplied beside the session, and it loaded.
     A session that carries an old story block it does not offer keeps its parts as they are: EB1 has
     story data left dormant on purpose, and it must stay dormant until a story is actually supplied. */
  const ensureStory = async (key) => {
    if (Array.isArray(window.STAGES) && window.STAGES.indexOf('story') >= 0) return true;
    let supplied = false;
    try { await inject(key + '-story.js'); supplied = hasStory(); } catch (e) { supplied = false; }
    /* The story is a part of every session now, and the teacher supplies the story itself. With no
       story file the part is still there and says so in words, so his stories drop in later with no
       rebuild. A story block left dormant inside a session's own module is not this session's story,
       so it is dropped rather than shown. */
    if (!supplied) { try { window.STORY = null; } catch (e) {} }
    window.STAGES.push('story');
    return supplied;
  };
  SH.openSession = async (n) => {
    const key = LEVELS.key(SH.level(), n, SH.track());
    if (LEVELS.session(SH.level(), n, SH.track()).state !== 'built') return;
    /* another session is already open: reload before touching anything, so the new content file never
       lands beside the old one's globals. The page comes back on the same address and loads this key. */
    if (loaded.engine && loaded.engine !== key) { location.reload(); return; }
    try { await ensureContent(key); await ensureStory(key); await ensureEngine(key); loaded.current = key; SH.render(); }
    catch (e) {
      SH.toast(t('netErr'));
      const r = SH.route(), root = view();
      if (root && r[0] === 'session' && +r[1] === +n) root.innerHTML = SH.openingHtml(n, t('netErr'));
    }
  };
  /* The session screen, and a stage link that arrives before this session's files are in the page, both
     need something to look at while the content and the engine load. A bare "…" read as a broken page,
     and a load that never finished left it there for good, so the placeholder says what is happening and
     offers the way back if it stalls. */
  SH.openingHtml = (n, msg) => {
    const num = +n || SH.sessionNow();
    const head = bar({ back: '#/path', title: '<span>' + esc(t('sesTitle')) + ' ' + num + '</span>' });
    return head + '<main class="page"><section class="card pad" id="sh-opening"><h1 class="h3">' + esc(t('sesTitle')) + ' ' + num + '</h1>' +
      '<p class="muted">' + esc(msg || t('sesOpening')) + '…</p>' +
      '<div id="sh-opening-slow" hidden><p class="muted sm">' + esc(t('sesSlow')) + '</p>' +
      '<button class="btn ghost" type="button" data-act="ses-retry" data-n="' + num + '">' + esc(t('retrySave')) + '</button></div>' +
      '</section></main>';
  };
  /* the retry only appears if the wait is really long: a normal load is a second or two */
  const openingSlow = () => setTimeout(() => {
    const slow = document.getElementById('sh-opening-slow');
    if (slow) slow.hidden = false;
  }, 8000);

  /* which session's file is actually in the page. The session screen checks it before it draws the
     parts: without that, moving to another session left the engine holding the previous one's content. */
  SH.loadedKey = () => loaded.current || null;

  /* ---------- routing ---------- */
  SH.route = () => location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
  SH.go = (h) => { if (location.hash === h) SH.render(); else location.hash = h; };

  /* the stage routes are handed to the engine; everything else is the shell's own screen */
  const stageRoute = (p) => p[0] === 'session' && p[2] && p[2] !== 'complete';

  SH.html = () => {
    const p = SH.route();
    if (!p.length || p[0] === 'welcome') return SH.welcome();
    if (p[0] === 'login') return SH.login();
    if (p[0] === 'home') return SH.home();
    if (p[0] === 'path') return SH.path();
    /* the shell owns the routes, so the games page is wired here; the view itself lives in views.js */
    if (p[0] === 'teacher' && p[1] === 'games') return SH.games(p[2]);
    if (p[0] === 'teacher') return SH.teacher();
    if (p[0] === 'session') return SH.session(p[1]);
    if (p[0] === 'exam') return SH.exam(p[1]);
    return SH.welcome();
  };

  SH.render = () => {
    const root = view(); if (!root) return;
    /* a deep link without a session goes to the sign-in, never to a half-loaded page */
    const r0 = SH.route();
    if (!auth() && r0.length && ['welcome', 'login'].indexOf(r0[0]) < 0) { location.replace('#/login'); return; }
    /* a student's gate reads the releases the sheet gave us. This belongs here, not on the home screen:
       a student who opens a session from a link, or refreshes while working, used to arrive with no
       release rows at all and was told the teacher had not opened a lecture that was open. */
    if (auth() && auth().role === 'student' && !SH._relPulled) {
      SH._relPulled = true;
      API.pullReleasesFor(API.releaseKeys(auth().student)).then(() => { SH.render(); }).catch(() => {});
    }
    document.documentElement.lang = L();
    document.documentElement.dir = L() === 'ar' ? 'rtl' : 'ltr';
    const p = SH.route();
    /* an account on hold sees one screen and nothing else */
    if (SH.suspended() && ['welcome', 'login'].indexOf(p[0]) < 0) {
      root.innerHTML = SH.suspendedHtml();
      root.classList.remove('enter'); void root.offsetWidth; root.classList.add('enter');
      window.scrollTo(0, 0);
      return;
    }
    if (p[0] === 'exam') {
      const lv = +p[1] || SH.level();
      /* a level with no exam file is never asked for one: the exam screen says so in words instead */
      if (SH.examKnown(lv) !== false && (!window.EXAM || window.EXAM.level !== lv)) { SH.loadExam(lv); return; }
    }
    /* A tap on a part, or a link straight into one, can arrive before the session's own files are in
       the page. Bring the session in first and paint the part afterwards; falling through to the
       session list is what made the tap look dead. */
    if (stageRoute(p)) {
      /* The part paints only once this session's own content file is in the page: without it the
         question bank is empty and the stage throws, leaving the list on screen with the part's
         address in the bar, which is what made the tap look dead. */
      let key = null;
      try { key = LEVELS.key(SH.level(), p[1], SH.track()); } catch (e) { key = null; }
      const ready = !!(window.EL && EL.paint && loaded.engine) && (!key || SH.loadedKey() === key);
      if (!ready && key && !SH.opening) {
        let built = false;
        try { const s0 = LEVELS.session(SH.level(), p[1], SH.track()); built = !!(s0 && s0.state === 'built'); } catch (e) { built = false; }
        if (built) {
          SH.opening = true;
          root.innerHTML = SH.openingHtml(p[1]);
          openingSlow();
          Promise.resolve(SH.openSession(p[1])).catch(() => {}).then(() => { SH.opening = false; });
          return;
        }
      }
    }
    if (stageRoute(p) && window.EL && window.EL.paint) {
      /* the engine paints: it has to keep recordings and audio alive across its own re-renders */
      /* the part must be one this session declares; its state key is made here if the session file
         arrived after the state was loaded, rather than sending the student back to the list */
      if (!stageBy(p[2]) || !EL.S.stages) { SH.go('#/session/' + p[1]); return; }
      if (!EL.S.stages[p[2]]) EL.S.stages[p[2]] = { done: false };
      if (EL.stageStatus(p[2]) === 'locked') {
        const before = STAGES[STAGES.findIndex((s) => !EL.stageDone(s.key))];
        SH.toast(t('sesStageLocked', { s: before ? before.key : '' }));
        SH.go('#/session/' + p[1]); return;
      }
      /* the stage views bring their own top bar and their own back link, so the shell adds nothing here.
         A part that throws while it paints is a fault in this page, not a lost connection: say so, keep
         the student on the session, and put the reason in the console for whoever is building it. */
      try {
        EL.paint(EL.stageHtml(p[2], p[3]));
      } catch (e) {
        try { console.error('[stage]', p[2], e); } catch (_) {}
        root.innerHTML = `<main class="el-wrap"><h1>${esc(t('partFailed'))}</h1><p class="lead">${esc(t('partFailedBody'))}</p><p><a class="btn ghost" href="#/session/${p[1]}">${esc(t('backToSession'))}</a></p></main>`;
      }
      return;
    }
    root.innerHTML = SH.html();
    root.classList.remove('enter'); void root.offsetWidth; root.classList.add('enter');
    window.scrollTo(0, 0);
  };

  SH.toast = (msg) => {
    let d = document.getElementById('sh-toast');
    if (!d) { d = document.createElement('div'); d.id = 'sh-toast'; d.className = 'sh-toast'; document.body.appendChild(d); }
    d.textContent = msg; d.classList.add('on');
    clearTimeout(SH._tt); SH._tt = setTimeout(() => d.classList.remove('on'), 2600);
  };

  /* ---------- the welcome ---------- */
  SH.welcome = () => '<main class="el-land">' +
    '<header class="el-land-top"><span class="brand">' + logo() + '</span>' + langBtn() + '</header>' +
    '<section class="el-hero"><p class="eyebrow">' + t('wlEyebrow') + '</p>' +
    '<h1 class="el-hero-h">' + t('wlH1') + '</h1><p class="lead">' + t('wlLead') + '</p>' +
    '<div class="el-actions"><a class="btn primary lg" href="#/login"><span>' + t('wlSignin') + '</span>' + icon('right', 'flip') + '</a></div></section>' +
    '<section class="el-bands" aria-label="' + esc(t('pthTitle')) + '">' +
    LEVELS.bands.map((b) => '<div class="el-band"><b>' + b.band + '</b><small>' + b.levels[0] + '–' + b.levels[3] + '</small></div>').join('') +
    '</section><p class="muted xs el-foot">' + t('wlFoot') + '</p></main>';

  /* ---------- the sign-in ---------- */
  SH.login = () => '<main class="el-login">' +
    '<a class="icon-btn el-back" href="#/welcome" aria-label="' + esc(t('back')) + '">' + icon('left', 'flip') + '</a>' +
    '<div class="el-login-card"><span class="brand">' + logo() + '</span>' +
    '<h1>' + t('lgH1') + '</h1><p class="muted sm">' + t('lgSub') + '</p>' +
    '<label class="el-field"><span>' + t('lgId') + '</span><input id="lg-id" type="text" inputmode="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" data-lgnorm="1" placeholder="S100" dir="ltr"></label>' +
    '<label class="el-field"><span>' + t('lgPass') + '</span><input id="lg-pass" type="password" autocomplete="current-password" autocapitalize="none" autocorrect="off" spellcheck="false" data-lgnorm="1" placeholder="........" dir="ltr"></label>' +
    '<p class="sh-err" id="lg-err" hidden></p>' +
    '<button class="btn primary lg block" type="button" data-act="signin">' + t('lgGo') + '</button>' +
    '<p class="muted xs">' + t('wlFoot') + '</p></div>' + langBtn() + '</main>';

  /* ---------- the home: what to do next ---------- */
  SH.home = () => {
    if (!auth()) { SH.go('#/welcome'); return ''; }
    const a = auth();
    if (a.role !== 'student') return SH.teacher();
    const s = a.student || {};
    const n = SH.sessionNow();
    const nextKey = SH.nextStage();
    const next = nextKey ? stageBy(nextKey) : null;
    const done = SH.doneCount();
    const pend = API.pending();
    const sessionTitle = (LEVELS.session(SH.level(), n, SH.track()).title || {});
    /* the meter and the total both come from the session's declared parts, so the two never disagree */
    SH.fillHomeTotal(LEVELS.course(SH.level()), SH.lectureKey(n));
    return bar({ title: '<span>' + esc(t('hbHi')) + '</span>', end: '<button class="icon-btn" type="button" data-act="signout" aria-label="' + esc(t('signOut')) + '">' + icon('user') + '</button>' }) +
      '<main class="page">' +
      '<h1 class="el-hi">' + esc(s.name || '') + '</h1>' +
      '<p class="muted sm">' + esc(SH.levelName()) + ' · ' + esc(LEVELS.bandOf(SH.level(), SH.track())) + ' · ' + esc(SH.trackName()) + '</p>' +
      (pend ? '<p class="sh-sync">' + icon('cloud') + '<span>' + (navigator.onLine ? t('hbSync') : t('hbOffline')) + '</span></p>' : '') +
      ((next || SH.preview() || LEVELS.firstBuilt(SH.ownLevel(), SH.ownTrack())) ? '<section class="card pad el-level"><div class="el-level-top"><span class="el-badge">' + LEVELS.bandOf(SH.level(), SH.track()) + '</span>' +
      '<div><b>' + esc(t('sesTitle')) + ' ' + n + (sessionTitle[L()] ? ' · ' + esc(sessionTitle[L()]) : '') + '</b>' +
      '<small class="muted">' + esc(SH.homeTotal ? t('hbProgress', { n: done, t: SH.homeTotal }) : t('hbProgressN', { n: done })) + '</small></div></div>' +
      '<div class="el-meter"><i style="width:' + Math.round(done / Math.max(SH.homeTotal || PARTS().length, 1) * 100) + '%"></i></div></section>' : '') +
      (next
        ? '<section class="card pad el-next"><p class="eyebrow">' + t('hbNext') + '</p><h2 class="h3">' + icon(next.icon) + ' ' + esc(SH.stageName(next.key)) + '</h2>' +
          '<a class="btn primary" href="#/session/' + n + '/' + next.key + '"><span>' + t('hbGo') + '</span>' + icon('right', 'flip') + '</a></section>'
        : '<section class="card pad el-next"><p class="eyebrow">' + t('hbNext') + '</p><h2 class="h3">' + t('hbAll') + '</h2></section>') +
      (API.dev() && !SH.preview() && !LEVELS.firstBuilt(SH.ownLevel(), SH.ownTrack())
        ? '<section class="card pad"><p class="eyebrow">' + t('hbNone') + '</p><p class="muted sm">' + t('hbNoneBody') + '</p>' +
          '<button class="btn ghost" type="button" data-act="preview" data-level="2">' + t('hbPreview') + '</button></section>'
        : '') +
      (SH.preview() && API.dev() ? '<p class="sh-sync">' + icon('chart') + '<span>' + t('hbPreviewOn', { l: SH.level(), n: SH.sessionNewest() }) + '</span></p>' : '') +
      '<section class="card pad"><p class="eyebrow">' + t('hbClass') + '</p><ul class="el-facts">' +
      '<li><b>' + t('hbCourse') + '</b><span>' + esc(s.course || '') + '</span></li>' +
      (s.group ? '<li><b>' + t('hbGroup') + '</b><span>' + esc(s.group) + '</span></li>' : '') +
      (s.schedule ? '<li><b>' + t('hbSchedule') + '</b><span>' + esc(s.schedule) + '</span></li>' : '') +
      (s.teacher ? '<li><b>' + t('hbTeacher') + '</b><span>' + esc(s.teacher) + '</span></li>' : '') +
      /* his own payment status, exactly as the sheet has it. Only on the student's own screen, never in a list. */
      (s.payment ? '<li><b>' + t('hbPay') + '</b><span>' + esc(s.payment) + '</span></li>' : '') +
      '</ul></section>' +
      '<div class="el-actions"><a class="btn ghost" href="#/path">' + icon('chart') + '<span>' + t('hbPath') + '</span></a></div>' +
      '</main>';
  };
  SH.stageName = (key) => {
    if (window.EL && EL.stageName) { try { return EL.stageName(key); } catch (e) {} }
    const s = stageBy(key);
    const names = { en: { lecture: 'The lecture', grammar: 'Grammar', vocab: 'Vocabulary', listen: 'Listening', reading: 'Reading', writing: 'Writing', speaking: 'Speaking', shadowing: 'Shadowing', prep: 'Preparation for the next session' },
      ar: { lecture: 'المحاضرة', grammar: 'القواعد', vocab: 'المفردات', listen: 'الاستماع', reading: 'القراءة', writing: 'الكتابة', speaking: 'التحدث', shadowing: 'التقليد الصوتي', prep: 'التحضير للجلسة القادمة' } };
    return (names[L()] || names.en)[key] || key;
  };

  /* ---------- the sixteen-level path ---------- */
  /* the test account's own picker: every track and every level, one tap away */
  const freePicker = () => {
    if (!SH.freePass()) return '';
    const cur = SH.freeView() || { track: SH.ownTrack(), level: SH.ownLevel() };
    const btn = (trk, token, label, on) => '<button class="chip-btn' + (on ? ' on' : '') + '" type="button" data-free="' + trk + ':' + esc(token) + '">' + esc(label) + '</button>';
    const row = (trk, label, items) => '<div class="free-row"><b>' + esc(label) + '</b>' +
      items.map((it) => btn(trk, it.token, it.label, cur.track === trk && String(cur.token) === String(it.token))).join('') + '</div>';
    const levelItems = (trk) => LEVELS.bandsFor(trk).reduce((all, band) => all.concat(band.levels), []).map((n) => {
      const name = LEVELS.nameOf(trk, n);
      const token = trk === 'prep' ? name : String(n);
      return { token: token, label: name };
    });
    const kids = levelItems('kids');
    const prep = levelItems('prep');
    const adult = levelItems('adult');
    return '<section class="card pad free-pick"><p class="eyebrow">Test account · ' + esc(FREE_ID) + '</p>' +
      '<p class="muted sm">Every level, every session. Nothing here is saved to the sheet.</p>' +
      '<p class="muted sm">A session you have already walked keeps its ticks on this device. <button class="btn ghost small" type="button" data-act="free-reset">Start this session clean</button></p>' +
      row('kids', 'Kids', kids) + row('prep', 'Preparatory and secondary', prep) + row('adult', 'Older students', adult) + '</section>';
  };
  SH.path = () => {
    const lvl = SH.level();
    const trk = SH.track();
    const done = SH.doneStages();
    const rows = LEVELS.path(lvl, done, trk, SH.ownCourse());
    /* the test account walks any level: a built session is never shown as locked to it */
    if (SH.freePass()) rows.forEach((r) => r.sessions.forEach((s2) => { if (s2.material === 'built' && s2.state !== 'done') s2.state = 'open'; }));
    /* a track whose band list is not settled (the preparatory track) still has its own row: draw the
       row's band instead of looping over an empty list, which left the path screen blank. */
    const bands = (function () {
      const b = LEVELS.bandsFor(trk);
      if (b.length) return b;
      const seen = [];
      rows.forEach((r) => { if (seen.indexOf(r.band) < 0) seen.push(r.band); });
      return seen.map((x) => ({ band: x }));
    })();
    const sub = trk === 'kids'
      ? (L() === 'ar' ? 'مسار الأطفال: ثمانية مستويات A1، من FU1 إلى FU8. كل مستوى سبع جلسات.' : "The children's track: eight A1 levels, FU1 to FU8. Seven sessions in each.")
      : trk === 'prep'
        ? (L() === 'ar' ? 'مسار إعدادي وثانوي. المستوى بيظهر هنا أول ما يبقى له مادة على المنصة.' : 'Preparatory and secondary track. A level appears here as soon as it has material on the platform.')
        : t('pthSub');
    const chip = (lv, s) => {
      const cls = s.state === 'open' ? 'on' : s.state === 'done' ? 'done' : 'off';
      const label = s.state === 'done' ? icon('check') : s.state === 'open' ? String(s.n) : icon('lock');
      const title = s.state === 'nomaterial' ? t('stDeck') : s.state === 'none' ? t('stNone') : s.state === 'locked' ? t('stWhy') : t('stOpen');
      /* A session the student cannot open yet used to be a link with no address and a hover-only
         tooltip, which on a phone is a tap that does nothing at all. Every chip now says something when
         it is tapped: an open one goes there, a finished one opens for a revisit, and a locked or unbuilt
         one explains itself in words. */
      const myLevel = SH.level();
      const msg = s.state === 'locked'
        ? t('chipLocked', { l: lv, n: s.n, m: myLevel })
        : title;
      const href = (s.state === 'open' || s.state === 'done') ? ' href="#/session/' + s.n + '"' : '';
      return '<a class="sh-chip ' + cls + '"' + href + (href ? '' : ' role="button" tabindex="0" data-act="locked" data-msg="' + esc(msg) + '"') + ' aria-label="' + esc(t('sess') + ' ' + s.n + ' · ' + title) + '" title="' + esc(title) + '">' + label + '</a>';
    };
    const examChip = (lvl) => {
      if (!SH.examKnown(lvl)) return '';   /* no exam file on the server, so no chip */
      const e = SH.examOf(lvl);
      const done = !!(e && e.done);
      const cls = done ? (e.pass ? ' done' : ' no') : '';
      const label = done ? (e.pass ? t('exSealed') : t('exFailedChip', { n: e.pct })) : t('exNotTaken');
      return '<a class="sh-exam' + cls + '" href="#/exam/' + lvl + '">' + (done && e.pass ? icon('check') : '') +
        '<span>' + esc(SH.levelName(lvl) + ' ' + t('exName')) + ' · ' + esc(label) + '</span></a>';
    };
    SH.examProbeAll(rows.map((r) => r.level).filter((l, i, a) => a.indexOf(l) === i));
    return bar({ back: '#/home', title: '<span>' + t('pthTitle') + '</span>' }) +
      '<main class="page">' + freePicker() + '<p class="muted sm">' + esc(sub) + '</p>' +
      bands.map((b) => '<section class="sh-band"><h2 class="sh-band-h">' + esc(b.band) + '</h2>' +
        rows.filter((r) => r.band === b.band).map((r) => '<div class="sh-lvl ' + (r.now ? 'now' : '') + '">' +
          '<div class="sh-lvl-h"><b>' + esc(r.name) + '</b>' + (r.now ? '<span class="sh-now">' + t('pthNow') + '</span>' : '') + '</div>' +
          '<div class="sh-chips">' + r.sessions.map((s) => chip(r.level, s)).join('') + '</div>' + ((function (lv) { if (trk === 'kids') return ''; for (var i = 1; i <= LEVELS.perLevel; i++) { if (LEVELS.session(lv, i, trk).state === 'built') return examChip(lv); } return ''; })(r.level)) + '</div>').join('') +
        '</section>').join('') + '</main>';
  };

  /* ---------- one session ---------- */
  SH.session = (nArg) => {
    const n = +nArg || SH.sessionNow();
    const lvl = SH.level();
    const meta = LEVELS.session(lvl, n, SH.track());
    const title = (meta.title || {});
    const head = bar({ back: '#/path', title: '<span>' + esc(t('sesTitle')) + ' ' + n + (title[L()] ? ' · ' + esc(title[L()]) : '') + '</span>' });
    if (meta.state !== 'built') {
      return head + '<main class="page"><section class="card pad"><h1 class="h3">' + esc(t('sesTitle')) + ' ' + n + '</h1>' +
        '<p class="muted">' + (meta.state === 'deck' ? t('stDeck') : t('sesLocked')) + '</p>' +
        '<a class="btn ghost" href="#/path">' + t('sesBack') + '</a></section></main>';
    }
    /* a session is open if any of the student's keys opens it: their group, their course, or the course this level belongs to */
    const relKeys = API.releaseKeys(auth() && auth().student).concat([SH.ownCourse(), LEVELS.course(lvl)]).filter((k, i, all) => k && all.indexOf(k) === i);
    const relOpen = relKeys.length ? relKeys.some((k) => API.isReleased(k, SH.lectureKey(n))) : API.isReleased(SH.ownCourse() || LEVELS.course(lvl), SH.lectureKey(n));
    if (!SH.preview() && !SH.freePass() && !relOpen) { /* a preview walk opens any built session; a real student waits for the teacher */
      return head + '<main class="page"><section class="card pad"><h1 class="h3">' + esc(t('sesTitle')) + ' ' + n + '</h1>' +
        '<p class="muted">' + t('sesNotOpen') + '</p><a class="btn ghost" href="#/path">' + t('sesBack') + '</a></section></main>';
    }
    const wantKey = LEVELS.key(lvl, n, SH.track());
    if (!window.EL || SH.loadedKey() !== wantKey) {
      if (!SH.opening) {
        SH.opening = true;
        Promise.resolve(SH.openSession(n)).catch(() => {}).then(() => { SH.opening = false; });
        openingSlow();
      }
      return SH.openingHtml(n);
    }
    const parts = PARTS();
    const done = parts.filter((s) => EL.stageDone(s.key)).length;
    /* a part the sheet has not taken yet is never shown as finished */
    const stuck = (window.API && API.failed) ? API.failed() : [];
    /* one line on a phone, the full explanation behind it: the notice used to fill a third of the
       screen and push the session below the fold */
    const banner = stuck.length ? '<details class="callout bad qnote"><summary><b>' + esc(t('queueTitle')) + '</b> ' + esc(t('queueShort', { n: stuck.length })) +
      '</summary><p>' + esc(t('queueNote', { n: stuck.length })) + '</p><button class="btn small" type="button" data-act="queue-retry">' + esc(t('retrySave')) + '</button></details>' : '';
    return head + '<main class="page">' + (SH.preview() && API.dev() ? '<p class="sh-sync">' + icon('chart') + '<span>' + t('hbPreviewOn', { l: lvl, n: n }) + '</span></p>' : '') + banner + '<p class="sh-parts">' + esc(t('sesParts', { n: done, t: parts.length })) + '</p>' +
      '<div class="el-meter"><i style="width:' + Math.round(done / parts.length * 100) + '%"></i></div><ul class="sh-stages">' +
      parts.map((s, i) => {
        const st = EL.stageStatus(s.key);
        const before = parts.find((x) => !EL.stageDone(x.key));
        const gate = (before || {}).key === s.key; /* the first locked part is the one that explains the lock */
        const save = st === 'done' ? SH.saveState(s.key) : 'saved';
        /* every locked part says which part is holding it, not only the first one */
        const lockMsg = t('sesStageLocked', { s: SH.stageName((before || {}).key || '') });
        const note = st === 'done' ? (save === 'pending' ? t('savingNow') : save === 'failed' ? t('notSaved') : t('stDone')) : st === 'locked' ? lockMsg : t('stOpen');
        const inner = '<span class="sh-n">' + (i + 1) + '</span>' + icon(s.icon) + '<b>' + esc(SH.stageName(s.key)) + '</b>' +
          '<span class="sh-state ' + st + '">' + (st === 'done' && save === 'saved' ? icon('check') : st === 'done' && save === 'failed' ? icon('x') : st === 'locked' ? icon('lock') : st === 'done' ? icon('retry') : icon('right', 'flip')) + '</span>';
        return '<li>' + (st === 'locked'
          /* a tap on a locked part answers with the reason, in words, instead of doing nothing */
          ? '<button class="sh-stage locked" type="button" data-act="locked" data-msg="' + esc(lockMsg) + '" aria-label="' + esc(note) + '">' + inner + '</button>'
          : '<a class="sh-stage ' + st + '" href="#/session/' + n + '/' + s.key + '" aria-label="' + esc(SH.stageName(s.key) + ' · ' + note) + '">' + inner + '</a>') +
          (note ? '<p class="sh-note">' + esc(note) + '</p>' : '') + '</li>';
      }).join('') + '</ul></main>';
  };

  /* ---------- the release panel (the teacher opens a lecture for a group) ---------- */
  /* What the sheet holds is one row per Course + Lecture: yes or no. The panel reads the same cache the
     student's gate reads, so what the teacher sees is what the student's browser will honour. */
  SH.rel = { course: '', lecture: 'L1', note: '', busy: false };
  /* the id the teacher signed in with: the sheet checks that id and its password */
  SH.teacherId = () => {
    const a = auth(); const p = (a && a.payload) || {};
    const own = String(p.id || p.teacherId || p.ID || '').trim();
    if (own) return own;
    try { return sessionStorage.getItem('el-plat-tid') || ''; } catch (e) { return ''; }
  };
  /* The group list is his own: the same names the old admin screen filters by (payload.groups), with
     each student's group spelling kept exactly as it is in the sheet. The level note beside a group is
     the course its students are on. */
  SH.relGroups = () => {
    const a = auth(); const p = (a && a.payload) || {};
    const by = {};
    (p.students || []).forEach((s) => {
      const g = String(s.group || '').trim(); if (!g) return;
      const rec = by[g] || (by[g] = { n: 0, courses: {} });
      rec.n++; const c = String(s.course || '').trim(); if (c) rec.courses[c] = 1;
    });
    const names = (Array.isArray(p.groups) && p.groups.length) ? p.groups.slice() : Object.keys(by);
    return names.map((g) => {
      const k = String(g || '').trim();
      const rec = by[k] || { n: 0, courses: {} };
      return { group: k, n: rec.n, courses: Object.keys(rec.courses) };
    }).filter((x) => x.group);
  };
  SH.groupPeople = (group) => {
    const a = auth();
    return (((a && a.payload && a.payload.students) || []))
      .filter((s) => String(s.group || '').trim() === String(group || '').trim());
  };
  SH.groupNamesHtml = (group) => {
    if (!group) return '';
    const people = SH.groupPeople(group);
    if (!people.length) return '<p class="muted sm">' + t('tGroupEmpty') + '</p>';
    return '<p class="muted xs">' + esc(t('tGroupIn', { n: people.length })) + ': ' + people.map((s) => esc(s.name || '')).join(' · ') + '</p>';
  };
  SH.relIsOpen = (course, lecture) => {
    const r = API.releases() || {}; const k = course + '|' + lecture;
    if (Object.prototype.hasOwnProperty.call(r, k)) return /^(yes|true|1)$/i.test(String(r[k]));
    return String(lecture) === 'L1'; /* same fallback the student's gate uses */
  };
  SH.relHtml = () => {
    const groups = SH.relGroups();
    if (!SH.rel.course && groups.length) SH.rel.course = groups[0].group;
    const course = SH.rel.course, lecture = SH.rel.lecture;
    const open = SH.relIsOpen(course, lecture);
    const hasPass = !!API.passFor(SH.teacherId());
    const cOpts = groups.length
      ? groups.map((g) => '<option value="' + esc(g.group) + '"' + (g.group === course ? ' selected' : '') + '>' + esc(g.group) + (g.courses.length ? ' · ' + esc(g.courses.join(', ')) : '') + '</option>').join('')
      : '<option value="">' + esc(t('none')) + '</option>';
    const lOpts = [1, 2, 3, 4, 5, 6, 7].map((n) => '<option value="L' + n + '"' + ('L' + n === lecture ? ' selected' : '') + '>' + esc(t('sesTitle')) + ' ' + n + '</option>').join('');
    return '<section class="card pad"><p class="eyebrow">' + t('tRelease') + '</p>' +
      '<p class="muted sm">' + t('tReleaseNote') + '</p>' +
      '<div class="row"><label class="muted xs">' + t('tRelGroup') + '<select data-rel="course">' + cOpts + '</select></label>' +
      '<label class="muted xs">' + t('tRelLecture') + '<select data-rel="lecture">' + lOpts + '</select></label></div>' +
      '<p class="muted sm"><b>' + esc(course || '—') + ' · ' + esc(lecture) + '</b> · ' + (open ? t('tRelIsOpen') : t('tRelIsClosed')) + '</p>' +
      SH.groupNamesHtml(course) +
      (hasPass ? '' : '<p class="muted sm">' + t('tRelNoPass') + '</p>') +
      '<div class="row"><button class="btn primary" type="button" data-act="release" data-yes="yes"' + (open || !hasPass || SH.rel.busy ? ' disabled' : '') + '>' + t('tRelOpen') + '</button>' +
      '<button class="btn ghost" type="button" data-act="release" data-yes="no"' + (!open || !hasPass || SH.rel.busy ? ' disabled' : '') + '>' + t('tRelClose') + '</button></div>' +
      (SH.rel.note ? '<p class="muted sm">' + esc(SH.rel.note) + '</p>' : '') + '</section>';
  };
  /* the tracker: the sheet's own task rows for this group and lecture, never a made-up roster */
  SH.trk = { rows: null, key: '', note: '', busy: false };
  SH.loadTracker = async () => {
    const a = auth(); if (!a || a.role === 'student') return;
    const course = SH.rel.course, lecture = SH.rel.lecture;
    const g = (SH.relGroups().find((x) => x.group === course) || { courses: [] });
    const apiCourse = g.courses[0] || course; /* task rows carry the course, not the group */
    SH.trk.busy = true; SH.trk.note = t('tTrkWaiting'); SH.render();
    let out = null;
    try { out = await API.classProgress(apiCourse, lecture); } catch (e) { out = { error: 'network' }; }
    const declared = await SH.partsOf(apiCourse, lecture);
    SH.trk.parts = declared.length ? declared : PARTS().map((p) => p.key);
    SH.trk.total = SH.trk.parts.length;
    SH.trk.busy = false;
    if (!out || out.error) { SH.trk.rows = null; SH.trk.note = t('tTrkBad') + ' ' + ((out && out.error) || ''); SH.render(); return; }
    const by = {};
    (out.rows || []).forEach((r) => {
      const id = String(r.ID || r.id || '').trim(); if (!id) return;
      const st = String(r.Stage || r.stage || '').trim().toLowerCase();
      const done = String(r.Status || r.status || '').trim().toLowerCase() === 'done';
      const rec = by[id] || (by[id] = { stages: {}, best: null, audio: null, writing: null });
      let det = null; try { det = JSON.parse(String(r.Detail || r.detail || '{}')); } catch (e) {}
      if (det && det.audio) rec.audio = { url: String(det.audio), seconds: Number(det.seconds) || 0 };
      if (done && st) rec.stages[st] = true;
      const sc = Number(r.Score);
      const mx = Number(r.Max);
      /* the best score keeps the maximum it was out of: "3" alone cannot tell 3 of 10 from 3 of 100 */
      if (!isNaN(sc) && sc > 0 && (!rec.best || sc > rec.best.score)) rec.best = { score: sc, max: (isNaN(mx) ? 0 : mx) };
      if (st === 'writing') rec.writing = { text: String((det && det.text) || ''), score: (isNaN(sc) ? null : sc), max: (isNaN(mx) ? null : mx) };
    });
    SH.trk.rows = by; SH.trk.key = course + '|' + lecture; SH.trk.note = ''; SH.render();
  };
  /* the teacher's own written feedback for this lecture, when the sheet holds one */
  SH.trkFeedback = (person, lecture) => {
    try {
      const raw = person && person.homework && person.homework.hwFeedback;
      if (!raw) return '';
      const m = JSON.parse(String(raw));
      const v = m[lecture] || m[String(lecture).toUpperCase()] || '';
      return String(v || '').trim();
    } catch (e) { return ''; }
  };
  /* how many parts this session really has: read from the session's own content file, the same list the
     student's session shows, without running it here or touching the globals a student page is using */
  /* the home card counts the parts the session really declares. The declared list lives in the
     session's own content file, which the home screen has not loaded, so the total is fetched once
     and remembered; until it is known the card says how many are done and claims no total, which is
     better than a number that contradicts the session page. */
  SH.homeTotal = 0;
  SH.homeTotalKey = '';
  SH.fillHomeTotal = (course, lecture) => {
    const key = String(course || '') + '|' + String(lecture || '');
    if (SH.homeTotalKey === key && SH.homeTotal) return;
    SH.homeTotalKey = key;
    SH.partsOf(course, lecture).then((list) => {
      const n = (list || []).length;
      if (!n || SH.homeTotalKey !== key) return;
      SH.homeTotal = n;
      try { SH.render(); } catch (e) {}
    });
  };
  SH.partsOf = async (apiCourse, lecture) => {
    try {
      const lvl = LEVELS.levelOf(apiCourse), trk = LEVELS.trackOf(apiCourse);
      const n = +String(lecture || '').replace(/[^0-9]/g, '');
      const s = LEVELS.session(lvl, n, trk);
      if (!s || s.state !== 'built') return [];
      const r = await fetch(LEVELS.key(lvl, n, trk) + '.js?v=' + BUILD, { cache: 'no-store' });
      if (!r.ok) return 0;
      const m = /window\.STAGES\s*=\s*\[([\s\S]*?)\]/.exec(await r.text());
      /* split on commas rather than scanning for quoted pairs: a quoted-pair scan silently skipped one
         entry of this session's list, which made the home card read 0 of 9 over a ten-part session */
      return m ? m[1].split(',').map((x) => x.trim().replace(/^["']|["']$/g, '').trim()).filter((x) => /^[a-z]+$/.test(x)) : [];
    } catch (e) { return []; }
  };
  SH.trkHtml = () => {    const a = auth();
    const course = SH.rel.course, lecture = SH.rel.lecture;
    const people = SH.groupPeople(course);
    const loaded = SH.trk.rows && SH.trk.key === course + '|' + lecture;
    let list = '';
    if (!loaded) list = '<button class="btn ghost block" type="button" data-act="track"' + (SH.trk.busy ? ' disabled' : '') + '>' + t('tTrkLoad') + '</button>';
    else {
      const started = people.filter((x) => SH.trk.rows[String(x.id || x['Student ID'] || '').trim()]);
      /* the total is the parts this session actually declares, not a number written into the label */
      const parts = (SH.trk.parts && SH.trk.parts.length ? SH.trk.parts : PARTS().map((p) => p.key)).map((k) => stageBy(k)).filter(Boolean);
      const total = SH.trk.total || parts.length || 1;
      list = started.length
        ? '<ul class="sh-people">' + started.map((x) => {
            const rec = SH.trk.rows[String(x.id || x['Student ID'] || '').trim()];
            const n = Object.keys(rec.stages).length;
            const pl = rec.audio ? '<audio controls preload="none" src="/api/audio?url=' + encodeURIComponent(rec.audio.url) + '"></audio>' : '';
            const ln = rec.audio && rec.audio.seconds ? ' · ' + esc(rec.audio.seconds + 's') : '';
            const best = rec.best ? (rec.best.max ? t('tTrkBestOf', { n: rec.best.score, m: rec.best.max }) : t('tTrkBest', { n: rec.best.score })) : '';
            /* a part he has not done is named, so the teacher can see which one is missing, not just a smaller number */
            const names = t('tTrkPartNames') || {}; const miss = parts.filter((p) => !rec.stages[p.sheet]).map((p) => names[p.key] || p.key);
            const ml = miss.length && miss.length < total ? '<span class="muted xs">' + esc(t('tTrkMiss', { s: miss.join(' · ') })) + '</span>' : '';
            let w = '';
            if (rec.writing) {
              const ws = (rec.writing.score != null && rec.writing.max != null) ? t('tTrkScore', { n: rec.writing.score, m: rec.writing.max }) : '';
              const fb = SH.trkFeedback(x, lecture);
              const body = rec.writing.text ? '<p class="sh-wtext">' + esc(rec.writing.text) + '</p>' : '<p class="muted sm">' + t('tTrkWNone') + '</p>';
              w = '<details class="sh-w"><summary>' + t('tTrkWOpen') + (ws ? ' · ' + esc(ws) : '') + '</summary>' + body +
                (fb ? '<p class="muted xs"><b>' + esc(t('tTrkFeedback')) + ':</b> ' + esc(fb) + '</p>' : '') + '</details>';
            }
            return '<li><b>' + esc(x.name || x.Name || '') + '</b><span class="muted xs">' + en(x.id || x['Student ID'] || '') + ' · ' + esc(t('tTrkParts', { n: n, t: total })) + (best ? ' · ' + esc(best) : '') + ln + '</span>' + pl + ml + w + '</li>';
          }).join('') + '</ul>'
        : '<p class="muted sm">' + t('tTrkNone') + '</p>';
    }
    return '<section class="card pad"><p class="eyebrow">' + t('tTrk') + ' · ' + esc(course || '—') + ' · ' + esc(lecture) + '</p>' + list +
      (SH.trk.note ? '<p class="muted sm">' + esc(SH.trk.note) + '</p>' : '') + '</section>';
  };

  /* one write, then read the sheet back so the screen shows the row that is really there */
  SH.setRelease = async (yes) => {
    const a = auth();
    if (!a || a.role === 'student') return;
    const id = SH.teacherId();
    const course = SH.rel.course, lecture = SH.rel.lecture;
    if (!course || !lecture) return;
    SH.rel.busy = true; SH.rel.note = t('tRelSending'); SH.render();
    let out = null;
    try {
      out = await API.post({ action: 'setRelease', teacherId: id, teacherPass: API.passFor(id), course: course, lecture: lecture, released: yes ? 'yes' : 'no' });
    } catch (e) { out = { error: 'network' }; }
    SH.rel.busy = false;
    if (!out || out.error) { SH.rel.note = (out && out.error) || t('tRelFailed'); SH.render(); return; }
    try { await API.pullReleases(course); } catch (e) {}
    SH.rel.note = t('tRelSaved') + ' ' + course + ' · ' + lecture + ' · ' + (yes ? t('tRelIsOpen') : t('tRelIsClosed'));
    SH.render();
  };

  /* ---------- a student's take goes up to the site ---------- */
  /* One address per student per part, so a re-record replaces the old take instead of piling up.
     The address and its length ride along in the task row, which is what the teacher's list reads. */
  /* the kept takes belong to the student who recorded them, for the same reason the progress does:
     one device, several students, and a take must never appear under somebody else's name */
  const TK2 = () => 'el-plat-takes-' + (SH.studentId ? SH.studentId() : '') + '-v1';
  SH.takes = () => { try { return JSON.parse(localStorage.getItem(TK2()) || '{}') || {}; } catch (e) { return {}; } };
  SH.setTake = (key, rec) => { const all = SH.takes(); all[key] = rec; try { localStorage.setItem(TK2(), JSON.stringify(all)); } catch (e) {} };
  SH.uploadTake = async (key, blob, dur) => {
    const a = auth();
    if (!a || a.role !== 'student' || !blob) return;
    const id = String(a.student.id || '').trim();
    const group = String(a.student.group || a.student.course || '').trim();
    const m = /#\/session\/(\d+)/.exec(location.hash || '');
    const lecture = SH.lectureKey(m ? +m[1] : SH.sessionNow()); /* the session on screen, not the student's default */
    const safe = (x) => String(x || '').replace(/[^A-Za-z0-9._-]/g, '-').slice(0, 40);
    const path = 'recordings/' + safe(group) + '/' + safe(id) + '/' + safe(lecture) + '-' + safe(key) + '.webm';
    const buf = new Uint8Array(await blob.arrayBuffer());
    let bin = ''; for (let i = 0; i < buf.length; i++) bin += String.fromCharCode(buf[i]);
    let out = null;
    try {
      const r = await fetch('/api/audio', { method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: id, pass: API.passFor(id), path: path, type: blob.type || 'audio/webm', data: btoa(bin) }) });
      out = await r.json();
    } catch (e) { out = null; }
    if (!out || !out.ok || !out.url) return; /* the take stays on the device; nothing is lost */
    SH.setTake(key, { url: out.url, seconds: Math.round((dur || 0) * 10) / 10, at: new Date().toISOString() });
    /* the part was marked done the instant it finished, before the bytes landed: write the row again now, with the address */
    try { const stk = key.indexOf('sp-') === 0 ? 'speaking' : (key.indexOf('sh-') === 0 ? 'shadowing' : ''); if (stk) SH.onStageDone(stk); } catch (e) {}
    if (SH.render) SH.render();
  };

  /* ---------- the teacher ---------- */
  /* ---------- teacher games ----------
     The engine is loaded only for a session, so a teacher route must not reach for EL: this view is
     built from the shell's own helpers. The board is a small app of its own, served as static files
     under games/number-board/ and shown in a frame, which keeps its generic class names (.app, .tile,
     .btn) away from the platform's styles and keeps a fault in it away from the shell. */
  SH.games = (sub) => {
    const ar = L() === 'ar';
    if (sub !== 'number-board') {
      return bar({ back: '#/teacher', title: '<span>' + (ar ? 'الألعاب' : 'Games') + '</span>' }) +
        '<main class="page"><section class="s-head"><p class="eyebrow">' + (ar ? 'المعلم' : 'Teacher') + '</p><h1>' + (ar ? 'الألعاب' : 'Games') + '</h1></section>' +
        '<div class="stack"><a class="card pad game-link" href="#/teacher/games/number-board"><b>' +
        (ar ? 'لعبة لوحة الأرقام · FU4' : 'Number board · FU4') + '</b><span class="muted sm">' +
        (ar ? 'لعبة فرق للفصل: ١٤٠ سؤال من جلسات FU4 التلاتة.' : 'A class-time team board: 140 questions from the three built FU4 sessions.') +
        '</span></a></div></main>';
    }
    return bar({ back: '#/teacher/games', title: '<span>' + (ar ? 'لعبة لوحة الأرقام' : 'Number board') + '</span>' }) +
      '<main class="page wide"><div class="game-frame"><iframe src="games/number-board/index.html" title="' +
      (ar ? 'لعبة لوحة الأرقام' : 'Number board') + '" loading="eager" allow="fullscreen"></iframe></div></main>';
  };

  SH.teacher = () => {
    const a = auth();
    if (!a) { SH.go('#/welcome'); return ''; }
    if (a.role === 'student') { SH.go('#/home'); return ''; }
    const students = (a.payload && a.payload.students) || [];
    /* the panel shows the sheet's real state: pull the rows for the group on screen, once per group */
    if (SH.rel.course && SH._relPulledFor !== SH.rel.course) {
      SH._relPulledFor = SH.rel.course;
      API.pullReleases(SH.rel.course).then((r) => { if (r && Object.keys(r).length) SH.render(); }).catch(() => {});
    }
    return bar({ back: '#/home', title: '<span>' + t('tTitle') + '</span>', end: '<button class="icon-btn" type="button" data-act="signout" aria-label="' + esc(t('signOut')) + '">' + icon('user') + '</button>' }) +
      '<main class="page"><h1 class="el-hi">' + esc(a.teacher || a.payload.name || '') + '</h1>' +
      '<p class="muted sm">' + t('tNote') + '</p>' +
      SH.relHtml() + SH.trkHtml() +
      '<section class="card pad"><p class="eyebrow">' + (L() === 'ar' ? 'الألعاب' : 'Games') + '</p>' +
      '<a class="game-link" href="#/teacher/games/number-board"><b>' + (L() === 'ar' ? 'لعبة لوحة الأرقام · FU4' : 'Number board · FU4') + '</b>' +
      '<span class="muted sm">' + (L() === 'ar' ? 'لعبة فرق للفصل، المدرس بيقودها' : 'A class-time team board the teacher drives') + '</span></a></section>' +
      '<section class="card pad"><p class="eyebrow">' + t('tStudents') + ' · ' + students.length + '</p>' +
      (students.length ? '<ul class="sh-people">' + students.map((s) => '<li><b>' + esc(s.name || s.Name || '') + '</b>' +
        '<span class="muted xs">' + en(s.id || s['Student ID'] || '') + ' · ' + esc(s.course || s.Course || '') + '</span></li>').join('') + '</ul>'
        : '<p class="muted">' + t('none') + '</p>') +
      '</section></main>';
  };

  /* a stage finished: write it down here and queue it for the sheet. The score is the best attempt,
     when the stage has one; the lecture has none, so it goes in without a score. */
  SH.onStageDone = (key) => {
    const a = auth(); if (!a || a.role !== 'student') return;
    /* a preview walk is a review, not classwork: it stays on this device and never reaches his sheet */
    if (SH.preview()) return;
    const st = stageBy(key); if (!st) return;
    /* What carries a mark into the sheet, and what must not.
       grammar, vocabulary and reading record an attempt (right out of a fixed total), so their best
       attempt goes in as the score. The spaced retrieval part records an attempt the same way.
       Writing does NOT: its automatic mark (70 plus five per lesson phrase) is a quality hint about
       length and phrase use, and it belongs on the student's own page as feedback. Putting it in
       Score would mix a hint into the student's averages and misreport him, so writing lands as done
       with Score and Max empty and the paragraph itself in the detail for the teacher to judge.
       Do not "fix" the empty writing score by pushing that automatic mark in here. */
    let score = null, max = null;
    try {
      const rec = (window.EL && EL.S && EL.S.stages) ? EL.S.stages[key] : null;
      const tries = (rec && rec.attempts) || [];
      if (tries.length) { score = Math.max.apply(null, tries.map((x) => x.pct)); max = 100; }
    } catch (e) {}
    /* the recordings are keyed per question and per line, not per part: take the newest one that belongs to this part */
    let audio = null;
    const pre = st.sheet === 'speaking' ? 'sp-' : (st.sheet === 'shadowing' ? 'sh-' : '');
    if (pre) {
      const all = SH.takes(); let best = null;
      Object.keys(all).forEach((k) => { const t = all[k]; if (k.indexOf(pre) === 0 && t && t.url && (!best || String(t.at) > String(best.at))) best = t; });
      if (best) audio = { url: best.url, seconds: best.seconds };
    }
    /* the session on screen, not the student's default: a student in Session 2 must not have that work
       written against Session 1 in the teacher's sheet */
    const ms = /#\/session\/(\d+)/.exec(location.hash || '');
    const sessN = ms ? +ms[1] : SH.sessionNow();
    /* the paragraph itself rides along in the task row: the tracker is where the teacher reads it, and a
       score without the writing under it tells him nothing about the work */
    let paragraph = null;
    if (st.sheet === 'writing') {
      try {
        const w = (window.EL && EL.S && EL.S.stages && EL.S.stages.writing) ? EL.S.stages.writing : null;
        const txt = String((w && w.text) || '').trim();
        if (txt) paragraph = txt.slice(0, 3000);
      } catch (e) {}
    }
    API.saveTask({
      course: a.student.course || '', lecture: SH.lectureKey(sessN),
      stage: st.sheet, status: 'done', score: score, max: max,
      detail: JSON.stringify(Object.assign({ level: SH.level(), session: sessN, at: new Date().toISOString() }, (audio ? { audio: audio.url, seconds: audio.seconds } : {}), (paragraph ? { text: paragraph } : {})))
    });
  };

  /* the engine has its own language switch inside a stage; it tells the shell, so the two never disagree */
  SH.setLang = (l) => {
    SH.S.lang = (l === 'ar') ? 'ar' : 'en';
    saveLang();
    if (window.EL && EL.S) { EL.S.lang = SH.S.lang; EL.save(); }
    SH.render();
  };

  /* ---------- events ---------- */
  const err = (msg) => { const e = document.getElementById('lg-err'); if (e) { e.textContent = msg; e.hidden = false; } };

  /* The sheet holds every ID with a capital first letter. A child should never have to know that,
     so the field itself is tidied as they type, and the tidied value is what they see and what is sent. */
  const titleCase = (v) => { const s = String(v == null ? '' : v).trim(); return s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : ''; };
  /* an error that says the ID or the password did not match is the only kind a different spelling can fix */
  const caseFixable = (m) => { const s = String(m || ''); return /ID|كلمة المرور|password/i.test(s) && !/مش مفتوح|لسه مش/.test(s); };
  /* the script sometimes answers with a sentence written for the child, such as an account the office
     has not opened yet. That sentence is shown as it was written; the short credential answers keep
     the one honest line the app already has. */
  const serverSays = (m) => {
    const s = String(m || '').trim();
    if (!s || s.length < 20) return '';
    if (/غير موجود|كلمة المرور غير صحيحة|غير معروف/.test(s)) return '';
    return s;
  };
  document.addEventListener('input', (e) => {
    const el = e.target && e.target.closest ? e.target.closest('[data-lgnorm]') : null;
    if (!el) return;
    const v = el.value, n = titleCase(v);
    const atEnd = el.selectionStart == null || el.selectionStart === v.length;
    if (n !== v && atEnd) el.value = n;
    const e2 = document.getElementById('lg-err'); if (e2 && !e2.hidden) { e2.hidden = true; e2.textContent = ''; }
  });

  const signIn = async () => {
    const idEl = document.getElementById('lg-id'), passEl = document.getElementById('lg-pass');
    const typedId = (idEl || {}).value || '', typedPass = (passEl || {}).value || '';
    const id = titleCase(typedId), pass = titleCase(typedPass);
    if (!id || !pass) { err(t('lgNeed')); return; }
    if (idEl) idEl.value = id; /* the child sees exactly what will be sent */
    if (passEl) passEl.value = pass;
    let usedId = id, usedPass = pass;
    const btn = document.querySelector('[data-act="signin"]');
    if (btn) { btn.disabled = true; btn.textContent = '…'; }
    let out;
    try { out = await API.login(id, pass); } catch (e) { out = { error: 'offline' }; }
    /* if the office ever keeps a capital inside an ID, the exact typed spelling still gets its turn */
    if (out && out.error && caseFixable(out.error) && (typedId.trim() !== id || typedPass.trim() !== pass)) {
      try { out = await API.login(typedId.trim(), typedPass.trim()); } catch (e) { out = { error: 'offline' }; }
      if (out && !out.error) { usedId = typedId.trim(); usedPass = typedPass.trim(); if (idEl) idEl.value = usedId; }
    }
    if (btn) { btn.disabled = false; btn.textContent = t('lgGo'); }
    if (!out || out.error) { err(out && out.error === 'offline' ? t('netErr') : (serverSays(out.error) || t('lgErr'))); return; }
    API.rememberPass(String(usedId).trim(), String(usedPass).trim());
    try { sessionStorage.setItem('el-plat-tid', String(usedId).trim()); } catch (e) {}
    const a = out.auth;
    SH.go(a.role === 'student' ? '#/home' : '#/teacher');
    API.pullTasks();
    /* the sheet holds one release row per group, so the pull asks by the student's group */
    if (a.role === 'student') API.pullReleasesFor(API.releaseKeys(a.student));
  };

  document.addEventListener('change', (e) => {
    const s = e.target.closest('[data-rel]');
    if (!s) return;
    SH.rel[s.getAttribute('data-rel')] = s.value; SH.rel.note = ''; SH.trk.rows = null; SH.trk.note = ''; SH.render();
  });

  document.addEventListener('click', (e) => {
    const ex = e.target.closest('[data-ex]');
    if (ex) { SH.examAnswer(ex.getAttribute('data-ex')); return; }
    const fb = e.target.closest('[data-free]');
    if (fb) { const v = String(fb.getAttribute('data-free') || '').split(':'); SH.setFreeView(v[0], v[1]); SH.go('#/path'); return; }
    const b = e.target.closest('[data-act]');
    if (!b) return;
    const act = b.getAttribute('data-act');
    if (act === 'lang') { SH.setLang(L() === 'en' ? 'ar' : 'en'); }
    else if (act === 'signin') { signIn(); }
    else if (act === 'signout') { API.signOut(); SH.clearPreview(); SH.go('#/welcome'); }
    else if (act === 'queue-retry') { API.retryAll(); SH.toast(t('savingNow')); SH.render(); }
    else if (act === 'locked') { SH.toast(b.getAttribute('data-msg') || ''); }
    else if (act === 'ses-retry') { const n = +b.getAttribute('data-n') || SH.sessionNow(); SH.opening = true; SH.openSession(n).then(() => { SH.opening = false; }); }
    else if (act === 'preview') { SH.setPreview(+b.getAttribute('data-level') || 2); SH.go('#/home'); }
    else if (act === 'ownlevel') { SH.clearPreview(); SH.clearFreeView(); SH.go('#/home'); }
    else if (act === 'free-reset') { SH.resetThisSession(); }
    else if (act === 'free') { const v = String(b.getAttribute('data-free') || '').split(':'); SH.setFreeView(v[0], v[1]); SH.go('#/path'); }
    else if (act === 'release') { SH.setRelease(b.getAttribute('data-yes') === 'yes'); }
    else if (act === 'track') { SH.loadTracker(); }
    else if (act === 'exam-start') { SH.examStart(+b.getAttribute('data-level')); }
    else if (act === 'exam-submit') { SH.examSubmit(+b.getAttribute('data-level')); }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && document.getElementById('lg-pass') && document.activeElement && document.activeElement.id === 'lg-pass') signIn();
  });

  /* ---------- which levels really have an exam ----------
     A level's exam is a file of its own. Level 1 is one material in both tracks, so one file serves
     both. From level 2 on the prep track and the older-student track are different material, so the
     prep track reads exam-eb<level>.js and the older-student track reads exam-l<level>.js; a prep
     level with no file of its own falls back to the shared exam-l<level>.js, so nothing that already
     works moves. This asks the server which file is there, and the path screen draws the exam chip
     only for a level where one is. Nothing here is a hand-written list: the day a level's exam is
     written, its chip comes back on the next visit, and until then no student opens a dead door. */
  const EXOK = (SH._exOk = SH._exOk || {});      /* level -> the file that answered, or false */
  const EXPROBE = (SH._exProbe = SH._exProbe || {});
  const exTrack = () => {
    try { const fv = SH.freeView && SH.freeView(); if (fv && fv.track) return fv.track; } catch (e) {}
    try {
      const a = auth();
      const c = (a && a.student && (a.student.course || a.student.group)) || '';
      return (LEVELS.trackOf && c) ? LEVELS.trackOf(c) : '';
    } catch (e) { return ''; }
  };
  const exNames = (lvl) => {
    const out = [];
    /* A prep-track paper of its own is only reachable from the platform test account until Ahmed has
       read it. A real child falls through to the shared older-student paper, or to no chip at all
       where that file does not exist. Removing this one condition puts the paper back for everyone. */
    if (exTrack() === 'prep' && SH.freePass && SH.freePass()) out.push('exam-eb' + lvl + '.js');
    out.push('exam-l' + lvl + '.js');
    return out;
  };
  SH.examKnown = (lvl) => EXOK[lvl];
  SH.examProbe = (lvl) => {
    if (EXPROBE[lvl]) return EXPROBE[lvl];
    const names = exNames(lvl);
    const step = (i) => {
      if (i >= names.length) { EXOK[lvl] = false; return Promise.resolve(); }
      return fetch(names[i], { method: 'HEAD', cache: 'no-store' })
        .then((r) => { if (r.ok) { EXOK[lvl] = names[i]; return; } return step(i + 1); })
        .catch(() => step(i + 1));
    };
    EXPROBE[lvl] = Promise.resolve(step(0)).then(() => { delete EXPROBE[lvl]; });
    return EXPROBE[lvl];
  };
  SH.examProbeAll = (levels) => {
    const unknown = levels.filter((l) => EXOK[l] === undefined);
    if (!unknown.length) return;
    Promise.all(unknown.map(SH.examProbe)).then(() => { if (levels.some((l) => !!EXOK[l])) SH.render(); });
  };

  /* ---------- the level exam ---------- */
  /* One exam per level, its own small record. It lives in localStorage beside the student, so the path
     screen can show it without loading the whole stage engine. */
  const EXKEY = 'el-exam-v1';
  const exAll = () => { try { return JSON.parse(localStorage.getItem(EXKEY) || '{}') || {}; } catch (e) { return {}; } };
  const exPut = (o) => { try { localStorage.setItem(EXKEY, JSON.stringify(o)); } catch (e) {} };
  SH.examOf = (lvl) => exAll()[lvl] || null;
  SH.examPassed = (lvl) => { const e = SH.examOf(lvl); return !!(e && e.pass); };
  SH.loadExam = async (lvl) => {
    if (EXOK[lvl] === undefined) await SH.examProbe(lvl);
    const file = EXOK[lvl];
    if (!file) { SH.render(); return; }
    try { await inject(file); SH.render(); }
    catch (e) { EXOK[lvl] = false; SH.render(); }
  };
  SH.examLeft = (E, st) => {
    if (!st || !st.startedAt) return E.minutes * 60;
    return Math.max(0, E.minutes * 60 - Math.floor((Date.now() - st.startedAt) / 1000));
  };
  SH.examStart = (lvl) => {
    const all = exAll(), st = all[lvl] || {};
    all[lvl] = { startedAt: Date.now(), ans: {}, done: false, attempt: (st.attempt || 0) + 1 };
    exPut(all); SH.go('#/exam/' + lvl); SH.render();
  };
  SH.examAnswer = (key) => {
    const E = window.EXAM; if (!E) return;
    const p = key.split(':'); const qid = p[0], oi = +p[1];
    const all = exAll(), st = all[E.level];
    if (!st || st.done) return;
    st.ans = st.ans || {}; st.ans[qid] = oi; exPut(all);
    const y = window.scrollY; SH.render(); window.scrollTo(0, y);
  };
  SH.examSubmit = (lvl) => {
    const E = window.EXAM; if (!E) return;
    const all = exAll(), st = all[lvl] || {};
    const answered = E.qs.filter((q) => st.ans && st.ans[q.id] != null).length;
    if (answered < E.qs.length) { SH.toast(t('exNeedAll')); return; }
    SH.examGrade(lvl, false);
  };
  SH.examGrade = (lvl, timedOut) => {
    const E = window.EXAM; const all = exAll(), st = all[lvl] || {};
    const right = E.qs.filter((q) => st.ans && st.ans[q.id] === q.a).length;
    const pct = Math.round((right / E.qs.length) * 100);
    const pass = pct >= Math.round(E.pass * 100);
    all[lvl] = Object.assign({}, st, { done: true, score: right, pct: pct, pass: pass, at: Date.now(), timedOut: !!timedOut });
    exPut(all);
    if (pass && window.EL && EL.S) { EL.S.levelDone = true; if (EL.sealsCheck) EL.sealsCheck(); if (EL.save) EL.save(); }
    const y = window.scrollY; SH.render(); window.scrollTo(0, y);
  };
  SH.exam = (lvlArg) => {
    const lvl = +lvlArg || SH.level();
    const E = window.EXAM;
    const back = bar({ back: '#/path', title: '<span>' + esc(SH.levelName(lvl)) + ' · ' + esc(t('exName')) + '</span>' });
    if (SH.examKnown(lvl) === false) return back + '<main class="page"><h1 class="sh-h1">' + esc(SH.levelName(lvl)) + '</h1><p class="lead">' +
      esc(L() === 'ar' ? 'مفيش امتحان للمستوى ده لحد دلوقتي. الجلسات مفتوحة، والامتحان هيتفتح لما يتكتب.' : 'There is no exam for this level yet. Its sessions are open; the exam opens when it is written.') +
      '</p><a class="btn primary block" href="#/path">' + esc(t('pthTitle')) + '</a></main>';
    if (!E || E.level !== lvl) return back + '<main class="page"><p class="muted">' + esc(t('exLoading')) + '…</p></main>';
    const st = SH.examOf(lvl) || {};
    const head = '<main class="page"><h1 class="sh-h1">' + esc((E.title && (E.title[L()] || E.title.en)) || (t('exTitle') + ' ' + lvl)) + '</h1>';

    /* not started, or finished and looking at the result */
    if (!st.startedAt || st.done) {
      if (st.done) {
        const good = st.pass;
        return back + head +
          '<div class="ex-score ' + (good ? 'ok' : 'no') + '"><b>' + st.pct + '%</b><small>' + esc(t('exScore')) + ' · ' + st.score + '/' + E.qs.length + '</small></div>' +
          '<p class="' + (good ? 'ok-t' : 'no-t') + '">' + esc(good ? t('exPassed', { n: SH.levelName(lvl) }) : t('exFailed', { n: Math.round(E.pass * 100) })) + '</p>' +
          (st.timedOut ? '<p class="muted sm">' + esc(t('exOut')) + '</p>' : '') +
          '<h2 class="sh-h2">' + esc(t('exReview')) + '</h2>' +
          E.qs.map((q, i) => {
            const mine = st.ans ? st.ans[q.id] : null;
            const right = mine === q.a;
            return '<div class="ex-rv ' + (right ? 'ok' : 'no') + '"><p class="qn">' + (i + 1) + '. ' + esc(q.q) + '</p>' +
              '<p class="muted sm">' + esc(t('exYour')) + ': ' + esc(mine == null ? t('exNoAns') : q.o[mine]) + '</p>' +
              (right ? '' : '<p class="muted sm">' + esc(t('exRight')) + ': ' + esc(q.o[q.a]) + '</p>') +
              '<p class="why ' + (right ? 'ok' : 'no') + '">' + esc((q.why && (q.why[L()] || q.why.en)) || '') + '</p></div>';
          }).join('') +
          '<a class="btn ghost block" href="#/exam/' + lvl + '" data-act="exam-start" data-level="' + lvl + '">' + esc(t('exAgain')) + '</a></main>';
      }
      return back + head +
        '<p class="lead">' + esc((E.lead && (E.lead[L()] || E.lead.en)) || '') + '</p>' +
        '<ul class="notes"><li>' + E.minutes + ' ' + esc(t('exMin')) + '</li><li>' + E.qs.length + ' ' + esc(t('exQs')) + '</li><li>' + esc(t('exPass', { n: Math.round(E.pass * 100) })) + '</li></ul>' +
        '<a class="btn primary block" href="#/exam/' + lvl + '" data-act="exam-start" data-level="' + lvl + '">' + esc(t('exStart')) + '</a></main>';
    }

    /* running */
    const left = SH.examLeft(E, st);
    if (left <= 0) { setTimeout(() => SH.examGrade(lvl, true), 0); }
    const answered = E.qs.filter((q) => st.ans && st.ans[q.id] != null).length;
    const mm = Math.floor(left / 60), ss = left % 60;
    return back + head +
      '<div class="ex-bar"><span class="ex-clock" id="ex-clock">' + esc(t('exTime')) + ' ' + mm + ':' + (ss < 10 ? '0' + ss : ss) + '</span>' +
      '<span class="muted sm">' + esc(t('exAnswered', { a: answered, b: E.qs.length })) + '</span></div>' +
      (E.preamble ? '<div class="ex-pre"><b>' + esc(t('exRead')) + '</b><p>' + esc(E.preamble) + '</p></div>' : '') +
      E.qs.map((q, i) => {
        const mine = st.ans ? st.ans[q.id] : null;
        return '<div class="ex-q"><p class="qn">' + (i + 1) + '. ' + esc(q.q) + '</p>' +
          '<div class="opts">' + q.o.map((o, oi) => '<button type="button" class="opt ' + (mine === oi ? 'on' : '') + '" data-ex="' + q.id + ':' + oi + '">' + esc(o) + '</button>').join('') + '</div></div>';
      }).join('') +
      '<button class="btn primary block" type="button" data-act="exam-submit" data-level="' + lvl + '">' + esc(t('exSubmit')) + ' (' + answered + '/' + E.qs.length + ')</button></main>';
  };
  /* the clock ticks on its own: the page is not re-rendered every second */
  SH.examTick = () => {
    const el = document.getElementById('ex-clock'); if (!el) return;
    const E = window.EXAM; if (!E) return;
    const st = SH.examOf(E.level); if (!st || st.done) return;
    const left = SH.examLeft(E, st);
    const mm = Math.floor(left / 60), ss = left % 60;
    el.textContent = t('exTime') + ' ' + mm + ':' + (ss < 10 ? '0' + ss : ss);
    if (left <= 0) SH.examGrade(E.level, true);
  };
  setInterval(SH.examTick, 1000);

  SH.boot = () => {
    document.documentElement.lang = L();
    document.documentElement.dir = L() === 'ar' ? 'rtl' : 'ltr';
    API.onChange = () => { if (!stageRoute(SH.route())) SH.render(); };
    window.addEventListener('hashchange', () => SH.render());
    if (!location.hash) location.replace('#/' + (auth() ? 'home' : 'welcome'));
    SH.render();
    API.flush();
    if (auth() && auth().role === 'student') { API.pullTasks(); }
  };
})();
