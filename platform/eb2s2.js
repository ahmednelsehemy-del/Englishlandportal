/* EB2 Session 2 - Welcome to English Land, Session 2: subject pronouns and am / is / are, the
   numbers 32 to 100, the days of the week, and telling the time. Built from Session2.pptx (14
   slides, 8,073,997 bytes) from the EB2 folder on Drive.

   The deck is the lecture, card for card, in its order. Every slide of this deck is a pasted
   screenshot, and seven of them print their answers in red inside the picture, so each exercise is
   built from a crop of its own pictures with the deck's sentences typed beside them, and the answers
   sit in the card's teacher note. Nothing is shown before the attempt.

   The deck's four recordings are on the cards that own them: track 10 the numbers, track 11 listen
   and choose, track 04 the days of the week song, track 13 telling the time. Slide 10 prints track 12
   and carries no recording for it.

   The other stages are in their own contexts: a school library on Sunday, a week of your own, and
   the club timetable. Same language, different people, place and story from the deck. */
window.SESSION_KEY = "eb2s2";
window.SESSION_LEVEL = 2;
window.SESSION_N = 2;
window.COURSE = {
 student: { name: 'Omar' },
 cefr: ['A1', 'A2', 'B1', 'B2'],
 bands: [
 { band: 'A1', levels: [1, 2, 3, 4], now: 2 },
 { band: 'A2', levels: [5, 6, 7, 8] },
 { band: 'B1', levels: [9, 10, 11, 12], sixMonth: true },
 { band: 'B2', levels: [13, 14, 15, 16], goal: true }
 ],
 levelNow: 2,
 session: {
 n: 1,
 title: { en: 'Welcome: you, your class and your numbers', ar: 'أهلاً بيك: أنت وفصلك والأرقام' },
 unit: { en: 'Welcome', ar: 'الوحدة 1: أهلاً' }
 },
 sessions: [
 { n: 1, title: { en: 'Welcome: you, your class and your numbers', ar: 'أهلاً بيك: أنت وفصلك والأرقام' }, src: 'session' },
 { n: 2, title: { en: 'Pronouns, days of the week and the time', ar: 'الضمائر وأيام الأسبوع والوقت' }, src: 'session' }
 ]
};
/* six stages, not ten: this session has no listening and no shadowing stage of its own, because the
   only recordings it has are the deck's four, and those belong to the lecture cards. A stage that
   needs a voice of its own waits for a recording rather than borrowing the deck's. */
