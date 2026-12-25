/* Level 7 Session 2 - Always doing something, built from Session2 (3).pptx.
   The deck's own material: the "What's Jacob's flatmate like?" listening, the
   Notice box that puts always with a continuous verb for a thing somebody does
   too often, exercise B and its seven sentences to turn round, the pair work,
   the strategy page on at least, the three conversations to add at least to,
   the funny-little-habits group work, the discussion on a famous person, the
   four biographies with the adjective match, the "I didn't know that!" chart,
   and the personal profile writing.
   The listening (62.42 s, two colleagues in an office kitchen), the six slow
   clips and the preparation video (49.14 s, six cards, "Before Session 3") are
   in this folder and every window is measured from the recording. The script
   they came from is audio-scripts/l7s2.txt. Two settled points are kept there
   and here: l08 and shadow s03 read "she's" because the voice says "she's",
   and "organised" keeps its s throughout.
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'l7s2';
window.SESSION_N = 2;

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];

/* small helpers, so every item below reads as one line */
const T = (en, ar) => ({ en: en, ar: ar });
const MC = (id, ctx, q, o, a, whyEn, whyAr, w) => ({ id: id, kind: 'mc', ctx: ctx, q: q, o: o, a: a, why: whyEn, ar: whyAr, w: w });
const Q = (id, q, o, a, whyEn, whyAr) => ({ id: id, q: q, o: o, a: a, why: T(whyEn, whyAr) });

