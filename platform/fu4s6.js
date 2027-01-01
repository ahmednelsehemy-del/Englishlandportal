/* FU4, Session 6: the content module for one session, in the same shape as fu4s1.js to fu4s5.js.

 Source of every line below:
 session = FU4/Session6.pptx, 11 slides, "I can ride a bike!"
 audio = the recordings embedded in that deck (words, listen)
 deck = the lecture is the deck itself, one card per slide, produced by deckbuild.py from the same file
 listen = the deck's own recording of Tim and Grandpa
 reading = the same conversation, word for word, as the passage, with questions built from it and nothing else
 prep = the five vowel words for Session 7, taken from the deck's own phonics list

 STATUS: built, not published, not yet walked.
 The story is the slot and nothing else: Ahmed is writing the stories and will send them. */

window.SESSION_KEY = 'fu4s6';
window.SESSION_LEVEL = 4;
window.SESSION_N = 6;
window.COURSE = 'FU4';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep', 'story'];

window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- THE LECTURE: one card per slide, filled from the deck by mkstudy2.py ---------- */
/* ---------- THE LECTURE: the deck's 9 exercises in the deck's order ---------- */
window.STUDY = [
 {
  "id": "how",
  "type": "how",
  "src": "deck 11 slides, Unit 3 Lessons One and Two, book pp.20-21",
  "title": {
   "en": "How this session works",
   "ar": "كيف تعمل الجلسة"
  },
  "facts": [
   {
    "k": {
     "en": "Level",
     "ar": "المستوى"
    },
    "v": {
     "en": "A1 children, level 4",
     "ar": "A1 أطفال، مستوى ٤"
    }
   },
   {
    "k": {
     "en": "Deck",
     "ar": "الديك"
    },
    "v": {
     "en": "Family and Friends 2, Unit 3, Lessons One and Two, pp.20-21, 9 exercises",
     "ar": "Family and Friends 2، وحدة ٣، الدروس ١-٢، ص٢٠-٢١، ٩ تمارين"
    }
   },
   {
    "k": {
     "en": "To finish",
     "ar": "لتنهي"
    },
    "v": {
     "en": "Do every card in the deck's order and say the answers aloud.",
     "ar": "أنجز كل كارت بترتيب الديك وقول الإجابات بصوت عالٍ."
    }
   }
  ]
 },
 {
  "id": "words1",
  "type": "phrases",
  "src": "deck p.20 L1 ex1, audio 26",
  "title": {
   "en": "Listen, point and repeat: activities",
   "ar": "اسمع وأشر وكرر: الأنشطة"
  },
  "lead": {
   "en": "Six activities. Play the recording and point at each picture.",
   "ar": "ست أنشطة. شغّل التسجيل وأشر على كل صورة."
  },
  "items": [
   {
    "en": "ride a bike",
    "ar": "يسوق عجلة"
   },
   {
    "en": "ride a horse",
    "ar": "يركب حصان"
   },
   {
    "en": "skate",
    "ar": "يتزحلق"
   },
   {
    "en": "skateboard",
    "ar": "سكاتبورد"
   },
   {
    "en": "play tennis",
    "ar": "يلعب تنس"
   },
   {
    "en": "play football",
    "ar": "يلعب كورة"
   }
  ],
  "pic": "fu4s6-img1.webp",
  "audio": "fu4s6-aud1.mp3"
 },
 {
  "id": "words2",
  "type": "game",
  "src": "deck p.20 L1 ex2: the book prints track 27, the deck has no file for it",
  "title": {
   "en": "Listen and chant",
   "ar": "اسمع وردّد"
  },
  "lead": {
   "en": "The chant uses the same six activities. The deck slide has no recording on it, so say the chant with the beat: Ride a bike! Ride a horse! Skate! Skateboard! Play tennis! Play football!",
   "ar": "الترديد بنفس الست أنشطة. سلايد الديك مفيهاش تسجيل، فقول الترديد بالإيقاع: Ride a bike! Ride a horse! Skate! Skateboard! Play tennis! Play football!"
  },
  "rules": {
   "en": "Choose the activity.",
   "ar": "اختار النشاط."
  },
  "qs": [
   {
    "q": "You do it on two wheels with pedals.",
    "o": [
     "ride a bike",
     "ride a horse",
     "skate",
     "play tennis"
    ],
    "a": 0,
    "why": {
     "en": "A bike has two wheels and pedals.",
     "ar": "العجلة بعجلتين ودواسات."
    },
    "img": "fu4s6-img3.webp"
   },
   {
    "q": "You do it on an animal.",
    "o": [
     "ride a horse",
     "ride a bike",
     "skateboard",
     "play football"
    ],
    "a": 0,
    "why": {
     "en": "You ride a horse.",
     "ar": "بتركب الحصان."
    }
   },
   {
    "q": "You hit a ball over a net with a racket, one against one.",
    "o": [
     "play tennis",
     "play football",
     "skate",
     "ride a bike"
    ],
    "a": 0,
    "why": {
     "en": "Tennis: a racket and a net.",
     "ar": "التنس: مضرب وشبكة."
    }
   },
   {
    "q": "You kick a ball into a goal.",
    "o": [
     "play football",
     "play tennis",
     "skateboard",
     "ride a horse"
    ],
    "a": 0,
    "why": {
     "en": "Football: kick the ball.",
     "ar": "الكورة: تشوط الكورة."
    }
   }
  ]
 },
 {
  "id": "story1",
  "type": "pics",
  "src": "deck p.20 L1 ex3, audio 28",
  "title": {
   "en": "Listen and read: Tim and Grandpa",
   "ar": "اسمع واقرا: تيم وجده"
  },
  "lead": {
   "en": "Tim can skate and skateboard, but he can't ride a bike. Read, then say each line with the recording.",
   "ar": "تيم يعرف يتزحلق وسكاتبورد، بس مش عارف يسوق عجلة. اقرا، وبعدين قول كل سطر مع التسجيل."
  },
  "figs": [
   {
    "img": "fu4s6-img4.webp",
    "cap": "1 I can skate. I can swim. And I can skateboard. 2 But I can't ride a bike. Can you teach me please, Grandpa? Yes, of course. 3 I'm scared, Grandpa. Be brave. I'm here, behind you. 4 Grandpa. Are you there? Yes, I'm here. Don't stop! 5 I can't do this. I can't ride a bike. Are you still there? Tim! 6 Look. You can ride a bike now! Wow! Thanks Grandpa!"
   }
  ],
  "audio": "fu4s6-aud2.mp3"
 },
 {
  "id": "rp1",
  "type": "roleplay",
  "src": "deck p.20 Role-Play: Teach Me, Grandpa!",
  "title": {
   "en": "Role-play: teach me, Grandpa!",
   "ar": "لعب دور: علّمني يا جدي!"
  },
  "lead": {
   "en": "A is Tim; B is Grandpa.",
   "ar": "A هو تيم؛ B هو جده."
  },
  "rules": {
   "en": "Tim asks for help; act it out, scared then happy, then swap and choose a new activity.",
   "ar": "تيم يطلب المساعدة؛ مثّلها، خايف وبعدين مبسوط، وبعدين اتبدلوا واختاروا نشاط جديد."
  },
  "roles": [
   {
    "role": "Tim",
    "brief": "You ask Grandpa to teach you.",
    "tasks": [
     "Say I can skate. But I can't ride a bike.",
     "Say Can you teach me, please, Grandpa?",
     "Say I'm scared, Grandpa."
    ],
    "phrases": [
     "I can skate. But I can't ride a bike.",
     "Can you teach me, please, Grandpa?",
     "I'm scared, Grandpa."
    ]
   },
   {
    "role": "Grandpa",
    "brief": "You help Tim.",
    "tasks": [
     "Say Yes, of course.",
     "Say Be brave. I'm here, behind you.",
     "Say Look. You can ride a bike now!"
    ],
    "phrases": [
     "Yes, of course.",
     "Be brave. I'm here, behind you.",
     "Look. You can ride a bike now!"
    ]
   }
  ],
  "done": {
   "en": "Role-play done",
   "ar": "خلص اللعب"
  },
  "hint": {
   "en": "Tick each line as you say it.",
   "ar": "علّم على كل سطر لما تقوله."
  }
 },
 {
  "id": "game1",
  "type": "game",
  "src": "deck p.20 Game: Action Charades",
  "title": {
   "en": "Game: action charades",
   "ar": "لعبة: مثّل النشاط"
  },
  "lead": {
   "en": "Six activity cards in a bag. One pupil mimes; the class guesses.",
   "ar": "ست كروت في شنطة. واحد يمثل والباقي يخمنوا."
  },
  "rules": {
   "en": "Choose the activity the mime shows.",
   "ar": "اختار النشاط اللي التمثيل بيوضحه."
  },
  "qs": [
   {
    "q": "Mime: hands holding handlebars, legs going round.",
    "o": [
     "ride a bike",
     "ride a horse",
     "skate",
     "play tennis"
    ],
    "a": 0,
    "why": {
     "en": "Handlebars and pedals: a bike.",
     "ar": "مقود ودواسات: عجلة."
    }
   },
   {
    "q": "Mime: sitting high, holding reins, bouncing.",
    "o": [
     "ride a horse",
     "ride a bike",
     "skateboard",
     "play football"
    ],
    "a": 0,
    "why": {
     "en": "Reins and bouncing: a horse.",
     "ar": "لجام وتنطيط: حصان."
    }
   },
   {
    "q": "Mime: swinging a racket at a ball.",
    "o": [
     "play tennis",
     "play football",
     "skate",
     "ride a horse"
    ],
    "a": 0,
    "why": {
     "en": "A racket: tennis.",
     "ar": "مضرب: تنس."
    }
   },
   {
    "q": "Mime: kicking with one foot.",
    "o": [
     "play football",
     "play tennis",
     "skateboard",
     "ride a bike"
    ],
    "a": 0,
    "why": {
     "en": "Kicking: football.",
     "ar": "الشوط: كورة."
    }
   }
  ]
 },
 {
  "id": "story2",
  "type": "pics",
  "src": "deck p.21 L2 ex1, audio 28",
  "title": {
   "en": "Listen again and act the story",
   "ar": "اسمع تاني ومثّل القصة"
  },
  "lead": {
   "en": "The deck's Lesson Two exercise: listen to the story again, repeat each line, then act it.",
   "ar": "تمرين الدرس التاني: اسمع القصة تاني، كرر كل سطر، وبعدين مثلها."
  },
  "figs": [
   {
    "img": "fu4s6-img5.webp",
    "cap": "1 I can skate. I can swim. And I can skateboard. 2 But I can't ride a bike. Can you teach me please, Grandpa? Yes, of course. 3 I'm scared, Grandpa. Be brave. I'm here, behind you. 4 Grandpa. Are you there? Yes, I'm here. Don't stop! 5 I can't do this. I can't ride a bike. Are you still there? Tim! 6 Look. You can ride a bike now! Wow! Thanks Grandpa!"
   }
  ],
  "audio": "fu4s6-aud2.mp3"
 },
 {
  "id": "look2",
  "type": "pics",
  "src": "deck p.21 L2 ex2, Look and say",
  "title": {
   "en": "Look and say",
   "ar": "بص وقول"
  },
  "lead": {
   "en": "Four sentences from the picture. Say each one, then find the same idea in the rules card.",
   "ar": "أربع جمل من الصورة. قول كل واحدة، وبعدين لاقي نفس الفكرة في كارت القواعد."
  },
  "figs": [
   {
    "img": "fu4s6-img6.webp",
    "cap": "I can skate. I can't skateboard. Can she play tennis? Yes, she can. Can he ride a bike? No, he can't."
   }
  ]
 },
 {
  "id": "learn2",
  "type": "grammar",
  "src": "deck p.21 L2 ex2, Look and say",
  "title": {
   "en": "I can and I can't",
   "ar": "I can و I can't"
  },
  "lead": {
   "en": "Can says you know how to do something. Can't says you don't. Ask Can he ...? Can she ...? Can they ...? and answer Yes, he can. or No, he can't.",
   "ar": "can معناها تعرف تعملها. can't معناها لأ. اسأل Can he ...? Can she ...? Can they ...? وجاوب Yes, he can. أو No, he can't."
  },
  "rows": [
   {
    "q": "I can skate.",
    "a": "I know how to skate."
   },
   {
    "q": "I can't skateboard.",
    "a": "I do not know how to skateboard."
   },
   {
    "q": "Can she play tennis? Yes, she can.",
    "a": "She knows how."
   },
   {
    "q": "Can he ride a bike? No, he can't.",
    "a": "He does not know how."
   }
  ],
  "rules": [
   {
    "en": "Can is the same for I, he, she, they.",
    "ar": "can زي ما هي مع I و he و she و they."
   },
   {
    "en": "Can't = can not.",
    "ar": "can't = can not."
   }
  ]
 },
 {
  "id": "write2",
  "type": "game",
  "src": "deck p.21 L2 ex3, Write",
  "title": {
   "en": "Write: He, She, They with can or can't",
   "ar": "اكتب: He أو She أو They مع can أو can't"
  },
  "lead": {
   "en": "Look at each picture: who is it, and can they do it?",
   "ar": "بص على كل صورة: مين، ويعرف يعملها ولا لأ؟"
  },
  "rules": {
   "en": "Choose the words that fit the picture.",
   "ar": "اختار الكلمات اللي تناسب الصورة."
  },
  "qs": [
   {
    "q": "A boy next to a horse. He is not riding it.",
    "o": [
     "He can't ride a horse.",
     "He can ride a horse.",
     "She can't ride a horse.",
     "They can ride a horse."
    ],
    "a": 0,
    "why": {
     "en": "One boy who cannot: he can't.",
     "ar": "ولد واحد مش عارف: he can't."
    },
    "img": "fu4s6-img7.webp"
   },
   {
    "q": "Two boys on a pitch, the ball on the ground, one is upset.",
    "o": [
     "They can't play football.",
     "They can play football.",
     "He can't play football.",
     "She can play football."
    ],
    "a": 0,
    "why": {
     "en": "Two boys who cannot: they can't.",
     "ar": "ولدين مش عارفين: they can't."
    }
   },
   {
    "q": "A girl is skating fast.",
    "o": [
     "She can skate.",
     "He can skate.",
     "She can't skate.",
     "They can skate."
    ],
    "a": 0,
    "why": {
     "en": "One girl who can: she can.",
     "ar": "بنت واحدة عارفة: she can."
    }
   },
   {
    "q": "Two women are playing tennis.",
    "o": [
     "They can play tennis.",
     "They can't play tennis.",
     "She can play tennis.",
     "He can play tennis."
    ],
    "a": 0,
    "why": {
     "en": "Two people who can: they can.",
     "ar": "اتنين عارفين: they can."
    }
   },
   {
    "q": "A girl is on crutches and the skateboard is on the ground.",
    "o": [
     "She can't skateboard.",
     "She can skateboard.",
     "They can't skateboard.",
     "He can't skateboard."
    ],
    "a": 0,
    "why": {
     "en": "One girl who cannot: she can't.",
     "ar": "بنت مش عارفة: she can't."
    }
   }
  ]
 },
 {
  "id": "ask2",
  "type": "game",
  "src": "deck p.21 L2 ex4, Point, ask and answer",
  "title": {
   "en": "Point, ask and answer",
   "ar": "أشر واسأل وجاوب"
  },
  "lead": {
   "en": "The same six pictures. Ask Can he ...? Can she ...? Can they ...? and answer.",
   "ar": "نفس الست صور. اسأل Can he ...? Can she ...? Can they ...? وجاوب."
  },
  "rules": {
   "en": "Choose the answer for each question.",
   "ar": "اختار الإجابة لكل سؤال."
  },
  "qs": [
   {
    "q": "Can he ride a bike? (the boy on the bike)",
    "o": [
     "Yes, he can.",
     "No, he can't.",
     "Yes, she can.",
     "No, they can't."
    ],
    "a": 0,
    "why": {
     "en": "He is riding it: yes, he can.",
     "ar": "هو راكبها: yes, he can."
    },
    "img": "fu4s6-img8.webp"
   },
   {
    "q": "Can he ride a horse? (the boy beside the horse)",
    "o": [
     "No, he can't.",
     "Yes, he can.",
     "Yes, they can.",
     "No, she can't."
    ],
    "a": 0,
    "why": {
     "en": "He is not on it: no, he can't.",
     "ar": "هو مش راكب: no, he can't."
    }
   },
   {
    "q": "Can she play tennis? (the girl with the racket)",
    "o": [
     "Yes, she can.",
     "No, she can't.",
     "Yes, he can.",
     "No, they can't."
    ],
    "a": 0,
    "why": {
     "en": "She is playing: yes, she can.",
     "ar": "هي بتلعب: yes, she can."
    }
   },
   {
    "q": "Can they play football? (the two boys with the ball on the ground)",
    "o": [
     "No, they can't.",
     "Yes, they can.",
     "No, he can't.",
     "Yes, she can."
    ],
    "a": 0,
    "why": {
     "en": "They are not playing: no, they can't.",
     "ar": "هم مش بيلعبوا: no, they can't."
    }
   }
  ]
 }
];

