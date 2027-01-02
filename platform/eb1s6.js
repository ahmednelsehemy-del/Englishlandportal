/* EB1, Session 6. The content file for one session, fetched when a student opens it.
 Its own session from the EB1 folder: he/she/they, possessive adjectives, celebrities and family,
 plus EB1-PreSession6.
 src: "session" = taken from the EB1 Session 6 session
 "auth" = written for this session, in the same shape */
window.SESSION_KEY = 'eb1s6';
window.SESSION_LEVEL = 1;
window.SESSION_N = 6;
window.COURSE = 'EB1';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

window.STUDY = [
 {
  "id": "s01",
  "type": "class",
  "src": "deck slide 1",
  "title": {
   "en": "Session 6: famous people",
   "ar": "الجلسة ٦: المشاهير"
  },
  "lead": {
   "en": "This session is famous people and the little words that say whose something is: my, your, his, her, its, our, their. Book pages 23 and 24. By the end you can describe a person and say what belongs to them.",
   "ar": "الجلسة دي عن المشاهير والكلمات الصغيرة اللي بتقول حاجة لمين: my و your و his و her و its و our و their. صفحات ٢٣ و٢٤. في الآخر هتقدر توصف شخص وتقول إيه اللي بتاعه."
  }
 },
 {
  "id": "s02",
  "type": "class",
  "src": "deck slide 2 - class objectives",
  "title": {
   "en": "What we can do after today",
   "ar": "هنعمل إيه بعد النهاردة"
  },
  "lead": {
   "en": "Read the objectives aloud before we start. By the end of the session you can: say what job someone does, say what belongs to someone with his, her, their, and describe a person in three sentences. The objectives are printed in the image on the slide; here they are as words.",
   "ar": "اقرا الأهداف بصوت عالي قبل ما نبدأ. في آخر الجلسة هتقدر: تقول شخص بيشتغل إيه، وتقول حاجة لمين بـ his و her و their، وتوصف شخص في تلات جمل. الأهداف مطبوعة في صورة السلايد، وأهي بالكلمات."
  }
 },
 {
  "id": "s03",
  "type": "game",
  "src": "deck slide 3 - what jobs can you see",
  "title": {
   "en": "Six pictures, six jobs",
   "ar": "ست صور، ست وظايف"
  },
  "lead": {
   "en": "Look at the six pictures on the slide, numbered 1 to 6, and say the job in each one. These six jobs are the ones the rest of the session uses.",
   "ar": "بص على الست صور في السلايد، مرقّمة من ١ لـ٦، وقول الوظيفة في كل واحدة. الست وظايف دول اللي الجلسة كلها بتستخدمهم."
  },
  "rules": {
   "en": "One job for each picture.",
   "ar": "وظيفة واحدة لكل صورة."
  },
  "qs": [
   {
    "q": "Picture 1",
    "a": "A camera crew and an actress. She is an actress.",
    "why": {
     "en": "Picture 1 shows a film set with a camera, a crew and an actress.",
     "ar": "الصورة ١ فيها موقع تصوير بكاميرا وطاقم وممثلة."
    }
   },
   {
    "q": "Picture 2",
    "a": "An artist. He is an artist.",
    "why": {
     "en": "Picture 2 shows a man painting a wall, so he is an artist.",
     "ar": "الصورة ٢ فيها راجل بيرسم على حيطة، فهو فنان."
    }
   },
   {
    "q": "Picture 3",
    "a": "A tennis player. He is a tennis player.",
    "why": {
     "en": "Picture 3 shows a man playing tennis on a court.",
     "ar": "الصورة ٣ فيها راجل بيلعب تنس في ملعب."
    }
   },
   {
    "q": "Picture 4",
    "a": "A singer. He is a singer.",
    "why": {
     "en": "Picture 4 shows a man singing into a microphone.",
     "ar": "الصورة ٤ فيها راجل بيغني في ميكروفون."
    }
   },
   {
    "q": "Picture 5",
    "a": "Football players. They are football players.",
    "why": {
     "en": "Picture 5 shows two men in football shirts on a pitch.",
     "ar": "الصورة ٥ فيها راجلين بقمصان كورة في ملعب."
    }
   },
   {
    "q": "Picture 6",
    "a": "A writer. She is a writer.",
    "why": {
     "en": "Picture 6 shows a woman signing books, so she is a writer.",
     "ar": "الصورة ٦ فيها ست بتوقّع كتب، فهي كاتبة."
    }
   }
  ]
 },
 {
  "id": "s04",
  "type": "game",
  "src": "deck slide 4 - Johnny Depp",
  "title": {
   "en": "Who is that celebrity? He",
   "ar": "مين المشهور ده؟ هو"
  },
  "lead": {
   "en": "Read the four sentences, then answer. Notice his: his movies, his job. The words he and his both point to a man.",
   "ar": "اقرا الأربع جمل، وبعدين جاوب. خد بالك من his: أفلامه، وشغله. he و his الاتنين بيرجعوا لراجل."
  },
  "rules": {
   "en": "One answer for each question.",
   "ar": "إجابة واحدة لكل سؤال."
  },
  "qs": [
   {
    "q": "Who is the celebrity?",
    "o": [
     "Johnny Depp",
     "Adele",
     "Serena Williams"
    ],
    "a": 0,
    "why": {
     "en": "The slide names him: he is Johnny Depp.",
     "ar": "السلايد بيسميه: he is Johnny Depp."
    },
    "w": [
     "",
     "Adele is the singer on the next card.",
     "The tennis players are on another card."
    ]
   },
   {
    "q": "What is his job?",
    "o": [
     "He is an actor",
     "He is a singer",
     "He is a tennis player"
    ],
    "a": 0,
    "why": {
     "en": "The slide says he is an actor.",
     "ar": "السلايد بيقول he is an actor."
    },
    "w": [
     "",
     "A singer is Adele.",
     "A tennis player is on the third card."
    ]
   },
   {
    "q": "What does the slide say about his movies?",
    "o": [
     "His movies are great",
     "His movies are new",
     "His movies are Egyptian"
    ],
    "a": 0,
    "why": {
     "en": "The third sentence is: his movies are great.",
     "ar": "الجملة التالتة: his movies are great."
    },
    "w": [
     "",
     "The slide does not say new.",
     "The slide does not say Egyptian."
    ]
   },
   {
    "q": "What nationality is he?",
    "o": [
     "American",
     "British",
     "Egyptian"
    ],
    "a": 0,
    "why": {
     "en": "The last sentence says he is American.",
     "ar": "آخر جملة بتقول he is American."
    },
    "w": [
     "",
     "British is Adele.",
     "Egyptian is not in the slide."
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s6/s04-1.webp"
   }
  ]
 },
 {
  "id": "s05",
  "type": "game",
  "src": "deck slide 6 - Adele",
  "title": {
   "en": "Who is that celebrity? She",
   "ar": "مين المشهور ده؟ هي"
  },
  "lead": {
   "en": "Read the four sentences, then answer. Notice her: her name, her voice. She and her both point to a woman.",
   "ar": "اقرا الأربع جمل، وبعدين جاوب. خد بالك من her: اسمها، وصوتها. she و her الاتنين بيرجعوا لست."
  },
  "rules": {
   "en": "One answer for each question.",
   "ar": "إجابة واحدة لكل سؤال."
  },
  "qs": [
   {
    "q": "Who is the celebrity?",
    "o": [
     "Adele",
     "Johnny Depp",
     "Celine Dion"
    ],
    "a": 0,
    "why": {
     "en": "The first sentence says her name is Adele.",
     "ar": "أول جملة بتقول her name is Adele."
    },
    "w": [
     "",
     "Johnny Depp is the actor.",
     "Celine Dion is not in the slide."
    ]
   },
   {
    "q": "What is her job?",
    "o": [
     "She is a singer",
     "She is an actress",
     "She is a writer"
    ],
    "a": 0,
    "why": {
     "en": "The slide says she is a popular singer.",
     "ar": "السلايد بيقول she is a popular singer."
    },
    "w": [
     "",
     "The actress is on the first picture.",
     "A writer signs books."
    ]
   },
   {
    "q": "What nationality is she?",
    "o": [
     "British",
     "American",
     "French"
    ],
    "a": 0,
    "why": {
     "en": "The slide says she is British.",
     "ar": "السلايد بيقول she is British."
    },
    "w": [
     "",
     "American is Johnny Depp.",
     "French is not in the slide."
    ]
   },
   {
    "q": "What does the slide say about her voice?",
    "o": [
     "Her voice is awesome",
     "Her voice is quiet",
     "Her voice is new"
    ],
    "a": 0,
    "why": {
     "en": "The last sentence is: her voice is awesome.",
     "ar": "آخر جملة: her voice is awesome."
    },
    "w": [
     "",
     "Quiet is used for the neighbour's son later, not here.",
     "New is not used for her voice."
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s6/s06-1.webp"
   }
  ]
 },
 {
  "id": "s06",
  "type": "game",
  "src": "deck slide 8 - the tennis players",
  "title": {
   "en": "Who are they? They",
   "ar": "مين دول؟ هم"
  },
  "lead": {
   "en": "Two sentences about two people, so the word is their, not his or her. Read them, then answer.",
   "ar": "جملتين عن اتنين، فالكلمة their مش his ولا her. اقراهم وبعدين جاوب."
  },
  "rules": {
   "en": "One answer for each question.",
   "ar": "إجابة واحدة لكل سؤال."
  },
  "qs": [
   {
    "q": "What is their job?",
    "o": [
     "They are famous tennis players",
     "They are singers",
     "They are actors"
    ],
    "a": 0,
    "why": {
     "en": "The slide says they are famous tennis players.",
     "ar": "السلايد بيقول they are famous tennis players."
    },
    "w": [
     "",
     "Singers are on another card.",
     "Actors are on another card."
    ]
   },
   {
    "q": "What does the slide say about their matches?",
    "o": [
     "Their matches are always exciting",
     "Their matches are short",
     "Their matches are at home"
    ],
    "a": 0,
    "why": {
     "en": "The second sentence says their matches are always exciting.",
     "ar": "الجملة التانية بتقول their matches are always exciting."
    },
    "w": [
     "",
     "Short is not in the slide.",
     "At home is not in the slide."
    ]
   },
   {
    "q": "Which word does the slide use to say the matches belong to them?",
    "o": [
     "their",
     "his",
     "her"
    ],
    "a": 0,
    "why": {
     "en": "More than one person takes their.",
     "ar": "أكتر من شخص بياخد their."
    },
    "w": [
     "",
     "His is for one man.",
     "Her is for one woman."
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s6/s08-1.webp"
   }
  ]
 },
 {
  "id": "s07",
  "type": "class",
  "src": "deck slide 10 - your favorite celebrity",
  "title": {
   "en": "Who is your favorite celebrity?",
   "ar": "مين مشهورك المفضل؟"
  },
  "lead": {
   "en": "Discuss with a partner and cover all five things: name, job, age, nationality, and why you like them. Use he or she, then his or her. Ready-made sentences to copy: My favorite celebrity is Mohamed Salah. He is a football player. He is Egyptian. He is thirty-one. I like him because he is fast and kind.",
   "ar": "ناقش مع زميلك وغطي الخمس حاجات: الاسم، والوظيفة، والسن، والجنسية، وليه بتحبه. استخدم he أو she، وبعدين his أو her. جمل جاهزة تقلدها: My favorite celebrity is Mohamed Salah. He is a football player. He is Egyptian. He is thirty-one. I like him because he is fast and kind."
  }
 },
 {
  "id": "s08",
  "type": "game",
  "src": "deck slide 14 - possessive adjectives 1",
  "title": {
   "en": "His, her, their, its: gaps 1 to 7",
   "ar": "his و her و their و its: الفراغات ١ لـ٧"
  },
  "lead": {
   "en": "Fill each blank with the possessive adjective that matches the person who owns the thing. The owner is underlined in each sentence: my uncle, my sisters, Mary, my father, the dog, my horses, my brothers.",
   "ar": "كمّل كل فراغ بصفة الملكية اللي تطابق صاحب الحاجة. الصاحب مكتوب في كل جملة: my uncle و my sisters و Mary و my father و the dog و my horses و my brothers."
  },
  "rules": {
   "en": "Type one word for each gap.",
   "ar": "اكتب كلمة واحدة لكل فراغ."
  },
  "qs": [
   {
    "q": "This is my uncle's dog. It is ___ dog.",
    "a": "his",
    "why": {
     "en": "My uncle is one man, so the dog is his dog.",
     "ar": "عمي راجل واحد، فالكلب بتاعه his dog."
    }
   },
   {
    "q": "These are my sisters' dolls. These are ___ dolls.",
    "a": "their",
    "why": {
     "en": "My sisters are more than one person, so their dolls.",
     "ar": "أخواتي أكتر من واحدة، فـ their dolls."
    }
   },
   {
    "q": "These are Mary's clothes. They are ___ clothes.",
    "a": "her",
    "why": {
     "en": "Mary is one woman, so her clothes.",
     "ar": "Mary ست واحدة، فـ her clothes."
    }
   },
   {
    "q": "This is my father's wallet. It is ___ wallet.",
    "a": "his",
    "why": {
     "en": "My father is one man, so his wallet.",
     "ar": "أبويا راجل واحد، فـ his wallet."
    }
   },
   {
    "q": "That is the dog's bone. It is ___ bone.",
    "a": "its",
    "why": {
     "en": "An animal takes its.",
     "ar": "الحيوان بياخد its."
    }
   },
   {
    "q": "Those are my horses' hay. Those are ___ hay.",
    "a": "their",
    "why": {
     "en": "More than one horse takes their.",
     "ar": "أكتر من حصان بياخد their."
    }
   },
   {
    "q": "That is my brothers' room. That is ___ room.",
    "a": "their",
    "why": {
     "en": "More than one brother takes their.",
     "ar": "أكتر من أخ بياخد their."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s6/s14-1.webp"
   }
  ]
 },
 {
  "id": "s09",
  "type": "game",
  "src": "deck slide 15 - possessive adjectives 2",
  "title": {
   "en": "Gaps 8 to 10",
   "ar": "الفراغات ٨ لـ١٠"
  },
  "lead": {
   "en": "The same exercise, three more sentences. Read each one and find the owner first, then choose the word.",
   "ar": "نفس التمرين، تلات جمل كمان. اقرا كل جملة ولاقي الصاحب الأول، وبعدين اختار الكلمة."
  },
  "rules": {
   "en": "Type one word for each gap.",
   "ar": "اكتب كلمة واحدة لكل فراغ."
  },
  "qs": [
   {
    "q": "This is Mary's purse. This is ___ purse.",
    "a": "her",
    "why": {
     "en": "Mary is one woman, so her purse.",
     "ar": "Mary ست واحدة، فـ her purse."
    }
   },
   {
    "q": "The monster's cave is on the hill. ___ is on the hill.",
    "a": "Its cave",
    "why": {
     "en": "The cave belongs to the monster, so its cave.",
     "ar": "الكهف بتاع الوحش، فـ its cave."
    }
   },
   {
    "q": "These are Cinderella's glass slippers. These are ___ glass slippers.",
    "a": "her",
    "why": {
     "en": "Cinderella is one woman, so her slippers.",
     "ar": "سندريلا ست واحدة، فـ her glass slippers."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s6/s15-1.webp"
   }
  ]
 },
 {
  "id": "s10",
  "type": "class",
  "src": "deck slide 13 - listen and repeat",
  "title": {
   "en": "Listen and repeat: my, your, his, her, our, their",
   "ar": "اتسمع وكرر: my و your و his و her و our و their"
  },
  "lead": {
   "en": "Play the recording and repeat each pair out loud: I'm a Johnny Depp fan, my favorite actor is Johnny Depp; you're a tennis fan, your favorite sport is tennis; he's an actor, his new movie is great; she's a famous singer, her voice is amazing; we're Giants fans, our favorite team is the Giants; they're tennis players, their matches are exciting. Notice that the person changes the little word.",
   "ar": "شغّل التسجيل وكرر كل زوج بصوت عالي: I'm a Johnny Depp fan, my favorite actor is Johnny Depp؛ you're a tennis fan, your favorite sport is tennis؛ he's an actor, his new movie is great؛ she's a famous singer, her voice is amazing؛ we're Giants fans, our favorite team is the Giants؛ they're tennis players, their matches are exciting. خد بالك إن الشخص هو اللي بيغير الكلمة الصغيرة."
  },
  "audio": "eb1s6-track1.mp3"
 },
 {
  "id": "s11",
  "type": "class",
  "src": "deck slide 16 - more details",
  "title": {
   "en": "Give more details about your celebrity",
   "ar": "ادّي تفاصيل أكتر عن مشهورك"
  },
  "lead": {
   "en": "Take the celebrity you chose on the earlier card and add three more details: what he or she is famous for, one thing you like, and one thing you do not like. Use his or her in every sentence.",
   "ar": "خد المشهور اللي اخترته في الكارت اللي فات وزوّد تلات تفاصيل: مشهور بإيه، وحاجة بتحبها، وحاجة مش بتحبها. استخدم his أو her في كل جملة."
  }
 },
 {
  "id": "s12",
  "type": "class",
  "src": "deck slide 17 - people we know",
  "title": {
   "en": "People we know: Jason's blog",
   "ar": "ناس نعرفهم: بلوج چيسون"
  },
  "lead": {
   "en": "Book page 24. Play the recording and follow Jason's sketches: Jen, a friend from high school, who is very interesting and in a band; Ethan, his best friend, who is lazy; his neighbour, who is friendly and outgoing, and the neighbour's son, who is quiet and shy; and his math teacher, who is very smart, really nice and always fun in class. New words: interesting, lazy, friendly, outgoing, quiet, shy, smart.",
   "ar": "الكتاب صفحة ٢٤. شغّل التسجيل وتابع رسومات چيسون: چين صاحبة من الثانوي، مثيرة للاهتمام وفي باند؛ وإيثان أعز أصحابه، كسول؛ وجاره ودود ومنفتح، وابن جاره هادي وخجول؛ ومدرسة الرياضيات ذكية جداً وطيّبة ودايماً ممتعة في الفصل. كلمات جديدة: interesting (مثير للاهتمام) و lazy (كسول) و friendly (ودود) و outgoing (منفتح) و quiet (هادي) و shy (خجول) و smart (ذكي)."
  },
  "pics": [
   {
    "file": "deck/eb1s6/s17-1.webp"
   }
  ],
  "audio": "eb1s6-track2.mp3"
 },
 {
  "id": "s13",
  "type": "class",
  "src": "deck slide 20 - tell me about your family",
  "title": {
   "en": "Tell me about your family",
   "ar": "احكيلي عن عيلتك"
  },
  "lead": {
   "en": "Discuss with a partner, then tell the class about each other. Two questions: Tell me about your family. Who is your favorite person in your family, and why? Then report one sentence about your partner: His mother is Mona. / Her brother is a student.",
   "ar": "ناقش مع زميلك، وبعدين احكوا للفصل عن بعض. سؤالين: احكيلي عن عيلتك. ومين أحب شخص في عيلتك، وليه؟ وبعدين قول جملة واحدة عن زميلك: His mother is Mona. / Her brother is a student."
  }
 },
 {
  "id": "s14",
  "type": "game",
  "src": "deck slide 21 - group 16",
  "title": {
   "en": "Group 16: your favorite celebrity",
   "ar": "المجموعة ١٦: مشهورك المفضل"
  },
  "lead": {
   "en": "Seven questions. Watch his and her: his for a man, her for a woman.",
   "ar": "سبعة أسئلة. خد بالك من his و her: his لراجل و her لست."
  },
  "rules": {
   "en": "Answer in a full sentence.",
   "ar": "جاوب بجملة كاملة."
  },
  "qs": [
   {
    "q": "Who is your favorite celebrity?",
    "a": "My favorite celebrity is Mohamed Salah.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is his name?",
    "a": "His name is Mohamed Salah.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Is he an actor?",
    "a": "No, he isn't. He is a football player.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Is she a singer?",
    "a": "Yes, she is. She is Adele.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is her name?",
    "a": "Her name is Adele.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Are his movies good?",
    "a": "Yes, they are. His movies are great.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Is he American?",
    "a": "No, he isn't. He is Egyptian.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   }
  ]
 },
 {
  "id": "s15",
  "type": "game",
  "src": "deck slide 22 - group 17",
  "title": {
   "en": "Group 17: more about celebrities",
   "ar": "المجموعة ١٧: أكتر عن المشاهير"
  },
  "lead": {
   "en": "Seven questions about other people's things. Every answer starts with his, her or their.",
   "ar": "سبعة أسئلة عن حاجات ناس تانية. كل إجابة بتبدأ بـ his أو her أو their."
  },
  "rules": {
   "en": "Answer in a full sentence.",
   "ar": "جاوب بجملة كاملة."
  },
  "qs": [
   {
    "q": "What is his favorite movie?",
    "a": "His favorite movie is Titanic.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is her favorite song?",
    "a": "Her favorite song is Hello.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Are their matches exciting?",
    "a": "Yes, they are. Their matches are exciting.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Is her voice good?",
    "a": "Yes, it is. Her voice is great.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is their favorite sport?",
    "a": "Their favorite sport is tennis.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Is his family big?",
    "a": "Yes, it is. His family is big.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Who is your favorite singer?",
    "a": "My favorite singer is Adele.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   }
  ]
 },
 {
  "id": "s16",
  "type": "game",
  "src": "deck slide 23 - group 18",
  "title": {
   "en": "Group 18: tell me about your family",
   "ar": "المجموعة ١٨: احكيلي عن عيلتك"
  },
  "lead": {
   "en": "Eight questions about your family. When you answer about your mother use her, about your father use his.",
   "ar": "تمانية أسئلة عن عيلتك. لما تجاوب عن أمك استخدم her، وعن أبوك استخدم his."
  },
  "rules": {
   "en": "Answer in a full sentence.",
   "ar": "جاوب بجملة كاملة."
  },
  "qs": [
   {
    "q": "Tell me about your family.",
    "a": "I have a big family. There are five people in my family.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Who is your favorite person in your family?",
    "a": "My favorite person is my mother.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is your mother's name?",
    "a": "Her name is Mona.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is your father's name?",
    "a": "His name is Ahmed.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Is your family big?",
    "a": "Yes, it is. My family is big.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Is your brother a student?",
    "a": "Yes, he is. My brother is a student.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is your brother's favorite food?",
    "a": "His favorite food is koshari.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Are you happy with your family?",
    "a": "Yes, I am. I am happy with my family.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   }
  ]
 },
 {
  "id": "s17",
  "type": "class",
  "src": "deck slide 24 - how we run the pairs",
  "title": {
   "en": "How we run the pairs",
   "ar": "إزاي بنشتغل في المجموعات"
  },
  "lead": {
   "en": "Three minutes in pairs. The teacher does it first with one pupil as a model. Each pupil asks the questions, then answers, then you swap roles. After the pairs, each pupil tells the class one sentence about the partner. From this session you can use he is and she is: My partner is Sara. She is a student.",
   "ar": "تلات دقايق في مجموعات اتنين. المدرس بيعملها الأول مع طالب كمثال. كل طالب بيسأل الأسئلة، وبعدين بيجاوب، وبعدين تتبادلوا الأدوار. بعد المجموعات، كل طالب بيقول للفصل جملة واحدة عن زميله. من الجلسة دي تقدر تستخدم he is و she is: My partner is Sara. She is a student."
  }
 },
 {
  "id": "s18",
  "type": "class",
  "src": "deck slide 25 - writing task",
  "title": {
   "en": "Writing task: your family and your celebrity",
   "ar": "مهمة كتابة: عيلتك ومشهورك"
  },
  "lead": {
   "en": "Homework writing: four or five short sentences about your family and your favorite celebrity. Start like this: My family is big. My favorite celebrity is Mohamed Salah. Helpful words: mother, father, brother, sister, singer, actor, player. Use his or her when you talk about them. Bring it next session.",
   "ar": "واجب كتابة: أربع لخمس جمل قصيرة عن عيلتك ومشهورك المفضل. ابدأ كده: My family is big. My favorite celebrity is Mohamed Salah. كلمات مساعدة: mother و father و brother و sister و singer و actor و player. استخدم his أو her لما تتكلم عنهم. هاتهم الجلسة الجاية."
  }
 }
];

window.PRACTICE = {
 pass: 0.7,
 draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 vIntro: { en: 'Word questions', ar: 'أسئلة الكلمات' },
 gBody: { en: 'Every question here tests grammar only: he, she and they, is and are, and the possessive words his, her, their and our. One short line each. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس القواعد فقط: he وshe وthey و is و are، وكلمات الملكية his و her و their و our. كل سؤال سطر قصير، وتظهر الإجابات والأسباب بعد الإرسال.' },
 vBody: { en: 'Every question here tests words only: the celebrity words and the family words. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس الكلمات فقط: كلمات المشاهير وكلمات العيلة. تظهر الإجابات والأسباب بعد الإرسال.' },
 items: [
 { id: 'g1', kind: 'mc', ctx: { en: 'About Adele', ar: 'عن أديل' }, q: 'Adele is a singer. ______ voice is awesome.', o: ['Her', 'His', 'Their', 'Our'], a: 0,
 why: { en: 'Adele is a woman, so her voice.', ar: 'أديل ست، فنقول her voice.' } },
 { id: 'g2', kind: 'mc', ctx: { en: 'About Johnny Depp', ar: 'عن جوني ديب' }, q: 'Johnny Depp is an actor. ______ movies are great.', o: ['His', 'Her', 'Their', 'Its'], a: 0,
 why: { en: 'Johnny Depp is a man, so his movies.', ar: 'جوني ديب راجل، فنقول his movies.' } },
 { id: 'g3', kind: 'mc', ctx: { en: 'Two tennis players', ar: 'لاعبان تنس' }, q: 'They are tennis players. ______ matches are exciting.', o: ['Their', 'His', 'Her', 'Our'], a: 0,
 why: { en: 'Two people take their.', ar: 'اتنين يأخذون their.' } },
 { id: 'g4', kind: 'mc', ctx: { en: 'You and me', ar: 'أنا وأنت' }, q: 'My best friend and I are fans. ______ team is not very good.', o: ['Our', 'Their', 'His', 'Her'], a: 0,
 why: { en: 'Me and my friend together take our.', ar: 'أنا وصاحبي مع بعض نأخذ our.' } },
 { id: 'g5', kind: 'mc', ctx: { en: 'A dog', ar: 'كلب' }, q: 'That is the dog\'s bone. It is ______ bone.', o: ['its', 'his', 'her', 'their'], a: 0,
 why: { en: 'A thing takes its.', ar: 'الشيء يأخذ its.' } },
 { id: 'g6', kind: 'mc', ctx: { en: 'About a singer', ar: 'عن مغنية' }, q: 'She ______ a popular singer.', o: ['is', 'are', 'am', 'be'], a: 0,
 why: { en: 'she takes is.', ar: 'she تأخذ is.' } },
 { id: 'g7', kind: 'mc', ctx: { en: 'About two people', ar: 'عن شخصين' }, q: 'They ______ famous tennis players.', o: ['are', 'is', 'am', 'be'], a: 0,
 why: { en: 'they takes are.', ar: 'they تأخذ are.' } },
 { id: 'g8', kind: 'mc', ctx: { en: 'A question', ar: 'سؤال' }, q: '______ is your favorite celebrity?', o: ['Who', 'What', 'Where', 'How'], a: 0,
 why: { en: 'We ask Who about a person.', ar: 'بنسأل بـ Who عن الشخص.' } },

 { id: 'v1', kind: 'mc', ctx: { en: 'A famous person', ar: 'شخص مشهور' }, q: 'My favorite ______ is Mohamed Salah.', o: ['celebrity', 'teacher', 'room', 'class'], a: 0,
 why: { en: 'A celebrity is a famous person.', ar: 'الـ celebrity هو الشخص المشهور.' } },
 { id: 'v2', kind: 'mc', ctx: { en: 'Mohamed Salah', ar: 'محمد صلاح' }, q: 'He is a football ______.', o: ['player', 'singer', 'actor', 'teacher'], a: 0,
 why: { en: 'Salah plays football, so he is a football player.', ar: 'صلاح بيلعب كورة، فهو football player.' } },
 { id: 'v3', kind: 'mc', ctx: { en: 'About a player', ar: 'عن لاعب' }, q: 'His ______ are exciting.', o: ['matches', 'voices', 'songs', 'movies'], a: 0,
 why: { en: 'A player plays matches.', ar: 'اللاعب بيلعب ماتشات.' } },
 { id: 'v4', kind: 'mc', ctx: { en: 'About a song', ar: 'عن أغنية' }, q: 'Her ______ is awesome.', o: ['voice', 'match', 'team', 'player'], a: 0,
 why: { en: 'A singer has a voice.', ar: 'المغنية عندها صوت.' } },
 { id: 'v5', kind: 'mc', ctx: { en: 'Adele', ar: 'أديل' }, q: 'She is a popular ______.', o: ['singer', 'actor', 'player', 'teacher'], a: 0,
 why: { en: 'Adele sings, so she is a singer.', ar: 'أديل بتغني، فهي singer.' } },
 { id: 'v6', kind: 'mc', ctx: { en: 'About a film', ar: 'عن فيلم' }, q: 'Johnny Depp is an ______.', o: ['actor', 'singer', 'player', 'engineer'], a: 0,
 why: { en: 'He acts in films, so he is an actor.', ar: 'هو بيمثل في أفلام، فهو actor.' } },
 { id: 'v7', kind: 'mc', ctx: { en: 'Your family', ar: 'عيلتك' }, q: 'My favorite ______ is my mother.', o: ['person', 'match', 'voice', 'movie'], a: 0,
 why: { en: 'A mother is a person.', ar: 'الأم شخص.' } },
 { id: 'v8', kind: 'mc', ctx: { en: 'About a team', ar: 'عن فريق' }, q: 'Their ______ are always exciting.', o: ['matches', 'voices', 'names', 'rooms'], a: 0,
 why: { en: 'A team plays matches.', ar: 'الفريق بيلعب ماتشات.' } }
 ]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: at a family party",
  "ar": "الاستماع: في حفلة عائلية"
 },
 "sub": {
  "en": "A new conversation, then five questions.",
  "ar": "محادثة جديدة، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "Two cousins talk about the people at a family party: one is a singer, one is a football player, and one is a teacher. It is not the conversation from the lecture: new people, new place, the same English.",
  "ar": "اتنين من العيلة بيتكلموا عن الناس في حفلة عائلية: واحدة مغنية، وواحد لاعب كورة، وواحد مدرّس. هذه ليست محادثة الشرح: أشخاص جدد ومكان جديد، ونفس الإنجليزية."
 },
 "src": {
  "en": "Written for this session, using he, she, they and the possessive words from the lecture.",
  "ar": "مكتوبة لهذه الجلسة، وتستخدم he وshe وthey وكلمات الملكية من الشرح."
 },
 "pass": 0.6,
 "people": {
  "Yasmin": {
   "en": "Yasmin",
   "ar": "ياسمين"
  },
  "Omar": {
   "en": "Omar",
   "ar": "عمر"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "Listen for three things: who the singer is, whose matches are exciting, and where the party is.",
    "ar": "استمع لتلاتة أشياء: مين المغنية، وماتشات مين الحماسية، والحفلة فين."
   },
   "phrase": "Who is that woman near the door?",
   "line": "l1",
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
    "en": "\"Who is\" joins as /huːwɪz/, and a wh-question falls at the end.",
    "ar": "«Who is» بتتقال /huːwɪz/، وسؤال who بينزل في آخره."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "eb1s6-talk.mp3",
  "note": {
   "en": "Play it twice before the questions.",
   "ar": "شغّلها مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "start": 0,
    "end": 2.4,
    "who": "Yasmin",
    "text": "Who is that woman near the door?",
    "ar": "مين الست اللي عند الباب؟",
    "tip": {
     "en": "The question rises on door.",
     "ar": "السؤال يرتفع على door."
    }
   },
   {
    "id": "l2",
    "start": 2.65,
    "end": 6.53,
    "who": "Omar",
    "text": "That is my aunt Layla. She is a singer.",
    "ar": "دي خالتي ليلى. هي مغنية.",
    "tip": {
     "en": "Stress AUNT and SING.",
     "ar": "شدّد على AUNT و SING."
    }
   },
   {
    "id": "l3",
    "start": 6.78,
    "end": 8.54,
    "who": "Yasmin",
    "text": "Is her voice good?",
    "ar": "صوتها حلو؟",
    "tip": {
     "en": "Short question, rising at the end.",
     "ar": "سؤال قصير يرتفع في النهاية."
    }
   },
   {
    "id": "l4",
    "start": 8.79,
    "end": 11.75,
    "who": "Omar",
    "text": "Yes, it is. Her voice is awesome.",
    "ar": "أيوه. صوتها تحفة.",
    "tip": {
     "en": "Fall on awesome.",
     "ar": "أنزل على awesome."
    }
   },
   {
    "id": "l5",
    "start": 12,
    "end": 15.16,
    "who": "Yasmin",
    "text": "And who is the tall man with the children?",
    "ar": "ومين الراجل الطويل اللي مع الأطفال؟",
    "tip": {
     "en": "Rise on children.",
     "ar": "ارفع صوتك على children."
    }
   },
   {
    "id": "l6",
    "start": 15.41,
    "end": 22.01,
    "who": "Omar",
    "text": "He is my cousin Hany. He is a football player, and his matches are exciting.",
    "ar": "ده ابن عمي هاني. هو لاعب كورة، وماتشاته حماسية.",
    "tip": {
     "en": "Two short sentences; stress MATCHES.",
     "ar": "جملتان قصيرتان، وشدّد على MATCHES."
    }
   },
   {
    "id": "l7",
    "start": 22.26,
    "end": 24.82,
    "who": "Yasmin",
    "text": "Their children are very quiet.",
    "ar": "عيالهم هادية جداً.",
    "tip": {
     "en": "Stress QUIET.",
     "ar": "شدّد على QUIET."
    }
   },
   {
    "id": "l8",
    "start": 25.07,
    "end": 28.71,
    "who": "Omar",
    "text": "Yes, they are shy. But they are happy today.",
    "ar": "أيوه، هما خجولين. بس هما مبسوطين النهاردة.",
    "tip": {
     "en": "But lifts the sentence; happy falls.",
     "ar": "But ترفع الجملة، و happy تنزل."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "where",
   "q": {
    "en": "Where are they?",
    "ar": "أين هما؟"
   },
   "o": [
    "At a family party",
    "At school",
    "At the gym",
    "At a concert"
   ],
   "a": 0,
   "why": {
    "en": "The situation: a family party, with cousins and aunts.",
    "ar": "الموقف: حفلة عائلية، فيها ولاد العم والخالات."
   }
  },
  {
   "id": "q2",
   "item": "who",
   "q": {
    "en": "Who is Layla?",
    "ar": "من هي ليلى؟"
   },
   "o": [
    "Omar's aunt, a singer",
    "Omar's teacher",
    "Yasmin's sister",
    "A football player"
   ],
   "a": 0,
   "why": {
    "en": "Omar says \"That is my aunt Layla. She is a singer.\"",
    "ar": "عمر يقول إنها خالته ليلى وإنها مغنية."
   }
  },
  {
   "id": "q3",
   "item": "job",
   "q": {
    "en": "What is Hany's job?",
    "ar": "ما وظيفة هاني؟"
   },
   "o": [
    "A football player",
    "A singer",
    "A teacher",
    "A student"
   ],
   "a": 0,
   "why": {
    "en": "Omar says \"He is a football player.\"",
    "ar": "عمر يقول إنه لاعب كورة."
   }
  },
  {
   "id": "q4",
   "item": "kids",
   "q": {
    "en": "How are Hany's children?",
    "ar": "كيف حال عيال هاني؟"
   },
   "o": [
    "Quiet and shy, but happy today",
    "Loud and angry",
    "Sad and tired",
    "Sick"
   ],
   "a": 0,
   "why": {
    "en": "Yasmin says they are very quiet, and Omar says they are shy but happy today.",
    "ar": "ياسمين تقول إنهم هاديين، وعمر يقول إنهم خجولين بس مبسوطين النهاردة."
   }
  },
  {
   "id": "q5",
   "item": "voice",
   "q": {
    "en": "What does he say about Layla's voice?",
    "ar": "ماذا يقول عمر عن صوت ليلى؟"
   },
   "o": [
    "It is awesome",
    "It is not good",
    "It is very quiet",
    "He does not know"
   ],
   "a": 0,
   "why": {
    "en": "He says \"Her voice is awesome.\"",
    "ar": "يقول \"Her voice is awesome.\""
   }
  }
 ]
};
window.READING = {
 pass: 0.6,
 title: { en: 'My favorite person', ar: 'أحب شخص عندي' },
 text: [
 'My name is Salma and this is my family.',
 'My father is a teacher. He is forty-five, and his students love him.',
 'My mother is a nurse. Her voice is quiet, and she is very kind.',
 'My brother Adel is a football player. His matches are always exciting, and he is never tired.',
 'My favorite person is my grandmother. She is seventy, she is not very tall, and her stories are awesome.',
 'Their house is in the village, and we visit them every Friday.'
 ],
 textAr: [
 'اسمي سلمى ودي عيلتي.',
 'أبويا مدرّس. عنده خمسة وأربعين سنة، وطلابه بيحبوه.',
 'أمي ممرضة. صوتها هادي، وهي طيبة جداً.',
 'أخويا عادل لاعب كورة. ماتشاته دايماً حماسية، وهو مش بيتعب أبداً.',
 'أحب شخص عندي هو تيتا. عندها سبعين سنة، ومش طويلة قوي، وحكاياتها تحفة.',
 'بيتهم في القرية، وبنزورهم كل جمعة.'
 ],
 qs: [
 { id: 'r1', q: 'What is Salma\'s father\'s job?', qAr: 'ما وظيفة أبو سلمى؟', o: ['A teacher', 'A nurse', 'A football player', 'A singer'], a: 0,
 why: { en: 'The text says "My father is a teacher."', ar: 'النص يقول إن أباها مدرّس.' } },
 { id: 'r2', q: 'Who is the nurse?', qAr: 'من الممرضة؟', o: ['Her mother', 'Her grandmother', 'Her sister', 'Salma'], a: 0,
 why: { en: 'The text says "My mother is a nurse."', ar: 'النص يقول إن أمها ممرضة.' } },
 { id: 'r3', q: 'What are Adel\'s matches like?', qAr: 'كيف ماتشات عادل؟', o: ['Always exciting', 'Very slow', 'Boring', 'Short'], a: 0,
 why: { en: 'The text says "His matches are always exciting."', ar: 'النص يقول إن ماتشاته دايماً حماسية.' } },
 { id: 'r4', q: 'Who is Salma\'s favorite person?', qAr: 'من أحب شخص عند سلمى؟', o: ['Her grandmother', 'Her father', 'Her brother', 'Her mother'], a: 0,
 why: { en: 'The text says "My favorite person is my grandmother."', ar: 'النص يقول إن أحب شخص عندها تيتا.' } },
 { id: 'r5', q: 'When do they visit the village?', qAr: 'متى يزورون القرية؟', o: ['Every Friday', 'Every Monday', 'Every summer', 'Every day'], a: 0,
 why: { en: 'The text says "we visit them every Friday."', ar: 'النص يقول إنهم بيزوروهم كل جمعة.' } }
 ],
 personal: { minWords: 10, en: 'Write two sentences about your favorite person. Use his or her.', ar: 'اكتب جملتين عن أحب شخص عندك. استخدم his أو her.' },
 personalHint: { en: 'Your teacher will read this.', ar: 'معلمك سيقرأ هذا.' }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {"sentences":5,"minWords":25,"needPhrases":2,"prompt":{"en":"Write five sentences about a photo in your home: who is in it, and one thing that belongs to each person. Start with: This is a photo of ... .","ar":"اكتب خمس جمل عن صورة في بيتك: مين فيها، وحاجة بتاعة كل واحد. ابدأ بـ: This is a photo of ... ."},"help":[{"en":"Say who they are: This is a photo of my grandfather and my cousins.","ar":"قول مين هما: This is a photo of my grandfather and my cousins."},{"en":"Say whose it is: His chair is next to the window. Her bag is on her knees.","ar":"قول بتاع مين: His chair is next to the window. Her bag is on her knees."},{"en":"Say where they are: Their house is in the village.","ar":"قول هما فين: Their house is in the village."}],"starters":["This is a photo of ...","He is my ...","Her ... is ..."],"phrases":["This is a photo of","His ... is","Her ... is","Their ... are"],"modelAr":["دي صورة جدي وولاد عمي.","جدي هو الراجل اللي على الشمال. اسمه حسن.","كرسيه جنب الشباك، ونظارته على الترابيزة.","بنت عمي سلمى جنبه. شنطتها على ركبها.","بيتهم في القرية، وبنزورهم كل جمعة."],"model":["This is a photo of my grandfather and my two cousins.","My grandfather is the man on the left. His name is Hassan.","His chair is next to the window, and his glasses are on the table.","My cousin Salma is next to him. Her bag is on her knees.","Their house is in the village, and we visit them every Friday."]};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 15, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'Tell me about your family in three sentences.', qAr: 'احكي لي عن عيلتك في تلات جمل.', use: ['My family is …', 'My father is …', 'My mother is …'], model: 'My family is big. My father is a driver and my mother is a teacher.', modelAr: 'عيلتي كبيرة. أبويا سواق وأمي مدرّسة.' },
 { id: 's2', q: 'Who is your favorite celebrity? Say the name and the job.', qAr: 'مين مشهورك المفضل؟ قُل الاسم والوظيفة.', use: ['My favorite celebrity is …', 'He is a …', 'She is a …'], model: 'My favorite celebrity is Mohamed Salah. He is a football player.', modelAr: 'مشهوري المفضل محمد صلاح. هو لاعب كورة.' },
 { id: 's3', q: 'Why do you like that person? Use his or her.', qAr: 'ليه بتحب الشخص ده؟ استخدم his أو her.', use: ['His … are …', 'Her … is …'], model: 'I like him because his matches are exciting and he is always happy.', modelAr: 'بحبه لأن ماتشاته حماسية وهو دايماً مبسوط.' },
 { id: 's4', q: 'Who is your favorite person in your family, and why?', qAr: 'مين أحب حد في عيلتك، وليه؟', use: ['My favorite person is …', 'Because …'], model: 'My favorite person is my grandmother, because her stories are awesome.', modelAr: 'أحب شخص عندي تيتا، لأن حكاياتها تحفة.' },
 { id: 's5', q: 'Describe two people in your class: one is quiet, one is funny.', qAr: 'وصف اتنين في فصلك: واحد هادي وواحد مضحك.', use: ['He is …', 'She is …', 'They are …'], model: 'Ahmed is quiet and shy. Mona is funny, and her jokes are great.', modelAr: 'أحمد هادي وخجول. منى مضحكة، ونكتها حلوة.' }
 ],
 tips: [
 { en: 'Say the English first, slowly. Arabic is only for thinking.', ar: 'قل الإنجليزية أولاً وببطء. العربية للتفكير فقط.', modelAr: 'ابدأ بالاسم، ثم الوظيفة، ثم السبب.' },
 { en: 'his for a man, her for a woman, their for two or more.', ar: 'his للراجل، وher للست، وtheir لاتنين أو أكثر.' },
 { en: 'If you stop, start again with the name. Keep going.', ar: 'إذا توقفت، ابدأ من الاسم مرة أخرى. واصل.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'eb1s6-talk.mp3',
 lines: [
 { id: 'l01', slow: 'eb1s6-l01-slow.mp3', start: 0.00, end: 2.40, who: 'Yasmin', text: 'Who is that woman near the door?', ar: 'مين الست اللي عند الباب؟',
 tip: { en: 'The voice rises on door.', ar: 'الصوت يرتفع على door.' } },
 { id: 'l02', slow: 'eb1s6-l02-slow.mp3', start: 2.93, end: 4.62, who: 'Omar', text: 'That is my aunt Layla.', ar: 'دي خالتي ليلى.',
 tip: { en: 'Stress AUNT and LAY.', ar: 'شدّد على AUNT و LAY.' } },
 { id: 'l03', slow: 'eb1s6-l03-slow.mp3', start: 5.11, end: 6.23, who: 'Omar', text: 'She is a singer.', ar: 'هي مغنية.',
 tip: { en: 'One block, falling at the end.', ar: 'كتلة واحدة تنزل في النهاية.' } },
 { id: 'l04', slow: 'eb1s6-l04-slow.mp3', start: 6.78, end: 8.54, who: 'Yasmin', text: 'Is her voice good?', ar: 'صوتها حلو؟',
 tip: { en: 'Short, rising at the end.', ar: 'قصير ويرتفع في النهاية.' } },
 { id: 'l05', slow: 'eb1s6-l05-slow.mp3', start: 10.54, end: 11.43, who: 'Omar', text: 'Her voice is awesome.', ar: 'صوتها تحفة.',
 tip: { en: 'Fall on awesome.', ar: 'أنزل على awesome.' } },
 { id: 'l06', slow: 'eb1s6-l06-slow.mp3', start: 12.00, end: 15.16, who: 'Yasmin', text: 'Who is the tall man with the children?', ar: 'مين الراجل الطويل اللي مع الأطفال؟',
 tip: { en: 'Rise on children.', ar: 'ارفع صوتك على children.' } },
 { id: 'l07', slow: 'eb1s6-l07-slow.mp3', start: 15.70, end: 21.59, who: 'Omar', text: 'He is my cousin Hany. He is a football player, and his matches are exciting.', ar: 'ده ابن عمي هاني. هو لاعب كرة قدم، وماتشاته حماسية.',
 tip: { en: 'Stress MATCHES.', ar: 'شدّد على MATCHES.' } },
 { id: 'l08', slow: 'eb1s6-l08-slow.mp3', start: 25.35, end: 28.33, who: 'Omar', text: 'Yes, they are shy. But they are happy today.', ar: 'أيوه، هما خجولين. بس مبسوطين النهاردة.',
 tip: { en: 'But lifts the sentence; happy falls.', ar: 'But ترفع الجملة، و happy تنزل.' } }
 ],
 src: { en: 'The same new conversation you heard in Listening: Yasmin and Omar at the family party.', ar: 'نفس المحادثة الجديدة التي سمعتها في الاستماع: ياسمين وعمر في الحفلة العائلية.' }
};

/* ---------- 8. PREPARATION FOR THE NEXT LEVEL ---------- */
window.PREP = {
 "next": "exam",
 "title": {
  "en": "Before the exam",
  "ar": "قبل الامتحان"
 },
 "lead": {
  "en": "Six words from the pre-session page, and the seven sentences that use them. Say each one out loud three times.",
  "ar": "ست كلمات من جزء التحضير، والسبع جمل اللي تستخدمها. قُل كل واحدة بصوت عالٍ تلات مرات."
 },
 "vocab": [
  {
   "en": "celebrity",
   "ar": "مشهور / مشهورة",
   "pct": 100,
   "ex": "Who is your favorite celebrity?",
   "src": "session"
  },
  {
   "en": "football player",
   "ar": "لاعب كورة",
   "pct": 100,
   "ex": "He is a football player.",
   "src": "session"
  },
  {
   "en": "matches",
   "ar": "مباريات",
   "pct": 100,
   "ex": "His matches are exciting.",
   "src": "session"
  },
  {
   "en": "exciting",
   "ar": "حماسي / مثير",
   "pct": 100,
   "ex": "His matches are exciting.",
   "src": "session"
  },
  {
   "en": "singer",
   "ar": "مغنّي / مغنّية",
   "pct": 100,
   "ex": "She is a popular singer.",
   "src": "session"
  },
  {
   "en": "voice",
   "ar": "صوت",
   "pct": 100,
   "ex": "Her voice is awesome.",
   "src": "session"
  }
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Adel",
    "Rami",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Adel speaks first.",
    "ar": "Adel هو أول من يتكلم."
   }
  },
  {
   "id": "vq2",
   "q": "How many people speak in the conversation?",
   "o": [
    "Two",
    "Three",
    "Four",
    "One"
   ],
   "a": 0,
   "why": {
    "en": "Two people speak: Adel and Rami.",
    "ar": "شخصان يتكلمان: Adel وRami."
   }
  }
 ],
 "errorNote": {
  "en": "The mistake we hear most: \"Her is a singer\" for a man, or \"his\" for a woman. Look at the person first, then choose his or her.",
  "ar": "الغلطة الأشهر: تقول her لراجل أو his لست. بص على الشخص الأول، وبعدين اختار his أو her."
 },
 "pass": 0.7,
 "quiz": [
  {
   "id": "pq1",
   "q": "My favorite ______ is Mohamed Salah.",
   "o": [
    "celebrity",
    "teacher",
    "singer",
    "room"
   ],
   "a": 0,
   "why": {
    "en": "A famous person is a celebrity.",
    "ar": "الشخص المشهور هو celebrity."
   }
  },
  {
   "id": "pq2",
   "q": "______ matches are exciting.",
   "o": [
    "His",
    "Her",
    "Their",
    "Our"
   ],
   "a": 0,
   "why": {
    "en": "For one man we say his matches.",
    "ar": "لراجل واحد بنقول his matches."
   }
  },
  {
   "id": "pq3",
   "q": "Her ______ is awesome.",
   "o": [
    "voice",
    "match",
    "team",
    "player"
   ],
   "a": 0,
   "why": {
    "en": "A singer has a voice.",
    "ar": "المغنية عندها صوت."
   }
  }
 ],
 "readingTitle": {
  "en": "A new conversation with the words for the exam",
  "ar": "محادثة جديدة بكلمات الامتحان"
 },
 "marks": [],
 "dialogue": [
  {
   "who": "Adel",
   "text": "Who is your favourite celebrity?",
   "ar": "مين المشهور المفضل عندك؟",
   "audio": "prep-eb1s6-s01.mp3"
  },
  {
   "who": "Rami",
   "text": "A football player. His matches are exciting.",
   "ar": "لاعب كورة. ماتشاته مشوقة.",
   "audio": "prep-eb1s6-s02.mp3"
  },
  {
   "who": "Adel",
   "text": "My favourite is a singer with a strong voice.",
   "ar": "المفضل عندي مغنية صوتها قوي.",
   "audio": "prep-eb1s6-s03.mp3"
  },
  {
   "who": "Rami",
   "text": "Good choice.",
   "ar": "اختيار حلو.",
   "audio": "prep-eb1s6-s04.mp3"
  }
 ],
 "readQ": {
  "id": "read1",
  "q": "How many people speak in this conversation?",
  "o": [
   "2",
   "3",
   "4",
   "5"
  ],
  "a": 0,
  "why": {
   "en": "2 people speak: Adel and Rami.",
   "ar": "2 أشخاص بيتكلموا: Adel و Rami."
  }
 },
 "task": {
  "en": "Write your five sentences again from memory, then check them against your writing part.",
  "ar": "اكتب جملك الخمس من الذاكرة، ثم قارنها بما كتبته في جزء الكتابة."
 },
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {
   "en": "Before the exam",
   "ar": "قبل الامتحان"
  },
  "file": "eb1s6-prep-v2.mp4",
  "minutes": 1,
  "covers": [
   {
    "en": "The words you have just learned",
    "ar": "كلمات الجلسة التي أنهيتها"
   },
   {
    "en": "A new conversation, written for this part",
    "ar": "محادثة جديدة كتبت لهذا الجزء"
   },
   {
    "en": "A quick check and a reading question",
    "ar": "سؤال سريع وسؤال قراءة"
   }
  ]
 }
};

/* ---------- 9. THE STORY, PART SIX ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 {
 id: 'p6', session: 6, file: 'story-p6.mp4', poster: 'story-p6.webp',
 line: { en: 'The donkey scratches the ground', ar: 'الحمار بيحك الأرض' },
 qs: [
 { id: 'p6q1', q: 'Where do Mansour and the donkey walk?', o: ['To the house', 'To the market', 'To the sea', 'To the school'], a: 0,
 why: { en: 'The story says "Mansour and the donkey walk to the house."', ar: 'القصة تقول إن منصور والحمار مشوا للبيت.' } },
 { id: 'p6q2', q: 'What does Mansour want to do?', o: ['Marry Marissa', 'Buy a new donkey', 'Sell the house', 'Find his money'], a: 0,
 why: { en: 'The story says "I want to marry Marissa."', ar: 'القصة تقول إنه عايز يتجوز ماريزا.' } },
 { id: 'p6q3', q: 'What does the donkey do when it is not hungry and not thirsty?', o: ['It scratches the ground again', 'It sleeps', 'It runs away', 'It eats the hay'], a: 0,
 why: { en: 'The story says "It just scratches the ground again."', ar: 'القصة تقول إنه بيحك الأرض تاني.' } },
 { id: 'p6q4', q: 'What does Mansour give the donkey?', o: ['Some hay and some water', 'Some bread', 'Some coins', 'A new house'], a: 0,
 why: { en: 'He gives it some hay, then some water.', ar: 'يدي له دريس، وبعدين ميه.' } },
 { id: 'p6q5', q: 'What does Mansour ask the donkey at the end?', o: ['Are you telling me something?', 'Are you hungry?', 'Are you thirsty?', 'Where is the money?'], a: 0,
 why: { en: 'The last caption is "\'Are you telling me something?\' asks Mansour."', ar: 'آخر جملة في القصة: "Are you telling me something؟"' } }
 ]
 }
 ]
};

/* Spaced retrieval: old language, new situations. */
window.RETRIEVAL = {
 "title": {
  "en": "Spaced retrieval",
  "ar": "الاسترجاع المتباعد"
 },
 "intro": {
  "en": "Language from earlier sessions, in situations it has never been in. Answer from memory first: the reasons come after you answer.",
  "ar": "لغة من جلسات سابقة في مواقف عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد الإجابة."
 },
 "pools": {
  "d1": {
   "from": {
    "en": "the last session",
    "ar": "الجلسة اللي فاتت"
   },
   "items": [
    {
     "id": "d1a",
     "type": "gap",
     "q": "In the queue for tickets: \"Who is your favourite ___?\"  \"A goalkeeper from Brazil.\"",
     "o": [
      "football player",
      "singer",
      "letter",
      "member"
     ],
     "a": 0,
     "why": {
      "en": "A goalkeeper plays football, so the person is a football player.",
      "ar": "حارس المرمى بيلعب كورة، يبقى هو football player."
     }
    },
    {
     "id": "d1b",
     "type": "choose",
     "q": "\"She is my favourite ___.\"  \"I love her songs.\"",
     "o": [
      "football player",
      "singer",
      "teacher",
      "actor"
     ],
     "a": 1,
     "why": {
      "en": "Someone with songs is a singer.",
      "ar": "اللي عندها أغاني دي مغنية."
     }
    },
    {
     "id": "d1c",
     "type": "correct",
     "q": "Which line names the person correctly?",
     "o": [
      "He is a famous actor.",
      "He are a famous actor.",
      "He am a famous actor.",
      "He be a famous actor."
     ],
     "a": 0,
     "why": {
      "en": "With \"he\" the verb is \"is\".",
      "ar": "مع \"he\" الفعل بيبقى \"is\"."
     }
    },
    {
     "id": "d1d",
     "type": "gap",
     "q": "\"Do you watch his ___?\"  \"Yes, every Saturday.\"",
     "o": [
      "matches",
      "songs",
      "letters",
      "members"
     ],
     "a": 0,
     "why": {
      "en": "A football player plays in matches.",
      "ar": "لاعب الكورة بيلعب ماتشات."
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "three sessions back",
    "ar": "تلات جلسات لورا"
   },
   "items": [
    {
     "id": "d3a",
     "type": "gap",
     "q": "At the ticket desk: \"What is your ___ name?\"  \"It is Shaheen.\"",
     "o": [
      "last",
      "first",
      "full",
      "middle"
     ],
     "a": 0,
     "why": {
      "en": "\"Shaheen\" is the family name, so the question asks for the last name.",
      "ar": "\"Shaheen\" اسم العائلة، فالسؤال بيطلب الاسم الأخير."
     }
    },
    {
     "id": "d3b",
     "type": "choose",
     "q": "The form asks how to reach the buyer. \"My ___ number is 0111 903 4420.\"",
     "o": [
      "phone",
      "letter",
      "match",
      "member"
     ],
     "a": 0,
     "why": {
      "en": "A number with eleven digits is a phone number.",
      "ar": "رقم من حداشر رقم هو رقم تليفون."
     }
    },
    {
     "id": "d3c",
     "type": "correct",
     "q": "Which question asks for the email correctly?",
     "o": [
      "What is your email?",
      "What are your email?",
      "Who is your email?",
      "Where is your email?"
     ],
     "a": 0,
     "why": {
      "en": "The question needs is before your email.",
      "ar": "السؤال محتاج is قبل your email."
     }
    },
    {
     "id": "d3d",
     "type": "gap",
     "q": "Four friends buy tickets in the morning and five in the evening. That is ___ tickets.",
     "o": [
      "eight",
      "nine",
      "ten",
      "seven"
     ],
     "a": 1,
     "why": {
      "en": "Four and five make nine.",
      "ar": "أربعة وخمسة يساووا تسعة."
     }
    }
   ]
  }
 },
 "reading": {
  "from": {
   "en": "the last session and three sessions back",
   "ar": "الجلسة اللي فاتت وتلات جلسات لورا"
  },
  "text": [
   "Outside the stadium, Sabah sells programmes before the match. Each buyer writes a last name and a phone number on a small form, so she can call them about the next game.",
   "Her favourite player is a goalkeeper from Brazil, and she keeps his photograph behind the counter. Four people buy a programme in the morning and five in the evening. She watches the second half from the top of the stand."
  ],
  "qs": [
   {
    "q": "What does each buyer write on the form?",
    "o": [
     "A last name and a phone number",
     "An email address only",
     "The name of the goalkeeper",
     "The price of a ticket"
    ],
    "a": 0,
    "why": {
     "en": "The passage says each buyer writes a last name and a phone number.",
     "ar": "النص بيقول كل مشتري بيكتب اسم عائلة ورقم تليفون."
    }
   },
   {
    "q": "Who is Sabah's favourite player?",
    "o": [
     "A singer from Brazil",
     "A goalkeeper from Brazil",
     "A teacher at the school",
     "Her brother"
    ],
    "a": 1,
    "why": {
     "en": "The passage says her favourite player is a goalkeeper from Brazil.",
     "ar": "النص بيقول لاعبها المفضل حارس مرمى من البرازيل."
    }
   },
   {
    "q": "How many programmes does she sell that day?",
    "o": [
     "Four",
     "Five",
     "Nine",
     "Two"
    ],
    "a": 2,
    "why": {
     "en": "Four in the morning and five in the evening make nine.",
     "ar": "أربعة الصبح وخمسة بالليل يساووا تسعة."
    }
   }
  ]
 },
 "sourceLine": {
  "en": "the last session and earlier sessions of this level",
  "ar": "الجلسة اللي فاتت وجلسات أقدم من نفس المستوى"
 }
};