window.STUDY = [
  {
    id: 'notice', type: 'grammar', src: 'deck Notice box',
    title: T('Always with a continuous verb', 'always مع الفعل المستمر'),
    lead: T('The deck\'s Notice box. Read the two columns, then use the pattern in the practice under this card.',
           'صندوق Notice في الديك. اقرا العمودين، وبعدين استخدم الشكل ده في التمرين اللي تحت الكارت.'),
    rows: [
      { q: 'A thing that happens all the time', a: 'She is always losing her keys. He is always leaving his cup on the desk.' },
      { q: 'The same thing with always and the simple', a: 'She always loses her keys. He always leaves his cup on the desk.' },
      { q: 'What the continuous adds', a: 'Too often, and usually that it irritates somebody: it is a complaint, not a fact.' }
    ],
    rules: [
      T('Always with the present continuous says the thing happens too often, and it carries feeling: She is always losing her keys means I am tired of it.',
        'always مع المضارع المستمر معناها الحاجة بتحصل أكتر من اللازم، وفيها إحساس: She is always losing her keys معناها أنا زهقت منها.'),
      T('The simple says the same fact without the feeling: She always loses her keys. Use it when you are describing, not complaining.',
        'المضارع البسيط بيقول نفس الحقيقة من غير الإحساس: She always loses her keys. استخدمه وانت بتوصف، مش بتشتكي.'),
      T('The pattern is always plus be plus the -ing form: is always doing, are always doing. Never always plus do.',
        'الشكل هو always + be + الفعل بـ ing: is always doing و are always doing. مش always + الفعل العادي.')
    ]
  },
  {
    id: 'exerciseb', type: 'class', src: 'deck exercise B',
    title: T('Seven sentences to turn round', 'سبع جمل نحوّلها'),
    lead: T('The deck\'s exercise B. Each sentence is a fact; say it again as a complaint with always and the continuous.',
           'تمرين B في الديك. كل جملة حقيقة؛ قولها تاني كشكوى بـ always والفعل المستمر.'),
    ask: [
      'He loses things.',
      'They sing together.',
      'She fixes my computer.',
      'He comes home late and brings work home.',
      'She made us laugh and told jokes.',
      'She complains she is broke and buys expensive clothes.',
      'He cancels plans at the last minute.'
    ],
    tell: [
      T('The first four are in the present, so they take is or are always plus -ing: He is always losing things. They are always singing together.',
        'الأربعة الأولانيين في المضارع، فبياخدوا is أو are always + ing: He is always losing things. They are always singing together.'),
      T('The last three are in the past. Keep them in the past: She was always making us laugh. He was always cancelling plans at the last minute.',
        'التلاتة الأخيرين في الماضي. سيبهم في الماضي: She was always making us laugh. He was always cancelling plans at the last minute.')
    ]
  },
  {
    id: 'pairwork', type: 'class', src: 'deck pair work',
    title: T('Pair work: somebody you live with', 'شغل في أزواج: حد ساكن معاك'),
    lead: T('The deck\'s pair work. Tell your partner about somebody you live with or work with: one habit you like, one that irritates you.',
           'شغل الأزواج في الديك. قول لزميلك عن حد ساكن أو شغال معاه: عادة بتحبها، وعادة بتضايقك.'),
    ask: [
      'Who do you live with, or who do you work with every day?',
      'What is one habit of theirs that you like?',
      'What is one habit that irritates you?',
      'How would you say the irritating one with always and the continuous?'
    ],
    tell: [
      T('Answer the third question with the pattern, not with a list: She is always leaving the light on. He is always borrowing my pen.',
        'جاوب السؤال التالت بالشكل ده، مش بقائمة: She is always leaving the light on. He is always borrowing my pen.'),
      T('Then ask your partner the same four questions. A habit you like takes the simple: He always makes tea at four, and I like that.',
        'وبعدين اسأل زميلك نفس الأربعة. العادة اللي بتحبها بتاخد المضارع البسيط: He always makes tea at four, and I like that.')
    ]
  }
  ,
  {
    id: 'atleast', type: 'grammar', src: 'deck strategy page',
    title: T('At least', 'at least'),
    lead: T('The deck\'s strategy page: at least says the number is a minimum, not the exact figure.',
           'صفحة الاستراتيجية في الديك: at least معناها الرقم حد أدنى، مش الرقم بالظبط.'),
    rows: [
      { q: 'A minimum', a: 'It takes at least twenty minutes. She has at least three brothers.' },
      { q: 'With a habit and always', a: 'He is always at least ten minutes late.' },
      { q: 'The opposite', a: 'At most says the number is the maximum: twenty minutes at most.' }
    ],
    rules: [
      T('At least goes before the number: at least three, at least twenty minutes. Not three at least, and not at least of three.',
        'at least بتيجي قبل الرقم: at least three و at least twenty minutes. مش three at least، ومش at least of three.'),
      T('At most is the other end: it means no more than that number.',
        'at most هي الطرف التاني: معناها مش أكتر من الرقم ده.')
    ]
  },
  {
    id: 'conversations', type: 'class', src: 'deck three conversations',
    title: T('Three conversations to add at least to', 'تلات محادثات نحط فيها at least'),
    lead: T('The deck gives three short conversations and asks you to put at least into each one.',
           'الديك بيدي تلات محادثات قصيرة وبيطلب تحط at least في كل واحدة.'),
    ask: [
      'A: How long does the bus take? B: Twenty minutes.',
      'A: Does she have brothers and sisters? B: Three brothers.',
      'A: What time does he arrive? B: Ten minutes late, every day.'
    ],
    tell: [
      T('The three answers become: at least twenty minutes; at least three brothers; he is always at least ten minutes late.',
        'التلات إجابات بيبقوا: at least twenty minutes؛ at least three brothers؛ he is always at least ten minutes late.'),
      T('Say each one aloud, then say which of the three is a complaint and why.',
        'قول كل واحدة بصوت عالي، وبعدين قول أنهي واحدة فيهم شكوى وليه.')
    ]
  },
  {
    id: 'habits', type: 'class', src: 'deck group work',
    title: T('Funny little habits', 'عادات صغيرة مضحكة'),
    lead: T('The deck\'s group work: ten small habits. Which ones do you have, and which ones annoy the people around you?',
           'شغل المجموعات في الديك: عشر عادات صغيرة. أنهي واحدة فيهم عندك، وأنهي واحدة بتضايق اللي حواليك؟'),
    ask: [
      'checking your phone messages', 'eating sweets or chewing gum', 'falling asleep in class',
      'singing or whistling', 'forgetting things', 'telling jokes', 'losing things',
      'daydreaming', 'breaking things', 'looking in mirrors'
    ],
    tell: [
      T('Say yours with always and the continuous, and say who it annoys: I am always losing my keys, and my sister is always telling me about it.',
        'قول بتاعتك بـ always والفعل المستمر، وقول بتضايق مين: I am always losing my keys, and my sister is always telling me about it.'),
      T('Then find somebody in the group with the same habit, and tell the class what the two of you have in common.',
        'وبعدين لاقي حد في المجموعة عنده نفس العادة، وقول للفصل بينكم إيه المشترك.')
    ]
  },
  {
    id: 'famous', type: 'class', src: 'deck discussion and biographies',
    title: T('A fact about a famous person', 'حقيقة عن مشهور'),
    lead: T('The deck\'s discussion page and its four biographies: Alicia Keys, Matt Damon, Alex Rodriguez and Lucy Liu, with an adjective match.',
           'صفحة المناقشة والديك فيه أربع سير: أليشيا كيز، ومات ديمون، وأليكس رودريجيز، ولوسي ليو، مع تمرين مطابقة الصفات.'),
    ask: [
      'Do you know one surprising fact about a famous person?',
      'supportive', 'versatile', 'demanding', 'humble', 'impeccable', 'accomplished'
    ],
    tell: [
      T('The six adjectives mean: supportive gives help and encouragement; versatile does many different things well; demanding asks a lot of other people; humble does not talk about their own success; impeccable has no faults at all; accomplished has done a lot and is good at it.',
        'الست صفات معناها: supportive بيساعد ويشجع؛ versatile بيعمل حاجات كتير كويس؛ demanding بيطلب كتير من الناس؛ humble مش بيتكلم عن نجاحه؛ impeccable مفيش فيه غلطة؛ accomplished عمل كتير وشاطر فيه.'),
      T('Read one biography and answer in one sentence: which adjective fits that person, and which sentence in the biography shows it.',
        'اقرا سيرة واحدة وجاوب في جملة واحدة: أنهي صفة تناسب الشخص ده، وأنهي جملة في السيرة بتثبتها.')
    ]
  },
  {
    id: 'profile', type: 'class', src: 'deck writing page',
    title: T('Your personal profile', 'بروفايلك الشخصي'),
    lead: T('The deck\'s last page: a short personal profile, using the expressions it lists.',
           'آخر صفحة في الديك: بروفايل شخصي قصير، بالتعابير اللي بيذكرها.'),
    ask: [
      'Where were you born, and where did you grow up?',
      'What are you like, and what are you not like?',
      'What are you always doing that annoys somebody?',
      'What do you do when you are not working or studying?',
      'What are you good at, and what would you like to learn?'
    ],
    tell: [
      T('Five answers, one sentence each, is the profile. The third one takes always with the continuous; the others take the present simple.',
        'خمس إجابات، جملة لكل واحدة، هو البروفايل. التالتة بتاخد always مع الفعل المستمر، والباقي المضارع البسيط.'),
      T('The writing stage below asks for exactly this, forty to seventy words, and marks it against the same five questions.',
        'مرحلة الكتابة تحت بتطلب ده بالظبط، من أربعين لسبعين كلمة، وبتصححه على نفس الخمس أسئلة.')
    ]
  }
];