/* ---------- PRACTICE ---------- */
window.PRACTICE = {"pass": 0.7, "draw": 15, "gIntro": {"en": "Grammar questions", "ar": "أسئلة القواعد"}, "gBody": {"en": "Every item here asks about this session only: I can and I can't, and asking someone else with can.", "ar": "كل سؤال هنا عن هذه الجلسة فقط: I can وI can't، والسؤال بـ can."}, "vIntro": {"en": "Word questions", "ar": "أسئلة الكلمات"}, "vBody": {"en": "Every item here asks about the six activities of this session.", "ar": "كل سؤال هنا عن أنشطة الجلسة الستة."}, "grammarIds": ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8"], "vocabIds": ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8"], "bank": [{"id": "g1", "kind": "mc", "ctx": "About you", "q": "I ___ ride a bike.", "o": ["can", "cans", "can to", "am can"], "a": 0, "why": "Can never takes an s: \"I can ride a bike.\"", "ar": "can لا تأخذ s."}, {"id": "g2", "kind": "mc", "ctx": "About you, no", "q": "I ___ skate. I'm scared.", "o": ["can't", "don't can", "not can", "can't to"], "a": 0, "why": "The negative of can is can't.", "ar": "النفي can't."}, {"id": "g3", "kind": "mc", "ctx": "Asking Grandpa", "q": "___ you teach me, please?", "o": ["Can", "Do", "Are", "Is"], "a": 0, "why": "Asking about ability uses Can.", "ar": "السؤال عن القدرة بـ Can."}, {"id": "g4", "kind": "mc", "ctx": "Yes", "q": "Can you ride a horse? Yes, I ___.", "o": ["can", "do", "am", "can't"], "a": 0, "why": "The question uses Can, so the short answer is Yes, I can.", "ar": "الإجابة Yes, I can."}, {"id": "g5", "kind": "mc", "ctx": "No", "q": "Can he play tennis? No, he ___.", "o": ["can't", "don't", "isn't", "not can"], "a": 0, "why": "The negative short answer is No, he can't.", "ar": "الإجابة No, he can't."}, {"id": "g6", "kind": "mc", "ctx": "About her", "q": "She ___ play football.", "o": ["can", "cans", "can to", "is can"], "a": 0, "why": "Can does not change with he, she or it.", "ar": "can لا تتغير مع she."}, {"id": "g7", "kind": "mc", "ctx": "Two things", "q": "I can skate ___ I can't skateboard.", "o": ["but", "and", "or", "so"], "a": 0, "why": "The two ideas are opposite, so the word is but.", "ar": "الفكرتان متعاكستان، فالكلمة but."}, {"id": "g8", "kind": "mc", "ctx": "About them", "q": "___ they swim? Yes, they can.", "o": ["Can", "Do", "Are", "Is"], "a": 0, "why": "The answer starts with Yes, they can, so the question is Can they swim?", "ar": "الإجابة Yes, they can، فالسؤال بـ Can."}, {"id": "v1", "kind": "mc", "ctx": "Which activity?", "q": "You do this on two wheels and you push the pedals.", "o": ["ride a bike", "ride a horse", "skate", "play tennis"], "a": 0, "why": "A bike has two wheels and pedals.", "ar": "الدراجة بعجلتين ودواسات."}, {"id": "v2", "kind": "mc", "ctx": "Which activity?", "q": "You sit on an animal and it walks.", "o": ["ride a horse", "ride a bike", "skateboard", "play football"], "a": 0, "why": "You ride a horse.", "ar": "تركب الحصان."}, {"id": "v3", "kind": "mc", "ctx": "Which activity?", "q": "You stand on a board with four wheels.", "o": ["skateboard", "skate", "play tennis", "ride a horse"], "a": 0, "why": "That is a skateboard.", "ar": "هذا الـ skateboard."}, {"id": "v4", "kind": "mc", "ctx": "Which activity?", "q": "You move on ice with boots that have blades.", "o": ["skate", "skateboard", "ride a bike", "play tennis"], "a": 0, "why": "Skate: you move on the ice.", "ar": "skate على الجليد."}, {"id": "v5", "kind": "mc", "ctx": "Which activity?", "q": "You hit a ball over a net with a racket.", "o": ["play tennis", "play football", "skate", "ride a bike"], "a": 0, "why": "Tennis: a racket and a net.", "ar": "التنس: مضرب وشبكة."}, {"id": "v6", "kind": "mc", "ctx": "Which activity?", "q": "You kick a ball with your feet.", "o": ["play football", "play tennis", "skate", "ride a horse"], "a": 0, "why": "Football is the game you play with your feet.", "ar": "كرة القدم تُلعب بالقدمين."}, {"id": "v7", "kind": "mc", "ctx": "In the story", "q": "What can Tim do already?", "o": ["He can skate", "He can ride a bike", "He can play tennis", "He can ride a horse"], "a": 0, "why": "Tim says \"I can skate. But I can't ride a bike.\"", "ar": "تيم يقول \"I can skate.\""}, {"id": "v8", "kind": "mc", "ctx": "In the story", "q": "Who teaches Tim?", "o": ["Grandpa", "His mum", "His teacher", "His friend"], "a": 0, "why": "Tim asks Grandpa: \"Can you teach me, please, grandpa?\"", "ar": "تيم يسأل جده."}]};

