/* English Land prototype: map, session, study, prep, teacher, tools */
(function () {
  const EL = window.EL, { t, L, esc, en, icon } = EL;
  const C = window.COURSE, STAGES = EL.liveStages();
  /* a count of one reads as one: every {n} label asks here, so "1 short point" and "1 question" are right */
  const tp = (k, n, vars) => t(Number(n) === 1 ? k + '1' : k, Object.assign({ n }, vars || {}));
  /* the part number comes from where the part sits in this session, never from a typed number */
  const stageOf = (key) => t('stageOf', { n: (STAGES.indexOf(key) + 1) || 1, t: STAGES.length });
  EL.stageOf = stageOf;
  Object.assign(EL.T.en, {
    unrel: 'Not released yet', unrelBody: 'Your teacher opens each lecture after the live class, so nobody works ahead. You will see it here as soon as it is released.', unrelPeek: 'What is in this session', released: 'Released', ready: 'Not yet started', waiting: 'Waiting for your teacher',
    s2Prepared: 'You are prepared. Your teacher releases Session 2 before the class.', lockedPrev: 'Opens after the session before it',
    release: 'Release lectures', releaseSub: 'Open a lecture to a group by hand. Students cannot enter before.', group: 'Group', groupName: 'Level 2 · Thursday evening', releaseNow: 'Release to the group', holdBack: 'Hold back', releasedOn: 'Released to the group', notReleased: 'Not released', roster: 'Students in this group', since: 'Since release', students: 'students',
    stagesShort: 'stages', notOpened: 'Has not opened it', finished: 'Finished', lastDone: 'Last: {s}', you: 'you', tracker: 'Tracker', sampleRoster: 'The other students are sample data.',
    prVideoQs: 'Questions on the video', prWatchFirst: 'Watch the video first, then answer.', tabsPath: 'Path', stageNow: 'Next: {s}', openSession: 'Open session', sessionReady: 'Released. Not started.', sessionUnrel: 'Not released yet', sessionLockedPrev: 'Locked', waitingRel: 'Waiting for release', viewTeacher: 'Teacher', back2map: 'Map', gatesDone: '{n} of 9',
    s2Pending: 'Session 2 is prepared but your teacher has not released it yet.', teacherTitle: 'Teacher', releaseTab: 'Release', trackerTab: 'Tracker', released2: 'Released',
    lsStep: 'Step {a} of {b}', lsPreTitle: 'How words join', lsPreSub: '{n} short points, with sound', lsPreSub1: '{n} short point, with sound', lsAudioTitle: 'The conversation', lsAudioSub: 'One conversation, two speakers', lsQTitle: '{n} questions', lsQTitle1: '{n} question', lsQSub: '{a} of {b} answered', lsStart: 'Start', lsHear: 'Hear the conversation', lsTwice: 'Play it twice: first with your eyes closed, then with the transcript.', lsQuestions: 'Go to the questions', lsHeard: 'I heard it', lsPoint: 'Point {a} of {b}', lsNextPoint: 'Next point', lsTryFirst: 'The transcript is here if you need it, but try the questions first.', lsPreDone: 'Go to the conversation', lsAllAnswered: 'Answer all {n} to finish.', lsCantHear: 'I cannot hear it', lsCantHearNote: 'If the recording will not play on your connection, press this once and the questions open. Your teacher sees that you used it.', lsGateNote: 'The questions open when you have heard the conversation, or from 80 per cent of it. If you cannot hear it, use the button.', lsUnlockedTag: 'opened without hearing', lsDlgNote: 'You do not have to understand every word. Listen for what you just learned.', devOnly: 'Progress is saved on this device only for now.', encHow: 'How points, streak and seals work', encPts: 'Points: 20 for the lecture, 10 for each of the other eight parts. A whole lecture is 100.', encStreak: 'Streak: a day counts when you finish at least one part. Miss a day and it goes back to one.', encSeals: 'Seals: one for finishing a lecture, one for finishing a level, one for a seven-day streak.', wlEyebrow: 'English Land Academy', wlH1: 'English, in the order your class actually runs.', wlLead: 'Sixteen levels from A1 to B2. Each lecture opens after the live class, so nobody works ahead.', wlSignin: 'Sign in', wlDemo: 'See a lecture', wlBands: 'The path', wlP1: 'A live class first, then the lecture opens.', wlP2: 'Every answer shows the reason.', wlP3: 'Your teacher sees what you finished.', wlFoot: 'Design prototype. Sample data, not a live class.',
      lgH1: 'Sign in', lgSub: 'Your teacher gives you your login.', lgEmail: 'Email', lgPass: 'Password', lgGo: 'Sign in', lgHint: 'Forgot it? Ask your teacher.',
      hbTitle: 'My class', hbHi: 'Welcome back', hbLevelSub: 'Second of four levels in A1', hbNext: 'Next', hbGo: 'Continue', hbClass: 'Live class', hbClassV: 'Thursday, 7 pm', hbThisWeek: 'This week', hbThisWeekV: '{n} parts finished'
  });
  Object.assign(EL.T.ar, {
    unrel: 'لم تُفتح بعد', unrelBody: 'يفتح معلمك كل محاضرة بعد الحصة المباشرة حتى لا يتقدم أحد على الصف. ستظهر لك هنا فور فتحها.', unrelPeek: 'ما في هذه الجلسة', released: 'مفتوحة', ready: 'لم تبدأ بعد', waiting: 'بانتظار معلمك',
    s2Prepared: 'أنت مستعد. سيفتح معلمك الجلسة 2 قبل الحصة.', lockedPrev: 'تفتح بعد الجلسة التي قبلها',
    release: 'فتح المحاضرات', releaseSub: 'افتح محاضرة لمجموعة بيدك. لا يستطيع الطلاب الدخول قبل ذلك.', group: 'المجموعة', groupName: 'المستوى 2 · مساء الخميس', releaseNow: 'افتح للمجموعة', holdBack: 'أوقف الفتح', releasedOn: 'مفتوحة للمجموعة', notReleased: 'لم تُفتح', roster: 'طلاب هذه المجموعة', since: 'منذ الفتح', students: 'طلاب',
    stagesShort: 'مراحل', notOpened: 'لم يفتحها', finished: 'أنهى', lastDone: 'آخر مرحلة: {s}', you: 'أنت', tracker: 'المتابعة', sampleRoster: 'باقي الطلاب بيانات تجريبية.',
    prVideoQs: 'أسئلة على الفيديو', prWatchFirst: 'شاهد الفيديو أولاً ثم أجب.', tabsPath: 'المسار', stageNow: 'التالي: {s}', openSession: 'افتح الجلسة', sessionReady: 'مفتوحة. لم تبدأ.', sessionUnrel: 'لم تُفتح بعد', sessionLockedPrev: 'مغلقة', waitingRel: 'بانتظار الفتح', viewTeacher: 'المعلم', back2map: 'الخريطة', gatesDone: 'أُنجز {n} من 9',
    s2Pending: 'الجلسة 2 جاهزة لكن معلمك لم يفتحها بعد.', teacherTitle: 'المعلم', releaseTab: 'الفتح', trackerTab: 'المتابعة', released2: 'مفتوحة',
    lsStep: 'الخطوة {a} من {b}', lsPreTitle: 'كيف تتصل الكلمات', lsPreSub: '{n} نقاط قصيرة مع الصوت', lsPreSub1: '{n} نقطة قصيرة مع الصوت', lsAudioTitle: 'المحادثة', lsAudioSub: 'محادثة واحدة، متحدثان', lsQTitle: '{n} أسئلة', lsQTitle1: '{n} سؤال', lsQSub: 'تمت الإجابة عن {a} من {b}', lsStart: 'ابدأ', lsHear: 'استمع إلى المحادثة', lsTwice: 'شغّلها مرتين: الأولى وأعينك مغلقة، والثانية مع النص.', lsQuestions: 'إلى الأسئلة', lsHeard: 'سمعتها', lsPoint: 'النقطة {a} من {b}', lsNextPoint: 'النقطة التالية', lsTryFirst: 'النص موجود إن احتجته، لكن جرّب الأسئلة أولاً.', lsPreDone: 'إلى المحادثة', lsAllAnswered: 'أجب عن الأسئلة {n} لتنهي.', lsCantHear: 'مش قادر أسمعها', lsCantHearNote: 'لو التسجيل مش بيشتغل على النت عندك، اضغط هنا مرة واحدة والأسئلة هتفتح. معلمك هيشوف إنك استخدمتها.', lsGateNote: 'الأسئلة تفتح لما تسمع المحادثة، أو من 80 بالمية منها. ولو مش قادر تسمعها، استخدم الزرار.', lsUnlockedTag: 'فُتحت من غير سماع', lsDlgNote: 'لا يجب أن تفهم كل كلمة. استمع إلى ما تعلمته الآن.', devOnly: 'يُحفظ تقدمك على هذا الجهاز فقط في الوقت الحالي.', encHow: 'كيف تعمل النقاط والأيام والأختام', encPts: 'النقاط: 20 للمحاضرة و10 لكل جزء من الأجزاء الثمانية الأخرى. المحاضرة كاملة 100.', encStreak: 'الأيام: يُحسب اليوم إذا أنهيت جزءاً واحداً على الأقل. لو فاتك يوم يعود العداد إلى واحد.', encSeals: 'الأختام: ختم للمحاضرة وختم للمستوى وختم لسبعة أيام متتالية.', wlEyebrow: 'أكاديمية إنجلش لاند', wlH1: 'إنجليزي بترتيب حصتك.', wlLead: 'ستة عشر مستوى من A1 إلى B2. تُفتح كل محاضرة بعد الحصة المباشرة حتى لا يتقدم أحد.', wlSignin: 'تسجيل الدخول', wlDemo: 'شاهد محاضرة', wlBands: 'المسار', wlP1: 'حصة مباشرة أولاً، ثم تُفتح المحاضرة.', wlP2: 'كل إجابة معها سببها.', wlP3: 'معلمك يرى ما أنهيته.', wlFoot: 'نموذج تصميم. بيانات تجريبية وليست حصة فعلية.',
      lgH1: 'تسجيل الدخول', lgSub: 'معلمك هو من يعطيك بيانات الدخول.', lgEmail: 'البريد', lgPass: 'كلمة المرور', lgGo: 'دخول', lgHint: 'نسيتها؟ اسأل معلمك.',
      hbTitle: 'فصلي', hbHi: 'أهلاً بعودتك', hbLevelSub: 'الثاني من أربعة مستويات في A1', hbNext: 'التالي', hbGo: 'متابعة', hbClass: 'الحصة المباشرة', hbClassV: 'الخميس، 7 مساءً', hbThisWeek: 'هذا الأسبوع', hbThisWeekV: 'أنهيت {n} أجزاء'
  });

  const V = EL.views;
  const S = () => EL.S;
  const stageList = () => STAGES;
  const pctStr = (n) => n + '%';

  /* ---------- skills & learned ---------- */
  const BASE = { speaking: 44, writing: 40, reading: 52, listening: 50 };
  const best = (st) => (((S().stages[st] && S().stages[st].attempts) || []).length ? Math.max(...S().stages[st].attempts.map((a) => a.pct)) : null);
  EL.skills = () => {
    const st = S().stages, ls = window.LISTEN.qs;
    const ans = Object.keys(st.listen.ans).length;
    const lcorrect = ls.filter((c) => st.listen.ans[c.id] === c.a).length;
    const ev = {
      listening: (ans ? EL.pct(lcorrect, ls.length) : null),
      reading: (() => { const xs = [best('reading'), best('grammar'), best('vocab')].filter((x) => x != null); return xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : null; })(),
      writing: st.writing.result ? st.writing.result.score : null,
      speaking: (() => {
        const n = Object.keys(st.speaking.answers).length, sh = Object.values(st.shadowing.takes).reduce((a, b) => a + Math.min(b, 2), 0);
        return n || sh ? Math.min(100, 50 + Math.round(25 * n / 6) + Math.round(20 * sh / 6)) : null;
      })()
    };
    const out = {};
    for (const k in BASE) out[k] = { base: BASE[k], now: ev[k] == null ? BASE[k] : Math.round(0.4 * BASE[k] + 0.6 * ev[k]) };
    return out;
  };
  const LEARNED = [
    ['lecture', { en: 'I can name four things people do for fun: go to the movies, eat out, go to a club, go on the Internet.', ar: 'أستطيع تسمية أربعة أشياء يفعلها الناس للترفيه: الذهاب إلى السينما والأكل خارج المنزل والذهاب إلى نادٍ وتصفح الإنترنت.' }],
    ['vocab', { en: 'I can say how often: every night, once or twice a week, only on special occasions.', ar: 'أستطيع أن أقول كم مرة: كل ليلة، مرة أو مرتين في الأسبوع، في المناسبات الخاصة فقط.' }],
    ['grammar', { en: 'I can ask "How often…?", "When…?", "Where…?" and "Who…with?" using do and does.', ar: 'أستطيع أن أسأل بـ How often وWhen وWhere وWho…with باستخدام do وdoes.' }],
    ['reading', { en: 'I can read a short text and work out what the writer means without it being said.', ar: 'أستطيع قراءة نص قصير واستنتاج ما يقصده الكاتب دون أن يقوله صراحة.' }],
    ['writing', { en: 'I can write a paragraph of ten sentences about my free time.', ar: 'أستطيع كتابة فقرة من عشر جمل عن وقت فراغي.' }],
    ['speaking', { en: 'I can talk about my week for twenty seconds or more.', ar: 'أستطيع الحديث عن أسبوعي لمدة دقيقة كاملة.' }],
    ['shadowing', { en: 'I can say "How often do you go out?" with natural rhythm.', ar: 'أستطيع قول "How often do you go out?" بإيقاع طبيعي.' }],
    ['prep', { en: 'I know five frequency words, from always to never, and the video for Session 2.', ar: 'أعرف خمس كلمات للتكرار، من always إلى never.' }]
  ];

  /* ---------- WELCOME / LOGIN / HOME ---------- */
  V.welcome = () => `<main class="el-land">
    <header class="el-land-top"><span class="brand">${EL.logo()}</span>${EL.langBtn()}</header>
    <section class="el-hero">
      <p class="eyebrow">${t('wlEyebrow')}</p>
      <h1 class="el-hero-h">${t('wlH1')}</h1>
      <p class="lead">${t('wlLead')}</p>
      <div class="el-actions">
        <a class="btn primary lg" href="#/login"><span>${t('wlSignin')}</span>${icon('right', 'flip')}</a>
      </div>
    </section>
    <section class="el-bands" aria-label="${esc(t('wlBands'))}">
      ${C.bands.map((b) => `<div class="el-band ${b.now ? 'now' : ''}"><b>${b.band}</b><small>${b.levels}</small></div>`).join('')}
    </section>
    <ul class="el-points">
      <li><span class="el-dot"></span><span>${t('wlP1')}</span></li>
      <li><span class="el-dot"></span><span>${t('wlP2')}</span></li>
      <li><span class="el-dot"></span><span>${t('wlP3')}</span></li>
    </ul>
    <p class="muted xs el-foot">${t('wlFoot')}</p>
  </main>`;

  V.login = () => `<main class="el-login">
    <a class="icon-btn el-back" href="#/welcome" aria-label="${esc(t('back'))}">${icon('left', 'flip')}</a>
    <div class="el-login-card">
      <span class="brand">${EL.logo()}</span>
      <h1>${t('lgH1')}</h1>
      <p class="muted sm">${t('lgSub')}</p>
      <label class="el-field"><span>${t('lgEmail')}</span><input type="email" autocomplete="username" placeholder="name@example.com" dir="ltr"></label>
      <label class="el-field"><span>${t('lgPass')}</span><input type="password" autocomplete="current-password" placeholder="........" dir="ltr"></label>
      <button class="btn primary lg block" type="button" data-login="1">${t('lgGo')}</button>
      <p class="muted xs">${t('lgHint')}</p>
    </div>
    ${EL.langBtn()}
  </main>`;

  V.home = () => {
    const cur = EL.currentStage(), n = EL.doneCount();
    const next = cur || 'prep';
    return `${EL.bar({ title: `<span>${t('hbTitle')}</span>` })}
    <main class="page">
      <h1 class="el-hi">${t('hbHi')}</h1>
      <section class="card pad el-level">
        <div class="el-level-top"><span class="el-badge">A1</span><div><b>${t('level2')}</b><small class="muted">${t('hbLevelSub')}</small></div></div>
        <div class="el-meter"><i style="width:${EL.pct(n, STAGES.length)}%"></i></div>
        <p class="muted sm">${t('stagesDone', { n })}</p>
      </section>
      <section class="card pad el-next">
        <p class="eyebrow">${t('hbNext')}</p>
        <h2 class="h3">${EL.stageName(next)}</h2>
        <p class="muted sm">${esc(t('sd_' + next))}</p>
        <a class="btn primary" href="#/session/${EL.SKEY}${EL.doneCount() ? '/' + next : ''}"><span>${t('hbGo')}</span>${icon('right', 'flip')}</a>
      </section>
      <ul class="el-facts">
        <li><b>${t('hbClass')}</b><span>${t('hbClassV')}</span></li>
        <li><b>${t('hbThisWeek')}</b><span>${t('hbThisWeekV', { n })}</span></li>
      </ul>
      <a class="btn ghost block" href="#/path">${t('toMap')}</a>
    </main>`;
  };

  /* ---------- MAP ---------- */
  const tabs = (cur) => `<nav class="tabs" aria-label="Map">${['path', 'progress', 'learned'].map((k) => `<a class="tab ${cur === k ? 'on' : ''}" href="#/path/${k}" ${cur === k ? 'aria-current="page"' : ''}>${t(k === 'path' ? 'path' : k === 'progress' ? 'progress' : 'learned')}</a>`).join('')}</nav>`;

  function cefr() {
    return `<ol class="bands" aria-label="CEFR">${C.bands.map((b) => {
      const tag = b.now ? t('bandNow', { n: b.now }) : b.sixMonth ? t('band6') : b.goal ? t('bandGoal') : '';
      const cls = b.now ? 'now' : b.sixMonth ? 'goal6' : b.goal ? 'goal' : 'next';
      return `<li class="bd ${cls}"><div class="bd-h"><b>${b.band}</b><small>${esc(tag)}</small></div>
        <div class="bd-l">${b.levels.map((n) => `<span class="lv ${b.now === n ? 'on' : ''} ${b.now && n < b.now ? 'past' : ''}">${n}</span>`).join('')}</div></li>`;
    }).join('')}</ol>`;
  }
  const optsFor = (key, arr, render) => EL.order(key, arr.length).map((i) => render(arr[i], i)).join('');
  const gatesBar = (n) => { const done = n === 1 ? EL.doneCount() : 0; return `<span class="gates" aria-label="${esc(t('gatesDone', { n: done }))}">${STAGES.map((s, i) => `<i class="${i < done ? 'on' : ''}"></i>`).join('')}</span>`; };
  function sessionRow(s) {
    const st = EL.sessionState(s.n);
    const label = { unreleased: t('sessionUnrel'), locked: t('sessionLockedPrev'), ready: t('sessionReady'), progress: t('inProgress'), done: t('done') }[st];
    const rowIcon = st === 'done' ? icon('check') : st === 'locked' || st === 'unreleased' ? icon('lock') : String(s.n);
    const href = s.n <= 2 ? `#/session/${s.n}` : '';
    const inner = `<span class="sn ${st}">${rowIcon}</span><span class="sr-main"><b>${esc(L(s.title))}</b><small>${esc(label)}${s.n === 2 && st === 'unreleased' ? ' · ' + t('waitingRel') : ''}</small>${s.n === 1 && st !== 'unreleased' ? gatesBar(1) : ''}</span><span class="sr-end">${icon('right', 'flip')}</span>`;
    if (!href) return `<li><button class="srow disabled" type="button" data-act="locked" data-msg="${esc(t('opensAfter', { n: s.n - 1 }))}">${inner}</button></li>`;
    return `<li><a class="srow ${st}" href="${href}">${inner}</a></li>`;
  }
  function chart() {
    const pts = S().hist.slice(-9), W = 340, H = 170, pad = 28;
    const x = (i) => pad + (i * (W - pad * 2)) / Math.max(1, pts.length - 1);
    const y = (v) => H - 24 - ((v - 30) / 70) * (H - 48);
    const line = pts.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)},${y(p.score).toFixed(1)}`).join(' ');
    const pass = y(70);
    const last = pts[pts.length - 1];
    return `<svg class="chart" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('scoreTrend'))}" dir="ltr">
      <line x1="${pad}" x2="${W - pad}" y1="${pass}" y2="${pass}" class="pass"/><text x="${W - pad}" y="${pass - 5}" text-anchor="end" class="ct">${esc(t('passMark'))} 70</text>
      <path d="${line}" class="ln"/>
      ${pts.map((p, i) => `<circle cx="${x(i)}" cy="${y(p.score)}" r="${i === pts.length - 1 ? 5 : 3.5}" class="${p.seed ? 'pt seed' : 'pt'}"/>`).join('')}
      <text x="${x(pts.length - 1)}" y="${y(last.score) - 11}" text-anchor="end" class="ct strong">${last.score}</text>
      ${pts.map((p, i) => `<text x="${x(i)}" y="${H - 6}" text-anchor="middle" class="ct">${esc(p.label.length > 8 ? p.label.slice(0, 8) : p.label)}</text>`).join('')}
    </svg>`;
  }
  V.map = (tab) => {
    tab = ['path', 'progress', 'learned'].includes(tab) ? tab : 'path';
    const cur = EL.currentStage();
    const sess = EL.sessionState(1);
    let cta = '';
    if (sess === 'unreleased') cta = `<a class="btn primary lg" href="#/session/${EL.SKEY}">${icon('lock')}<span>${t('unrel')}</span></a>`;
    else if (EL.sessionDone()) cta = `<a class="btn primary lg" href="#/session/${EL.SKEY}/complete"><span>${t('doneTitle')}</span>${icon('right', 'flip')}</a>`;
    else cta = `<a class="btn primary lg" href="#/session/${EL.SKEY}${cur && EL.doneCount() ? '/' + cur : ''}"><span>${EL.doneCount() ? t('stageNow', { s: EL.stageName(cur) }) : t('start') + ' · ' + t('session') + ' 1'}</span>${icon('right', 'flip')}</a>`;
    let body = '';
    if (tab === 'path') {
      body = `<section class="card pad"><h2 class="h3">${t('yourPath')}</h2>${cefr()}<p class="muted sm">${t('levelNowSub')}</p></section>
      <div class="stats quiet"><div><b>${S().points}</b><small>${t('points')}</small></div><div><b>${S().streakN || 0}</b><small>${t('streak')}</small></div><div><b>${S().seals.length}/3</b><small>${t('seals')}</small></div></div>
      <details class="tr quiet"><summary>${t('encHow')}</summary><div class="tr-b"><p>${t('encPts')}</p><p>${t('encStreak')}</p><p>${t('encSeals')}</p></div></details>
      <section><h2 class="h3 sec">${t('sevenSessions')}</h2><ol class="sessions">${C.sessions.map(sessionRow).join('')}
