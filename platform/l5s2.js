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
  "id": "s01",
  "type": "class",
  "src": "deck slide 1",
  "title": {
   "en": "Session 2: well, actually",
   "ar": "الجلسة ٢: في الحقيقة"
  },
  "lead": {
   "en": "This session is about the small words English speakers use when they correct themselves: actually, well, no wait, I mean. Book pages 48 and 49. You will hear people correcting a detail in a childhood story, then do it yourself.",
   "ar": "الجلسة دي عن الكلمات الصغيرة اللي بنستخدمها لما نصلّح كلامنا: actually و well و no wait و I mean. صفحات ٤٨ و٤٩. هتسمع ناس بتصلّح تفصيلة في حكاية من طفولتها، وبعدين تعملها انت."
  }
 },
 {
  "id": "s02",
  "type": "class",
  "src": "deck slide 2 - how did you get to school",
  "title": {
   "en": "How did you get to school?",
   "ar": "كنت بتروح المدرسة إزاي؟"
  },
  "lead": {
   "en": "Discuss with a partner: How did you get to school when you were little? Did you go alone? Two model answers from the page: I always walked to school. / My grandmother usually took me. Use always, usually, sometimes in your answer.",
   "ar": "ناقش مع زميلك: كنت بتروح المدرسة إزاي وانت صغير؟ كنت بتروح لوحدك؟ إجابتين نموذجيتين من الصفحة: I always walked to school. / My grandmother usually took me. استخدم always أو usually أو sometimes في إجابتك."
  }
 },
 {
  "id": "s03",
  "type": "class",
  "src": "deck slide 3 - listening",
  "title": {
   "en": "Listening: two people and old photos",
   "ar": "سماع: اتنين وصور قديمة"
  },
  "lead": {
   "en": "Play the conversation once and answer two things: how many people are in it, and what are they talking about. New words before you play: kindergarten, a bus stop, to miss the bus.",
   "ar": "شغّل المحادثة مرة وجاوب حاجتين: كام واحد فيها، وبيتكلموا في إيه. كلمات جديدة قبل ما تشغّل: kindergarten (حضانة) و bus stop (موقف الأتوبيس) و to miss the bus (يفوّت الأتوبيس)."
  },
  "audio": "l5s2-track1.mp3"
 },
 {
  "id": "s04",
  "type": "game",
  "src": "deck slide 4 - listen again",
  "title": {
   "en": "What Tom remembers",
   "ar": "توم فاكر إيه"
  },
  "lead": {
   "en": "Play the conversation again and answer the four questions. Every answer is in what you hear.",
   "ar": "شغّل المحادثة تاني وجاوب الأربع أسئلة. كل إجابة في اللي بتسمعه."
  },
  "rules": {
   "en": "One answer for each question.",
   "ar": "إجابة واحدة لكل سؤال."
  },
  "qs": [
   {
    "q": "What are the photos of?",
    "a": "Old childhood photos of Tom, with his best friend in kindergarten.",
    "why": {
     "en": "Jessica says: look at these old photos. Tom says: yeah, with my best friend, we were in kindergarten together.",
     "ar": "چيسيكا بتقول: look at these old photos. وتوم بيقول: yeah, with my best friend, we were in kindergarten together."
    }
   },
   {
    "q": "Who sent the photos to him?",
    "a": "His mom.",
    "why": {
     "en": "He says: my mom sent them to me.",
     "ar": "بيقول: my mom sent them to me."
    }
   },
   {
    "q": "Does he remember much about kindergarten?",
    "a": "No, not really.",
    "why": {
     "en": "Jessica asks and he answers: not really.",
     "ar": "چيسيكا بتسأل وهو بيجاوب: not really."
    }
   },
   {
    "q": "What does he remember about the first day of school?",
    "a": "He does not remember the day, but on the way home he missed his bus stop, kept riding until he was the last kid on the bus, and the bus driver took him home.",
    "why": {
     "en": "He says: I don't remember the day, but I remember on the way home I missed my bus stop... the bus driver had to call and find out my address and took me home.",
     "ar": "بيقول: I don't remember the day, but I remember on the way home I missed my bus stop... وسواق الأتوبيس اتصل وعرف عنوانه ووصّله."
    }
   }
  ],
  "audio": "l5s2-track1.mp3"
 },
 {
  "id": "s05",
  "type": "class",
  "src": "deck slide 5 - the conversation",
  "title": {
   "en": "Read the conversation, page 48",
   "ar": "اقرا المحادثة، صفحة ٤٨"
  },
  "lead": {
   "en": "Read the conversation in pairs: one is Tom, one is Jessica, then swap. Then find the three places where Tom corrects himself and say what he corrects.",
   "ar": "اقرا المحادثة في مجموعات اتنين: واحد توم وواحد چيسيكا، وبعدين اتبادلوا. وبعدين لاقي التلات أماكن اللي توم صلّح فيها كلامه وقول صلّح إيه."
  },
  "pics": [
   {
    "file": "deck/l5s2/s05-1.webp"
   }
  ],
  "audio": "l5s2-track1.mp3"
 },
 {
  "id": "s06",
  "type": "game",
  "src": "deck slide 6 - notice",
  "title": {
   "en": "The words that correct",
   "ar": "الكلمات اللي بتصلّح"
  },
  "lead": {
   "en": "The page says: notice how Tom corrects the things he says with expressions like these: Actually, Well, No, wait. Find one example of each in the conversation.",
   "ar": "الصفحة بتقول: خد بالك إزاي توم بيصلّح كلامه بتعبيرات زي: Actually و Well و No, wait. لاقي مثال لكل واحدة في المحادثة."
  },
  "rules": {
   "en": "One answer for each expression.",
   "ar": "إجابة واحدة لكل تعبير."
  },
  "qs": [
   {
    "q": "No, wait: what does Tom correct with it?",
    "a": "He corrects the age: it was not five, he was only four.",
    "why": {
     "en": "His line is: yeah, no, wait, I was only four. I started school early.",
     "ar": "سطره: yeah, no, wait, I was only four. I started school early."
    }
   },
   {
    "q": "Actually: what does he correct with it?",
    "a": "He says he remembers his first day of school, then corrects: actually, I don't remember the day, but I remember on the way home.",
    "why": {
     "en": "His line is: actually, I don't remember the day, but I remember on the way home I missed my bus stop.",
     "ar": "سطره: actually, I don't remember the day, but I remember on the way home I missed my bus stop."
    }
   },
   {
    "q": "I mean: what does he correct with it?",
    "a": "He corrects the person: not the teacher, the bus driver.",
    "why": {
     "en": "His line is: the teacher, I mean, the bus driver.",
     "ar": "سطره: the teacher, I mean, the bus driver."
    }
   }
  ]
 },
 {
  "id": "s07",
  "type": "game",
  "src": "deck slide 7 - match the corrections",
  "title": {
   "en": "Match each sentence with its correction",
   "ar": "طابق كل جملة مع تصحيحها"
  },
  "lead": {
   "en": "Match the six sentences with the corrections a to f, then underline the expression that does the correcting in each one.",
   "ar": "طابق الست جمل مع التصحيحات من a لـf، وبعدين حوّط على التعبير اللي بيصلّح في كل واحدة."
  },
  "rules": {
   "en": "One letter for each sentence.",
   "ar": "حرف واحد لكل جملة."
  },
  "qs": [
   {
    "q": "1 I remember everything from my childhood.",
    "o": [
     "e. Well, I don't remember some things.",
     "b. Well, some of it was OK.",
     "a. Actually, no, I was 12 when I quit."
    ],
    "a": 0,
    "why": {
     "en": "Everything is too strong, and the correction takes it back: I don't remember some things.",
     "ar": "كلمة everything قوية أوي، والتصحيح بيرجعها: I don't remember some things."
    },
    "w": [
     "",
     "That correction is about homework.",
     "That correction is about guitar lessons."
    ]
   },
   {
    "q": "2 I started swimming lessons when I was three.",
    "o": [
     "d. No, wait. I was five, maybe.",
     "f. Well, actually, a few of them lived one or two hours away.",
     "c. Well, once or twice a year maybe."
    ],
    "a": 0,
    "why": {
     "en": "The age is corrected: not three, five.",
     "ar": "السن بيتصلح: مش تلاتة، خمسة."
    },
    "w": [
     "",
     "That correction is about cousins.",
     "That correction is about friends."
    ]
   },
   {
    "q": "3 I hated doing homework.",
    "o": [
     "b. Well, some of it was OK. I liked reading.",
     "a. Actually, no, I was 12 when I quit.",
     "e. Well, I don't remember some things."
    ],
    "a": 0,
    "why": {
     "en": "Hated everything is softened: some of it was OK.",
     "ar": "كلمة hated كله بتتخفف: some of it was OK."
    },
    "w": [
     "",
     "That correction is about guitar.",
     "That correction is about memory."
    ]
   },
   {
    "q": "4 We lived near all of my cousins.",
    "o": [
     "f. Well, actually, a few of them lived one or two hours away.",
     "c. Well, once or twice a year maybe.",
     "d. No, wait. I was five, maybe."
    ],
    "a": 0,
    "why": {
     "en": "All is corrected to a few.",
     "ar": "كلمة all بتتصحح لـ a few."
    },
    "w": [
     "",
     "That correction is about friends.",
     "That correction is about an age."
    ]
   },
   {
    "q": "5 I took guitar lessons until I was 11.",
    "o": [
     "a. Actually, no, I was 12 when I quit.",
     "b. Well, some of it was OK.",
     "f. Well, actually, a few of them lived one or two hours away."
    ],
    "a": 0,
    "why": {
     "en": "The age is corrected: 12, not 11.",
     "ar": "السن بيتصلح: ١٢ مش ١١."
    },
    "w": [
     "",
     "That correction is about homework.",
     "That correction is about cousins."
    ]
   },
   {
    "q": "6 I still see some of my kindergarten friends.",
    "o": [
     "c. Well, once or twice a year maybe.",
     "d. No, wait. I was five, maybe.",
     "e. Well, I don't remember some things."
    ],
    "a": 0,
    "why": {
     "en": "Some is made exact: once or twice a year.",
     "ar": "كلمة some بتتحدد: مرة أو مرتين في السنة."
    },
    "w": [
     "",
     "That correction is about an age.",
     "That correction is about memory."
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/l5s2/s07-1.webp"
   }
  ]
 },
 {
  "id": "s08",
  "type": "game",
  "src": "deck slide 8 - I mean",
  "title": {
   "en": "Correct the underlined word: I mean",
   "ar": "صلّح الكلمة المسطّرة: I mean"
  },
  "lead": {
   "en": "Use the word box to correct the underlined word in each question. Each word is used once: bicycle, checkers, comic books, fruit, grandparents, sledding, spelling, stuffed animals.",
   "ar": "استخدم صندوق الكلمات تصحح الكلمة المسطّرة في كل سؤال. كل كلمة تتستخدم مرة: bicycle و checkers و comic books و fruit و grandparents و sledding و spelling و stuffed animals."
  },
  "rules": {
   "en": "One word for each sentence.",
   "ar": "كلمة واحدة لكل جملة."
  },
  "qs": [
   {
    "q": "1 Were you good at playing chess, I mean, ___?",
    "a": "checkers",
    "why": {
     "en": "Chess is corrected to checkers, the game given in the box.",
     "ar": "chess بتتصحح لـ checkers، اللعبة اللي في الصندوق."
    }
   },
   {
    "q": "2 Did you read a lot of cartoons, I mean, ___?",
    "a": "comic books",
    "why": {
     "en": "You read comic books, not cartoons.",
     "ar": "بتقرا comic books مش cartoons."
    }
   },
   {
    "q": "3 Did you have a motorcycle, I mean, a ___?",
    "a": "bicycle",
    "why": {
     "en": "A motorcycle is corrected to a bicycle.",
     "ar": "motorcycle بتتصحح لـ bicycle."
    }
   },
   {
    "q": "4 How often did you visit your parents, I mean, your ___?",
    "a": "grandparents",
    "why": {
     "en": "Parents is corrected to grandparents.",
     "ar": "parents بتتصحح لـ grandparents."
    }
   },
   {
    "q": "5 Did you go skiing in the winter, I mean, ___?",
    "a": "sledding",
    "why": {
     "en": "Skiing is corrected to sledding.",
     "ar": "skiing بتتصحح لـ sledding."
    }
   },
   {
    "q": "6 Did you collect animals, I mean, ___?",
    "a": "stuffed animals",
    "why": {
     "en": "You collect stuffed animals, not animals.",
     "ar": "بتجمع stuffed animals مش animals."
    }
   },
   {
    "q": "7 Did you eat much food, I mean, ___?",
    "a": "fruit",
    "why": {
     "en": "Food is corrected to fruit.",
     "ar": "food بتتصحح لـ fruit."
    }
   },
   {
    "q": "8 Were you good at speaking, I mean, ___?",
    "a": "spelling",
    "why": {
     "en": "Speaking is corrected to spelling.",
     "ar": "speaking بتتصحح لـ spelling."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/l5s2/s08-1.webp"
   }
  ]
 },
 {
  "id": "s09",
  "type": "game",
  "src": "deck slide 9 - the corrections you hear",
  "title": {
   "en": "Listen: write the correction",
   "ar": "اتسمع: اكتب التصحيح"
  },
  "lead": {
   "en": "Play the recording. Five people tell a childhood memory and correct one detail each. Write the correction for each number.",
   "ar": "شغّل التسجيل. خمسة بيحكوا ذكرى من طفولتهم وكل واحد بيصلّح تفصيلة. اكتب التصحيح لكل رقم."
  },
  "rules": {
   "en": "One correction for each number.",
   "ar": "تصحيح واحد لكل رقم."
  },
  "qs": [
   {
    "q": "1 I played softball until I was in sixth grade. Actually, ___",
    "a": "it was until I was in seventh grade",
    "why": {
     "en": "The speaker says: actually, it was until I was in seventh grade.",
     "ar": "المتحدث بيقول: actually, it was until I was in seventh grade."
    }
   },
   {
    "q": "2 We moved to Canada for a few years when I was seven. No, wait, ___",
    "a": "I was eight",
    "why": {
     "en": "The speaker says: no, wait, I was eight.",
     "ar": "المتحدث بيقول: no, wait, I was eight."
    }
   },
   {
    "q": "3 My hardest class was algebra, I mean, ___",
    "a": "calculus",
    "why": {
     "en": "The speaker says: my hardest class was algebra, I mean, calculus.",
     "ar": "المتحدث بيقول: my hardest class was algebra, I mean, calculus."
    }
   },
   {
    "q": "4 We were best friends in high school. Well, actually, ___",
    "a": "it was middle school",
    "why": {
     "en": "The speaker says: well, actually, it was middle school.",
     "ar": "المتحدث بيقول: well, actually, it was middle school."
    }
   },
   {
    "q": "5 All the kids teased me in school. Well, ___",
    "a": "not all of them. Some of them.",
    "why": {
     "en": "The speaker says: well, not all of them, some of them.",
     "ar": "المتحدث بيقول: well, not all of them, some of them."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/l5s2/s09-1.webp"
   }
  ],
  "audio": "l5s2-track2.mp3"
 },
 {
  "id": "s10",
  "type": "class",
  "src": "deck slide 9 - pair work",
  "title": {
   "en": "Pair work: your own memory",
   "ar": "شغل اتنين: ذكرى من عندك"
  },
  "lead": {
   "en": "Take turns telling a memory of growing up and correcting one detail in it. Use no wait, actually or I mean. Your partner asks a question to find out more. Model from the page: I remember I got into big trouble one time when I was seven. No, wait, I was eight, and I...",
   "ar": "بالتبادل احكوا ذكرى من طفولتكم وصلّحوا تفصيلة فيها. استخدم no wait أو actually أو I mean. زميلك يسأل سؤال يعرف بيه أكتر. مثال من الصفحة: I remember I got into big trouble one time when I was seven. No, wait, I was eight, and I..."
  }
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
    { id: 's01', who: 'Omar', slow: 'l5s2-s01-slow.mp3', text: 'I was born in Kafr El Zayyat, in the small hospital near the market. My mother says I was born on a Friday.', start: 9.64, end: 17.8, ref: 'l02' },
    { id: 's02', who: 'Omar', slow: 'l5s2-s02-slow.mp3', text: 'In the same street, near my father\'s shop. My childhood was that street: football, bicycles, and my grandmother\'s door.', start: 20.41, end: 29.95, ref: 'l04' },
    { id: 's03', who: 'Nadia', slow: 'l5s2-s03-slow.mp3', text: 'I was born in Tanta, and I grew up there until I was twelve. Then my family moved here, and I finished school in this town.', start: 41.41, end: 49.44, ref: 'l08' },
    { id: 's04', who: 'Nadia', slow: 'l5s2-s04-slow.mp3', text: 'Science. I was not good at history, and my brother and I argued about homework every evening.', start: 52.84, end: 59.23, ref: 'l10' },
    { id: 's05', who: 'Youssef', slow: 'l5s2-s05-slow.mp3', text: 'I grew up in a village about twenty minutes from here. I was born at home, not in a hospital, and my grandmother was there.', start: 61.57, end: 67.98, ref: 'l12' },
    { id: 's06', who: 'Youssef', slow: 'l5s2-s06-slow.mp3', text: 'My cousin. She\'s bilingual: Arabic at home, and English because she works with tourists. She\'s teaching me the difficult words.', start: 72.59, end: 79.64, ref: 'l14' }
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
    file: 'l5s2-prep.mp4', poster: 'l5s2-prep-poster.webp',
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