/* ---------- LISTENING: the deck's own recording of Tim and Grandpa ---------- */
window.LISTEN = {
 "people": {"Adam": {"en": "Adam", "ar": "آدم"}, "Mum": {"en": "Mum", "ar": "ماما"}},
 "title": {
  "en": "Listening: at the beach",
  "ar": "استماع: على البحر"
 },
 "lead": {
  "en": "A platform recording, made for this session: a mother asks Adam what he and his sister can do at the beach. It uses can and can't with activities, and it is not the book's story.",
  "ar": "تسجيل من المنصة، معمول للجلسة دي: أم بتسأل آدم هو وأخته يعرفوا يعملوا إيه على البحر. بيستخدم can وcan't مع الأنشطة، وده مش قصة الكتاب."
 },
 "audio": "fu4s6-listen2.mp3",
 "tts": true,
 "intro": {
  "en": "At the beach",
  "ar": "على البحر"
 },
 "dlg": {
  "audio": "fu4s6-listen2.mp3",
  "tts": true,
  "lines": [
   {
    "id": "l1",
    "who": "Mum",
    "text": "Can you swim, Adam?"
   },
   {
    "id": "l2",
    "who": "Adam",
    "text": "No, I can't. But I can play football on the sand."
   },
   {
    "id": "l3",
    "who": "Mum",
    "text": "Can your sister swim?"
   },
   {
    "id": "l4",
    "who": "Adam",
    "text": "Yes, she can. She can swim and she can skateboard."
   },
   {
    "id": "l5",
    "who": "Mum",
    "text": "Can she ride a horse?"
   },
   {
    "id": "l6",
    "who": "Adam",
    "text": "No, she can't. But she can ride a bike. Look at her!"
   },
   {
    "id": "l7",
    "who": "Mum",
    "text": "And can you skateboard?"
   },
   {
    "id": "l8",
    "who": "Adam",
    "text": "No, I can't skateboard. But I can try. Look, Mum! I can stand on it!"
   }
  ]
 },
 "note": {
  "en": "The recording is one continuous track with short pauses between the turns, so the whole conversation plays from the recording and a single line is spoken by the device voice.",
  "ar": "التسجيل مقطع واحد فيه وقفات قصيرة بين السطور، فالمحادثة كلها بتشتغل من التسجيل والسطر الواحد بيتقال بصوت الجهاز."
 },
 "qs": [
  {
   "id": "l1q",
   "q": "Can Adam swim?",
   "o": [
    "No, he can't",
    "Yes, he can",
    "Yes, very well",
    "The recording does not say"
   ],
   "a": 0,
   "why": {
    "en": "Adam says \"No, I can't.\"",
    "ar": "Adam says \"No, I can't.\""
   }
  },
  {
   "id": "l2q",
   "q": "What can Adam do?",
   "o": [
    "Play football on the sand",
    "Swim",
    "Skateboard",
    "Ride a horse"
   ],
   "a": 0,
   "why": {
    "en": "He says \"But I can play football on the sand.\"",
    "ar": "He says \"But I can play football on the sand.\""
   }
  },
  {
   "id": "l3q",
   "q": "Can his sister swim?",
   "o": [
    "Yes, she can",
    "No, she can't",
    "Yes, but not today",
    "The recording does not say"
   ],
   "a": 0,
   "why": {
    "en": "Adam says \"Yes, she can.\"",
    "ar": "Adam says \"Yes, she can.\""
   }
  },
  {
   "id": "l4q",
   "q": "Can she ride a horse?",
   "o": [
    "No, she can't",
    "Yes, she can",
    "Yes, every day",
    "The recording does not say"
   ],
   "a": 0,
   "why": {
    "en": "Adam says \"No, she can't. But she can ride a bike.\"",
    "ar": "Adam says \"No, she can't. But she can ride a bike.\""
   }
  },
  {
   "id": "l5q",
   "q": "What does Adam try at the end?",
   "o": [
    "He stands on the skateboard",
    "He swims",
    "He rides a bike",
    "He plays football"
   ],
   "a": 0,
   "why": {
    "en": "He says \"I can try. Look, Mum! I can stand on it!\"",
    "ar": "He says \"I can try. Look, Mum! I can stand on it!\""
   }
  }
 ],
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل ما تسمع"
   },
   "body": {
    "en": "Three things to hear: what Adam can do, what his sister can do, and what he tries at the end.",
    "ar": "تلات حاجات تسمعها: آدم يعرف يعمل إيه، وأخته تعرف تعمل إيه، وبيجرب إيه في الآخر."
   },
   "where": {
    "en": "You will hear the whole conversation on the next step. Play it once, then answer the questions.",
    "ar": "هتسمع المحادثة كلها في الخطوة اللي بعدها. شغّلها مرة، وبعدين جاوب الأسئلة."
   }
  }
 ]
};