window.PRACTICE = {
  pass: 0.7, draw: 15,
  gIntro: T('Always with the continuous, and at least', 'always مع الفعل المستمر، و at least'),
  gBody: T('Always with the present continuous is a complaint about something that happens too often: she is always losing her keys. The verb after is, are or am is the -ing form, never the simple. At least goes before a number and says the number is a minimum.',
           'always مع المضارع المستمر شكوى من حاجة بتحصل أكتر من اللازم: she is always losing her keys. الفعل بعد is أو are أو am بيبقى بـ ing، مش بسيط. و at least بتيجي قبل الرقم ومعناها إن الرقم حد أدنى.'),
  vIntro: T('Qualities, and the small habits that irritate', 'الصفات، والعادات الصغيرة اللي بتضايق'),
  vBody: T('The unit\'s own words: what somebody is like, and the verbs for the small things people do that drive the people around them mad.',
          'كلمات الوحدة: الشخص شكله إيه، والأفعال للحاجات الصغيرة اللي الناس بتعملها وبتجنن اللي حواليهم.'),
  bank: [
    MC('g1','After is always','She is always ___ her keys. — I am tired of it.',['losing','loses','lose','lost'],0,
       'After is always the verb takes the -ing form.','بعد is always الفعل بياخد ing.',['','Loses is the simple; after is always the -ing form is required.','Lose is the base form, and it cannot follow is.','Lost is the past, and it cannot follow is here.']),
    MC('g2','They with always','They ___ always singing in the kitchen.',['are','is','do','does'],0,
       'They takes are, and the -ing form follows it.','they بتاخد are، وبعدها الفعل بـ ing.',['','Is goes with he, she and it.','Do cannot stand before an -ing form.','Does goes with he, she and it.']),
    MC('g3','Bringing work home','He is always ___ work home at the weekend.',['bringing','brings','bring','brought'],0,
       'The -ing form follows is always.','الفعل بـ ing بيجي بعد is always.',['','Brings is the simple, and it cannot follow is.','Bring is the base form, and it cannot follow is.','Brought is the past, and it cannot follow is.']),
    MC('g4','Forgetting','I am always ___ my glasses.',['forgetting','forget','forgets','forgot'],0,
       'Am always takes the -ing form.','am always بتاخد الفعل بـ ing.',['','Forget is the base form, and it cannot follow am.','Forgets is for he, she and it.','Forgot is the past, and it cannot follow am.']),
    MC('g5','The two ends of a number','The journey takes at least twenty minutes, and ___ thirty on a bad day.',['at most','at least','least','most'],0,
       'The second number is the maximum, so it takes at most.','الرقم التاني هو الحد الأقصى، فبياخد at most.',['','At least would say thirty is the minimum, which contradicts the first half.','Least alone is missing at.','Most alone is missing at.']),
    MC('g6','At least before a number','She has ___ three brothers.',['at least','at least of','least','at the least'],0,
       'At least goes straight before the number.','at least بتيجي على طول قبل الرقم.',['','Of has no place after at least.','Least alone is missing at.','At the least is not the phrase for a minimum number.']),
    MC('g7','Late every day','He arrives ___ ten minutes late every day.',['at least','at least of','least','the least'],0,
       'At least before the number says ten minutes is the minimum.','at least قبل الرقم معناها إن عشر دقايق حد أدنى.',['','Of has no place after at least.','Least alone is missing at.','The least is the superlative, not this phrase.']),
    MC('g8','A question with always','Why ___ you always complaining about the noise?',['are','do','is','have'],0,
       'Complaining is an -ing form, so the question takes are.','complaining فعل بـ ing، فالسؤال بياخد are.',['','Do cannot stand before an -ing form.','Is goes with he, she and it.','Have you complaining is not a question form.']),
    MC('g9','He with always','He ___ always leaving his plates in the sink.',['is','are','do','does'],0,
       'He takes is before always and the -ing form.','he بتاخد is قبل always والفعل بـ ing.',['','Are goes with you, we and they.','Do cannot stand before always and an -ing form.','Does cannot stand before always and an -ing form.']),
    MC('g10','Breaking things','The children are always ___ things.',['breaking','break','breaks','broke'],0,
       'The -ing form follows are always.','الفعل بـ ing بيجي بعد are always.',['','Break is the base form, and it cannot follow are.','Breaks is the simple, and it cannot follow are.','Broke is the past, and it cannot follow are.']),
    MC('g11','Asking the time','She is always ___ me what day it is.',['asking','asks','ask','asked'],0,
       'Is always takes the -ing form.','is always بتاخد الفعل بـ ing.',['','Asks is the simple, and it cannot follow is.','Ask is the base form, and it cannot follow is.','Asked is the past, and it cannot follow is.']),
    MC('g12','At least at the start','___ least three people called while you were out.',['At','In','On','For'],0,
       'The phrase is at least.','التعبير هو at least.',['','In least is not English.','On least is not English.','For least is not English.'])
    ,
    MC('v1','easygoing','Nobody in the flat argues about small things: everybody there is ___ .',['easygoing','demanding','impatient','unreliable'],0,
       'Easygoing means relaxed and not easily upset.','easygoing معناها هادي ومش بتزعل بسرعة.',['','Demanding means asking a lot of other people.','Impatient means not able to wait.','Unreliable means you cannot depend on them.']),
    MC('v2','disorganised','Her desk is covered in papers and she never knows where anything is: she is completely ___ .',['disorganised','organised','generous','humble'],0,
       'Disorganised means not able to keep things in order.','disorganised معناها مش قادر ينظم حاجته.',['','Organised is the opposite: everything in its place.','Generous is about giving.','Humble is about not talking about your success.']),
    MC('v3','generous','He pays for everybody and never asks for the money back: he is very ___ .',['generous','demanding','impeccable','organised'],0,
       'Generous means giving a lot and not asking for anything back.','generous معناها بيدي كتير ومش بيطلب حاجة مقابل.',['','Demanding means asking a lot of people.','Impeccable means with no faults.','Organised is about order, not about giving.']),
    MC('v4','unreliable','He says he will come and then does not, three times in one month: he is ___ .',['unreliable','supportive','versatile','accomplished'],0,
       'Unreliable means you cannot depend on somebody.','unreliable معناها مش تقدر تعتمد عليه.',['','Supportive means giving help and encouragement.','Versatile means doing many things well.','Accomplished means having done a lot and being good at it.']),
    MC('v5','organised','Everything is in its place and she plans the week on Sunday: she is very ___ .',['organised','disorganised','easygoing','impatient'],0,
       'Organised means keeping things in order and planning ahead.','organised معناها منظم وبيخطط.',['','Disorganised is the opposite.','Easygoing is about being relaxed, not about order.','Impatient is about waiting, not about order.']),
    MC('v6','borrow','"Can I ___ your pen for a minute?" "Yes, but give it back."',['borrow','lend','bring','take'],0,
       'You borrow something from somebody; they lend it to you.','انت بتستلف حاجة من حد بـ borrow، وهو بيسلفها لك بـ lend.',['','Lend goes the other way: the owner lends.','Bring is about carrying something here.','Take is about carrying something away, not about asking for it.']),
    MC('v7','interrupt','Please do not ___ me while I am talking: wait until I finish.',['interrupt','complain','forget','argue'],0,
       'Interrupt means to start speaking while somebody else is speaking.','interrupt معناها تبدأ تتكلم وحد تاني بيتكلم.',['','Complain means saying you are not happy about something.','Forget means not remember.','Argue means disagreeing angrily.']),
    MC('v8','complain','He is always ___ about the noise, the food and the weather.',['complaining','borrowing','breaking','daydreaming'],0,
       'Complain means saying you are not happy about something.','complain معناها تقول إنك مش مبسوط من حاجة.',['','Borrow is about asking for something and returning it.','Break is about damaging something.','Daydream is about thinking about something else.']),
    MC('v9','mess','There are clothes and cups everywhere: the room is a ___ .',['mess','habit','mirror','subject'],0,
       'A mess is a place that is untidy.','mess معناها مكان مكركب.',['','A habit is something you do regularly.','A mirror is what you look in.','A subject is what you study.']),
    MC('v10','constantly','She checks her phone ___ : every two or three minutes, all day.',['constantly','humbly','impeccably','versatilely'],0,
       'Constantly means all the time, again and again.','constantly معناها طول الوقت، مرة ورا مرة.',['','Humbly is about not showing off.','Impeccably is about having no faults.','Versatilely is about doing many things well.']),
    MC('v11','forever','He is ___ leaving the door open: every single day.',['forever','humbly','generously','impeccably'],0,
       'Forever with always and the continuous means again and again, too often.','forever مع always والفعل المستمر معناها مرة ورا مرة، أكتر من اللازم.',['','Humbly is about not showing off.','Generously is about giving.','Impeccably is about having no faults.']),
    MC('v12','impatient','He cannot wait two minutes in a queue without getting angry: he is very ___ .',['impatient','easygoing','humble','organised'],0,
       'Impatient means not able to wait calmly.','impatient معناها مش قادر يستنى بهدوء.',['','Easygoing means relaxed and not easily upset.','Humble is about not talking about success.','Organised is about order.'])
  ]
};

