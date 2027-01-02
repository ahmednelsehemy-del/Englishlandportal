/* English Land platform: three tracks, each with its own path, and which sessions have material behind them.

   The track comes from the course code in the sheet, never from a guess:
     FU / Phonics      -> kids   (children: more play, more interaction, a slower pace)
     EB / SC           -> prep   (preparatory and secondary)
     Level (anything else) -> adult (older students, mostly online)

   A student only ever sees the path of their own track. A kids student is never shown adult levels
   and an adult is never shown kids ones.

   One table, no guessing. A session is only openable when a content file exists for it. Everything
   else is locked and says why in plain words.

   state: built   = a content file exists and a student can work in it
          deck    = the deck exists (in Drive) but the session has not been built on the platform yet
          none    = no material on hand
*/
(function () {
  const L = (window.LEVELS = {});
  L.perLevel = 7;

  /* ---------- the three tracks ---------- */
  L.tracks = ['kids', 'prep', 'adult'];
  L.trackOf = (course) => {
    const c = String(course || '').trim().toLowerCase();
    if (/^(fu|phonics)/.test(c)) return 'kids';
    if (/^(eb|sc)/.test(c)) return 'prep';
    return 'adult';
  };
  L.trackName = {
    kids: { en: 'Kids', ar: 'الأطفال' },
    prep: { en: 'Preparatory and secondary', ar: 'إعدادي وثانوي' },
    adult: { en: 'Older students', ar: 'الكبار' }
  };

  /* the levels each track shows. The adult bands are the sixteen we already built. The kids track is
     the eight A1 children's levels, FU1 to FU8. The prep track shows the levels that actually have
     material on the platform (EB1, EB2, EB3 so far), so a prep student sees the whole track they are
     on and not one row on its own. */
  /* the prep levels, in order, that have at least one built session. The material itself is shared
     with the older-student levels: EB2 is the same seven sessions as Level 2. */
  L.prepLevels = () => {
    const out = [];
    Object.keys(S).forEach((k) => {
      const m = /^prep:(\d+)-(\d+)$/.exec(k);
      if (m && S[k] && S[k].state === 'built' && out.indexOf(+m[1]) < 0) out.push(+m[1]);
    });
    return out.sort((a, b) => a - b);
  };
  L.bandsFor = (track) => {
    if (track === 'kids') return [{ band: 'A1', levels: [1, 2, 3, 4, 5, 6, 7, 8], prefix: 'FU' }];
    if (track === 'prep') return [{ band: 'A1', levels: L.prepLevels() }];
    return [
      { band: 'A1', levels: [1, 2, 3, 4] },
      { band: 'A2', levels: [5, 6, 7, 8] },
      { band: 'B1', levels: [9, 10, 11, 12] },
      { band: 'B2', levels: [13, 14, 15, 16] }
    ];
  };
  L.bands = L.bandsFor('adult'); /* the welcome screen still shows the adult ladder */
  L.nameOf = (track, n, own) => {
    if (track === 'kids') return 'FU' + n;
    if (track === 'prep') {
      /* the student's own course name wins only when it really names this level (EB2, SC2): a test
         account whose sheet course is Level2 still has to see EB2 on the EB2 row. */
      const m = /^(eb|sc)\s*(\d+)$/i.exec(String(own || ''));
      return m && +m[2] === +n ? String(own) : 'EB' + n;
    }
    return 'Level ' + n;
  };
  L.course = (n) => 'Level' + n;
  L.levelOf = (course) => { const m = /(\d+)/.exec(String(course || '')); return m ? +m[1] : 1; };
  L.bandOf = (n, track) => {
    const b = L.bandsFor(track || 'adult').find((x) => x.levels.indexOf(+n) >= 0);
    return b ? b.band : 'A1';
  };

  /* the sessions that exist on the platform, keyed "track:level-session" */
  const S = {
    /* EB1 and the older-student Level 1 are one material, as he asked: both keys point at the same file */
    'prep:1-1': { state: 'built', key: 'eb1s1', title: { en: 'The course and you', ar: 'الكورس وأنت' } },
    'adult:1-1': { state: 'built', key: 'eb1s1', title: { en: 'The course and you', ar: 'الكورس وأنت' } },
    'prep:1-2': { state: 'built', key: 'eb1s2', title: { en: 'Greetings and classroom language', ar: 'التحيات ولغة الفصل' } },
    'adult:1-2': { state: 'built', key: 'eb1s2', title: { en: 'Greetings and classroom language', ar: 'التحيات ولغة الفصل' } },
    'prep:1-3': { state: 'built', key: 'eb1s3', title: { en: 'Names: first, middle and last', ar: 'الأسماء: الأول والأوسط والعائلة' } },
    'adult:1-3': { state: 'built', key: 'eb1s3', title: { en: 'Names: first, middle and last', ar: 'الأسماء: الأول والأوسط والعائلة' } },
    'prep:1-4': { state: 'built', key: 'eb1s4', title: { en: 'Personal information', ar: 'بياناتك الشخصية' } },
    'adult:1-4': { state: 'built', key: 'eb1s4', title: { en: 'Personal information', ar: 'بياناتك الشخصية' } },
    'prep:1-5': { state: 'built', key: 'eb1s5', title: { en: 'Where you are, and what is in your bag', ar: 'أنت فين، وإيه اللي في شنطتك' } },
    'adult:1-5': { state: 'built', key: 'eb1s5', title: { en: 'Where you are, and what is in your bag', ar: 'أنت فين، وإيه اللي في شنطتك' } },
    'prep:1-6': { state: 'built', key: 'eb1s6', title: { en: 'Your favorite celebrity and your family', ar: 'مشهورك المفضل وعيلتك' } },
    'adult:1-6': { state: 'built', key: 'eb1s6', title: { en: 'Your favorite celebrity and your family', ar: 'مشهورك المفضل وعيلتك' } },
    'adult:2-1': { state: 'built', key: 'l2s1', title: { en: 'Free time: going out', ar: 'وقت الفراغ: الخروج' } },
    'adult:2-2': { state: 'built', key: 'l2s2', title: { en: 'TV shows and frequency adverbs', ar: 'برامج التلفاز وظروف التكرار' } },
    'adult:2-3': { state: 'built', key: 'l2s3', title: { en: 'After class: what people usually do', ar: 'بعد الحصة: ماذا يفعل الناس عادة' } },
    'adult:2-4': { state: 'built', key: 'l2s4', title: { en: 'Neighborhoods: nice places', ar: 'الأحياء: أماكن جميلة' } },
    'adult:2-5': { state: 'built', key: 'l2s5', title: { en: 'Time and events: me too, me neither', ar: 'الوقت والمناسبات: أنا أيضاً' } },
    'adult:2-6': { state: 'built', key: 'l2s6', title: { en: 'Away for the weekend: what are you doing?', ar: 'بعيداً في نهاية الأسبوع: ماذا تفعل الآن؟' } },
    'adult:2-7': { state: 'built', key: 'l2s7', title: { en: 'Shopping: what do you have to wear?', ar: 'التسوق: ماذا يجب أن تلبس؟' } },
    'adult:3-1': { state: 'built', key: 'l3s1', title: { en: 'A wide world: sightseeing in the rain', ar: 'عالم واسع: نتفرج في المطر' } },
    'adult:3-2': { state: 'built', key: 'l3s2', title: { en: 'A wide world: countries and international dishes', ar: 'عالم واسع: البلاد والأكل العالمي' } },
    'adult:3-3': { state: 'built', key: 'l3s3', title: { en: 'What language is it from?', ar: 'الكلمة دي جاية من أنهي لغة؟' } },
    'adult:3-4': { state: 'built', key: 'l3s4', title: { en: 'Last night: the simple past', ar: 'امبارح بالليل: الماضي البسيط' } },
    'adult:3-5': { state: 'built', key: 'l3s5', title: { en: 'A busy week: news, good and bad', ar: 'أسبوع مشغول: أخبار حلوة ووحشة' } },
    'adult:3-6': { state: 'built', key: 'l3s6', title: { en: 'My first: looking back', ar: 'أول مرة: ننظر لورا' } },
    'adult:3-7': { state: 'built', key: 'l3s7', title: { en: 'Vacations: where did you go?', ar: 'الأجازات: رحت فين؟' } },
    'adult:4-1': { state: 'built', key: 'l4s1', title: { en: 'Making friends: getting to know you', ar: 'نتعرف على بعض' } },
    'adult:4-2': { state: 'built', key: 'l4s2', title: { en: 'Starting a conversation', ar: 'إزاي تبدأ كلام' } },
    'adult:4-3': { state: 'built', key: 'l4s3', title: { en: 'Compliments, and saying no nicely', ar: 'المجاملة، والرفض بلطف' } },
    'adult:4-4': { state: 'built', key: 'l4s4', title: { en: 'Jobs, and the job interview', ar: 'الوظايف ومقابلة الشغل' } },
    'adult:4-5': { state: 'built', key: 'l4s5', title: { en: 'Healthy living, and unhealthy habits', ar: 'حياة صحية، وعادات مش صحية' } },
    'adult:4-6': { state: 'built', key: 'l4s6', title: { en: 'Really? How come? Keeping a conversation going', ar: 'بجد؟ إزاي كده؟ إزاي تخلي الكلام ماشي' } },
    'adult:4-7': { state: 'built', key: 'l4s7', title: { en: 'Birthdays: what are you going to do?', ar: 'أعياد الميلاد: هتعمل إيه؟' } },
    'adult:5-7': { state: 'built', key: 'l5s7', title: { en: 'Revision, and the clothes we wear', ar: 'مراجعة، والهدوم اللي بنلبسها' } },
    'adult:5-6': { state: 'built', key: 'l5s6', title: { en: 'Going away', ar: 'السفر والرحيل' } },
    'adult:5-5': { state: 'built', key: 'l5s5', title: { en: 'Checking what you heard', ar: 'التأكد من اللي سمعته' } },
    'adult:5-4': { state: 'built', key: 'l5s4', title: { en: 'Around town, and finding your way', ar: 'حوالين المدينة، وتعرف طريقك' } },
    'adult:5-3': { state: 'built', key: 'l5s3', title: { en: 'The first day of school, and correcting yourself', ar: 'أول يوم مدرسة، وتصحّح نفسك' } },
    'adult:5-2': { state: 'built', key: 'l5s2', title: { en: 'Childhood: where you were born, where you grew up', ar: 'الطفولة: اتولدت فين، وكبرت فين' } },
    'adult:5-1': { state: 'built', key: 'l5s1', title: { en: 'Orientation, and getting to know each other', ar: 'أهلاً بيك، ونتعرف على بعض' } },
    'adult:7-2': { state: 'built', key: 'l7s2', title: { en: 'Always doing something', ar: 'دايمًا بيعمل حاجة' } },
    'adult:7-1': { state: 'built', key: 'l7s1', title: { en: 'Who do you admire?', ar: 'مين اللي بتعجب بيه؟' } },
    'adult:8-1': { state: 'built', key: 'l8s1', title: { en: 'Life in 2050: what will the future look like?', ar: 'الحياة في 2050: المستقبل هيبقى شكله إيه؟' } },
    'adult:8-2': { state: 'built', key: 'l8s2', title: { en: 'The job interview: is it a one-way street?', ar: 'مقابلة العمل: طريق في اتجاه واحد؟' } },
    'adult:8-3': { state: 'built', key: 'l8s3', title: { en: 'Smart money: spending, saving, and the choices in between', ar: 'الفلوس الذكية: الصرف والتوفير والاختيارات بينهم' } },
    'adult:8-5': { state: 'built', key: 'l8s5', title: { en: 'Food and culture: the stories behind our meals', ar: 'الأكل والثقافة: حكايات ورا أكلنا' } },
    'adult:8-4': { state: 'built', key: 'l8s4', title: { en: 'Health and fitness: building habits that last', ar: 'الصحة واللياقة: عادات بتكمل' } },
    'adult:8-7': { state: 'built', key: 'l8s7', title: { en: 'Friendship and relationships', ar: 'الصداقة والعلاقات' } },
    /* EB2 has its own material, not Level 2's: its first session is built from the EB2 Session1 deck. */
    'prep:2-1': { state: 'built', key: 'eb2s1', title: { en: 'Welcome: you, your class and your numbers', ar: 'أهلاً بيك: أنت وفصلك والأرقام' } },
    'prep:2-2': { state: 'built', key: 'eb2s2', title: { en: 'Numbers, days and the time', ar: 'الأرقام والأيام والوقت' } },
    'prep:2-3': { state: 'built', key: 'eb2s3', title: { en: 'Hours, days, numbers and new friends', ar: 'الساعات والأيام والأرقام وأصدقاء جداد' } },
    'prep:2-4': { state: 'built', key: 'eb2s4', title: { en: 'School subjects and the school week', ar: 'مواد المدرسة وأسبوع مدرسة' } },
    'prep:2-5': { state: 'built', key: 'eb2s5', title: { en: 'A world of learning', ar: 'عالم من التعلّم' } },
    'prep:2-6': { state: 'built', key: 'eb2s6', title: { en: 'Basic adjectives and be with he, she and it', ar: 'الصفات الأساسية و be مع he و she و it' } },
    'prep:2-7': { state: 'built', key: 'eb2s7', title: { en: 'Cresskill School: there are, how many and the school day', ar: 'مدرسة كريسكيل: there are و how many ويوم المدرسة' } },
    'prep:5-6': { state: 'built', key: 'eb5s6', title: { en: 'Wh-questions and clothes', ar: 'أسئلة wh والهدوم' } },
    'prep:5-7': { state: 'built', key: 'eb5s7', title: { en: 'My style: object pronouns, clothes and appearance', ar: 'ستايلي: ضمائر المفعول والهدوم والشكل' } },
    'prep:5-5': { state: 'built', key: 'eb5s5', title: { en: 'My style: describing people', ar: 'ستايلي: وصف الناس' } },
    'prep:5-4': { state: 'built', key: 'eb5s4', title: { en: 'Borough Market, and what you eat', ar: 'سوق بورو، وبتاكل إيه' } },
    'prep:5-3': { state: 'built', key: 'eb5s3', title: { en: 'Do you like cheese?', ar: 'بتحب الجبنة؟' } },
    'prep:5-2': { state: 'built', key: 'eb5s2', title: { en: 'How often? Food and drink', ar: 'كل قد إيه؟ الأكل والشرب' } },
    'prep:5-1': { state: 'built', key: 'eb5s1', title: { en: 'Be good! Habits', ar: 'خليك شاطر! العادات' } },
    'prep:4-7': { state: 'built', key: 'eb4s7', title: { en: 'Chores: a survey of chores', ar: 'شغل البيت: استطلاع' } },
    'prep:4-6': { state: 'built', key: 'eb4s6', title: { en: 'Your day: daily routines', ar: 'يومك: الروتين اليومي' } },
    'prep:4-5': { state: 'built', key: 'eb4s5', title: { en: 'Action verbs, and telling people what to do', ar: 'أفعال الحركة والأوامر' } },
    'prep:4-4': { state: 'built', key: 'eb4s4', title: { en: 'Favorite things: possessions', ar: 'حاجاتي المفضلة' } },
    'prep:4-3': { state: 'built', key: 'eb4s3', title: { en: 'Superhumans, and what people can do', ar: 'سوبرهيومان، والناس بتعرف تعمل إيه' } },
    'prep:4-2': { state: 'built', key: 'eb4s2', title: { en: 'Like, abilities and can', ar: 'like والقدرات و can' } },
    'prep:4-1': { state: 'built', key: 'eb4s1', title: { en: 'This is fun! Interests and abilities', ar: 'ده ممتع! الاهتمامات والقدرات' } },
    'prep:3-1': { state: 'built', key: 'eb3s1', title: { en: 'Nationalities and celebrities', ar: 'الجنسيات والمشاهير' } },
    'prep:3-2': { state: 'built', key: 'eb3s2', title: { en: 'The Olympic Games and be', ar: 'الألعاب الأولمبية وفعل be' } },
    'prep:3-3': { state: 'built', key: 'eb3s3', title: { en: 'Family and possessives: who is who?', ar: 'العيلة والملكية: مين ده؟' } },
    'prep:3-4': { state: 'built', key: 'eb3s4', title: { en: 'Review A and writing a family description', ar: 'مراجعة A وكتابة وصف عيلة' } },
    'prep:3-5': { state: 'built', key: 'eb3s5', title: { en: 'My hangouts: places in the city', ar: 'أماكني المفضلة: أماكن في المدينة' } },
    'prep:3-6': { state: 'built', key: 'eb3s6', title: { en: 'My bedroom: there is and there are', ar: 'أوضتي: there is و there are' } },
    'prep:3-7': { state: 'built', key: 'eb3s7', title: { en: 'Review and consolidation: my dream hangout', ar: 'مراجعة وتثبيت: مكاني المفضل المتخيل' } },
    'adult:6-1': { state: 'built', key: 'l6s1', title: { en: 'Anecdotes in the past', ar: 'حكايات في الماضي' } },
    'adult:6-2': { state: 'built', key: 'l6s2', title: { en: 'A pan on fire', ar: 'حلة على النار' } },
    'adult:6-3': { state: 'built', key: 'l6s3', title: { en: 'How we keep in touch', ar: 'بنفضل على تواصل إزاي' } },
    'adult:6-4': { state: 'built', key: 'l6s4', title: { en: 'On the phone', ar: 'على التليفون' } },
    'adult:6-5': { state: 'built', key: 'l6s5', title: { en: 'Which one is she?', ar: 'مين هي؟' } },
    'adult:6-6': { state: 'built', key: 'l6s6', title: { en: 'The new neighbour', ar: 'الجار الجديد' } },
    'adult:6-7': { state: 'built', key: 'l6s7', title: { en: 'Next year', ar: 'السنة الجاية' } },
    /* the kids track: FU4 is the fourth children's level. Its first three sessions are staged but not
       built: their listening and shadowing have no audio yet, so they are not offered to a student. */
    'kids:4-1': { state: 'built', key: 'fu4s1', title: { en: 'Welcome back! Meet my family', ar: 'أهلاً بعودتك! تعرّف على عائلتي' } },
    'kids:4-2': { state: 'built', key: 'fu4s2', title: { en: 'Hello! How old are you?', ar: 'أهلاً! كم عمرك؟' } },
    'kids:4-3': { state: 'built', key: 'fu4s3', title: { en: 'Our new things', ar: 'أشياءنا الجديدة' } },
    'kids:4-4': { state: 'built', key: 'fu4s4', title: { en: "They're happy now!", ar: 'هم سعداء الآن!' } },
    'kids:4-5': { state: 'built', key: 'fu4s5', title: { en: 'If you are tired', ar: 'لو أنت تعبان' } },
    'kids:4-6': { state: 'built', key: 'fu4s6', title: { en: 'I can ride a bike!', ar: 'أستطيع ركوب الدراجة!' } },
    'kids:4-7': { state: 'built', key: 'fu4s7', title: { en: 'Toys and where they are', ar: 'الألعاب وأين هي' } }
  };
  L.session = (level, n, track) => S[(track || 'adult') + ':' + level + '-' + n] || { state: 'none' };
  L.key = (level, n, track) => { const s = L.session(level, n, track); return s.key || ((track || 'adult') + '-' + level + '-' + n); };

  /* the session a student of this course should be working in right now:
     the first one that is built, otherwise nothing */
  L.firstBuilt = (level, track) => {
    for (let i = 1; i <= L.perLevel; i++) if (L.session(level, i, track).state === 'built') return i;
    return 0;
  };

  /* the path of one track: rows of level + session chips */
  L.path = (studentLevel, doneBySession, track, ownName) => {
    const t = track || 'adult';
    const rows = [];
    let bands = L.bandsFor(t);
    /* a prep student's own level is drawn even when it has no material yet, so nobody is left
       without their own row, and every other prep level joins it as soon as it has material. */
    if (t === 'prep') {
      const lv = L.prepLevels().slice();
      if (studentLevel && lv.indexOf(+studentLevel) < 0) lv.push(+studentLevel);
      bands = [{ band: 'A1', levels: lv.sort((a, b) => a - b) }];
    }
    const add = (n, band) => {
      const sessions = [];
      for (let i = 1; i <= L.perLevel; i++) {
        const s = L.session(n, i, t);
        let state = 'locked';
        if (s.state === 'built') state = (doneBySession && doneBySession[n + '-' + i]) ? 'done' : (n === studentLevel ? 'open' : 'locked');
        else if (s.state === 'deck') state = 'nomaterial';
        else if (s.state === 'none') state = 'none';
        sessions.push({ n: i, state: state, title: s.title || null, material: s.state });
      }
      rows.push({ level: n, name: L.nameOf(t, n, n === studentLevel ? ownName : null), band: band, now: n === studentLevel, sessions: sessions });
    };
    if (bands.length) bands.forEach((b) => b.levels.forEach((n) => add(n, b.band)));
    /* a track whose level list is not settled still shows the student their own level */
    else add(studentLevel, 'A1');
    return rows;
  };
})();