/* ---------- READING: the same conversation as the passage ---------- */
window.READING = {
 "title": {
  "en": "The picnic",
  "ar": "النزهة"
 },
 "pass": 0.6,
 "text": [
  "Mum and the children are going on a picnic.",
  "\"Can you carry the bag, Tom?\" asks Mum. \"Yes, I can.\"",
  "\"Can you climb that tree, Lily?\" \"No, I can't. But I can run fast.\"",
  "\"Can your brother swim?\" \"Yes, he can. He can swim and he can ride a bike.\"",
  "\"Can he skateboard?\" \"No, he can't. But he can try.\"",
  "They eat under the tree. \"Can we come again?\" \"Yes, we can!\""
 ],
 "note": {
  "en": "Six questions about the passage. Every answer is in it.",
  "ar": "ست أسئلة عن النص. كل إجابة موجودة فيه."
 },
 "qs": [
  {
   "id": "r1",
   "q": "What are Mum and the children doing?",
   "o": [
    "Going on a picnic",
    "Going to school",
    "Playing tennis",
    "Cleaning the car"
   ],
   "a": 0,
   "why": {
    "en": "The passage says they are going on a picnic.",
    "ar": "The passage says they are going on a picnic."
   }
  },
  {
   "id": "r2",
   "q": "Can Tom carry the bag?",
   "o": [
    "Yes, he can",
    "No, he can't",
    "Yes, but only the box",
    "The passage does not say"
   ],
   "a": 0,
   "why": {
    "en": "Tom says \"Yes, I can.\"",
    "ar": "Tom says \"Yes, I can.\""
   }
  },
  {
   "id": "r3",
   "q": "Can Lily climb the tree?",
   "o": [
    "No, she can't",
    "Yes, she can",
    "Yes, very well",
    "The passage does not say"
   ],
   "a": 0,
   "why": {
    "en": "She says \"No, I can't. But I can run fast.\"",
    "ar": "She says \"No, I can't. But I can run fast.\""
   }
  },
  {
   "id": "r4",
   "q": "What can Lily do?",
   "o": [
    "Run fast",
    "Swim",
    "Skateboard",
    "Ride a bike"
   ],
   "a": 0,
   "why": {
    "en": "She says she can run fast.",
    "ar": "She says she can run fast."
   }
  },
  {
   "id": "r5",
   "q": "Can her brother swim?",
   "o": [
    "Yes, he can",
    "No, he can't",
    "Yes, but not well",
    "The passage does not say"
   ],
   "a": 0,
   "why": {
    "en": "The answer is \"Yes, he can.\"",
    "ar": "The answer is \"Yes, he can.\""
   }
  },
  {
   "id": "r6",
   "q": "Can he skateboard?",
   "o": [
    "No, he can't",
    "Yes, he can",
    "Yes, and he can swim too",
    "The passage does not say"
   ],
   "a": 0,
   "why": {
    "en": "The answer is \"No, he can't. But he can try.\"",
    "ar": "The answer is \"No, he can't. But he can try.\""
   }
  }
 ]
};

