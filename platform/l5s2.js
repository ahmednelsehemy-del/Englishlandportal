/* Level 5 Session 2 - Childhood, and where you grew up.
   The deck is "Session1.pptx" in the Level 5 folder, which carries Session 2 on
   its title slide: childhood, was born, grew up, kindergarten, the school
   subjects, bilingual and multilingual, the past simple and did you, book pages
   44 and 45. The deck's own pages are the objectives, the "what can you see"
   lead-in, bilingual and multilingual, the listening from Seattle and Hong Kong,
   the Notice box, the sentence completion on page 45, the did-you
   pronunciation, the school-subject discussion, the interview on languages, and
   the determiners page.
   The listening (103.78 s, the same class as Session 1 one week later), the six
   slow clips and the preparation video for Session 3 (44.78 s, six cards) are in
   this folder and every window is measured from the recording. The script they
   came from is audio-scripts/l5s2.txt, which is final. Line l14 is written with
   the contractions the voice uses: "she's bilingual", "she's teaching me".
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'l5s2';
window.SESSION_N = 2;

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];

const T = (en, ar) => ({ en: en, ar: ar });
const MC = (id, ctx, q, o, a, whyEn, whyAr, w) => ({ id: id, kind: 'mc', ctx: ctx, q: q, o: o, a: a, why: whyEn, ar: whyAr, w: w });
const Q = (id, q, o, a, whyEn, whyAr) => ({ id: id, q: q, o: o, a: a, why: T(whyEn, whyAr) });

window.STUDY = [
  {
    id: 'objectives', type: 'class', src: 'deck objectives page',
    title: T('What this session does', 'الجلسة دي بتعمل إيه'),
    lead: T('The deck\'s own objectives, in its own order.',
           'أهداف الديك نفسها، بنفس ترتيبها.'),
    ask: [
      'Talk about growing up and your family background using the past simple.',
      'Use the simple past, was, were and was born, with time expressions.',
      'Learn the right pronunciation of "did you".',
      'Speak about your favourite classes at school.',
      'Learn and use determiners: some, some of, most, all.',
      'Speak about different school subjects.'
    ],
    tell: [
      T('Everything in this session is about the past: where you were born, where you grew up, and what school was like. The new grammar is the past of be, and the new words are the words for those years.',
        'كل حاجة في الجلسة دي عن الماضي: اتولدت فين، وكبرت فين، والمدرسة كانت إزاي. القواعد الجديدة هي ماضي فعل be، والكلمات الجديدة هي كلمات السنين دي.'),
      T('The last objective, determiners, is the deck\'s own page at the end: some people, some of the students, most of the class, all of them.',
        'آخر هدف، الـ determiners، هو صفحة الديك في الآخر: some people و some of the students و most of the class و all of them.')
    ]
  },
  {
    id: 'whatcanyousee', type: 'class', src: 'deck lead-in, book p.44',
    title: T('What can you see?', 'بتشوف إيه؟'),
    lead: T('The deck\'s picture page for page 44: a family photograph on a wall, and three people talking about it.',
           'صفحة الصورة في الديك لصفحة ٤٤: صورة عيلة على الحيطة، وتلاتة بيتكلموا عنها.'),
    ask: [
      'How many people are in the photograph?',
      'How old do you think the photograph is?',
      'Who do you think the small child is?',
      'What is the room in the photograph?'
    ],
    tell: [
      T('Answer with the past, because the photograph is old: there were four people in it; the child was about three; it was a kitchen.',
        'جاوب بالماضي، لأن الصورة قديمة: there were four people in it؛ والطفل كان عنده حوالي تلاتة؛ وكان مطبخ.'),
      T('This is the pattern of the whole session: was and were for the past, and was born for the first day of somebody\'s life.',
        'ده شكل الجلسة كلها: was و were للماضي، و was born لأول يوم في حياة حد.')
    ]
  },
  {
    id: 'bilingual', type: 'class', src: 'deck vocabulary page',
    title: T('Bilingual and multilingual', 'bilingual و multilingual'),
    lead: T('The deck\'s own definition page, then the listening that follows it.',
           'صفحة التعريف في الديك، وبعدها الاستماع اللي بييجي عليها.'),
    ask: [
      'Bilingual: a person who speaks one language, two languages, or more?',
      'Multilingual: a person who speaks one language, two languages, or more?',
      'Who in your family speaks two languages?',
      'What is the second language in your family, and who uses it most?'
    ],
    tell: [
      T('Bilingual is two languages. Multilingual is three or more. The deck asks the class these two questions before the listening, and the listening answers them with a real family.',
        'bilingual لغتين. multilingual تلاتة أو أكتر. الديك بيسأل الفصل السؤالين دول قبل الاستماع، والاستماع بيجاوب عليهم بعيلة حقيقية.'),
      T('The rest of the session\'s words come from the same page: childhood, grow up, kindergarten, subject, argue.',
        'باقي كلمات الجلسة من نفس الصفحة: childhood و grow up و kindergarten و subject و argue.')
    ]
  },
  {
    id: 'notice', type: 'grammar', src: 'deck Notice box, book p.44',
    title: T('Was, were, and was born', 'was و were و was born'),
    lead: T('The deck\'s Notice box. Read the three columns, then use them in the practice under this card.',
           'صندوق Notice في الديك. اقرا التلاتة أعمدة، وبعدين استخدمهم في التمرين اللي تحت الكارت.'),
    rows: [
      { q: 'Be in the past', a: 'I was born in Tanta. She was a nurse. They were at school. We were friends.' },
      { q: 'Was born never changes', a: 'I was born, she was born, they were born. Never borned.' },
      { q: 'Did you, and the base verb', a: 'Where did you grow up? Did you like school? The verb after did is the base form.' }
    ],
    rules: [
      T('Was goes with I, he, she and it; were goes with you, we and they. That is the whole of be in the past.',
        'was بتيجي مع I و he و she و it؛ و were مع you و we و they. ده كل ماضي be.'),
      T('Was born is fixed: it is never borned and never did born. For a question, Was she born in Tanta?',
        'was born ثابتة: مفيش borned ومفيش did born. وللسؤال: Was she born in Tanta?'),
      T('A question about the past with an action verb takes did plus the base verb: Where did you grow up? Did you go to kindergarten?',
        'السؤال عن الماضي بفعل حركة بياخد did والفعل الأساسي: Where did you grow up? Did you go to kindergarten?')
    ]
  }
  ,
  {
    id: 'sentences', type: 'class', src: 'deck page 45, complete the sentences',
    title: T('Complete the sentences', 'كمّل الجمل'),
    lead: T('The deck\'s sentence-completion page. Every gap is one of three things: was or were, was born, or did plus a base verb.',
           'صفحة إكمال الجمل في الديك. كل فراغ واحد من تلاتة: was أو were، أو was born، أو did والفعل الأساسي.'),
    ask: [
      'I ___ in Tanta, in the hospital near the river.',
      'My parents ___ born in the same town.',
      'Where ___ you grow up?',
      '___ you like your primary school?',
      'We ___ in a small flat when I was a child.',
      'My sister ___ to kindergarten, but I did not.'
    ],
    tell: [
      T('The first two are be: was with I, were with parents. The third and fourth take did. The fifth is was with we? No: we takes were. The sixth is went, the past of go.',
        'أول اتنين be: was مع I، و were مع parents. التالت والرابع بياخدوا did. الخامس we بتاخد were، مش was. والسادس went، ماضي go.'),
      T('Say each completed sentence aloud, and say which one gave you trouble and why.',
        'قول كل جملة كاملة بصوت عالي، وقول أنهي واحدة عملتلك مشكلة وليه.')
    ]
  },
  {
    id: 'didyou', type: 'class', src: 'deck pronunciation page',
    title: T('The pronunciation of "did you"', 'نطق did you'),
    lead: T('The deck\'s pronunciation page: in speech, did you runs together into a single sound.',
           'صفحة النطق في الديك: في الكلام، did you بتندمج في صوت واحد.'),
    ask: [
      'Did you like school?',
      'Did you go to kindergarten?',
      'Where did you grow up?',
      'Did you have a favourite teacher?'
    ],
    tell: [
      T('In fast speech "did you" sounds like "didja": Didja like school? The listener hears one word, but the writing never changes.',
        'في الكلام السريع did you بتتسمع زي didja: Didja like school? السامع بيسمع كلمة واحدة، بس الكتابة عمرها ما بتتغير.'),
      T('Listen to the recording in the listening stage and find one place where the teacher says it fast.',
        'اسمع التسجيل في مرحلة الاستماع ولاقي مكان واحد المدرسة قالته فيه بسرعة.')
    ]
  },
  {
    id: 'subjects', type: 'class', src: 'deck school subjects page',
    title: T('School subjects, and the questions about them', 'مواد المدرسة، والأسئلة عنها'),
    lead: T('The deck\'s discussion page: what you studied, who taught you, and what you were good at.',
           'صفحة المناقشة في الديك: درست إيه، ومين درسك، وكنت شاطر في إيه.'),
    ask: [
      'What were your favourite subjects at school?',
      'Who was your favourite teacher? Why?',
      'What subjects were you good at?',
      'Did you prefer primary school, middle school, or high school? Why?'
    ],
    tell: [
      T('The subjects in the book: maths, science, Arabic, English, history, geography, art, PE. Answer with the past: my favourite subject was science, and I was good at maths.',
        'المواد في الكتاب: maths و science و Arabic و English و history و geography و art و PE. جاوب بالماضي: my favourite subject was science, and I was good at maths.'),
      T('Every answer in this card takes was or were, never is or are.',
        'كل إجابة في الكارت ده بتاخد was أو were، مش is أو are.')
    ]
  },
  {
    id: 'determiners', type: 'grammar', src: 'deck determiners page',
    title: T('Some, some of, most, all', 'some و some of و most و all'),
    lead: T('The deck\'s last grammar page, with its three examples.',
           'آخر صفحة قواعد في الديك، بتلات أمثلة.'),
    rows: [
      { q: 'General, no of', a: 'Some people like English. Most children like games.' },
      { q: 'Specific, with of', a: 'Some of the students in my school like English. Most of the class was born here.' },
      { q: 'All', a: 'All the students passed. All of them were born in Egypt.' }
    ],
    rules: [
      T('Without of, the word is general: some people, most children, all students.',
        'من غير of، الكلمة عامة: some people و most children و all students.'),
      T('With of, the group is specific and named: some of the students, most of the class, all of them.',
        'مع of، المجموعة محددة ومذكورة: some of the students و most of the class و all of them.'),
      T('The verb after most of and all of follows the noun: most of the class was, most of the students were.',
        'الفعل بعد most of و all of بيتبع الاسم: most of the class was، و most of the students were.')
    ]
  }
];

window.PRACTICE = {
  pass: 0.7, draw: 15,
  gIntro: T('The past of be, was born, and did', 'ماضي be، و was born، و did'),
  gBody: T('Was goes with I, he, she and it; were goes with you, we and they. Was born never changes. A past question with an action verb takes did and the base verb: Where did you grow up? Did you like school?',
           'was مع I و he و she و it؛ و were مع you و we و they. و was born عمرها ما بتتغير. والسؤال في الماضي بفعل حركة بياخد did والفعل الأساسي: Where did you grow up? Did you like school?'),
  vIntro: T('The words for childhood and school', 'كلمات الطفولة والمدرسة'),
  vBody: T('The unit\'s own words: the years when you were a child, the first school, the subjects, and the languages people speak.',
          'كلمات الوحدة: السنين اللي كنت فيها طفل، وأول مدرسة، والمواد، واللغات اللي الناس بتتكلمها.'),
  bank: [
    MC('g1','Where were you born?','Where ___ you born?',['were','was','did','are'],0,
       'You takes were in the past.','you بتاخد were في الماضي.',['','Was goes with I, he, she and it.','Did needs a base verb after it, and born is not one here.','Are is the present, and the question is about the past.']),
    MC('g2','She was born in Tanta','She ___ born in Tanta.',['was','were','is','did'],0,
       'She takes was.','she بتاخد was.',['','Were goes with you, we and they.','Is is the present.','Did born is not English.']),
    MC('g3','They were born in the same year','They ___ born in the same year.',['were','was','are','did'],0,
       'They takes were.','they بتاخد were.',['','Was goes with I, he, she and it.','Are is the present.','Did born is not English.']),
    MC('g4','Where did you grow up?','Where ___ you grow up?',['did','do','was','were'],0,
       'Grow up is an action verb, so the past question takes did and the base verb.','grow up فعل حركة، فالسؤال في الماضي بياخد did والفعل الأساسي.',['','Do is the present.','Was needs a noun or an adjective after it.','Were needs a noun or an adjective after it.']),
    MC('g5','Did you go to kindergarten?','___ you go to kindergarten?',['Did','Do','Were','Was'],0,
       'Go is an action verb, so the past question takes did.','go فعل حركة، فالسؤال في الماضي بياخد did.',['','Do is the present.','Were would need a noun or an adjective, not go.','Was would need a noun or an adjective, not go.']),
    MC('g6','I did not like school','I ___ like school when I was small.',['didn\'t','don\'t','wasn\'t','not'],0,
       'Like is an action verb, so the past negative takes didn\'t and the base verb.','like فعل حركة، فالنفي في الماضي بياخد didn\'t والفعل الأساسي.',['','Don\'t is the present.','Wasn\'t would need a noun or an adjective after it.','Not alone cannot make the negative without did.']),
    MC('g7','He went to primary school','He ___ to primary school in our street.',['went','goes','go','gone'],0,
       'The past of go is went.','ماضي go هو went.',['','Goes is the present.','Go is the base form, and the sentence is about the past.','Gone needs have before it.']),
    MC('g8','We argued about homework','My brother and I ___ about homework every evening.',['argued','argue','arguing','was argue'],0,
       'The past of argue is argued.','ماضي argue هو argued.',['','Argue is the present.','Arguing needs be before it.','Was argue mixes be with a base verb.']),
    MC('g9','A short answer with be','"Was she good at history?" "No, she ___ ."',['wasn\'t','didn\'t','isn\'t','not'],0,
       'The question used was, so the short answer uses wasn\'t.','السؤال استخدم was، فالإجابة القصيرة بتستخدم wasn\'t.',['','Didn\'t answers a question that used did.','Isn\'t answers a question in the present.','Not alone is not a sentence.']),
    MC('g10','A short answer with did','"Did you like the teachers?" "Yes, I ___ ."',['did','was','liked','do'],0,
       'The question used did, so the short answer uses did.','السؤال استخدم did، فالإجابة القصيرة بتستخدم did.',['','Was answers a question that used was.','Liked repeats the main verb; the short answer repeats did.','Do is the present.']),
    MC('g11','My childhood was that street','My childhood ___ that street.',['was','were','is','did'],0,
       'Childhood is singular, so it takes was.','childhood مفرد، فبياخد was.',['','Were goes with plural subjects.','Is is the present, and a childhood is in the past.','Did needs a base verb after it.']),
    MC('g12','There were four people','There ___ four people in the photograph.',['were','was','are','did'],0,
       'Four people is plural, so it takes were.','أربع ناس جمع، فبياخد were.',['','Was goes with a singular noun.','Are is the present.','Did needs a base verb after it.'])
    ,
    MC('v1','born','"Where were you ___?" "In Tanta, in the hospital near the river."',['born','birth','birthday','grow'],0,
       'Be born is the phrase for coming into the world in a place.','be born هي التعبير عن إنك اتولدت في مكان.',['','Birth is a noun: the birth of a child.','A birthday is the day you were born, celebrated each year.','Grow is about becoming bigger, not about the first day.']),
    MC('v2','grow up','She ___ in a small town and moved to Cairo at eighteen.',['grew up','grew','growed up','was grown up'],0,
       'Grow up in the past is grew up.','grow up في الماضي بتبقى grew up.',['','Grew alone is about size or plants.','Growed is not a word.','Was grown up means adult, not the years before.']),
    MC('v3','childhood','He talks about his ___ a lot: the street, the games, the neighbours.',['childhood','children','childish','childless'],0,
       'Childhood is the time when you were a child.','childhood هي وقت ما كنت طفل.',['','Children are the people.','Childish describes behaviour that suits a child.','Childless means having no children.']),
    MC('v4','kindergarten','My first day at ___ , I cried at the door.',['kindergarten','university','high school','primary school'],0,
       'Kindergarten is the first school, before primary school.','kindergarten أول مدرسة، قبل الابتدائي.',['','University comes last, not first.','High school comes after primary school.','Primary school comes after kindergarten.']),
    MC('v5','subject','Science was my favourite ___ , and history was the hardest.',['subject','object','lesson','homework'],0,
       'A subject is one of the things you study at school.','subject مادة دراسية من اللي بتدرسها.',['','An object is a thing, or the object of a verb.','A lesson is one class, not the whole subject.','Homework is the work you do at home.']),
    MC('v6','bilingual','Her children are ___ : Arabic at home, English at school.',['bilingual','multilingual','kindergarten','childhood'],0,
       'Two languages is bilingual.','لغتين bilingual.',['','Multilingual is three or more.','Kindergarten is a school.','Childhood is a time of life.']),
    MC('v7','multilingual','The guide at the museum speaks Arabic, English and French: he is ___ .',['multilingual','bilingual','kindergarten','childhood'],0,
       'Three or more languages is multilingual.','تلاتة أو أكتر multilingual.',['','Bilingual is exactly two.','Kindergarten is a school.','Childhood is a time of life.']),
    MC('v8','argue','My brother and I ___ about the television every evening when we were small.',['argued','argue','arguing','was argue'],0,
       'The past of argue is argued, and the sentence is about the past.','ماضي argue هو argued، والجملة عن الماضي.',['','Argue is the present.','Arguing needs be before it.','Was argue mixes be with a base verb.']),
    MC('v9','primary school','I went straight to ___ when I was six, and my sister went to kindergarten.',['primary school','high school','university','kindergarten'],0,
       'Primary school is the first school after kindergarten.','primary school أول مدرسة بعد الحضانة.',['','High school comes later.','University comes last.','Kindergarten comes before primary school.']),
    MC('v10','high school','He finished ___ at eighteen and started work in his father\'s shop.',['high school','primary school','kindergarten','childhood'],0,
       'High school is the school you finish as a teenager.','high school المدرسة اللي بتخلصها وانت مراهق.',['','Primary school is for young children.','Kindergarten is for very young children.','Childhood is a time of life, not a school.']),
    MC('v11','favourite','Which was your ___ subject at school? — Science, I think.',['favourite','famous','funny','free'],0,
       'Favourite means the one you liked most.','favourite معناها اللي حبيته أكتر.',['','Famous means known by many people.','Funny means it makes you laugh.','Free means it costs nothing.']),
    MC('v12','trip','We went on a school ___ to Alexandria, and we stayed two nights.',['trip','travel','journey','way'],0,
       'A trip is a short visit somewhere and back.','trip رحلة قصيرة وترجع.',['','Travel is the activity in general.','A journey is the travelling itself, usually one way.','A way is a route or a method.'])
  ]
};
window.LISTEN = {
  title: T('Where you were born, and where you grew up', 'اتولدت فين، وكبرت فين'),
  lead: T('The same class as last week, one week later: Hoda and the same three students in the same room, talking about where they were born, where they grew up, and what school was like.',
          'نفس الفصل بتاع الأسبوع اللي فات، بعد أسبوع: هدى ونفس التلاتة في نفس الأوضة، بيتكلموا عن اتولدوا فين، وكبروا فين، والمدرسة كانت إزاي.'),
  src: T('recorded for this session, 103.78 seconds; the script and the measured windows are in audio-scripts/l5s2.txt',
         'متسجلة للجلسة دي، ١٠٣٫٧٨ ثانية؛ السكربت والتوقيتات المقيسة في audio-scripts/l5s2.txt'),
  people: {
    Teacher: T('Hoda, the teacher, running the evening', 'هدى، المدرسة، بتدير الليلة'),
    Omar: T('Omar, born in Kafr El Zayyat, grew up in the same street', 'عمر، اتولد في كفر الزيات، وكبر في نفس الشارع'),
    Nadia: T('Nadia, born in Tanta, moved here at twelve', 'نادية، اتولدت في طنطا، وانتقلت هنا وعندها اتناشر'),
    Youssef: T('Youssef, born at home in a village near here', 'يوسف، اتولد في البيت في قرية قريبة')
  },
  points: [
    { id: 'p1', head: T('Before you listen', 'قبل ما تسمع'),
      body: T('Four people, one classroom, the same class as last week. Before you hear it, say the three sentences you would use about yourself: where you were born, where you grew up, and which subject you liked at school.',
              'أربعة ناس، فصل واحد، نفس فصل الأسبوع اللي فات. قبل ما تسمع، قول التلات جمل اللي هتستخدمهم عن نفسك: اتولدت فين، وكبرت فين، وأنهي مادة حبيتها في المدرسة.'),
      phrase: 'omar, where were you born?', line: 'l01', say: { start: 2, end: 9.14 } },
    { id: 'p2', head: T('While you listen', 'وانت بتسمع'),
      body: T('Three people answer the same three questions. Write one word for each: the town, the place they grew up, and the subject.',
              'تلاتة بيجاوبوا نفس التلات أسئلة. اكتب كلمة واحدة لكل واحد: البلد، والمكان اللي كبر فيه، والمادة.'),
      phrase: 'my childhood was that street', line: 'l04', say: { start: 20.41, end: 29.95 } },
    { id: 'p3', head: T('After you listen', 'بعد ما تسمع'),
      body: T('Two of the three liked school and one did not. Say who said what, and then say the same three sentences about yourself, aloud.',
              'اتنين من التلاتة حبوا المدرسة وواحد لأ. قول مين قال إيه، وبعدين قول نفس التلات جمل عن نفسك بصوت عالي.'),
      phrase: 'i did not like it at all', line: 'l17', say: { start: 88.4, end: 94.97 } }
  ],
  dlg: {
    audio: 'l5s2-listen.mp3',
    lines: [
      { id: 'l01', who: 'Teacher', start: 2, end: 9.14, text: 'Last week we said who we are. Tonight: where you come from. Omar, where were you born?', ar: 'الأسبوع اللي فات قلنا إحنا مين. الليلة: انت جاي منين. عمر، اتولدت فين؟' },
      { id: 'l02', who: 'Omar', start: 9.64, end: 17.8, text: 'I was born in Kafr El Zayyat, in the small hospital near the market. My mother says I was born on a Friday.', ar: 'اتولدت في كفر الزيات، في المستشفى الصغير اللي جنب السوق. أمي بتقول إني اتولدت يوم جمعة.' },
      { id: 'l03', who: 'Teacher', start: 18.3, end: 19.91, text: 'And where did you grow up?', ar: 'وكبرت فين؟' },
      { id: 'l04', who: 'Omar', start: 20.41, end: 29.95, text: 'In the same street, near my father\'s shop. My childhood was that street: football, bicycles, and my grandmother\'s door.', ar: 'في نفس الشارع، جنب محل أبوي. طفولتي كانت الشارع ده: كورة، وعجل، وباب ستنا.' },
      { id: 'l05', who: 'Teacher', start: 30.45, end: 32.07, text: 'Did you go to kindergarten?', ar: 'رحت حضانة؟' },
      { id: 'l06', who: 'Omar', start: 32.57, end: 38.34, text: 'No. I went straight to primary school. My sister went to a kindergarten on the ground floor of our building.', ar: 'لأ. رحت على طول الابتدائي. أختي راحت حضانة في الدور الأرضي بتاع عمارتنا.' },
      { id: 'l07', who: 'Teacher', start: 38.84, end: 40.41, text: 'Nadia, what about you?', ar: 'نادية، وانت؟' },
      { id: 'l08', who: 'Nadia', start: 41.41, end: 49.44, text: 'I was born in Tanta, and I grew up there until I was twelve. Then my family moved here, and I finished school in this town.', ar: 'اتولدت في طنطا، وكبرت هناك لحد ما بقى عندي اتناشر. بعدين عيلتي انتقلت هنا، وخلصت المدرسة في البلد دي.' },
      { id: 'l09', who: 'Teacher', start: 49.94, end: 52.34, text: 'Which subject did you like at school?', ar: 'كنت بتحب أنهي مادة في المدرسة؟' },
      { id: 'l10', who: 'Nadia', start: 52.84, end: 59.23, text: 'Science. I was not good at history, and my brother and I argued about homework every evening.', ar: 'العلوم. مكنتش شاطرة في التاريخ، وأنا وأخويا كنا نتخانق على الواجب كل ليلة.' },
      { id: 'l11', who: 'Teacher', start: 59.73, end: 60.57, text: 'Youssef?', ar: 'يوسف؟' },
      { id: 'l12', who: 'Youssef', start: 61.57, end: 67.98, text: 'I grew up in a village about twenty minutes from here. I was born at home, not in a hospital, and my grandmother was there.', ar: 'كبرت في قرية على بعد حوالي عشرين دقيقة من هنا. اتولدت في البيت، مش في مستشفى، وستنا كانت موجودة.' },
      { id: 'l13', who: 'Teacher', start: 68.48, end: 72.09, text: 'And who in your family speaks two languages?', ar: 'ومين في عيلتك بيتكلم لغتين؟' },
      { id: 'l14', who: 'Youssef', start: 72.59, end: 79.64, text: 'My cousin. She\'s bilingual: Arabic at home, and English because she works with tourists. She\'s teaching me the difficult words.', ar: 'بنت خالتي. هي بتتكلم لغتين: عربي في البيت، وإنجليزي لأنها بتشتغل مع السواح. وهي بتعلمني الكلمات الصعبة.' },
      { id: 'l15', who: 'Teacher', start: 80.64, end: 83.58, text: 'One last question: did you like school?', ar: 'آخر سؤال: حبيتوا المدرسة؟' },
      { id: 'l16', who: 'Nadia', start: 84.08, end: 87.9, text: 'I did. I liked the teachers more than the subjects.', ar: 'أيوه. حبيت المدرسين أكتر من المواد.' },
      { id: 'l17', who: 'Omar', start: 88.4, end: 94.97, text: 'I did not like it at all. I liked the break, and I liked going home.', ar: 'أنا مكنتش بحبها خالص. كنت بحب الفسحة، وبحب إني أروح البيت.' },
      { id: 'l18', who: 'Teacher', start: 95.97, end: 101.78, text: 'Thank you. Next week: the things you say when you want to correct yourself.', ar: 'شكراً. الأسبوع الجاي: الحاجات اللي بتقولها لما تحب تصحح نفسك.' }
    ]
  },
  qs: [
    Q('q1','How many people speak, and where are they?',['Four, in the same classroom as last week','Three, in a café','Two, in an office','Five, at a family lunch'],0,
      'Hoda, Omar, Nadia and Youssef all speak, in the same classroom.','هدى وعمر ونادية ويوسف كلهم بيتكلموا، في نفس الفصل.'),
    Q('q2','Where was Omar born, and where did he grow up?',['Born in Kafr El Zayyat, grew up in the same street','Born in Tanta, grew up in a village','Born at home, grew up in Cairo','Born in Cairo, grew up in Tanta'],0,
      'He was born in Kafr El Zayyat, and he grew up in the same street near his father\'s shop.','اتولد في كفر الزيات، وكبر في نفس الشارع جنب محل أبوه.'),
    Q('q3','Did Omar go to kindergarten?',['No, he went straight to primary school','Yes, in his building','Yes, but only for a year','The recording does not say'],0,
      'He says no: he went straight to primary school, and his sister went to a kindergarten in their building.','بيقول لأ: راح على طول الابتدائي، وأخته راحت حضانة في عمارتهم.'),
    Q('q4','Where was Nadia born, and when did her family move?',['Born in Tanta, moved here when she was twelve','Born here, moved to Tanta at twelve','Born in a village, moved at twenty','Born in Tanta, never moved'],0,
      'She was born in Tanta and grew up there until she was twelve, then her family moved here.','اتولدت في طنطا وكبرت هناك لحد اتناشر سنة، وبعدين عيلتها انتقلت هنا.'),
    Q('q5','Which subject did Nadia like, and what did she argue about?',['Science, and homework with her brother','History, and homework with her sister','Science, and football with her cousin','History, and the television'],0,
      'She liked science, and she and her brother argued about homework every evening.','حبت العلوم، وهي وأخوها كانوا بيتخانقوا على الواجب كل ليلة.'),
    Q('q6','Who in Youssef\'s family speaks two languages, and why?',['His cousin, who works with tourists','His brother, who studies English','His grandmother, who lived abroad','His sister, who teaches Arabic'],0,
      'His cousin is bilingual: Arabic at home and English because she works with tourists.','بنت خالته بتتكلم لغتين: عربي في البيت وإنجليزي لأنها بتشتغل مع السواح.')
  ]
};

window.READING = {
  title: T('Reading: two childhoods in one street', 'القراءة: طفولتين في شارع واحد'),
  lead: T('A short passage about two neighbours who grew up in the same street, twenty years apart. Read it once, then answer.',
          'نص قصير عن جارين كبروا في نفس الشارع، بينهم عشرين سنة. اقراه مرة، وبعدين جاوب.'),
  src: T('written for this session, from the deck\'s own subject and childhood pages', 'مكتوب للجلسة دي، من صفحات المواد والطفولة في الديك'),
  passage: [
    'Adel and Hana grew up in the same street, twenty years apart, and they argue about which childhood was better. Adel was born in 1968, in the flat where he still lives. There was one school in the street and one football, and the football belonged to the neighbour, who was older and decided who played.',
    'Hana was born in 1988. By then the street had a kindergarten on the ground floor of number nine, two primary schools within walking distance, and a bus that went to the high school in the next town. She was good at science and hopeless at history, and she says the bus changed her life, because before the bus the high school was too far away.',
    'They agree about one thing: the subject they liked best was the one with the teacher who explained things twice. Adel says his was maths, because the teacher stayed after school. Hana says hers was science, for the same reason. Neither of them remembers a single lesson, and both of them remember the teacher.'
  ],
  pass: 0.7,
  personal: {
    q: T('Now write about yourself, in four sentences: where you were born, where you grew up, which subject you were good at, and one thing about your school that has changed since then.',
         'اكتب عن نفسك في أربع جمل: اتولدت فين، وكبرت فين، وكنت شاطر في أنهي مادة، وحاجة واحدة في مدرستك اتغيرت من ساعتها.'),
    help: [
      T('Start with: I was born in ... , and I grew up in ...', 'ابدأ بـ: I was born in ... , و I grew up in ...'),
      T('Use was or were for every sentence about the past, and did for one question.', 'استخدم was أو were في كل جملة عن الماضي، و did في سؤال واحد.')
    ]
  },
  qs: [
    Q('r1','Where was Adel born, and where does he live now?',['In the flat where he still lives','In Tanta, and he moved here later','In a village, and he lives in Cairo now','In the same street, in a different flat'],0,
      'The passage says he was born in 1968, in the flat where he still lives.','النص بيقول إنه اتولد سنة ١٩٦٨ في الشقة اللي لسه ساكن فيها.'),
    Q('r2','Why did the football belong to the neighbour?',['He was older and decided who played','He bought it with his own money','He was the best player','The school gave it to him'],0,
      'The football belonged to the neighbour, who was older and decided who played.','الكورة كانت بتاعة الجار، وكان أكبر وبيقرر مين يلعب.'),
    Q('r3','What did the street have by the time Hana was born?',['A kindergarten, two primary schools and a bus','One school and one football','A high school and a university','Nothing new'],0,
      'By 1988 the street had a kindergarten, two primary schools within walking distance, and a bus.','بحلول ١٩٨٨ الشارع كان فيه حضانة ومدرستين ابتدائي وأتوبيس.'),
    Q('r4','Why does Hana say the bus changed her life?',['Before it, the high school was too far away','She met her best friend on it','It took her to the market','She could sleep on it'],0,
      'She says the bus changed her life because before it the high school was too far away.','بتقول إن الأتوبيس غيّر حياتها لأن قبله المدرسة الثانوية كانت بعيدة.'),
    Q('r5','Which subjects did they each like, and why?',['Maths for Adel and science for Hana, both because of the teacher','Maths for both, because it was easy','History for both, because of the stories','Science for Adel and maths for Hana'],0,
      'Adel liked maths and Hana liked science, both because the teacher explained things twice and stayed after school.','عادل حب الرياضة وهنا حبت العلوم، والاتنين بسبب المدرس اللي كان بيشرح مرتين ويستنى بعد المدرسة.'),
    Q('r6','What do they agree about at the end?',['They remember the teacher, not the lessons','They remember every lesson','The street was better in 1968','The bus was a mistake'],0,
      'Neither remembers a single lesson, and both remember the teacher.','محدش فيهم فاكر درس، والاتنين فاكرين المدرس.')
  ]
};

window.WRITING = {
  title: T('Writing: my childhood, in six sentences', 'الكتابة: طفولتي في ست جمل'),
  lead: T('Write six sentences about your own childhood, using was, were, was born and did. Forty to seventy words.',
          'اكتب ست جمل عن طفولتك، مستخدم was و were و was born و did. من أربعين لسبعين كلمة.'),
  min: 40, max: 70,
  must: [
    'where you were born, with was born',
    'where you grew up, with grew up',
    'one sentence with was or were about your school',
    'one sentence with did, as a question you asked somebody'
  ],
  rubric: [
    'Six sentences that hold together as a short account of a childhood.',
    'Was and were used with the right subject every time.',
    'Was born, never borned and never did born.',
    'One question with did and a base verb.',
    'Two of the unit\'s words: childhood, kindergarten, subject, bilingual, argue.'
  ],
  model: 'I was born in Tanta, in the hospital near the river, and I grew up in a small flat with my family. My primary school was five minutes from our door, and my favourite subject was science. I was not good at history, and my brother and I argued about homework every evening. I asked my mother why we never went to kindergarten, and she said there was not one in our street.',
  checklist: [
    'Six sentences, and every one of them is true.',
    'Was or were in every sentence about the past.',
    'One question with did and a base verb.',
    'Two of the unit words used correctly.',
    'I read it aloud once before I sent it.'
  ]
};

window.SPEAKING = {
  title: T('Speaking: your school, and the people in it', 'التحدث: مدرستك، والناس فيها'),
  lead: T('One minute for each question, and answer in the past. The last question is the deck\'s own: describe a teacher without naming them.',
          'دقيقة لكل سؤال، وجاوب بالماضي. آخر سؤال هو سؤال الديك: اوصف مدرس من غير ما تقول اسمه.'),
  need: 60,
  prompts: [
    'Where were you born, and where did you grow up?',
    'What were your favourite subjects at school, and what were you good at?',
    'Who was your favourite teacher? Why?',
    'Did you prefer primary school, middle school, or high school? Why?',
    'Describe a teacher you remember without naming them, and let the class guess who it is.'
  ]
};

window.SHADOW = {
  audio: 'l5s2-listen.mp3',
  minTakes: 1,
  note: T('Six lines, one per clip, in the voice of the person who says it. Each window is that line\'s own measured window in the recording.',
         'ست جمل، واحدة لكل مقطع، بصوت صاحبها. كل نافذة هي نافذة الجملة المقاسة في التسجيل.'),
  lines: [
    { id: 's01', who: 'Omar', slow: 'l5s2-s01-slow.wav', text: 'I was born in Kafr El Zayyat, in the small hospital near the market. My mother says I was born on a Friday.', start: 9.64, end: 17.8, ref: 'l02' },
    { id: 's02', who: 'Omar', slow: 'l5s2-s02-slow.wav', text: 'In the same street, near my father\'s shop. My childhood was that street: football, bicycles, and my grandmother\'s door.', start: 20.41, end: 29.95, ref: 'l04' },
    { id: 's03', who: 'Nadia', slow: 'l5s2-s03-slow.wav', text: 'I was born in Tanta, and I grew up there until I was twelve. Then my family moved here, and I finished school in this town.', start: 41.41, end: 49.44, ref: 'l08' },
    { id: 's04', who: 'Nadia', slow: 'l5s2-s04-slow.wav', text: 'Science. I was not good at history, and my brother and I argued about homework every evening.', start: 52.84, end: 59.23, ref: 'l10' },
    { id: 's05', who: 'Youssef', slow: 'l5s2-s05-slow.wav', text: 'I grew up in a village about twenty minutes from here. I was born at home, not in a hospital, and my grandmother was there.', start: 61.57, end: 67.98, ref: 'l12' },
    { id: 's06', who: 'Youssef', slow: 'l5s2-s06-slow.wav', text: 'My cousin. She\'s bilingual: Arabic at home, and English because she works with tourists. She\'s teaching me the difficult words.', start: 72.59, end: 79.64, ref: 'l14' }
  ]
};

window.RETRIEVAL = {
  title: T('Spaced retrieval', 'الاسترجاع المتباعد'),
  intro: T('Language from the levels before this one, in sentences it has never been in. Answer from memory first: the reasons come after you answer.',
          'لغة من المستويات اللي قبل كده، في جمل عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد ما تجاوب.'),
  sourceLine: T('Levels 2, 3 and 4', 'المستويات ٢ و٣ و٤'),
  pools: {
    d1: { items: [
      Q('d1a','"She ___ to work by bus every day."',['goes','go','going','is go'],0,'She is third person, so the present simple verb takes -es.','she شخص تالت، فالفعل بياخد es.'),
      Q('d1b','"I ___ my homework before dinner, and my brother never does his."',['always do','do always','am always do','always doing'],0,'A frequency adverb goes before the main verb.','ظرف التكرار بيجي قبل الفعل الأساسي.'),
      Q('d1c','"We ___ visit my grandmother next Friday; my mother has the tickets."',['are going to','go to','going','will to'],0,'A plan already decided takes be going to.','الخطة اللي اتقررت بتاخد be going to.'),
      Q('d1d','"He can ___ very fast, but he can\'t swim."',['run','runs','running','to run'],0,'After can the verb stays in its base form.','بعد can الفعل بيفضل في شكله الأساسي.')
    ]},
    d3: { items: [
      Q('d3a','"Right now she ___ dinner, so she can\'t answer the phone."',['is cooking','cooks','cook','cooking'],0,'Right now needs the present continuous.','right now بتحتاج المضارع المستمر.'),
      Q('d3b','"How ___ do you go to the club?" "Twice a week."',['often','many','much','long'],0,'How often asks about frequency.','how often بتسأل عن التكرار.'),
      Q('d3c','"My brother is a good driver: he drives very ___."',['carefully','careful','carefulness','care'],0,'A verb is described by an adverb.','الفعل بيتوصف بظرف.'),
      Q('d3d','"There ___ some milk in the fridge, but there aren\'t any eggs."',['is','are','be','been'],0,'Milk is uncountable, so it takes there is.','milk غير معدود، فبياخد there is.')
    ]},
    d6: { items: [
      Q('d6a','"She is the ___ student in the class: she always finishes first."',['fastest','faster','fast','most fast'],0,'One person against the whole class takes the superlative.','شخص واحد مقابل الفصل كله بياخد التفضيل.'),
      Q('d6b','"I have lived in this street ___ 2019."',['since','for','from','during'],0,'Since goes with the point the time started.','since بتيجي مع نقطة بداية الوقت.'),
      Q('d6c','"If it ___ tomorrow, we will stay at home."',['rains','will rain','rained','is rain'],0,'After if, the present simple carries the future meaning.','بعد if المضارع البسيط بيحمل معنى المستقبل.'),
      Q('d6d','"He told me he ___ tired, and then he went home."',['was','is','were','be'],0,'After told, the past is reported in the past.','بعد told الماضي بيتبلغ بالماضي.')
    ]}
  },
  reading: {
    from: T('Level 4', 'المستوى ٤'),
    text: ['Samir and his sister Hoda grew up in the same flat and went to the same school, and they remember it differently. Samir says the school was strict and the teachers were hard. Hoda says he only remembers the teachers who shouted, and that most of them were kind. They agree that the science teacher was the best, because she explained everything twice.'],
    qs: [
      Q('rr1','Where did Samir and Hoda grow up?',['In the same flat','In different towns','In Cairo','With their grandmother'],0,'The text says they grew up in the same flat.','النص بيقول إنهم كبروا في نفس الشقة.'),
      Q('rr2','Why do they remember the school differently?',['He remembers the strict teachers, she remembers the kind ones','They went to different schools','She was younger than him','He left the school early'],0,'Samir remembers the strict teachers; Hoda says he only remembers the ones who shouted.','سمير فاكر المدرسين الصارمين؛ هدى بتقول إنه فاكر بس اللي كانوا بيزعقوا.'),
      Q('rr3','Who was the best teacher, and why?',['The science teacher, because she explained everything twice','The maths teacher, because he was strict','The history teacher, because she was kind','Nobody; they disagree'],0,'They agree that the science teacher was the best because she explained everything twice.','الاتنين متفقين إن مدرسة العلوم كانت الأحسن لأنها كانت تشرح كل حاجة مرتين.')
    ]
  }
};

window.PREP = {
  title: T('Before Session 3: correcting yourself, out loud', 'قبل الجلسة ٣: تصحّح نفسك في نص الكلام'),
  next: { level: 5, session: 3, title: T('Correcting things you say', 'تصحّح الحاجات اللي بتقولها') },
  pass: 0.7,
  marks: ['i mean', 'actually', 'no, wait', 'well'],
  readingTitle: T('The conversation: the wrong museum', 'المحادثة: المتحف الغلط'),
  errorNote: T('This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.',
              'ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني.'),
  vocab: [
    { en: 'I mean', ar: 'يعني', pct: 100, ex: 'We met at the museum, I mean, at the library.', def: 'Said when you correct a word you have just said.', src: 'session' },
    { en: 'actually', ar: 'في الحقيقة', pct: 100, ex: 'It was Tuesday. Actually, no, it was Monday.', def: 'Said when you take the sentence back to the truth.', src: 'session' },
    { en: 'no, wait', ar: 'لأ، استنى', pct: 100, ex: 'It was my brother. No, wait, it was my cousin.', def: 'Said while you are still thinking and correcting.', src: 'session' },
    { en: 'well', ar: 'طيب / يعني', pct: 100, ex: 'Well, I think it was about four o\'clock.', def: 'Gives you a moment before you answer.', src: 'session' },
    { en: 'correct', ar: 'يصحّح', pct: 100, ex: 'He corrected me twice in one sentence.', def: 'To show that something is wrong and give the right thing.', src: 'session' },
    { en: 'mistake', ar: 'غلطة', pct: 100, ex: 'I made a mistake with the name, and I said so.', def: 'Something you say or do that is wrong.', src: 'session' },
    { en: 'mean', ar: 'يقصد', pct: 100, ex: 'What do you mean by "late"?', def: 'To have a particular meaning in mind.', src: 'session' },
    { en: 'explain', ar: 'يشرح', pct: 100, ex: 'She explained the difference twice.', def: 'To make something clear by saying more about it.', src: 'session' }
  ],
  quiz: [
    { id: 'p1', q: '"We met at the museum, ___ , at the library."', o: ['I mean', 'I meaning', 'I meant it', 'mean'], a: 0, why: T('I mean introduces the word you are correcting.', 'I mean بتقدم الكلمة اللي بتصححها.') },
    { id: 'p2', q: '"It was Tuesday. ___ , no, it was Monday."', o: ['Actually', 'Actual', 'Acting', 'Act'], a: 0, why: T('Actually takes the sentence back to the truth.', 'actually بترجع الجملة للحقيقة.') },
    { id: 'p3', q: '"It was my brother. No, ___ , it was my cousin."', o: ['wait', 'waits', 'waiting', 'waited'], a: 0, why: T('The phrase is no, wait.', 'التعبير هو no, wait.') },
    { id: 'p4', q: '"___ , I think it was about four o\'clock."', o: ['Well', 'Good', 'Fine', 'Nice'], a: 0, why: T('Well gives you a moment before you answer.', 'well بتديك لحظة قبل ما تجاوب.') },
    { id: 'p5', q: '"He ___ me twice in one sentence, and he was right both times."', o: ['corrected', 'correct', 'correcting', 'was correct'], a: 0, why: T('The past of correct is corrected.', 'ماضي correct هو corrected.') }
  ],
  dialogue: [
    { who: 'Salma', text: 'We said we would meet at the museum. I mean, at the library, on the ground floor.', ar: 'قلنا هنتقابل في المتحف. يعني، في المكتبة، في الدور الأرضي.', audio: 'prep-l5s2-s01.mp3' },
    { who: 'Karim', text: 'The library on Talaat Harb Street?', ar: 'المكتبة اللي في شارع طلعت حرب؟', audio: 'prep-l5s2-s02.mp3' },
    { who: 'Salma', text: 'Actually, no. The one near the school. Well, it is the same building as the school, but a different door.', ar: 'في الحقيقة لأ. اللي جنب المدرسة. طيب، هي نفس مبنى المدرسة، بس باب تاني.', audio: 'prep-l5s2-s03.mp3' },
    { who: 'Karim', text: 'So I wait at the school door?', ar: 'فأنا أستنى عند باب المدرسة؟', audio: 'prep-l5s2-s04.mp3' },
    { who: 'Salma', text: 'No, wait. The school door is closed after four. Wait at the library door, and I will explain when I get there.', ar: 'لأ، استنى. باب المدرسة بيتقفل بعد أربعة. استنى عند باب المكتبة، وأنا هشرح لما أوصل.', audio: 'prep-l5s2-s05.mp3' },
    { who: 'Karim', text: 'Good. And if I make a mistake and go to the museum, I will call you.', ar: 'تمام. ولو غلطت ورحت المتحف، هكلمك.', audio: 'prep-l5s2-s06.mp3' }
  ],
  readQ: { q: 'Where does Salma want Karim to wait?', o: ['At the library door', 'At the school door', 'At the museum', 'At home'], a: 0,
    why: T('She says: wait at the library door, and I will explain when I get there.', 'بتقول: استنى عند باب المكتبة، وأنا هشرح لما أوصل.') },
  dialoguePending: false,
  wordsAudio: false,
  video: {
    file: 'l5s2-prep.mp4', poster: 'l5s2-prep-poster.jpg',
    covers: [
      T('the title: before Session 3, correcting yourself out loud', 'العنوان: قبل الجلسة ٣، تصحّح نفسك وانت بتتكلم'),
      T('I mean, when you change a word you have just said', 'I mean، لما تغير كلمة قلتها'),
      T('actually, which takes the sentence back to the truth', 'actually، اللي بترجع الجملة للحقيقة'),
      T('no wait, said while you are still thinking', 'no wait، بتتقال وانت لسه بتفكر'),
      T('well, which gives you a moment', 'well، اللي بتديك لحظة'),
      T('all four are followed by the past simple when you talk about the past', 'الأربعة بيتابعهم الماضي البسيط لما تتكلم عن الماضي')
    ]
  },
  videoQs: [
    { id: 'v1', q: 'What does I mean do in a sentence?', o: ['It changes a word you have just said', 'It asks a question', 'It ends the sentence', 'It makes it negative'], a: 0, why: T('The video says I mean changes a word you have just said.', 'الفيديو بيقول إن I mean بتغير كلمة قلتها.') },
    { id: 'v2', q: 'What does actually do?', o: ['It takes the sentence back to the truth', 'It makes the sentence polite', 'It asks for repetition', 'It changes the time'], a: 0, why: T('The video says actually takes the sentence back to the truth.', 'الفيديو بيقول إن actually بترجع الجملة للحقيقة.') },
    { id: 'v3', q: 'When do you say no, wait?', o: ['While you are still thinking', 'When you agree', 'When you say goodbye', 'When you ask a question'], a: 0, why: T('The video says it is what you say while you are still thinking.', 'الفيديو بيقول إنها بتتقال وانت لسه بتفكر.') },
    { id: 'v4', q: 'Which tense follows all four of them in the video?', o: ['The past simple', 'The present perfect', 'The future', 'The imperative'], a: 0, why: T('The last card says all four are followed by the past simple when you talk about the past.', 'آخر كارت بيقول إن الأربعة بيتابعهم الماضي البسيط.') }
  ]
};
