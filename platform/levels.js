/* English Land platform: the sixteen levels, and which sessions have material behind them.

   One table, no guessing. A session is only openable when a content file exists for it. Everything
   else is locked and says why in plain words: "Your teacher has not opened this yet", "The material
   for this session is not on the platform yet", or "Opens after Session 1".

   state: built   = a content file exists and a student can work in it
          deck    = the deck exists (in Drive) but the session has not been built on the platform yet
          none    = no material on hand
*/
(function () {
  const L = (window.LEVELS = {});
  L.perLevel = 7;
  L.bands = [
    { band: 'A1', levels: [1, 2, 3, 4] },
    { band: 'A2', levels: [5, 6, 7, 8] },
    { band: 'B1', levels: [9, 10, 11, 12] },
    { band: 'B2', levels: [13, 14, 15, 16] }
  ];
  L.course = (n) => 'Level' + n;
  L.levelOf = (course) => { const m = /(\d+)/.exec(String(course || '')); return m ? +m[1] : 1; };
  L.bandOf = (n) => { const b = L.bands.find((x) => x.levels.indexOf(+n) >= 0); return b ? b.band : 'A1'; };

  /* the sessions that exist on the platform, keyed "level-session" */
  const S = {
    '2-1': { state: 'built', key: 'l2s1', title: { en: 'Free time: going out', ar: 'وقت الفراغ: الخروج' } },
    '2-2': { state: 'built', key: 'l2s2', title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' } },
    '2-3': { state: 'built', key: 'l2s3', title: { en: 'After class: what people usually do', ar: 'بعد الحصة: ماذا يفعل الناس عادة' } },
    '2-4': { state: 'built', key: 'l2s4', title: { en: 'Neighborhoods: nice places', ar: 'الأحياء: أماكن جميلة' } },
    '2-5': { state: 'built', key: 'l2s5', title: { en: 'Time and events: me too, me neither', ar: 'الوقت والمناسبات: أنا أيضاً' } },
    '2-6': { state: 'built', key: 'l2s6', title: { en: 'Away for the weekend: what are you doing?', ar: 'بعيداً في نهاية الأسبوع: ماذا تفعل الآن؟' } },
    '2-7': { state: 'built', key: 'l2s7', title: { en: 'Shopping: what do you have to wear?', ar: 'التسوق: ماذا يجب أن تلبس؟' } },
    '6-1': { state: 'deck', title: { en: 'Level 6, Session 1', ar: 'المستوى 6، الجلسة 1' } },
    '6-3': { state: 'deck', title: { en: 'Level 6, Session 3', ar: 'المستوى 6، الجلسة 3' } }
  };
  L.session = (level, n) => S[level + '-' + n] || { state: 'none' };
  L.key = (level, n) => { const s = L.session(level, n); return s.key || (level + '-' + n); };

  /* the session a student of this course should be working in right now:
     the first one that is built, otherwise nothing */
  L.firstBuilt = (level) => {
    for (let i = 1; i <= L.perLevel; i++) if (L.session(level, i).state === 'built') return i;
    return 0;
  };

  /* the whole path, for the map screen: one row per level, seven session chips each */
  L.path = (studentLevel, doneBySession) => {
    const rows = [];
    L.bands.forEach((b) => b.levels.forEach((n) => {
      const sessions = [];
      for (let i = 1; i <= L.perLevel; i++) {
        const s = L.session(n, i);
        let state = 'locked';
        if (s.state === 'built') state = (doneBySession && doneBySession[n + '-' + i]) ? 'done' : (n === studentLevel ? 'open' : 'locked');
        else if (s.state === 'deck') state = 'nomaterial';
        sessions.push({ n: i, state: state, title: s.title || null, material: s.state });
      }
      rows.push({ level: n, band: b.band, now: n === studentLevel, sessions: sessions });
    }));
    return rows;
  };
})();