window.STAGES = ["lecture","grammar","vocab","reading","writing","speaking"];
window.STAGE_KIND = {"lecture":"read","grammar":"bank","vocab":"bank","reading":"passage","writing":"write","speaking":"speak"};
window.STUDY = [
 {
  "id": "s01",
  "type": "deck",
  "src": "deck slide 1",
  "slide": 1,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "WELCOME TO ENGLISH LAND",
        "b": true,
        "i": false
       }
      ],
      "size": 28,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "SESSION 2",
        "b": false,
        "i": false
       }
      ],
      "size": 20,
      "hangs": false
     }
    ]
   }
  ]
 },
 {
  "id": "s02",
  "type": "deck",
  "src": "deck slide 2",
  "slide": 2,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "HELLO. LET'S PLAY A GAME.",
        "b": true,
        "i": false
       }
      ],
      "size": 22,
      "hangs": false
     }
    ]
   }
  ]
 },
 {
  "id": "s03",
  "type": "deck",
  "src": "deck slide 3",
  "slide": 3,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Subject pronouns",
        "b": true,
        "i": false
       }
      ],
      "size": 20,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Exercise 8 — Look at the chart. Write the subject pronouns in your language.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "table",
    "rows": [
     [
      "Singular",
      "Plural"
     ],
     [
      "I — أنا",
      "we — نحن"
     ],
     [
      "you — أنت",
      "you — أنتم"
     ],
     [
      "he — هو",
      "they — هم"
     ],
     [
      "she — هى",
      ""
     ],
     [
      "it — هو / هى (غير عاقل)",
      ""
     ]
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/eb2s2/s03-1.webp"
   }
  ],
  "notes": "TEACHER NOTE — deck slide 3, Exercise 8. The Arabic is printed on the deck in red, which is the teacher's copy: it is here as the answer, and the class fills the chart in their own language first. it = هو-هى غير عاقل, the one pronoun English has and Arabic does not."
 },
 {
  "id": "s04",
  "type": "deck",
  "src": "deck slide 4",
  "slide": 4,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Exercise 9 — Rewrite the sentences. Change the green words to subject pronouns.",
        "b": true,
        "i": false
       }
      ],
      "size": 18,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "1  Mrs. Martins is my teacher.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "2  The backpack is green and yellow.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "3  Gabriel and Maria are my friends.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "4  Laura and I are in the classroom.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/eb2s2/s04-1.webp"
   },
   {
    "file": "deck/eb2s2/s04-2.webp"
   },
   {
    "file": "deck/eb2s2/s04-3.webp"
   },
   {
    "file": "deck/eb2s2/s04-4.webp"
   }
  ],
  "notes": "TEACHER NOTE — deck slide 4, Exercise 9, items 1 to 4. Answers: 1 She is my teacher. 2 It is green. 3 They are my friends. 4 We are in the classroom. One person is she or he, a thing is it, two or more people are they, and Laura and I is we."
 },
 {
  "id": "s05",
  "type": "deck",
  "src": "deck slide 5",
  "slide": 5,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Exercise 9 — the last two.",
        "b": true,
        "i": false
       }
      ],
      "size": 18,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "5  Paulo is 13.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "6  My birthday is in June.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/eb2s2/s05-1.webp"
   },
   {
    "file": "deck/eb2s2/s05-2.webp"
   }
  ],
  "notes": "TEACHER NOTE — deck slide 5, items 5 and 6. Answers: 5 He is 13. 6 It is in June. A boy is he; a date or a birthday is it, not she or he."
 },
 {
  "id": "s06",
  "type": "deck",
  "src": "deck slide 6",
  "slide": 6,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "PRACTICE THE CONVERSATION. CHANGE THE GREEN WORDS.",
        "b": true,
        "i": false
       }
      ],
      "size": 18,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "A: How old are you?",
        "b": true,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "B: I'm twelve.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "A: When's your birthday?",
        "b": true,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "B: It's in October.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Change twelve and October for your own age and month, then swap roles.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/eb2s2/s06-1.webp"
   },
   {
    "file": "deck/eb2s2/s06-2.webp"
   }
  ],
  "notes": "TEACHER NOTE — deck slide 6. Two questions to drill: How old are you? and When's your birthday? The answer to the first is I'm plus the number; the answer to the second is It's in plus the month. The green words are the ones the class changes."
 },
 {
  "id": "s07",
  "type": "deck",
  "src": "deck slide 7",
  "slide": 7,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Numbers 32 to 100",
        "b": true,
        "i": false
       }
      ],
      "size": 20,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Exercise 1 — Complete the numbers with the words. Listen, check and repeat. The recording is track 10.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Word bank: eight, eighty, five, forty, four, nine, ninety, six, sixty, three, two",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "table",
    "rows": [
     [
      "32",
      "34",
      "36",
      "40",
      "43",
      "45"
     ],
     [
      "47",
      "50",
      "58",
      "60",
      "61",
      "70"
     ],
     [
      "79",
      "80",
      "82",
      "90",
      "95",
      "100"
     ]
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Write each number in words. The words hyphenate: thirty-two, forty-five, ninety-nine.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/eb2s2/s07-1.webp"
   },
   {
    "file": "deck/eb2s2/s07-2.webp"
   },
   {
    "file": "deck/eb2s2/s07-3.webp"
   },
   {
    "file": "deck/eb2s2/s07-4.webp"
   },
   {
    "file": "deck/eb2s2/s07-5.webp"
   },
   {
    "file": "deck/eb2s2/s07-6.webp"
   },
   {
    "file": "deck/eb2s2/s07-7.webp"
   },
   {
    "file": "deck/eb2s2/s07-8.webp"
   },
   {
    "file": "deck/eb2s2/s07-9.webp"
   },
   {
    "file": "deck/eb2s2/s07-10.webp"
   },
   {
    "file": "deck/eb2s2/s07-11.webp"
   },
   {
    "file": "deck/eb2s2/s07-12.webp"
   },
   {
    "file": "deck/eb2s2/s07-13.webp"
   },
   {
    "file": "deck/eb2s2/s07-14.webp"
   },
   {
    "file": "deck/eb2s2/s07-15.webp"
   },
   {
    "file": "deck/eb2s2/s07-16.webp"
   },
   {
    "file": "deck/eb2s2/s07-17.webp"
   },
   {
    "file": "deck/eb2s2/s07-18.webp"
   }
  ],
  "audio": "eb2s2-track10.mp3",
  "notes": "TEACHER NOTE — deck slide 7, Exercise 1, track 10. Answers: 32 thirty-two, 34 thirty-four, 36 thirty-six, 40 forty, 43 forty-three, 45 forty-five, 47 forty-seven, 50 fifty, 58 fifty-eight, 60 sixty, 61 sixty-one, 70 seventy, 79 seventy-nine, 80 eighty, 82 eighty-two, 90 ninety, 95 ninety-five, 100 one hundred. The eighteen photographs are the deck's own."
 },
 {
  "id": "s08",
  "type": "deck",
  "src": "deck slide 8",
  "slide": 8,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Listen and choose the correct number",
        "b": true,
        "i": false
       }
      ],
      "size": 20,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Exercise 2 — Listen and choose the correct numbers. Then write the numbers in words. The recording is track 11.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "a  76 / 66     b  43 / 53     c  95 / 99     d  74 / 89",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "e  47 / 74     f  61 / 69     g  45 / 55     h  33 / 43",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   }
  ],
  "audio": "eb2s2-track11.mp3",
  "notes": "TEACHER NOTE — deck slide 8, Exercise 2, track 11. The recording says: a 66, b 43, c 99, d 89, e 74, f 61, g 55, h 33. In words: sixty-six, forty-three, ninety-nine, eighty-nine, seventy-four, sixty-one, fifty-five, thirty-three. The deck prints only the first one, circled; the rest come from the track."
 },
 {
  "id": "s09",
  "type": "deck",
  "src": "deck slide 9",
  "slide": 9,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Days of the week — listen and sing",
        "b": true,
        "i": false
       }
      ],
      "size": 20,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "The song, track 04:",
        "b": true,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What day is it today? It's Sunday. Today is Sunday.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What day is it today? It's Monday. Today is Monday.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "There are seven days in the week.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Sunday, Monday, Tuesday, Wednesday, Thursday, Friday, Saturday.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/eb2s2/s09-1.webp"
   }
  ],
  "audio": "eb2s2-track04.mp3",
  "notes": "TEACHER NOTE — deck slide 9, the days of the week song, CD1 track 04. Sing it twice, then sing it again with today's real day."
 },
 {
  "id": "s10",
  "type": "deck",
  "src": "deck slide 10",
  "slide": 10,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Exercise 5 — Write the days of the week in order. Listen, check and repeat. The recording is track 12.",
        "b": true,
        "i": false
       }
      ],
      "size": 18,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "1  M______   2  T______   3  W______   4  T______   5  F______   6  S______   7  S______",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "The deck prints track 12 for this exercise and carries no recording for it: listen to the class say the days, or use track 04 above.",
        "i": true
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   }
  ],
  "notes": "TEACHER NOTE — deck slide 10, Exercise 5. Answers in order: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday. Two start with T and two with S, which is the trap. The slide prints track 12, but no track 12 is embedded in the deck: the file holds only tracks 10, 11, 04 and 13, so this one is read aloud in class."
 },
 {
  "id": "s11",
  "type": "deck",
  "src": "deck slide 11",
  "slide": 11,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Exercise 6 — Complete the sentences with days, months and numbers.",
        "b": true,
        "i": false
       }
      ],
      "size": 18,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "1  The weekend is ______ and ______.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "2  Today is ______.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "3  Tomorrow is ______.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "4  My favorite day is ______.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "5  My favorite number is ______.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "6  I am ______ years old.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "7  My birthday is in ______.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   }
  ],
  "notes": "TEACHER NOTE — deck slide 11, Exercise 6. The deck prints the first answer only: Saturday and Sunday. Items 2 to 7 are about the student, so the answers are theirs; check that days take no 'in' (Today is Monday) and months do (My birthday is in May)."
 },
 {
  "id": "s12",
  "type": "deck",
  "src": "deck slide 12",
  "slide": 12,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Discuss the questions with a partner",
        "b": true,
        "i": false
       }
      ],
      "size": 20,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What day is it today?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What day is it tomorrow?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What day was it yesterday?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "When do you go to English class?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "When do you go to Arabic class?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What's your favorite day of the week? Why?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What day do you dislike the most? Why?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What do you do on Saturdays?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What do you do on Wednesdays?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   }
  ],
  "notes": "TEACHER NOTE — deck slide 12. The deck prints question 7 as 'What day you dislike the most?', which is missing its do; it is written here with the do in, and that is a defect to report, not a change of the question."
 },
 {
  "id": "s13",
  "type": "deck",
  "src": "deck slide 13",
  "slide": 13,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Telling the time — listen, check and repeat",
        "b": true,
        "i": false
       }
      ],
      "size": 20,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Exercise 7 — Match the times with the clocks. The recording is track 13.",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Word bank: eight ten, eight thirty, nine fifty, nine o'clock, seven twenty, six forty-five, three forty, twelve fifteen",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "1 ______   2 ______   3 ______   4 ______   5 ______   6 ______   7 ______   8 ______",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   }
  ],
  "pics": [
   {
    "file": "deck/eb2s2/s13-1.webp"
   },
   {
    "file": "deck/eb2s2/s13-2.webp"
   },
   {
    "file": "deck/eb2s2/s13-3.webp"
   },
   {
    "file": "deck/eb2s2/s13-4.webp"
   },
   {
    "file": "deck/eb2s2/s13-5.webp"
   },
   {
    "file": "deck/eb2s2/s13-6.webp"
   },
   {
    "file": "deck/eb2s2/s13-7.webp"
   },
   {
    "file": "deck/eb2s2/s13-8.webp"
   }
  ],
  "audio": "eb2s2-track13.mp3",
  "notes": "TEACHER NOTE — deck slide 13, Exercise 7, track 13. Answers in clock order: 1 six forty-five, 2 seven twenty, 3 eight ten, 4 eight thirty, 5 nine o'clock, 6 twelve fifteen, 7 three forty, 8 nine fifty. The deck's word bank crosses out six forty-five, which is the answer to clock 1."
 },
 {
  "id": "s14",
  "type": "deck",
  "src": "deck slide 14",
  "slide": 14,
  "of": 14,
  "blocks": [
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "Discuss the questions with a partner",
        "b": true,
        "i": false
       }
      ],
      "size": 20,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What time do you get up?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What time do you go to college, school or work?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What time do you eat lunch?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What time do you have English class?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What time do you hang out with friends?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   },
   {
    "kind": "text",
    "paras": [
     {
      "runs": [
       {
        "t": "What time do you go to bed?",
        "b": false,
        "i": false
       }
      ],
      "size": null,
      "hangs": false
     }
    ]
   }
  ],
  "notes": "TEACHER NOTE — deck slide 14. Answer with at plus the time: at seven o'clock, at half past six, at a quarter to eight. Push for at, which the class drops."
 }
];
window.PRACTICE = {
 "pass": 0.7,
 "draw": 15,
 "gIntro": {
  "en": "Grammar questions",
  "ar": "أسئلة القواعد"
 },
 "gBody": {
  "en": "Twelve questions on the subject pronouns and on am, is and are. The key and the reason come after you submit.",
  "ar": "اتناشر سؤال على ضمائر الفاعل وعلى am و is و are. الإجابات والأسباب بتظهر بعد الإرسال."
 },
 "vIntro": {
  "en": "Vocabulary questions",
  "ar": "أسئلة المفردات"
 },
 "vBody": {
  "en": "Ten questions on the numbers, the days and the time. The key and the reason come after you submit.",
  "ar": "عشرة أسئلة على الأرقام والأيام والوقت. الإجابات والأسباب بتظهر بعد الإرسال."
 },
 "grammarIds": [
  "g1",
  "g2",
  "g3",
  "g4",
  "g5",
  "g6",
  "g7",
  "g8",
  "g9",
  "g10",
  "g11",
  "g12"
 ],
 "vocabIds": [
  "v1",
  "v2",
  "v3",
  "v4",
  "v5",
  "v6",
  "v7",
  "v8",
  "v9",
  "v10"
 ],
 "bank": [
  {
   "id": "g1",
   "kind": "mc",
   "ctx": "One person",
   "q": "___ is my teacher.",
   "o": [
    "She",
    "He",
    "It",
    "They"
   ],
   "a": 0,
   "why": {
    "en": "A woman is she.",
    "ar": "الست بـ she."
   },
   "w": [
    "",
    "He is a man.",
    "It is a thing.",
    "They is two or more."
   ]
  },
  {
   "id": "g2",
   "kind": "mc",
   "ctx": "Two people",
   "q": "___ are my friends.",
   "o": [
    "They",
    "We",
    "He",
    "It"
   ],
   "a": 0,
   "why": {
    "en": "Two other people are they.",
    "ar": "اتنين تانيين بـ they."
   },
   "w": [
    "",
    "We includes the speaker, and these friends do not.",
    "He is one person.",
    "It is a thing."
   ]
  },
  {
   "id": "g3",
   "kind": "mc",
   "ctx": "Two people",
   "q": "My brother and I ___ in the classroom.",
   "o": [
    "are",
    "is",
    "am",
    "be"
   ],
   "a": 0,
   "why": {
    "en": "My brother and I is we, and we takes are.",
    "ar": "أخويا وأنا = we، و we بتاخد are."
   },
   "w": [
    "",
    "Is goes with he, she and it.",
    "Am goes with I alone.",
    "Be is not a finite verb here."
   ]
  },
  {
   "id": "g4",
   "kind": "mc",
   "ctx": "The speaker",
   "q": "___ am twelve years old.",
   "o": [
    "I",
    "He",
    "She",
    "They"
   ],
   "a": 0,
   "why": {
    "en": "Am only ever goes with I.",
    "ar": "am بتيجي مع I بس."
   },
   "w": [
    "",
    "He takes is.",
    "She takes is.",
    "They take are."
   ]
  },
  {
   "id": "g5",
   "kind": "mc",
   "ctx": "One thing",
   "q": "The backpack ___ green.",
   "o": [
    "is",
    "are",
    "am",
    "be"
   ],
   "a": 0,
   "why": {
    "en": "One thing takes is.",
    "ar": "حاجة واحدة بتاخد is."
   },
   "w": [
    "",
    "Are goes with two or more.",
    "Am goes with I.",
    "Be needs am, is or are."
   ]
  },
  {
   "id": "g6",
   "kind": "mc",
   "ctx": "One person",
   "q": "Paulo ___ 13.",
   "o": [
    "is",
    "are",
    "am",
    "be"
   ],
   "a": 0,
   "why": {
    "en": "Paulo is one person, so is.",
    "ar": "باولو شخص واحد، فـ is."
   },
   "w": [
    "",
    "Are goes with two or more.",
    "Am goes with I.",
    "Be needs am, is or are."
   ]
  },
  {
   "id": "g7",
   "kind": "mc",
   "ctx": "A date",
   "q": "___ is in June. (my birthday)",
   "o": [
    "It",
    "He",
    "She",
    "They"
   ],
   "a": 0,
   "why": {
    "en": "A birthday is a thing, so it.",
    "ar": "عيد الميلاد حاجة، فـ it."
   },
   "w": [
    "",
    "He is a man.",
    "She is a woman.",
    "They is two or more."
   ]
  },
  {
   "id": "g8",
   "kind": "mc",
   "ctx": "Two people",
   "q": "Laura and I ___ friends.",
   "o": [
    "are",
    "is",
    "am",
    "be"
   ],
   "a": 0,
   "why": {
    "en": "Laura and I is we, and we takes are.",
    "ar": "لورا وأنا = we، و we بتاخد are."
   },
   "w": [
    "",
    "Is goes with one person.",
    "Am goes with I alone.",
    "Be needs am, is or are."
   ]
  },
  {
   "id": "g9",
   "kind": "mc",
   "ctx": "Two people",
   "q": "___ are late today. (Carmen and Sara)",
   "o": [
    "They",
    "We",
    "She",
    "It"
   ],
   "a": 0,
   "why": {
    "en": "Two other people are they.",
    "ar": "اتنين تانيين بـ they."
   },
   "w": [
    "",
    "We includes the speaker.",
    "She is one woman.",
    "It is a thing."
   ]
  },
  {
   "id": "g10",
   "kind": "mc",
   "ctx": "A short answer",
   "q": "Is this your bag? Yes, ___ is.",
   "o": [
    "it",
    "he",
    "she",
    "they"
   ],
   "a": 0,
   "why": {
    "en": "The bag is a thing, so it.",
    "ar": "الشنطة حاجة، فـ it."
   },
   "w": [
    "",
    "He is a man.",
    "She is a woman.",
    "They is two or more."
   ]
  },
  {
   "id": "g11",
   "kind": "mc",
   "ctx": "A question",
   "q": "How old ___ you?",
   "o": [
    "are",
    "is",
    "am",
    "do"
   ],
   "a": 0,
   "why": {
    "en": "You takes are.",
    "ar": "you بتاخد are."
   },
   "w": [
    "",
    "Is goes with he, she and it.",
    "Am goes with I.",
    "Do needs another verb after it."
   ]
  },
  {
   "id": "g12",
   "kind": "mc",
   "ctx": "A question",
   "q": "When ___ your birthday?",
   "o": [
    "is",
    "are",
    "do",
    "does"
   ],
   "a": 0,
   "why": {
    "en": "Your birthday is one thing, so is.",
    "ar": "عيد ميلادك حاجة واحدة، فـ is."
   },
   "w": [
    "",
    "Are goes with two or more.",
    "Do needs another verb after it.",
    "Does needs another verb after it."
   ]
  },
  {
   "id": "v1",
   "kind": "mc",
   "ctx": "A number",
   "q": "40 in words is ___.",
   "o": [
    "forty",
    "fourty",
    "fourteen",
    "four"
   ],
   "a": 0,
   "why": {
    "en": "Forty has no u.",
    "ar": "forty من غير u."
   },
   "w": [
    "",
    "Fourty is the spelling mistake almost everybody makes.",
    "Fourteen is 14.",
    "Four is 4."
   ]
  },
  {
   "id": "v2",
   "kind": "mc",
   "ctx": "A day",
   "q": "The day after Monday is ___.",
   "o": [
    "Tuesday",
    "Thursday",
    "Wednesday",
    "Sunday"
   ],
   "a": 0,
   "why": {
    "en": "Monday, Tuesday.",
    "ar": "الاثنين وبعده الثلاثاء."
   },
   "w": [
    "",
    "Thursday is two days later.",
    "Wednesday is the day after that.",
    "Sunday is the last day of the week."
   ]
  },
  {
   "id": "v3",
   "kind": "mc",
   "ctx": "A time",
   "q": "8:30 is ___.",
   "o": [
    "eight thirty",
    "eight thirteen",
    "thirty eight",
    "eight three"
   ],
   "a": 0,
   "why": {
    "en": "Half past eight is eight thirty.",
    "ar": "الساعة تمانية ونص = eight thirty."
   },
   "w": [
    "",
    "Thirteen is not the minutes here.",
    "Thirty eight is 38, a number, not a time.",
    "Eight three is not how a time is said."
   ]
  },
  {
   "id": "v4",
   "kind": "mc",
   "ctx": "A day",
   "q": "The day before Sunday is ___.",
   "o": [
    "Saturday",
    "Friday",
    "Monday",
    "Tuesday"
   ],
   "a": 0,
   "why": {
    "en": "Saturday comes before Sunday.",
    "ar": "السبت قبل الحد."
   },
   "w": [
    "",
    "Friday is two days before.",
    "Monday is after Sunday.",
    "Tuesday is two days after."
   ]
  },
  {
   "id": "v5",
   "kind": "mc",
   "ctx": "A number",
   "q": "99 in words is ___.",
   "o": [
    "ninety-nine",
    "ninty-nine",
    "nine-nine",
    "nineteenth"
   ],
   "a": 0,
   "why": {
    "en": "Ninety has an e: ninety-nine.",
    "ar": "ninety فيها e: ninety-nine."
   },
   "w": [
    "",
    "Ninty is a spelling mistake.",
    "Nine-nine is not how a number is said.",
    "Nineteenth is an ordinal."
   ]
  },
  {
   "id": "v6",
   "kind": "mc",
   "ctx": "A time",
   "q": "12:15 is ___.",
   "o": [
    "twelve fifteen",
    "twelve fifty",
    "fifteen twelve",
    "twelve and fifteen"
   ],
   "a": 0,
   "why": {
    "en": "The hour first, then the minutes.",
    "ar": "الساعة الأول وبعدها الدقايق."
   },
   "w": [
    "",
    "Twelve fifty is 12:50.",
    "Fifteen twelve puts the minutes first.",
    "Twelve and fifteen is not how a time is said."
   ]
  },
  {
   "id": "v7",
   "kind": "mc",
   "ctx": "A day",
   "q": "The weekend is Saturday and ___.",
   "o": [
    "Sunday",
    "Monday",
    "Friday",
    "Thursday"
   ],
   "a": 0,
   "why": {
    "en": "In this book the weekend is Saturday and Sunday.",
    "ar": "في الكتاب الويكند السبت والحد."
   },
   "w": [
    "",
    "Monday starts the week.",
    "Friday is the day before Saturday.",
    "Thursday is before Friday."
   ]
  },
  {
   "id": "v8",
   "kind": "mc",
   "ctx": "A number",
   "q": "100 in words is ___.",
   "o": [
    "one hundred",
    "one thousand",
    "hundred",
    "a hundred one"
   ],
   "a": 0,
   "why": {
    "en": "One hundred.",
    "ar": "one hundred."
   },
   "w": [
    "",
    "One thousand is 1000.",
    "Hundred needs one or a in front of it here.",
    "A hundred one is 101."
   ]
  },
  {
   "id": "v9",
   "kind": "mc",
   "ctx": "A time",
   "q": "9:00 is ___.",
   "o": [
    "nine o'clock",
    "nine hours",
    "nine of clock",
    "nine clock"
   ],
   "a": 0,
   "why": {
    "en": "On the hour we say o'clock.",
    "ar": "على الساعة بالظبط بنقول o'clock."
   },
   "w": [
    "",
    "Nine hours is a length of time.",
    "Of clock is not English.",
    "Nine clock is missing the o'."
   ]
  },
  {
   "id": "v10",
   "kind": "mc",
   "ctx": "A day",
   "q": "In this book, the school week starts on ___.",
   "o": [
    "Sunday",
    "Saturday",
    "Monday",
    "Friday"
   ],
   "a": 0,
   "why": {
    "en": "The book's week runs Sunday to Saturday.",
    "ar": "أسبوع الكتاب من الحد للسبت."
   },
   "w": [
    "",
    "Saturday is the sixth day in this book.",
    "Monday is the second day in this book.",
    "Friday is the sixth day in the working week."
   ]
  }
 ]
};
window.READING = {
 "pass": 0.7,
 "title": {
  "en": "Reading: the library on Sunday",
  "ar": "القراءة: المكتبة يوم الحد"
 },
 "lead": {
  "en": "A short text about a school library. Read it once, slowly, then answer the five questions.",
  "ar": "نص قصير عن مكتبة المدرسة. اقرأه مرة بهدوء، وبعدين جاوب الخمس أسئلة."
 },
 "src": {
  "en": "Written for this part: a school library and three new people. Not the deck's questions and not the book's characters.",
  "ar": "مكتوب للجزء ده: مكتبة مدرسة وتلات شخصيات جديدة. مش أسئلة الكتاب ولا شخصياته."
 },
 "text": [
  "Our school library opens on Sunday at eight thirty and closes at three forty. It is closed on Friday and Saturday, because those are the weekend.",
  "Nour works there on Monday and Wednesday. She is seventeen, and she is in her last year at school. 'I like Mondays,' she says. 'The library is quiet, and I read for an hour before the first class.'",
  "Karim and I go there on Tuesday. We sit at the table next to the window, and we do our homework. There are nine hundred books in the library, and sixty of them are in English.",
  "On Thursday there is a reading hour at twelve fifteen. A teacher reads a story, and twenty students listen. The reading hour finishes at one o'clock, and then everybody goes to lunch."
 ],
 "qs": [
  {
   "id": "r1",
   "q": "What time does the library open on Sunday?",
   "o": [
    "At eight thirty",
    "At three forty",
    "At eight thirteen",
    "At nine o'clock"
   ],
   "a": 0,
   "why": {
    "en": "The first line says it opens at eight thirty.",
    "ar": "أول سطر بيقول بتفتح تمانية ونص."
   },
   "w": [
    "",
    "Three forty is when it closes.",
    "Eight thirteen is not a time in the text.",
    "Nine o'clock is when the reading hour finishes? No: the reading hour finishes at one."
   ]
  },
  {
   "id": "r2",
   "q": "Why is the library closed on Friday and Saturday?",
   "o": [
    "Because it is the weekend",
    "Because nobody works there",
    "Because it is a holiday",
    "Because it opens late"
   ],
   "a": 0,
   "why": {
    "en": "The text says it is closed because those are the weekend.",
    "ar": "النص بيقول مقفولة لأن دي الويكند."
   },
   "w": [
    "",
    "The text gives the weekend as the reason, not the staff.",
    "No holiday is mentioned.",
    "A late opening is not the same as closed."
   ]
  },
  {
   "id": "r3",
   "q": "When does Nour work in the library?",
   "o": [
    "On Monday and Wednesday",
    "On Sunday and Tuesday",
    "On Thursday only",
    "Every day"
   ],
   "a": 0,
   "why": {
    "en": "The second paragraph says she works there on Monday and Wednesday.",
    "ar": "الفقرة التانية بتقول بتشتغل هناك الاتنين والأربع."
   },
   "w": [
    "",
    "Tuesday is when the writer goes, not Nour.",
    "Thursday is the reading hour.",
    "She works two days, not every day."
   ]
  },
  {
   "id": "r4",
   "q": "How many of the books are in English?",
   "o": [
    "Sixty",
    "Nine hundred",
    "Twenty",
    "Seventeen"
   ],
   "a": 0,
   "why": {
    "en": "The text says sixty of them are in English.",
    "ar": "النص بيقول ستين منهم بالإنجليزي."
   },
   "w": [
    "",
    "Nine hundred is all the books, not the English ones.",
    "Twenty is the number of students at the reading hour.",
    "Seventeen is Nour's age."
   ]
  },
  {
   "id": "r5",
   "q": "What happens at twelve fifteen on Thursday?",
   "o": [
    "A teacher reads a story",
    "The library opens",
    "Everybody has lunch",
    "Nour finishes work"
   ],
   "a": 0,
   "why": {
    "en": "The last paragraph says the reading hour is at twelve fifteen.",
    "ar": "الفقرة الأخيرة بتقول ساعة القراءة الساعة اتناشر وربع."
   },
   "w": [
    "",
    "The library opens at eight thirty.",
    "Lunch is after the reading hour, at one o'clock.",
    "Nour works on Monday and Wednesday."
   ]
  }
 ],
 "personal": {
  "q": {
   "en": "Now you: write two sentences about a day at your school, with the day and the time.",
   "ar": "دورك: اكتب جملتين عن يوم في مدرستك، باليوم والوقت."
  },
  "help": [
   {
    "en": "On Sunday, I go to school at ... .",
    "ar": "يوم الحد بروح المدرسة الساعة ... ."
   },
   {
    "en": "My English class is on ... at ... .",
    "ar": "حصة الإنجليزي يوم ... الساعة ... ."
   }
  ]
 },
 "passage": [
  "Our school library opens on Sunday at eight thirty and closes at three forty. It is closed on Friday and Saturday, because those are the weekend.",
  "Nour works there on Monday and Wednesday. She is seventeen, and she is in her last year at school. 'I like Mondays,' she says. 'The library is quiet, and I read for an hour before the first class.'",
  "Karim and I go there on Tuesday. We sit at the table next to the window, and we do our homework. There are nine hundred books in the library, and sixty of them are in English.",
  "On Thursday there is a reading hour at twelve fifteen. A teacher reads a story, and twenty students listen. The reading hour finishes at one o'clock, and then everybody goes to lunch."
 ]
};
window.WRITING = {
 "sentences": 5,
 "minWords": 35,
 "needPhrases": 2,
 "prompt": {
  "en": "Write five sentences about your week: two days, two times, and one thing you do not do. Start with: On Sunday, I ... .",
  "ar": "اكتب خمس جمل عن أسبوعك: يومين، ووقتين، وحاجة مش بتعملها. ابدأ بـ: On Sunday, I ... ."
 },
 "help": [
  {
   "en": "Say the day and the time: On Sunday, I get up at seven o'clock.",
   "ar": "قول اليوم والوقت: On Sunday, I get up at seven o'clock."
  },
  {
   "en": "Say what you do on two different days: On Tuesday, I have English class.",
   "ar": "قول بتعمل إيه في يومين مختلفين: On Tuesday, I have English class."
  },
  {
   "en": "Say what you do not do, and when: I don't go to school on Friday.",
   "ar": "قول مش بتعمل إيه وامتى: I don't go to school on Friday."
  }
 ],
 "starters": [
  "On Sunday, I ...",
  "On Wednesday, I ...",
  "I don't ... on ..."
 ],
 "model": [
  "On Sunday, I get up at seven o'clock.",
  "I go to school at eight thirty, and I have English class at ten fifteen.",
  "On Wednesday, I go to the club at five forty.",
  "I don't go to school on Friday, because it is the weekend.",
  "On Saturday, I help my mother at home in the morning."
 ],
 "modelAr": [
  "يوم الحد بصحى الساعة سبعة.",
  "بروح المدرسة تمانية ونص، وحصة الإنجليزي عشرة وربع.",
  "يوم الأربع بروح النادي خمسة وأربعين.",
  "مش بروح المدرسة يوم الجمعة، لأن ده الويكند.",
  "يوم السبت بساعد ماما في البيت الصبح."
 ],
 "phrases": [
  "o'clock",
  "on Sunday",
  "at eight",
  "I don't"
 ]
};
window.SPEAKING = {
 "minSeconds": 20,
 "fastSeconds": 12,
 "title": {
  "en": "Speaking: the club timetable",
  "ar": "التحدث: جدول النادي"
 },
 "lead": {
  "en": "A new student wants to join the school club. Answer with the day and the time, and use at, on and o'clock.",
  "ar": "طالب جديد عايز ينضم لنادي المدرسة. جاوب باليوم والوقت، واستخدم at و on و o'clock."
 },
 "tips": [
  {
   "en": "The day takes on: on Sunday. The time takes at: at five o'clock.",
   "ar": "اليوم بياخد on، والوقت بياخد at."
  },
  {
   "en": "Say the hour first, then the minutes: six forty-five.",
   "ar": "الساعة الأول وبعدها الدقايق."
  },
  {
   "en": "Answer with a full sentence: The club opens at five o'clock on Sunday.",
   "ar": "جاوب بجملة كاملة."
  }
 ],
 "qs": [
  {
   "id": "s1",
   "q": "What day does the club open, and at what time?",
   "qAr": "النادي بيفتح أنهي يوم والساعة كام؟",
   "use": [
    "It opens on ... at ... .",
    "The club opens at ... ."
   ],
   "model": "The club opens on Sunday at five o'clock.",
   "modelAr": "النادي بيفتح يوم الحد الساعة خمسة."
  },
  {
   "id": "s2",
   "q": "What time does it close on Wednesday?",
   "qAr": "بيقفل الساعة كام يوم الأربع؟",
   "use": [
    "It closes at ... .",
    "At ... o'clock."
   ],
   "model": "It closes at eight thirty on Wednesday.",
   "modelAr": "بيقفل تمانية ونص يوم الأربع."
  },
  {
   "id": "s3",
   "q": "How many students are in the club?",
   "qAr": "فيه كام طالب في النادي؟",
   "use": [
    "There are ... students.",
    "There is one ... ."
   ],
   "model": "There are twenty students, and two teachers.",
   "modelAr": "في عشرين طالب ومدرسين اتنين."
  },
  {
   "id": "s4",
   "q": "Which days is the club closed?",
   "qAr": "النادي مقفول أنهي أيام؟",
   "use": [
    "It is closed on ... .",
    "It isn't open on ... ."
   ],
   "model": "It is closed on Friday and Saturday.",
   "modelAr": "مقفول يوم الجمعة والسبت."
  },
  {
   "id": "s5",
   "q": "What time do you arrive, and what time do you go home?",
   "qAr": "بتوصل الساعة كام، وبتروح البيت الساعة كام؟",
   "use": [
    "I arrive at ... .",
    "I go home at ... ."
   ],
   "model": "I arrive at four forty, and I go home at seven fifteen.",
   "modelAr": "بوصل أربعة وأربعين، وبروح البيت سبعة وربع."
  },
  {
   "id": "s6",
   "q": "Is there a club on your birthday? Say the day and the date.",
   "qAr": "فيه نادي يوم عيد ميلادك؟ قول اليوم والتاريخ.",
   "use": [
    "My birthday is on ... .",
    "Yes, there is. / No, there isn't."
   ],
   "model": "My birthday is on Tuesday, the fifth of May, and there is a club that day.",
   "modelAr": "عيد ميلادي يوم التلات، خمسة مايو، وفيه نادي اليوم ده."
  }
 ]
};
