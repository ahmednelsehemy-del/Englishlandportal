/* Level 5 Session 3 - The first day of school, and correcting yourself.
   The deck is "Session2.pptx" in the Level 5 folder, which numbers itself
   Session 2 on its title slide: the warm-up about how you got to school, the
   first-day-of-school conversation, the Notice box on correcting yourself, the
   matching page, the Strategy plus on I mean, and the homework slide.
   The deck's listening is the book's Track 2.10, which we do not have, so the
   listening here is the session's own: the same class as Sessions 1 and 2, one
   week later (90.11 s), with six slow shadow clips (1.33 rate) and the
   preparation video for Session 4 (54.83 s, six cards). Every window is
   measured from the recording. The script they came from is
   audio-scripts/l5s3.txt.
   The preparation dialogue for Session 4 is written and waiting for its
   recording, so dialoguePending is true until it lands.
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'l5s3';
window.SESSION_N = 3;

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];

window.STUDY = [
 {
  "id": "objectives",
  "type": "class",
  "src": "deck objectives page",
  "title": {
   "en": "What this session does",
   "ar": "الجلسة دي بتعمل إيه"
  },
  "lead": {
   "en": "The deck's own objectives, in its own order.",
   "ar": "أهداف الديك نفسها، بنفس ترتيبها."
  },
  "ask": [
   "Talk about the first day of school, and about kindergarten, using the past simple.",
   "Correct yourself in the middle of a sentence with Actually, Well, No, wait and I mean.",
   "Match a statement to the correction that takes it back.",
   "Ask and answer with did about a memory."
  ],
  "tell": [
   {
    "en": "By the end you tell the class one memory of your first day, and you correct one thing in it out loud.",
    "ar": "في الآخر بتحكي للفصل ذكرى واحدة من أول يوم مدرسة، وتصحّح حاجة فيها بصوت عالي."
   }
  ]
 },
 {
  "id": "warmup",
  "type": "class",
  "src": "deck warm-up page",
  "title": {
   "en": "How did you get to school?",
   "ar": "وصلت المدرسة إزاي؟"
  },
  "lead": {
   "en": "The deck's own warm-up, answered in pairs and then to the class.",
   "ar": "سؤال الديك، بيتجاوب في مجموعات وبعدين للفصل."
  },
  "ask": [
   "How did you get to school when you were little?",
   "Did you go alone, or did somebody take you?",
   "Was it close enough to walk?"
  ],
  "tell": [
   {
    "en": "Answer in the past: I walked, my mother took me, I went on the bus.",
    "ar": "جاوب بالماضي: مشيت، أمي ودتني، ركبت الأتوبيس."
   }
  ]
 },
 {
  "id": "listenfirst",
  "type": "class",
  "src": "deck listening lead-in",
  "title": {
   "en": "Before you listen",
   "ar": "قبل ما تسمع"
  },
  "lead": {
   "en": "Three questions the deck asks before the recording, and the class answers them again after it.",
   "ar": "تلات أسئلة بيسألها الديك قبل التسجيل، والفصل بيجاوبها تاني بعده."
  },
  "ask": [
   "How many people are in the conversation?",
   "Where are they?",
   "What are they talking about?"
  ],
  "tell": [
   {
    "en": "You do not answer these from memory. You answer them after the recording, and you change your first answer if it was wrong.",
    "ar": "الأسئلة دي مش بتتجاوب من ذاكرتك. بتجاوبها بعد التسجيل، وبتغيّر إجابتك الأولى لو كانت غلط."
   }
  ]
 },
 {
  "id": "notice",
  "type": "grammar",
  "src": "deck Notice box",
  "title": {
   "en": "Correcting yourself while you speak",
   "ar": "بتصحّح نفسك وانت بتتكلم"
  },
  "lead": {
   "en": "The deck's Notice box. Read the four expressions, then use them in the practice under this card.",
   "ar": "صندوق Notice في الديك. اقرا التعبيرات الأربعة، وبعدين استخدمها في التمرين اللي تحت الكارت."
  },
  "rows": [
   {
    "q": "Actually",
    "a": "Takes the sentence back to the truth: it was Tuesday. Actually, no, it was Monday."
   },
   {
    "q": "Well",
    "a": "Buys you a moment before you answer: well, I think it was about four o'clock."
   },
   {
    "q": "No, wait",
    "a": "Said while you are still thinking: I was five. No, wait, I was six."
   },
   {
    "q": "I mean",
    "a": "Changes one word you have just said: the teacher, I mean, the bus driver."
   }
  ],
  "rules": [
   {
    "en": "All four are followed by the true version, and the true version keeps the tense of the story: the past simple when you are talking about the past.",
    "ar": "الأربعة بيتقال بعدهم النسخة الصح، والنسخة الصح بتحافظ على زمن الحكاية: الماضي البسيط لما تتكلم عن الماضي."
   },
   {
    "en": "The correction is short. You do not repeat the whole sentence, only the part that was wrong.",
    "ar": "التصحيح قصير. مش بتعيد الجملة كلها، بس الجزء اللي كان غلط."
   }
  ]
 },
 {
  "id": "matchit",
  "type": "class",
  "src": "deck matching page",
  "title": {
   "en": "Match the statement to the correction",
   "ar": "وصّل الجملة بالتصحيح"
  },
  "lead": {
   "en": "Six statements and six corrections, from the deck's own page. The answers are not on this card.",
   "ar": "ست جمل وست تصحيحات، من صفحة الديك. الإجابات مش على الكارت ده."
  },
  "ask": [
   "I remember everything from my childhood.",
   "I started swimming lessons when I was three.",
   "I hated doing homework.",
   "We lived near all of my cousins.",
   "I took guitar lessons until I was 11.",
   "I still see some of my kindergarten friends."
  ],
  "tell": [
   {
    "en": "Each statement has exactly one correction that changes the fact, not the subject. Say the pair out loud: statement, then correction.",
    "ar": "كل جملة ليها تصحيح واحد بيغير الحقيقة، مش الموضوع. قول الاتنين بصوت عالي: الجملة، وبعدها التصحيح."
   }
  ]
 },
 {
  "id": "imean",
  "type": "grammar",
  "src": "deck Strategy plus",
  "title": {
   "en": "I mean, to correct one word",
   "ar": "I mean، لتصحيح كلمة واحدة"
  },
  "lead": {
   "en": "The deck's Strategy plus. I mean changes the word you have just said, and nothing else in the sentence changes.",
   "ar": "Strategy plus في الديك. I mean بتغير الكلمة اللي قلتها، ومفيش حاجة تانية في الجملة بتتغير."
  },
  "rows": [
   {
    "q": "A word that is wrong",
    "a": "Well, the teacher, I mean, the bus driver, had to call and find out my address."
   },
   {
    "q": "A word that is not exact",
    "a": "Did you read a lot of cartoons, I mean, comic books?"
   },
   {
    "q": "A word you want to be more precise about",
    "a": "Were you good at playing chess, I mean, checkers?"
   }
  ],
  "rules": [
   {
    "en": "I mean is followed by the word, not by a whole new sentence.",
    "ar": "بعد I mean بتيجي الكلمة، مش جملة جديدة كلها."
   },
   {
    "en": "It is one of the hundred most common expressions in English, and it is the one you will use most in class.",
    "ar": "هي من أكتر مية تعبير شيوعًا في الإنجليزي، وهي اللي هتستخدمها أكتر في الفصل."
   }
  ],
  "qs": [
   {
    "q": "What is this sentence doing? \"Well, the teacher, I mean, the bus driver, had to call.\"",
    "o": [
     "It changes one word you have just said",
     "It asks a question about the teacher",
     "It ends the sentence",
     "It makes the sentence negative"
    ],
    "a": 0,
    "why": {
     "en": "I mean changes the one word that was wrong: teacher becomes bus driver.",
     "ar": "I mean بتغير الكلمة الغلط: teacher بقت bus driver."
    }
   },
   {
    "q": "What is this sentence doing? \"Did you read a lot of cartoons, I mean, comic books?\"",
    "o": [
     "It makes the word more exact",
     "It asks a second question",
     "It answers the first question",
     "It changes the subject"
    ],
    "a": 0,
    "why": {
     "en": "Cartoons is not exact, so I mean replaces it with comic books.",
     "ar": "cartoons مش دقيقة، فـ I mean بتحط مكانها comic books."
    }
   },
   {
    "q": "What is this sentence doing? \"Were you good at playing chess, I mean, checkers?\"",
    "o": [
     "It corrects a word to the right game",
     "It asks about two games at once",
     "It says the game was easy",
     "It says you played alone"
    ],
    "a": 0,
    "why": {
     "en": "Chess was the wrong word; checkers is the right game.",
     "ar": "chess كانت الكلمة الغلط، و checkers هي اللعبة الصح."
    }
   }
  ]
 },
 {
  "id": "pastmemory",
  "type": "grammar",
  "src": "deck grammar in the conversation",
  "title": {
   "en": "The past simple in a memory",
   "ar": "الماضي البسيط في ذكرى"
  },
  "lead": {
   "en": "Every memory in this session is told in the past simple, and the questions about it take did.",
   "ar": "كل ذكرى في الجلسة دي بتتحكي بالماضي البسيط، والأسئلة عنها بتاخد did."
  },
  "rows": [
   {
    "q": "I was / I were",
    "a": "I was five. We were in kindergarten together. She was at home."
   },
   {
    "q": "A question with did",
    "a": "Did you go alone? Where did you live? What did you remember?"
   },
   {
    "q": "A negative with did not",
    "a": "I did not remember the day. He did not want to go in."
   }
  ],
  "rules": [
   {
    "en": "After did, the verb goes back to its plain form: did you go, not did you went.",
    "ar": "بعد did الفعل بيرجع لأصله: did you go، مش did you went."
   },
   {
    "en": "Was and were do not take did: was he frightened, not did he was frightened.",
    "ar": "was و were مش بياخدوا did: was he frightened، مش did he was frightened."
   }
  ],
  "qs": [
   {
    "q": "Which sentence is correct?",
    "o": [
     "Did you go alone?",
     "Did you went alone?",
     "Did you going alone?",
     "Did you goes alone?"
    ],
    "a": 0,
    "why": {
     "en": "After did the verb goes back to its plain form: go.",
     "ar": "بعد did الفعل بيرجع لأصله: go."
    }
   },
   {
    "q": "Which sentence is correct?",
    "o": [
     "Was he frightened?",
     "Did he was frightened?",
     "Were he frightened?",
     "Did he frightened?"
    ],
    "a": 0,
    "why": {
     "en": "Was and were do not take did, and he takes was.",
     "ar": "was و were مش بياخدوا did، و he بتاخد was."
    }
   },
   {
    "q": "Which sentence is correct?",
    "o": [
     "I did not remember the day.",
     "I did not remembered the day.",
     "I was not remember the day.",
     "I not remembered the day."
    ],
    "a": 0,
    "why": {
     "en": "The negative is did not plus the plain verb.",
     "ar": "النفي هو did not والفعل في أصله."
    }
   }
  ]
 },
 {
  "id": "profile",
  "type": "class",
  "src": "the session's own closing card",
  "title": {
   "en": "One memory, and one correction",
   "ar": "ذكرى واحدة، وتصحيح واحد"
  },
  "lead": {
   "en": "The last card of the lecture, and the one the writing stage asks for.",
   "ar": "آخر كارت في المحاضرة، وهو اللي مرحلة الكتابة بتطلبه."
  },
  "ask": [
   "One sentence about your first day at school, in the past simple.",
   "One word in that sentence that you want to change.",
   "The same sentence again, with I mean and the true word."
  ],
  "tell": [
   {
    "en": "Four sentences in all: the memory, the correction, and how you felt about that day. Say it to the class before you write it.",
    "ar": "أربع جمل في الآخر: الذكرى، والتصحيح، وإحساسك في اليوم ده. قولها للفصل قبل ما تكتبها."
   }
  ]
 }
];

window.PRACTICE = {
 "gIntro": {
  "en": "The past simple, and the questions with did",
  "ar": "الماضي البسيط، والأسئلة بـ did"
 },
 "gBody": {
  "en": "Was goes with I, he, she and it; were goes with you, we and they. A past question with an action verb takes did and the plain verb: did you go, did he like. Was and were never take did.",
  "ar": "was مع I و he و she و it؛ و were مع you و we و they. وسؤال الماضي بفعل حركة بياخد did والفعل في أصله: did you go، did he like. و was و were عمرهم ما بياخدوا did."
 },
 "vIntro": {
  "en": "The words of a first day at school",
  "ar": "كلمات أول يوم مدرسة"
 },
 "vBody": {
  "en": "The deck's own words: the first school, the bus, the people on it, the address, and what you remember of that day.",
  "ar": "كلمات الديك: أول مدرسة، والأتوبيس، والناس اللي فيه، والعنوان، واللي فاكره من اليوم ده."
 },
 "pass": 0.7,
 "draw": 15,
 "bank": [
  {
   "id": "g1",
   "kind": "mc",
   "ctx": "Where were you born?",
   "q": "Where ___ you born?",
   "o": [
    "were",
    "was",
    "did",
    "are"
   ],
   "a": 0,
   "why": "You takes were in the past.",
   "ar": "you بتاخد were في الماضي.",
   "w": [
    "",
    "Was goes with I, he, she and it, not with you.",
    "Did needs a plain verb after it, and born is not one here.",
    "Are is the present, and this question is about the past."
   ]
  },
  {
   "id": "g2",
   "kind": "mc",
   "ctx": "The first day",
   "q": "I ___ five when I started school.",
   "o": [
    "was",
    "were",
    "did",
    "am"
   ],
   "a": 0,
   "why": "I takes was.",
   "ar": "I بتاخد was.",
   "w": [
    "",
    "Were goes with you, we and they.",
    "Did cannot stand before five; it needs a verb.",
    "Am is the present."
   ]
  },
  {
   "id": "g3",
   "kind": "mc",
   "ctx": "Kindergarten",
   "q": "We ___ in the same class at kindergarten.",
   "o": [
    "were",
    "was",
    "did",
    "been"
   ],
   "a": 0,
   "why": "We takes were.",
   "ar": "we بتاخد were.",
   "w": [
    "",
    "Was goes with I, he, she and it.",
    "Did needs a verb after it.",
    "Been needs have before it."
   ]
  },
  {
   "id": "g4",
   "kind": "mc",
   "ctx": "The question about going alone",
   "q": "___ you go to school alone?",
   "o": [
    "Did",
    "Was",
    "Were",
    "Do"
   ],
   "a": 0,
   "why": "A past question with an action verb takes did and the plain verb.",
   "ar": "سؤال الماضي بفعل حركة بياخد did والفعل في أصله.",
   "w": [
    "",
    "Was cannot come before go.",
    "Were cannot come before go.",
    "Do is the present, and this is a memory."
   ]
  },
  {
   "id": "g5",
   "kind": "mc",
   "ctx": "What he remembers",
   "q": "I ___ remember the day, but I remember the bus.",
   "o": [
    "didn't",
    "wasn't",
    "weren't",
    "don't"
   ],
   "a": 0,
   "why": "The negative of a past action verb is did not.",
   "ar": "النفي في الماضي مع فعل حركة هو did not.",
   "w": [
    "",
    "Wasn't is for was, not for remember.",
    "Weren't is for were, not for remember.",
    "Don't is the present."
   ]
  },
  {
   "id": "g6",
   "kind": "mc",
   "ctx": "Who took him home",
   "q": "The bus driver ___ me home that afternoon.",
   "o": [
    "took",
    "taked",
    "taken",
    "takes"
   ],
   "a": 0,
   "why": "The past of take is took.",
   "ar": "ماضي take هو took.",
   "w": [
    "",
    "Taked is not a word.",
    "Taken needs have before it.",
    "Takes is the present."
   ]
  },
  {
   "id": "g7",
   "kind": "mc",
   "ctx": "The stop he missed",
   "q": "I ___ my bus stop and stayed on the bus.",
   "o": [
    "missed",
    "miss",
    "missing",
    "was miss"
   ],
   "a": 0,
   "why": "The past of miss is missed.",
   "ar": "ماضي miss هو missed.",
   "w": [
    "",
    "Miss is the plain form; this is a finished action.",
    "Missing needs was before it.",
    "Was miss is not a verb form."
   ]
  },
  {
   "id": "g8",
   "kind": "mc",
   "ctx": "Where she lived",
   "q": "She ___ near the school when she was little.",
   "o": [
    "lived",
    "lives",
    "living",
    "was live"
   ],
   "a": 0,
   "why": "The past of live is lived.",
   "ar": "ماضي live هو lived.",
   "w": [
    "",
    "Lives is the present.",
    "Living needs was before it.",
    "Was live is not a verb form."
   ]
  },
  {
   "id": "g9",
   "kind": "mc",
   "ctx": "The school in the street",
   "q": "There ___ one school in our street.",
   "o": [
    "was",
    "were",
    "did",
    "have"
   ],
   "a": 0,
   "why": "One school is singular, so it takes was.",
   "ar": "مدرسة واحدة مفرد، فبتاخد was.",
   "w": [
    "",
    "Were goes with a plural.",
    "Did needs a verb after it.",
    "Have does not fit there is or there was."
   ]
  },
  {
   "id": "g10",
   "kind": "mc",
   "ctx": "The walk to the gate",
   "q": "My mother ___ me to the gate on the first morning.",
   "o": [
    "walked",
    "walks",
    "walking",
    "was walk"
   ],
   "a": 0,
   "why": "The past of walk is walked.",
   "ar": "ماضي walk هو walked.",
   "w": [
    "",
    "Walks is the present.",
    "Walking needs was before it.",
    "Was walk is not a verb form."
   ]
  },
  {
   "id": "g11",
   "kind": "mc",
   "ctx": "The question about liking it",
   "q": "___ he like school when he was small?",
   "o": [
    "Did",
    "Was",
    "Were",
    "Does"
   ],
   "a": 0,
   "why": "A past question with like takes did and the plain verb.",
   "ar": "سؤال الماضي مع like بياخد did والفعل في أصله.",
   "w": [
    "",
    "Was cannot come before like.",
    "Were cannot come before like.",
    "Does is the present."
   ]
  },
  {
   "id": "g12",
   "kind": "mc",
   "ctx": "Not frightened",
   "q": "I ___ not frightened, because I thought it was a trip.",
   "o": [
    "was",
    "were",
    "did",
    "am"
   ],
   "a": 0,
   "why": "I takes was, and not comes after it.",
   "ar": "I بتاخد was، و not بتيجي بعدها.",
   "w": [
    "",
    "Were goes with you, we and they.",
    "Did not needs a plain verb after it.",
    "Am is the present."
   ]
  },
  {
   "id": "v1",
   "kind": "mc",
   "ctx": "A first school for small children",
   "q": "We were in ___ together when we were four.",
   "o": [
    "kindergarten",
    "primary school",
    "university",
    "secondary school"
   ],
   "a": 0,
   "why": "Kindergarten is the first school, for children before primary school.",
   "ar": "kindergarten هي أول مدرسة، للأطفال قبل الابتدائي.",
   "w": [
    "",
    "Primary school comes after kindergarten, and it starts later.",
    "University is for adults.",
    "Secondary school is for teenagers."
   ]
  },
  {
   "id": "v2",
   "kind": "mc",
   "ctx": "Where the bus stops",
   "q": "I waited at the ___ for ten minutes.",
   "o": [
    "bus stop",
    "bus driver",
    "bus ticket",
    "bus station"
   ],
   "a": 0,
   "why": "The bus stop is the place where the bus stops for you.",
   "ar": "bus stop هو المكان اللي الأتوبيس بيقف فيه.",
   "w": [
    "",
    "The driver is the person, not the place.",
    "A ticket is what you buy.",
    "A bus station is where buses start and end their route, not a stop in the street."
   ]
  },
  {
   "id": "v3",
   "kind": "mc",
   "ctx": "The person who drives",
   "q": "The ___ asked me where I lived.",
   "o": [
    "bus driver",
    "bus stop",
    "passenger",
    "conductor"
   ],
   "a": 0,
   "why": "The bus driver is the person who drives the bus.",
   "ar": "bus driver هو اللي بيسوق الأتوبيس.",
   "w": [
    "",
    "The stop is a place.",
    "A passenger is somebody who rides, not the one who drives.",
    "A conductor sells tickets; he does not drive."
   ]
  },
  {
   "id": "v4",
   "kind": "mc",
   "ctx": "Without anybody with you",
   "q": "Did you go to school ___?",
   "o": [
    "alone",
    "lonely",
    "only",
    "along"
   ],
   "a": 0,
   "why": "Alone means with nobody else.",
   "ar": "alone معناها من غير حد.",
   "w": [
    "",
    "Lonely is how you feel, not how you go.",
    "Only means just, not without company.",
    "Along means forward on a road."
   ]
  },
  {
   "id": "v5",
   "kind": "mc",
   "ctx": "Where you live, in a letter",
   "q": "He had to find out my ___ and take me home.",
   "o": [
    "address",
    "advice",
    "advert",
    "arrival"
   ],
   "a": 0,
   "why": "Your address is where you live.",
   "ar": "address هو مكان سكنك.",
   "w": [
    "",
    "Advice is what somebody tells you to do.",
    "An advert is an advertisement.",
    "Arrival is the act of arriving."
   ]
  },
  {
   "id": "v6",
   "kind": "mc",
   "ctx": "The years when you were a child",
   "q": "I remember everything from my ___.",
   "o": [
    "childhood",
    "children",
    "childish",
    "child"
   ],
   "a": 0,
   "why": "Childhood is the time when you are a child.",
   "ar": "childhood هي الفترة اللي كنت فيها طفل.",
   "w": [
    "",
    "Children is the plural of child.",
    "Childish describes behaviour.",
    "A child is a person, not a period."
   ]
  },
  {
   "id": "v7",
   "kind": "mc",
   "ctx": "School work you do at home",
   "q": "I hated doing ___ every evening.",
   "o": [
    "homework",
    "housework",
    "home",
    "workhouse"
   ],
   "a": 0,
   "why": "Homework is the school work you do at home.",
   "ar": "homework هو شغل المدرسة اللي بتعمله في البيت.",
   "w": [
    "",
    "Housework is cleaning and tidying.",
    "Home is the place.",
    "Workhouse is not a school word."
   ]
  },
  {
   "id": "v8",
   "kind": "mc",
   "ctx": "Pictures taken with a camera",
   "q": "Look at these old ___ of my first day.",
   "o": [
    "photographs",
    "photographers",
    "photography",
    "photosynthesis"
   ],
   "a": 0,
   "why": "Photographs are the pictures themselves.",
   "ar": "photographs هي الصور نفسها.",
   "w": [
    "",
    "Photographers are the people who take them.",
    "Photography is the activity.",
    "Photosynthesis is a plant process."
   ]
  },
  {
   "id": "v9",
   "kind": "mc",
   "ctx": "The children of your aunt and uncle",
   "q": "We lived near all of my ___.",
   "o": [
    "cousins",
    "nephews",
    "nieces",
    "uncles"
   ],
   "a": 0,
   "why": "Cousins are the children of your aunt and uncle.",
   "ar": "cousins هما ولاد عمك أو خالك.",
   "w": [
    "",
    "Nephews are your brother's or sister's sons.",
    "Nieces are your brother's or sister's daughters.",
    "Uncles are your parents' brothers."
   ]
  },
  {
   "id": "v10",
   "kind": "mc",
   "ctx": "Writing words letter by letter",
   "q": "My ___ was terrible, so the teacher could not read my name.",
   "o": [
    "spelling",
    "speaking",
    "reading",
    "listening"
   ],
   "a": 0,
   "why": "Spelling is writing the letters of a word in the right order.",
   "ar": "spelling هي كتابة حروف الكلمة بترتيبها الصح.",
   "w": [
    "",
    "Speaking is saying words.",
    "Reading is understanding written words.",
    "Listening is hearing them."
   ]
  },
  {
   "id": "v11",
   "kind": "mc",
   "ctx": "A game on a board with round pieces",
   "q": "Were you good at playing ___, not chess?",
   "o": [
    "checkers",
    "chequers",
    "chickens",
    "checkouts"
   ],
   "a": 0,
   "why": "Checkers is the game with round pieces on a board.",
   "ar": "checkers هي اللعبة اللي بقطع مدورة على لوح.",
   "w": [
    "",
    "Chequers is not the name of the game in English.",
    "Chickens are birds.",
    "Checkouts are in a shop."
   ]
  },
  {
   "id": "v12",
   "kind": "mc",
   "ctx": "To keep something in your mind",
   "q": "I do not ___ the day, but I remember the bus.",
   "o": [
    "remember",
    "remind",
    "memory",
    "memorise"
   ],
   "a": 0,
   "why": "Remember means to keep something in your mind.",
   "ar": "remember معناها تفضل في دماغك.",
   "w": [
    "",
    "Remind means to make somebody else remember.",
    "Memory is the noun, not the verb.",
    "Memorise means to learn by heart, which is a different action."
   ]
  }
 ]
};

window.LISTEN = {
 "title": {
  "en": "Listening: the first day of school",
  "ar": "الاستماع: أول يوم مدرسة"
 },
 "lead": {
  "en": "A new conversation, written for this session: the same class as Sessions 1 and 2, one week later, telling the class what they remember of their first day at school. It is not the deck's own recording, which is the book's Track 2.10 and which we do not have.",
  "ar": "محادثة جديدة، مكتوبة للجلسة دي: نفس الفصل بتاع الجلستين ١ و٢، بعد أسبوع، بيحكوا للفصل فاكرين إيه عن أول يوم مدرسة. وهي مش تسجيل الديك، اللي هو Track 2.10 بتاع الكتاب ومش موجود عندنا."
 },
 "src": {
  "en": "Recorded for this session, 90.11 seconds. The script and the measured times are in platform/audio-scripts/l5s3.txt. Book reference: Metro Student Book, Track 2.10.",
  "ar": "متسجلة للجلسة دي، ٩٠٫١١ ثانية. السكربت والتوقيتات المقيسة في platform/audio-scripts/l5s3.txt. مرجع الكتاب: Metro Student Book، Track 2.10."
 },
 "people": {
  "Hoda": {
   "en": "Hoda, the teacher",
   "ar": "هدى، المدرسة"
  },
  "Omar": {
   "en": "Omar, a student",
   "ar": "عمر، طالب"
  },
  "Nadia": {
   "en": "Nadia, a student",
   "ar": "نادية، طالبة"
  },
  "Youssef": {
   "en": "Youssef, a student",
   "ar": "يوسف، طالب"
  }
 },
 "points": [
  {
   "id": "p1",
   "head": {
    "en": "Before you listen",
    "ar": "قبل ما تسمع"
   },
   "body": {
    "en": "Four people, one classroom, the same class as last week. Before you hear it, answer the deck's three questions: how many people speak, where they are, and what they are talking about.",
    "ar": "أربعة أشخاص، فصل واحد، نفس الفصل بتاع الأسبوع اللي فات. قبل ما تسمع، جاوب تلات أسئلة الديك: كام واحد بيتكلم، وفين هما، وبيتكلموا في إيه."
   },
   "phrase": "I was five. No, wait, I was six.",
   "line": "l02",
   "say": {
    "start": 9.45,
    "end": 18.23
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلام بيتوصل إزاي"
   },
   "body": {
    "en": "Listen for the correction, not the sentence. \"I was five\" runs straight on into \"no, wait, I was six\", and the second number is the true one.",
    "ar": "اسمع التصحيح، مش الجملة. \"I was five\" بتكمل على طول في \"no, wait, I was six\"، والرقم التاني هو الصح."
   },
   "phrase": "I was five. No, wait, I was six.",
   "line": "l14",
   "say": {
    "start": 66.99,
    "end": 71.89
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The whole conversation",
    "ar": "المحادثة كلها"
   },
   "body": {
    "en": "Now the whole thing, once, without stopping. Then answer the six questions.",
    "ar": "دلوقتي المحادثة كلها، مرة، من غير توقف. وبعدين جاوب الست أسئلة."
   },
   "phrase": "Actually, my cousin took me, because my sister was ill that week.",
   "line": "l08",
   "say": {
    "start": 40.71,
    "end": 46.34
   }
  }
 ],
 "dlg": {
  "audio": "l5s3-listen.mp3",
  "lines": [
   {
    "id": "l01",
    "who": "Hoda",
    "start": 2.0,
    "end": 8.95,
    "en": "Tonight: the first day of school. Not the whole year, just that one day. Omar?",
    "ar": "النهاردة: أول يوم مدرسة. مش السنة كلها، اليوم ده بس. يا عمر؟"
   },
   {
    "id": "l02",
    "who": "Omar",
    "start": 9.45,
    "end": 18.23,
    "en": "I remember my first day at primary school. I was five. No, wait, I was six, because my birthday is in October.",
    "ar": "فاكر أول يوم في الابتدائي. كنت خمسة. لأ، استنى، كنت ستة، لأن عيدي في أكتوبر."
   },
   {
    "id": "l03",
    "who": "Hoda",
    "start": 18.73,
    "end": 21.12,
    "en": "And what do you remember about that morning?",
    "ar": "وفاكر إيه عن الصبح ده؟"
   },
   {
    "id": "l04",
    "who": "Omar",
    "start": 21.62,
    "end": 30.14,
    "en": "Well, my mother walked me to the gate, and I did not want to go in. I held her hand for a long time.",
    "ar": "طيب، أمي ودتني للبوابة، وأنا مكنتش عايز أدخل. مسكت إيديها مدة طويلة."
   },
   {
    "id": "l05",
    "who": "Hoda",
    "start": 30.64,
    "end": 31.62,
    "en": "Nadia?",
    "ar": "نادية؟"
   },
   {
    "id": "l06",
    "who": "Nadia",
    "start": 32.62,
    "end": 38.64,
    "en": "I remember my bag more than the day. I mean, I remember the bag was blue, and it was bigger than me.",
    "ar": "فاكرة الشنطة أكتر من اليوم. يعني، فاكرة إن الشنطة كانت زرقا، وكانت أكبر مني."
   },
   {
    "id": "l07",
    "who": "Hoda",
    "start": 39.14,
    "end": 40.21,
    "en": "Did you go alone?",
    "ar": "رحت لوحدك؟"
   },
   {
    "id": "l08",
    "who": "Nadia",
    "start": 40.71,
    "end": 46.34,
    "en": "No. My sister took me. Actually, my cousin took me, because my sister was ill that week.",
    "ar": "لأ. أختي ودتني. في الحقيقة، بنت خالتي ودتني، لأن أختي كانت عيانة الأسبوع ده."
   },
   {
    "id": "l09",
    "who": "Hoda",
    "start": 46.84,
    "end": 48.53,
    "en": "Youssef, what about you?",
    "ar": "يوسف، وإنت؟"
   },
   {
    "id": "l10",
    "who": "Youssef",
    "start": 49.53,
    "end": 54.01,
    "en": "I went on the bus. I remember the bus, because I got on the wrong one on the way home.",
    "ar": "ركبت الأتوبيس. فاكر الأتوبيس، لأني ركبت الغلط وأنا راجع."
   },
   {
    "id": "l11",
    "who": "Hoda",
    "start": 54.51,
    "end": 55.69,
    "en": "What happened?",
    "ar": "حصل إيه؟"
   },
   {
    "id": "l12",
    "who": "Youssef",
    "start": 56.19,
    "end": 64.67,
    "en": "Well, I kept riding until the driver asked me where I lived. Then he called the school. I mean, he called the school first, and the school called my father.",
    "ar": "طيب، فضلت راكب لحد ما السواق سألني ساكن فين. وبعدين كلم المدرسة. يعني، كلم المدرسة الأول، والمدرسة كلمت أبويا."
   },
   {
    "id": "l13",
    "who": "Hoda",
    "start": 65.17,
    "end": 66.49,
    "en": "Were you frightened?",
    "ar": "خفت؟"
   },
   {
    "id": "l14",
    "who": "Youssef",
    "start": 66.99,
    "end": 71.89,
    "en": "No, wait, I was not frightened. I was only four, so I thought it was a trip.",
    "ar": "لأ، استنى، أنا مكنتش خايف. كان عندي أربع سنين بس، فافتكرتها رحلة."
   },
   {
    "id": "l15",
    "who": "Hoda",
    "start": 72.89,
    "end": 75.9,
    "en": "And you, Omar, did you like it in the end?",
    "ar": "وإنت يا عمر، عجبتك في الآخر؟"
   },
   {
    "id": "l16",
    "who": "Omar",
    "start": 76.4,
    "end": 82.42,
    "en": "I did. Actually, I liked the second day more, because I knew where to sit.",
    "ar": "عجبتني. في الحقيقة، عجبني اليوم التاني أكتر، لأني عرفت أقعد فين."
   },
   {
    "id": "l17",
    "who": "Hoda",
    "start": 83.42,
    "end": 88.1,
    "en": "Next week: what you do after class, and how you spend your evening.",
    "ar": "الأسبوع الجاي: بتعمل إيه بعد الكلاس، وبتقضي مساءك إزاي."
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "How many people speak, and where are they?",
   "o": [
    "Four, in the same classroom as last week",
    "Three, in a café",
    "Two, in an office",
    "Five, at a family lunch"
   ],
   "a": 0,
   "why": {
    "en": "Hoda, Omar, Nadia and Youssef all speak, in the same classroom.",
    "ar": "هدى وعمر ونادية ويوسف كلهم بيتكلموا، في نفس الفصل."
   }
  },
  {
   "id": "q2",
   "q": "How old was Omar when he started primary school?",
   "o": [
    "Six",
    "Five",
    "Four",
    "Seven"
   ],
   "a": 0,
   "why": {
    "en": "He says five, then corrects himself: no, wait, I was six, because his birthday is in October.",
    "ar": "بيقول خمسة وبعدين بيصحح: لأ، استنى، كنت ستة، لأن عيده في أكتوبر."
   }
  },
  {
   "id": "q3",
   "q": "What does Nadia remember most about that day?",
   "o": [
    "Her bag",
    "Her teacher",
    "The gate",
    "The playground"
   ],
   "a": 0,
   "why": {
    "en": "She says she remembers her bag more than the day.",
    "ar": "بتقول إنها فاكرة الشنطة أكتر من اليوم."
   }
  },
  {
   "id": "q4",
   "q": "Who took Nadia to school?",
   "o": [
    "Her cousin",
    "Her sister",
    "Her mother",
    "Her father"
   ],
   "a": 0,
   "why": {
    "en": "She says her sister took her, then corrects it: actually, my cousin took me.",
    "ar": "بتقول أختها ودتها، وبعدين بتصحح: في الحقيقة، بنت خالتي ودتني."
   }
  },
  {
   "id": "q5",
   "q": "What happened to Youssef on the way home?",
   "o": [
    "He got on the wrong bus",
    "He missed the bus",
    "He lost his bag",
    "He walked home alone"
   ],
   "a": 0,
   "why": {
    "en": "He says he got on the wrong bus on the way home.",
    "ar": "بيقول إنه ركب الأتوبيس الغلط وهو راجع."
   }
  },
  {
   "id": "q6",
   "q": "Who called Youssef's father?",
   "o": [
    "The school",
    "The bus driver",
    "His mother",
    "A neighbour"
   ],
   "a": 0,
   "why": {
    "en": "He says the driver called the school first, and the school called his father.",
    "ar": "بيقول السواق كلم المدرسة الأول، والمدرسة كلمت أبوه."
   }
  }
 ]
};

window.SHADOW = {
 "audio": "l5s3-listen.mp3",
 "minTakes": 1,
 "note": {
  "en": "Six lines from the listening, at their own timings in that file. The slow version of each line is a separate clip.",
  "ar": "ستة سطور من الاستماع، بتوقيتاتها في الملف. النسخة البطيئة من كل سطر تسجيل لوحده."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Omar",
   "slow": "l5s3-s01-slow.wav",
   "start": 9.45,
   "end": 18.23,
   "ref": "l02",
   "text": "I remember my first day at primary school. I was five. No, wait, I was six, because my birthday is in October.",
   "ar": "فاكر أول يوم في الابتدائي. كنت خمسة. لأ، استنى، كنت ستة، لأن عيدي في أكتوبر.",
   "tip": {
    "en": "The correction is one breath: \"five. No, wait, I was six.\" Do not stop between them.",
    "ar": "التصحيح بيتقال في نفس النفس: \"five. No, wait, I was six.\" متوقفش بينهم."
   }
  },
  {
   "id": "s02",
   "who": "Omar",
   "slow": "l5s3-s02-slow.wav",
   "start": 21.62,
   "end": 30.14,
   "ref": "l04",
   "text": "Well, my mother walked me to the gate, and I did not want to go in. I held her hand for a long time.",
   "ar": "طيب، أمي ودتني للبوابة، وأنا مكنتش عايز أدخل. مسكت إيديها مدة طويلة.",
   "tip": {
    "en": "Well opens the answer and is not stressed. The stress falls on gate and on long.",
    "ar": "well بتفتح الإجابة ومش عليها نبر. النبر على gate و long."
   }
  },
  {
   "id": "s03",
   "who": "Nadia",
   "slow": "l5s3-s03-slow.wav",
   "start": 32.62,
   "end": 38.64,
   "ref": "l06",
   "text": "I remember my bag more than the day. I mean, I remember the bag was blue, and it was bigger than me.",
   "ar": "فاكرة الشنطة أكتر من اليوم. يعني، فاكرة إن الشنطة كانت زرقا، وكانت أكبر مني.",
   "tip": {
    "en": "I mean is said quickly, like one word, and the correction after it is the important half.",
    "ar": "I mean بتتقال بسرعة، زي كلمة واحدة، والتصحيح بعدها هو النص المهم."
   }
  },
  {
   "id": "s04",
   "who": "Nadia",
   "slow": "l5s3-s04-slow.wav",
   "start": 40.71,
   "end": 46.34,
   "ref": "l08",
   "text": "No. My sister took me. Actually, my cousin took me, because my sister was ill that week.",
   "ar": "لأ. أختي ودتني. في الحقيقة، بنت خالتي ودتني، لأن أختي كانت عيانة الأسبوع ده.",
   "tip": {
    "en": "Actually starts the correction on a higher note, and cousin carries the stress.",
    "ar": "actually بتبدأ التصحيح بنبرة أعلى، و cousin عليها النبر."
   }
  },
  {
   "id": "s05",
   "who": "Youssef",
   "slow": "l5s3-s05-slow.wav",
   "start": 56.19,
   "end": 64.67,
   "ref": "l12",
   "text": "Well, I kept riding until the driver asked me where I lived. Then he called the school. I mean, he called the school first, and the school called my father.",
   "ar": "طيب، فضلت راكب لحد ما السواق سألني ساكن فين. وبعدين كلم المدرسة. يعني، كلم المدرسة الأول، والمدرسة كلمت أبويا.",
   "tip": {
    "en": "Three sentences, three stops. The last one corrects the order, so the stress moves to first.",
    "ar": "تلات جمل، وتلات وقفات. الأخيرة بتصحح الترتيب، فالنبر بيروح على first."
   }
  },
  {
   "id": "s06",
   "who": "Youssef",
   "slow": "l5s3-s06-slow.wav",
   "start": 66.99,
   "end": 71.89,
   "ref": "l14",
   "text": "No, wait, I was not frightened. I was only four, so I thought it was a trip.",
   "ar": "لأ، استنى، أنا مكنتش خايف. كان عندي أربع سنين بس، فافتكرتها رحلة.",
   "tip": {
    "en": "No, wait is fast and flat, and frightened is the longest word in the line.",
    "ar": "no, wait بسرعة وبنبرة مسطحة، و frightened أطول كلمة في السطر."
   }
  }
 ]
};

window.READING = {
 "title": {
  "en": "Reading: two first days in the same street",
  "ar": "القراءة: أول يومين في نفس الشارع"
 },
 "lead": {
  "en": "A new passage, written for this session. Two neighbours, one street, forty years apart, and the same first day of school told two ways.",
  "ar": "نص جديد، مكتوب للجلسة دي. جارين، شارع واحد، وبينهم أربعين سنة، ونفس أول يوم مدرسة بيتحكي بطريقتين."
 },
 "src": {
  "en": "Written for this session, not from the deck.",
  "ar": "مكتوب للجلسة دي، مش من الديك."
 },
 "passage": [
  "Adel and Hana grew up in the same street, forty years apart, and they have the same first day of school. Adel went in 1974. There was one school at the end of the street, one gate, and one bus that came twice a day. His mother walked him to the gate, and he held her hand until the bell rang. He did not remember the classroom. He remembered the bus, because he missed his stop on the way home and the driver took him back.",
  "Hana went in 2014. The school was in a taller building on the main road, and she went on a bus with twenty other children. She says the day was easy, but the bag was not: it was blue, and it was bigger than her. She corrected herself twice while she told me the story, once about the colour and once about who took her, and both times she used the same four words her mother uses: no, wait, actually, I mean. Adel says nobody corrected themselves in 1974. Hana says he only remembers the bus, and that a bus is not a first day."
 ],
 "pass": 0.7,
 "personal": {
  "q": {
   "en": "Now write about yourself, in four sentences: how you got to school on your first day, who took you or whether you went alone, one thing you remember better than the day itself, and one thing in that memory you would correct if you told it again.",
   "ar": "اكتب عن نفسك في أربع جمل: وصلت المدرسة إزاي أول يوم، ومين ودّاك أو رحت لوحدك، وحاجة واحدة فاكرها أكتر من اليوم نفسه، وحاجة في الذكرى دي كنت هتصححها لو حكيتها تاني."
  },
  "model": {
   "en": "I went to school on the bus, and my father took me to the stop. I remember the stop better than the classroom. It was raining, I mean, it was cold and grey. I would correct the weather if I told it again, because it was not raining.",
   "ar": "أنا رحت المدرسة بالأتوبيس، وأبويا وداني للموقف. فاكر الموقف أكتر من الفصل. كان بتمطر، يعني، كان برد ورمادي. كنت هصحح الجو لو حكيتها تاني، لأنه مكنش بيمطر."
  }
 },
 "qs": [
  {
   "id": "r1",
   "q": "When did Adel start school?",
   "o": [
    "In 1974",
    "In 2014",
    "Forty years ago",
    "In the same year as Hana"
   ],
   "a": 0,
   "why": {
    "en": "The passage says Adel went in 1974.",
    "ar": "النص بيقول إن عادل راح سنة ١٩٧٤."
   }
  },
  {
   "id": "r2",
   "q": "What does Adel remember about that day?",
   "o": [
    "The bus",
    "The classroom",
    "The teacher",
    "The bell"
   ],
   "a": 0,
   "why": {
    "en": "He says he did not remember the classroom, and he remembered the bus.",
    "ar": "بيقول إنه مش فاكر الفصل، وفاكر الأتوبيس."
   }
  },
  {
   "id": "r3",
   "q": "Why did the driver take Adel back?",
   "o": [
    "He missed his stop",
    "He lost his bag",
    "He was ill",
    "He got on the wrong bus"
   ],
   "a": 0,
   "why": {
    "en": "He missed his stop on the way home.",
    "ar": "فات عليه موقفه وهو راجع."
   }
  },
  {
   "id": "r4",
   "q": "What does Hana remember better than the day?",
   "o": [
    "Her bag",
    "Her teacher",
    "The bus",
    "The building"
   ],
   "a": 0,
   "why": {
    "en": "She says the day was easy, but the bag was not.",
    "ar": "بتقول إن اليوم كان سهل، لكن الشنطة لأ."
   }
  },
  {
   "id": "r5",
   "q": "How many times did Hana correct herself while telling the story?",
   "o": [
    "Twice",
    "Once",
    "Three times",
    "She did not correct herself"
   ],
   "a": 0,
   "why": {
    "en": "The passage says she corrected herself twice, once about the colour and once about who took her.",
    "ar": "النص بيقول إنها صححت نفسها مرتين، مرة في اللون ومرة في اللي ودّاها."
   }
  },
  {
   "id": "r6",
   "q": "What is Adel's opinion of Hana's story?",
   "o": [
    "That a bus is not a first day",
    "That it is the same as his",
    "That she remembered it wrongly",
    "That the school was better"
   ],
   "a": 0,
   "why": {
    "en": "He says she only remembers the bus, and a bus is not a first day.",
    "ar": "بيقول إنها فاكرة الأتوبيس بس، والأتوبيس مش أول يوم."
   }
  }
 ]
};

window.WRITING = {
 "title": {
  "en": "Writing: my first day, and the correction",
  "ar": "الكتابة: أول يوم ليا، والتصحيح"
 },
 "lead": {
  "en": "Write six sentences about your own first day at school, forty to seventy words, and correct one thing in it with I mean or actually.",
  "ar": "اكتب ست جمل عن أول يوم مدرسة عندك، من أربعين لسبعين كلمة، وصحح حاجة واحدة فيها بـ I mean أو actually."
 },
 "min": 40,
 "max": 70,
 "must": [
  "how you got to school, in the past simple",
  "one sentence with was or were",
  "one correction with I mean, actually, well or no, wait",
  "one sentence about how you felt that day"
 ],
 "rubric": [
  "Six sentences that hold together as one short memory.",
  "The past simple all the way through, with did for the questions.",
  "One correction that changes a fact, not the whole sentence.",
  "The feelings sentence says how you felt, not what you did."
 ],
 "model": "I started school in a small town, and my mother took me on the first day. I was six, no, wait, I was five, because my birthday is in November. The gate was green and the yard was full of children. I was frightened for ten minutes and then I was not. Actually, I cried at the gate, and my mother told me later that she cried too.",
 "checklist": [
  "Did you write six sentences?",
  "Is every verb in the past simple?",
  "Is there one correction with I mean, actually, well or no, wait?",
  "Does the last sentence say how you felt?"
 ]
};

window.SPEAKING = {
 "title": {
  "en": "Speaking: your first day, and the people around it",
  "ar": "التحدث: أول يوم ليك، والناس اللي حواليه"
 },
 "lead": {
  "en": "One minute for each question, and answer in the past. The last question asks you to correct yourself on purpose.",
  "ar": "دقيقة لكل سؤال، وجاوب بالماضي. آخر سؤال بيطلب منك تصحح نفسك عن قصد."
 },
 "need": 60,
 "prompts": [
  "How did you get to school on your first day, and who went with you?",
  "What do you remember better than the day itself?",
  "Who was your first teacher, and what was she or he like?",
  "Did you like school in the first week? Why?",
  "Tell the class one memory of that day, and correct one word in it out loud with I mean or actually."
 ]
};

window.RETRIEVAL = {
 "title": {
  "en": "Spaced retrieval",
  "ar": "الاسترجاع المتباعد"
 },
 "intro": {
  "en": "Language from the levels before this one, in sentences it has never been in. Answer from memory first: the reasons come after you answer.",
  "ar": "لغة من المستويات اللي قبل كده، في جمل عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد ما تجاوب."
 },
 "sourceLine": {
  "en": "Levels 2, 3 and 4",
  "ar": "المستويات ٢ و٣ و٤"
 },
 "pools": {
  "d1": {
   "items": [
    {
     "id": "d1a",
     "q": "\"She ___ to work by bus every day.\"",
     "o": [
      "goes",
      "go",
      "going",
      "is go"
     ],
     "a": 0,
     "why": {
      "en": "She is third person, so the present simple verb takes -es.",
      "ar": "she شخص تالت، فالفعل بياخد es."
     }
    },
    {
     "id": "d1b",
     "q": "\"I ___ my homework before dinner, and my brother never does his.\"",
     "o": [
      "always do",
      "do always",
      "am always do",
      "always doing"
     ],
     "a": 0,
     "why": {
      "en": "A frequency adverb goes before the main verb.",
      "ar": "ظرف التكرار بيجي قبل الفعل الأساسي."
     }
    },
    {
     "id": "d1c",
     "q": "\"We ___ visit my grandmother next Friday; my mother has the tickets.\"",
     "o": [
      "are going to",
      "go to",
      "going",
      "will to"
     ],
     "a": 0,
     "why": {
      "en": "A plan already decided takes be going to.",
      "ar": "الخطة اللي اتقررت بتاخد be going to."
     }
    },
    {
     "id": "d1d",
     "q": "\"He can ___ very fast, but he can't swim.\"",
     "o": [
      "run",
      "runs",
      "running",
      "to run"
     ],
     "a": 0,
     "why": {
      "en": "After can the verb stays in its base form.",
      "ar": "بعد can الفعل بيفضل في شكله الأساسي."
     }
    }
   ]
  },
  "d3": {
   "items": [
    {
     "id": "d3a",
     "q": "\"Right now she ___ dinner, so she can't answer the phone.\"",
     "o": [
      "is cooking",
      "cooks",
      "cook",
      "cooking"
     ],
     "a": 0,
     "why": {
      "en": "Right now needs the present continuous.",
      "ar": "right now بتحتاج المضارع المستمر."
     }
    },
    {
     "id": "d3b",
     "q": "\"How ___ do you go to the club?\" \"Twice a week.\"",
     "o": [
      "often",
      "many",
      "much",
      "long"
     ],
     "a": 0,
     "why": {
      "en": "How often asks about frequency.",
      "ar": "how often بتسأل عن التكرار."
     }
    },
    {
     "id": "d3c",
     "q": "\"My brother is a good driver: he drives very ___.\"",
     "o": [
      "carefully",
      "careful",
      "carefulness",
      "care"
     ],
     "a": 0,
     "why": {
      "en": "A verb is described by an adverb.",
      "ar": "الفعل بيتوصف بظرف."
     }
    },
    {
     "id": "d3d",
     "q": "\"There ___ some milk in the fridge, but there aren't any eggs.\"",
     "o": [
      "is",
      "are",
      "be",
      "been"
     ],
     "a": 0,
     "why": {
      "en": "Milk is uncountable, so it takes there is.",
      "ar": "milk غير معدود، فبياخد there is."
     }
    }
   ]
  },
  "d6": {
   "items": [
    {
     "id": "d6a",
     "q": "\"She is the ___ student in the class: she always finishes first.\"",
     "o": [
      "fastest",
      "faster",
      "fast",
      "most fast"
     ],
     "a": 0,
     "why": {
      "en": "One person against the whole class takes the superlative.",
      "ar": "شخص واحد مقابل الفصل كله بياخد التفضيل."
     }
    },
    {
     "id": "d6b",
     "q": "\"I have lived in this street ___ 2019.\"",
     "o": [
      "since",
      "for",
      "from",
      "during"
     ],
     "a": 0,
     "why": {
      "en": "Since goes with the point the time started.",
      "ar": "since بتيجي مع نقطة بداية الوقت."
     }
    },
    {
     "id": "d6c",
     "q": "\"If it ___ tomorrow, we will stay at home.\"",
     "o": [
      "rains",
      "will rain",
      "rained",
      "is rain"
     ],
     "a": 0,
     "why": {
      "en": "After if, the present simple carries the future meaning.",
      "ar": "بعد if المضارع البسيط بيحمل معنى المستقبل."
     }
    },
    {
     "id": "d6d",
     "q": "\"He told me he ___ tired, and then he went home.\"",
     "o": [
      "was",
      "is",
      "were",
      "be"
     ],
     "a": 0,
     "why": {
      "en": "After told, the past is reported in the past.",
      "ar": "بعد told الماضي بيتبلغ بالماضي."
     }
    }
   ]
  }
 },
 "reading": {
  "from": {
   "en": "Level 4",
   "ar": "المستوى ٤"
  },
  "text": [
   "Samir and his sister Hoda grew up in the same flat and went to the same school, and they remember it differently. Samir says the school was strict and the teachers were hard. Hoda says he only remembers the teachers who shouted, and that most of them were kind. They agree that the science teacher was the best, because she explained everything twice."
  ],
  "qs": [
   {
    "id": "rr1",
    "q": "Where did Samir and Hoda grow up?",
    "o": [
     "In the same flat",
     "In different towns",
     "In Cairo",
     "With their grandmother"
    ],
    "a": 0,
    "why": {
     "en": "The text says they grew up in the same flat.",
     "ar": "النص بيقول إنهم كبروا في نفس الشقة."
    }
   },
   {
    "id": "rr2",
    "q": "Why do they remember the school differently?",
    "o": [
     "He remembers the strict teachers, she remembers the kind ones",
     "They went to different schools",
     "She was younger than him",
     "He left the school early"
    ],
    "a": 0,
    "why": {
     "en": "Samir remembers the strict teachers; Hoda says he only remembers the ones who shouted.",
     "ar": "سمير فاكر المدرسين الصارمين؛ هدى بتقول إنه فاكر بس اللي كانوا بيزعقوا."
    }
   },
   {
    "id": "rr3",
    "q": "Who was the best teacher, and why?",
    "o": [
     "The science teacher, because she explained everything twice",
     "The maths teacher, because he was strict",
     "The history teacher, because she was kind",
     "Nobody; they disagree"
    ],
    "a": 0,
    "why": {
     "en": "They agree that the science teacher was the best because she explained everything twice.",
     "ar": "الاتنين متفقين إن مدرسة العلوم كانت الأحسن لأنها كانت تشرح كل حاجة مرتين."
    }
   }
  ]
 }
};

window.PREP = {
 "title": {
  "en": "Preparation for the next session",
  "ar": "تحضير للجلسة الجاية"
 },
 "next": {
  "level": 5,
  "session": 4,
  "title": {
   "en": "After class, and what you do for a living",
   "ar": "بعد الكلاس، وبتشتغل إيه"
  }
 },
 "pass": 0.7,
 "marks": [
  "usually",
  "how often",
  "for a living",
  "i mean"
 ],
 "readingTitle": {
  "en": "The conversation: two colleagues after class",
  "ar": "المحادثة: زميلتين بعد الكلاس"
 },
 "errorNote": {
  "en": "This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.",
  "ar": "ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني."
 },
 "vocab": [
  {
   "en": "after class",
   "ar": "بعد الكلاس",
   "pct": 100,
   "ex": "What do you usually do after class?",
   "def": "In the time that follows the lesson.",
   "src": "session"
  },
  {
   "en": "usually",
   "ar": "عادةً",
   "pct": 100,
   "ex": "I usually walk home after class.",
   "def": "Most of the time, but not every time. It goes before the verb.",
   "src": "session"
  },
  {
   "en": "sometimes",
   "ar": "أحيانًا",
   "pct": 100,
   "ex": "I sometimes meet a friend for coffee.",
   "def": "On some days, not on most days.",
   "src": "session"
  },
  {
   "en": "how often",
   "ar": "كل قد إيه",
   "pct": 100,
   "ex": "How often do you go to the gym?",
   "def": "The question you ask about the number of times.",
   "src": "session"
  },
  {
   "en": "twice a week",
   "ar": "مرتين في الأسبوع",
   "pct": 100,
   "ex": "I go twice a week, on Monday and Thursday.",
   "def": "Two times in one week.",
   "src": "session"
  },
  {
   "en": "for a living",
   "ar": "لكسب العيش",
   "pct": 100,
   "ex": "What do you do for a living?",
   "def": "The question about your job.",
   "src": "session"
  },
  {
   "en": "job",
   "ar": "شغل/وظيفة",
   "pct": 100,
   "ex": "She has a new job in a bank.",
   "def": "The work somebody does for money.",
   "src": "session"
  },
  {
   "en": "I mean",
   "ar": "يعني",
   "pct": 100,
   "ex": "Do you have a job in the evening? I mean, do you work after class?",
   "def": "Said when you clarify what you have just said.",
   "src": "session"
  }
 ],
 "quiz": [
  {
   "id": "p1",
   "q": "\"I ___ walk home after class, but not every day.\"",
   "o": [
    "usually",
    "usual",
    "used",
    "using"
   ],
   "a": 0,
   "why": {
    "en": "Usually is the adverb, and it goes before the verb.",
    "ar": "usually هي الظرف، وبتيجي قبل الفعل."
   }
  },
  {
   "id": "p2",
   "q": "\"___ do you go to the gym? Twice a week.\"",
   "o": [
    "How often",
    "How many",
    "How much",
    "How long"
   ],
   "a": 0,
   "why": {
    "en": "Twice a week answers how often.",
    "ar": "twice a week بترد على how often."
   }
  },
  {
   "id": "p3",
   "q": "\"What do you do ___ a living?\"",
   "o": [
    "for",
    "of",
    "in",
    "by"
   ],
   "a": 0,
   "why": {
    "en": "The phrase is for a living.",
    "ar": "التعبير هو for a living."
   }
  },
  {
   "id": "p4",
   "q": "\"She works in a bank, I ___, in an office.\"",
   "o": [
    "mean",
    "meant",
    "meaning",
    "means"
   ],
   "a": 0,
   "why": {
    "en": "I mean is the fixed expression, and the verb does not change.",
    "ar": "I mean تعبير ثابت، والفعل ما بيتغيرش."
   }
  },
  {
   "id": "p5",
   "q": "\"I ___ meet a friend for coffee, but not often.\"",
   "o": [
    "sometimes",
    "some time",
    "sometime",
    "some times"
   ],
   "a": 0,
   "why": {
    "en": "Sometimes is the adverb of frequency.",
    "ar": "sometimes هو ظرف التكرار."
   }
  }
 ],
 "dialogue": [
 {
  "who": "Nour",
  "text": "Hana, what do you usually do after class?",
  "ar": "هنا، بتعملي إيه عادةً بعد الكلاس؟",
  "audio": "prep-l5s3-s01.mp3"
 },
 {
  "who": "Hana",
  "text": "I usually go straight home, but sometimes I meet a friend for coffee near the station.",
  "ar": "عادةً بروح على طول البيت، بس أحيانًا بقابل صاحبتي على قهوة جنب المحطة.",
  "audio": "prep-l5s3-s02.mp3"
 },
 {
  "who": "Nour",
  "text": "How often do you go?",
  "ar": "بتروحي كل قد إيه؟",
  "audio": "prep-l5s3-s03.mp3"
 },
 {
  "who": "Hana",
  "text": "Twice a week, on Monday and Thursday. I mean, not every week. Some weeks I am too tired.",
  "ar": "مرتين في الأسبوع، الاتنين والخميس. يعني، مش كل أسبوع. فيه أسابيع بكون تعبانة أوي.",
  "audio": "prep-l5s3-s04.mp3"
 },
 {
  "who": "Nour",
  "text": "And what do you do for a living? I mean, do you work in the evening as well?",
  "ar": "وبتشتغلي إيه؟ يعني، بتشتغلي بالليل كمان؟",
  "audio": "prep-l5s3-s05.mp3"
 },
 {
  "who": "Hana",
  "text": "I work in a small office, and I finish at five. My brother works at night, so we meet at the weekend instead.",
  "ar": "بشتغل في مكتب صغير، وبخلص الساعة خمسة. أخويا بيشتغل بالليل، فبنقابل بعض في الويك إند بدل كده.",
  "audio": "prep-l5s3-s06.mp3"
 }

 ],
 "readQ": {
  "q": "How often does Hana meet her friend, and what does she correct about it?",
  "o": [
   "Twice a week, but not every week",
   "Every day, but not in the morning",
   "Once a month, but not in the winter",
   "Twice a month, but not in the summer"
  ],
  "a": 0,
  "why": {
   "en": "She says twice a week, then corrects herself: I mean, not every week.",
   "ar": "بتقول مرتين في الأسبوع، وبعدين بتصحح: يعني، مش كل أسبوع."
  }
 },
 "dialoguePending": false,
 "wordsAudio": false,
 "video": {
  "file": "l5s3-prep.mp4",
  "poster": "l5s3-prep-poster.jpg",
  "covers": [
   {
    "en": "the title: before Session 4, after class and what you do",
    "ar": "العنوان: قبل الجلسة ٤، بعد الكلاس وبتشتغل إيه"
   },
   {
    "en": "usually goes before the verb, and the verb stays plain",
    "ar": "usually بتيجي قبل الفعل، والفعل بيفضل في أصله"
   },
   {
    "en": "sometimes, often and never sit in the same place",
    "ar": "sometimes و often و never بيقعدوا في نفس المكان"
   },
   {
    "en": "how often, answered with twice a week, once a month, every evening",
    "ar": "how often، وبيترد عليها بـ twice a week و once a month و every evening"
   },
   {
    "en": "what do you do for a living asks about your job",
    "ar": "what do you do for a living بتسأل عن شغلك"
   },
   {
    "en": "I mean, when you clarify what you have just said",
    "ar": "I mean، لما توضح اللي قلته"
   }
  ]
 },
 "videoQs": [
  {
   "id": "v1",
   "q": "Where does usually go in the sentence?",
   "o": [
    "Before the verb",
    "After the verb",
    "At the end",
    "Nowhere, it is not used"
   ],
   "a": 0,
   "why": {
    "en": "The video says usually goes before the verb.",
    "ar": "الفيديو بيقول إن usually بتيجي قبل الفعل."
   }
  },
  {
   "id": "v2",
   "q": "How does the video answer how often?",
   "o": [
    "Twice a week, once a month, every evening",
    "Yesterday, today, tomorrow",
    "Two, three, four",
    "Very often, a little"
   ],
   "a": 0,
   "why": {
    "en": "It gives twice a week, once a month and every evening.",
    "ar": "بيقول twice a week و once a month و every evening."
   }
  },
  {
   "id": "v3",
   "q": "What does what do you do for a living ask about?",
   "o": [
    "Your job",
    "Your family",
    "Your town",
    "Your age"
   ],
   "a": 0,
   "why": {
    "en": "The video says it asks about your job.",
    "ar": "الفيديو بيقول إنها بتسأل عن شغلك."
   }
  },
  {
   "id": "v4",
   "q": "What does the video ask you to bring to the next session?",
   "o": [
    "One sentence about what you usually do after class",
    "A photograph of your job",
    "A list of ten jobs",
    "A recording of your voice"
   ],
   "a": 0,
   "why": {
    "en": "It asks for one sentence about what you usually do after class.",
    "ar": "بيطلب جملة واحدة عن اللي بتعمله عادةً بعد الكلاس."
   }
  }
 ]
};
