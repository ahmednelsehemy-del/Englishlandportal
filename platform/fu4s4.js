/* FU4, Session 4: the content module for one session, in the same shape as fu4s1.js, fu4s2.js and fu4s3.js.

 Source of every line below:
 session = FU4/Session4.pptx, 13 slides, "They're happy now!"
 audio = the recordings embedded in that deck (words, words-repeat, listen)
 deck = the lecture is the deck itself, one card per slide, produced by deckbuild.py from the same file
 auth = the reading is the deck's own conversation, and its questions are built from that text and nothing else

 STATUS: staged, not published, not yet walked.
 The story part is not here: this deck carries no story, and a story is not invented to fill the part. */

window.SESSION_KEY = 'fu4s4';
window.SESSION_LEVEL = 4;
window.SESSION_N = 4;
window.COURSE = 'FU4';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep', 'story'];

window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- THE LECTURE: one card per slide, filled from the deck by mkstudy2.py ---------- */
/* ---------- THE LECTURE: the deck's 11 exercises in the deck's order, then the how card ---------- */
window.STUDY = [
 {
  "id": "how",
  "type": "how",
  "src": "deck 13 slides, Unit 2 Lessons One and Two, book pp.14-15",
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
     "en": "Family and Friends 2, Unit 2, Lessons One and Two, pp.14-15, 11 exercises",
     "ar": "Family and Friends 2، وحدة ٢، الدروس ١-٢، ص١٤-١٥، ١١ تمرين"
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
  "src": "deck p.14 L1 ex1, audio 16",
  "title": {
   "en": "Listen, point and repeat: feelings",
   "ar": "اسمع وأشر وكرر: المشاعر"
  },
  "lead": {
   "en": "Six feelings. Play the recording and point at each picture.",
   "ar": "ست مشاعر. شغّل التسجيل وأشر على كل صورة."
  },
  "items": [
   {
    "en": "hot",
    "ar": "حران"
   },
   {
    "en": "cold",
    "ar": "بردان"
   },
   {
    "en": "hungry",
    "ar": "جعان"
   },
   {
    "en": "thirsty",
    "ar": "عطشان"
   },
   {
    "en": "happy",
    "ar": "مبسوط"
   },
   {
    "en": "sad",
    "ar": "زعلان"
   }
  ],
  "pic": "fu4s4-img1.webp",
  "audio": "fu4s4-aud1.mp3"
 },
 {
  "id": "words2",
  "type": "game",
  "src": "deck p.14 L1 ex2, audio 17",
  "title": {
   "en": "Listen and chant",
   "ar": "اسمع وردّد"
  },
  "lead": {
   "en": "The chant uses the same six feelings. Answer, then chant with the recording.",
   "ar": "الترديد بنفس الست مشاعر. جاوب، وبعدين ردّد مع التسجيل."
  },
  "rules": {
   "en": "Choose the feeling.",
   "ar": "اختار الشعور."
  },
  "qs": [
   {
    "q": "The boy is hot. He is wiping his face.",
    "o": [
     "hot",
     "cold",
     "hungry",
     "sad"
    ],
    "a": 0,
    "why": {
     "en": "He is hot.",
     "ar": "هو حران."
    }
   },
   {
    "q": "The girl has a coat on and she is shivering.",
    "o": [
     "cold",
     "hot",
     "thirsty",
     "happy"
    ],
    "a": 0,
    "why": {
     "en": "She is cold.",
     "ar": "هي بردانة."
    }
   },
   {
    "q": "The boy looks at a plate of food. He wants it.",
    "o": [
     "hungry",
     "thirsty",
     "cold",
     "sad"
    ],
    "a": 0,
    "why": {
     "en": "He is hungry.",
     "ar": "هو جعان."
    }
   },
   {
    "q": "The girl looks at a glass of water.",
    "o": [
     "thirsty",
     "hungry",
     "happy",
     "hot"
    ],
    "a": 0,
    "why": {
     "en": "She is thirsty.",
     "ar": "هي عطشانة."
    }
   },
   {
    "q": "The boy is smiling and waving.",
    "o": [
     "happy",
     "sad",
     "cold",
     "hungry"
    ],
    "a": 0,
    "why": {
     "en": "He is happy.",
     "ar": "هو مبسوط."
    }
   },
   {
    "q": "The girl is crying.",
    "o": [
     "sad",
     "happy",
     "hot",
     "thirsty"
    ],
    "a": 0,
    "why": {
     "en": "She is sad.",
     "ar": "هي زعلانة."
    }
   }
  ],
  "audio": "fu4s4-aud2.mp3"
 },
 {
  "id": "story1",
  "type": "pics",
  "src": "deck p.14 L1 ex3, audio 18",
  "title": {
   "en": "Listen and read: the twins",
   "ar": "اسمع واقرا: التوأم"
  },
  "lead": {
   "en": "Two children and their mum look after twins. Read, then say each line with the recording.",
   "ar": "طفلين وأمهم بيشوفوا توأم. اقرا، وبعدين قول كل سطر مع التسجيل."
  },
  "figs": [
   {
    "img": "fu4s4-img4.webp",
    "cap": "1 Hello, babies! They're twins - brother and sister. 2 Oh no. They're crying. Are they hot? No, they aren't. 3 Are they cold? No, they aren't cold. 4 Look! Apples. Can the babies eat apples? Yes. What a good idea! 5 Look, they're hungry. Yes, they like apples. 6 They're happy now and we're happy too."
   }
  ],
  "audio": "fu4s4-aud3.mp3"
 },
 {
  "id": "rp1",
  "type": "roleplay",
  "src": "deck p.14 Role-Play: The Babysitters",
  "title": {
   "en": "Role-play: the babysitters",
   "ar": "لعب دور: مربيين الأطفال"
  },
  "lead": {
   "en": "The deck's role-play: two babysitters and two babies.",
   "ar": "لعب الدور: اتنين مربيين وطفلين."
  },
  "rules": {
   "en": "The babies cry. Ask about each feeling until you find the problem, then act it out and swap.",
   "ar": "الأطفال بيعيّطوا. اسأل عن كل شعور لحد ما تلاقي المشكلة، وبعدين مثّلها وابدلوا."
  },
  "roles": [
   {
    "role": "A",
    "brief": "You ask about the babies.",
    "tasks": [
     "Say Oh no. They're crying. Are they hot?",
     "Say Are they cold?",
     "Say Look! Apples. They're hungry."
    ],
    "phrases": [
     "Oh no. They're crying. Are they hot?",
     "Are they cold?",
     "They're hungry."
    ]
   },
   {
    "role": "B",
    "brief": "You answer, then swap with A.",
    "tasks": [
     "Answer No, they aren't.",
     "Answer No, they aren't cold.",
     "Say They're happy now, and we're happy too!"
    ],
    "phrases": [
     "No, they aren't.",
     "No, they aren't cold.",
     "They're happy now."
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
  "src": "deck p.14 Game: Feelings Mime",
  "title": {
   "en": "Game: feelings mime",
   "ar": "لعبة: مثّل الشعور"
  },
  "lead": {
   "en": "Six feeling cards face down. One pupil mimes, the class guesses.",
   "ar": "ست كروت مقلوبة. واحد يمثل والباقي يخمنوا."
  },
  "rules": {
   "en": "Choose the feeling the mime shows.",
   "ar": "اختار الشعور اللي التمثيل بيوضحه."
  },
  "qs": [
   {
    "q": "Mime: wiping the face and fanning with a hand.",
    "o": [
     "hot",
     "cold",
     "hungry",
     "sad"
    ],
    "a": 0,
    "why": {
     "en": "Fanning means hot.",
     "ar": "التهوية معناها حران."
    }
   },
   {
    "q": "Mime: arms round the body, shivering.",
    "o": [
     "cold",
     "hot",
     "thirsty",
     "happy"
    ],
    "a": 0,
    "why": {
     "en": "Shivering means cold.",
     "ar": "الرعشة معناها بردان."
    }
   },
   {
    "q": "Mime: hand on the tummy, looking at food.",
    "o": [
     "hungry",
     "thirsty",
     "sad",
     "cold"
    ],
    "a": 0,
    "why": {
     "en": "That is hungry.",
     "ar": "ده جعان."
    }
   },
   {
    "q": "Mime: hand at the mouth with a glass.",
    "o": [
     "thirsty",
     "hungry",
     "happy",
     "hot"
    ],
    "a": 0,
    "why": {
     "en": "That is thirsty.",
     "ar": "ده عطشان."
    }
   },
   {
    "q": "Mime: a big smile and a wave.",
    "o": [
     "happy",
     "sad",
     "cold",
     "hungry"
    ],
    "a": 0,
    "why": {
     "en": "That is happy.",
     "ar": "ده مبسوط."
    }
   },
   {
    "q": "Mime: rubbing the eyes and crying.",
    "o": [
     "sad",
     "happy",
     "hot",
     "thirsty"
    ],
    "a": 0,
    "why": {
     "en": "That is sad.",
     "ar": "ده زعلان."
    }
   }
  ]
 },
 {
  "id": "story2",
  "type": "pics",
  "src": "deck p.15 L2 ex1, audio 18",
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
    "img": "fu4s4-img5.webp",
    "cap": "1 Hello, babies! They're twins - brother and sister. 2 Oh no. They're crying. Are they hot? No, they aren't. 3 Are they cold? No, they aren't cold. 4 Look! Apples. Can the babies eat apples? Yes. What a good idea! 5 Look, they're hungry. Yes, they like apples. 6 They're happy now and we're happy too."
   }
  ],
  "audio": "fu4s4-aud3.mp3"
 },
 {
  "id": "learn2",
  "type": "grammar",
  "src": "deck p.15 L2 ex2, Look and say",
  "title": {
   "en": "We're and They're, Are you and Are they",
   "ar": "We're و They're، و Are you و Are they"
  },
  "lead": {
   "en": "We're = We are. They're = They are. Ask Are you ...? about the people you speak to; ask Are they ...? about other people.",
   "ar": "We're = We are. They're = They are. اسأل Are you ...? عن اللي بتكلمهم؛ واسأل Are they ...? عن ناس تانية."
  },
  "rows": [
   {
    "q": "We're happy.",
    "a": "We are happy."
   },
   {
    "q": "They're hungry.",
    "a": "They are hungry."
   },
   {
    "q": "Are they hot? No, they aren't.",
    "a": "No, they are not."
   },
   {
    "q": "Are they happy? Yes, they are.",
    "a": "Yes, they are happy."
   }
  ],
  "rules": [
   {
    "en": "We're and They're are short for We are and They are.",
    "ar": "We're و They're اختصار We are و They are."
   },
   {
    "en": "Answer Are they ...? with Yes, they are. or No, they aren't.",
    "ar": "جاوب Are they ...? بـ Yes, they are. أو No, they aren't."
   }
  ]
 },
 {
  "id": "match2",
  "type": "game",
  "src": "deck p.15 L2 ex3, Look and match",
  "title": {
   "en": "Match: We're or They're",
   "ar": "وصّل: We're ولا They're"
  },
  "lead": {
   "en": "The deck's match. Look at each picture: is the speaker one of the people, or is the speaker looking at them?",
   "ar": "التمرين: هل المتكلم واحد من الناس، ولا بيتكلم عنهم؟"
  },
  "rules": {
   "en": "Choose We're or They're.",
   "ar": "اختار We're ولا They're."
  },
  "qs": [
   {
    "q": "Three children, and the speaker is not one of them.",
    "o": [
     "They're",
     "We're"
    ],
    "a": 0,
    "why": {
     "en": "Other people: they're.",
     "ar": "ناس تانية: they're."
    }
   },
   {
    "q": "Two people together, and the speaker is one of them.",
    "o": [
     "We're",
     "They're"
    ],
    "a": 0,
    "why": {
     "en": "The speaker is included: we're.",
     "ar": "المتكلم معاهم: we're."
    }
   },
   {
    "q": "Three women laughing together, speaker not included.",
    "o": [
     "They're",
     "We're"
    ],
    "a": 0,
    "why": {
     "en": "Other people: they're.",
     "ar": "ناس تانية: they're."
    }
   },
   {
    "q": "A teacher and his pupils in class, speaker not included.",
    "o": [
     "They're",
     "We're"
    ],
    "a": 0,
    "why": {
     "en": "Other people: they're.",
     "ar": "ناس تانية: they're."
    }
   }
  ]
 },
 {
  "id": "write2",
  "type": "game",
  "src": "deck p.15 L2 ex4, Write",
  "title": {
   "en": "Write: answer the questions",
   "ar": "اكتب: جاوب الأسئلة"
  },
  "lead": {
   "en": "Four pictures with four questions. The deck's answers are Yes, they are. / No, they aren't. / Yes, we are. / No, we aren't.",
   "ar": "أربع صور وأربع أسئلة. إجابات الديك: Yes, they are. / No, they aren't. / Yes, we are. / No, we aren't."
  },
  "rules": {
   "en": "Choose the answer that fits the picture.",
   "ar": "اختار الإجابة اللي تناسب الصورة."
  },
  "qs": [
   {
    "q": "Are they hot? (two girls, red faces, fanning)",
    "o": [
     "Yes, they are.",
     "No, they aren't.",
     "Yes, we are.",
     "No, we aren't."
    ],
    "a": 0,
    "why": {
     "en": "They are hot, so yes, they are.",
     "ar": "هم حرانين، يبقى yes, they are."
    }
   },
   {
    "q": "Are you hungry? (two boys, a plate of food)",
    "o": [
     "Yes, we are.",
     "No, we aren't.",
     "Yes, they are.",
     "No, they aren't."
    ],
    "a": 0,
    "why": {
     "en": "They answer about themselves: yes, we are.",
     "ar": "بيجاوبوا عن نفسهم: yes, we are."
    }
   },
   {
    "q": "Are they cold? (two boys shivering in the sun)",
    "o": [
     "No, they aren't.",
     "Yes, they are.",
     "No, we aren't.",
     "Yes, we are."
    ],
    "a": 0,
    "why": {
     "en": "They are not cold: no, they aren't.",
     "ar": "هم مش بردانين: no, they aren't."
    }
   },
   {
    "q": "Are you happy? (two children smiling at school)",
    "o": [
     "Yes, we are.",
     "No, we aren't.",
     "Yes, they are.",
     "No, they aren't."
    ],
    "a": 0,
    "why": {
     "en": "They answer about themselves: yes, we are.",
     "ar": "بيجاوبوا عن نفسهم: yes, we are."
    }
   }
  ]
 },
 {
  "id": "rp2",
  "type": "roleplay",
  "src": "deck p.15 Role-Play: Pair Feelings",
  "title": {
   "en": "Role-play: pair feelings",
   "ar": "لعب دور: مشاعر المجموعة"
  },
  "lead": {
   "en": "Pairs choose a secret feeling and act it together.",
   "ar": "كل اتنين يختاروا شعور سري ويمثلوه مع بعض."
  },
  "rules": {
   "en": "The class asks Are you ...? and the pair answers together, then tells the teacher about another pair.",
   "ar": "الفصل يسأل Are you ...? والمجموعة تجاوب مع بعض، وبعدين يقولوا للمدرس عن مجموعة تانية."
  },
  "roles": [
   {
    "role": "Class",
    "brief": "You ask the pair.",
    "tasks": [
     "Ask Are you hungry?",
     "Ask Are you thirsty?",
     "Ask the teacher about another pair: Are they cold?"
    ],
    "phrases": [
     "Are you hungry?",
     "Are you thirsty?",
     "Are they cold?"
    ]
   },
   {
    "role": "Pair",
    "brief": "You answer together, in one voice.",
    "tasks": [
     "Answer No, we aren't.",
     "Answer Yes, we are!",
     "Then tell the class about another pair: They're thirsty."
    ],
    "phrases": [
     "No, we aren't.",
     "Yes, we are!",
     "They're thirsty."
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
  "id": "game2",
  "type": "game",
  "src": "deck p.15 Game: Team Feelings Guess",
  "title": {
   "en": "Game: team feelings guess",
   "ar": "لعبة: خمّن شعور الفريق"
  },
  "lead": {
   "en": "Team A picks a feeling card. Team B asks Are you ...? up to three times; Team A answers together. A correct guess wins a point.",
   "ar": "فريق A يختار شعور. فريق B يسأل Are you ...? ثلاث مرات؛ فريق A يجاوب مع بعض. الإجابة الصح بنقطة."
  },
  "rules": {
   "en": "Choose the answer that fits the team's feeling.",
   "ar": "اختار الإجابة اللي تناسب شعور الفريق."
  },
  "qs": [
   {
    "q": "Team A picked 'sad'. Team B asks: Are you happy?",
    "o": [
     "No, we aren't.",
     "Yes, we are.",
     "No, they aren't.",
     "Yes, they are."
    ],
    "a": 0,
    "why": {
     "en": "They are not happy: no, we aren't.",
     "ar": "هم مش مبسوطين: no, we aren't."
    }
   },
   {
    "q": "Team A picked 'sad'. Team B asks: Are you sad?",
    "o": [
     "Yes, we are.",
     "No, we aren't.",
     "Yes, they are.",
     "No, they aren't."
    ],
    "a": 0,
    "why": {
     "en": "Right: yes, we are.",
     "ar": "صح: yes, we are."
    }
   },
   {
    "q": "Team A picked 'hot'. Team B asks: Are you cold?",
    "o": [
     "No, we aren't.",
     "Yes, we are.",
     "No, they aren't.",
     "Yes, they are."
    ],
    "a": 0,
    "why": {
     "en": "They are hot, not cold: no, we aren't.",
     "ar": "هم حرانين مش بردانين: no, we aren't."
    }
   },
   {
    "q": "The class asks about Team A: Are they hungry?",
    "o": [
     "No, they aren't.",
     "No, we aren't.",
     "Yes, we are.",
     "Yes, you are."
    ],
    "a": 0,
    "why": {
     "en": "About other people: no, they aren't.",
     "ar": "عن ناس تانية: no, they aren't."
    }
   }
  ]
 }
];

/* ---------- PRACTICE: eight grammar questions and eight word questions ---------- */
window.PRACTICE = {"pass": 0.7, "draw": 15, "gIntro": {"en": "Grammar questions", "ar": "أسئلة القواعد"}, "gBody": {"en": "Every item here asks about this session only: am, is and are with feelings, and the short answers.", "ar": "كل سؤال هنا عن هذه الجلسة فقط: am وis وare مع المشاعر، والإجابات القصيرة."}, "vIntro": {"en": "Word questions", "ar": "أسئلة الكلمات"}, "vBody": {"en": "Every item here asks about the six feeling words of this session. The answer and the reason come after you choose.", "ar": "كل سؤال هنا عن كلمات الشعور الست في هذه الجلسة. الإجابة والسبب يظهران بعد اختيارك."}, "grammarIds": ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8"], "vocabIds": ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8"], "bank": [{"id": "g1", "kind": "mc", "ctx": "After the game", "q": "___ happy now.", "o": ["They're", "They", "Their", "There"], "a": 0, "why": "They're is they + are: \"They're happy now.\" They on its own leaves the sentence without a verb."}, {"id": "g2", "kind": "mc", "ctx": "In the garden", "q": "The babies ___ hungry.", "o": ["are", "is", "am", "be"], "a": 0, "why": "The babies is plural, so the verb is are."}, {"id": "g3", "kind": "mc", "ctx": "On a cold day", "q": "I ___ cold.", "o": ["am", "is", "are", "be"], "a": 0, "why": "With I the verb is am: \"I am cold.\""}, {"id": "g4", "kind": "mc", "ctx": "At the table", "q": "He ___ thirsty.", "o": ["is", "are", "am", "be"], "a": 0, "why": "He is one person, so the verb is is."}, {"id": "g5", "kind": "mc", "ctx": "Asking about two people", "q": "___ they hot?", "o": ["Are", "Is", "Am", "Do"], "a": 0, "why": "They takes are, and a question puts it first: \"Are they hot?\""}, {"id": "g6", "kind": "mc", "ctx": "Answering about your group", "q": "Are you happy? Yes, we ___.", "o": ["are", "aren't", "is", "am"], "a": 0, "why": "The question starts with Are you, so the short answer is Yes, we are."}, {"id": "g7", "kind": "mc", "ctx": "Answering about two people", "q": "Are they cold? No, they ___.", "o": ["aren't", "are", "isn't", "don't"], "a": 0, "why": "A No answer with they is No, they aren't."}, {"id": "g8", "kind": "mc", "ctx": "Saying how you are not", "q": "We ___ sad.", "o": ["aren't", "isn't", "not", "no"], "a": 0, "why": "We takes are, and the negative is aren't: \"We aren't sad.\""}, {"id": "v1", "ctx": "Look at the picture", "img": "fu4s4-vocab-hot.webp", "q": "Which word is this?", "o": ["hot", "cold", "hungry", "thirsty"], "a": 0, "why": "He is hot: he is sweating and fanning his face.", "kind": "mc"}, {"id": "v2", "ctx": "Look at the picture", "img": "fu4s4-vocab-cold.webp", "q": "Which word is this?", "o": ["cold", "hot", "sad", "hungry"], "a": 0, "why": "She is cold: she is shivering and holding her arms.", "kind": "mc"}, {"id": "v3", "ctx": "Look at the picture", "img": "fu4s4-vocab-hungry.webp", "q": "Which word is this?", "o": ["hungry", "thirsty", "happy", "cold"], "a": 0, "why": "He is hungry: he is holding his stomach and looking at the food.", "kind": "mc"}, {"id": "v4", "ctx": "Look at the picture", "img": "fu4s4-vocab-thirsty.webp", "q": "Which word is this?", "o": ["thirsty", "hungry", "hot", "sad"], "a": 0, "why": "She is thirsty: she is reaching for the glass of water.", "kind": "mc"}, {"id": "v5", "ctx": "Look at the picture", "img": "fu4s4-vocab-happy.webp", "q": "Which word is this?", "o": ["happy", "sad", "cold", "hungry"], "a": 0, "why": "He is happy: he is smiling and waving.", "kind": "mc"}, {"id": "v6", "ctx": "Look at the picture", "img": "fu4s4-vocab-sad.webp", "q": "Which word is this?", "o": ["sad", "happy", "hot", "thirsty"], "a": 0, "why": "She is sad: she is crying.", "kind": "mc"}, {"id": "v7", "ctx": "In the kitchen", "q": "I want some water. I am ___.", "o": ["thirsty", "hungry", "cold", "happy"], "a": 0, "why": "Water is what a thirsty person wants; food is what a hungry person wants.", "kind": "mc"}, {"id": "v8", "ctx": "At the table", "q": "I want a sandwich. I am ___.", "o": ["hungry", "thirsty", "sad", "cold"], "a": 0, "why": "A sandwich is food, so the word is hungry.", "kind": "mc"}]};

/* ---------- LISTENING: the deck's own recording of the babysitters conversation ---------- */
window.LISTEN = {
 "people": {"Boy": {"en": "Boy", "ar": "ولد"}, "Girl": {"en": "Girl", "ar": "بنت"}, "Dad": {"en": "Dad", "ar": "بابا"}},
 "title": {
  "en": "Listening: a rainy football match",
  "ar": "استماع: ماتش كورة في المطر"
 },
 "lead": {
  "en": "A platform recording, made for this session: a girl and her dad watch a match in the rain, and her brother is cold and thirsty. It uses this lesson's language - feelings, we're and they're, Are they ...? - and it is not the book's story.",
  "ar": "تسجيل من المنصة، معمول للجلسة دي: بنت وباباها بيتفرجوا على ماتش في المطر، وأخوها بردان وعطشان. بيستخدم لغة الدرس: المشاعر، وwe're وthey're، وAre they ...? وده مش قصة الكتاب."
 },
 "audio": "fu4s4-listen2.mp3",
 "tts": true,
 "intro": {
  "en": "A rainy football match",
  "ar": "ماتش كورة في المطر"
 },
 "dlg": {
  "audio": "fu4s4-listen2.mp3",
  "tts": true,
  "lines": [
   {
    "id": "l1",
    "who": "Girl",
    "text": "Look at the rain! Are the players cold?"
   },
   {
    "id": "l2",
    "who": "Dad",
    "text": "Yes, they are. They're very cold and wet."
   },
   {
    "id": "l3",
    "who": "Girl",
    "text": "Are they hungry too?"
   },
   {
    "id": "l4",
    "who": "Dad",
    "text": "No, they aren't hungry. They're tired. Look at them run."
   },
   {
    "id": "l5",
    "who": "Boy",
    "text": "I'm cold, Dad. And I'm thirsty."
   },
   {
    "id": "l6",
    "who": "Dad",
    "text": "Here's the flask. We're warm now, and the players are still cold!"
   },
   {
    "id": "l7",
    "who": "Girl",
    "text": "Are they sad?"
   },
   {
    "id": "l8",
    "who": "Dad",
    "text": "No, they aren't sad. They're happy. They love the rain!"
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
   "q": "Are the players cold?",
   "o": [
    "Yes, they are",
    "No, they aren't",
    "Yes, but only the girl",
    "The recording does not say"
   ],
   "a": 0,
   "why": {
    "en": "Dad says \"Yes, they are. They're very cold and wet.\"",
    "ar": "Dad says \"Yes, they are. They're very cold and wet.\""
   }
  },
  {
   "id": "l2q",
   "q": "Are the players hungry?",
   "o": [
    "No, they aren't",
    "Yes, they are",
    "Yes, and they are cold",
    "The recording does not say"
   ],
   "a": 0,
   "why": {
    "en": "Dad says \"No, they aren't hungry. They're tired.\"",
    "ar": "Dad says \"No, they aren't hungry. They're tired.\""
   }
  },
  {
   "id": "l3q",
   "q": "How does the boy feel?",
   "o": [
    "Cold and thirsty",
    "Hot and hungry",
    "Happy",
    "Sleepy"
   ],
   "a": 0,
   "why": {
    "en": "He says \"I'm cold, Dad. And I'm thirsty.\"",
    "ar": "He says \"I'm cold, Dad. And I'm thirsty.\""
   }
  },
  {
   "id": "l4q",
   "q": "What does Dad give the boy?",
   "o": [
    "The flask",
    "An apple",
    "A coat",
    "A ball"
   ],
   "a": 0,
   "why": {
    "en": "Dad says \"Here's the flask.\"",
    "ar": "Dad says \"Here's the flask.\""
   }
  },
  {
   "id": "l5q",
   "q": "Are the players still cold?",
   "o": [
    "Yes, they are",
    "No, they aren't",
    "Yes, but they are warm too",
    "The recording does not say"
   ],
   "a": 0,
   "why": {
    "en": "Dad says \"the players are still cold!\"",
    "ar": "Dad says \"the players are still cold!\""
   }
  },
  {
   "id": "l6q",
   "q": "Are the players sad?",
   "o": [
    "No, they aren't sad",
    "Yes, they are sad",
    "Yes, and they are cold",
    "The recording does not say"
   ],
   "a": 0,
   "why": {
    "en": "Dad says \"No, they aren't sad. They're happy.\"",
    "ar": "Dad says \"No, they aren't sad. They're happy.\""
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
    "en": "Three things to hear: who is at the match, how the players feel, and how the boy feels. Then answer the six questions.",
    "ar": "تلات حاجات تسمعها: مين في الماتش، والمجموعة حاسة بإيه، والولد حاسس بإيه. وبعدين جاوب الست أسئلة."
   },
   "where": {
    "en": "You will hear the whole conversation on the next step. Play it once, then answer the questions.",
    "ar": "هتسمع المحادثة كلها في الخطوة اللي بعدها. شغّلها مرة، وبعدين جاوب الأسئلة."
   }
  }
 ]
};

/* ---------- READING: the deck's own conversation as the passage, questions from that text only ---------- */
window.READING = {
 "title": {
  "en": "The new school",
  "ar": "المدرسة الجديدة"
 },
 "pass": 0.6,
 "text": [
  "It is Adam's first day at the new school.",
  "He is nervous. His sister says, \"We're here with you.\"",
  "The teacher is happy. \"Are you cold?\" she asks. \"No, I'm not cold.\"",
  "\"Are you hungry?\" \"Yes, I am!\"",
  "Adam eats and plays football. He is happy now.",
  "\"Are they your new friends?\" asks Mum. \"Yes, they are!\" says Adam."
 ],
 "note": {
  "en": "Six questions about the passage. Every answer is in it.",
  "ar": "ست أسئلة عن النص. كل إجابة موجودة فيه."
 },
 "qs": [
  {
   "id": "r1",
   "q": "How does Adam feel at the start?",
   "o": [
    "Nervous",
    "Happy",
    "Angry",
    "Tired"
   ],
   "a": 0,
   "why": {
    "en": "The passage says \"He is nervous.\"",
    "ar": "The passage says \"He is nervous.\""
   }
  },
  {
   "id": "r2",
   "q": "Who is with Adam?",
   "o": [
    "His sister",
    "His brother",
    "His dog",
    "Nobody"
   ],
   "a": 0,
   "why": {
    "en": "His sister says \"We're here with you.\"",
    "ar": "His sister says \"We're here with you.\""
   }
  },
  {
   "id": "r3",
   "q": "Is Adam cold?",
   "o": [
    "No, he isn't",
    "Yes, he is",
    "Yes, very cold",
    "The passage does not say"
   ],
   "a": 0,
   "why": {
    "en": "He says \"No, I'm not cold.\"",
    "ar": "He says \"No, I'm not cold.\""
   }
  },
  {
   "id": "r4",
   "q": "Is Adam hungry?",
   "o": [
    "Yes, he is",
    "No, he isn't",
    "Yes, and he is cold",
    "The passage does not say"
   ],
   "a": 0,
   "why": {
    "en": "He says \"Yes, I am!\"",
    "ar": "He says \"Yes, I am!\""
   }
  },
  {
   "id": "r5",
   "q": "What does Adam do at school?",
   "o": [
    "He eats and plays football",
    "He reads and sleeps",
    "He cries",
    "He goes home"
   ],
   "a": 0,
   "why": {
    "en": "The passage says he eats and plays football.",
    "ar": "The passage says he eats and plays football."
   }
  },
  {
   "id": "r6",
   "q": "Are the children his new friends?",
   "o": [
    "Yes, they are",
    "No, they aren't",
    "They're his cousins",
    "The passage does not say"
   ],
   "a": 0,
   "why": {
    "en": "Adam says \"Yes, they are!\"",
    "ar": "Adam says \"Yes, they are!\""
   }
  }
 ]
};

/* ---------- WRITING ---------- */
window.WRITING = {"sentences": 5, "minWords": 25, "needPhrases": 2, "prompt": {"en": "Write five sentences about how you and the people at home feel today.", "ar": "اكتب خمس جمل عن إحساسك وإحساس اللي في البيت النهاردة."}, "help": [{"en": "Start with how you feel: I'm tired.", "ar": "ابدأ بإحساسك: I'm tired."}, {"en": "Then one person: My mum is happy.", "ar": "وبعدين شخص واحد: My mum is happy."}, {"en": "Finish with a negative: We aren't sad.", "ar": "واختم بالنفي: We aren't sad."}], "starters": ["Today I'm …", "My mum is …", "My brother is …", "He isn't …", "We're …"], "phrases": ["I'm", "He's", "She's", "They're", "We're", "isn't", "aren't", "happy", "hungry", "tired", "thirsty", "cold", "hot", "sad"], "model": ["Today I'm happy.", "My mum is tired.", "My brother is hungry.", "He isn't sad.", "We're happy at home."]};

/* ---------- SPEAKING ---------- */
window.SPEAKING = {"minSeconds": 12, "fastSeconds": 5, "qs": [{"id": "s1", "q": "Say how you feel today, and why.", "use": ["I'm …", "because …"], "model": "I'm happy because it is Friday."}, {"id": "s2", "q": "Say how two people in your family feel.", "use": ["My mum is …", "My brother is …"], "model": "My mum is tired and my brother is hungry."}, {"id": "s3", "q": "Ask somebody if they are hot or cold, then answer.", "use": ["Are you hot?", "Are you cold?", "No, I'm not."], "model": "Are you cold? No, I'm not. Are you hot? Yes, I am."}, {"id": "s4", "q": "Look at the babies in the story. Say how they feel at the start and at the end.", "use": ["At the start they're …", "Now they're …"], "model": "At the start they're crying and hungry. Now they're happy."}], "tips": [{"en": "Say the whole sentence, not one word.", "ar": "قل الجملة كاملة وليس كلمة واحدة."}, {"en": "He's for one person, They're for two or more.", "ar": "He's لشخص واحد، وThey're لاتنين أو أكتر."}, {"en": "Speak slowly. The words matter more than the speed.", "ar": "تحدث ببطء. الكلمات أهم من السرعة."}]};

/* ---------- SHADOWING: the conversation line by line ---------- */
window.SHADOW = {
 "slow": "fu4s4-listen2-slow.mp3",
 "audio": "fu4s4-listen2.mp3",
 "minTakes": 1,
 "note": {
  "en": "Our own conversation, shadowed as one take from start to finish while it plays. The slow version is the same conversation at three quarters speed with the pitch kept.",
  "ar": "محادثتنا، تتظلل مرة واحدة من الأول للآخر وهي شغالة. النسخة البطيئة نفس المحادثة بسرعة تلات ترباع مع الحفاظ على النبرة."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Conversation",
   "slow": "fu4s4-listen2-slow.mp3",
   "start": 0,
   "end": 35.44,
   "text": "The whole conversation, from the first turn to the last.",
   "ar": "المحادثة كلها، من أول دور لآخر دور.",
   "tip": {
    "en": "Play the slow version first, then shadow the natural one.",
    "ar": "شغّل النسخة البطيئة الأول، وبعدين ظلّل الطبيعية."
   }
  }
 ]
};

/* ---------- PREPARATION ---------- */
window.PREP = {"next": 5, "title": {"en": "Words to memorise before the next session", "ar": "كلمات تحفظها قبل الجلسة الجاية"}, "vocab": [{"en": "tired", "ar": "تعبان", "pct": 100, "ex": "I'm tired. I want to sleep.", "src": "next", "audio": "prep-fu4s4-w01.mp3"}, {"en": "angry", "ar": "غضبان", "pct": 90, "ex": "He's angry. Look at his face.", "src": "next", "audio": "prep-fu4s4-w02.mp3"}, {"en": "scared", "ar": "خايف", "pct": 80, "ex": "The baby is scared of the dog.", "src": "next", "audio": "prep-fu4s4-w03.mp3"}, {"en": "brave", "ar": "شجاع", "pct": 70, "ex": "I'm not scared. I'm brave!", "src": "next", "audio": "prep-fu4s4-w04.mp3"}, {"en": "nervous", "ar": "متوتر", "pct": 60, "ex": "Are you nervous? No, I'm not.", "src": "next", "audio": "prep-fu4s4-w05.mp3"}], "wordsAudio": true, "errorNote": {"en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.", "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."}, "quiz": [{"id": "q1", "q": "Which word means \"تعبان\"?", "o": ["tired", "angry", "scared", "brave"], "a": 0, "why": {"en": "Tired is how you feel when you want to sleep.", "ar": "tired هي إحساسك لما تكون عايز تنام."}}, {"id": "q2", "q": "Which word means \"خايف\"?", "o": ["scared", "brave", "tired", "nervous"], "a": 0, "why": {"en": "Scared is when something frightens you.", "ar": "scared لما حاجة تخوّفك."}}, {"id": "q3", "q": "You are not afraid of anything. Which word says that?", "o": ["brave", "scared", "tired", "angry"], "a": 0, "why": {"en": "Brave means you are not afraid.", "ar": "brave معناها إنك مش خايف."}}, {"id": "q4", "q": "How do you feel before a test?", "o": ["nervous", "happy", "brave", "tired"], "a": 0, "why": {"en": "Nervous is how people often feel before a test.", "ar": "nervous إحساس الناس قبل الامتحان."}}], "pass": 0.75, "readingTitle": {"en": "A new conversation with the words for the next session", "ar": "محادثة جديدة بكلمات الجلسة الجاية"}, "marks": ["tired", "angry", "scared", "brave", "nervous"], "readQ": {"id": "read1", "q": "How many people speak in this conversation?", "o": ["2", "3", "4", "5"], "a": 0, "why": {"en": "2 people speak: Sara and Ali.", "ar": "2 أشخاص بيتكلموا: Sara و Ali."}}, "dialogue": [{"who": "Sara", "text": "I'm tired. I want to sleep.", "ar": "أنا تعبانة. عايزة أنام.", "audio": "prep-fu4s4-s01.mp3"}, {"who": "Ali", "text": "I'm not scared. I'm brave!", "ar": "أنا مش خايف. أنا شجاع!", "audio": "prep-fu4s4-s02.mp3"}, {"who": "Sara", "text": "Are you nervous?", "ar": "إنت متوتر؟", "audio": "prep-fu4s4-s03.mp3"}, {"who": "Ali", "text": "No, I'm not nervous. I'm happy.", "ar": "لا، أنا مش متوتر. أنا مبسوط.", "audio": "prep-fu4s4-s04.mp3"}], "dialoguePending": false, "task": {"en": "Say each new word out loud, then write one sentence with it and bring it to the class.", "ar": "قول كل كلمة جديدة بصوت عالي، واكتب جملة واحدة بكل كلمة وهاتها معاك للحصة."}};

/* ---------- THE STORY: the slot, ready and empty ----------
 Ahmed is writing the stories himself and will send them. The part is here, in its place as the last part of
 the session, and the platform shows its calm "coming" line until a story arrives. When it does, it drops in as
 one part of this session, in the shape the other FU4 sessions use:
 { id: 'p4', session: 4, file: 'story-p4.mp4', poster: 'story-p4.webp',
   line: { en: '...', ar: '...' }, qs: [ { id: 'p4q1', q: '...', o: [...], a: 0, why: { en: '...', ar: '...' } } ] }
 Nothing about the session has to change for it. */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: []
};
