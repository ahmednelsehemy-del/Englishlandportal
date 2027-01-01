/* FU4, Session 3: the content module for one session, in the same shape as l2s1.js and fu4s2.js.

 Source of every line below:
 session = FU4/Session3.file, 32 slides, "Our new things"
 book = pages 8, 9, 10, 11, 12 and 13
 audio = the recordings embedded in that session (media1 to media7)
 auth = the reading and the listening questions are composed on the words and
 structures, because the exercise items are printed pages the platform cannot
 reproduce; nothing here invents a word or a structure the lesson does not teach.

 STATUS: written, not yet seen on screen. Vercel is rate limited, so nothing below has been
 walked at 390x844. The pictures are named fu4s3-* and a picture that is not there yet hides
 itself, so the session reads correctly with no drawings at all. */

window.SESSION_KEY = 'fu4s3';
window.SESSION_LEVEL = 4;
window.SESSION_N = 3;
window.COURSE = 'FU4';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep', 'story'];

window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- THE LECTURE: eight cards ---------- */
/* ---------- THE LECTURE: the deck's 31 exercises in the deck's order, then the how card ---------- */
window.STUDY = [
 {
  "id": "how",
  "type": "how",
  "src": "deck 32 slides, Unit 1 Lessons One-Six, book pp.8-13",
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
     "en": "Family and Friends 2, Unit 1, Lessons One-Six, pp.8-13, 31 exercises",
     "ar": "Family and Friends 2، وحدة ١، الدروس ١-٦، ص٨-١٣، ٣١ تمرين"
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
  "src": "deck p.8 L1 ex1, audio 06",
  "title": {
   "en": "Listen, point and repeat",
   "ar": "اسمع وأشر وكرر"
  },
  "lead": {
   "en": "Six classroom words. Play the recording and point at each picture.",
   "ar": "ست كلمات للفصل. شغّل التسجيل وأشر على كل صورة."
  },
  "items": [
   {
    "en": "classroom",
    "ar": "فصل"
   },
   {
    "en": "table",
    "ar": "ترابيزة"
   },
   {
    "en": "computer",
    "ar": "كمبيوتر"
   },
   {
    "en": "peg",
    "ar": "علاقة"
   },
   {
    "en": "pencil case",
    "ar": "مقلمة"
   },
   {
    "en": "board",
    "ar": "سبورة"
   }
  ],
  "pic": "fu4s3-words1.webp",
  "audio": "fu4s3-aud1.mp3"
 },
 {
  "id": "words2",
  "type": "game",
  "src": "deck p.8 L1 ex2, audio 07",
  "title": {
   "en": "Listen and chant",
   "ar": "اسمع وردّد"
  },
  "lead": {
   "en": "The chant uses the same six words. Answer, then chant with the recording.",
   "ar": "الترديد بنفس الست كلمات. جاوب، وبعدين ردّد مع التسجيل."
  },
  "rules": {
   "en": "Choose the word.",
   "ar": "اختار الكلمة."
  },
  "audio": "fu4s3-aud2.mp3",
 "qs": [
   {
    "q": "You write on it at the front of the class.",
    "o": [
     "board",
     "table",
     "peg",
     "computer"
    ],
    "a": 0,
    "why": {
     "en": "You write on the board.",
     "ar": "بتكتب على السبورة."
    }
   },
   {
    "q": "Your pencils and pens go in it.",
    "o": [
     "pencil case",
     "board",
     "table",
     "peg"
    ],
    "a": 0,
    "why": {
     "en": "A pencil case holds pens.",
     "ar": "المقلمة فيها الأقلام."
    }
   },
   {
    "q": "You hang your coat on it.",
    "o": [
     "peg",
     "table",
     "board",
     "computer"
    ],
    "a": 0,
    "why": {
     "en": "Coats go on pegs.",
     "ar": "الهدوم على العلاقات."
    }
   },
   {
    "q": "You type on it and look at the screen.",
    "o": [
     "computer",
     "board",
     "table",
     "peg"
    ],
    "a": 0,
    "why": {
     "en": "A computer has a screen.",
     "ar": "الكمبيوتر عنده شاشة."
    }
   }
  ]
 },
 {
  "id": "story1",
  "type": "pics",
  "src": "deck p.8 L1 ex3, audio 08",
  "title": {
   "en": "Listen and read: the new classroom",
   "ar": "اسمع واقرا: الفصل الجديد"
  },
  "lead": {
   "en": "The teacher shows the new pupils the classroom. Read, then say each line with the recording.",
   "ar": "المدرسة بتوري التلاميذ الجدد الفصل. اقرا، وبعدين قول كل سطر مع التسجيل."
  },
  "figs": [
   {
    "img": "fu4s3-words3.webp",
    "cap": "Look at the classroom. These are your new tables and chairs. Those are your new pegs. Animal pegs! That is our new whiteboard. And this is the new computer. Do you like our new things? Yes, we do. Is this a new teddy, Rosy? No ... This is my new pencil case."
   }
  ],
  "audio": "fu4s3-aud3.mp3"
 },
 {
  "id": "rp1",
  "type": "roleplay",
  "src": "deck p.8 Role-Play: New Classroom Tour",
  "title": {
   "en": "Role-play: the classroom tour",
   "ar": "لعب دور: جولة الفصل"
  },
  "lead": {
   "en": "The deck's role-play: a teacher and a new pupil.",
   "ar": "لعب الدور: مدرس وتلميذ جديد."
  },
  "rules": {
   "en": "The teacher points at real things; the new pupil answers.",
   "ar": "المدرس يشير على حاجات حقيقية؛ التلميذ يجاوب."
  },
  "roles": [
   {
    "role": "Teacher",
    "brief": "Show the new pupil around.",
    "tasks": [
     "Say Look at the classroom. These are your new tables and chairs.",
     "Say Those are your new pegs.",
     "Ask Do you like our new things?"
    ],
    "phrases": [
     "Look at the classroom.",
     "These are your new tables and chairs.",
     "Those are your new pegs."
    ]
   },
   {
    "role": "New pupil",
    "brief": "You are new here.",
    "tasks": [
     "Say Wow!",
     "Answer Yes, I do.",
     "Ask one question about the room."
    ],
    "phrases": [
     "Wow!",
     "Yes, I do.",
     "Is this a new teddy?"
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
  "src": "deck p.8 Game: What's Missing?",
  "title": {
   "en": "Game: what's missing?",
   "ar": "لعبة: إيه الناقص؟"
  },
  "lead": {
   "en": "Six word cards. One goes away and you name it.",
   "ar": "ست كروت. واحد يختفي وإنت تقول اسمه."
  },
  "rules": {
   "en": "Choose the missing word.",
   "ar": "اختار الناقص."
  },
  "qs": [
   {
    "q": "Cards: classroom, table, peg, pencil case, board.",
    "o": [
     "computer",
     "table",
     "board",
     "peg"
    ],
    "a": 0,
    "why": {
     "en": "The computer is not listed.",
     "ar": "الكمبيوتر مش في القائمة."
    }
   },
   {
    "q": "Cards: classroom, computer, peg, pencil case, board.",
    "o": [
     "table",
     "computer",
     "board",
     "peg"
    ],
    "a": 0,
    "why": {
     "en": "The table is not listed.",
     "ar": "الترابيزة مش في القائمة."
    }
   },
   {
    "q": "Cards: table, computer, peg, pencil case, board.",
    "o": [
     "classroom",
     "table",
     "board",
     "peg"
    ],
    "a": 0,
    "why": {
     "en": "The classroom is not listed.",
     "ar": "الفصل مش في القائمة."
    }
   },
   {
    "q": "Cards: classroom, table, computer, pencil case, board.",
    "o": [
     "peg",
     "table",
     "board",
     "computer"
    ],
    "a": 0,
    "why": {
     "en": "The peg is not listed.",
     "ar": "العلاقة مش في القائمة."
    }
   }
  ]
 },
 {
  "id": "story2",
  "type": "pics",
  "src": "deck p.9 L2 ex1, audio 08",
  "title": {
   "en": "Listen again and act",
   "ar": "اسمع تاني ومثّل"
  },
  "lead": {
   "en": "Listen to the story again, repeat each line, then act it in pairs.",
   "ar": "اسمع القصة تاني، كرر كل سطر، وبعدين مثلها اتنين اتنين."
  },
  "figs": [
   {
    "img": "fu4s3-gram1.webp",
    "cap": "Look at the classroom. These are your new tables and chairs. Those are your new pegs. Animal pegs! That is our new whiteboard. And this is the new computer. Do you like our new things? Yes, we do. Is this a new teddy, Rosy? No ... This is my new pencil case."
   }
  ],
  "audio": "fu4s3-aud3.mp3"
 },
 {
  "id": "learn2",
  "type": "grammar",
  "src": "deck p.9 L2 ex2",
  "title": {
   "en": "This, that, these, those",
   "ar": "This و that و these و those"
  },
  "lead": {
   "en": "Near takes this and these. Far takes that and those. One thing takes is; more than one takes are.",
   "ar": "القريب: this و these. البعيد: that و those. الواحد: is. الأكتر من واحد: are."
  },
  "rows": [
   {
    "q": "This is the new computer.",
    "a": "Near, one."
   },
   {
    "q": "That is a new board.",
    "a": "Far, one."
   },
   {
    "q": "These are new tables.",
    "a": "Near, many."
   },
   {
    "q": "Those are new pegs.",
    "a": "Far, many."
   }
  ],
  "rules": [
   {
    "en": "This/these near, that/those far.",
    "ar": "this/these قريب، that/those بعيد."
   },
   {
    "en": "Is with one, are with many.",
    "ar": "is مع الواحد، are مع الكتير."
   }
  ]
 },
 {
  "id": "write2",
  "type": "game",
  "src": "deck p.9 L2 ex3",
  "title": {
   "en": "Write: this, that, these, those",
   "ar": "اكتب: this / that / these / those"
  },
  "lead": {
   "en": "Look at each picture: near or far, one or many.",
   "ar": "بص على الصورة: قريب ولا بعيد، واحد ولا كتير."
  },
  "rules": {
   "en": "Choose the word that fits.",
   "ar": "اختار الكلمة المناسبة."
  },
  "qs": [
   {
    "q": "Two bags far away. ___ are bags.",
    "o": [
     "Those",
     "These",
     "This",
     "That"
    ],
    "a": 0,
    "why": {
     "en": "Far and many: those.",
     "ar": "بعيد وكتير: those."
    }
   },
   {
    "q": "One ruler near him. ___ is a ruler.",
    "o": [
     "This",
     "These",
     "Those",
     "That"
    ],
    "a": 0,
    "why": {
     "en": "Near and one: this.",
     "ar": "قريب وواحد: this."
    }
   },
   {
    "q": "Two pencils near him. ___ are pencils.",
    "o": [
     "These",
     "This",
     "Those",
     "That"
    ],
    "a": 0,
    "why": {
     "en": "Near and many: these.",
     "ar": "قريب وكتير: these."
    }
   },
   {
    "q": "One computer far away. ___ is a computer.",
    "o": [
     "That",
     "This",
     "These",
     "Those"
    ],
    "a": 0,
    "why": {
     "en": "Far and one: that.",
     "ar": "بعيد وواحد: that."
    }
   }
  ]
 },
 {
  "id": "point2",
  "type": "phrases",
  "src": "deck p.9 L2 ex4",
  "title": {
   "en": "Point and say",
   "ar": "أشر وقول"
  },
  "lead": {
   "en": "Six words. Point at something near and something far and say a full sentence.",
   "ar": "ست كلمات. أشر على حاجة قريبة وحاجة بعيدة وقول جملة كاملة."
  },
  "items": [
   {
    "en": "chairs",
    "ar": "كراسي"
   },
   {
    "en": "pencil case",
    "ar": "مقلمة"
   },
   {
    "en": "board",
    "ar": "سبورة"
   },
   {
    "en": "tables",
    "ar": "ترابيزات"
   },
   {
    "en": "ruler",
    "ar": "مسطرة"
   },
   {
    "en": "pegs",
    "ar": "علاقات"
   }
  ],
  "pic": "fu4s3-gram4.webp"
 },
 {
  "id": "rp2",
  "type": "roleplay",
  "src": "deck p.9 Role-Play: Near or Far?",
  "title": {
   "en": "Role-play: near or far?",
   "ar": "لعب دور: قريب ولا بعيد؟"
  },
  "lead": {
   "en": "Some things are next to you; others are far.",
   "ar": "فيه حاجات جنبك وحاجات بعيدة."
  },
  "rules": {
   "en": "Near: touch and say This is / These are. Far: point and say That is / Those are.",
   "ar": "القريب: المس وقول This is / These are. البعيد: أشر وقول That is / Those are."
  },
  "roles": [
   {
    "role": "A",
    "brief": "You say the near sentences.",
    "tasks": [
     "Say This is the new computer.",
     "Say These are new tables."
    ],
    "phrases": [
     "This is the new computer.",
     "These are new tables."
    ]
   },
   {
    "role": "B",
    "brief": "You say the far sentences and check A.",
    "tasks": [
     "Say That is a new board.",
     "Say Those are new pegs.",
     "Correct A if they mix near and far."
    ],
    "phrases": [
     "That is a new board.",
     "Those are new pegs."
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
  "src": "deck p.9 Game: Point Fast!",
  "title": {
   "en": "Game: point fast!",
   "ar": "لعبة: أشر بسرعة!"
  },
  "lead": {
   "en": "The leader says a sentence; you point near or far.",
   "ar": "القائد يقول جملة؛ إنت تأشر قريب ولا بعيد."
  },
  "rules": {
   "en": "Choose near or far.",
   "ar": "اختار قريب ولا بعيد."
  },
  "qs": [
   {
    "q": "\"Those are pegs!\"",
    "o": [
     "far",
     "near"
    ],
    "a": 0,
    "why": {
     "en": "Those is far.",
     "ar": "those بعيد."
    }
   },
   {
    "q": "\"These are pencils!\"",
    "o": [
     "near",
     "far"
    ],
    "a": 0,
    "why": {
     "en": "These is near.",
     "ar": "these قريب."
    }
   },
   {
    "q": "\"That is a board!\"",
    "o": [
     "far",
     "near"
    ],
    "a": 0,
    "why": {
     "en": "That is far.",
     "ar": "that بعيد."
    }
   },
   {
    "q": "\"This is my ruler!\"",
    "o": [
     "near",
     "far"
    ],
    "a": 0,
    "why": {
     "en": "This is near.",
     "ar": "this قريب."
    }
   }
  ]
 },
 {
  "id": "song1",
  "type": "phrases",
  "src": "deck p.11 L3 ex1, audio 09",
  "title": {
   "en": "Listen, point and repeat: in the classroom",
   "ar": "اسمع وأشر وكرر"
  },
  "lead": {
   "en": "Five things in the song. Play the recording and point at each picture.",
   "ar": "خمس حاجات في الأغنية. شغّل التسجيل وأشر على كل صورة."
  },
  "items": [
   {
    "en": "poster",
    "ar": "بوستر"
   },
   {
    "en": "picture",
    "ar": "صورة"
   },
   {
    "en": "drawers",
    "ar": "أدراج"
   },
   {
    "en": "cupboard",
    "ar": "دولاب"
   },
   {
    "en": "CD player",
    "ar": "مشغل سيديهات"
   }
  ],
  "pic": "fu4s3-song1.webp",
  "audio": "fu4s3-aud4.mp3"
 },
 {
  "id": "song2",
  "type": "pics",
  "src": "deck p.11 L3 ex2, audio 10",
  "title": {
   "en": "The classroom song",
   "ar": "أغنية الفصل"
  },
  "lead": {
   "en": "Four verses. Listen and follow the words, then sing with the recording.",
   "ar": "أربع كوبليهات. اسمع وتابع الكلمات، وبعدين غنّي مع التسجيل."
  },
  "figs": [
   {
    "img": "fu4s3-song2.webp",
    "cap": "What's in the classroom? / Let's have a look! / Posters and pictures, / And work in a book. // What can you see? / Drawers and a cupboard / For you and for me. // What's over there? / A door and a window, / A table and chair. // What can you see? / A board and pegs / For you and for me."
   }
  ],
  "audio": "fu4s3-aud5.mp3"
 },
 {
  "id": "song3",
  "type": "game",
  "src": "deck p.11 L3 ex3",
  "title": {
   "en": "Sing and do",
   "ar": "غنّي واعمل الحركة"
  },
  "lead": {
   "en": "Sing the song again and do an action for each thing.",
   "ar": "غنّي الأغنية تاني واعمل حركة لكل حاجة."
  },
  "rules": {
   "en": "Choose what the song says.",
   "ar": "اختار اللي الأغنية بتقوله."
  },
  "qs": [
   {
    "q": "What does verse 1 say is in the classroom?",
    "o": [
     "Posters and pictures",
     "A swimming pool",
     "A computer",
     "A teddy"
    ],
    "a": 0,
    "why": {
     "en": "Verse 1: posters and pictures.",
     "ar": "الكوبليه الأول: بوسترات وصور."
    }
   },
   {
    "q": "What is in verse 2 with the drawers?",
    "o": [
     "A cupboard",
     "A board",
     "A door",
     "A window"
    ],
    "a": 0,
    "why": {
     "en": "Verse 2: drawers and a cupboard.",
     "ar": "الكوبليه التاني: أدراج ودولاب."
    }
   },
   {
    "q": "What is over there in verse 3?",
    "o": [
     "A door and a window",
     "A table and chair",
     "A board and pegs",
     "Posters and pictures"
    ],
    "a": 0,
    "why": {
     "en": "Verse 3: a door and a window.",
     "ar": "الكوبليه التالت: باب وشباك."
    }
   },
   {
    "q": "What does verse 4 say is for you and for me?",
    "o": [
     "A board and pegs",
     "A cupboard",
     "A CD player",
     "A pencil case"
    ],
    "a": 0,
    "why": {
     "en": "Verse 4: a board and pegs.",
     "ar": "الكوبليه الرابع: سبورة وعلاقات."
    }
   }
  ]
 },
 {
  "id": "rp3",
  "type": "roleplay",
  "src": "deck p.11 Role-Play: What Can You See?",
  "title": {
   "en": "Role-play: what can you see?",
   "ar": "لعب دور: إيه اللي تشوفه؟"
  },
  "lead": {
   "en": "The deck's role-play with the song's question.",
   "ar": "لعب الدور بسؤال الأغنية."
  },
  "rules": {
   "en": "A asks the song's question; B answers with things in the room, then swap.",
   "ar": "A يسأل سؤال الأغنية؛ B يجاوب بحاجات في الأوضة، وبعدين اتبدلوا."
  },
  "roles": [
   {
    "role": "A",
    "brief": "You ask.",
    "tasks": [
     "Ask What's in the classroom?",
     "Ask What can you see?",
     "Ask What's over there?"
    ],
    "phrases": [
     "What's in the classroom?",
     "What can you see?",
     "What's over there?"
    ]
   },
   {
    "role": "B",
    "brief": "You answer with the song's words.",
    "tasks": [
     "Say Posters and pictures.",
     "Say Drawers and a cupboard.",
     "Say A door and a window."
    ],
    "phrases": [
     "Posters and pictures.",
     "Drawers and a cupboard.",
     "A door and a window."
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
  "id": "game3",
  "type": "game",
  "src": "deck p.11 Game: Classroom Treasure Hunt",
  "title": {
   "en": "Game: classroom treasure hunt",
   "ar": "لعبة: البحث في الفصل"
  },
  "lead": {
   "en": "The deck's game: find the thing, then say the sentence.",
   "ar": "لعبة الديك: لاقي الحاجة وقول الجملة."
  },
  "rules": {
   "en": "Choose the right thing.",
   "ar": "اختار الحاجة الصح."
  },
  "qs": [
   {
    "q": "You keep books in it. It has doors.",
    "o": [
     "a cupboard",
     "a poster",
     "a CD player",
     "a window"
    ],
    "a": 0,
    "why": {
     "en": "Books go in a cupboard.",
     "ar": "الكتب في الدولاب."
    }
   },
   {
    "q": "You put papers and pencils in it. It opens.",
    "o": [
     "a drawer",
     "a board",
     "a door",
     "a peg"
    ],
    "a": 0,
    "why": {
     "en": "Papers go in a drawer.",
     "ar": "الأوراق في الدرج."
    }
   },
   {
    "q": "It plays music.",
    "o": [
     "a CD player",
     "a cupboard",
     "a poster",
     "a chair"
    ],
    "a": 0,
    "why": {
     "en": "A CD player plays music.",
     "ar": "مشغل السيديهات بيشغّل موسيقى."
    }
   },
   {
    "q": "It is big and has a picture on it. It is on the wall.",
    "o": [
     "a poster",
     "a drawer",
     "a table",
     "a peg"
    ],
    "a": 0,
    "why": {
     "en": "A poster is on the wall.",
     "ar": "البوستر على الحيطة."
    }
   }
  ]
 },
 {
  "id": "phon1",
  "type": "pics",
  "src": "deck p.12 L4 ex1",
  "title": {
   "en": "Listen and chant: the alphabet",
   "ar": "اسمع وردّد: الحروف"
  },
  "lead": {
   "en": "The alphabet chant, in four parts. Say each part with the beat, then all 26 letters.",
   "ar": "ترديد الحروف في أربع أجزاء. قول كل جزء مع الإيقاع، وبعدين ال٢٦ حرف."
  },
  "figs": [
   {
    "img": "fu4s3-phon1.webp",
    "cap": "A B C D E F G / H I J K L M N / O P Q R S T / U V W X Y Z"
   }
  ]
 },
 {
  "id": "phon2",
  "type": "game",
  "src": "deck p.12 L4 ex2",
  "title": {
   "en": "The alphabet: what comes next?",
   "ar": "الحروف: إيه اللي بعده؟"
  },
  "lead": {
   "en": "The deck's alphabet. Say the letters in order, then answer.",
   "ar": "حروف الديك. قول الحروف بالترتيب، وبعدين جاوب."
  },
  "rules": {
   "en": "Choose the next letter.",
   "ar": "اختار الحرف اللي بعده."
  },
  "qs": [
   {
    "q": "A B C D ...?",
    "o": [
     "E",
     "F",
     "G",
     "H"
    ],
    "a": 0,
    "why": {
     "en": "E comes after D.",
     "ar": "E بعد D."
    }
   },
   {
    "q": "H I J K ...?",
    "o": [
     "L",
     "M",
     "N",
     "O"
    ],
    "a": 0,
    "why": {
     "en": "L comes after K.",
     "ar": "L بعد K."
    }
   },
   {
    "q": "O P Q R ...?",
    "o": [
     "S",
     "T",
     "U",
     "V"
    ],
    "a": 0,
    "why": {
     "en": "S comes after R.",
     "ar": "S بعد R."
    }
   },
   {
    "q": "U V W X ...?",
    "o": [
     "Y",
     "Z",
     "Q",
     "R"
    ],
    "a": 0,
    "why": {
     "en": "Y comes after X.",
     "ar": "Y بعد X."
    }
   }
  ]
 },
 {
  "id": "phon3",
  "type": "game",
  "src": "deck p.12 L4 ex3",
  "title": {
   "en": "Listen and circle the first sound",
   "ar": "اسمع وظلل أول صوت"
  },
  "lead": {
   "en": "Six pictures. Say the word, then choose its first sound.",
   "ar": "ست صور. قول الكلمة، وبعدين اختار أول صوت."
  },
  "rules": {
   "en": "Choose the first sound.",
   "ar": "اختار أول صوت."
  },
  "qs": [
   {
    "q": "pen",
    "o": [
     "p",
     "b",
     "d",
     "t"
    ],
    "a": 0,
    "why": {
     "en": "Pen starts with p.",
     "ar": "pen بتبدأ بـ p."
    }
   },
   {
    "q": "lion",
    "o": [
     "l",
     "n",
     "r",
     "m"
    ],
    "a": 0,
    "why": {
     "en": "Lion starts with l.",
     "ar": "lion بتبدأ بـ l."
    }
   },
   {
    "q": "dog",
    "o": [
     "d",
     "t",
     "g",
     "b"
    ],
    "a": 0,
    "why": {
     "en": "Dog starts with d.",
     "ar": "dog بتبدأ بـ d."
    }
   },
   {
    "q": "goat",
    "o": [
     "g",
     "c",
     "j",
     "d"
    ],
    "a": 0,
    "why": {
     "en": "Goat starts with g.",
     "ar": "goat بتبدأ بـ g."
    }
   },
   {
    "q": "apple",
    "o": [
     "a",
     "e",
     "i",
     "o"
    ],
    "a": 0,
    "why": {
     "en": "Apple starts with a.",
     "ar": "apple بتبدأ بـ a."
    }
   },
   {
    "q": "sofa",
    "o": [
     "s",
     "z",
     "c",
     "f"
    ],
    "a": 0,
    "why": {
     "en": "Sofa starts with s.",
     "ar": "sofa بتبدأ بـ s."
    }
   }
  ]
 },
 {
  "id": "rp4",
  "type": "roleplay",
  "src": "deck p.12 Role-Play: Chant Leader",
  "title": {
   "en": "Role-play: the chant leader",
   "ar": "لعب دور: قائد الترديد"
  },
  "lead": {
   "en": "One pupil leads the alphabet chant; the others answer.",
   "ar": "واحد يقود ترديد الحروف والباقي يرددوا."
  },
  "rules": {
   "en": "The leader says a part; the group repeats it and says the next letter.",
   "ar": "القائد يقول جزء؛ المجموعة تردد وتقول الحرف اللي بعده."
  },
  "roles": [
   {
    "role": "Leader",
    "brief": "You lead the chant.",
    "tasks": [
     "Say A B C D E F G.",
     "Say H I J K L M N.",
     "Ask What comes after M?"
    ],
    "phrases": [
     "A B C D E F G.",
     "H I J K L M N.",
     "What comes after M?"
    ]
   },
   {
    "role": "Group",
    "brief": "You repeat and answer.",
    "tasks": [
     "Repeat the letters.",
     "Answer N.",
     "Say the next part of the alphabet."
    ],
    "phrases": [
     "A B C D E F G.",
     "N.",
     "O P Q R S T."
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
  "id": "game4",
  "type": "game",
  "src": "deck p.12 Game: First Sound Race",
  "title": {
   "en": "Game: first sound race",
   "ar": "لعبة: سباق أول صوت"
  },
  "lead": {
   "en": "The deck's game: the leader says a sound, you say a word that starts with it.",
   "ar": "لعبة الديك: القائد يقول صوت وإنت تقول كلمة بتبدأ بيه."
  },
  "rules": {
   "en": "Choose the word that starts with the sound.",
   "ar": "اختار الكلمة اللي بتبدأ بالصوت."
  },
  "qs": [
   {
    "q": "Which word starts with /b/?",
    "o": [
     "bag",
     "peg",
     "table",
     "cat"
    ],
    "a": 0,
    "why": {
     "en": "Bag starts with b.",
     "ar": "bag بتبدأ بـ b."
    }
   },
   {
    "q": "Which word starts with /t/?",
    "o": [
     "table",
     "dog",
     "board",
     "apple"
    ],
    "a": 0,
    "why": {
     "en": "Table starts with t.",
     "ar": "table بتبدأ بـ t."
    }
   },
   {
    "q": "Which word starts with /k/? (the c sound)",
    "o": [
     "computer",
     "goat",
     "lion",
     "sofa"
    ],
    "a": 0,
    "why": {
     "en": "Computer starts with c, the /k/ sound.",
     "ar": "computer بتبدأ بـ c اللي صوتها /k/."
    }
   },
   {
    "q": "Which word starts with /p/?",
    "o": [
     "peg",
     "bag",
     "door",
     "ruler"
    ],
    "a": 0,
    "why": {
     "en": "Peg starts with p.",
     "ar": "peg بتبدأ بـ p."
    }
   }
  ]
 },
 {
  "id": "read5",
  "type": "pics",
  "src": "deck p.12 L5 ex1",
  "title": {
   "en": "Reading: Peter's school",
   "ar": "قراءة: مدرسة بيتر"
  },
  "lead": {
   "en": "Point to things you can see in a school, say the words, then read Peter's six pictures.",
   "ar": "أشر على حاجات في المدرسة، قول الكلمات، وبعدين اقرا صور بيتر الست."
  },
  "figs": [
   {
    "img": "fu4s3-skill1.webp",
    "cap": "1 My name's Peter. I go to Orange Park School. Look at these pictures of my school. 2 Our classroom is upstairs. It's very big and bright. 3 I'm in class 3C. There are 12 girls and 14 boys in my class. Our teacher is Mrs Cooper. 4 There are lots of pictures and posters on the wall. 5 We sit at tables. I sit with my friend Henry. 6 There is a swimming pool, too. I love my school."
   }
  ]
 },
 {
  "id": "listen5",
  "type": "pics",
  "src": "deck p.12 L5 ex2, audio 14",
  "title": {
   "en": "Listen and read",
   "ar": "اسمع واقرا"
  },
  "lead": {
   "en": "Listen to Peter and follow the words.",
   "ar": "اسمع بيتر وتابع الكلمات."
  },
  "figs": [
   {
    "img": "fu4s3-skill2.webp",
    "cap": "My name's Peter. I go to Orange Park School. Our classroom is upstairs. It's very big and bright. I'm in class 3C. There are 12 girls and 14 boys in my class. Our teacher is Mrs Cooper. There are lots of pictures and posters on the wall. We sit at tables. I sit with my friend Henry. There is a swimming pool, too. I love my school."
   }
  ],
  "audio": "fu4s3-aud6.mp3"
 },
 {
  "id": "circle5",
  "type": "game",
  "src": "deck p.12 L5 ex3",
  "title": {
   "en": "Read again and circle",
   "ar": "اقرا تاني وظلل"
  },
  "lead": {
   "en": "Six questions about Peter. Circle the correct word.",
   "ar": "ست أسئلة عن بيتر. ظلل الكلمة الصح."
  },
  "rules": {
   "en": "Choose the correct word.",
   "ar": "اختار الكلمة الصح."
  },
  "qs": [
   {
    "q": "Where is Peter's classroom?",
    "o": [
     "upstairs",
     "downstairs"
    ],
    "a": 0,
    "why": {
     "en": "Our classroom is upstairs.",
     "ar": "الفصل فوق."
    }
   },
   {
    "q": "What class is Peter in?",
    "o": [
     "3C",
     "Orange Park"
    ],
    "a": 0,
    "why": {
     "en": "I'm in class 3C.",
     "ar": "هو في فصل 3C."
    }
   },
   {
    "q": "How many boys are there in his class?",
    "o": [
     "14",
     "12"
    ],
    "a": 0,
    "why": {
     "en": "There are 14 boys.",
     "ar": "فيه ١٤ ولد."
    }
   },
   {
    "q": "What is his teacher's name?",
    "o": [
     "Mrs Cooper",
     "Henry"
    ],
    "a": 0,
    "why": {
     "en": "Our teacher is Mrs Cooper.",
     "ar": "المدرسة اسمها Mrs Cooper."
    }
   },
   {
    "q": "What is on the walls of the classroom?",
    "o": [
     "pictures",
     "tables"
    ],
    "a": 0,
    "why": {
     "en": "Pictures and posters are on the wall.",
     "ar": "الصور والبوسترات على الحيطة."
    }
   },
   {
    "q": "Is there a swimming pool?",
    "o": [
     "Yes, there is.",
     "No, there isn't."
    ],
    "a": 0,
    "why": {
     "en": "There is a swimming pool, too.",
     "ar": "فيه حمام سباحة كمان."
    }
   }
  ]
 },
 {
  "id": "rp5",
  "type": "roleplay",
  "src": "deck p.12 Role-Play: Interview Peter",
  "title": {
   "en": "Role-play: interview Peter",
   "ar": "لعب دور: قابل بيتر"
  },
  "lead": {
   "en": "One pupil is Peter, one is a reporter.",
   "ar": "واحد بيتر وواحد صحفي."
  },
  "rules": {
   "en": "The reporter asks the deck's questions; Peter answers from the text.",
   "ar": "الصحفي يسأل أسئلة الديك؛ بيتر يجاوب من النص."
  },
  "roles": [
   {
    "role": "Reporter",
    "brief": "Ask about Peter's school.",
    "tasks": [
     "Ask What's your name?",
     "Ask What class are you in?",
     "Ask How many boys are in your class?"
    ],
    "phrases": [
     "What's your name?",
     "What class are you in?",
     "How many boys are in your class?"
    ]
   },
   {
    "role": "Peter",
    "brief": "Answer from the text.",
    "tasks": [
     "Say I'm Peter. I go to Orange Park School.",
     "Say I'm in class 3C.",
     "Say There are 14 boys and 12 girls."
    ],
    "phrases": [
     "I'm Peter. I go to Orange Park School.",
     "I'm in class 3C.",
     "There are 14 boys and 12 girls."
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
  "id": "game5",
  "type": "game",
  "src": "deck p.12 Game: Upstairs, Downstairs!",
  "title": {
   "en": "Game: upstairs, downstairs!",
   "ar": "لعبة: فوق ولا تحت!"
  },
  "lead": {
   "en": "True or false about Peter. If it is true, jump up; if not, sit down.",
   "ar": "صح ولا غلط عن بيتر. لو صح انط لفوق؛ لو غلط اقعد."
  },
  "rules": {
   "en": "Choose true or false.",
   "ar": "اختار صح ولا غلط."
  },
  "qs": [
   {
    "q": "Peter's classroom is downstairs.",
    "o": [
     "false",
     "true"
    ],
    "a": 0,
    "why": {
     "en": "It is upstairs.",
     "ar": "هي فوق."
    }
   },
   {
    "q": "There are 12 girls in his class.",
    "o": [
     "true",
     "false"
    ],
    "a": 0,
    "why": {
     "en": "There are 12 girls.",
     "ar": "فيه ١٢ بنت."
    }
   },
   {
    "q": "His teacher is Mrs Cooper.",
    "o": [
     "true",
     "false"
    ],
    "a": 0,
    "why": {
     "en": "Yes, Mrs Cooper.",
     "ar": "أيوه Mrs Cooper."
    }
   },
   {
    "q": "He sits with his friend Henry.",
    "o": [
     "true",
     "false"
    ],
    "a": 0,
    "why": {
     "en": "We sit at tables. I sit with Henry.",
     "ar": "بيقعد مع هنري."
    }
   }
  ]
 },
 {
  "id": "number6",
  "type": "pics",
  "src": "deck p.13 L6 ex1, audio 15",
  "title": {
   "en": "Listen and number",
   "ar": "اسمع ورقّم"
  },
  "lead": {
   "en": "Listen to the teacher and number the things in the picture.",
   "ar": "اسمع المدرسة ورقّم الحاجات في الصورة."
  },
  "figs": [
   {
    "img": "fu4s3-skill4.webp",
    "cap": "Welcome to Primary 2. Listen and number: the door, the windows, the board, the teacher, the children, the letter poster."
   }
  ],
  "audio": "fu4s3-aud7.mp3"
 },
 {
  "id": "say6",
  "type": "phrases",
  "src": "deck p.13 L6 ex2",
  "title": {
   "en": "Point, ask and answer",
   "ar": "أشر واسأل وجاوب"
  },
  "lead": {
   "en": "Five words. Ask How many ...? about the picture and answer with a number.",
   "ar": "خمس كلمات. اسأل How many ...? عن الصورة وجاوب برقم."
  },
  "items": [
   {
    "en": "boys",
    "ar": "أولاد"
   },
   {
    "en": "girls",
    "ar": "بنات"
   },
   {
    "en": "teachers",
    "ar": "مدرسين"
   },
   {
    "en": "windows",
    "ar": "شبابيك"
   },
   {
    "en": "doors",
    "ar": "أبواب"
   }
  ],
  "pic": "fu4s3-skill5.webp"
 },
 {
  "id": "write6",
  "type": "game",
  "src": "deck p.13 L6 ex3",
  "title": {
   "en": "Writing preparation: capital letters",
   "ar": "تحضير الكتابة: الحروف الكبيرة"
  },
  "lead": {
   "en": "Underline the capital letter at the start of a sentence. Circle the capital letters in names.",
   "ar": "خط تحت الحرف الكبير في أول الجملة. وظلل الحروف الكبيرة في الأسماء."
  },
  "rules": {
   "en": "Choose the word that needs a capital letter.",
   "ar": "اختار الكلمة اللي محتاجة حرف كبير."
  },
  "qs": [
   {
    "q": "my name's Peter.",
    "o": [
     "My",
     "my",
     "peter",
     "name's"
    ],
    "a": 0,
    "why": {
     "en": "A sentence starts with a capital: My.",
     "ar": "الجملة تبدأ بحرف كبير: My."
    }
   },
   {
    "q": "this is my school.",
    "o": [
     "This",
     "this",
     "school",
     "is"
    ],
    "a": 0,
    "why": {
     "en": "A sentence starts with a capital: This.",
     "ar": "الجملة تبدأ بحرف كبير: This."
    }
   },
   {
    "q": "Thank you, miss Jones.",
    "o": [
     "Miss",
     "miss",
     "thank",
     "jones"
    ],
    "a": 0,
    "why": {
     "en": "Miss is part of the name here.",
     "ar": "Miss جزء من الاسم هنا."
    }
   },
   {
    "q": "This is rosy's pencil case.",
    "o": [
     "Rosy's",
     "rosy's",
     "pencil",
     "case"
    ],
    "a": 0,
    "why": {
     "en": "Names take a capital: Rosy.",
     "ar": "الأسماء بحرف كبير: Rosy."
    }
   }
  ]
 },
 {
  "id": "rp6",
  "type": "roleplay",
  "src": "deck p.13 Role-Play: Classroom Detective",
  "title": {
   "en": "Role-play: classroom detective",
   "ar": "لعب دور: محقق الفصل"
  },
  "lead": {
   "en": "One pupil is a detective, one answers about the classroom picture.",
   "ar": "واحد محقق وواحد يجاوب عن صورة الفصل."
  },
  "rules": {
   "en": "The detective asks How many ...? and What colour ...?; the other answers.",
   "ar": "المحقق يسأل How many ...? و What colour ...?؛ والتاني يجاوب."
  },
  "roles": [
   {
    "role": "Detective",
    "brief": "Ask about the picture.",
    "tasks": [
     "Ask How many girls are there?",
     "Ask How many windows are there?",
     "Ask What colour is his hair?"
    ],
    "phrases": [
     "How many girls are there?",
     "How many windows are there?",
     "What colour is his hair?"
    ]
   },
   {
    "role": "Witness",
    "brief": "Answer with a number or a colour.",
    "tasks": [
     "Say There are two girls.",
     "Say There are two windows.",
     "Say It's brown."
    ],
    "phrases": [
     "There are two girls.",
     "There are two windows.",
     "It's brown."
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
  "id": "game6",
  "type": "game",
  "src": "deck p.13 Game: Capital Letter Race",
  "title": {
   "en": "Game: capital letter race",
   "ar": "لعبة: سباق الحروف الكبيرة"
  },
  "lead": {
   "en": "The deck's game: find the capital letters fast.",
   "ar": "لعبة الديك: لاقي الحروف الكبيرة بسرعة."
  },
  "rules": {
   "en": "Choose the right answer.",
   "ar": "اختار الإجابة الصح."
  },
  "qs": [
   {
    "q": "Which letter in 'We've got a new CD player' is a capital?",
    "o": [
     "W",
     "e",
     "C",
     "D"
    ],
    "a": 0,
    "why": {
     "en": "The sentence starts with W.",
     "ar": "الجملة بتبدأ بـ W."
    }
   },
   {
    "q": "Which letters in 'Our teacher is Mrs Cooper' are capitals?",
    "o": [
     "M and C",
     "O and t",
     "u and r",
     "s and C"
    ],
    "a": 0,
    "why": {
     "en": "The name Mrs Cooper takes capitals.",
     "ar": "الاسم Mrs Cooper بحروف كبيرة."
    }
   },
   {
    "q": "Which name needs a capital?",
    "o": [
     "tim",
     "boy",
     "school",
     "table"
    ],
    "a": 0,
    "why": {
     "en": "Tim is a name.",
     "ar": "Tim اسم."
    }
   },
   {
    "q": "Which sentence starts correctly?",
    "o": [
     "This is Tim.",
     "this is Tim.",
     "This is tim.",
     "this is tim."
    ],
    "a": 0,
    "why": {
     "en": "Capital T for the sentence and for Tim.",
     "ar": "T كبيرة للجملة ولـ Tim."
    }
   }
  ]
 }
];
/* ---------- PRACTICE: eight grammar questions and eight word questions ---------- */
window.PRACTICE = {
 pass: 0.7,
 draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Every item here asks about this session only: this, that, these and those, one thing and many things, near and far.', ar: 'كل سؤال هنا عن هذه الجلسة فقط: this وthat وthese وthose، شيء واحد وأشياء كثيرة، قريب وبعيد.' },
 vIntro: { en: 'Word questions', ar: 'أسئلة الكلمات' },
 vBody: { en: 'Every item here asks about the classroom words. The answer and the reason come after you choose.', ar: 'كل سؤال هنا عن كلمات الفصل في هذه الجلسة. الإجابة والسبب يظهران بعد اختيارك.' },
 grammarIds: ['g1', 'g2', 'g3', 'g4', 'g5', 'g6', 'g7', 'g8'],
 vocabIds: ['v1', 'v2', 'v3', 'v4', 'v5', 'v6', 'v7', 'v8'],
 bank: [
 { id: 'g1', kind: 'mc', ctx: 'One thing near you', q: '___ is the new computer.', o: ['This', 'These', 'Those', 'They'], a: 0,
 why: 'One thing, near you, so it is This: "This is the new computer."', ar: 'شيء واحد قريب، لذلك نستخدم This.' },
 { id: 'g2', kind: 'mc', ctx: 'Many things near you', q: '___ are new tables.', o: ['These', 'This', 'That', 'It'], a: 0,
 why: 'Many things, near you, so it is These: "These are new tables."', ar: 'أشياء كثيرة قريبة، لذلك نستخدم These.' },
 { id: 'g3', kind: 'mc', ctx: 'One thing far away', q: '___ is a new board.', o: ['That', 'These', 'Those', 'They'], a: 0,
 why: 'One thing, far away, so it is That: "That is a new board."', ar: 'شيء واحد بعيد، لذلك نستخدم That.' },
 { id: 'g4', kind: 'mc', ctx: 'Many things far away', q: '___ are new pegs.', o: ['Those', 'That', 'This', 'It'], a: 0,
 why: 'Many things, far away, so it is Those: "Those are new pegs."', ar: 'أشياء كثيرة بعيدة، لذلك نستخدم Those.' },
 { id: 'g5', kind: 'mc', ctx: 'One thing or many?', q: '___ are bags.', o: ['These', 'This', 'That', 'It'], a: 0,
 why: 'Bags is plural and the sentence uses are, so it is These.', ar: 'bags جمع والجملة بها are، لذلك نستخدم These.' },
 { id: 'g6', kind: 'mc', ctx: 'One thing or many?', q: '___ is a ruler.', o: ['This', 'These', 'Those', 'They'], a: 0,
 why: 'A ruler is one thing and the sentence uses is, so it is This.', ar: 'a ruler شيء واحد والجملة بها is، لذلك نستخدم This.' },
 { id: 'g7', kind: 'mc', ctx: 'One thing or many?', q: '___ are pencils.', o: ['Those', 'That', 'This', 'It'], a: 0,
 why: 'Pencils is plural and the sentence uses are, so it is Those.', ar: 'pencils جمع والجملة بها are، لذلك نستخدم Those.' },
 { id: 'g8', kind: 'mc', ctx: 'One thing or many?', q: '___ is a computer.', o: ['That', 'These', 'Those', 'They'], a: 0,
 why: 'A computer is one thing and the sentence uses is, so it is That.', ar: 'a computer شيء واحد والجملة بها is، لذلك نستخدم That.' },

 { id: 'v1', kind: 'mc', ctx: 'The room you learn in', q: 'Which word is the room where the class sits?', o: ['classroom', 'cupboard', 'pencil case', 'poster'], a: 0,
 why: 'The class sits in the classroom. A cupboard, a pencil case and a poster are things inside it.', ar: 'الفصل هو الغرفة التي تجلس فيها الحصة.' },
 { id: 'v2', kind: 'mc', ctx: 'You write on it', q: 'Which word is the thing the teacher writes on?', o: ['board', 'table', 'door', 'window'], a: 0,
 why: 'The teacher writes on the board.', ar: 'المعلمة تكتب على السبورة.' },
 { id: 'v3', kind: 'mc', ctx: 'Your pencils live here', q: 'Which word holds your pencils and pens?', o: ['pencil case', 'peg', 'drawer', 'chair'], a: 0,
 why: 'A pencil case holds pencils and pens.', ar: 'المقلمة تحفظ الأقلام.' },
 { id: 'v4', kind: 'mc', ctx: 'Your coat goes here', q: 'Which word is the thing you hang your coat on?', o: ['peg', 'poster', 'picture', 'CD player'], a: 0,
 why: 'A peg is for hanging things on. The story says "Those are your new pegs."', ar: 'العلاقة نعلّق عليها الأشياء.' },
 { id: 'v5', kind: 'mc', ctx: 'You sit on it', q: 'Which word do you sit on?', o: ['chair', 'table', 'board', 'window'], a: 0,
 why: 'You sit on a chair and put the reading on a table.', ar: 'نجلس على الكرسي ونضع النص على الطاولة.' },
 { id: 'v6', kind: 'mc', ctx: 'It has shelves and doors', q: 'Which word is the big thing that keeps books in the classroom?', o: ['cupboard', 'computer', 'door', 'picture'], a: 0,
 why: 'A cupboard keeps books and things. The song says "Drawers and a cupboard for you and for me."', ar: 'الخزانة تحفظ الكتب والأشياء.' },
 { id: 'v7', kind: 'mc', ctx: 'It plays a disc', q: 'Which word is the thing that plays music in the classroom?', o: ['CD player', 'board', 'peg', 'chair'], a: 0,
 why: 'A CD player plays music.', ar: 'مشغل الأقراص يشغّل الموسيقى.' },
 { id: 'v8', kind: 'mc', ctx: 'It is on the wall and it has pictures', q: 'Which word is a big picture you put on the wall?', o: ['poster', 'window', 'drawer', 'door'], a: 0,
 why: 'A poster goes on the wall. The song says "Posters and pictures".', ar: 'الملصق يُعلَّق على الحائط.' }
 ],
 pics: {
 g1: 'fu4s3-grammar-1.webp', g2: 'fu4s3-grammar-2.webp', g3: 'fu4s3-grammar-3.webp', g4: 'fu4s3-grammar-4.webp',
 v1: 'fu4s3-vocab-classroom.webp', v2: 'fu4s3-vocab-board.webp', v3: 'fu4s3-vocab-pencilcase.webp', v4: 'fu4s3-vocab-peg.webp',
 v5: 'fu4s3-vocab-table.webp', v6: 'fu4s3-vocab-cupboard.webp', v7: 'fu4s3-vocab-cdplayer.webp', v8: 'fu4s3-vocab-computer.webp'
 },
 picsAfter: { v1: 'fu4s3-vocab-classroom.webp' },
 cues: {
 g5: 'خلي بالك: bags جمع، لذلك are ومعها These.',
 g7: 'خلي بالك: pencils جمع، لذلك are ومعها Those.'
 }
};

/* ---------- LISTENING: the recording of the p.8 conversation ----------
 The recording is one continuous track with no clean pauses between lines, so the whole
 conversation plays from the real recording and a single line is spoken by the device voice.
 If fu4s3-dialogue.mp3 is not in the repository yet, everything falls back to the device voice. */
window.LISTEN = {
 "pic": "fu4s3-listen-classroom.webp",
 "title": {
  "en": "Listening: our new classroom",
  "ar": "الاستماع: فصلنا الجديد"
 },
 "sub": {
  "en": "The recording. ",
  "ar": "التسجيل نفسه، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "A teacher shows a new pupil round the classroom. Listen once without reading, then listen again.",
  "ar": "معلمة تُري تلميذاً جديداً الفصل. استمع مرة دون قراءة، ثم استمع مرة أخرى."
 },
 "src": {
  "en": "The lesson's own recording. Tap a line to hear that line on its own.",
  "ar": "تسجيل الدرس نفسه. المس أي سطر لتسمعه لوحده."
 },
 "pass": 0.6,
 "people": {
  "Teacher": {
   "en": "Teacher",
   "ar": "المعلمة"
  },
  "Children": {
   "en": "Children",
   "ar": "الأطفال"
  },
  "Rosie": {
   "en": "Rosie",
   "ar": "روزي"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "A teacher and a new pupil. Listen for the things in the classroom and for the word that says near or far.",
    "ar": "معلمة وتلميذ جديد. استمع لأشياء الفصل وللكلمة التي تقول قريب أو بعيد."
   },
   "phrase": "Those are your new pegs.",
   "line": "l3",
   "careful": {
    "label": {
     "en": "One line, slowly",
     "ar": "سطر واحد، ببطء"
    }
   },
   "natural": {
    "label": {
     "en": "The whole conversation",
     "ar": "المحادثة كلها"
    }
   },
   "where": {
    "en": "\"Those are your\" runs together as /ðəʊzə jə/, and the stress falls on \"pegs\".",
    "ar": "«Those are your» بتتقال /ðəʊzə jə/، والنبرة على pegs."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "fu4s3-dialogue.mp3",
  "note": {
   "en": "Play the conversation twice before the questions.",
   "ar": "شغّل المحادثة مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "who": "Teacher",
    "text": "Look at the classroom."
   },
   {
    "id": "l2",
    "who": "Teacher",
    "text": "These are your new tables and chairs."
   },
   {
    "id": "l3",
    "who": "Teacher",
    "text": "Those are your new pegs."
   },
   {
    "id": "l4",
    "who": "Children",
    "text": "Animal pegs!"
   },
   {
    "id": "l5",
    "who": "Teacher",
    "text": "That is our new whiteboard."
   },
   {
    "id": "l6",
    "who": "Teacher",
    "text": "And this is the new computer."
   },
   {
    "id": "l7",
    "who": "Children",
    "text": "Look! Wow."
   },
   {
    "id": "l8",
    "who": "Teacher",
    "text": "Do you like our new things?"
   },
   {
    "id": "l9",
    "who": "Children",
    "text": "Yes, we do."
   },
   {
    "id": "l10",
    "who": "Teacher",
    "text": "And is this a new teddy, Rosie?"
   },
   {
    "id": "l11",
    "who": "Rosie",
    "text": "No. This is my new pencil case."
   },
   {
    "id": "l12",
    "who": "Rosie",
    "text": "Look. New pencils and pens."
   }
  ]
 },
 "qs": [
  {
   "id": "l1q",
   "q": "What are the new tables and chairs?",
   "o": [
    "Yours, the new pupil's",
    "The teacher's",
    "Rosie's",
    "The school's old ones"
   ],
   "a": 0,
   "why": {
    "en": "The teacher says \"These are your new tables and chairs.\"",
    "ar": "المعلمة تقول \"These are your new tables and chairs.\""
   }
  },
  {
   "id": "l2q",
   "q": "What are the new pegs like?",
   "o": [
    "Animal pegs",
    "Star pegs",
    "Number pegs",
    "Plain white pegs"
   ],
   "a": 0,
   "why": {
    "en": "The children say \"Animal pegs!\"",
    "ar": "الأطفال يقولون \"Animal pegs!\""
   }
  },
  {
   "id": "l3q",
   "q": "What is new and white?",
   "o": [
    "The whiteboard",
    "The door",
    "The window",
    "The cupboard"
   ],
   "a": 0,
   "why": {
    "en": "The teacher says \"That is our new whiteboard.\"",
    "ar": "المعلمة تقول \"That is our new whiteboard.\""
   }
  },
  {
   "id": "l4q",
   "q": "What is in Rosie's new pencil case?",
   "o": [
    "Pencils and pens",
    "A teddy",
    "Some pegs",
    "A book"
   ],
   "a": 0,
   "why": {
    "en": "She says \"New pencils and pens.\"",
    "ar": "هي تقول \"New pencils and pens.\""
   }
  },
  {
   "id": "l5q",
   "q": "Do the children like the new things?",
   "o": [
    "Yes, they do",
    "No, they do not",
    "Only Rosie does",
    "The conversation does not say"
   ],
   "a": 0,
   "why": {
    "en": "They answer \"Yes, we do.\"",
    "ar": "هم يجيبون \"Yes, we do.\""
   }
  }
 ]
};;

/* ---------- READING: a passage in the shape, not a copy page ---------- */
window.READING = {
 pic: 'fu4s3-reading-school.webp',
 title: { en: 'Our classroom upstairs', ar: 'فصلنا في الطابق العلوي' },
 pass: 0.6,
 text: [
 'My name\'s Omar. I go to Star School.',
 'Our classroom is upstairs. It is very big and bright.',
 'I am in class 3B. There are eleven girls and thirteen boys in my class.',
 'Our teacher is Miss Hana.',
 'On the walls there are posters and pictures.',
 'There is a new computer and a new whiteboard.',
 'Those are my new pegs by the door.',
 'I like my new classroom.'
 ],
 note: { en: 'Six questions about the text. Every answer is in the text.', ar: 'ستة أسئلة عن النص. كل إجابة موجودة في النص.' },
 qs: [
 { id: 'r1', q: 'Where is Omar\'s classroom?', o: ['Upstairs', 'Downstairs', 'By the door', 'In the playground'], a: 0,
 why: { en: 'The text says "Our classroom is upstairs."', ar: 'النص يقول "Our classroom is upstairs."' } },
 { id: 'r2', q: 'What class is Omar in?', o: ['3B', '3C', 'Star School', 'Miss Hana'], a: 0,
 why: { en: 'The text says "I am in class 3B."', ar: 'النص يقول "I am in class 3B."' } },
 { id: 'r3', q: 'How many boys are there in his class?', o: ['Thirteen', 'Eleven', 'Twelve', 'Fourteen'], a: 0,
 why: { en: 'The text says "There are eleven girls and thirteen boys in my class."', ar: 'النص يقول "eleven girls and thirteen boys".' } },
 { id: 'r4', q: 'What is his teacher\'s name?', o: ['Miss Hana', 'Mrs Cooper', 'Miss Jones', 'Rosie'], a: 0,
 why: { en: 'The text says "Our teacher is Miss Hana."', ar: 'النص يقول "Our teacher is Miss Hana."' } },
 { id: 'r5', q: 'What is on the walls?', o: ['Posters and pictures', 'Tables and chairs', 'Pegs and a door', 'A computer'], a: 0,
 why: { en: 'The text says "On the walls there are posters and pictures."', ar: 'النص يقول "On the walls there are posters and pictures."' } },
 { id: 'r6', q: 'What is new in the classroom?', o: ['A computer and a whiteboard', 'A door and a window', 'A cupboard', 'The tables'], a: 0,
 why: { en: 'The text says "There is a new computer and a new whiteboard."', ar: 'النص يقول "a new computer and a new whiteboard".' } }
 ],
 personal: { en: 'Now say three things about your own classroom.', ar: 'الآن قُل ثلاثة أشياء عن فصلك أنت.' }
};

/* ---------- WRITING: five sentences ---------- */
window.WRITING = {
 pic: 'fu4s3-writing-classroom.webp',
 sentences: 5,
 minWords: 25,
 needPhrases: 2,
 prompt: { en: 'Write five sentences about your classroom: one thing near you, one thing far away, and your teacher.', ar: 'اكتب خمس جمل عن فصلك: شيء قريب منك، وشيء بعيد، ومعلمتك.' },
 help: [
 { en: 'Start with This is for something near you.', ar: 'ابدأ بـ This is لشيء قريب منك.' },
 { en: 'Use These are for many things near you.', ar: 'استخدم These are لأشياء كثيرة قريبة.' },
 { en: 'Use That is or Those are for things far away.', ar: 'استخدم That is أو Those are للأشياء البعيدة.' },
 { en: 'A sentence starts with a capital letter. So does a name.', ar: 'الجملة تبدأ بحرف كبير، وكذلك الاسم.' }
 ],
 starters: [
 'This is my classroom…',
 'These are the tables…',
 'That is the board…',
 'Those are the windows…',
 'Our teacher is …'
 ],
 phrases: ['This is', 'These are', 'That is', 'Those are'],
 model: 'This is my classroom. It is big and bright. These are our new tables and chairs. That is the board. Those are the pegs by the door. Our teacher is Miss Hana.'
};

/* ---------- SPEAKING: count and point, from ---------- */
window.SPEAKING = {
 pic: 'fu4s3-speak-classroom.webp',
 minSeconds: 12,
 fastSeconds: 5,
 qs: [
 { id: 's1', q: 'In your classroom now, how many girls are there? Answer with there are.', use: ['There are …', 'girls'], model: 'There are four girls in my class.' },
 { id: 's2', q: 'How many boys are there?', use: ['There are …', 'boys'], model: 'There are three boys.' },
 { id: 's3', q: 'How many windows and how many doors are there?', use: ['There are … windows', 'There is … door'], model: 'There are two windows and there is one door.' },
 { id: 's4', q: 'What colour is his hair?', use: ['His hair is …'], model: 'His hair is brown.' },
 { id: 's5', q: 'Say two sentences about things near you, then two about things far away.', use: ['This is …', 'These are …', 'That is …', 'Those are …'], model: 'This is my pencil case. These are my pencils. That is the board. Those are the pegs.' },
 { id: 's6', q: 'Ask your teacher two questions about the classroom.', use: ['How many … are there?', 'What colour is …?'], model: 'How many windows are there? What colour is the door?' }
 ],
 tips: [
 { en: 'Say the whole sentence, not just the word.', ar: 'قُل الجملة كاملة، لا الكلمة وحدها.' },
 { en: 'When you count more than one thing, use There are.', ar: 'عندما تعدّ أكثر من شيء، استخدم There are.' }
 ]
};

/* ---------- SHADOWING: the song, line by line ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'fu4s3-song.mp3',
 src: { en: 'The lines \'s song. The recording of the whole song plays in the listening part; here each line is spoken by the device voice so you can copy it slowly.', ar: 'سطور أغنية النص. تسجيل الأغنية كاملة يُشغَّل في جزء الاستماع؛ وهنا يُقرأ كل سطر بصوت الجهاز لتقلّده ببطء.' },
 lines: [
 { id: 'l1', who: 'Song', text: 'What\'s in the classroom? What\'s in the classroom?' },
 { id: 'l2', who: 'Song', text: 'Let\'s have a look!' },
 { id: 'l3', who: 'Song', text: 'Posters and pictures, and work in a book.' },
 { id: 'l4', who: 'Song', text: 'What\'s in the classroom? What can you see?' },
 { id: 'l5', who: 'Song', text: 'Drawers and a cupboard for you and for me.' },
 { id: 'l6', who: 'Song', text: 'What\'s in the classroom? What\'s over there?' },
 { id: 'l7', who: 'Song', text: 'A door and a window, a table and chair.' },
 { id: 'l8', who: 'Song', text: 'What\'s in the classroom? What can you see?' },
 { id: 'l9', who: 'Song', text: 'A board and pegs for you and for me.' }
 ]
};

/* ---------- PREPARATION ---------- */
window.PREP = {
 "next": "exam",
 "vocab": [
  {
   "en": "classroom",
   "ar": "الفصل",
   "pct": 100,
   "ex": "This is our new classroom.",
   "src": "session"
  },
  {
   "en": "board",
   "ar": "السبورة",
   "pct": 95,
   "ex": "That is our new board.",
   "src": "session"
  },
  {
   "en": "peg",
   "ar": "العلاقة (نعلّق عليها الشنطة)",
   "pct": 90,
   "ex": "Those are your new pegs.",
   "src": "session"
  },
  {
   "en": "cupboard",
   "ar": "الدولاب",
   "pct": 85,
   "ex": "Drawers and a cupboard for you and for me.",
   "src": "session"
  },
  {
   "en": "pencil case",
   "ar": "المقلمة",
   "pct": 75,
   "ex": "This is my new pencil case.",
   "src": "session"
  },
  {
   "en": "upstairs",
   "ar": "الدور العلوي",
   "pct": 70,
   "ex": "My classroom is upstairs.",
   "src": "session"
  }
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "Which word is the room where the class sits?",
   "o": ["classroom", "cupboard", "peg", "board"],
   "a": 0,
   "why": {
    "en": "The class sits in the classroom. The other three are things inside it.",
    "ar": "الحصة بتقعد في الفصل. التلاتة التانيين حاجات جوّه الفصل."
   }
  },
  {
   "id": "q2",
   "q": "Which word is the thing you hang your coat on?",
   "o": ["peg", "board", "door", "window"],
   "a": 0,
   "why": {
    "en": "A peg is for hanging things on. The story says \"Those are your new pegs.\"",
    "ar": "العلاقة بنعلّق عليها الحاجات. القصة بتقول \"Those are your new pegs.\""
   }
  },
  {
   "id": "q3",
   "q": "Your classroom is on the floor above. Which word says that?",
   "o": ["upstairs", "downstairs", "cupboard", "classroom"],
   "a": 0,
   "why": {
    "en": "Upstairs means on the floor above.",
    "ar": "upstairs معناها في الدور اللي فوق."
   }
  },
  {
   "id": "q4",
   "q": "Which word is the big thing that keeps books in the classroom?",
   "o": ["cupboard", "pencil case", "poster", "chair"],
   "a": 0,
   "why": {
    "en": "A cupboard keeps books and things. The song says \"Drawers and a cupboard for you and for me.\"",
    "ar": "الدولاب بيحفظ الكتب والحاجات. الأغنية بتقول \"Drawers and a cupboard for you and for me.\""
   }
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "A new conversation with the words you learned",
  "ar": "محادثة جديدة بكلمات الجلسة"
 },
 "marks": [
  "classroom",
  "board",
  "peg",
  "cupboard",
  "pencil case",
  "upstairs"
 ],
 "readQ": {
  "id": "read1",
  "q": "How many people speak in this conversation?",
  "o": ["2", "3", "4", "5"],
  "a": 0,
  "why": {
   "en": "2 people speak: Teacher and Nour.",
   "ar": "2 أشخاص بيتكلموا: Teacher و Nour."
  }
 },
 "dialogue": [
  {
   "who": "Teacher",
   "text": "Look at our new classroom.",
   "ar": "انظروا إلى فصلنا الجديد.",
   "audio": "prep-fu4s3-s01.mp3"
  },
  {
   "who": "Nour",
   "text": "I like the big board.",
   "ar": "أنا أحب السبورة الكبيرة.",
   "audio": "prep-fu4s3-s02.mp3"
  },
  {
   "who": "Teacher",
   "text": "Your peg is near the door.",
   "ar": "علاقتك قريبة من الباب.",
   "audio": "prep-fu4s3-s03.mp3"
  },
  {
   "who": "Nour",
   "text": "My pencil case is in my bag.",
   "ar": "مقلمتي في شنطتي.",
   "audio": "prep-fu4s3-s04.mp3"
  }
 ],
 "title": {
  "en": "Before the exam",
  "ar": "قبل الامتحان"
 },
 "task": {
  "en": "Say each new word out loud, then write one sentence with it and bring it to the class.",
  "ar": "قول كل كلمة جديدة بصوت عالي، واكتب جملة واحدة بكل كلمة وهاتها معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true
};

/* ---------- THE STORY: the part ----------
 Part 3 of the Mansour story belongs to session 3. Its five questions are written from the
 part's own burned-in captions, one complete caption line behind every key. The other parts
 are not in this file: a session carries only its own part. */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 { id: 'p3', session: 3, file: 'story-p3.mp4', poster: 'story-p3.webp',
 line: { en: 'Poor donkey', ar: 'مسكين يا حمار' },
 qs: [
 { id: 'p3q1', q: 'What does the uncle\'s house look like?', o: ['Old and broken', 'New and big', 'Small and new', 'White and clean'], a: 0,
 why: { en: 'The story says "Everything is old." and "Everything is broken."', ar: 'القصة تقول "Everything is old." و"Everything is broken."' } },
 { id: 'p3q2', q: 'What colour is the uncle\'s donkey?', o: ['White', 'Brown', 'Grey', 'Black'], a: 0,
 why: { en: 'The story says "Mansour sees his uncle\'s white donkey."', ar: 'القصة تقول "Mansour sees his uncle\'s white donkey."' } },
 { id: 'p3q3', q: 'Who does Mansour give some coins to?', o: ['A farmer', 'His uncle', 'Marissa', 'A man in the town'], a: 0,
 why: { en: 'The story says "Mansour gives some coins to a farmer."', ar: 'القصة تقول "Mansour gives some coins to a farmer."' } },
 { id: 'p3q4', q: 'What does Mansour ask for the donkey?', o: ['Some hay', 'Some water', 'Some money', 'A blanket'], a: 0,
 why: { en: 'He says "Can I have some hay for this donkey, please."', ar: 'يقول "Can I have some hay for this donkey, please."' } },
 { id: 'p3q5', q: 'What does the donkey do after it eats?', o: ['It scratches the ground with one foot', 'It runs away', 'It goes to sleep', 'It eats more hay'], a: 0,
 why: { en: 'The story says "Then it scratches the ground with one foot."', ar: 'القصة تقول "Then it scratches the ground with one foot."' } }
 ] }
 ]
};
