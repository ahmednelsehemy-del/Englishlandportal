/* EB1, Session 4. The content file for one session, fetched when a student opens it.
 Its own session from the EB1 folder: personal information (phone number, email address, ID),
 numbers, and the gym conversation, plus EB1-PreSession4.
 Arabic does more of the work than in Level 2: every instruction, every meaning and every
 pronunciation help is in Arabic first.
 src: "session" = taken from the EB1 Session 4 session
 "auth" = written for this session, in the same shape */
window.SESSION_KEY = 'eb1s4';
window.SESSION_LEVEL = 1;
window.SESSION_N = 4;
window.COURSE = 'EB1';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 {
  "id": "s01",
  "type": "class",
  "src": "deck slide 1",
  "title": {
   "en": "Session 4: personal information",
   "ar": "الجلسة ٤: معلوماتك الشخصية"
  },
  "lead": {
   "en": "This session is your name, how to spell it, your phone number and your email address, plus the numbers you need to say them. Book pages 6 to 8. Everything is said out loud, so speak from the first minute.",
   "ar": "الجلسة دي اسمك، وإزاي تتهجّاه، ورقم تليفونك وإيميلك، ومعاهم الأرقام اللي تحتاجها. صفحات ٦ لـ٨. كله بيتقال بصوت عالي، فاتكلم من أول دقيقة."
  }
 },
 {
  "id": "s02",
  "type": "game",
  "src": "deck slides 2 and 3 - the quick game",
  "title": {
   "en": "The quick game: 20 questions",
   "ar": "اللعبة السريعة: ٢٠ سؤال"
  },
  "lead": {
   "en": "Make two or three teams. Each question is worth a point, and the team that answers first wins the box. Read the model answer aloud after you answer, so everyone hears a full sentence.",
   "ar": "اعملوا فريقين أو تلاتة. كل سؤال بنقطة، والفريق اللي يجاوب الأول ياخد المربع. اقرا الإجابة النموذجية بصوت عالي بعد ما تجاوب، عشان الكل يسمع جملة كاملة."
  },
  "rules": {
   "en": "One point for a full sentence answer. A one-word answer gets half a point.",
   "ar": "نقطة للإجابة بجملة كاملة. إجابة بكلمة واحدة بنص نقطة."
  },
  "qs": [
   {
    "q": "What's your name?",
    "a": "My name is Sara.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "Where are you from?",
    "a": "I am from Egypt.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "Tell me about your family.",
    "a": "I have a big family. There are five people in my family.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "Your favorite food?",
    "a": "My favorite food is koshari.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "Your best friend?",
    "a": "My best friend is Omar.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "What's your favorite country?",
    "a": "My favorite country is Egypt.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "Three things you are afraid of?",
    "a": "I am afraid of dogs, the dark and heights.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "What do you have for breakfast?",
    "a": "I have bread and cheese for breakfast.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "What time do you have breakfast?",
    "a": "I have breakfast at eight o'clock.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "What do you have for lunch?",
    "a": "I have rice and chicken for lunch.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "What time do you eat lunch?",
    "a": "I eat lunch at two o'clock.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "What's for dinner tonight?",
    "a": "Tonight I have soup and bread for dinner.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "What time do you eat dinner?",
    "a": "I eat dinner at nine o'clock.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "Do you like action movies?",
    "a": "Yes, I do. / No, I don't.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "Are you married, or single?",
    "a": "I am single. / I am married.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "How many kids do you have?",
    "a": "I have two kids. / I don't have kids.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "Who is your favorite family member?",
    "a": "My favorite family member is my mother.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "Do you have any pets?",
    "a": "Yes, I have a cat. / No, I don't have pets.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "How do you go to work?",
    "a": "I go to work by bus.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   },
   {
    "q": "What's your phone number?",
    "a": "My phone number is 0100-123-4567.",
    "why": {
     "en": "A model answer for this question. Your own answer is different, and both are correct: the question is the same.",
     "ar": "إجابة نموذجية للسؤال. إجابتك انت مختلفة، والاتنين صح: السؤال هو هو."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s4/s03-1.webp"
   },
   {
    "file": "deck/eb1s4/s03-2.webp"
   },
   {
    "file": "deck/eb1s4/s03-3.webp"
   },
   {
    "file": "deck/eb1s4/s03-4.webp"
   },
   {
    "file": "deck/eb1s4/s03-5.webp"
   },
   {
    "file": "deck/eb1s4/s03-6.webp"
   },
   {
    "file": "deck/eb1s4/s03-7.webp"
   },
   {
    "file": "deck/eb1s4/s03-8.webp"
   },
   {
    "file": "deck/eb1s4/s03-9.webp"
   },
   {
    "file": "deck/eb1s4/s03-10.webp"
   },
   {
    "file": "deck/eb1s4/s03-11.webp"
   },
   {
    "file": "deck/eb1s4/s03-12.webp"
   },
   {
    "file": "deck/eb1s4/s03-13.webp"
   },
   {
    "file": "deck/eb1s4/s03-14.webp"
   },
   {
    "file": "deck/eb1s4/s03-15.webp"
   },
   {
    "file": "deck/eb1s4/s03-16.webp"
   },
   {
    "file": "deck/eb1s4/s03-17.webp"
   },
   {
    "file": "deck/eb1s4/s03-18.webp"
   },
   {
    "file": "deck/eb1s4/s03-19.webp"
   },
   {
    "file": "deck/eb1s4/s03-20.webp"
   }
  ]
 },
 {
  "id": "s03",
  "type": "class",
  "src": "deck slide 4 - workbook",
  "title": {
   "en": "Let's check the workbook together",
   "ar": "نراجع الووركبوك مع بعض"
  },
  "lead": {
   "en": "Open the workbook at pages 47 and 48. We check every answer together and you say why it is right, not only what it is.",
   "ar": "افتح الووركبوك على صفحة ٤٧ و٤٨. نراجع كل إجابة مع بعض، وانت تقول ليه هي صح، مش بس هي إيه."
  },
  "pics": [
   {
    "file": "deck/eb1s4/s04-1.webp"
   }
  ]
 },
 {
  "id": "s04",
  "type": "game",
  "src": "deck slide 5 - greetings 1",
  "title": {
   "en": "Greetings: choose the correct answer",
   "ar": "التحيات: اختار الإجابة الصح"
  },
  "lead": {
   "en": "Two greetings from the book. Read A out loud, then choose what B says.",
   "ar": "تحيتين من الكتاب. اقرا A بصوت عالي، وبعدين اختار B بتقول إيه."
  },
  "rules": {
   "en": "One answer for each item.",
   "ar": "إجابة واحدة لكل بند."
  },
  "qs": [
   {
    "q": "A: How are you?  B: ____",
    "o": [
     "I'm fine, thanks.",
     "I'm Kyle."
    ],
    "a": 0,
    "why": {
     "en": "We answer 'How are you?' with how we are, not with our name.",
     "ar": "بنجاوب على 'How are you?' بحالتنا، مش باسمنا."
    },
    "w": [
     "",
     "A name answers 'What's your name?', not 'How are you?'."
    ]
   },
   {
    "q": "A: Good-bye.  B: ____",
    "o": [
     "See you later.",
     "Thanks."
    ],
    "a": 0,
    "why": {
     "en": "Good-bye is answered with another goodbye, so 'See you later' fits.",
     "ar": "على Good-bye بنرد بتحية وداع تانية، فـ See you later مناسب."
    },
    "w": [
     "",
     "'Thanks' thanks someone for something; nobody did anything here."
    ]
   }
  ]
 },
 {
  "id": "s05",
  "type": "game",
  "src": "deck slide 6 - greetings 2",
  "title": {
   "en": "Greetings: two more",
   "ar": "التحيات: اتنين كمان"
  },
  "lead": {
   "en": "The same exercise, continued. Read both speakers out loud.",
   "ar": "نفس التمرين، مكمل. اقرا الاتنين بصوت عالي."
  },
  "rules": {
   "en": "One answer for each item.",
   "ar": "إجابة واحدة لكل بند."
  },
  "qs": [
   {
    "q": "A: Good night.  B: ____",
    "o": [
     "Bye. See you tomorrow.",
     "Hello."
    ],
    "a": 0,
    "why": {
     "en": "Good night is said when you leave at night, so the answer is a goodbye.",
     "ar": "Good night بتتقال وانت ماشي بالليل، فالإجابة وداع."
    },
    "w": [
     "",
     "'Hello' is a greeting, and it does not answer a goodbye."
    ]
   },
   {
    "q": "A: Hi. How are you?  B: ____",
    "o": [
     "Good, thanks. How are you?",
     "Have a nice day."
    ],
    "a": 0,
    "why": {
     "en": "The answer gives how you are and asks back, which is what the book teaches.",
     "ar": "الإجابة بتقول حالتك وتسأل راجع، وده اللي الكتاب بيعلمه."
    },
    "w": [
     "",
     "'Have a nice day' is a goodbye wish, not an answer to 'How are you?'."
    ]
   }
  ]
 },
 {
  "id": "s06",
  "type": "game",
  "src": "deck slide 7 - put the conversation in order",
  "title": {
   "en": "Put the greeting in order",
   "ar": "رتّب التحية"
  },
  "lead": {
   "en": "The slide gives four pieces: Hi / Nice to meet you / How are you? / I'm fine. Put them in the order of a short conversation, starting with Hi.",
   "ar": "السلايد فيه أربع قطع: Hi / Nice to meet you / How are you? / I'm fine. رتبهم زي محادثة قصيرة، وابدأ بـ Hi."
  },
  "rules": {
   "en": "Type the pieces in order, separated by a comma.",
   "ar": "اكتب القطع بالترتيب، بينهم فاصلة."
  },
  "qs": [
   {
    "q": "Order 1: the conversation starts here.",
    "a": "Hi",
    "why": {
     "en": "A conversation starts with a greeting.",
     "ar": "المحادثة بتبدأ بتحية."
    }
   },
   {
    "q": "Order 2: the next thing you say.",
    "a": "Nice to meet you",
    "why": {
     "en": "After the greeting, you say you are pleased to meet the person.",
     "ar": "بعد التحية بتقول إنك مبسوط بمقابلته."
    }
   },
   {
    "q": "Order 3: then you ask about the person.",
    "a": "How are you?",
    "why": {
     "en": "Then you ask how the other person is.",
     "ar": "بعد كده بتسأل عن حال الشخص التاني."
    }
   },
   {
    "q": "Order 4: the answer.",
    "a": "I'm fine",
    "why": {
     "en": "The conversation ends with the answer to 'How are you?'.",
     "ar": "المحادثة بتخلص بإجابة 'How are you?'."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s4/s07-1.webp"
   },
   {
    "file": "deck/eb1s4/s07-2.webp"
   }
  ]
 },
 {
  "id": "s07",
  "type": "game",
  "src": "deck slide 8 - the goodbye",
  "title": {
   "en": "Put the goodbye in order",
   "ar": "رتّب الوداع"
  },
  "lead": {
   "en": "Three pieces this time: Have a good evening / Good night / See you. Put them in the order of a goodbye conversation.",
   "ar": "تلات قطع المرة دي: Have a good evening / Good night / See you. رتبهم زي محادثة وداع."
  },
  "rules": {
   "en": "Type the pieces in order, separated by a comma.",
   "ar": "اكتب القطع بالترتيب، بينهم فاصلة."
  },
  "qs": [
   {
    "q": "Order 1: the wish you give first.",
    "a": "Have a good evening",
    "why": {
     "en": "You wish the person a good evening before you leave.",
     "ar": "بتتمنى للشخص مسا خوب قبل ما تمشي."
    }
   },
   {
    "q": "Order 2: then the goodbye itself.",
    "a": "Good night",
    "why": {
     "en": "Then you say good night, which is the goodbye.",
     "ar": "بعد كده بتقول good night، وهي الوداع."
    }
   },
   {
    "q": "Order 3: the last thing.",
    "a": "See you",
    "why": {
     "en": "The conversation ends with 'see you'.",
     "ar": "المحادثة بتخلص بـ see you."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s4/s08-1.webp"
   },
   {
    "file": "deck/eb1s4/s08-2.webp"
   }
  ]
 },
 {
  "id": "s08",
  "type": "game",
  "src": "deck slide 9 - mixed words",
  "title": {
   "en": "Make questions and answers",
   "ar": "اعمل أسئلة وإجابات"
  },
  "lead": {
   "en": "Five pieces: How / Good / How are you? / Have / You. Arrange them into one question and one answer, the way the book does it.",
   "ar": "خمس قطع: How / Good / How are you? / Have / You. رتبهم سؤال وإجابة، زي ما الكتاب بيعمل."
  },
  "rules": {
   "en": "Two pieces make the question, two make the answer.",
   "ar": "قطعتين بيعملوا السؤال، وقطعتين الإجابة."
  },
  "qs": [
   {
    "q": "The question, written in full.",
    "a": "How are you?",
    "why": {
     "en": "'How are you?' is the question the pieces build.",
     "ar": "'How are you?' هو السؤال اللي القطع بتبنيه."
    }
   },
   {
    "q": "The answer, written in full.",
    "a": "Good, thanks. And you?",
    "why": {
     "en": "The answer says how you are and asks back.",
     "ar": "الإجابة بتقول حالتك وتسأل راجع."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s4/s09-1.webp"
   }
  ]
 },
 {
  "id": "s09",
  "type": "class",
  "src": "deck slide 10 - workbook page 47",
  "title": {
   "en": "Workbook page 47: spelling names",
   "ar": "الووركبوك صفحة ٤٧: تهجّي الأسماء"
  },
  "lead": {
   "en": "Four words do the work on this page: last name, first name, spell, and Mrs. Say each one, then spell your own first and last name out loud, letter by letter, to your partner. The screenshot on the slide is hard to read, so use the book itself for the full exercise.",
   "ar": "أربع كلمات بيعملوا الشغل في الصفحة دي: last name و first name و spell و Mrs. قول كل واحدة، وبعدين تهجّى اسمك الأول واسم عيلتك بصوت عالي، حرف حرف، لزميلك. صورة السلايد صعب تتقري، فاستخدم الكتاب نفسه للتمرين كامل."
  }
 },
 {
  "id": "s10",
  "type": "class",
  "src": "deck slide 11 - the name card",
  "title": {
   "en": "Your name, spelled",
   "ar": "اسمك، متهجّي"
  },
  "lead": {
   "en": "Fill a card the way the example does: first name, middle name, last name, then your class and level. Write your own name, and then spell the last name to your partner. The slide's example shows a student's real name, so the exercise uses your name instead.",
   "ar": "املا كارت زي المثال: الاسم الأول، الاسم الأوسط، اسم العيلة، وبعدين فصلك ومستواك. اكتب اسمك انت، وبعدين تهجّى اسم عيلتك لزميلك. مثال السلايد فيه اسم طالب حقيقي، فالتمرين بيستخدم اسمك انت بدل كده."
  }
 },
 {
  "id": "s11",
  "type": "game",
  "src": "deck slide 12 - am or are",
  "title": {
   "en": "am or are: the verb to be",
   "ar": "am ولا are: فعل الكينونة"
  },
  "lead": {
   "en": "Seven gaps from the workbook, page 48. Choose am or are for each one.",
   "ar": "سبع فراغات من الووركبوك صفحة ٤٨. اختار am أو are لكل واحد."
  },
  "rules": {
   "en": "One word for each gap.",
   "ar": "كلمة واحدة لكل فراغ."
  },
  "qs": [
   {
    "q": "I ___ a student.",
    "a": "am",
    "why": {
     "en": "'I' always takes am.",
     "ar": "'I' دايماً بياخد am."
    }
   },
   {
    "q": "You ___ my friend.",
    "a": "are",
    "why": {
     "en": "'You' always takes are.",
     "ar": "'You' دايماً بياخد are."
    }
   },
   {
    "q": "___ you a teacher?",
    "a": "Are",
    "why": {
     "en": "A question with 'you' starts with Are.",
     "ar": "السؤال بـ 'you' بيبدأ بـ Are."
    }
   },
   {
    "q": "We ___ in the same class.",
    "a": "are",
    "why": {
     "en": "'We' takes are.",
     "ar": "'We' بياخد are."
    }
   },
   {
    "q": "___ they from Egypt?",
    "a": "Are",
    "why": {
     "en": "A question with 'they' starts with Are.",
     "ar": "السؤال بـ 'they' بيبدأ بـ Are."
    }
   },
   {
    "q": "I ___ fine, thanks.",
    "a": "am",
    "why": {
     "en": "'I' takes am.",
     "ar": "'I' بياخد am."
    }
   },
   {
    "q": "You ___ late today.",
    "a": "are",
    "why": {
     "en": "'You' takes are.",
     "ar": "'You' بياخد are."
    }
   }
  ]
 },
 {
  "id": "s12",
  "type": "game",
  "src": "deck slide 13 - short answers",
  "title": {
   "en": "Are you...? Short answers",
   "ar": "Are you...? الإجابات القصيرة"
  },
  "lead": {
   "en": "The same page continues with short answers. Build each one from the pieces the slide gives: Are you / I'm not / Are you / I am / Are we / we are.",
   "ar": "نفس الصفحة بتكمل بالإجابات القصيرة. ابني كل واحدة من القطع اللي السلايد بيديها: Are you / I'm not / Are you / I am / Are we / we are."
  },
  "rules": {
   "en": "One answer for each item.",
   "ar": "إجابة واحدة لكل بند."
  },
  "qs": [
   {
    "q": "___ a student?  —  Yes, ___.",
    "a": "Are you / I am",
    "why": {
     "en": "The question is 'Are you a student?' and the short yes answer is 'I am'.",
     "ar": "السؤال 'Are you a student?' وإجابة الإيجاب القصيرة 'I am'."
    }
   },
   {
    "q": "___ a teacher?  —  No, ___.",
    "a": "Are you / I'm not",
    "why": {
     "en": "The question is 'Are you a teacher?' and the short no answer is 'I'm not'.",
     "ar": "السؤال 'Are you a teacher?' وإجابة النفي القصيرة 'I'm not'."
    }
   },
   {
    "q": "___ in the same class?  —  Yes, ___.",
    "a": "Are we / we are",
    "why": {
     "en": "The question is 'Are we in the same class?' and the answer is 'we are'.",
     "ar": "السؤال 'Are we in the same class?' والإجابة 'we are'."
    }
   }
  ]
 },
 {
  "id": "s13",
  "type": "class",
  "src": "deck slide 14 - answer and discuss",
  "title": {
   "en": "Answer the questions, then discuss",
   "ar": "جاوب الأسئلة، وبعدين ناقش"
  },
  "lead": {
   "en": "The questions are in the book, page 6. Read them aloud one by one and answer with a full sentence, then discuss with your partner: which question was the hardest, and why.",
   "ar": "الأسئلة في الكتاب صفحة ٦. اقراها بصوت عالي واحدة واحدة وجاوب بجملة كاملة، وبعدين ناقش مع زميلك: أنهي سؤال كان أصعب، وليه."
  },
  "pics": [
   {
    "file": "deck/eb1s4/s14-1.webp"
   }
  ]
 },
 {
  "id": "s14",
  "type": "class",
  "src": "deck slide 15 - presentation",
  "title": {
   "en": "Introduce yourself in two minutes",
   "ar": "عرّف نفسك في دقيقتين"
  },
  "lead": {
   "en": "Two minutes, standing up: your name, where you are from, your family, your job or study, and one thing you like. This is the Session 1 homework presentation. Two minutes per student, and the class asks one question at the end.",
   "ar": "دقيقتين وانت واقف: اسمك، وانت منين، وعيلتك، وشغلك أو دراستك، وحاجة واحدة بتحبها. ده عرض واجب الجلسة ١. دقيقتين لكل طالب، والفصل بيسأل سؤال في الآخر."
  }
 },
 {
  "id": "s15",
  "type": "game",
  "src": "deck slide 16 - the numbers game",
  "title": {
   "en": "Say the number faster",
   "ar": "قول الرقم أسرع"
  },
  "lead": {
   "en": "Two teams. Each number is called out and the first team to say it in words wins the point. Before you play, read all six in words once, together, out loud.",
   "ar": "فريقين. كل رقم بيتقال، وأول فريق يقوله بالكلمات بياخد النقطة. قبل ما تلعبوا، اقرا الستة بالكلمات مرة واحدة مع بعض بصوت عالي."
  },
  "rules": {
   "en": "Write the number in words. Spelling counts.",
   "ar": "اكتب الرقم بالكلمات. التهجّي بيتحسب."
  },
  "qs": [
   {
    "q": "45 — write the number in words.",
    "a": "forty-five",
    "why": {
     "en": "45 is forty-five.",
     "ar": "45 هي forty-five."
    }
   },
   {
    "q": "77 — write the number in words.",
    "a": "seventy-seven",
    "why": {
     "en": "77 is seventy-seven.",
     "ar": "77 هي seventy-seven."
    }
   },
   {
    "q": "22 — write the number in words.",
    "a": "twenty-two",
    "why": {
     "en": "22 is twenty-two.",
     "ar": "22 هي twenty-two."
    }
   },
   {
    "q": "16 — write the number in words.",
    "a": "sixteen",
    "why": {
     "en": "16 is sixteen.",
     "ar": "16 هي sixteen."
    }
   },
   {
    "q": "98 — write the number in words.",
    "a": "ninety-eight",
    "why": {
     "en": "98 is ninety-eight.",
     "ar": "98 هي ninety-eight."
    }
   },
   {
    "q": "43 — write the number in words.",
    "a": "forty-three",
    "why": {
     "en": "43 is forty-three.",
     "ar": "43 هي forty-three."
    }
   }
  ]
 },
 {
  "id": "s16",
  "type": "class",
  "src": "deck slide 17 - listen and complete",
  "title": {
   "en": "Listen and complete the four lines",
   "ar": "اتسمع وكمّل الأربع سطور"
  },
  "lead": {
   "en": "Play the recording. You will hear four numbers and addresses, one for each line: passport, ID, cell phone, email. Listen once without writing, then again and write. The answer key follows on the next card, so do not look ahead.",
   "ar": "شغّل التسجيل. هتسمع أربع أرقام وعناوين، واحد لكل سطر: passport و ID و cell phone و email. اسمع مرة من غير كتابة، وبعدين مرة تانية واكتب. مفتاح الإجابة في الكارت اللي بعده، فمتسبقش."
  },
  "audio": "eb1s4-track1.mp3"
 },
 {
  "id": "s17",
  "type": "game",
  "src": "deck slide 17 - the key",
  "title": {
   "en": "What the recording says",
   "ar": "التسجيل بيقول إيه"
  },
  "lead": {
   "en": "The four lines, filled from the recording. Check what you wrote.",
   "ar": "الأربع سطور، مكتملة من التسجيل. راجع اللي كتبته."
  },
  "rules": {
   "en": "Type the missing part for each line.",
   "ar": "اكتب الجزء الناقص لكل سطر."
  },
  "qs": [
   {
    "q": "My ___ number is ___. (passport)",
    "a": "passport / 649321508",
    "why": {
     "en": "The speaker says: my passport number is 649321508.",
     "ar": "المتحدث بيقول: my passport number is 649321508."
    }
   },
   {
    "q": "My ___ number is ___. (ID)",
    "a": "ID / 259621883",
    "why": {
     "en": "The speaker says: my ID number is 259621883.",
     "ar": "المتحدث بيقول: my ID number is 259621883."
    }
   },
   {
    "q": "My ___ number is ___. (cell phone)",
    "a": "cell phone / (216) 555-7708",
    "why": {
     "en": "The speaker says: my cell phone number is (216) 555-7708.",
     "ar": "المتحدث بيقول: my cell phone number is (216) 555-7708."
    }
   },
   {
    "q": "My ___ address is ___. (email)",
    "a": "email / dsmith6@cup.org",
    "why": {
     "en": "The speaker says: my email address is dsmith6@cup.org.",
     "ar": "المتحدث بيقول: my email address is dsmith6@cup.org."
    }
   }
  ]
 },
 {
  "id": "s18",
  "type": "class",
  "src": "deck slide 18 - listen again and practise",
  "title": {
   "en": "Listen again, then practise page 6",
   "ar": "اتسمع تاني واتمرن صفحة ٦"
  },
  "lead": {
   "en": "Play the recording again. This time repeat each number out loud after the speaker, then say your own numbers to your partner using the same four lines. Use a made-up number, not your real one.",
   "ar": "شغّل التسجيل تاني. المرة دي كرر كل رقم بصوت عالي بعد المتحدث، وبعدين قول أرقامك انت لزميلك بنفس الأربع سطور. استخدم رقم من عندك مش حقيقي."
  },
  "pics": [
   {
    "file": "deck/eb1s4/s18-1.webp"
   }
  ],
  "audio": "eb1s4-track1.mp3"
 },
 {
  "id": "s19",
  "type": "class",
  "src": "deck slide 19 - the gym conversation",
  "title": {
   "en": "Listen: how many people, who, where",
   "ar": "اتسمع: كام واحد، مين، وفين"
  },
  "lead": {
   "en": "Play the conversation once. Answer three things before you look at anything else: how many people are there, who are they, and where are they. New words first: a gym, a day pass, a member.",
   "ar": "شغّل المحادثة مرة. جاوب تلات حاجات قبل ما تبص على أي حاجة: كام واحد فيهم، ومين هما، وهما فين. كلمات جديدة الأول: gym (جيم) و day pass (تصريح يوم) و member (عضو)."
  },
  "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "Receptionist: Hi. Are you a member?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Victor: No, I'm just here for the day."}], "size": 15, "hangs": false}, {"runs": [{"t": "Receptionist: Okay. So what's your name, please?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Victor: Victor Lopez."}], "size": 15, "hangs": false}, {"runs": [{"t": "Receptionist: And what's your phone number?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Victor: It's 646-555-3048."}], "size": 15, "hangs": false}, {"runs": [{"t": "Receptionist: And your email address?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Victor: It's vlopez6@cup.org."}], "size": 15, "hangs": false}, {"runs": [{"t": "Receptionist: Okay. So it's $10 for today. Here's your pass."}], "size": 15, "hangs": false}, {"runs": [{"t": "Victor: Thanks."}], "size": 15, "hangs": false}]}],
  "audio": "eb1s4-track2.mp3"
 },
 {
  "id": "s20",
  "type": "game",
  "src": "deck slide 20 - the gym answers",
  "title": {
   "en": "Five answers from the gym",
   "ar": "خمس إجابات من الجيم"
  },
  "lead": {
   "en": "Play the conversation again and answer the five questions. Every answer is in what you hear.",
   "ar": "شغّل المحادثة تاني وجاوب الخمس أسئلة. كل إجابة في اللي بتسمعه."
  },
  "rules": {
   "en": "One answer for each question.",
   "ar": "إجابة واحدة لكل سؤال."
  },
  "qs": [
   {
    "q": "Is the man a member at the gym?",
    "a": "No",
    "why": {
     "en": "He says: are you a member? No, I'm just here for the day.",
     "ar": "بيقول: are you a member? No, I'm just here for the day."
    }
   },
   {
    "q": "What's his name?",
    "a": "Victor Lopez",
    "why": {
     "en": "The receptionist asks his name and he says Victor Lopez.",
     "ar": "موظفة الاستقبال بتسأله عن اسمه فيقول Victor Lopez."
    }
   },
   {
    "q": "What's his phone number?",
    "a": "646-555-3048",
    "why": {
     "en": "He says his phone number is 646-555-3048.",
     "ar": "بيقول رقم تليفونه 646-555-3048."
    }
   },
   {
    "q": "What's his email address?",
    "a": "vlopez6@cup.org",
    "why": {
     "en": "He says his email address is vlopez6@cup.org.",
     "ar": "بيقول إيميله vlopez6@cup.org."
    }
   },
   {
    "q": "How much is a day pass?",
    "a": "10 dollars",
    "why": {
     "en": "The receptionist says it's $10 for today.",
     "ar": "موظفة الاستقبال بتقول it's $10 for today."
    }
   }
  ],
  "audio": "eb1s4-track2.mp3"
 },
 {
  "id": "s21",
  "type": "class",
  "src": "deck slide 21 - listen and read",
  "title": {
   "en": "Listen and read, then practise",
   "ar": "اتسمع واقرا، وبعدين اتمرن"
  },
  "lead": {
   "en": "Book page 6. Read the conversation in the book while the recording plays, then read it in pairs: one of you is the receptionist, one is the customer, then swap.",
   "ar": "الكتاب صفحة ٦. اقرا المحادثة في الكتاب والتسجيل شغال، وبعدين اقراها في مجموعات اتنين: واحد موظف الاستقبال وواحد الزبون، وبعدين اتبادلوا."
  },
  "pics": [
   {
    "file": "deck/eb1s4/s21-1.webp"
   }
  ],
  "audio": "eb1s4-track2.mp3"
 },
 {
  "id": "s22",
  "type": "class",
  "src": "deck slide 22 - the form",
  "title": {
   "en": "What's your phone number?",
   "ar": "رقم تليفونك إيه؟"
  },
  "lead": {
   "en": "Book page 6. The pattern is short: What's your phone number? It's ... / What's your email address? It's ... Say both questions and both answers out loud five times, then ask your partner.",
   "ar": "الكتاب صفحة ٦. النمط قصير: What's your phone number? It's ... / What's your email address? It's ... قول السؤالين والإجابتين بصوت عالي خمس مرات، وبعدين اسأل زميلك."
  },
  "pics": [
   {
    "file": "deck/eb1s4/s22-1.webp"
   }
  ]
 },
 {
  "id": "s23",
  "type": "game",
  "src": "deck slide 23 - notice the form",
  "title": {
   "en": "Listen to the examples",
   "ar": "اتسمع الأمثلة"
  },
  "lead": {
   "en": "Play the three examples. One question, then its answer. Notice the form: the question starts with What's and the answer starts with It's.",
   "ar": "شغّل التلات أمثلة. سؤال وبعده إجابته. خد بالك من الشكل: السؤال بيبدأ بـ What's والإجابة بتبدأ بـ It's."
  },
  "rules": {
   "en": "One answer for each item.",
   "ar": "إجابة واحدة لكل بند."
  },
  "qs": [
   {
    "q": "What's your name?  —  ____",
    "o": [
     "My name is Victor Lopez.",
     "It's Victor Lopez."
    ],
    "a": 0,
    "why": {
     "en": "With a name, English uses My name is, as the recording does.",
     "ar": "مع الاسم الإنجليزي بيستخدم My name is، زي التسجيل."
    },
    "w": [
     "",
     "'It's' is for numbers and addresses, not for a name."
    ]
   },
   {
    "q": "What's your email address?  —  ____",
    "o": [
     "It's vlopez6@cup.org.",
     "My email address vlopez6@cup.org."
    ],
    "a": 0,
    "why": {
     "en": "The answer uses It's plus the address, as the recording does.",
     "ar": "الإجابة بـ It's وبعدها العنوان، زي التسجيل."
    },
    "w": [
     "",
     "This one is missing the verb is."
    ]
   },
   {
    "q": "What's your phone number?  —  ____",
    "o": [
     "It's 646-555-3048.",
     "I am 646-555-3048."
    ],
    "a": 0,
    "why": {
     "en": "The answer uses It's plus the number.",
     "ar": "الإجابة بـ It's وبعدها الرقم."
    },
    "w": [
     "",
     "'I am' would mean you are a number."
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s4/s23-1.webp"
   }
  ],
  "audio": "eb1s4-track3.mp3"
 },
 {
  "id": "s24",
  "type": "class",
  "src": "deck slide 24 - page 7",
  "title": {
   "en": "Book page 7",
   "ar": "الكتاب صفحة ٧"
  },
  "lead": {
   "en": "Open page 7. This page turns the same questions into a form you fill in for another person: last name, first name, middle initial, phone, email.",
   "ar": "افتح صفحة ٧. الصفحة دي بتحول نفس الأسئلة لفورم تملاه لشخص تاني: اسم العيلة، الاسم الأول، الحرف الأوسط، التليفون، الإيميل."
  },
  "pics": [
   {
    "file": "deck/eb1s4/s24-1.webp"
   }
  ]
 },
 {
  "id": "s25",
  "type": "class",
  "src": "deck slide 25 - partner questions",
  "title": {
   "en": "Five questions to your partner",
   "ar": "خمس أسئلة لزميلك"
  },
  "lead": {
   "en": "Ask your partner the five questions in order: name, last name, phone number, email address, ID number. Then swap. Use made-up numbers and addresses, never your real ones, and never say your partner's number in front of the class.",
   "ar": "اسأل زميلك الخمس أسئلة بالترتيب: الاسم، اسم العيلة، رقم التليفون، الإيميل، رقم الهوية. وبعدين اتبادلوا. استخدم أرقام وعناوين من عندك مش حقيقية، ومتقولش رقم زميلك قصاد الفصل."
  }
 },
 {
  "id": "s26",
  "type": "class",
  "src": "deck slide 26 - complete the cards",
  "title": {
   "en": "Listen and complete the cards",
   "ar": "اتسمع وكمّل الكروت"
  },
  "lead": {
   "en": "Play the recording. Two people join two places and give their details: the first fills a library card, the second a gym membership card. Write the details in the book's cards on page 7. The key is on the next card.",
   "ar": "شغّل التسجيل. اتنين بيدخلوا مكانين ويدوا بياناتهم: الأول بيملا كارت مكتبة، والتاني كارت عضوية جيم. اكتب البيانات في كروت الكتاب صفحة ٧. المفتاح في الكارت اللي بعده."
  },
  "audio": "eb1s4-track4.mp3"
 },
 {
  "id": "s27",
  "type": "game",
  "src": "deck slide 26 - the card keys",
  "title": {
   "en": "What the two cards say",
   "ar": "الكارتين بيقولوا إيه"
  },
  "lead": {
   "en": "The details from the recording, card by card. Check what you wrote, then say one full sentence about each person.",
   "ar": "البيانات من التسجيل، كارت كارت. راجع اللي كتبته، وبعدين قول جملة كاملة عن كل شخص."
  },
  "rules": {
   "en": "Type the missing detail for each line.",
   "ar": "اكتب التفصيلة الناقصة لكل سطر."
  },
  "qs": [
   {
    "q": "Card 1, library: last name.",
    "a": "Uygur",
    "why": {
     "en": "She spells it U Y G U R.",
     "ar": "بتهجّيها U Y G U R."
    }
   },
   {
    "q": "Card 1, library: first name.",
    "a": "Elizabeth",
    "why": {
     "en": "She says: my name's Elizabeth.",
     "ar": "بتقول: my name's Elizabeth."
    }
   },
   {
    "q": "Card 1, library: cell phone number.",
    "a": "(347) 555-0806",
    "why": {
     "en": "She says her cell phone number is (347) 555-0806.",
     "ar": "بتقول رقم موبايلها (347) 555-0806."
    }
   },
   {
    "q": "Card 1, library: email address.",
    "a": "eruygur7@cup.org",
    "why": {
     "en": "She says her email address is eruygur7@cup.org.",
     "ar": "بتقول إيميلها eruygur7@cup.org."
    }
   },
   {
    "q": "Card 1, library: student ID number.",
    "a": "192984587",
    "why": {
     "en": "She says her student ID number is 192984587.",
     "ar": "بتقول رقم هويتها الطلابية 192984587."
    }
   },
   {
    "q": "Card 2, gym: last name.",
    "a": "Davis",
    "why": {
     "en": "He spells it D A V I S.",
     "ar": "بتهجّى D A V I S."
    }
   },
   {
    "q": "Card 2, gym: first name.",
    "a": "Bryan",
    "why": {
     "en": "He spells it B R Y A N, not Brian.",
     "ar": "بتهجّيها B R Y A N، مش Brian."
    }
   },
   {
    "q": "Card 2, gym: cell phone number.",
    "a": "(917) 555-6230",
    "why": {
     "en": "He says his cell phone is (917) 555-6230.",
     "ar": "بيقول موبايله (917) 555-6230."
    }
   },
   {
    "q": "Card 2, gym: email address.",
    "a": "b.z.davis@cup.org",
    "why": {
     "en": "He says his email address is b.z.davis@cup.org.",
     "ar": "بيقول إيميله b.z.davis@cup.org."
    }
   }
  ],
  "audio": "eb1s4-track4.mp3"
 },
 {
  "id": "s28",
  "type": "class",
  "src": "deck slide 27 - your partner's card",
  "title": {
   "en": "Fill a card for your partner",
   "ar": "املا كارت لزميلك"
  },
  "lead": {
   "en": "Ask your partner the page 7 questions and fill the card for them, with made-up phone numbers and emails. Then give the card back and let them correct it.",
   "ar": "اسأل زميلك أسئلة صفحة ٧ واملا الكارت له، بأرقام وإيميلات من عندك. وبعدين رجّعله الكارت وهو يصححه."
  },
  "pics": [
   {
    "file": "deck/eb1s4/s27-1.webp"
   }
  ]
 },
 {
  "id": "s29",
  "type": "class",
  "src": "deck slide 28 - break",
  "title": {
   "en": "Ten-minute break",
   "ar": "بريك عشر دقايق"
  },
  "lead": {
   "en": "Ten minutes. When you come back we start Lesson D: the concert conversation.",
   "ar": "عشر دقايق. لما ترجع نبدأ الدرس D: محادثة الحفلة."
  },
  "pics": [
   {
    "file": "deck/eb1s4/s28-1.webp"
   }
  ]
 },
 {
  "id": "s30",
  "type": "game",
  "src": "deck slide 29 - Lesson D match",
  "title": {
   "en": "Match the five pairs",
   "ar": "طابق الخمس أزواج"
  },
  "lead": {
   "en": "Match each phrase on the left with its meaning on the right. The slide prints the answer order as well, and the two agree.",
   "ar": "طابق كل عبارة على الشمال مع معناها على اليمين. السلايد كاتب ترتيب الإجابة كمان، والاتنين متفقين."
  },
  "rules": {
   "en": "One letter for each phrase.",
   "ar": "حرف واحد لكل عبارة."
  },
  "qs": [
   {
    "q": "1 How are you doing?",
    "o": [
     "c) How are you?",
     "a) party with music",
     "e) Very good"
    ],
    "a": 0,
    "why": {
     "en": "'How are you doing?' is another way of saying 'How are you?'.",
     "ar": "'How are you doing?' طريقة تانية لقول 'How are you?'."
    },
    "w": [
     "",
     "A party with music is a concert.",
     "Very good answers 'pretty good', not the question."
    ]
   },
   {
    "q": "2 Pretty good",
    "o": [
     "e) Very good",
     "b) And you?",
     "d) Holiday"
    ],
    "a": 0,
    "why": {
     "en": "'Pretty good' and 'very good' mean the same.",
     "ar": "'Pretty good' و'very good' نفس المعنى."
    },
    "w": [
     "",
     "'And you?' answers a question back.",
     "Holiday means vacation."
    ]
   },
   {
    "q": "3 Concert",
    "o": [
     "a) party with music",
     "c) How are you?",
     "d) Holiday"
    ],
    "a": 0,
    "why": {
     "en": "A concert is a party with music.",
     "ar": "الحفلة هي حفلة بموسيقى."
    },
    "w": [
     "",
     "A greeting is not a concert.",
     "Holiday is vacation."
    ]
   },
   {
    "q": "4 How about you?",
    "o": [
     "b) And you?",
     "e) Very good",
     "a) party with music"
    ],
    "a": 0,
    "why": {
     "en": "'How about you?' means 'And you?'.",
     "ar": "'How about you?' معناها 'And you?'."
    },
    "w": [
     "",
     "Very good is an answer about yourself.",
     "A party with music is a concert."
    ]
   },
   {
    "q": "5 Vacation",
    "o": [
     "d) Holiday",
     "c) How are you?",
     "b) And you?"
    ],
    "a": 0,
    "why": {
     "en": "Vacation and holiday are the same thing.",
     "ar": "Vacation و holiday نفس الحاجة."
    },
    "w": [
     "",
     "A greeting is not a vacation.",
     "'And you?' asks back."
    ]
   }
  ]
 },
 {
  "id": "s31",
  "type": "class",
  "src": "deck slide 30 - the concert conversation",
  "title": {
   "en": "Listen: Adam and Alicia",
   "ar": "اتسمع: آدم وأليشيا"
  },
  "lead": {
   "en": "Play the conversation once. Answer three things: how many people are there, are they friends or meeting for the first time, and where are they.",
   "ar": "شغّل المحادثة مرة. جاوب تلات حاجات: كام واحد فيهم، وهما أصحاب ولا بيتقابلوا أول مرة، وهما فين."
  },
  "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "A: Hi. How are you doing?"}], "size": 15, "hangs": false}, {"runs": [{"t": "B: Pretty good. How about you?"}], "size": 15, "hangs": false}, {"runs": [{"t": "A: Good, thanks. It's a beautiful day."}], "size": 15, "hangs": false}, {"runs": [{"t": "B: Yeah, it is. Are you here for the concert?"}], "size": 15, "hangs": false}, {"runs": [{"t": "A: Yes. How about you?"}], "size": 15, "hangs": false}, {"runs": [{"t": "B: Well, yeah. But I'm a student here too."}], "size": 15, "hangs": false}, {"runs": [{"t": "A: So are you on vacation?"}], "size": 15, "hangs": false}, {"runs": [{"t": "B: Yes, I am."}], "size": 15, "hangs": false}, {"runs": [{"t": "A: By the way, I'm Alicia."}], "size": 15, "hangs": false}, {"runs": [{"t": "B: I'm Adam. Nice to meet you."}], "size": 15, "hangs": false}, {"runs": [{"t": "A: Well, have a nice day."}], "size": 15, "hangs": false}, {"runs": [{"t": "B: Thanks. You too."}], "size": 15, "hangs": false}]}],
  "audio": "eb1s4-track5.mp3"
 },
 {
  "id": "s32",
  "type": "game",
  "src": "deck slide 31 - choose the correct answer",
  "title": {
   "en": "Adam or Alicia?",
   "ar": "آدم ولا أليشيا؟"
  },
  "lead": {
   "en": "Play the conversation again and choose. Then say the sentence from the recording that proves each answer.",
   "ar": "شغّل المحادثة تاني واختار. وبعدين قول الجملة من التسجيل اللي بتثبت كل إجابة."
  },
  "rules": {
   "en": "One answer for each item.",
   "ar": "إجابة واحدة لكل بند."
  },
  "qs": [
   {
    "q": "It's a (bad day – beautiful day – normal day).",
    "o": [
     "beautiful day",
     "bad day",
     "normal day"
    ],
    "a": 0,
    "why": {
     "en": "Alicia says 'It's a beautiful day' and Adam agrees: 'Yeah, it is.'",
     "ar": "أليشيا بتقول 'It's a beautiful day' وآدم بيوافق: 'Yeah, it is.'"
    },
    "w": [
     "",
     "Nobody says it is a bad day.",
     "Nobody says normal day."
    ]
   },
   {
    "q": "Adam is (a student – on vacation – on business).",
    "o": [
     "a student",
     "on vacation",
     "on business"
    ],
    "a": 0,
    "why": {
     "en": "Adam says: 'I'm a student here, too.'",
     "ar": "آدم بيقول: 'I'm a student here, too.'"
    },
    "w": [
     "",
     "It is Alicia who is on vacation.",
     "Business is not mentioned."
    ]
   },
   {
    "q": "Alicia is (a student – on vacation – on business).",
    "o": [
     "on vacation",
     "a student",
     "on business"
    ],
    "a": 0,
    "why": {
     "en": "Adam asks 'So are you on vacation?' and Alicia answers 'Yes, I am.'",
     "ar": "آدم بيسأل 'So are you on vacation?' وأليشيا بترد 'Yes, I am.'"
    },
    "w": [
     "",
     "It is Adam who is the student.",
     "Business is not mentioned."
    ]
   }
  ],
  "audio": "eb1s4-track5.mp3"
 },
 {
  "id": "s33",
  "type": "class",
  "src": "deck slide 32 - tasks at home",
  "title": {
   "en": "Tasks at home",
   "ar": "واجب البيت"
  },
  "lead": {
   "en": "Day 1: workbook pages 49 and 50, watch the video about the verb to be (youtube.com/watch?v=5kjCcBsBzUs), and prepare a one-minute presentation about your hobbies: three or four ready sentences, in pairs next session. Day 2: workbook pages 51 and 52, and the video about hobbies (youtube.com/watch?v=IicUQ6xudZk).",
   "ar": "اليوم الأول: ووركبوك صفحة ٤٩ و٥٠، واتفرج على فيديو فعل to be (youtube.com/watch?v=5kjCcBsBzUs)، وحضّر عرض دقيقة عن هواياتك: تلات أو أربع جمل جاهزة، في مجموعات اتنين الجلسة الجاية. اليوم التاني: ووركبوك صفحة ٥١ و٥٢، وفيديو الهوايات (youtube.com/watch?v=IicUQ6xudZk)."
  }
 },
 {
  "id": "s34",
  "type": "class",
  "src": "deck slide 33 - review",
  "title": {
   "en": "Review and close",
   "ar": "مراجعة وقفل"
  },
  "lead": {
   "en": "Quick review, out loud: the six numbers (45, 77, 22, 16, 98, 43) and the personal information questions (name, phone, email). Homework is workbook pages 49 to 52 and the two videos.",
   "ar": "مراجعة سريعة بصوت عالي: الستة أرقام (45, 77, 22, 16, 98, 43) وأسئلة المعلومات الشخصية (الاسم، التليفون، الإيميل). الواجب ووركبوك صفحة ٤٩ لـ٥٢ والفيديوين."
  },
  "pics": [
   {
    "file": "deck/eb1s4/s33-1.webp"
   }
  ]
 },
 {
  "id": "s35",
  "type": "game",
  "src": "deck slide 34 - group 10",
  "title": {
   "en": "Group 10: the questions game",
   "ar": "المجموعة ١٠: لعبة الأسئلة"
  },
  "lead": {
   "en": "Eight questions, eight model answers. Work in pairs, ask, answer, then swap roles. Report one sentence about your partner at the end: My partner is Sara.",
   "ar": "تمانية أسئلة وتمانية إجابات نموذجية. اشتغلوا اتنين اتنين، اسأل، جاوب، وبعدين اتبادلوا. في الآخر قول جملة واحدة عن زميلك: My partner is Sara."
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
    "q": "What is your favorite food?",
    "a": "My favorite food is koshari.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Who is your best friend?",
    "a": "My best friend is Omar.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is your favorite country?",
    "a": "My favorite country is Egypt.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What do you have for breakfast?",
    "a": "I have bread and cheese for breakfast.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What do you have for lunch?",
    "a": "I have rice and chicken for lunch.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Do you have any pets?",
    "a": "No, I don't have pets. / Yes, I have a cat.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Who is your favorite family member?",
    "a": "My favorite family member is my mother.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   }
  ]
 },
 {
  "id": "s36",
  "type": "game",
  "src": "deck slide 35 - group 11",
  "title": {
   "en": "Group 11: personal information",
   "ar": "المجموعة ١١: المعلومات الشخصية"
  },
  "lead": {
   "en": "Seven questions. The phone number and email in the model answers are fake on purpose: use fake ones too, and never say a partner's real number in front of the class.",
   "ar": "سبعة أسئلة. رقم التليفون والإيميل في الإجابات النموذجية مزيفين بالقصد: استخدم انت كمان أرقام مزيفة، ومتقولش رقم زميلك الحقيقي قصاد الفصل."
  },
  "rules": {
   "en": "Answer in a full sentence.",
   "ar": "جاوب بجملة كاملة."
  },
  "qs": [
   {
    "q": "What is your name?",
    "a": "My name is Sara.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is your last name?",
    "a": "My last name is Ahmed.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is your phone number?",
    "a": "My phone number is 0100-123-4567.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is your email address?",
    "a": "My email address is sara@gmail.com.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is your teacher's name?",
    "a": "My teacher's name is Ahmed.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Are you here for an English class?",
    "a": "Yes, I am.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is your level?",
    "a": "My level is Level 1.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   }
  ]
 },
 {
  "id": "s37",
  "type": "game",
  "src": "deck slide 36 - group 12",
  "title": {
   "en": "Group 12: a beautiful day",
   "ar": "المجموعة ١٢: يوم جميل"
  },
  "lead": {
   "en": "Six questions about today. New words first: beautiful, today, on vacation, Friday. Answer with a full sentence, then ask the question back.",
   "ar": "ستة أسئلة عن النهاردة. كلمات جديدة الأول: beautiful و today و on vacation و Friday. جاوب بجملة كاملة، وبعدين اسأل السؤال راجع."
  },
  "rules": {
   "en": "Answer in a full sentence.",
   "ar": "جاوب بجملة كاملة."
  },
  "qs": [
   {
    "q": "Is it a beautiful day today?",
    "a": "Yes, it is. / No, it is not.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Are you a student?",
    "a": "Yes, I am.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Are you on vacation?",
    "a": "Yes, I am. / No, I am not.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "How are you today?",
    "a": "I am fine, thanks.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Are you happy today?",
    "a": "Yes, I am.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is your favorite day?",
    "a": "My favorite day is Friday.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   }
  ]
 },
 {
  "id": "s38",
  "type": "class",
  "src": "deck slide 37 - how we run the conversation",
  "title": {
   "en": "How we run the pairs",
   "ar": "إزاي بنشتغل في المجموعات"
  },
  "lead": {
   "en": "Three minutes in pairs. The teacher does it first with one pupil as a model. Each pupil asks the questions, then answers, then you swap roles. After the pairs, each pupil tells the class one sentence about the partner: My partner is Sara.",
   "ar": "تلات دقايق في مجموعات اتنين. المدرس بيعملها الأول مع طالب كمثال. كل طالب بيسأل الأسئلة، وبعدين بيجاوب، وبعدين تتبادلوا الأدوار. بعد المجموعات، كل طالب بيقول للفصل جملة واحدة عن زميله: My partner is Sara."
  }
 },
 {
  "id": "s39",
  "type": "class",
  "src": "deck slide 38 - writing task",
  "title": {
   "en": "Writing task: you and your family",
   "ar": "مهمة كتابة: انت وعيلتك"
  },
  "lead": {
   "en": "Homework writing: four short sentences about yourself and your family, starting like this: My name is Omar. My family is big. Helpful words: family, best friend, breakfast, country, day. Write three to five short sentences and bring them next session. Use a fake phone number and email if you write one. Watch the two common mistakes: my family IS big (not are), and a beautiful day needs 'a'.",
   "ar": "واجب كتابة: أربع جمل قصيرة عنك وعن عيلتك، تبدأ كده: My name is Omar. My family is big. كلمات مساعدة: family و best friend و breakfast و country و day. اكتب تلات لخمس جمل قصيرة وهاتهم الجلسة الجاية. استخدم رقم وإيميل مزيفين لو كتبت. خد بالك من الغلطتين الشائعتين: my family IS big (مش are)، و a beautiful day محتاجة 'a'."
  }
 }
];

window.PRACTICE = {
 pass: 0.7,
 draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 vIntro: { en: 'Word questions', ar: 'أسئلة الكلمات' },
 gBody: { en: 'Every question here tests grammar only: am, are and the contractions, It\'s for a number or an email, and the order of the words in a question. One short line each. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس القواعد فقط: am وare والاختصارات، و It\'s للرقم والإيميل، وترتيب الكلمات في السؤال. كل سؤال سطر قصير، وتظهر الإجابات والأسباب بعد الإرسال.' },
 vBody: { en: 'Every question here tests words only: the personal information words, the meals, and the answers from lesson D. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس الكلمات فقط: كلمات البيانات الشخصية، والوجبات، وإجابات درس D. تظهر الإجابات والأسباب بعد الإرسال.' },
 items: [
 { id: 'g1', kind: 'mc', ctx: { en: 'A phone number', ar: 'رقم تليفون' }, q: 'What\'s your phone number? — ______ 646-555-3048.', o: ['It\'s', 'I\'m', 'You\'re', 'Are'], a: 0,
 why: { en: 'A number is a thing, so the answer starts with It\'s.', ar: 'الرقم شيء، فالجواب يبدأ بـ It\'s.' } },
 { id: 'g2', kind: 'mc', ctx: { en: 'An email address', ar: 'إيميل' }, q: 'What\'s your email address? — ______ vlopez6@cup.org.', o: ['It\'s', 'I\'m', 'We\'re', 'Am'], a: 0,
 why: { en: 'An email address also takes It\'s.', ar: 'الإيميل كذلك يأخذ It\'s.' } },
 { id: 'g3', kind: 'mc', ctx: { en: 'At the gym', ar: 'في الجيم' }, q: 'Are you a member? — No, I ______.', o: ['\'m not', 'aren\'t', 'isn\'t', 'not am'], a: 0,
 why: { en: 'I am not = I\'m not.', ar: 'I am not = I\'m not.' } },
 { id: 'g4', kind: 'mc', ctx: { en: 'Two students', ar: 'طالبان' }, q: 'We ______ in the same class.', o: ['aren\'t', 'am not', 'isn\'t', 'not are'], a: 0,
 why: { en: 'we are not = we aren\'t.', ar: 'we are not = we aren\'t.' } },
 { id: 'g5', kind: 'mc', ctx: { en: 'A question', ar: 'سؤال' }, q: '______ you here for an English class?', o: ['Are', 'Am', 'Is', 'Do'], a: 0,
 why: { en: 'you takes are, and the verb comes first in a question.', ar: 'you تأخذ are، والفعل يأتي أولاً في السؤال.' } },
 { id: 'g6', kind: 'mc', ctx: { en: 'Yourself', ar: 'نفسك' }, q: 'I ______ from Egypt.', o: ['am', 'is', 'are', 'be'], a: 0,
 why: { en: 'I takes am.', ar: 'I تأخذ am.' } },
 { id: 'g7', kind: 'mc', ctx: { en: 'On the phone', ar: 'في التليفون' }, q: 'In a phone number, the digit 0 is said ______.', o: ['oh', 'zero only', 'nothing', 'none'], a: 0,
 why: { en: 'In a phone number 0 is "oh": seven-seven-oh-eight.', ar: 'في رقم التليفون الصفر بنقوله "oh": seven-seven-oh-eight.' } },
 { id: 'g8', kind: 'mc', ctx: { en: 'A short answer', ar: 'إجابة قصيرة' }, q: 'Is it $10 for today? — Yes, ______.', o: ['it is', 'I am', 'you are', 'we are'], a: 0,
 why: { en: 'The short answer repeats the subject and the verb: Yes, it is.', ar: 'الإجابة القصيرة تعيد الفاعل والفعل: Yes, it is.' } },

 { id: 'v1', kind: 'mc', ctx: { en: 'On a form', ar: 'في استمارة' }, q: 'What is your ______ number?', o: ['phone', 'email', 'school', 'name'], a: 0,
 why: { en: 'The fixed question is What is your phone number?', ar: 'السؤال الثابت هو What is your phone number؟' } },
 { id: 'v2', kind: 'mc', ctx: { en: 'On a form', ar: 'في استمارة' }, q: 'What is your ______ address?', o: ['email', 'phone', 'room', 'class'], a: 0,
 why: { en: 'The fixed question is What is your email address?', ar: 'السؤال الثابت هو What is your email address؟' } },
 { id: 'v3', kind: 'mc', ctx: { en: 'In the morning', ar: 'في الصباح' }, q: 'I have bread and ______ for breakfast.', o: ['cheese', 'rice', 'chicken', 'bus'], a: 0,
 why: { en: 'The pre-session sentence is bread and cheese for breakfast.', ar: 'جملة ما قبل الجلسة: bread and cheese for breakfast.' } },
 { id: 'v4', kind: 'mc', ctx: { en: 'In the afternoon', ar: 'بعد الظهر' }, q: 'I have rice and ______ for lunch.', o: ['chicken', 'cheese', 'bread', 'coffee'], a: 0,
 why: { en: 'The pre-session sentence is rice and chicken for lunch.', ar: 'جملة ما قبل الجلسة: rice and chicken for lunch.' } },
 { id: 'v5', kind: 'mc', ctx: { en: 'Going to school', ar: 'الذهاب للمدرسة' }, q: 'I go to school ______ bus.', o: ['by', 'in', 'on', 'with'], a: 0,
 why: { en: 'by bus, by car, by train — by for transport.', ar: 'by bus و by car و by train — بنستخدم by مع المواصلات.' } },
 { id: 'v6', kind: 'mc', ctx: { en: 'From lesson D', ar: 'من درس D' }, q: 'How are you doing? — ______', o: ['Pretty good.', 'Concert.', 'Vacation.', 'On business.'], a: 0,
 why: { en: 'How are you doing? is answered with Pretty good.', ar: 'How are you doing؟ يُجاب عنها بـ Pretty good.' } },
 { id: 'v7', kind: 'mc', ctx: { en: 'From the gym', ar: 'من الجيم' }, q: 'A person who pays to use the gym every month is a ______.', o: ['member', 'pass', 'day', 'receptionist'], a: 0,
 why: { en: 'The receptionist asks "Are you a member?"', ar: 'الموظفة تسأل "Are you a member؟"' } },
 { id: 'v8', kind: 'mc', ctx: { en: 'On the form', ar: 'في الاستمارة' }, q: 'A number on your passport is your ______ number.', o: ['passport', 'phone', 'email', 'ID'], a: 0,
 why: { en: 'The passport number is on the passport; the ID number is on the ID card.', ar: 'رقم الباسبور على الباسبور، ورقم الهوية على الكارت.' } }
 ]
};

/* ---------- 3. LISTENING: a new conversation ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: at the clinic desk",
  "ar": "الاستماع: عند مكتب العيادة"
 },
 "sub": {
  "en": "A new conversation, then five questions.",
  "ar": "محادثة جديدة، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "A man books an appointment at a clinic and gives his name, his phone number and his email. It is not the conversation from the lecture: new people, new place, the same English.",
  "ar": "راجل يحجز ميعاد في عيادة ويعطي اسمه ورقم تليفونه وإيمه. هذه ليست محادثة الشرح: أشخاص جدد ومكان جديد، ونفس الإنجليزية."
 },
 "src": {
  "en": "Written for this session, using the personal-information questions from the lecture.",
  "ar": "مكتوبة لهذه الجلسة، وتستخدم أسئلة البيانات الشخصية من الشرح."
 },
 "pass": 0.6,
 "people": {
  "Salma": {
   "en": "Salma",
   "ar": "سلمى"
  },
  "Tarek": {
   "en": "Tarek",
   "ar": "طارق"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "Listen for three things: the day of the appointment, the phone number, and the email address.",
    "ar": "استمع لتلاتة أشياء: يوم الميعاد، ورقم التليفون، والإيميل."
   },
   "phrase": "Good afternoon. Can I have your name, please?",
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
    "en": "\"Can I\" runs together as /kənaɪ/ with a weak can, and the voice falls at the end of the request.",
    "ar": "«Can I» بتتقال /kənaɪ/ و can ضعيفة، والصوت بينزل في آخر الطلب."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "eb1s4-talk.mp3",
  "note": {
   "en": "Play it twice before the questions.",
   "ar": "شغّلها مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "start": 0,
    "end": 3.48,
    "who": "Salma",
    "text": "Good afternoon. Can I have your name, please?",
    "ar": "مساء الخير. اسمك إيه من فضلك؟",
    "tip": {
     "en": "Good afternoon flat, then the question rises on please.",
     "ar": "Good afternoon بلا نبر، ثم يرتفع السؤال على please."
    }
   },
   {
    "id": "l2",
    "start": 3.73,
    "end": 7.09,
    "who": "Tarek",
    "text": "Yes. My name is Tarek Fouad.",
    "ar": "أيوه. اسمي طارق فؤاد.",
    "tip": {
     "en": "The two names as one block.",
     "ar": "الاسمين ككتلة واحدة."
    }
   },
   {
    "id": "l3",
    "start": 7.34,
    "end": 12.02,
    "who": "Salma",
    "text": "Thank you, Mr. Fouad. What's your phone number?",
    "ar": "شكراً يا مستر فؤاد. رقم تليفونك إيه؟",
    "tip": {
     "en": "Rise on number.",
     "ar": "ارفع صوتك على number."
    }
   },
   {
    "id": "l4",
    "start": 12.27,
    "end": 19.75,
    "who": "Tarek",
    "text": "It's 0100-555-2231.",
    "ar": "هو 0100-555-2231.",
    "tip": {
     "en": "Say the digits in small groups, with a stop between them.",
     "ar": "قُل الأرقام في مجموعات صغيرة، مع وقفة بينها."
    }
   },
   {
    "id": "l5",
    "start": 20,
    "end": 22.72,
    "who": "Salma",
    "text": "And your email address?",
    "ar": "وإيميلك؟",
    "tip": {
     "en": "Short question, rising at the end.",
     "ar": "سؤال قصير يرتفع في النهاية."
    }
   },
   {
    "id": "l6",
    "start": 22.97,
    "end": 28.69,
    "who": "Tarek",
    "text": "It's tarek.fouad@mail.com.",
    "ar": "هو tarek.fouad@mail.com.",
    "tip": {
     "en": "Slowly: tarek dot fouad at mail dot com.",
     "ar": "ببطء: طارق دوت فؤاد آت ميل دوت كوم."
    }
   },
   {
    "id": "l7",
    "start": 28.94,
    "end": 34.26,
    "who": "Salma",
    "text": "Thank you. Your appointment is on Tuesday at four.",
    "ar": "شكراً. ميعادك يوم التلات الساعة أربعة.",
    "tip": {
     "en": "Stress TUESDAY and FOUR.",
     "ar": "شدّد على TUESDAY و FOUR."
    }
   },
   {
    "id": "l8",
    "start": 34.51,
    "end": 38.11,
    "who": "Tarek",
    "text": "Tuesday at four. Thank you very much!",
    "ar": "التلات الساعة أربعة. شكراً جزيلاً!",
    "tip": {
     "en": "Repeat the day and the time, then fall on thank you.",
     "ar": "أعد اليوم والوقت، ثم أنزل على thank you."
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
    "At the clinic desk",
    "At the gym",
    "At the library desk",
    "At school"
   ],
   "a": 0,
   "why": {
    "en": "The situation: a clinic, and a man booking an appointment.",
    "ar": "الموقف: عيادة، وراجل يحجز ميعاد."
   }
  },
  {
   "id": "q2",
   "item": "name",
   "q": {
    "en": "What is the man's name?",
    "ar": "ما اسم الرجل؟"
   },
   "o": [
    "Tarek Fouad",
    "Victor Lopez",
    "Tarek Fahmy",
    "Fouad Tarek"
   ],
   "a": 0,
   "why": {
    "en": "He says \"My name is Tarek Fouad.\"",
    "ar": "يقول \"My name is Tarek Fouad.\""
   }
  },
  {
   "id": "q3",
   "item": "phone",
   "q": {
    "en": "What is his phone number?",
    "ar": "ما رقم تليفونه؟"
   },
   "o": [
    "0100-555-2231",
    "0100-555-2312",
    "646-555-3048",
    "0100-555-3221"
   ],
   "a": 0,
   "why": {
    "en": "He says \"It's 0100-555-2231.\"",
    "ar": "يقول \"It's 0100-555-2231.\""
   }
  },
  {
   "id": "q4",
   "item": "when",
   "q": {
    "en": "When is the appointment?",
    "ar": "متى الميعاد؟"
   },
   "o": [
    "Tuesday at four",
    "Tuesday at five",
    "Thursday at four",
    "Monday at four"
   ],
   "a": 0,
   "why": {
    "en": "Salma says \"Your appointment is on Tuesday at four.\"",
    "ar": "سلمى تقول \"Your appointment is on Tuesday at four.\""
   }
  },
  {
   "id": "q5",
   "item": "email",
   "q": {
    "en": "What is his email address?",
    "ar": "ما إيميله؟"
   },
   "o": [
    "tarek.fouad@mail.com",
    "tarekfouad@mail.com",
    "tarek.fouad@cup.org",
    "fouad.tarek@mail.com"
   ],
   "a": 0,
   "why": {
    "en": "He says \"It's tarek.fouad@mail.com.\"",
    "ar": "يقول \"It's tarek.fouad@mail.com.\""
   }
  }
 ]
};

/* ---------- 4. READING: a third situation ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'The number on the card', ar: 'الرقم على الكارت' },
 text: [
 'Hana is at the library. She wants a library card.',
 'The man says, What is your name? Hana says, My name is Hana Kamal.',
 'He says, What is your phone number? Hana says, It is 0111-222-3344.',
 'He says, And your email address? Hana says, It is hana.kamal@mail.com.',
 'The man writes the number on the card. Then he says, I am sorry. This number has ten digits. I need eleven.',
 'Hana looks at her phone and says, Oh! It is 0111-222-3344 and 5 at the end.',
 'The man writes it again and gives her the card. Hana says, Thank you. See you tomorrow.'
 ],
 textAr: [
 'هنا في المكتبة. عايزة كارت عضوية.',
 'الراجل يقول: اسمك إيه؟ هنا تقول: اسمي هنا كمال.',
 'يقول: رقم تليفونك إيه؟ هنا تقول: هو 0111-222-3344.',
 'يقول: وإيميلك؟ هنا تقول: هو hana.kamal@mail.com.',
 'الراجل يكتب الرقم على الكارت. ثم يقول: آسف. الرقم ده عشرة أرقام. أنا محتاج حداشر.',
 'هنا تبص في تليفونها وتقول: آه! هو 0111-222-3344 وخمسة في الآخر.',
 'الراجل يكتبه تاني ويديها الكارت. هنا تقول: شكراً. أشوفك بكرة.'
 ],
 qs: [
 { id: 'r1', q: 'Where is Hana?', qAr: 'أين هنا؟', o: ['At the library', 'At the clinic', 'At the gym', 'At school'], a: 0,
 why: { en: 'The text says "Hana is at the library."', ar: 'النص يقول إن هنا في المكتبة.' } },
 { id: 'r2', q: 'What does Hana want?', qAr: 'ماذا تريد هنا؟', o: ['A library card', 'A day pass', 'A book', 'A new phone'], a: 0,
 why: { en: 'The text says "She wants a library card."', ar: 'النص يقول إنها عايزة كارت عضوية.' } },
 { id: 'r3', q: 'What is wrong with the number the first time?', qAr: 'ما المشكلة في الرقم أول مرة؟', o: ['It has ten digits, not eleven', 'It is the wrong number', 'It is too long', 'It has no zero'], a: 0,
 why: { en: 'The man says "This number has ten digits. I need eleven."', ar: 'الراجل يقول إن الرقم عشرة أرقام وهو محتاج حداشر.' } },
 { id: 'r4', q: 'What is the last digit of the number?', qAr: 'ما آخر رقم في الرقم؟', o: ['5', '4', '1', '0'], a: 0,
 why: { en: 'Hana says "and 5 at the end."', ar: 'هنا تقول إن في الآخر خمسة.' } },
 { id: 'r5', q: 'What does Hana say at the end?', qAr: 'ماذا تقول هنا في النهاية؟', o: ['See you tomorrow', 'Good night', 'Nice to meet you', 'I am late'], a: 0,
 why: { en: 'The text says "See you tomorrow."', ar: 'النص يقول "See you tomorrow."' } }
 ],
 personal: { minWords: 10, en: 'Write two sentences with your phone number and your email address.', ar: 'اكتب جملتين برقم تليفونك وإيميلك.' },
 personalHint: { en: 'Your teacher will read this.', ar: 'معلمك سيقرأ هذا.' }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 5, minWords: 25, needPhrases: 2,
 prompt: { en: 'Write five sentences about yourself: your name, your phone number, your breakfast, and how you go to school.', ar: 'اكتب خمس جمل عن نفسك: اسمك، ورقم تليفونك، وفطارك، وإزاي بتروح المدرسة.' },
 help: [
 { en: 'Start with your name, then your phone number.', ar: 'ابدأ باسمك، ثم رقم تليفونك.' },
 { en: 'Say what you have for breakfast and for lunch.', ar: 'قُل بتفطر إيه وبتتغدّى إيه.' },
 { en: 'Finish with how you go to school.', ar: 'اختم بإزاي بتروح المدرسة.' }
 ],
 starters: ['My name is …', 'My phone number is …', 'I have … for breakfast…', 'I have … for lunch…', 'I go to school by …'],
 phrases: ['my name is', 'my phone number is', 'for breakfast', 'for lunch', 'i go to school', 'by bus'],
 modelAr: [
 'اسمي عمر علي.',
 'رقم تليفوني 0100-123-4567.',
 'بفطر عيش وجبنة.',
 'بتغدّى رز وفراخ.',
 'بروح المدرسة بالأوتوبيس.'
 ],
 model: [
 'My name is Omar Ali.',
 'My phone number is 0100-123-4567.',
 'I have bread and cheese for breakfast.',
 'I have rice and chicken for lunch.',
 'I go to school by bus.'
 ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 15, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'Say your full name and your phone number.', qAr: 'قُل اسمك الكامل ورقم تليفونك.', use: ['My name is …', 'My phone number is …'], model: 'My name is Omar Ali. My phone number is 0100-123-4567.', modelAr: 'اسمي عمر علي. رقم تليفوني 0100-123-4567.' },
 { id: 's2', q: 'Say your email address slowly, part by part.', qAr: 'قُل إيميلك ببطء، جزء جزء.', use: ['My email address is …'], model: 'My email address is omar.ali at mail dot com.', modelAr: 'إيميلي هو omar.ali آت ميل دوت كوم.' },
 { id: 's3', q: 'What do you have for breakfast and for lunch?', qAr: 'بتفطر إيه وبتتغدّى إيه؟', use: ['I have … for breakfast.', 'I have … for lunch.'], model: 'I have bread and cheese for breakfast. I have rice and chicken for lunch.', modelAr: 'بفطر عيش وجبنة. بتغدّى رز وفراخ.' },
 { id: 's4', q: 'How do you go to school or to work?', qAr: 'بتروح المدرسة أو الشغل إزاي؟', use: ['I go to school by …'], model: 'I go to school by bus. My father goes to work by car.', modelAr: 'بروح المدرسة بالأوتوبيس. وأبويا بيروح الشغل بالعربية.' },
 { id: 's5', q: 'You are at a gym. Ask the receptionist two questions.', qAr: 'أنت في جيم. اسأل الموظفة سؤالين.', use: ['How much is a day pass?', 'Are you open today?'], model: 'Hello. How much is a day pass, please? Are you open on Friday?', modelAr: 'أهلاً. تذكرة اليوم بكام من فضلك؟ وانتم فاتحين يوم الجمعة؟' }
 ],
 tips: [
 { en: 'Say the English first, slowly. Arabic is only for thinking.', ar: 'قل الإنجليزية أولاً وببطء. العربية للتفكير فقط.', modelAr: 'ابدأ بالاسم، ثم الرقم، ثم الجملة التي تحتاجها.' },
 { en: 'In a number, leave a small stop after every group of digits.', ar: 'في الرقم، سيب وقفة صغيرة بعد كل مجموعة أرقام.' },
 { en: 'If you stop, start again with your name. Keep going.', ar: 'إذا توقفت، ابدأ من اسمك مرة أخرى. واصل.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'eb1s4-talk.mp3',
 lines: [
 { id: 'l01', slow: 'eb1s4-l01-slow.mp3', start: 0, end: 1.28, who: 'Salma', text: 'Good afternoon.', ar: 'مساء الخير.',
 tip: { en: 'Flat and warm; the stress is on NOON.', ar: 'بلا نبر وبدفء، والنبر على NOON.' } },
 { id: 'l02', slow: 'eb1s4-l02-slow.mp3', start: 1.75, end: 3.48, who: 'Salma', text: 'Can I have your name, please?', ar: 'اسمك إيه من فضلك؟',
 tip: { en: 'The voice rises at the end.', ar: 'الصوت يرتفع في النهاية.' } },
 { id: 'l03', slow: 'eb1s4-l03-slow.mp3', start: 4.7, end: 7, who: 'Tarek', text: 'My name is Tarek Fouad.', ar: 'اسمي طارق فؤاد.',
 tip: { en: 'One block, no pause between the two names.', ar: 'كتلة واحدة، بلا توقف بين الاسمين.' } },
 { id: 'l04', slow: 'eb1s4-l04-slow.mp3', start: 10.15, end: 12.02, who: 'Salma', text: 'What\'s your phone number?', ar: 'رقم تليفونك إيه؟',
 tip: { en: 'Rise on number.', ar: 'ارفع صوتك على number.' } },
 { id: 'l05', slow: 'eb1s4-l05-slow.mp3', start: 12.27, end: 19.75, who: 'Tarek', text: 'It\'s 0100-555-2231.', ar: 'هو 0100-555-2231.',
 tip: { en: 'Digits in small groups.', ar: 'الأرقام في مجموعات صغيرة.' } },
 { id: 'l06', slow: 'eb1s4-l06-slow.mp3', start: 20, end: 22.72, who: 'Salma', text: 'And your email address?', ar: 'وإيميلك؟',
 tip: { en: 'Short, rising at the end.', ar: 'قصير ويرتفع في النهاية.' } },
 { id: 'l07', slow: 'eb1s4-l07-slow.mp3', start: 22.97, end: 28.69, who: 'Tarek', text: 'It\'s tarek.fouad@mail.com.', ar: 'هو tarek.fouad@mail.com.',
 tip: { en: 'Slowly, with a stop at dot and at.', ar: 'ببطء، مع وقفة عند dot و at.' } },
 { id: 'l08', slow: 'eb1s4-l08-slow.mp3', start: 30.5, end: 34.26, who: 'Salma', text: 'Your appointment is on Tuesday at four.', ar: 'ميعادك يوم التلات الساعة أربعة.',
 tip: { en: 'Stress TUESDAY and FOUR.', ar: 'شدّد على TUESDAY و FOUR.' } }
 ],
 src: { en: 'The same new conversation you heard in Listening: Salma and Tarek at the clinic desk.', ar: 'نفس المحادثة الجديدة التي سمعتها في الاستماع: سلمى وطارق عند مكتب العيادة.' }
};

/* ---------- 8. PREPARATION FOR SESSION 5 ---------- */
window.PREP = {
 "next": 5,
 "title": {
  "en": "Words to memorise before the next session",
  "ar": "كلمات تحفظها قبل الجلسة الجاية"
 },
 "lead": {
  "en": "Six words from the pre-session page, and the seven sentences that use them. Say each one out loud three times.",
  "ar": "ست كلمات من جزء التحضير، والسبع جمل اللي تستخدمها. قُل كل واحدة بصوت عالٍ تلات مرات."
 },
 "vocab": [
  {
   "en": "What's your phone number?",
   "ar": "رقم تليفونك إيه؟",
   "pct": 100,
   "ex": "",
   "src": "next"
  },
  {
   "en": "What's your email address?",
   "ar": "إيميلك إيه؟",
   "pct": 90,
   "ex": "",
   "src": "next"
  },
  {
   "en": "What's your teacher's name?",
   "ar": "اسم مدرّسك إيه؟",
   "pct": 80,
   "ex": "",
   "src": "next"
  },
  {
   "en": "What's your middle initial?",
   "ar": "أول حرف من اسمك الأوسط إيه؟",
   "pct": 70,
   "ex": "",
   "src": "next"
  },
  {
   "en": "Are you a member of the club?",
   "ar": "أنت عضو في النادي؟",
   "pct": 60,
   "ex": "",
   "src": "next"
  },
  {
   "en": "Are you an English student?",
   "ar": "أنت طالب إنجليزي؟",
   "pct": 50,
   "ex": "",
   "src": "next"
  }
 ],
 "video": {
  "title": {
   "en": "Before the next session",
   "ar": "قبل الجلسة القادمة"
  },
  "file": "eb1s4-prep-v2.mp4",
  "minutes": 1,
  "covers": [
   {
    "en": "The words of the next session",
    "ar": "كلمات الجلسة القادمة"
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
 },
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Sam",
    "Hoda",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Sam speaks first.",
    "ar": "Sam هو أول من يتكلم."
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
    "en": "Two people speak: Sam and Hoda.",
    "ar": "شخصان يتكلمان: Sam وHoda."
   }
  }
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "pass": 0.7,
 "quiz": [
  {
   "id": "q1",
   "q": "Which word means \"رقم تليفونك إيه؟\"?",
   "o": [
    "What's your email address?",
    "What's your middle initial?",
    "What's your teacher's name?",
    "What's your phone number?"
   ],
   "a": 3,
   "why": {
    "en": "What's your phone number? means رقم تليفونك إيه؟.",
    "ar": "What's your phone number? معناها رقم تليفونك إيه؟."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"إيميلك إيه؟\"?",
   "o": [
    "What's your teacher's name?",
    "What's your email address?",
    "What's your phone number?",
    "What's your middle initial?"
   ],
   "a": 1,
   "why": {
    "en": "What's your email address? means إيميلك إيه؟.",
    "ar": "What's your email address? معناها إيميلك إيه؟."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"اسم مدرّسك إيه؟\"?",
   "o": [
    "What's your middle initial?",
    "What's your teacher's name?",
    "What's your phone number?",
    "What's your email address?"
   ],
   "a": 1,
   "why": {
    "en": "What's your teacher's name? means اسم مدرّسك إيه؟.",
    "ar": "What's your teacher's name? معناها اسم مدرّسك إيه؟."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"أول حرف من اسمك الأوسط إيه؟\"?",
   "o": [
    "What's your teacher's name?",
    "What's your email address?",
    "What's your middle initial?",
    "What's your phone number?"
   ],
   "a": 2,
   "why": {
    "en": "What's your middle initial? means أول حرف من اسمك الأوسط إيه؟.",
    "ar": "What's your middle initial? معناها أول حرف من اسمك الأوسط إيه؟."
   }
  }
 ],
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "marks": [
  "What's your phone number?",
  "What's your email address?",
  "What's your teacher's name?",
  "What's your middle initial?",
  "Are you a member of the club?",
  "Are you an English student?"
 ],
 "dialogue": [
  {
   "who": "Sam",
   "text": "Are you a member of the club?",
   "ar": "إنت عضو في النادي؟",
   "audio": "prep-eb1s4-s01.mp3"
  },
  {
   "who": "Hoda",
   "text": "Yes, I am. My middle initial is M.",
   "ar": "أيوه. الحرف الأول من اسمي الأوسط M.",
   "audio": "prep-eb1s4-s02.mp3"
  },
  {
   "who": "Sam",
   "text": "What's your teacher's name?",
   "ar": "اسم مدرسك إيه؟",
   "audio": "prep-eb1s4-s03.mp3"
  },
  {
   "who": "Hoda",
   "text": "Mr Kamal. I am an English student here.",
   "ar": "أستاذ كمال. أنا طالبة إنجليزي هنا.",
   "audio": "prep-eb1s4-s04.mp3"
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
   "en": "2 people speak: Sam and Hoda.",
   "ar": "2 أشخاص بيتكلموا: Sam و Hoda."
  }
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true
};

/* ---------- 9. THE STORY, PART FOUR ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 {
 id: 'p4', session: 4, file: 'story-p4.mp4', poster: 'story-p4.webp',
 line: { en: 'The uncle\'s house', ar: 'بيت العم' },
 qs: [
 { id: 'p4q1', q: 'What does Mansour\'s uncle look like?', o: ['Very old, thin and sad', 'Young and strong', 'Tall and happy', 'Rich and clean'], a: 0,
 why: { en: 'The story says "Mansour\'s uncle is very old" and "He looks thin and sad."', ar: 'القصة تقول إن عمه عجوز جداً وإنه يبدو نحيفاً وحزيناً.' } },
 { id: 'p4q2', q: 'What does the uncle say he cannot do these days?', o: ['Remember anything', 'Walk', 'See', 'Speak'], a: 0,
 why: { en: 'He says "I can\'t remember anything these days."', ar: 'يقول "I can\'t remember anything these days."' } },
 { id: 'p4q3', q: 'What does Mansour make for his uncle?', o: ['Some tea', 'Some bread', 'Some rice', 'Some coffee'], a: 0,
 why: { en: 'The story says "Mansour makes some tea, and his uncle smiles."', ar: 'القصة تقول إن منصور يعمل شاي وعمه يبتسم.' } },
 { id: 'p4q4', q: 'What does Mansour ask his uncle for?', o: ['Some work', 'Five hundred coins', 'A house', 'Some hay'], a: 0,
 why: { en: 'He says "Can you give me some work?"', ar: 'يقول "Can you give me some work؟"' } },
 { id: 'p4q5', q: 'What does the uncle not know?', o: ['Where his money is', 'Who Mansour is', 'What day it is', 'Where the donkey is'], a: 0,
 why: { en: 'The uncle says "I don\'t know where my money is. I can\'t remember."', ar: 'العم يقول إنه لا يعرف أين فلوسه وإنه لا يتذكر.' } }
 ]
 }
 ]
};

/* Spaced retrieval: old language, new situations, three distances. */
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
     "q": "At the repair counter: \"___ your surname, please?\"  \"It is Shawky.\"",
     "o": [
      "What is",
      "What are",
      "Who is",
      "Where is"
     ],
     "a": 0,
     "why": {
      "en": "A surname is one thing, so the question is \"What is your surname?\".",
      "ar": "اسم العائلة حاجة واحدة، فالسؤال \"What is your surname?\"."
     }
    },
    {
     "id": "d1b",
     "type": "choose",
     "q": "Mariam writes her mobile number on the ticket. \"My mobile number ___ 0122 447 9031.\"",
     "o": [
      "are",
      "is",
      "am",
      "be"
     ],
     "a": 1,
     "why": {
      "en": "One number takes \"is\".",
      "ar": "رقم واحد بياخد \"is\"."
     }
    },
    {
     "id": "d1c",
     "type": "correct",
     "q": "Which question is written correctly at the counter?",
     "o": [
      "What your email address?",
      "What is your email address?",
      "What are your email address?",
      "Who your email address?"
     ],
     "a": 1,
     "why": {
      "en": "The question needs \"is\" before \"your email address\".",
      "ar": "السؤال محتاج \"is\" قبل \"your email address\"."
     }
    },
    {
     "id": "d1d",
     "type": "gap",
     "q": "\"Are you a customer here?\"  \"Yes, I ___.\"",
     "o": [
      "am",
      "is",
      "are",
      "be"
     ],
     "a": 0,
     "why": {
      "en": "The answer to \"Are you...?\" is \"Yes, I am.\"",
      "ar": "الرد على \"Are you...?\" هو \"Yes, I am.\""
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
     "q": "On the balcony: \"___ is your sister today?\"  \"She is much better, thank you.\"",
     "o": [
      "How",
      "What",
      "Who",
      "Where"
     ],
     "a": 0,
     "why": {
      "en": "\"How is she?\" asks about someone's state, and the answer describes it.",
      "ar": "\"How is she?\" بتسأل عن الحال، والرد بيوصفه."
     }
    },
    {
     "id": "d3b",
     "type": "choose",
     "q": "Aya meets the new neighbour. \"Hello. ___ name is Aya.\"",
     "o": [
      "My",
      "I",
      "Me",
      "Mine"
     ],
     "a": 0,
     "why": {
      "en": "Before a name you need \"My\", not \"I\".",
      "ar": "قبل الاسم بتحتاج \"My\" مش \"I\"."
     }
    },
    {
     "id": "d3c",
     "type": "correct",
     "q": "Which line closes the short chat on the balcony?",
     "o": [
      "How are you today?",
      "Catch you later.",
      "What is your number?",
      "This is my sister."
     ],
     "a": 1,
     "why": {
      "en": "\"Catch you later\" is how you take your leave.",
      "ar": "\"Catch you later\" طريقة تمشي بيها."
     }
    },
    {
     "id": "d3d",
     "type": "gap",
     "q": "Fady counts the chairs on the balcony: six and three are ___.",
     "o": [
      "eight",
      "nine",
      "ten",
      "seven"
     ],
     "a": 1,
     "why": {
      "en": "Six and three make nine.",
      "ar": "ستة وتلاتة يساووا تسعة."
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "the start of this level",
    "ar": "أول المستوى"
   },
   "items": [
    {
     "id": "d6a",
     "type": "match",
     "q": "At the bus station, which word belongs with \"goodbye\"?",
     "o": [
      "Hello",
      "See you",
      "Thank you",
      "Please"
     ],
     "a": 1,
     "why": {
      "en": "\"See you\" belongs to the same family as \"goodbye\".",
      "ar": "\"See you\" من نفس عيلة \"goodbye\"."
     }
    },
    {
     "id": "d6b",
     "type": "gap",
     "q": "The driver hands over the ticket. \"Here you are.\"  \"___ you.\"",
     "o": [
      "Thank",
      "Please",
      "Sorry",
      "Hello"
     ],
     "a": 0,
     "why": {
      "en": "\"Thank you\" is the answer when someone hands you something.",
      "ar": "\"Thank you\" هي الرد لما حد يناوله حاجة."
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
   "Bassem works at a bicycle shop near the river. A girl comes in with a flat tyre and gives her first name, Aya, and her mobile number. He writes both on a small card and puts it on the handlebar.",
   "While he works, her brother waits outside and counts the bicycles in the window: eight blue ones and two red ones. When the tyre is fixed, Bassem says \"Here you are\", and Aya answers \"Thank you. See you on Saturday.\""
  ],
  "qs": [
   {
    "q": "What does Bassem write on the card?",
    "o": [
     "Her address and her age",
     "Her first name and her mobile number",
     "Her teacher's name",
     "The price of a new bicycle"
    ],
    "a": 1,
    "why": {
     "en": "The passage says he writes her first name and her mobile number.",
     "ar": "النص بيقول إنه بيكتب اسمها الأول ورقم موبايلها."
    }
   },
   {
    "q": "How many bicycles are in the window?",
    "o": [
     "Two",
     "Eight",
     "Ten",
     "Six"
    ],
    "a": 2,
    "why": {
     "en": "Eight blue ones and two red ones make ten.",
     "ar": "تمانية زرقا واتنين حمرا يساووا عشرة."
    }
   },
   {
    "q": "When will Aya come back?",
    "o": [
     "On Saturday",
     "Tomorrow morning",
     "Next month",
     "She will not come back"
    ],
    "a": 0,
    "why": {
     "en": "She says \"See you on Saturday.\"",
     "ar": "هي بتقول \"See you on Saturday.\""
    }
   }
  ]
 },
 "sourceLine": {
  "en": "the last session and earlier sessions of this level",
  "ar": "الجلسة اللي فاتت وجلسات أقدم من نفس المستوى"
 }
};