window.LISTEN = {
  title: T('What is the new flatmate like?', 'الشريكة الجديدة في الشقة شكلها إيه؟'),
  lead: T('Two colleagues in the office kitchen at lunch, with other colleagues in and out of the room. One of them has a new flatmate, and she describes her with always and the continuous.',
          'زميلين في مطبخ المكتب وقت الغدا، وزملاء تانيين داخلين خارجين. واحدة فيهم عندها شريكة جديدة في الشقة، وبتوصفها بـ always والفعل المستمر.'),
  src: T('recorded for this session, 62.42 seconds; the script and the measured times are in audio-scripts/l7s2.txt',
         'متسجلة للجلسة دي، ٦٢٫٤٢ ثانية؛ السكربت والتوقيتات المقيسة في audio-scripts/l7s2.txt'),
  people: {
    Hassan: T('Hassan, her colleague, calm, asking the questions', 'حسن، زميلها، هادي، بيسأل الأسئلة'),
    Nour: T('Nour, talking about the new flatmate', 'نور، بتتكلم عن الشريكة الجديدة')
  },
  points: [
    { id: 'p1', head: T('Before you listen', 'قبل ما تسمع'),
      body: T('Two colleagues, one new flatmate. Before you hear it, say how you would describe somebody who is easy to live with, and somebody who is difficult.',
              'زميلين، وشريكة جديدة في الشقة. قبل ما تسمع، قول هتوصف إزاي حد سهل تعيش معاه، وحد صعب.'),
      phrase: 'so how is the new flat working out?', line: 'l01', say: { start: 2, end: 6.59 } },
    { id: 'p2', head: T('While you listen', 'وانت بتسمع'),
      body: T('Count the things the new flatmate is always doing. There are four before the conversation ends.',
              'عد الحاجات اللي الشريكة الجديدة بتعملها دايمًا. فيه أربعة قبل ما الكلام يخلص.'),
      phrase: 'she is always laughing at something', line: 'l04', say: { start: 13.87, end: 18.75 } },
    { id: 'p3', head: T('After you listen', 'بعد ما تسمع'),
      body: T('The last line turns the pattern round: Hassan is always complaining about noise. Say which of the two of them the recording is harder on.',
              'آخر جملة بتعكس الشكل: حسن دايمًا بيشتكي من الصوت. قول مين فيهم التسجيل أقسى عليه.'),
      phrase: 'you are always complaining about noise', line: 'l14', say: { start: 57.75, end: 60.42 } }
  ],
  dlg: {
    audio: 'l7s2-listen.mp3',
    lines: [
      { id: 'l01', who: 'Hassan', start: 2, end: 6.59, text: 'So how is the new flat working out? You have three people there now.', ar: 'الشقة الجديدة ماشية إزاي؟ بقى عندك تلاتة هناك دلوقتي.' },
      { id: 'l02', who: 'Nour', start: 7.09, end: 10.85, text: 'Four, with me. And the new one is a nice surprise, actually.', ar: 'أربعة معايا. والجديدة مفاجأة حلوة، بجد.' },
      { id: 'l03', who: 'Hassan', start: 11.85, end: 13.37, text: 'What is she like?', ar: 'شكلها إيه؟' },
      { id: 'l04', who: 'Nour', start: 13.87, end: 18.75, text: 'Easygoing. She is always laughing at something, and she never complains about the mess.', ar: 'هادية. دايمًا بتضحك على حاجة، وعمرها ما اشتكت من الكركبة.' },
      { id: 'l05', who: 'Hassan', start: 19.25, end: 21.36, text: 'That is better than the last one.', ar: 'ده أحسن من اللي قبلها.' },
      { id: 'l06', who: 'Nour', start: 21.86, end: 26.63, text: 'Much better. The last one was always leaving her plates in the sink and then saying it was not her.', ar: 'أحسن بكتير. اللي قبلها كانت دايمًا تسيب أطباقها في الحوض وبعدين تقول مش أنا.' },
      { id: 'l07', who: 'Hassan', start: 27.63, end: 30.89, text: 'And the new one? Is she organised?', ar: 'والجديدة؟ هي منظمة؟' },
      { id: 'l08', who: 'Nour', start: 31.39, end: 37.21, text: 'Not at all. She\'s always losing her keys, and she\'s always asking me what day it is.', ar: 'خالص لأ. دايمًا بتضيع مفاتيحها، ودايمًا بتسألني النهاردة أنهي يوم.' },
      { id: 'l09', who: 'Hassan', start: 37.71, end: 41.44, text: 'So she is disorganised, but easygoing.', ar: 'يعني مش منظمة، بس هادية.' },
      { id: 'l10', who: 'Nour', start: 41.94, end: 46.45, text: 'Exactly. And generous: she is always buying things for the flat and never asking for the money.', ar: 'بالظبط. وكريمة: دايمًا بتشتري حاجات للشقة وعمرها ما طلبت الفلوس.' },
      { id: 'l11', who: 'Hassan', start: 47.45, end: 48.53, text: 'What does she do?', ar: 'بتعمل إيه؟' },
      { id: 'l12', who: 'Nour', start: 49.03, end: 54.91, text: 'She teaches music. That is why she is always singing in the kitchen, even at seven in the morning.', ar: 'بتدرّس موسيقى. عشان كده دايمًا بتغني في المطبخ، حتى الساعة سبعة الصبح.' },
      { id: 'l13', who: 'Hassan', start: 55.41, end: 57.25, text: 'I would find that difficult.', ar: 'أنا هتلاقي ده صعب عليا.' },
      { id: 'l14', who: 'Nour', start: 57.75, end: 60.42, text: 'You would. You are always complaining about noise.', ar: 'أكيد. انت دايمًا بتشتكي من الصوت.' }
    ]
  },
  qs: [
    Q('q1','How many people speak, and where are they?',['Two colleagues, in the office kitchen at lunch','Three colleagues, in a restaurant','Two flatmates, in their flat','A teacher and a student, in a classroom'],0,
      'Hassan and Nour speak, in the office kitchen at lunch; the other colleagues come and go but do not speak.','حسن ونور بيتكلموا، في مطبخ المكتب وقت الغدا؛ الزملاء التانيين بيجوا ويروحوا بس مش بيتكلموا.'),
    Q('q2','What is the new flatmate like?',['Easygoing and generous, but disorganised','Organised and quiet, but unfriendly','Impatient and demanding','Unreliable and unfriendly'],0,
      'Nour calls her easygoing and generous, and then says she is not organised at all.','نور بتقول عليها هادية وكريمة، وبعدين بتقول إنها مش منظمة خالص.'),
    Q('q3','What was the flatmate before her always doing?',['Leaving her plates in the sink','Singing in the kitchen','Losing her keys','Buying things for the flat'],0,
      'The last one was always leaving her plates in the sink and then saying it was not her.','اللي قبلها كانت دايمًا تسيب أطباقها في الحوض وبعدين تقول مش أنا.'),
    Q('q4','Which two things is the new flatmate always doing?',['Losing her keys and asking what day it is','Singing and dancing','Complaining and arguing','Forgetting names and losing money'],0,
      'She is always losing her keys, and she is always asking what day it is.','دايمًا بتضيع مفاتيحها، ودايمًا بتسأل النهاردة أنهي يوم.'),
    Q('q5','What does the new flatmate do for a living?',['She teaches music','She works in the office with them','She studies at the university','She works in a kitchen'],0,
      'Nour says she teaches music, which is why she is always singing.','نور بتقول إنها بتدرّس موسيقى، وعشان كده دايمًا بتغني.'),
    Q('q6','What does Nour say about Hassan at the end?',['He is always complaining about noise','He is always singing','He is always late','He is always losing things'],0,
      'Her last line is: You would. You are always complaining about noise.','آخر جملة ليها: You would. You are always complaining about noise.')
  ]
};

