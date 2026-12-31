/* EB5 Session 5 - My style: describing people.
   The deck is "EB5-Session5-COMPLETE.pptx", 21 slides, Unit 8 "My style", Metro
   Student Book pp. 89 to 92: the Wanted poster and the two player descriptions
   on p.90 with tracks 97 and 98, the has / is box, the red-carpet listening on
   p.91 with track 99, the reading on p.92 with track 100, workbook practice on
   W11, the guess-who role-play, the who-is-it game, eight conversation questions
   and a 4-5 sentence writing task.
   The reading here is our own, about four people who look different now, because
   the deck's is about six real celebrities. The listening is the session's own
   (104.90 s), with six slow shadow clips and the preparation video for Session 6
   (six cards). The script they came from is audio-scripts/eb5s5.txt.
   Session 4 is not built: its deck will not open, and the preparation that
   introduces Session 5 lives in Session 4's page, so that preparation is missing
   until Session 4 lands. Reported, not written around.
   The audio is recorded and wired: the listening, the six slow clips, the
   preparation video, its poster and its six dialogue clips.
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'eb5s5';
window.SESSION_N = 5;

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];

window.STUDY = [
 {
  "id": "objectives",
  "type": "class",
  "src": "deck p.89, unit 8",
  "title": {
   "en": "What this session does",
   "ar": "الجلسة دي بتعمل إيه"
  },
  "lead": {
   "en": "The deck's own unit opener: Unit 8, My style. Book pages 89 to 92.",
   "ar": "افتتاحية الوحدة في الديك: الوحدة ٨، My style. صفحات ٨٩ لـ٩٢."
  },
  "ask": [
   "Describe a person: height, hair, eyes, and glasses.",
   "Use has for hair and eyes, and is for height and age.",
   "Follow a description in a recording and find the person it describes.",
   "Read about people who look different now, and say what changed."
  ],
  "tell": [
   {
    "en": "By the end you describe a person so exactly that somebody else can pick them out of a group of six.",
    "ar": "في الآخر بتوصف شخص بدقة تخلي حد تاني يختاره من ستة."
   }
  ]
 },
 {
  "id": "hasis",
  "type": "grammar",
  "src": "deck p.90, the has / is box, tracks 97 and 98",
  "title": {
   "en": "Has or is?",
   "ar": "has ولا is؟"
  },
  "lead": {
   "en": "The deck's own box: has for hair and eyes, is for height and age. Then four questions under this card.",
   "ar": "صندوق الديك: has للشعر والعينين، و is للطول والسن. وبعدين أربع أسئلة تحت الكارت."
  },
  "rows": [
   {
    "q": "He has short hair.",
    "a": "Hair takes has: has short, long, curly or straight hair."
   },
   {
    "q": "He is short.",
    "a": "Height takes is: is tall, is short, is very tall."
   },
   {
    "q": "She has blue eyes.",
    "a": "Eyes take has, with a colour."
   },
   {
    "q": "He is thirteen.",
    "a": "Age takes is."
   }
  ],
  "qs": [
   {
    "id": "s1",
    "q": "\"She ___ long, dark hair.\"",
    "o": [
     "has",
     "is",
     "have",
     "are"
    ],
    "a": 0,
    "why": {
     "en": "Hair takes has, and she takes has too.",
     "ar": "الشعر بياخد has، و she كمان بتاخد has."
    }
   },
   {
    "id": "s2",
    "q": "\"He ___ very tall.\"",
    "o": [
     "is",
     "has",
     "have",
     "are"
    ],
    "a": 0,
    "why": {
     "en": "Height takes is.",
     "ar": "الطول بياخد is."
    }
   },
   {
    "id": "s3",
    "q": "\"They ___ brown eyes.\"",
    "o": [
     "have",
     "has",
     "is",
     "are"
    ],
    "a": 0,
    "why": {
     "en": "They takes have, and eyes take have.",
     "ar": "they بتاخد have، والعينين بتاخدوا have."
    }
   },
   {
    "id": "s4",
    "q": "\"My sister ___ glasses.\"",
    "o": [
     "wears",
     "is",
     "are",
     "wear"
    ],
    "a": 0,
    "why": {
     "en": "You wear glasses, and she takes wears.",
     "ar": "بتلبس نضارة، و she بتاخد wears."
    }
   }
  ],
  "rules": [
   {
    "en": "Hair and eyes take has or have, with a colour and a shape.",
    "ar": "الشعر والعينين بياخدوا has أو have، مع لون وشكل."
   },
   {
    "en": "Height, age and size take is.",
    "ar": "الطول والسن والحجم بياخدوا is."
   },
   {
    "en": "Glasses take wear: she wears glasses, and today she is wearing them.",
    "ar": "النضارة بتاخد wear: she wears glasses، والنهاردة she is wearing them."
   }
  ]
 },
 {
  "id": "players",
  "type": "class",
  "src": "deck p.90, exercise 2",
  "title": {
   "en": "The two player descriptions",
   "ar": "وصف اللاعبين الاتنين"
  },
  "lead": {
   "en": "The deck's own two descriptions, with the gaps open. Complete each one, then describe somebody in the room the same way.",
   "ar": "وصفين الديك، والفراغات مفتوحة. كمّل كل واحد، وبعدين اوصف حد في الأوضة بنفس الطريقة."
  },
  "ask": [
   "Player 1: tall or short, hair long or short, curly or straight, eyes, glasses.",
   "Player 2: the same five things, and one thing he is wearing.",
   "Which description is easier to guess from, and why?"
  ],
  "tell": [
   {
    "en": "Use has for the hair and the eyes, is for the height, and wears for the glasses and the clothes.",
    "ar": "استخدم has للشعر والعينين، و is للطول، و wears للنضارة والهدوم."
   }
  ]
 },
 {
  "id": "carpet",
  "type": "class",
  "src": "deck p.91, listening, track 99",
  "title": {
   "en": "Before you listen",
   "ar": "قبل ما تسمع"
  },
  "lead": {
   "en": "The deck's own listening lead-in. Our recording is a school style show rather than a red carpet, and the questions are the same.",
   "ar": "تمهيد الاستماع في الديك. تسجيلنا عرض أزياء في المدرسة مش سجادة حمرا، والأسئلة هي هي."
  },
  "ask": [
   "Where are the people?",
   "How many people are described, and how many are in the hall?"
  ],
  "tell": [
   {
    "en": "Answer after the first listening, then listen again and check.",
    "ar": "جاوب بعد أول سماع، وبعدين اسمع تاني واتأكد."
   }
  ]
 },
 {
  "id": "whoisit",
  "type": "game",
  "src": "deck game, who is it",
  "title": {
   "en": "Game: who is it, scored",
   "ar": "لعبة: مين ده، بدرجات"
  },
  "lead": {
   "en": "The deck's game becomes a scored task. A description appears, and you choose which of the four people it describes.",
   "ar": "لعبة الديك بقت مهمة بدرجات. بيظهر وصف، وبتختار مين من الأربعة اللي الوصف بيوصفه."
  },
  "rules": {
   "en": "Six descriptions, one point each. Check the hair, the eyes, the height and the glasses before you choose.",
   "ar": "ست أوصاف، نقطة لكل واحد. بص على الشعر والعينين والطول والنضارة قبل ما تختار."
  },
  "qs": [
   {
    "q": "She has long, blond, straight hair, blue eyes, glasses, and she is tall.",
    "a": "Player 1",
    "why": {
     "en": "That is Player 1 exactly.",
     "ar": "ده Player 1 بالظبط."
    }
   },
   {
    "q": "He has short, dark, curly hair, brown eyes, no glasses, and he is short.",
    "a": "Player 2",
    "why": {
     "en": "That is Player 2.",
     "ar": "ده Player 2."
    }
   },
   {
    "q": "He is very tall, has long black hair and glasses.",
    "a": "Big Johnny",
    "why": {
     "en": "The tall one with long black hair and glasses is Big Johnny.",
     "ar": "الطويل اللي شعره أسود طويل وعنده نضارة هو Big Johnny."
    }
   },
   {
    "q": "She is short, has short red hair and no glasses.",
    "a": "Sara",
    "why": {
     "en": "Short red hair and no glasses is Sara.",
     "ar": "الشعر الأحمر القصير ومن غير نضارة = Sara."
    }
   },
   {
    "q": "He has a beard and short dark hair.",
    "a": "the man at the door",
    "why": {
     "en": "The beard belongs to the man at the door.",
     "ar": "الدقن بتاعة الراجل اللي على الباب."
    }
   },
   {
    "q": "She has very long red hair and she is the tallest woman in the family.",
    "a": "Hoda's sister",
    "why": {
     "en": "That is Hoda's sister.",
     "ar": "دي أخت هدى."
    }
   }
  ]
 },
 {
  "id": "home",
  "type": "home",
  "src": "deck p.92, writing task",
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
      "en": "Words: the twelve describing words of the session, each one in a sentence about a person you know.",
      "ar": "كلمات: الاتناشر كلمة بتوع الوصف، كل واحدة في جملة عن حد تعرفه."
     },
     {
      "en": "Write four sentences about somebody in your family, with has, is and wears.",
      "ar": "اكتب أربع جمل عن حد في عيلتك، بـ has و is و wears."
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
      "en": "Write the 4-5 sentences from the writing part about a fictional person.",
      "ar": "اكتب الـ٤-٥ جمل بتوع جزء الكتابة عن شخص متخيل."
     },
     {
      "en": "Describe two people in a photograph so exactly that somebody can point to them.",
      "ar": "اوصف اتنين في صورة بدقة تخلي حد يشاور عليهم."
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
  "en": "Has and is, and the words of description",
  "ar": "has و is، وكلمات الوصف"
 },
 "gBody": {
  "en": "Every item here tests the session's own grammar: has for hair and eyes, is for height, wear for glasses, the present continuous for what somebody is wearing now, and the question forms.",
  "ar": "كل سؤال هنا على قواعد الجلسة: has للشعر والعينين، و is للطول، و wear للنضارة، والمستمر لللي لابسه دلوقتي، وصيغ السؤال."
 },
 "vIntro": {
  "en": "Describing people, in new sentences",
  "ar": "وصف الناس، في جمل جديدة"
 },
 "vBody": {
  "en": "Every item here tests one of the session's own words: curly, straight, blond, dark, glasses, eyes, short, tallest, beard, show, presenter and medium height, in sentences that are not the lecture's.",
  "ar": "كل سؤال هنا على كلمة من كلمات الجلسة: curly و straight و blond و dark و glasses و eyes و short و tallest و beard و show و presenter و medium height، في جمل مش بتاعة المحاضرة."
 },
 "bank": [
  {
   "id": "g1",
   "kind": "mc",
   "ctx": "Hair",
   "q": "\"She ___ long, dark hair.\"",
   "o": [
    "has",
    "is",
    "have",
    "are"
   ],
   "a": 0,
   "why": "Hair takes has.",
   "ar": "الشعر بياخد has.",
   "w": [
    "",
    "Is is for height or age.",
    "Have goes with I, you, we and they.",
    "Are is for the plural of be."
   ]
  },
  {
   "id": "g2",
   "kind": "mc",
   "ctx": "Height",
   "q": "\"He ___ very tall.\"",
   "o": [
    "is",
    "has",
    "have",
    "are"
   ],
   "a": 0,
   "why": "Height takes is.",
   "ar": "الطول بياخد is.",
   "w": [
    "",
    "Has is for hair and eyes.",
    "Have goes with I, you, we and they.",
    "Are is for the plural of be."
   ]
  },
  {
   "id": "g3",
   "kind": "mc",
   "ctx": "Eyes",
   "q": "\"They ___ brown eyes.\"",
   "o": [
    "have",
    "has",
    "is",
    "are"
   ],
   "a": 0,
   "why": "They takes have.",
   "ar": "they بتاخد have.",
   "w": [
    "",
    "Has goes with he, she and it.",
    "Is is for height.",
    "Are is for the plural of be."
   ]
  },
  {
   "id": "g4",
   "kind": "mc",
   "ctx": "Glasses",
   "q": "\"My sister ___ glasses for reading.\"",
   "o": [
    "wears",
    "is",
    "are",
    "wear"
   ],
   "a": 0,
   "why": "She takes wears.",
   "ar": "she بتاخد wears.",
   "w": [
    "",
    "Is needs an -ing form after it here.",
    "Are is for the plural of be.",
    "Wear goes with I, you, we and they."
   ]
  },
  {
   "id": "g5",
   "kind": "mc",
   "ctx": "The present continuous",
   "q": "\"Look, she ___ a blue jacket today.\"",
   "o": [
    "is wearing",
    "wears",
    "wear",
    "has wearing"
   ],
   "a": 0,
   "why": "Today is now, so the present continuous.",
   "ar": "النهاردة = دلوقتي، فالمستمر.",
   "w": [
    "",
    "Wears is the simple, for a habit.",
    "Wear goes with I, you, we and they.",
    "Has wearing is not a form."
   ]
  },
  {
   "id": "g6",
   "kind": "mc",
   "ctx": "The question about looks",
   "q": "\"What ___ he look like?\"",
   "o": [
    "does",
    "do",
    "is",
    "has"
   ],
   "a": 0,
   "why": "He takes does in the question.",
   "ar": "he بتاخد does في السؤال.",
   "w": [
    "",
    "Do goes with I, you, we and they.",
    "Is needs an -ing form.",
    "Has needs a third form."
   ]
  },
  {
   "id": "g7",
   "kind": "mc",
   "ctx": "The question about hair",
   "q": "\"What colour ___ her hair?\"",
   "o": [
    "is",
    "are",
    "does",
    "has"
   ],
   "a": 0,
   "why": "Hair is singular here, so is.",
   "ar": "الشعر مفرد هنا، فبياخد is.",
   "w": [
    "",
    "Are is for a plural.",
    "Does needs a plain verb after it.",
    "Has is a different verb."
   ]
  },
  {
   "id": "g8",
   "kind": "mc",
   "ctx": "The opposite of tall",
   "q": "\"He is not tall. He is ___.\"",
   "o": [
    "short",
    "long",
    "small",
    "little"
   ],
   "a": 0,
   "why": "The opposite of tall is short.",
   "ar": "عكس tall هو short.",
   "w": [
    "",
    "Long is for hair, not for a person's height.",
    "Small is for things.",
    "Little is for things or children."
   ]
  },
  {
   "id": "g9",
   "kind": "mc",
   "ctx": "The opposite of curly",
   "q": "\"Her hair is not curly. It is ___.\"",
   "o": [
    "straight",
    "long",
    "blond",
    "dark"
   ],
   "a": 0,
   "why": "The opposite of curly is straight.",
   "ar": "عكس curly هو straight.",
   "w": [
    "",
    "Long is about length.",
    "Blond is a colour.",
    "Dark is a colour."
   ]
  },
  {
   "id": "g10",
   "kind": "mc",
   "ctx": "The colour",
   "q": "\"He has ___ hair, the colour of sand.\"",
   "o": [
    "blond",
    "straight",
    "curly",
    "short"
   ],
   "a": 0,
   "why": "Blond is the colour of sand.",
   "ar": "blond هو لون الرمل.",
   "w": [
    "",
    "Straight is a shape.",
    "Curly is a shape.",
    "Short is a length."
   ]
  },
  {
   "id": "g11",
   "kind": "mc",
   "ctx": "The plural of a pair",
   "q": "\"She is wearing a pair of ___.\"",
   "o": [
    "glasses",
    "glass",
    "a glass",
    "glasses pair"
   ],
   "a": 0,
   "why": "A pair of glasses is the phrase.",
   "ar": "التعبير هو a pair of glasses.",
   "w": [
    "",
    "Glass is the material.",
    "A glass is a drinking glass.",
    "Glasses pair is not a phrase."
   ]
  },
  {
   "id": "g12",
   "kind": "mc",
   "ctx": "The comparison",
   "q": "\"He is the ___ boy in the class: nobody is taller.\"",
   "o": [
    "tallest",
    "taller",
    "tall",
    "most tall"
   ],
   "a": 0,
   "why": "The superlative of tall is tallest.",
   "ar": "أعلى درجة من tall هي tallest.",
   "w": [
    "",
    "Taller compares two people.",
    "Tall is the simple adjective.",
    "Most tall is not a form."
   ]
  },
  {
   "id": "v1",
   "kind": "mc",
   "ctx": "The hair that is not straight",
   "q": "\"She has ___ hair, in small circles.\"",
   "o": [
    "curly",
    "straight",
    "long",
    "blond"
   ],
   "a": 0,
   "why": "Curly hair is in circles.",
   "ar": "الشعر المجعد في دوائر.",
   "w": [
    "",
    "Straight hair has no curves.",
    "Long is about length.",
    "Blond is a colour."
   ]
  },
  {
   "id": "v2",
   "kind": "mc",
   "ctx": "The hair that has no curves",
   "q": "\"His hair is short and ___.\"",
   "o": [
    "straight",
    "curly",
    "blond",
    "dark"
   ],
   "a": 0,
   "why": "Straight hair has no curves.",
   "ar": "الشعر الناعم مفيش فيه انحناء.",
   "w": [
    "",
    "Curly is the opposite.",
    "Blond is a colour.",
    "Dark is a colour."
   ]
  },
  {
   "id": "v3",
   "kind": "mc",
   "ctx": "The light colour",
   "q": "\"Her hair is ___ , almost white in the sun.\"",
   "o": [
    "blond",
    "dark",
    "red",
    "black"
   ],
   "a": 0,
   "why": "Blond is the light colour.",
   "ar": "blond هو اللون الفاتح.",
   "w": [
    "",
    "Dark is the opposite.",
    "Red is another colour.",
    "Black is the darkest."
   ]
  },
  {
   "id": "v4",
   "kind": "mc",
   "ctx": "The opposite of blond",
   "q": "\"He has ___ hair, almost black.\"",
   "o": [
    "dark",
    "blond",
    "straight",
    "long"
   ],
   "a": 0,
   "why": "Dark is the opposite of blond.",
   "ar": "dark عكس blond.",
   "w": [
    "",
    "Blond is the light colour.",
    "Straight is a shape.",
    "Long is a length."
   ]
  },
  {
   "id": "v5",
   "kind": "mc",
   "ctx": "What you wear to see better",
   "q": "\"She wears ___ , so she can read the board.\"",
   "o": [
    "glasses",
    "a glass",
    "glass",
    "glasses pair"
   ],
   "a": 0,
   "why": "You wear glasses to see better.",
   "ar": "بتلبس نضارة عشان تشوف أحسن.",
   "w": [
    "",
    "A glass is for drinking.",
    "Glass is the material.",
    "Glasses pair is not a phrase."
   ]
  },
  {
   "id": "v6",
   "kind": "mc",
   "ctx": "The part of the face for seeing",
   "q": "\"He has brown ___.\"",
   "o": [
    "eyes",
    "ears",
    "hands",
    "feet"
   ],
   "a": 0,
   "why": "You see with your eyes.",
   "ar": "بتشوف بعينيك.",
   "w": [
    "",
    "Ears are for hearing.",
    "Hands are for holding.",
    "Feet are for walking."
   ]
  },
  {
   "id": "v7",
   "kind": "mc",
   "ctx": "A person who is not tall",
   "q": "\"He is ___, so he sits at the front.\"",
   "o": [
    "short",
    "long",
    "small",
    "narrow"
   ],
   "a": 0,
   "why": "Short is the opposite of tall for a person.",
   "ar": "short عكس tall للشخص.",
   "w": [
    "",
    "Long is for hair or objects.",
    "Small is for things.",
    "Narrow is for width."
   ]
  },
  {
   "id": "v8",
   "kind": "mc",
   "ctx": "A person who is above the others",
   "q": "\"She is the ___ girl in the class.\"",
   "o": [
    "tallest",
    "shortest",
    "longest",
    "biggest"
   ],
   "a": 0,
   "why": "The superlative of tall is tallest.",
   "ar": "أعلى درجة من tall هي tallest.",
   "w": [
    "",
    "Shortest is the opposite.",
    "Longest is for objects.",
    "Biggest is for size, not height."
   ]
  },
  {
   "id": "v9",
   "kind": "mc",
   "ctx": "The hair on a man's face",
   "q": "\"The man at the door has a ___ .\"",
   "o": [
    "beard",
    "moustache only",
    "hair cut",
    "glasses"
   ],
   "a": 0,
   "why": "A beard is the hair on the chin and cheeks.",
   "ar": "الدقن هي شعر الوش.",
   "w": [
    "",
    "A moustache is only above the mouth.",
    "A haircut is not hair on the face.",
    "Glasses are not hair."
   ]
  },
  {
   "id": "v10",
   "kind": "mc",
   "ctx": "The style show",
   "q": "\"The ___ started at ten, and the hall was full.\"",
   "o": [
    "show",
    "shop",
    "class",
    "game"
   ],
   "a": 0,
   "why": "A show is when people present something to an audience.",
   "ar": "العرض هو لما ناس بتقدم حاجة لجمهور.",
   "w": [
    "",
    "A shop is where you buy.",
    "A class is a lesson.",
    "A game is played."
   ]
  },
  {
   "id": "v11",
   "kind": "mc",
   "ctx": "The person who presents",
   "q": "\"The ___ said the next model was coming out.\"",
   "o": [
    "presenter",
    "player",
    "pupil",
    "driver"
   ],
   "a": 0,
   "why": "The presenter speaks to the audience.",
   "ar": "المقدم هو اللي بيكلم الجمهور.",
   "w": [
    "",
    "A player plays a game.",
    "A pupil is a student.",
    "A driver drives."
   ]
  },
  {
   "id": "v12",
   "kind": "mc",
   "ctx": "In the middle, neither tall nor short",
   "q": "\"She is not tall and she is not short. She is ___ height.\"",
   "o": [
    "medium",
    "middle of",
    "average of",
    "normal of"
   ],
   "a": 0,
   "why": "Medium height is the phrase.",
   "ar": "medium height هو التعبير.",
   "w": [
    "",
    "Middle of needs a noun after it.",
    "Average of needs a noun after it.",
    "Normal of is not a phrase."
   ]
  }
 ],
 "audios": [
  {
   "file": "eb5s5-vocab-97.mp3",
   "label": {
    "en": "The deck's wanted poster, track 97",
    "ar": "بوستر المطلوب بتاع الديك، تراك ٩٧"
   }
  },
  {
   "file": "eb5s5-vocab-98.mp3",
   "label": {
    "en": "The deck's player description, track 98",
    "ar": "وصف اللاعب بتاع الديك، تراك ٩٨"
   }
  }
 ]
};;

window.LISTEN = {
 "title": {
  "en": "Listening: find Vince and Sandra",
  "ar": "الاستماع: دور على فينس وساندرا"
 },
 "lead": {
  "en": "Two friends look at a magazine and describe two people until they find them: Vince Cornwell, a singer, and Sandra West, who is on TV. 93.46 seconds. Listen once for the whole thing, then answer.",
  "ar": "صاحبان بيبصوا على مجلة وبيوصفوا شخصين لحد ما يلاقوهم: فينس كورنويل المطرب، وساندرا ويست اللي على التليفزيون. ٩٣٫٤٦ ثانية. اسمع مرة كاملة، وبعدين جاوب."
 },
 "src": {
  "en": "The deck's own recording, slides 8 and 9, track 99. Nothing was re-recorded. Book reference: Metro Student Book, page 91, track 99.",
  "ar": "تسجيل الديك نفسه، سلايد ٨ و٩، تراك ٩٩. مفيش حاجة اتسجلت تاني. مرجع الكتاب: Metro Student Book، صفحة ٩١، تراك ٩٩."
 },
 "people": {
  "Narrator": {
   "en": "The narrator",
   "ar": "الراوي"
  },
  "A": {
   "en": "A, looking at the magazine",
   "ar": "أ، بيبص على المجلة"
  },
  "B": {
   "en": "B, describing the people",
   "ar": "ب، بيوصف الناس"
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
    "en": "The deck asks you to find Vince Cornwell and Sandra West and write the letter. Before you hear it, look at the two descriptions on the card: one singer, one TV presenter.",
    "ar": "الديك بيطلب تلاقي فينس كورنويل وساندرا ويست وتكتب الحرف. قبل ما تسمع، بص على الوصفين على الكارت: مطرب واحد، ومذيعة واحدة."
   },
   "phrase": "He has glasses, and he's very tall.",
   "line": "l12",
   "say": {
    "start": 36.69,
    "end": 40.65
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Describing a person",
    "ar": "وصف شخص"
   },
   "body": {
    "en": "Both descriptions use has and the same order: hair, then glasses or a bracelet, then height. Listen for that order and you will find each person before the recording names them.",
    "ar": "الوصفين بيستخدموا has وبنفس الترتيب: الشعر، وبعدها نضارة أو إسورة، وبعدها الطول. اسمع الترتيب ده وهتلاقي كل واحد قبل ما التسجيل يقول اسمه."
   },
   "phrase": "She has a big bracelet and sunglasses.",
   "line": "l25",
   "say": {
    "start": 78.32,
    "end": 81.88
   }
  }
 ],
 "dlg": {
  "audio": "eb5s5-listen-99.mp3",
  "lines": [
   {
    "id": "l01",
    "who": "Narrator",
    "start": 0.0,
    "end": 8.54,
    "en": "Track 99. Unit 8 listening, exercises two and three.",
    "ar": "تراك ٩٩. الوحدة ٨ استماع، تمرين اتنين وتلاتة."
   },
   {
    "id": "l02",
    "who": "A",
    "start": 8.54,
    "end": 11.5,
    "en": "Look. It's Vince Cornwell.",
    "ar": "بص. ده فينس كورنويل."
   },
   {
    "id": "l03",
    "who": "B",
    "start": 11.5,
    "end": 14.54,
    "en": "Who? Vince Cornwell?",
    "ar": "مين؟ فينس كورنويل؟"
   },
   {
    "id": "l04",
    "who": "B",
    "start": 14.54,
    "end": 16.37,
    "en": "He's the singer in that new Australian band.",
    "ar": "هو المطرب في الفرقة الأسترالية الجديدة دي."
   },
   {
    "id": "l05",
    "who": "A",
    "start": 16.37,
    "end": 20.84,
    "en": "You mean Bee Band?",
    "ar": "قصدك بي باند؟"
   },
   {
    "id": "l06",
    "who": "B",
    "start": 20.84,
    "end": 23.76,
    "en": "Huh. They're boring.",
    "ar": "هم. هما مملين."
   },
   {
    "id": "l07",
    "who": "A",
    "start": 23.76,
    "end": 26.13,
    "en": "Maybe. But Vince Cornwell's cute.",
    "ar": "يمكن. بس فينس كورنويل لطيف."
   },
   {
    "id": "l08",
    "who": "A",
    "start": 26.13,
    "end": 30.48,
    "en": "Is he the guy with the long hair?",
    "ar": "هو الراجل اللي شعره طويل؟"
   },
   {
    "id": "l09",
    "who": "B",
    "start": 30.48,
    "end": 32.18,
    "en": "No.",
    "ar": "لأ."
   },
   {
    "id": "l10",
    "who": "B",
    "start": 32.18,
    "end": 35.28,
    "en": "Vince Cornwell is the guy with the jeans.",
    "ar": "فينس كورنويل هو اللي لابس الجينز."
   },
   {
    "id": "l11",
    "who": "B",
    "start": 35.28,
    "end": 36.69,
    "en": "He has short dark hair.",
    "ar": "شعره قصير وغامق."
   },
   {
    "id": "l12",
    "who": "B",
    "start": 36.69,
    "end": 40.65,
    "en": "He has glasses, and he's very tall.",
    "ar": "لابس نضارة، وهو طويل جدًا."
   },
   {
    "id": "l13",
    "who": "A",
    "start": 40.65,
    "end": 43.82,
    "en": "Okay. I can see him. Look.",
    "ar": "طيب. شايفه. بص."
   },
   {
    "id": "l14",
    "who": "A",
    "start": 43.82,
    "end": 48.51,
    "en": "There's Sandra West.",
    "ar": "دي ساندرا ويست."
   },
   {
    "id": "l15",
    "who": "B",
    "start": 48.51,
    "end": 51.07,
    "en": "Who's Sandra West?",
    "ar": "مين ساندرا ويست؟"
   },
   {
    "id": "l16",
    "who": "B",
    "start": 51.07,
    "end": 54.27,
    "en": "What? She's on TV.",
    "ar": "إيه؟ هي على التليفزيون."
   },
   {
    "id": "l17",
    "who": "B",
    "start": 54.27,
    "end": 58.21,
    "en": "She's funny. She's from the UK.",
    "ar": "هي مضحكة. وهي من إنجلترا."
   },
   {
    "id": "l18",
    "who": "A",
    "start": 58.21,
    "end": 60.94,
    "en": "Oh. Where is she?",
    "ar": "آه. هي فين؟"
   },
   {
    "id": "l19",
    "who": "B",
    "start": 60.94,
    "end": 64.2,
    "en": "She's there, next to Vince Cornwell.",
    "ar": "هي هناك، جنب فينس كورنويل."
   },
   {
    "id": "l20",
    "who": "A",
    "start": 64.2,
    "end": 68.62,
    "en": "Aha. Does she have blonde hair?",
    "ar": "آها. شعرها أصفر؟"
   },
   {
    "id": "l21",
    "who": "B",
    "start": 68.62,
    "end": 71.69,
    "en": "Yes. That's her.",
    "ar": "أيوه. دي هي."
   },
   {
    "id": "l22",
    "who": "B",
    "start": 71.69,
    "end": 72.95,
    "en": "I can see her.",
    "ar": "شايفها."
   },
   {
    "id": "l23",
    "who": "A",
    "start": 72.95,
    "end": 75.15,
    "en": "Does she have black jeans?",
    "ar": "لابسة جينز أسود؟"
   },
   {
    "id": "l24",
    "who": "B",
    "start": 75.15,
    "end": 78.32,
    "en": "No, she doesn't.",
    "ar": "لأ، مش لابسة."
   },
   {
    "id": "l25",
    "who": "B",
    "start": 78.32,
    "end": 81.88,
    "en": "She has a big bracelet and sunglasses.",
    "ar": "عندها إسورة كبيرة ونضارة شمس."
   },
   {
    "id": "l26",
    "who": "B",
    "start": 81.88,
    "end": 85.98,
    "en": "She's tall, and she's very pretty.",
    "ar": "هي طويلة، وهي جميلة جدًا."
   },
   {
    "id": "l27",
    "who": "B",
    "start": 85.98,
    "end": 88.8,
    "en": "She has long hair.",
    "ar": "شعرها طويل."
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "Who is Vince Cornwell?",
   "o": [
    "The singer in a new Australian band",
    "A TV presenter",
    "A football player",
    "A photographer"
   ],
   "a": 0,
   "why": {
    "en": "B says he is the singer in that new Australian band.",
    "ar": "ب بيقول إنه المطرب في الفرقة الأسترالية الجديدة."
   }
  },
  {
   "id": "q2",
   "q": "What does Vince Cornwell look like?",
   "o": [
    "Short dark hair and glasses",
    "Long blonde hair",
    "Short blonde hair and a bracelet",
    "Curly brown hair"
   ],
   "a": 0,
   "why": {
    "en": "He has short dark hair, glasses, and he is very tall.",
    "ar": "شعره قصير غامق، وبي لبس نضارة، وهو طويل جدًا."
   }
  },
  {
   "id": "q3",
   "q": "Which band do they talk about?",
   "o": [
    "Bee Band",
    "The Cornwells",
    "The Australian Two",
    "West Band"
   ],
   "a": 0,
   "why": {
    "en": "A asks You mean Bee Band?",
    "ar": "أ بيسأل: قصدك بي باند؟"
   }
  },
  {
   "id": "q4",
   "q": "Where is Sandra West from?",
   "o": [
    "The UK",
    "Australia",
    "The USA",
    "Canada"
   ],
   "a": 0,
   "why": {
    "en": "B says she is from the UK.",
    "ar": "ب بيقول إنها من إنجلترا."
   }
  },
  {
   "id": "q5",
   "q": "What colour is Sandra West's hair?",
   "o": [
    "Blonde",
    "Black",
    "Brown",
    "Red"
   ],
   "a": 0,
   "why": {
    "en": "A asks Does she have blonde hair? and B says yes.",
    "ar": "أ بيسأل شعرها أصفر؟ وب بيقول أيوه."
   }
  },
  {
   "id": "q6",
   "q": "What does Sandra West have?",
   "o": [
    "A big bracelet and sunglasses",
    "Glasses and a hat",
    "A big bag and a watch",
    "Short hair and jeans"
   ],
   "a": 0,
   "why": {
    "en": "She has a big bracelet and sunglasses, and she does not have black jeans.",
    "ar": "عندها إسورة كبيرة ونضارة شمس، ومش لابسة جينز أسود."
   }
  }
 ],
 "extraAudios": []
};;

window.SHADOW = {
 "audio": "eb5s5-listen-99.mp3",
 "minTakes": 1,
 "note": {
  "en": "Six lines from the deck's own recording, at their own timings in that file. Each slow clip is cut from the same recording and slowed to three quarters speed with the pitch kept, and each line also keeps its natural clip.",
  "ar": "ستة سطور من تسجيل الديك نفسه، بتوقيتاتها في الملف. كل نسخة بطيئة مقطوعة من نفس التسجيل ومبطأة لربع تلاتة مع الحفاظ على النبرة، وكل سطر معاه نسخته الطبيعية."
 },
 "lines": [
  {
   "id": "s01",
   "who": "A",
   "slow": "eb5s5-s01-slow.wav",
   "nat": "eb5s5-s01-nat.mp3",
   "start": 8.54,
   "end": 11.5,
   "text": "Look. It's Vince Cornwell.",
   "ar": "بص. ده فينس كورنويل.",
   "tip": {
    "en": "Two short sentences; the stress falls on the name.",
    "ar": "اسمع الإيقاع، وبعدين قولها معاه."
   }
  },
  {
   "id": "s02",
   "who": "B",
   "slow": "eb5s5-s02-slow.wav",
   "nat": "eb5s5-s02-nat.mp3",
   "start": 14.54,
   "end": 16.37,
   "text": "He's the singer in that new Australian band.",
   "ar": "هو المطرب في الفرقة الأسترالية الجديدة دي.",
   "tip": {
    "en": "Singer, then the whole phrase that new Australian band runs together.",
    "ar": "اسمع الإيقاع، وبعدين قولها معاه."
   }
  },
  {
   "id": "s03",
   "who": "B",
   "slow": "eb5s5-s03-slow.wav",
   "nat": "eb5s5-s03-nat.mp3",
   "start": 32.18,
   "end": 35.28,
   "text": "Vince Cornwell is the guy with the jeans.",
   "ar": "فينس كورنويل هو اللي لابس الجينز.",
   "tip": {
    "en": "The name first, then the guy with the jeans.",
    "ar": "اسمع الإيقاع، وبعدين قولها معاه."
   }
  },
  {
   "id": "s04",
   "who": "B",
   "slow": "eb5s5-s04-slow.wav",
   "nat": "eb5s5-s04-nat.mp3",
   "start": 36.69,
   "end": 40.65,
   "text": "He has glasses, and he's very tall.",
   "ar": "لابس نضارة، وهو طويل جدًا.",
   "tip": {
    "en": "Two halves joined by and; very tall takes the stress.",
    "ar": "اسمع الإيقاع، وبعدين قولها معاه."
   }
  },
  {
   "id": "s05",
   "who": "B",
   "slow": "eb5s5-s05-slow.wav",
   "nat": "eb5s5-s05-nat.mp3",
   "start": 60.94,
   "end": 64.2,
   "text": "She's there, next to Vince Cornwell.",
   "ar": "هي هناك، جنب فينس كورنويل.",
   "tip": {
    "en": "She's there, then next to, then the name.",
    "ar": "اسمع الإيقاع، وبعدين قولها معاه."
   }
  },
  {
   "id": "s06",
   "who": "B",
   "slow": "eb5s5-s06-slow.wav",
   "nat": "eb5s5-s06-nat.mp3",
   "start": 78.32,
   "end": 81.88,
   "text": "She has a big bracelet and sunglasses.",
   "ar": "عندها إسورة كبيرة ونضارة شمس.",
   "tip": {
    "en": "A big bracelet, then and sunglasses.",
    "ar": "اسمع الإيقاع، وبعدين قولها معاه."
   }
  }
 ]
};;

window.READING = {
 "title": {
  "en": "Reading: they're different now",
  "ar": "القراءة: شكلهم اتغير دلوقتي"
 },
 "lead": {
  "en": "Six famous people as children, from the deck's reading page: what they looked like, what they liked, and where they lived. Read, then answer.",
  "ar": "ست مشاهير وهما صغيرين، من صفحة القراءة بتاعة الديك: شكلهم كان إيه، وكانوا بيحبوا إيه، وكانوا عايشين فين. اقرا، وبعدين جاوب."
 },
 "src": {
  "en": "The deck's own recording, slides 10 and 11, track 100. The passage below follows the same facts. Book reference: Metro Student Book, page 92.",
  "ar": "تسجيل الديك نفسه، سلايد ١٠ و١١، تراك ١٠٠. النص تحت ماشي على نفس المعلومات. مرجع الكتاب: Metro Student Book، صفحة ٩٢."
 },
 "passage": [
  "They are different now. In this picture, Britney Spears is about twelve, with long blonde hair. She likes dancing and singing, and she is a big fan of Madonna. Orlando Bloom is seven in his school picture. He has short brown hair, he is British, but he can speak French, and his favourite football team is Manchester United.",
  "Cristiano Ronaldo is about three, with curly brown hair, and he plays football every day. He lives on Madeira, a Portuguese island in the Atlantic Ocean. Kate Winslet is thirteen in her picture, at the beach, with long blonde hair. Her parents are actors, she goes to a theatre school, and she is in a TV show called Shrinks.",
  "Lewis Hamilton is seven. He has short black hair and a happy face, he has a go-kart, and he is a big fan of Formula One motor racing. And Kate Moss? She is thirteen, with long brown hair. She loves music and she lives in London."
 ],
 "pass": 0.7,
 "personal": {
  "q": {
   "en": "Now write about yourself, in four sentences: your height, your hair, your eyes, and one thing about your face or your glasses that people notice first.",
   "ar": "اكتب عن نفسك في أربع جمل: طولك، وشعرك، وعينيك، وحاجة واحدة في وشك أو نضارتك الناس بتلاحظها الأول."
  },
  "model": {
   "en": "I am medium height, and I am the shortest in my family. I have short, dark, curly hair, and brown eyes. I wear glasses all the time, and they are black with a thin frame. People notice my glasses first, and then they notice that I am always smiling.",
   "ar": "أنا متوسط الطول، وأقصر واحد في عيلتي. شعري قصير غامق ومجعد، وعيني بني. بلبس نضارة دايمًا، وإطارها أسود رفيع. الناس بتلاحظ نضارتي الأول، وبعدين بتلاحظ إني دايمًا مبتسم."
  }
 },
 "qs": [
  {
   "id": "r1",
   "q": "How old is Britney Spears in the picture?",
   "o": [
    "About twelve",
    "Seven",
    "Thirteen",
    "Three"
   ],
   "a": 0,
   "why": {
    "en": "She is about twelve.",
    "ar": "عندها حوالي اتناشر سنة."
   }
  },
  {
   "id": "r2",
   "q": "What does Britney Spears like?",
   "o": [
    "Dancing and singing",
    "Football",
    "Motor racing",
    "Music in London"
   ],
   "a": 0,
   "why": {
    "en": "She likes dancing and singing, and she is a fan of Madonna.",
    "ar": "بتحب الرقص والغنا، وهي من معجبي مادونا."
   }
  },
  {
   "id": "r3",
   "q": "What can Orlando Bloom speak?",
   "o": [
    "French",
    "Spanish",
    "Portuguese",
    "Italian"
   ],
   "a": 0,
   "why": {
    "en": "He is British but he can speak French.",
    "ar": "هو بريطاني بس بيتكلم فرنساوي."
   }
  },
  {
   "id": "r4",
   "q": "Where does Cristiano Ronaldo live as a child?",
   "o": [
    "On Madeira",
    "In London",
    "In Manchester",
    "In Paris"
   ],
   "a": 0,
   "why": {
    "en": "He lives on Madeira, a Portuguese island.",
    "ar": "عايش في ماديرا، جزيرة برتغالية."
   }
  },
  {
   "id": "r5",
   "q": "What does Lewis Hamilton have?",
   "o": [
    "A go-kart",
    "A bike",
    "A guitar",
    "A football"
   ],
   "a": 0,
   "why": {
    "en": "He has a go-kart and he is a fan of Formula One.",
    "ar": "عنده عربية كارتينج وهو من معجبي الفورمولا ١."
   }
  },
  {
   "id": "r6",
   "q": "Where does Kate Moss live?",
   "o": [
    "In London",
    "On Madeira",
    "In Manchester",
    "In Manchester United"
   ],
   "a": 0,
   "why": {
    "en": "She lives in London.",
    "ar": "هي عايشة في لندن."
   }
  }
 ],
 "audio": "eb5s5-reading-100.mp3",
 "audioLabel": {
  "en": "The deck's reading page, track 100",
  "ar": "صفحة القراءة بتاع الديك، تراك ١٠٠"
 }
};;

window.WRITING = {
 "title": {
  "en": "Writing: a fictional person",
  "ar": "الكتابة: شخص متخيل"
 },
 "lead": {
  "en": "Write four or five short sentences about a fictional person, the way the deck asks: height, hair, eyes, and glasses or no glasses.",
  "ar": "اكتب أربع أو خمس جمل قصيرة عن شخص متخيل، زي ما الديك بيطلب: الطول، والشعر، والعينين، ونضارة ولا لأ."
 },
 "min": 30,
 "max": 60,
 "must": [
  "tall or short",
  "hair: long or short, curly or straight, and the colour",
  "eyes and their colour",
  "glasses or no glasses"
 ],
 "rubric": [
  "Four or five short sentences, each describing one thing.",
  "Has for the hair and the eyes, is for the height.",
  "The colour of the hair and the eyes is given.",
  "The last sentence says one thing the person always wears."
 ],
 "model": "This is Sara. She is tall, and she is the tallest in her class. She has long, curly, blond hair, and she has green eyes. She wears glasses, and they are black with a thin frame. She always wears a blue jacket, even in summer.",
 "checklist": [
  "Did you write four or five sentences?",
  "Is there a height with is?",
  "Is the hair described with has, a length, a shape and a colour?",
  "Is the last sentence about what the person always wears?"
 ]
};

window.SPEAKING = {
 "title": {
  "en": "Speaking: describe, and guess who",
  "ar": "التحدث: اوصف، وخمّن مين"
 },
 "lead": {
  "en": "One minute for each question. The last two are the deck's role-play, guess who, where you describe a fictional person and your partner asks questions.",
  "ar": "دقيقة لكل سؤال. آخر اتنين هما لعب الدور بتاع الديك، خمّن مين، وبتوصف شخص متخيل وزميلك بيسأل."
 },
 "need": 60,
 "prompts": [
  "What colour is your hair, and is it curly or straight?",
  "Are you tall, short, or medium height?",
  "Do you wear glasses, and when?",
  "Describe somebody in your family in three sentences.",
  "Role-play: think of a fictional person and describe them without saying the name. Your partner guesses.",
  "Role-play: ask three questions about your partner's person before you guess."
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
   "en": "Wh-questions and clothes",
   "ar": "أسئلة wh والهدوم"
  }
 },
 "pass": 0.7,
 "marks": [
  "what",
  "where",
  "when",
  "a pair of",
  "wearing"
 ],
 "readingTitle": {
  "en": "The conversation: what are you wearing?",
  "ar": "المحادثة: لابس إيه؟"
 },
 "errorNote": {
  "en": "This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.",
  "ar": "ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني."
 },
 "vocab": [
  {
   "en": "what",
   "ar": "إيه",
   "pct": 100,
   "ex": "What do you wear at school?",
   "def": "The question word for a thing.",
   "src": "session"
  },
  {
   "en": "where",
   "ar": "فين",
   "pct": 100,
   "ex": "Where do you buy your clothes?",
   "def": "The question word for a place.",
   "src": "session"
  },
  {
   "en": "when",
   "ar": "امتى",
   "pct": 100,
   "ex": "When does she wear a dress?",
   "def": "The question word for a time.",
   "src": "session"
  },
  {
   "en": "a pair of",
   "ar": "فردتين من",
   "pct": 100,
   "ex": "A pair of shoes.",
   "def": "Used for things that come in twos.",
   "src": "session"
  },
  {
   "en": "wearing",
   "ar": "لابس",
   "pct": 100,
   "ex": "She is wearing a blue jacket.",
   "def": "What somebody has on now.",
   "src": "session"
  },
  {
   "en": "jacket",
   "ar": "جاكيت",
   "pct": 100,
   "ex": "I wear my blue jacket at the weekend.",
   "def": "A short coat.",
   "src": "session"
  },
  {
   "en": "dress",
   "ar": "فستان",
   "pct": 100,
   "ex": "She wears a dress in summer.",
   "def": "One piece of clothing for a woman or girl.",
   "src": "session"
  },
  {
   "en": "trousers",
   "ar": "بنطلون",
   "pct": 100,
   "ex": "He wears dark trousers to school.",
   "def": "Clothing for the legs, in two parts.",
   "src": "session"
  }
 ],
 "quiz": [
  {
   "id": "p1",
   "q": "\"___ do you buy your clothes?\"",
   "o": [
    "Where",
    "What",
    "When",
    "Who"
   ],
   "a": 0,
   "why": {
    "en": "A place takes where.",
    "ar": "المكان بياخد where."
   }
  },
  {
   "id": "p2",
   "q": "\"___ does she wear a dress? At the weekend.\"",
   "o": [
    "When",
    "Where",
    "What",
    "Why"
   ],
   "a": 0,
   "why": {
    "en": "A time takes when.",
    "ar": "الوقت بياخد when."
   }
  },
  {
   "id": "p3",
   "q": "\"I need a ___ of shoes.\"",
   "o": [
    "pair",
    "piece",
    "part",
    "two"
   ],
   "a": 0,
   "why": {
    "en": "Things in twos take a pair of.",
    "ar": "الحاجات اللي بتيجي اتنين بتاخد a pair of."
   }
  },
  {
   "id": "p4",
   "q": "\"Look, she ___ a blue jacket today.\"",
   "o": [
    "is wearing",
    "wears",
    "wear",
    "has wearing"
   ],
   "a": 0,
   "why": {
    "en": "Today is now, so the continuous.",
    "ar": "النهاردة = دلوقتي، فالمستمر."
   }
  },
  {
   "id": "p5",
   "q": "\"___ do you wear to school?\"",
   "o": [
    "What",
    "Where",
    "When",
    "Who"
   ],
   "a": 0,
   "why": {
    "en": "A thing takes what.",
    "ar": "الحاجة بتاخد what."
   }
  }
 ],
 "dialogue": [
  {
   "who": "Nadia",
   "text": "What do you wear to school every day?",
   "ar": "بتلبس إيه في المدرسة كل يوم؟",
   "audio": "prep-eb5s5-s01.mp3"
  },
  {
   "who": "Karim",
   "text": "A white shirt and dark trousers. And you?",
   "ar": "قميص أبيض وبنطلون غامق. وإنتي؟",
   "audio": "prep-eb5s5-s02.mp3"
  },
  {
   "who": "Nadia",
   "text": "The same, but I wear a skirt when it is hot. Where do you buy your clothes?",
   "ar": "نفس الحاجة، بس بلبس جيبة لما يكون حر. بتشتري هدومك منين؟",
   "audio": "prep-eb5s5-s03.mp3"
  },
  {
   "who": "Karim",
   "text": "At the shop near the station. When do you wear your blue jacket?",
   "ar": "من الدكان اللي جنب المحطة. بتلبسي الجاكيت الأزرق امتى؟",
   "audio": "prep-eb5s5-s04.mp3"
  },
  {
   "who": "Nadia",
   "text": "Only at the weekend. What are you wearing now?",
   "ar": "في الويك إند بس. لابس إيه دلوقتي؟",
   "audio": "prep-eb5s5-s05.mp3"
  },
  {
   "who": "Karim",
   "text": "My school clothes. I mean, this is my uniform, and I am wearing it because the show starts in ten minutes.",
   "ar": "هدوم المدرسة. يعني، ده الزي بتاعي، ولبسه لأن العرض بيبدأ بعد عشر دقايق.",
   "audio": "prep-eb5s5-s06.mp3"
  }
 ],
 "readQ": {
  "q": "When does Nadia wear her blue jacket, and what is Karim wearing now?",
  "o": [
   "At the weekend, and he is wearing his school uniform",
   "Every day, and he is wearing a jacket",
   "At school, and he is wearing a skirt",
   "Never, and he is wearing a shirt and tie"
  ],
  "a": 0,
  "why": {
   "en": "Nadia wears the jacket only at the weekend, and Karim is in his uniform.",
   "ar": "نادية بتلبس الجاكيت في الويك إند بس، وكريم في الزي بتاعه."
  }
 },
 "dialoguePending": false,
 "wordsAudio": false,
 "video": {
  "file": "eb5s5-prep.mp4",
  "poster": "eb5s5-prep-poster.jpg",
  "covers": [
   {
    "en": "the title: before Session 6, wh-questions and clothes",
    "ar": "العنوان: قبل الجلسة ٦، أسئلة wh والهدوم"
   },
   {
    "en": "question word, then do or does, then the person, then the verb",
    "ar": "أداة الاستفهام، وبعدين do أو does، وبعدين الشخص، وبعدين الفعل"
   },
   {
    "en": "where and when in questions",
    "ar": "where و when في الأسئلة"
   },
   {
    "en": "a pair of shoes, a pair of jeans",
    "ar": "a pair of shoes و a pair of jeans"
   },
   {
    "en": "what somebody is wearing now",
    "ar": "اللي حد لابسه دلوقتي"
   },
   {
    "en": "bring three questions and one sentence about what you are wearing",
    "ar": "هات تلات أسئلة وجملة عن اللي لابسه"
   }
  ]
 },
 "videoQs": [
  {
   "id": "v1",
   "q": "What order do the parts of a wh-question come in?",
   "o": [
    "Question word, do or does, the person, the verb",
    "The person, the verb, the question word",
    "The verb, the question word, the person",
    "Do, the question word, the verb"
   ],
   "a": 0,
   "why": {
    "en": "The video gives that order: what do you wear.",
    "ar": "الفيديو بيقول الترتيب ده: what do you wear."
   }
  },
  {
   "id": "v2",
   "q": "Which clothes come in pairs?",
   "o": [
    "Shoes, jeans and glasses",
    "Shirts and dresses",
    "Jackets and hats",
    "Skirts and socks"
   ],
   "a": 0,
   "why": {
    "en": "The video names a pair of shoes, a pair of jeans and a pair of glasses.",
    "ar": "الفيديو بيسمي a pair of shoes و a pair of jeans و a pair of glasses."
   }
  },
  {
   "id": "v3",
   "q": "How do you say what somebody has on now?",
   "o": [
    "With the present continuous: she is wearing a blue jacket",
    "With has: she has a blue jacket",
    "With the past: she wore a blue jacket",
    "With can: she can wear a blue jacket"
   ],
   "a": 0,
   "why": {
    "en": "The video uses the present continuous for what somebody is wearing.",
    "ar": "الفيديو بيستخدم المستمر لللي حد لابسه."
   }
  },
  {
   "id": "v4",
   "q": "What does the video ask you to bring?",
   "o": [
    "Three questions with what, where and when, and one sentence about what you are wearing",
    "A list of ten clothes words",
    "A photograph of your clothes",
    "A recorded voice note"
   ],
   "a": 0,
   "why": {
    "en": "It asks for three questions and one sentence about what you are wearing.",
    "ar": "بيطلب تلات أسئلة وجملة عن اللي لابسه."
   }
  }
 ]
};
