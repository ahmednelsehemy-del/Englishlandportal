/* The tutor character: hand-drawn SVG, seven states, Egyptian Arabic lines. */
(function () {
  const EL = window.EL;
  const NAME = { ar: 'مستر شعبان', en: 'Mr Shaaban' };
  EL.tutorName = NAME;

  const NAVY = '#10173A', SKIN = '#F6D883', SKIN2 = '#E7B845', CREAM = '#FFF8E1', GOLD = '#EAB531';
  const brow = (x, y, a, w) => `<path d="M${x - w} ${y + a} L${x + w} ${y - a}" stroke="${NAVY}" stroke-width="4.5" stroke-linecap="round"/>`;

  function face(state) {
    // eyes: [lx, ly, rx, ry] pupil offsets
    let eyes = '', brows = '', mouth = '', extra = '';
    const eye = (cx, dx, dy, r) => `<circle cx="${cx + dx}" cy="${88 + dy}" r="${r || 5.5}" fill="${NAVY}"/>`;
    const closedEye = (cx) => `<path d="M${cx - 12} 90 Q${cx} 98 ${cx + 12} 90" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>`;
    const happyEye = (cx) => `<path d="M${cx - 11} 93 Q${cx} 78 ${cx + 11} 93" fill="none" stroke="${NAVY}" stroke-width="4.5" stroke-linecap="round"/>`;
    const smile = `<path d="M84 124 Q100 140 116 124" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>`;
    switch (state) {
      case 'greeting':
        eyes = eye(76, 1, 0) + eye(124, 1, 0); brows = brow(76, 66, 3, 11) + brow(124, 66, -3, 11) ; mouth = `<path d="M82 122 Q100 146 118 122 Z" fill="#fff" stroke="${NAVY}" stroke-width="4" stroke-linejoin="round"/>`; break;
      case 'thinking':
        eyes = eye(76, 5, -6) + eye(124, 5, -6); brows = brow(76, 66, 4, 11) + `<path d="M113 70 L135 66" stroke="${NAVY}" stroke-width="4.5" stroke-linecap="round"/>`;
        mouth = `<path d="M90 128 Q100 122 112 128" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>`;
        extra = `<g class="mc-float"><circle cx="160" cy="40" r="4" fill="${GOLD}"/><circle cx="170" cy="26" r="6" fill="${GOLD}"/><text x="176" y="20" font-size="26" font-weight="700" fill="${NAVY}" font-family="Fraunces,serif">?</text></g>`; break;
      case 'pointing':
        eyes = eye(76, 6, 2) + eye(124, 6, 2); brows = brow(76, 66, 1, 11) + brow(124, 66, -1, 11); mouth = smile; break;
      case 'pleased':
        eyes = happyEye(76) + happyEye(124); brows = brow(76, 62, 2, 11) + brow(124, 62, -2, 11); mouth = `<path d="M80 122 Q100 148 120 122" fill="none" stroke="${NAVY}" stroke-width="4.5" stroke-linecap="round"/>`;
        extra = `<circle cx="60" cy="112" r="8" fill="#F29BA4" opacity=".55"/><circle cx="140" cy="112" r="8" fill="#F29BA4" opacity=".55"/>`; break;
      case 'celebrating':
        eyes = happyEye(76) + happyEye(124); brows = brow(76, 62, 3, 11) + brow(124, 62, -3, 11); mouth = `<path d="M78 120 Q100 158 122 120 Z" fill="#7a1627" stroke="${NAVY}" stroke-width="4" stroke-linejoin="round"/><path d="M88 136 Q100 128 112 136 Q100 144 88 136Z" fill="#F29BA4"/>`;
        extra = `<g class="mc-conf"><rect x="22" y="30" width="9" height="9" fill="${GOLD}" transform="rotate(20 26 34)"/><rect x="170" y="50" width="9" height="9" fill="#E0607A" transform="rotate(-20 174 54)"/><circle cx="40" cy="62" r="5" fill="#0C7F5D"/><circle cx="162" cy="22" r="5" fill="${GOLD}"/><rect x="136" y="14" width="8" height="8" fill="#1E3FD8" transform="rotate(35 140 18)"/><rect x="52" y="12" width="8" height="8" fill="#E0607A" transform="rotate(10 56 16)"/></g>`; break;
      case 'correcting':
        eyes = eye(76, 0, 2) + eye(124, 0, 2); brows = brow(76, 66, -2, 11) + `<path d="M113 72 L135 64" stroke="${NAVY}" stroke-width="4.5" stroke-linecap="round"/>`;
        mouth = `<path d="M86 126 Q96 132 104 126 Q110 120 116 126" fill="none" stroke="${NAVY}" stroke-width="4" stroke-linecap="round"/>`;
        extra = `<path d="M150 70 q6 10 0 14 q-6 -4 0 -14z" fill="#7CC4F0" stroke="${NAVY}" stroke-width="2"/>`; break;
      case 'waiting':
        eyes = closedEye(76) + closedEye(124); brows = brow(76, 68, -2, 10) + brow(124, 68, 2, 10); mouth = `<ellipse cx="100" cy="130" rx="6" ry="5" fill="${NAVY}"/>`;
        extra = `<g class="mc-zz" font-family="Fraunces,serif" font-weight="700" fill="${NAVY}"><text x="150" y="52" font-size="24">z</text><text x="166" y="34" font-size="18">z</text><text x="178" y="20" font-size="13">z</text></g>`; break;
      default:
        eyes = eye(76, 0, 0) + eye(124, 0, 0); mouth = smile;
    }
    return { eyes, brows, mouth, extra };
  }

  function arms(state) {
    const st = `fill="none" stroke="${NAVY}" stroke-width="9" stroke-linecap="round"`;
    const hand = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="${SKIN}" stroke="${NAVY}" stroke-width="3.5"/>`;
    switch (state) {
      case 'greeting': return `<path d="M62 160 Q40 172 36 196" ${st}/>${hand(36, 198)}<g class="mc-wave"><path d="M138 160 Q166 150 170 118" ${st}/>${hand(170, 112)}</g>`;
      case 'thinking': return `<path d="M62 160 Q44 176 44 198" ${st}/>${hand(44, 200)}<path d="M138 164 Q150 176 126 142 Q112 138 112 126" ${st}/>${hand(111, 126)}`;
      case 'pointing': return `<path d="M62 160 Q44 176 44 198" ${st}/>${hand(44, 200)}<path d="M138 162 Q164 164 184 158" ${st}/><path d="M184 158 l12 -2" stroke="${NAVY}" stroke-width="5" stroke-linecap="round"/>${hand(184, 158)}`;
      case 'pleased': return `<path d="M62 160 Q44 176 44 198" ${st}/>${hand(44, 200)}<path d="M138 160 Q156 176 156 198" ${st}/>${hand(156, 200)}`;
      case 'celebrating': return `<path d="M62 160 Q36 150 30 112" ${st}/>${hand(30, 106)}<path d="M138 160 Q164 150 170 112" ${st}/>${hand(170, 106)}`;
      case 'correcting': return `<path d="M62 160 Q44 176 44 198" ${st}/>${hand(44, 200)}<path d="M138 162 Q164 156 160 122" ${st}/>${hand(160, 116)}<path d="M160 108 l0 -20" stroke="${NAVY}" stroke-width="6" stroke-linecap="round"/>`;
      case 'waiting': return `<path d="M62 162 Q80 176 96 168" ${st}/><path d="M138 162 Q120 176 104 168" ${st}/>`;
      default: return '';
    }
  }

  EL.mascot = (state, px, cls) => {
    const f = face(state);
    const anim = state === 'celebrating' ? 'mc-bounce' : state === 'waiting' ? 'mc-sleep' : 'mc-idle';
    return `<svg class="mascot ${anim} ${cls || ''}" width="${px || 96}" height="${Math.round((px || 96) * 1.1)}" viewBox="0 0 200 220" role="img" aria-label="${NAME.en}" focusable="false">
      <ellipse cx="100" cy="213" rx="52" ry="6" fill="rgba(16,23,58,.15)"/>
      <g class="mc-body">
        <path d="M66 152 L134 152 L146 206 Q100 214 54 206 Z" fill="${NAVY}"/>
        <path d="M86 152 L100 176 L114 152Z" fill="${CREAM}"/>
        <path d="M88 158 l12 8 l12 -8 l-3 14 l-9 -4 l-9 4z" fill="${GOLD}" stroke="${NAVY}" stroke-width="2.5" stroke-linejoin="round"/>
        <rect x="74" y="202" width="20" height="9" rx="4" fill="${NAVY}"/><rect x="106" y="202" width="20" height="9" rx="4" fill="${NAVY}"/>
        ${arms(state)}
        <g class="mc-head" ${state === 'waiting' ? 'transform="rotate(-7 100 140)"' : ''}>
          <path d="M44 100 Q36 40 100 36 Q164 40 156 100 Q160 150 100 154 Q40 150 44 100Z" fill="${SKIN}" stroke="${NAVY}" stroke-width="4"/>
          <path d="M84 36 Q78 14 96 10 M100 35 Q104 8 120 14 M114 38 Q132 22 138 34" fill="none" stroke="${NAVY}" stroke-width="4.5" stroke-linecap="round"/>
          <ellipse cx="100" cy="108" rx="13" ry="11" fill="${SKIN2}" stroke="${NAVY}" stroke-width="3.5"/>
          ${f.eyes}
          <circle cx="76" cy="88" r="21" fill="rgba(255,255,255,.55)" stroke="${NAVY}" stroke-width="5"/><circle cx="124" cy="88" r="21" fill="rgba(255,255,255,.55)" stroke="${NAVY}" stroke-width="5"/>
          <path d="M97 86 Q100 82 103 86" fill="none" stroke="${NAVY}" stroke-width="4.5"/><path d="M55 84 L44 80 M145 84 L156 80" stroke="${NAVY}" stroke-width="4.5" stroke-linecap="round"/>
          ${f.brows}${f.mouth}
        </g>
        ${f.extra}
      </g></svg>`;
  };

  /* ---------- lines: [Egyptian Arabic, English gloss] ---------- */
  const LINES = {
    mapNew: [['أهلاً يا {n}! الجلسة الأولى مستنياك. هنخلّصها سوا، خطوة خطوة.', 'Hello {n}! Session one is waiting. We do it together, step by step.'], ['يلا يا {n}، سبع خطوات بس وتفتح الجلسة اللي بعدها.', 'Seven steps and the next session opens.']],
    mapMid: [['كملنا من عند {s}. أنا قاعد جنبك.', 'We carry on from {s}. I am right here.'], ['{s} مستنيك. خد نفس وكمّل.', '{s} is waiting. Take a breath and continue.']],
    mapDone: [['خلّصت الجلسة! أنا مش مصدّق نفسي. مبروك.', 'You finished the session. Congratulations.']],
    unreleased: [['الأستاذ لسه ما فتحش المحاضرة دي. روّق، أنا هنام شوية لحد ما تتفتح.', 'Your teacher has not opened this lecture. Relax, I will nap until it does.']],
    lockedS2: [['لازم تخلّص اللي قبلها الأول. ما فيش غش هنا يا نجم.', 'Finish the one before it first. No shortcuts, my friend.']],
    preparedS2: [['إنت جاهز. الأستاذ هيفتح الجلسة قبل الحصة، وأنا هصحّيك.', 'You are ready. Your teacher opens it before class and I will wake up.']],
    study: [['دي أول خطوة. اقرا براحة، وكل كلمة تقولها بصوت عالي.', 'First step. Read slowly and say each word out loud.']],
    practice: [['٢٤ سؤال في مواقف مختلفة. الإجابات بتظهر بعد ما تبعت، ومعاها السبب بتاع كل غلطة.', '24 questions in different situations. You see the key and the reason after you submit.']],
    reading: [['اقرا النص مرة واحدة براحة. الأسئلة كلها من النص، وهتشوف الإجابة بعد ما تبعت.', 'Read once, slowly. Every answer is in the text, and you see it after you submit.']],
    writing: [['ابدأ بأي جملة، والتظبيط بعدين. العداد قدامك.', 'Start with any sentence and fix it later. The counter is in front of you.']],
    speaking: [['دقيقة لكل سؤال. لو وقفت، قول أي حاجة تانية. المهم تفضل تتكلم.', 'One minute each. If you stop, say anything else. Keep talking.']],
    shadowing: [['قول الجملة مع الصوت، زي ما بتغني مع أغنية. وبعدين اسمع نفسك.', 'Say the line with the voice, like singing along. Then listen to yourself.']],
    prep: [['آخر خطوة! كلمات الجلسة الجاية، وبعدها الباب بيتفتح.', 'Last step. Next session\'s words, then the door opens.']],
    cVocab: [['بص على الصور. قول كل جملة بصوت عالي، حتى لو لوحدك.', 'Look at the pictures. Say each phrase aloud, even alone.']],
    cFreq: [['دول اللي هتحتاجهم لما حد يسألك بـ How often.', 'You will need these when someone asks How often.']],
    cGrammar: [['السر: الصيغة اللي بتتكرر. شوف الفعل، وبعده الجملة بتتظبط.', 'The secret: the pattern that repeats. Look at the verb, and the rest follows.']],
    cListen: [['اسمع مرتين. المرة التانية بتفهم اللي فاتك في الأولى.', 'Listen twice. The second time you catch what you missed.']],
    cSurvey: [['دي صفحة من الكتاب. اقراها كأنك بتملا الاستبيان بنفسك.', 'A page from the book. Read it like you are filling it in.']],
    cClass: [['اقرا الأسئلة دي قبل الحصة عشان ما تتلخبطش قدام زمايلك.', 'Read these before class so you do not freeze in front of the others.']],
    cHome: [['الواجب مش تقيل. ابدأ بالفيديو.', 'The homework is light. Start with the video.']],
    cHow: [['ده الاتفاق بينا. القواعد دي شغالة على الكل، حتى أنا.', 'This is our deal. The rules apply to everyone, even me.']],
    wrongL: [['قريب! الودن بتتعلم بالتكرار. اسمع تاني.', 'Close. The ear learns by repeating. Listen again.'], ['ولا يهمك. السبب قدامك، ركّز فيه.', 'No worries. The reason is right there.']],
    rightL: [['شاطر. كمّل.', 'Well done. Go on.']],
    passPractice: [['{p}٪! ده شغل نضيف. الباب اللي بعده اتفتح.', '{p} percent. Clean work. The next door is open.']],
    failPractice: [['{p}٪. محتاج {p2}٪ بس. شوف الغلطات وسببها وجرّب تاني.', '{p} percent. You need {p2}. Read the mistakes and try again.']],
    passReading: [['استنتاج ممتاز. ده الجزء الصعب.', 'Good inference. That is the hard part.']],
    failReading: [['الإجابة مش دايماً مكتوبة حرف بحرف. دوّر على الدليل في النص وجرّب تاني.', 'The answer is not always written word for word. Look for the clue and try again.']],
    tipDo: [['لاحظت إنك بتتلغبط في do و does. does مع he و she وأي واحد، وبعدها الفعل من غير s.', 'You mix up do and does. Does goes with he, she, or one person, then the verb has no s.']],
    tipWh: [['كلمات السؤال: How often للتكرار، When للوقت، Where للمكان، Who للشخص.', 'Question words: How often for frequency, When for time, Where for place, Who for a person.']],
    tipPrep: [['on مع الأيام (on weekends)، و with مع الناس. حفّظهم كده.', 'On with days, with with people. Remember them like that.']],
    tipGen: [['كل غلطة هنا ليها سبب مكتوب. اقراه، ده اللي بيفرق.', 'Every mistake has a written reason. Read it, that is what counts.']],
    cleanSheet: [['من غير غلطة واحدة! أنا هتوه من الفخر.', 'Not one mistake. I am proud.']],
    writingDone: [['خلصت الكتابة! الأستاذ هيقراها، وأنا هفتخر بيك.', 'You finished your writing. Your teacher will read it and I will be proud.']],
    speakingDone: [['ست دقايق كلام! لسانك اتفتح.', 'Six minutes of talking. Your tongue is warm.']],
    shMore: [['المرة التانية دايماً أحسن. جرّب تقلّد النغمة مش الكلمات بس.', 'The second time is always better. Copy the music, not only the words.']],
    shGood: [['ممتاز. لسانك بقى أقرب للأصل.', 'Excellent. You sound closer to the original.']],
    micErr: [['الميكروفون مش راضي يشتغل. اتأكد إنك سمحتله، وجرّب تاني.', 'The microphone will not start. Check that you allowed it, and try again.']],
    stageDone: [['{s} خلصت! الخطوة اللي بعدها اتفتحت.', '{s} is done. The next step is open.']],
    readyNext: [['مبروك! إنت جاهز للمحاضرة الجاية. الأستاذ بس يفتحها وتدخل.', 'Congratulations. You are ready for the next lecture. Once your teacher opens it, you walk in.'], ['مبروك يا بطل! المحاضرة الجاية بقت في إيد الأستاذ يفتحها.', 'Congratulations. The next lecture is in your teacher\'s hands now.']],
    sessionDone: [['خلّصت الجلسة ١! الجلسة ٢ مستنياك، لما الأستاذ يفتحها.', 'Session 1 is done. Session 2 waits for your teacher to open it.']],
    idle: [['لسه معايا؟ خد وقتك، بس ما تنامش.', 'Still with me? Take your time, just do not fall asleep.'], ['لو علقت، أي إجابة أحسن من بلاش.', 'If you are stuck, any answer beats none.'], ['إنت قريب. كمّل.', 'You are close. Keep going.']]
  };
  const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  EL.line = (key, vars, seed) => {
    const arr = LINES[key]; if (!arr) return ['', ''];
    const l = arr[hash(String(seed || key)) % arr.length];
    const f = (s) => s.replace(/\{(\w+)\}/g, (m, k) => (vars && vars[k] != null ? '\u2068' + vars[k] + '\u2069' : m));
    return [f(l[0]), f(l[1])];
  };
  /* inline tutor row */
  EL.tutor = (state, key, vars, opts) => {
    opts = opts || {};
    const [ar, en] = EL.line(key, vars, opts.seed);
    const enOnly = !!EL.enOnly; /* the lecture speaks English; everywhere else keeps the Arabic */
    return `<div class="tutor ${opts.cls || ''} t-${state}" ${opts.id ? 'id="' + opts.id + '"' : ''}>
      <div class="tu-fig">${EL.mascot(state, opts.size || 84)}</div>
      <div class="tu-bub"><span class="tu-name">${EL.S && EL.S.lang === 'ar' ? NAME.ar : NAME.en}</span><p dir="${enOnly ? 'ltr' : 'rtl'}" lang="${enOnly ? 'en' : 'ar-EG'}">${EL.esc(enOnly ? en : ar)}</p></div></div>`;
  };
  EL.tutorGlyph = (state, px) => EL.mascot(state, px || 44);

  /* mark a stage just finished so the session screen can celebrate it */
  const origComplete = EL.complete;
  EL.complete = (id) => { origComplete(id); EL.S.flash = id; EL.save(); };

  /* idle nudge: floats up after 40 s with no input on a work screen */
  let idleT = null;
  const NUDGE_MS = 40000;
  const arm = () => {
    clearTimeout(idleT);
    const n = document.getElementById('nudge'); if (n) n.remove();
    const p = EL.route();
    const work = p[0] === 'session' && p[2] && p[2] !== 'complete' && (document.querySelector('.q, .area, .recbox') );
    if (!work) return;
    idleT = setTimeout(() => {
      if (document.querySelector('.recbox.on')) return arm();
      const d = document.createElement('div'); d.id = 'nudge'; d.className = 'nudge';
      const [ar, en] = EL.line('idle', null, Date.now() % 3 + 'x' + p.join());
      d.innerHTML = `<div class="tu-fig">${EL.mascot('thinking', 58)}</div><div class="tu-bub"><p dir="rtl" lang="ar-EG">${EL.esc(ar)}</p></div><button type="button" class="icon-btn" data-nudge="x" aria-label="close">${EL.icon('x')}</button>`;
      document.body.appendChild(d);
    }, NUDGE_MS);
  };
  EL.binders.push(() => arm());
  ['pointerdown', 'keydown', 'input'].forEach((ev) => document.addEventListener(ev, () => { if (document.getElementById('nudge') || idleT) arm(); }, { passive: true }));
  document.addEventListener('click', (e) => { if (e.target.closest('[data-nudge]')) { const n = document.getElementById('nudge'); n && n.remove(); arm(); } });
  EL.nudgeMs = NUDGE_MS;
})();
