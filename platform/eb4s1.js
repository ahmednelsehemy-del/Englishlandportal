/* EB4 Session 1 - This is fun! (interests).
   The deck is "EB4-Session1-COMPLETE.pptx", Unit 4 "This is fun!", book pages 45
   to 48: interests, things you can do, and abilities. The deck's own listening
   is the book's audio by track number, which we do not have, so the listening
   here is the session's own: three conversations that do the same job with the
   same words. The script they came from is audio-scripts/eb4s1.txt.
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'eb4s1';
window.SESSION_N = 1;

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
   "Say what you are interested in: music, movies, sports, fashion.",
   "Say what you can do, and what you cannot do.",
   "Ask somebody else about their interests and their abilities.",
   "Read about two friends and say how they are different."
  ],
  "tell": [
   {
    "en": "By the end you tell the class three interests of yours, and one thing you can do well.",
    "ar": "في الآخر بتحكي للفصل تلات اهتمامات عندك، وحاجة واحدة بتعملها كويس."
   }
  ]
 },
 {
  "id": "interests",
  "type": "class",
  "src": "deck vocabulary page, book p.46",
  "title": {
   "en": "Top interests",
   "ar": "الاهتمامات المشهورة"
  },
  "lead": {
   "en": "The deck's own list: music, movies, sports, fashion, gaming, shopping, magazines, messaging.",
   "ar": "لستة الديك: music و movies و sports و fashion و gaming و shopping و magazines و messaging."
  },
  "ask": [
   "Which three of these do you like?",
   "Which one do you not like at all?",
   "Which one is new for you, and which one did your parents like too?"
  ],
  "tell": [
   {
    "en": "Use interested in before the thing: I am interested in music. Do not say I am interesting in music.",
    "ar": "استخدم interested in قبل الحاجة: I am interested in music. متقولش I am interesting in music."
   }
  ]
 },
 {
  "id": "cando",
  "type": "grammar",
  "src": "deck unit opener, book p.45",
  "title": {
   "en": "Can, and cannot",
   "ar": "can و cannot"
  },
  "lead": {
   "en": "Can is the same for everybody, and the verb after it never changes.",
   "ar": "can زي ما هي مع كل الضمائر، والفعل بعدها ما بيتغيرش."
  },
  "rows": [
   {
    "q": "I can / I can't",
    "a": "I can play the guitar. I can't sing."
   },
   {
    "q": "Can you ...?",
    "a": "Can you swim? Yes, I can. No, I can't."
   },
   {
    "q": "He can / she can",
    "a": "She can draw very well. He can't dance."
   }
  ],
  "rules": [
   {
    "en": "After can the verb has no to and no -s: I can swim, not I can to swim, not he can swims.",
    "ar": "بعد can الفعل من غير to ومن غير s: I can swim، مش I can to swim، ومش he can swims."
   },
   {
    "en": "The question turns can and the person round: Can you swim?",
    "ar": "السؤال بيقلب can والضمير: Can you swim?"
   }
  ],
  "qs": [
   {
    "q": "Which sentence is correct?",
    "o": [
     "She can draw very well.",
     "She can draws very well.",
     "She can to draw very well.",
     "She cans draw very well."
    ],
    "a": 0,
    "why": {
     "en": "After can the verb stays plain.",
     "ar": "بعد can الفعل بيفضل في أصله."
    }
   },
   {
    "q": "Which sentence is correct?",
    "o": [
     "Can you swim?",
     "Do you can swim?",
     "Can you swimming?",
     "You can swim?"
    ],
    "a": 0,
    "why": {
     "en": "The question turns can round with the person.",
     "ar": "السؤال بيقلب can مع الضمير."
    }
   },
   {
    "q": "Which sentence is correct?",
    "o": [
     "I can't sing.",
     "I don't can sing.",
     "I can't to sing.",
     "I can't singing."
    ],
    "a": 0,
    "why": {
     "en": "Cannot becomes can't, and the verb after it stays plain.",
     "ar": "cannot بتبقى can't، والفعل بعدها بيفضل في أصله."
    }
   }
  ]
 },
 {
  "id": "interested",
  "type": "grammar",
  "src": "deck vocabulary, book p.47",
  "title": {
   "en": "Interested in, and good at",
   "ar": "interested in و good at"
  },
  "lead": {
   "en": "Two phrases that carry most of this unit.",
   "ar": "تعبيرين بيشيلوا معظم الوحدة دي."
  },
  "rows": [
   {
    "q": "interested in",
    "a": "I am interested in fashion. She is interested in art."
   },
   {
    "q": "good at",
    "a": "He is good at basketball. I am not good at drawing."
   },
   {
    "q": "The question",
    "a": "Are you interested in music? Are you good at sports?"
   }
  ],
  "rules": [
   {
    "en": "Interested in takes the -ing form when a verb follows: interested in playing, not interested in play.",
    "ar": "interested in بتاخد الفعل بـ ing: interested in playing، مش interested in play."
   },
   {
    "en": "Good at is about ability, interested in is about what you like to follow.",
    "ar": "good at عن القدرة، و interested in عن اللي بتحب تتابعه."
   }
  ],
  "qs": [
   {
    "q": "Which sentence is correct?",
    "o": [
     "I am interested in playing football.",
     "I am interested in play football.",
     "I am interested on playing football.",
     "I am interesting in football."
    ],
    "a": 0,
    "why": {
     "en": "Interested in, and the verb after it takes -ing.",
     "ar": "interested in، والفعل بعدها بياخد ing."
    }
   },
   {
    "q": "Which sentence is correct?",
    "o": [
     "She is good at drawing.",
     "She is good in drawing.",
     "She is good at draw.",
     "She good at drawing."
    ],
    "a": 0,
    "why": {
     "en": "Good at, and the verb after it takes -ing.",
     "ar": "good at، والفعل بعدها بياخد ing."
    }
   },
   {
    "q": "Which sentence is correct?",
    "o": [
     "Are you interested in music?",
     "Do you interested in music?",
     "Are you interested on music?",
     "You are interested in music?"
    ],
    "a": 0,
    "why": {
     "en": "Interested takes are, and the question turns them round.",
     "ar": "interested بتاخد are، والسؤال بيقلبهم."
    }
   }
  ]
 },
 {
  "id": "listenlead",
  "type": "class",
  "src": "deck listening lead-in, book p.47",
  "title": {
   "en": "Before you listen",
   "ar": "قبل ما تسمع"
  },
  "lead": {
   "en": "Three short conversations, and the deck asks you to listen for who is speaking and what they are interested in.",
   "ar": "تلات محادثات قصيرة، والديك بيطلب تسمع مين بيتكلم ومهتم بإيه."
  },
  "ask": [
   "Who is speaking in each conversation?",
   "What is each person interested in?",
   "Who plays an instrument, and who talks about a game?"
  ],
  "tell": [
   {
    "en": "You answer these after the recording, not before it.",
    "ar": "الأسئلة دي بتتجاوب بعد التسجيل، مش قبله."
   }
  ]
 },
 {
  "id": "bestfriends",
  "type": "class",
  "src": "deck reading, book p.48",
  "title": {
   "en": "Best friends",
   "ar": "أصحاب أعزاء"
  },
  "lead": {
   "en": "The deck's reading is about Alyssa and Kaylee. Read it for what makes them different, not for every word.",
   "ar": "قراءة الديك عن Alyssa و Kaylee. اقراها عشان تعرف إيه اللي مختلف بينهم، مش كل كلمة."
  },
  "ask": [
   "What is Alyssa interested in?",
   "What is Kaylee good at?",
   "What do they both like?"
  ],
  "tell": [
   {
    "en": "The reading stage below asks the same three questions in its own words.",
    "ar": "مرحلة القراءة تحت بتسأل نفس التلات أسئلة بكلماتها."
   }
  ]
 },
 {
  "id": "yourturn",
  "type": "class",
  "src": "deck speaking page, book p.47",
  "title": {
   "en": "Your turn: ask and answer",
   "ar": "دورك: اسأل وجاوب"
  },
  "lead": {
   "en": "The deck's pair work, with the Stop box question: are you interested in soccer?",
   "ar": "شغل المجموعات في الديك، مع سؤال الـ Stop box: are you interested in soccer?"
  },
  "ask": [
   "Ask your partner three questions with are you interested in and are you good at.",
   "Answer with yes or no, and then say one more thing.",
   "Tell the class one sentence about your partner."
  ],
  "tell": [
   {
    "en": "One sentence about your partner, not about you: Mariam is interested in music, and she is good at drawing.",
    "ar": "جملة واحدة عن زميلك، مش عنك: Mariam is interested in music, and she is good at drawing."
   }
  ]
 },
 {
  "id": "profile",
  "type": "class",
  "src": "the session's own closing card",
  "title": {
   "en": "Three interests and one ability",
   "ar": "تلات اهتمامات وقدرة واحدة"
  },
  "lead": {
   "en": "The last card of the lecture, and the one the writing stage asks for.",
   "ar": "آخر كارت في المحاضرة، وهو اللي مرحلة الكتابة بتطلبه."
  },
  "ask": [
   "Two interests you like, with interested in.",
   "One interest you do not like, with I am not interested in.",
   "One thing you can do, and one thing you cannot do."
  ],
  "tell": [
   {
    "en": "Five short sentences in all. Say them to your partner before you write them.",
    "ar": "خمس جمل قصيرة في الآخر. قولها لزميلك قبل ما تكتبها."
   }
  ]
 }
];

window.PRACTICE = {
 "gIntro": {
  "en": "Can, and the two phrases",
  "ar": "can، والتعبيرين"
 },
 "gBody": {
  "en": "Can is the same for everybody, and the verb after it stays plain: I can swim, she can swim, can you swim. Interested in and good at are followed by the -ing form when a verb comes next.",
  "ar": "can زي ما هي مع كل الضمائر، والفعل بعدها في أصله: I can swim، she can swim، can you swim. و interested in و good at بيتقال بعدهم الفعل بـ ing."
 },
 "vIntro": {
  "en": "The words for interests",
  "ar": "كلمات الاهتمامات"
 },
 "vBody": {
  "en": "The deck's own words: the interests people have, the things they read and watch, and the places they go.",
  "ar": "كلمات الديك: الاهتمامات، والحاجات اللي بتتقرا وتتفرج، والأماكن."
 },
 "pass": 0.7,
 "draw": 15,
 "bank": [
  {
   "id": "g1",
   "kind": "mc",
   "ctx": "Ability",
   "q": "I ___ play the guitar, but I cannot sing.",
   "o": [
    "can",
    "cans",
    "can to",
    "am can"
   ],
   "a": 0,
   "why": "Can is the same for I, and the verb after it stays plain.",
   "ar": "can زي ما هي مع I، والفعل بعدها في أصله.",
   "w": [
    "",
    "Cans is not a word.",
    "Can never takes to.",
    "Am can puts two verbs together."
   ]
  },
  {
   "id": "g2",
   "kind": "mc",
   "ctx": "Ability, negative",
   "q": "She ___ swim, and she is afraid of water.",
   "o": [
    "can't",
    "don't can",
    "can't to",
    "not can"
   ],
   "a": 0,
   "why": "Cannot becomes can't, and it goes before the plain verb.",
   "ar": "cannot بتبقى can't، وبتيجي قبل الفعل في أصله.",
   "w": [
    "",
    "Don't can uses two auxiliaries.",
    "Can't never takes to.",
    "Not can is the wrong order."
   ]
  },
  {
   "id": "g3",
   "kind": "mc",
   "ctx": "The question",
   "q": "___ you play basketball?",
   "o": [
    "Can",
    "Do",
    "Are",
    "Does"
   ],
   "a": 0,
   "why": "A question about ability takes can before the person.",
   "ar": "سؤال القدرة بياخد can قبل الضمير.",
   "w": [
    "",
    "Do needs a main verb, and play is already there.",
    "Are needs -ing after it.",
    "Does is for he, she and it."
   ]
  },
  {
   "id": "g4",
   "kind": "mc",
   "ctx": "He and can",
   "q": "He ___ draw very well.",
   "o": [
    "can",
    "cans",
    "can to",
    "is can"
   ],
   "a": 0,
   "why": "Can does not change with he.",
   "ar": "can ما بتتغيرش مع he.",
   "w": [
    "",
    "Cans is not a word.",
    "Can never takes to.",
    "Is can puts two verbs together."
   ]
  },
  {
   "id": "g5",
   "kind": "mc",
   "ctx": "Interested in",
   "q": "I am interested ___ music.",
   "o": [
    "in",
    "on",
    "at",
    "of"
   ],
   "a": 0,
   "why": "The phrase is interested in.",
   "ar": "التعبير هو interested in.",
   "w": [
    "",
    "On is not used with interested.",
    "At is for good at.",
    "Of is not used here."
   ]
  },
  {
   "id": "g6",
   "kind": "mc",
   "ctx": "Interested in plus a verb",
   "q": "She is interested in ___ the piano.",
   "o": [
    "playing",
    "play",
    "plays",
    "to play"
   ],
   "a": 0,
   "why": "After a preposition the verb takes -ing.",
   "ar": "بعد حرف الجر الفعل بياخد ing.",
   "w": [
    "",
    "Play is the plain form.",
    "Plays is for he or she in the present.",
    "To play cannot follow in."
   ]
  },
  {
   "id": "g7",
   "kind": "mc",
   "ctx": "Good at",
   "q": "He is good ___ football.",
   "o": [
    "at",
    "in",
    "on",
    "for"
   ],
   "a": 0,
   "why": "The phrase is good at.",
   "ar": "التعبير هو good at.",
   "w": [
    "",
    "In is not used with good here.",
    "On is not used with good here.",
    "For is not used here."
   ]
  },
  {
   "id": "g8",
   "kind": "mc",
   "ctx": "Good at plus a verb",
   "q": "I am not good at ___ .",
   "o": [
    "drawing",
    "draw",
    "draws",
    "to draw"
   ],
   "a": 0,
   "why": "After at the verb takes -ing.",
   "ar": "بعد at الفعل بياخد ing.",
   "w": [
    "",
    "Draw is the plain form.",
    "Draws is for he or she.",
    "To draw cannot follow at."
   ]
  },
  {
   "id": "g9",
   "kind": "mc",
   "ctx": "The question about interests",
   "q": "___ you interested in fashion?",
   "o": [
    "Are",
    "Do",
    "Does",
    "Is"
   ],
   "a": 0,
   "why": "Interested takes are with you.",
   "ar": "interested بتاخد are مع you.",
   "w": [
    "",
    "Do needs a main verb.",
    "Does is for he, she and it.",
    "Is goes with he, she and it."
   ]
  },
  {
   "id": "g10",
   "kind": "mc",
   "ctx": "Present simple, he",
   "q": "She ___ music every evening.",
   "o": [
    "listens to",
    "listen to",
    "listens",
    "listening to"
   ],
   "a": 0,
   "why": "He, she and it take -s, and listen needs to before the thing.",
   "ar": "he و she و it بياخدوا s، و listen محتاجة to قبل الحاجة.",
   "w": [
    "",
    "Listen without -s is for I, you, we and they.",
    "Listens needs to before music.",
    "Listening needs is before it."
   ]
  },
  {
   "id": "g11",
   "kind": "mc",
   "ctx": "Present simple, they",
   "q": "They ___ films at the weekend.",
   "o": [
    "watch",
    "watches",
    "watching",
    "is watch"
   ],
   "a": 0,
   "why": "They take the plain verb.",
   "ar": "they بتاخد الفعل في أصله.",
   "w": [
    "",
    "Watches is for he, she and it.",
    "Watching needs are before it.",
    "Is watch is not a verb form."
   ]
  },
  {
   "id": "g12",
   "kind": "mc",
   "ctx": "Both halves",
   "q": "I like music, ___ I don't like shopping.",
   "o": [
    "but",
    "and",
    "or",
    "so"
   ],
   "a": 0,
   "why": "But joins two different ideas.",
   "ar": "but بتربط فكرتين مختلفين.",
   "w": [
    "",
    "And joins two similar ideas.",
    "Or gives a choice.",
    "So gives a result."
   ]
  },
  {
   "id": "v1",
   "kind": "mc",
   "ctx": "Music",
   "q": "He plays the ___ in a band.",
   "o": [
    "guitar",
    "gym",
    "game",
    "gallery"
   ],
   "a": 0,
   "why": "A guitar is the instrument you play in a band.",
   "ar": "guitar هي الآلة اللي بتتعزف في فرقة.",
   "w": [
    "",
    "A gym is a place for sport.",
    "A game is something you play with rules.",
    "A gallery shows pictures."
   ]
  },
  {
   "id": "v2",
   "kind": "mc",
   "ctx": "Sports",
   "q": "They play ___ every Friday after school.",
   "o": [
    "basketball",
    "magazines",
    "messaging",
    "fashion"
   ],
   "a": 0,
   "why": "Basketball is the sport.",
   "ar": "basketball هي الرياضة.",
   "w": [
    "",
    "Magazines are something you read.",
    "Messaging is writing on a phone.",
    "Fashion is about clothes."
   ]
  },
  {
   "id": "v3",
   "kind": "mc",
   "ctx": "What you read",
   "q": "She buys two ___ every month and reads them at home.",
   "o": [
    "magazines",
    "movies",
    "messages",
    "musics"
   ],
   "a": 0,
   "why": "Magazines are the things you buy and read.",
   "ar": "magazines هي الحاجات اللي بتشتريها وتقراها.",
   "w": [
    "",
    "Movies are watched, not bought to read.",
    "Messages are short and on a phone.",
    "Musics is not a word."
   ]
  },
  {
   "id": "v4",
   "kind": "mc",
   "ctx": "On a phone",
   "q": "My cousin sends me ___ every evening.",
   "o": [
    "messages",
    "magazines",
    "movies",
    "musics"
   ],
   "a": 0,
   "why": "Messages are what you send on a phone.",
   "ar": "messages هي اللي بتبعت على الموبايل.",
   "w": [
    "",
    "Magazines are printed.",
    "Movies are watched.",
    "Musics is not a word."
   ]
  },
  {
   "id": "v5",
   "kind": "mc",
   "ctx": "Clothes",
   "q": "She is interested in ___ , and she reads about new clothes every week.",
   "o": [
    "fashion",
    "fishing",
    "furniture",
    "football"
   ],
   "a": 0,
   "why": "Fashion is about clothes.",
   "ar": "fashion عن الهدوم.",
   "w": [
    "",
    "Fishing is a sport.",
    "Furniture is what is in a room.",
    "Football is a sport."
   ]
  },
  {
   "id": "v6",
   "kind": "mc",
   "ctx": "Games",
   "q": "He likes ___ on his computer after homework.",
   "o": [
    "gaming",
    "gym",
    "gallery",
    "guitar"
   ],
   "a": 0,
   "why": "Gaming is playing computer games.",
   "ar": "gaming هي اللعب على الكمبيوتر.",
   "w": [
    "",
    "A gym is for sport.",
    "A gallery shows pictures.",
    "A guitar is an instrument."
   ]
  },
  {
   "id": "v7",
   "kind": "mc",
   "ctx": "Shops",
   "q": "She goes ___ every Saturday with her mother.",
   "o": [
    "shopping",
    "swimming",
    "singing",
    "studying"
   ],
   "a": 0,
   "why": "Shopping is going to shops to buy things.",
   "ar": "shopping هي الروح للسوق للشراء.",
   "w": [
    "",
    "Swimming is in water.",
    "Singing is with your voice.",
    "Studying is school work."
   ]
  },
  {
   "id": "v8",
   "kind": "mc",
   "ctx": "Films",
   "q": "What is your favourite ___ ? Mine is about a robot.",
   "o": [
    "movie",
    "magazine",
    "message",
    "music"
   ],
   "a": 0,
   "why": "A movie is a film.",
   "ar": "movie هو الفيلم.",
   "w": [
    "",
    "A magazine is something you read.",
    "A message is short and on a phone.",
    "Music is what you listen to."
   ]
  },
  {
   "id": "v9",
   "kind": "mc",
   "ctx": "Sport you do in water",
   "q": "Can you ___ ? The pool is open on Sunday.",
   "o": [
    "swim",
    "sing",
    "draw",
    "dance"
   ],
   "a": 0,
   "why": "Swim is what you do in water.",
   "ar": "swim هو اللي بتعمله في الماء.",
   "w": [
    "",
    "Sing is with your voice.",
    "Draw is with a pencil.",
    "Dance is with your body and music."
   ]
  },
  {
   "id": "v10",
   "kind": "mc",
   "ctx": "With a pencil",
   "q": "She can ___ animals very well.",
   "o": [
    "draw",
    "swim",
    "shop",
    "listen"
   ],
   "a": 0,
   "why": "Draw is what you do with a pencil.",
   "ar": "draw هو اللي بتعمله بالقلم.",
   "w": [
    "",
    "Swim is in water.",
    "Shop is in a shop.",
    "Listen is with your ears."
   ]
  },
  {
   "id": "v11",
   "kind": "mc",
   "ctx": "With your voice",
   "q": "He can ___ an English song.",
   "o": [
    "sing",
    "swim",
    "draw",
    "shop"
   ],
   "a": 0,
   "why": "Sing is what you do with a song.",
   "ar": "sing هو اللي بتعمله بأغنية.",
   "w": [
    "",
    "Swim is in water.",
    "Draw is with a pencil.",
    "Shop is in a shop."
   ]
  },
  {
   "id": "v12",
   "kind": "mc",
   "ctx": "A place for sport",
   "q": "She goes to the ___ after school to play.",
   "o": [
    "gym",
    "gallery",
    "magazine",
    "guitar"
   ],
   "a": 0,
   "why": "A gym is a place for sport.",
   "ar": "gym هو مكان للرياضة.",
   "w": [
    "",
    "A gallery shows pictures.",
    "A magazine is something you read.",
    "A guitar is an instrument."
   ]
  }
 ]
};

window.LISTEN = {
 "title": {
  "en": "Listening: that's awesome!",
  "ar": "الاستماع: ده جامد!"
 },
 "lead": {
  "en": "A new recording, written for this session: three short conversations in three places - the school library, the yard of the building, and the door of the building. It does the same job as the deck's own listening, with the session's words, and it is not the book's audio.",
  "ar": "تسجيل جديد، مكتوب للجلسة دي: تلات محادثات قصيرة في تلات أماكن - مكتبة المدرسة، وفناء العمارة، وباب العمارة. بيعمل نفس شغل سماع الديك، بكلمات الجلسة، وهو مش تسجيل الكتاب."
 },
 "src": {
  "en": "The deck's own recording, track 53, book page 47: three conversations, That's Awesome!. It replaces the dialogue the platform used to play here. Windows measured off the deck's file.",
  "ar": "تسجيل الديك نفسه، تراك ٥٣، صفحة ٤٧: تلات محادثات، That's Awesome!. حل محل الحوار اللي المنصة كانت بتشغله هنا. التوقيتات مقيسة من ملف الديك."
 },
 "people": {
  "Tony": {
   "en": "Tony",
   "ar": "توني"
  },
  "Leah": {
   "en": "Leah",
   "ar": "ليا"
  },
  "Jules": {
   "en": "Jules, the singer",
   "ar": "جولز، المغنية"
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
    "en": "Three conversations, three places. Before you hear them, look at the three questions: who speaks in each one, what each person is interested in, and who plays an instrument.",
    "ar": "تلات محادثات، وتلات أماكن. قبل ما تسمع، بص على التلات أسئلة: مين بيتكلم في كل واحدة، وكل واحد مهتم بإيه، ومين بيعزف آلة."
   },
   "phrase": "That's awesome.",
   "line": "l02",
   "say": {
    "start": 5.55,
    "end": 8.35
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلام بيتوصل إزاي"
   },
   "body": {
    "en": "Listen for interested in and good at, because both carry the answer: are you interested in music, are you good at it.",
    "ar": "اسمع interested in و good at، لأن الاتنين فيهم الإجابة: are you interested in music، are you good at it."
   },
   "phrase": "He plays the guitar too, and he is very good at it.",
   "line": "l03",
   "say": {
    "start": 8.85,
    "end": 13.01
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The whole conversation",
    "ar": "المحادثات كلها"
   },
   "body": {
    "en": "Now all three, without stopping, and the place changes after the fifth and the tenth line. Then answer the six questions.",
    "ar": "دلوقتي التلاتة كلهم، من غير توقف، والمكان بيتغير بعد السطر الخامس والعاشر. وبعدين جاوب الست أسئلة."
   },
   "phrase": "Not really. But I like it, and I am not the worst.",
   "line": "l10",
   "say": {
    "start": 36.05,
    "end": 40.08
   }
  }
 ],
 "dlg": {
  "audio": "eb4s1-listen-53.mp3",
  "lines": [
   {
    "id": "l01",
    "who": "Tony",
    "start": 1.865,
    "end": 38.006,
    "en": "Conversation 1. Hey, Tony. Hey, Leah. What's up? I'm in my bedroom. What about you, Tony? I'm at the mall, in the computer store. Guess what? There's a new tablet here. What's it like? It's awesome. It's really fast.",
    "ar": "محادثة ١. يا توني. يا ليا. إيه الأخبار؟ أنا في أوضتي. وإنت يا توني؟ أنا في المول، في محل الكمبيوتر. خمّن إيه؟ في تابلت جديد هنا. شكله إيه؟ تحفة. سريع جدًا."
   },
   {
    "id": "l02",
    "who": "Leah",
    "start": 40.897,
    "end": 67.513,
    "en": "Conversation 2. Hey. What's this game? It's Race 3. Oh, wow. Is that your guitar under the desk? What? Oh, no. Sorry. It's okay. I'm not very good at this game. Well, it's a hard game.",
    "ar": "محادثة ٢. هاي. اللعبة دي إيه؟ دي Race 3. يا سلام. ده جيتارك تحت الترابيزة؟ إيه؟ لأ، آسف. ولا يهمك. أنا مش شاطر في اللعبة دي. طيب، دي لعبة صعبة."
   },
   {
    "id": "l03",
    "who": "Jules",
    "start": 69.463,
    "end": 93.538,
    "en": "Conversation 3. Check this out. It's new. That's totally awesome. Who is it? It's a British singer. Her name is Jules. This song's from a movie. It's great.",
    "ar": "محادثة ٣. بص على ده. جديد. ده تحفة خالص. مين دي؟ مغنية بريطانية. اسمها جولز. الأغنية دي من فيلم. تحفة."
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "Where is Tony?",
   "o": [
    "At the mall, in the computer store",
    "In his bedroom",
    "At school",
    "In a restaurant"
   ],
   "a": 0,
   "why": {
    "en": "He says he is at the mall, in the computer store.",
    "ar": "بيقول إنه في المول، في محل الكمبيوتر."
   }
  },
  {
   "id": "q2",
   "q": "What does Tony think of the new tablet?",
   "o": [
    "It is awesome and really fast",
    "It is too expensive",
    "It is slow",
    "It is too small"
   ],
   "a": 0,
   "why": {
    "en": "He says it is awesome and really fast.",
    "ar": "بيقول إنه تحفة وسريع جدًا."
   }
  },
  {
   "id": "q3",
   "q": "What is under the desk?",
   "o": [
    "A guitar",
    "A tablet",
    "A game",
    "A phone"
   ],
   "a": 0,
   "why": {
    "en": "Leah asks if that is his guitar under the desk.",
    "ar": "ليا بتسأل إذا كان ده جيتاره تحت الترابيزة."
   }
  },
  {
   "id": "q4",
   "q": "Who is good at the game?",
   "o": [
    "Neither of them",
    "Tony",
    "Leah",
    "Both of them"
   ],
   "a": 0,
   "why": {
    "en": "One says I am not very good at this game, and the other calls it a hard game, so neither is good at it.",
    "ar": "واحد بيقول مش شاطر في اللعبة، والتاني بيقول دي لعبة صعبة، فمفيش حد شاطر."
   }
  },
  {
   "id": "q5",
   "q": "Where is the singer from?",
   "o": [
    "Britain",
    "The United States",
    "Italy",
    "South Africa"
   ],
   "a": 0,
   "why": {
    "en": "The song is by a British singer, Jules.",
    "ar": "الأغنية لمغنية بريطانية، جولز."
   }
  },
  {
   "id": "q6",
   "q": "What is the song from?",
   "o": [
    "A movie",
    "A game",
    "A magazine",
    "A restaurant"
   ],
   "a": 0,
   "why": {
    "en": "The last line says the song is from a movie.",
    "ar": "آخر سطر بيقول الأغنية من فيلم."
   }
  }
 ]
};

window.SHADOW = {
 "audio": "eb4s1-listen.mp3",
 "minTakes": 1,
 "note": {
  "en": "Six lines from the listening, at their own timings in that file. The slow version of each line is a separate clip.",
  "ar": "ستة سطور من الاستماع، بتوقيتاتها في الملف. النسخة البطيئة من كل سطر تسجيل لوحده."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Toni",
   "slow": "eb4s1-s01-slow.wav",
   "start": 8.85,
   "end": 13.01,
   "ref": "l03",
   "text": "My cousin. He plays the guitar too, and he is very good at it.",
   "ar": "ابن خالتي. بيعزف جيتار كمان، وهو شاطر فيه أوي.",
   "tip": {
    "en": "Two short sentences, and good at runs together.",
    "ar": "جملتين قصيرين، و good at بيتقالوا مع بعض."
   }
  },
  {
   "id": "s02",
   "who": "Toni",
   "slow": "eb4s1-s02-slow.wav",
   "start": 16.04,
   "end": 19.74,
   "ref": "l05",
   "text": "Yes, I love it. I listen every day, on the bus.",
   "ar": "أيوه، بحبها. بسمع كل يوم في الأتوبيس.",
   "tip": {
    "en": "Every day carries the stress, and on the bus is quick.",
    "ar": "every day عليها النبر، و on the bus بتتقال بسرعة."
   }
  },
  {
   "id": "s03",
   "who": "Karim",
   "slow": "eb4s1-s03-slow.wav",
   "start": 30.46,
   "end": 33.62,
   "ref": "l08",
   "text": "That's awesome. I play football on Fridays with the neighbours.",
   "ar": "ده جامد. أنا بلعب كورة يوم الجمعة مع الجيران.",
   "tip": {
    "en": "That's awesome is one breath, and the stress falls on Fridays.",
    "ar": "that's awesome في نفس واحد، والنبر على Fridays."
   }
  },
  {
   "id": "s04",
   "who": "Karim",
   "slow": "eb4s1-s04-slow.wav",
   "start": 36.05,
   "end": 40.08,
   "ref": "l10",
   "text": "Not really. But I like it, and I am not the worst.",
   "ar": "مش أوي. بس بحبها، ومش أسوأ واحد.",
   "tip": {
    "en": "Not really is flat, and the worst is the loudest part.",
    "ar": "not really بنبرة مسطحة، و the worst أعلى حاجة."
   }
  },
  {
   "id": "s05",
   "who": "Leah",
   "slow": "eb4s1-s05-slow.wav",
   "start": 49.08,
   "end": 53.93,
   "ref": "l13",
   "text": "My brother Sami has hundreds of them. He watches one every night.",
   "ar": "أخويا سامي عنده مئات منها. بيتفرج على واحد كل ليلة.",
   "tip": {
    "en": "Hundreds is long and stressed; every night is quicker.",
    "ar": "hundreds طويلة وعليها نبر؛ every night أسرع."
   }
  },
  {
   "id": "s06",
   "who": "Leah",
   "slow": "eb4s1-s06-slow.wav",
   "start": 62.18,
   "end": 67.44,
   "ref": "l16",
   "text": "A black and white film about a train. Sami says it is boring.",
   "ar": "فيلم أبيض وأسود عن قطر. سامي بيقول إنه ممل.",
   "tip": {
    "en": "Black and white runs as one block; boring falls at the end.",
    "ar": "black and white بيتقالوا كبلوك واحد؛ boring بتنزل في الآخر."
   }
  }
 ]
};

window.READING = {
 "title": {
  "en": "Reading: Best Friends",
  "ar": "القراءة: أعز صاحبين"
 },
 "lead": {
  "en": "The deck's own reading, book page 48, and the book's own recording of it, track 54. Alyssa and Kaylee are best friends and very different.",
  "ar": "قراءة الديك، صفحة ٤٨، وتسجيل الكتاب نفسه، تراك ٥٤. أليسا وكايلي أعز صاحبين ومختلفين جدًا."
 },
 "src": {
  "en": "The deck's reading text and the deck's embedded recording, track 54.",
  "ar": "نص قراءة الديك والتسجيل المضمّن فيه، تراك ٥٤."
 },
 "passage": [
  "I'm Alyssa, and this is Kaylee. We're 14, and our birthdays are on the same day, June 25th. Kaylee's apartment is across from my apartment, and we're in the same class. We're best friends, but we're very different.",
  "I like music and sports. I'm good at basketball, and I'm on the school team. I like music too, but I don't like sports. I'm interested in art and fashion. My favourite website is teenvogue.com. It's really cool. My blog, alyssascloset.com, is about fashion, and it's popular at school.",
  "I'm not a fan of fashion. Jeans and sneakers are my fashion. I'm interested in technology, and I like gaming a lot. My favourite game is The Sims. I don't like Kaylee's computer games, but I like messaging my friends on my phone. Kaylee likes messaging too."
 ],
 "pass": 0.7,
 "personal": {
  "q": {
   "en": "Now write about yourself, in four sentences: two interests you like, one you do not like, and one thing you are good at.",
   "ar": "اكتب عن نفسك في أربع جمل: اهتمامين بتحبهم، وواحد مش بتحبه، وحاجة واحدة بتعملها كويس."
  },
  "model": {
   "en": "I am interested in music and gaming. I am not interested in shopping. I am good at drawing. I am not good at basketball, but I like watching it.",
   "ar": "أنا مهتم بالموسيقى والجيمز. مش مهتم بالتسوق. أنا شاطر في الرسم. مش شاطر في الباسكت، بس بحب أتفرج عليه."
  }
 },
 "qs": [
  {
   "id": "r1",
   "q": "How old are Alyssa and Kaylee?",
   "o": [
    "14",
    "13",
    "15",
    "16"
   ],
   "a": 0,
   "why": {
    "en": "They say they are 14, and their birthdays are on the same day.",
    "ar": "بيقولوا إنهم ١٤، وأعياد ميلادهم في نفس اليوم."
   }
  },
  {
   "id": "r2",
   "q": "Where does Kaylee live?",
   "o": [
    "Across from Alyssa's apartment",
    "In another city",
    "In Alyssa's house",
    "At school"
   ],
   "a": 0,
   "why": {
    "en": "Kaylee's apartment is across from Alyssa's apartment.",
    "ar": "شقة كايلي قصاد شقة أليسا."
   }
  },
  {
   "id": "r3",
   "q": "What is Alyssa good at?",
   "o": [
    "Basketball",
    "Gaming",
    "Fashion",
    "Messaging"
   ],
   "a": 0,
   "why": {
    "en": "She says she is good at basketball and on the school team.",
    "ar": "بتقول إنها شاطرة في الباسكت وفريق المدرسة."
   }
  },
  {
   "id": "r4",
   "q": "What is Alyssa's blog about?",
   "o": [
    "Fashion",
    "Basketball",
    "Computer games",
    "Music"
   ],
   "a": 0,
   "why": {
    "en": "Her blog, alyssascloset.com, is about fashion.",
    "ar": "مدونتها alyssascloset.com عن الموضة."
   }
  },
  {
   "id": "r5",
   "q": "What does Kaylee like doing on her phone?",
   "o": [
    "Messaging her friends",
    "Watching movies",
    "Shopping",
    "Reading blogs"
   ],
   "a": 0,
   "why": {
    "en": "She says she likes messaging her friends on her phone.",
    "ar": "بتقول بتحب تبعت رسايل لصحابها على تليفونها."
   }
  },
  {
   "id": "r6",
   "q": "What is Kaylee's favourite game?",
   "o": [
    "The Sims",
    "Race 3",
    "Mamma Mia",
    "Basketball"
   ],
   "a": 0,
   "why": {
    "en": "She says her favourite game is The Sims.",
    "ar": "بتقول لعبتها المفضلة The Sims."
   }
  }
 ],
 "audio": "eb4s1-reading-54.mp3",
 "audioLabel": {
  "en": "Track 54, the book's recording of this text",
  "ar": "تراك ٥٤، تسجيل الكتاب للنص ده"
 }
};

window.WRITING = {
 "title": {
  "en": "Writing: my interests, in five sentences",
  "ar": "الكتابة: اهتماماتي في خمس جمل"
 },
 "lead": {
  "en": "Write five short sentences about your interests: two you like, one you do not like, one thing you can do, and one thing you cannot do.",
  "ar": "اكتب خمس جمل قصيرة عن اهتماماتك: اتنين بتحبهم، وواحد مش بتحبه، وحاجة بتعرف تعملها، وحاجة مش بتعرف تعملها."
 },
 "min": 25,
 "max": 60,
 "must": [
  "two interests you like, with interested in",
  "one interest you do not like, with I am not interested in",
  "one thing you can do, with can",
  "one thing you cannot do, with can't"
 ],
 "rubric": [
  "Five short sentences, one idea each.",
  "Interested in and good at used correctly.",
  "Can and can't with the plain verb after them.",
  "Every sentence is about you, not about somebody else."
 ],
 "model": "I am interested in music and gaming. I am not interested in shopping. I am good at drawing. I can play the guitar, but I can't sing. My favourite movie is about a robot.",
 "checklist": [
  "Did you write five sentences?",
  "Are there two interests you like?",
  "Is there one you do not like?",
  "Is there one thing you can do, and one you cannot?"
 ]
};

window.SPEAKING = {
 "title": {
  "en": "Speaking: your interests and your abilities",
  "ar": "التحدث: اهتماماتك وقدراتك"
 },
 "lead": {
  "en": "Answer in short sentences, and use interested in, good at, can and can't.",
  "ar": "جاوب بجمل قصيرة، واستخدم interested in و good at و can و can't."
 },
 "need": 20,
 "prompts": [
  "Are you interested in music? What kind?",
  "What are you good at?",
  "What can you do that your friend cannot?",
  "What is your favourite movie or game, and why?",
  "Ask your partner three questions with can and interested in."
 ]
};

window.RETRIEVAL = {
 "title": {
  "en": "Spaced retrieval",
  "ar": "الاسترجاع المتباعد"
 },
 "intro": {
  "en": "Language from EB1, EB2 and the six sessions before this one, in situations it has never been in. Answer from memory first: the reasons come after you answer.",
  "ar": "لغة من EB1 و EB2 والست جلسات اللي قبل دي، في مواقف عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد الإجابة."
 },
 "pools": {
  "d1": {
   "from": {
    "en": "EB1 and EB2",
    "ar": "EB1 و EB2"
   },
   "items": [
    {
     "id": "d1a",
     "q": "___ is your schoolbag? \"It's under the desk.\"",
     "o": [
      "Where",
      "Who",
      "What",
      "When"
     ],
     "a": 0,
     "why": {
      "en": "A place answer takes Where.",
      "ar": "إجابة مكان بتاخد Where."
     },
     "w": [
      "",
      "Who asks about a person.",
      "What asks about a thing.",
      "When asks about a time."
     ]
    },
    {
     "id": "d1b",
     "q": "My sisters ___ at school now.",
     "o": [
      "are",
      "is",
      "am",
      "be"
     ],
     "a": 0,
     "why": {
      "en": "Two people take are.",
      "ar": "اتنين بياخدوا are."
     },
     "w": [
      "",
      "Is goes with one person.",
      "Am is only used with I.",
      "Be cannot follow a subject."
     ]
    },
    {
     "id": "d1c",
     "q": "___ there any milk in the fridge?",
     "o": [
      "Is",
      "Are",
      "Am",
      "Be"
     ],
     "a": 0,
     "why": {
      "en": "Milk is one thing, so Is.",
      "ar": "اللبن حاجة واحدة."
     },
     "w": [
      "",
      "Are goes with two or more.",
      "Am is only used with I.",
      "Be cannot open a question."
     ]
    },
    {
     "id": "d1d",
     "q": "That is my aunt. ___ house is near the school.",
     "o": [
      "Her",
      "His",
      "Their",
      "Our"
     ],
     "a": 0,
     "why": {
      "en": "An aunt is one female person, so Her.",
      "ar": "الخالة ست واحدة، فبنقول Her."
     },
     "w": [
      "",
      "His is for a male person.",
      "Their is for two or more.",
      "Our is for the speaker's own."
     ]
    },
    {
     "id": "d1e",
     "q": "___ do you have lunch? \"At two o'clock.\"",
     "o": [
      "When",
      "Where",
      "Who",
      "What"
     ],
     "a": 0,
     "why": {
      "en": "A time answer takes When.",
      "ar": "إجابة وقت بتاخد When."
     },
     "w": [
      "",
      "Where asks about a place.",
      "Who asks about a person.",
      "What asks about a thing."
     ]
    }
   ]
  },
  "d3": {
   "from": {
    "en": "EB2 and EB3",
    "ar": "EB2 و EB3"
   },
   "items": [
    {
     "id": "d3a",
     "q": "My father ___ like coffee. He likes tea.",
     "o": [
      "doesn't",
      "don't",
      "isn't",
      "aren't"
     ],
     "a": 0,
     "why": {
      "en": "He takes doesn't in the negative.",
      "ar": "he بتاخد doesn't في النفي."
     },
     "w": [
      "",
      "Don't goes with I, you, we and they.",
      "Isn't goes with a name and an adjective, not with like.",
      "Aren't goes with two or more."
     ]
    },
    {
     "id": "d3b",
     "q": "There ___ two banks in my street.",
     "o": [
      "are",
      "is",
      "am",
      "be"
     ],
     "a": 0,
     "why": {
      "en": "Two banks take are.",
      "ar": "بنكين بياخدوا are."
     },
     "w": [
      "",
      "Is goes with one thing.",
      "Am is only used with I.",
      "Be cannot follow there."
     ]
    },
    {
     "id": "d3c",
     "q": "Are those your books? \"Yes, they're ___.\"",
     "o": [
      "mine",
      "my",
      "me",
      "I"
     ],
     "a": 0,
     "why": {
      "en": "A short answer about ownership uses mine.",
      "ar": "الإجابة القصيرة عن الملكية بتاخد mine."
     },
     "w": [
      "",
      "My comes before a noun.",
      "Me is an object pronoun.",
      "I is a subject pronoun."
     ]
    }
   ]
  }
 }
};

window.PREP = {
 "title": {
  "en": "Preparation for the next session",
  "ar": "تحضير للجلسة الجاية"
 },
 "next": {
  "level": 4,
  "session": 2,
  "title": {
   "en": "Like, and what people can do",
   "ar": "like، واللي الناس بتعرفه تعمله"
  }
 },
 "pass": 0.7,
 "marks": [
  "like",
  "don't like",
  "can",
  "can't"
 ],
 "readingTitle": {
  "en": "The conversation: two cousins after school",
  "ar": "المحادثة: ولاد خالة بعد المدرسة"
 },
 "errorNote": {
  "en": "This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.",
  "ar": "ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني."
 },
 "vocab": [
  {
   "en": "like",
   "ar": "يحب",
   "pct": 100,
   "ex": "I like music.",
   "def": "To enjoy something. The verb after it stays plain.",
   "src": "session"
  },
  {
   "en": "likes",
   "ar": "بيحب",
   "pct": 100,
   "ex": "He likes music.",
   "def": "The same, but with he, she or it.",
   "src": "session"
  },
  {
   "en": "don't like",
   "ar": "مش بيحب",
   "pct": 100,
   "ex": "I don't like shopping.",
   "def": "The negative: do not like.",
   "src": "session"
  },
  {
   "en": "can",
   "ar": "يقدر",
   "pct": 100,
   "ex": "I can swim. She can play the guitar.",
   "def": "Says you are able to do something. It never changes.",
   "src": "session"
  },
  {
   "en": "can't",
   "ar": "مش قادر",
   "pct": 100,
   "ex": "No, I can't.",
   "def": "Cannot, in the short answer.",
   "src": "session"
  },
  {
   "en": "able to",
   "ar": "قادر على",
   "pct": 100,
   "ex": "Can says you are able to do something.",
   "def": "What can means.",
   "src": "session"
  },
  {
   "en": "short answer",
   "ar": "إجابة قصيرة",
   "pct": 100,
   "ex": "Can you swim? Yes, I can.",
   "def": "The two or three words that answer a can question.",
   "src": "session"
  },
  {
   "en": "favourite",
   "ar": "المفضل",
   "pct": 100,
   "ex": "My favourite film is about a train.",
   "def": "The one you like most.",
   "src": "session"
  }
 ],
 "quiz": [
  {
   "id": "p1",
   "q": "\"I ___ like shopping. It is boring.\"",
   "o": [
    "don't",
    "doesn't",
    "not",
    "am not"
   ],
   "a": 0,
   "why": {
    "en": "With I the negative is don't.",
    "ar": "مع I النفي هو don't."
   }
  },
  {
   "id": "p2",
   "q": "\"She ___ sing very well.\"",
   "o": [
    "can",
    "cans",
    "can to",
    "is can"
   ],
   "a": 0,
   "why": {
    "en": "Can does not change with she.",
    "ar": "can ما بتتغيرش مع she."
   }
  },
  {
   "id": "p3",
   "q": "\"He is good ___ football.\"",
   "o": [
    "at",
    "in",
    "on",
    "of"
   ],
   "a": 0,
   "why": {
    "en": "The phrase is good at.",
    "ar": "التعبير هو good at."
   }
  },
  {
   "id": "p4",
   "q": "\"Are you interested ___ music?\"",
   "o": [
    "in",
    "on",
    "at",
    "for"
   ],
   "a": 0,
   "why": {
    "en": "The phrase is interested in.",
    "ar": "التعبير هو interested in."
   }
  },
  {
   "id": "p5",
   "q": "\"My ___ game is football.\"",
   "o": [
    "favourite",
    "favour",
    "favourites",
    "favouring"
   ],
   "a": 0,
   "why": {
    "en": "Favourite is the adjective before the noun.",
    "ar": "favourite هي الصفة قبل الاسم."
   }
  }
 ],
 "dialogue": [
  {
   "who": "Mariam",
   "text": "Sami, do you like football?",
   "ar": "سامي، بتحب الكورة؟",
   "audio": "prep-eb4s1-s01.mp3"
  },
  {
   "who": "Sami",
   "text": "I like watching it, but I can't play it well. I am good at basketball.",
   "ar": "بحب أتفرج عليها، بس مش بعرف ألعبها كويس. أنا شاطر في الباسكت.",
   "audio": "prep-eb4s1-s02.mp3"
  },
  {
   "who": "Mariam",
   "text": "I don't like basketball. I like music, and I can play the guitar.",
   "ar": "أنا مش بحب الباسكت. بحب الموسيقى، وبعرف ألعب جيتار.",
   "audio": "prep-eb4s1-s03.mp3"
  },
  {
   "who": "Sami",
   "text": "Can you sing as well?",
   "ar": "وبتعرفي تغني كمان؟",
   "audio": "prep-eb4s1-s04.mp3"
  },
  {
   "who": "Mariam",
   "text": "No, I can't sing at all. But my sister can, and she is interested in music too.",
   "ar": "لأ، مش بعرف أغني خالص. بس أختي بتعرف، وهي كمان مهتمة بالموسيقى.",
   "audio": "prep-eb4s1-s05.mp3"
  },
  {
   "who": "Sami",
   "text": "Then ask her to come with us on Friday. I also like music, and I can listen for hours.",
   "ar": "يبقى قوليلها تيجي معانا الجمعة. أنا كمان بحب الموسيقى، وبعرف أسمع لساعات.",
   "audio": "prep-eb4s1-s06.mp3"
  }
 ],
 "readQ": {
  "q": "What can Sami do, and what can he not do?",
  "o": [
   "He can play basketball, but he can't play football well",
   "He can play football, but he can't play basketball",
   "He can sing, but he can't play the guitar",
   "He can play the guitar, but he can't sing"
  ],
  "a": 0,
  "why": {
   "en": "He says he is good at basketball, and he can't play football well.",
   "ar": "بيقول إنه شاطر في الباسكت، ومش بيعرف يلعب الكورة كويس."
  }
 },
 "dialoguePending": false,
 "wordsAudio": false,
 "video": {
  "file": "eb4s1-prep.mp4",
  "poster": "eb4s1-prep-poster.jpg",
  "covers": [
   {
    "en": "the title: what you like and what you can do",
    "ar": "العنوان: بتحب إيه، وتقدر تعمل إيه"
   },
   {
    "en": "like works like this: I like music, he likes music, do you like music?",
    "ar": "like كده: I like music، he likes music، do you like music؟"
   },
   {
    "en": "the negative: I do not like it, or I don't like it",
    "ar": "النفي: I do not like it، أو I don't like it"
   },
   {
    "en": "can says you are able to do something: I can swim",
    "ar": "can معناها إنك قادر تعمل حاجة: I can swim"
   },
   {
    "en": "can never changes: he can, not he cans, and no to after it",
    "ar": "can ما بتتغيرش: he can، مش he cans، ومن غير to بعدها"
   },
   {
    "en": "the question and the short answer: can you swim? yes, I can",
    "ar": "السؤال والإجابة القصيرة: can you swim؟ yes, I can"
   }
  ]
 },
 "videoQs": [
  {
   "id": "v1",
   "q": "What comes after like?",
   "o": [
    "The plain verb",
    "The -ing form",
    "To and the verb",
    "The past"
   ],
   "a": 0,
   "why": {
    "en": "The video says I like music, with the plain verb.",
    "ar": "الفيديو بيقول I like music، بالفعل في أصله."
   }
  },
  {
   "id": "v2",
   "q": "Does can change with he or she?",
   "o": [
    "No, it stays can",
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
    "The verb with no to",
    "To and the verb",
    "The -ing form",
    "Nothing"
   ],
   "a": 0,
   "why": {
    "en": "The video says the verb after can has no to.",
    "ar": "الفيديو بيقول إن الفعل بعد can من غير to."
   }
  },
  {
   "id": "v4",
   "q": "What does the video ask you to bring to the next session?",
   "o": [
    "One sentence with like and one with can",
    "A list of ten interests",
    "A photo of your family",
    "A drawing of a guitar"
   ],
   "a": 0,
   "why": {
    "en": "It asks for one sentence with like and one with can.",
    "ar": "بيطلب جملة بـ like وجملة بـ can."
   }
  }
 ]
};
