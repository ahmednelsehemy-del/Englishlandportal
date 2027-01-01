/* FU4, Session 7: the content module for one session, in the same shape as fu4s1.js to fu4s6.js.

 Source of every line below:
 session = FU4/Session7.pptx, 28 slides: the phonics lesson, the toys page and Fluency Time 1
 audio = the recordings embedded in that deck (phonics, chant, listen, the two readings, the two fluency tracks)
 deck = the lecture is the deck itself, one card per slide, produced by deckbuild.py from the same file
 reading = the book's own toys page, shown as the picture the deck carries, with the questions built from the
           recording's own words for that page. Nothing is described and no passage of our own is written.
 shadowing = the phonics chant, read off the deck's own recording
 prep = FU4 has no session after 7, so the preparation part reviews Unit 3 instead of previewing a next session

 STATUS: built, not published, not yet walked.
 The story is the slot and nothing else: Ahmed is writing the stories and will send them. */

window.SESSION_KEY = 'fu4s7';
window.SESSION_LEVEL = 4;
window.SESSION_N = 7;
window.COURSE = 'FU4';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep', 'story'];

window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- THE LECTURE: one card per slide, filled from the deck by mkstudy2.py ---------- */
window.STUDY = [
 {
  "id": "how",
  "type": "how",
  "src": "deck 28 slides, Unit 3 Lessons 4 to 6 and Fluency Time 1, book pp.23-27",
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
     "en": "Family and Friends 2, Unit 3, Lessons 4 to 6 and Fluency Time 1, pp.23-27, 26 exercises",
     "ar": "Family and Friends 2، وحدة ٣، الدروس ٤-٦ وFluency Time 1، ص٢٣-٢٧، ٢٦ تمرين"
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
  "id": "w1",
  "type": "phrases",
  "src": "deck p.23 L4 ex1, audio 31",
  "title": {
   "en": "Listen, point and repeat: the middle sound",
   "ar": "اسمع وأشر وكرر: الصوت اللي في النص"
  },
  "lead": {
   "en": "Ten words. The middle sound is a, e, i, o or u. Play the recording and point.",
   "ar": "عشر كلمات. الصوت اللي في النص a أو e أو i أو o أو u. شغّل التسجيل وأشر."
  },
  "items": [
   {
    "en": "cat",
    "ar": "قطة"
   },
   {
    "en": "peg",
    "ar": "مشبك"
   },
   {
    "en": "bin",
    "ar": "سلة"
   },
   {
    "en": "mop",
    "ar": "ممسحة"
   },
   {
    "en": "bus",
    "ar": "أتوبيس"
   },
   {
    "en": "van",
    "ar": "فان"
   },
   {
    "en": "bed",
    "ar": "سرير"
   },
   {
    "en": "fig",
    "ar": "تين"
   },
   {
    "en": "dog",
    "ar": "كلب"
   },
   {
    "en": "jug",
    "ar": "كوز"
   }
  ],
  "pic": "fu4s7-img2.webp",
  "audio": "fu4s7-aud1.mp3"
 },
 {
  "id": "ch",
  "type": "pics",
  "src": "deck p.23 L4 ex2, audio 32",
  "title": {
   "en": "Listen and chant",
   "ar": "اسمع وردّد"
  },
  "lead": {
   "en": "The chant. Say it with the recording, then say it on your own with the beat.",
   "ar": "الترديد. قوله مع التسجيل، وبعدين قوله لوحدك بالإيقاع."
  },
  "figs": [
   {
    "img": "fu4s7-img3.webp",
    "cap": "A cat, cat, cat is in a van, van, van. A peg, peg, peg is by my bed, bed, bed. A fig, fig, fig is in the bin, bin, bin. A dog, dog, dog has got a mop, mop, mop. A mum, mum, mum is on the bus, bus, bus."
   }
  ],
  "audio": "fu4s7-aud2.mp3"
 },
 {
  "id": "mid",
  "type": "game",
  "src": "deck p.23 L4 ex3",
  "title": {
   "en": "Circle the middle sounds",
   "ar": "دوّر على الأصوات اللي في النص"
  },
  "lead": {
   "en": "Read the chant again. Every word has one middle sound: a, e, i, o or u.",
   "ar": "اقرا الترديد تاني. كل كلمة فيها صوت واحد في النص: a أو e أو i أو o أو u."
  },
  "rules": {
   "en": "Choose the middle sound.",
   "ar": "اختار الصوت اللي في النص."
  },
  "qs": [
   {
    "q": "cat",
    "o": [
     "a",
     "e",
     "i",
     "u"
    ],
    "a": 0,
    "why": {
     "en": "c-a-t: the middle sound is a.",
     "ar": "c-a-t: الصوت في النص a."
    }
   },
   {
    "q": "peg",
    "o": [
     "e",
     "a",
     "o",
     "i"
    ],
    "a": 0,
    "why": {
     "en": "p-e-g: the middle sound is e.",
     "ar": "p-e-g: الصوت e."
    }
   },
   {
    "q": "bin",
    "o": [
     "i",
     "e",
     "u",
     "o"
    ],
    "a": 0,
    "why": {
     "en": "b-i-n: the middle sound is i.",
     "ar": "b-i-n: الصوت i."
    }
   },
   {
    "q": "mop",
    "o": [
     "o",
     "u",
     "a",
     "e"
    ],
    "a": 0,
    "why": {
     "en": "m-o-p: the middle sound is o.",
     "ar": "m-o-p: الصوت o."
    }
   },
   {
    "q": "bus",
    "o": [
     "u",
     "o",
     "i",
     "a"
    ],
    "a": 0,
    "why": {
     "en": "b-u-s: the middle sound is u.",
     "ar": "b-u-s: الصوت u."
    }
   },
   {
    "q": "jug",
    "o": [
     "u",
     "a",
     "e",
     "o"
    ],
    "a": 0,
    "why": {
     "en": "j-u-g: the middle sound is u.",
     "ar": "j-u-g: الصوت u."
    }
   }
  ]
 },
 {
  "id": "circ",
  "type": "game",
  "src": "deck p.23 L4 ex4, audio 33",
  "title": {
   "en": "Listen and circle the middle sound",
   "ar": "اسمع ودوّر على الصوت اللي في النص"
  },
  "lead": {
   "en": "Six pictures. Listen and choose the middle sound you hear.",
   "ar": "ست صور. اسمع واختار الصوت اللي تسمعه في النص."
  },
  "rules": {
   "en": "Choose the middle sound.",
   "ar": "اختار الصوت اللي في النص."
  },
  "qs": [
   {
    "q": "Picture 1: bed",
    "o": [
     "e",
     "a",
     "i",
     "o"
    ],
    "a": 0,
    "why": {
     "en": "b-e-d: e, the example in the book.",
     "ar": "b-e-d: حرف e، وهو المثال في الكتاب."
    }
   },
   {
    "q": "Picture 2: dog",
    "o": [
     "o",
     "u",
     "e",
     "i"
    ],
    "a": 0,
    "why": {
     "en": "d-o-g: o.",
     "ar": "d-o-g: حرف o."
    }
   },
   {
    "q": "Picture 3: van",
    "o": [
     "a",
     "i",
     "u",
     "e"
    ],
    "a": 0,
    "why": {
     "en": "v-a-n: a.",
     "ar": "v-a-n: حرف a."
    }
   },
   {
    "q": "Picture 4: bus",
    "o": [
     "u",
     "e",
     "i",
     "o"
    ],
    "a": 0,
    "why": {
     "en": "b-u-s: u.",
     "ar": "b-u-s: حرف u."
    }
   },
   {
    "q": "Picture 5: fig",
    "o": [
     "i",
     "o",
     "u",
     "a"
    ],
    "a": 0,
    "why": {
     "en": "f-i-g: i.",
     "ar": "f-i-g: حرف i."
    }
   },
   {
    "q": "Picture 6: peg",
    "o": [
     "e",
     "i",
     "a",
     "o"
    ],
    "a": 0,
    "why": {
     "en": "p-e-g: e.",
     "ar": "p-e-g: حرف e."
    }
   }
  ],
  "audio": "fu4s7-aud3.mp3"
 },
 {
  "id": "rpSilly",
  "type": "roleplay",
  "src": "deck p.23 Role-Play: Silly Chant Questions",
  "title": {
   "en": "Role-play: silly chant questions",
   "ar": "لعب دور: أسئلة الترديد المضحكة"
  },
  "lead": {
   "en": "A asks where something is; B answers with the chant line.",
   "ar": "A يسأل عن حاجة فين؛ B يجاوب بسطر الترديد."
  },
  "rules": {
   "en": "Say the middle sound clearly, then swap roles and make new silly lines.",
   "ar": "قول الصوت اللي في النص بوضوح، وبعدين اتبدلوا واعملوا سطور مضحكة جديدة."
  },
  "roles": [
   {
    "role": "A",
    "brief": "You ask where something is.",
    "tasks": [
     "Ask Where's the cat?",
     "Ask Where's the fig?",
     "Ask Where's Mum?"
    ],
    "phrases": [
     "Where's the cat?",
     "Where's the fig?",
     "Where's Mum?"
    ]
   },
   {
    "role": "B",
    "brief": "You answer with the chant line.",
    "tasks": [
     "Say A cat, cat, cat is in a van, van, van!",
     "Say A fig, fig, fig is in the bin, bin, bin!",
     "Say A mum, mum, mum is on the bus, bus, bus!"
    ],
    "phrases": [
     "A cat, cat, cat is in a van, van, van!",
     "A fig, fig, fig is in the bin, bin, bin!",
     "A mum, mum, mum is on the bus, bus, bus!"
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
  "id": "vj",
  "type": "game",
  "src": "deck p.23 Game: Vowel Jump",
  "title": {
   "en": "Game: vowel jump",
   "ar": "لعبة: اقفز على الحرف"
  },
  "lead": {
   "en": "Five letters on the floor: a, e, i, o, u. The teacher says a word and you jump on its middle sound.",
   "ar": "خمس حروف على الأرض: a, e, i, o, u. المدرس يقول كلمة وانت تقفز على الصوت اللي في نصها."
  },
  "rules": {
   "en": "Choose the letter you jump on.",
   "ar": "اختار الحرف اللي تقفز عليه."
  },
  "qs": [
   {
    "q": "The teacher says: dog!",
    "o": [
     "o",
     "a",
     "i",
     "u"
    ],
    "a": 0,
    "why": {
     "en": "d-o-g: jump on o.",
     "ar": "d-o-g: اقفز على o."
    }
   },
   {
    "q": "The teacher says: jug!",
    "o": [
     "u",
     "o",
     "e",
     "a"
    ],
    "a": 0,
    "why": {
     "en": "j-u-g: jump on u, the example in the deck.",
     "ar": "j-u-g: اقفز على u، وهو مثال الديك."
    }
   },
   {
    "q": "The teacher says: peg!",
    "o": [
     "e",
     "a",
     "i",
     "o"
    ],
    "a": 0,
    "why": {
     "en": "p-e-g: jump on e.",
     "ar": "p-e-g: اقفز على e."
    }
   },
   {
    "q": "The teacher says: van!",
    "o": [
     "a",
     "e",
     "u",
     "i"
    ],
    "a": 0,
    "why": {
     "en": "v-a-n: jump on a.",
     "ar": "v-a-n: اقفز على a."
    }
   }
  ]
 },
 {
  "id": "toys",
  "type": "game",
  "src": "deck p.24 L5 ex1",
  "title": {
   "en": "The outdoor toys page",
   "ar": "صفحة ألعاب الخروج"
  },
  "lead": {
   "en": "Read the Outdoor Toys web page. Four toys, and what each one has got.",
   "ar": "اقرا صفحة Outdoor Toys. أربع ألعاب، وكل واحدة عندها إيه."
  },
  "rules": {
   "en": "Choose the toy the words describe.",
   "ar": "اختار اللعبة اللي الكلام بيوصفها."
  },
  "qs": [
   {
    "q": "It has got big wheels. You can ride it on grass or sand.",
    "o": [
     "the bike",
     "the scooter",
     "the skates",
     "the swing"
    ],
    "a": 0,
    "why": {
     "en": "The bike: big wheels, grass or sand, the beach or park.",
     "ar": "العجلة: عجل كبير، نجيل أو رمل، البحر أو الحديقة."
    },
    "img": "fu4s7-img8.webp"
   },
   {
    "q": "It has got two small wheels and it is fast.",
    "o": [
     "the scooter",
     "the bike",
     "the skates",
     "the swing"
    ],
    "a": 0,
    "why": {
     "en": "The scooter: fast, two small wheels, pink, green or blue.",
     "ar": "السكوتر: سريع، عجلتين صغيرين، وردي أو أخضر أو أزرق."
    }
   },
   {
    "q": "It has got four wheels on each skate, so it is safe for new skaters.",
    "o": [
     "the skates",
     "the bike",
     "the scooter",
     "the swing"
    ],
    "a": 0,
    "why": {
     "en": "The skates: four wheels on each skate.",
     "ar": "السكاتس: أربع عجل في كل حزاء."
    }
   },
   {
    "q": "Two children can play together on it.",
    "o": [
     "the swing",
     "the bike",
     "the scooter",
     "the skates"
    ],
    "a": 0,
    "why": {
     "en": "The swing: two seats, blue and yellow.",
     "ar": "السوينج: مقعدين، أزرق وأصفر."
    }
   },
   {
    "q": "You can ride it on the beach.",
    "o": [
     "the bike",
     "the scooter",
     "the skates",
     "the swing"
    ],
    "a": 0,
    "why": {
     "en": "The bike: grass or sand, the beach or park.",
     "ar": "العجلة: نجيل أو رمل، البحر أو الحديقة."
    }
   },
   {
    "q": "It is available in pink, green or blue.",
    "o": [
     "the scooter",
     "the bike",
     "the skates",
     "the swing"
    ],
    "a": 0,
    "why": {
     "en": "The scooter comes in those three colours.",
     "ar": "السكوتر بييجي بالتلات ألوان دي."
    }
   }
  ]
 },
 {
  "id": "l5read",
  "type": "pics",
  "src": "deck p.24 L5 ex2, audio 34",
  "title": {
   "en": "Listen and read: Outdoor Toys",
   "ar": "اسمع واقرا: ألعاب الخروج"
  },
  "lead": {
   "en": "Listen to the web page and read it with the recording.",
   "ar": "اسمع صفحة الألعاب واقراها مع التسجيل."
  },
  "figs": [
   {
    "img": "fu4s7-img9.webp",
    "cap": "This is a perfect bike for children aged 7 to 10. It has got big wheels. You can ride it on grass or sand, so take it to the beach or park. Scooters are really good fun. This scooter is fast and easy to ride. It has two small wheels. It is available in pink, green or blue. Are you or your friend learning to skate? These skates have four wheels on each skate, so they are easy and safe for new skaters. They look fantastic, too! This swing is perfect for fun in your garden. Two children can play together as there are two swings. The seats are blue and yellow."
   }
  ],
  "audio": "fu4s7-aud4.mp3"
 },
 {
  "id": "tick",
  "type": "game",
  "src": "deck p.24 L5 ex3",
  "title": {
   "en": "Read again and tick",
   "ar": "اقرا تاني وعلّم"
  },
  "lead": {
   "en": "Six sentences. Tick the toy each one is about.",
   "ar": "ست جمل. علّم على اللعبة اللي الجملة عنها."
  },
  "rules": {
   "en": "Choose the toy for each sentence.",
   "ar": "اختار اللعبة لكل جملة."
  },
  "qs": [
   {
    "q": "It's got four wheels.",
    "o": [
     "the skates",
     "the bike",
     "the scooter",
     "the swing"
    ],
    "a": 0,
    "why": {
     "en": "The skates have four wheels on each skate.",
     "ar": "السكاتس فيها أربع عجل في كل حزاء."
    },
    "img": "fu4s7-img10.webp"
   },
   {
    "q": "It's got small wheels.",
    "o": [
     "the scooter",
     "the bike",
     "the skates",
     "the swing"
    ],
    "a": 0,
    "why": {
     "en": "The scooter has two small wheels.",
     "ar": "السكوتر عجلتين صغيرين."
    }
   },
   {
    "q": "There are two seats.",
    "o": [
     "the swing",
     "the bike",
     "the scooter",
     "the skates"
    ],
    "a": 0,
    "why": {
     "en": "The swing has two seats, blue and yellow.",
     "ar": "السوينج فيه مقعدين."
    }
   },
   {
    "q": "It's got big wheels.",
    "o": [
     "the bike",
     "the scooter",
     "the skates",
     "the swing"
    ],
    "a": 0,
    "why": {
     "en": "The bike has got big wheels.",
     "ar": "العجلة عجلها كبير."
    }
   },
   {
    "q": "It's for two children.",
    "o": [
     "the swing",
     "the bike",
     "the skates",
     "the scooter"
    ],
    "a": 0,
    "why": {
     "en": "Two children can play on the swing together.",
     "ar": "اتنين أطفال يقدروا يلعبوا على السوينج مع بعض."
    }
   },
   {
    "q": "You can ride it on the beach.",
    "o": [
     "the bike",
     "the swing",
     "the skates",
     "the scooter"
    ],
    "a": 0,
    "why": {
     "en": "The bike: grass or sand, the beach or park.",
     "ar": "العجلة: نجيل أو رمل، البحر أو الحديقة."
    }
   }
  ]
 },
 {
  "id": "rpShop",
  "type": "roleplay",
  "src": "deck p.24 Role-Play: At the Toy Shop",
  "title": {
   "en": "Role-play: at the toy shop",
   "ar": "لعب دور: في محل الألعاب"
  },
  "lead": {
   "en": "A is the shop assistant; B is the customer. Use the Outdoor Toys page.",
   "ar": "A بياع؛ B زبون. استخدم صفحة ألعاب الخروج."
  },
  "rules": {
   "en": "B asks about the outdoor toys; A answers from the page, then swap and choose a different toy.",
   "ar": "B يسأل عن ألعاب الخروج؛ A يجاوب من الصفحة، وبعدين اتبدلوا واختاروا لعبة تانية."
  },
  "roles": [
   {
    "role": "Customer",
    "brief": "You want an outdoor toy.",
    "tasks": [
     "Say I want an outdoor toy for my son.",
     "Ask Can he ride it on the beach?",
     "Ask How many wheels has it got?"
    ],
    "phrases": [
     "I want an outdoor toy for my son.",
     "Can he ride it on the beach?",
     "How many wheels has it got?"
    ]
   },
   {
    "role": "Assistant",
    "brief": "You help with the page.",
    "tasks": [
     "Say This bike is perfect. It's got big wheels.",
     "Say Yes. You can ride it on grass or sand.",
     "Say These skates have four wheels on each skate."
    ],
    "phrases": [
     "This bike is perfect. It's got big wheels.",
     "Yes. You can ride it on grass or sand.",
     "These skates have four wheels on each skate."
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
  "id": "whichtoy",
  "type": "game",
  "src": "deck p.24 Game: Which Toy Am I?",
  "title": {
   "en": "Game: which toy am I?",
   "ar": "لعبة: أنا أنهي لعبة؟"
  },
  "lead": {
   "en": "The leader picks a toy and gives clues. Guess as early as you can: one clue is three points.",
   "ar": "القائد يختار لعبة ويدي تلميحات. خمّن بدري: تلميح واحد بتلات نقط."
  },
  "rules": {
   "en": "Choose the toy from the clue.",
   "ar": "اختار اللعبة من التلميح."
  },
  "qs": [
   {
    "q": "It's for two children.",
    "o": [
     "the swing",
     "the bike",
     "the scooter",
     "the skates"
    ],
    "a": 0,
    "why": {
     "en": "Two children play together on the swing.",
     "ar": "اتنين أطفال بيلعبوا على السوينج."
    }
   },
   {
    "q": "It's got four wheels.",
    "o": [
     "the skates",
     "the scooter",
     "the bike",
     "the swing"
    ],
    "a": 0,
    "why": {
     "en": "Four wheels: the skates.",
     "ar": "أربع عجل: السكاتس."
    }
   },
   {
    "q": "It's fast and it has got two small wheels.",
    "o": [
     "the scooter",
     "the bike",
     "the skates",
     "the swing"
    ],
    "a": 0,
    "why": {
     "en": "Fast with small wheels: the scooter.",
     "ar": "سريع بعجل صغير: السكوتر."
    }
   },
   {
    "q": "You can ride it on grass or sand.",
    "o": [
     "the bike",
     "the scooter",
     "the skates",
     "the swing"
    ],
    "a": 0,
    "why": {
     "en": "The bike goes on grass or sand.",
     "ar": "العجلة بتمشي على النجيل أو الرمل."
    }
   }
  ]
 },
 {
  "id": "numb",
  "type": "game",
  "src": "deck p.25 L6 ex1, audio 35",
  "title": {
   "en": "Listen and number",
   "ar": "اسمع ورقّم"
  },
  "lead": {
   "en": "Four pictures: skates, skateboard, tricycle, bike. The skateboard is number 1 in the book. Listen and choose the number.",
   "ar": "أربع صور: سكاتس، سكاتبورد، عجلة تلاتة، عجلة. السكاتبورد رقم ١ في الكتاب. اسمع واختار الرقم."
  },
  "rules": {
   "en": "Choose the picture's number.",
   "ar": "اختار رقم الصورة."
  },
  "qs": [
   {
    "q": "the skateboard",
    "o": [
     "1",
     "2",
     "3",
     "4"
    ],
    "a": 0,
    "why": {
     "en": "The book prints 1 under the skateboard.",
     "ar": "الكتاب كاتب ١ تحت السكاتبورد."
    },
    "img": "fu4s7-img13.webp"
   },
   {
    "q": "the skates",
    "o": [
     "2",
     "1",
     "3",
     "4"
    ],
    "a": 0,
    "why": {
     "en": "The skates come second in the recording.",
     "ar": "السكاتس التانية في التسجيل."
    }
   },
   {
    "q": "the tricycle",
    "o": [
     "3",
     "1",
     "2",
     "4"
    ],
    "a": 0,
    "why": {
     "en": "The tricycle comes third.",
     "ar": "العجلة التلاتة التالتة."
    }
   },
   {
    "q": "the bike",
    "o": [
     "4",
     "1",
     "2",
     "3"
    ],
    "a": 0,
    "why": {
     "en": "The bike comes fourth.",
     "ar": "العجلة الرابعة."
    }
   }
  ],
  "audio": "fu4s7-aud5.mp3"
 },
 {
  "id": "pos",
  "type": "game",
  "src": "deck p.25 L6 ex2",
  "title": {
   "en": "Point, ask and answer: where is it?",
   "ar": "أشر واسأل: هي فين؟"
  },
  "lead": {
   "en": "Look at the balcony picture. Use in front of, behind, next to and between.",
   "ar": "بص على صورة البلكونة. استخدم in front of وbehind وnext to وbetween."
  },
  "rules": {
   "en": "Choose the right words for the picture.",
   "ar": "اختار الكلمات الصح للصورة."
  },
  "qs": [
   {
    "q": "Where's the skateboard?",
    "o": [
     "It's in front of the table.",
     "It's behind the table.",
     "It's next to the table.",
     "It's between the chairs."
    ],
    "a": 0,
    "why": {
     "en": "The skateboard lies in front of the table, as the deck's bubble says.",
     "ar": "السكاتبورد قدام الترابيزة، زي ما مكتوب في الديك."
    },
    "img": "fu4s7-img14.webp"
   },
   {
    "q": "Where are the skates?",
    "o": [
     "They're next to the ball.",
     "They're behind the bike.",
     "They're in front of the chairs.",
     "They're between the balls."
    ],
    "a": 0,
    "why": {
     "en": "The skates are beside the blue ball.",
     "ar": "السكاتس جنب الكورة الزرقا."
    }
   },
   {
    "q": "Where's the bike?",
    "o": [
     "It's behind the table.",
     "It's in front of the table.",
     "It's next to the ball.",
     "It's between the chairs."
    ],
    "a": 0,
    "why": {
     "en": "The bike stands behind the table.",
     "ar": "العجلة ورا الترابيزة."
    }
   },
   {
    "q": "Where's the green ball?",
    "o": [
     "It's next to the chair.",
     "It's on the table.",
     "It's behind the bike.",
     "It's between the skates."
    ],
    "a": 0,
    "why": {
     "en": "The green ball is beside the yellow chair.",
     "ar": "الكورة الخضرا جنب الكرسي الأصفر."
    }
   }
  ]
 },
 {
  "id": "aan",
  "type": "game",
  "src": "deck p.25 L6 ex3",
  "title": {
   "en": "Write a or an",
   "ar": "اكتب a أو an"
  },
  "lead": {
   "en": "Circle the vowel at the start of the word, then write a or an.",
   "ar": "دوّر على الحرف المتحرك في أول الكلمة، وبعدين اكتب a أو an."
  },
  "rules": {
   "en": "Choose a or an.",
   "ar": "اختار a أو an."
  },
  "qs": [
   {
    "q": "It is ___ orange bike.",
    "o": [
     "an",
     "a",
     "the",
     "some"
    ],
    "a": 0,
    "why": {
     "en": "Orange starts with o, a vowel: an orange bike.",
     "ar": "orange بتبدأ بـ o وهو حرف متحرك: an orange bike."
    },
    "img": "fu4s7-img15.webp"
   },
   {
    "q": "This is ___ skateboard.",
    "o": [
     "a",
     "an",
     "the",
     "any"
    ],
    "a": 0,
    "why": {
     "en": "Skateboard starts with s, a consonant: a skateboard.",
     "ar": "skateboard بتبدأ بـ s وهو ساكن: a skateboard."
    }
   },
   {
    "q": "She has got ___ umbrella.",
    "o": [
     "an",
     "a",
     "the",
     "some"
    ],
    "a": 0,
    "why": {
     "en": "Umbrella starts with u: an umbrella.",
     "ar": "umbrella بتبدأ بـ u: an umbrella."
    }
   },
   {
    "q": "I've got ___ banana.",
    "o": [
     "a",
     "an",
     "the",
     "any"
    ],
    "a": 0,
    "why": {
     "en": "Banana starts with b: a banana.",
     "ar": "banana بتبدأ بـ b: a banana."
    }
   }
  ]
 },
 {
  "id": "rpTidy",
  "type": "roleplay",
  "src": "deck p.25 Role-Play: Tidy Up Time",
  "title": {
   "en": "Role-play: tidy up time",
   "ar": "لعب دور: وقت الترتيب"
  },
  "lead": {
   "en": "Use the balcony picture. A looks for things; B helps.",
   "ar": "استخدم صورة البلكونة. A بيدور على حاجات؛ B بيساعد."
  },
  "rules": {
   "en": "B answers with in front of, behind, next to or between, then swap roles.",
   "ar": "B يجاوب بـ in front of أو behind أو next to أو between، وبعدين اتبدلوا."
  },
  "roles": [
   {
    "role": "A",
    "brief": "You are looking for things.",
    "tasks": [
     "Ask Where's the skateboard?",
     "Ask Where are the skates?",
     "Ask Where's the bike?"
    ],
    "phrases": [
     "Where's the skateboard?",
     "Where are the skates?",
     "Where's the bike?"
    ]
   },
   {
    "role": "B",
    "brief": "You help with the picture.",
    "tasks": [
     "Say It's in front of the table.",
     "Say They're next to the ball.",
     "Say It's behind the table."
    ],
    "phrases": [
     "It's in front of the table.",
     "They're next to the ball.",
     "It's behind the table."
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
  "id": "aorg",
  "type": "game",
  "src": "deck p.25 Game: a or an?",
  "title": {
   "en": "Game: a or an?",
   "ar": "لعبة: a ولا an؟"
  },
  "lead": {
   "en": "Hold up your a card or your an card, then say the whole phrase.",
   "ar": "ارفع كارت a أو كارت an، وبعدين قول الجملة كلها."
  },
  "rules": {
   "en": "Choose a or an for each phrase.",
   "ar": "اختار a أو an لكل جملة."
  },
  "qs": [
   {
    "q": "___ umbrella!",
    "o": [
     "an",
     "a",
     "the",
     "some"
    ],
    "a": 0,
    "why": {
     "en": "Umbrella starts with u: an umbrella.",
     "ar": "umbrella بـ u: an umbrella."
    }
   },
   {
    "q": "___ orange bike",
    "o": [
     "an",
     "a",
     "the",
     "any"
    ],
    "a": 0,
    "why": {
     "en": "Orange starts with o: an orange bike.",
     "ar": "orange بـ o: an orange bike."
    }
   },
   {
    "q": "___ blue doll",
    "o": [
     "a",
     "an",
     "the",
     "some"
    ],
    "a": 0,
    "why": {
     "en": "Blue starts with b: a blue doll.",
     "ar": "blue بـ b: a blue doll."
    }
   },
   {
    "q": "___ apple",
    "o": [
     "an",
     "a",
     "the",
     "any"
    ],
    "a": 0,
    "why": {
     "en": "Apple starts with a: an apple.",
     "ar": "apple بـ a: an apple."
    }
   }
  ]
 },
 {
  "id": "ee1",
  "type": "pics",
  "src": "deck p.26 FT1 ex1, audio 36",
  "title": {
   "en": "Listen, read and say: in English",
   "ar": "اسمع واقرا وقول: بالإنجليزي"
  },
  "lead": {
   "en": "James asks Kate about things in English and asks her to spell them. Say the lines with the recording.",
   "ar": "جيمس بيسأل كيت عن حاجات بالإنجليزي وبيطلب منها تتهجّاها. قول السطور مع التسجيل."
  },
  "figs": [
   {
    "img": "fu4s7-img19.webp",
    "cap": "James: What's this in English? Kate: It's a computer. James: Sorry? Speak more slowly, please. Kate: A c-o-m-p-u-t-e-r. James: Can you spell it, please? Kate: C-o-m-p-u-t-e-r. James: Thank you."
   }
  ],
  "audio": "fu4s7-aud6.mp3"
 },
 {
  "id": "ee2",
  "type": "game",
  "src": "deck p.26 FT1 ex2, audio 37",
  "title": {
   "en": "Listen and number",
   "ar": "اسمع ورقّم"
  },
  "lead": {
   "en": "Four classroom pictures. One is numbered for you. Listen and choose the number.",
   "ar": "أربع صور من الفصل. واحدة مرقمة. اسمع واختار الرقم."
  },
  "rules": {
   "en": "Choose the picture's number.",
   "ar": "اختار رقم الصورة."
  },
  "qs": [
   {
    "q": "Two pupils put books in a cupboard.",
    "o": [
     "1",
     "2",
     "3",
     "4"
    ],
    "a": 0,
    "why": {
     "en": "The book prints 1 under that picture.",
     "ar": "الكتاب كاتب ١ تحت الصورة دي."
    },
    "img": "fu4s7-img20.webp"
   },
   {
    "q": "A teacher gives out books at a table.",
    "o": [
     "2",
     "1",
     "3",
     "4"
    ],
    "a": 0,
    "why": {
     "en": "That picture comes second in the recording.",
     "ar": "الصورة دي التانية في التسجيل."
    }
   },
   {
    "q": "A teacher and two pupils at a table with books.",
    "o": [
     "3",
     "1",
     "2",
     "4"
    ],
    "a": 0,
    "why": {
     "en": "That picture comes third.",
     "ar": "الصورة دي التالتة."
    }
   },
   {
    "q": "A teacher holds a big book.",
    "o": [
     "4",
     "1",
     "2",
     "3"
    ],
    "a": 0,
    "why": {
     "en": "That picture comes fourth.",
     "ar": "الصورة دي الرابعة."
    }
   }
  ],
  "audio": "fu4s7-aud7.mp3"
 },
 {
  "id": "ee3",
  "type": "game",
  "src": "deck p.26 FT1 ex3",
  "title": {
   "en": "Ask and answer: what's this in English?",
   "ar": "اسأل وجاوب: ده إيه بالإنجليزي؟"
  },
  "lead": {
   "en": "Five classroom things: board, table, chair, peg, picture. Ask, answer, then spell.",
   "ar": "خمس حاجات في الفصل: board وtable وchair وpeg وpicture. اسأل، جاوب، وبعدين اتهجّاها."
  },
  "rules": {
   "en": "Choose the right spelling.",
   "ar": "اختار التهجئة الصح."
  },
  "qs": [
   {
    "q": "What's this in English? (a table)",
    "o": [
     "T-a-b-l-e",
     "T-a-b-e-l",
     "T-a-b-l",
     "T-e-b-l-e"
    ],
    "a": 0,
    "why": {
     "en": "Table: T-a-b-l-e.",
     "ar": "table: T-a-b-l-e."
    },
    "img": "fu4s7-img21.webp"
   },
   {
    "q": "What's this in English? (a chair)",
    "o": [
     "C-h-a-i-r",
     "C-h-i-a-r",
     "C-h-a-r",
     "C-h-e-i-r"
    ],
    "a": 0,
    "why": {
     "en": "Chair: C-h-a-i-r.",
     "ar": "chair: C-h-a-i-r."
    }
   },
   {
    "q": "What's this in English? (a board)",
    "o": [
     "B-o-a-r-d",
     "B-o-r-d",
     "B-o-a-d",
     "B-a-o-r-d"
    ],
    "a": 0,
    "why": {
     "en": "Board: B-o-a-r-d.",
     "ar": "board: B-o-a-r-d."
    }
   },
   {
    "q": "What's this in English? (a peg)",
    "o": [
     "P-e-g",
     "P-e-g-e",
     "P-a-g",
     "P-e-g-s"
    ],
    "a": 0,
    "why": {
     "en": "Peg: P-e-g.",
     "ar": "peg: P-e-g."
    }
   },
   {
    "q": "What's this in English? (a picture)",
    "o": [
     "P-i-c-t-u-r-e",
     "P-i-c-t-e-r",
     "P-i-c-t-u-r",
     "P-i-k-t-u-r-e"
    ],
    "a": 0,
    "why": {
     "en": "Picture: P-i-c-t-u-r-e.",
     "ar": "picture: P-i-c-t-u-r-e."
    }
   }
  ]
 },
 {
  "id": "rpHelp",
  "type": "roleplay",
  "src": "deck p.26 FT1 Role-Play: Ask the English Helper",
  "title": {
   "en": "Role-play: ask the English helper",
   "ar": "لعب دور: اسأل مساعد الإنجليزي"
  },
  "lead": {
   "en": "A is a pupil; B is the English helper.",
   "ar": "A تلميذ؛ B مساعد الإنجليزي."
  },
  "rules": {
   "en": "A points at something and asks, then asks for it slowly and spelled. Swap roles with a new object.",
   "ar": "A يشر على حاجة ويسأل، وبعدين يطلبها ببطء وتهجئة. اتبدلوا بحاجة جديدة."
  },
  "roles": [
   {
    "role": "Pupil",
    "brief": "You ask about things in the classroom.",
    "tasks": [
     "Ask What's this in English?",
     "Say Sorry? Speak more slowly, please.",
     "Ask Can you spell it, please?"
    ],
    "phrases": [
     "What's this in English?",
     "Sorry? Speak more slowly, please.",
     "Can you spell it, please?"
    ]
   },
   {
    "role": "English helper",
    "brief": "You answer, slowly and clearly.",
    "tasks": [
     "Say It's a computer.",
     "Say A ... com-pu-ter.",
     "Spell it: C-o-m-p-u-t-e-r."
    ],
    "phrases": [
     "It's a computer.",
     "A ... com-pu-ter.",
     "C-o-m-p-u-t-e-r."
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
  "id": "relay",
  "type": "game",
  "src": "deck p.26 FT1 Game: Spelling Relay",
  "title": {
   "en": "Game: spelling relay",
   "ar": "لعبة: تتابع التهجئة"
  },
  "lead": {
   "en": "Two teams in lines. Answer, then write the next letter at the board.",
   "ar": "فريقين في صفوف. جاوب، وبعدين اكتب الحرف اللي بعده على السبورة."
  },
  "rules": {
   "en": "Choose the right spelling for each thing.",
   "ar": "اختار التهجئة الصح لكل حاجة."
  },
  "qs": [
   {
    "q": "It's a chair. Spell it.",
    "o": [
     "C-h-a-i-r",
     "C-h-e-i-r",
     "C-h-a-r",
     "C-h-a-i-e-r"
    ],
    "a": 0,
    "why": {
     "en": "Chair: C-h-a-i-r.",
     "ar": "chair: C-h-a-i-r."
    }
   },
   {
    "q": "It's a table. Spell it.",
    "o": [
     "T-a-b-l-e",
     "T-a-b-e-l",
     "T-e-b-l-e",
     "T-a-b-e-l-e"
    ],
    "a": 0,
    "why": {
     "en": "Table: T-a-b-l-e.",
     "ar": "table: T-a-b-l-e."
    }
   },
   {
    "q": "It's a board. Spell it.",
    "o": [
     "B-o-a-r-d",
     "B-o-r-d",
     "B-o-a-d",
     "B-a-o-r-d"
    ],
    "a": 0,
    "why": {
     "en": "Board: B-o-a-r-d.",
     "ar": "board: B-o-a-r-d."
    }
   },
   {
    "q": "It's a picture. Spell it.",
    "o": [
     "P-i-c-t-u-r-e",
     "P-i-c-t-u-r",
     "P-i-c-t-e-r",
     "P-i-c-t-u-r-e-e"
    ],
    "a": 0,
    "why": {
     "en": "Picture: P-i-c-t-u-r-e.",
     "ar": "picture: P-i-c-t-u-r-e."
    }
   }
  ]
 },
 {
  "id": "pj1",
  "type": "pics",
  "src": "deck p.27 Project ex1, audio 36",
  "title": {
   "en": "Project: act the story again",
   "ar": "المشروع: مثّل القصة تاني"
  },
  "lead": {
   "en": "Look at the two panels of the James and Kate story again, then act it with a partner.",
   "ar": "بص على صورتين قصة جيمس وكيت تاني، وبعدين مثلها مع زميلك."
  },
  "figs": [
   {
    "img": "fu4s7-img24.webp",
    "cap": "James: What's this in English? Kate: It's a computer. James: Sorry? Speak more slowly, please. Kate: A c-o-m-p-u-t-e-r. James: Can you spell it, please? Kate: C-o-m-p-u-t-e-r. James: Thank you."
   }
  ],
  "audio": "fu4s7-aud6.mp3"
 },
 {
  "id": "pj2",
  "type": "pics",
  "src": "deck p.27 Project ex2",
  "title": {
   "en": "Project: make a word wheel",
   "ar": "المشروع: اعمل عجلة كلمات"
  },
  "lead": {
   "en": "Four steps from the deck: colour the pictures and write the words, cut out the wheels and the door, put a pencil through the centre, spin the wheel.",
   "ar": "أربع خطوات من الديك: لوّن الصور واكتب الكلمات، اقص العجل والباب، حط قلم في النص، لف العجلة."
  },
  "figs": [
   {
    "img": "fu4s7-img25.webp",
    "cap": "1 Colour the pictures. Write the words. 2 Cut out the wheels and the door. 3 Put a pencil through the centre. 4 Spin the wheel."
   }
  ]
 },
 {
  "id": "pj3",
  "type": "pics",
  "src": "deck p.27 Project ex3",
  "title": {
   "en": "Project: use your word wheel",
   "ar": "المشروع: استخدم عجلة الكلمات"
  },
  "lead": {
   "en": "Spin your wheel and ask and answer. Speak slowly when your partner asks you to.",
   "ar": "لف عجلتك واسأل وجاوب. اتكلم ببطء لما زميلك يطلب منك."
  },
  "figs": [
   {
    "img": "fu4s7-img26.webp",
    "cap": "Let's spin the wheel! What's this in English? It's a table. Speak more slowly, please. It's a table."
   }
  ]
 },
 {
  "id": "rpSpin",
  "type": "roleplay",
  "src": "deck p.27 Role-Play: Spin and Ask",
  "title": {
   "en": "Role-play: spin and ask",
   "ar": "لعب دور: لف واسأل"
  },
  "lead": {
   "en": "Work in pairs with your word wheel. A spins and asks; B answers and spells if asked.",
   "ar": "اشتغلوا في أزواج بعجلة الكلمات. A يلف ويسأل؛ B يجاوب ويهجّي لو اتطلب."
  },
  "rules": {
   "en": "Swap roles after three spins.",
   "ar": "اتبدلوا بعد تلات لفات."
  },
  "roles": [
   {
    "role": "A",
    "brief": "You spin and ask.",
    "tasks": [
     "Say Let's spin the wheel!",
     "Ask What's this in English?",
     "Say Speak more slowly, please."
    ],
    "phrases": [
     "Let's spin the wheel!",
     "What's this in English?",
     "Speak more slowly, please."
    ]
   },
   {
    "role": "B",
    "brief": "You answer and spell.",
    "tasks": [
     "Say It's a table.",
     "Say It's a t-a-b-l-e.",
     "Ask your partner to say it too."
    ],
    "phrases": [
     "It's a table.",
     "It's a t-a-b-l-e.",
     "Now you say it."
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
  "id": "wch",
  "type": "game",
  "src": "deck p.27 Game: Word Wheel Challenge",
  "title": {
   "en": "Game: word wheel challenge",
   "ar": "لعبة: تحدي عجلة الكلمات"
  },
  "lead": {
   "en": "Spin a wheel, say the word for one point, spell it for another point. Most points after ten spins wins.",
   "ar": "لف العجلة، قول الكلمة بنقطة، وتهجّاها بنقطة كمان. الأكتر نقاط بعد عشر لفات يفوز."
  },
  "rules": {
   "en": "Choose the right word for each description.",
   "ar": "اختار الكلمة الصح لكل وصف."
  },
  "qs": [
   {
    "q": "You write on it at school, and it is a board.",
    "o": [
     "board",
     "table",
     "chair",
     "picture"
    ],
    "a": 0,
    "why": {
     "en": "A board: you write on it.",
     "ar": "board: بتكتب عليه."
    }
   },
   {
    "q": "You put your books on it and sit at it.",
    "o": [
     "table",
     "chair",
     "peg",
     "board"
    ],
    "a": 0,
    "why": {
     "en": "A table: books on it, you sit at it.",
     "ar": "table: الكتب عليه وبتقعد عنده."
    }
   },
   {
    "q": "You hang your coat on it.",
    "o": [
     "peg",
     "board",
     "table",
     "picture"
    ],
    "a": 0,
    "why": {
     "en": "A peg: coats hang on it.",
     "ar": "peg: بتعلّق عليه."
    }
   },
   {
    "q": "You can see a photo or a drawing on the wall.",
    "o": [
     "picture",
     "peg",
     "chair",
     "table"
    ],
    "a": 0,
    "why": {
     "en": "A picture: a photo or a drawing on the wall.",
     "ar": "picture: صورة أو رسم على الحيطة."
    }
   }
  ]
 }
];
window.PRACTICE = {"pass": 0.7, "draw": 15, "gIntro": {"en": "Grammar questions", "ar": "أسئلة القواعد"}, "gBody": {"en": "Every item here asks about this session only: a and an, this and these, has got and have got, and can.", "ar": "كل سؤال هنا عن هذه الجلسة فقط: a وan، وthis وthese، وhas got وhave got، وcan."}, "vIntro": {"en": "Word questions", "ar": "أسئلة الكلمات"}, "vBody": {"en": "Every item here asks about the toys of this session and the five vowel sounds.", "ar": "كل سؤال هنا عن ألعاب هذه الجلسة وأصوات الحروف الخمسة."}, "grammarIds": ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8"], "vocabIds": ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8"], "bank": [{"id": "g1", "kind": "mc", "ctx": "One toy", "q": "This is ___ bike.", "o": ["a", "an", "the two", "some"], "a": 0, "why": "Bike starts with a consonant sound, so it takes a.", "ar": "bike تبدأ بصوت ساكن، فتأخذ a."}, {"id": "g2", "kind": "mc", "ctx": "One toy", "q": "This is ___ orange scooter.", "o": ["an", "a", "some", "two"], "a": 0, "why": "Orange starts with a vowel sound, so it takes an.", "ar": "orange تبدأ بصوت متحرك، فتأخذ an."}, {"id": "g3", "kind": "mc", "ctx": "Two things", "q": "___ are my brother's skates.", "o": ["These", "This", "It", "That"], "a": 0, "why": "Skates is plural and near, so it is These.", "ar": "skates جمع وقريب، فنستخدم These."}, {"id": "g4", "kind": "mc", "ctx": "One thing", "q": "___ is my new scooter.", "o": ["This", "These", "They", "Those"], "a": 0, "why": "One thing near you takes This.", "ar": "شيء واحد قريب يأخذ This."}, {"id": "g5", "kind": "mc", "ctx": "What it has", "q": "It ___ got big wheels.", "o": ["has", "have", "is", "are"], "a": 0, "why": "With it the verb is has: \"It has got big wheels.\"", "ar": "مع it نستخدم has."}, {"id": "g6", "kind": "mc", "ctx": "What they have", "q": "They ___ got two swings.", "o": ["have", "has", "is", "are"], "a": 0, "why": "With they the verb is have: \"They have got two swings.\"", "ar": "مع they نستخدم have."}, {"id": "g7", "kind": "mc", "ctx": "About you", "q": "I can't ___ this bike. It's very big.", "o": ["ride", "rides", "riding", "to ride"], "a": 0, "why": "After can't the verb has no ending: \"I can't ride this bike.\"", "ar": "بعد can't الفعل بلا إضافة."}, {"id": "g8", "kind": "mc", "ctx": "Asking", "q": "Can you spell it, ___?", "o": ["please", "thank you", "sorry", "yes"], "a": 0, "why": "The classroom question is \"Can you spell it, please?\"", "ar": "السؤال \"Can you spell it, please?\""}, {"id": "v1", "kind": "mc", "ctx": "Which toy?", "q": "It has two wheels and you ride it.", "o": ["a bike", "a scooter", "skates", "a swing"], "a": 0, "why": "A bike has two wheels.", "ar": "الدراجة بعجلتين."}, {"id": "v2", "kind": "mc", "ctx": "Which toy?", "q": "It has two small wheels and you push with your foot.", "o": ["a scooter", "a bike", "a swing", "skates"], "a": 0, "why": "A scooter: you push with your foot.", "ar": "الـ scooter تدفعها بقدمك."}, {"id": "v3", "kind": "mc", "ctx": "Which toy?", "q": "You wear these on your feet and roll.", "o": ["skates", "a swing", "a bike", "a scooter"], "a": 0, "why": "Skates go on your feet.", "ar": "الـ skates تُلبس في القدم."}, {"id": "v4", "kind": "mc", "ctx": "Which toy?", "q": "Two children can play on it in the garden.", "o": ["a swing", "a bike", "skates", "a scooter"], "a": 0, "why": "The advert says two children can play together on the swing.", "ar": "الإعلان يقول إن طفلين يمكن أن يلعبا على الـ swing."}, {"id": "v5", "kind": "mc", "ctx": "The five vowels", "q": "Which word has the sound /a/ as in cat?", "o": ["van", "peg", "bin", "dog"], "a": 0, "why": "Van has the short /a/.", "ar": "van بها /a/ قصيرة."}, {"id": "v6", "kind": "mc", "ctx": "The five vowels", "q": "Which word has the sound /e/ as in bed?", "o": ["peg", "van", "fig", "bus"], "a": 0, "why": "Peg has the short /e/.", "ar": "peg بها /e/ قصيرة."}, {"id": "v7", "kind": "mc", "ctx": "The five vowels", "q": "Which word has the sound /i/ as in fig?", "o": ["bin", "bed", "mop", "jug"], "a": 0, "why": "Bin has the short /i/.", "ar": "bin بها /i/ قصيرة."}, {"id": "v8", "kind": "mc", "ctx": "The five vowels", "q": "Which word has the sound /o/ as in dog?", "o": ["mop", "bus", "peg", "fig"], "a": 0, "why": "Mop has the short /o/.", "ar": "mop بها /o/ قصيرة."}]};

/* ---------- LISTENING: listen and number ---------- */
window.LISTEN = {
 "people": {"Girl": {"en": "Girl", "ar": "بنت"}, "Dad": {"en": "Dad", "ar": "بابا"}},
 "title": {
  "en": "Listening: in the car",
  "ar": "استماع: في العربية"
 },
 "lead": {
  "en": "A platform recording, made for this session: a girl and her dad are in the car, looking for her bag and spelling words off the road signs. It uses in front of, behind, next to and between, a and an, and the middle sounds a, e, i, o and u, and it is not the book's tidy-up scene.",
  "ar": "تسجيل من المنصة، معمول للجلسة دي: بنت وباباها في العربية بيدوروا على شنطتها وبيتهجّوا كلمات من لافتات الطريق. بيستخدم in front of وbehind وnext to وbetween وa وan والأصوات a وe وi وo وu، ومش مشهد الترتيب بتاع الكتاب."
 },
 "audio": "fu4s7-listen2.mp3",
 "tts": true,
 "intro": {
  "en": "In the car",
  "ar": "في العربية"
 },
 "dlg": {
  "audio": "fu4s7-listen2.mp3",
  "tts": true,
  "lines": [
   {
    "id": "l1",
    "who": "Girl",
    "text": "Where's my bag? It's not next to me."
   },
   {
    "id": "l2",
    "who": "Dad",
    "text": "Look between the seats. Is it there?"
   },
   {
    "id": "l3",
    "who": "Girl",
    "text": "No. It's behind your chair! I've got it."
   },
   {
    "id": "l4",
    "who": "Dad",
    "text": "Good. Now, spell the word on the sign: jug."
   },
   {
    "id": "l5",
    "who": "Girl",
    "text": "J ... u ... g. Jug. The middle sound is u."
   },
   {
    "id": "l6",
    "who": "Dad",
    "text": "Right. And this word? Mop."
   },
   {
    "id": "l7",
    "who": "Girl",
    "text": "M ... o ... p. Mop. o!"
   },
   {
    "id": "l8",
    "who": "Dad",
    "text": "Have an apple and a banana, and we can play a spelling game."
   },
   {
    "id": "l9",
    "who": "Girl",
    "text": "An apple, a banana. I can spell fig too: f ... i ... g. Fig!"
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
   "q": "Where is the bag?",
   "o": [
    "Behind Dad's chair",
    "Next to the girl",
    "Between the seats",
    "On the sign"
   ],
   "a": 0,
   "why": {
    "en": "The girl says \"It's behind your chair! I've got it.\"",
    "ar": "The girl says \"It's behind your chair! I've got it.\""
   }
  },
  {
   "id": "l2q",
   "q": "What does Dad say first?",
   "o": [
    "Look between the seats",
    "Look behind the car",
    "Look next to the door",
    "Look in the bag"
   ],
   "a": 0,
   "why": {
    "en": "Dad says \"Look between the seats.\"",
    "ar": "Dad says \"Look between the seats.\""
   }
  },
  {
   "id": "l3q",
   "q": "Which word does the girl spell first?",
   "o": [
    "Jug",
    "Mop",
    "Fig",
    "Bag"
   ],
   "a": 0,
   "why": {
    "en": "Dad says \"spell the word on the sign: jug.\"",
    "ar": "Dad says \"spell the word on the sign: jug.\""
   }
  },
  {
   "id": "l4q",
   "q": "What is the middle sound in jug?",
   "o": [
    "u",
    "a",
    "o",
    "i"
   ],
   "a": 0,
   "why": {
    "en": "The girl says \"The middle sound is u.\"",
    "ar": "The girl says \"The middle sound is u.\""
   }
  },
  {
   "id": "l5q",
   "q": "What does Dad give her?",
   "o": [
    "An apple and a banana",
    "A jug and a mop",
    "A bag",
    "A fig"
   ],
   "a": 0,
   "why": {
    "en": "Dad says \"Have an apple and a banana.\"",
    "ar": "Dad says \"Have an apple and a banana.\""
   }
  },
  {
   "id": "l6q",
   "q": "Which word does the girl spell last?",
   "o": [
    "Fig",
    "Jug",
    "Mop",
    "Banana"
   ],
   "a": 0,
   "why": {
    "en": "She says \"I can spell fig too: f ... i ... g.\"",
    "ar": "She says \"I can spell fig too: f ... i ... g.\""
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
    "en": "Three things to hear: where the bag is, which words they spell, and what Dad gives the girl.",
    "ar": "تلات حاجات تسمعها: الشنطة فين، وبيتهجّوا أنهي كلمات، وبابا بيدي البنت إيه."
   },
   "where": {
    "en": "You will hear the whole conversation on the next step. Play it once, then answer the questions.",
    "ar": "هتسمع المحادثة كلها في الخطوة اللي بعدها. شغّلها مرة، وبعدين جاوب الأسئلة."
   }
  }
 ]
};

/* ---------- READING: the toys page, questions from the recording's own words ---------- */
window.READING = {
 "title": {
  "en": "A present for Mum",
  "ar": "هدية لماما"
 },
 "pass": 0.6,
 "text": [
  "It is Mum's birthday. The children have got a present.",
  "\"Where's the card?\" asks Ben. \"It's next to the box,\" says Anna.",
  "\"Where's the box?\" \"It's behind the chair, in front of the window.\"",
  "\"What's this in English?\" asks Ben. \"It's a jug. J-u-g.\"",
  "\"And this?\" \"A fig. F-i-g. The middle sound is i.\"",
  "They give Mum an apple, a fig and the jug. \"Can you spell jug?\" she asks. \"J-u-g!\" they say."
 ],
 "note": {
  "en": "Six questions about the passage. Every answer is in it.",
  "ar": "ست أسئلة عن النص. كل إجابة موجودة فيه."
 },
 "qs": [
  {
   "id": "r1",
   "q": "What have the children got?",
   "o": [
    "A present",
    "A bike",
    "A mop",
    "A cat"
   ],
   "a": 0,
   "why": {
    "en": "The passage says they have got a present.",
    "ar": "The passage says they have got a present."
   }
  },
  {
   "id": "r2",
   "q": "Where is the card?",
   "o": [
    "Next to the box",
    "Behind the chair",
    "In front of the window",
    "On the bed"
   ],
   "a": 0,
   "why": {
    "en": "Anna says \"It's next to the box.\"",
    "ar": "Anna says \"It's next to the box.\""
   }
  },
  {
   "id": "r3",
   "q": "Where is the box?",
   "o": [
    "Behind the chair, in front of the window",
    "Next to the card",
    "On the table",
    "Between the chairs"
   ],
   "a": 0,
   "why": {
    "en": "Anna says \"It's behind the chair, in front of the window.\"",
    "ar": "Anna says \"It's behind the chair, in front of the window.\""
   }
  },
  {
   "id": "r4",
   "q": "What is the jug spelled with?",
   "o": [
    "J-u-g",
    "J-u-g-e",
    "G-u-j",
    "J-a-g"
   ],
   "a": 0,
   "why": {
    "en": "Ben says \"J-u-g.\"",
    "ar": "Ben says \"J-u-g.\""
   }
  },
  {
   "id": "r5",
   "q": "What is the middle sound in fig?",
   "o": [
    "i",
    "a",
    "u",
    "o"
   ],
   "a": 0,
   "why": {
    "en": "Anna says \"The middle sound is i.\"",
    "ar": "Anna says \"The middle sound is i.\""
   }
  },
  {
   "id": "r6",
   "q": "What does Mum get?",
   "o": [
    "An apple, a fig and the jug",
    "A fig and a mop",
    "An apple and a box",
    "A jug and a card"
   ],
   "a": 0,
   "why": {
    "en": "They give her an apple, a fig and the jug.",
    "ar": "They give her an apple, a fig and the jug."
   }
  }
 ]
};

/* ---------- WRITING ---------- */
window.WRITING = {"sentences": 5, "minWords": 25, "needPhrases": 3, "prompt": {"en": "Write five sentences about your favourite toy.", "ar": "اكتب خمس جمل عن لعبتك المفضلة."}, "help": [{"en": "Say what it is: This is my bike.", "ar": "قُل ما هي: This is my bike."}, {"en": "Say what it has got: It has got two wheels.", "ar": "قُل ماذا بها: It has got two wheels."}, {"en": "Say what you can do: I can ride it in the park.", "ar": "قُل ماذا تستطيع: I can ride it in the park."}], "starters": ["This is my ...", "It has got ...", "It is ...", "I can ...", "I can't ..."], "phrases": ["bike", "scooter", "skates", "swing", "wheels", "big", "small", "red", "blue", "green", "park", "garden", "can", "has got"], "model": ["This is my bike.", "It has got two big wheels.", "It is red and black.", "I can ride it in the park.", "I can't ride it in the house."]};

/* ---------- SPEAKING ---------- */
window.SPEAKING = {"minSeconds": 8, "fastSeconds": 4, "qs": [{"en": "What is your favourite toy? Say what it is and what it has got.", "ar": "ما لعبتك المفضلة؟ قُل ما هي وماذا بها."}, {"en": "Can you ride a bike or a scooter? Say what you can do.", "ar": "هل تستطيع ركوب دراجة أو سكوتر؟"}, {"en": "Ask your teacher how to spell a word.", "ar": "اسأل معلمك كيف يتهجى كلمة."}, {"en": "Say the five vowel sounds and one word for each.", "ar": "قُل أصوات الحروف الخمسة وكلمة لكل صوت."}], "tips": [{"en": "Use has got and can in your answers.", "ar": "استخدم has got وcan في إجاباتك."}, {"en": "Say a whole sentence, not one word.", "ar": "قُل جملة كاملة."}, {"en": "Take your time. Nothing here is timed.", "ar": "خُذ وقتك."}]};

/* ---------- SHADOWING: the phonics chant ---------- */
window.SHADOW = {
 "slow": "fu4s7-listen2-slow.mp3",
 "audio": "fu4s7-listen2.mp3",
 "minTakes": 1,
 "note": {
  "en": "Our own conversation, shadowed as one take from start to finish while it plays. The slow version is the same conversation at three quarters speed with the pitch kept.",
  "ar": "محادثتنا، تتظلل مرة واحدة من الأول للآخر وهي شغالة. النسخة البطيئة نفس المحادثة بسرعة تلات ترباع مع الحفاظ على النبرة."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Conversation",
   "slow": "fu4s7-listen2-slow.mp3",
   "start": 0,
   "end": 46.64,
   "text": "The whole conversation, from the first turn to the last.",
   "ar": "المحادثة كلها، من أول دور لآخر دور.",
   "tip": {
    "en": "Play the slow version first, then shadow the natural one.",
    "ar": "شغّل النسخة البطيئة الأول، وبعدين ظلّل الطبيعية."
   }
  }
 ]
};

/* ---------- PREPARATION: a review, because FU4 ends here ---------- */
window.PREP = {"next": 7, "title": {"en": "Review: everything in Unit 3", "ar": "مراجعة: كل الوحدة الثالثة"}, "vocab": [{"en": "bike", "ar": "دراجة", "audio": "prep-fu4s7-w01.mp3"}, {"en": "scooter", "ar": "سكوتر", "audio": "prep-fu4s7-w02.mp3"}, {"en": "skates", "ar": "حذاء تزحلق", "audio": "prep-fu4s7-w03.mp3"}, {"en": "swing", "ar": "أرجوحة", "audio": "prep-fu4s7-w04.mp3"}, {"en": "cupboard", "ar": "خزانة", "audio": "prep-fu4s7-w05.mp3"}], "wordsAudio": true, "errorNote": {"en": "Every word plays: the five toys words, recorded in the level's casting.", "ar": "كل الكلمات تعمل بصوت المستوى."}, "quiz": [{"id": "q1", "q": "Which word has the short /u/ sound?", "o": ["bus", "bed", "bin", "mop"], "a": 0, "why": "Bus: b-u-s."}, {"id": "q2", "q": "Which is right?", "o": ["an orange bike", "a orange bike", "an bike", "a an bike"], "a": 0, "why": "Orange starts with a vowel sound, so an."}, {"id": "q3", "q": "Which is right?", "o": ["They have got two swings", "They has got two swings", "They is got two swings", "They have two got swings"], "a": 0, "why": "With they the verb is have."}, {"id": "q4", "q": "Which is right?", "o": ["Can you spell it, please?", "Can you spell it, thanks?", "Spell it you can?", "You can spell it?"], "a": 0, "why": "That is the classroom question in the deck."}], "pass": 0.7, "readingTitle": {"en": "The words you will hear", "ar": "الكلمات التي ستسمعها"}, "marks": [{"en": "bike", "ar": "دراجة"}, {"en": "scooter", "ar": "سكوتر"}, {"en": "skates", "ar": "حذاء تزحلق"}, {"en": "swing", "ar": "أرجوحة"}, {"en": "cupboard", "ar": "خزانة"}], "readQ": {"en": "Say each word and one thing you can do with it.", "ar": "قُل كل كلمة وشيئًا واحدًا تفعله بها."}, "dialogue": [{"who": "Shop assistant", "text": "Can I help you?", "audio": "prep-fu4s6-s01.mp3"}, {"who": "Child", "text": "Yes, please. How much is this bike?", "audio": "prep-fu4s7-s02.mp3"}, {"who": "Shop assistant", "text": "It's twenty pounds. It has got big wheels.", "audio": "prep-fu4s7-s03.mp3"}, {"who": "Child", "text": "Can I have the red one, please?", "audio": "prep-fu4s7-s04.mp3"}], "dialoguePending": false, "task": {"en": "Before next time: read the toys page once aloud, and be ready to say which toy you would like.", "ar": "قبل المرة القادمة: اقرأ صفحة الألعاب مرة بصوت عالٍ."}};

/* ---------- THE STORY: the slot, ready and empty ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: []
};