window.READING = {
  title: T('Reading: the flat on the third floor', 'القراءة: الشقة في الدور التالت'),
  lead: T('A short passage about three people who share a flat, and the habits that make a shared flat work or not. Read it once, then answer.',
          'نص قصير عن تلاتة بيشاركوا شقة، والعادات اللي بتخلي الشقة المشتركة تمشي أو لأ. اقراه مرة، وبعدين جاوب.'),
  src: T('written for this session, from the deck\'s own habits list', 'مكتوب للجلسة دي، من قائمة العادات في الديك'),
  passage: [
    'Three people share the flat on the third floor, and they have a rule that everybody who visits hears about: nothing is anybody\'s fault, everything is somebody\'s habit. Hana, who has lived there longest, is the organised one. She keeps a list on the kitchen door, and she is the reason there is always bread and never any milk.',
    'Karim is the easygoing one. He is always losing his keys, and he is always asking the others what day it is, but he is also the one who fixes the washing machine at eleven at night and never mentions it again. The third is Salma, who joined in September. She is generous and funny, and she is always singing in the kitchen, which is lovely at six in the evening and less lovely at seven in the morning.',
    'In January they started writing the irritating habits on a piece of paper and putting it on the fridge, without names. The list lasted three weeks. Hana says it worked, because nobody was accused and everybody recognised themselves. Karim says it did not work, because he was always the first name guessed. They still keep the paper on the fridge, and the flat is quieter than it was in December.'
  ],
  pass: 0.7,
  personal: {
    q: T('Now write about yourself, in four sentences: one habit of yours that the people around you like, one that irritates them, who complains about it, and what you are going to do about it.',
         'اكتب عن نفسك في أربع جمل: عادة عندك الناس اللي حواليك بيحبوها، وعادة بتضايقهم، ومين بيشتكي منها، وهتعمل إيه فيها.'),
    help: [
      T('Start with: I am always ... , and my ... is always telling me about it.', 'ابدأ بـ: I am always ... , و ... دايمًا بيقولي عليها.'),
      T('Use at least once: at least, and once the simple: I always ...', 'استخدم مرة at least، ومرة المضارع البسيط: I always ...')
    ]
  },
  qs: [
    Q('r1','What is the rule of the flat?',['Nothing is anybody\'s fault, everything is somebody\'s habit','Everybody cleans on Sunday','Nobody speaks in the morning','The list on the door is the law'],0,
      'The first sentence gives the rule: nothing is anybody\'s fault, everything is somebody\'s habit.','أول جملة بتقول القاعدة: مفيش حاجة غلطة حد، كل حاجة عادة حد.'),
    Q('r2','Who is the organised one, and how does the passage show it?',['Hana, who keeps a list on the kitchen door','Karim, who fixes the washing machine','Salma, who sings in the kitchen','Nobody; the passage does not say'],0,
      'Hana is called the organised one, and she keeps a list on the kitchen door.','هنا هي المنظمة، وبتعمل ليستة على باب المطبخ.'),
    Q('r3','What is Karim always doing, and what does he also do?',['Losing his keys, and fixing the washing machine at night','Singing, and complaining about noise','Writing lists, and forgetting them','Buying bread, and never buying milk'],0,
      'He is always losing his keys and asking what day it is, and he fixes the washing machine at eleven at night.','دايمًا بيضيع مفاتيحه وبيسأل النهاردة أنهي يوم، وبصلح الغسالة الساعة حداشر بالليل.'),
    Q('r4','Why is Salma\'s singing a problem in the morning?',['She sings at seven in the morning, which the others do not like','She sings badly','She sings in the bathroom','She never sings at all'],0,
      'The passage says it is lovely at six in the evening and less lovely at seven in the morning.','النص بيقول إنه حلو الساعة ستة بالليل وأقل حلاوة الساعة سبعة الصبح.'),
    Q('r5','What did they start doing in January?',['Writing the irritating habits on paper without names','Moving out one by one','Buying a new washing machine','Making a new rule about singing'],0,
      'They started writing the irritating habits on a piece of paper and putting it on the fridge, without names.','بدأوا يكتبوا العادات المضايقة على ورقة ويحطوها على التلاجة، من غير أسماء.'),
    Q('r6','Why does Hana think the list worked, and why does Karim disagree?',['Nobody was accused, but he was always the first name guessed','It was long, but he never read it','It was short, but she wrote it','Everybody signed it, but nobody agreed'],0,
      'Hana says nobody was accused and everybody recognised themselves; Karim says he was always the first name guessed.','هنا بتقول محدش اتهم وكل واحد عرف نفسه؛ كريم بيقول إنه دايمًا أول اسم بيتخمن.')
  ]
};