</ol></section>`;
    } else if (tab === 'progress') {
      const sk = EL.skills();
      body = `<section class="card pad"><h2 class="h3">${t('scoreTrend')}</h2><p class="muted sm">${t('scoreTrendSub')}</p>${chart()}<p class="muted xs">${t('sample')}</p></section>
      <section class="card pad"><h2 class="h3">${t('skills')}</h2><p class="muted sm">${t('skillSub')}</p><ul class="skills">${['listening', 'speaking', 'reading', 'writing'].map((k) => {
        const s = sk[k], d = s.now - s.base;
        return `<li><div class="sk-h"><span class="sk-i">${icon({ speaking: 'mic', writing: 'pen', reading: 'read', listening: 'ear' }[k])}</span><b>${t(k)}</b><span class="sk-v">${s.now}<small>/100</small></span></div><div class="meter"><i class="base" style="width:${s.base}%"></i><i class="now" style="width:${s.now}%"></i></div><small class="muted">${d > 0 ? '+' + d : d === 0 ? '0' : d} ${t('sinceStart')}</small></li>`;
      }).join('')}</ul></section>
      <section class="card pad assess"><span class="sk-i">${icon('flag')}</span><div><h2 class="h3">${t('assessment')}</h2><p class="muted sm">${t('assessmentSub')}</p><span class="pill">${icon('lock')} ${t('assessmentLocked')}</span></div></section>`;
    } else {
      body = `<section class="card pad"><h2 class="h3">${t('learnedSoFar')}</h2><p class="muted sm">${t('learnedSub')}</p><ul class="learned">${LEARNED.map(([k, txt]) => {
        const ok = EL.stageDone(k);
        return `<li class="${ok ? 'ok' : 'soon'}"><span class="lb">${ok ? icon('check') : icon('lock')}</span><span>${esc(L(txt))}${ok ? '' : `<small class="muted"> · ${t('coming')}</small>`}</span></li>`;
      }).join('')}</ul></section>`;
    }
    return `${EL.bar({ title: '', end: '' })}
    <main class="page">
      <section class="hero"><p class="eyebrow">${t('level2')} · A1 · ${t('stageOf', { n: Math.min(EL.doneCount() + 1, STAGES.length), t: STAGES.length })}</p><h1>${t('yourPath')}</h1>

        ${cta}</section>
      ${EL.tutor(sess === 'unreleased' ? 'waiting' : EL.sessionDone() ? 'celebrating' : EL.doneCount() ? 'pointing' : 'greeting', sess === 'unreleased' ? 'unreleased' : EL.sessionDone() ? 'mapDone' : EL.doneCount() ? 'mapMid' : 'mapNew', { n: C.student.name, s: cur ? EL.stageNameAr(cur) : '' }, { size: 76, cls: 'after-hero' })}
      ${tabs(tab)}
      <div class="stack">${body}</div>
      ${API.dev() ? `<footer class="foot"><button class="linkbtn" type="button" data-act="tools">${icon('gear')} ${t('toolsBtn')}</button></footer>` : ''}
    </main>`;
  };

  /* ---------- UNRELEASED / SESSION 2 ---------- */
  V.unreleased = (n) => `${EL.bar({ back: '#/path', title: `<span>${t('session')} ${n}</span>` })}
    <main class="page narrow center">
      <div class="big-mc">${EL.mascot('waiting', 150)}</div>
      <p class="eyebrow" style="justify-content:center">${t('session')} ${n} · ${t('waiting')}</p>
      <h1>${esc(L(C.sessions[n - 1].title))}</h1>
      <p class="lead">${t('unrelBody')}</p>
      ${EL.tutor('waiting', n === 2 ? 'preparedS2' : 'unreleased', null, { size: 64, cls: 'left' })}
      <section class="card pad left"><h2 class="h3">${t('unrelPeek')}</h2><ol class="peek">${STAGES.map((s) => `<li><span class="sk-i">${icon(EL.stageIcon[s])}</span><span><b>${EL.stageName(s)}</b><small class="muted">${t('sd_' + s)}</small></span></li>`).join('')}</ol></section>
    </main>`;
  V.session2 = (n) => {
    const st = EL.sessionState(n);
    if (n > 2 || st === 'locked') return `${EL.bar({ back: '#/path', title: `<span>${t('session')} ${n}</span>` })}<main class="page narrow center"><div class="big-mc">${EL.mascot('waiting', 150)}</div><h1>${t('session')} ${n}</h1><p class="lead">${n === 2 ? t('s2Locked') : t('opensAfter', { n: n - 1 })}</p></main>`;
    if (st === 'unreleased') return V.unreleased(2).replace(`<p class="lead">${t('unrelBody')}</p>`, `<p class="lead">${t('s2Pending')}</p><p class="muted">${t('s2Prepared')}</p>`);
    return `${EL.bar({ back: '#/path', title: `<span>${t('session')} 2</span>` })}<main class="page narrow center"><div class="big-ic ok">${icon('check')}</div><p class="eyebrow">${t('released')}</p><h1>${esc(L(C.sessions[1].title))}</h1><p class="lead">${t('s2Body')}</p><a class="btn primary" href="#/path">${t('toMap')}</a></main>`;
  };

  /* ---------- SESSION OVERVIEW ---------- */
  V.session = () => {
    const cur = EL.currentStage(), n = EL.doneCount();
    const rows = STAGES.map((id, i) => {
      const st = EL.stageStatus(id);
      const save = st === 'done' && window.SHELL && SHELL.saveState ? SHELL.saveState(id) : 'saved';
      const prevName = EL.stageName(STAGES[i - 1] || '');
      const stateTxt = st === 'done' ? (save === 'pending' ? t('savingNow') : save === 'failed' ? t('notSaved') : t('done')) : st === 'open' ? (id === 'lecture' && !S().stages.lecture.seen.length ? t('ready') : t('inProgress')) : t('lockedHint', { s: prevName });
      const tick = st === 'done' && save === 'saved' ? icon('check') : st === 'locked' ? icon('lock') : st === 'done' && save === 'failed' ? icon('retry') : icon(EL.stageIcon[id]);
      const inner = `<span class="st-ic ${st}">${tick}</span><span class="st-main"><small class="muted">${t('stageOf', { n: i + 1, t: STAGES.length })}</small><b>${EL.stageName(id)}</b><small class="${st === 'locked' || save !== 'saved' ? 'muted' : ''}">${st === 'locked' || save !== 'saved' ? esc(stateTxt) : esc(t('sd_' + id))}</small></span><span class="st-end ${st}">${st === 'locked' ? '' : st === 'done' ? esc(stateTxt) : icon('right', 'flip')}</span>`;
      if (st === 'locked') return `<li><button type="button" class="strow locked" data-act="locked" data-msg="${esc(t('lockedToast', { s: prevName }))}">${inner}</button></li>`;
      return `<li><a class="strow ${st}" href="#/session/${EL.SKEY}/${id}">${inner}</a></li>`;
    }).join('');
    /* anything the sheet has not taken yet is said out loud, never left to look finished */
    const stuck = (window.API && API.failed) ? API.failed() : [];
    const banner = stuck.length ? `<div class="callout bad"><b>${t('queueTitle')}</b> ${esc(t('queueNote', { n: stuck.length }))} <button class="btn small" type="button" data-act="queue-retry">${t('retrySave')}</button></div>` : '';
    let flash = '';
    if (S().flash && EL.stageDone(S().flash)) { flash = EL.tutor('celebrating', 'stageDone', { s: EL.stageNameAr(S().flash) }, { size: 78, cls: 'flash' }); S().flash = null; EL.save(); }
    const nextTxt = EL.sessionDone() ? (EL.released(2) ? t('nextOpen') : t('s2Pending')) : t('nextLocked');
    return `${EL.bar({ back: '#/path', title: `<span>${t('level2')}</span>` })}
    <main class="page">
      <section class="s-head"><p class="eyebrow">${t('session')} 1 · ${esc(L(C.session.unit))}</p><h1>${esc(L(C.session.title))}</h1>
        <div class="ring-row"><div class="meter big"><i class="now" style="width:${EL.pct(n, STAGES.length)}%"></i></div><small>${t('stagesDone', { n })}</small></div></section>
      ${flash}
      ${banner}
      <ol class="stages">${rows}</ol>
      ${API.dev() ? `<p class="muted xs">${t('devOnly')}</p>` : ''}
      <div class="next-lock ${EL.sessionDone() ? 'open' : ''}"><span class="sn ${EL.sessionDone() ? 'ready' : 'locked'}">${EL.sessionDone() ? icon('check') : icon('lock')}</span><span><b>${t('session')} 2 · ${esc(L(C.sessions[1].title))}</b><small>${esc(nextTxt)}</small></span></div>
      ${EL.sessionDone() ? `<a class="btn primary" href="#/session/${EL.SKEY}/complete">${t('doneTitle')}</a>` : ''}
    </main>`;
  };
  V.complete = () => `${EL.bar({ back: '#/path', title: '' })}
    <main class="page narrow center">
      <div class="seal">${icon('seal')}</div>
      <p class="eyebrow">${t('session')} 1 · ${t('done')}</p><h1>${t('doneTitle')}</h1><p class="lead">${t('doneBody')}</p>${EL.tutor('celebrating', 'readyNext', null, { size: 96, cls: 'left' })}
      <p>${EL.released(2) ? t('doneNext') : t('s2Pending')}</p>
      <a class="btn primary lg" href="#/path">${t('toMap')}</a>
      ${EL.released(2) ? `<a class="btn ghost" href="#/session/2">${t('toS2')}</a>` : ''}
    </main>`;

  /* ---------- STAGE SHELL ---------- */
  EL.shell = (stage, inner, foot, progress) => `${EL.bar({ back: EL.SP + '', title: `<span class="tb-stage">${icon(EL.stageIcon[stage])}<span>${EL.stageName(stage)}</span></span>`, progress })}
    <main class="page flow">${inner}</main>${foot ? `<div class="dock"><div class="dock-in">${foot}</div></div>` : ''}`;

  /* ---------- STUDY ---------- */
  const SRC = { deck: { en: 'From the deck', ar: 'من العرض' }, 'deck-t': { en: 'From a picture in the deck, typed out', ar: 'من صورة في العرض، مكتوب نصاً' }, auth: { en: 'Written for this prototype', ar: 'كُتب لهذا النموذج' } };
  /* provenance labels are for the design review, not the student: kept defined, not rendered in any view */
  const srcTag = (s) => `<span class="src ${s}" title="${esc(t('source'))}">${esc(SRC[s][EL.S.lang] || SRC[s].en)}</span>`;
  /* Arabic gloss under a lecture word: gone in the lecture, kept everywhere else */
  const ARG = (v) => (EL.enOnly ? '' : '<span class="ar-gloss" lang="ar" dir="rtl">' + esc(v.ar) + '</span>');
  /* The recording and the book's survey are one card: listen, tick, check, and see what Robert really said.
     This block is content, so its labels are fixed English and do not follow the interface toggle. */
  function surveyForm(c) {
    const lec = S().stages.lecture, sv = (lec.survey || {})[c.id] || {}, gr = !!(lec.svGraded || {})[c.id];
    const qs = c.survey || [], picked = (i) => (Array.isArray(sv[i]) ? sv[i] : []);
    const rightN = gr ? qs.filter((q, i) => { const p = picked(i); return p.length === q.a.length && q.a.every((x) => p.includes(x)); }).length : 0;
    return `<div class="lq"><h2 class="h3 sec">Answer the survey as Robert</h2>
      <p class="muted sm">Listen again if you need to. Tick every answer that is true for Robert, then check. Some questions have more than one right answer.</p>
      ${checkBar(Object.assign({}, c, { qs }), 'sv')}
      <div class="survey" dir="ltr" lang="en"><div class="sv-h"><b>Free Time Survey</b><span>Name: ${c.form.name}</span><span>Occupation: ${c.form.job}</span></div>${qs.map((q, i) => {
        const p = picked(i), isRight = p.length === q.a.length && q.a.every((x) => p.includes(x));
        return `<div class="sv-q ${gr ? (isRight ? 'ok' : 'no') : ''}"><b>${i + 1}. ${esc(q.q)}</b><ul>${q.o.map((o, oi) => { const on = p.includes(oi), okOpt = gr && q.a.includes(oi), badOpt = gr && on && !q.a.includes(oi); return `<li><button type="button" class="sv-o ${on ? 'on' : ''} ${okOpt ? 'ok' : ''} ${badOpt ? 'no' : ''}" data-sv="${c.id}:${i}:${oi}" aria-pressed="${on}" ${gr ? 'disabled' : ''}><span class="box">${on ? icon('check') : ''}</span>${esc(o)}</button></li>`; }).join('')}</ul>${gr ? `<p class="why ${isRight ? 'ok' : 'no'}"><b>${isRight ? 'Correct' : 'Not quite'}.</b> ${esc(q.why.en)}</p>${EL.tutor(isRight ? 'celebrating' : 'correcting', isRight ? 'rightL' : 'wrongL', null, { size: 48, cls: 'mini', seed: c.id + i })}` : ''}</div>`;
      }).join('')}</div>${checkBar(Object.assign({}, c, { qs }), 'sv')}</div>`;
  }

  /* the deck's lead-in asks how often the student does these; a personal answer, nothing graded */
  const vfBlock = (c) => {
    const st = (S().stages.lecture.vf) || {};
    return `<div class="vf"><p class="vf-q">${esc(L(c.lead))}</p><ul class="vf-list">${c.items.map((v, i) => `<li class="vf-i"><p class="vf-n">${esc(v.en)}</p><div class="vf-b">${(c.ask || []).map((k, oi) => `<button class="vf-btn${st[i] === oi ? ' on' : ''}" type="button" data-vf="${i}:${oi}" aria-pressed="${st[i] === oi}">${esc(k)}</button>`).join('')}</div></li>`).join('')}</ul><p class="vf-note">${esc('There is no right answer. Your answers are saved so your teacher can see them.')}</p></div>`;
  };
  const STUTOR = { how: ['greeting', 'study'], vocab: ['pointing', 'cVocab'], grammar: ['thinking', 'cGrammar'], audio: ['pointing', 'cListen'], clip: ['pointing', 'cListen'], home: ['thinking', 'cHome'] };
  /* a typed answer counts when the words are the same, whatever the case or the punctuation */
  function gmRight(val, want) {
    const n = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim();
    return n(val) === n(want);
  }

  /* a long lead is broken into its sentences, one short line each: a card must not read as a page */
  function leadLines(c) {
    const txt = String(L(c.lead) || '').trim();
    if (!txt) return '';
    const parts = txt.split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter(Boolean);
    if (parts.length < 2) return `<p class="lead">${esc(txt)}</p>`;
    return `<ul class="lead-lines">${parts.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
  }
  function elHash(str) { let h = 2166136261; for (let i = 0; i < str.length; i++) { h ^= str.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  function elShuffle(arr, seed) { const a = arr.slice(); let x = elHash(String(seed)) || 1; for (let i = a.length - 1; i > 0; i--) { x = (Math.imul(x, 1664525) + 1013904223) >>> 0; const j = x % (i + 1); const t2 = a[i]; a[i] = a[j]; a[j] = t2; } return a; }
  /* something the student does on a card: a line said aloud, then a tick */
  function tickList(c, items, hint, grp) {
    const key = grp || '0';
    const lec = S().stages.lecture, st = (lec.rp || {})[c.id] || {}, tick = st.tick || {};
    const list = (items || []).filter(Boolean);
    if (!list.length) return '';
    const total = list.length, done = list.filter((x, i) => tick[key + ':' + i]).length;
    return `<div class="rp-bar"><span class="muted sm">${done}/${total}</span><span class="muted sm">${esc(hint || '')}</span></div>
      <ul class="rp-t rp-solo" dir="ltr" lang="en">${list.map((x, i) => { const on = !!tick[key + ':' + i]; return `<li><button type="button" class="rp-tick ${on ? 'on' : ''}" data-rp="${c.id}:${key}:${i}" aria-pressed="${on}"><span class="box">${on ? icon('check') : ''}</span>${esc(String(typeof x === 'string' ? x : L(x)))}</button></li>`; }).join('')}</ul>`;
  }

  /* the check bar: one above the questions and one below them, so the button and the score are
     always in reach on a phone, and the student never has to hunt for the way to check */
  function checkBar(c, kind) {
    const lec = S().stages.lecture;
    const graded = kind === 'sv' ? !!(lec.svGraded || {})[c.id] : !!(lec.gameGraded || {})[c.id];
    const data = kind === 'sv' ? ((lec.survey || {})[c.id] || {}) : ((lec.game || {})[c.id] || {});
    let rightN = 0;
    if (graded) {
      if (kind === 'sv') rightN = c.qs.filter((q, i) => { const p = Array.isArray(data[i]) ? data[i] : []; return p.length === q.a.length && q.a.every((x) => p.includes(x)); }).length;
      else rightN = c.qs.filter((q, i) => (typeof q.a === 'string' ? gmRight(data[i], q.a) : data[i] === q.a)).length;
    }
    const again = kind === 'sv' ? `data-svagain="${c.id}"` : `data-gmagain="${c.id}"`;
    const check = kind === 'sv' ? `data-svcheck="${c.id}"` : `data-gmcheck="${c.id}"`;
    return `<div class="sv-bar">${graded ? `<button class="btn ghost small" type="button" ${again}>Try again</button><span class="muted sm"><b>${rightN}/${c.qs.length}</b> right</span>` : `<button class="btn primary" type="button" ${check}>Check answers</button><span class="muted sm">${c.qs.length} questions, then check</span>`}</div>`;
  }
  /* the scored exercise: the same block a game card uses, so a grammar card is worked, not read */
  function qsBlock(c) {
    const lec = S().stages.lecture, g = (lec.game || {})[c.id] || {}, gr = !!(lec.gameGraded || {})[c.id];
    return `${checkBar(c, 'gm')}
      <ol class="qrows gm">${c.qs.map((q, i) => { const typed = typeof q.a === 'string'; const val = g[i] == null ? '' : String(g[i]); const isRight = typed ? gmRight(val, q.a) : g[i] === q.a; return `<li class="gm-q ${gr ? (isRight ? 'ok' : 'no') : ''}"><b>${i + 1}. ${esc(q.q)}</b>${q.img ? `<img class="gm-img" src="${esc(q.img)}" alt="" loading="lazy">` : ''}${typed ? `<input class="gm-in" type="text" dir="ltr" lang="en" autocomplete="off" spellcheck="false" data-gmin="${c.id}:${i}" value="${esc(val)}" ${gr ? 'disabled' : ''} placeholder="type the missing word">` : `<div class="gm-o">${optsFor('gm:'+c.id+':'+i, q.o, (o, oi) => `<button type="button" class="gm-b ${g[i] === oi ? 'on' : ''} ${gr && oi === q.a ? 'ok' : ''} ${gr && g[i] === oi && !isRight ? 'no' : ''}" data-gm="${c.id}:${i}:${oi}" ${gr ? 'disabled' : ''}>${esc(o)}</button>`)}</div>`}${gr ? `<p class="why ${isRight ? 'ok' : 'no'}">${esc(L(q.why))}</p>` : ''}</li>`; }).join('')}</ol>${checkBar(c, 'gm')}`;
  }
  /* a grammar card is worked, not read: the student types the word each sentence needs */
  const GRAM_W = ["i'm","you're","he's","she's","it's","we're","they're","don't","doesn't","didn't","isn't","aren't","wasn't","weren't","can't","couldn't","won't","wouldn't","haven't","hasn't","am","is","are","was","were","be","been","do","does","did","have","has","had","can","could","will","would","should","may","might","must","too","either","neither"];
  function gramQs(c) {
    if (c.qs && c.qs.length) return c.qs;
    const rows = (c.rows || []).filter((r) => r && r.q && r.a);
    const out = [];
    rows.forEach((r) => {
      const txt = String(r.q);
      let best = null;
      GRAM_W.forEach((w) => {
        const re = new RegExp("(^|[^A-Za-z'])" + w.replace(/'/g, "\\\\'") + "(?![A-Za-z'])", "i");
        const m = re.exec(txt);
        if (m && (!best || m.index > best.i)) best = { i: m.index, len: m[0].length, w: m[0].slice(m[0].length - w.length) };
      });
      if (!best) return;
      const at = best.i + (best.len - best.w.length);
      out.push({ q: txt.slice(0, at) + '___' + txt.slice(at + best.w.length), a: best.w, why: { en: txt + ' — ' + String(L(r.a)) } });
    });
    if (out.length >= 2) return out;
    if (rows.length < 3) return [];
    return rows.map((r, i) => {
      const others = rows.map((x, j) => j).filter((j) => j !== i);
      const pick = [i].concat(elShuffle(others, c.id + i).slice(0, 2));
      const order = elShuffle(pick, c.id + ':o:' + i);
      return { q: 'What is this sentence doing? "' + r.q + '"', o: order.map((j) => String(L(rows[j].a))), a: order.indexOf(i), why: { en: '"' + r.q + '" — ' + String(L(r.a)) } };
    });
  }
  /* A card carries its pictures and its recording wherever they live in it. The per-type renderers
     above draw the words; this puts back the deck's pictures and the card's audio, so a card that says
     "look at the picture" always has the picture on it, whatever type the card is. */
  /* a deck card with one picture shows it large; a card with a run of pictures, like the eighteen
     number photographs on EB2 slide 7, shows them in a grid so the card stays a card and not a column */
  const picFigs = (c) => {
    const many = (c.pics || []).length > 3 ? ' many' : '';
    return `<div class="dl-figs${many}">${(c.pics || []).map((p) => `<figure class="dl-fig"><img src="${esc(p.file)}" alt="" loading="lazy" onerror="EL.imgMissing(this)"></figure>`).join('')}</div>`;
  };
  function withMedia(c, x) {
    if (!c || typeof x !== 'string') return x;
    let add = '';
    if (c.audio && x.indexOf('class="player') < 0 && x.indexOf('data-src=') < 0) {
      add += `<div class="stick-audio">${EL.player(c.audio, { speed: true, label: 'Listening' })}</div>`;
    }
    /* a deck whose recording is a video: the clip plays on the card, above its questions */
    if (c.video && x.indexOf('<video') < 0) add += `<div class="vid"><video class="vid-el" controls playsinline preload="metadata"${c.poster ? ` poster="${esc(c.poster)}"` : ''}><source src="${esc(c.video)}" type="video/mp4"></video></div>`;
    if (c.pics && c.pics.length && x.indexOf('<img') < 0) add += picFigs(c);
    if (!add) return x;
    /* the media goes first, under the card's own heading: the video above the topics it is checked
       against, the recording above the picture, everything above the questions and above the teacher's
       disclosure, and all of it visible when the card opens rather than below the fold */
    const h1 = x.indexOf('</h1>'), h2 = x.indexOf('</h2>');
    let cut = -1;
    if (h1 >= 0 && (h2 < 0 || h1 < h2)) cut = h1 + 5;
    else if (h2 >= 0) cut = h2 + 5;
    return cut > 0 ? x.slice(0, cut) + add + x.slice(cut) : add + x;
  }
  function studyCard(c) {
    let x;
    try { x = studyCard0(c); }
    catch (e) {
      /* a card that cannot draw must still show the words it carries, not "could not open" */
      try { console.error('[lecture] card render failed', c && c.id, e); } catch (e2) {}
      x = `<h1>${esc(L(c.title))}</h1>${leadLines(c)}`;
    }
    return finishCard(c, withMedia(c, x));
  }
  function finishCard(c, x) { const tt = STUTOR[c.type]; return x.replace(/<\/h1>/, '</h1>' + (tt ? EL.tutor(tt[0], tt[1], null, { size: 66, cls: 'mini' }) : '')); }
  /* a review exercise from the book: the student fills the blanks, presses Check, and only after a
     try does Show answers appear. The completed lines must never sit under the picture: that hands
     the answers over before the student has done anything. */
  /* a scan that prints the answers must not hand them over before the attempt: the cleaned
     version stays until the student asks for the answers, so Check alone does not reveal them */
  function wbImg(cardId, f) {
    if (!f.imgClean) return f.img;
    const fid = f.id || (cardId + '-' + String(f.img || 'fig').replace(/[^a-z0-9]+/gi, ''));
    const lec = (S().stages && S().stages.lecture) || {};
    const st = (lec.workbook || {})[fid] || {};
    return st.show ? f.img : f.imgClean;
  }
  /* the spaced retrieval part scores the way a bank does: one attempt per finished set, so the row
     the teacher reads carries a mark and not only the word done. The drawn set is a list of ids, so
     the answer for each one is looked up in the pools it was drawn from. */
  function retrItem(R, id) {
    const pools = R.pools || {};
    let found = null;
    ['d1', 'd3', 'd6'].forEach((k) => { if (!found && pools[k] && pools[k].items) found = pools[k].items.find((x) => x.id === id) || null; });
    return found;
  }
  function retrRecord(st, R, rs) {
    const drawn = (rs.set && rs.set.items) || [];
    const rq = (R.reading && R.reading.qs) || [];
    const total = drawn.length + rq.length;
    if (!total) return;
    const key = drawn.join(',') + '|' + rq.length;
    rs.attempts = rs.attempts || [];
    if (rs.last && rs.last.key === key) return;
    let correct = 0;
    drawn.forEach((id) => { const it = retrItem(R, id); if (it && rs.ans[id] === it.a) correct++; });
    rq.forEach((q, i) => { if (rs.ans['r' + i] === q.a) correct++; });
    const pct = Math.round((correct / total) * 100);
    const att = { pct: pct, correct: correct, total: total, at: Date.now(), key: key, items: [] };
    rs.attempts.push(att); rs.last = att;
    EL.pushScore('S1 retrieval', pct);
  }
  const wbNorm = (x) => String(x == null ? '' : x).toLowerCase().replace(/[\u2018\u2019]/g, "'").replace(/[^a-z0-9']+/g, ' ').trim();
  function wbFig(cardId, f) {
    /* a figure without its own id still needs a stable key: without one every exercise on the page
       shared the empty key, and Check wrote to a different place from the one the inputs read */
    const fid = f.id || (cardId + '-' + String(f.img || 'fig').replace(/[^a-z0-9]+/gi, ''));
    const all = S().stages.lecture.workbook || (S().stages.lecture.workbook = {});
    const st = all[fid] || (all[fid] = { ans: {}, checked: false, show: false });
    const ans = st.ans || {}, checked = !!st.checked, show = !!st.show;
    const items = f.items || [];
    const scored = items.filter((it) => !it.ex);
    const state = items.map((it, i) => {
      const val = ans[i] == null ? '' : String(ans[i]).trim();
      const ok = val !== '' && (Array.isArray(it.a) ? it.a : [it.a]).some((x) => wbNorm(val) === wbNorm(x));
      return { it, i, val, ok, blank: val === '', ex: !!it.ex };
    });
    const rows = state.map(({ it, i, val, ok, blank, ex }) => {
      const parts = String(it.q || '').split('___');
      /* an example the book prints is shown filled and is never scored; an empty box is not a
         wrong answer, so it stays neutral and is counted as still empty instead of red */
      const cls = ex ? 'ex' : !checked ? '' : blank ? 'blank' : ok ? 'ok' : 'no';
      const shown = Array.isArray(it.a) ? it.a[0] : it.a;
      const field = ex || show
        ? `<b class="wb-a ${ex ? 'ex' : ''}" dir="ltr" lang="en">${esc(shown)}</b>`
        : `<input class="wb-in ${cls}" type="text" dir="ltr" lang="en" autocomplete="off" autocapitalize="off" spellcheck="false" data-wb-in="${esc(fid)}:${i}" value="${esc(val)}" aria-label="${esc(t('wbBlank'))} ${i + 1}">`;
      const mark = (checked && !show && !ex) ? (blank ? `<span class="wb-mark blank">${esc(t('wbEmpty'))}</span>` : ok ? `<span class="wb-mark ok">${icon('check')}</span>` : `<span class="wb-mark no">${icon('x')}</span>`) : '';
      return `<li class="wb-row ${cls}">${en(esc(parts[0] || ''))}${field}${en(esc(parts.slice(1).join(' ')))}${mark}</li>`;
    }).join('');
    const right = state.filter((x) => !x.ex && x.ok).length;
    const wrong = state.filter((x) => !x.ex && !x.blank && !x.ok).length;
    const left = state.filter((x) => !x.ex && x.blank).length;
    const foot = `<div class="wb-foot">
      <button class="btn primary small" type="button" data-wb-check="${esc(fid)}">${esc(t('wbCheck'))}</button>
      ${checked ? `<button class="btn ghost small" type="button" data-wb-show="${esc(fid)}" ${show ? 'disabled' : ''}>${esc(t('wbShow'))}</button>` : `<span class="muted sm">${esc(t('wbAfterTry'))}</span>`}
      ${checked ? `<span class="muted sm">${right}/${scored.length}${wrong ? ' · ' + wrong + ' ' + esc(t('wbWrong')) : ''}${left ? ' · ' + left + ' ' + esc(t('wbEmpty')) : ''}</span>` : ''}</div>`;
    return `<figcaption><p class="muted sm">${esc(L(f.cap))}</p><ol class="wb" dir="ltr" lang="en">${rows}</ol>${foot}</figcaption>`;
  }

  /* a card renders what it actually carries. When a card names a structure its data does not have,
     it falls back to the structure it does have: a lesson never shows "could not open" over its own
     content, and nothing is invented to fill the gap. */
  const hasArr = (v) => Array.isArray(v) && v.length > 0;
  function plainCard(c) {
    return `<h1>${esc(L(c.title))}</h1>${leadLines(c)}${c.rules ? `<p class="rules">${esc(L(c.rules))}</p>` : ''}` +
      (hasArr(c.ask) ? `<h2 class="h3">${t('ask1')}</h2>${tickList(c, c.ask, 'Ask each one out loud, then tick it', 'ask')}` : '') +
      (hasArr(c.tell) ? `<h2 class="h3 sec">${t('tell1')}</h2>${tickList(c, c.tell, 'Answer each one out loud, then tick it', 'tell')}` : '');
  }
  /* ---------- a lecture card that IS the deck's slide ----------
     The deck's own words in the deck's own order, its own pictures, its own table. Nothing is written
     about them, nothing is summarised, nothing is invented. Teacher notes and a slide's printed answers
     sit behind one tap, so a student is not handed the answers before the attempt. */
  function deckBody(c) {
    const ladder = (s) => (!s ? 15 : s >= 40 ? 26 : s >= 28 ? 21 : s >= 20 ? 17 : 15);
    const isHead = (s) => !!s && s >= 28;
    const runs = (rs) => (rs || []).map((r) => {
      const t = esc(r.t);
      return r.b && r.i ? `<b><i>${t}</i></b>` : r.b ? `<b>${t}</b>` : r.i ? `<i>${t}</i>` : t;
    }).join('');
    const body = (c.blocks || []).map((b) => {
      if (b.kind === 'table') {
        const rows = b.rows || [];
        if (!rows.length) return '';
        const head = rows[0], rest = rows.slice(1);
        return `<div class="deck-t-wrap"><table class="deck-t"><thead><tr>${head.map((x) => `<th>${esc(x)}</th>`).join('')}</tr></thead>` +
          `<tbody>${rest.map((r) => `<tr>${r.map((x) => `<td>${esc(x)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
      }
      return (b.paras || []).map((p) => {
        const tag = isHead(p.size) ? 'h2' : 'p';
        const cls = isHead(p.size) ? 'dl-h' : 'dl-p';
        return `<${tag} class="${cls}" style="font-size:${ladder(p.size)}px">${p.hangs ? '<span class="dl-bul" aria-hidden="true"></span>' : ''}${runs(p.runs)}</${tag}>`;
      }).join('');
    }).join('');
    return body;
  }
  function deckCard(c) {
    const body = deckBody(c);
    const notes = c.notes ? `<details class="tr dl-notes"><summary>${t('forTeacher')}</summary><div class="tr-b">${esc(c.notes)}</div></details>` : '';
    /* the pictures are not drawn here: withMedia puts them, with the recording and the video, above the
       card's words, so a picture is never left below the questions or below the teacher's disclosure */
    return `${body}${notes}`;
  }
  function studyCard0(c) {
    if (c.type === 'deck') return deckCard(c);
    if (c.type === 'how') return `<h1>${esc(L(c.title))}</h1><dl class="facts">${(c.facts || []).map((f) => `<div><dt>${esc(L(f.k))}</dt><dd>${esc(L(f.v))}</dd></div>`).join('')}</dl>
      ${c.rulesTitle ? `<h2 class="h3 sec">${esc(L(c.rulesTitle))}</h2>` : ''}${tickList(c, c.rules, 'Tick each one as you do it')}${hasArr(c.qs) ? qsBlock(c) : ''}`;
    if (c.type === 'vocab') return `<h1>${esc(L(c.title))}</h1>${leadLines(c)}<div class="vgrid">${(c.items || []).map((v) => `<figure class="vcard">${v.img ? `<img src="${esc(v.img)}" alt="${esc(v.alt || v.en)}" loading="lazy">` : ''}<figcaption>${en('<b>' + esc(v.en) + '</b>')}${ARG(v)}${en('<small>' + esc(v.ex) + '</small>', 'ex')}</figcaption></figure>`).join('')}</div>${hasArr(c.items) ? vfBlock(c) : ''}`;
    if (c.type === 'pics') return `<h1>${esc(L(c.title))}</h1>${leadLines(c)}
      ${c.audio ? `<div class="stick-audio">${EL.player(c.audio, { speed: true, label: 'Listening' })}</div>` : ''}
      <div class="pics">${(c.figs || []).map((f) => `<figure class="pic"><img src="${wbImg(c.id, f)}" alt="" loading="lazy" onerror="EL.imgMissing(this)">${(f.items && f.items.length) ? wbFig(c.id, f) : `<figcaption>${String(L(f.cap) || '').split(/(?<=[.!?])\s+/).map((x) => x.trim()).filter(Boolean).map((x) => `<button class="say-line bare cap-line" type="button" data-say="${esc(x)}" aria-label="${esc(t('sayIt'))}"><span class="say-t">${esc(x)}</span>${icon('ear')}</button>`).join('')}</figcaption>`}${(f.words && f.words.length) ? `<ul class="pic-words">${f.words.map((w) => `<li class="${w.ok ? 'ok' : ''}"><button class="say-line bare" type="button" data-say="${esc(w.en)}" aria-label="${esc(t('sayIt'))}"><span class="say-t"><b dir="ltr" lang="en">${esc(w.en)}</b><span class="pron" dir="rtl" lang="ar">${esc(w.pron)}</span><span class="war" dir="rtl" lang="ar">${esc(w.ar)}</span></span>${icon('ear')}</button></li>`).join('')}</ul>` : ''}</figure>`).join('')}</div>`;
    /* a word the child can hear: the whole row is the tap target, with the ear as the sign of it */
    if (c.type === 'phrases') return `<h1>${esc(L(c.title))}</h1>${c.pic ? EL.pic(c.pic) : ''}${leadLines(c)}${c.audio ? `<div class="stick-audio">${EL.player(c.audio, { speed: true, label: 'Listening' })}</div>` : ''}<ul class="phr phr-say">${(c.items || []).map((v) => `<li><button class="say-line" type="button" data-say="${esc(v.en)}" aria-label="${esc(t('sayIt'))}">${v.img ? `<img class="thumb" src="${esc(v.img)}" alt="" loading="lazy" onerror="EL.imgMissing(this)">` : ''}<span class="say-t">${en('<b>' + esc(v.en) + '</b>')}${ARG(v)}</span>${icon('ear')}</button></li>`).join('')}</ul>`;
    if (c.type === 'survey') {
      if (!hasArr(c.qs) || !c.form) return plainCard(c);
      /* the survey is the book's listen-and-tick form: real ticks, graded per question on Check */
      const sv = (S().stages.lecture.survey || {})[c.id] || {}, gr = !!(S().stages.lecture.svGraded || {})[c.id];
      const picked = (i) => (Array.isArray(sv[i]) ? sv[i] : []);
      const rightN = gr ? c.qs.filter((q, i) => { const p = picked(i); return p.length === q.a.length && q.a.every((x) => p.includes(x)); }).length : 0;
      return `<h1>${esc(L(c.title))}</h1>${leadLines(c)}
      <div class="sv-bar">${gr ? `<button class="btn ghost small" type="button" data-svagain="${c.id}">Try again</button><span class="muted sm">${rightN}/${c.qs.length} right</span>` : `<button class="btn primary" type="button" data-svcheck="${c.id}">Check answers</button><span class="muted sm">Tick the answers, then check</span>`}</div>
      <div class="survey" dir="ltr" lang="en"><div class="sv-h"><b>Free Time Survey</b><span>Name: ${c.form.name}</span><span>Occupation: ${c.form.job}</span></div>${c.qs.map((q, i) => {
        const p = picked(i), isRight = p.length === q.a.length && q.a.every((x) => p.includes(x));
        return `<div class="sv-q ${gr ? (isRight ? 'ok' : 'no') : ''}"><b>${i + 1}. ${esc(q.q)}</b><ul>${q.o.map((o, oi) => { const on = p.includes(oi), okOpt = gr && q.a.includes(oi), badOpt = gr && on && !q.a.includes(oi); return `<li><button type="button" class="sv-o ${on ? 'on' : ''} ${okOpt ? 'ok' : ''} ${badOpt ? 'no' : ''}" data-sv="${c.id}:${i}:${oi}" aria-pressed="${on}" ${gr ? 'disabled' : ''}><span class="box">${on ? icon('check') : ''}</span>${esc(o)}</button></li>`; }).join('')}</ul>${gr ? `<p class="why ${isRight ? 'ok' : 'no'}"><b>${isRight ? t('correct') : t('wrong')}.</b> ${esc(q.why.en)}</p>${EL.tutor(isRight ? 'celebrating' : 'correcting', isRight ? 'rightL' : 'wrongL', null, { size: 48, cls: 'mini', seed: c.id + i })}` : ''}</div>`;
      }).join('')}</div>`;
    }
    /* a game from the deck, played here: the deck's own questions and rules, scored on this card */
    if (c.type === 'game') {
      if (!hasArr(c.qs)) return plainCard(c);
      const lec = S().stages.lecture, g = (lec.game || {})[c.id] || {}, gr = !!(lec.gameGraded || {})[c.id];
      return `<h1>${esc(L(c.title))}</h1>${leadLines(c)}${hasArr(c.blocks) ? deckBody(c) : ''}${c.audio ? `<div class="stick-audio">${EL.player(c.audio, { speed: true, label: 'Listening' })}</div>` : ''}<p class="rules">${esc(L(c.rules))}</p>
      ${checkBar(c, 'gm')}
      <ol class="qrows gm">${c.qs.map((q, i) => { const typed = typeof q.a === 'string'; const val = g[i] == null ? '' : String(g[i]); const isRight = typed ? gmRight(val, q.a) : g[i] === q.a; return `<li class="gm-q ${gr ? (isRight ? 'ok' : 'no') : ''}"><b>${i + 1}. ${esc(q.q)}</b>${q.img ? `<img class="gm-img" src="${esc(q.img)}" alt="" loading="lazy">` : ''}${typed ? `<input class="gm-in" type="text" dir="ltr" lang="en" autocomplete="off" spellcheck="false" data-gmin="${c.id}:${i}" value="${esc(val)}" ${gr ? 'disabled' : ''} placeholder="type the missing words">` : `<div class="gm-o">${optsFor('gm:'+c.id+':'+i, q.o, (o, oi) => `<button type="button" class="gm-b ${g[i] === oi ? 'on' : ''} ${gr && oi === q.a ? 'ok' : ''} ${gr && g[i] === oi && !isRight ? 'no' : ''}" data-gm="${c.id}:${i}:${oi}" ${gr ? 'disabled' : ''}>${esc(o)}</button>`)}</div>`}${gr ? `<p class="why ${isRight ? 'ok' : 'no'}">${esc(q.why.en)}</p>` : ''}</li>`; }).join('')}</ol>${checkBar(c, 'gm')}`;
    }
    /* a role-play from the deck, done here: each role has its tasks, and the card scores the ticks */
    if (c.type === 'roleplay') {
      if (!hasArr(c.roles)) return plainCard(c);
      const lec = S().stages.lecture, rp = (lec.rp || {})[c.id] || {}, tick = rp.tick || {};
      const total = c.roles.reduce((n, r) => n + r.tasks.length, 0);
      const done = Object.keys(tick).filter((k) => tick[k]).length;
      const all = done >= total;
      return `<h1>${esc(L(c.title))}</h1>${leadLines(c)}<p class="rules">${esc(L(c.rules))}</p>
      <div class="rp-bar"><span class="muted sm">${done}/${total}</span>${all ? `<span class="chip on">${esc(L(c.done))}</span>` : `<span class="muted sm">${esc(L(c.hint))}</span>`}</div>
      <div class="rp-grid" dir="ltr" lang="en">${c.roles.map((r, ri) => `<div class="rp-card"><h3>${esc(r.role)}</h3><p class="muted sm">${esc(r.brief)}</p><ul class="rp-t">${r.tasks.map((t2, ti) => { const key = ri + ':' + ti, on = !!tick[key]; return `<li><button type="button" class="rp-tick ${on ? 'on' : ''}" data-rp="${c.id}:${key}" aria-pressed="${on}"><span class="box">${on ? icon('check') : ''}</span>${esc(t2)}</button></li>`; }).join('')}</ul>${r.phrases && r.phrases.length ? `<p class="rp-ph">${r.phrases.map((x) => `<span class="rp-p">${esc(x)}</span>`).join(' ')}</p>` : ''}</div>`).join('')}</div>`;
    }
    if (c.type === 'grammar') {
      const gq = gramQs(c);
      if (gq.length) c.qs = gq;
      return `<h1>${esc(L(c.title))}</h1>${leadLines(c)}
      <h2 class="h3 sec">Examples</h2>
      <div class="qa" dir="ltr" lang="en">${(c.rows || []).map((r) => `<div class="qa-r"><button class="say-line bare" type="button" data-say="${esc(r.q)}" aria-label="${esc(t('sayIt'))}"><span class="say-t q">${esc(r.q)}</span>${icon('ear')}</button><div class="a">${esc(L(r.a))}</div></div>`).join('')}</div>
      ${hasArr(c.rules) ? `<h2 class="h3 sec">Rules</h2><ul class="notes">${c.rules.map((r) => `<li>${esc(L(r))}</li>`).join('')}</ul>` : ''}
      ${gq.length ? `<h2 class="h3 sec">Try it</h2>${qsBlock(c)}` : tickList(c, c.rules, 'Tick each rule when you can use it')}`;
    }
    /* a single recording on a study card: the book's own song, played where the song belongs */
    if (c.type === 'clip') return `<h1>${esc(L(c.title))}</h1>${leadLines(c)}
      <div class="stick-audio">${EL.player(c.audio, { speed: true, label: 'Song' })}</div>
      ${(c.lines || []).map((l) => `<div class="tr-line" dir="ltr" lang="en">${typeof l === 'string' ? esc(l) : `<button class="say-line bare" type="button" data-say="${esc(l.en)}" aria-label="${esc(t('sayIt'))}"><span class="say-t">${esc(l.en)}</span>${icon('ear')}</button>`}${typeof l === 'string' ? '' : EL.mean(l.ar)}</div>`).join('')}
      ${tickList(c, (c.lines || []).map((l) => (typeof l === 'string' ? l : l.en)), 'Say each line with the recording, then tick it')}`;
    if (c.type === 'audio') return `<h1>${esc(L(c.title))}</h1>${leadLines(c)}
      <div class="stick-audio">${EL.player(c.audio, { speed: true, label: 'Listening', dur: 167 })}</div>
      <p class="muted xs">${esc(L(c.audioNote))}</p>
      ${(hasArr(c.survey) && c.form) ? surveyForm(c) : ''}
      <details class="tr"><summary>${t('showTranscript')}</summary><div class="tr-b" dir="ltr" lang="en">${(c.transcript || []).map(([w, x]) => `<p><b>${w}:</b> ${esc(x)}</p>`).join('')}<p class="muted xs">${esc(L(c.transcriptNote))}</p></div></details>`;
    /* a deck whose recording is a video: the video plays on the card itself, and its own lines sit
       under it with their Arabic, the same way a clip card carries a song's lines */
    if (c.type === 'video') return `<h1>${esc(L(c.title))}</h1>${leadLines(c)}
      <div class="vid"><video class="vid-el" controls playsinline preload="metadata" poster="${esc(c.poster || '')}"><source src="${esc(c.file)}" type="video/mp4"></video></div>
      ${(c.lines || []).map((l) => `<div class="tr-line" dir="ltr" lang="en">${esc(l.en)}${EL.mean(l.ar)}</div>`).join('')}
      ${tickList(c, (c.lines || []).map((l) => l.en), 'Say each line with the video, then tick it')}`;
    if (c.type === 'class') return `<h1>${esc(L(c.title))}</h1>${leadLines(c)}${hasArr(c.blocks) ? deckBody(c) : ''}<h2 class="h3">${t('ask1')}</h2>${tickList(c, c.ask, 'Ask each one out loud, then tick it', 'ask')}<h2 class="h3 sec">${t('tell1')}</h2>${tickList(c, c.tell, 'Answer each one out loud, then tick it', 'tell')}`;
    if (c.type === 'home') { if (!hasArr(c.days)) return plainCard(c); return `<h1>${esc(L(c.title))}</h1>${c.days.map((d, di) => `<h2 class="h3 sec">${esc(L(d.d))}</h2>${tickList(c, d.t, 'Tick each task when it is done', 'd' + di)}${d.t.filter((x) => x && x.link).map((x) => `<p><a class="btn small ghost" href="${x.link}" target="_blank" rel="noopener">${icon('link')} ${esc(L(x.linkLabel))}</a></p>`).join('')}`).join('')}`; }
    return '';
  }
  V.lecture = (idx) => { const __prev = EL.enOnly; EL.enOnly = true; try { return V.lecture0(idx); } finally { EL.enOnly = __prev; } };
  V.lecture0 = (idx) => {
    const cards = window.STUDY.filter((c) => c.type !== 'listen'), i = Math.min(Math.max(+idx || 0, 0), cards.length - 1), c = cards[i];
    const st = S().stages.lecture;
    if (!st.seen.includes(c.id)) { st.seen.push(c.id); EL.save(); }
    /* the card that plays the recording does not open the next card until its questions are checked */
    const freeNow = !!(window.SHELL && SHELL.freePass && SHELL.freePass());
    const needs = !freeNow && c.type === 'audio' && !((S().stages.lecture.svGraded || {})[c.id]);
    const last = i === cards.length - 1;
    const allSeen = cards.every((x) => st.seen.includes(x.id));
    const aCard = cards.find((x) => x.type === 'audio');
    const gradedAll = !aCard || !!((S().stages.lecture.svGraded || {})[aCard.id]);
    const prevA = `<a class="btn ghost" href="#/session/${EL.SKEY}/lecture/${i - 1}">${icon('left', 'flip')}<span>${t('prev')}</span></a>`;
    const finishB = `<button class="btn primary" type="button" data-act="lecture-finish" ${(!freeNow && (!allSeen || !gradedAll)) ? 'disabled' : ''}>${t('finishStudy')}</button>`;
    /* The last card carries its own Finish inside the card, in the scrolling flow, with no fixed bar:
       on a phone a fixed bar can sit under the browser's own toolbar and never take a tap. */
    const inCard = last ? `<div class="card-finish">${finishB}${(!freeNow && (!allSeen || !gradedAll)) ? `<p class="muted sm">${t('mustAnswer')}</p>` : ''}${i > 0 ? `<div class="card-back">${prevA}</div>` : ''}</div>` : '';
    const foot = last ? ''
      : `${i > 0 ? prevA : '<span></span>'}${needs ? `<button class="btn primary" type="button" disabled>${t('mustAnswer')}</button>` : `<a class="btn primary" href="#/session/${EL.SKEY}/lecture/${i + 1}"><span>${t('next')}</span>${icon('right', 'flip')}</a>`}`;
    /* the card itself is English content: it stays left to right even when the interface is Arabic */
    return EL.shell('lecture', `<p class="eyebrow">${t('cardOf', { a: i + 1, b: cards.length })}</p><div class="lec-body" dir="ltr" lang="en">${studyCard(c)}${c.noteSrc ? `<p class="muted xs">${esc(L(c.noteSrc))}</p>` : ''}${c.note ? `<p class="muted xs">${esc(L(c.note))}</p>` : ''}${inCard}</div>`, foot, (i + 1) / cards.length);
  };

  /* ---------- LISTENING ---------- */
  V.listen = (sub) => {
    const D = window.LISTEN, st = S().stages.listen, r = EL.route();
    let step = sub || 'home';

    /* a session may ship its listening as one recording or as several. The single file is the
       default and is untouched; several files is the addition: each question names the track it
       comes from, so a pupil replays the one conversation it belongs to instead of hunting along
       a long file. */
    const TR = (D.dlg && Array.isArray(D.dlg.tracks) && D.dlg.tracks.length) ? D.dlg.tracks : null;
    const trackOf = (id) => (TR ? (TR.find((x) => x.id === id) || TR[0]) : null);
    const trackLabel = (t) => (t && t.label ? L(t.label) : '');
    if (!D.points) D.points = [];
    /* a listening stage with no points would leave step one with nothing to render and the pupil
       with a dead page, so the step always has at least the instruction it needs */
    if (!D.points.length) D.points = [{
      head: { en: 'Before you listen', ar: 'قبل ما تسمع' },
      body: (D.lead && typeof D.lead === 'object') ? D.lead : { en: 'Listen once from start to finish, then answer the questions.', ar: 'اسمع مرة من الأول للآخر، وبعدين جاوب الأسئلة.' },
      where: { en: 'You will hear the whole conversation on the next step.', ar: 'هتسمع المحادثة كلها في الخطوة اللي بعدها.' }
    }];
    const answered = D.qs.filter((q) => st.ans[q.id] != null).length, all = answered === D.qs.length;
    /* the questions stay shut until the conversation has played to its end, and a typed address
       does not get round it: the step falls back to the recording */
    if (step === 'q' && !st.heard) step = 'audio';
    const steps = [
      { k: 'pre', href: EL.SP + '/listen/pre/1', title: t('lsPreTitle'), sub: tp('lsPreSub', D.points.length), done: !!st.pre },
      { k: 'audio', href: EL.SP + '/listen/audio', title: t('lsAudioTitle'), sub: t('lsAudioSub'), done: !!st.heard },
      { k: 'q', href: EL.SP + '/listen/q', title: tp('lsQTitle', D.qs.length), sub: t('lsQSub', { a: answered, b: D.qs.length }), done: all }
    ];
    const doneN = steps.filter((s) => s.done).length;

    if (step === 'pre') {
      const n = Math.min(Math.max(+r[4] || 1, 1), D.points.length), p = D.points[n - 1], last = n === D.points.length;
      const right = last
        ? `<button class="btn primary" type="button" data-predone="1"><span>${t('lsPreDone')}</span>${icon('right', 'flip')}</button>`
        : `<a class="btn primary" href="#/session/${EL.SKEY}/listen/pre/${n + 1}"><span>${t('lsNextPoint')}</span>${icon('right', 'flip')}</a>`;
      return EL.shell('listen', `<p class="eyebrow">${t('lsStep', { a: 1, b: 3 })} · ${t('lsPoint', { a: n, b: D.points.length })}</p>
        <h1>${esc(L(p.head))}</h1>${EL.tutor('pointing', 'cListen', null, { size: 66, cls: 'mini' })}
        <p class="lead">${esc(L(p.body))}</p>
        ${(n === 1 && Array.isArray(D.extraAudios) && D.extraAudios.length) ? `<div class="stick-audio">${D.extraAudios.map((a) => EL.player(a.file, { speed: true, label: a.label ? L(a.label) : 'Recording' })).join('')}</div>` : ''}
        <p class="phrase-big" dir="ltr" lang="en">${esc(p.phrase)}</p>
        ${(p.say && D.dlg && D.dlg.audio && !EL.dlgBroken) ? `<button class="btn ghost block" type="button" data-act="dlg-say" data-p="${esc(p.id)}" aria-label="${esc(t('sayIt'))}">${icon('ear')} ${esc(t('sayIt'))}</button>` : ''}
        ${(p.careful || p.natural) ? `<div class="cmp">${p.careful ? `<div class="cmp-r"><span class="cmp-l">${esc(L(p.careful.label))}</span>${p.careful.audio ? EL.player(p.careful.audio, { compact: true, label: 'careful' }) : (p.line && D.dlg.audio && !EL.dlgBroken && EL.dlgLine(p.line)) ? `<button class="btn ghost block" type="button" data-act="dlg-line" data-p="${esc(p.line)}" aria-label="${esc(t('sayIt'))}">${icon('ear')} ${esc(t('sayIt'))}</button>` : `<button class="btn ghost block" type="button" data-act="dlg-play">${icon('play')} ${esc(t('playAll'))}</button>`}</div>` : ''}${p.natural ? `<div class="cmp-r"><span class="cmp-l">${esc(L(p.natural.label))}</span>${p.natural.audio ? EL.player(p.natural.audio, { compact: true, label: 'natural' }) : `<button class="btn primary block" type="button" data-act="dlg-play">${icon('play')} ${esc(t('playAll'))}</button>`}</div>` : ''}</div>` : ''}
        <p class="tip">${esc(L(p.where))}</p>`,
        `<a class="btn ghost" href="#/session/${EL.SKEY}/listen">${icon('left', 'flip')}<span>${t('back')}</span></a>${right}`, st.pre ? 1 / 3 : 0);
    }

    if (step === 'audio') {
      const lines = TR ? [].concat.apply([], TR.map((x) => x.lines)) : D.dlg.lines;
      /* the recording, when the file is there; otherwise the device voice, exactly as before */
      const rec = D.dlg.audio && !EL.dlgBroken;
      return EL.shell('listen', `<p class="eyebrow">${t('lsStep', { a: 2, b: 3 })} · ${t('lsHear')}</p>
        <h1>${esc(L(D.title))}</h1>
        <p class="lead">${esc(L(D.dlg.note))}</p>
        ${EL.pic(D.pic)}
        <div data-heard-watch="1">${TR ? TR.map((tr) => `<div class="stick-audio"><p class="muted sm">${esc(trackLabel(tr))}</p>${EL.player(tr.audio, { speed: true, label: trackLabel(tr) })}</div>`).join('') : (rec ? `<div class="stick-audio">${EL.player(D.dlg.audio, { speed: true, label: 'Dialogue' })}</div>` : `<button class="btn primary block" type="button" data-act="dlg-play">${icon('play')} ${esc(t('playAll'))}</button>`)}</div>
        <p class="tip">${t('lsDlgNote')} ${t('lsTwice')}</p>
        ${st.heard ? '' : `<p class="callout">${esc(t('lsGateNote'))} ${esc(t('lsCantHearNote'))}</p>`}
        ${st.heard ? `<details class="tr" open><summary>${t('showTranscript')}</summary><div class="tr-b">${lines.map((l) => `<div class="tr-line" dir="ltr" lang="en"><b>${esc(L(D.people[l.who]))}:</b> ${(rec || D.dlg.tts) ? `<button class="say-line bare" type="button" data-act="dlg-line" data-p="${esc(l.id)}" aria-label="${esc(t('sayIt'))}"><span class="say-t">${esc(l.text)}</span>${icon('ear')}</button>` : esc(l.text)}${EL.mean(l.ar)}</div>`).join('')}</div></details>` : `<p class="muted sm">${t('lsTrLocked')}</p>`}
        <p class="muted xs">${esc(L(D.src))}</p>`,
        `<a class="btn ghost" href="#/session/${EL.SKEY}/listen">${icon('left', 'flip')}<span>${t('back')}</span></a>${st.heard ? `<button class="btn primary" type="button" data-heard="1"><span>${t('lsQuestions')}</span>${icon('right', 'flip')}</button>` : `<button class="btn primary" type="button" data-unlock="1"><span>${t('lsCantHear')}</span></button><button class="btn ghost" type="button" disabled><span>${t('lsQuestions')}</span>${icon('lock')}</button>`}`, st.pre ? 1 / 3 : 0);
    }

    if (step === 'q') {
      return EL.shell('listen', `<p class="eyebrow">${t('lsStep', { a: 3, b: 3 })} · ${tp('lsQTitle', D.qs.length)}</p>
        <h1>${esc(L(D.title))}</h1>${EL.tutor('greeting', 'listening', null, { size: 62, cls: 'mini' })}
        <div class="stick-audio" id="lsNow">${(() => {
          if (TR) {
            /* the recording of the first question still waiting for an answer: answer one and the
               next one's recording is what the player holds, without a press */
            const open = D.qs.filter((q) => st.ans[q.id] == null);
            const tr = trackOf((open[0] || D.qs[0]).track);
            return `<p class="muted sm">${esc(trackLabel(tr))}</p>${EL.player(tr.audio, { compact: true, speed: true, label: trackLabel(tr) })}`;
          }
          return (D.dlg.audio && !EL.dlgBroken) ? EL.player(D.dlg.audio, { compact: true, speed: true, label: 'Dialogue' }) : `<button class="btn ghost block" type="button" data-act="dlg-play">${icon('play')} ${esc(t('playAll'))}</button>`;
        })()}</div>
        <p class="muted sm">${t('lsTryFirst')}</p>
        ${D.qs.map((q, qi) => `<div class="lq"><p class="qn">${qi + 1}. ${esc(L(q.q))}</p>${TR ? `<div class="stick-audio">${EL.player(trackOf(q.track).audio, { compact: true, label: trackLabel(trackOf(q.track)) })}</div>` : ''}<div class="opts">${EL.order('li-' + q.id, q.o.length).map((i) => { const o = q.o[i];
          const sel = st.ans[q.id]; const cls = sel == null ? '' : i === q.a ? 'right' : i === sel ? 'wrong' : 'dim';
          return `<button type="button" class="opt ${cls}" data-la="${q.id}" data-i="${i}" ${sel != null ? 'disabled' : ''}>${en(esc(o))}${sel != null && i === q.a ? icon('check') : ''}</button>`;
        }).join('')}</div>${st.ans[q.id] != null ? `<p class="why ${st.ans[q.id] === q.a ? 'ok' : 'no'}"><b>${st.ans[q.id] === q.a ? t('correct') : t('wrong')}.</b> ${esc(L(q.why))}</p>${EL.tutor(st.ans[q.id] === q.a ? 'celebrating' : 'correcting', st.ans[q.id] === q.a ? 'rightL' : 'wrongL', null, { size: 56, cls: 'mini', seed: q.id })}` : ''}</div>`).join('')}
        <details class="tr"><summary>${t('showTranscript')}</summary><div class="tr-b">${(TR ? [].concat.apply([], TR.map((x) => x.lines)) : D.dlg.lines).map((l) => `<div class="tr-line" dir="ltr" lang="en"><b>${esc(L(D.people[l.who]))}:</b> ${esc(l.text)}${EL.mean(l.ar)}</div>`).join('')}</div></details>`,
        `<a class="btn ghost" href="#/session/${EL.SKEY}/listen/audio">${icon('left', 'flip')}<span>${t('back')}</span></a><span class="muted sm">${answered}/${D.qs.length}</span><button class="btn primary" type="button" data-act="listen-finish" ${all ? '' : 'disabled'}>${t('finish')}</button>`, 2 / 3);
    }

    const next = steps.find((s) => !s.done) || steps[0];
    return EL.shell('listen', `<p class="eyebrow">${stageOf('listen')}</p><h1>${esc(L(D.title))}</h1>
      ${EL.tutor('greeting', 'listening', null, { size: 70, cls: 'mini' })}
      <p class="lead">${esc(L(D.lead))}</p>
      <ol class="qrows">${steps.map((s, i) => `<li><a class="qrow ${s.done ? 'done' : ''}" href="${s.href}"><span class="sn ${s.done ? 'done' : 'ready'}">${s.done ? icon('check') : i + 1}</span><span class="sr-main"><b>${esc(s.title)}</b><small>${esc(s.sub)}</small></span>${icon('right', 'flip')}</a></li>`).join('')}</ol>
      <p class="muted xs">${esc(L(D.src))}</p>`,
      `<a class="btn primary" href="${next.href}"><span>${t(doneN ? 'continue' : 'lsStart')}</span>${icon('right', 'flip')}</a>`, doneN / 3);
  };

  /* ---------- BANK STAGES: grammar and vocabulary ---------- */
  V.grammar = (sub) => EL.bankStage('grammar', sub);
  V.vocab = (sub) => EL.bankStage('vocab', sub);

  /* ---------- PREP ---------- */
  V.prep = (step) => {
    const P = window.PREP, st = S().stages.prep;
    /* prep is the one place Arabic is allowed, so prep content follows the language toggle
       even though lesson content stays English in Arabic chrome */
    const LP = (x) => (x == null ? '' : typeof x === 'string' ? x : (EL.S.lang === 'ar' && x.ar ? x.ar : x.en || ''));
    const steps = (P.videoQs && P.videoQs.length) ? ['words', 'quiz', 'read', 'video'] : ['words', 'quiz', 'read'];
    const s = steps.includes(step) ? step : 'words';
    const k = steps.indexOf(s);
    /* a step is done when it has been done, not when it has been done perfectly: the quick check
       completes on all three answered, and its score is feedback. Only questions that still exist
       are counted, so an answer saved for a question that was later removed cannot hold the step. */
    const quizAnswered = P.quiz.filter((x) => st.quizAns && st.quizAns[x.id] != null).length;
    const stepDone = { words: st.flipped.length >= P.vocab.length, quiz: quizAnswered >= P.quiz.length, read: st.readAns != null, video: st.videoDone && P.videoQs.every((x) => st.vq[x.id] != null) };
    let inner = '';
    if (s === 'words') inner = `<p class="eyebrow">${stageOf('prep')} · ${k + 1}/${steps.length}</p><h1>${t('prVocab')}</h1>${EL.tutor('greeting', 'prep', null, { size: 66, cls: 'mini' })}<p class="lead">${t('prVocabHint', { n: P.vocab.length })}</p>
      <p class="callout"><b>${esc(EL.S.lang === 'ar' ? 'اضغط الكارت نفسه' : 'Tap the card itself')}</b> ${esc(EL.S.lang === 'ar'
        ? 'كل كارت بيتفتح لما تضغطه، وبعدها تشوف المعنى والمثال. الاستماع اختياري ومش شرط للانتقال، وزرار Next بيفتح لما كل الكروت تتفتح.'
        : 'Each card opens when you tap it, and then shows its meaning and an example. Listening is optional and is not what moves you on: Next opens when every card has been opened.')}</p>
      <ul class="flips">${P.vocab.map((v, i) => { const on = st.flipped.includes(i);
        return `<li><button type="button" class="flip-c ${on ? 'open' : ''}" data-flip="${i}" aria-expanded="${on}"><span class="fw">${en(esc(v.en))}<span class="scale"><i style="width:${v.pct}%"></i></span></span>${on ? `<span class="fb"><span class="ar-gloss" lang="ar" dir="rtl">${esc(v.ar)}</span>${en('<small>' + esc(v.ex) + '</small>', 'ex')}</span>` : `<span class="muted sm">${t('tapEnlarge')}</span>`}</button>${P.wordsAudio ? `<span class="w-aud">${EL.player('prep-' + (window.SESSION_KEY || EL.SKEY) + '-w' + String(i + 1).padStart(2, '0') + '.mp3', { compact: true, label: v.en })}</span>` : ''}</li>`; }).join('')}</ul>
      <p class="callout"><b>${t('prError')}.</b> ${esc(EL.S.lang === 'ar' && P.errorNote.ar ? P.errorNote.ar : P.errorNote.en)}</p>
      ${P.dialoguePending ? `<p class="callout">${esc(LP({ en: 'Read the conversation aloud with a partner. The two recordings of this conversation are not in yet.', ar: 'اقرا المحادثة بصوت عالي مع حد. التسجيلين بتوع المحادثة دي لسه مش موجودين.' }))}</p>` : ''}
      ${P.videoNote ? `<p class="callout">${esc(LP(P.videoNote))}</p>` : ''}`;
    if (s === 'quiz') {
      const q = st.quizAns || {};
      inner = `<p class="eyebrow">${stageOf('prep')} · ${k + 1}/${steps.length}</p><h1>${t('prQuiz')}</h1><p class="muted sm">${t('storyQDone', { a: quizAnswered, b: P.quiz.length })}</p>${P.quiz.map((x, qi) => `<div class="lq"><p class="qn">${en(esc((qi + 1) + '. ' + x.q))}</p><div class="opts">${EL.order('pq-' + x.id, x.o.length).map((i) => { const o = x.o[i]; const sel = q[x.id]; const cls = sel == null ? '' : i === x.a ? 'right' : i === sel ? 'wrong' : 'dim'; return `<button type="button" class="opt ${cls}" data-pq="${x.id}" data-i="${i}" ${sel != null ? 'disabled' : ''}>${en(esc(o))}${sel != null && i === x.a ? icon('check') : ''}</button>`; }).join('')}</div>${q[x.id] != null ? `<p class="why ${q[x.id] === x.a ? 'ok' : 'no'}"><b>${q[x.id] === x.a ? t('correct') : t('wrong')}.</b> ${esc(LP(x.why))}</p>${EL.tutor(q[x.id] === x.a ? 'celebrating' : 'correcting', q[x.id] === x.a ? 'rightL' : 'wrongL', null, { size: 52, cls: 'mini', seed: x.id })}` : ''}</div>`).join('')}
        ${st.quiz ? `<div class="result ${st.quiz.pass ? 'pass' : 'fail'}"><b>${st.quiz.correct} / ${P.quiz.length}</b> ${t('correct').toLowerCase()} · ${st.quiz.pass ? t('passed') : t('notYet')}${st.quiz.pass ? '' : `<button class="btn small" type="button" data-act="prep-retry">${icon('retry')} ${t('retry')}</button>`}</div>` : ''}`;
    }
    if (s === 'read') {
      /* the page's own listen-and-number recording, when the session has one */
      const extra = P.extraAudio ? `<div class="stick-audio">${EL.player(P.extraAudio.file, { speed: true, label: 'Listen and number' })}</div><p class="muted sm">${esc(LP(P.extraAudio.note))}</p>` : '';
      const mark = (txt) => { let o = esc(txt); P.marks.forEach((m) => { o = o.replace(new RegExp('\\b' + m + '\\b', 'gi'), (x) => `<mark>${x}</mark>`); }); return o; };
      const q = P.readQ;
      inner = `<p class="eyebrow">${stageOf('prep')} · ${k + 1}/${steps.length}</p><h1>${esc(LP(P.readingTitle))}</h1>
        <p class="muted sm">${t('prTapLine')}</p>
        ${extra}<div class="dlg" dir="ltr" lang="en">${P.dialogue.map((l, i) => `<div class="dl-line"><b>${esc(l.who)}</b><span>${mark(l.text)}</span>${P.dialoguePending ? '' : `<span class="l-aud">${EL.player(l.audio, { compact: true, label: l.who + ' line ' + (i + 1) })}</span>`}</div>`).join('')}</div>
        <div class="lq"><p class="qn">${en(esc(q.q))}</p><div class="opts">${EL.order('pr-' + (q.id || 'read'), q.o.length).map((i) => { const o = q.o[i]; const sel = st.readAns; const cls = sel == null ? '' : i === q.a ? 'right' : i === sel ? 'wrong' : 'dim'; return `<button type="button" class="opt ${cls}" data-pr="1" data-i="${i}" ${sel != null ? 'disabled' : ''}>${en(esc(o))}${sel != null && i === q.a ? icon('check') : ''}</button>`; }).join('')}</div>${st.readAns != null ? `<p class="why ${st.readAns === q.a ? 'ok' : 'no'}"><b>${st.readAns === q.a ? t('correct') : t('wrong')}.</b> ${esc(LP(q.why))}</p>` : ''}</div>`;
    }
    if (s === 'home') {
      const H = window.HOME, hst = st;
      const got = H.quiz.filter((q, i) => hst.ans[i] != null).length;
      const right = H.quiz.filter((q, i) => hst.ans[i] === q.a).length;
      inner = `<p class="eyebrow">${stageOf('home')}</p><h1>${esc(L(H.title))}</h1>
        <p class="lead">${esc(L(H.intro))}</p>
        <div class="dlg" dir="ltr" lang="en">${H.dialogue.map((l, i) => `<div class="dl-line"><b>${esc(l.who)}</b><span>${esc(l.text)}</span>${H.pendingAudio ? '' : `<span class="l-aud">${EL.player(l.audio, { compact: true, label: l.who + ' ' + (i + 1) })}</span>`}</div>`).join('')}</div>
        <p class="muted sm">${esc(L(H.note))}</p>
        ${H.pendingAudio ? `<p class="callout">${esc(L({ en: 'Read the conversation aloud with a partner. The two recordings of it are not in yet.', ar: 'اقرا المحادثة بصوت عالي مع حد. التسجيلين بتوعها لسه مش موجودين.' }))}</p>` : ''}
        ${H.quiz.map((q, qi) => `<div class="lq"><p class="qn">${en(esc((qi + 1) + '. ' + q.q))}</p><div class="opts">${EL.order('hq:' + qi, q.o.length).map((i) => { const o = q.o[i]; const sel = hst.ans[qi]; const cls = sel == null ? '' : i === q.a ? 'right' : i === sel ? 'wrong' : 'dim'; return `<button type="button" class="opt ${cls}" data-home="${qi}" data-i="${i}" ${sel != null ? 'disabled' : ''}>${en(esc(o))}${sel != null && i === q.a ? icon('check') : ''}</button>`; }).join('')}</div>${hst.ans[qi] != null ? `<p class="why ${hst.ans[qi] === q.a ? 'ok' : 'no'}"><b>${hst.ans[qi] === q.a ? t('correct') : t('wrong')}.</b> ${esc(L(q.why))}</p>` : ''}</div>`).join('')}
        <p class="muted sm">${right}/${H.quiz.length}</p>
        <h2 class="h3 sec">${esc(L(H.task.title))}</h2><p>${esc(L(H.task.body))}</p>
        <textarea class="ta" data-home-text rows="4" placeholder="${esc(L(H.task.ph))}">${esc(hst.text || '')}</textarea>
        <button class="btn ghost" type="button" data-home-save="1">${esc(L(H.task.save))}</button>`;
    }
    if (s === 'video') {
      const vd = P.video, answered = P.videoQs.filter((x) => st.vq[x.id] != null).length;
      inner = `<p class="eyebrow">${stageOf('prep')} · ${k + 1}/${steps.length}</p><h1>${esc(LP(vd.title))}</h1>
        <div class="vid"><video class="vid-el" controls playsinline preload="metadata" poster="${esc(vd.poster || 'vid-poster.webp')}" onended="EL.prepVidEnded()" ontimeupdate="EL.prepVidTick(this)"><source src="${vd.file || 'prep-video.mp4'}" type="video/mp4"></video></div>
        ${vd.length ? `<p class="muted sm">${esc(L(vd.length))}</p>` : vd.minutes ? `<p class="muted sm">${vd.minutes === 1 ? (EL.S.lang === 'ar' ? 'حوالي دقيقة' : 'About a minute') : t('prMin', { n: vd.minutes })}</p>` : ''}
        <h2 class="h3">${t('prCovers')}</h2><ul class="notes">${vd.covers.map((c) => `<li>${esc(LP(c))}</li>`).join('')}</ul>
        <p class="muted sm">${t('prVideoHint')}</p>
        ${st.videoDone ? `<p class="chip on">${icon('check')}${t('prWatched')}</p>` : `<p class="callout">${t('prGateNote')} ${t('prCantWatchNote')}</p><p class="muted sm">${t('prWatchFirst')} ${st.vidPct ? `(${st.vidPct}%)` : ''}</p><button class="btn primary" type="button" onclick="EL.prepVidUnlock()">${t('prCantWatch')}</button>`}
        <h2 class="h3 sec">${t('prVideoQs')}</h2>${st.videoDone ? '' : `<p class="muted sm">${t('prWatchFirst')}</p>`}
        ${P.videoQs.map((x, qi) => `<div class="lq"><p class="qn">${en(esc((qi + 1) + '. ' + x.q))}</p><div class="opts">${EL.order('vq-' + x.id, x.o.length).map((i) => { const o = x.o[i];
          const sel = st.vq[x.id]; const cls = sel == null ? '' : i === x.a ? 'right' : i === sel ? 'wrong' : 'dim';
          return `<button type="button" class="opt ${cls}" data-vq="${x.id}" data-i="${i}" ${sel != null || !st.videoDone ? 'disabled' : ''}>${en(esc(o))}${sel != null && i === x.a ? icon('check') : ''}</button>`;
        }).join('')}</div>${st.vq[x.id] != null ? `<p class="why ${st.vq[x.id] === x.a ? 'ok' : 'no'}"><b>${st.vq[x.id] === x.a ? t('correct') : t('wrong')}.</b> ${esc(LP(x.why))}</p>` : ''}</div>`).join('')}
        <p class="muted sm">${answered}/${P.videoQs.length}</p>`;
    }
    const firstOpen = steps.findIndex((x) => !stepDone[x]);
    const reachable = (i) => firstOpen < 0 || i <= firstOpen;
    const dots = `<div class="substeps">${steps.map((x, i) => (reachable(i)
      ? `<a class="${x === s ? 'on' : ''} ${stepDone[x] ? 'ok' : ''}" href="#/session/${EL.SKEY}/prep/${x}" aria-label="${i + 1}">${i + 1}</a>`
      : `<span class="off" aria-disabled="true" aria-label="${i + 1}">${i + 1}</span>`)).join('')}</div>`;
    const nextStep = steps[k + 1];
    const allDone = steps.every((x) => stepDone[x]);
    const missing = steps.filter((x) => !stepDone[x]);
    const stepName = { words: t('prVocab'), quiz: t('prQuiz'), read: t('prRead'), video: t('prVideo') };
    const opened = (st.flipped || []).filter((i) => i >= 0 && i < P.vocab.length).filter((v, i, a) => a.indexOf(v) === i).length;
    const wordsLeft = `<span class="muted sm" id="flipcount">${esc(EL.S.lang === 'ar' ? opened + ' من ' + P.vocab.length + ' اتفتحوا' : opened + ' of ' + P.vocab.length + ' opened')}</span>`;
    const foot = `${k > 0 ? `<a class="btn ghost" href="#/session/${EL.SKEY}/prep/${steps[k - 1]}">${icon('left', 'flip')}</a>` : '<span></span>'}${s === 'words' ? wordsLeft : ''}
      ${nextStep ? `<a class="btn primary ${stepDone[s] || s === 'read' ? '' : 'off'}" ${stepDone[s] || s === 'read' ? `href="#/session/${EL.SKEY}/prep/${nextStep}"` : `data-act="locked" data-msg="${esc(s === 'words' ? t('prAllFlipped', { n: P.vocab.length }) : t('mustAnswer'))}"`}><span>${t('next')}</span>${icon('right', 'flip')}</a>`
        : `${allDone ? '' : `<p class="muted sm">${t('prToFinish')} ${missing.map((x) => stepName[x]).join(' · ')}</p>`}<button class="btn primary" type="button" data-act="prep-finish" ${allDone ? '' : 'disabled'}>${t('finish')}</button>`}`;
    return EL.shell('prep', dots + inner, foot, (k + 1) / steps.length);
  };

  /* ---------- STORY ---------- */
  /* the story is its own part: one painted video at a time, in order, in the same shell as the rest */
  V.story = (sub) => {
    /* a session whose parts do not include the story has no story page: a typed address goes back to
       the session itself instead of showing a part the session does not have */
    if ((window.STAGES || []).indexOf('story') < 0) { location.hash = '#/session/' + EL.SKEY; return ''; }
    const S2 = window.STORY, st = S().stages.story;
    if (!S2 || !S2.parts || !S2.parts.length) {
      return EL.shell('story', `<p class="eyebrow">${stageOf('story')}</p><h1>${t('st_story')}</h1><p class="lead">${t('storySoon')}</p>`, '');
    }
    /* a student sees only the part that belongs to the session they are in; the other parts are not in
       the list at all, so nothing to scroll past and no part to peek at ahead of their class */
    const parts = S2.parts.filter((x) => !x.session || x.session === EL.SKEY);
    const LP = (x) => (x == null ? '' : typeof x === 'string' ? x : (EL.S.lang === 'ar' && x.ar ? x.ar : x.en || ''));
    st.watched = st.watched || []; st.ans = st.ans || {};
    const found = parts.findIndex((x) => x.id === sub);
    const k = found < 0 ? 0 : found;
    const part = parts[k];
    const watched = st.watched.indexOf(part.id) >= 0;
    const qs = part.qs || [];
    const keyOf = (q) => part.id + ':' + q.id;
    const answered = qs.filter((q) => st.ans[keyOf(q)] != null).length;
    const allAns = answered === qs.length;
    const pips = parts.map((x, n) => (n === k
      ? `<span class="on" aria-current="true">${n + 1}</span>`
      : st.watched.indexOf(x.id) >= 0
        ? `<a class="ok" href="#/session/${EL.SKEY}/story/${x.id}" aria-label="${esc(t('storyPart', { n: n + 1, t: parts.length }))}">${n + 1}</a>`
        : `<span aria-label="${esc(t('storyPart', { n: n + 1, t: parts.length }))}">${n + 1}</span>`)).join('');
    /* the questions open once the part has been watched: they are about what the child just saw */
    const quiz = (watched && qs.length) ? `<div class="story-quiz">
      <h2 class="h3">${t('storyQTitle')}</h2>
      <p class="muted sm">${t('storyQNote')} <b>${esc(t('storyQDone', { a: answered, b: qs.length }))}</b></p>
      ${qs.map((q, qi) => { const sel = st.ans[keyOf(q)];
        return `<div class="lq"><p class="qn">${en(esc((qi + 1) + '. ' + q.q))}</p><div class="opts">${EL.order('sq-' + q.id, q.o.length).map((i) => { const o = q.o[i];
          const cls = sel == null ? '' : i === q.a ? 'right' : i === sel ? 'wrong' : 'dim';
          return `<button type="button" class="opt ${cls}" data-act="story-answer" data-sp="${esc(part.id)}" data-sq="${esc(q.id)}" data-i="${i}" ${sel != null ? 'disabled' : ''}>${en(esc(o))}${sel != null && i === q.a ? icon('check') : ''}</button>`; }).join('')}</div>${sel != null ? `<p class="why ${sel === q.a ? 'ok' : 'no'}"><b>${sel === q.a ? t('correct') : t('wrong')}.</b> ${esc(LP(q.why))}</p>` : ''}</div>`; }).join('')}
    </div>` : '';
    const inner = `<p class="eyebrow">${stageOf('story')} · ${esc(t('storyPart', { n: k + 1, t: parts.length }))}</p><h1>${esc(L(S2.title))}</h1>
      <div class="substeps">${pips}</div>
      ${part.text
        ? `<div class="story-text" dir="ltr" lang="en">${(Array.isArray(part.text) ? part.text : [part.text]).map((x) => `<p>${esc(typeof x === 'string' ? x : L(x))}</p>`).join('')}</div>${part.img ? `<figure class="story-fig"><img src="${esc(part.img)}" alt="" loading="lazy" onerror="EL.imgMissing(this)"></figure>` : ''}`
        : `<div class="vid"><video class="vid-el" controls playsinline preload="metadata" poster="${esc(part.poster || '')}" onended="EL.storyEnded('${part.id}')" ontimeupdate="EL.storyTick(this,'${part.id}')"><source src="${esc(part.file)}" type="video/mp4"></video></div>`}
      ${part.line ? `<p class="lead">${esc(L(part.line))}</p>` : ''}
      ${part.text
        ? `<button class="btn ${watched ? 'ghost' : 'primary'} block" type="button" data-act="story-watched" data-p="${part.id}" ${watched ? 'disabled' : ''}>${watched ? icon('check') : ''}${t('stRead')}</button>`
        : (watched
            ? `<p class="callout ok">${icon('check')} ${t('stWatched')}</p>`
            : `<p class="callout">${t('stGateNote')} ${t('stCantPlayNote')}</p><button class="btn ghost block" type="button" data-act="story-cantplay" data-p="${part.id}">${t('stCantPlay')}</button>`)}
      ${quiz}`;
    const last = k === parts.length - 1;
    const back = k > 0 ? `<a class="btn ghost" href="#/session/${EL.SKEY}/story/${parts[k - 1].id}">${icon('left', 'flip')}</a>` : '<span></span>';
    const ready = watched && allAns;
    const fwd = ready
      ? (last ? `<button class="btn primary" type="button" data-act="story-finish">${t('finish')}</button>` : `<a class="btn primary" href="#/session/${EL.SKEY}/story/${parts[k + 1].id}"><span>${t('next')}</span>${icon('right', 'flip')}</a>`)
      : `<button class="btn primary off" type="button" data-act="locked" data-msg="${esc(watched ? t('mustAnswer') : t('storyWatchFirst'))}"><span>${t('next')}</span>${icon('right', 'flip')}</button>`;
    /* the last part finishes from inside the page, not from a fixed bar, for the same phone reason as the lecture */
    const innerLast = last ? inner + `<div class="card-finish">${fwd}${k > 0 ? `<div class="card-back">${back}</div>` : ''}</div>` : inner;
    return EL.shell('story', innerLast, last ? '' : back + fwd, (k + 1) / parts.length);
  };
  EL.storyTick = (v, id) => { if (v && v.duration && (v.currentTime >= v.duration - 0.6 || v.currentTime >= v.duration * 0.8)) EL.storyEnded(id); };
  EL.storyEnded = (id) => {
    const st = EL.S.stages.story; st.watched = st.watched || [];
    if (st.watched.indexOf(id) < 0) { st.watched.push(id); EL.save(); EL.render(); }
  };

  /* ---------- TOOLS SHEET ---------- */
  EL.openTools = () => {
    if (!API.dev()) return; /* the tools sheet is part of the review layer */
    let d = document.getElementById('tools');
    if (d) d.remove();
    d = document.createElement('dialog'); d.id = 'tools'; d.className = 'sheet';
    d.innerHTML = `<div class="sheet-in"><div class="sheet-h"><h2 class="h3">${t('tools')}</h2><button class="icon-btn" type="button" data-sheet="close" aria-label="${esc(t('close'))}">${icon('x')}</button></div>
      <p class="muted sm">${t('toolsNote')}</p>
      <a class="btn ghost block" href="#/teacher" data-sheet="close">${icon('user')} ${t('teacherView')}</a>
      <label class="switch"><input type="checkbox" data-sheet="short" ${S().demoShort ? 'checked' : ''}><span>${t('demoShort')}</span></label>
      <h3 class="h4">${t('ffTitle')}</h3><p class="muted sm">${t('ffNote')}</p>
      <div class="row"><select id="ffSel" aria-label="${esc(t('ffTitle'))}">${STAGES.map((s) => `<option value="${s}">${EL.stageName(s)}</option>`).join('')}</select><button class="btn small" type="button" data-sheet="ff">${t('ffGo')}</button></div>
      <button class="btn danger block" type="button" data-sheet="reset">${icon('retry')} ${t('resetAll')}</button></div>`;
    document.body.appendChild(d); d.showModal();
    d.addEventListener('click', (e) => {
      const a = e.target.closest('[data-sheet]');
      if (e.target === d) return d.close();
      if (!a) return;
      const k = a.dataset.sheet;
      if (k === 'close') d.close();
      if (k === 'short') { S().demoShort = a.checked; EL.save(); }
      if (k === 'reset') { EL.reset(); d.close(); location.hash = '#/path'; EL.render(); }
      if (k === 'ff') {
        const target = document.getElementById('ffSel').value, ti = STAGES.indexOf(target);
        const x = EL.S.stages;
        STAGES.slice(0, ti).forEach((s) => { EL.ffDone(s); });
        EL.save(); d.close(); location.hash = EL.SP + '/' + target; EL.render();
      }
    });
  };
  /* the questions open on a real watch, not on a button: the part of the video the student has
     actually played is added up, and skipping to the end does not count as watching */
  EL.prepVidTick = (v) => {
    if (!v || !v.duration || !isFinite(v.duration)) return;
    const st = EL.S.stages.prep;
    if (st.videoDone) return;
    const t = v.currentTime || 0;
    if (v._last != null && !v.paused) { const d = t - v._last; if (d > 0 && d < 1.5) v._seen = (v._seen || 0) + d; }
    v._last = t;
    const pct = Math.min(100, Math.round(((v._seen || 0) / v.duration) * 100));
    if (pct !== st.vidPct) { st.vidPct = pct; EL.save(); }
    if (pct >= 80 || (v.ended && pct >= 60)) EL.prepVidEnded();
  };
  EL.prepVidEnded = () => { const st = EL.S.stages.prep; if (!st.videoDone) { st.videoDone = true; EL.save(); EL.render(); } };
  EL.prepVidUnlock = () => { const st = EL.S.stages.prep; if (!st.videoDone) { st.videoDone = true; st.videoUnlocked = true; EL.save(); EL.render(); } };
  EL.ffDone = (s) => {
    const x = EL.S.stages;
    if (s === 'lecture') { window.STUDY.forEach((c) => { if (!x.lecture.seen.includes(c.id)) x.lecture.seen.push(c.id); }); }
    if ((s === 'grammar' || s === 'vocab') && !x[s].attempts.length) { x[s].attempts.push({ pct: 87, correct: 13, total: 15, at: Date.now(), items: [] }); EL.pushScore('S1 ' + s, 87); }
    if (s === 'listen') { window.LISTEN.qs.forEach((c) => (x.listen.ans[c.id] = c.a)); x.listen.pre = true; x.listen.heard = true; }
    if (s === 'reading' && !x.reading.attempts.length) { x.reading.attempts.push({ pct: 83, correct: 5, total: 6, at: Date.now(), items: [] }); x.reading.personal = x.reading.personal || 'My busy days are Sunday to Tuesday because I work. On Fridays I relax with my family and I go on the Internet.'; EL.pushScore('S1 Reading', 83); }
    if (s === 'writing' && !x.writing.result) { const M = window.WRITING.model; x.writing.text = Array.isArray(M) ? M.join(' ') : String(M || ''); x.writing.result = { score: 85, sent: 10, words: 105, phrases: 6 }; }
    if (s === 'speaking') { x.speaking.submitted = true; }
    if (s === 'shadowing') { window.SHADOW.lines.forEach((l) => (x.shadowing.takes[l.id] = 2)); }
    if (s === 'prep') { x.prep.flipped = window.PREP.vocab.map((v, i) => i); x.prep.quiz = { correct: 4, pass: true }; x.prep.readAns = window.PREP.readQ.a; x.prep.videoDone = true; window.PREP.videoQs.forEach((q) => (x.prep.vq[q.id] = q.a)); }
    x[s].done = true;
    EL.S.approvals = EL.S.approvals.filter((a) => a.stage !== s);
  };

  /* ---------- TEACHER ---------- */
  const ROSTER = [
    { n: 'Sara Hassan', done: 5, last: 'speaking', ago: { en: '2 h ago', ar: 'قبل ساعتين' } },
    { n: 'Mahmoud Adel', done: 7, last: 'prep', ago: { en: 'yesterday', ar: 'أمس' } },
    { n: 'Nada Samir', done: 2, last: 'grammar', ago: { en: '5 h ago', ar: 'قبل 5 ساعات' } },
    { n: 'Youssef Nabil', done: 0, last: null, ago: { en: '', ar: '' } }
  ];
  function teacherTracker() {
    const stg = S().stages;
    const rows = STAGES.map((s) => {
      const st = EL.stageStatus(s);
      let detail = '';
      if (s === 'lecture') detail = `${stg.lecture.seen.length}/${window.STUDY.length} cards`;
      if (s === 'listen') detail = `${Object.keys(stg.listen.ans).length}/${window.LISTEN.qs.length}${stg.listen.unlock ? ' · ' + t('lsUnlockedTag') : ''}`;
      if (s === 'grammar' || s === 'vocab') detail = stg[s].attempts.length ? `${stg[s].attempts.length} ${t('attempts')} · ${t('best')} ${Math.max(...stg[s].attempts.map((a) => a.pct))}%` : '';
      if (s === 'reading') detail = stg.reading.attempts.length ? `${stg.reading.attempts.length} ${t('attempts')} · ${t('best')} ${Math.max(...stg.reading.attempts.map((a) => a.pct))}%` : '';
      if (s === 'writing') detail = stg.writing.result ? `${stg.writing.result.sent} · ${stg.writing.result.words} ${t('words')}` : '';
      if (s === 'speaking') detail = `${Object.keys(stg.speaking.answers).length}/6`;
      if (s === 'shadowing') detail = Object.values(stg.shadowing.takes).reduce((a, b) => a + b, 0) + ' ' + t('takes');
      if (s === 'prep') detail = stg.prep.quiz ? `${stg.prep.quiz.correct}/${window.PREP.quiz.length}` : '';
      if (s === 'story' && window.STORY) { const qn = (window.STORY.parts || []).reduce((a, x) => a + (x.qs || []).length, 0); const an = Object.keys(stg.story.ans || {}).length; detail = `${an}/${qn}${(stg.story.unlock && Object.keys(stg.story.unlock).length) ? ' · ' + t('stUnlockTag') : ''}`; }
      const ap = EL.approvalStatus(s);
      return `<li><span class="st-ic ${st} sm">${st === 'done' ? icon('check') : st === 'locked' ? icon('lock') : icon(EL.stageIcon[s])}</span><span class="tr-main"><b>${EL.stageName(s)}</b><small class="muted">${esc(detail)}</small></span>${ap === 'approved' ? `<span class="pill ok">${t('approved')}</span>` : ap === 'pending' ? `<span class="pill warn">${t('pending')}</span>` : ap === 'redo' ? `<span class="pill bad">${t('redo')}</span>` : ''}</li>`;
    }).join('');
    // submitted work
    const w = [];
    if (stg.reading.personal) w.push(`<div class="work"><b>${t('st_reading')} · ${t('rPersonal')}</b><p dir="auto">${esc(stg.reading.personal)}</p></div>`);
    if (stg.writing.text) w.push(`<div class="work"><b>${t('st_writing')}</b><p dir="auto">${esc(stg.writing.text)}</p></div>`);
    window.SPEAKING.qs.forEach((q, i) => { const a = stg.speaking.answers[q.id]; if (a && EL.blobs.get('sp-' + q.id)) w.push(`<div class="work"><b>${t('st_speaking')} ${i + 1}</b><p class="muted sm" lang="en" dir="ltr">${esc(q.q)}</p>${EL.player('rec:sp-' + q.id, { compact: true, dur: a.dur })}</div>`); else if (a) w.push(`<div class="work"><b>${t('st_speaking')} ${i + 1}</b><p class="muted sm">${Math.round(a.dur)} ${t('spSeconds')}</p></div>`); });
    window.SHADOW.lines.forEach((l) => { const n = stg.shadowing.takes[l.id]; for (let k = 1; k <= (n || 0); k++) { const key = `sh-${l.id}-${k}`; if (EL.blobs.get(key)) w.push(`<div class="work"><b>${t('st_shadowing')} · ${esc(l.text)}</b><small class="muted"> ${t('shTake')} ${k}</small>${EL.player('rec:' + key, { compact: true })}</div>`); } });
    const reqs = S().approvals.filter((a) => a.status === 'pending');
    return { rows, work: w.join('') || `<p class="muted">${t('none')}</p>`, reqs };
  }
  /* what the student said about their own free time, for the teacher to use in class */
  const vfTeacher = () => {
    const card = (window.STUDY || []).find((c) => c.type === 'vocab');
    const st = S().stages.lecture.vf || {};
    if (!card || !Object.keys(st).length) return '';
    const rows = card.items.map((it, i) => (st[i] == null ? '' : `<div class="work"><b>${esc(it.en)}</b><p class="muted sm">${esc((card.ask || [])[st[i]] || '')}</p></div>`)).join('');
    if (!rows) return '';
    return `<h3 class="h4">${t('st_vocab')} · ${esc(C.student.name)}</h3><div class="works">${rows}</div>`;
  };
  V.teacher = () => {
    const tr = teacherTracker();
    const rel = [1, 2].map((n) => {
      const on = EL.released(n), title = L(C.sessions[n - 1].title);
      const roster = [{ n: C.student.name + ' (' + t('you') + ')', done: n === 1 ? EL.doneCount() : 0, last: EL.currentStage(), live: true }]
        .concat(n === 1 ? ROSTER : ROSTER.map((r) => ({ n: r.n, done: 0, last: null, sample: true })));
      return `<section class="card pad"><div class="rel-h"><div><p class="eyebrow">${t('session')} ${n}</p><h2 class="h3">${esc(title)}</h2></div><span class="pill ${on ? 'ok' : ''}">${on ? t('released') : t('notReleased')}</span></div>
        <p class="muted sm">${t('group')}: ${t('groupName')}</p>
        <button class="btn ${on ? 'ghost' : 'primary'} block" type="button" data-rel="${n}">${on ? t('holdBack') : t('releaseNow')}</button>
        <h3 class="h4">${t('roster')} · ${roster.length} ${t('students')}</h3>
        <ul class="roster">${roster.map((r) => {
          const d = r.sample && n === 2 ? 0 : r.done;
          const txt = !on ? '' : d === 0 && !r.live ? t('notOpened') : d === 7 ? t('finished') : `${d} ${t('stagesShort')}`;
          return `<li class="${r.live ? 'live' : ''}"><span class="av">${esc(r.n[0])}</span><span class="tr-main"><b>${esc(r.n)}</b><small class="muted">${on ? esc(txt) + (r.last && d < 7 && d > 0 ? ' · ' + t('lastDone', { s: EL.stageName(r.live ? STAGES[Math.max(0, d - 1)] : r.last) }) : '') : t('notOpened')}</small></span>${on ? `<span class="gates">${STAGES.map((s, i) => `<i class="${i < d ? 'on' : ''}"></i>`).join('')}</span>` : ''}</li>`;
        }).join('')}</ul>${n === 1 ? vfTeacher() : ''}</section>`;
    }).join('');
    return `${EL.bar({ back: '#/path', title: `<span>${t('teacher')}</span>` })}
    <main class="page"><section class="s-head"><p class="eyebrow">${t('teacher')}</p><h1>${t('teacherSub')}</h1></section>
      <div class="stack">
      <h2 class="h3 sec">${t('release')}</h2><p class="muted sm">${t('releaseSub')}</p>${rel}<p class="muted xs">${t('sampleRoster')}</p>
      <h2 class="h3 sec">${t('tracker')} · ${esc(C.student.name)}</h2><section class="card pad"><ul class="trk">${tr.rows}</ul></section>
      <h2 class="h3 sec">${t('submitted')}</h2><section class="card pad works">${tr.work}</section>
      <h2 class="h3 sec">${EL.S.lang === 'ar' ? 'الألعاب' : 'Games'}</h2><section class="card pad"><a class="game-link" href="#/teacher/games/number-board"><b>${EL.S.lang === 'ar' ? 'لعبة لوحة الأرقام · FU4' : 'Number board · FU4'}</b><span class="muted sm">${EL.S.lang === 'ar' ? 'لعبة فرق للفصل' : 'A class-time team board'}</span></a></section>
      </div></main>`;
  };

  /* ---------- actions for views.js ---------- */
  document.addEventListener('click', (e) => {
    if (e.target.closest && e.target.closest('.player')) return;
    const b = e.target.closest('button, [data-lq], [data-flip]');
    if (!b) return;
    const st = S().stages;
    if (b.dataset.ret != null) {
      const R = window.RETRIEVAL, rs = st.retrieval;
      const id = b.dataset.ret, it = [].concat((R.pools.d1 && R.pools.d1.items) || [], (R.pools.d3 && R.pools.d3.items) || [], (R.pools.d6 && R.pools.d6.items) || []).find((x) => x.id === id);
      rs.ans[id] = +b.dataset.i;
      if (it && +b.dataset.i !== it.a && rs.wrong.indexOf(id) < 0) rs.wrong.push(id);
      EL.sfx(it && +b.dataset.i === it.a ? 'correct' : 'wrong');
      const drawn = (rs.set && rs.set.items) || [];
      const rq = (R.reading && R.reading.qs) || [];
      if (drawn.every((x) => rs.ans[x] != null) && rq.every((x, i) => rs.ans['r' + i] != null)) { retrRecord(st, R, rs); EL.complete('retrieval'); }
      EL.save(); const y = window.scrollY; EL.render(); window.scrollTo(0, y);
    } else if (b.dataset.retr != null) {
      const R = window.RETRIEVAL, rs = st.retrieval, qi = +b.dataset.retr;
      rs.ans['r' + qi] = +b.dataset.i;
      if (+b.dataset.i !== R.reading.qs[qi].a && rs.wrong.indexOf('r' + qi) < 0) rs.wrong.push('r' + qi);
      EL.sfx(+b.dataset.i === R.reading.qs[qi].a ? 'correct' : 'wrong');
      const drawn = (rs.set && rs.set.items) || [];
      if (drawn.every((x) => rs.ans[x] != null) && R.reading.qs.every((x, i) => rs.ans['r' + i] != null)) { retrRecord(st, R, rs); EL.complete('retrieval'); }
      EL.save(); const y = window.scrollY; EL.render(); window.scrollTo(0, y);
    } else if (b.dataset.retJump) {
      /* the screen is long, and the part only counts when every question is answered: take the
         student to the first one still open instead of leaving them to hunt for it */
      const el = document.getElementById(b.dataset.retJump);
      if (el) { el.scrollIntoView({ behavior: 'smooth', block: 'center' }); el.classList.add('lq-jump'); setTimeout(() => el.classList.remove('lq-jump'), 1600); }
    } else if (b.dataset.retNew) {
      st.retrieval.set = null; st.retrieval.ans = {}; st.retrieval.done = false;
      EL.save(); const y = window.scrollY; EL.render(); window.scrollTo(0, y);
    } else if (b.dataset.home != null) {
      const qi = +b.dataset.home, H = window.HOME;
      st.home.ans[qi] = +b.dataset.i;
      EL.sfx(st.home.ans[qi] === H.quiz[qi].a ? 'correct' : 'wrong');
      if (H.quiz.every((q, i) => st.home.ans[i] != null)) EL.complete('home');
      EL.save(); const y = window.scrollY; EL.render(); window.scrollTo(0, y);
    } else if (b.dataset.homeRetry) {
      st.home.ans = {}; st.home.done = false; EL.save();
      const y = window.scrollY; EL.render(); window.scrollTo(0, y);
    } else if (b.dataset.homeSave) {
      const ta = document.querySelector('[data-home-text]');
      st.home.text = ta ? ta.value : ''; EL.save(); EL.complete('home');
      EL.toast(EL.S.lang === 'ar' ? 'تم الحفظ' : 'Saved'); const y = window.scrollY; EL.render(); window.scrollTo(0, y);
    } else if (b.dataset.say != null) { EL.say(b.dataset.say, b); }
    else if (b.dataset.lq) {
      st.study.listen[b.dataset.lq] = +b.dataset.i; EL.save();
      const y = window.scrollY; EL.render(); window.scrollTo(0, y);
    } else if (b.dataset.flip != null) {
      const i = +b.dataset.flip; if (!st.prep.flipped.includes(i)) st.prep.flipped.push(i); EL.save(); const y = window.scrollY; EL.render(); window.scrollTo(0, y);
    } else if (b.dataset.pq) {
      st.prep.quizAns = st.prep.quizAns || {}; st.prep.quizAns[b.dataset.pq] = +b.dataset.i; { const PQ = window.PREP.quiz.find((q) => q.id === b.dataset.pq); EL.sfx(PQ && +b.dataset.i === PQ.a ? 'correct' : 'wrong'); }
      const P = window.PREP;
      /* only the questions that still exist are counted: a saved answer for a question that was
         removed later must not stop the score from being worked out */
      const answeredNow = P.quiz.filter((q) => st.prep.quizAns[q.id] != null).length;
      if (answeredNow === P.quiz.length) { const c = P.quiz.filter((q) => st.prep.quizAns[q.id] === q.a).length; st.prep.quiz = { correct: c, pass: c / P.quiz.length >= (typeof P.pass === 'number' ? P.pass : 0.7) }; }
      EL.save(); const y = window.scrollY; EL.render(); window.scrollTo(0, y);
    } else if (b.dataset.vq) { st.prep.vq[b.dataset.vq] = +b.dataset.i; { const VQ = window.PREP.videoQs.find((q) => q.id === b.dataset.vq); EL.sfx(VQ && +b.dataset.i === VQ.a ? 'correct' : 'wrong'); } EL.save(); const y = window.scrollY; EL.render(); window.scrollTo(0, y); }
    else if (b.dataset.pr) { st.prep.readAns = +b.dataset.i; { const RQ = window.PREP.readQ; EL.sfx(+b.dataset.i === RQ.a ? 'correct' : 'wrong'); } EL.save(); const y = window.scrollY; EL.render(); window.scrollTo(0, y); }
    else if (b.dataset.act === 'prep-retry') { st.prep.quizAns = {}; st.prep.quiz = null; EL.save(); EL.render(); }
    else if (b.dataset.act === 'prep-video') { st.prep.videoDone = true; EL.save(); EL.render(); }
    else if (b.dataset.act === 'study-finish') { EL.complete('study'); EL.toast(t('saved')); location.hash = EL.SP + ''; }
    else if (b.dataset.act === 'prep-finish') { EL.complete('prep'); location.hash = EL.SP + '/complete'; EL.render(); }
    else if (b.dataset.rel) { const n = b.dataset.rel; S().release[n] = !S().release[n]; EL.save(); const y = window.scrollY; EL.render(); window.scrollTo(0, y); }
    else if (b.dataset.ap) { const a = S().approvals.filter((x) => x.stage === b.dataset.st && x.status === 'pending').pop(); if (a) { a.status = b.dataset.ap; if (a.status === 'approved') EL.award(b.dataset.st, 30); EL.save(); EL.render(); } }
  });
})();
