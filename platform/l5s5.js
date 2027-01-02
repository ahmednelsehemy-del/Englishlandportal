/* Level 5 Session 5 - Checking what you heard.
   The deck is "Session4 (2).pptx" in the Level 5 folder, 20 slides, title slide
   says Session 5: practise checking information, echo questions, a listening
   about directions, and the reading about Istanbul. The deck's first slide is a
   Baamboozle game, which does not survive the no-external-link rule: the past
   simple game is rebuilt here as the session's own scored task.
   The listening is the session's own (92.00 s), with six slow shadow clips and
   the preparation video for Session 6 (six cards). The script they came from is
   audio-scripts/l5s5.txt. The audio is not recorded yet, so this session is in
   levels.js as a deck, not built, and no student can open it.
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'l5s5';
window.SESSION_N = 5;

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
   "en": "The deck's own four outcomes, in its own order.",
   "ar": "أربع أهداف الديك، بنفس ترتيبها."
  },
  "ask": [
   "Check information you are not sure you heard: did you say left side?",
   "Ask an echo question: you repeat the speaker's phrase and add the question word at the end.",
   "Follow directions in a listening and give them back.",
   "Read about a city and say what you would like to see there."
  ],
  "tell": [
   {
    "en": "By the end you check three things you heard in a conversation, and give directions to somebody else.",
    "ar": "في الآخر بتتأكد من تلات حاجات سمعتها في محادثة، وتدي اتجاهات لحد تاني."
   }
  ]
 },
 {
  "id": "checkhw",
  "type": "class",
  "src": "deck homework check",
  "title": {
   "en": "Homework check: did you say ...?",
   "ar": "تصحيح الواجب: did you say ...؟"
  },
  "lead": {
   "en": "The deck's own six checking questions from last week's page. Read each one, then say what the person is not sure about.",
   "ar": "ست أسئلة التأكد بتوع الديك من صفحة الأسبوع اللي فات. اقرا كل واحد، وبعدين قول الشخص مش متأكد من إيه."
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
    "en": "Every one of the six repeats the part that was not heard, and nothing else. That is the whole trick: repeat the word, then check it.",
    "ar": "كل واحد من الستة بيعيد الجزء اللي ماتسمعش، ومش حاجة تانية. دي الحيلة كلها: كرر الكلمة، وبعدين اتأكد منها."
   }
  ]
 },
 {
  "id": "echo",
  "type": "grammar",
  "src": "deck echo questions",
  "title": {
   "en": "Echo questions: repeat, then ask",
   "ar": "الأسئلة التكرارية: كرر، وبعدين اسأل"
  },
  "lead": {
   "en": "The deck's own definition, then four questions to answer under this card.",
   "ar": "تعريف الديك نفسه، وبعدين أربع أسئلة تجاوبها تحت الكارت."
  },
  "rows": [
   {
    "q": "In an echo question ...",
    "a": "you repeat the speaker's phrase and put the suitable question word at the end, asking about the word you could not hear."
   },
   {
    "q": "A ferry? What time?",
    "a": "You repeat the word you missed, then ask about the part you need."
   },
   {
    "q": "You're going where?",
    "a": "The question word comes last, not first."
   },
   {
    "q": "The bus leaves at nine, right?",
    "a": "Right at the end checks something you think you know."
   }
  ],
  "qs": [
   {
    "id": "s1",
    "q": "\"The Blue Fish, ___ you say?\"",
    "o": [
     "did",
     "do",
     "are",
     "was"
    ],
    "a": 0,
    "why": {
     "en": "The checking question about what somebody said takes did.",
     "ar": "سؤال التأكد عن اللي اتقال بياخد did."
    }
   },
   {
    "id": "s2",
    "q": "\"You're going ___?\" asked when you did not hear the place.",
    "o": [
     "where",
     "what",
     "when",
     "who"
    ],
    "a": 0,
    "why": {
     "en": "The question word for a place is where, and it comes at the end.",
     "ar": "أداة المكان هي where، وبتيجي في الآخر."
    }
   },
   {
    "id": "s3",
    "q": "\"The ticket? ___ much is it?\"",
    "o": [
     "How",
     "What",
     "Which",
     "Whose"
    ],
    "a": 0,
    "why": {
     "en": "The question about price is how much.",
     "ar": "السؤال عن السعر هو how much."
    }
   },
   {
    "id": "s4",
    "q": "\"The museum? ___ far is it from here?\"",
    "o": [
     "How",
     "What",
     "Which",
     "Where"
    ],
    "a": 0,
    "why": {
     "en": "The question about distance is how far.",
     "ar": "السؤال عن المسافة هو how far."
    }
   }
  ],
  "rules": [
   {
    "en": "Repeat first, ask second: The Blue Fish, did you say?",
    "ar": "كرر الأول، واسأل بعدين: The Blue Fish, did you say؟"
   },
   {
    "en": "The question word goes at the end, never at the beginning.",
    "ar": "أداة الاستفهام بتيجي في الآخر، مش في الأول أبدًا."
   },
   {
    "en": "Right at the end checks what you already think you know.",
    "ar": "right في الآخر بتتأكد من حاجة بتفتكرها."
   }
  ]
 },
 {
  "id": "words5",
  "type": "class",
  "src": "deck question words",
  "title": {
   "en": "The five question words",
   "ar": "الخمس أدوات"
  },
  "lead": {
   "en": "The deck's own list: where, how much, what time, how far, what kind of. Each one asks about one kind of word.",
   "ar": "لستة الديك: where و how much و what time و how far و what kind of. كل واحدة بتسأل عن نوع كلمة."
  },
  "ask": [
   "A place: ___.",
   "A price: ___.",
   "A time on the clock: ___.",
   "A distance: ___.",
   "A type or sort: ___."
  ],
  "tell": [
   {
    "en": "Ask one echo question with each of the five, about something in this room.",
    "ar": "اسأل سؤال تكراري واحد بكل واحدة من الخمسة، عن حاجة في الأوضة دي."
   }
  ]
 },
 {
  "id": "before",
  "type": "class",
  "src": "deck listening lead-in",
  "title": {
   "en": "Before you listen",
   "ar": "قبل ما تسمع"
  },
  "lead": {
   "en": "The deck's two lead-in questions, answered again after the recording.",
   "ar": "سؤالين الديك قبل التسجيل، وبتتجاوب تاني بعده."
  },
  "ask": [
   "What is the conversation about?",
   "Where are the people?"
  ],
  "tell": [
   {
    "en": "Answer from the first listening, then listen again and change your answer if you need to.",
    "ar": "جاوب من أول سماع، وبعدين اسمع تاني وغيّر إجابتك لو محتاج."
   }
  ]
 },
 {
  "id": "travel",
  "type": "class",
  "src": "deck discussion",
  "title": {
   "en": "Discuss: a city you would show a visitor",
   "ar": "ناقش: مدينة توريها لزائر"
  },
  "lead": {
   "en": "The deck's discussion page, about travel. Answer each one, then ask a follow-up.",
   "ar": "صفحة المناقشة في الديك، عن السفر. جاوب كل واحد، وبعدين اسأل سؤال تابع."
  },
  "ask": [
   "Which city would you show a visitor first, and why?",
   "What do you check before you travel: the time, the price, or the way there?",
   "Have you ever asked for directions in a city you did not know? What happened?"
  ],
  "tell": [
   {
    "en": "Answer in full sentences, with a reason each time.",
    "ar": "جاوب بجمل كاملة، وبسبب كل مرة."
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
      "en": "Words: the twelve words of the session, each one in a sentence.",
      "ar": "كلمات: الاتناشر كلمة بتوع الجلسة، كل واحدة في جملة."
     },
     {
      "en": "Write three echo questions you could really ask somebody tomorrow.",
      "ar": "اكتب تلات أسئلة تكرارية تقدر تسألها بجد بكرة."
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
      "en": "Write the six sentences from the writing part: a place you would recommend to a visitor, and how to get there.",
      "ar": "اكتب الست جمل بتوع جزء الكتابة: مكان تترشحه لزائر، وإزاي يوصل له."
     },
     {
      "en": "Say the route out loud in four steps, from your home to the nearest café.",
      "ar": "قول الطريق بصوت عالي في أربع خطوات، من بيتك لأقرب قهوة."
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
  "en": "Checking, echo questions and the five question words",
  "ar": "التأكد، والأسئلة التكرارية، والخمس أدوات"
 },
 "gBody": {
  "en": "Every item here tests the session's own grammar: checking what you heard, echo questions with the question word at the end, and the phrases that go with directions.",
  "ar": "كل سؤال هنا على قواعد الجلسة: التأكد من اللي سمعته، والأسئلة التكرارية وأداة الاستفهام في الآخر، وتعبيرات الاتجاهات."
 },
 "vIntro": {
  "en": "The words of the session, in new sentences",
  "ar": "كلمات الجلسة، في جمل جديدة"
 },
 "vBody": {
  "en": "Every item here tests one of the session's own words: concierge, recommend, order, collect, opposite, on foot, corner, block, kitchen, until, since and ready, in sentences that are not the lecture's.",
  "ar": "كل سؤال هنا على كلمة من كلمات الجلسة: concierge و recommend و order و collect و opposite و on foot و corner و block و kitchen و until و since و ready، في جمل مش بتاعة المحاضرة."
 },
 "bank": [
  {
   "id": "g1",
   "kind": "mc",
   "ctx": "Checking what you heard",
   "q": "\"The Blue Fish, ___ you say?\"",
   "o": [
    "did",
    "do",
    "are",
    "was"
   ],
   "a": 0,
   "why": "A checking question about the past takes did.",
   "ar": "سؤال التأكد عن الماضي بياخد did.",
   "w": [
    "",
    "Do is the present.",
    "Are needs an -ing form after it.",
    "Was cannot come before say."
   ]
  },
  {
   "id": "g2",
   "kind": "mc",
   "ctx": "The echo question",
   "q": "\"You are going ___?\" (you did not hear the place)",
   "o": [
    "where",
    "what",
    "when",
    "who"
   ],
   "a": 0,
   "why": "The word for a place is where, at the end of the echo question.",
   "ar": "كلمة المكان هي where، في آخر السؤال التكراري.",
   "w": [
    "",
    "What asks about a thing.",
    "When asks about a time.",
    "Who asks about a person."
   ]
  },
  {
   "id": "g3",
   "kind": "mc",
   "ctx": "The echo question",
   "q": "\"It costs ___?\" (you did not hear the price)",
   "o": [
    "how much",
    "how many",
    "how far",
    "how long"
   ],
   "a": 0,
   "why": "The price takes how much.",
   "ar": "السعر بياخد how much.",
   "w": [
    "",
    "How many is for things you can count.",
    "How far is distance.",
    "How long is time."
   ]
  },
  {
   "id": "g4",
   "kind": "mc",
   "ctx": "The echo question",
   "q": "\"The train leaves ___?\" (you did not hear the clock time)",
   "o": [
    "what time",
    "what day",
    "how long",
    "how much"
   ],
   "a": 0,
   "why": "The clock time takes what time.",
   "ar": "الساعة بتاخد what time.",
   "w": [
    "",
    "What day asks about the day.",
    "How long is a length of time.",
    "How much is a price."
   ]
  },
  {
   "id": "g5",
   "kind": "mc",
   "ctx": "The echo question",
   "q": "\"The museum? ___ far is it?\"",
   "o": [
    "How",
    "What",
    "Which",
    "Where"
   ],
   "a": 0,
   "why": "Distance takes how far.",
   "ar": "المسافة بتاخد how far.",
   "w": [
    "",
    "What far is not a phrase.",
    "Which asks you to choose.",
    "Where asks for a place, not a distance."
   ]
  },
  {
   "id": "g6",
   "kind": "mc",
   "ctx": "The echo question",
   "q": "\"A ___ ticket do you want, single or return?\"",
   "o": [
    "what kind of",
    "what time",
    "how much",
    "where"
   ],
   "a": 0,
   "why": "The type of thing takes what kind of.",
   "ar": "نوع الحاجة بياخد what kind of.",
   "w": [
    "",
    "What time asks about the clock.",
    "How much asks about price.",
    "Where asks about place."
   ]
  },
  {
   "id": "g7",
   "kind": "mc",
   "ctx": "Checking something you know",
   "q": "\"The bus leaves at nine, ___?\"",
   "o": [
    "right",
    "is it",
    "no",
    "yes"
   ],
   "a": 0,
   "why": "Right at the end checks what you think you know.",
   "ar": "right في الآخر بتتأكد من اللي بتفتكره.",
   "w": [
    "",
    "Is it at the end is a different question form.",
    "No turns it into a negative question.",
    "Yes is not used at the end to check."
   ]
  },
  {
   "id": "g8",
   "kind": "mc",
   "ctx": "The polite opener",
   "q": "\"___ me, did you say the post office?\"",
   "o": [
    "Excuse",
    "Sorry for",
    "Pardon to",
    "Forgive"
   ],
   "a": 0,
   "why": "Excuse me is the fixed opener for stopping somebody.",
   "ar": "excuse me هي البداية الثابتة لكلام مع حد.",
   "w": [
    "",
    "Sorry for needs a noun after it.",
    "Pardon to is not a phrase.",
    "Forgive is not used this way."
   ]
  },
  {
   "id": "g9",
   "kind": "mc",
   "ctx": "The same question, politely",
   "q": "\"I'm ___, did you say two blocks or three?\"",
   "o": [
    "sorry",
    "excuse",
    "apologise",
    "afraid"
   ],
   "a": 0,
   "why": "I'm sorry, did you say ... is the fixed polite form.",
   "ar": "I'm sorry, did you say ... هي الصيغة المؤدبة الثابتة.",
   "w": [
    "",
    "Excuse needs me after it.",
    "Apologise is a verb, not used with I'm.",
    "Afraid needs I'm afraid, and it does not fit here."
   ]
  },
  {
   "id": "g10",
   "kind": "mc",
   "ctx": "The short answer",
   "q": "\"Did you say the corner?\" \"Yes, the ___ next to the post office.\"",
   "o": [
    "corner",
    "corners",
    "corner's",
    "a corner"
   ],
   "a": 0,
   "why": "The definite corner you both mean takes the.",
   "ar": "الناصية المعروفة بينكم بتاخد the.",
   "w": [
    "",
    "Corners is plural, and there is one.",
    "Corner's is possessive.",
    "A corner would be any corner."
   ]
  },
  {
   "id": "g11",
   "kind": "mc",
   "ctx": "The direction",
   "q": "Go out of the hotel, ___ right, and walk two blocks.",
   "o": [
    "turn",
    "turning",
    "to turn",
    "turned"
   ],
   "a": 0,
   "why": "The instruction takes the plain verb after the comma.",
   "ar": "التعليمة بتاخد الفعل في أصله بعد الفاصلة.",
   "w": [
    "",
    "Turning needs a subject or a preposition.",
    "To turn would need a verb before it.",
    "Turned is the past, and this is an instruction."
   ]
  },
  {
   "id": "g12",
   "kind": "mc",
   "ctx": "The distance",
   "q": "It is about five minutes ___ foot.",
   "o": [
    "on",
    "by",
    "in",
    "with"
   ],
   "a": 0,
   "why": "The phrase is on foot.",
   "ar": "التعبير هو on foot.",
   "w": [
    "",
    "By is for by bus or by car.",
    "In foot is not a phrase.",
    "With foot is not a phrase."
   ]
  },
  {
   "id": "v1",
   "kind": "mc",
   "ctx": "The person at the hotel desk",
   "q": "The ___ booked a table for us and called a taxi.",
   "o": [
    "concierge",
    "waiter",
    "guest",
    "driver"
   ],
   "a": 0,
   "why": "The concierge is the person at the hotel who helps guests.",
   "ar": "concierge هو الشخص في الفندق اللي بيساعد الضيوف.",
   "w": [
    "",
    "A waiter serves food in a restaurant.",
    "A guest is the person staying there.",
    "A driver drives."
   ]
  },
  {
   "id": "v2",
   "kind": "mc",
   "ctx": "To say a place is good",
   "q": "He ___ the fish restaurant on the corner.",
   "o": [
    "recommended",
    "ordered",
    "collected",
    "closed"
   ],
   "a": 0,
   "why": "To recommend is to say something is good.",
   "ar": "recommend معناها يقول إن الحاجة حلوة.",
   "w": [
    "",
    "To order is to ask for food.",
    "To collect is to pick something up.",
    "To close is to shut."
   ]
  },
  {
   "id": "v3",
   "kind": "mc",
   "ctx": "To ask for food",
   "q": "I would like to ___ the fish soup, please.",
   "o": [
    "order",
    "book",
    "collect",
    "recommend"
   ],
   "a": 0,
   "why": "You order food in a restaurant.",
   "ar": "بتعمل order للأكل في المطعم.",
   "w": [
    "",
    "To book is for a room or a ticket.",
    "To collect is to pick it up.",
    "To recommend is to say it is good."
   ]
  },
  {
   "id": "v4",
   "kind": "mc",
   "ctx": "To pick it up",
   "q": "I paid by phone, and I am going to ___ it at eight.",
   "o": [
    "collect",
    "order",
    "close",
    "check"
   ],
   "a": 0,
   "why": "To collect is to go and take it.",
   "ar": "collect معناها تروح تاخده.",
   "w": [
    "",
    "To order is to ask for it.",
    "To close is to shut.",
    "To check is to make sure."
   ]
  },
  {
   "id": "v5",
   "kind": "mc",
   "ctx": "Across from",
   "q": "The bank is ___ the restaurant, on the other side of the street.",
   "o": [
    "opposite",
    "next",
    "beside",
    "behind"
   ],
   "a": 0,
   "why": "Opposite means on the other side.",
   "ar": "opposite معناها في الناحية التانية.",
   "w": [
    "",
    "Next needs to after it.",
    "Beside is right next to it, same side.",
    "Behind is at the back."
   ]
  },
  {
   "id": "v6",
   "kind": "mc",
   "ctx": "The walking distance",
   "q": "It is five minutes ___ from the hotel.",
   "o": [
    "on foot",
    "by foot",
    "with foot",
    "in foot"
   ],
   "a": 0,
   "why": "The phrase is on foot.",
   "ar": "التعبير هو on foot.",
   "w": [
    "",
    "By foot is not used.",
    "With foot is not a phrase.",
    "In foot is not a phrase."
   ]
  },
  {
   "id": "v7",
   "kind": "mc",
   "ctx": "Where two streets meet",
   "q": "The restaurant is on the ___, next to the post office.",
   "o": [
    "corner",
    "block",
    "gate",
    "pier"
   ],
   "a": 0,
   "why": "A corner is where two streets meet.",
   "ar": "الناصية هي مكان التقاء شارعين.",
   "w": [
    "",
    "A block is the distance between streets.",
    "A gate is a door in a wall.",
    "A pier is where boats stop."
   ]
  },
  {
   "id": "v8",
   "kind": "mc",
   "ctx": "The distance between streets",
   "q": "Walk two ___ and you will see the bank.",
   "o": [
    "blocks",
    "corners",
    "gates",
    "streets"
   ],
   "a": 0,
   "why": "A block is the distance from one street to the next.",
   "ar": "block هي المسافة من شارع للشارع اللي بعده.",
   "w": [
    "",
    "A corner is where streets meet, not a distance.",
    "A gate is a door.",
    "Streets are the roads themselves."
   ]
  },
  {
   "id": "v9",
   "kind": "mc",
   "ctx": "Where the food is cooked",
   "q": "The ___ stops taking orders at half past ten.",
   "o": [
    "kitchen",
    "counter",
    "lobby",
    "gate"
   ],
   "a": 0,
   "why": "The kitchen is where the food is cooked, and it closes first.",
   "ar": "المطبخ هو اللي بيقفل الأول.",
   "w": [
    "",
    "The counter is where you pay or collect.",
    "The lobby is in a hotel.",
    "A gate is at an airport."
   ]
  },
  {
   "id": "v10",
   "kind": "mc",
   "ctx": "Up to that time",
   "q": "The restaurant is open ___ eleven.",
   "o": [
    "until",
    "since",
    "for",
    "during"
   ],
   "a": 0,
   "why": "Until marks the time something stops.",
   "ar": "until بتعلم الوقت اللي الحاجة بتقف فيه.",
   "w": [
    "",
    "Since marks the start.",
    "For marks a length of time.",
    "During means inside a period."
   ]
  },
  {
   "id": "v11",
   "kind": "mc",
   "ctx": "From that time",
   "q": "The restaurant has been open ___ twelve.",
   "o": [
    "since",
    "until",
    "for",
    "at"
   ],
   "a": 0,
   "why": "Since marks the start of something still true.",
   "ar": "since بتعلم بداية حاجة لسه مستمرة.",
   "w": [
    "",
    "Until marks the end.",
    "For marks a length.",
    "At marks a point, not a start."
   ]
  },
  {
   "id": "v12",
   "kind": "mc",
   "ctx": "Ready to be taken",
   "q": "They say twenty minutes, and then your order is ___.",
   "o": [
    "ready",
    "open",
    "closed",
    "free"
   ],
   "a": 0,
   "why": "An order that can be taken is ready.",
   "ar": "الطلب اللي خلص وجاهز هو ready.",
   "w": [
    "",
    "Open is for a shop.",
    "Closed is the opposite.",
    "Free means it costs nothing."
   ]
  }
 ]
};

window.LISTEN = {
 "title": {
  "en": "Listening: asking at the hotel desk",
  "ar": "الاستماع: السؤال على مكتب الفندق"
 },
 "lead": {
  "en": "A new conversation, written for this session: Maria asks the concierge for somewhere to eat, and checks everything she is not sure she heard. It is not the deck's own recording, which we do not have.",
  "ar": "محادثة جديدة، مكتوبة للجلسة دي: ماريا بتسأل الكونسيرج عن مكان تاكل فيه، وبتتأكد من كل حاجة مش متأكدة إنها سمعتها. وهي مش تسجيل الديك، اللي مش موجود عندنا."
 },
 "src": {
  "en": "Recorded for this session, 92.00 seconds. The script and the times are in platform/audio-scripts/l5s5.txt.",
  "ar": "متسجلة للجلسة دي، ٩٢٫٠٠ ثانية. السكربت والتوقيتات في platform/audio-scripts/l5s5.txt."
 },
 "people": {
  "Maria": {
   "en": "Maria, a hotel guest",
   "ar": "ماريا، ضيفة في الفندق"
  },
  "Omar": {
   "en": "Omar, the concierge",
   "ar": "عمر، الكونسيرج"
  },
  "Youssef": {
   "en": "Youssef, another guest",
   "ar": "يوسف، ضيف تاني"
  },
  "Hoda": {
   "en": "Hoda, another guest",
   "ar": "هدى، ضيفة تانية"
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
    "en": "Four people in a hotel lobby with other guests standing around. Before you hear it, answer the deck's two questions: what is the conversation about, and where are the people.",
    "ar": "أربعة في لوبي فندق وناس واقفة حواليهم. قبل ما تسمع، جاوب سؤالين الديك: المحادثة عن إيه، والناس فين."
   },
   "phrase": "The Blue Fish, did you say?",
   "line": "l03",
   "say": {
    "start": 12.6,
    "end": 15.4
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Listen for the check",
    "ar": "اسمع التأكد"
   },
   "body": {
    "en": "Every time Maria is not sure, she repeats the words and asks. Listen for did you say, and for the question word at the end.",
    "ar": "كل مرة ماريا مش متأكدة، بتعيد الكلام وبتسأل. اسمع did you say، وأداة الاستفهام في الآخر."
   },
   "phrase": "I'm sorry, did you say two blocks or three?",
   "line": "l07",
   "say": {
    "start": 29.1,
    "end": 32.8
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
   "phrase": "They say twenty minutes, so you can walk there slowly and it will be ready.",
   "line": "l14",
   "say": {
    "start": 60.6,
    "end": 65.2
   }
  }
 ],
 "dlg": {
  "audio": "l5s5-listen.mp3",
  "lines": [
   {
    "id": "l01",
    "who": "Maria",
    "start": 2,
    "end": 7.36,
    "en": "Excuse me, could you help me? I'd like to eat something near the hotel.",
    "ar": "لو سمحت، تقدر تساعدني؟ عايزة آكل حاجة قريبة من الفندق."
   },
   {
    "id": "l02",
    "who": "Omar",
    "start": 7.86,
    "end": 14.13,
    "en": "Of course. There's a small fish restaurant two streets from here. The Blue Fish. It's very good.",
    "ar": "طبعًا. فيه مطعم سمك صغير على بعد شارعين من هنا. The Blue Fish. حلو أوي."
   },
   {
    "id": "l03",
    "who": "Maria",
    "start": 14.63,
    "end": 17.08,
    "en": "The Blue Fish, did you say?",
    "ar": "The Blue Fish، صح كده؟"
   },
   {
    "id": "l04",
    "who": "Omar",
    "start": 17.58,
    "end": 22.05,
    "en": "Yes, the Blue Fish. It's on the corner, next to the post office.",
    "ar": "أيوه، The Blue Fish. على الناصية، جنب مكتب البريد."
   },
   {
    "id": "l05",
    "who": "Maria",
    "start": 22.55,
    "end": 24.56,
    "en": "And how far is it from here?",
    "ar": "وبعيد قد إيه من هنا؟"
   },
   {
    "id": "l06",
    "who": "Omar",
    "start": 25.06,
    "end": 31.01,
    "en": "About five minutes on foot. Go out of the hotel, turn right, and walk two blocks.",
    "ar": "حوالي خمس دقايق مشي. اخرج من الفندق، وخد يمين، وامشي بلوكين."
   },
   {
    "id": "l07",
    "who": "Maria",
    "start": 31.51,
    "end": 34.56,
    "en": "I'm sorry, did you say two blocks or three?",
    "ar": "معلش، بلوكين ولا تلاتة؟"
   },
   {
    "id": "l08",
    "who": "Omar",
    "start": 35.06,
    "end": 37.91,
    "en": "Two. You can't miss it. It has a blue door.",
    "ar": "اتنين. مش هتغلط فيه. بابه أزرق."
   },
   {
    "id": "l09",
    "who": "Youssef",
    "start": 38.41,
    "end": 41.93,
    "en": "Excuse me, at what time does the restaurant close? I'm going there too.",
    "ar": "لو سمحت، المطعم بيقفل الساعة كام؟ أنا كمان رايح هناك."
   },
   {
    "id": "l10",
    "who": "Omar",
    "start": 42.43,
    "end": 46.35,
    "en": "At eleven, but the kitchen stops taking orders at half past ten.",
    "ar": "الساعة حداشر، بس المطبخ بيقفل الطلبات الساعة عشرة ونص."
   },
   {
    "id": "l11",
    "who": "Maria",
    "start": 46.85,
    "end": 51.32,
    "en": "Then I should go now. Can I order by phone and collect it?",
    "ar": "يبقى لازم أروح دلوقتي. أقدر أطلب بالتليفون وآجي آخده؟"
   },
   {
    "id": "l12",
    "who": "Omar",
    "start": 51.82,
    "end": 57.59,
    "en": "You can. I can call them for you. What would you like? They do a very good fish soup.",
    "ar": "تقدر. أقدر أكلمهم لك. تحبي إيه؟ عندهم شوربة سمك حلوة أوي."
   },
   {
    "id": "l13",
    "who": "Maria",
    "start": 58.09,
    "end": 62.09,
    "en": "A fish soup then, and a bottle of water.",
    "ar": "شوربة سمك يبقى، وأزازة مية."
   },
   {
    "id": "l14",
    "who": "Omar",
    "start": 62.59,
    "end": 71.37,
    "en": "Right. And how long do you have to wait for the order? They say twenty minutes, so you can walk there slowly and it will be ready.",
    "ar": "تمام. وتستني قد إيه للطلب؟ بيقولوا عشرين دقيقة، فتقدري تمشي على مهلك ويبقى جاهز."
   },
   {
    "id": "l15",
    "who": "Hoda",
    "start": 71.87,
    "end": 74.97,
    "en": "Excuse me, is there a bank near the hotel as well?",
    "ar": "لو سمحت، فيه بنك قريب من الفندق كمان؟"
   },
   {
    "id": "l16",
    "who": "Omar",
    "start": 75.47,
    "end": 80.63,
    "en": "There is one opposite the restaurant, on the other side of the corner. It closes at five.",
    "ar": "فيه واحد قصاد المطعم، في الناحية التانية من الناصية. بيقفل الساعة خمسة."
   },
   {
    "id": "l17",
    "who": "Hoda",
    "start": 81.13,
    "end": 84.53,
    "en": "Thank you. And the fish restaurant, is it open now?",
    "ar": "شكرًا. ومطعم السمك، فاتح دلوقتي؟"
   },
   {
    "id": "l18",
    "who": "Omar",
    "start": 85.03,
    "end": 87.96,
    "en": "Since twelve. You are both in time.",
    "ar": "من الساعة اتناشر. انتوا الاتنين في الوقت."
   },
   {
    "id": "l19",
    "who": "Maria",
    "start": 88.46,
    "end": 90.47,
    "en": "Thank you very much.",
    "ar": "شكرًا جزيلًا."
   },
   {
    "id": "l20",
    "who": "Omar",
    "start": 90.97,
    "end": 92.2,
    "en": "Enjoy your evening.",
    "ar": "استمتعوا بمساكم."
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "Where are the people, and how many speak?",
   "o": [
    "Four, in a hotel lobby",
    "Two, in a restaurant",
    "Three, at a bus station",
    "Five, at an airport"
   ],
   "a": 0,
   "why": {
    "en": "Maria, Omar, Youssef and Hoda all speak, in the hotel lobby.",
    "ar": "ماريا وعمر ويوسف وهدى كلهم بيتكلموا، في لوبي الفندق."
   }
  },
  {
   "id": "q2",
   "q": "What does she want?",
   "o": [
    "Something to eat near the hotel",
    "A bank",
    "A taxi",
    "A room for the night"
   ],
   "a": 0,
   "why": {
    "en": "She says she would like to eat something near the hotel.",
    "ar": "بتقول إنها عايزة تاكل حاجة قريبة من الفندق."
   }
  },
  {
   "id": "q3",
   "q": "What does the concierge recommend?",
   "o": [
    "The Blue Fish, a small fish restaurant",
    "The hotel kitchen",
    "A café in the lobby",
    "The post office"
   ],
   "a": 0,
   "why": {
    "en": "He recommends the Blue Fish, two streets away.",
    "ar": "بيرشح The Blue Fish، على بعد شارعين."
   }
  },
  {
   "id": "q4",
   "q": "How far is it, and where is it?",
   "o": [
    "Five minutes on foot, on the corner next to the post office",
    "Ten minutes by car, opposite the bank",
    "Two minutes on foot, behind the hotel",
    "Twenty minutes on foot, next to the cinema"
   ],
   "a": 0,
   "why": {
    "en": "He says about five minutes on foot, on the corner next to the post office.",
    "ar": "بيقول حوالي خمس دقايق مشي، على الناصية جنب مكتب البريد."
   }
  },
  {
   "id": "q5",
   "q": "How long does she have to wait for her order?",
   "o": [
    "About twenty minutes",
    "About five minutes",
    "About an hour",
    "No time at all"
   ],
   "a": 0,
   "why": {
    "en": "They say twenty minutes, so she can walk there slowly.",
    "ar": "بيقولوا عشرين دقيقة، فتقدر تمشي على مهلك."
   }
  },
  {
   "id": "q6",
   "q": "Which of these is a checking question from the conversation?",
   "o": [
    "I'm sorry, did you say two blocks or three?",
    "How far is it from here?",
    "What would you like?",
    "It has a blue door."
   ],
   "a": 0,
   "why": {
    "en": "That one repeats what she heard and asks about the part she missed.",
    "ar": "دي بتعيد اللي سمعته وبتسأل عن الجزء اللي فاتها."
   }
  }
 ]
};
window.SHADOW = {
 "audio": "l5s5-listen.mp3",
 "minTakes": 1,
 "note": {
  "en": "Six lines from the listening, at their own timings in that file. The slow version of each line is a separate clip.",
  "ar": "ستة سطور من الاستماع، بتوقيتاتها في الملف. النسخة البطيئة من كل سطر تسجيل لوحده."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Maria",
   "slow": "l5s5-s01-slow.mp3",
   "start": 2.0,
   "end": 7.36,
   "ref": "l01",
   "text": "Excuse me, could you help me? I'd like to eat something near the hotel.",
   "ar": "لو سمحت، تقدر تساعدني؟ عايزة آكل حاجة قريبة من الفندق.",
   "tip": {
    "en": "A polite opener, then the want: I'd like to eat something.",
    "ar": "بداية مؤدبة، وبعدين الطلب: I'd like to eat something."
   }
  },
  {
   "id": "s02",
   "who": "Omar",
   "slow": "l5s5-s02-slow.mp3",
   "start": 7.86,
   "end": 14.13,
   "ref": "l02",
   "text": "Of course. There's a small fish restaurant two streets from here. The Blue Fish. It's very good.",
   "ar": "طبعًا. فيه مطعم سمك صغير على بعد شارعين من هنا. The Blue Fish. حلو أوي.",
   "tip": {
    "en": "Three facts in one turn: a small restaurant, two streets, very good. Pause between them.",
    "ar": "تلات معلومات في نفس الدور: مطعم صغير، وشارعين، وحلو أوي. وقف بينهم."
   }
  },
  {
   "id": "s03",
   "who": "Maria",
   "slow": "l5s5-s03-slow.mp3",
   "start": 14.63,
   "end": 17.08,
   "ref": "l03",
   "text": "The Blue Fish, did you say?",
   "ar": "The Blue Fish، صح كده؟",
   "tip": {
    "en": "The echo question is short: the name, then did you say.",
    "ar": "السؤال التكراري قصير: الاسم، وبعدين did you say."
   }
  },
  {
   "id": "s04",
   "who": "Omar",
   "slow": "l5s5-s04-slow.mp3",
   "start": 25.06,
   "end": 31.01,
   "ref": "l06",
   "text": "About five minutes on foot. Go out of the hotel, turn right, and walk two blocks.",
   "ar": "حوالي خمس دقايق مشي. اخرج من الفندق، وخد يمين، وامشي بلوكين.",
   "tip": {
    "en": "Three instructions in a row: out, right, two blocks.",
    "ar": "تلات تعليمات ورا بعض: اخرج، ويمين، وبلوكين."
   }
  },
  {
   "id": "s05",
   "who": "Maria",
   "slow": "l5s5-s05-slow.mp3",
   "start": 31.51,
   "end": 34.56,
   "ref": "l07",
   "text": "I'm sorry, did you say two blocks or three?",
   "ar": "معلش، بلوكين ولا تلاتة؟",
   "tip": {
    "en": "Two blocks or three is one question, said quickly, with the stress on the numbers.",
    "ar": "two blocks or three سؤال واحد، بيتقال بسرعة، والتشديد على الأرقام."
   }
  },
  {
   "id": "s06",
   "who": "Omar",
   "slow": "l5s5-s06-slow.mp3",
   "start": 62.59,
   "end": 71.37,
   "ref": "l14",
   "text": "Right. And how long do you have to wait for the order? They say twenty minutes, so you can walk there slowly and it will be ready.",
   "ar": "تمام. وتستني قد إيه للطلب؟ بيقولوا عشرين دقيقة، فتقدري تمشي على مهلك ويبقى جاهز.",
   "tip": {
    "en": "Twenty minutes, then the reason: so you can walk there slowly.",
    "ar": "عشرين دقيقة، وبعدين السبب: so you can walk there slowly."
   }
  }
 ]
};

window.READING = {"title":{"en":"Reading: a city on the river","ar":"القراءة: مدينة على النهر"},"lead":{"en":"A short passage about Aswan: the river, the boats, the market, and what happened when the writer asked for directions. Read it once, then answer.","ar":"نص قصير عن أسوان: النهر والمراكب والسوق، واللي حصل لما الكاتب سأل عن الطريق. اقرأه مرة، وبعدين جاوب."},"src":{"en":"Written for this session.","ar":"مكتوب للجلسة دي."},"passage":["Aswan is a city in the south of Egypt, and the river runs through it like a wide street. You can take a small boat, a felucca, from one bank to the other in ten minutes, and people do it the way other people take a bus. The water is full of boats all day, and the men who sail them call to each other from boat to boat.","The first time I went, I did what every visitor does: I asked. Excuse me, is there a market near here? There is one, a man told me, behind the station, but did you say market or museum? I said market, and he said, then go straight ahead for two blocks, turn right at the mosque, and walk up. It is on your left, you can't miss it. It took me half an hour, because I turned right at the wrong mosque, and I did not check the way twice. The second time I asked, I repeated the answer back to the man before I walked away, the way my mother taught me, and I arrived in five minutes.","Aswan is slower than Cairo, and the people there will tell you that this is the point. Nobody hurries at the market, and the best time to walk along the river is just before the sun goes down, when the boats come back."],"pass":0.7,"personal":{"q":{"en":"Now write about yourself, in four sentences: a city you have visited, one thing you saw there, one thing you would recommend to a visitor, and how you would tell them to get there.","ar":"اكتب عن نفسك في أربع جمل: مدينة زرتها، وحاجة شفتها هناك، وحاجة تترشحها لزائر، وإزاي هتقول له يوصلها."},"model":{"en":"I visited Alexandria last summer, and I saw the old library from the sea. I would recommend the fish restaurants near the harbour, because the food is fresh and cheap. To get there, you go along the corniche until you see the fort, then turn right at the traffic lights. It takes about fifteen minutes on foot, and you can't miss it.","ar":"زرت إسكندرية الصيف اللي فات، وشفت المكتبة القديمة من البحر. أرشح مطاعم السمك اللي جنب الميناء، لأن الأكل طازة ورخيص. عشان توصل، تمشي على الكورنيش لحد ما تشوف القلعة، وبعدين خد يمين عند الإشارة. الطريق حوالي ربع ساعة مشي، ومش هتغلط فيه."}},"qs":[{"id":"r1","q":"Where is Aswan?","o":["In the south of Egypt","In the north of Egypt","On an island in the sea","Near Alexandria"],"a":0,"why":{"en":"The first line says Aswan is a city in the south of Egypt.","ar":"أول سطر بيقول أسوان مدينة في جنوب مصر."},"w":["","The text says the south, not the north.","Aswan is on the river, not on an island in the sea.","Alexandria is not mentioned."]},{"id":"r2","q":"How long does the felucca take from one bank to the other?","o":["Ten minutes","Five minutes","Half an hour","Two hours"],"a":0,"why":{"en":"The text says ten minutes.","ar":"النص بيقول عشر دقايق."},"w":["","Five minutes is how long the writer took to arrive the second time, not the boat trip.","Half an hour is how long he walked the first time.","Two hours is not in the text."]},{"id":"r3","q":"What did the man ask the visitor to check?","o":["Whether he said market or museum","Whether he wanted a boat","Whether he had a ticket","Whether he was a visitor"],"a":0,"why":{"en":"The man asked: did you say market or museum?","ar":"الراجل سأله: قلت سوق ولا متحف؟"},"w":["","The boat is not what the man asked about.","A ticket is not mentioned.","The man did not ask whether he was a visitor."]},{"id":"r4","q":"Why did it take half an hour the first time?","o":["He turned right at the wrong mosque","The market was closed","He took a boat","He asked nobody"],"a":0,"why":{"en":"He turned right at the wrong mosque and did not check the way twice.","ar":"خد يمين عند جامع غلط ومتشكّش في الطريق مرتين."},"w":["","The text does not say the market was closed.","He walked, and the boat is the river crossing.","He did ask; that is how he got the directions."]},{"id":"r5","q":"What did he do differently the second time?","o":["He repeated the answer back before he walked away","He took a taxi","He drew a map","He asked two people"],"a":0,"why":{"en":"He repeated the answer back before he walked away.","ar":"كرر الإجابة قبل ما يمشي."},"w":["","A taxi is not in the text.","He did not draw a map.","He asked one man, not two."]},{"id":"r6","q":"When is the best time to walk along the river?","o":["Just before the sun goes down","Early in the morning","At noon","After midnight"],"a":0,"why":{"en":"The last paragraph says just before the sun goes down, when the boats come back.","ar":"آخر فقرة بتقول قبل الغروب، لما المراكب ترجع."},"w":["","Early morning is not in the text.","Noon is not in the text.","After midnight is not in the text."]}],"text":["Aswan is a city in the south of Egypt, and the river runs through it like a wide street. You can take a small boat, a felucca, from one bank to the other in ten minutes, and people do it the way other people take a bus. The water is full of boats all day, and the men who sail them call to each other from boat to boat.","The first time I went, I did what every visitor does: I asked. Excuse me, is there a market near here? There is one, a man told me, behind the station, but did you say market or museum? I said market, and he said, then go straight ahead for two blocks, turn right at the mosque, and walk up. It is on your left, you can't miss it. It took me half an hour, because I turned right at the wrong mosque, and I did not check the way twice. The second time I asked, I repeated the answer back to the man before I walked away, the way my mother taught me, and I arrived in five minutes.","Aswan is slower than Cairo, and the people there will tell you that this is the point. Nobody hurries at the market, and the best time to walk along the river is just before the sun goes down, when the boats come back."]};

window.WRITING = {
 "title": {
  "en": "Writing: a place I would recommend",
  "ar": "الكتابة: مكان أرشحه"
 },
 "lead": {
  "en": "Write six sentences about a place you would recommend to a visitor: what it is, why it is good, and how to get there from the nearest landmark.",
  "ar": "اكتب ست جمل عن مكان تترشحه لزائر: إيه هو، وليه حلو، وإزاي يوصل له من أقرب علامة."
 },
 "min": 40,
 "max": 70,
 "must": [
  "one sentence that recommends it and says why",
  "the route in at least two steps",
  "one checking or echo question you would ask on the way",
  "one sentence about when it is open or busy"
 ],
 "rubric": [
  "Six sentences that hold together as one recommendation.",
  "The route is in order and ends by saying where the place is.",
  "The checking question is used correctly: repeat the words, then ask.",
  "The time it is open or busy is in the last sentence."
 ],
 "model": "I would recommend the fish restaurant on the corner of my street, because the food is fresh and it is cheap. Go out of the metro station and turn left, then walk two blocks until you see the post office. The restaurant is opposite it, with a blue door. It is open from twelve until eleven, and the kitchen stops at half past ten. If you go at eight it is very busy, so book a table by phone. Ask for the fish soup, and tell them I sent you.",
 "checklist": [
  "Did you write six sentences?",
  "Is the route in order, in at least two steps?",
  "Is there one checking or echo question?",
  "Does the last sentence say when it is open or busy?"
 ]
};

window.SPEAKING = {
 "title": {
  "en": "Speaking: checking, and giving the way",
  "ar": "التحدث: التأكد، وإعطاء الطريق"
 },
 "lead": {
  "en": "One minute for each question. The last two are done in pairs, and the listener must repeat the answer back.",
  "ar": "دقيقة لكل سؤال. آخر سؤالين في مجموعات، واللي بيسمع لازم يكرر الإجابة."
 },
 "need": 60,
 "prompts": [
  "Which city would you show a visitor first, and why?",
  "What do you check before you travel, and why?",
  "Tell the class about a time you did not hear something and had to ask again.",
  "Give your partner directions to the nearest café in four steps, and have them repeat it back.",
  "Ask your partner three echo questions about a place they know, and check each answer."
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
  "session": 6,
  "title": {
   "en": "Going away",
   "ar": "السفر والرحيل"
  }
 },
 "pass": 0.7,
 "marks": [
  "going to",
  "book",
  "pack",
  "passport",
  "luggage",
  "check in"
 ],
 "readingTitle": {
  "en": "The conversation: at the bus station, about a trip",
  "ar": "المحادثة: في المحطة، عن رحلة"
 },
 "errorNote": {
  "en": "This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.",
  "ar": "ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني."
 },
 "vocab": [
  {
   "en": "going to",
   "ar": "ناوي/هـ",
   "pct": 100,
   "ex": "I'm going to travel in July.",
   "def": "How you talk about a plan you have decided.",
   "src": "session"
  },
  {
   "en": "book",
   "ar": "يحجز",
   "pct": 100,
   "ex": "I'm going to book the ticket tonight.",
   "def": "To reserve a ticket or a room before you go.",
   "src": "session"
  },
  {
   "en": "pack",
   "ar": "يحزم",
   "pct": 100,
   "ex": "She is going to pack after she checks her passport.",
   "def": "To put your things in a bag.",
   "src": "session"
  },
  {
   "en": "passport",
   "ar": "جواز السفر",
   "pct": 100,
   "ex": "My passport took three weeks last year.",
   "def": "The document you need to travel to another country.",
   "src": "session"
  },
  {
   "en": "luggage",
   "ar": "الشنط/الأمتعة",
   "pct": 100,
   "ex": "Your luggage goes in the hold.",
   "def": "The bags you take on a trip.",
   "src": "session"
  },
  {
   "en": "hand luggage",
   "ar": "شنطة اليد",
   "pct": 100,
   "ex": "The small bag is your hand luggage.",
   "def": "The small bag you keep with you on the plane.",
   "src": "session"
  },
  {
   "en": "check in",
   "ar": "يعمل تشيك إن",
   "pct": 100,
   "ex": "You check in before security.",
   "def": "To tell the airline you have arrived.",
   "src": "session"
  },
  {
   "en": "gate",
   "ar": "بوابة الطيارة",
   "pct": 100,
   "ex": "Then you wait at the gate.",
   "def": "Where you get on the plane.",
   "src": "session"
  }
 ],
 "quiz": [
  {
   "id": "p1",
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
   "id": "p2",
   "q": "\"Have you ___ the ticket yet?\"",
   "o": [
    "booked",
    "book",
    "booking",
    "books"
   ],
   "a": 0,
   "why": {
    "en": "After have, the verb takes its third form: booked.",
    "ar": "بعد have الفعل بياخد تصريفه التالت: booked."
   }
  },
  {
   "id": "p3",
   "q": "\"I'll ___ after I check my passport.\"",
   "o": [
    "pack",
    "packing",
    "packed",
    "to pack"
   ],
   "a": 0,
   "why": {
    "en": "After will the verb stays plain.",
    "ar": "بعد will الفعل بيفضل في أصله."
   }
  },
  {
   "id": "p4",
   "q": "\"The small bag you keep with you is your ___.\"",
   "o": [
    "hand luggage",
    "luggage",
    "passport",
    "gate"
   ],
   "a": 0,
   "why": {
    "en": "The small bag with you is hand luggage.",
    "ar": "الشنطة الصغيرة اللي معاك هي hand luggage."
   }
  },
  {
   "id": "p5",
   "q": "\"You ___ before you go through security.\"",
   "o": [
    "check in",
    "check",
    "checking",
    "checked"
   ],
   "a": 0,
   "why": {
    "en": "The phrase is check in.",
    "ar": "التعبير هو check in."
   }
  }
 ],
 "dialogue": [
  {
   "who": "Karim",
   "text": "Are you going away this summer?",
   "ar": "مسافرة الصيف ده؟",
   "audio": "prep-l5s5-s01.mp3"
  },
  {
   "who": "Salma",
   "text": "I am. I'm going to visit my sister in Turkey, in July.",
   "ar": "أيوه. ناوية أزور أختي في تركيا، في يوليو.",
   "audio": "prep-l5s5-s02.mp3"
  },
  {
   "who": "Karim",
   "text": "Turkey? And have you booked the ticket?",
   "ar": "تركيا؟ وحجزتي التذكرة؟",
   "audio": "prep-l5s5-s03.mp3"
  },
  {
   "who": "Salma",
   "text": "Not yet. I'm going to book it tonight, and then I'll pack. I mean, I'll pack after I check my passport.",
   "ar": "لسه. هحجزها الليلة، وبعدين أحزم. يعني، هحزم بعد ما أتأكد من جواز السفر.",
   "audio": "prep-l5s5-s04.mp3"
  },
  {
   "who": "Karim",
   "text": "My passport took three weeks last year, so check it early.",
   "ar": "جوازي خد تلات أسابيع السنة اللي فاتت، فاتأكدي منه بدري.",
   "audio": "prep-l5s5-s05.mp3"
  },
  {
   "who": "Salma",
   "text": "Three weeks? Then I'm going to check it this evening, before anything else.",
   "ar": "تلات أسابيع؟ يبقى هتأكد منه الليلة، قبل أي حاجة.",
   "audio": "prep-l5s5-s06.mp3"
  }
 ],
 "readQ": {
  "q": "What is Salma going to do tonight, and what does she check first?",
  "o": [
   "Book the ticket, and check her passport first",
   "Pack, and book the ticket first",
   "Check her passport, and pack first",
   "Visit her sister, and book the ticket first"
  ],
  "a": 0,
  "why": {
   "en": "She is going to book it tonight, and she corrects herself: I'll pack after I check my passport.",
   "ar": "هتحجز الليلة، وبتصحح: هحزم بعد ما أتأكد من الجواز."
  }
 },
 "dialoguePending": false,
 "wordsAudio": false,
 "video": {
  "file": "l5s5-prep.mp4",
  "poster": "l5s5-prep-poster.webp",
  "covers": [
   {
    "en": "the title: before Session 6, going away",
    "ar": "العنوان: قبل الجلسة ٦، السفر"
   },
   {
    "en": "going to for a plan",
    "ar": "going to للخطة"
   },
   {
    "en": "book a ticket, pack a bag, check your passport",
    "ar": "book a ticket و pack a bag و check your passport"
   },
   {
    "en": "luggage and hand luggage",
    "ar": "luggage و hand luggage"
   },
   {
    "en": "check in, security, the gate",
    "ar": "check in و security و gate"
   },
   {
    "en": "bring three sentences about a trip",
    "ar": "هات تلات جمل عن رحلة"
   }
  ]
 },
 "videoQs": [
  {
   "id": "v1",
   "q": "Which form does the video use for a plan?",
   "o": [
    "Going to",
    "The past simple",
    "The present perfect",
    "Will only"
   ],
   "a": 0,
   "why": {
    "en": "The video uses going to: I am going to travel in July.",
    "ar": "الفيديو بيستخدم going to: I am going to travel in July."
   }
  },
  {
   "id": "v2",
   "q": "What do you do before a trip, according to the video?",
   "o": [
    "Book a ticket, pack a bag, check your passport",
    "Buy new clothes",
    "Call the hotel",
    "Learn a language"
   ],
   "a": 0,
   "why": {
    "en": "It names those three.",
    "ar": "بيسمي التلاتة دول."
   }
  },
  {
   "id": "v3",
   "q": "What is the small bag you keep with you called?",
   "o": [
    "Hand luggage",
    "Luggage",
    "A case",
    "A box"
   ],
   "a": 0,
   "why": {
    "en": "The video says the small one is your hand luggage.",
    "ar": "الفيديو بيقول الصغيرة هي hand luggage."
   }
  },
  {
   "id": "v4",
   "q": "What does the video ask you to bring to the next session?",
   "o": [
    "Three sentences about a trip you are going to take",
    "A photograph of a suitcase",
    "A ticket",
    "A recorded voice note"
   ],
   "a": 0,
   "why": {
    "en": "It asks for three sentences and one thing you must do before the trip.",
    "ar": "بيطلب تلات جمل وحاجة واحدة لازم تعملها قبل الرحلة."
   }
  }
 ]
};
