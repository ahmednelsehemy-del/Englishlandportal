/* Level 5 Session 4 - Around town, and finding your way.
   The deck is "Session3 (1).pptx" in the Level 5 folder, 15 slides, title slide
   says Session 4. Two halves: the homework check from Session 3 (years, was,
   were, did, and the words that join a past story), then Unit 6 Around town -
   the map, what you can do at each place, is there / are there with one, some
   and any, and directions.
   The deck's listening is the book's tracks 2.23 and 2.25, which we do not
   have, so the listening here is the session's own: the same class as Sessions
   1 to 3, in the street (92.10 s), with six slow shadow clips and the
   preparation video for Session 5 (six cards). The script they came from is
   audio-scripts/l5s4.txt.
   The preparation dialogue for Session 5 is written and waiting for its
   recording, so dialoguePending is true until it lands. The listening, the slow
   clips and the video are not recorded yet either, so this session is in
   levels.js as a deck, not built, and no student can open it.
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'l5s4';
window.SESSION_N = 4;

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];

window.STUDY = [
 {
  "id": "s01",
  "type": "class",
  "src": "deck slide 1",
  "title": {
   "en": "Session 4: checking information",
   "ar": "الجلسة ٤: التأكد من المعلومة"
  },
  "lead": {
   "en": "This session is about what you say when you did not hear someone properly: I'm sorry? Did you say...? And an echo question: any what? until when? cost how much? Then a listening about directions and a reading about Istanbul. The deck's title slide says Session 5, but this is Session 4 of the level.",
   "ar": "الجلسة دي عن اللي بتقوله لما ماتسمعش حد كويس: I'm sorry? Did you say...? وسؤال الصدى: any what? و until when? و cost how much? وبعدين سماع عن الاتجاهات وقراية عن إسطنبول. سلايد العنوان مكتوب عليه Session 5، لكن دي الجلسة ٤ في المستوى."
  }
 },
 {
  "id": "s02",
  "type": "class",
  "src": "deck slide 2 - outcomes",
  "title": {
   "en": "What we can do after today",
   "ar": "هنعمل إيه بعد النهاردة"
  },
  "lead": {
   "en": "By the end you can: check information you are not sure about, ask echo questions, follow a listening about giving directions, and read about Istanbul.",
   "ar": "في الآخر هتقدر: تتأكد من معلومة مش متأكد منها، وتسأل أسئلة الصدى، وتتابع سماع عن الاتجاهات، وتقرا عن إسطنبول."
  }
 },
 {
  "id": "s03",
  "type": "class",
  "src": "deck slide 3 - discuss",
  "title": {
   "en": "In pairs: discuss the questions",
   "ar": "في مجموعات: ناقشوا الأسئلة"
  },
  "lead": {
   "en": "Look at the questions on the page and discuss them in pairs. Answer in full sentences and use because.",
   "ar": "بص على الأسئلة في الصفحة وناقشها في مجموعات اتنين. جاوب بجمل كاملة واستخدم because."
  },
  "pics": [
   {
    "file": "deck/l5s4/s03-1.webp"
   }
  ]
 },
 {
  "id": "s04",
  "type": "class",
  "src": "deck slide 4 - listening",
  "title": {
   "en": "Listening: where are they?",
   "ar": "سماع: هما فين؟"
  },
  "lead": {
   "en": "Play the conversation once and answer: what is the conversation about, and where are the people. The new word: a concierge, the person at a hotel desk who helps guests.",
   "ar": "شغّل المحادثة مرة وجاوب: المحادثة عن إيه، والناس فين. الكلمة الجديدة: concierge، الشخص اللي على استقبال الفندق وبيساعد الضيوف."
  },
  "audio": "l5s4-track1.mp3"
 },
 {
  "id": "s05",
  "type": "game",
  "src": "deck slide 5 - five answers",
  "title": {
   "en": "Maria and the concierge",
   "ar": "ماريا وموظف الاستقبال"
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
    "q": "What does Maria want?",
    "a": "A nice place to eat around there, but not fast food.",
    "why": {
     "en": "She asks: are there any nice places to eat around here? Yes, but not fast food.",
     "ar": "بتسأل: are there any nice places to eat around here? Yes, but not fast food."
    }
   },
   {
    "q": "What does the concierge recommend?",
    "a": "A Mexican restaurant within walking distance, or a Vietnamese place on Park Avenue.",
    "why": {
     "en": "He says: there's a Mexican restaurant within walking distance... or there's a Vietnamese place on Park Avenue.",
     "ar": "بيقول: there's a Mexican restaurant within walking distance... or there's a Vietnamese place on Park Avenue."
    }
   },
   {
    "q": "How far is the place?",
    "a": "The Mexican restaurant is within walking distance, right down the street.",
    "why": {
     "en": "He says: it's right down the street.",
     "ar": "بيقول: it's right down the street."
    }
   },
   {
    "q": "Where is it located?",
    "a": "The Mexican restaurant is right down the street; the Vietnamese place is on Park Avenue.",
    "why": {
     "en": "He gives both: right down the street, and on Park Avenue.",
     "ar": "بيدّي الاتنين: right down the street و on Park Avenue."
    }
   },
   {
    "q": "How long does she have to wait?",
    "a": "About fifteen minutes at the Vietnamese place.",
    "why": {
     "en": "He says: there's usually about a 15-minute wait, and confirms fifteen, not fifty.",
     "ar": "بيقول: there's usually about a 15-minute wait، وأكد fifteen مش fifty."
    }
   }
  ],
  "audio": "l5s4-track1.mp3"
 },
 {
  "id": "s06",
  "type": "class",
  "src": "deck slide 6 - listen and complete",
  "title": {
   "en": "Listen and complete the conversation",
   "ar": "اتسمع وكمّل المحادثة"
  },
  "lead": {
   "en": "Play the conversation and complete it in the book, then check with the printed conversation on this card. The four things Maria has to check: places to eat, within walking distance, a Vietnamese place where, and fifteen or fifty.",
   "ar": "شغّل المحادثة وكمّلها في الكتاب، وبعدين راجع على المحادثة المطبوعة في الكارت ده. الأربع حاجات اللي ماريا بتتأكد منها: أماكن الأكل، و within walking distance، ومكان الفيتنامي فين، وخمستاشر ولا خمسين."
  },
  "pics": [
   {
    "file": "deck/l5s4/s06-1.webp"
   }
  ],
  "audio": "l5s4-track1.mp3"
 },
 {
  "id": "s07",
  "type": "game",
  "src": "deck slide 7 - notice",
  "title": {
   "en": "Notice what Maria says",
   "ar": "خد بالك ماريا بتقول إيه"
  },
  "lead": {
   "en": "Look at the conversation again. Maria checks information four times. Find her four checking lines and say which word she is checking each time.",
   "ar": "بص على المحادثة تاني. ماريا بتتأكد من المعلومة أربع مرات. لاقي الأربع سطور بتاعة التأكد وقول بتتأكد من أنهي كلمة كل مرة."
  },
  "rules": {
   "en": "One answer for each line.",
   "ar": "إجابة واحدة لكل سطر."
  },
  "qs": [
   {
    "q": "First check: Did you say places to eat?",
    "a": "She checks places to eat.",
    "why": {
     "en": "The concierge says: excuse me? Did you say places to eat?",
     "ar": "موظف الاستقبال بيقول: excuse me? Did you say places to eat?"
    }
   },
   {
    "q": "Second check: Within walking distance?",
    "a": "She repeats the phrase she is not sure about.",
    "why": {
     "en": "Maria says: within walking distance?",
     "ar": "ماريا بتقول: within walking distance?"
    }
   },
   {
    "q": "Third check: There's a Vietnamese place where?",
    "a": "She checks the place, Park Avenue.",
    "why": {
     "en": "Maria says: I'm sorry? There's a Vietnamese place where?",
     "ar": "ماريا بتقول: I'm sorry? There's a Vietnamese place where?"
    }
   },
   {
    "q": "Fourth check: Did you say fifteen or fifty?",
    "a": "She checks the number of minutes.",
    "why": {
     "en": "Maria says: did you say fifteen or fifty?",
     "ar": "ماريا بتقول: did you say fifteen or fifty?"
    }
   }
  ],
  "pics": [
   {
    "file": "deck/l5s4/s07-1.webp"
   }
  ]
 },
 {
  "id": "s08",
  "type": "class",
  "src": "deck slide 8 - practise",
  "title": {
   "en": "Practise the conversation",
   "ar": "اتمرن على المحادثة"
  },
  "lead": {
   "en": "Read the conversation in pairs, one concierge and one Maria, then swap. Then cover the page and act it from memory, keeping the four checking lines.",
   "ar": "اقرا المحادثة في مجموعات اتنين، واحد موظف الاستقبال وواحد ماريا، وبعدين اتبادلوا. وبعدين غطي الصفحة واعملوها من الذاكرة، وحافظوا على الأربع سطور بتاعة التأكد."
  },
  "pics": [
   {
    "file": "deck/l5s4/s08-1.webp"
   }
  ],
  "audio": "l5s4-track1.mp3"
 },
 {
  "id": "s09",
  "type": "game",
  "src": "deck slide 9 - complete the conversations",
  "title": {
   "en": "Did you say...?",
   "ar": "Did you say...?"
  },
  "lead": {
   "en": "Complete each conversation with the missing words. The second speaker is checking what they heard.",
   "ar": "كمّل كل محادثة بالكلمات الناقصة. المتحدث التاني بيتأكد من اللي سمعه."
  },
  "rules": {
   "en": "Type the missing words.",
   "ar": "اكتب الكلمات الناقصة."
  },
  "qs": [
   {
    "q": "1 A: Could you give me directions to the bus station?  B: I'm sorry? Did you say the ___?",
    "a": "bus station",
    "why": {
     "en": "B repeats the place: the bus station.",
     "ar": "B بيعيد المكان: the bus station."
    }
   },
   {
    "q": "2 A: Is there an Indonesian restaurant near here?  B: Did you say Indian or ___?",
    "a": "Indonesian",
    "why": {
     "en": "B checks which of the two it is: Indonesian.",
     "ar": "B بيتأكد أنهي واحدة فيهم: Indonesian."
    }
   },
   {
    "q": "3 A: Do you have a number for a cab company?  B: Excuse me? Did you say a ___?",
    "a": "cab company",
    "why": {
     "en": "B repeats cab company.",
     "ar": "B بيعيد cab company."
    }
   },
   {
    "q": "4 A: How do you get to the airport from here?  B: Sorry, what did you say? The ___?",
    "a": "airport",
    "why": {
     "en": "B checks the place: the airport.",
     "ar": "B بيتأكد من المكان: the airport."
    }
   },
   {
    "q": "5 A: Are there any good movies on this week?  B: Any ___, did you say?",
    "a": "good movies",
    "why": {
     "en": "B repeats good movies.",
     "ar": "B بيعيد good movies."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/l5s4/s09-1.webp"
   }
  ]
 },
 {
  "id": "s10",
  "type": "class",
  "src": "deck slide 10 - the rule",
  "title": {
   "en": "The echo question",
   "ar": "سؤال الصدى"
  },
  "lead": {
   "en": "The slide gives the rule: in an echo question you just repeat the speaker's phrase and put the suitable question word at the end, asking about the word you could not hear. So: There's a Vietnamese place on Park Avenue becomes a Vietnamese place where? and It costs $12 becomes it costs how much?",
   "ar": "السلايد بيدي القاعدة: في سؤال الصدى بتعيد عبارة المتحدث وتحط أداة الاستفهام المناسبة في الآخر، عشان تسأل عن الكلمة اللي ماسمعتهاش. فـ There's a Vietnamese place on Park Avenue تبقى a Vietnamese place where? و It costs $12 تبقى it costs how much?"
  }
 },
 {
  "id": "s11",
  "type": "game",
  "src": "deck slide 11 - echo questions",
  "title": {
   "en": "Complete with the echo question",
   "ar": "كمّل بسؤال الصدى"
  },
  "lead": {
   "en": "Use the words in the box: how far, how much, what, what kind of, when, where. Each is used once.",
   "ar": "استخدم كلمات الصندوق: how far و how much و what و what kind of و when و where. كل واحدة مرة."
  },
  "rules": {
   "en": "Type the question word.",
   "ar": "اكتب أداة الاستفهام."
  },
  "qs": [
   {
    "q": "1 So, are there any theme parks here?  B: I'm sorry, any ___?",
    "a": "what",
    "why": {
     "en": "The given answer on the page: any what?",
     "ar": "الإجابة المكتوبة في الصفحة: any what?"
    }
   },
   {
    "q": "2 It's opposite the park.  A: Excuse me? It's ___?",
    "a": "where",
    "why": {
     "en": "The unknown information is the place, so where.",
     "ar": "المعلومة الناقصة هي المكان، فـ where."
    }
   },
   {
    "q": "3 They cost $12.  B: They cost ___?",
    "a": "how much",
    "why": {
     "en": "The unknown information is the price, so how much.",
     "ar": "المعلومة الناقصة هي السعر، فـ how much."
    }
   },
   {
    "q": "4 They have concerts every night until 10:00.  B: I'm sorry, until ___?",
    "a": "when",
    "why": {
     "en": "The unknown information is the time, so when.",
     "ar": "المعلومة الناقصة هي الوقت، فـ when."
    }
   },
   {
    "q": "5 There's a science museum about 15 minutes away.  A: I'm sorry, it's ___?",
    "a": "how far",
    "why": {
     "en": "The unknown information is the distance, so how far.",
     "ar": "المعلومة الناقصة هي المسافة، فـ how far."
    }
   },
   {
    "q": "6 There are some good Thai restaurants here.  B: There are some good ___ restaurants?",
    "a": "what kind of",
    "why": {
     "en": "The unknown information is the type, so what kind of.",
     "ar": "المعلومة الناقصة هي النوع، فـ what kind of."
    }
   }
  ]
 },
 {
  "id": "s12",
  "type": "class",
  "src": "deck slide 12 - listening 2",
  "title": {
   "en": "Listening: the second conversation",
   "ar": "سماع: المحادثة التانية"
  },
  "lead": {
   "en": "Play the second listening and answer the questions on the page. Then say which of the two conversations needed more echo questions, and why.",
   "ar": "شغّل السماع التاني وجاوب الأسئلة اللي في الصفحة. وبعدين قول أنهي محادثة من الاتنين احتاجت أسئلة صدى أكتر، وليه."
  },
  "audio": "l5s4-track2.mp3"
 },
 {
  "id": "s12k",
  "type": "game",
  "src": "deck slide 12 - the six visitor-centre conversations",
  "title": {
   "en": "Six people at the visitor centre",
   "ar": "ستة في مركز الزوار"
  },
  "lead": {
   "en": "What each person asks for, in the order you hear them.",
   "ar": "كل واحد بيطلب إيه، بترتيب ما بتسمعهم."
  },
  "rules": {
   "en": "One answer for each number.",
   "ar": "إجابة واحدة لكل رقم."
  },
  "qs": [
   {
    "q": "1",
    "a": "Good restaurants in the neighbourhood. The clerk recommends a Thai restaurant just up the street.",
    "why": {
     "en": "The first visitor asks about good restaurants and is told about a Thai restaurant up the street.",
     "ar": "الزائر الأول بيسأل عن مطاعم كويسة وبيتقاله عن مطعم تايلندي فوق الشارع."
    }
   },
   {
    "q": "2",
    "a": "A nice outdoor cafe to sit outside. There is one next to the park, five or six blocks away.",
    "why": {
     "en": "The second visitor wants an outdoor cafe, and the clerk names one next to the park.",
     "ar": "الزائر التاني عايز كافيه بره، والموظف بيسمّي واحد جنب الحديقة."
    }
   },
   {
    "q": "3",
    "a": "What is going on this weekend, a list of events.",
    "why": {
     "en": "The third visitor asks if there is anything going on this weekend.",
     "ar": "الزائر التالت بيسأل لو فيه حاجة في الويك إند."
    }
   },
   {
    "q": "4",
    "a": "How to get to the art museum. Take the number 14 bus from across the street.",
    "why": {
     "en": "The fourth visitor asks the way to the art museum and is told the number 14 bus.",
     "ar": "الزائر الرابع بيسأل عن طريق متحف الفن وبيتقاله أتوبيس ١٤."
    }
   },
   {
    "q": "5",
    "a": "A good place to go running, a park. The waterfront near the pier has a jogging path.",
    "why": {
     "en": "The fifth visitor asks for a place to run and is told about the waterfront near the pier.",
     "ar": "الزائر الخامس بيسأل عن مكان للجري وبيتقاله عن الكورنيش جنب الرصيف."
    }
   },
   {
    "q": "6",
    "a": "Information about boat tours of the harbour. They leave every hour from Pier 9.",
    "why": {
     "en": "The sixth visitor asks about boat tours and is told they leave hourly from Pier 9.",
     "ar": "الزائر السادس بيسأل عن جولات المراكب وبيتقاله إنها بتطلع كل ساعة من رصيف ٩."
    }
   }
  ],
  "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "1. Staff: Good morning. Can I help you?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Visitor: Yeah. Thanks. Are there any good restaurants in this neighborhood?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Staff: Oh, yes. There are lots. There's a very good Thai restaurant just up the street."}], "size": 15, "hangs": false}, {"runs": [{"t": "2. Visitor: Hi. We're looking for a nice outdoor cafe. We just want to sit out somewhere nice. Is there anywhere around here like that?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Staff: Let's see. Well, there's a great little cafe next to the park. It's about five or six blocks away."}], "size": 15, "hangs": false}, {"runs": [{"t": "3. Staff: Can I help you?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Visitor: Yeah. Is there anything going on this weekend? I mean, do you have a list of events and things?"}], "size": 15, "hangs": false}, {"runs": [{"t": "4. Visitor: Excuse me. Can I just ask a quick question?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Staff: Sure."}], "size": 15, "hangs": false}, {"runs": [{"t": "Visitor: How do I get from here to the art museum?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Staff: Oh, it's easy. Just take the number 14 bus from the bus stop across the street."}], "size": 15, "hangs": false}, {"runs": [{"t": "5. Staff: How can I help you?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Visitor: Yes. Is there a good place to go running around here? I mean, is there a park?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Staff: Well, lots of people go running on the waterfront near the pier. There's a bike and jogging path there, and the views are amazing. You can also rent roller skates there too."}], "size": 15, "hangs": false}, {"runs": [{"t": "6. Staff: Next in line, please. Hello."}], "size": 15, "hangs": false}, {"runs": [{"t": "Visitor: Hi. Do you have any information about boat tours of the harbor?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Staff: Yes. They leave every hour from Pier 9."}], "size": 15, "hangs": false}]}],
  "audio": "l5s4-track2.mp3"
 },
 {
  "id": "s13",
  "type": "class",
  "src": "deck slide 13",
  "title": {
   "en": "Look and talk",
   "ar": "بص واتكلم"
  },
  "lead": {
   "en": "Look at the page and talk about it in pairs: what you see, and what the people in it need to check. Use at least two echo questions.",
   "ar": "بص على الصفحة واتكلم عنها في مجموعات اتنين: بتشوف إيه، والناس فيها محتاجة تتأكد من إيه. استخدم سؤالين صدى على الأقل."
  },
  "pics": [
   {
    "file": "deck/l5s4/s13-1.webp"
   }
  ]
 },
 {
  "id": "s14",
  "type": "class",
  "src": "deck slide 14 - practice time",
  "title": {
   "en": "Practice time",
   "ar": "وقت التمرين"
  },
  "lead": {
   "en": "Work through the practice exercise on the page with your partner, then swap roles and do it again from the top.",
   "ar": "اشتغل على تمرين الصفحة مع زميلك، وبعدين اتبادلوا الأدوار واعملوه تاني من الأول."
  },
  "pics": [
   {
    "file": "deck/l5s4/s14-1.webp"
   }
  ]
 },
 {
  "id": "s15",
  "type": "class",
  "src": "deck slide 15 - break",
  "title": {
   "en": "Ten-minute break",
   "ar": "بريك عشر دقايق"
  },
  "lead": {
   "en": "Ten minutes. After the break: the reading about Istanbul.",
   "ar": "عشر دقايق. بعد البريك: القراية عن إسطنبول."
  },
  "pics": [
   {
    "file": "deck/l5s4/s15-1.webp"
   }
  ]
 },
 {
  "id": "s16",
  "type": "class",
  "src": "deck slide 16 - reading",
  "title": {
   "en": "Reading: before you read",
   "ar": "قراية: قبل ما تقرا"
  },
  "lead": {
   "en": "Before you read, look at the page and answer: what do you already know about Istanbul, and what would you like to find out? Then read.",
   "ar": "قبل ما تقرا، بص على الصفحة وجاوب: بتعرف إيه عن إسطنبول، وعايز تعرف إيه؟ وبعدين اقرا."
  },
  "pics": [
   {
    "file": "deck/l5s4/s16-1.webp"
   }
  ]
 },
 {
  "id": "s17",
  "type": "class",
  "src": "deck slide 17 - Istanbul",
  "title": {
   "en": "Read about Istanbul",
   "ar": "اقرا عن إسطنبول"
  },
  "lead": {
   "en": "Read the text about Istanbul, then answer the question the slide asks: what did you like? Give three things from the text and say why each one interested you.",
   "ar": "اقرا النص عن إسطنبول، وبعدين جاوب السؤال اللي السلايد بيسأله: إيه اللي عجبك؟ ادّي تلات حاجات من النص وقول ليه كل واحدة شدتك."
  },
  "pics": [
   {
    "file": "deck/l5s4/s17-1.webp"
   }
  ]
 },
 {
  "id": "s18",
  "type": "class",
  "src": "deck slides 18 and 19 - after reading",
  "title": {
   "en": "After you read",
   "ar": "بعد ما تقرا"
  },
  "lead": {
   "en": "Work through the two pages after the text: the comprehension tasks and the vocabulary. Then tell your partner one thing from the text you would like to see in Istanbul.",
   "ar": "اشتغل على الصفحتين اللي بعد النص: أسئلة الفهم والكلمات. وبعدين قول لزميلك حاجة واحدة من النص نفسك تشوفها في إسطنبول."
  },
  "pics": [
   {
    "file": "deck/l5s4/s18-1.webp"
   },
   {
    "file": "deck/l5s4/s19-1.webp"
   }
  ]
 }
];

window.PRACTICE = {
 "pass": 0.7,
 "draw": 15,
 "gIntro": {
  "en": "Is there, are there, one, some, any, and the past",
  "ar": "is there و are there و one و some و any، والماضي"
 },
 "gBody": {
  "en": "Every item here tests the session's own grammar: is there and are there with one, some and any, the place phrases, the steps of a route, and the past that the homework check reviews.",
  "ar": "كل سؤال هنا على قواعد الجلسة: is there و are there مع one و some و any، وتعبيرات المكان، وخطوات الطريق، والماضي اللي تصحيح الواجب بيراجعه."
 },
 "vIntro": {
  "en": "The places in a street, in new sentences",
  "ar": "أماكن الشارع، في جمل جديدة"
 },
 "vBody": {
  "en": "Every item here tests one of the session's own words: department store, drugstore, cash machine, furniture store, jewelry store, flower shop, deli, convenience store, parking garage, subway entrance, block and ferry, in sentences that are not the lecture's.",
  "ar": "كل سؤال هنا على كلمة من كلمات الجلسة: department store و drugstore و cash machine و furniture store و jewelry store و flower shop و deli و convenience store و parking garage و subway entrance و block و ferry، في جمل مش بتاعة المحاضرة."
 },
 "bank": [
  {
   "id": "g1",
   "kind": "mc",
   "ctx": "Asking about a place",
   "q": "___ there a bank near here?",
   "o": [
    "Is",
    "Are",
    "Did",
    "Was"
   ],
   "a": 0,
   "why": "A bank is one thing, so the question takes is there.",
   "ar": "البنك حاجة واحدة، فالسؤال بياخد is there.",
   "w": [
    "",
    "Are goes with a plural, and a bank is one place.",
    "Did needs a verb after it, and there is not a verb here.",
    "Was asks about the past, and this is about now."
   ]
  },
  {
   "id": "g2",
   "kind": "mc",
   "ctx": "Asking about more than one",
   "q": "___ there any cash machines around here?",
   "o": [
    "Are",
    "Is",
    "Was",
    "Does"
   ],
   "a": 0,
   "why": "Cash machines is plural, so the question takes are there.",
   "ar": "cash machines جمع، فالسؤال بياخد are there.",
   "w": [
    "",
    "Is goes with one thing.",
    "Was asks about the past.",
    "Does needs a verb after it."
   ]
  },
  {
   "id": "g3",
   "kind": "mc",
   "ctx": "The short positive answer",
   "q": "\"Is there a café near here?\" \"Yes, there's ___ on Main Street.\"",
   "o": [
    "one",
    "any",
    "some",
    "a"
   ],
   "a": 0,
   "why": "One stands for the single café you have just named.",
   "ar": "one بتقف مكان المقهى الواحد اللي قلته.",
   "w": [
    "",
    "Any belongs in the question and the negative.",
    "Some is for more than one.",
    "A needs a noun after it, and there is no noun here."
   ]
  },
  {
   "id": "g4",
   "kind": "mc",
   "ctx": "The short positive answer, plural",
   "q": "\"Are there any ATMs here?\" \"Yes, there are ___ outside the bank.\"",
   "o": [
    "some",
    "any",
    "one",
    "much"
   ],
   "a": 0,
   "why": "A positive answer about a plural takes some.",
   "ar": "الإجابة المثبتة عن جمع بتاخد some.",
   "w": [
    "",
    "Any belongs in the question and the negative.",
    "One is for a single thing.",
    "Much is for things you cannot count."
   ]
  },
  {
   "id": "g5",
   "kind": "mc",
   "ctx": "The negative, one thing",
   "q": "\"Is there a café here?\" \"No, there isn't ___ in this neighbourhood.\"",
   "o": [
    "one",
    "any",
    "some",
    "none"
   ],
   "a": 0,
   "why": "The negative about a single thing keeps one.",
   "ar": "النفي عن حاجة واحدة بيحتفظ بـ one.",
   "w": [
    "",
    "Any is for a plural in the negative.",
    "Some is for the positive.",
    "None cannot follow isn't."
   ]
  },
  {
   "id": "g6",
   "kind": "mc",
   "ctx": "The negative, plural",
   "q": "\"Are there any cash machines here?\" \"No, there aren't ___ nearby.\"",
   "o": [
    "any",
    "some",
    "one",
    "a"
   ],
   "a": 0,
   "why": "The negative about a plural keeps any.",
   "ar": "النفي عن جمع بيحتفظ بـ any.",
   "w": [
    "",
    "Some is for the positive.",
    "One is for a single thing.",
    "A needs a noun after it."
   ]
  },
  {
   "id": "g7",
   "kind": "mc",
   "ctx": "Where the café is",
   "q": "The café is ___ from the department store, on the other side of Main Street.",
   "o": [
    "across",
    "next",
    "opposite of",
    "front"
   ],
   "a": 0,
   "why": "Across from means on the other side of the street.",
   "ar": "across from معناها في الناحية التانية من الشارع.",
   "w": [
    "",
    "Next needs to after it, and next from is not a phrase.",
    "Opposite of is not the phrase; opposite alone works.",
    "Front needs in front of."
   ]
  },
  {
   "id": "g8",
   "kind": "mc",
   "ctx": "Where the bank is",
   "q": "The bank is ___ to the cinema, in the same building.",
   "o": [
    "next",
    "across",
    "beside of",
    "near of"
   ],
   "a": 0,
   "why": "Next to means immediately beside.",
   "ar": "next to معناها جنب على طول.",
   "w": [
    "",
    "Across needs from after it.",
    "Beside of is not a phrase; beside alone works.",
    "Near of is not a phrase; near alone works."
   ]
  },
  {
   "id": "g9",
   "kind": "mc",
   "ctx": "The first step of a route",
   "q": "Go ___ ahead for two blocks, and you will see the stadium.",
   "o": [
    "straight",
    "straightly",
    "direct",
    "right"
   ],
   "a": 0,
   "why": "The phrase is go straight ahead.",
   "ar": "التعبير هو go straight ahead.",
   "w": [
    "",
    "Straightly is not a word in this phrase.",
    "Direct is an adjective, not this adverb.",
    "Right is a turn, not the first step here."
   ]
  },
  {
   "id": "g10",
   "kind": "mc",
   "ctx": "The turn",
   "q": "___ a right at the corner, then walk up one block.",
   "o": [
    "Make",
    "Do",
    "Take to",
    "Go"
   ],
   "a": 0,
   "why": "The phrase is make a right, or turn right.",
   "ar": "التعبير هو make a right أو turn right.",
   "w": [
    "",
    "Do a right is not used for directions.",
    "Take to a right is not a phrase.",
    "Go a right is not used; go right is, without a."
   ]
  },
  {
   "id": "g11",
   "kind": "mc",
   "ctx": "A past state and a past action",
   "q": "I ___ born in Cairo, and I ___ to school in the same street.",
   "o": [
    "was / went",
    "were / went",
    "was / go",
    "did / went"
   ],
   "a": 0,
   "why": "I takes was for the state, and the action takes the past simple went.",
   "ar": "I بتاخد was للحالة، والفعل بياخد went.",
   "w": [
    "",
    "Were goes with you, we and they.",
    "Go is the present.",
    "Did needs a plain verb after it, and born is not one here."
   ]
  },
  {
   "id": "g12",
   "kind": "mc",
   "ctx": "The past question",
   "q": "___ you grow up here? Yes, I ___.",
   "o": [
    "Did / did",
    "Was / was",
    "Were / were",
    "Do / do"
   ],
   "a": 0,
   "why": "Grow up is an action, so the past question takes did, and the short answer repeats it.",
   "ar": "grow up فعل، فسؤال الماضي بياخد did، والإجابة القصيرة بتعيده.",
   "w": [
    "",
    "Was cannot come before grow.",
    "Were cannot come before grow.",
    "Do is the present, and this is about the past."
   ]
  },
  {
   "id": "v1",
   "kind": "mc",
   "ctx": "A big shop with many departments",
   "q": "She bought the sheets in the ___ on Main Street, on the third floor.",
   "o": [
    "department store",
    "drugstore",
    "deli",
    "parking garage"
   ],
   "a": 0,
   "why": "A department store sells clothes, sheets, furniture and more, floor by floor.",
   "ar": "department store بيبيع هدوم وملايات وأثاث وأكتر، دور ورا دور.",
   "w": [
    "",
    "A drugstore sells medicine and small things, not sheets on the third floor.",
    "A deli sells food to take away.",
    "A parking garage is for cars."
   ]
  },
  {
   "id": "v2",
   "kind": "mc",
   "ctx": "Where you buy medicine",
   "q": "I need something for a headache, so I am going to the ___.",
   "o": [
    "drugstore",
    "jewelry store",
    "flower shop",
    "ferry"
   ],
   "a": 0,
   "why": "A drugstore sells medicine.",
   "ar": "drugstore بيبيع دوا.",
   "w": [
    "",
    "A jewelry store sells rings and watches.",
    "A flower shop sells flowers.",
    "A ferry carries people across water."
   ]
  },
  {
   "id": "v3",
   "kind": "mc",
   "ctx": "Where you get money",
   "q": "There are two ___ outside the bank, so you can take money out there.",
   "o": [
    "cash machines",
    "cash desks",
    "money shops",
    "coin boxes"
   ],
   "a": 0,
   "why": "A cash machine, or ATM, gives you money from your account.",
   "ar": "cash machine أو ATM بتطلعلك فلوس من حسابك.",
   "w": [
    "",
    "A cash desk is where you pay in a shop.",
    "Money shop is not the name of this machine.",
    "Coin box is not the name of this machine."
   ]
  },
  {
   "id": "v4",
   "kind": "mc",
   "ctx": "Where you buy a table",
   "q": "We need a table and four chairs, so we are going to the ___.",
   "o": [
    "furniture store",
    "flower shop",
    "jewelry store",
    "subway entrance"
   ],
   "a": 0,
   "why": "A furniture store sells tables, chairs and beds.",
   "ar": "furniture store بيبيع طرابيز وكراسي وسراير.",
   "w": [
    "",
    "A flower shop sells flowers.",
    "A jewelry store sells rings.",
    "A subway entrance is a way down to the train."
   ]
  },
  {
   "id": "v5",
   "kind": "mc",
   "ctx": "Where you buy a ring",
   "q": "He bought the ring in a small ___ next to the bank.",
   "o": [
    "jewelry store",
    "deli",
    "drugstore",
    "parking garage"
   ],
   "a": 0,
   "why": "A jewelry store sells rings, watches and gold.",
   "ar": "jewelry store بيبيع خواتم وساعات ودهب.",
   "w": [
    "",
    "A deli sells food.",
    "A drugstore sells medicine.",
    "A parking garage is for cars."
   ]
  },
  {
   "id": "v6",
   "kind": "mc",
   "ctx": "Where you buy flowers",
   "q": "It is her birthday, so I stopped at the ___ on the corner.",
   "o": [
    "flower shop",
    "furniture store",
    "convenience store",
    "ferry"
   ],
   "a": 0,
   "why": "A flower shop sells flowers.",
   "ar": "flower shop بيبيع ورد.",
   "w": [
    "",
    "A furniture store sells tables and chairs.",
    "A convenience store sells food and small things, not flowers on the corner.",
    "A ferry is a boat."
   ]
  },
  {
   "id": "v7",
   "kind": "mc",
   "ctx": "Where you buy a sandwich to take away",
   "q": "I bought a sandwich and a coffee at the ___ and ate them in the park.",
   "o": [
    "deli",
    "drugstore",
    "parking garage",
    "department store"
   ],
   "a": 0,
   "why": "A deli makes sandwiches and food to take away.",
   "ar": "deli بيعمل سندوتشات وأكل يتاخد.",
   "w": [
    "",
    "A drugstore sells medicine.",
    "A parking garage is for cars.",
    "A department store is not where you buy one sandwich."
   ]
  },
  {
   "id": "v8",
   "kind": "mc",
   "ctx": "A small shop open late",
   "q": "The ___ on our street stays open until midnight, so we buy milk there.",
   "o": [
    "convenience store",
    "furniture store",
    "jewelry store",
    "department store"
   ],
   "a": 0,
   "why": "A convenience store is small, open long hours, and sells everyday things.",
   "ar": "convenience store صغير، فاتح ساعات طويلة، وبيبيع حاجات يومية.",
   "w": [
    "",
    "A furniture store sells tables and beds.",
    "A jewelry store sells rings.",
    "A department store is large and closes in the evening."
   ]
  },
  {
   "id": "v9",
   "kind": "mc",
   "ctx": "Where you leave the car in town",
   "q": "There is no space in the street, so we left the car in the ___.",
   "o": [
    "parking garage",
    "ferry",
    "deli",
    "subway entrance"
   ],
   "a": 0,
   "why": "A parking garage is a building for cars.",
   "ar": "parking garage مبنى للعربيات.",
   "w": [
    "",
    "A ferry carries people across water.",
    "A deli sells food.",
    "A subway entrance is for people, not cars."
   ]
  },
  {
   "id": "v10",
   "kind": "mc",
   "ctx": "The way down to the train",
   "q": "The ___ is beside the shopping mall, and the train goes under the river.",
   "o": [
    "subway entrance",
    "parking garage",
    "ferry pier",
    "flower shop"
   ],
   "a": 0,
   "why": "A subway entrance is the stairs down to the underground train.",
   "ar": "subway entrance هي السلم اللي بينزل للقطر تحت الأرض.",
   "w": [
    "",
    "A parking garage is for cars.",
    "A ferry pier is where the boat stops.",
    "A flower shop sells flowers."
   ]
  },
  {
   "id": "v11",
   "kind": "mc",
   "ctx": "The distance between two streets",
   "q": "Go straight ahead for two ___, and the museum is on your left.",
   "o": [
    "blocks",
    "streets",
    "roads",
    "corners"
   ],
   "a": 0,
   "why": "A block is the distance from one street to the next.",
   "ar": "block هي المسافة من شارع للشارع اللي بعده.",
   "w": [
    "",
    "Streets are the roads themselves, not the distance along them.",
    "Roads is the same problem.",
    "A corner is where two streets meet, not a distance."
   ]
  },
  {
   "id": "v12",
   "kind": "mc",
   "ctx": "The boat that crosses the water",
   "q": "We took the ___ across the river, and it took ten minutes.",
   "o": [
    "ferry",
    "subway",
    "block",
    "deli"
   ],
   "a": 0,
   "why": "A ferry is a boat that carries people across water.",
   "ar": "ferry هي مركب بتنقل الناس عبر المية.",
   "w": [
    "",
    "A subway is a train under the ground.",
    "A block is a distance between streets.",
    "A deli sells food."
   ]
  }
 ]
};

window.LISTEN = {
 "title": {
  "en": "Listening: asking the way",
  "ar": "الاستماع: السؤال عن الطريق"
 },
 "lead": {
  "en": "A new conversation, written for this session: the same class as Sessions 1 to 3, in the street, asking for a place and then giving directions. It is not the deck's own recording, which is the book's tracks 2.23 and 2.25 and which we do not have.",
  "ar": "محادثة جديدة، مكتوبة للجلسة دي: نفس الفصل بتاع الجلسات ١ لـ٣، في الشارع، بيسألوا عن مكان وبعدين بيدوا اتجاهات. وهي مش تسجيل الديك، اللي هو Track 2.23 و 2.25 بتوع الكتاب ومش موجودين عندنا."
 },
 "src": {
  "en": "Recorded for this session, 92.10 seconds. The script and the times are in platform/audio-scripts/l5s4.txt. Book reference: Unit 6 Around town, pages 53 to 56, tracks 2.22, 2.23 and 2.25.",
  "ar": "متسجلة للجلسة دي، ٩٢٫١٠ ثانية. السكربت والتوقيتات في platform/audio-scripts/l5s4.txt. مرجع الكتاب: Unit 6 Around town، صفحات ٥٣ لـ٥٦، تراكات 2.22 و 2.23 و 2.25."
 },
 "people": {
  "Nadia": {
   "en": "Nadia, a student",
   "ar": "نادية، طالبة"
  },
  "Omar": {
   "en": "Omar, a man in the street",
   "ar": "عمر، راجل في الشارع"
  },
  "Youssef": {
   "en": "Youssef, a student",
   "ar": "يوسف، طالب"
  },
  "Hoda": {
   "en": "Hoda, the teacher",
   "ar": "هدى، المدرسة"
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
    "en": "Four people in a street, with other people walking past. Before you hear it, answer the deck's own questions: how many people speak, what the woman is asking about, and how she can get there.",
    "ar": "أربعة في شارع، وناس تانية ماشية. قبل ما تسمع، جاوب أسئلة الديك: كام واحد بيتكلم، والست بتسأل عن إيه، وتوصل إزاي."
   },
   "phrase": "Excuse me, is there a café with free Wi-Fi near here?",
   "line": "l01",
   "say": {
    "start": 2,
    "end": 6.6
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "The answer, not the question",
    "ar": "الإجابة، مش السؤال"
   },
   "body": {
    "en": "Listen for the place words: on Main Street, across from the department store, outside the bank. The direction words come second: straight ahead, two blocks, make a right, on your left.",
    "ar": "اسمع كلمات المكان: on Main Street و across from the department store و outside the bank. وكلمات الاتجاه بتيجي بعدها: straight ahead و two blocks و make a right و on your left."
   },
   "phrase": "Go straight ahead for two blocks, then make a right at the corner.",
   "line": "l08",
   "say": {
    "start": 40.1,
    "end": 51.8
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
   "phrase": "Go down this street until you see the stadium, then turn left.",
   "line": "l14",
   "say": {
    "start": 80.8,
    "end": 86.6
   }
  }
 ],
 "dlg": {
  "audio": "l5s4-listen.mp3",
  "lines": [
   {
    "id": "l01",
    "who": "Nadia",
    "start": 2,
    "end": 5.3,
    "en": "Excuse me, is there a café with free Wi-Fi near here?",
    "ar": "لو سمحت، فيه قهوة فيها واي فاي مجاني قريب من هنا؟"
   },
   {
    "id": "l02",
    "who": "Omar",
    "start": 5.8,
    "end": 14.07,
    "en": "Yes, there's one on Main Street, across from the big department store. It's right up this street, about two blocks.",
    "ar": "أيوه، فيه واحدة في شارع Main، قصاد الديبستور الكبير. على طول في الشارع ده، حوالي بلوكين."
   },
   {
    "id": "l03",
    "who": "Nadia",
    "start": 14.57,
    "end": 18.1,
    "en": "Thanks. And are there any cash machines around here?",
    "ar": "شكرًا. وفيه ماكينات فلوس حوالين هنا؟"
   },
   {
    "id": "l04",
    "who": "Omar",
    "start": 18.6,
    "end": 23.23,
    "en": "There are some ATMs outside the bank, just across the street from the cinema.",
    "ar": "فيه كام ATM بره البنك، على طول قصاد السينما."
   },
   {
    "id": "l05",
    "who": "Nadia",
    "start": 23.73,
    "end": 26.51,
    "en": "Oh yes, I see them. Thanks a lot.",
    "ar": "آه أيوه، شايفاهم. شكرًا جزيلًا."
   },
   {
    "id": "l06",
    "who": "Youssef",
    "start": 27.01,
    "end": 30.2,
    "en": "Are you lost as well? I'm looking for the aquarium.",
    "ar": "إنت كمان تايه؟ أنا بدور على الأكواريوم."
   },
   {
    "id": "l07",
    "who": "Nadia",
    "start": 30.7,
    "end": 35.37,
    "en": "No, I'm fine now. But I'm going to the museum, and I don't know this part of town.",
    "ar": "لأ، أنا كويسة دلوقتي. بس أنا رايحة المتحف، ومش عارفة المنطقة دي."
   },
   {
    "id": "l08",
    "who": "Youssef",
    "start": 35.87,
    "end": 47.29,
    "en": "I can't help you with the museum, but I know the way to the aquarium. Go straight ahead for two blocks, then make a right at the corner. Walk up one more block, and it's on your left, next to the ferry pier.",
    "ar": "مش هقدر أساعدك في المتحف، بس أنا عارف طريق الأكواريوم. امشي على طول بلوكين، وبعدين خد يمين عند الناصية. وامشي بلوك كمان، وهو على شمالك، جنب مرسى المعدية."
   },
   {
    "id": "l09",
    "who": "Hoda",
    "start": 47.79,
    "end": 52.74,
    "en": "Excuse me, did I hear the word ferry? I'm going to the aquarium too.",
    "ar": "لو سمحتم، سمعت كلمة مرسى؟ أنا كمان رايحة الأكواريوم."
   },
   {
    "id": "l10",
    "who": "Youssef",
    "start": 53.24,
    "end": 58.37,
    "en": "Yes, the aquarium is right beside the ferry pier. You can't miss it. It's the big blue building.",
    "ar": "أيوه، الأكواريوم جنب مرسى المعدية بالظبط. مش هتغلط فيه. المبنى الأزرق الكبير."
   },
   {
    "id": "l11",
    "who": "Hoda",
    "start": 58.87,
    "end": 63.21,
    "en": "Thank you. And is there a subway entrance near the museum?",
    "ar": "شكرًا. وفيه مدخل مترو قريب من المتحف؟"
   },
   {
    "id": "l12",
    "who": "Nadia",
    "start": 63.71,
    "end": 70.86,
    "en": "There's one at the end of this street, outside the shopping mall. But I think it's closed today. I mean, it was closed this morning when I passed.",
    "ar": "فيه واحد في آخر الشارع، بره المول. بس أظن مقفول النهاردة. يعني، كان مقفول الصبح لما عديت."
   },
   {
    "id": "l13",
    "who": "Hoda",
    "start": 71.36,
    "end": 74.59,
    "en": "Then I'll walk. How far is the museum from here?",
    "ar": "يبقى همشي. المتحف بعيد قد إيه من هنا؟"
   },
   {
    "id": "l14",
    "who": "Nadia",
    "start": 75.09,
    "end": 80.22,
    "en": "About ten minutes on foot. Go down this street until you see the stadium, then turn left.",
    "ar": "حوالي عشر دقايق مشي. امشي في الشارع ده لحد ما تشوف الاستاد، وبعدين خد شمال."
   },
   {
    "id": "l15",
    "who": "Hoda",
    "start": 80.72,
    "end": 81.86,
    "en": "Thank you both.",
    "ar": "شكرًا ليكم الاتنين."
   },
   {
    "id": "l16",
    "who": "Youssef",
    "start": 82.36,
    "end": 84.18,
    "en": "You're welcome. Enjoy your day.",
    "ar": "العفو. يوم سعيد."
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "How many people speak, and where are they?",
   "o": [
    "Four, in a street with other people walking past",
    "Two, in a café",
    "Three, in a hotel",
    "Five, at a bus station"
   ],
   "a": 0,
   "why": {
    "en": "Nadia, Omar, Youssef and Hoda all speak, in the street.",
    "ar": "نادية وعمر ويوسف وهدى كلهم بيتكلموا، في الشارع."
   }
  },
  {
   "id": "q2",
   "q": "What is Nadia asking about first?",
   "o": [
    "A café with free Wi-Fi",
    "A bank",
    "A museum",
    "A subway station"
   ],
   "a": 0,
   "why": {
    "en": "Her first question is about a café with free Wi-Fi.",
    "ar": "أول سؤال ليها عن قهوة فيها واي فاي مجاني."
   }
  },
  {
   "id": "q3",
   "q": "Where is the café?",
   "o": [
    "On Main Street, across from the department store",
    "Outside the bank",
    "Next to the cinema",
    "Beside the ferry pier"
   ],
   "a": 0,
   "why": {
    "en": "Omar says there is one on Main Street, across from the big department store.",
    "ar": "عمر بيقول فيه واحدة في شارع Main، قصاد الديبستور الكبير."
   }
  },
  {
   "id": "q4",
   "q": "Where are the cash machines?",
   "o": [
    "Outside the bank, across from the cinema",
    "In the shopping mall",
    "At the end of the street",
    "Inside the museum"
   ],
   "a": 0,
   "why": {
    "en": "They are outside the bank, just across the street from the cinema.",
    "ar": "هما بره البنك، على طول قصاد السينما."
   }
  },
  {
   "id": "q5",
   "q": "How does he tell her to get to the aquarium?",
   "o": [
    "Straight ahead two blocks, right at the corner, up one block, on the left",
    "Left at the corner, then two blocks, on the right",
    "Straight ahead one block, then right, on the left",
    "Down the street to the stadium, then left"
   ],
   "a": 0,
   "why": {
    "en": "He says go straight ahead for two blocks, make a right at the corner, walk up one more block, and it is on her left next to the ferry pier.",
    "ar": "بيقول امشي على طول بلوكين، وخد يمين عند الناصية، وامشي بلوك كمان، وهو على شمالها جنب مرسى المعدية."
   }
  },
  {
   "id": "q6",
   "q": "How does she get to the museum in the end?",
   "o": [
    "She walks, about ten minutes, down the street to the stadium then left",
    "She takes the subway",
    "She takes the ferry",
    "She takes a taxi"
   ],
   "a": 0,
   "why": {
    "en": "The subway is closed, so she walks: about ten minutes, down this street until the stadium, then left.",
    "ar": "المترو مقفول، فهمشت: حوالي عشر دقايق، في الشارع لحد الاستاد، وبعدين شمال."
   }
  }
 ]
};
window.SHADOW = {
 "audio": "l5s4-listen.mp3",
 "minTakes": 1,
 "note": {
  "en": "Six lines from the listening, at their own timings in that file. The slow version of each line is a separate clip.",
  "ar": "ستة سطور من الاستماع، بتوقيتاتها في الملف. النسخة البطيئة من كل سطر تسجيل لوحده."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Nadia",
   "slow": "l5s4-s01-slow.mp3",
   "start": 2.0,
   "end": 5.3,
   "ref": "l01",
   "text": "Excuse me, is there a café with free Wi-Fi near here?",
   "ar": "لو سمحت، فيه قهوة فيها واي فاي مجاني قريب من هنا؟",
   "tip": {
    "en": "The question, then the place. Do not rush the two place words: free Wi-Fi, near here.",
    "ar": "السؤال، وبعدين المكان. متسرعش في كلمتين المكان: free Wi-Fi و near here."
   }
  },
  {
   "id": "s02",
   "who": "Omar",
   "slow": "l5s4-s02-slow.mp3",
   "start": 5.8,
   "end": 14.07,
   "ref": "l02",
   "text": "Yes, there's one on Main Street, across from the big department store. It's right up this street, about two blocks.",
   "ar": "أيوه، فيه واحدة في شارع Main، قصاد الديبستور الكبير. على طول في الشارع ده، حوالي بلوكين.",
   "tip": {
    "en": "Three place phrases in one breath: on Main Street, across from the store, about two blocks. Pause between them.",
    "ar": "تلات تعبيرات مكان في نفس النفس: on Main Street و across from the store و about two blocks. وقف بينهم."
   }
  },
  {
   "id": "s03",
   "who": "Nadia",
   "slow": "l5s4-s03-slow.mp3",
   "start": 14.57,
   "end": 18.1,
   "ref": "l03",
   "text": "Thanks. And are there any cash machines around here?",
   "ar": "شكرًا. وفيه ماكينات فلوس حوالين هنا؟",
   "tip": {
    "en": "Any carries the question. Stress it: are there ANY cash machines.",
    "ar": "any هي اللي بتحمل السؤال. شدد عليها: are there ANY cash machines."
   }
  },
  {
   "id": "s04",
   "who": "Youssef",
   "slow": "l5s4-s04-slow.mp3",
   "start": 35.87,
   "end": 47.29,
   "ref": "l08",
   "text": "I can't help you with the museum, but I know the way to the aquarium. Go straight ahead for two blocks, then make a right at the corner. Walk up one more block, and it's on your left, next to the ferry pier.",
   "ar": "مش هقدر أساعدك في المتحف، بس أنا عارف طريق الأكواريوم. امشي على طول بلوكين، وبعدين خد يمين عند الناصية. وامشي بلوك كمان، وهو على شمالك، جنب مرسى المعدية.",
   "tip": {
    "en": "Four steps in one turn. Say each step, then pause: straight ahead, right at the corner, up one block, on your left.",
    "ar": "أربع خطوات في نفس الدور. قول كل خطوة وبعدين وقف: straight ahead و right at the corner و up one block و on your left."
   }
  },
  {
   "id": "s05",
   "who": "Youssef",
   "slow": "l5s4-s05-slow.mp3",
   "start": 53.24,
   "end": 58.37,
   "ref": "l10",
   "text": "Yes, the aquarium is right beside the ferry pier. You can't miss it. It's the big blue building.",
   "ar": "أيوه، الأكواريوم جنب مرسى المعدية بالظبط. مش هتغلط فيه. المبنى الأزرق الكبير.",
   "tip": {
    "en": "You can't miss it is one phrase, said quickly, with the stress on miss.",
    "ar": "you can't miss it تعبير واحد، بيتقال بسرعة، والتشديد على miss."
   }
  },
  {
   "id": "s06",
   "who": "Nadia",
   "slow": "l5s4-s06-slow.mp3",
   "start": 75.09,
   "end": 80.22,
   "ref": "l14",
   "text": "About ten minutes on foot. Go down this street until you see the stadium, then turn left.",
   "ar": "حوالي عشر دقايق مشي. امشي في الشارع ده لحد ما تشوف الاستاد، وبعدين خد شمال.",
   "tip": {
    "en": "Until joins the two halves. Do not stop after street: go down this street until you see the stadium.",
    "ar": "until بتربط النصين. متوقفش بعد street: go down this street until you see the stadium."
   }
  }
 ]
};

window.READING = {
 "title": {
  "en": "Reading: the street with no names",
  "ar": "القراءة: الشارع اللي من غير أسماء"
 },
 "lead": {
  "en": "A new passage, written for this session. A woman moves to a new town, and learns her street by asking for things.",
  "ar": "نص جديد، مكتوب للجلسة دي. ست انتقلت لمدينة جديدة، واتعلمت شارعها وهي بتسأل عن حاجات."
 },
 "src": {
  "en": "Written for this session, not from the deck.",
  "ar": "مكتوب للجلسة دي، مش من الديك."
 },
 "passage": [
  "When Salma moved to the new town, she did not know one street from another. On her first morning she stood outside her building with a map on her phone, and the map did not help, because every street looked the same. So she did what her mother told her to do: she asked. Excuse me, is there a pharmacy near here? There is one, a woman told her, on the second avenue, next to the flower shop. It is about five minutes on foot. Salma walked for fifteen minutes and did not find it, because she turned left where the woman said right.",
  "The second time she asked, she did something better. She repeated the answer before she walked away. Second avenue, next to the flower shop, five minutes. The man nodded, and then he corrected her: not second avenue, third, and the flower shop is on the corner. That was the first street she learned. Now, four years later, she is the person other people stop in the street, and she gives directions the way she was taught: slowly, in steps, and with the last step said twice. Go straight ahead for two blocks, she says, then make a right at the corner. Walk up one block, and it is on your left, beside the bank. You can't miss it. Then she waits, because most people say thank you and walk the wrong way, and the ones who repeat it back are the ones who arrive."
 ],
 "pass": 0.7,
 "personal": {
  "q": {
   "en": "Now write about yourself, in four sentences: the street you live in, one place that is near it, one place that is not, and the way you would tell a stranger to walk from your door to the nearest pharmacy.",
   "ar": "اكتب عن نفسك في أربع جمل: الشارع اللي ساكن فيه، ومكان قريب منه، ومكان مش قريب، وإزاي هتقول لحد غريب يمشي من بابك لأقرب صيدلية."
  },
  "model": {
   "en": "I live in a long street with a market at one end and a school at the other. There is a pharmacy on the corner, two blocks from my door. There is no bank in my street, but there is one on the main road. To get to the pharmacy, you go out of my building, turn right, walk two blocks, and it is on your left, next to the bakery.",
   "ar": "أنا ساكن في شارع طويل في آخره سوق وفي أوله مدرسة. فيه صيدلية على الناصية، على بعد بلوكين من بابي. مفيش بنك في شارعي، بس فيه واحد على الشارع الرئيسي. عشان توصل للصيدلية، تخرج من العمارة، وخد يمين، وامشي بلوكين، وهي على شمالك، جنب الفرن."
  }
 },
 "qs": [
  {
   "id": "r1",
   "q": "Why did the map not help Salma on her first morning?",
   "o": [
    "Every street looked the same",
    "She had no map",
    "Her phone was broken",
    "The town had no street names"
   ],
   "a": 0,
   "why": {
    "en": "The passage says every street looked the same.",
    "ar": "النص بيقول إن كل الشوارع كانت شبه بعض."
   }
  },
  {
   "id": "r2",
   "q": "Where did the woman tell her the pharmacy was?",
   "o": [
    "On the second avenue, next to the flower shop",
    "On the third avenue, on the corner",
    "Beside the bank",
    "Opposite her building"
   ],
   "a": 0,
   "why": {
    "en": "The woman said second avenue, next to the flower shop.",
    "ar": "الست قالت الشارع التاني، جنب محل الورد."
   }
  },
  {
   "id": "r3",
   "q": "Why did Salma not find it the first time?",
   "o": [
    "She turned left where the woman said right",
    "She did not ask anybody",
    "She went to the wrong town",
    "The pharmacy was closed"
   ],
   "a": 0,
   "why": {
    "en": "She turned left where the woman said right.",
    "ar": "خدت شمال بدل ما الست قالت يمين."
   }
  },
  {
   "id": "r4",
   "q": "What did she do differently the second time?",
   "o": [
    "She repeated the answer before she walked away",
    "She wrote the answer down",
    "She took a taxi",
    "She asked two people at once"
   ],
   "a": 0,
   "why": {
    "en": "She repeated the answer, and the man corrected her.",
    "ar": "كررت الإجابة، والراجل صححها."
   }
  },
  {
   "id": "r5",
   "q": "How does Salma give directions now?",
   "o": [
    "Slowly, in steps, with the last step twice",
    "Quickly, with a map",
    "By drawing on paper",
    "By walking with the person"
   ],
   "a": 0,
   "why": {
    "en": "The passage says slowly, in steps, and with the last step said twice.",
    "ar": "النص بيقول بالراحة، على خطوات، والخطوة الأخيرة مرتين."
   }
  },
  {
   "id": "r6",
   "q": "Who arrives, according to the last sentence?",
   "o": [
    "The ones who repeat the directions back",
    "The ones who say thank you",
    "The ones who have a map",
    "The ones who ask twice"
   ],
   "a": 0,
   "why": {
    "en": "The ones who repeat it back are the ones who arrive.",
    "ar": "اللي بيكرروا الاتجاهات هما اللي بيوصلوا."
   }
  }
 ]
};

window.WRITING = {
 "title": {
  "en": "Writing: my street, and the way to the pharmacy",
  "ar": "الكتابة: شارعي، والطريق للصيدلية"
 },
 "lead": {
  "en": "Write six sentences about the streets around your home: what there is, what there is not, and the way from your door to the nearest pharmacy.",
  "ar": "اكتب ست جمل عن الشوارع اللي حوالين بيتك: فيه إيه، ومفيش إيه، والطريق من بابك لأقرب صيدلية."
 },
 "min": 40,
 "max": 70,
 "must": [
  "one sentence with there's and one with there are",
  "one negative with there isn't or there aren't",
  "the route in at least two steps, with a direction word",
  "one sentence about how long it takes"
 ],
 "rubric": [
  "Six sentences that hold together as one description.",
  "There's and there are used correctly, with one, some and any.",
  "The route is in order, step by step, and the last step says where the place is.",
  "The time it takes is in the last sentence."
 ],
 "model": "I live in a quiet street with a school at one end. There's a small supermarket on the corner, and there are two cafés next to it. There isn't a bank in my street, but there's one on the main road. To get to the pharmacy, go out of my building and turn right. Walk two blocks, and it's on your left, next to the bakery. It takes about five minutes on foot.",
 "checklist": [
  "Did you write six sentences?",
  "Is there one sentence with there are and one with there isn't or there aren't?",
  "Is the route in order, with at least two steps?",
  "Does the last sentence say how long it takes?"
 ]
};

window.SPEAKING = {
 "title": {
  "en": "Speaking: my street, and asking the way",
  "ar": "التحدث: شارعي، والسؤال عن الطريق"
 },
 "lead": {
  "en": "One minute for each question. The last two ask you to give directions and then to check that the other person understood.",
  "ar": "دقيقة لكل سؤال. آخر سؤالين بيطلبوا منك تدّي اتجاهات وبعدين تتأكد إن التاني فهم."
 },
 "need": 60,
 "prompts": [
  "What is in your street, and what is missing from it?",
  "Where do you go when you need a pharmacy, a bank or a cash machine?",
  "Tell the class about a time you got lost. What did you do?",
  "Give the class the route from the school door to the nearest café, in four steps.",
  "Ask your partner for a place near their home, then repeat their answer back to them before you go."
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
  "session": 5,
  "title": {
   "en": "Checking what you heard",
   "ar": "التأكد من اللي سمعته"
  }
 },
 "pass": 0.7,
 "marks": [
  "where",
  "how much",
  "what time",
  "how far",
  "what kind of"
 ],
 "readingTitle": {
  "en": "The conversation: at the bus station",
  "ar": "المحادثة: في محطة الأتوبيس"
 },
 "errorNote": {
  "en": "This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.",
  "ar": "ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني."
 },
 "vocab": [
  {
   "en": "echo question",
   "ar": "سؤال تكراري: تعيد كلام اللي قدامك",
   "pct": 100,
   "ex": "A ferry? What time?",
   "def": "You repeat the speaker's phrase and add a question word at the end.",
   "src": "session"
  },
  {
   "en": "question word",
   "ar": "أداة استفهام",
   "pct": 100,
   "ex": "Where, how much, what time.",
   "def": "The word that says what you are asking about. In an echo question it comes last.",
   "src": "session"
  },
  {
   "en": "how far",
   "ar": "بعيد قد إيه",
   "pct": 100,
   "ex": "How far is the museum from here?",
   "def": "The question about distance.",
   "src": "session"
  },
  {
   "en": "how much",
   "ar": "بكام",
   "pct": 100,
   "ex": "And the ticket? How much is it?",
   "def": "The question about price.",
   "src": "session"
  },
  {
   "en": "what time",
   "ar": "الساعة كام",
   "pct": 100,
   "ex": "What time does it get there?",
   "def": "The question about the clock.",
   "src": "session"
  },
  {
   "en": "what kind of",
   "ar": "أي نوع من",
   "pct": 100,
   "ex": "What kind of ticket do you want?",
   "def": "The question about the type of something.",
   "src": "session"
  },
  {
   "en": "check",
   "ar": "يتأكد",
   "pct": 100,
   "ex": "The bus leaves at nine, right?",
   "def": "To make sure something you think you know is true.",
   "src": "session"
  },
  {
   "en": "repeat",
   "ar": "يعيد",
   "pct": 100,
   "ex": "Can you repeat that, please?",
   "def": "To say the same thing again.",
   "src": "session"
  }
 ],
 "quiz": [
  {
   "id": "p1",
   "q": "\"A ferry? ___ time?\"",
   "o": [
    "What",
    "How",
    "Which",
    "Who"
   ],
   "a": 0,
   "why": {
    "en": "The question about the clock is what time.",
    "ar": "السؤال عن الساعة هو what time."
   }
  },
  {
   "id": "p2",
   "q": "\"The ticket? ___ much is it?\"",
   "o": [
    "How",
    "What",
    "Which",
    "Whose"
   ],
   "a": 0,
   "why": {
    "en": "The question about price is how much.",
    "ar": "السؤال عن السعر هو how much."
   }
  },
  {
   "id": "p3",
   "q": "\"The museum? ___ far is it from here?\"",
   "o": [
    "How",
    "What",
    "Which",
    "Where"
   ],
   "a": 0,
   "why": {
    "en": "The question about distance is how far.",
    "ar": "السؤال عن المسافة هو how far."
   }
  },
  {
   "id": "p4",
   "q": "\"You're going ___?\" asked when you did not hear the place.",
   "o": [
    "where",
    "what",
    "when",
    "who"
   ],
   "a": 0,
   "why": {
    "en": "The question word for a place is where, and in an echo question it comes at the end.",
    "ar": "أداة المكان هي where، وفي السؤال التكراري بتيجي في الآخر."
   }
  },
  {
   "id": "p5",
   "q": "\"The bus leaves at nine, ___?\"",
   "o": [
    "right",
    "is it",
    "no",
    "yes"
   ],
   "a": 0,
   "why": {
    "en": "Right at the end checks something you think you know.",
    "ar": "right في الآخر بتتأكد من حاجة بتفتكرها."
   }
  }
 ],
 "dialogue": [
  {
   "who": "Karim",
   "text": "Excuse me, is this the queue for the bus to Alexandria?",
   "ar": "لو سمحت، ده طابور الأتوبيس للإسكندرية؟",
   "audio": "prep-l5s4-s01.mp3"
  },
  {
   "who": "Salma",
   "text": "It is, but the nine o'clock one is full. There's another at ten past ten.",
   "ar": "أيوه، بس بتاع تسعة مليان. فيه تاني الساعة عشرة وعشر.",
   "audio": "prep-l5s4-s02.mp3"
  },
  {
   "who": "Karim",
   "text": "Ten past ten? What time does it get there?",
   "ar": "عشرة وعشر؟ بيوصل هناك الساعة كام؟",
   "audio": "prep-l5s4-s03.mp3"
  },
  {
   "who": "Salma",
   "text": "Around half past one, if the road is clear. I mean, if there is no traffic.",
   "ar": "حوالي واحدة ونص، لو الطريق فاضي. يعني، لو مفيش زحمة.",
   "audio": "prep-l5s4-s04.mp3"
  },
  {
   "who": "Karim",
   "text": "And the ticket? How much is it?",
   "ar": "والتذكرة؟ بكام؟",
   "audio": "prep-l5s4-s05.mp3"
  },
  {
   "who": "Salma",
   "text": "Forty pounds. You can pay the driver, but he prefers the app.",
   "ar": "أربعين جنيه. تقدر تدفع للسواق، بس هو بيفضل الأبليكيشن.",
   "audio": "prep-l5s4-s06.mp3"
  }
 ],
 "readQ": {
  "q": "What time does the second bus leave, and what time does it arrive?",
  "o": [
   "It leaves at ten past ten and arrives around half past one",
   "It leaves at nine and arrives at half past one",
   "It leaves at ten past ten and arrives at nine",
   "It leaves at half past one and arrives at ten past ten"
  ],
  "a": 0,
  "why": {
   "en": "Salma says there is another at ten past ten, and it gets there around half past one.",
   "ar": "سلمى بتقول فيه تاني الساعة عشرة وعشر، وبيوصل حوالي واحدة ونص."
  }
 },
 "dialoguePending": false,
 "wordsAudio": false,
 "video": {
  "file": "l5s4-prep.mp4",
  "poster": "l5s4-prep-poster.webp",
  "covers": [
   {
    "en": "the title: before Session 5, checking what you heard",
    "ar": "العنوان: قبل الجلسة ٥، التأكد من اللي سمعته"
   },
   {
    "en": "repeat the phrase, then add the question word at the end",
    "ar": "كرر الجملة، وبعدين زود أداة الاستفهام في الآخر"
   },
   {
    "en": "the question word comes last: you're going where?",
    "ar": "أداة الاستفهام بتيجي في الآخر: you're going where؟"
   },
   {
    "en": "where, how much, what time, how far, what kind of",
    "ar": "where و how much و what time و how far و what kind of"
   },
   {
    "en": "right at the end, to check something you think you know",
    "ar": "right في الآخر، عشان تتأكد من حاجة بتفتكرها"
   },
   {
    "en": "bring one echo question and one check question",
    "ar": "هات سؤال تكراري واحد وسؤال تأكد واحد"
   }
  ]
 },
 "videoQs": [
  {
   "id": "v1",
   "q": "Where does the question word go in an echo question?",
   "o": [
    "At the end",
    "At the beginning",
    "In the middle",
    "It is left out"
   ],
   "a": 0,
   "why": {
    "en": "The video says the question word goes last, not first.",
    "ar": "الفيديو بيقول إن أداة الاستفهام بتيجي في الآخر مش الأول."
   }
  },
  {
   "id": "v2",
   "q": "Which question words does the video name?",
   "o": [
    "Where, how much, what time, how far, what kind of",
    "Who, whose, which, when",
    "How many, how long, how often",
    "Yes, no, right, sorry"
   ],
   "a": 0,
   "why": {
    "en": "It names exactly those five.",
    "ar": "بيسمي الخمسة دول بالظبط."
   }
  },
  {
   "id": "v3",
   "q": "What do you add at the end to check something you think you know?",
   "o": [
    "Right",
    "Yes",
    "No",
    "Sorry"
   ],
   "a": 0,
   "why": {
    "en": "The video says the bus leaves at nine, right?",
    "ar": "الفيديو بيقول the bus leaves at nine, right؟"
   }
  },
  {
   "id": "v4",
   "q": "What does the video ask you to bring to the next session?",
   "o": [
    "One echo question and one check question",
    "A map of your street",
    "Two photographs",
    "A recorded voice note"
   ],
   "a": 0,
   "why": {
    "en": "It asks for one echo question and one check question.",
    "ar": "بيطلب سؤال تكراري واحد وسؤال تأكد واحد."
   }
  }
 ]
};
