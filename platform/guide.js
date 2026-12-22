/* Built-in guidance: first-run strip per stage (never blocks), plus a help control on every screen. */
(function () {
  const EL = window.EL, { icon, esc } = EL;
  // Plain Arabic, one idea per step. ic = icon drawn next to the step.
  const G = {
    map: [
      { ic: 'fwd', ar: 'اضغط على الزر الذهبي لتكمل من حيث توقفت.', en: 'Tap the gold button to continue where you stopped.' },
      { ic: 'lock', ar: 'الأقفال تعني أن الأستاذ لم يفتح الدرس بعد.', en: 'A lock means your teacher has not opened it yet.' },
      { ic: 'chart', ar: 'اضغط "التقدم" لترى درجاتك.', en: 'Tap Progress to see your scores.' }
    ],
    session: [
      { ic: 'right', ar: 'اضغط على المرحلة المضيئة بالذهبي.', en: 'Tap the stage with the gold border.' },
      { ic: 'lock', ar: 'المرحلة المقفلة تُفتح بعد انتهاء التي قبلها.', en: 'A locked stage opens after the one before it.' }
    ],
    study: [
      { ic: 'right', ar: 'اقرأ البطاقة ثم اضغط "التالي" في الأسفل.', en: 'Read the card, then tap Next at the bottom.' },
      { ic: 'play', ar: 'اضغط زر التشغيل لسماع الصوت. يمكنك إعادته.', en: 'Tap play to hear the audio. You can repeat it.' },
      { ic: 'check', ar: 'أجب عن أسئلة الاستماع لتفتح الزر.', en: 'Answer the listening questions to unlock the button.' }
    ],
    practice: [
      { ic: 'check', ar: 'اختر إجابة واحدة أو اكتبها في الخانة.', en: 'Choose one answer, or type it in the box.' },
      { ic: 'right', ar: 'اضغط "التالي". يمكنك الرجوع وتغيير إجابتك.', en: 'Tap Next. You can go back and change an answer.' },
      { ic: 'list', ar: 'بعد الإرسال سترى الإجابة الصحيحة والسبب.', en: 'After you submit you see the right answer and why.' }
    ],
    reading: [
      { ic: 'read', ar: 'اقرأ النص مرة واحدة ببطء.', en: 'Read the text once, slowly.' },
      { ic: 'right', ar: 'ثم أجب عن الأسئلة واحداً واحداً.', en: 'Then answer the questions one by one.' },
      { ic: 'pen', ar: 'السؤال الأخير عنك أنت. اكتب بحرية.', en: 'The last question is about you. Write freely.' }
    ],
    writing: [
      { ic: 'pen', ar: 'اكتب في الصندوق. العدادات تحت الصندوق تساعدك.', en: 'Write in the box. The counters below help you.' },
      { ic: 'check', ar: 'عندما تنتهي اضغط "تحقق وأرسل".', en: 'When you finish, tap Check and submit.' }
    ],
    speaking: [
      { ic: 'mic', ar: 'اضغط الزر الأحمر وتكلم. اسمح بالميكروفون عند السؤال.', en: 'Tap the red button and talk. Allow the microphone when asked.' },
      { ic: 'pause', ar: 'اضغط "إيقاف" عند الانتهاء، ثم استمع لنفسك.', en: 'Tap Stop when done, then listen to yourself.' },
      { ic: 'check', ar: 'اضغط "احتفظ" إذا كانت الإجابة دقيقة أو أكثر.', en: 'Tap Keep if your answer is a minute or more.' }
    ],
    shadowing: [
      { ic: 'play', ar: 'اضغط تشغيل واسمع الجملة.', en: 'Tap play and hear the line.' },
      { ic: 'mic', ar: 'اضغط الزر الأحمر وقل الجملة بنفس الإيقاع.', en: 'Tap the red button and say it with the same rhythm.' },
      { ic: 'retry', ar: 'استمع لصوتك بجانب النموذج وأعد المحاولة.', en: 'Hear your voice beside the model and try again.' }
    ],
    prep: [
      { ic: 'right', ar: 'اضغط كل كلمة لترى معناها.', en: 'Tap each word to see its meaning.' },
      { ic: 'check', ar: 'أجب عن الاختبار القصير ثم اقرأ الحوار.', en: 'Answer the quick check, then read the dialogue.' },
      { ic: 'video', ar: 'في النهاية شاهد الفيديو القصير.', en: 'At the end, watch the short video.' }
    ]
  };
  const key = () => { const p = EL.route(); if (p[0] === 'session' && p[2] && G[p[2]]) return p[2]; if (p[0] === 'session') return 'session'; return 'map'; };
  /* the preparation guide lists the steps that session actually has: a session with no video in
     its preparation has no video step, and the guide must not promise one */
  const guideSteps = (k) => (k === 'prep' && !(window.PREP && window.PREP.videoQs && window.PREP.videoQs.length)) ? G.prep.slice(0, 2) : G[k];
  const steps = (k) => `<ol class="g-steps">${guideSteps(k).map((s, i) => `<li><span class="g-n">${i + 1}</span><span class="g-i">${icon(s.ic, 'flip')}</span><span class="g-t"><b dir="rtl" lang="ar">${esc(s.ar)}</b>${EL.S.lang === 'en' ? `<small dir="ltr" lang="en">${esc(s.en)}</small>` : ''}</span></li>`).join('')}</ol>`;
  EL.binders.push((root, p) => {
    const k = key();
    EL.S.coached = EL.S.coached || {};
    if (p[0] === 'session' && p[2] && G[p[2]] && !EL.S.coached[k] && !(p[2] === 'study' && p[3] && +p[3] > 0)) {
      const main = root.querySelector('main'); if (!main) return;
      /* On a phone the guide used to take the top third of the screen before a student could see the
         page. It is the same panel, folded to its title line on a narrow screen and open on a wide one,
         so the steps are one tap away instead of in the way. */
      const narrow = (window.innerWidth || 0) < 560;
      main.insertAdjacentHTML('afterbegin', `<details class="coach" aria-label="guide"${narrow ? '' : ' open'}><summary class="coach-h">${icon('help')}<b dir="rtl" lang="ar">كيف تعمل هذه الصفحة</b><span class="coach-x" data-coach="${k}" role="button" tabindex="0">فهمت</span></summary>${steps(k)}</details>`);
    }
  });
  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-coach]');
    if (c) { EL.S.coached = EL.S.coached || {}; EL.S.coached[c.dataset.coach] = true; EL.save(); c.closest('.coach').remove(); return; }
    const h = e.target.closest('[data-act="help"]');
    if (h) {
      const k = key(); let d = document.getElementById('helpSheet'); if (d) d.remove();
      d = document.createElement('dialog'); d.id = 'helpSheet'; d.className = 'sheet';
      d.innerHTML = `<div class="sheet-in"><div class="sheet-h"><h2 class="h3" dir="rtl" lang="ar">كيف أستخدم هذه الصفحة؟</h2><button class="icon-btn" type="button" data-hclose aria-label="close">${icon('x')}</button></div>${steps(k)}<button class="btn primary block" type="button" data-hclose dir="rtl">فهمت</button></div>`;
      document.body.appendChild(d); d.showModal();
      d.addEventListener('click', (ev) => { if (ev.target === d || ev.target.closest('[data-hclose]')) d.close(); });
    }
  });
})();
