/* English Land prototype: practice, reading, writing, speaking, shadowing */
(function () {
  const EL = window.EL, { t, L, esc, en, icon } = EL;
  const V = EL.views, S = () => EL.S, STG = () => EL.S.stages;
  /* the stage list is read at render time: a module-level copy is empty until a session is open */
  const STAGES = () => EL.liveStages();
  Object.assign(EL.T.en, { micOn: 'Microphone is on', tryMic: 'Try the microphone again', notScored: 'Not scored', mistakesN: '{n} to review', rKey: 'Key and reasons', writeNow: 'Write', keepGoing: 'Keep going', ofN: 'of', yourText: 'Your text', noRecYet: 'No recording yet', nowRec: 'Recording…', recAfter: 'Record your answer. Tap Stop when you finish.', stopFirst: 'Stop the recording first.', goOn: 'Go on', allLines: 'Finish shadowing', needTakes: 'Take {n} takes of every line to finish.', pickTake: 'Compare take', playBoth: 'Play model, then you', youLabel: 'You', nextQ: 'Next question', gIntro: 'Grammar questions', gBody: 'Every item here tests grammar only: do and does, word order, prepositions, short answers. Set in a cafe, a gym, a phone call, a family dinner. The key and the reason come after you submit.', vIntro: 'Vocabulary questions', vBody: 'Every item here tests words and phrases only: go out, eat out, on weeknights, once a month, special occasions. The key and the reason come after you submit.', orUpload: 'Or upload a recording from your phone', upHint: 'Record with your phone\'s voice recorder, then choose the file here. It counts the same way.', upTooShort: 'That file is {s} seconds. You need {n}.', upOk: 'Uploaded · {s} seconds', upUnreadable: 'We could not read this file. Please choose another one.', chooseFile: 'Choose the file', reviewTxt: 'See the key', toTeacherNote: 'Your teacher can listen to every recording you keep.' });
  Object.assign(EL.T.ar, { micOn: 'الميكروفون يعمل', tryMic: 'جرّب الميكروفون مرة أخرى', notScored: 'بدون درجة', mistakesN: '{n} للمراجعة', rKey: 'الإجابات والأسباب', writeNow: 'اكتب', keepGoing: 'واصل', ofN: 'من', yourText: 'نصك', noRecYet: 'لا يوجد تسجيل بعد', nowRec: 'جارٍ التسجيل…', recAfter: 'سجّل إجابتك. اضغط إيقاف عند الانتهاء.', stopFirst: 'أوقف التسجيل أولاً.', goOn: 'تابع', allLines: 'إنهاء التقليد الصوتي', needTakes: 'سجّل {n} محاولتين لكل جملة للإنهاء.', pickTake: 'قارن المحاولة', playBoth: 'شغّل النموذج ثم صوتك', youLabel: 'أنت', nextQ: 'السؤال التالي', gIntro: 'أسئلة القواعد', gBody: 'كل سؤال هنا يقيس القواعد فقط: do و does وترتيب الكلمات وحروف الجر والإجابات القصيرة، في مقهى ونادٍ ومكالمة وعشاء عائلي. تظهر الإجابات والأسباب بعد الإرسال.', vIntro: 'أسئلة المفردات', vBody: 'كل سؤال هنا يقيس الكلمات والعبارات فقط: go out و eat out و on weeknights و once a month و special occasions. تظهر الإجابات والأسباب بعد الإرسال.', orUpload: 'أو ارفع تسجيلاً من هاتفك', upHint: 'سجّل بتطبيق المسجّل في هاتفك ثم اختر الملف هنا. يُحتسب بنفس الطريقة.', upTooShort: 'الملف مدته {s} ثانية. تحتاج {n}.', upOk: 'تم الرفع · {s} ثانية', upUnreadable: 'مش قادرين نقرأ الملف ده. اختار ملف تاني لو سمحت.', chooseFile: 'اختر الملف', reviewTxt: 'اعرض الإجابات', toTeacherNote: 'يستطيع معلمك الاستماع إلى كل تسجيل تحتفظ به.' });

  const upBox = (id, key, minSec) => `<details class="up"><summary>${icon('link')} ${t('orUpload')}</summary><p class="muted sm">${t('upHint')}</p><label class="btn ghost block" for="${id}">${t('chooseFile')}</label><input id="${id}" data-up="${key}" data-min="${minSec}" type="file" accept="audio/*" class="upfile"><p class="upmsg" id="${id}Msg"></p></details>`;
  /* A session file may hand its questions over as PRACTICE.items with plain ids (the EB1 files do),
     while the older Level 2 and FU files use PRACTICE.bank plus two id lists. Both shapes work here. */
  const bankOf = (P) => (Array.isArray(P.bank) ? P.bank : (P.items || []));
  const idsOf = (P, id) => {
    const k = id === 'grammar' ? 'grammarIds' : 'vocabIds';
    if (Array.isArray(P[k])) return P[k];
    const re = id === 'grammar' ? /^g/i : /^v/i;
    return bankOf(P).filter((x) => re.test(String(x.id || ''))).map((x) => x.id);
  };
  /* A session may hold a set of questions out of the two draws and always serve them. The deck's
     own exercise has to reach every student, not twelve of twenty by luck. */
  const extraIdsOf = (P, id) => (id === 'vocab' && Array.isArray(P.extraIds) ? P.extraIds : []);
  const blank = (q) => esc(q).replace(/___/g, '<span class="blank">&nbsp;</span>');
  const wc = (s) => (String(s).trim().match(/\S+/g) || []).length;
  const keep = (fn) => { const y = window.scrollY; fn(); window.scrollTo(0, y); };

  /* ================= QUIZ ENGINE (practice + reading) ================= */
  function qView(stage, run, items) {
    const it = items[run.idx], total = items.length;
    const getKind = () => it.kind;
    const ans = run.ans[it.id];
    run.rev = run.rev || {};
    /* correction happens the moment the student answers, on this screen, not at the end */
    const revealed = !!run.rev[it.id];
    const right = revealed && isRight(it, ans);
    const whyObj = typeof it.why === 'string' ? { en: it.why, ar: it.ar } : (it.why || { en: '' });
    const whyTxt = L(whyObj);
    /* the reason under the option the student actually picked: every bank item carries one for
       each wrong option, and until now the screen only ever showed the right answer's reason */
    const pickedIdx = Array.isArray(it.o) ? it.o.indexOf(ans) : -1;
    const pickedWhy = (!right && pickedIdx > -1 && Array.isArray(it.w)) ? String(it.w[pickedIdx] || '').trim() : '';
    let body = '';
    if (getKind() === 'mc') {
      /* a run saved by an older build can be missing its option order (the bank item changed shape);
       falling back to the plain order keeps the part open instead of failing it on the student */
    const order = (run.order && run.order[it.id]) || it.o.map((_, i) => i);
      body = `<div class="opts" role="radiogroup" aria-label="${esc(t('chooseOne'))}">${order.map((oi) => {
        const picked = ans === it.o[oi];
        const cls = revealed ? (oi === it.a ? 'ok' : picked ? 'no' : 'dim') : (picked ? 'sel' : '');
        return `<button type="button" role="radio" aria-checked="${picked}" class="opt ${cls}" data-qans="${oi}" ${revealed ? 'disabled' : ''}><span dir="ltr" lang="en">${esc(it.o[oi])}</span>${revealed && oi === it.a ? icon('check') : revealed && picked ? icon('x') : ''}</button>`;
      }).join('')}</div>`;
    } else {
      body = `<label class="fill"><span class="muted sm">${t('typeAnswer')}</span><input id="fillIn" type="text" inputmode="text" autocomplete="off" autocapitalize="off" spellcheck="false" dir="ltr" lang="en" value="${esc(ans || '')}" ${revealed ? 'disabled' : ''}></label>`;
    }
    const fb = revealed ? `<div class="qfb ${right ? 'ok' : 'no'}" role="status">
      ${EL.tutor(right ? 'celebrating' : 'correcting', right ? 'rightL' : 'wrongL', null, { size: 56, cls: 'mini', seed: it.id })}
      <p class="qfb-h">${right ? t('correct') : t('wrong')}</p>
      ${pickedWhy ? `<p class="qfb-w"><b dir="ltr" lang="en">${esc(String(ans))}</b>: ${esc(pickedWhy)}</p>` : ''}
      ${right ? '' : `<p class="qfb-a">${t('correctAnswer')}: <b dir="ltr" lang="en">${esc(correctText(it))}</b></p>`}
      ${whyTxt ? `<p class="qfb-w"><b>${t('why')}:</b> ${esc(whyTxt)}</p>` : ''}</div>` : '';
    const last = run.idx === total - 1;
    const PP = window.PRACTICE || {};
    const picSrc = (PP.pics && PP.pics[it.id]) || (revealed && PP.picsAfter && PP.picsAfter[it.id]) || '';
    const cueTxt = (PP.cues && PP.cues[it.id]) || it.cue || '';
    const answeredN = Object.values(run.ans).filter((x) => x != null && String(x).trim() !== '').length;
    const navBtn = run.idx > 0 ? `<button class="btn ghost" type="button" data-qnav="-1">${icon('left', 'flip')}<span>${t('prev')}</span></button>` : '<span></span>';
    const checkBtn = `<button class="btn primary" type="button" data-qcheck="1">${t('checkNow')}</button>`;
    const nextBtn = last ? `<button class="btn primary" type="button" data-qsubmit="${stage}" ${answeredN < total ? `data-act="locked" data-msg="${esc(t('answerAll'))}"` : ''}>${t('submitAll')}</button>` : `<button class="btn primary" type="button" data-qnav="1"><span>${t('next')}</span>${icon('right', 'flip')}</button>`;
    /* one model everywhere: a choice is answered and corrected on the tap itself, so the footer
       offers the next question; a typed answer needs its Check. */
    const needsCheck = getKind() !== 'mc' && !revealed;
    /* a choice is corrected on the tap, so the footer offers Next straight away - but only once
       this question has been answered, so nobody can walk through the bank unanswered */
    const blocked = getKind() === 'mc' && !revealed;
    const foot = `${navBtn}${needsCheck ? checkBtn : (blocked && !last ? `<button class="btn primary" type="button" disabled>${t('next')}</button>` : nextBtn)}`;
    /* the deck's recording stays reachable while the student answers, not only on the
       opening screen: a student who comes back mid-run must be able to hear it again */
    const qP = window.PRACTICE || {};
    const qAudios = stage === 'vocab' && Array.isArray(qP.audios) ? qP.audios
      : stage === 'grammar' && Array.isArray(qP.gAudios) ? qP.gAudios : [];
    const qAudiosHtml = qAudios.length
      ? `<div class="stick-audio">${qAudios.map((a) => EL.player(a.file, { speed: true, label: a.label ? L(a.label) : 'Recording' })).join('')}</div>`
      : '';
    return EL.shell(stage, `${qAudiosHtml}<p class="eyebrow">${t('question')} ${run.idx + 1} ${t('ofN')} ${total}${it.ctx ? ` · <span class="ctx">${esc(L(it.ctx))}</span>` : ''}</p>
      ${cueTxt ? `<p class="q-cue" dir="rtl" lang="ar">${esc(cueTxt)}</p>` : ''}
      ${picSrc ? `<figure class="q-pic"><img src="${esc(picSrc)}" alt="" loading="lazy" onerror="this.parentNode.style.display='none'"></figure>` : ''}
      <h1 class="q" dir="ltr" lang="en">${blank(it.q)}</h1>${body}${fb}
      <div class="dots" aria-hidden="true">${items.map((x, i) => `<i class="${run.ans[x.id] != null && String(run.ans[x.id]).trim() !== '' ? 'on' : ''} ${i === run.idx ? 'cur' : ''}"></i>`).join('')}</div>`, foot, (run.idx + 1) / total);
  }
  const correctText = (it) => (it.kind === 'fill' ? it.acc[0] : it.o[it.a]);
  const isRight = (it, a) => (it.kind === 'fill' ? it.acc.map(EL.norm).includes(EL.norm(a)) : a === it.o[it.a]);
  let showOnly = 'all';
  /* an item that carries a reason for every wrong option shows them here, so a student learns why the
     option he chose fails rather than only which one was right. An item with no such reasons shows none. */
  function whyEach(it, r) {
    const w = it && it.w;
    if (!Array.isArray(w) || !w.length) return '';
    const picked = r && typeof r.pick === 'number' ? r.pick : null;
    const rows = w.map((x, i) => (x ? { i, x } : null)).filter(Boolean).filter((o) => o.i !== it.a && o.i !== picked);
    if (!rows.length) return '';
    return `<details class="alt"><summary>${EL.S.lang === 'ar' ? 'ليه كل اختيار تاني غلط' : 'Why each other option is wrong'}</summary><ul class="why-each">${rows.map((o) => `<li><b dir="ltr" lang="en">${esc(it.o[o.i])}</b> ${esc(o.x)}</li>`).join('')}</ul></details>`;
  }
  function review(items, att, stage) {
    const list = items.map((it) => ({ it, r: att.items.find((x) => x.id === it.id) })).filter((x) => x.r);
    const wrong = list.filter((x) => !x.r.ok);
    const shown = showOnly === 'wrong' ? wrong : list;
    return `<div class="filter"><button type="button" class="${showOnly === 'all' ? 'on' : ''}" data-filter="all">${t('showAll')} (${list.length})</button><button type="button" class="${showOnly === 'wrong' ? 'on' : ''}" data-filter="wrong">${t('showMistakes')} (${wrong.length})</button></div>
    ${shown.length ? '' : `<p class="muted">${t('noMistakes')}</p>`}
    <ol class="review">${shown.map(({ it, r }) => {
      const why = typeof it.why === 'string' ? { en: it.why, ar: it.ar } : it.why;
      const primary = L(why), other = EL.S.lang === 'ar' ? why.en : why.ar, otherLabel = EL.S.lang === 'ar' ? t('inEnglish') : t('inArabic');
      return `<li class="rv ${r.ok ? 'ok' : 'no'}"><div class="rv-h"><span class="rv-i">${r.ok ? icon('check') : icon('x')}</span><span class="muted sm">${it.ctx ? esc(L(it.ctx)) + ' · ' : ''}${r.ok ? t('correct') : t('wrong')}</span></div>
        <p class="rv-q" dir="ltr" lang="en">${blank(it.q)}</p>
        <dl class="rv-a"><div><dt>${t('yourAnswer')}</dt><dd class="${r.ok ? 'ok' : 'no'}" dir="ltr" lang="en">${r.ans ? esc(r.ans) : '<i class="muted">' + t('unanswered') + '</i>'}</dd></div>${r.ok ? '' : `<div><dt>${t('correctAnswer')}</dt><dd class="ok" dir="ltr" lang="en">${esc(correctText(it))}</dd></div>`}</dl>
        <p class="rv-why"><b>${t('why')}:</b> <span ${EL.S.lang === 'en' ? 'dir="ltr" lang="en"' : ''}>${esc(primary)}</span></p>
        ${other ? `<details class="alt"><summary>${otherLabel}</summary><p ${EL.S.lang === 'ar' ? 'dir="ltr" lang="en"' : 'dir="rtl" lang="ar"'}>${esc(other)}</p></details>` : ''}
        ${whyEach(it, r)}</li>`;
    }).join('')}</ol>`;
  }
  const wrongTip = (items, att) => {
    const grp = { do: ['p5', 'p9', 'p18', 'p23', 'p27', 'p29'], wh: ['p1', 'p2', 'p3', 'p14', 'p19', 'p20', 'p21', 'p22', 'p32'], prep: ['p6', 'p13', 'p28'] };
    const bad = att.items.filter((x) => !x.ok).map((x) => x.id);
    if (!bad.length) return 'cleanSheet';
    const c = Object.keys(grp).map((k) => [k, bad.filter((id) => grp[k].includes(id)).length]).sort((a, b) => b[1] - a[1])[0];
    return c[1] >= 2 ? { do: 'tipDo', wh: 'tipWh', prep: 'tipPrep' }[c[0]] : 'tipGen';
  };
  const resultTutor = (att, pass, kind, items) => {
    const ok = att.pct >= pass * 100;
    const isBank = kind === 'bank';
    const key = ok ? (att.items.some((x) => !x.ok) && isBank ? wrongTip(items, att) : isBank ? 'passPractice' : 'passReading') : (isBank ? wrongTip(items, att) : 'failReading');
    const main = EL.tutor(ok ? (att.items.every((x) => x.ok) ? 'celebrating' : 'pleased') : 'correcting', key, { p: att.pct, p2: Math.round(pass * 100) }, { size: 78, seed: att.at });
    const head = ok ? '' : EL.tutor('correcting', isBank ? 'failPractice' : 'failReading', { p: att.pct, p2: Math.round(pass * 100) }, { size: 0, cls: 'hide' });
    return main;
  };
  const resultHead = (att, pass, retryHtml, extra) => `<div class="score ${att.pct >= pass * 100 ? 'pass' : 'fail'}">
      <div class="sc-n"><b>${att.correct}</b><span>/${att.total}</span></div><div class="sc-t"><b>${att.pct}%</b><small>${att.pct >= pass * 100 ? t('passed') : t('notYet')} · ${t('passMark')} ${Math.round(pass * 100)}%</small></div>
      <div class="sc-bar"><i style="width:${att.pct}%"></i><u style="inset-inline-start:${pass * 100}%"></u></div></div>
    <p class="gate-msg ${att.pct >= pass * 100 ? 'ok' : 'no'}">${att.pct >= pass * 100 ? t('gateOpen') : t('gateShut', { p: Math.round(pass * 100) })}</p>${extra || ''}${retryHtml}`;

  /* ================= BANK STAGES (grammar, vocabulary) ================= */
  function startBank(id) {
    const P = window.PRACTICE, st = STG()[id];
    const ids = idsOf(P, id);
    const prev = new Set(st.attempts.flatMap((a) => a.items.map((x) => x.id)));
    const all = ids.map((x) => bankOf(P).find((b) => b.id === x)).filter(Boolean);
    const fresh = EL.shuffle(all.filter((x) => !prev.has(x.id))), old = EL.shuffle(all.filter((x) => prev.has(x.id)));
    const extraAll = extraIdsOf(P, id).map((x) => bankOf(P).find((b) => b.id === x)).filter(Boolean);
    const extraN = Math.min(P.extraDraw || extraAll.length, extraAll.length);
    const items = EL.shuffle(fresh.concat(old).slice(0, Math.min(P.draw, all.length)).concat(EL.shuffle(extraAll).slice(0, extraN)));
    const order = {}; items.forEach((it) => { if (it.kind === 'mc') order[it.id] = EL.shuffle(it.o.map((_, i) => i)); });
    st.run = { stage: id, ids: items.map((x) => x.id), order, ans: {}, idx: 0 }; EL.save();
  }
  /* ================= GAME: HOW OFTEN? (solo, inside the grammar part, no timer) ================= */
  Object.assign(EL.T.en, { hoTag: 'Game · How often?', hoRounds: 'rounds', hoNoTimer: 'No timer. Your best score stays with you.', hoYourBest: 'your best', hoPlays: 'plays', hoAgain: 'Play again', hoRound: 'Round {a} of {b}', hoScore: 'score', hoDone: 'Finished', hoNewBest: 'A new best!', hoBack: 'Back to grammar', hoCard: 'Play the game' });
  Object.assign(EL.T.ar, { hoTag: 'لعبة · كم مرة؟', hoRounds: 'جولات', hoNoTimer: 'بدون مؤقت. أفضل نتيجة تبقى معك.', hoYourBest: 'أفضل نتيجة لك', hoPlays: 'مرات اللعب', hoAgain: 'العب مرة أخرى', hoRound: 'الجولة {a} من {b}', hoScore: 'النقاط', hoDone: 'انتهيت', hoNewBest: 'أفضل نتيجة جديدة!', hoBack: 'رجوع إلى القواعد', hoCard: 'العب اللعبة' });
  const hoState = () => { const g = EL.S.games || (EL.S.games = {}); return g.howOften || (g.howOften = { best: null, plays: 0 }); };
  const hoRun = () => EL.S.hoRun || null;
  const hoStart = () => {
    const G = window.GAME_HO, order = {};
    G.rounds.forEach((r) => { order[r.id] = EL.shuffle(r.o.map((_, i) => i)); });
    EL.S.hoRun = { idx: 0, score: 0, ans: {}, rev: {}, order, at: Date.now() };
    EL.save(); EL.render();
  };
  const hoBar = (pct) => `<div style="height:12px;border-radius:99px;background:var(--line);overflow:hidden;margin:16px 0 6px"><i style="display:block;height:100%;width:${pct}%;background:var(--gold-d)"></i></div>`;
  const hoCard = () => {
    const G = window.GAME_HO, h = hoState();
    return `<a class="card pad" style="display:block;text-decoration:none;margin-top:14px" href="#/session/${EL.SKEY}/grammar/game">
      <b style="display:block;font:600 17px var(--fd);color:var(--navy)">${esc(L(G.title))}</b>
      <span class="muted sm" style="display:block;margin-top:4px">${esc(L(G.tagline))}</span>
      ${h.best != null ? `<span class="muted xs" style="display:block;margin-top:6px">${t('hoYourBest')}: <b>${h.best} / ${G.rounds.length}</b></span>` : ''}</a>`;
  };
  const hoScreen = () => {
    const G = window.GAME_HO, h = hoState(), run = hoRun(), n = G.rounds.length;
    const back = `<a class="btn ghost" href="#/session/${EL.SKEY}/grammar">${icon('left', 'flip')}<span>${t('back')}</span></a>`;
    if (!run) {
      return EL.shell('grammar', `<p class="eyebrow">${t('hoTag')}</p><h1>${esc(L(G.title))}</h1>${EL.tutor('greeting', 'game', null, { size: 72, cls: 'mini' })}<p class="lead">${esc(L(G.lead))}</p>
        <ul class="facts-l"><li><b>${n}</b> ${t('hoRounds')}</li><li>${t('hoNoTimer')}</li>${h.best != null ? `<li><b>${h.best} / ${n}</b> ${t('hoYourBest')}</li>` : ''}</ul>`,
        `${back}<button class="btn primary" type="button" data-ho="start"><span>${h.plays ? t('hoAgain') : t('start')}</span>${icon('right', 'flip')}</button>`, 0);
    }
    if (run.idx >= n) {
      const best = h.best == null ? run.score : h.best;
      return EL.shell('grammar', `<p class="eyebrow">${t('hoTag')} · ${t('hoDone')}</p><h1>${run.score} / ${n}</h1>${EL.tutor(run.score >= n - 1 ? 'celebrating' : 'correcting', 'gameDone', null, { size: 72, cls: 'mini' })}${run.newBest ? `<p class="callout"><b>${t('hoNewBest')}</b></p>` : ''}
        <ul class="facts-l"><li><b>${best} / ${n}</b> ${t('hoYourBest')}</li><li><b>${h.plays}</b> ${t('hoPlays')}</li></ul>`,
        `<a class="btn ghost" href="#/session/${EL.SKEY}/grammar">${icon('left', 'flip')}<span>${t('hoBack')}</span></a><button class="btn primary" type="button" data-ho="start"><span>${t('hoAgain')}</span>${icon('right', 'flip')}</button>`, 1);
    }
    const it = G.rounds[run.idx], ans = run.ans[it.id], rev = !!run.rev[it.id], right = rev && ans === it.a, order = run.order[it.id];
    const body = `<p class="eyebrow">${t('hoRound', { a: run.idx + 1, b: n })} · ${t('hoScore')} <b>${run.score}</b></p>
      <h1 class="q" dir="ltr" lang="en">${esc(it.cue)}</h1>
      ${it.bar != null ? hoBar(it.bar) + `<p class="muted xs" dir="ltr" lang="en">${it.bar}%</p>` : ''}
      <div class="opts" role="radiogroup">${order.map((oi) => { const picked = ans === oi; const cls = rev ? (oi === it.a ? 'right' : picked ? 'wrong' : 'dim') : (picked ? 'sel' : ''); return `<button type="button" class="opt ${cls}" data-hoans="${oi}" ${rev ? 'disabled' : ''}><span dir="ltr" lang="en">${esc(it.o[oi])}</span>${rev && oi === it.a ? icon('check') : rev && picked ? icon('x') : ''}</button>`; }).join('')}</div>
      ${rev ? `<div class="qfb ${right ? 'ok' : 'no'}" role="status"><p class="qfb-h">${right ? t('correct') : t('wrong')}</p>${right ? '' : `<p class="qfb-a">${t('correctAnswer')}: <b dir="ltr" lang="en">${esc(it.o[it.a])}</b></p>`}<p class="qfb-w"><b>${t('why')}:</b> ${esc(L(it.why))}</p></div>` : ''}`;
    const foot = rev
      ? `${back}<button class="btn primary" type="button" data-honext="1"><span>${run.idx === n - 1 ? t('hoDone') : t('nextQ')}</span>${icon('right', 'flip')}</button>`
      : `${back}<span></span>`;
    return EL.shell('grammar', body, foot, (run.idx + (rev ? 1 : 0)) / n);
  };
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-ho], [data-hoans], [data-honext]');
    if (!b) return;
    if (b.dataset.ho === 'start') { hoStart(); return; }
    const run = hoRun(); if (!run) return;
    if (b.dataset.hoans != null) {
      const it = window.GAME_HO.rounds[run.idx];
      if (run.rev[it.id]) return;
      const pick = +b.dataset.hoans;
      run.ans[it.id] = pick; run.rev[it.id] = true;
      if (pick === it.a) { run.score += 1; EL.sfx('correct'); } else EL.sfx('wrong');
      EL.save(); keep(() => EL.render());
      return;
    }
    if (b.dataset.honext != null) {
      run.idx += 1;
      if (run.idx >= window.GAME_HO.rounds.length) {
        const h = hoState(), prev = h.best;
        if (prev == null || run.score > prev) { h.best = run.score; run.newBest = prev != null; }
        h.plays = (h.plays || 0) + 1;
      }
      EL.save(); keep(() => EL.render());
    }
  });

  EL.bankStage = (id, sub) => {
    if (id === 'grammar' && sub === 'game' && window.GAME_HO) return hoScreen();
    const P = window.PRACTICE, st = STG()[id], byId = (x) => bankOf(P).find((b) => b.id === x);
    if (st.run) return qView(id, st.run, st.run.ids.map(byId));
    if (sub === 'results' && st.last) {
      const att = st.last, items = att.items.map((x) => byId(x.id)), pass = att.pct >= P.pass * 100;
      return EL.shell(id, `<p class="eyebrow">${t('attemptN', { n: st.attempts.length })}</p><h1>${t('rKey')}</h1>${resultHead(att, P.pass, '')}${resultTutor(att, P.pass, 'bank', items)}${review(items, att, id)}`,
        pass ? `<a class="btn ghost" href="#/session/${EL.SKEY}/${id}">${t('retry')}</a><a class="btn primary" href="#/session/${EL.SKEY}">${t('continue')}</a>` : `<a class="btn ghost" href="#/session/${EL.SKEY}">${t('backToSession')}</a><button class="btn primary" type="button" data-bstart="${id}">${icon('retry')}<span>${t('retry')}</span></button>`);
    }
    const best = st.attempts.length ? Math.max(...st.attempts.map((a) => a.pct)) : null;
    const STS = STAGES(), n = STS.indexOf(id) + 1;
    /* the session can say what its own questions are about; the default copy is Level 2's */
    const pick = (x, d) => (x == null ? d : (typeof x === 'string' ? x : L(x)));
    const intro = pick(id === 'grammar' ? P.gIntro : P.vIntro, id === 'grammar' ? t('gIntro') : t('vIntro'));
    const body = pick(id === 'grammar' ? P.gBody : P.vBody, id === 'grammar' ? t('gBody') : t('vBody'));
    /* a deck that carries a recording for this stage plays it here, above the questions:
       the vocabulary stage is where the book puts its listen-and-repeat tracks */
    const stageAudios = id === 'vocab' && Array.isArray(P.audios) ? P.audios
      : id === 'grammar' && Array.isArray(P.gAudios) ? P.gAudios : [];
    const audiosHtml = stageAudios.length
      ? `<div class="stick-audio">${stageAudios.map((a) => EL.player(a.file, { speed: true, label: a.label ? L(a.label) : 'Vocabulary' })).join('')}</div>`
      : '';
    const gameCard = (id === 'grammar' && window.GAME_HO) ? hoCard() : '';
    /* the count shown must be the count the stage really serves: the bank draws min(draw, this stage's own pool) */
    const bankN = Math.min(P.draw, idsOf(P, id).length) + Math.min(P.extraDraw || extraIdsOf(P, id).length, extraIdsOf(P, id).length);
    return EL.shell(id, `<p class="eyebrow">${t('stageOf', { n, t: STS.length })}</p><h1>${esc(intro)}</h1>${EL.tutor('greeting', id, null, { size: 72, cls: 'mini' })}<p class="lead">${esc(body)}</p>${audiosHtml}
      <ul class="facts-l"><li><b>${bankN}</b> ${pl(bankN, 'question')}</li><li><b>${Math.round(P.pass * 100)}%</b> ${t('passMark')}</li>${best != null ? `<li><b>${best}%</b> ${t('best')} · ${st.attempts.length} ${t('attempts')}</li>` : ''}</ul>${gameCard}${st.last ? `<a class="btn ghost" href="#/session/${EL.SKEY}/${id}/results">${t('review')} · ${st.last.pct}%</a>` : ''}`,
      `<span></span><button class="btn primary" type="button" data-bstart="${id}"><span>${st.attempts.length ? t('retry') : t('start')}</span>${icon('right', 'flip')}</button>`);
  };

  /* ================= READING ================= */
  function startReading() { const R = window.READING; const order = {}; R.qs.forEach((q) => (order[q.id] = EL.shuffle(q.o.map((_, i) => i)))); STG().reading.run = { ids: R.qs.map((q) => q.id), order, ans: {}, idx: 0, personal: false }; EL.save(); }
  /* Home study: the lecture's language again, in a context of its own, with a conversation the
     student has not heard anywhere else. Questions give a reason, the score is visible, and the
     writing line is saved with the student's own words. */
  V.home = (sub) => {
    const H = window.HOME;
    /* a state saved before this part existed has no key for it: make one rather than break the page */
    const st = STG().home || (STG().home = {});
    if (!st.ans) st.ans = {};
    if (st.text == null) st.text = '';
    if (!H) return EL.shell('home', `<p class="eyebrow">${EL.stageOf('home')}</p><h1>${t('st_home')}</h1><p class="lead">${esc(EL.S.lang === 'ar' ? 'الجزء ده لسه بيتحضّر للجلسة دي.' : 'This part is still being prepared for this session.')}</p>`);
    const answered = H.quiz.filter((q, i) => st.ans[i] != null).length;
    const right = H.quiz.filter((q, i) => st.ans[i] === q.a).length;
    const body = `<p class="eyebrow">${EL.stageOf('home')}</p><h1>${esc(L(H.title))}</h1>
      <p class="lead">${esc(L(H.intro))}</p>
      <div class="dlg" dir="ltr" lang="en">${H.dialogue.map((l, i) => `<div class="dl-line"><b>${esc(l.who)}</b><span>${esc(l.text)}</span>${H.pendingAudio ? '' : `<span class="l-aud">${EL.player(l.audio, { compact: true, label: l.who + ' ' + (i + 1) })}</span>`}</div>`).join('')}</div>
      <p class="muted sm">${esc(L(H.note))}</p>
      ${H.pendingAudio ? `<p class="callout">${esc(L({ en: 'Read the conversation aloud with a partner. The two recordings of it are not in yet.', ar: 'اقرا المحادثة بصوت عالي مع حد. التسجيلين بتوعها لسه مش موجودين.' }))}</p>` : ''}
      ${H.quiz.map((q, qi) => `<div class="lq"><p class="qn">${en(esc((qi + 1) + '. ' + q.q))}</p><div class="opts">${q.o.map((o, i) => { const sel = st.ans[qi]; const cls = sel == null ? '' : i === q.a ? 'right' : i === sel ? 'wrong' : 'dim'; return `<button type="button" class="opt ${cls}" data-home="${qi}" data-i="${i}" ${sel != null ? 'disabled' : ''}>${en(esc(o))}${sel != null && i === q.a ? icon('check') : ''}</button>`; }).join('')}</div>${st.ans[qi] != null ? `<p class="why ${st.ans[qi] === q.a ? 'ok' : 'no'}"><b>${st.ans[qi] === q.a ? t('correct') : t('wrong')}.</b> ${esc(L(q.why))}</p>` : ''}</div>`).join('')}
      <p class="muted sm">${right}/${H.quiz.length}</p>
      ${answered ? `<button class="btn ghost" type="button" data-home-retry="1">${esc(EL.S.lang === 'ar' ? 'جرّب تاني' : 'Try again')}</button>` : ''}
      <h2 class="h3 sec">${esc(L(H.task.title))}</h2><p>${esc(L(H.task.body))}</p>
      <textarea class="ta" data-home-text rows="4" placeholder="${esc(L(H.task.ph))}">${esc(st.text || '')}</textarea>
      <button class="btn ghost" type="button" data-home-save="1">${esc(L(H.task.save))}</button>`;
    return EL.shell('home', body, '', answered ? right / H.quiz.length : 0);
  };
  /* Spaced retrieval: language from earlier sessions, in situations it has not been in before.
     Three distances; the student answers from memory and only then sees the reason. A wrong answer
     comes back at the front of the next set. */
  const RET_SHOW = 9;
  const shuffle = (arr, seed) => {
    const a = arr.slice(); let x = seed || 1;
    const rnd = () => { x = (x * 1103515245 + 12345) & 0x7fffffff; return x / 0x7fffffff; };
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); const t = a[i]; a[i] = a[j]; a[j] = t; }
    return a;
  };
  const retDraw = (R, st) => {
    /* a set drawn before the pools changed holds ids that no longer exist. Redraw the missing ones
       instead of showing an empty set that looks finished. */
    if (st.set && st.set.items && st.set.items.length) {
      const live = {};
      ['d1', 'd3', 'd6'].forEach((k) => { const p = R.pools[k]; if (p && p.items) p.items.forEach((x) => { live[x.id] = 1; }); });
      const gone = st.set.items.filter((id) => !live[id]);
      if (!gone.length) return st.set;
      st.set.items = st.set.items.filter((id) => live[id]);
      if (st.ans) gone.forEach((id) => { delete st.ans[id]; });
      if (st.set.items.length) return st.set;
      st.set = null;
    }
    const pools = ['d1', 'd3', 'd6'].filter((k) => R.pools[k] && R.pools[k].items.length);
    const want = { d1: 3, d3: 3, d6: 2 };
    const picked = [];
    /* one item per question. The pools carry the same sentence under several ids, and a set that asks
       the same thing five times is not spaced retrieval. Distinct by the question's own words, not its id. */
    const qkey = (x) => String(x.q || '').replace(/\s+/g, ' ').trim().toLowerCase();
    const seen = {};
    const take = (x) => { const qk = qkey(x); if (!qk || seen[qk]) return false; seen[qk] = 1; picked.push(x); return true; };
    /* a wrong answer from last time goes to the front of its own pool */
    pools.forEach((k) => {
      const pool = R.pools[k].items;
      const back = (st.wrong || []).filter((id) => pool.some((x) => x.id === id)).map((id) => pool.find((x) => x.id === id));
      const rest = shuffle(pool.filter((x) => back.indexOf(x) < 0), Date.now() + k.length);
      let n = 0;
      back.concat(rest).forEach((x) => { if (n < (want[k] || 2) && take(x)) n++; });
    });
    /* a student early in the course has few distances, so a thin set is topped up from the pools that do
       exist. A pool smaller than the set is served once, never repeated. */
    if (picked.length < 8) {
      pools.forEach((k) => {
        R.pools[k].items.forEach((x) => { if (picked.length < 8) take(x); });
      });
    }
    const items = shuffle(picked, Date.now()).slice(0, RET_SHOW);
    st.set = { items: items.map((x) => x.id), from: pools, at: Date.now() };
    return st.set;
  };
  const retPool = (R, k) => (R.pools[k] && R.pools[k].items) || [];
  const retAll = (R) => [].concat(retPool(R, 'd1'), retPool(R, 'd3'), retPool(R, 'd6'));
  V.retrieval = (sub) => {
    const R = window.RETRIEVAL;
    if (!R) return EL.shell('retrieval', `<p class="eyebrow">${EL.stageOf('retrieval')}</p><h1>${t('st_retrieval')}</h1><p class="lead">${esc(EL.S.lang === 'ar' ? 'الجزء ده لسه بيتحضّر للجلسة دي.' : 'This part is still being prepared for this session.')}</p>`);
    const st = STG().retrieval || (STG().retrieval = { ans: {}, set: null, wrong: [], done: false });
    if (!st.ans) st.ans = {};
    if (!st.wrong) st.wrong = [];
    const set = retDraw(R, st);
    const all = retAll(R);
    const items = set.items.map((id) => all.find((x) => x.id === id)).filter(Boolean);
    const answered = items.filter((x) => st.ans[x.id] != null).length;
    const right = items.filter((x) => st.ans[x.id] === x.a).length;
    const where = R.sourceLine ? L(R.sourceLine) : set.from.map((k) => L(R.pools[k].from)).join(EL.S.lang === 'ar' ? ' و' : ' and ');
    const q = (x) => `<div class="lq" id="ret-q-${esc(x.id)}"><p class="qn">${en(esc(x.q))}</p><div class="opts">${EL.order('ret-' + x.id, x.o.length).map((i) => { const sel = st.ans[x.id]; const cls = sel == null ? '' : i === x.a ? 'right' : i === sel ? 'wrong' : 'dim'; return `<button type="button" class="opt ${cls}" data-ret="${esc(x.id)}" data-i="${i}" ${sel != null ? 'disabled' : ''}>${en(esc(x.o[i]))}${sel != null && i === x.a ? icon('check') : ''}</button>`; }).join('')}</div>${st.ans[x.id] != null ? `<p class="why ${st.ans[x.id] === x.a ? 'ok' : 'no'}"><b>${st.ans[x.id] === x.a ? t('correct') : t('wrong')}.</b> ${esc(L(x.why))}</p>` : ''}</div>`;
    const RD = R.reading;
    const rd = RD ? `<div class="lq"><h2 class="h3">${esc(EL.S.lang === 'ar' ? 'اقرأ ثم أجب' : 'Read, then answer')}</h2><div class="passage" dir="ltr" lang="en">${RD.text.map((p) => `<div class="pgh">${esc(p)}</div>`).join('')}</div>${RD.qs.map((x, qi) => `<div class="lq" id="ret-q-r${qi}"><p class="qn">${en(esc((qi + 1) + '. ' + x.q))}</p><div class="opts">${EL.order('retr-' + qi, x.o.length).map((i) => { const sel = st.ans['r' + qi]; const cls = sel == null ? '' : i === x.a ? 'right' : i === sel ? 'wrong' : 'dim'; return `<button type="button" class="opt ${cls}" data-retr="${qi}" data-i="${i}" ${sel != null ? 'disabled' : ''}>${en(esc(x.o[i]))}${sel != null && i === x.a ? icon('check') : ''}</button>`; }).join('')}</div>${st.ans['r' + qi] != null ? `<p class="why ${st.ans['r' + qi] === x.a ? 'ok' : 'no'}"><b>${st.ans['r' + qi] === x.a ? t('correct') : t('wrong')}.</b> ${esc(L(x.why))}</p>` : ''}</div>`).join('')}</div>` : '';
    const total = items.length + (RD ? RD.qs.length : 0);
    const got = right + (RD ? RD.qs.filter((x, qi) => st.ans['r' + qi] === x.a).length : 0);
    const body = `<p class="eyebrow">${EL.stageOf('retrieval')}</p><h1>${esc(L(R.title))}</h1>
      <p class="lead">${esc(L(R.intro))}</p>
      <p class="callout">${esc(EL.S.lang === 'ar' ? 'الأسئلة دي جاية من ' + where + '.' : 'These questions come from ' + where + '.')}</p>
      ${items.map(q).join('')}
      ${rd}
      <p class="muted sm">${got}/${total}</p>
      ${(() => {
        /* the last answer used to complete the part in silence: the screen stayed exactly as it was,
           with no way forward and no sign that anything had happened, so a student who had answered
           everything kept pressing the only button there was and it started the set again. */
        const ar = EL.S.lang === 'ar';
        const openItems = items.filter((x) => st.ans[x.id] == null);
        const openRead = RD ? RD.qs.map((x, qi) => qi).filter((qi) => st.ans['r' + qi] == null) : [];
        const left = openItems.length + openRead.length;
        if (!left) {
          /* answered is not the same as saved: the sheet may not have taken the part yet, and telling a
             student it is finished when it never reached the teacher is the worst thing this screen can do */
          const saved = (window.SHELL && SHELL.saveState ? SHELL.saveState('retrieval') : 'saved') === 'saved';
          if (!saved) {
            return `<div class="callout bad" role="status"><b>${esc(ar ? 'جاوبت كل الأسئلة، بس الجزء ده لسه ما وصلش للمدرس' : 'Every question is answered, but this part has not reached your teacher yet')}</b>
              <p class="muted sm">${esc(ar ? 'إجاباتك محفوظة على الجهاز. جرّب تاني، ولو فضل كده اعمل خروج ودخول تاني.' : 'Your answers are kept on this device. Try again, and if it stays like this, sign out and sign in again.')}</p>
              <button class="btn primary" type="button" data-act="queue-retry">${esc(ar ? 'جرّب تاني' : 'Try again')}</button></div>
              <a class="btn ghost" href="#/session/${EL.SKEY}"><span>${esc(ar ? 'ارجع للجلسة' : 'Back to the session')}</span>${icon('right', 'flip')}</a>`;
          }
          return `<div class="callout ok" role="status"><b>${esc(ar ? 'خلصت الجزء ده' : 'You have finished this part')}</b>
            <p class="muted sm">${esc(ar ? 'كل الأسئلة اتجاوبت. ارجع للجلسة وكمّل اللي بعدها.' : 'Every question is answered. Go back to the session and carry on with the next part.')}</p>
            <a class="btn primary" href="#/session/${EL.SKEY}"><span>${esc(ar ? 'ارجع للجلسة' : 'Back to the session')}</span>${icon('right', 'flip')}</a></div>
            <button class="btn ghost" type="button" data-ret-new="1">${esc(ar ? 'جرّب مجموعة جديدة' : 'Try a new set')}</button>`;
        }
        const target = openItems.length ? 'ret-q-' + openItems[0].id : 'ret-q-r' + openRead[0];
        return `<div class="callout" role="status"><b>${esc(ar ? 'فاضل ' + left + ' سؤال' : left + (left === 1 ? ' question left' : ' questions left'))}</b>
          <p class="muted sm">${esc(ar ? 'الجزء بيتحسب خلص لما كل سؤال يتجاوب.' : 'The part counts as finished only when every question is answered.')}</p>
          <button class="btn primary" type="button" data-ret-jump="${esc(target)}"><span>${esc(ar ? 'روح للسؤال اللي بعده' : 'Go to the next unanswered question')}</span>${icon('right', 'flip')}</button></div>
          ${answered ? `<button class="btn ghost" type="button" data-ret-new="1">${esc(ar ? 'جرّب مجموعة جديدة' : 'Try a new set')}</button>` : ''}`;
      })()}`;
    return EL.shell('retrieval', body, '', answered ? got / total : 0);
  };
  V.reading = (sub) => {
    const R = window.READING, st = STG().reading;
    /* each paragraph is a div, not a p: the meaning disclosure is a block, and a block inside a p
       makes the browser close the paragraph and drop the disclosure out of it */
    const RPARAS = R.text || R.passage || [];
    /* a session whose deck carries the book's own recording of the reading plays it here,
       above the text, so the deck's audio is what the student hears and not our substitute */
    const audioHtml = R.audio ? `<div class="stick-audio">${EL.player(R.audio, { speed: true, label: R.audioLabel ? L(R.audioLabel) : t('reading') })}</div>` : '';
    const textHtml = `<h1>${esc(L(R.title))}</h1>` + audioHtml + `<div class="passage" dir="ltr" lang="en">${RPARAS.map((p, pi) => `<div class="pgh">${esc(p)}${EL.mean((R.textAr || [])[pi])}</div>`).join('')}</div>`;
    if (st.run && st.run.personal) {
      const n = wc(st.personal), minW = R.personal.minWords || 10;
      /* the personal question is either its own object or the text itself, and the word minimum is
         always a number: a session that leaves it out must not leave the stage impossible to finish */
      return EL.shell('reading', `<p class="eyebrow">${t('rPersonal')}</p><h1 class="q">${esc(L(R.personal.q || R.personal))}</h1><p class="muted sm">${t('rPersonalHint', { n: minW })}</p>
        <textarea id="personalIn" class="area" rows="8" dir="auto" placeholder="${esc(t('wPlaceholder'))}">${esc(st.personal)}</textarea><p class="counter"><span id="pw">${n}</span> ${t('words')}</p>`,
        `<button class="btn ghost" type="button" data-rback="1">${icon('left', 'flip')}<span>${t('prev')}</span></button><button class="btn primary" id="rsubmit" type="button" data-rsubmit="1" ${n < minW ? 'disabled' : ''}>${t('submitAll')}</button>`, 1);
    }
    if (st.run) {
      const run = st.run, items = R.qs;
      const it = items[run.idx], ans = run.ans[it.id], last = run.idx === items.length - 1;
      /* the passage stays on the page while the questions are answered: a student who has to remember
         three paragraphs from a page they have left is being tested on memory, not on reading */
      const passHtml = `<div class="passage rd-pass" dir="ltr" lang="en">${(R.text || R.passage || []).map((p) => `<div class="pgh">${esc(p)}</div>`).join('')}</div>`;
      return EL.shell('reading', `${passHtml}<p class="eyebrow">${t('question')} ${run.idx + 1} ${t('ofN')} ${items.length}</p><h1 class="q" dir="ltr" lang="en">${esc(it.q)}</h1>
        <div class="opts" role="radiogroup">${run.order[it.id].map((oi) => { const picked = ans === it.o[oi], rev = !!(run.rev && run.rev[it.id]); const cls = rev ? (oi === it.a ? 'ok' : picked ? 'no' : 'dim') : (picked ? 'sel' : ''); return `<button type="button" role="radio" aria-checked="${picked}" class="opt ${cls}" data-rans="${oi}" ${rev ? 'disabled' : ''}>${en(esc(it.o[oi]))}${rev && oi === it.a ? icon('check') : rev && picked ? icon('x') : ''}</button>`; }).join('')}</div>
        ${(run.rev && run.rev[it.id]) ? `<div class="qfb ${ans === it.o[it.a] ? 'ok' : 'no'}" role="status">${EL.tutor(ans === it.o[it.a] ? 'celebrating' : 'correcting', ans === it.o[it.a] ? 'rightL' : 'wrongL', null, { size: 56, cls: 'mini', seed: it.id })}<p class="qfb-h">${ans === it.o[it.a] ? t('correct') : t('wrong')}</p>${ans === it.o[it.a] ? '' : `<p class="qfb-a">${t('correctAnswer')}: <b dir="ltr" lang="en">${esc(it.o[it.a])}</b></p>`}<p class="qfb-w"><b>${t('why')}:</b> ${esc(L(it.why))}</p></div>` : ''}
        <div class="dots">${items.map((x, i) => `<i class="${run.ans[x.id] != null ? 'on' : ''} ${i === run.idx ? 'cur' : ''}"></i>`).join('')}</div>`,
        `${run.idx > 0 ? `<button class="btn ghost" type="button" data-rnav="-1">${icon('left', 'flip')}<span>${t('prev')}</span></button>` : '<span></span>'}
         ${last ? `<button class="btn primary" type="button" data-rnav="1" ${Object.keys(run.ans).length < items.length ? `data-act="locked" data-msg="${esc(t('answerAll'))}"` : ''}><span>${t('rPersonal')}</span>${icon('right', 'flip')}</button>` : `<button class="btn primary" type="button" data-rnav="1"><span>${t('next')}</span>${icon('right', 'flip')}</button>`}`, (run.idx + 1) / (items.length + 1));
    }
    if (sub === 'results' && st.last) {
      const att = st.last, items = R.qs.map((q) => ({ id: q.id, kind: 'mc', q: q.q, o: q.o, a: q.a, why: q.why }));
      const pass = att.pct >= R.pass * 100, words = wc(st.personal);
      return EL.shell('reading', `<p class="eyebrow">${t('attemptN', { n: st.attempts.length })}</p><h1>${t('rKey')}</h1>${resultHead(att, R.pass, '')}${resultTutor(att, R.pass, 'reading', items)}${review(items, att, 'reading')}
        <section class="card pad"><h2 class="h3">${t('rPersonal')}</h2><p class="muted sm">${esc(L(R.personal.q || R.personal))}</p><p class="yours" dir="auto">${esc(st.personal)}</p><p class="muted xs">${t('toTeacherNote')}</p>${(R.personal.model && ((R.personal.model.en || '') + (typeof R.personal.model === 'string' ? R.personal.model : '')).trim()) ? `<details class="alt"><summary>${t('wModel')}</summary><p dir="ltr" lang="en">${esc(typeof R.personal.model === 'string' ? R.personal.model : R.personal.model.en)}</p></details>` : ''}</section>`,
        pass ? `<a class="btn ghost" href="#/session/${EL.SKEY}/reading">${t('retry')}</a><a class="btn primary" href="#/session/${EL.SKEY}">${t('continue')}</a>` : `<a class="btn ghost" href="#/session/${EL.SKEY}">${t('backToSession')}</a><button class="btn primary" type="button" data-rstart="1">${icon('retry')}<span>${t('retry')}</span></button>`);
    }
    const best = st.attempts.length ? Math.max(...st.attempts.map((a) => a.pct)) : null;
    return EL.shell('reading', `<p class="eyebrow">${EL.stageOf('reading')}</p><h1>${t('rIntro')}</h1>${EL.pic(R.pic)}${EL.tutor('greeting', 'reading', null, { size: 72, cls: 'mini' })}<p class="lead">${t('rIntroBody')}</p>${textHtml}<ul class="facts-l"><li><b>${R.qs.length}</b> ${pl(R.qs.length, 'question')} + 1 ${t('rPersonal')}</li><li><b>${Math.round(R.pass * 100)}%</b> ${t('passMark')}</li>${best != null ? `<li><b>${best}%</b> ${t('best')}</li>` : ''}</ul>${st.last ? `<a class="btn ghost" href="#/session/${EL.SKEY}/reading/results">${t('review')} · ${st.last.pct}%</a>` : ''}`,
      `<span></span><button class="btn primary" type="button" data-rstart="1"><span>${st.attempts.length ? t('retry') : t('toQuestions')}</span>${icon('right', 'flip')}</button>`);
  };

  /* ================= WRITING ================= */
  /* a count in front of a word: one question, six questions */
  function pl(n, word) { return n === 1 ? word : word + 's'; }
  /* what the page may say about the teacher's copy. A preview walk never leaves the device, and a
     result that has not reached the school must never read as if it had. */
  /* the session on screen, from the address: the same rule the shell uses when it saves, so the page
     asks about the row that was actually written */
  function sessOnScreen() {
    const m = /#\/session\/(\d+)/.exec(location.hash || '');
    if (m) return +m[1];
    const S = window.SHELL;
    return (S && S.sessionNow) ? S.sessionNow() : 1;
  }
  function saveLine(stage) {
    const S = window.SHELL, ar = EL.S.lang === 'ar';
    if (S && S.preview && S.preview()) return ar ? 'نتيجة معاينة. مفيش حاجة اتبعتت لأي أستاذ.' : 'Preview result. Nothing was sent to a teacher.';
    const state = (window.API && API.saveStateFor && S && S.lectureKey) ? API.saveStateFor(S.lectureKey(sessOnScreen()), stage) : 'none';
    if (state === 'saved') return ar ? 'اتبعتت للأستاذ.' : 'Sent to your teacher.';
    if (state === 'pending') return ar ? 'بتبعت للأستاذ دلوقتي…' : 'Sending to your teacher…';
    if (state === 'failed') return ar ? 'لسه ما اتبعتتش. شغلك محفوظ على الجهاز، وهتتبعت لما النت يرجع.' : 'Not sent yet. Your work is saved on this device, and it will send when the connection is back.';
    return ar ? 'شغلك محفوظ على الجهاز.' : 'Your work is saved on this device.';
  }
  const SAVE_MSG = 'id="saveMsg"';
  /* the heading makes a claim about delivery, so it follows the same rule as the line under it */
  function saveHead(stage, sentText) {
    const S = window.SHELL, ar = EL.S.lang === 'ar';
    const state = (S && S.preview && S.preview()) ? 'preview' : ((window.API && API.saveStateFor && S && S.lectureKey) ? API.saveStateFor(S.lectureKey(sessOnScreen()), stage) : 'none');
    if (state === 'saved') return sentText;
    return ar ? 'شغلك اتشيك' : 'Your work is checked';
  }
  /* A session may describe its writing task the way the deck does: a lead, a word range, a list of
     things it must contain, a rubric and a model. The view needs a prompt, hints, sentence and phrase
     targets and a phrase list to count against. Neither shape is wrong, so fill the view's needs from
     the session's own words instead of making every session speak the view's language. Nothing is
     invented: a target the session does not set is not enforced. */
  function wNorm() {
    const W = window.WRITING;
    if (!W.help) W.help = (W.must || []).slice();
    if (!W.starters) W.starters = [];
    if (!W.phrases) W.phrases = [];
    if (W.prompt == null) W.prompt = W.lead || W.title;
    if (W.minWords == null) W.minWords = W.min || 0;
    if (W.needPhrases == null) W.needPhrases = 0;
    if (W.sentences == null) W.sentences = 0;
    return W;
  }
  function analyse(text) {
    const W = wNorm();
    const sents = (text.match(/[^.!?]+[.!?]*/g) || []).map((s) => s.trim()).filter((s) => s.split(/\s+/).length >= 2);
    const words = wc(text), low = text.toLowerCase();
    const used = W.phrases.filter((p) => low.includes(String(p).toLowerCase().replace(/[\u2018\u2019]/g, "'")));
    const caps = sents.filter((s) => !/^[A-Z]/.test(s)).length, dots = sents.filter((s) => !/[.!?]$/.test(s)).length, lowI = /(^|[^A-Za-z'])i([^A-Za-z']|$)/.test(text);
    const issues = [];
    if (W.sentences && sents.length < W.sentences) issues.push(t('wNeedSent', { n: W.sentences, c: sents.length }));
    if (W.minWords && words < W.minWords) issues.push(t('wNeedWords', { n: W.minWords, c: words }));
    if (W.needPhrases && used.length < W.needPhrases) issues.push(t('wNeedPhr', { n: W.needPhrases, c: used.length }));
    if (caps) issues.push(t('wCap')); if (dots) issues.push(t('wDot')); if (lowI) issues.push(t('wI'));
    return { sents, words, used, issues, ok: !issues.length };
  }
  V.writing = (sub) => {
    const W = wNorm(), st = STG().writing;
    /* a model paragraph may be written as one piece of text or as a list of sentences; both are the
       same thing to the student, and neither may break the results page */
    const modelSents = Array.isArray(W.model) ? W.model : (String(W.model || '').match(/[^.!?]+[.!?]+/g) || []).map((x) => x.trim()).filter(Boolean);
    if (sub === 'feedback' && st.result) {
      const a = analyse(st.text);
      return EL.shell('writing', `<p class="eyebrow">${EL.stageOf('writing')}</p><h1>${esc(saveHead('writing', t('wSent')))}</h1><p class="muted sm" ${SAVE_MSG}>${esc(saveLine('writing'))}</p>${EL.tutor('pleased', 'writingDone', null, { size: 72, cls: 'mini' })}<p class="muted sm">${t('wAuto')}</p>
        <ul class="checks"><li class="ok">${icon('check')}${t('wCount')}: <b>${a.sents.length}</b>${W.sentences ? ' / ' + W.sentences : ''}</li><li class="ok">${icon('check')}${t('wWords')}: <b>${a.words}</b>${W.minWords ? ' / ' + W.minWords : ''}</li>${W.needPhrases ? `<li class="ok">${icon('check')}${t('wPhrases')}: <b>${a.used.length}</b> / ${W.needPhrases}<small dir="ltr" lang="en"> ${a.used.slice(0, 6).map(esc).join(' · ')}</small></li>` : ''}</ul>
        <h2 class="h3 sec">${t('wYours')}</h2><ol class="sent" dir="ltr" lang="en">${a.sents.map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
        <h2 class="h3 sec">${t('wModel')}</h2><ol class="sent model" dir="ltr" lang="en">${modelSents.map((s, si) => `<li>${esc(s)}${EL.mean((W.modelAr || [])[si])}</li>`).join('')}</ol>
        ${(W.rubric && W.rubric.length) ? `<h2 class="h3 sec">${t('wRubric')}</h2><ul class="notes">${W.rubric.map((r) => (typeof r === 'string') ? `<li>${esc(r)}</li>` : `<li>${r.mark ? `<b>${esc(r.mark)}</b> · ` : ''}${esc(L(r))}</li>`).join('')}</ul>` : ''}
        <h2 class="h3">${t('wModelWhy')}</h2><ul class="notes"><li>${t('wWhy1')}</li><li>${t('wWhy2')}</li><li>${t('wWhy3')}</li><li>${t('wWhy4')}</li></ul>
        <p class="callout tip" id="wEnd">${t('wPressContinue')}</p>`,
        `<a class="btn ghost" href="#/session/${EL.SKEY}/writing">${t('wYours')}</a><a class="btn primary pulse" data-wdone="1" href="#/session/${EL.SKEY}">${t('continue')}</a>`);
    }
    const a = analyse(st.text);
    return EL.shell('writing', `<p class="eyebrow">${EL.stageOf('writing')}</p><h1 class="q">${esc(L(W.prompt))}</h1>${EL.pic(W.pic)}
      ${st.text ? '' : EL.tutor('greeting', 'writing', null, { size: 66, cls: 'mini' })}<ul class="hints">${W.help.map((h) => `<li>${esc(L(h))}</li>`).join('')}</ul>
      ${(W.starters && W.starters.length) ? `<details class="tr"><summary>${t('wStarters')}</summary><ul class="starters" dir="ltr" lang="en">${W.starters.map((s) => `<li>${esc(s)}</li>`).join('')}</ul></details>` : ''}
      ${(W.sentences || W.minWords || W.needPhrases) ? `<p class="callout"><b>${t('wLimits')}</b> ${limLine(W)}</p>` : ''}
      <textarea id="writeIn" class="area tall" rows="12" dir="ltr" lang="en" spellcheck="true" placeholder="${esc(t('wPlaceholder'))}">${esc(st.text)}</textarea>
      <div class="meters">${W.sentences ? `<div><b id="wc1">${a.sents.length}</b>/${W.sentences}<small>${t('wCount')}</small></div>` : ''}<div><b id="wc2">${a.words}</b><small>${t('wWords')}</small></div>${W.needPhrases ? `<div><b id="wc3">${a.used.length}</b>/${W.needPhrases}<small>${t('wPhrases')}</small></div>` : ''}</div>
      <div id="wIssues">${st.tries && st.lastIssues && st.lastIssues.length ? `<div class="callout bad"><b>${t('wIssues')}</b><ul>${st.lastIssues.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}</div>`,
      `<span></span><button class="btn primary" type="button" data-wsubmit="1">${t('wCheck')}</button>`);
  };

  /* a requirement line lists only what the task actually sets: a zero or an unset count is
     left out, never printed as zero, because a student reading "at least 0 of the phrases" learns
     that the page is unfinished. */
  const limLine = (W) => {
    const parts = [];
    if (W.sentences) parts.push(t('wLimSent', { n: W.sentences }));
    if (W.minWords) parts.push(t('wLimWords', { n: W.minWords }));
    if (W.needPhrases) parts.push(t('wLimPhr', { n: W.needPhrases }));
    if (!parts.length) return '';
    if (parts.length === 1) return parts[0];
    return parts.slice(0, -1).join(', ') + t('wAnd') + parts[parts.length - 1];
  };
  /* ================= SPEAKING ================= */
  const RS = { mode: 'idle', err: false, dur: 0, q: null };
  /* A session may list its speaking prompts as plain questions with a time to fill. The view needs an
     id per prompt, a model answer and a list of things to use. Fill those from the prompt itself, and
     leave the model empty rather than inventing words the session never set. */
  function spNorm() {
    const Sp = window.SPEAKING;
    if (!Sp.qs) Sp.qs = (Sp.prompts || []).map((q, i) => ({ id: 's' + (i + 1), q: typeof q === 'string' ? q : L(q), use: [], model: '', modelAr: '' }));
    if (!Sp.tips) Sp.tips = [
      { en: 'Speak for the whole time. A pause is better than a stop.', ar: 'اتكلم الوقت كله. الوقفة أحسن من إنك تقف.' },
      { en: 'Use the words of this session, not new ones.', ar: 'استخدم كلمات الجلسة دي، مش كلمات جديدة.' },
      { en: 'Say it once slowly, then again at your normal speed.', ar: 'قولها مرة بالراحة، وبعدين مرة بسرعتك العادية.' }
    ];
    if (Sp.minSeconds == null) Sp.minSeconds = Sp.need || 90;
    if (Sp.fastSeconds == null) Sp.fastSeconds = 10;
    return Sp;
  }
  const need = () => (S().demoShort ? spNorm().fastSeconds : spNorm().minSeconds);
  V.speaking = (sub) => {
    const Sp = spNorm(), st = STG().speaking, qs = Sp.qs;
    const answered = qs.filter((q) => st.answers[q.id]).length;
    if (sub === 'feedback') {
      return EL.shell('speaking', `<p class="eyebrow">${EL.stageOf('speaking')}</p><h1>${esc(saveHead('speaking', t('spSentTeacher')))}</h1><p class="muted sm" ${SAVE_MSG}>${esc(saveLine('speaking'))}</p>${EL.tutor('pleased', 'speakingDone', null, { size: 72, cls: 'mini' })}<p class="muted sm">${t('toTeacherNote')}</p>
        <ol class="review sp">${qs.map((q, i) => `<li class="rv ok"><p class="rv-q" dir="ltr" lang="en">${i + 1}. ${esc(q.q)}</p>
          <p class="muted sm">${t('spYourRec')} · ${Math.round(st.answers[q.id].dur)} ${t('spSeconds')}</p>${EL.player('rec:sp-' + q.id, { compact: true, dur: st.answers[q.id].dur })}
          ${q.model ? `<details class="alt" open><summary>${t('spModel')}</summary><p dir="ltr" lang="en">${esc(q.model)}</p>${EL.mean(q.modelAr)}</details>` : ''}</li>`).join('')}</ol>`,
        `<span></span><a class="btn primary" href="#/session/${EL.SKEY}">${t('continue')}</a>`);
    }
    if (sub && /^s\d$/.test(sub)) {
      const q = qs.find((x) => x.id === sub), i = qs.indexOf(q), a = st.answers[q.id], n = need();
      const draft = EL.blobs.get('sp-draft');
      let rec = '';
      if (RS.mode === 'rec' && RS.q === q.id) rec = `<div class="recbox on"><div class="rec-t"><span class="dot"></span><b id="rtime">0:00</b><span class="muted">· ${t('spAtLeast')} ${EL.fmt(n)}</span></div><div class="meter"><i id="rbar" class="now" style="width:0%"></i></div><p class="muted sm" id="rmsg">${t('spMin', { s: n })}</p><button class="btn rec stop" type="button" data-rec="stop" disabled>${icon('pause')}<span>${t('spStop')}</span></button></div>`;
      else if (RS.mode === 'review' && RS.q === q.id && draft) {
        const okLen = RS.dur >= n;
        rec = `<div class="recbox"><p class="${okLen ? 'ok' : 'no'}"><b>${Math.round(RS.dur)} ${t('spSeconds')}</b> · ${okLen ? t('spLong') : t('spShort', { s: n })}</p>${EL.player('rec:sp-draft', { compact: true, dur: RS.dur })}<div class="row"><button class="btn ghost" type="button" data-rec="start">${icon('mic')}<span>${t('spAgain')}</span></button><button class="btn primary" type="button" data-rec="keep" ${okLen ? '' : 'disabled'}>${t('spKeep')}</button></div></div>`;
      } else if (a) rec = `<div class="recbox"><p class="ok"><b>${icon('check')} ${Math.round(a.dur)} ${t('spSeconds')}</b> · ${t('spAnswered')}</p>${EL.player('rec:sp-' + q.id, { compact: true, dur: a.dur })}<button class="btn ghost" type="button" data-rec="start">${icon('mic')}<span>${t('spAgain')}</span></button></div>`;
      else rec = `<div class="recbox">${RS.err ? `<p class="callout bad">${t('spMic')}</p>` : ''}<button class="btn rec lg" type="button" data-rec="start">${icon('mic')}<span>${RS.err ? t('tryMic') : t('spRec')}</span></button><p class="muted sm">${t('spMin', { s: n })}</p>${upBox('spUp', 'sp:' + q.id, n)}</div>`;
      const spQ = Array.isArray(Sp.audios) ? Sp.audios : [];
      const spQHtml = spQ.length ? `<div class="stick-audio">${spQ.map((a) => EL.player(a.file, { speed: true, label: a.label ? L(a.label) : 'Speaking' })).join('')}</div>` : '';
      return EL.shell('speaking', `${spQHtml}<p class="eyebrow">${t('question')} ${i + 1} ${t('ofN')} ${qs.length}</p><h1 class="q" dir="ltr" lang="en">${esc(q.q)}</h1>${EL.mean(q.qAr)}
        <div class="say"><b>${t('spSay')}</b><ul dir="ltr" lang="en">${(q.use || []).map((u) => `<li>${esc(u)}</li>`).join('')}</ul></div>${rec}
        <p class="muted sm">${t('spTips')}: ${esc(L(Sp.tips[i % 3]))}</p>`,
        `<a class="btn ghost" href="#/session/${EL.SKEY}/speaking">${icon('left', 'flip')}<span>${t('back')}</span></a>${i < qs.length - 1 && a ? `<a class="btn primary" href="#/session/${EL.SKEY}/speaking/s${i + 2}"><span>${t('nextQ')}</span>${icon('right', 'flip')}</a>` : a ? `<a class="btn primary" href="#/session/${EL.SKEY}/speaking">${t('continue')}</a>` : '<span></span>'}`);
    }
    /* a deck that carries the book's model conversation for this stage plays it here,
       the same way the vocabulary and grammar stages do */
    const spAudios = Array.isArray(Sp.audios) ? Sp.audios : [];
    const spAudiosHtml = spAudios.length
      ? `<div class="stick-audio">${spAudios.map((a) => EL.player(a.file, { speed: true, label: a.label ? L(a.label) : 'Speaking' })).join('')}</div>`
      : '';
    return EL.shell('speaking', `<p class="eyebrow">${EL.stageOf('speaking')}</p><h1>${t('spIntro')}</h1>${EL.pic(Sp.pic)}${EL.tutor('greeting', 'speaking', null, { size: 72, cls: 'mini' })}<p class="lead">${esc(Sp.lead ? L(Sp.lead) : t('spIntroBody', { n: qs.length, s: Sp.minSeconds || 20 }))}</p>${spAudiosHtml}
      <ul class="tips">${(Sp.tips || []).map((x) => `<li>${esc(L(x))}</li>`).join('')}</ul>
      <ol class="qrows">${qs.map((q, i) => `<li><a class="qrow ${st.answers[q.id] ? 'done' : ''}" href="#/session/${EL.SKEY}/speaking/${q.id}"><span class="sn ${st.answers[q.id] ? 'done' : 'ready'}">${st.answers[q.id] ? icon('check') : i + 1}</span><span class="sr-main"><b dir="ltr" lang="en">${esc(q.q)}</b><small>${st.answers[q.id] ? Math.round(st.answers[q.id].dur) + ' ' + t('spSeconds') : t('noRecYet')}</small></span>${icon('right', 'flip')}</a></li>`).join('')}</ol>
      ${S().demoShort ? `<p class="muted xs">5 ${t('spSeconds')} (prototype)</p>` : ''}`,
      `<span class="muted sm">${answered}/${qs.length}</span><button class="btn primary" type="button" data-spsubmit="1" ${answered < qs.length ? `data-act="locked" data-msg="${esc(t('spNeed', { n: qs.length }))}"` : ''}>${t('spSubmit')}</button>`, answered / qs.length);
  };

  /* ================= SHADOWING ================= */
  const SH = { mode: 'idle', err: false, pick: null };
  V.shadowing = (sub) => {
    const Sh = window.SHADOW, st = STG().shadowing, lines = Sh.lines, min = Sh.minTakes;
    const total = lines.length, doneLines = lines.filter((l) => (st.takes[l.id] || 0) >= min).length;
    if (sub && /^[ls]\d+$/.test(sub)) {
      const l = lines.find((x) => x.id === sub), i = lines.indexOf(l), n = st.takes[l.id] || 0;
      const pick = SH.pick && SH.pick.line === l.id ? SH.pick.k : n;
      const mine = n ? EL.blobs.get(`sh-${l.id}-${pick}`) : null;
      const rec = SH.mode === 'rec' ? `<button class="btn rec stop lg" type="button" data-sh="stop">${icon('pause')}<span>${t('spStop')}</span> <b id="rtime">0:00</b></button>`
        : `<button class="btn rec lg" type="button" data-sh="start">${icon('mic')}<span>${n ? t('spAgain') : t('shRecord')}</span></button>${SH.err ? `<p class="callout bad">${t('spMic')}</p>` : ''}`;
      return EL.shell('shadowing', `<p class="eyebrow">${t('shLine', { a: i + 1, b: total })}</p><h1 class="q" dir="ltr" lang="en">${esc(l.text)}</h1>${l.ar ? `<div class="mean-card">${EL.mean(l.ar)}</div>` : ''}
        ${SH.err ? EL.tutor('correcting', 'micErr', null, { size: 58, cls: 'mini' }) : n >= min ? EL.tutor('pleased', 'shGood', null, { size: 58, cls: 'mini', seed: l.id }) : n === 1 ? EL.tutor('pointing', 'shMore', null, { size: 58, cls: 'mini' }) : ''}
        <p class="tip"><b>${t('shTipTitle')}.</b> ${esc(L(l.tip) || (EL.S.lang === 'ar' ? 'نفس إيقاع التسجيل، وقف عند آخر كلمة.' : 'the same rhythm as the recording, and stop at the last word.'))}</p>
        <p class="muted sm">${t('shSlowNote')}</p>
        <div class="cmp">${l.slow ? `<div class="cmp-r"><span class="cmp-l">${t('shSlow')}</span>${EL.player(l.slow, { compact: true, label: 'slow' })}</div>` : ''}<div class="cmp-r"><span class="cmp-l">${t('shNatural')}</span>${l.nat ? EL.player(l.nat, { compact: true, label: 'natural' }) : ((window.LISTEN && window.LISTEN.dlg && window.LISTEN.dlg.audio && l.start != null && !EL.dlgBroken) ? `<button class="btn ghost small" type="button" data-act="dlg-line" data-p="${esc(l.id)}">${icon('play')}<span>${t('shNatural')}</span></button>` : `<span class="muted sm">The recording is not available for this line.</span>`)}</div>
          <div class="cmp-r"><span class="cmp-l">${t('shYou')}${n > 1 ? ` · ${t('shTake')} ${pick}` : ''}</span>${mine ? EL.player('rec:' + `sh-${l.id}-${pick}`, { compact: true, label: 'you' }) : `<p class="muted sm">${t('shNoTake')}</p>`}</div></div>
        ${n > 1 ? `<div class="takes" role="group" aria-label="${esc(t('pickTake'))}">${Array.from({ length: n }, (_, k) => `<button type="button" class="chip ${pick === k + 1 ? 'on' : ''}" data-takepick="${k + 1}">${k + 1}</button>`).join('')}</div>` : ''}
        ${mine ? `<button class="btn ghost block" type="button" data-both="1">${icon('play')}<span>${t('playBoth')}</span></button>` : ''}
        <div class="recbox">${rec}${upBox('shUp', 'sh:' + l.id, 2)}<p class="muted sm">${t('shTakes', { a: n, b: min })}</p></div>`,
        `<a class="btn ghost" href="#/session/${EL.SKEY}/shadowing">${icon('left', 'flip')}<span>${t('back')}</span></a>${n >= min ? (i < total - 1 ? `<a class="btn primary" href="#/session/${EL.SKEY}/shadowing/${lines[i + 1].id}"><span>${t('next')}</span>${icon('right', 'flip')}</a>` : `<a class="btn primary" href="#/session/${EL.SKEY}/shadowing">${t('continue')}</a>`) : '<span></span>'}`);
    }
    return EL.shell('shadowing', `<p class="eyebrow">${EL.stageOf('shadowing')}</p><h1>${t('shIntro')}</h1>${EL.tutor('greeting', 'shadowing', null, { size: 72, cls: 'mini' })}<p class="lead">${t('shIntroBody', { n: min })}</p>
      ${(window.SHADOW && window.SHADOW.slow) ? `<div class="stick-audio"><p class="muted sm">${t('shSlow')}</p>${EL.player(window.SHADOW.slow, { speed: true, label: 'slow' })}</div>` : ''}
      ${(window.SHADOW && window.SHADOW.audio) ? `<div class="stick-audio"><p class="muted sm">${t('shNatural')}</p>${EL.player(window.SHADOW.audio, { speed: true, label: 'natural' })}</div>` : ''}
      <ol class="qrows">${lines.map((l, i) => { const n = st.takes[l.id] || 0; const ok = n >= min; return `<li><a class="qrow ${ok ? 'done' : ''}" href="#/session/${EL.SKEY}/shadowing/${l.id}"><span class="sn ${ok ? 'done' : 'ready'}">${ok ? icon('check') : i + 1}</span><span class="sr-main"><b dir="ltr" lang="en">${esc(l.text)}</b><small>${t('shTakes', { a: Math.min(n, min), b: min })}</small></span>${icon('right', 'flip')}</a></li>`; }).join('')}</ol>
      <p class="muted xs">${esc(L(Sh.src))}</p>`,
      `<span class="muted sm">${doneLines}/${total}</span><button class="btn primary" type="button" data-shfinish="1" ${doneLines < total ? `data-act="locked" data-msg="${esc(t('needTakes', { n: min }))}"` : ''}>${t('allLines')}</button>`, doneLines / total);
  };

  /* ================= EVENTS ================= */
  document.addEventListener('click', async (e) => {
    const b = e.target.closest('button, [data-filter]');
    if (!b) return;
    const d = b.dataset, st = STG();
    /* grammar and vocabulary keep their own run, and the stage in the URL says which one a tap
       belongs to. Taking whichever run happened to exist sent every vocabulary tap into a
       grammar run that was still open, so the vocabulary page never saw the answer. */
    const runOf = bankRun;
    if (b.dataset.act === 'locked' && !d.qsubmit) return;
    if (d.la) {
      const LQ = window.LISTEN.qs.find((q) => q.id === d.la);
      STG().listen.ans[d.la] = +d.i;
      EL.sfx(LQ && +d.i === LQ.a ? 'correct' : 'wrong');
      EL.save();
      keep(EL.render);
      /* several recordings: the player above the questions now holds the next question's track.
         The tap that answered is the gesture that lets it start without a second press. */
      try { const a = document.querySelector('#lsNow audio'); if (a) { a.play().catch(() => {}); } } catch (e) {}
      return;
    }
    if (d.login) { location.hash = '#/home'; EL.render(); return; }
    if (d.predone) { STG().listen.pre = true; EL.save(); location.hash = EL.SP + '/listen/audio'; EL.render(); return; }
    /* the questions are shut until the conversation has played to its end; this is the one way past
       a player that will not start, and the fact that it was used is kept with the part */
    if (d.unlock) { const L = STG().listen; L.heard = true; L.unlock = true; EL.save(); location.hash = EL.SP + '/listen/q'; EL.render(); return; }
    if (d.heard) { if (!STG().listen.heard) return; EL.save(); location.hash = EL.SP + '/listen/q'; EL.render(); return; }
    if (d.act === 'listen-finish') { EL.complete('listen'); location.hash = EL.SP + ''; EL.render(); return; }
    if (d.act === 'lecture-finish') { EL.complete('lecture'); EL.toast(t('saved')); location.hash = EL.SP + ''; EL.render(); return; }
    /* lecture listening checks: answered on the card that plays the recording */
    if (d.vf) { const lec = STG().lecture; lec.vf = lec.vf || {}; const p = d.vf.split(':'); lec.vf[+p[0]] = +p[1]; EL.save(); keep(EL.render); return; }
    if (d.sv) { const lec = STG().lecture; lec.survey = lec.survey || {}; const p = d.sv.split(':'); const card = p[0], qi = +p[1], oi = +p[2]; lec.survey[card] = lec.survey[card] || {}; const cur = Array.isArray(lec.survey[card][qi]) ? lec.survey[card][qi] : []; lec.survey[card][qi] = cur.includes(oi) ? cur.filter((x) => x !== oi) : cur.concat([oi]); EL.save(); keep(EL.render); return; }
    if (d.gm) { const lec = STG().lecture; lec.game = lec.game || {}; const p = d.gm.split(':'); lec.game[p[0]] = lec.game[p[0]] || {}; lec.game[p[0]][+p[1]] = +p[2]; EL.save(); keep(EL.render); return; }
    if (d.gmin != null && d.gmv != null) { const lec = STG().lecture; lec.game = lec.game || {}; const p = d.gmin.split(':'); lec.game[p[0]] = lec.game[p[0]] || {}; lec.game[p[0]][+p[1]] = d.gmv; EL.save(); return; }
    if (d.wbCheck || d.wbShow) {
      const lec = STG().lecture, id = d.wbCheck || d.wbShow;
      lec.workbook = lec.workbook || {};
      const st = lec.workbook[id] || (lec.workbook[id] = { ans: {}, checked: false, show: false });
      if (d.wbCheck) { st.checked = true; st.show = false; }
      else { if (!st.checked) return; st.show = true; }
      EL.save(); keep(EL.render); return;
    }
    if (d.gmcheck) { const lec = STG().lecture, card = window.STUDY.find((x) => x.id === d.gmcheck), g = (lec.game || {})[d.gmcheck] || {}; const norm = (x) => String(x || '').toLowerCase().replace(/[^a-z0-9' ]+/g, ' ').replace(/\s+/g, ' ').trim(); const allRight = card.qs.every((q, i) => typeof q.a === 'string' ? norm(g[i]) === norm(q.a) : g[i] === q.a); lec.gameGraded = lec.gameGraded || {}; lec.gameGraded[d.gmcheck] = true; EL.sfx(allRight ? 'correct' : 'wrong'); EL.save(); keep(EL.render); return; }
    if (d.gmagain) { const lec = STG().lecture; if (lec.gameGraded) delete lec.gameGraded[d.gmagain]; EL.save(); keep(EL.render); return; }
    if (d.rp) { const lec = STG().lecture; lec.rp = lec.rp || {}; const p = d.rp.split(':'); const id = p[0], key = p[1] + ':' + p[2]; lec.rp[id] = lec.rp[id] || {}; lec.rp[id].tick = lec.rp[id].tick || {}; lec.rp[id].tick[key] = !lec.rp[id].tick[key]; EL.save(); keep(EL.render); return; }
    if (d.svcheck) {
      const lec = STG().lecture, card = window.STUDY.find((x) => x.id === d.svcheck), sv = (lec.survey || {})[d.svcheck] || {};
      const allRight = (card.survey || []).every((q, i) => { const p = Array.isArray(sv[i]) ? sv[i] : []; return p.length === q.a.length && q.a.every((x) => p.includes(x)); });
      lec.svGraded = lec.svGraded || {}; lec.svGraded[d.svcheck] = true;
      EL.sfx(allRight ? 'correct' : 'wrong'); EL.save(); keep(EL.render); return;
    }
    if (d.svagain) { const lec = STG().lecture; if (lec.svGraded) delete lec.svGraded[d.svagain]; EL.save(); keep(EL.render); return; }
    if (d.lopt) { const lec = STG().lecture; if (lec.graded) return; lec.checks = lec.checks || {}; const parts = d.lopt.split(':'); lec.checks[parts[0]] = +parts[1]; EL.save(); keep(EL.render); return; }
    if (d.lcheck) {
      const lec = STG().lecture, card = window.STUDY.find((x) => x.type === 'audio');
      lec.checks = lec.checks || {};
      if (card.checks.some((q) => lec.checks[q.id] == null)) { EL.toast('Answer all five questions first'); return; }
      lec.graded = true; EL.save(); keep(EL.render); return;
    }
    if (d.lagain) { const lec = STG().lecture; lec.checks = {}; lec.graded = false; EL.save(); keep(EL.render); return; }
    if (d.bstart) { startBank(d.bstart); EL.render(); }
    else if (d.qans != null) { const run = runOf(); if (!run) return; const it = bankOf(window.PRACTICE).find((x) => x.id === run.ids[run.idx]); run.ans[it.id] = it.o[+d.qans]; run.rev = run.rev || {}; run.rev[it.id] = true; EL.sfx(isRight(it, run.ans[it.id]) ? 'correct' : 'wrong'); EL.save(); keep(EL.render); }
    else if (d.qcheck) { const run = runOf(); if (!run) return; saveFill(); const it = bankOf(window.PRACTICE).find((x) => x.id === run.ids[run.idx]); const a = run.ans[it.id]; if (a == null || String(a).trim() === '') { EL.toast(t('answerAll')); return; } run.rev = run.rev || {}; run.rev[it.id] = true; EL.sfx(isRight(it, a) ? 'correct' : 'wrong'); EL.save(); keep(EL.render); }
    else if (d.qnav) { const run = runOf(); if (!run) return; saveFill(); run.idx = Math.max(0, Math.min(run.ids.length - 1, run.idx + +d.qnav)); EL.save(); EL.render(); }
    else if (d.qsubmit) {
      saveFill(); const run = runOf(); if (!run) return; const P = window.PRACTICE, sid = (run && run.stage) || (EL.route() || [])[2];
      const missing = run.ids.filter((id) => { const v = run.ans[id]; return v == null || String(v).trim() === ''; });
      if (missing.length) { EL.toast(t('answerAll')); return; }
      const items = run.ids.map((id) => bankOf(P).find((x) => x.id === id));
      const res = items.map((it) => ({ id: it.id, ans: run.ans[it.id] || '', ok: isRight(it, run.ans[it.id] || '') }));
      const correct = res.filter((r) => r.ok).length, pct = EL.pct(correct, res.length);
      const att = { pct, correct, total: res.length, at: Date.now(), items: res };
      st[sid].attempts.push(att); st[sid].last = att; st[sid].run = null;
      EL.pushScore('S1 ' + sid, pct); if (pct >= P.pass * 100) EL.complete(sid); EL.save(); showOnly = 'all'; location.hash = EL.SP + '/' + sid + '/results'; EL.render();
    }
    else if (d.filter) { showOnly = d.filter; keep(EL.render); }
    /* reading */
    else if (d.rstart) { startReading(); EL.render(); }
    else if (d.rans != null) { const run = st.reading.run, it = window.READING.qs[run.idx]; run.ans[it.id] = it.o[+d.rans]; run.rev = run.rev || {}; run.rev[it.id] = true; EL.sfx(run.ans[it.id] === it.o[it.a] ? 'correct' : 'wrong'); EL.save(); keep(EL.render); }
    else if (d.rnav) { const run = st.reading.run; const nx = run.idx + +d.rnav; if (nx >= window.READING.qs.length) run.personal = true; else run.idx = Math.max(0, nx); EL.save(); EL.render(); }
    else if (d.rback) { st.reading.run.personal = false; EL.save(); EL.render(); }
    else if (d.rsubmit) {
      const R = window.READING, run = st.reading.run;
      const ansMap = (run && run.ans) || {};
      const res = R.qs.map((q) => ({ id: q.id, ans: ansMap[q.id] || '', ok: ansMap[q.id] === q.o[q.a] }));
      const correct = res.filter((r) => r.ok).length, pct = EL.pct(correct, res.length);
      const att = { pct, correct, total: res.length, at: Date.now(), items: res };
      st.reading.attempts.push(att); st.reading.last = att; st.reading.run = null;
      EL.pushScore('S1 Reading', pct); if (pct >= R.pass * 100 && wc(st.reading.personal) >= (R.personal.minWords || 10)) EL.complete('reading'); EL.save(); showOnly = 'all'; location.hash = EL.SP + '/reading/results'; EL.render();
    }
    /* writing */
    else if (d.wsubmit) {
      const w = st.writing, ta = document.getElementById('writeIn'); w.text = ta.value; w.tries++;
      const a = analyse(w.text); w.lastIssues = a.issues;
      if (a.ok) { w.result = { score: Math.min(100, 70 + a.used.length * 5), sent: a.sents.length, words: a.words, phrases: a.used.length }; EL.complete('writing'); EL.pushScore('S1 Writing', w.result.score); EL.save(); location.hash = EL.SP + '/writing/feedback'; EL.render(); }
      else { EL.save(); document.getElementById('wIssues').innerHTML = `<div class="callout bad"><b>${t('wIssues')}</b><ul>${a.issues.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>`; document.getElementById('wIssues').scrollIntoView({ block: 'center', behavior: 'smooth' }); }
    }
    /* speaking */
    else if (d.rec) {
      const q = EL.route()[3];
      if (d.rec === 'start') {
        try {
          RS.q = q; RS.err = false; RS.mode = 'rec'; EL.stopAudio();
          await EL.rec.start((s) => { const el = document.getElementById('rtime'); if (el) el.textContent = EL.fmt(s); const bar = document.getElementById('rbar'); if (bar) bar.style.width = Math.min(100, (s / need()) * 100) + '%'; const stp = document.querySelector('[data-rec="stop"]'); if (stp && stp.disabled && s >= need()) { stp.disabled = false; const msg = document.getElementById('rmsg'); if (msg) msg.textContent = t('spMinOk'); } });
          EL.render(); tickBar();
        } catch (err) { RS.mode = 'idle'; RS.err = true; EL.render(); }
      } else if (d.rec === 'stop') {
        const r = await EL.rec.stop(); RS.mode = 'review'; RS.dur = r ? r.dur : 0;
        if (r) EL.putBlob('sp-draft', r.blob, r.dur); EL.render();
      } else if (d.rec === 'keep') {
        const dr = EL.blobs.get('sp-draft'); EL.putBlob('sp-' + q, dr.blob, RS.dur); st.speaking.answers[q] = { dur: RS.dur, at: Date.now() }; RS.mode = 'idle'; EL.save();
        const nxt = window.SPEAKING.qs.findIndex((x) => x.id === q); EL.toast(t('saved')); EL.render();
      }
    }
    else if (d.spsubmit) { if (window.SPEAKING.qs.every((q) => st.speaking.answers[q.id])) { st.speaking.submitted = true; EL.complete('speaking'); location.hash = EL.SP + '/speaking/feedback'; EL.render(); } }
    /* shadowing */
    else if (d.sh) {
      const line = EL.route()[3];
      if (d.sh === 'start') {
        try { SH.mode = 'rec'; SH.err = false; EL.stopAudio(); await EL.rec.start((s) => { const el = document.getElementById('rtime'); if (el) el.textContent = EL.fmt(s); }); EL.render(); }
        catch (err) { SH.mode = 'idle'; SH.err = true; EL.render(); }
      } else {
        const r = await EL.rec.stop(); SH.mode = 'idle';
        if (r && r.dur >= 1) { const n = (st.shadowing.takes[line] || 0) + 1; st.shadowing.takes[line] = n; EL.putBlob(`sh-${line}-${n}`, r.blob, r.dur); SH.pick = { line, k: n }; EL.save(); }
        EL.render();
      }
    }
    else if (d.takepick) { SH.pick = { line: EL.route()[3], k: +d.takepick }; EL.render(); }
    /* the model first, then the child's own take: the model is one line of the recording when the
       recording is there, and the device voice when it is not */
    else if (d.both) {
      const lineId = (EL.route() || [])[3];
      const hit = EL.dlgLine(lineId), dg = hit && hit.dg, l = hit && hit.line;
      const ps = document.querySelectorAll('.cmp .player');
      const yp = ps.length ? ps[ps.length - 1] : null;
      const playMine = () => { if (yp && yp._audio) { try { yp._audio.currentTime = 0; const pr = yp._audio.play(); if (pr && pr.catch) pr.catch(() => {}); } catch (e) {} } };
      if (dg && dg.audio && l && l.start != null && !EL.dlgBroken) {
        EL.dlgPlay(l.start, dg, l.end, () => EL.say(l.text, null, playMine, { who: EL.whoIndex(l.who, (dg.lines || [])) }));
        const a = EL._dlgA, t0 = Date.now();
        const watch = setInterval(() => { if (!a || a.paused || Date.now() - t0 > 15000) { clearInterval(watch); playMine(); } }, 250);
        return;
      }
      if (l) { EL.say(l.text, null, playMine, { who: EL.whoIndex(l.who, (dg && dg.lines) || []) }); return; }
      playMine();
    }
    else if (d.shfinish) { if (window.SHADOW.lines.every((l) => (st.shadowing.takes[l.id] || 0) >= window.SHADOW.minTakes)) { EL.complete('shadowing'); location.hash = EL.SP + ''; EL.render(); } }
    /* the child taps Try again on a part that has not reached the sheet */
    else if (d.act === 'queue-retry') { API.retryAll(); EL.toast(t('savingNow')); EL.render(); return; }
    /* story */
    else if (d.act === 'story-watched') { const s2 = st.story; s2.watched = s2.watched || []; if (s2.watched.indexOf(d.p) < 0) { s2.watched.push(d.p); EL.save(); EL.render(); } }
    /* the story's own way past a video that will not play: it opened the part without watching it,
       and the mark stays with the part so the teacher sees it */
    else if (d.act === 'story-cantplay') { const s2 = st.story; s2.watched = s2.watched || []; s2.unlock = s2.unlock || []; if (s2.watched.indexOf(d.p) < 0) s2.watched.push(d.p); if (s2.unlock.indexOf(d.p) < 0) s2.unlock.push(d.p); EL.save(); EL.render(); }
    else if (d.act === 'dlg-play') {
      const D = window.LISTEN, dg = D && D.dlg, lines = (dg && dg.lines) || [];
      /* the recorded file plays whole when it is there; the device voice is the fallback, not a second choice */
      let n = 0;
      const nextLine = () => { if (n >= lines.length) return; const l = lines[n++]; EL.say(l.text, null, nextLine, { who: EL.whoIndex(l.who, lines) }); };
      if (dg && dg.audio) { EL.dlgPlay(0, dg, null, nextLine); return; }
      nextLine();
    }
    /* the example sentence on the Before you listen screen: its own slice of the same recording,
       so the student hears that one sentence without starting the whole conversation */
    else if (d.act === 'dlg-say') {
      const D = window.LISTEN, dg = D && D.dlg;
      const pt = ((D && D.points) || []).find((x) => x.id === d.p);
      if (!pt) return;
      const line = (dg && (dg.lines || []).find((l) => l.id === pt.line)) || {};
      const say = () => EL.say(pt.phrase || line.text, null, null, { who: EL.whoIndex(line.who, (dg && dg.lines) || []) });
      if (dg && dg.audio && pt.say && pt.say.start != null) { EL.dlgPlay(pt.say.start, dg, pt.say.end, say); return; }
      say();
    }
    /* one line of the recording: seek to its own start, stop at its own end */
    else if (d.act === 'dlg-line') {
      const hit = EL.dlgLine(d.p);
      if (!hit) return;
      const l = hit.line, dg = hit.dg, first = (dg.lines || [])[0] || {};
      const speak = () => EL.say(l.text, null, null, { who: EL.whoIndex(l.who, (dg && dg.lines) || []) });
      if (dg.audio && l.start != null) { EL.dlgPlay(l.start, dg, l.end, speak); return; }
      speak();
    }
    else if (d.act === 'story-answer') {
      const s2 = st.story; s2.ans = s2.ans || {}; const key = d.sp + ':' + d.sq;
      if (s2.ans[key] == null) {
        s2.ans[key] = +d.i;
        const S2 = window.STORY, P = S2 && (S2.parts || []).find((x) => x.id === d.sp), Q = P && (P.qs || []).find((q) => q.id === d.sq);
        EL.sfx(Q && +d.i === Q.a ? 'correct' : 'wrong'); EL.save(); keep(EL.render);
      }
    }
    else if (d.act === 'story-finish') {
      const S2 = window.STORY, s2 = st.story;
      /* only the parts this session shows count: the rest belong to other sessions and cannot be watched from here */
      const vis = S2 && S2.parts ? S2.parts.filter((x) => !x.session || x.session === EL.SKEY) : [];
      const seenAll = vis.length && vis.every((x) => (s2.watched || []).indexOf(x.id) >= 0);
      const ansAll = vis.length && vis.every((x) => (x.qs || []).every((q) => (s2.ans || {})[x.id + ':' + q.id] != null));
      if (seenAll && ansAll) { EL.complete('story'); location.hash = EL.SP + ''; EL.render(); }
    }
  });
  const tickBar = () => {};
  /* the bank stage in the URL owns the run: grammar and vocabulary each keep their own, and a tap
     or a typed answer must land in the one the student is looking at */
  const bankRun = () => { const p = EL.route() || []; const id = (p[2] === 'vocab' || p[2] === 'grammar') ? p[2] : null; return id ? STG()[id].run : null; };
  function saveFill() { const el = document.getElementById('fillIn'); const run = bankRun(); if (el && run) { run.ans[run.ids[run.idx]] = el.value; EL.save(); } }
  document.addEventListener('input', (e) => {
    if (e.target.id === 'fillIn') { saveFill(); const run = bankRun();
      if (run) { const left = run.ids.filter((id) => { const v = run.ans[id]; return v == null || String(v).trim() === ''; });
        const sb = document.querySelector('[data-qsubmit]'); if (sb && !left.length) { sb.removeAttribute('data-act'); sb.removeAttribute('data-msg'); } } }
    if (e.target.getAttribute && e.target.getAttribute('data-gmin')) { const lec = STG().lecture; lec.game = lec.game || {}; const p = e.target.getAttribute('data-gmin').split(':'); lec.game[p[0]] = lec.game[p[0]] || {}; lec.game[p[0]][+p[1]] = e.target.value; EL.save(); }
    if (e.target.getAttribute && e.target.getAttribute('data-wb-in')) { const lec = STG().lecture; lec.workbook = lec.workbook || {}; const p = e.target.getAttribute('data-wb-in').split(':'); lec.workbook[p[0]] = lec.workbook[p[0]] || { ans: {}, checked: false, show: false }; lec.workbook[p[0]].ans[p[1]] = e.target.value; lec.workbook[p[0]].checked = false; lec.workbook[p[0]].show = false; EL.save(); }
    if (e.target.id === 'personalIn') { STG().reading.personal = e.target.value; EL.save(); const n = wc(e.target.value); document.getElementById('pw').textContent = n; document.getElementById('rsubmit').disabled = n < (window.READING.personal.minWords || 10); }
    if (e.target.id === 'writeIn') { const W = window.WRITING; const wst = STG().writing; wst.text = e.target.value;
      /* the previous correction belongs to the previous text: the moment the student edits, it goes */
      if (wst.lastIssues && wst.lastIssues.length) { wst.lastIssues = []; const box = document.getElementById('wIssues'); if (box) box.innerHTML = ''; } const a = analyse(e.target.value); const c1 = document.getElementById('wc1'); if (c1) c1.textContent = a.sents.length; const c2 = document.getElementById('wc2'); if (c2) c2.textContent = a.words; const c3 = document.getElementById('wc3'); if (c3) c3.textContent = a.used.length; EL.save(); }
  });
  document.addEventListener('change', async (e) => {
    const inp = e.target.closest('input[type=file][data-up]');
    if (!inp || !inp.files || !inp.files[0]) return;
    const raw = inp.dataset.up, minSec = +inp.dataset.min, msg = document.getElementById(inp.id + 'Msg');
    const kind = raw.slice(0, 2), key = raw.slice(3);
    const r = await EL.uploadAudio(inp.files[0]);
    /* if this browser cannot read the file's length, the server reads it where the bytes land */
    if (!r.dur && window.SHELL && SHELL.probeSeconds) { r.dur = await SHELL.probeSeconds(inp.files[0]); }
    const secs = Math.round(r.dur);
    const needS = (kind === 'sp' ? need() : minSec);
    if (!r.dur) { msg.textContent = t('upUnreadable'); msg.className = 'upmsg no'; return; }
    if (r.dur + 0.6 < needS) { msg.textContent = t('upTooShort', { s: secs, n: Math.round(needS) }); msg.className = 'upmsg no'; return; }
    const st = STG();
    if (kind === 'sp') { EL.putBlob('sp-' + key, r.blob, r.dur); st.speaking.answers[key] = { dur: r.dur, at: Date.now(), uploaded: true }; }
    else { const n = (st.shadowing.takes[key] || 0) + 1; st.shadowing.takes[key] = n; EL.putBlob(`sh-${key}-${n}`, r.blob, r.dur); SH.pick = { line: key, k: n }; }
    EL.save(); EL.toast(t('upOk', { s: secs })); EL.render();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'fillIn') { e.preventDefault(); const btn = document.querySelector('[data-qnav="1"], [data-qsubmit]'); btn && btn.click(); } });
  EL.binders.push((root, p) => {
    if (EL.rec.active() && !(p[2] === 'speaking' || p[2] === 'shadowing')) EL.rec.stop();
    if (p[2] === 'speaking' && !/^s\d$/.test(p[3] || '') ) { RS.mode = 'idle'; }
    if (p[2] !== 'shadowing') SH.mode = 'idle';
  });
})();
