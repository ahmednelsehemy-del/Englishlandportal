/* EB1, Session 5. The content file for one session, fetched when a student opens it.
 Its own session from the EB1 folder: where people are, things in the classroom, a/an, and
 is/are, plus EB1-PreSession5.
 src: "session" = taken from the EB1 Session 5 session
 "auth" = written for this session, in the same shape */
window.SESSION_KEY = 'eb1s5';
window.SESSION_LEVEL = 1;
window.SESSION_N = 5;
window.COURSE = 'EB1';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

window.STUDY = [
 {
  "id": "s01",
  "type": "class",
  "src": "deck slide 1",
  "title": {
   "en": "Session 5: in the classroom",
   "ar": "الجلسة ٥: في الفصل"
  },
  "lead": {
   "en": "This session is the classroom: the things in your bag, a and an, and the question Where is...? / Where are...? Book pages 50 and 51. Everything is said out loud.",
   "ar": "الجلسة دي الفصل: الحاجات اللي في شنطتك، و a و an، وسؤال Where is...? / Where are...? صفحات ٥٠ و٥١. كله بيتقال بصوت عالي."
  }
 },
 {
  "id": "s02",
  "type": "game",
  "src": "deck slide 2 - Mark's ID card",
  "title": {
   "en": "Mark's ID card",
   "ar": "كارت مارك"
  },
  "lead": {
   "en": "Look at the ID card and answer with what the card says. Then read the whole card out loud: first name, middle initial, phone number, email address.",
   "ar": "بص على الكارت وجاوب باللي الكارت بيقوله. وبعدين اقرا الكارت كله بصوت عالي: الاسم الأول، الحرف الأوسط، رقم التليفون، الإيميل."
  },
  "rules": {
   "en": "One answer for each question.",
   "ar": "إجابة واحدة لكل سؤال."
  },
  "qs": [
   {
    "q": "What's his first name?",
    "a": "Mark",
    "why": {
     "en": "The card gives his first name as Mark.",
     "ar": "الكارت بيدي اسمه الأول Mark."
    }
   },
   {
    "q": "What's his middle initial?",
    "a": "A",
    "why": {
     "en": "He says: my middle initial is A.",
     "ar": "بيقول: my middle initial is A."
    }
   },
   {
    "q": "What's his phone number?",
    "a": "740-555-2968",
    "why": {
     "en": "The number on the card is 740-555-2968.",
     "ar": "الرقم على الكارت 740-555-2968."
    }
   },
   {
    "q": "What's his email address?",
    "a": "mab@cup.org",
    "why": {
     "en": "The email on the card is mab@cup.org.",
     "ar": "الإيميل على الكارت mab@cup.org."
    }
   },
   {
    "q": "Who is his teacher?",
    "a": "Mrs. Roberts",
    "why": {
     "en": "He answers the teacher: yes, I'm Mark, and she is Mrs. Roberts.",
     "ar": "بيجاوب المدرسة: yes, I'm Mark، وهي Mrs. Roberts."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s5/s02-1.webp"
   }
  ]
 },
 {
  "id": "s03",
  "type": "class",
  "src": "deck slide 3 - practise the questions",
  "title": {
   "en": "Three questions with a partner",
   "ar": "تلات أسئلة مع زميلك"
  },
  "lead": {
   "en": "Ask your partner the three questions on the slide: What's your phone number? What's your email address? What's your teacher's name? Answer with It's ... , using Mark's card on the last card as the model. Use a made-up number and email, not your real ones.",
   "ar": "اسأل زميلك التلات أسئلة اللي في السلايد: What's your phone number? What's your email address? What's your teacher's name? وجاوب بـ It's ... ، وخد كارت مارك في الكارت اللي فات كمثال. استخدم رقم وإيميل من عندك مش حقيقيين."
  }
 },
 {
  "id": "s04",
  "type": "class",
  "src": "deck slide 4 - page 51",
  "title": {
   "en": "Page 51: How are you doing?",
   "ar": "صفحة ٥١: How are you doing?"
  },
  "lead": {
   "en": "Book page 51. The pattern: How are you doing? — Pretty good, thanks. — Yeah. Say it three times, each time faster, then use it on three different people in the room.",
   "ar": "الكتاب صفحة ٥١. النمط: How are you doing? — Pretty good, thanks. — Yeah. قولها تلات مرات، كل مرة أسرع، وبعدين استخدمها مع تلات أشخاص مختلفين في الفصل."
  }
 },
 {
  "id": "s05",
  "type": "class",
  "src": "deck slide 5 - good evening",
  "title": {
   "en": "Good evening",
   "ar": "مسا الخير"
  },
  "lead": {
   "en": "Good evening is what you say when you arrive in the evening. Answer it with Thank you when someone wishes you something. Practise: one of you says Good evening, the other answers Thank you, and then swap.",
   "ar": "Good evening بتتقال لما تدخل بالليل. ورد عليها بـ Thank you لما حد يتمنالك حاجة. اتمرنوا: واحد يقول Good evening والتاني يرد Thank you، وبعدين اتبادلوا."
  }
 },
 {
  "id": "s06",
  "type": "class",
  "src": "deck slide 6 - the hello conversation",
  "title": {
   "en": "Six pieces of a conversation",
   "ar": "ست قطع من محادثة"
  },
  "lead": {
   "en": "Six pieces: Hello / Hello / Nice to meet you / Yes / How about you? / Good bye. Put them in the order of the conversation and read it in pairs.",
   "ar": "ست قطع: Hello / Hello / Nice to meet you / Yes / How about you? / Good bye. رتبهم زي المحادثة واقراها في مجموعات اتنين."
  }
 },
 {
  "id": "s07",
  "type": "class",
  "src": "deck slide 7 - page 50",
  "title": {
   "en": "Page 50: good, yeah, bye",
   "ar": "صفحة ٥٠: good و yeah و bye"
  },
  "lead": {
   "en": "Book page 50. Short answers to How are you doing?: Pretty good, thanks. / Good. / Yeah. Then the goodbye: Yeah. Thanks. Bye. / Bye. Read the pair out loud, then do it with three people.",
   "ar": "الكتاب صفحة ٥٠. إجابات قصيرة على How are you doing?: Pretty good, thanks. / Good. / Yeah. وبعدين الوداع: Yeah. Thanks. Bye. / Bye. اقرا الزوجين بصوت عالي، وبعدين اعملها مع تلات أشخاص."
  }
 },
 {
  "id": "s08",
  "type": "game",
  "src": "deck slide 8 - put the conversation in order",
  "title": {
   "en": "Number the conversation 2 to 7",
   "ar": "رقّم المحادثة من ٢ لـ٧"
  },
  "lead": {
   "en": "The first line is given as number 1. Put the other six lines in order, 2 to 7. The pieces: How are you doing? / OK. / Hi. / Are you here for the concert? / Yeah, I am. How about you? / Yeah, me too.",
   "ar": "السطر الأول مكتوب رقم ١. رتب الستة الباقيين من ٢ لـ٧. القطع: How are you doing? / OK. / Hi. / Are you here for the concert? / Yeah, I am. How about you? / Yeah, me too."
  },
  "rules": {
   "en": "Type the line that comes in each place.",
   "ar": "اكتب السطر اللي بييجي في كل مكان."
  },
  "qs": [
   {
    "q": "Number 2",
    "a": "Hi.",
    "why": {
     "en": "A conversation opens with a greeting, and 'Hi.' is the greeting here.",
     "ar": "المحادثة بتتفتح بتحية، و'Hi.' هي التحية هنا."
    }
   },
   {
    "q": "Number 3",
    "a": "How are you doing?",
    "why": {
     "en": "After the greeting you ask how the person is.",
     "ar": "بعد التحية بتسأل عن حال الشخص."
    }
   },
   {
    "q": "Number 4",
    "a": "OK.",
    "why": {
     "en": "The answer to 'How are you doing?' is short: OK.",
     "ar": "الإجابة على 'How are you doing?' قصيرة: OK."
    }
   },
   {
    "q": "Number 5",
    "a": "Are you here for the concert?",
    "why": {
     "en": "Then the new question about why they are there.",
     "ar": "بعدها السؤال الجديد عن سبب وجودهم."
    }
   },
   {
    "q": "Number 6",
    "a": "Yeah, I am. How about you?",
    "why": {
     "en": "The answer, then the same question back.",
     "ar": "الإجابة، وبعدها نفس السؤال راجع."
    }
   },
   {
    "q": "Number 7",
    "a": "Yeah, me too.",
    "why": {
     "en": "The conversation closes when the second person agrees.",
     "ar": "المحادثة بتقفل لما التاني يوافق."
    }
   }
  ]
 },
 {
  "id": "s09",
  "type": "class",
  "src": "deck slide 9 - the progress chart",
  "title": {
   "en": "Unit 1 progress chart",
   "ar": "جدول تقدم الوحدة ١"
  },
  "lead": {
   "en": "The chart is a self-check. Read each line in Arabic first, then mark the box honestly: I can ... or I need to review how to ... The lines are: make statements with I'm (not), you're (not), we're (not); ask questions with Are you ...? and What's ...?; give answers with It's ...; say hello and good-bye; talk about names; use numbers 0 to 10; use How about you? and everyday expressions.",
   "ar": "الجدول تقييم لنفسك. اقرا كل سطر بالعربي الأول، وبعدين علّم المربع بصراحة: I can ... (أقدر) أو I need to review how to ... (محتاج أراجع إزاي). السطور: أعمل جمل بـ I'm (not) و you're (not) و we're (not)؛ أسأل بـ Are you ...? و What's ...?؛ أجاوب بـ It's ...؛ أسلّم وأودّع؛ أتكلم عن الأسماء؛ أستخدم الأرقام من ٠ لـ١٠؛ أستخدم How about you? والتعبيرات اليومية."
  }
 },
 {
  "id": "s10",
  "type": "game",
  "src": "deck slide 11 - where are these people",
  "title": {
   "en": "Where are these people?",
   "ar": "الناس دول فين؟"
  },
  "lead": {
   "en": "Look at the five pictures, numbered 1 to 5, and match each one with its sentence: He's at home. / They're in class. / She's at work. / They're at the library. / She's at the gym.",
   "ar": "بص على الخمس صور، مرقّمة من ١ لـ٥، وطابق كل واحدة مع جملتها: He's at home. / They're in class. / She's at work. / They're at the library. / She's at the gym."
  },
  "rules": {
   "en": "One sentence for each picture.",
   "ar": "جملة واحدة لكل صورة."
  },
  "qs": [
   {
    "q": "Picture 1",
    "a": "They're in class.",
    "why": {
     "en": "Picture 1 shows a class with more than one person.",
     "ar": "الصورة ١ فيها فصل وأكتر من شخص."
    }
   },
   {
    "q": "Picture 2",
    "a": "He's at home.",
    "why": {
     "en": "Picture 2 shows one man at home.",
     "ar": "الصورة ٢ فيها راجل واحد في البيت."
    }
   },
   {
    "q": "Picture 3",
    "a": "She's at the gym.",
    "why": {
     "en": "Picture 3 shows one woman at the gym.",
     "ar": "الصورة ٣ فيها ست واحدة في الجيم."
    }
   },
   {
    "q": "Picture 4",
    "a": "They're at the library.",
    "why": {
     "en": "Picture 4 shows more than one person at the library.",
     "ar": "الصورة ٤ فيها أكتر من شخص في المكتبة."
    }
   },
   {
    "q": "Picture 5",
    "a": "She's at work.",
    "why": {
     "en": "Picture 5 shows one woman at work.",
     "ar": "الصورة ٥ فيها ست واحدة في الشغل."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/eb1s5/s11-1.webp"
   }
  ]
 },
 {
  "id": "s11",
  "type": "class",
  "src": "deck slide 12 - listening time",
  "title": {
   "en": "Listening time",
   "ar": "وقت السماع"
  },
  "lead": {
   "en": "Play the recording once. Answer two things before anything else: how many people are in the conversation, and where are they. Then say what you heard that told you.",
   "ar": "شغّل التسجيل مرة. جاوب حاجتين قبل أي حاجة: كام واحد في المحادثة، وهما فين. وبعدين قول إيه اللي سمعته وقالك."
  },
  "audio": "eb1s5-track1.mp3"
 },
 {
  "id": "s12",
  "type": "game",
  "src": "deck slide 13 - where is everybody",
  "title": {
   "en": "Where is everybody?",
   "ar": "كل واحد فين؟"
  },
  "lead": {
   "en": "Play the recording again and answer the four questions. Every answer is in what you hear.",
   "ar": "شغّل التسجيل تاني وجاوب الأربع أسئلة. كل إجابة في اللي بتسمعه."
  },
  "rules": {
   "en": "One answer for each question.",
   "ar": "إجابة واحدة لكل سؤال."
  },
  "qs": [
   {
    "q": "Where's Hiroki?",
    "a": "He's not here. Maybe he's at work.",
    "why": {
     "en": "The speaker asks if he is here, and the answer is no, maybe he's at work.",
     "ar": "السؤال هل هو هنا، والإجابة لا، يمكن في الشغل."
    }
   },
   {
    "q": "Where's Ellen?",
    "a": "She's sick.",
    "why": {
     "en": "The other speaker says: I think she's sick.",
     "ar": "التاني بيقول: I think she's sick."
    }
   },
   {
    "q": "Where are Carmen and Susana?",
    "a": "They're in the cafeteria.",
    "why": {
     "en": "The answer is: no, they're in the cafeteria, they're late again.",
     "ar": "الإجابة: no, they're in the cafeteria, they're late again."
    }
   },
   {
    "q": "Where's Nick?",
    "a": "He's over there, asleep.",
    "why": {
     "en": "The last line is: he's over there, I think he's asleep.",
     "ar": "آخر سطر: he's over there, I think he's asleep."
    }
   }
  ],
  "audio": "eb1s5-track1.mp3"
 },
 {
  "id": "s13",
  "type": "class",
  "src": "deck slide 14 - shadowing",
  "title": {
   "en": "Shadowing",
   "ar": "الترديد المتزامن"
  },
  "lead": {
   "en": "Play the recording and shadow it: say each line at the same time as the speaker, not after them. Do it twice, then read the conversation with a partner, one of you each speaker.",
   "ar": "شغّل التسجيل وردد معاه: قول كل سطر في نفس وقت المتحدث، مش بعده. اعملها مرتين، وبعدين اقرا المحادثة مع زميلك، واحد لكل متحدث."
  },
  "audio": "eb1s5-track1.mp3"
 },
 {
  "id": "s14",
  "type": "class",
  "src": "deck slide 15 - listen and read",
  "title": {
   "en": "Listen and read: four new words",
   "ar": "اتسمع واقرا: أربع كلمات جديدة"
  },
  "lead": {
   "en": "Four new words before you read: late, a cafeteria, sick, asleep. Read the conversation on the page while the recording plays, then find the four words in it and say who they are about.",
   "ar": "أربع كلمات جديدة قبل ما تقرا: late (متأخر) و cafeteria (كانتين) و sick (عيان) و asleep (نايم). اقرا المحادثة في الصفحة والتسجيل شغال، وبعدين لاقي الكلمات الأربع فيها وقول عن مين."
  },
  "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "A: Where's Hiroki? Is he here today?"}], "size": 15, "hangs": false}, {"runs": [{"t": "B: No, he's not. Maybe he's at work."}], "size": 15, "hangs": false}, {"runs": [{"t": "A: Okay. How about Ellen?"}], "size": 15, "hangs": false}, {"runs": [{"t": "B: I don't know. I think she's sick."}], "size": 15, "hangs": false}, {"runs": [{"t": "A: Oh, okay. Are Carmen and Susanna here?"}], "size": 15, "hangs": false}, {"runs": [{"t": "B: No, they're in the cafeteria. They're late again."}], "size": 15, "hangs": false}, {"runs": [{"t": "A: Okay. And Nick?"}], "size": 15, "hangs": false}, {"runs": [{"t": "B: He's over there. I think he's asleep."}], "size": 15, "hangs": false}]}],
  "audio": "eb1s5-track1.mp3"
 },
 {
  "id": "s15",
  "type": "class",
  "src": "deck slide 16 - listen and read again",
  "title": {
   "en": "Listen and read again",
   "ar": "اتسمع واقرا تاني"
  },
  "lead": {
   "en": "The same conversation, read once more, this time in pairs without the recording: one of you asks, one answers, then swap.",
   "ar": "نفس المحادثة، اقراها مرة كمان، المرة دي في مجموعات اتنين من غير التسجيل: واحد يسأل وواحد يجاوب، وبعدين اتبادلوا."
  }
 },
 {
  "id": "s16",
  "type": "class",
  "src": "deck slide 17 - is or are",
  "title": {
   "en": "is, are, isn't, aren't",
   "ar": "is و are و isn't و aren't"
  },
  "lead": {
   "en": "Fill the gaps in the book exercise with is, are, isn't or aren't. The rule: he, she, it take is; you, we, they take are; isn't and aren't make it negative. The slide prints the answers split letter by letter with no numbering, so use the book itself for the sentences and check each one against the rule.",
   "ar": "كمّل الفراغات في تمرين الكتاب بـ is أو are أو isn't أو aren't. القاعدة: he و she و it بياخدوا is؛ و you و we و they بياخدوا are؛ و isn't و aren't للنفي. السلايد كاتب الإجابات حرف حرف من غير ترقيم، فاستخدم الكتاب نفسه للجمل وراجع كل واحدة على القاعدة."
  }
 },
 {
  "id": "s17",
  "type": "class",
  "src": "deck slide 18 - who is in class",
  "title": {
   "en": "Who is in class and who is absent?",
   "ar": "مين في الفصل ومين غايب؟"
  },
  "lead": {
   "en": "It is the next day. Play the recording and decide for each student: in class or absent. Then say where each one is.",
   "ar": "النهاردة اليوم اللي بعده. شغّل التسجيل وقرر لكل طالب: في الفصل ولا غايب. وبعدين قول كل واحد فين."
  },
  "audio": "eb1s5-track2.mp3"
 },
 {
  "id": "s18",
  "type": "game",
  "src": "deck slide 18 - in class or absent",
  "title": {
   "en": "The next day: where is everybody?",
   "ar": "اليوم اللي بعده: كل واحد فين؟"
  },
  "lead": {
   "en": "Answer from the recording. Every answer is said out loud in the conversation.",
   "ar": "جاوب من التسجيل. كل إجابة بتتقال في المحادثة."
  },
  "rules": {
   "en": "One answer for each person.",
   "ar": "إجابة واحدة لكل شخص."
  },
  "qs": [
   {
    "q": "Ellen",
    "a": "She is at the library.",
    "why": {
     "en": "Ellen is not here; the answer is: I think she's at the library.",
     "ar": "إلين مش هنا؛ الإجابة: I think she's at the library."
    }
   },
   {
    "q": "Carmen",
    "a": "She is absent today. She is at work.",
    "why": {
     "en": "The line is: Carmen's absent today, she's at work.",
     "ar": "السطر: Carmen's absent today, she's at work."
    }
   },
   {
    "q": "Hiroki",
    "a": "He is in class. He is asleep.",
    "why": {
     "en": "The line is: no, he's not absent, he's over there, I think he's asleep.",
     "ar": "السطر: no, he's not absent, he's over there, I think he's asleep."
    }
   },
   {
    "q": "Allison",
    "a": "She is in class, and she is sick.",
    "why": {
     "en": "Allison answers: I'm right here, miss Nelson. I'm sick today.",
     "ar": "أليسون بترد: I'm right here, miss Nelson. I'm sick today."
    }
   }
  ],
  "audio": "eb1s5-track2.mp3"
 },
 {
  "id": "s19",
  "type": "class",
  "src": "deck slide 19 - listen and match",
  "title": {
   "en": "Listen and match",
   "ar": "اتسمع وطابق"
  },
  "lead": {
   "en": "Play the recording again and match each name with the place or state the book gives you. Check your matches with your partner before you move on.",
   "ar": "شغّل التسجيل تاني وطابق كل اسم مع المكان أو الحالة اللي الكتاب بيديها. راجع مطابقاتك مع زميلك قبل ما تكمل."
  },
  "audio": "eb1s5-track2.mp3"
 },
 {
  "id": "s20",
  "type": "class",
  "src": "deck slide 20 - where are you now",
  "title": {
   "en": "Where are you now?",
   "ar": "انت فين دلوقتي؟"
  },
  "lead": {
   "en": "Answer out loud, one at a time: Where are you now? Where's your brother? Where's your best friend now? Where are your sisters? What about your father? Use He's / She's / They're plus at home, at work, at school, in class.",
   "ar": "جاوب بصوت عالي، واحد واحد: Where are you now? Where's your brother? Where's your best friend now? Where are your sisters? What about your father? استخدم He's / She's / They're وبعدهم at home أو at work أو at school أو in class."
  }
 },
 {
  "id": "s21",
  "type": "class",
  "src": "deck slides 21 to 34 - things in the classroom",
  "title": {
   "en": "Things in the classroom",
   "ar": "حاجات في الفصل"
  },
  "lead": {
   "en": "Fourteen pictures, each with its word printed under it. Read each word out loud, say its meaning in Arabic, then say it with a or an. The pictures come in the deck's order; the recording on the next card reads the same list, so use it to check the words you are not sure of.",
   "ar": "أربعتاشر صورة، وكل واحدة مكتوب تحتها اسمها. اقرا كل كلمة بصوت عالي، وقول معناها بالعربي، وبعدين قولها مع a أو an. الصور بترتيب الديك، والتسجيل في الكارت اللي بعده بيقرا نفس القايمة، فاستخدمه تراجع الكلمات اللي مش متأكد منها."
  },
  "pics": [
   {
    "file": "deck/eb1s5/s21-1.webp"
   },
   {
    "file": "deck/eb1s5/s22-1.webp"
   },
   {
    "file": "deck/eb1s5/s23-1.webp"
   },
   {
    "file": "deck/eb1s5/s24-1.webp"
   },
   {
    "file": "deck/eb1s5/s25-1.webp"
   },
   {
    "file": "deck/eb1s5/s26-1.webp"
   },
   {
    "file": "deck/eb1s5/s27-1.webp"
   },
   {
    "file": "deck/eb1s5/s28-1.webp"
   },
   {
    "file": "deck/eb1s5/s29-1.webp"
   },
   {
    "file": "deck/eb1s5/s30-1.webp"
   },
   {
    "file": "deck/eb1s5/s31-1.webp"
   },
   {
    "file": "deck/eb1s5/s32-1.webp"
   },
   {
    "file": "deck/eb1s5/s33-1.webp"
   },
   {
    "file": "deck/eb1s5/s34-1.webp"
   }
  ]
 },
 {
  "id": "s22",
  "type": "game",
  "src": "deck slide 35 - a or an",
  "title": {
   "en": "a or an",
   "ar": "a ولا an"
  },
  "lead": {
   "en": "The sixteen classroom words, in the order the recording reads them. Type a or an for each one. The rule: a before a consonant sound, an before a vowel sound.",
   "ar": "الستاشر كلمة بتاعة الفصل، بترتيب ما التسجيل بيقراها. اكتب a أو an لكل واحدة. القاعدة: a قبل الصوت الساكن، و an قبل الصوت المتحرك."
  },
  "rules": {
   "en": "Type a or an.",
   "ar": "اكتب a أو an."
  },
  "qs": [
   {
    "q": "___ water bottle",
    "a": "a",
    "why": {
     "en": "W is a consonant sound.",
     "ar": "W صوت ساكن."
    }
   },
   {
    "q": "___ notebook",
    "a": "a",
    "why": {
     "en": "N is a consonant sound.",
     "ar": "N صوت ساكن."
    }
   },
   {
    "q": "___ English book",
    "a": "an",
    "why": {
     "en": "English starts with the vowel sound E.",
     "ar": "English بتبدأ بصوت متحرك E."
    }
   },
   {
    "q": "___ cell phone",
    "a": "a",
    "why": {
     "en": "C is a consonant sound.",
     "ar": "C صوت ساكن."
    }
   },
   {
    "q": "___ pen",
    "a": "a",
    "why": {
     "en": "P is a consonant sound.",
     "ar": "P صوت ساكن."
    }
   },
   {
    "q": "___ pencil",
    "a": "a",
    "why": {
     "en": "P is a consonant sound.",
     "ar": "P صوت ساكن."
    }
   },
   {
    "q": "___ eraser",
    "a": "an",
    "why": {
     "en": "Eraser starts with the vowel sound E.",
     "ar": "Eraser بتبدأ بصوت متحرك E."
    }
   },
   {
    "q": "___ watch",
    "a": "a",
    "why": {
     "en": "W is a consonant sound.",
     "ar": "W صوت ساكن."
    }
   },
   {
    "q": "___ umbrella",
    "a": "an",
    "why": {
     "en": "Umbrella starts with the vowel sound U.",
     "ar": "Umbrella بتبدأ بصوت متحرك U."
    }
   },
   {
    "q": "___ wallet",
    "a": "a",
    "why": {
     "en": "W is a consonant sound.",
     "ar": "W صوت ساكن."
    }
   },
   {
    "q": "___ bag",
    "a": "a",
    "why": {
     "en": "B is a consonant sound.",
     "ar": "B صوت ساكن."
    }
   },
   {
    "q": "___ laptop",
    "a": "a",
    "why": {
     "en": "L is a consonant sound.",
     "ar": "L صوت ساكن."
    }
   },
   {
    "q": "___ online dictionary",
    "a": "an",
    "why": {
     "en": "Online starts with the vowel sound O.",
     "ar": "Online بتبدأ بصوت متحرك O."
    }
   },
   {
    "q": "___ highlighter",
    "a": "a",
    "why": {
     "en": "H is a consonant sound.",
     "ar": "H صوت ساكن."
    }
   },
   {
    "q": "___ snack",
    "a": "a",
    "why": {
     "en": "S is a consonant sound.",
     "ar": "S صوت ساكن."
    }
   },
   {
    "q": "___ book",
    "a": "a",
    "why": {
     "en": "B is a consonant sound.",
     "ar": "B صوت ساكن."
    }
   }
  ],
  "audio": "eb1s5-track3.mp3"
 },
 {
  "id": "s23",
  "type": "class",
  "src": "deck slide 35 - listen and repeat",
  "title": {
   "en": "Listen and repeat the sixteen words",
   "ar": "اتسمع وكرر الستاشر كلمة"
  },
  "lead": {
   "en": "Play the recording and repeat each word after the speaker. Then close your eyes and say as many as you can from memory, in the same order.",
   "ar": "شغّل التسجيل وكرر كل كلمة بعد المتحدث. وبعدين اقفل عينك وقول أكتر عدد تقدر عليه من الذاكرة، بنفس الترتيب."
  },
  "audio": "eb1s5-track3.mp3"
 },
 {
  "id": "s24",
  "type": "class",
  "src": "deck slide 36 - the Laura conversation",
  "title": {
   "en": "Now listen to the conversation",
   "ar": "اتسمع المحادثة"
  },
  "lead": {
   "en": "Play the conversation once and answer two things: how many people are in it, and where are they. The two new words: headphones and keys.",
   "ar": "شغّل المحادثة مرة وجاوب حاجتين: كام واحد فيها، وهما فين. الكلمتين الجديدتين: headphones (هيدفون) و keys (مفاتيح)."
  },
  "blocks": [{"kind": "text", "paras": [{"runs": [{"t": "A: What's this? Laura, is this your cell phone?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Laura: Yes, it is. Thanks."}], "size": 15, "hangs": false}, {"runs": [{"t": "Laura: Oh, and these are my headphones."}], "size": 15, "hangs": false}, {"runs": [{"t": "A: They're cool."}], "size": 15, "hangs": false}, {"runs": [{"t": "Laura: Okay. See you tomorrow."}], "size": 15, "hangs": false}, {"runs": [{"t": "A: Wait. Is this your bag?"}], "size": 15, "hangs": false}, {"runs": [{"t": "Laura: Yeah. And are these your keys?"}], "size": 15, "hangs": false}, {"runs": [{"t": "A: Yeah, they are."}], "size": 15, "hangs": false}, {"runs": [{"t": "Laura: Wait. My sunglasses."}], "size": 15, "hangs": false}, {"runs": [{"t": "A: They're on your head."}], "size": 15, "hangs": false}]}],
  "audio": "eb1s5-track4.mp3"
 },
 {
  "id": "s25",
  "type": "game",
  "src": "deck slide 37 - Laura's sunglasses",
  "title": {
   "en": "What did Laura forget?",
   "ar": "لورا نسيت إيه؟"
  },
  "lead": {
   "en": "Play the conversation again and answer. Then find the line that proves it.",
   "ar": "شغّل المحادثة تاني وجاوب. وبعدين لاقي السطر اللي بيثبت كده."
  },
  "rules": {
   "en": "One answer for each question.",
   "ar": "إجابة واحدة لكل سؤال."
  },
  "qs": [
   {
    "q": "What did Laura forget?",
    "a": "Her sunglasses",
    "why": {
     "en": "She says: wait, my sunglasses.",
     "ar": "بتقول: wait, my sunglasses."
    }
   },
   {
    "q": "Where are her sunglasses?",
    "a": "On her head",
    "why": {
     "en": "The answer is: they're on your head.",
     "ar": "الإجابة: they're on your head."
    }
   },
   {
    "q": "Which things are Laura's?",
    "a": "Her cell phone, her headphones, her bag and her keys",
    "why": {
     "en": "He asks about the cell phone, the bag and the keys, and she says the headphones are hers.",
     "ar": "بيسأل عن الموبايل والشنطة والمفاتيح، وهي بتقول إن الهيدفون بتاعها."
    }
   }
  ],
  "audio": "eb1s5-track4.mp3"
 },
 {
  "id": "s26",
  "type": "game",
  "src": "deck slide 38 - group 13",
  "title": {
   "en": "Group 13: the ID card conversation",
   "ar": "المجموعة ١٣: محادثة الكارت"
  },
  "lead": {
   "en": "Seven questions. The phone number and email are fake on purpose: use fake ones too.",
   "ar": "سبعة أسئلة. رقم التليفون والإيميل مزيفين بالقصد: استخدم انت كمان أرقام مزيفة."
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
    "a": "My teacher's name is Mrs. Roberts.",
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
    "q": "How are you doing?",
    "a": "Pretty good, thanks.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Are you in class now?",
    "a": "Yes, I am.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   }
  ]
 },
 {
  "id": "s27",
  "type": "game",
  "src": "deck slide 39 - group 14",
  "title": {
   "en": "Group 14: where are you now?",
   "ar": "المجموعة ١٤: انت فين دلوقتي؟"
  },
  "lead": {
   "en": "Eight questions. Watch the verb: Where is takes one person, Where are takes more than one.",
   "ar": "تمانية أسئلة. خد بالك من الفعل: Where is لشخص واحد، و Where are لأكتر من واحد."
  },
  "rules": {
   "en": "Answer in a full sentence.",
   "ar": "جاوب بجملة كاملة."
  },
  "qs": [
   {
    "q": "Where are you now?",
    "a": "I am in class now.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Where is your brother now?",
    "a": "My brother is at home now.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Where is your best friend now?",
    "a": "My best friend is at home now.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Where is your sister now?",
    "a": "My sister is at school now.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Where is your father now?",
    "a": "My father is at work now.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Where is your mother now?",
    "a": "My mother is at home now.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Where are your friends now?",
    "a": "My friends are in class now.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Where is your teacher now?",
    "a": "My teacher is in class now.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   }
  ]
 },
 {
  "id": "s28",
  "type": "game",
  "src": "deck slide 40 - group 15",
  "title": {
   "en": "Group 15: Laura's sunglasses",
   "ar": "المجموعة ١٥: نضارة لورا"
  },
  "lead": {
   "en": "Seven questions about the Laura conversation and your own things. Answer, then ask the question back.",
   "ar": "سبعة أسئلة عن محادثة لورا وعن حاجاتك انت. جاوب، وبعدين اسأل السؤال راجع."
  },
  "rules": {
   "en": "Answer in a full sentence.",
   "ar": "جاوب بجملة كاملة."
  },
  "qs": [
   {
    "q": "Where are her sunglasses?",
    "a": "Her sunglasses are in the classroom.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Where is Laura now?",
    "a": "Laura is in class now.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "What is in your bag?",
    "a": "A book and a pen are in my bag.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Is it a pen?",
    "a": "Yes, it is. It is a pen.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Where is your pen now?",
    "a": "My pen is in my bag now.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Where are your books now?",
    "a": "My books are in my bag now.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   },
   {
    "q": "Are you in class now?",
    "a": "Yes, I am.",
    "why": {
     "en": "A model answer. Your own answer is different and also correct.",
     "ar": "إجابة نموذجية. إجابتك مختلفة وصح برضه."
    }
   }
  ]
 },
 {
  "id": "s29",
  "type": "class",
  "src": "deck slide 41 - how we run the pairs",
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
  "id": "s30",
  "type": "class",
  "src": "deck slide 42 - writing task",
  "title": {
   "en": "Writing task: where are you, what is in your bag",
   "ar": "مهمة كتابة: انت فين، وإيه اللي في شنطتك"
  },
  "lead": {
   "en": "Homework writing: three to five short sentences about where you are and what is in your bag. Start like this: I am at school now. My pen is in my bag. Helpful words: at home, at school, in class, bag, pen, book. Bring it next session.",
   "ar": "واجب كتابة: تلات لخمس جمل قصيرة عن انت فين وإيه اللي في شنطتك. ابدأ كده: I am at school now. My pen is in my bag. كلمات مساعدة: at home و at school و in class و bag و pen و book. هاتهم الجلسة الجاية."
  }
 }
];

window.PRACTICE = {
 pass: 0.7,
 draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 vIntro: { en: 'Word questions', ar: 'أسئلة الكلمات' },
 gBody: { en: 'Every question here tests grammar only: is and are, isn\'t and aren\'t, a and an, and the little word before a place. One short line each. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس القواعد فقط: is وare وisn\'t وaren\'t و a و an، وحرف الجر قبل المكان. كل سؤال سطر قصير، وتظهر الإجابات والأسباب بعد الإرسال.' },
 vBody: { en: 'Every question here tests words only: where, now, brother, at home, pen, umbrella, and the answers people use. The key and the reason come after you submit.', ar: 'كل سؤال هنا يقيس الكلمات فقط: where و now و brother و at home و pen و umbrella، والإجابات اللي الناس بتستخدمها. تظهر الإجابات والأسباب بعد الإرسال.' },
 items: [
 { id: 'g1', kind: 'mc', ctx: { en: 'About you', ar: 'عنك' }, q: 'Where ______ you now?', o: ['are', 'is', 'am', 'be'], a: 0,
 why: { en: 'you takes are: Where are you now?', ar: 'you تأخذ are: Where are you now؟' } },
 { id: 'g2', kind: 'mc', ctx: { en: 'About your brother', ar: 'عن أخوك' }, q: 'Where ______ your brother now?', o: ['is', 'are', 'am', 'be'], a: 0,
 why: { en: 'One person takes is.', ar: 'شخص واحد يأخذ is.' } },
 { id: 'g3', kind: 'mc', ctx: { en: 'Two classmates', ar: 'زميلان' }, q: 'Carmen and Suzanna ______ in the cafeteria.', o: ['are', 'is', 'am', 'be'], a: 0,
 why: { en: 'Two people take are.', ar: 'اتنين يأخذون are.' } },
 { id: 'g4', kind: 'mc', ctx: { en: 'A short answer', ar: 'إجابة قصيرة' }, q: 'Is Hiroki here today? — No, he ______.', o: ['isn\'t', 'aren\'t', 'am not', 'not is'], a: 0,
 why: { en: 'he is not = he isn\'t.', ar: 'he is not = he isn\'t.' } },
 { id: 'g5', kind: 'mc', ctx: { en: 'A short answer', ar: 'إجابة قصيرة' }, q: 'Are they in class? — No, they ______.', o: ['aren\'t', 'isn\'t', 'am not', 'not are'], a: 0,
 why: { en: 'they are not = they aren\'t.', ar: 'they are not = they aren\'t.' } },
 { id: 'g6', kind: 'mc', ctx: { en: 'In your bag', ar: 'في شنطتك' }, q: 'It\'s ______ umbrella.', o: ['an', 'a', 'the', 'two'], a: 0,
 why: { en: 'umbrella starts with a vowel sound, so an.', ar: 'umbrella تبدأ بصوت متحرك، فنقول an.' } },
 { id: 'g7', kind: 'mc', ctx: { en: 'On the desk', ar: 'على المكتب' }, q: 'It\'s ______ pen.', o: ['a', 'an', 'the', 'some'], a: 0,
 why: { en: 'pen starts with a consonant sound, so a.', ar: 'pen تبدأ بصوت ساكن، فنقول a.' } },
 { id: 'g8', kind: 'mc', ctx: { en: 'At home', ar: 'في البيت' }, q: 'My brother is ______ home now.', o: ['at', 'in', 'on', 'to'], a: 0,
 why: { en: 'The fixed phrase is at home.', ar: 'التعبير الثابت هو at home.' } },

 { id: 'v1', kind: 'mc', ctx: { en: 'A question', ar: 'سؤال' }, q: '______ are you now?', o: ['Where', 'What', 'Who', 'How'], a: 0,
 why: { en: 'Where asks about a place.', ar: 'Where تسأل عن المكان.' } },
 { id: 'v2', kind: 'mc', ctx: { en: 'Right now', ar: 'دلوقتي' }, q: 'I am in class ______.', o: ['now', 'no', 'not', 'know'], a: 0,
 why: { en: 'now means at this moment.', ar: 'now معناها في هذه اللحظة.' } },
 { id: 'v3', kind: 'mc', ctx: { en: 'Your family', ar: 'عيلتك' }, q: 'My ______ is at home now.', o: ['brother', 'umbrella', 'pen', 'class'], a: 0,
 why: { en: 'A brother is a person; an umbrella and a pen are things.', ar: 'brother شخص، وumbrella وpen أشياء.' } },
 { id: 'v4', kind: 'mc', ctx: { en: 'In your bag', ar: 'في شنطتك' }, q: 'I write with a ______.', o: ['pen', 'umbrella', 'book', 'bag'], a: 0,
 why: { en: 'You write with a pen.', ar: 'بتكتب بقلم.' } },
 { id: 'v5', kind: 'mc', ctx: { en: 'When it rains', ar: 'لما تمطر' }, q: 'When it rains, I open my ______.', o: ['umbrella', 'pen', 'book', 'ID card'], a: 0,
 why: { en: 'An umbrella keeps the rain off you.', ar: 'الشمسية بتحميك من المطر.' } },
 { id: 'v6', kind: 'mc', ctx: { en: 'At the library', ar: 'في المكتبة' }, q: 'A person who pays to join a library is a ______.', o: ['member', 'teacher', 'student', 'card'], a: 0,
 why: { en: 'The man asks "Are you a member of the library?"', ar: 'الموظف يسأل "Are you a member of the club؟"' } },
 { id: 'v7', kind: 'mc', ctx: { en: 'On a form', ar: 'في استمارة' }, q: 'Mark\'s middle ______ is A.', o: ['initial', 'name', 'number', 'address'], a: 0,
 why: { en: 'A middle initial is one letter.', ar: 'الـ middle initial حرف واحد.' } },
 { id: 'v8', kind: 'mc', ctx: { en: 'A greeting', ar: 'تحية' }, q: 'How are you doing? — ______', o: ['Pretty good, thanks.', 'It\'s a pen.', 'At home.', 'Yes, I am.'], a: 0,
 why: { en: 'How are you doing? is answered with Pretty good, thanks.', ar: 'How are you doing؟ يُجاب عنها بـ Pretty good, thanks.' } }
 ]
};

/* ---------- 3. LISTENING ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: at the lost property desk",
  "ar": "الاستماع: عند مكتب المفقودات"
 },
 "sub": {
  "en": "A new conversation, then five questions.",
  "ar": "محادثة جديدة، ثم خمسة أسئلة."
 },
 "lead": {
  "en": "A woman has lost her bag at a station and asks where it is. It is not the conversation from the lecture: new people, new place, the same English.",
  "ar": "ست ضيّعت شنطتها في المحطة وتسأل هي فين. هذه ليست محادثة الشرح: أشخاص جدد ومكان جديد، ونفس الإنجليزية."
 },
 "src": {
  "en": "Written for this session, using where is / where are and a/an from the lecture.",
  "ar": "مكتوبة لهذه الجلسة، وتستخدم Where is و Where are و a و an من الشرح."
 },
 "pass": 0.6,
 "people": {
  "Dina": {
   "en": "Dina",
   "ar": "دينا"
  },
  "Hany": {
   "en": "Hany",
   "ar": "هاني"
  }
 },
 "points": [
  {
   "head": {
    "en": "Before you listen",
    "ar": "قبل أن تستمع"
   },
   "body": {
    "en": "Listen for three things: what the bag looks like, where it is, and what is inside it.",
    "ar": "استمع لتلاتة أشياء: الشنطة شكلها إيه، وهي فين، وإيه اللي جواها."
   },
   "phrase": "Is there a name inside?",
   "line": "l4",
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
    "en": "\"Is there a\" runs together as /ɪz ðərə/, and the question rises on \"inside\".",
    "ar": "«Is there a» بتتقال /ɪz ðərə/، والسؤال بيطلع عند inside."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "eb1s5-talk.mp3",
  "note": {
   "en": "Play it twice before the questions.",
   "ar": "شغّلها مرتين قبل الأسئلة."
  },
  "lines": [
   {
    "id": "l1",
    "start": 0,
    "end": 2.84,
    "who": "Hany",
    "text": "Good morning. I lost my bag.",
    "ar": "صباح الخير. أنا ضيّعت شنطتي.",
    "tip": {
     "en": "Good morning flat, then lost is stressed.",
     "ar": "Good morning بلا نبر، والنبر على lost."
    }
   },
   {
    "id": "l2",
    "start": 3.09,
    "end": 4.65,
    "who": "Dina",
    "text": "What colour is it?",
    "ar": "لونها إيه؟",
    "tip": {
     "en": "The question rises on colour.",
     "ar": "السؤال يرتفع على colour."
    }
   },
   {
    "id": "l3",
    "start": 4.9,
    "end": 8.7,
    "who": "Hany",
    "text": "It is black, and it is very old.",
    "ar": "لونها أسود، وهي قديمة جداً.",
    "tip": {
     "en": "Two short sentences, falling at the end.",
     "ar": "جملتان قصيرتان تنزلان في النهاية."
    }
   },
   {
    "id": "l4",
    "start": 8.95,
    "end": 10.99,
    "who": "Dina",
    "text": "Is there a name inside?",
    "ar": "في اسم جواها؟",
    "tip": {
     "en": "Rise on inside.",
     "ar": "ارفع صوتك على inside."
    }
   },
   {
    "id": "l5",
    "start": 11.24,
    "end": 17.28,
    "who": "Hany",
    "text": "Yes. There is a pen and a book, and my ID card.",
    "ar": "أيوه. في قلم وكتاب، وكارت هويتي.",
    "tip": {
     "en": "List them slowly, with a small stop between.",
     "ar": "اذكرهم ببطء، مع وقفة صغيرة بينهم."
    }
   },
   {
    "id": "l6",
    "start": 17.53,
    "end": 20.57,
    "who": "Dina",
    "text": "Here it is. It is under the desk.",
    "ar": "أهي. هي تحت المكتب.",
    "tip": {
     "en": "Stress HERE and UNDER.",
     "ar": "شدّد على HERE و UNDER."
    }
   },
   {
    "id": "l7",
    "start": 20.82,
    "end": 22.9,
    "who": "Hany",
    "text": "Thank you very much!",
    "ar": "شكراً جزيلاً!",
    "tip": {
     "en": "Warm, and falling at the end.",
     "ar": "دافئة وتنزل في النهاية."
    }
   },
   {
    "id": "l8",
    "start": 23.15,
    "end": 25.71,
    "who": "Dina",
    "text": "You are welcome. Have a good day.",
    "ar": "على الرحب والسعة. يوم سعيد.",
    "tip": {
     "en": "One block, then a small fall on day.",
     "ar": "كتلة واحدة، ثم نزول صغير على day."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "item": "where",
   "q": {
    "en": "What does the man want?",
    "ar": "الراجل عايز إيه؟"
   },
   "o": [
    "His bag back",
    "A new book",
    "A ticket",
    "A pen"
   ],
   "a": 0,
   "why": {
    "en": "He says \"I lost my bag\" first, and she finds it under the desk.",
    "ar": "هو بيقول «I lost my bag» في الأول، وهي بتلاقيها تحت المكتب."
   }
  },
  {
   "id": "q2",
   "item": "colour",
   "q": {
    "en": "What colour is the bag?",
    "ar": "ما لون الشنطة؟"
   },
   "o": [
    "Black",
    "Brown",
    "Blue",
    "White"
   ],
   "a": 0,
   "why": {
    "en": "Hany says \"It is black.\"",
    "ar": "هاني يقول \"It is black.\""
   }
  },
  {
   "id": "q3",
   "item": "inside",
   "q": {
    "en": "What is inside the bag?",
    "ar": "ماذا يوجد داخل الشنطة؟"
   },
   "o": [
    "A pen, a book and an ID card",
    "A pen and an umbrella",
    "A book and a phone",
    "An ID card only"
   ],
   "a": 0,
   "why": {
    "en": "He says \"There is a pen and a book, and my ID card.\"",
    "ar": "يقول \"There is a pen and a book, and my ID card.\""
   }
  },
  {
   "id": "q4",
   "item": "where2",
   "q": {
    "en": "Where is the bag?",
    "ar": "أين الشنطة؟"
   },
   "o": [
    "Under the desk",
    "On the desk",
    "In the car",
    "In the cafeteria"
   ],
   "a": 0,
   "why": {
    "en": "Dina says \"It is under the desk.\"",
    "ar": "دينا تقول \"It is under the desk.\""
   }
  },
  {
   "id": "q5",
   "item": "who",
   "q": {
    "en": "What does the man say about the bag?",
    "ar": "الراجل بيقول إيه عن الشنطة؟"
   },
   "o": [
    "It is black and very old",
    "It is new and light",
    "It is brown and small",
    "It is blue and heavy"
   ],
   "a": 0,
   "why": {
    "en": "He says: \"It is black, and it is very old.\"",
    "ar": "هو بيقول: «It is black, and it is very old»."
   }
  }
 ]
};
window.READING = {
 pass: 0.6,
 title: { en: 'Where is my bag?', ar: 'شنطتي فين؟' },
 text: [
 'Samir is at school. It is nine in the morning and he is in class.',
 'He looks in his bag. There is a pen and a book, but there is no pencil case.',
 'He says to his teacher, I am sorry. My pencil case is not here. Where is it?',
 'The teacher says, Is it in your other bag? Samir says, No, it is not.',
 'A boy at the back of the class says, It is under your chair!',
 'Samir looks under the chair. The pencil case is there, with two pens and an eraser.',
 'Samir says, Thank you! It is here. I am happy now.'
 ],
 textAr: [
 'سمير في المدرسة. الساعة تسعة الصبح وهو في الفصل.',
 'يبص في شنطته. في قلم وكتاب، بس مفيش مقلمة.',
 'يقول لمدرّسه: أنا آسف. مقلمتي مش هنا. هي فين؟',
 'المدرّس يقول: هي في شنطتك التانية؟ سمير يقول: لا، مش فيها.',
 'ولد في آخر الفصل يقول: هي تحت الكرسي بتاعك!',
 'سمير يبص تحت الكرسي. المقلمة هناك، ومعاها قلمين وأستيكة.',
 'سمير يقول: شكراً! هي هنا. أنا مبسوط دلوقتي.'
 ],
 qs: [
 { id: 'r1', q: 'Where is Samir?', qAr: 'أين سمير؟', o: ['In class at school', 'At home', 'At the library', 'At the clinic'], a: 0,
 why: { en: 'The text says "he is in class" at school.', ar: 'النص يقول إنه في الفصل في المدرسة.' } },
 { id: 'r2', q: 'What is missing?', qAr: 'ما الشيء الناقص؟', o: ['His pencil case', 'His book', 'His bag', 'His pen'], a: 0,
 why: { en: 'The text says "there is no pencil case".', ar: 'النص يقول إن مفيش مقلمة.' } },
 { id: 'r3', q: 'Where is the pencil case?', qAr: 'أين المقلمة؟', o: ['Under the chair', 'In the other bag', 'On the desk', 'In the teacher\'s bag'], a: 0,
 why: { en: 'A boy says "It is under your chair!" and it is there.', ar: 'ولد يقول إنها تحت الكرسي، وهي فعلاً هناك.' } },
 { id: 'r4', q: 'What is in the pencil case?', qAr: 'ماذا يوجد في المقلمة؟', o: ['Two pens and an eraser', 'A pen and a book', 'An ID card', 'A phone'], a: 0,
 why: { en: 'The text says "with two pens and an eraser".', ar: 'النص يقول إن معاها قلمين وأستيكة.' } },
 { id: 'r5', q: 'How does Samir feel at the end?', qAr: 'كيف يشعر سمير في النهاية؟', o: ['Happy', 'Sad', 'Angry', 'Tired'], a: 0,
 why: { en: 'He says "I am happy now."', ar: 'يقول "I am happy now."' } }
 ],
 personal: { minWords: 10, en: 'Write two sentences: where you are now, and what is in your bag.', ar: 'اكتب جملتين: أنت فين دلوقتي، وإيه اللي في شنطتك.' },
 personalHint: { en: 'Your teacher will read this.', ar: 'معلمك سيقرأ هذا.' }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 5, minWords: 25, needPhrases: 2,
 prompt: { en: 'Write five sentences: where you are now, and what is in your bag.', ar: 'اكتب خمس جمل: أنت فين دلوقتي، وإيه اللي في شنطتك.' },
 help: [
 { en: 'Start with where you are now.', ar: 'ابدأ بأنك فين دلوقتي.' },
 { en: 'Then say where your brother or your friend is.', ar: 'ثم قُل أخوك أو صاحبك فين.' },
 { en: 'Finish with three things in your bag, with a or an.', ar: 'اختم بتلات حاجات في شنطتك، مع a أو an.' }
 ],
 starters: ['I am at school now…', 'My brother is at home…', 'My bag is here…', 'In my bag there is a …', 'There is an …'],
 phrases: ['i am', 'at school', 'at home', 'in my bag', 'there is a', 'there is an'],
 modelAr: [
 'أنا في المدرسة دلوقتي.',
 'أخويا في البيت.',
 'شنطتي معايا.',
 'في شنطتي قلم وكتاب.',
 'وفي كمان شمسية.'
 ],
 model: [
 'I am at school now.',
 'My brother is at home.',
 'My bag is with me.',
 'In my bag there is a pen and a book.',
 'There is an umbrella too.'
 ]
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 15, fastSeconds: 5,
 qs: [
 { id: 's1', q: 'Where are you now, and where is your best friend?', qAr: 'أنت فين دلوقتي، وصاحبك فين؟', use: ['I am …', 'He is …', 'She is …'], model: 'I am in class now. My best friend is at home.', modelAr: 'أنا في الفصل دلوقتي. أعز صاحب ليا في البيت.' },
 { id: 's2', q: 'Where is your brother or your sister now?', qAr: 'أخوك أو أختك فين دلوقتي؟', use: ['He is …', 'She is …'], model: 'My brother is at work now. My sister is at school.', modelAr: 'أخويا في الشغل دلوقتي. وأختي في المدرسة.' },
 { id: 's3', q: 'What is in your bag? Say three things.', qAr: 'إيه اللي في شنطتك؟ قُل تلات حاجات.', use: ['There is a …', 'There is an …'], model: 'In my bag there is a pen, a book and an umbrella.', modelAr: 'في شنطتي قلم وكتاب وشمسية.' },
 { id: 's4', q: 'Ask your teacher where two classmates are.', qAr: 'اسأل مدرّسك عن مكان زميلين.', use: ['Where is …?', 'Where are …?'], model: 'Where is Ahmed? Where are Mona and Sara?', modelAr: 'أحمد فين؟ ومنى وسارة فين؟' },
 { id: 's5', q: 'You lost your bag at the station. What do you say at the desk?', qAr: 'ضيّعت شنطتك في المحطة. تقول إيه عند المكتب؟', use: ['I lost my bag.', 'It is black.', 'Thank you.'], model: 'Good morning. I lost my bag. It is black, and my ID card is inside.', modelAr: 'صباح الخير. أنا ضيّعت شنطتي. لونها أسود، وكارت هويتي جواها.' }
 ],
 tips: [
 { en: 'Say the English first, slowly. Arabic is only for thinking.', ar: 'قل الإنجليزية أولاً وببطء. العربية للتفكير فقط.', modelAr: 'ابدأ بالمكان، ثم الشخص، ثم الحاجات.' },
 { en: 'is for one, are for two or more.', ar: 'is لواحد، وare لاتنين أو أكثر.' },
 { en: 'If you stop, start again with where you are. Keep going.', ar: 'إذا توقفت، ابدأ من مكانك مرة أخرى. واصل.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'eb1s5-talk.mp3',
 lines: [
 { id: 'l01', slow: 'eb1s5-l01-slow.mp3', start: 0.00, end: 0.79, who: 'Hany', text: 'Good morning.', ar: 'صباح الخير.',
 tip: { en: 'Flat and warm; the stress is on MORN.', ar: 'بلا نبر وبدفء، والنبر على MORN.' } },
 { id: 'l02', slow: 'eb1s5-l02-slow.mp3', start: 1.00, end: 2.50, who: 'Hany', text: 'I lost my bag.', ar: 'أنا ضيّعت شنطتي.',
 tip: { en: 'Stress LOST, then let the sentence fall.', ar: 'شدّد على LOST، ثم أنزل الجملة.' } },
 { id: 'l03', slow: 'eb1s5-l03-slow.mp3', start: 3.09, end: 4.65, who: 'Dina', text: 'What colour is it?', ar: 'لونها إيه؟',
 tip: { en: 'The voice rises on colour.', ar: 'الصوت يرتفع على colour.' } },
 { id: 'l04', slow: 'eb1s5-l04-slow.mp3', start: 4.90, end: 8.70, who: 'Hany', text: 'It is black, and it is very old.', ar: 'لونها أسود، وهي قديمة جداً.',
 tip: { en: 'Two short sentences, falling at the end.', ar: 'جملتان قصيرتان تنزلان في النهاية.' } },
 { id: 'l05', slow: 'eb1s5-l05-slow.mp3', start: 8.95, end: 10.99, who: 'Dina', text: 'Is there a name inside?', ar: 'في اسم جواها؟',
 tip: { en: 'Rise on inside.', ar: 'ارفع صوتك على inside.' } },
 { id: 'l06', slow: 'eb1s5-l06-slow.mp3', start: 12.19, end: 16.94, who: 'Hany', text: 'There is a pen and a book, and my ID card.', ar: 'في قلم وكتاب، وكارت هويتي.',
 tip: { en: 'List slowly, with a small stop between.', ar: 'اذكرهم ببطء، مع وقفة صغيرة بينهم.' } },
 { id: 'l07', slow: 'eb1s5-l07-slow.mp3', start: 17.53, end: 20.57, who: 'Dina', text: 'Here it is. It is under the desk.', ar: 'أهي. هي تحت المكتب.',
 tip: { en: 'Stress HERE and UNDER.', ar: 'شدّد على HERE و UNDER.' } },
 { id: 'l08', slow: 'eb1s5-l08-slow.mp3', start: 23.15, end: 25.71, who: 'Dina', text: 'You are welcome. Have a good day.', ar: 'على الرحب والسعة. يوم سعيد.',
 tip: { en: 'One block, then a small fall on day.', ar: 'كتلة واحدة، ثم نزول صغير على day.' } }
 ],
 src: { en: 'The same new conversation you heard in Listening: Hany and Dina at the lost property desk.', ar: 'نفس المحادثة الجديدة التي سمعتها في الاستماع: هاني ودينا عند مكتب المفقودات.' }
};

/* ---------- 8. PREPARATION FOR SESSION 6 ---------- */
window.PREP = {
 "next": 6,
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
   "en": "He is Johnny Depp.",
   "ar": "هو جوني ديب.",
   "pct": 100,
   "ex": "",
   "src": "next"
  },
  {
   "en": "He is an actor.",
   "ar": "هو ممثل.",
   "pct": 90,
   "ex": "",
   "src": "next"
  },
  {
   "en": "His movies are great.",
   "ar": "أفلامه تحفة.",
   "pct": 80,
   "ex": "",
   "src": "next"
  },
  {
   "en": "He is American.",
   "ar": "هو أمريكي.",
   "pct": 70,
   "ex": "",
   "src": "next"
  },
  {
   "en": "Her name is Adele.",
   "ar": "اسمها أديل.",
   "pct": 60,
   "ex": "",
   "src": "next"
  },
  {
   "en": "She is a popular singer.",
   "ar": "هي مغنية مشهورة.",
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
  "file": "eb1s5-prep-v2.mp4",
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
    "Mona",
    "Tarek",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Mona speaks first.",
    "ar": "Mona هو أول من يتكلم."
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
    "en": "Two people speak: Mona and Tarek.",
    "ar": "شخصان يتكلمان: Mona وTarek."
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
   "q": "Which word means \"هو جوني ديب.\"?",
   "o": [
    "He is an actor.",
    "He is American.",
    "His movies are great.",
    "He is Johnny Depp."
   ],
   "a": 3,
   "why": {
    "en": "He is Johnny Depp. means هو جوني ديب..",
    "ar": "He is Johnny Depp. معناها هو جوني ديب.."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"هو ممثل.\"?",
   "o": [
    "His movies are great.",
    "He is an actor.",
    "He is Johnny Depp.",
    "He is American."
   ],
   "a": 1,
   "why": {
    "en": "He is an actor. means هو ممثل..",
    "ar": "He is an actor. معناها هو ممثل.."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"أفلامه تحفة.\"?",
   "o": [
    "He is American.",
    "His movies are great.",
    "He is Johnny Depp.",
    "He is an actor."
   ],
   "a": 1,
   "why": {
    "en": "His movies are great. means أفلامه تحفة..",
    "ar": "His movies are great. معناها أفلامه تحفة.."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"هو أمريكي.\"?",
   "o": [
    "His movies are great.",
    "He is an actor.",
    "He is American.",
    "He is Johnny Depp."
   ],
   "a": 2,
   "why": {
    "en": "He is American. means هو أمريكي..",
    "ar": "He is American. معناها هو أمريكي.."
   }
  }
 ],
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "marks": [
  "He is Johnny Depp.",
  "He is an actor.",
  "His movies are great.",
  "He is American.",
  "Her name is Adele.",
  "She is a popular singer."
 ],
 "dialogue": [
  {
   "who": "Mona",
   "text": "Who is your favourite actor?",
   "ar": "مين ممثلك المفضل؟",
   "audio": "prep-eb1s5-s01.mp3"
  },
  {
   "who": "Tarek",
   "text": "He is Idris Elba. He is an actor from London.",
   "ar": "هو إدريس إلبا. ممثل من لندن.",
   "audio": "prep-eb1s5-s02.mp3"
  },
  {
   "who": "Mona",
   "text": "Her name is Adele. She is a popular singer.",
   "ar": "اسمها أديل. مغنية مشهورة.",
   "audio": "prep-eb1s5-s03.mp3"
  },
  {
   "who": "Tarek",
   "text": "Her songs are great.",
   "ar": "أغانيها حلوة.",
   "audio": "prep-eb1s5-s04.mp3"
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
   "en": "2 people speak: Mona and Tarek.",
   "ar": "2 أشخاص بيتكلموا: Mona و Tarek."
  }
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true
};

/* ---------- 9. THE STORY, PART FIVE ---------- */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: [
 {
 id: 'p5', session: 5, file: 'story-p5.mp4', poster: 'story-p5.webp',
 line: { en: 'The donkey goes to town', ar: 'الحمار يروح السوق' },
 qs: [
 { id: 'p5q1', q: 'Where do they go the next day?', o: ['Into town', 'To the market by the sea', 'To the big house', 'To the school'], a: 0,
 why: { en: 'The story says "So the next day they walk into town."', ar: 'القصة تقول إنهم في اليوم التالي مشوا للسوق.' } },
 { id: 'p5q2', q: 'What do people say about the donkey?', o: ['He is too thin and too old', 'He is very fast', 'He is very beautiful', 'He is too big'], a: 0,
 why: { en: 'They say "\'He\'s too thin!\'" and "\'He\'s too old!\'"', ar: 'يقولون إنه نحيف جداً وعجوز جداً.' } },
 { id: 'p5q3', q: 'What does Mansour tell his uncle to do?', o: ['Sell the donkey to him', 'Go home', 'Buy a horse', 'Ask the farmer for hay'], a: 0,
 why: { en: 'Mansour says "\'Here, Uncle,\' says Mansour. \'Sell your donkey to me.\'"', ar: 'منصور يقول لعمه: بيع الحمار ليّا.' } },
 { id: 'p5q4', q: 'What does the uncle call Mansour?', o: ['A good boy', 'A rich man', 'A farmer', 'A teacher'], a: 0,
 why: { en: 'The uncle says "\'You are a good boy!\'"', ar: 'العم يقول له إنه ولد طيب.' } },
 { id: 'p5q5', q: 'What does Mansour have after that?', o: ['Only the donkey, and no money', 'Five hundred coins', 'A big house', 'A new job'], a: 0,
 why: { en: 'The story says "But Mansour has no money now. He only has the donkey."', ar: 'القصة تقول إن منصور مبقاش معاه فلوس، ومعه الحمار بس.' } }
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
     "q": "At the photography club: \"Is she a ___ of this club?\"  \"Yes, she is.\"",
     "o": [
      "member",
      "letter",
      "initial",
      "teacher"
     ],
     "a": 0,
     "why": {
      "en": "Someone who belongs to a club is a member.",
      "ar": "اللي بينتمي لنادي اسمه member."
     }
    },
    {
     "id": "d1b",
     "type": "choose",
     "q": "The form asks for one letter from the middle name. \"My middle ___ is N.\"",
     "o": [
      "name",
      "initial",
      "number",
      "member"
     ],
     "a": 1,
     "why": {
      "en": "A single letter from a name is an initial.",
      "ar": "حرف واحد من الاسم اسمه initial."
     }
    },
    {
     "id": "d1c",
     "type": "correct",
     "q": "Which line asks about the teacher correctly?",
     "o": [
      "Who your teacher is?",
      "Who is your teacher?",
      "What your teacher?",
      "Where is your teacher name?"
     ],
     "a": 1,
     "why": {
      "en": "\"Who is your teacher?\" is the question form.",
      "ar": "\"Who is your teacher?\" هي صيغة السؤال."
     }
    },
    {
     "id": "d1d",
     "type": "gap",
     "q": "\"Are you a student here?\"  \"No, I ___ not.\"",
     "o": [
      "am",
      "is",
      "are",
      "be"
     ],
     "a": 0,
     "why": {
      "en": "The short answer to \"Are you...?\" is \"No, I am not.\"",
      "ar": "الرد القصير على \"Are you...?\" هو \"No, I am not.\""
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
     "q": "The club form has three boxes: first name, middle name and ___ name.",
     "o": [
      "full",
      "last",
      "letter",
      "initial"
     ],
     "a": 1,
     "why": {
      "en": "After the first and middle names comes the last name.",
      "ar": "بعد الاسم الأول والأوسط بيجي الاسم الأخير."
     }
    },
    {
     "id": "d3b",
     "type": "choose",
     "q": "\"What is your ___ name?\"  \"It is Zaki.\"",
     "o": [
      "full",
      "middle",
      "last",
      "first"
     ],
     "a": 2,
     "why": {
      "en": "The answer \"Zaki\" is the family name, so the question asks for the last name.",
      "ar": "الإجابة \"Zaki\" اسم العائلة، فالسؤال بيطلب الاسم الأخير."
     }
    },
    {
     "id": "d3c",
     "type": "correct",
     "q": "Which line gives a whole name?",
     "o": [
      "Rasha Sobhy Zaki",
      "Rasha",
      "Zaki",
      "Sobhy"
     ],
     "a": 0,
     "why": {
      "en": "A full name has the first, middle and last name together.",
      "ar": "الاسم الكامل فيه الأول والأوسط والأخير مع بعض."
     }
    },
    {
     "id": "d3d",
     "type": "gap",
     "q": "Two members join in the morning and three in the evening. That is ___ members.",
     "o": [
      "four",
      "five",
      "six",
      "seven"
     ],
     "a": 1,
     "why": {
      "en": "Two and three make five.",
      "ar": "اتنين وتلاتة يساووا خمسة."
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
   "At the photography club, the secretary opens a new page for each member. She writes the full name, the middle initial and the teacher who invited them, then asks: \"Are you a student at the school too?\"",
   "Rasha Sobhy Zaki answers no, she is not. Her friend joins in the evening with two cousins, so three new members sign that day. The secretary writes their last name in the same box every time."
  ],
  "qs": [
   {
    "q": "What does the secretary write for each member?",
    "o": [
     "Only the first name",
     "The full name, the middle initial and the teacher who invited them",
     "The address and the phone number",
     "The name of the club"
    ],
    "a": 1,
    "why": {
     "en": "The passage lists those three things.",
     "ar": "النص بيذكر التلاتة دول."
    }
   },
   {
    "q": "How many new members sign that day?",
    "o": [
     "Two",
     "Three",
     "Five",
     "Six"
    ],
    "a": 1,
    "why": {
     "en": "Rasha plus two cousins makes three.",
     "ar": "هالة واتنين من أولاد عمها يساووا تلاتة."
    }
   },
   {
    "q": "Is Rasha a student at the school?",
    "o": [
     "Yes, she is",
     "No, she is not",
     "She does not say",
     "She is a teacher"
    ],
    "a": 1,
    "why": {
     "en": "She answers no, she is not.",
     "ar": "هي بترد لأ، مش طالبة."
    }
   }
  ]
 },
 "sourceLine": {
  "en": "the last session and earlier sessions of this level",
  "ar": "الجلسة اللي فاتت وجلسات أقدم من نفس المستوى"
 }
};