/* ---------- WRITING ---------- */
window.WRITING = {"sentences": 5, "minWords": 25, "needPhrases": 3, "prompt": {"en": "Write five sentences about what you can do and what you can't.", "ar": "اكتب خمس جمل عمّا تستطيع فعله وعمّا لا تستطيع."}, "help": [{"en": "Start with something you can do: I can ride a bike.", "ar": "ابدأ بشيء تستطيعه."}, {"en": "Then something you can't: I can't skate.", "ar": "ثم شيء لا تستطيعه."}, {"en": "Join two ideas with but: I can swim, but I can't skate.", "ar": "اربط فكرتين بـ but."}], "starters": ["I can ride a bike.", "I can't skate.", "I can play tennis, but I can't ...", "My friend can ...", "Can you ...? Yes, I can."], "phrases": ["can", "can't", "ride a bike", "ride a horse", "skate", "skateboard", "play tennis", "play football", "but", "I", "my friend"], "model": ["I can ride a bike.", "I can play football, but I can't play tennis.", "My friend can skate.", "I can't skateboard.", "Can you ride a horse? Yes, I can."]};

/* ---------- SPEAKING ---------- */
window.SPEAKING = {"minSeconds": 8, "fastSeconds": 4, "qs": [{"en": "What can you do? Say three things.", "ar": "ماذا تستطيع أن تفعل؟ قُل ثلاثة أشياء."}, {"en": "What can't you do? Say two things.", "ar": "ماذا لا تستطيع فعله؟ قُل شيئين."}, {"en": "Can you ride a bike? Answer yes or no, then say why.", "ar": "هل تستطيع ركوب الدراجة؟ أجب ثم قل لماذا."}, {"en": "Ask your teacher to teach you something.", "ar": "اطلب من معلمك أن يعلّمك شيئًا."}], "tips": [{"en": "Use can and can't in every answer.", "ar": "استخدم can وcan't في كل إجابة."}, {"en": "Say a whole sentence, not one word.", "ar": "قُل جملة كاملة."}, {"en": "Take your time. Nothing here is timed.", "ar": "خُذ وقتك."}]};

