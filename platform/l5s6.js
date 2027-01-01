/* Level 5 Session 6 - Going away.
   The deck is "Session5 (2).pptx" in the Level 5 folder, 15 slides, whose title
   slide says SESSION 5 but whose material is Session 6's: the echo-question
   homework check, then Unit 7 Going away - the airport, what you do before a
   trip, the listening about Rita's trip, and the travel discussion. Built as
   Session 6 on that basis.
   The deck's Baamboozle game and its Kahoot link do not survive the
   no-external-link rule: both are rebuilt here as the session's own scored
   tasks. The listening is the session's own (98.00 s), with six slow shadow
   clips and the preparation video for Session 7 (six cards). The script they
   came from is audio-scripts/l5s6.txt. The audio is not recorded yet, so this
   session is in levels.js as a deck, not built, and no student can open it.
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'l5s6';
window.SESSION_N = 6;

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
   "en": "The deck's own Unit 7 page: going away.",
   "ar": "صفحة الوحدة ٧ في الديك: السفر."
  },
  "ask": [
   "Say what you can see at an airport, and what each place is for.",
   "Talk about a plan with going to, and about a decision you make now with will.",
   "Say what you have to do before a trip.",
   "Follow a listening about somebody's trip and answer questions about it."
  ],
  "tell": [
   {
    "en": "By the end you tell the class about a trip you are going to take, in five sentences, and answer three questions about it.",
    "ar": "في الآخر بتحكي للفصل عن رحلة هتعملها، في خمس جمل، وبتجاوب تلات أسئلة عنها."
   }
  ]
 },
 {
  "id": "checkhw",
  "type": "class",
  "src": "deck homework check",
  "title": {
   "en": "Homework check: echo questions",
   "ar": "تصحيح الواجب: الأسئلة التكرارية"
  },
  "lead": {
   "en": "The deck's own six echo questions from last session's page. Read each one, then say which word the speaker did not hear.",
   "ar": "ست أسئلة تكرارية من صفحة الجلسة اللي فاتت. اقرا كل واحد، وبعدين قول الكلمة اللي المتكلم ماسمعهاش."
  },
  "ask": [
   "Excuse me, did you say left side?",
   "I'm sorry, did you say on the left?",
   "Excuse me, at what time?",
   "9:05, did you say?",
   "Excuse me, did you say bookstore?",
   "I'm sorry, there's a pet shop where?"
  ],
  "tell": [
   {
    "en": "Each one repeats the part that was missed and adds the question word at the end. Say the pair out loud: the phrase, then the question.",
    "ar": "كل واحد بيعيد الجزء اللي فات وأداة الاستفهام في الآخر. قول الاتنين بصوت عالي: الجملة، وبعدين السؤال."
   }
  ]
 },
 {
  "id": "goingto",
  "type": "grammar",
  "src": "deck Unit 7",
  "title": {
   "en": "Going to, for a plan",
   "ar": "going to، للخطة"
  },
  "lead": {
   "en": "The deck's examples, then four questions under this card.",
   "ar": "أمثلة الديك، وبعدين أربع أسئلة تحت الكارت."
  },
  "rows": [
   {
    "q": "I'm going to visit my sister in Turkey.",
    "a": "A plan you have already decided."
   },
   {
    "q": "She is going to work, so I will be alone in the day.",
    "a": "Going to for the plan, will for what will happen as a result."
   },
   {
    "q": "Are you going to pack tonight?",
    "a": "The question puts are before you, and going to stays together."
   },
   {
    "q": "I'm not going to take a big bag.",
    "a": "The negative puts not after am, is or are."
   }
  ],
  "qs": [
   {
    "id": "s1",
    "q": "\"I ___ visit my sister in July.\"",
    "o": [
     "am going to",
     "go to",
     "am go to",
     "going to"
    ],
    "a": 0,
    "why": {
     "en": "A decided plan takes am going to.",
     "ar": "الخطة المقررة بتاخد am going to."
    }
   },
   {
    "id": "s2",
    "q": "\"___ you going to pack tonight?\"",
    "o": [
     "Are",
     "Do",
     "Will",
     "Have"
    ],
    "a": 0,
    "why": {
     "en": "The question puts are before you, and going to stays together.",
     "ar": "السؤال بيحط are قبل you، و going to بتفضل مع بعض."
    }
   },
   {
    "id": "s3",
    "q": "\"I'm ___ going to take a big bag.\"",
    "o": [
     "not",
     "no",
     "don't",
     "haven't"
    ],
    "a": 0,
    "why": {
     "en": "The negative puts not after am.",
     "ar": "النفي بيحط not بعد am."
    }
   },
   {
    "id": "s4",
    "q": "\"She is going to work, so I ___ be alone in the day.\"",
    "o": [
     "will",
     "am going",
     "going to",
     "be"
    ],
    "a": 0,
    "why": {
     "en": "A result you decide as you speak takes will.",
     "ar": "النتيجة اللي بتقررها وانت بتتكلم بتاخد will."
    }
   }
  ],
  "rules": [
   {
    "en": "Decided before you speak: going to. Decided as you speak: will.",
    "ar": "مقررة قبل ما تتكلم: going to. بتقرر وانت بتتكلم: will."
   },
   {
    "en": "After going to the verb stays plain: going to pack, going to visit.",
    "ar": "بعد going to الفعل بيفضل في أصله: going to pack و going to visit."
   },
   {
    "en": "The question: are you going to ...? The negative: I'm not going to ...",
    "ar": "السؤال: are you going to ...؟ والنفي: I'm not going to ..."
   }
  ]
 },
 {
  "id": "beforetrip",
  "type": "class",
  "src": "deck before a trip",
  "title": {
   "en": "Before a trip: what you have to do",
   "ar": "قبل السفر: لازم تعمل إيه"
  },
  "lead": {
   "en": "The deck's own page asks what you do before a trip. Answer with have to and need to.",
   "ar": "صفحة الديك بتسأل بتعمل إيه قبل السفر. جاوب بـ have to و need to."
  },
  "ask": [
   "Before a trip I have to ___ (book / pack / check / print).",
   "What do you have to do the night before a flight?",
   "What do you never do before a trip, and why?"
  ],
  "tell": [
   {
    "en": "Use have to for the things you cannot avoid, and need to for the things you must remember.",
    "ar": "استخدم have to للحاجات اللي مفيش منها فكاك، و need to للحاجات اللي لازم تفتكرها."
   }
  ]
 },
 {
  "id": "airport",
  "type": "class",
  "src": "deck what can you see",
  "title": {
   "en": "At the airport: what you can see",
   "ar": "في المطار: تشوف إيه"
  },
  "lead": {
   "en": "The deck's picture page. Name each place at the airport and say what you do there, in order.",
   "ar": "صفحة الصور في الديك. سمي كل مكان في المطار وقول بتعمل فيه إيه، بالترتيب."
  },
  "ask": [
   "The check-in desk, the security gate, the departure gate, the passport control, the baggage belt.",
   "Put them in the order you meet them when you fly.",
   "Which one takes the longest, and why?"
  ],
  "tell": [
   {
    "en": "Say the order out loud, then say what happens at each one in one sentence: at check-in you give your bag and get your boarding pass.",
    "ar": "قول الترتيب بصوت عالي، وبعدين قول بيحصل إيه في كل واحد في جملة: في التشيك إن بتدي شنطتك وتاخد البوردننج باس."
   }
  ]
 },
 {
  "id": "travel",
  "type": "class",
  "src": "deck discussion",
  "title": {
   "en": "Discuss: travel",
   "ar": "ناقش: السفر"
  },
  "lead": {
   "en": "The deck's discussion page. Answer each question, then ask a follow-up.",
   "ar": "صفحة المناقشة في الديك. جاوب كل سؤال، وبعدين اسأل سؤال تابع."
  },
  "ask": [
   "Do you prefer to plan a trip, or to decide when you get there?",
   "What is the first thing you do when you arrive in a new city?",
   "Have you ever missed a flight or a train? What happened?"
  ],
  "tell": [
   {
    "en": "Answer in full sentences with a reason, and use going to or will at least once in each answer.",
    "ar": "جاوب بجمل كاملة وبسبب، واستخدم going to أو will مرة على الأقل في كل إجابة."
   }
  ]
 },
 {
  "id": "home",
  "type": "home",
  "src": "deck homework",
  "title": {
   "en": "Tasks at home",
   "ar": "مهام المنزل"
  },
  "days": [
   {
    "d": {
     "en": "Day 1",
     "ar": "اليوم الأول"
    },
    "t": [
     {
      "en": "Words: the twelve travel words of the session, each one in a sentence.",
      "ar": "كلمات: الاتناشر كلمة بتوع السفر، كل واحدة في جملة."
     },
     {
      "en": "Write five sentences about a trip you are going to take, using going to each time.",
      "ar": "اكتب خمس جمل عن رحلة هتعملها، بـ going to كل مرة."
     }
    ]
   },
   {
    "d": {
     "en": "Day 2",
     "ar": "اليوم الثاني"
    },
    "t": [
     {
      "en": "Write the six sentences from the writing part: the trip, the plan, and what you have to do first.",
      "ar": "اكتب الست جمل بتوع جزء الكتابة: الرحلة، والخطة، واللي لازم تعمله الأول."
     },
     {
      "en": "Say the airport order out loud from memory: check-in, security, passport control, gate.",
      "ar": "قول ترتيب المطار من ذاكرتك: التشيك إن، والتأمين، والجوازات، والبوابة."
     }
    ]
   }
  ]
 }
];

window.PRACTICE = {
 "pass": 0.7,
 "draw": 15,
 "gIntro": {
  "en": "Going to, will, have to, and the airport",
  "ar": "going to و will و have to، والمطار"
 },
 "gBody": {
  "en": "Every item here tests the session's own grammar: going to for a decided plan, will for a result, have to and need to, and the phrases of a journey.",
  "ar": "كل سؤال هنا على قواعد الجلسة: going to للخطة المقررة، و will للنتيجة، و have to و need to، وتعبيرات السفر."
 },
 "vIntro": {
  "en": "The travel words, in new sentences",
  "ar": "كلمات السفر، في جمل جديدة"
 },
 "vBody": {
  "en": "Every item here tests one of the session's own words: passport, flight, pack, hand luggage, check in, boarding pass, baggage belt, security, hotel, coast, away and come back, in sentences that are not the lecture's.",
  "ar": "كل سؤال هنا على كلمة من كلمات الجلسة: passport و flight و pack و hand luggage و check in و boarding pass و baggage belt و security و hotel و coast و away و come back، في جمل مش بتاعة المحاضرة."
 },
 "bank": [
  {
   "id": "g1",
   "kind": "mc",
   "ctx": "A plan",
   "q": "\"I ___ visit my sister in Turkey.\"",
   "o": [
    "am going to",
    "go to",
    "am go to",
    "going to"
   ],
   "a": 0,
   "why": "A plan already decided takes am going to.",
   "ar": "الخطة المقررة بتاخد am going to.",
   "w": [
    "",
    "Go to is the present simple, for a habit.",
    "Am go to is not a form.",
    "Going to needs am before it."
   ]
  },
  {
   "id": "g2",
   "kind": "mc",
   "ctx": "The question",
   "q": "\"___ you going to pack tonight?\"",
   "o": [
    "Are",
    "Do",
    "Will",
    "Have"
   ],
   "a": 0,
   "why": "The question puts are before you.",
   "ar": "السؤال بيحط are قبل you.",
   "w": [
    "",
    "Do needs a plain verb, and going is not one.",
    "Will cannot come before going to.",
    "Have needs a third form after it."
   ]
  },
  {
   "id": "g3",
   "kind": "mc",
   "ctx": "The negative",
   "q": "\"I'm ___ going to take a big bag.\"",
   "o": [
    "not",
    "no",
    "don't",
    "haven't"
   ],
   "a": 0,
   "why": "The negative puts not after am.",
   "ar": "النفي بيحط not بعد am.",
   "w": [
    "",
    "No needs a noun after it.",
    "Don't needs a plain verb.",
    "Haven't needs a third form."
   ]
  },
  {
   "id": "g4",
   "kind": "mc",
   "ctx": "The result",
   "q": "\"She is going to work, so I ___ be alone in the day.\"",
   "o": [
    "will",
    "am going",
    "going to",
    "be"
   ],
   "a": 0,
   "why": "A result decided as you speak takes will.",
   "ar": "النتيجة اللي بتتقرر وانت بتتكلم بتاخد will.",
   "w": [
    "",
    "Am going needs to after it.",
    "Going to needs am before it.",
    "Be alone needs will before it here."
   ]
  },
  {
   "id": "g5",
   "kind": "mc",
   "ctx": "Before a trip",
   "q": "\"I ___ check my passport before I book anything.\"",
   "o": [
    "have to",
    "has to",
    "having to",
    "am have to"
   ],
   "a": 0,
   "why": "I takes have to.",
   "ar": "I بتاخد have to.",
   "w": [
    "",
    "Has to goes with he, she and it.",
    "Having to needs a form of be.",
    "Am have to is not a form."
   ]
  },
  {
   "id": "g6",
   "kind": "mc",
   "ctx": "What you must remember",
   "q": "\"You ___ to print your boarding pass.\"",
   "o": [
    "need",
    "needs",
    "needing",
    "needed to"
   ],
   "a": 0,
   "why": "You takes need to.",
   "ar": "you بتاخد need to.",
   "w": [
    "",
    "Needs goes with he, she and it.",
    "Needing needs a form of be.",
    "Needed to is the past, and this is about now."
   ]
  },
  {
   "id": "g7",
   "kind": "mc",
   "ctx": "The arrangement",
   "q": "\"I ___ the ticket in March, and I still have it.\"",
   "o": [
    "booked",
    "book",
    "am booking",
    "have book"
   ],
   "a": 0,
   "why": "A finished action at a finished time takes the past simple.",
   "ar": "حدث خلص في وقت معروف بياخد الماضي البسيط.",
   "w": [
    "",
    "Book is the present.",
    "Am booking is happening now.",
    "Have book is not a form."
   ]
  },
  {
   "id": "g8",
   "kind": "mc",
   "ctx": "At the airport",
   "q": "\"You give your bag at the ___ desk.\"",
   "o": [
    "check-in",
    "checking-in",
    "checked-in",
    "check in"
   ],
   "a": 0,
   "why": "The desk is the check-in desk, with a hyphen.",
   "ar": "المكتب هو check-in desk، بشرطة.",
   "w": [
    "",
    "Checking-in desk is not the name.",
    "Checked-in desk is not the name.",
    "Check in desk is missing the hyphen."
   ]
  },
  {
   "id": "g9",
   "kind": "mc",
   "ctx": "After security",
   "q": "\"You wait at the ___ until they call your flight.\"",
   "o": [
    "gate",
    "desk",
    "belt",
    "counter"
   ],
   "a": 0,
   "why": "You wait at the gate.",
   "ar": "بتستنى عند البوابة.",
   "w": [
    "",
    "The desk is where you check in.",
    "The belt is where bags come out.",
    "The counter is where you pay or drop a bag."
   ]
  },
  {
   "id": "g10",
   "kind": "mc",
   "ctx": "The bag you keep",
   "q": "\"Your ___ goes under the seat in front of you.\"",
   "o": [
    "hand luggage",
    "luggage",
    "suitcase",
    "baggage"
   ],
   "a": 0,
   "why": "The small bag with you is hand luggage.",
   "ar": "الشنطة الصغيرة اللي معاك هي hand luggage.",
   "w": [
    "",
    "Luggage goes in the hold.",
    "A suitcase is the big bag.",
    "Baggage is the general word for all the bags."
   ]
  },
  {
   "id": "g11",
   "kind": "mc",
   "ctx": "How long",
   "q": "\"We are going for ten days, ___ Thursday.\"",
   "o": [
    "from",
    "since",
    "until",
    "during"
   ],
   "a": 0,
   "why": "From marks the start of a period.",
   "ar": "from بتعلم بداية مدة.",
   "w": [
    "",
    "Since marks a start that continues to now.",
    "Until marks the end.",
    "During means inside a period."
   ]
  },
  {
   "id": "g12",
   "kind": "mc",
   "ctx": "The lift",
   "q": "\"Do you need a ___ to the airport?\"",
   "o": [
    "lift",
    "carry",
    "drive",
    "travel"
   ],
   "a": 0,
   "why": "A lift is when somebody takes you in their car.",
   "ar": "lift هي إن حد يوصلك بعربيته.",
   "w": [
    "",
    "Carry is a verb, not this noun.",
    "A drive is the journey itself.",
    "Travel is a verb."
   ]
  },
  {
   "id": "v1",
   "kind": "mc",
   "ctx": "The document you travel with",
   "q": "\"Don't forget your ___, or you cannot leave the country.\"",
   "o": [
    "passport",
    "ticket",
    "boarding pass",
    "luggage"
   ],
   "a": 0,
   "why": "The passport is the document for crossing a border.",
   "ar": "جواز السفر هو المستند لعبور الحدود.",
   "w": [
    "",
    "A ticket is for the journey.",
    "A boarding pass is for the plane.",
    "Luggage is your bags."
   ]
  },
  {
   "id": "v2",
   "kind": "mc",
   "ctx": "What you book",
   "q": "\"I booked the ___ in March, so it was cheaper.\"",
   "o": [
    "flight",
    "gate",
    "belt",
    "desk"
   ],
   "a": 0,
   "why": "You book a flight.",
   "ar": "بتحجز الرحلة.",
   "w": [
    "",
    "A gate is where you board.",
    "A belt is for bags.",
    "A desk is where you check in."
   ]
  },
  {
   "id": "v3",
   "kind": "mc",
   "ctx": "To put things in a bag",
   "q": "\"I have not ___ anything yet, and I leave on Thursday.\"",
   "o": [
    "packed",
    "booked",
    "checked",
    "printed"
   ],
   "a": 0,
   "why": "Packing is putting your things in the bag.",
   "ar": "packing هي تحط حاجتك في الشنطة.",
   "w": [
    "",
    "To book is for a ticket.",
    "To check is to make sure.",
    "To print is for a document."
   ]
  },
  {
   "id": "v4",
   "kind": "mc",
   "ctx": "The small bag",
   "q": "\"I am taking ___ only, one small bag.\"",
   "o": [
    "hand luggage",
    "luggage",
    "a suitcase",
    "baggage"
   ],
   "a": 0,
   "why": "Hand luggage is the small bag you keep with you.",
   "ar": "hand luggage هي الشنطة الصغيرة اللي معاك.",
   "w": [
    "",
    "Luggage goes in the hold.",
    "A suitcase is the big bag.",
    "Baggage is all the bags together."
   ]
  },
  {
   "id": "v5",
   "kind": "mc",
   "ctx": "At the desk",
   "q": "\"You ___ in two hours before the flight.\"",
   "o": [
    "check",
    "checked",
    "checking",
    "checks"
   ],
   "a": 0,
   "why": "The phrase is check in.",
   "ar": "التعبير هو check in.",
   "w": [
    "",
    "Checked needs have before it here.",
    "Checking needs a form of be.",
    "Checks is third person, and you is not."
   ]
  },
  {
   "id": "v6",
   "kind": "mc",
   "ctx": "The paper for the plane",
   "q": "\"Show your ___ at the gate.\"",
   "o": [
    "boarding pass",
    "passport",
    "ticket",
    "luggage"
   ],
   "a": 0,
   "why": "The boarding pass is the paper for the plane.",
   "ar": "البوردننج باس هو الورقة بتاعة الطيارة.",
   "w": [
    "",
    "The passport is the document for the border.",
    "The ticket is for the journey.",
    "Luggage is your bags."
   ]
  },
  {
   "id": "v7",
   "kind": "mc",
   "ctx": "Where the bags come out",
   "q": "\"Wait for your bag at the ___ after you land.\"",
   "o": [
    "baggage belt",
    "gate",
    "desk",
    "counter"
   ],
   "a": 0,
   "why": "Bags come out on the baggage belt.",
   "ar": "الشنط بتطلع على السير.",
   "w": [
    "",
    "The gate is where you board.",
    "The desk is where you check in.",
    "The counter is where you pay or drop a bag."
   ]
  },
  {
   "id": "v8",
   "kind": "mc",
   "ctx": "Where they look in your bag",
   "q": "\"They opened my bag at ___ and took out my water.\"",
   "o": [
    "security",
    "the gate",
    "the desk",
    "the belt"
   ],
   "a": 0,
   "why": "Security is where bags are checked.",
   "ar": "الأمن هو اللي بيتفتش فيه الشنط.",
   "w": [
    "",
    "The gate is where you board.",
    "The desk is where you check in.",
    "The belt is where bags come out."
   ]
  },
  {
   "id": "v9",
   "kind": "mc",
   "ctx": "A place to stay",
   "q": "\"We booked a ___ near the coast for ten days.\"",
   "o": [
    "hotel",
    "gate",
    "flight",
    "belt"
   ],
   "a": 0,
   "why": "You stay in a hotel.",
   "ar": "بتقعد في فندق.",
   "w": [
    "",
    "A gate is at the airport.",
    "A flight is the journey.",
    "A belt is for bags."
   ]
  },
  {
   "id": "v10",
   "kind": "mc",
   "ctx": "The coast",
   "q": "\"My sister lives near the ___, so we can swim.\"",
   "o": [
    "coast",
    "desk",
    "gate",
    "belt"
   ],
   "a": 0,
   "why": "The coast is the land beside the sea.",
   "ar": "الساحل هو الأرض جنب البحر.",
   "w": [
    "",
    "A desk is furniture.",
    "A gate is at the airport.",
    "A belt is for bags."
   ]
  },
  {
   "id": "v11",
   "kind": "mc",
   "ctx": "Away from home",
   "q": "\"She is ___ for ten days, so the office is quiet.\"",
   "o": [
    "away",
    "out",
    "off",
    "far"
   ],
   "a": 0,
   "why": "Away means not at home.",
   "ar": "away معناها مش في البيت.",
   "w": [
    "",
    "Out is for a short time outside.",
    "Off is for a machine or a day off.",
    "Far is about distance."
   ]
  },
  {
   "id": "v12",
   "kind": "mc",
   "ctx": "The trip back",
   "q": "\"When you ___ back, tell us everything.\"",
   "o": [
    "come",
    "go",
    "get",
    "take"
   ],
   "a": 0,
   "why": "Come back is to return.",
   "ar": "come back معناها يرجع.",
   "w": [
    "",
    "Go back is to return to a place you are not at.",
    "Get back needs to after it in this sense.",
    "Take back is to return an object."
   ]
  }
 ]
};

window.LISTEN = {
 "title": {
  "en": "Listening: Rita's trip",
  "ar": "الاستماع: رحلة ريتا"
 },
 "lead": {
  "en": "A new conversation, written for this session: two colleagues in a staff room, with the others coming and going, talking about a trip one of them is going to take. It is not the deck's own recording, which we do not have.",
  "ar": "محادثة جديدة، مكتوبة للجلسة دي: زميلين في غرفة المدرسين، والباقي بيدخل ويخرج، بيتكلموا عن رحلة واحدة منهم هتعملها. وهي مش تسجيل الديك، اللي مش موجود عندنا."
 },
 "src": {
  "en": "Recorded for this session, 98.00 seconds. The script and the times are in platform/audio-scripts/l5s6.txt.",
  "ar": "متسجلة للجلسة دي، ٩٨٫٠٠ ثانية. السكربت والتوقيتات في platform/audio-scripts/l5s6.txt."
 },
 "people": {
  "Rita": {
   "en": "Rita, going away",
   "ar": "ريتا، مسافرة"
  },
  "Karim": {
   "en": "Karim, a colleague",
   "ar": "كريم، زميل"
  },
  "Salma": {
   "en": "Salma, another colleague",
   "ar": "سلمى، زميلة تانية"
  },
  "Hoda": {
   "en": "Hoda, a fourth colleague",
   "ar": "هدى، زميلة رابعة"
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
    "en": "Four colleagues in a staff room. Before you hear it, answer the deck's questions: how many people, what the relationship between them is, and what they are talking about.",
    "ar": "أربع زملاء في غرفة المدرسين. قبل ما تسمع، جاوب أسئلة الديك: كام واحد، وإيه علاقتهم، وبيتكلموا في إيه."
   },
   "phrase": "Rita, are you going away this week?",
   "line": "l01",
   "say": {
    "start": 2.0,
    "end": 6.8
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Listen for going to",
    "ar": "اسمع going to"
   },
   "body": {
    "en": "Count the plans: every going to in the conversation is something Rita has already decided.",
    "ar": "اعدد الخطط: كل going to في المحادثة حاجة ريتا قررتها خلاص."
   },
   "phrase": "I'm going to swim every morning, and I'm going to take a boat to the islands.",
   "line": "l12",
   "say": {
    "start": 57.7,
    "end": 63.8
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
   "phrase": "I have. I booked it in March. The flight leaves at six in the morning.",
   "line": "l04",
   "say": {
    "start": 16.7,
    "end": 22.0
   }
  }
 ],
 "dlg": {
  "audio": "l5s6-listen.mp3",
  "lines": [
   {
    "id": "l01",
    "who": "Karim",
    "start": 2.0,
    "end": 6.54,
    "en": "Rita, are you going away this week? You look like you are already at the airport.",
    "ar": "ريتا، مسافرة الأسبوع ده؟ شكلك في المطار خلاص."
   },
   {
    "id": "l02",
    "who": "Rita",
    "start": 7.04,
    "end": 12.76,
    "en": "I am going on Thursday. I'm going to visit my sister in Turkey, and I have not packed anything.",
    "ar": "مسافرة الخميس. ناوية أزور أختي في تركيا، ولسه محزمتش حاجة."
   },
   {
    "id": "l03",
    "who": "Karim",
    "start": 13.26,
    "end": 15.81,
    "en": "Nothing at all? Have you booked the ticket?",
    "ar": "ولا حاجة؟ وحجزتي التذكرة؟"
   },
   {
    "id": "l04",
    "who": "Rita",
    "start": 16.31,
    "end": 22.64,
    "en": "I have. I booked it in March. The flight leaves at six in the morning, so I have to be at the airport at four.",
    "ar": "حجزت. حجزتها في مارس. الطيارة بتقوم ستة الصبح، فلازم أكون في المطار أربعة."
   },
   {
    "id": "l05",
    "who": "Karim",
    "start": 23.14,
    "end": 26.68,
    "en": "Four in the morning? Then you are going to pack tonight.",
    "ar": "أربعة الصبح؟ يبقى هتحزمي الليلة."
   },
   {
    "id": "l06",
    "who": "Rita",
    "start": 27.18,
    "end": 32.11,
    "en": "Tonight, yes. And I'm going to check my passport first, because it took three weeks last year.",
    "ar": "الليلة أيوه. وهتأكد من جواز السفر الأول، لأنه خد تلات أسابيع السنة اللي فاتت."
   },
   {
    "id": "l07",
    "who": "Salma",
    "start": 32.61,
    "end": 36.13,
    "en": "Sorry, I heard the word passport. Are you travelling, Rita?",
    "ar": "معلش، سمعت كلمة جواز سفر. مسافرة يا ريتا؟"
   },
   {
    "id": "l08",
    "who": "Rita",
    "start": 36.63,
    "end": 41.66,
    "en": "On Thursday, for ten days. My sister lives near the coast, and she is going to show me the old town.",
    "ar": "الخميس، لعشرة أيام. أختي ساكنة جنب الساحل، وهتوريني البلد القديمة."
   },
   {
    "id": "l09",
    "who": "Salma",
    "start": 42.16,
    "end": 45.68,
    "en": "Ten days in one bag? You are a better packer than me.",
    "ar": "عشرة أيام في شنطة واحدة؟ انتي أحسن مني في الحزم."
   },
   {
    "id": "l10",
    "who": "Rita",
    "start": 46.18,
    "end": 52.23,
    "en": "I am taking hand luggage only. I mean, one small bag, and that is all. It is cheaper and it is faster.",
    "ar": "هاخد شنطة يد بس. يعني، شنطة صغيرة واحدة، وخلاص. أرخص وأسرع."
   },
   {
    "id": "l11",
    "who": "Karim",
    "start": 52.73,
    "end": 55.51,
    "en": "And what are you going to do there, apart from eating?",
    "ar": "وهتعملي إيه هناك، غير الأكل؟"
   },
   {
    "id": "l12",
    "who": "Rita",
    "start": 56.01,
    "end": 62.28,
    "en": "I'm going to swim every morning, and I'm going to take a boat to the islands. My sister is going to work, so I will be alone in the day.",
    "ar": "هعوم كل صباح، وهاخد مركب للجزر. أختي هتشتغل، فأنا هبقى لوحدي بالنهار."
   },
   {
    "id": "l13",
    "who": "Hoda",
    "start": 62.78,
    "end": 66.11,
    "en": "Rita, do you need a lift to the airport on Thursday?",
    "ar": "ريتا، محتاجة حد يوصلك المطار الخميس؟"
   },
   {
    "id": "l14",
    "who": "Rita",
    "start": 66.61,
    "end": 70.06,
    "en": "That would help. Four in the morning is not a good time for a taxi.",
    "ar": "ده هيساعد. أربعة الصبح مش وقت حلو لتاكسي."
   },
   {
    "id": "l15",
    "who": "Hoda",
    "start": 70.56,
    "end": 75.19,
    "en": "I am going that way anyway. I will pick you up at three thirty.",
    "ar": "أنا رايحة في نفس الاتجاه. هاجي آخدك تلاتة ونص."
   },
   {
    "id": "l16",
    "who": "Rita",
    "start": 75.69,
    "end": 81.41,
    "en": "Three thirty. Thank you. I will be ready, and I will be awake, I hope.",
    "ar": "تلاتة ونص. شكرًا. هكون جاهزة، وهكون صاحية، إن شاء الله."
   },
   {
    "id": "l17",
    "who": "Karim",
    "start": 81.91,
    "end": 85.01,
    "en": "And when you come back, you are going to tell us everything.",
    "ar": "ولما ترجعي، هتحكيلنا كل حاجة."
   },
   {
    "id": "l18",
    "who": "Rita",
    "start": 85.51,
    "end": 90.45,
    "en": "I will. And I am going to bring something for the office, so nobody is angry with me.",
    "ar": "هحكي. وهجيب حاجة للمكتب، فمحدش يزعل مني."
   },
   {
    "id": "l19",
    "who": "Salma",
    "start": 90.95,
    "end": 93.47,
    "en": "Bring sweets. The ones with nuts.",
    "ar": "هاتي حلويات. اللي فيها مكسرات."
   },
   {
    "id": "l20",
    "who": "Rita",
    "start": 93.97,
    "end": 96.12,
    "en": "Sweets with nuts. Noted.",
    "ar": "حلويات بمكسرات. تمام."
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "How many people speak, and what is the relationship between them?",
   "o": [
    "Four colleagues, in the same staff room",
    "Two friends, in a café",
    "Three students, in a class",
    "A family, at home"
   ],
   "a": 0,
   "why": {
    "en": "Rita, Karim, Salma and Hoda are colleagues in the staff room.",
    "ar": "ريتا وكريم وسلمى وهدى زملاء في غرفة المدرسين."
   }
  },
  {
   "id": "q2",
   "q": "Is Rita ready for the trip?",
   "o": [
    "No, she has not packed anything",
    "Yes, she is packed",
    "She is not going",
    "She packed last week"
   ],
   "a": 0,
   "why": {
    "en": "She says she has not packed anything.",
    "ar": "بتقول إنها لسه محزمتش حاجة."
   }
  },
  {
   "id": "q3",
   "q": "What does she need to do first, and why?",
   "o": [
    "Check her passport, because it took three weeks last year",
    "Book the ticket, because it is cheaper",
    "Print the boarding pass, because the printer is broken",
    "Pack, because the flight is at four"
   ],
   "a": 0,
   "why": {
    "en": "She is going to check her passport first, because it took three weeks last year.",
    "ar": "هتتأكد من الجواز الأول، لأنه خد تلات أسابيع السنة اللي فاتت."
   }
  },
  {
   "id": "q4",
   "q": "Where is she going, and for how long?",
   "o": [
    "To Turkey, for ten days",
    "To Turkey, for a week",
    "To the coast, for three days",
    "To the islands, for a month"
   ],
   "a": 0,
   "why": {
    "en": "She is going to visit her sister in Turkey, for ten days.",
    "ar": "هتزور أختها في تركيا، عشرة أيام."
   }
  },
  {
   "id": "q5",
   "q": "What is she planning to do there?",
   "o": [
    "Swim every morning and take a boat to the islands",
    "Work with her sister",
    "Stay in the hotel all day",
    "Visit three cities"
   ],
   "a": 0,
   "why": {
    "en": "She is going to swim every morning and take a boat to the islands.",
    "ar": "هتعوم كل صباح وهتاخد مركب للجزر."
   }
  },
  {
   "id": "q6",
   "q": "How is she getting to the airport at four in the morning?",
   "o": [
    "Hoda is picking her up at three thirty",
    "She is taking a taxi",
    "She is walking",
    "Karim is driving her"
   ],
   "a": 0,
   "why": {
    "en": "Hoda says she will pick her up at three thirty.",
    "ar": "هدى بتقول هتجي آخدها تلاتة ونص."
   }
  }
 ]
};

window.SHADOW = {
 "audio": "l5s6-listen.mp3",
 "minTakes": 1,
 "note": {
  "en": "Six lines from the listening, at their own timings in that file. The slow version of each line is a separate clip.",
  "ar": "ستة سطور من الاستماع، بتوقيتاتها في الملف. النسخة البطيئة من كل سطر تسجيل لوحده."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Karim",
   "slow": "l5s6-s01-slow.wav",
   "start": 2.0,
   "end": 6.54,
   "ref": "l01",
   "text": "Rita, are you going away this week? You look like you are already at the airport.",
   "ar": "ريتا، مسافرة الأسبوع ده؟ شكلك في المطار خلاص.",
   "tip": {
    "en": "A question, then a joke. Keep the stress on going away.",
    "ar": "سؤال، وبعدين هزار. خلي التشديد على going away."
   }
  },
  {
   "id": "s02",
   "who": "Rita",
   "slow": "l5s6-s02-slow.wav",
   "start": 7.04,
   "end": 12.76,
   "ref": "l02",
   "text": "I am going on Thursday. I'm going to visit my sister in Turkey, and I have not packed anything.",
   "ar": "مسافرة الخميس. ناوية أزور أختي في تركيا، ولسه محزمتش حاجة.",
   "tip": {
    "en": "Three facts: Thursday, Turkey, not packed. Pause between them.",
    "ar": "تلات معلومات: الخميس، وتركيا، ولسه محزمتش. وقف بينهم."
   }
  },
  {
   "id": "s03",
   "who": "Rita",
   "slow": "l5s6-s03-slow.wav",
   "start": 16.31,
   "end": 22.64,
   "ref": "l04",
   "text": "I have. I booked it in March. The flight leaves at six in the morning, so I have to be at the airport at four.",
   "ar": "حجزت. حجزتها في مارس. الطيارة بتقوم ستة الصبح، فلازم أكون في المطار أربعة.",
   "tip": {
    "en": "Four numbers in one turn: March, six, four. Say them slowly.",
    "ar": "أربع أرقام في نفس الدور: مارس، وستة، وأربعة. قولهم بالراحة."
   }
  },
  {
   "id": "s04",
   "who": "Rita",
   "slow": "l5s6-s04-slow.wav",
   "start": 27.18,
   "end": 32.11,
   "ref": "l06",
   "text": "Tonight, yes. And I'm going to check my passport first, because it took three weeks last year.",
   "ar": "الليلة أيوه. وهتأكد من جواز السفر الأول، لأنه خد تلات أسابيع السنة اللي فاتت.",
   "tip": {
    "en": "The plan, then the reason: check the passport, because it took three weeks.",
    "ar": "الخطة، وبعدين السبب: يتأكد من الجواز، لأنه خد تلات أسابيع."
   }
  },
  {
   "id": "s05",
   "who": "Rita",
   "slow": "l5s6-s05-slow.wav",
   "start": 46.18,
   "end": 52.23,
   "ref": "l10",
   "text": "I am taking hand luggage only. I mean, one small bag, and that is all. It is cheaper and it is faster.",
   "ar": "هاخد شنطة يد بس. يعني، شنطة صغيرة واحدة، وخلاص. أرخص وأسرع.",
   "tip": {
    "en": "Hand luggage only, then the correction with I mean.",
    "ar": "شنطة يد بس، وبعدين التصحيح بـ I mean."
   }
  },
  {
   "id": "s06",
   "who": "Rita",
   "slow": "l5s6-s06-slow.wav",
   "start": 56.01,
   "end": 62.28,
   "ref": "l12",
   "text": "I'm going to swim every morning, and I'm going to take a boat to the islands. My sister is going to work, so I will be alone in the day.",
   "ar": "هعوم كل صباح، وهاخد مركب للجزر. أختي هتشتغل، فأنا هبقى لوحدي بالنهار.",
   "tip": {
    "en": "Two plans and a result: swim, boat, and then will be alone.",
    "ar": "خطتين ونتيجة: يعوم، ومركب، وبعدين will be alone."
   }
  }
 ]
};

window.READING = {
 "title": {
  "en": "Reading: ten days in one bag",
  "ar": "القراءة: عشرة أيام في شنطة واحدة"
 },
 "lead": {
  "en": "A new passage, written for this session, about packing for a trip and what people forget.",
  "ar": "نص جديد، مكتوب للجلسة دي، عن الحزم للسفر واللي الناس بتنساه."
 },
 "src": {
  "en": "Written for this session, not from the deck.",
  "ar": "مكتوب للجلسة دي، مش من الديك."
 },
 "passage": [
  "My sister packs in one evening. She puts everything on the bed, looks at it for a minute, and then takes half of it away. She says the bag is not the problem; the problem is the things you think you need. Last year she went to Turkey for ten days with one small bag, and she came back with the same bag and two presents inside it.",
  "I am not like her. I start packing a week before, and I check my passport three times, and I still arrive at the airport with a list in my hand. The night before my last flight I could not sleep, so I got up at two in the morning and packed again. At the airport they opened my bag at security and took out a bottle of water I had forgotten, and I laughed, because after all that, the water was the only thing I had not checked.",
  "My sister says there are three things you have to do before any trip: check the passport, print the paper for the plane, and tell somebody where you are going. Everything else, she says, you can buy when you arrive. She is right, and I still take the list."
 ],
 "pass": 0.7,
 "personal": {
  "q": {
   "en": "Now write about yourself, in four sentences: a trip you are going to take, what you have to do before it, who you will tell, and one thing you always forget.",
   "ar": "اكتب عن نفسك في أربع جمل: رحلة هتعملها، واللي لازم تعمله قبلها، ومين هتقوله، وحاجة واحدة بتنساها دايمًا."
  },
  "model": {
   "en": "I am going to travel to Alexandria in August, to see my family. Before I go I have to book the ticket and check my passport, because it took three weeks last time. I will tell my neighbour, so somebody knows where I am. I always forget my phone charger, so this time it is going in the bag first.",
   "ar": "هسافر إسكندرية في أغسطس، أشوف أهلي. قبل ما أروح لازم أحجز التذكرة وأتأكد من الجواز، لأنه خد تلات أسابيع المرة اللي فاتت. هقول لجاري، عشان حد يعرف أنا فين. أنا دايمًا بنسى الشاحن، فالمرة دي هحطه في الشنطة الأول."
  }
 },
 "qs": [
  {
   "id": "r1",
   "q": "How does the sister pack?",
   "o": [
    "She puts everything out, then takes half away",
    "She packs a week early",
    "She writes a list",
    "She packs at the airport"
   ],
   "a": 0,
   "why": {
    "en": "She puts everything on the bed and takes half of it away.",
    "ar": "بتحط كل حاجة على السرير وتشيل نصها."
   }
  },
  {
   "id": "r2",
   "q": "How long did the sister go to Turkey for, and with what?",
   "o": [
    "Ten days with one small bag",
    "A week with two bags",
    "Ten days with a big suitcase",
    "Three days with hand luggage"
   ],
   "a": 0,
   "why": {
    "en": "Ten days, one small bag, and she came back with presents inside it.",
    "ar": "عشرة أيام، شنطة صغيرة واحدة، ورجعت وفيها هدايا."
   }
  },
  {
   "id": "r3",
   "q": "What does the writer do the night before a flight?",
   "o": [
    "He gets up at two and packs again",
    "He sleeps early",
    "He books the ticket",
    "He calls the airline"
   ],
   "a": 0,
   "why": {
    "en": "He could not sleep, so he got up at two and packed again.",
    "ar": "مقدرش ينام، فقام الساعة اتنين وحزم تاني."
   }
  },
  {
   "id": "r4",
   "q": "What did security take out of his bag?",
   "o": [
    "A bottle of water",
    "A pair of scissors",
    "A phone charger",
    "A present"
   ],
   "a": 0,
   "why": {
    "en": "They took out a bottle of water he had forgotten.",
    "ar": "شالوا أزازة مية كان نسيها."
   }
  },
  {
   "id": "r5",
   "q": "What are the three things the sister says you have to do?",
   "o": [
    "Check the passport, print the plane paper, tell somebody where you are going",
    "Pack, book, and pay",
    "Print, call, and pack",
    "Check the bag, the water, and the list"
   ],
   "a": 0,
   "why": {
    "en": "Those are the three she names.",
    "ar": "دول التلاتة اللي بتسميهم."
   }
  },
  {
   "id": "r6",
   "q": "Does the writer follow her advice?",
   "o": [
    "He agrees with her, and still takes the list",
    "He does not agree with her",
    "He never packs a list",
    "He stopped travelling"
   ],
   "a": 0,
   "why": {
    "en": "He says she is right, and he still takes the list.",
    "ar": "بيقول إنها صح، وبرضه بياخد اللستة."
   }
  }
 ]
};

window.WRITING = {
 "title": {
  "en": "Writing: a trip I am going to take",
  "ar": "الكتابة: رحلة هعملها"
 },
 "lead": {
  "en": "Write six sentences about a trip you are going to take: where, when, who with, what you have to do first, and what you are going to do there.",
  "ar": "اكتب ست جمل عن رحلة هتعملها: فين، وامتى، ومع مين، واللي لازم تعمله الأول، وهتعمل إيه هناك."
 },
 "min": 40,
 "max": 70,
 "must": [
  "one sentence with going to about the trip",
  "one sentence with have to about what you must do first",
  "one sentence with will about a result or a decision",
  "one sentence about who you will tell"
 ],
 "rubric": [
  "Six sentences that hold together as one plan.",
  "Going to for the plan, and will for a result or a decision made now.",
  "Have to is used for what cannot be avoided.",
  "The last sentence says who you will tell, and why."
 ],
 "model": "I am going to travel to Turkey in July, with my sister. We are going to stay near the coast for ten days. Before we go, I have to check my passport and book the tickets, because the cheap ones go first. I will print the papers the night before, and I will pack one small bag. I am going to swim every morning and take a boat to the islands. I will tell my neighbour where we are going, so somebody knows.",
 "checklist": [
  "Did you write six sentences?",
  "Is there one going to and one will?",
  "Is have to used for something you cannot avoid?",
  "Does the last sentence say who you will tell?"
 ]
};

window.SPEAKING = {
 "title": {
  "en": "Speaking: plans and the airport",
  "ar": "التحدث: الخطط والمطار"
 },
 "lead": {
  "en": "One minute for each question. Use going to for the plan and will for the result.",
  "ar": "دقيقة لكل سؤال. استخدم going to للخطة و will للنتيجة."
 },
 "need": 60,
 "prompts": [
  "Tell the class about a trip you are going to take. Where, when, and with whom?",
  "What do you have to do before you travel, and in what order?",
  "Tell the class about a trip that went wrong. What happened?",
  "Walk the class through the airport in order, from the door to the gate.",
  "Ask your partner three questions about their trip, and check one answer with an echo question."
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
  "session": 7,
  "title": {
   "en": "Revision: the two presents",
   "ar": "مراجعة: المضارعين"
  }
 },
 "pass": 0.7,
 "marks": [
  "present simple",
  "present continuous",
  "every day",
  "at the moment",
  "know",
  "this week"
 ],
 "readingTitle": {
  "en": "The conversation: this week, and every week",
  "ar": "المحادثة: الأسبوع ده، وكل أسبوع"
 },
 "errorNote": {
  "en": "This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.",
  "ar": "ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني."
 },
 "vocab": [
  {
   "en": "present simple",
   "ar": "المضارع البسيط",
   "pct": 100,
   "ex": "I work in an office.",
   "def": "For what is always true or always happens.",
   "src": "session"
  },
  {
   "en": "present continuous",
   "ar": "المضارع المستمر",
   "pct": 100,
   "ex": "I am working late this week.",
   "def": "For now, or for these days.",
   "src": "session"
  },
  {
   "en": "every day",
   "ar": "كل يوم",
   "pct": 100,
   "ex": "She goes to school by bus every day.",
   "def": "A time word that goes with the simple.",
   "src": "session"
  },
  {
   "en": "at the moment",
   "ar": "في الوقت الحالي",
   "pct": 100,
   "ex": "He is cooking at the moment.",
   "def": "A time word that goes with the continuous.",
   "src": "session"
  },
  {
   "en": "this week",
   "ar": "الأسبوع ده",
   "pct": 100,
   "ex": "I am staying with my sister this week.",
   "def": "A time word for a temporary situation.",
   "src": "session"
  },
  {
   "en": "know",
   "ar": "يعرف",
   "pct": 100,
   "ex": "I know the way.",
   "def": "A verb that does not take the continuous.",
   "src": "session"
  },
  {
   "en": "want",
   "ar": "عايز",
   "pct": 100,
   "ex": "I want a coffee.",
   "def": "A verb that does not take the continuous.",
   "src": "session"
  },
  {
   "en": "usually",
   "ar": "عادةً",
   "pct": 100,
   "ex": "I usually eat with the others.",
   "def": "A frequency word that goes with the simple.",
   "src": "session"
  }
 ],
 "quiz": [
  {
   "id": "p1",
   "q": "\"She ___ to school by bus every day.\"",
   "o": [
    "goes",
    "is going",
    "go",
    "going"
   ],
   "a": 0,
   "why": {
    "en": "Every day is a habit, so the present simple, and she takes -es.",
    "ar": "كل يوم عادة، فالمضارع البسيط، و she بتاخد es."
   }
  },
  {
   "id": "p2",
   "q": "\"I ___ late this week, so I eat at my desk.\"",
   "o": [
    "am working",
    "work",
    "works",
    "worked"
   ],
   "a": 0,
   "why": {
    "en": "This week is temporary, so the present continuous.",
    "ar": "الأسبوع ده مؤقت، فالمضارع المستمر."
   }
  },
  {
   "id": "p3",
   "q": "\"I ___ the way, so I do not need a map.\"",
   "o": [
    "know",
    "am knowing",
    "knows",
    "knowing"
   ],
   "a": 0,
   "why": {
    "en": "Know does not take the continuous.",
    "ar": "know مش بتاخد المستمر."
   }
  },
  {
   "id": "p4",
   "q": "\"He ___ dinner at the moment.\"",
   "o": [
    "is cooking",
    "cooks",
    "cook",
    "cooked"
   ],
   "a": 0,
   "why": {
    "en": "At the moment is now, so the present continuous.",
    "ar": "at the moment معناها دلوقتي، فالمضارع المستمر."
   }
  },
  {
   "id": "p5",
   "q": "\"I ___ eat with the others, but not this week.\"",
   "o": [
    "usually",
    "am usually",
    "usual",
    "used"
   ],
   "a": 0,
   "why": {
    "en": "Usually is the frequency adverb, and it goes before the verb.",
    "ar": "usually ظرف تكرار، وبيجي قبل الفعل."
   }
  }
 ],
 "dialogue": [
  {
   "who": "Karim",
   "text": "What are you doing this week? I never see you at lunch.",
   "ar": "بتعملي إيه الأسبوع ده؟ عمري ما بشوفك في الغدا.",
   "audio": "prep-l5s6-s01.mp3"
  },
  {
   "who": "Salma",
   "text": "I'm working on the new files, so I eat at my desk. I usually eat with the others.",
   "ar": "بشتغل على الملفات الجديدة، فبأكل على مكتبي. عادةً بأكل مع الباقي.",
   "audio": "prep-l5s6-s02.mp3"
  },
  {
   "who": "Karim",
   "text": "And you still go to the class on Tuesday?",
   "ar": "ولسه بتروحي الكلاس يوم التلات؟",
   "audio": "prep-l5s6-s03.mp3"
  },
  {
   "who": "Salma",
   "text": "I do. I go every Tuesday. But this week I'm going on Thursday, because Tuesday is a holiday.",
   "ar": "أيوه. بروح كل تلات. بس الأسبوع ده هروح الخميس، لأن التلات أجازة.",
   "audio": "prep-l5s6-s04.mp3"
  },
  {
   "who": "Karim",
   "text": "Thursday? I'm not working on Thursday, so I can come with you.",
   "ar": "الخميس؟ أنا مش بشتغل الخميس، فأقدر أجي معاك.",
   "audio": "prep-l5s6-s05.mp3"
  },
  {
   "who": "Salma",
   "text": "Then come. I'm not knowing the way. I mean, I don't know the way, so I need you.",
   "ar": "يبقى تعال. أنا مش عارفة الطريق. يعني، مش عارفة الطريق، فمحتاجةك.",
   "audio": "prep-l5s6-s06.mp3"
  }
 ],
 "readQ": {
  "q": "When does Salma usually go to the class, and when is she going this week?",
  "o": [
   "Every Tuesday, and this week on Thursday",
   "Every Thursday, and this week on Tuesday",
   "Every day, and this week never",
   "On Thursday, and this week on Tuesday"
  ],
  "a": 0,
  "why": {
   "en": "She goes every Tuesday, and this week she is going on Thursday because Tuesday is a holiday.",
   "ar": "بتروح كل تلات، والأسبوع ده هتروح الخميس لأن التلات أجازة."
  }
 },
 "dialoguePending": false,
 "wordsAudio": false,
 "video": {
  "file": "l5s6-prep.mp4",
  "poster": "l5s6-prep-poster.webp",
  "covers": [
   {
    "en": "the title: before Session 7, the two presents",
    "ar": "العنوان: قبل الجلسة ٧، المضارعين"
   },
   {
    "en": "the present simple for what always happens",
    "ar": "المضارع البسيط للحاجة اللي بتحصل دايمًا"
   },
   {
    "en": "the present continuous for now and these days",
    "ar": "المضارع المستمر لدلوقتي والأيام دي"
   },
   {
    "en": "verbs that never take the continuous: know, want, like",
    "ar": "أفعال مش بتاخد المستمر: know و want و like"
   },
   {
    "en": "the time words that choose the tense",
    "ar": "كلمات الوقت اللي بتحدد الزمن"
   },
   {
    "en": "bring three sentences about your week",
    "ar": "هات تلات جمل عن أسبوعك"
   }
  ]
 },
 "videoQs": [
  {
   "id": "v1",
   "q": "Which tense is for what always happens?",
   "o": [
    "The present simple",
    "The present continuous",
    "The past simple",
    "The future"
   ],
   "a": 0,
   "why": {
    "en": "The video says the present simple is for what is always true or always happens.",
    "ar": "الفيديو بيقول إن البسيط للحاجة اللي دايماً بتحصل."
   }
  },
  {
   "id": "v2",
   "q": "Which verbs does the video say never take the continuous?",
   "o": [
    "Know, want, like",
    "Go, work, eat",
    "Swim, pack, book",
    "Come, see, tell"
   ],
   "a": 0,
   "why": {
    "en": "It names know, want and like.",
    "ar": "بيسمي know و want و like."
   }
  },
  {
   "id": "v3",
   "q": "Which time words go with the continuous?",
   "o": [
    "Now, at the moment, this week",
    "Every day, usually, never",
    "Yesterday, last week",
    "Tomorrow, next year"
   ],
   "a": 0,
   "why": {
    "en": "Now, at the moment and this week go with the continuous.",
    "ar": "now و at the moment و this week مع المستمر."
   }
  },
  {
   "id": "v4",
   "q": "What does the video ask you to bring?",
   "o": [
    "Three sentences about your week, one in each tense",
    "A list of ten verbs",
    "A photograph",
    "A recorded voice note"
   ],
   "a": 0,
   "why": {
    "en": "It asks for three sentences and one with a verb that never takes the continuous.",
    "ar": "بيطلب تلات جمل وواحدة بفعل مش بياخد المستمر."
   }
  }
 ]
};