window.WRITING = {
  title: T('Writing: your personal profile', 'الكتابة: بروفايلك الشخصي'),
  lead: T('The deck\'s last page. Five questions, one sentence each, forty to seventy words, and the third sentence uses always with the continuous.',
          'آخر صفحة في الديك. خمس أسئلة، جملة لكل واحد، من أربعين لسبعين كلمة، والجملة التالتة بتاخد always مع الفعل المستمر.'),
  min: 40, max: 70,
  must: [
    'where you were born and where you grew up',
    'what you are like, with one of the unit adjectives',
    'one thing you are always doing, with always and the -ing form',
    'one thing you are good at, and one thing you would like to learn'
  ],
  rubric: [
    'Five sentences that answer the five questions, and hold together as a profile.',
    'Always with the present continuous, correctly formed: is always doing.',
    'At least two adjectives from the unit, used for the right meaning.',
    'One sentence with at least and a number.',
    'The spelling of organised with its s, and of disorganised.'
  ],
  model: 'I was born in Tanta, and I grew up in a small town near the river. I am quite organised at work and completely disorganised at home. I am always losing my keys, and my sister is always telling me about it. I am good at fixing things, and I would like to learn to swim. I get to the pool at least twice a week, and I stay in the shallow end.',
  checklist: [
    'Five sentences, one for each question on the deck page.',
    'Always with is or are plus the -ing form, once.',
    'Two unit adjectives, each in the right place.',
    'At least with a number, once.',
    'I read it aloud before I sent it.'
  ]
};

window.SPEAKING = {
  title: T('Speaking: habits, and the people who live with them', 'التحدث: العادات، والناس اللي عايشة معاها'),
  lead: T('One minute for each question. Use always with the continuous for the habits that irritate, and the simple for the ones you like.',
          'دقيقة لكل سؤال. استخدم always مع الفعل المستمر للعادات اللي بتضايق، والمضارع البسيط للعادات اللي بتحبها.'),
  need: 60,
  prompts: [
    'Who do you live with, and what is one habit of theirs you like?',
    'What is one habit of theirs that irritates you, and how do you say it with always?',
    'What are you always doing that irritates somebody else?',
    'Which of the funny little habits on the deck page do you have?',
    'Describe somebody you know without naming them, using three habits, and let the class guess.'
  ]
};

window.SHADOW = {
  audio: 'l7s2-listen.mp3',
  minTakes: 1,
  note: T('Six lines, one per clip, in Nour\'s voice. Each window is that line\'s own measured window in the recording.',
         'ست جمل، واحدة لكل مقطع، بصوت نور. كل نافذة هي نافذة الجملة المقاسة في التسجيل.'),
  lines: [
    { id: 's01', who: 'Nour', slow: 'l7s2-s01-slow.wav', text: 'Easygoing. She is always laughing at something, and she never complains about the mess.', start: 13.87, end: 18.75, ref: 'l04' },
    { id: 's02', who: 'Nour', slow: 'l7s2-s02-slow.wav', text: 'Much better. The last one was always leaving her plates in the sink and then saying it was not her.', start: 21.86, end: 26.63, ref: 'l06' },
    { id: 's03', who: 'Nour', slow: 'l7s2-s03-slow.wav', text: 'Not at all. She\'s always losing her keys, and she\'s always asking me what day it is.', start: 31.39, end: 37.21, ref: 'l08' },
    { id: 's04', who: 'Nour', slow: 'l7s2-s04-slow.wav', text: 'Exactly. And generous: she is always buying things for the flat and never asking for the money.', start: 41.94, end: 46.45, ref: 'l10' },
    { id: 's05', who: 'Nour', slow: 'l7s2-s05-slow.wav', text: 'She teaches music. That is why she is always singing in the kitchen, even at seven in the morning.', start: 49.03, end: 54.91, ref: 'l12' },
    { id: 's06', who: 'Nour', slow: 'l7s2-s06-slow.wav', text: 'You would. You are always complaining about noise.', start: 57.75, end: 60.42, ref: 'l14' }
  ]
};

