/* EB5 Session 3 - Do you like cheese?
   The deck is "EB5-Session3-COMPLETE.pptx", 32 slides, Unit 7 "Be good!", Metro
   Student Book pp. 85 to 87: do and does with short answers on p.85 (tracks 94
   and 95), the Kate and Sam chart, the speaking page, the reading profile on
   pp.86-87 with track 96, workbook practice on W25 and W34, the interview
   role-play, the do-or-does game, eight conversation questions and a
   five-sentence writing task.
   The reading here is our own profile of the same kind of visitor, because the
   deck's is a profile of a real person from the book. The listening is the
   session's own (98.00 s), with six slow shadow clips and the preparation video
   for Session 4 (six cards). The script they came from is
   audio-scripts/eb5s3.txt. The audio is not recorded yet, so this session is in
   levels.js as a deck.
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'eb5s3';
window.SESSION_N = 3;

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];

window.STUDY = [
 {
  "id": "objectives",
  "type": "class",
  "src": "deck p.85, unit 7",
  "title": {
   "en": "What this session does",
   "ar": "الجلسة دي بتعمل إيه"
  },
  "lead": {
   "en": "The deck's own page: do and does questions, short answers, and a visitor who travels to eat. Book pages 85 to 87.",
   "ar": "صفحة الديك: أسئلة do و does، والإجابات القصيرة، وزائر بيسافر عشان ياكل. صفحات ٨٥ لـ٨٧."
  },
  "ask": [
   "Ask Do you like ...? and Does he eat ...? and answer in the short form.",
   "Use do and does with the right person, and keep the verb plain after does.",
   "Read a profile of a food traveller and answer questions about it.",
   "Interview somebody about food, in the role of a reporter."
  ],
  "tell": [
   {
    "en": "By the end you interview your partner with six questions, four with do and two with does, and write down their short answers.",
    "ar": "في الآخر بتقابل زميلك بست أسئلة، أربعة بـ do واتنين بـ does، وبتكتب إجاباتهم القصيرة."
   }
  ]
 },
 {
  "id": "dodoes",
  "type": "grammar",
  "src": "deck p.85, tracks 94 and 95",
  "title": {
   "en": "Do and does: the two charts",
   "ar": "do و does: الجدولين"
  },
  "lead": {
   "en": "The deck's own two charts from page 85, then four questions under this card.",
   "ar": "جدولين الديك من صفحة ٨٥، وبعدين أربع أسئلة تحت الكارت."
  },
  "rows": [
   {
    "q": "Do I / you / we / they like cheese?",
    "a": "Yes, I do. / No, I don't."
   },
   {
    "q": "Does he / she / it eat fruit?",
    "a": "Yes, he does. / No, he doesn't."
   },
   {
    "q": "After does",
    "a": "The verb stays plain: does he eat, not does he eats."
   },
   {
    "q": "Two people together",
    "a": "Kate and Sam are they, so it takes do: do Kate and Sam like cheese?"
   }
  ],
  "qs": [
   {
    "id": "s1",
    "q": "\"___ you like cheese?\"",
    "o": [
     "Do",
     "Does",
     "Are",
     "Is"
    ],
    "a": 0,
    "why": {
     "en": "You takes do in the question.",
     "ar": "you بتاخد do في السؤال."
    }
   },
   {
    "id": "s2",
    "q": "\"___ he eat fruit at lunchtime?\"",
    "o": [
     "Does",
     "Do",
     "Is",
     "Has"
    ],
    "a": 0,
    "why": {
     "en": "He takes does, and the verb stays plain.",
     "ar": "he بتاخد does، والفعل بيفضل في أصله."
    }
   },
   {
    "id": "s3",
    "q": "\"Does she like fish? Yes, she ___.\"",
    "o": [
     "does",
     "do",
     "is",
     "has"
    ],
    "a": 0,
    "why": {
     "en": "The short answer repeats does.",
     "ar": "الإجابة القصيرة بتعيد does."
    }
   },
   {
    "id": "s4",
    "q": "\"___ Kate and Sam like cheese?\"",
    "o": [
     "Do",
     "Does",
     "Is",
     "Has"
    ],
    "a": 0,
    "why": {
     "en": "Two people are they, so do.",
     "ar": "اتنين = they، فبتاخد do."
    }
   }
  ],
  "rules": [
   {
    "en": "Look at the person first, then choose do or does.",
    "ar": "بص على الشخص الأول، وبعدين اختار do أو does."
   },
   {
    "en": "The verb after does has no -s: does he eat, not does he eats.",
    "ar": "الفعل بعد does من غير s: does he eat، مش does he eats."
   },
   {
    "en": "The short answer repeats the same word: yes, I do; no, he doesn't.",
    "ar": "الإجابة القصيرة بتعيد نفس الكلمة: yes, I do و no, he doesn't."
   }
  ]
 },
 {
  "id": "kate",
  "type": "class",
  "src": "deck p.85, exercise 5",
  "title": {
   "en": "The chart: questions and short answers",
   "ar": "الجدول: أسئلة وإجابات قصيرة"
  },
  "lead": {
   "en": "The deck's chart task, with our own two pupils. Read the chart and write the question and the short answer for each line.",
   "ar": "مهمة الجدول في الديك، بتلميذين من عندنا. اقرا الجدول واكتب السؤال والإجابة القصيرة لكل سطر."
  },
  "ask": [
   "Youssef ✓ cheese, ✗ fish, ✓ fruit, ✗ cola.",
   "Nadia ✗ cheese, ✓ fish, ✓ fruit, ✗ cola.",
   "Both of them ✗ cola, ✓ fruit."
  ],
  "tell": [
   {
    "en": "Write it as a pair: does Youssef like cheese? Yes, he does. Then say the pair out loud without looking.",
    "ar": "اكتبها كزوج: does Youssef like cheese؟ Yes, he does. وبعدين قول الزوج بصوت عالي من غير ما تبص."
   }
  ]
 },
 {
  "id": "visitor",
  "type": "class",
  "src": "deck p.85 to 87, the interview",
  "title": {
   "en": "The visitor: before you listen",
   "ar": "الزائر: قبل ما تسمع"
  },
  "lead": {
   "en": "The deck's own listening page is an interview with a food adventurer. Our recording has a visitor of the same kind, and the class interviews him.",
   "ar": "صفحة الاستماع في الديك مقابلة مع مغامر أكل. تسجيلنا فيه زائر من نفس النوع، والفصل بيقابله."
  },
  "ask": [
   "What do you think a food writer eats on a normal day?",
   "Which question would you ask him first?",
   "What food would you never try, and why?"
  ],
  "tell": [
   {
    "en": "Ask your question with do or does, the way the deck's page does: do you like cheese? does it taste like chicken?",
    "ar": "اسأل سؤالك بـ do أو does، زي صفحة الديك: do you like cheese؟ does it taste like chicken؟"
   }
  ]
 },
 {
  "id": "game",
  "type": "game",
  "src": "deck game, do or does",
  "title": {
   "en": "Game: do or does, scored",
   "ar": "لعبة: do ولا does، بدرجات"
  },
  "lead": {
   "en": "The deck's game becomes a scored task. A person appears, and you choose do or does, then write the question.",
   "ar": "لعبة الديك بقت مهمة بدرجات. بيظهر شخص، وبتختار do أو does، وبعدين بتكتب السؤال."
  },
  "rules": {
   "en": "Eight people, one point each. I, you, we and they take do; he, she and it take does; two names together take do.",
   "ar": "تمانية أشخاص، نقطة لكل واحد. I و you و we و they بياخدوا do؛ و he و she و it بياخدوا does؛ واسمين مع بعض بياخدوا do."
  },
  "qs": [
   {
    "q": "your sister",
    "a": "does",
    "why": {
     "en": "Your sister is she, so does.",
     "ar": "أختك هي she، فبتاخد does."
    }
   },
   {
    "q": "your parents",
    "a": "do",
    "why": {
     "en": "Your parents are they, so do.",
     "ar": "والديك هما they، فبياخدوا do."
    }
   },
   {
    "q": "Kate and Sam",
    "a": "do",
    "why": {
     "en": "Two names together are they, so do.",
     "ar": "اسمين مع بعض هما they، فبياخدوا do."
    }
   },
   {
    "q": "the visitor",
    "a": "does",
    "why": {
     "en": "The visitor is he, so does.",
     "ar": "الزائر هو he، فبياخد does."
    }
   },
   {
    "q": "you and your brother",
    "a": "do",
    "why": {
     "en": "You and your brother are we, so do.",
     "ar": "إنت وأخوك = we، فبتاخد do."
    }
   },
   {
    "q": "my mother",
    "a": "does",
    "why": {
     "en": "My mother is she, so does.",
     "ar": "أمي هي she، فبتاخد does."
    }
   },
   {
    "q": "the pupils",
    "a": "do",
    "why": {
     "en": "The pupils are they, so do.",
     "ar": "التلاميذ هما they، فبياخدوا do."
    }
   },
   {
    "q": "this food",
    "a": "does",
    "why": {
     "en": "This food is it, so does.",
     "ar": "الأكل ده هو it، فبياخد does."
    }
   }
  ]
 },
 {
  "id": "home",
  "type": "home",
  "src": "deck p.87, writing task",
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
      "en": "Words: the twelve food words of the session, each one in a do or does question.",
      "ar": "كلمات: الاتناشر كلمة بتوع الأكل، كل واحدة في سؤال بـ do أو does."
     },
     {
      "en": "Write the eight questions from the game, four with do and four with does.",
      "ar": "اكتب التمانية أسئلة بتوع اللعبة، أربعة بـ do وأربعة بـ does."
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
      "en": "Write the five sentences from the writing part: two foods you like, one you do not, and how often you help at home.",
      "ar": "اكتب الخمس جمل بتوع جزء الكتابة: أكلتين بتحبهم، وواحدة لأ، وبتساعد في البيت كل قد إيه."
     },
     {
      "en": "Ask three people at home a do or does question and write their short answers.",
      "ar": "اسأل تلاتة في البيت سؤال بـ do أو does واكتب إجاباتهم القصيرة."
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
  "en": "Do and does, short answers, and can",
  "ar": "do و does، والإجابات القصيرة، و can"
 },
 "gBody": {
  "en": "Every item here tests the session's own grammar: do and does with the right person, the plain verb after does, the short answers, how often, and can for ability.",
  "ar": "كل سؤال هنا على قواعد الجلسة: do و does مع الشخص الصح، والفعل في أصله بعد does، والإجابات القصيرة، و how often، و can للقدرة."
 },
 "vIntro": {
  "en": "The food words, in new sentences",
  "ar": "كلمات الأكل، في جمل جديدة"
 },
 "vBody": {
  "en": "Every item here tests one of the session's own words: cheese, fish, cake, cola, insects, market, nuts, sweet, breakfast, try, visitor and travel, in sentences that are not the lecture's.",
  "ar": "كل سؤال هنا على كلمة من كلمات الجلسة: cheese و fish و cake و cola و insects و market و nuts و sweet و breakfast و try و visitor و travel، في جمل مش بتاعة المحاضرة."
 },
 "bank": [
  {
   "id": "g1",
   "kind": "mc",
   "ctx": "The question with you",
   "q": "\"___ you like cheese?\"",
   "o": [
    "Do",
    "Does",
    "Are",
    "Is"
   ],
   "a": 0,
   "why": "You takes do.",
   "ar": "you بتاخد do.",
   "w": [
    "",
    "Does goes with he, she and it.",
    "Are needs an -ing form after it.",
    "Is needs an -ing form after it."
   ]
  },
  {
   "id": "g2",
   "kind": "mc",
   "ctx": "The question with he",
   "q": "\"___ he eat fruit at lunchtime?\"",
   "o": [
    "Does",
    "Do",
    "Is",
    "Has"
   ],
   "a": 0,
   "why": "He takes does, and the verb stays plain.",
   "ar": "he بتاخد does، والفعل بيفضل في أصله.",
   "w": [
    "",
    "Do goes with I, you, we and they.",
    "Is needs an -ing form.",
    "Has needs a third form after it."
   ]
  },
  {
   "id": "g3",
   "kind": "mc",
   "ctx": "The short answer",
   "q": "\"Do you like fish? Yes, I ___.\"",
   "o": [
    "do",
    "does",
    "am",
    "have"
   ],
   "a": 0,
   "why": "The short answer repeats do.",
   "ar": "الإجابة القصيرة بتعيد do.",
   "w": [
    "",
    "Does goes with he, she and it.",
    "Am needs an -ing form.",
    "Have is a different verb."
   ]
  },
  {
   "id": "g4",
   "kind": "mc",
   "ctx": "The short answer with she",
   "q": "\"Does she like cheese? No, she ___.\"",
   "o": [
    "doesn't",
    "don't",
    "isn't",
    "hasn't"
   ],
   "a": 0,
   "why": "The short negative repeats doesn't.",
   "ar": "النفي القصير بيعيد doesn't.",
   "w": [
    "",
    "Don't goes with I, you, we and they.",
    "Isn't needs an -ing form.",
    "Hasn't is a different verb."
   ]
  },
  {
   "id": "g5",
   "kind": "mc",
   "ctx": "Two people",
   "q": "\"___ Kate and Sam like cheese?\"",
   "o": [
    "Do",
    "Does",
    "Is",
    "Has"
   ],
   "a": 0,
   "why": "Two names together are they, so do.",
   "ar": "اسمين مع بعض = they، فبتاخد do.",
   "w": [
    "",
    "Does goes with one person.",
    "Is needs an -ing form.",
    "Has needs a third form."
   ]
  },
  {
   "id": "g6",
   "kind": "mc",
   "ctx": "The verb after does",
   "q": "\"Does he ___ fruit?\"",
   "o": [
    "eat",
    "eats",
    "eating",
    "to eat"
   ],
   "a": 0,
   "why": "The verb after does stays plain.",
   "ar": "الفعل بعد does بيفضل في أصله.",
   "w": [
    "",
    "Eats carries the -s that does already carries.",
    "Eating needs is.",
    "To eat is not used here."
   ]
  },
  {
   "id": "g7",
   "kind": "mc",
   "ctx": "The negative with he",
   "q": "\"He ___ drink milk.\"",
   "o": [
    "doesn't",
    "don't",
    "isn't",
    "not"
   ],
   "a": 0,
   "why": "He takes doesn't.",
   "ar": "he بتاخد doesn't.",
   "w": [
    "",
    "Don't goes with I, you, we and they.",
    "Isn't needs an -ing form.",
    "Not cannot stand alone."
   ]
  },
  {
   "id": "g8",
   "kind": "mc",
   "ctx": "The negative with I",
   "q": "\"I ___ like very sweet food.\"",
   "o": [
    "don't",
    "doesn't",
    "am not",
    "not"
   ],
   "a": 0,
   "why": "I takes don't.",
   "ar": "I بتاخد don't.",
   "w": [
    "",
    "Doesn't goes with he, she and it.",
    "Am not needs an -ing form.",
    "Not cannot stand alone."
   ]
  },
  {
   "id": "g9",
   "kind": "mc",
   "ctx": "How often",
   "q": "\"___ often do you travel?\"",
   "o": [
    "How",
    "What",
    "Which",
    "Who"
   ],
   "a": 0,
   "why": "The question is how often.",
   "ar": "السؤال هو how often.",
   "w": [
    "",
    "What often is not a phrase.",
    "Which asks you to choose.",
    "Who asks about a person."
   ]
  },
  {
   "id": "g10",
   "kind": "mc",
   "ctx": "Can",
   "q": "\"___ you cook?\" \"Yes, I can.\"",
   "o": [
    "Can",
    "Do",
    "Are",
    "Does"
   ],
   "a": 0,
   "why": "The question about ability takes can.",
   "ar": "السؤال عن القدرة بياخد can.",
   "w": [
    "",
    "Do is for habits.",
    "Are needs an -ing form.",
    "Does goes with he, she and it."
   ]
  },
  {
   "id": "g11",
   "kind": "mc",
   "ctx": "The taste",
   "q": "\"Does it ___ like chicken?\"",
   "o": [
    "taste",
    "tastes",
    "tasting",
    "to taste"
   ],
   "a": 0,
   "why": "The verb after does stays plain.",
   "ar": "الفعل بعد does بيفضل في أصله.",
   "w": [
    "",
    "Tastes carries the -s that does already carries.",
    "Tasting needs is.",
    "To taste is not used here."
   ]
  },
  {
   "id": "g12",
   "kind": "mc",
   "ctx": "The person and the verb",
   "q": "\"___ your sister like fish?\"",
   "o": [
    "Does",
    "Do",
    "Is",
    "Has"
   ],
   "a": 0,
   "why": "Your sister is she, so does.",
   "ar": "أختك هي she، فبتاخد does.",
   "w": [
    "",
    "Do goes with I, you, we and they.",
    "Is needs an -ing form.",
    "Has needs a third form."
   ]
  },
  {
   "id": "v1",
   "kind": "mc",
   "ctx": "The food from milk",
   "q": "\"Do you like ___ on your bread?\"",
   "o": [
    "cheese",
    "cola",
    "soup",
    "fruit"
   ],
   "a": 0,
   "why": "Cheese is the food made from milk.",
   "ar": "الجبنة هي الأكل المصنوع من اللبن.",
   "w": [
    "",
    "Cola is a drink.",
    "Soup is liquid.",
    "Fruit grows on trees."
   ]
  },
  {
   "id": "v2",
   "kind": "mc",
   "ctx": "The food from the sea",
   "q": "\"He eats ___ every day when he is in Japan.\"",
   "o": [
    "fish",
    "cake",
    "bread",
    "milk"
   ],
   "a": 0,
   "why": "Fish comes from the sea.",
   "ar": "السمك من البحر.",
   "w": [
    "",
    "Cake is sweet.",
    "Bread is from wheat.",
    "Milk comes from a cow."
   ]
  },
  {
   "id": "v3",
   "kind": "mc",
   "ctx": "The sweet food at a birthday",
   "q": "\"I don't like ___ , but I like fruit.\"",
   "o": [
    "cake",
    "fish",
    "soup",
    "cheese"
   ],
   "a": 0,
   "why": "Cake is the sweet food.",
   "ar": "الكيك هو الأكل الحلو.",
   "w": [
    "",
    "Fish is not sweet.",
    "Soup is hot and liquid.",
    "Cheese is not usually sweet."
   ]
  },
  {
   "id": "v4",
   "kind": "mc",
   "ctx": "The sweet drink",
   "q": "\"He drinks ___ with his chips.\"",
   "o": [
    "cola",
    "soup",
    "milk",
    "tea"
   ],
   "a": 0,
   "why": "Cola is the sweet drink with gas.",
   "ar": "الكولا هي الشراب الحلو الغازي.",
   "w": [
    "",
    "Soup is food.",
    "Milk is not this drink.",
    "Tea is hot and not this one."
   ]
  },
  {
   "id": "v5",
   "kind": "mc",
   "ctx": "The small animals people eat in some countries",
   "q": "\"In some countries, ___ are in the market next to the fish.\"",
   "o": [
    "insects",
    "fruits",
    "cakes",
    "drinks"
   ],
   "a": 0,
   "why": "Insects are the small animals some people eat.",
   "ar": "الحشرات هي الحيوانات الصغيرة اللي بعض الناس بتاكلها.",
   "w": [
    "",
    "Fruit grows on trees.",
    "Cake is sweet.",
    "Drinks are liquid."
   ]
  },
  {
   "id": "v6",
   "kind": "mc",
   "ctx": "Where food is sold in the street",
   "q": "\"They are in the ___ , next to the fish.\"",
   "o": [
    "market",
    "hotel",
    "classroom",
    "garden"
   ],
   "a": 0,
   "why": "A market is where food is sold.",
   "ar": "السوق هو مكان بيع الأكل.",
   "w": [
    "",
    "A hotel is where you sleep.",
    "A classroom is at school.",
    "A garden is behind a house."
   ]
  },
  {
   "id": "v7",
   "kind": "mc",
   "ctx": "The taste of nuts",
   "q": "\"It tastes like ___, most of the time.\"",
   "o": [
    "nuts",
    "cake",
    "cola",
    "soup"
   ],
   "a": 0,
   "why": "Nuts are the small hard foods with a strong taste.",
   "ar": "المكسرات هي الأكل الصغير الصلب بطعم قوي.",
   "w": [
    "",
    "Cake is sweet and soft.",
    "Cola is a drink.",
    "Soup is liquid."
   ]
  },
  {
   "id": "v8",
   "kind": "mc",
   "ctx": "Very sweet",
   "q": "\"I don't like very ___ food.\"",
   "o": [
    "sweet",
    "salty",
    "hot",
    "cold"
   ],
   "a": 0,
   "why": "Sweet is the taste of sugar.",
   "ar": "sweet هو طعم السكر.",
   "w": [
    "",
    "Salty is the taste of salt.",
    "Hot is temperature or spice.",
    "Cold is temperature."
   ]
  },
  {
   "id": "v9",
   "kind": "mc",
   "ctx": "The first meal",
   "q": "\"I always have soup for ___ when I am travelling.\"",
   "o": [
    "breakfast",
    "dinner",
    "lunch",
    "supper"
   ],
   "a": 0,
   "why": "Breakfast is the first meal of the day.",
   "ar": "الفطار هو أول وجبة في اليوم.",
   "w": [
    "",
    "Dinner is the evening meal.",
    "Lunch is the middle meal.",
    "Supper is a late evening meal."
   ]
  },
  {
   "id": "v10",
   "kind": "mc",
   "ctx": "To eat a little of something new",
   "q": "\"___ it once. You do not have to like it.\"",
   "o": [
    "Try",
    "Take",
    "Make",
    "Do"
   ],
   "a": 0,
   "why": "To try food is to taste it once.",
   "ar": "try معناها تجرب الأكل مرة.",
   "w": [
    "",
    "Take is for medicine.",
    "Make is for cooking.",
    "Do is not used with food this way."
   ]
  },
  {
   "id": "v11",
   "kind": "mc",
   "ctx": "The person who visits",
   "q": "\"This morning we have a ___ : a food writer.\"",
   "o": [
    "visitor",
    "teacher",
    "pupil",
    "driver"
   ],
   "a": 0,
   "why": "A visitor comes to see you.",
   "ar": "الزائر هو اللي بيجي يشوفك.",
   "w": [
    "",
    "A teacher works there.",
    "A pupil studies there.",
    "A driver drives."
   ]
  },
  {
   "id": "v12",
   "kind": "mc",
   "ctx": "To go to another place",
   "q": "\"He ___ six or seven times a year.\"",
   "o": [
    "travels",
    "visits",
    "arrives",
    "walks"
   ],
   "a": 0,
   "why": "To travel is to go to another place, usually far.",
   "ar": "travel معناها تسافر مكان تاني، غالبًا بعيد.",
   "w": [
    "",
    "To visit is to see a person or a place.",
    "To arrive is to reach a place.",
    "To walk is on foot."
   ]
  }
 ],
 "gAudios": [
  {
   "file": "eb5s3-grammar-94.mp3",
   "label": {
    "en": "The deck's grammar conversation, track 94",
    "ar": "محادثة القواعد بتاع الديك، تراك ٩٤"
   }
  }
 ]
};;

window.LISTEN = {
 "title": {
  "en": "Listening: the visitor interviews",
  "ar": "الاستماع: مقابلة الزائر"
 },
 "lead": {
  "en": "A new conversation, written for this session: a food writer visits the class and the pupils interview him with do and does questions. It is not the deck's own recording, which is the book's tracks 94 to 96.",
  "ar": "محادثة جديدة، مكتوبة للجلسة دي: كاتب أكل بيزور الفصل والتلاميذ بيقابلوه بأسئلة do و does. وهي مش تسجيل الديك، اللي هو تراكات ٩٤ لـ٩٦ بتوع الكتاب."
 },
 "src": {
  "en": "Recorded for this session, 98.00 seconds. The script and the times are in platform/audio-scripts/eb5s3.txt. Book reference: Metro Student Book, pages 85 to 87, tracks 94, 95 and 96.",
  "ar": "متسجلة للجلسة دي، ٩٨٫٠٠ ثانية. السكربت والتوقيتات في platform/audio-scripts/eb5s3.txt. مرجع الكتاب: Metro Student Book، صفحات ٨٥ لـ٨٧، تراكات ٩٤ و٩٥ و٩٦."
 },
 "people": {
  "Hoda": {
   "en": "Hoda, the teacher",
   "ar": "هدى، المدرسة"
  },
  "Adel": {
   "en": "Adel, the visitor",
   "ar": "عادل، الزائر"
  },
  "Nadia": {
   "en": "Nadia, a pupil",
   "ar": "نادية، تلميذة"
  },
  "Youssef": {
   "en": "Youssef, a pupil",
   "ar": "يوسف، تلميذ"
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
    "en": "Four voices in a classroom, with the class present. Before you hear it, answer the deck's questions: how many people, and what are they talking about.",
    "ar": "أربع أصوات في فصل، والفصل موجود. قبل ما تسمع، جاوب أسئلة الديك: كام واحد، وبيتكلموا في إيه."
   },
   "phrase": "This morning we have a visitor.",
   "line": "l01",
   "say": {
    "start": 2.0,
    "end": 7.4
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Listen for do and does",
    "ar": "اسمع do و does"
   },
   "body": {
    "en": "Two pupils ask every question. Listen for which one takes do and which one takes does, and for the short answers Adel gives.",
    "ar": "تلميذين بيسألوا كل الأسئلة. اسمع أنهي واحد بياخد do وأنهي واحد بياخد does، والإجابات القصيرة اللي عادل بيقولها."
   },
   "phrase": "My wife does, but my son doesn't.",
   "line": "l06",
   "say": {
    "start": 25.6,
    "end": 30.4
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
   "phrase": "Try it once. You do not have to like it, but you have to try it once.",
   "line": "l18",
   "say": {
    "start": 81.7,
    "end": 86.4
   }
  }
 ],
 "dlg": {
  "audio": "eb5s3-listen.mp3",
  "lines": [
   {
    "id": "l01",
    "who": "Hoda",
    "start": 2.34,
    "end": 9.1,
    "en": "This morning we have a visitor. Adel writes about food, and he travels to eat.",
    "ar": "النهاردة عندنا زائر. عادل بيكتب عن الأكل، وبيسافر عشان ياكل."
   },
   {
    "id": "l02",
    "who": "Adel",
    "start": 9.6,
    "end": 14.42,
    "en": "Thank you. Ask me anything you like. I am not shy about food.",
    "ar": "شكرًا. اسألوني أي حاجة. أنا مش مستحي من الأكل."
   },
   {
    "id": "l03",
    "who": "Nadia",
    "start": 14.92,
    "end": 16.34,
    "en": "Do you like cheese?",
    "ar": "بتحب الجبنة؟"
   },
   {
    "id": "l04",
    "who": "Adel",
    "start": 16.84,
    "end": 21.95,
    "en": "I do. I like every kind of cheese, and I eat it every morning with bread.",
    "ar": "بحبها. بحب كل أنواع الجبنة، وباكلها كل صباح مع العيش."
   },
   {
    "id": "l05",
    "who": "Nadia",
    "start": 22.45,
    "end": 24.48,
    "en": "Does your family like it too?",
    "ar": "وعيلتك بتحبها كمان؟"
   },
   {
    "id": "l06",
    "who": "Adel",
    "start": 24.98,
    "end": 31.97,
    "en": "My wife does, but my son doesn't. He doesn't eat any cheese at all, and he doesn't drink milk.",
    "ar": "مراتي بتحبها، بس ابني لأ. مش بياكل جبنة خالص، ومش بيشرب لبن."
   },
   {
    "id": "l07",
    "who": "Youssef",
    "start": 32.47,
    "end": 34.59,
    "en": "Do you eat insects?",
    "ar": "بتاكل حشرات؟"
   },
   {
    "id": "l08",
    "who": "Adel",
    "start": 35.09,
    "end": 42.89,
    "en": "I do, and I like them. They are cheap, and in some countries they are in the market, next to the fish.",
    "ar": "باكلها، وبحبها. رخيصة، وفي بلاد بتتباع في السوق، جنب السمك."
   },
   {
    "id": "l09",
    "who": "Youssef",
    "start": 43.39,
    "end": 45.46,
    "en": "Does it taste like chicken?",
    "ar": "طعمها زي الفراخ؟"
   },
   {
    "id": "l10",
    "who": "Adel",
    "start": 45.96,
    "end": 54.63,
    "en": "Everybody asks that. No, it doesn't taste like chicken. It tastes like nuts, most of the time.",
    "ar": "كل الناس بتسأل كده. لأ، مش زي الفراخ. طعمها زي المكسرات، غالبًا."
   },
   {
    "id": "l11",
    "who": "Hoda",
    "start": 55.13,
    "end": 57.02,
    "en": "How often do you travel?",
    "ar": "بتسافر كل قد إيه؟"
   },
   {
    "id": "l12",
    "who": "Adel",
    "start": 57.52,
    "end": 65.72,
    "en": "Six or seven times a year. I usually go for two weeks, and I always eat in the street, never in the hotel.",
    "ar": "ست أو سبع مرات في السنة. عادةً بسافر أسبوعين، ودايمًا باكل في الشارع، مش في الفندق."
   },
   {
    "id": "l13",
    "who": "Nadia",
    "start": 66.22,
    "end": 67.86,
    "en": "Do you like Japanese food?",
    "ar": "بتحب الأكل الياباني؟"
   },
   {
    "id": "l14",
    "who": "Adel",
    "start": 68.36,
    "end": 74.71,
    "en": "I do. I eat fish every day when I am there, and I always have soup for breakfast.",
    "ar": "بحبه. باكل سمك كل يوم وأنا هناك، ودايمًا باخد شوربة في الفطار."
   },
   {
    "id": "l15",
    "who": "Youssef",
    "start": 75.21,
    "end": 77.46,
    "en": "What food don't you like?",
    "ar": "إيه الأكل اللي مش بتحبه؟"
   },
   {
    "id": "l16",
    "who": "Adel",
    "start": 77.96,
    "end": 84.95,
    "en": "I don't like very sweet food. I mean, I like fruit, but I don't like cake or cola.",
    "ar": "مش بحب الأكل الحلو أوي. يعني، بحب الفاكهة، بس مش بحب الكيك ولا الكولا."
   },
   {
    "id": "l17",
    "who": "Hoda",
    "start": 85.45,
    "end": 87.94,
    "en": "And what do you want the class to remember?",
    "ar": "وعايز الفصل يفتكر إيه؟"
   },
   {
    "id": "l18",
    "who": "Adel",
    "start": 88.44,
    "end": 96.33,
    "en": "Try it once. You do not have to like it, but you have to try it once. That is the whole job.",
    "ar": "جربه مرة. مش لازم تحبه، بس لازم تجربه مرة. دي الشغلة كلها."
   },
   {
    "id": "l19",
    "who": "Nadia",
    "start": 96.83,
    "end": 99.62,
    "en": "Then I am going to try the fish soup on Thursday.",
    "ar": "يبقى هجرب شوربة السمك الخميس."
   },
   {
    "id": "l20",
    "who": "Hoda",
    "start": 100.12,
    "end": 102.85,
    "en": "Thursday is fruit day, Nadia.",
    "ar": "الخميس يوم الفاكهة يا نادية."
   },
   {
    "id": "l21",
    "who": "Adel",
    "start": 103.35,
    "end": 105.4,
    "en": "Fruit is a very good start.",
    "ar": "الفاكهة بداية حلوة أوي."
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "How many people speak, and where are they?",
   "o": [
    "Four, in a classroom with the class present",
    "Three, in a market",
    "Two, in a hotel",
    "Five, at a restaurant"
   ],
   "a": 0,
   "why": {
    "en": "Hoda, Adel, Nadia and Youssef speak, in the classroom.",
    "ar": "هدى وعادل ونادية ويوسف بيتكلموا، في الفصل."
   }
  },
  {
   "id": "q2",
   "q": "What does Adel do?",
   "o": [
    "He writes about food and travels to eat",
    "He teaches cooking",
    "He sells food in a market",
    "He drives a taxi"
   ],
   "a": 0,
   "why": {
    "en": "Hoda says he writes about food and travels to eat.",
    "ar": "هدى بتقول إنه بيكتب عن الأكل وبيسافر عشان ياكل."
   }
  },
  {
   "id": "q3",
   "q": "Does Adel's son eat cheese?",
   "o": [
    "No, he doesn't eat any cheese at all",
    "Yes, he does, every morning",
    "He eats it at school only",
    "He does not like bread"
   ],
   "a": 0,
   "why": {
    "en": "Adel says his son doesn't eat any cheese at all and doesn't drink milk.",
    "ar": "عادل بيقول إن ابنه مش بياكل جبنة خالص ومش بيشرب لبن."
   }
  },
  {
   "id": "q4",
   "q": "What do insects taste like, according to Adel?",
   "o": [
    "Nuts",
    "Chicken",
    "Fish",
    "Cheese"
   ],
   "a": 0,
   "why": {
    "en": "He says they taste like nuts, most of the time.",
    "ar": "بيقول طعمها زي المكسرات غالبًا."
   }
  },
  {
   "id": "q5",
   "q": "How often does he travel, and where does he eat?",
   "o": [
    "Six or seven times a year, always in the street",
    "Twice a year, always in the hotel",
    "Every month, in the market",
    "Once a year, at home"
   ],
   "a": 0,
   "why": {
    "en": "Six or seven times a year, and he always eats in the street, never in the hotel.",
    "ar": "ست أو سبع مرات في السنة، ودايمًا بياكل في الشارع، مش في الفندق."
   }
  },
  {
   "id": "q6",
   "q": "What food does he not like?",
   "o": [
    "Very sweet food, such as cake or cola",
    "Fish and soup",
    "Cheese and bread",
    "Fruit and nuts"
   ],
   "a": 0,
   "why": {
    "en": "He does not like very sweet food, cake or cola, though he likes fruit.",
    "ar": "مش بيحب الحلو أوي، الكيك أو الكولا، مع إنه بيحب الفاكهة."
   }
  }
 ]
};

window.SHADOW = {
 "audio": "eb5s3-listen.mp3",
 "minTakes": 1,
 "note": {
  "en": "Six lines from the listening, at their own timings in that file. The slow version of each line is a separate clip.",
  "ar": "ستة سطور من الاستماع، بتوقيتاتها في الملف. النسخة البطيئة من كل سطر تسجيل لوحده."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Adel",
   "slow": "eb5s3-s01-slow.wav",
   "start": 16.84,
   "end": 21.95,
   "ref": "l04",
   "text": "I do. I like every kind of cheese, and I eat it every morning with bread.",
   "ar": "بحبها. بحب كل أنواع الجبنة، وباكلها كل صباح مع العيش.",
   "tip": {
    "en": "I do, then the detail: every kind of cheese, every morning.",
    "ar": "I do، وبعدين التفصيل: كل أنواع الجبنة، كل صباح."
   }
  },
  {
   "id": "s02",
   "who": "Adel",
   "slow": "eb5s3-s02-slow.wav",
   "start": 24.98,
   "end": 31.97,
   "ref": "l06",
   "text": "My wife does, but my son doesn't. He doesn't eat any cheese at all, and he doesn't drink milk.",
   "ar": "مراتي بتحبها، بس ابني لأ. مش بياكل جبنة خالص، ومش بيشرب لبن.",
   "tip": {
    "en": "Three short answers in one turn: does, doesn't, doesn't.",
    "ar": "تلات إجابات قصيرة في نفس الدور: does و doesn't و doesn't."
   }
  },
  {
   "id": "s03",
   "who": "Adel",
   "slow": "eb5s3-s03-slow.wav",
   "start": 35.09,
   "end": 42.89,
   "ref": "l08",
   "text": "I do, and I like them. They are cheap, and in some countries they are in the market, next to the fish.",
   "ar": "باكلها، وبحبها. رخيصة، وفي بلاد بتتباع في السوق، جنب السمك.",
   "tip": {
    "en": "I do, and then where they are sold: in the market, next to the fish.",
    "ar": "I do، وبعدين فين بتتباع: في السوق، جنب السمك."
   }
  },
  {
   "id": "s04",
   "who": "Adel",
   "slow": "eb5s3-s04-slow.wav",
   "start": 45.96,
   "end": 54.63,
   "ref": "l10",
   "text": "Everybody asks that. No, it doesn't taste like chicken. It tastes like nuts, most of the time.",
   "ar": "كل الناس بتسأل كده. لأ، مش زي الفراخ. طعمها زي المكسرات، غالبًا.",
   "tip": {
    "en": "The correction is the point: no, it doesn't taste like chicken.",
    "ar": "التصحيح هو المهم: no, it doesn't taste like chicken."
   }
  },
  {
   "id": "s05",
   "who": "Adel",
   "slow": "eb5s3-s05-slow.wav",
   "start": 57.52,
   "end": 65.72,
   "ref": "l12",
   "text": "Six or seven times a year. I usually go for two weeks, and I always eat in the street, never in the hotel.",
   "ar": "ست أو سبع مرات في السنة. عادةً بسافر أسبوعين، ودايمًا باكل في الشارع، مش في الفندق.",
   "tip": {
    "en": "The number, then the habit: always in the street, never in the hotel.",
    "ar": "الرقم، وبعدين العادة: always في الشارع و never في الفندق."
   }
  },
  {
   "id": "s06",
   "who": "Adel",
   "slow": "eb5s3-s06-slow.wav",
   "start": 88.44,
   "end": 96.33,
   "ref": "l18",
   "text": "Try it once. You do not have to like it, but you have to try it once. That is the whole job.",
   "ar": "جربه مرة. مش لازم تحبه، بس لازم تجربه مرة. دي الشغلة كلها.",
   "tip": {
    "en": "The advice is three short sentences. Say them flatly, without hurry.",
    "ar": "النصيحة تلات جمل قصيرة. قولها بهدوء ومن غير عجلة."
   }
  }
 ]
};

window.READING = {
 "title": {
  "en": "Reading: the man who eats everything once",
  "ar": "القراءة: الراجل اللي بياكل كل حاجة مرة"
 },
 "lead": {
  "en": "A new passage, written for this session. The deck's reading is a profile of Stefan Gates from the book; this is our own profile of the same kind of visitor, the one the class interviews in the listening.",
  "ar": "نص جديد، مكتوب للجلسة دي. قراءة الديك بروفايل عن ستيفان جيتس من الكتاب؛ والنص ده بروفايل من عندنا لنفس نوع الزائر، اللي الفصل بيقابله في الاستماع."
 },
 "src": {
  "en": "Written for this session, not from the deck.",
  "ar": "مكتوب للجلسة دي، مش من الديك."
 },
 "passage": [
  "Adel is a food writer. He does not work in a restaurant and he does not teach cooking. He travels, he eats, and he writes about what he finds. He goes away six or seven times a year, usually for two weeks, and he always eats in the street. He says a hotel kitchen tells you nothing about a country.",
  "He eats almost everything, and he eats it once. Insects, yes. Fish soup for breakfast, yes. Very hot food, yes. What he does not like is sweet food: he does not eat cake, and he does not drink cola. He says sugar hides the taste of everything else. His wife likes cheese as much as he does, and their son likes neither cheese nor milk, which makes dinner interesting.",
  "He has one rule for the pupils he talks to. Try it once. You do not have to like it, and nobody is going to make you eat it again, but you have to try it once. He says the children who try the strange food are usually the ones who come back for more, and the ones who refuse are usually the ones who are frightened of the name, not of the taste."
 ],
 "pass": 0.7,
 "personal": {
  "q": {
   "en": "Now write about yourself, in four sentences: one food you like, one you do not, one food you have never tried, and whether you would try it once.",
   "ar": "اكتب عن نفسك في أربع جمل: أكل بتحبه، وأكل لأ، وأكل عمرك ما جربته، وهتجربه مرة ولا لأ."
  },
  "model": {
   "en": "I like cheese and bread, and I eat them every morning. I do not like very sweet food, so I never eat cake. I have never tried insects, and I do not think I want to. But Adel says try it once, so I am going to try one, and then I will decide.",
   "ar": "بحب الجبنة والعيش، وباكلهم كل صباح. مش بحب الحلو أوي، فعمري ما باكل كيك. عمري ما جربت حشرات، ومش فاكر إني عايز. بس عادل بيقول جربها مرة، فهجرب واحدة، وبعدين أقرر."
  }
 },
 "qs": [
  {
   "id": "r1",
   "q": "What does Adel do for work?",
   "o": [
    "He writes about food and travels",
    "He cooks in a restaurant",
    "He teaches cooking",
    "He sells food"
   ],
   "a": 0,
   "why": {
    "en": "He is a food writer: he travels, eats and writes about it.",
    "ar": "هو كاتب أكل: بيسافر وبياكل وبيكتب."
   }
  },
  {
   "id": "r2",
   "q": "How often does he go away, and for how long?",
   "o": [
    "Six or seven times a year, for two weeks",
    "Twice a year, for a month",
    "Every month, for a week",
    "Once a year, for two weeks"
   ],
   "a": 0,
   "why": {
    "en": "Six or seven times a year, usually for two weeks.",
    "ar": "ست أو سبع مرات في السنة، عادةً أسبوعين."
   }
  },
  {
   "id": "r3",
   "q": "Why does he always eat in the street?",
   "o": [
    "He says a hotel kitchen tells you nothing about a country",
    "Because it is cheaper",
    "Because he cannot cook",
    "Because hotels are closed"
   ],
   "a": 0,
   "why": {
    "en": "He says a hotel kitchen tells you nothing about a country.",
    "ar": "بيقول إن مطبخ الفندق مش بيقولك حاجة عن البلد."
   }
  },
  {
   "id": "r4",
   "q": "What food does he not like?",
   "o": [
    "Sweet food, such as cake and cola",
    "Fish soup",
    "Insects",
    "Hot food"
   ],
   "a": 0,
   "why": {
    "en": "He does not eat cake and does not drink cola, because sugar hides the taste.",
    "ar": "مش بياكل كيك ومش بيشرب كولا، لأن السكر بيغطي الطعم."
   }
  },
  {
   "id": "r5",
   "q": "What does his son not like?",
   "o": [
    "Cheese and milk",
    "Fish and soup",
    "Fruit and bread",
    "Insects"
   ],
   "a": 0,
   "why": {
    "en": "His son likes neither cheese nor milk.",
    "ar": "ابنه مش بيحب الجبنة ولا اللبن."
   }
  },
  {
   "id": "r6",
   "q": "What is his rule for pupils?",
   "o": [
    "Try it once, even if you do not like it",
    "Never eat strange food",
    "Only eat what you know",
    "Ask your parents first"
   ],
   "a": 0,
   "why": {
    "en": "His rule is try it once, and nobody makes you eat it again.",
    "ar": "قاعدته: جربه مرة، ومحدش هيجبرك تاكله تاني."
   }
  }
 ]
};;

window.WRITING = {
 "title": {
  "en": "Writing: food and my habits",
  "ar": "الكتابة: الأكل وعاداتي"
 },
 "lead": {
  "en": "Write five short sentences, the way the deck asks: two foods you like, one you do not like, how often you help at home, and how often you get up late at the weekend.",
  "ar": "اكتب خمس جمل قصيرة، زي ما الديك بيطلب: أكلتين بتحبهم، وواحدة لأ، وبتساعد في البيت كل قد إيه، وبتصحى متأخر في الويك إند كل قد إيه."
 },
 "min": 30,
 "max": 60,
 "must": [
  "two foods you like",
  "one food you do not like",
  "one how-often sentence about helping at home",
  "one how-often sentence about getting up late"
 ],
 "rubric": [
  "Five short sentences, each about one thing.",
  "Do and does used correctly if you ask a question.",
  "The adverbs are in the right place.",
  "The last sentence says something you would like to try."
 ],
 "model": "I like cheese and fish, and I eat fruit every day. I don't like very sweet food, so I never eat cake. I help at home twice a week: I wash the dishes and I make my bed. I sometimes get up late at the weekend, but never on a school day. I would like to try Japanese food one day.",
 "checklist": [
  "Did you write five sentences?",
  "Are there two foods you like and one you do not?",
  "Is there one how-often sentence about home?",
  "Does the last sentence say what you would like to try?"
 ]
};

window.SPEAKING = {
 "title": {
  "en": "Speaking: the interview",
  "ar": "التحدث: المقابلة"
 },
 "lead": {
  "en": "One minute for each question. Half of these are the deck's own; the last two are the role-play, where you are the reporter and your partner is the visitor.",
  "ar": "دقيقة لكل سؤال. نصهم أسئلة الديك، وآخر اتنين هما لعب الدور، وانت الصحفي وزميلك الزائر."
 },
 "need": 60,
 "prompts": [
  "Do you like cheese?",
  "Do you eat fruit at lunchtime?",
  "Does your mother like fish?",
  "How often do you help with chores?",
  "How often do you get up late at weekends?",
  "Role-play: you are the reporter. Ask the visitor four questions with do and does.",
  "Role-play: you are the visitor. Answer with short answers, and give one food you never eat."
 ],
 "audios": [
  {
   "file": "eb5s3-speak-95.mp3",
   "label": {
    "en": "The deck's speaking model, track 95",
    "ar": "نموذج التحدث بتاع الديك، تراك ٩٥"
   }
  }
 ]
};;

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
   "en": "Chores, and what you can do",
   "ar": "الشغل في البيت، واللي تقدر تعمله"
  }
 },
 "pass": 0.7,
 "marks": [
  "chores",
  "how often",
  "can",
  "can't",
  "make my bed",
  "wash the dishes"
 ],
 "readingTitle": {
  "en": "The conversation: after the visitor",
  "ar": "المحادثة: بعد الزائر"
 },
 "errorNote": {
  "en": "This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.",
  "ar": "ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني."
 },
 "vocab": [
  {
   "en": "chores",
   "ar": "شغل البيت",
   "pct": 100,
   "ex": "I do my chores every day.",
   "def": "The small jobs you do at home.",
   "src": "session"
  },
  {
   "en": "make my bed",
   "ar": "أرتب سريري",
   "pct": 100,
   "ex": "I make my bed every morning.",
   "def": "To tidy the bed after you get up.",
   "src": "session"
  },
  {
   "en": "wash the dishes",
   "ar": "أغسل الأطباق",
   "pct": 100,
   "ex": "I wash the dishes after dinner.",
   "def": "To clean the plates and cups.",
   "src": "session"
  },
  {
   "en": "help at home",
   "ar": "أساعد في البيت",
   "pct": 100,
   "ex": "I help at home twice a week.",
   "def": "To do some of the work in the house.",
   "src": "session"
  },
  {
   "en": "how often",
   "ar": "كل قد إيه",
   "pct": 100,
   "ex": "How often do you wash the dishes?",
   "def": "The question about the number of times.",
   "src": "session"
  },
  {
   "en": "can",
   "ar": "يقدر",
   "pct": 100,
   "ex": "I can cook.",
   "def": "Says you are able to do something. It never changes.",
   "src": "session"
  },
  {
   "en": "can't",
   "ar": "مش قادر",
   "pct": 100,
   "ex": "I can't iron.",
   "def": "Cannot, in the short form.",
   "src": "session"
  },
  {
   "en": "iron",
   "ar": "يكوي",
   "pct": 100,
   "ex": "She can iron a shirt in five minutes.",
   "def": "To make clothes flat with a hot iron.",
   "src": "session"
  }
 ],
 "quiz": [
  {
   "id": "p1",
   "q": "\"I ___ my bed every morning.\"",
   "o": [
    "make",
    "do",
    "take",
    "wash"
   ],
   "a": 0,
   "why": {
    "en": "You make your bed.",
    "ar": "بتعمل سريرك بـ make."
   }
  },
  {
   "id": "p2",
   "q": "\"I ___ the dishes after dinner.\"",
   "o": [
    "wash",
    "make",
    "do",
    "clean"
   ],
   "a": 0,
   "why": {
    "en": "You wash the dishes.",
    "ar": "بتغسل الأطباق بـ wash."
   }
  },
  {
   "id": "p3",
   "q": "\"___ often do you help at home?\"",
   "o": [
    "How",
    "What",
    "Which",
    "Who"
   ],
   "a": 0,
   "why": {
    "en": "The question is how often.",
    "ar": "السؤال هو how often."
   }
  },
  {
   "id": "p4",
   "q": "\"I ___ cook, but I can't iron.\"",
   "o": [
    "can",
    "can to",
    "am can",
    "cans"
   ],
   "a": 0,
   "why": {
    "en": "Can never changes and takes no to after it.",
    "ar": "can ما بتتغيرش ومش بتاخد to بعدها."
   }
  },
  {
   "id": "p5",
   "q": "\"She ___ swim, so she never goes to the pool.\"",
   "o": [
    "can't",
    "don't",
    "isn't",
    "not"
   ],
   "a": 0,
   "why": {
    "en": "The negative of can is can't.",
    "ar": "نفي can هو can't."
   }
  }
 ],
 "dialogue": [
  {
   "who": "Nadia",
   "text": "Do you help at home?",
   "ar": "بتساعد في البيت؟",
   "audio": "prep-eb5s3-s01.mp3"
  },
  {
   "who": "Youssef",
   "text": "I do. I make my bed every morning, and I wash the dishes after dinner.",
   "ar": "بساعد. بعمل سريري كل صباح، وبغسل الأطباق بعد العشا.",
   "audio": "prep-eb5s3-s02.mp3"
  },
  {
   "who": "Nadia",
   "text": "How often do you wash the dishes?",
   "ar": "بتغسل الأطباق كل قد إيه؟",
   "audio": "prep-eb5s3-s03.mp3"
  },
  {
   "who": "Youssef",
   "text": "Every day, but my sister never does. She can cook, though, so she cooks and I clean.",
   "ar": "كل يوم، بس أختي عمرها ما بتعملها. هي بتعرف تطبخ، فبتطبخ وأنا بنضف.",
   "audio": "prep-eb5s3-s04.mp3"
  },
  {
   "who": "Nadia",
   "text": "I can't cook at all. I can only make tea.",
   "ar": "أنا مش بعرف أطبخ خالص. بعرف أعمل شاي بس.",
   "audio": "prep-eb5s3-s05.mp3"
  },
  {
   "who": "Youssef",
   "text": "Then you wash the dishes and I cook. That is fair.",
   "ar": "يبقى تغسلي الأطباق وأنا أطبخ. ده عدل.",
   "audio": "prep-eb5s3-s06.mp3"
  }
 ],
 "readQ": {
  "q": "Who does the cooking at Youssef's home, and who cleans?",
  "o": [
   "His sister cooks and he cleans",
   "He cooks and his sister cleans",
   "His mother does both",
   "Nobody cooks"
  ],
  "a": 0,
  "why": {
   "en": "He says his sister can cook, so she cooks and he cleans.",
   "ar": "بيقول إن أخته بتعرف تطبخ، فهي بتطبخ وهو بينضف."
  }
 },
 "dialoguePending": false,
 "wordsAudio": false,
 "video": {
  "file": "eb5s3-prep.mp4",
  "poster": "eb5s3-prep-poster.webp",
  "covers": [
   {
    "en": "the title: before Session 4, chores and can",
    "ar": "العنوان: قبل الجلسة ٤، شغل البيت و can"
   },
   {
    "en": "the chores take the plain verb",
    "ar": "شغل البيت بياخد الفعل في أصله"
   },
   {
    "en": "how often, with always and sometimes",
    "ar": "how often، مع always و sometimes"
   },
   {
    "en": "can for ability",
    "ar": "can للقدرة"
   },
   {
    "en": "can never changes, and no to after it",
    "ar": "can ما بتتغيرش، ومن غير to بعدها"
   },
   {
    "en": "bring three sentences about your chores",
    "ar": "هات تلات جمل عن شغلك في البيت"
   }
  ]
 },
 "videoQs": [
  {
   "id": "v1",
   "q": "Which word says you are able to do something?",
   "o": [
    "Can",
    "Do",
    "Are",
    "Have"
   ],
   "a": 0,
   "why": {
    "en": "The video says can says you are able to do something.",
    "ar": "الفيديو بيقول can معناها إنك قادر تعمل حاجة."
   }
  },
  {
   "id": "v2",
   "q": "Does can change with he or she?",
   "o": [
    "No, it never changes",
    "Yes, it becomes cans",
    "Yes, it becomes can to",
    "Only in questions"
   ],
   "a": 0,
   "why": {
    "en": "The video says can never changes: he can, not he cans.",
    "ar": "الفيديو بيقول can ما بتتغيرش: he can، مش he cans."
   }
  },
  {
   "id": "v3",
   "q": "What comes after can?",
   "o": [
    "The plain verb, with no to",
    "The verb with to",
    "The verb with -ing",
    "The verb with -s"
   ],
   "a": 0,
   "why": {
    "en": "The video says the verb after can has no to.",
    "ar": "الفيديو بيقول الفعل بعد can من غير to."
   }
  },
  {
   "id": "v4",
   "q": "What does the video ask you to bring?",
   "o": [
    "Three sentences about your chores, and one thing you can do",
    "A list of ten chores",
    "A photograph of your room",
    "A recorded voice note"
   ],
   "a": 0,
   "why": {
    "en": "It asks for three sentences and one thing you can do at home.",
    "ar": "بيطلب تلات جمل وحاجة واحدة تقدر تعملها في البيت."
   }
  }
 ]
};