/* ---------- SHADOWING: the conversation line by line ---------- */
window.SHADOW = {
 "slow": "fu4s6-listen2-slow.mp3",
 "audio": "fu4s6-listen2.mp3",
 "minTakes": 1,
 "note": {
  "en": "Our own conversation, shadowed as one take from start to finish while it plays. The slow version is the same conversation at three quarters speed with the pitch kept.",
  "ar": "محادثتنا، تتظلل مرة واحدة من الأول للآخر وهي شغالة. النسخة البطيئة نفس المحادثة بسرعة تلات ترباع مع الحفاظ على النبرة."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Conversation",
   "slow": "fu4s6-listen2-slow.mp3",
   "start": 0,
   "end": 31.52,
   "text": "The whole conversation, from the first turn to the last.",
   "ar": "المحادثة كلها، من أول دور لآخر دور.",
   "tip": {
    "en": "Play the slow version first, then shadow the natural one.",
    "ar": "شغّل النسخة البطيئة الأول، وبعدين ظلّل الطبيعية."
   }
  }
 ]
};

/* ---------- PREPARATION for Session 7 ---------- */
window.PREP = {"next": 7, "title": {"en": "Next time: the five vowel sounds", "ar": "المرة القادمة: أصوات الحروف الخمسة"}, "vocab": [{"en": "cat", "ar": "قطة", "audio": "prep-fu4s6-w01.mp3"}, {"en": "van", "ar": "شاحنة صغيرة", "audio": "prep-fu4s6-w02.mp3"}, {"en": "peg", "ar": "مشبك", "audio": "prep-fu4s6-w03.mp3"}, {"en": "bed", "ar": "سرير", "audio": "prep-fu4s6-w04.mp3"}, {"en": "fig", "ar": "تين", "audio": "prep-fu4s6-w05.mp3"}], "wordsAudio": true, "errorNote": {"en": "Every word plays: four cut from the deck's own phonics recording, and peg recorded in the level's casting.", "ar": "كل الكلمات تعمل: أربع من تسجيل المنهج، وpeg مسجّلة بصوت المستوى."}, "quiz": [{"id": "q1", "q": "Which word has the sound /a/ as in cat?", "o": ["cat", "peg", "bed", "fig"], "a": 0, "why": "Cat has the short /a/ sound."}, {"id": "q2", "q": "Which word has the sound /e/ as in bed?", "o": ["bed", "cat", "van", "fig"], "a": 0, "why": "Bed has the short /e/ sound."}, {"id": "q3", "q": "Which word has the sound /i/ as in fig?", "o": ["fig", "bed", "cat", "van"], "a": 0, "why": "Fig has the short /i/ sound."}, {"id": "q4", "q": "Which word has the short /a/ in the middle?", "o": ["van", "peg", "bed", "fig"], "a": 0, "why": "Van: v-a-n."}], "pass": 0.7, "readingTitle": {"en": "The words you will hear", "ar": "الكلمات التي ستسمعها"}, "marks": [{"en": "cat", "ar": "قطة"}, {"en": "van", "ar": "شاحنة صغيرة"}, {"en": "peg", "ar": "مشبك"}, {"en": "bed", "ar": "سرير"}, {"en": "fig", "ar": "تين"}], "readQ": {"en": "Say each word and the sound in the middle.", "ar": "قُل كل كلمة والصوت في وسطها."}, "dialogue": [{"who": "Shop assistant", "text": "Can I help you?", "audio": "prep-fu4s6-s01.mp3"}, {"who": "Child", "text": "Yes, please. How much is this scooter?", "audio": "prep-fu4s6-s02.mp3"}, {"who": "Shop assistant", "text": "It's twelve pounds.", "audio": "prep-fu4s6-s03.mp3"}, {"who": "Child", "text": "Thank you. I would like the blue one, please.", "audio": "prep-fu4s6-s04.mp3"}], "dialoguePending": false, "task": {"en": "Before next time: say each of the five words twice, and listen for the vowel in the middle.", "ar": "قبل المرة القادمة: قُل الكلمات الخمس مرتين."}};

/* ---------- THE STORY: the slot, ready and empty ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: []
};