window.RETRIEVAL = {
  title: T('Spaced retrieval', 'الاسترجاع المتباعد'),
  intro: T('Language from the levels before this one, in sentences it has never been in. Answer from memory first: the reasons come after you answer.',
          'لغة من المستويات اللي قبل كده، في جمل عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد ما تجاوب.'),
  sourceLine: T('Levels 4, 5 and 6', 'المستويات ٤ و٥ و٦'),
  pools: {
    d1: { items: [
      Q('d1a','"I ___ in this town since I was ten, and I still like it."',['have lived','live','lived','am living'],0,
        'Since with a point in the past takes the present perfect.','since مع نقطة في الماضي بتاخد المضارع التام.'),
      Q('d1b','"She ___ the letter and then went out."',['read','reads','has read','is reading'],0,
        'Two finished actions in order take the past simple.','حدثين خلصوا بالترتيب بياخدوا الماضي البسيط.'),
      Q('d1c','"This is the ___ book I have ever read."',['best','better','good','most good'],0,
        'Ever read marks the superlative.','ever read بتحدد التفضيل.'),
      Q('d1d','"He is used to ___ up at five."',['getting','get','got','gets'],0,
        'Used to with a habit takes the -ing form.','used to مع العادة بتاخد ing.')
    ]},
    d3: { items: [
      Q('d3a','"If you ___ the button, the machine starts."',['press','will press','pressed','are press'],0,
        'After if, the present simple carries the future meaning.','بعد if المضارع البسيط بيحمل معنى المستقبل.'),
      Q('d3b','"You ___ smoke here: it is a hospital."',['must not','do not have to','might not','need not'],0,
        'A rule that forbids takes must not.','المنع بالقانون بياخد must not.'),
      Q('d3c','"She asked me where I ___ from."',['came','come','am coming','will come'],0,
        'Reported speech moves the verb back a tense.','الكلام المنقول بيرجع الزمن خطوة.'),
      Q('d3d','"There is ___ milk: only a drop."',['little','a little','few','many'],0,
        'Little with an uncountable means almost none.','little مع غير المعدود معناها تقريباً مفيش.')
    ]},
    d6: { items: [
      Q('d6a','"He has been working here ___ three years."',['for','since','from','during'],0,
        'For takes a length of time.','for بتاخد مدة.'),
      Q('d6b','"The film was so long ___ I fell asleep."',['that','as','then','which'],0,
        'So ... that links the cause to the result.','so ... that بتربط السبب بالنتيجة.'),
      Q('d6c','"I would rather ___ at home tonight."',['stay','to stay','staying','stayed'],0,
        'Would rather takes the bare verb.','would rather بتاخد الفعل بدون to.'),
      Q('d6d','"She is much ___ than her brother."',['taller','tallest','more tall','tall'],0,
        'Than takes the comparative, and short adjectives take -er.','than بتاخد المقارنة، والصفة القصيرة بتاخد er.')
    ]}
  },
  reading: {
    from: T('Level 6', 'المستوى ٦'),
    text: ['Nadia works in a small clinic and shares a flat with her cousin. For two years they argued about the washing up, until they wrote a list and put it on the wall. The list did not stop the argument, but it made them laugh, and after that the argument was shorter. Her cousin is always leaving cups in the sink, and Nadia is always moving them, and both of them know it.'],
    qs: [
      Q('rr1','Who does Nadia live with?',['Her cousin','Her sister','A colleague','Alone'],0,'The text says she shares a flat with her cousin.','النص بيقول إنها بتشارك شقة مع بنت خالتها.'),
      Q('rr2','What did they argue about for two years?',['The washing up','The rent','The noise','The shopping'],0,'They argued about the washing up.','اتخانقوا على غسل المواعين.'),
      Q('rr3','Did the list stop the argument?',['No, but it made it shorter','Yes, completely','No, and it made it longer','The text does not say'],0,'The list did not stop the argument, but it made them laugh and made the argument shorter.','الليستة ماوقفتش الخناق، بس خلتهم يضحكوا وخليت الخناق أقصر.')
    ]
  }
};

