/* EB5 Session 2 - How often? Food and drink.
   The deck is "EB5-Session2-COMPLETE.pptx", 29 slides, Unit 7 "Be good!", Metro
   Student Book pp. 83 and 84: the adverbs of frequency with track 91 and the
   Flavia chart, food and drink with track 92, the school-lunches listening on
   track 93, workbook practice on W10 and W24, the frequency-line game, eight
   conversation questions and a five-sentence writing task.
   The listening is the session's own (102.00 s), with six slow shadow clips and
   the preparation video for Session 3 (six cards). The script they came from is
   audio-scripts/eb5s2.txt. The deck's true-or-false page follows our recording,
   not the book's printed answers.
   The audio is not recorded yet, so this session is in levels.js as a deck.
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'eb5s2';
window.SESSION_N = 2;

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];

window.STUDY = [
 {
  "id": "objectives",
  "type": "class",
  "src": "deck p.83, unit 7",
  "title": {
   "en": "What this session does",
   "ar": "الجلسة دي بتعمل إيه"
  },
  "lead": {
   "en": "The deck's own page: how often, and the words for food and drink. Book pages 83 and 84.",
   "ar": "صفحة الديك: كل قد إيه، وكلمات الأكل والشرب. صفحات ٨٣ و٨٤."
  },
  "ask": [
   "Say how often you do something with never, sometimes, often and always.",
   "Put the adverb in the right place, before the verb and after be.",
   "Name food and drink, and say what you have for lunch.",
   "Follow three people describing their school lunch and answer questions about them."
  ],
  "tell": [
   {
    "en": "By the end you describe your own lunch in four sentences, with one adverb of frequency in each.",
    "ar": "في الآخر بتوصف غداك في أربع جمل، وفي كل جملة ظرف تكرار."
   }
  ]
 },
 {
  "id": "adverbs",
  "type": "grammar",
  "src": "deck p.83, tracks 91 and the Flavia chart",
  "title": {
   "en": "The adverbs of frequency, and where they go",
   "ar": "ظروف التكرار، ومكانها"
  },
  "lead": {
   "en": "The deck's own chart from page 83, then four questions under this card.",
   "ar": "جدول الديك من صفحة ٨٣، وبعدين أربع أسئلة تحت الكارت."
  },
  "rows": [
   {
    "q": "0 per cent",
    "a": "never: I never eat the soup."
   },
   {
    "q": "Some days",
    "a": "sometimes: I sometimes have cheese."
   },
   {
    "q": "Most days",
    "a": "often: I often eat it on the bus."
   },
   {
    "q": "100 per cent",
    "a": "always: I always drink water."
   },
   {
    "q": "Where",
    "a": "Before the verb: I always drink water. After be: I am always hungry."
   }
  ],
  "qs": [
   {
    "id": "s1",
    "q": "\"I ___ eat the soup. Not once.\"",
    "o": [
     "never",
     "always",
     "often",
     "sometimes"
    ],
    "a": 0,
    "why": {
     "en": "Not once is never.",
     "ar": "عمر ما هي never."
    }
   },
   {
    "id": "s2",
    "q": "\"She ___ plays sports after school, on most days.\"",
    "o": [
     "often",
     "never",
     "no",
     "not"
    ],
    "a": 0,
    "why": {
     "en": "Most days is often.",
     "ar": "أغلب الأيام هي often."
    }
   },
   {
    "id": "s3",
    "q": "\"I am ___ hungry after P.E.\"",
    "o": [
     "always",
     "always be",
     "be always",
     "never not"
    ],
    "a": 0,
    "why": {
     "en": "The adverb goes after be.",
     "ar": "الظرف بتيجي بعد be."
    }
   },
   {
    "id": "s4",
    "q": "\"I ___ bring food from home. My mother works in the morning.\"",
    "o": [
     "never",
     "not never",
     "don't never",
     "no"
    ],
    "a": 0,
    "why": {
     "en": "Never goes before the verb and is already negative.",
     "ar": "never بتيجي قبل الفعل وهي نافية أصلاً."
    }
   }
  ],
  "rules": [
   {
    "en": "Never and always go before the verb, and after the verb be.",
    "ar": "never و always قبل الفعل، وبعد فعل be."
   },
   {
    "en": "Never is negative on its own: I never eat it, not I don't never eat it.",
    "ar": "never نافية لوحدها: I never eat it، مش I don't never eat it."
   },
   {
    "en": "How often do you ...? asks the question, and every day, twice a week answer it.",
    "ar": "how often do you ...؟ هي السؤال، و every day و twice a week بيردوا عليه."
   }
  ]
 },
 {
  "id": "food",
  "type": "class",
  "src": "deck p.84, track 92, trays A to D",
  "title": {
   "en": "Food and drink: the four trays",
   "ar": "الأكل والشرب: الأربع صواني"
  },
  "lead": {
   "en": "The deck's own food page. Name the food in each group, then say which of it you have at home this week.",
   "ar": "صفحة الأكل في الديك. سمي الأكل في كل مجموعة، وبعدين قول عندك إيه منها في البيت الأسبوع ده."
  },
  "ask": [
   "Bread, cheese, eggs, milk, butter.",
   "Rice, beans, chicken, fish, meat.",
   "Pasta, salad, soup, chips, sandwiches.",
   "Water, juice, tea, cola, coffee."
  ],
  "tell": [
   {
    "en": "Say each one with how often: I have bread every morning, and I sometimes have cheese.",
    "ar": "قول كل واحد بـ how often: I have bread every morning و I sometimes have cheese."
   }
  ]
 },
 {
  "id": "chart",
  "type": "class",
  "src": "deck p.83, exercise 5",
  "title": {
   "en": "The chart: two pupils and their week",
   "ar": "الجدول: تلميذين وأسبوعهم"
  },
  "lead": {
   "en": "The deck's chart task, with our own two pupils instead of the book's. Read the chart below and write the sentences it gives.",
   "ar": "مهمة الجدول في الديك، بتلميذين من عندنا بدل بتوع الكتاب. اقرا الجدول اللي تحت واكتب الجمل اللي بيطلعها."
  },
  "ask": [
   "Youssef: eat fruit every day; never drink cola; often play sports; sometimes forget his homework.",
   "Nadia: sometimes eat fruit; never play sports; always drink water; often forget her gym clothes.",
   "Write four sentences about each one, then one question about each."
  ],
  "tell": [
   {
    "en": "Watch the person: he takes the -s and she takes the -s, and the adverb stays in the same place for both.",
    "ar": "خد بالك من الشخص: he و she بياخدوا s، والظرف بيفضل في نفس المكان للاتنين."
   }
  ]
 },
 {
  "id": "line",
  "type": "game",
  "src": "deck game, frequency line",
  "title": {
   "en": "Game: the frequency line, scored",
   "ar": "لعبة: خط التكرار، بدرجات"
  },
  "lead": {
   "en": "The deck's frequency-line game becomes a scored task. A sentence appears, and you say where it belongs on the line from never to always.",
   "ar": "لعبة خط التكرار في الديك بقت مهمة بدرجات. بتظهر جملة، وبتقول مكانها على الخط من never لـ always."
  },
  "rules": {
   "en": "Eight sentences, one point each. The adverb in the sentence tells you the place: never at one end, always at the other.",
   "ar": "تمانية جمل، نقطة لكل واحدة. الظرف في الجملة بيقولك المكان: never في طرف، و always في الطرف التاني."
  },
  "qs": [
   {
    "q": "I never eat the soup.",
    "a": "never",
    "why": {
     "en": "Never is the 0 per cent end.",
     "ar": "never هي طرف الصفر."
    }
   },
   {
    "q": "I always drink water.",
    "a": "always",
    "why": {
     "en": "Always is the 100 per cent end.",
     "ar": "always هي طرف المية."
    }
   },
   {
    "q": "I sometimes have cheese.",
    "a": "sometimes",
    "why": {
     "en": "Sometimes is in the middle, nearer never.",
     "ar": "sometimes في النص، أقرب لـ never."
    }
   },
   {
    "q": "I often eat it on the bus.",
    "a": "often",
    "why": {
     "en": "Often is in the middle, nearer always.",
     "ar": "often في النص، أقرب لـ always."
    }
   },
   {
    "q": "I never bring food from home.",
    "a": "never",
    "why": {
     "en": "Never again, the 0 per cent end.",
     "ar": "never تاني، طرف الصفر."
    }
   },
   {
    "q": "I always buy chips on Thursday.",
    "a": "always",
    "why": {
     "en": "Always again, the 100 per cent end.",
     "ar": "always تاني، طرف المية."
    }
   },
   {
    "q": "I sometimes forget my gym clothes.",
    "a": "sometimes",
    "why": {
     "en": "Sometimes, the middle.",
     "ar": "sometimes، النص."
    }
   },
   {
    "q": "I often play sports after school.",
    "a": "often",
    "why": {
     "en": "Often, the middle towards always.",
     "ar": "often، النص ناحية always."
    }
   }
  ]
 },
 {
  "id": "home",
  "type": "home",
  "src": "deck p.84, writing task",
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
      "en": "Words: the twelve food and drink words of the session, each one in a sentence with how often.",
      "ar": "كلمات: الاتناشر كلمة بتوع الأكل والشرب، كل واحدة في جملة بـ how often."
     },
     {
      "en": "Write the four sentences about Youssef and the four about Nadia from the chart.",
      "ar": "اكتب الأربع جمل عن يوسف والأربع عن نادية من الجدول."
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
      "en": "Write the five sentences from the writing part: your own lunch, with one adverb in each.",
      "ar": "اكتب الخمس جمل بتوع جزء الكتابة: غداك، وفي كل جملة ظرف."
     },
     {
      "en": "Say the frequency line out loud, from never to always, with one sentence for each.",
      "ar": "قول خط التكرار بصوت عالي، من never لـ always، بجملة لكل واحد."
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
  "en": "The adverbs of frequency and the present simple",
  "ar": "ظروف التكرار والمضارع البسيط"
 },
 "gBody": {
  "en": "Every item here tests the session's own grammar: never, sometimes, often and always, where they go, how often, and the present simple with he, she and it.",
  "ar": "كل سؤال هنا على قواعد الجلسة: never و sometimes و often و always، ومكانهم، و how often، والمضارع البسيط مع he و she و it."
 },
 "vIntro": {
  "en": "Food and drink, in new sentences",
  "ar": "الأكل والشرب، في جمل جديدة"
 },
 "vBody": {
  "en": "Every item here tests one of the session's own words: milk, bread, eggs, pasta, chips, salad, soup, cola, sandwich, rice, canteen and hungry, in sentences that are not the lecture's.",
  "ar": "كل سؤال هنا على كلمة من كلمات الجلسة: milk و bread و eggs و pasta و chips و salad و soup و cola و sandwich و rice و canteen و hungry، في جمل مش بتاعة المحاضرة."
 },
 "bank": [
  {
   "id": "g1",
   "kind": "mc",
   "ctx": "The adverb before the verb",
   "q": "\"I ___ drink water at school.\"",
   "o": [
    "always",
    "always to",
    "am always",
    "be always"
   ],
   "a": 0,
   "why": "Always goes before the verb.",
   "ar": "always بتيجي قبل الفعل.",
   "w": [
    "",
    "Always to is not used with a verb here.",
    "Am always needs an -ing form after it.",
    "Be always is not a form."
   ]
  },
  {
   "id": "g2",
   "kind": "mc",
   "ctx": "The adverb after be",
   "q": "\"I am ___ hungry after P.E.\"",
   "o": [
    "always",
    "always be",
    "be always",
    "never not"
   ],
   "a": 0,
   "why": "The adverb goes after the verb be.",
   "ar": "الظرف بتيجي بعد فعل be.",
   "w": [
    "",
    "Always be needs a subject before it.",
    "Be always is not a form.",
    "Never not is a double negative."
   ]
  },
  {
   "id": "g3",
   "kind": "mc",
   "ctx": "Never",
   "q": "\"She ___ eats the soup. She does not like it.\"",
   "o": [
    "never",
    "doesn't never",
    "not never",
    "no"
   ],
   "a": 0,
   "why": "Never goes before the verb and is already negative.",
   "ar": "never بتيجي قبل الفعل وهي نافية أصلاً.",
   "w": [
    "",
    "Doesn't never is a double negative.",
    "Not never is a double negative.",
    "No cannot come before eats here."
   ]
  },
  {
   "id": "g4",
   "kind": "mc",
   "ctx": "The question",
   "q": "\"___ often do you eat fruit?\"",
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
   "id": "g5",
   "kind": "mc",
   "ctx": "The short answer",
   "q": "\"Do you eat fruit?\" \"Yes, I ___.\"",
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
   "id": "g6",
   "kind": "mc",
   "ctx": "The third person",
   "q": "\"He ___ chips twice a week.\"",
   "o": [
    "buys",
    "buy",
    "buying",
    "is buy"
   ],
   "a": 0,
   "why": "He takes buys.",
   "ar": "he بتاخد buys.",
   "w": [
    "",
    "Buy is for I, you, we and they.",
    "Buying needs is before it.",
    "Is buy is not a form."
   ]
  },
  {
   "id": "g7",
   "kind": "mc",
   "ctx": "Some days",
   "q": "\"I ___ have cheese, but not every day.\"",
   "o": [
    "sometimes",
    "always",
    "never",
    "every day"
   ],
   "a": 0,
   "why": "Not every day is sometimes.",
   "ar": "مش كل يوم معناها sometimes.",
   "w": [
    "",
    "Always means every day.",
    "Never means not once.",
    "Every day is the opposite of not every day."
   ]
  },
  {
   "id": "g8",
   "kind": "mc",
   "ctx": "The frequency",
   "q": "\"I have chips ___ a week, on Monday and Thursday.\"",
   "o": [
    "twice",
    "two",
    "second",
    "twice of"
   ],
   "a": 0,
   "why": "Two times a week is twice a week.",
   "ar": "مرتين في الأسبوع هي twice a week.",
   "w": [
    "",
    "Two alone needs times after it.",
    "Second is the ordinal.",
    "Twice of is not a phrase."
   ]
  },
  {
   "id": "g9",
   "kind": "mc",
   "ctx": "The negative",
   "q": "\"My brother ___ eat cheese at all.\"",
   "o": [
    "doesn't",
    "don't",
    "isn't",
    "not"
   ],
   "a": 0,
   "why": "My brother is he, so doesn't.",
   "ar": "أخويا هو he، فبتاخد doesn't.",
   "w": [
    "",
    "Don't goes with I, you, we and they.",
    "Isn't needs an -ing form.",
    "Not cannot stand alone."
   ]
  },
  {
   "id": "g10",
   "kind": "mc",
   "ctx": "The food count",
   "q": "\"There ___ some bread on the table.\"",
   "o": [
    "is",
    "are",
    "have",
    "has"
   ],
   "a": 0,
   "why": "Bread is uncountable, so there is.",
   "ar": "الخبز غير معدود، فبتاخد there is.",
   "w": [
    "",
    "Are is for plurals.",
    "Have is not used with there in this sense.",
    "Has is not used with there in this sense."
   ]
  },
  {
   "id": "g11",
   "kind": "mc",
   "ctx": "The plural food",
   "q": "\"There ___ two eggs on the plate.\"",
   "o": [
    "are",
    "is",
    "has",
    "have"
   ],
   "a": 0,
   "why": "Two eggs is plural, so are.",
   "ar": "بيضتين جمع، فبتاخد are.",
   "w": [
    "",
    "Is goes with one thing.",
    "Has is not used with there here.",
    "Have is not used with there here."
   ]
  },
  {
   "id": "g12",
   "kind": "mc",
   "ctx": "The habit with food",
   "q": "\"We ___ rice and beans for lunch every day.\"",
   "o": [
    "have",
    "has",
    "having",
    "are have"
   ],
   "a": 0,
   "why": "We takes have.",
   "ar": "we بتاخد have.",
   "w": [
    "",
    "Has goes with he, she and it.",
    "Having needs are before it.",
    "Are have is not a form."
   ]
  },
  {
   "id": "v1",
   "kind": "mc",
   "ctx": "The morning drink",
   "q": "\"I drink ___ with my breakfast: milk, coffee or tea.\"",
   "o": [
    "milk",
    "rice",
    "chips",
    "beans"
   ],
   "a": 0,
   "why": "Milk is a drink.",
   "ar": "اللبن شراب.",
   "w": [
    "",
    "Rice is food.",
    "Chips are food.",
    "Beans are food."
   ]
  },
  {
   "id": "v2",
   "kind": "mc",
   "ctx": "The food from wheat",
   "q": "\"I have ___ and cheese for breakfast.\"",
   "o": [
    "bread",
    "water",
    "juice",
    "cola"
   ],
   "a": 0,
   "why": "Bread is the food made from wheat.",
   "ar": "الخبز هو الأكل المصنوع من القمح.",
   "w": [
    "",
    "Water is a drink.",
    "Juice is a drink.",
    "Cola is a drink."
   ]
  },
  {
   "id": "v3",
   "kind": "mc",
   "ctx": "The white food in a shell",
   "q": "\"She eats two ___ every morning.\"",
   "o": [
    "eggs",
    "beans",
    "chips",
    "salad"
   ],
   "a": 0,
   "why": "Eggs are the food in a shell.",
   "ar": "البيض هو الأكل اللي في قشرة.",
   "w": [
    "",
    "Beans are seeds.",
    "Chips are fried potatoes.",
    "Salad is vegetables."
   ]
  },
  {
   "id": "v4",
   "kind": "mc",
   "ctx": "The Italian food",
   "q": "\"On Friday we have ___ with tomato.\"",
   "o": [
    "pasta",
    "beans",
    "bread",
    "rice"
   ],
   "a": 0,
   "why": "Pasta is the Italian food with tomato.",
   "ar": "المكرونة هي الأكل الإيطالي بالطماطم.",
   "w": [
    "",
    "Beans are seeds.",
    "Bread is from wheat.",
    "Rice is a grain."
   ]
  },
  {
   "id": "v5",
   "kind": "mc",
   "ctx": "The fried potatoes",
   "q": "\"He buys ___ at the shop near the school.\"",
   "o": [
    "chips",
    "rice",
    "eggs",
    "milk"
   ],
   "a": 0,
   "why": "Chips are the fried potatoes.",
   "ar": "الشيبسي هي البطاطس المقلية.",
   "w": [
    "",
    "Rice is a grain.",
    "Eggs are in a shell.",
    "Milk is a drink."
   ]
  },
  {
   "id": "v6",
   "kind": "mc",
   "ctx": "The cold vegetable dish",
   "q": "\"I have a green ___ with my lunch.\"",
   "o": [
    "salad",
    "soup",
    "cola",
    "cheese"
   ],
   "a": 0,
   "why": "A salad is the cold vegetable dish.",
   "ar": "السلطة هي طبق الخضار البارد.",
   "w": [
    "",
    "Soup is hot and liquid.",
    "Cola is a drink.",
    "Cheese is made from milk."
   ]
  },
  {
   "id": "v7",
   "kind": "mc",
   "ctx": "The hot liquid dish",
   "q": "\"On cold days I have ___ first.\"",
   "o": [
    "soup",
    "salad",
    "bread",
    "rice"
   ],
   "a": 0,
   "why": "Soup is the hot liquid dish.",
   "ar": "الشوربة هي الطبق السائل الساخن.",
   "w": [
    "",
    "Salad is cold.",
    "Bread is solid.",
    "Rice is solid."
   ]
  },
  {
   "id": "v8",
   "kind": "mc",
   "ctx": "The drink with gas",
   "q": "\"He drinks ___ with his chips, and his mother does not know.\"",
   "o": [
    "cola",
    "milk",
    "water",
    "soup"
   ],
   "a": 0,
   "why": "Cola is the sweet drink with gas.",
   "ar": "الكولا هي الشراب الحلو الغازي.",
   "w": [
    "",
    "Milk is white and comes from a cow.",
    "Water has no sugar.",
    "Soup is food."
   ]
  },
  {
   "id": "v9",
   "kind": "mc",
   "ctx": "The food in a long shape",
   "q": "\"I take a ___ to school, with cheese inside.\"",
   "o": [
    "sandwich",
    "salad",
    "soup",
    "rice"
   ],
   "a": 0,
   "why": "A sandwich is bread with something inside.",
   "ar": "الساندوتش هو خبز وفيه حاجة جوه.",
   "w": [
    "",
    "Salad is vegetables.",
    "Soup is liquid.",
    "Rice is a grain."
   ]
  },
  {
   "id": "v10",
   "kind": "mc",
   "ctx": "The grain",
   "q": "\"We eat ___ and beans for lunch.\"",
   "o": [
    "rice",
    "bread",
    "cheese",
    "juice"
   ],
   "a": 0,
   "why": "Rice is the grain eaten with beans.",
   "ar": "الرز هو الحبوب اللي بتتاكل مع الفول.",
   "w": [
    "",
    "Bread is from wheat.",
    "Cheese is from milk.",
    "Juice is a drink."
   ]
  },
  {
   "id": "v11",
   "kind": "mc",
   "ctx": "The canteen",
   "q": "\"I always eat in the ___ at school.\"",
   "o": [
    "canteen",
    "classroom",
    "corridor",
    "library"
   ],
   "a": 0,
   "why": "You eat in the canteen.",
   "ar": "بتاكل في الكانتين.",
   "w": [
    "",
    "A classroom is for lessons.",
    "A corridor is a passage.",
    "A library is for books."
   ]
  },
  {
   "id": "v12",
   "kind": "mc",
   "ctx": "The feeling before food",
   "q": "\"I am always ___ at one o'clock.\"",
   "o": [
    "hungry",
    "thirsty",
    "sleepy",
    "angry"
   ],
   "a": 0,
   "why": "Hungry is the feeling when you need food.",
   "ar": "جعان هو الإحساس لما تحتاج أكل.",
   "w": [
    "",
    "Thirsty is when you need water.",
    "Sleepy is when you need sleep.",
    "Angry is when you are cross."
   ]
  }
 ],
 "audios": [
  {
   "file": "eb5s2-vocab-92.mp3",
   "label": {
    "en": "The deck's food and drink trays, track 92",
    "ar": "صواني الأكل والشرب بتاعة الديك، تراك ٩٢"
   }
  }
 ],
 "gAudios": [
  {
   "file": "eb5s2-grammar-91.mp3",
   "label": {
    "en": "The deck's grammar conversation, track 91",
    "ar": "محادثة القواعد بتاع الديك، تراك ٩١"
   }
  }
 ]
};;

window.LISTEN = {
 "title": {
  "en": "Listening: three school lunches",
  "ar": "الاستماع: تلات غدا مدرسة"
 },
 "lead": {
  "en": "A new conversation, written for this session: the same class as Session 1, with three pupils describing what they eat at school and how often. It is not the deck's own recording, which is the book's track 93.",
  "ar": "محادثة جديدة، مكتوبة للجلسة دي: نفس الفصل بتاع الجلسة ١، وتلات تلاميذ بيوصفوا بياكلوا إيه في المدرسة وكل قد إيه. وهي مش تسجيل الديك، اللي هو Track 93 بتاع الكتاب."
 },
 "src": {
  "en": "Recorded for this session, 102.00 seconds. The script and the times are in platform/audio-scripts/eb5s2.txt. Book reference: Metro Student Book, page 84, Track 93.",
  "ar": "متسجلة للجلسة دي، ١٠٢٫٠٠ ثانية. السكربت والتوقيتات في platform/audio-scripts/eb5s2.txt. مرجع الكتاب: Metro Student Book، صفحة ٨٤، Track 93."
 },
 "people": {
  "Hoda": {
   "en": "Hoda, the teacher",
   "ar": "هدى، المدرسة"
  },
  "Youssef": {
   "en": "Youssef, a pupil",
   "ar": "يوسف، تلميذ"
  },
  "Nadia": {
   "en": "Nadia, a pupil",
   "ar": "نادية، تلميذة"
  },
  "Karim": {
   "en": "Karim, a pupil",
   "ar": "كريم، تلميذ"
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
    "en": "Four voices in a classroom at lunch break. Before you hear it, answer the deck's questions: how many people, and what are they talking about.",
    "ar": "أربع أصوات في فصل في وقت الغدا. قبل ما تسمع، جاوب أسئلة الديك: كام واحد، وبيتكلموا في إيه."
   },
   "phrase": "Three lunches, three countries.",
   "line": "l01",
   "say": {
    "start": 2,
    "end": 7.4
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "Listen for how often",
    "ar": "اسمع how often"
   },
   "body": {
    "en": "Every student says how often. Listen for every day, twice a week, never, sometimes, often and always, and note who says each one.",
    "ar": "كل تلميذ بيقول كل قد إيه. اسمع every day و twice a week و never و sometimes و often و always، وسجل مين قال كل واحدة."
   },
   "phrase": "I never eat the soup, and I always drink water.",
   "line": "l02",
   "say": {
    "start": 7.9,
    "end": 14.2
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
   "phrase": "Twice a week. I know it is not good, but they are cheap and I am always hungry.",
   "line": "l12",
   "say": {
    "start": 60.7,
    "end": 65.4
   }
  }
 ],
 "dlg": {
  "audio": "eb5s2-listen.mp3",
  "lines": [
   {
    "id": "l01",
    "who": "Hoda",
    "start": 2.28,
    "end": 7.01,
    "en": "Three lunches, three countries. What do you eat at school, Youssef?",
    "ar": "تلات غدا، وتلات بلاد. بتاكل إيه في المدرسة يا يوسف؟"
   },
   {
    "id": "l02",
    "who": "Youssef",
    "start": 7.51,
    "end": 14.98,
    "en": "Rice, beans, and sometimes chicken. I never eat the soup, and I always drink water.",
    "ar": "رز وفول، وأحيانًا فراخ. عمري ما باكل الشوربة، ودايمًا بشرب مية."
   },
   {
    "id": "l03",
    "who": "Hoda",
    "start": 15.48,
    "end": 17.59,
    "en": "How often do you have fruit?",
    "ar": "بتاخد فاكهة كل قد إيه؟"
   },
   {
    "id": "l04",
    "who": "Youssef",
    "start": 18.09,
    "end": 23.52,
    "en": "Every day. My mother puts an apple in my bag, and I often eat it on the bus.",
    "ar": "كل يوم. أمي بتحط تفاحة في شنطتي، وغالبًا باكلها في الأتوبيس."
   },
   {
    "id": "l05",
    "who": "Hoda",
    "start": 24.02,
    "end": 26.06,
    "en": "Nadia, what about you?",
    "ar": "نادية، وإنتي؟"
   },
   {
    "id": "l06",
    "who": "Nadia",
    "start": 26.56,
    "end": 32.1,
    "en": "Pasta with tomato, and a salad. I sometimes have cheese as well, but not every day.",
    "ar": "مكرونة بالطماطم وسلطة. أحيانًا باخد جبنة كمان، بس مش كل يوم."
   },
   {
    "id": "l07",
    "who": "Hoda",
    "start": 32.6,
    "end": 34.86,
    "en": "And do you eat in the canteen?",
    "ar": "وبتاكلوا في الكانتين؟"
   },
   {
    "id": "l08",
    "who": "Nadia",
    "start": 35.36,
    "end": 39.76,
    "en": "Always. I never bring food from home, because my mother works in the morning.",
    "ar": "دايمًا. عمري ما بجيب أكل من البيت، لأن أمي بتشتغل الصبح."
   },
   {
    "id": "l09",
    "who": "Hoda",
    "start": 40.26,
    "end": 41.1,
    "en": "Karim?",
    "ar": "كريم؟"
   },
   {
    "id": "l10",
    "who": "Karim",
    "start": 41.6,
    "end": 47.25,
    "en": "I often have a sandwich, and I sometimes buy chips at the shop near the school.",
    "ar": "غالبًا باخد ساندوتش، وأحيانًا بشتري شيبسي من الدكان اللي جنب المدرسة."
   },
   {
    "id": "l11",
    "who": "Hoda",
    "start": 47.75,
    "end": 49.97,
    "en": "How often do you buy chips?",
    "ar": "بتشتري شيبسي كل قد إيه؟"
   },
   {
    "id": "l12",
    "who": "Karim",
    "start": 50.47,
    "end": 57.58,
    "en": "Twice a week. I know it is not good, but they are cheap and I am always hungry.",
    "ar": "مرتين في الأسبوع. عارف إنه مش حلو، بس رخيص وأنا دايمًا جعان."
   },
   {
    "id": "l13",
    "who": "Hoda",
    "start": 58.08,
    "end": 60.01,
    "en": "And what do you drink with it?",
    "ar": "وبتشرب إيه معاه؟"
   },
   {
    "id": "l14",
    "who": "Karim",
    "start": 60.51,
    "end": 65.84,
    "en": "Cola. I never drink water at school, and my mother does not know.",
    "ar": "كولا. عمري ما بشرب مية في المدرسة، وأمي مش عارفة."
   },
   {
    "id": "l15",
    "who": "Hoda",
    "start": 66.34,
    "end": 72.92,
    "en": "So, three lunches: rice and beans, pasta and salad, and a sandwich with chips.",
    "ar": "يبقى تلات غدا: رز وفول، ومكرونة وسلطة، وساندوتش مع شيبسي."
   },
   {
    "id": "l16",
    "who": "Hoda",
    "start": 73.42,
    "end": 78.05,
    "en": "Which one do you think is the healthiest, and which one do you want to eat?",
    "ar": "إيه أصحهم في رأيكم، وإيه اللي عايزين تاكلوه؟"
   },
   {
    "id": "l17",
    "who": "Youssef",
    "start": 78.55,
    "end": 82.12,
    "en": "The pasta is healthy, but I want the chips.",
    "ar": "المكرونة صحية، بس أنا عايز الشيبسي."
   },
   {
    "id": "l18",
    "who": "Nadia",
    "start": 82.62,
    "end": 86.2,
    "en": "I want the chips too. I never buy them, but I want them.",
    "ar": "أنا كمان عايزة الشيبسي. عمري ما بشتريها، بس عايزاها."
   },
   {
    "id": "l19",
    "who": "Karim",
    "start": 86.7,
    "end": 90.35,
    "en": "Then come with me on Thursday. Thursday is chips day.",
    "ar": "يبقى تعالي معايا الخميس. الخميس يوم الشيبسي."
   },
   {
    "id": "l20",
    "who": "Hoda",
    "start": 90.85,
    "end": 94.78,
    "en": "Thursday is not chips day. Thursday is fruit day.",
    "ar": "الخميس مش يوم الشيبسي. الخميس يوم الفاكهة."
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "How many people speak, and where are they?",
   "o": [
    "Four, in a classroom at lunch break",
    "Three, in a canteen",
    "Two, at home",
    "Five, in a shop"
   ],
   "a": 0,
   "why": {
    "en": "Hoda, Youssef, Nadia and Karim all speak, in the classroom at lunch break.",
    "ar": "هدى ويوسف ونادية وكريم كلهم بيتكلموا، في الفصل في وقت الغدا."
   }
  },
  {
   "id": "q2",
   "q": "What does Youssef eat, and what does he never eat?",
   "o": [
    "Rice, beans and sometimes chicken; he never eats the soup",
    "Pasta and salad; he never eats rice",
    "A sandwich and chips; he never eats fruit",
    "Eggs and bread; he never eats chicken"
   ],
   "a": 0,
   "why": {
    "en": "He says rice, beans and sometimes chicken, and he never eats the soup.",
    "ar": "بيقول رز وفول وأحيانًا فراخ، وعمره ما بياكل الشوربة."
   }
  },
  {
   "id": "q3",
   "q": "How often does Youssef have fruit?",
   "o": [
    "Every day",
    "Twice a week",
    "Never",
    "Sometimes"
   ],
   "a": 0,
   "why": {
    "en": "He says every day, because his mother puts an apple in his bag.",
    "ar": "بيقول كل يوم، لأن أمه بتحط تفاحة في شنطته."
   }
  },
  {
   "id": "q4",
   "q": "What does Nadia eat, and where?",
   "o": [
    "Pasta with tomato and a salad, always in the canteen",
    "Rice and beans, at home",
    "A sandwich, at the shop",
    "Chips, in the classroom"
   ],
   "a": 0,
   "why": {
    "en": "She has pasta with tomato and a salad, and she always eats in the canteen.",
    "ar": "بتاخد مكرونة بالطماطم وسلطة، ودايمًا بتاكل في الكانتين."
   }
  },
  {
   "id": "q5",
   "q": "How often does Karim buy chips, and what does he drink with them?",
   "o": [
    "Twice a week, and cola",
    "Every day, and water",
    "Never, and juice",
    "Sometimes, and milk"
   ],
   "a": 0,
   "why": {
    "en": "He buys chips twice a week and drinks cola, which his mother does not know.",
    "ar": "بيشتري شيبسي مرتين في الأسبوع وبيشرب كولا، وأمه مش عارفة."
   }
  },
  {
   "id": "q6",
   "q": "What does the teacher say about Thursday at the end?",
   "o": [
    "Thursday is fruit day, not chips day",
    "Thursday is chips day",
    "Thursday is a holiday",
    "Thursday is test day"
   ],
   "a": 0,
   "why": {
    "en": "She says Thursday is not chips day, it is fruit day.",
    "ar": "بتقول الخميس مش يوم الشيبسي، هو يوم الفاكهة."
   }
  }
 ]
};
window.SHADOW = {
 "audio": "eb5s2-listen.mp3",
 "minTakes": 1,
 "note": {
  "en": "Six lines from the listening, at their own timings in that file. The slow version of each line is a separate clip.",
  "ar": "ستة سطور من الاستماع، بتوقيتاتها في الملف. النسخة البطيئة من كل سطر تسجيل لوحده."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Youssef",
   "slow": "eb5s2-s01-slow.mp3",
   "start": 7.51,
   "end": 14.98,
   "ref": "l02",
   "text": "Rice, beans, and sometimes chicken. I never eat the soup, and I always drink water.",
   "ar": "رز وفول، وأحيانًا فراخ. عمري ما باكل الشوربة، ودايمًا بشرب مية.",
   "tip": {
    "en": "The food first, then the two adverbs: never and always, both stressed.",
    "ar": "الأكل الأول، وبعدين الظرفين: never و always، والاتنين مشددين."
   }
  },
  {
   "id": "s02",
   "who": "Youssef",
   "slow": "eb5s2-s02-slow.mp3",
   "start": 18.09,
   "end": 23.52,
   "ref": "l04",
   "text": "Every day. My mother puts an apple in my bag, and I often eat it on the bus.",
   "ar": "كل يوم. أمي بتحط تفاحة في شنطتي، وغالبًا باكلها في الأتوبيس.",
   "tip": {
    "en": "Every day is the answer, then the reason with often.",
    "ar": "every day هي الإجابة، وبعدين السبب بـ often."
   }
  },
  {
   "id": "s03",
   "who": "Nadia",
   "slow": "eb5s2-s03-slow.mp3",
   "start": 26.56,
   "end": 32.1,
   "ref": "l06",
   "text": "Pasta with tomato, and a salad. I sometimes have cheese as well, but not every day.",
   "ar": "مكرونة بالطماطم وسلطة. أحيانًا باخد جبنة كمان، بس مش كل يوم.",
   "tip": {
    "en": "Three foods, then the limit: but not every day.",
    "ar": "تلات أكلات، وبعدين الحد: but not every day."
   }
  },
  {
   "id": "s04",
   "who": "Nadia",
   "slow": "eb5s2-s04-slow.mp3",
   "start": 35.36,
   "end": 39.76,
   "ref": "l08",
   "text": "Always. I never bring food from home, because my mother works in the morning.",
   "ar": "دايمًا. عمري ما بجيب أكل من البيت، لأن أمي بتشتغل الصبح.",
   "tip": {
    "en": "Always first, then never, then because.",
    "ar": "always الأول، وبعدين never، وبعدين because."
   }
  },
  {
   "id": "s05",
   "who": "Karim",
   "slow": "eb5s2-s05-slow.mp3",
   "start": 50.47,
   "end": 57.58,
   "ref": "l12",
   "text": "Twice a week. I know it is not good, but they are cheap and I am always hungry.",
   "ar": "مرتين في الأسبوع. عارف إنه مش حلو، بس رخيص وأنا دايمًا جعان.",
   "tip": {
    "en": "Twice a week, then the honest reason: cheap and always hungry.",
    "ar": "twice a week، وبعدين السبب الصريح: رخيص ودايمًا جعان."
   }
  },
  {
   "id": "s06",
   "who": "Karim",
   "slow": "eb5s2-s06-slow.mp3",
   "start": 60.51,
   "end": 65.84,
   "ref": "l14",
   "text": "Cola. I never drink water at school, and my mother does not know.",
   "ar": "كولا. عمري ما بشرب مية في المدرسة، وأمي مش عارفة.",
   "tip": {
    "en": "Two negatives: never drink, does not know.",
    "ar": "نفيين: never drink و does not know."
   }
  }
 ]
};;

window.READING = {
 "title": {
  "en": "Reading: four lunches",
  "ar": "القراءة: أربع غدا"
 },
 "lead": {
  "en": "A new passage, written for this session, about four pupils and what they eat at school.",
  "ar": "نص جديد، مكتوب للجلسة دي، عن أربع تلاميذ وبياكلوا إيه في المدرسة."
 },
 "src": {
  "en": "Written for this session, not from the deck.",
  "ar": "مكتوب للجلسة دي، مش من الديك."
 },
 "passage": [
  "Four pupils, one table in the canteen, four different lunches. Youssef always brings rice and beans from home, and he never eats the soup, because he does not like it. He often eats an apple on the bus in the morning, so by one o'clock he is hungry again. Nadia always buys her lunch in the canteen: pasta with tomato, a salad, and sometimes a piece of cheese. She never brings food from home, because her mother leaves for work before seven.",
  "Karim often has a sandwich and sometimes buys chips at the shop near the school, twice a week. He knows chips are not good for him, and he says he is going to stop, every week. Sara is the quiet one. She never eats in the canteen, she always eats at home, and she sometimes brings a small box of fruit for the afternoon. The four of them sit together every day, and they always talk about food, which is the one thing they agree on."
 ],
 "pass": 0.7,
 "personal": {
  "q": {
   "en": "Now write about yourself, in four sentences: what you have for lunch, where you have it, how often you have it, and one thing you would change.",
   "ar": "اكتب عن نفسك في أربع جمل: بتاخد إيه في الغدا، وفين، وكل قد إيه، وحاجة واحدة كنت هتغيرها."
  },
  "model": {
   "en": "I have lunch at school every day, in the canteen. I always take rice and vegetables, and I sometimes take chicken. I never drink cola at school, because I bring water from home. I would change one thing: I often eat too quickly, so I am going to sit with my friends for twenty minutes.",
   "ar": "باخد غداي في المدرسة كل يوم، في الكانتين. دايمًا باخد رز وخضار، وأحيانًا فراخ. عمري ما بشرب كولا في المدرسة، لأني بجيب مية من البيت. كنت هغير حاجة واحدة: غالبًا باكل بسرعة أوي، فهقعد مع أصحابي عشرين دقيقة."
  }
 },
 "qs": [
  {
   "id": "r1",
   "q": "What does Youssef always bring, and what does he never eat?",
   "o": [
    "Rice and beans; he never eats the soup",
    "Pasta and salad; he never eats chips",
    "A sandwich; he never eats fruit",
    "Fruit; he never eats rice"
   ],
   "a": 0,
   "why": {
    "en": "He always brings rice and beans and never eats the soup.",
    "ar": "دايمًا بيجيب رز وفول وعمره ما بياكل الشوربة."
   }
  },
  {
   "id": "r2",
   "q": "Why is Youssef hungry again by one o'clock?",
   "o": [
    "He eats an apple early and nothing else",
    "He does not eat at all",
    "He plays sports all morning",
    "He gives his lunch away"
   ],
   "a": 0,
   "why": {
    "en": "He often eats an apple on the bus in the morning, so by one he is hungry.",
    "ar": "غالبًا بياكل تفاحة في الأتوبيس الصبح، فبحد واحد يكون جعان."
   }
  },
  {
   "id": "r3",
   "q": "Why does Nadia never bring food from home?",
   "o": [
    "Her mother leaves for work before seven",
    "She does not like home food",
    "The canteen is free",
    "She forgets it"
   ],
   "a": 0,
   "why": {
    "en": "Her mother leaves for work before seven.",
    "ar": "أمها بتخرج للشغل قبل سبعة."
   }
  },
  {
   "id": "r4",
   "q": "How often does Karim buy chips?",
   "o": [
    "Twice a week",
    "Every day",
    "Never",
    "Once a month"
   ],
   "a": 0,
   "why": {
    "en": "He buys chips twice a week.",
    "ar": "بيشتري شيبسي مرتين في الأسبوع."
   }
  },
  {
   "id": "r5",
   "q": "What does Sara always do?",
   "o": [
    "She eats at home",
    "She eats in the canteen",
    "She buys chips",
    "She brings rice"
   ],
   "a": 0,
   "why": {
    "en": "She never eats in the canteen, she always eats at home.",
    "ar": "عمرها ما بتاكل في الكانتين، دايمًا بتاكل في البيت."
   }
  },
  {
   "id": "r6",
   "q": "What do the four of them always talk about?",
   "o": [
    "Food",
    "Sport",
    "Homework",
    "The teachers"
   ],
   "a": 0,
   "why": {
    "en": "They always talk about food, which is the one thing they agree on.",
    "ar": "دايمًا بيتكلموا في الأكل، وهو الحاجة الوحيدة اللي بيتفقوا عليها."
   }
  }
 ]
};

window.WRITING = {
 "title": {
  "en": "Writing: my lunch",
  "ar": "الكتابة: غداي"
 },
 "lead": {
  "en": "Write five short sentences about your own lunch, the way the deck asks: what you have, where, how often, and one thing you would change.",
  "ar": "اكتب خمس جمل قصيرة عن غداك، زي ما الديك بيطلب: بتاخد إيه، وفين، وكل قد إيه، وحاجة واحدة كنت هتغيرها."
 },
 "min": 30,
 "max": 60,
 "must": [
  "five sentences",
  "one sentence with always or never",
  "one sentence with sometimes or often",
  "one sentence with how often"
 ],
 "rubric": [
  "Five short sentences, each about one thing.",
  "The adverb is in the right place: before the verb, after be.",
  "One frequency answer, such as every day or twice a week.",
  "The last sentence says what you would change."
 ],
 "model": "I have lunch at school every day. I always take rice and vegetables, and I sometimes take chicken. I never drink cola at school, because I bring water from home. I eat with the same three friends, at the same table. I would change one thing: I eat too quickly, so I am going to sit longer.",
 "checklist": [
  "Did you write five sentences?",
  "Is there one always or never?",
  "Is there one sometimes or often?",
  "Does the last sentence say what you would change?"
 ]
};

window.SPEAKING = {
 "title": {
  "en": "Speaking: how often, and what you eat",
  "ar": "التحدث: كل قد إيه، وبتاكل إيه"
 },
 "lead": {
  "en": "One minute for each question. Answer with an adverb of frequency every time.",
  "ar": "دقيقة لكل سؤال. جاوب بظرف تكرار كل مرة."
 },
 "need": 60,
 "prompts": [
  "How often do you eat fruit?",
  "How often are you late for school?",
  "How often do you play sports?",
  "What food do you often have for lunch?",
  "How often do you drink water at school?",
  "What is one food you never eat, and why?",
  "Ask your partner three how-often questions and tell the class one answer."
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
  "session": 3,
  "title": {
   "en": "Do you like cheese?",
   "ar": "بتحب الجبنة؟"
  }
 },
 "pass": 0.7,
 "marks": [
  "do",
  "does",
  "don't",
  "doesn't",
  "like",
  "eat"
 ],
 "readingTitle": {
  "en": "The conversation: cheese and eggs",
  "ar": "المحادثة: الجبنة والبيض"
 },
 "errorNote": {
  "en": "This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.",
  "ar": "ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني."
 },
 "vocab": [
  {
   "en": "do",
   "ar": "أداة سؤال مع I/you/we/they",
   "pct": 100,
   "ex": "Do you like cheese?",
   "def": "The question word for I, you, we and they.",
   "src": "session"
  },
  {
   "en": "does",
   "ar": "أداة سؤال مع he/she/it",
   "pct": 100,
   "ex": "Does he like eggs?",
   "def": "The question word for he, she and it, and the verb stays plain.",
   "src": "session"
  },
  {
   "en": "don't",
   "ar": "نفي مع I/you/we/they",
   "pct": 100,
   "ex": "I don't like cheese.",
   "def": "The negative short form of do not.",
   "src": "session"
  },
  {
   "en": "doesn't",
   "ar": "نفي مع he/she/it",
   "pct": 100,
   "ex": "She doesn't eat meat.",
   "def": "The negative short form of does not.",
   "src": "session"
  },
  {
   "en": "like",
   "ar": "يحب",
   "pct": 100,
   "ex": "Do you like cheese?",
   "def": "To enjoy something.",
   "src": "session"
  },
  {
   "en": "eat",
   "ar": "ياكل",
   "pct": 100,
   "ex": "Does he eat fruit?",
   "def": "To take food.",
   "src": "session"
  },
  {
   "en": "cheese",
   "ar": "جبنة",
   "pct": 100,
   "ex": "I like cheese.",
   "def": "A food made from milk.",
   "src": "session"
  },
  {
   "en": "eggs",
   "ar": "بيض",
   "pct": 100,
   "ex": "He eats two eggs every morning.",
   "def": "The food in a shell, usually eaten at breakfast.",
   "src": "session"
  }
 ],
 "quiz": [
  {
   "id": "p1",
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
   "id": "p2",
   "q": "\"___ he eat eggs every morning?\"",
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
   "id": "p3",
   "q": "\"She ___ eat meat.\"",
   "o": [
    "doesn't",
    "don't",
    "isn't",
    "not"
   ],
   "a": 0,
   "why": {
    "en": "She takes doesn't.",
    "ar": "she بتاخد doesn't."
   }
  },
  {
   "id": "p4",
   "q": "\"I ___ like cheese at all.\"",
   "o": [
    "don't",
    "doesn't",
    "am not",
    "not"
   ],
   "a": 0,
   "why": {
    "en": "I takes don't.",
    "ar": "I بتاخد don't."
   }
  },
  {
   "id": "p5",
   "q": "\"Does Kate like cheese? Yes, she ___.\"",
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
  }
 ],
 "dialogue": [
  {
   "who": "Nadia",
   "text": "Do you like cheese?",
   "ar": "بتحب الجبنة؟",
   "audio": "prep-eb5s2-s01.mp3"
  },
  {
   "who": "Karim",
   "text": "I do, but my brother doesn't. He doesn't eat any cheese at all.",
   "ar": "بحبها، بس أخويا لأ. مش بياكل جبنة خالص.",
   "audio": "prep-eb5s2-s02.mp3"
  },
  {
   "who": "Nadia",
   "text": "Does he like eggs?",
   "ar": "بيحب البيض؟",
   "audio": "prep-eb5s2-s03.mp3"
  },
  {
   "who": "Karim",
   "text": "He does, and he eats two every morning. Does your sister like eggs?",
   "ar": "بيحب، وبياكل اتنين كل صباح. وأختك بتحب البيض؟",
   "audio": "prep-eb5s2-s04.mp3"
  },
  {
   "who": "Nadia",
   "text": "She doesn't. She only eats fruit and bread for breakfast.",
   "ar": "لأ. بتاكل فاكهة وعيش بس في الفطار.",
   "audio": "prep-eb5s2-s05.mp3"
  },
  {
   "who": "Karim",
   "text": "Then she and my brother are the same. They both eat like birds.",
   "ar": "يبقى هي وأخويا زي بعض. الاتنين بياكلوا زي العصافير.",
   "audio": "prep-eb5s2-s06.mp3"
  }
 ],
 "readQ": {
  "q": "Who likes eggs in this conversation, and who does not?",
  "o": [
   "Karim's brother likes eggs; Nadia's sister does not",
   "Nadia likes eggs; Karim does not",
   "Karim's brother does not like eggs; Nadia's sister does",
   "Nobody likes eggs"
  ],
  "a": 0,
  "why": {
   "en": "Karim says his brother does and eats two every morning, and Nadia says her sister doesn't.",
   "ar": "كريم بيقول أخوه بيحب وبياكل اتنين كل صباح، ونادية بتقول أختها لأ."
  }
 },
 "dialoguePending": false,
 "wordsAudio": false,
 "video": {
  "file": "eb5s2-prep.mp4",
  "poster": "eb5s2-prep-poster.webp",
  "covers": [
   {
    "en": "the title: before Session 3, do and does",
    "ar": "العنوان: قبل الجلسة ٣، do و does"
   },
   {
    "en": "do with I, you, we and they",
    "ar": "do مع I و you و we و they"
   },
   {
    "en": "does with he, she and it, and the plain verb",
    "ar": "does مع he و she و it، والفعل في أصله"
   },
   {
    "en": "the negatives don't and doesn't",
    "ar": "النفي don't و doesn't"
   },
   {
    "en": "do follows the person, not the food",
    "ar": "do بتتبع الشخص مش الأكل"
   },
   {
    "en": "bring two questions and their short answers",
    "ar": "هات سؤالين وإجاباتهم القصيرة"
   }
  ]
 },
 "videoQs": [
  {
   "id": "v1",
   "q": "Which question word goes with he, she and it?",
   "o": [
    "Does",
    "Do",
    "Is",
    "Has"
   ],
   "a": 0,
   "why": {
    "en": "The video says does goes with he, she and it.",
    "ar": "الفيديو بيقول does مع he و she و it."
   }
  },
  {
   "id": "v2",
   "q": "What happens to the verb after does?",
   "o": [
    "It stays plain",
    "It takes -s",
    "It takes -ing",
    "It goes to the past"
   ],
   "a": 0,
   "why": {
    "en": "The video says the verb stays plain after does.",
    "ar": "الفيديو بيقول الفعل بيفضل في أصله بعد does."
   }
  },
  {
   "id": "v3",
   "q": "Which negative goes with she?",
   "o": [
    "Doesn't",
    "Don't",
    "Isn't",
    "Hasn't"
   ],
   "a": 0,
   "why": {
    "en": "She takes doesn't.",
    "ar": "she بتاخد doesn't."
   }
  },
  {
   "id": "v4",
   "q": "What does the video ask you to bring?",
   "o": [
    "Two questions with do or does, and the short answers",
    "A list of ten foods",
    "A photograph of your lunch",
    "A recorded voice note"
   ],
   "a": 0,
   "why": {
    "en": "It asks for two questions and their short answers.",
    "ar": "بيطلب سؤالين وإجاباتهم القصيرة."
   }
  }
 ]
};