window.PREP = {
  title: T('Before Session 3: habits, and how often', 'قبل الجلسة ٣: العادات، وكام مرة'),
  next: { level: 7, session: 3, title: T('How often, and the difference between a habit you accept and one that irritates', 'كام مرة، والفرق بين عادة بتقبلها وعادة بتضايقك') },
  pass: 0.7, marks: ['constantly', 'forever', 'all the time', 'again and again', 'borrow', 'interrupt', 'complain', 'make a mess'],
  readingTitle: T('The conversation: the neighbour upstairs', 'المحادثة: الجار اللي فوق'),
  errorNote: T('This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.',
              'ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني.'),
  vocab: [
    { en: 'constantly', ar: 'بشكل مستمر', pct: 100, ex: 'He is constantly checking his phone during meetings.', def: 'All the time, again and again.', src: 'session' },
    { en: 'forever', ar: 'دايمًا / على طول', pct: 100, ex: 'She is forever leaving her umbrella on the bus.', def: 'With always and the continuous: too often.', src: 'session' },
    { en: 'all the time', ar: 'طول الوقت', pct: 100, ex: 'They are arguing all the time about the same thing.', def: 'Without a break, very often.', src: 'session' },
    { en: 'again and again', ar: 'مرة ورا مرة', pct: 100, ex: 'He tells the same story again and again.', def: 'Repeated many times.', src: 'session' },
    { en: 'borrow', ar: 'يستلف', pct: 100, ex: 'He is always borrowing my charger and forgetting to return it.', def: 'To take something for a time and give it back.', src: 'session' },
    { en: 'interrupt', ar: 'يقاطع', pct: 100, ex: 'She is always interrupting me when I am on the phone.', def: 'To start speaking while somebody else is speaking.', src: 'session' },
    { en: 'complain', ar: 'يشتكي', pct: 100, ex: 'He is always complaining about the noise from the street.', def: 'To say you are not happy about something.', src: 'session' },
    { en: 'make a mess', ar: 'يكركب', pct: 100, ex: 'The children are always making a mess in the kitchen.', def: 'To make a place untidy.', src: 'session' }
  ],
  quiz: [
    { id: 'p1', q: '"He is ___ checking his phone during meetings."', o: ['constantly', 'constant', 'constancy', 'constants'], a: 0, why: T('Constantly is the adverb, and it goes before the -ing form.', 'constantly هي الظرف، وبتيجي قبل الفعل بـ ing.') },
    { id: 'p2', q: '"She is ___ leaving her umbrella on the bus."', o: ['forever', 'for ever and', 'foreverly', 'forever more'], a: 0, why: T('Forever with always and the continuous means too often.', 'forever مع always والفعل المستمر معناها أكتر من اللازم.') },
    { id: 'p3', q: '"He is always ___ my charger and forgetting to return it."', o: ['borrowing', 'lending', 'borrowed', 'borrow'], a: 0, why: T('You borrow something from somebody, and the -ing form follows is always.', 'انت بتستلف من حد بـ borrow، والفعل بـ ing بيجي بعد is always.') },
    { id: 'p4', q: '"She is always ___ me when I am on the phone."', o: ['interrupting', 'interrupts', 'interrupted', 'interrupt'], a: 0, why: T('The -ing form follows is always.', 'الفعل بـ ing بيجي بعد is always.') },
    { id: 'p5', q: '"The children are always ___ a mess in the kitchen."', o: ['making', 'doing', 'make', 'made'], a: 0, why: T('A mess takes make, and the -ing form follows are always.', 'mess بتاخد make، والفعل بـ ing بيجي بعد are always.') }
  ],
  dialogue: [
    { who: 'Adel', text: 'You look tired this morning, Karim. Is the new neighbour keeping you awake?', ar: 'شكلك تعبان الصبح ده يا كريم. الجار الجديد مسهرك؟', audio: 'prep-l7s2-s01.mp3' },
    { who: 'Karim', text: 'Not keeping me awake. He is always moving furniture at eleven at night, and then he is always apologising in the morning.', ar: 'مش مسهرني. دايمًا بيحرك العفش الساعة حداشر بالليل، وبعدين دايمًا بيعتذر الصبح.', audio: 'prep-l7s2-s02.mp3' },
    { who: 'Adel', text: 'And his brother, the one who visits every weekend?', ar: 'وأخوه، اللي بيجي كل ويك إند؟', audio: 'prep-l7s2-s03.mp3' },
    { who: 'Karim', text: 'He is forever borrowing things: a ladder, a drill, my tools. He brings them back, but not always in one piece.', ar: 'دايمًا بيستلف حاجات: سلم، شنيور، عدّتي. بيرجّعها، بس مش دايمًا سليمة.', audio: 'prep-l7s2-s04.mp3' },
    { who: 'Adel', text: 'My brother is the same. He is constantly complaining about his own flat, and all the time asking to use our kitchen.', ar: 'أخويا كده برضه. دايمًا بيشتكي من شقته، وطول الوقت بيطلب يستخدم مطبخنا.', audio: 'prep-l7s2-s05.mp3' },
    { who: 'Karim', text: 'So we are both living next to somebody who is always doing something. At least they are friendly.', ar: 'يعني إحنا الاتنين ساكنين جنب حد دايمًا بيعمل حاجة. على الأقل هما ودودين.', audio: 'prep-l7s2-s06.mp3' }
  ],
  readQ: { q: 'What is the neighbour always doing at eleven at night?', o: ['Moving furniture', 'Borrowing tools', 'Complaining about his flat', 'Apologising'], a: 0,
    why: T('Karim says he is always moving furniture at eleven at night.', 'كريم بيقول إنه دايمًا بيحرك العفش الساعة حداشر بالليل.') },
  dialoguePending: false,
  wordsAudio: false,
  video: {
    file: 'l7s2-prep.mp4', poster: 'l7s2-prep-poster.jpg',
    covers: [
      T('the title: before Session 3, habits and how often', 'العنوان: قبل الجلسة ٣، العادات وكام مرة'),
      T('always with a continuous verb means too often, and usually carries feeling', 'always مع الفعل المستمر معناها أكتر من اللازم، وفيها إحساس'),
      T('the words for how often: constantly, forever, all the time, again and again', 'كلمات التكرار: constantly و forever و all the time و again and again'),
      T('the verbs for the small things that irritate: borrow, leave something somewhere, interrupt, complain, forget, make a mess', 'أفعال الحاجات الصغيرة المضايقة: borrow و leave و interrupt و complain و forget و make a mess'),
      T('a habit you accept takes the simple; a habit that irritates takes the continuous', 'العادة اللي بتقبلها بتاخد المضارع البسيط؛ واللي بتضايق بتاخد المستمر'),
      T('the task: two sentences about somebody you live or work with', 'المهمة: جملتين عن حد ساكن أو شغال معاك')
    ]
  },
  videoQs: [
    { id: 'v1', q: 'What does always with a continuous verb add to a sentence?', o: ['Too often, and usually feeling', 'A finished action', 'A future plan', 'A number'], a: 0, why: T('The video says it means too often and usually carries feeling.', 'الفيديو بيقول إنها معناها أكتر من اللازم وفيها إحساس.') },
    { id: 'v2', q: 'Which of these is one of the how-often words in the video?', o: ['constantly', 'carefully', 'suddenly', 'probably'], a: 0, why: T('The video lists constantly, forever, all the time and again and again.', 'الفيديو بيذكر constantly و forever و all the time و again and again.') },
    { id: 'v3', q: 'Which verb does the video use for starting to speak while somebody else speaks?', o: ['interrupt', 'complain', 'borrow', 'forget'], a: 0, why: T('Interrupt is starting to speak while somebody else is speaking.', 'interrupt معناها تبدأ تتكلم وحد تاني بيتكلم.') },
    { id: 'v4', q: 'What does the video ask you to bring?', o: ['Two sentences about somebody you live or work with', 'A photograph of your flat', 'A list of five verbs', 'One question for the teacher'], a: 0, why: T('The last card asks for two sentences: one habit you like, one that irritates you.', 'آخر كارت بيطلب جملتين: عادة بتحبها، وعادة بتضايقك.') }
  ]
};
