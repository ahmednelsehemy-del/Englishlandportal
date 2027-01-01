/* FU4, Session 5: the content module for one session, in the same shape as fu4s1.js to fu4s4.js.

 Source of every line below:
 session = FU4/Session5.pptx, 14 slides, the song and the phonics lesson
 audio = the recordings embedded in that deck (words, song, phonics, chant)
 deck = the lecture is the deck itself, one card per slide, produced by deckbuild.py from the same file
 song = every verse read off the recording, one stretch at a time, at raised gain where the music covered the voice
 reading = the book's own poem page, shown as the picture the deck carries, with the questions built from the
           poem printed on that page. This deck has no recording of the poem, so nothing is asked that the page
           does not answer, and no passage of our own is written over the book's words.
 prep = the five words for Session 6, cut from Session 6's own words recording

 STATUS: built, not published, not yet walked.
 The story is the slot and nothing else: Ahmed is writing the stories and will send them. */

window.SESSION_KEY = 'fu4s5';
window.SESSION_LEVEL = 4;
window.SESSION_N = 5;
window.COURSE = 'FU4';

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'prep', 'story'];

window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', prep: 'prep' };

/* ---------- THE LECTURE: one card per slide, filled from the deck by mkstudy2.py ---------- */
/* ---------- THE LECTURE: the deck's 14 exercises in the deck's order, then the how card ---------- */
window.STUDY = [
 {
  "id": "how",
  "type": "how",
  "src": "deck 14 slides, Unit 2 Lessons Three to Five, book pp.16-18",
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
     "en": "Family and Friends 2, Unit 2, Lessons Three to Five, pp.16-18, 14 exercises",
     "ar": "Family and Friends 2، وحدة ٢، الدروس ٣-٥، ص١٦-١٨، ١٤ تمرين"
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
  "id": "words1",
  "type": "phrases",
  "src": "deck p.16 L3 ex1, audio 19",
  "title": {
   "en": "Listen, point and repeat: feelings",
   "ar": "اسمع وأشر وكرر: المشاعر"
  },
  "lead": {
   "en": "Five feelings for the song. Play the recording and point at each picture.",
   "ar": "خمس مشاعر للأغنية. شغّل التسجيل وأشر على كل صورة."
  },
  "items": [
   {
    "en": "tired",
    "ar": "تعبان"
   },
   {
    "en": "angry",
    "ar": "غضبان"
   },
   {
    "en": "scared",
    "ar": "خايف"
   },
   {
    "en": "brave",
    "ar": "شجاع"
   },
   {
    "en": "nervous",
    "ar": "متوتر"
   }
  ],
  "pic": "fu4s5-img1.webp",
  "audio": "fu4s5-aud1.mp3"
 },
 {
  "id": "song1",
  "type": "pics",
  "src": "deck p.16 L3 ex2, audio 20",
  "title": {
   "en": "The feelings song",
   "ar": "أغنية المشاعر"
  },
  "lead": {
   "en": "Listen and follow the words, then sing with the recording.",
   "ar": "اسمع وتابع الكلمات، وبعدين غنّي مع التسجيل."
  },
  "figs": [
   {
    "img": "fu4s5-img3.webp",
    "cap": "If you're tired and you know it, / Go to sleep! [Snore, snore] / If you're tired and you know it, / Go to sleep! [Snore, snore] / If you're tired and you know it, / And you really want to show it, / If you're tired and you know it, / Go to sleep! [Snore, snore] / If you're scared and you know it, / Hug yourself! [Hug, hug] / If you're angry and you know it, / Stamp your feet! [Stamp, stamp]"
   }
  ],
  "audio": "fu4s5-aud2.mp3"
 },
 {
  "id": "song2",
  "type": "game",
  "src": "deck p.16 L3 ex3",
  "title": {
   "en": "Sing and do",
   "ar": "غنّي واعمل الحركة"
  },
  "lead": {
   "en": "Sing again and do the action for each feeling.",
   "ar": "غنّي تاني واعمل الحركة لكل شعور."
  },
  "rules": {
   "en": "Choose the action from the song.",
   "ar": "اختار الحركة من الأغنية."
  },
  "qs": [
   {
    "q": "If you're tired and you know it ...",
    "o": [
     "Go to sleep!",
     "Hug yourself!",
     "Stamp your feet!",
     "Sit down!"
    ],
    "a": 0,
    "why": {
     "en": "Tired: go to sleep.",
     "ar": "تعبان: نام."
    }
   },
   {
    "q": "If you're scared and you know it ...",
    "o": [
     "Hug yourself!",
     "Go to sleep!",
     "Stamp your feet!",
     "Clap your hands!"
    ],
    "a": 0,
    "why": {
     "en": "Scared: hug yourself.",
     "ar": "خايف: احضن نفسك."
    }
   },
   {
    "q": "If you're angry and you know it ...",
    "o": [
     "Stamp your feet!",
     "Hug yourself!",
     "Go to sleep!",
     "Smile!"
    ],
    "a": 0,
    "why": {
     "en": "Angry: stamp your feet.",
     "ar": "غضبان: دُس برجلك."
    }
   },
   {
    "q": "The song says 'If you're tired and you know it'. What comes next?",
    "o": [
     "And you really want to show it",
     "And you really want to hide it",
     "And you want to eat it",
     "And you want to read it"
    ],
    "a": 0,
    "why": {
     "en": "The song says 'and you really want to show it'.",
     "ar": "الأغنية بتقول and you really want to show it."
    }
   }
  ]
 },
 {
  "id": "rp1",
  "type": "roleplay",
  "src": "deck p.16 Role-Play: How Do You Feel?",
  "title": {
   "en": "Role-play: how do you feel?",
   "ar": "لعب دور: إنت حاسس بإيه؟"
  },
  "lead": {
   "en": "A tells B what to do; B shows a feeling.",
   "ar": "A يقول لـ B يعمل إيه؛ و B يوري شعور."
  },
  "rules": {
   "en": "A guesses the feeling and gives the song's action; B does it. Then swap.",
   "ar": "A يخمّن الشعور ويقول حركة الأغنية؛ B يعملها. وبعدين اتبدلوا."
  },
  "roles": [
   {
    "role": "A",
    "brief": "You guess and give the action.",
    "tasks": [
     "Ask Are you tired?",
     "Say Go to sleep!",
     "Ask Are you scared?"
    ],
    "phrases": [
     "Are you tired?",
     "Go to sleep!",
     "Are you scared?"
    ]
   },
   {
    "role": "B",
    "brief": "You show the feeling and answer.",
    "tasks": [
     "Answer Yes, I'm tired.",
     "Do the action: Snore, snore ...",
     "Answer Yes, I'm scared! and hug yourself."
    ],
    "phrases": [
     "Yes, I'm tired.",
     "Snore, snore ...",
     "Yes, I'm scared!"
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
  "id": "game1",
  "type": "game",
  "src": "deck p.16 Game: If You're ... and You Know It",
  "title": {
   "en": "Game: if you're ... and you know it",
   "ar": "لعبة: لو إنت ... وإنت عارف"
  },
  "lead": {
   "en": "The leader holds up a feeling card and sings; everyone does the action. Wrong action, sit down.",
   "ar": "القائد يرفع كارت شعور ويغني؛ الكل يعمل الحركة. الحركة الغلط، اقعد."
  },
  "rules": {
   "en": "Choose the action the class does.",
   "ar": "اختار الحركة اللي الفصل بيعملها."
  },
  "qs": [
   {
    "q": "Leader sings: If you're angry and you know it ...",
    "o": [
     "Stamp your feet! Stamp, stamp!",
     "Snore, snore!",
     "Hug, hug!",
     "Clap, clap!"
    ],
    "a": 0,
    "why": {
     "en": "Angry: stamp your feet.",
     "ar": "غضبان: دُس برجلك."
    }
   },
   {
    "q": "Leader sings: If you're scared and you know it ...",
    "o": [
     "Hug yourself! Hug, hug!",
     "Stamp, stamp!",
     "Snore, snore!",
     "Jump, jump!"
    ],
    "a": 0,
    "why": {
     "en": "Scared: hug yourself.",
     "ar": "خايف: احضن نفسك."
    }
   },
   {
    "q": "Leader sings: If you're tired and you know it ...",
    "o": [
     "Go to sleep! Snore, snore!",
     "Stamp your feet!",
     "Hug yourself!",
     "Wave your hands!"
    ],
    "a": 0,
    "why": {
     "en": "Tired: go to sleep.",
     "ar": "تعبان: نام."
    }
   },
   {
    "q": "The leader shows the 'nervous' card. Which action fits best?",
    "o": [
     "Take a deep breath and say I can do it",
     "Stamp your feet",
     "Go to sleep",
     "Hug yourself"
    ],
    "a": 0,
    "why": {
     "en": "For nervous, the poem says I can do it.",
     "ar": "للمتوتر: I can do it."
    }
   }
  ]
 },
 {
  "id": "ph1",
  "type": "phrases",
  "src": "deck p.17 L4 ex1, audio 21",
  "title": {
   "en": "Listen, point and repeat: ch, sh, th",
   "ar": "اسمع وأشر وكرر: ch و sh و th"
  },
  "lead": {
   "en": "Three sounds, two words for each. Play the recording and point.",
   "ar": "تلات أصوات، وكلمتين لكل صوت. شغّل التسجيل وأشر."
  },
  "items": [
   {
    "en": "chair",
    "ar": "كرسي (ch)"
   },
   {
    "en": "teacher",
    "ar": "مدرس (ch)"
   },
   {
    "en": "shoes",
    "ar": "جزمة (sh)"
   },
   {
    "en": "fish",
    "ar": "سمكة (sh)"
   },
   {
    "en": "thumb",
    "ar": "إبهام (th)"
   },
   {
    "en": "bath",
    "ar": "بانيو (th)"
   }
  ],
  "pic": "fu4s5-img5.webp",
  "audio": "fu4s5-aud3.mp3"
 },
 {
  "id": "ph2",
  "type": "pics",
  "src": "deck p.17 L4 ex2, audio 22",
  "title": {
   "en": "The Miss Wish chant",
   "ar": "ترديد ميس ويش"
  },
  "lead": {
   "en": "Listen and follow the chant, then say it with the recording.",
   "ar": "اسمع وتابع الترديد، وبعدين قوله مع التسجيل."
  },
  "figs": [
   {
    "img": "fu4s5-img6.webp",
    "cap": "Look at my teacher, / sitting on a chair. / Her shoes are blue, / She's got long, black hair. / A picture of a bath, / And a picture of a fish. / Look at my teacher. / Her name's Miss Wish."
   }
  ],
  "audio": "fu4s5-aud4.mp3"
 },
 {
  "id": "ph3",
  "type": "game",
  "src": "deck p.17 L4 ex3",
  "title": {
   "en": "Read again: find ch, sh and th",
   "ar": "اقرا تاني: لاقي ch و sh و th"
  },
  "lead": {
   "en": "Circle the sounds in the chant.",
   "ar": "ظلل الأصوات في الترديد."
  },
  "rules": {
   "en": "Choose the sound in the word.",
   "ar": "اختار الصوت اللي في الكلمة."
  },
  "qs": [
   {
    "q": "teacher",
    "o": [
     "ch",
     "sh",
     "th"
    ],
    "a": 0,
    "why": {
     "en": "Teacher has ch.",
     "ar": "teacher فيها ch."
    }
   },
   {
    "q": "shoes",
    "o": [
     "sh",
     "ch",
     "th"
    ],
    "a": 0,
    "why": {
     "en": "Shoes has sh.",
     "ar": "shoes فيها sh."
    }
   },
   {
    "q": "bath",
    "o": [
     "th",
     "sh",
     "ch"
    ],
    "a": 0,
    "why": {
     "en": "Bath has th.",
     "ar": "bath فيها th."
    }
   },
   {
    "q": "chair",
    "o": [
     "ch",
     "th",
     "sh"
    ],
    "a": 0,
    "why": {
     "en": "Chair has ch.",
     "ar": "chair فيها ch."
    }
   }
  ]
 },
 {
  "id": "ph4",
  "type": "game",
  "src": "deck p.17 L4 ex4",
  "title": {
   "en": "Listen and join the letters",
   "ar": "اسمع ووصّل الحروف"
  },
  "lead": {
   "en": "What has the teacher got? Join each picture to its sound.",
   "ar": "المدرسة عندها إيه؟ وصّل كل صورة بصوتها."
  },
  "rules": {
   "en": "Choose the sound for the picture.",
   "ar": "اختار الصوت للصورة."
  },
  "qs": [
   {
    "q": "a picture of shoes",
    "o": [
     "sh",
     "ch",
     "th"
    ],
    "a": 0,
    "why": {
     "en": "Shoes: sh.",
     "ar": "shoes: sh."
    }
   },
   {
    "q": "a picture of a chair",
    "o": [
     "ch",
     "sh",
     "th"
    ],
    "a": 0,
    "why": {
     "en": "Chair: ch.",
     "ar": "chair: ch."
    }
   },
   {
    "q": "a picture of a thumb",
    "o": [
     "th",
     "sh",
     "ch"
    ],
    "a": 0,
    "why": {
     "en": "Thumb: th.",
     "ar": "thumb: th."
    }
   },
   {
    "q": "a picture of a fish",
    "o": [
     "sh",
     "ch",
     "th"
    ],
    "a": 0,
    "why": {
     "en": "Fish: sh.",
     "ar": "fish: sh."
    }
   }
  ]
 },
 {
  "id": "rp2",
  "type": "roleplay",
  "src": "deck p.17 Role-Play: Miss Wish's Pictures",
  "title": {
   "en": "Role-play: Miss Wish's pictures",
   "ar": "لعب دور: صور ميس ويش"
  },
  "lead": {
   "en": "A is Miss Wish; B is a pupil.",
   "ar": "A هي ميس ويش؛ B تلميذ."
  },
  "rules": {
   "en": "Miss Wish holds up a picture; the pupil says the word and the sound. Then swap.",
   "ar": "ميس ويش ترفع صورة؛ التلميذ يقول الكلمة وصوتها. وبعدين اتبدلوا."
  },
  "roles": [
   {
    "role": "Miss Wish",
    "brief": "You hold up the pictures.",
    "tasks": [
     "Ask What's this? (a fish)",
     "Ask And this? (a bath)",
     "Ask What's this? (shoes)"
    ],
    "phrases": [
     "What's this?",
     "And this?",
     "What's this?"
    ]
   },
   {
    "role": "Pupil",
    "brief": "You say the word and its sound.",
    "tasks": [
     "Say It's a fish. /sh/ ... fish!",
     "Say It's a bath. /th/ ... bath!",
     "Say They're shoes. /sh/ ... shoes!"
    ],
    "phrases": [
     "It's a fish. /sh/ ... fish!",
     "It's a bath. /th/ ... bath!",
     "They're shoes. /sh/ ... shoes!"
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
  "id": "ph5",
  "type": "game",
  "src": "deck p.17 Game: Sound Corners",
  "title": {
   "en": "Game: sound corners",
   "ar": "لعبة: أركان الصوت"
  },
  "lead": {
   "en": "Three corners: ch, sh, th. The teacher says a word and you walk to its corner.",
   "ar": "تلات أركان: ch و sh و th. المدرس يقول كلمة وإنت تروح ركنها."
  },
  "rules": {
   "en": "Choose the corner.",
   "ar": "اختار الركن."
  },
  "qs": [
   {
    "q": "Teacher says: Shoes!",
    "o": [
     "sh corner",
     "ch corner",
     "th corner"
    ],
    "a": 0,
    "why": {
     "en": "Shoes: sh.",
     "ar": "shoes: sh."
    }
   },
   {
    "q": "Teacher says: Chair!",
    "o": [
     "ch corner",
     "sh corner",
     "th corner"
    ],
    "a": 0,
    "why": {
     "en": "Chair: ch.",
     "ar": "chair: ch."
    }
   },
   {
    "q": "Teacher says: Thumb!",
    "o": [
     "th corner",
     "ch corner",
     "sh corner"
    ],
    "a": 0,
    "why": {
     "en": "Thumb: th.",
     "ar": "thumb: th."
    }
   },
   {
    "q": "Teacher says: Bath!",
    "o": [
     "th corner",
     "sh corner",
     "ch corner"
    ],
    "a": 0,
    "why": {
     "en": "Bath: th.",
     "ar": "bath: th."
    }
   }
  ]
 },
 {
  "id": "sk1",
  "type": "game",
  "src": "deck p.18 L5 ex1",
  "title": {
   "en": "Reading: how does the girl feel?",
   "ar": "قراءة: البنت حاسة بإيه؟"
  },
  "lead": {
   "en": "Look at the three pictures and the poem 'My Feelings'.",
   "ar": "بص على التلات صور وقصيدة My Feelings."
  },
  "rules": {
   "en": "Choose the feeling the picture shows.",
   "ar": "اختار الشعور اللي الصورة بتوضحه."
  },
  "qs": [
   {
    "q": "The girl is skipping with a rope and smiling.",
    "o": [
     "happy",
     "sad",
     "nervous",
     "angry"
    ],
    "a": 0,
    "why": {
     "en": "She is happy: she smiles and laughs and plays.",
     "ar": "هي مبسوطة: بتضحك وتلعب."
    }
   },
   {
    "q": "The girl is crying and her mum is with her.",
    "o": [
     "sad",
     "happy",
     "brave",
     "tired"
    ],
    "a": 0,
    "why": {
     "en": "She is sad: she cries and tells her mum.",
     "ar": "هي زعلانة: بتعيّط وتقول لمامتها."
    }
   },
   {
    "q": "The girl is standing high on a climbing frame, holding on.",
    "o": [
     "nervous",
     "happy",
     "angry",
     "thirsty"
    ],
    "a": 0,
    "why": {
     "en": "She is nervous, but she is brave and carries on.",
     "ar": "هي متوترة، بس شجاعة وتكمل."
    }
   },
   {
    "q": "What does the poem say she is never?",
    "o": [
     "bad",
     "sad",
     "happy",
     "nervous"
    ],
    "a": 0,
    "why": {
     "en": "But I am never bad.",
     "ar": "بس أنا عمري ما أكون وحش."
    }
   }
  ]
 },
 {
  "id": "sk2",
  "audio": "fu4s5-poem.mp3",
  "audioNote": {"en": "A platform recording of the poem, made for this session: the deck prints track 24 and carries no file, so this is our own reading, not the book recording.", "ar": "تسجيل من المنصة للقصيدة، معمول للجلسة دي: الديك بيطبع تراك ٢٤ ومفيهوش ملف، فدي قراءتنا إحنا مش تسجيل الكتاب."},
  "type": "pics",
  "src": "deck p.18 L5 ex2",
  "title": {
   "en": "Read and listen to the poem",
   "ar": "اقرا واسمع القصيدة"
  },
  "lead": {
   "en": "The deck's poem. The deck slide has no recording on it, so read it aloud and say it with the beat.",
   "ar": "قصيدة الديك. سلايد الديك مفيهاش تسجيل، فاقراها بصوت عالٍ وقولها بالإيقاع."
  },
  "figs": [
   {
    "img": "fu4s5-img10.webp",
    "cap": "My Feelings. Sometimes I am happy. Sometimes I am sad. Sometimes I am nervous. But I am never bad. When I'm really happy, I smile and laugh and play. When I'm really happy, It's a very good day. When I'm really sad, I cry and tell my mum. We always talk together, Then happy times can come. When I'm really nervous, I'm brave and carry on. I say, \"I can do it!\" Until my nerves are gone."
   }
  ]
 },
 {
  "id": "sk3",
  "type": "game",
  "src": "deck p.18 L5 ex3",
  "title": {
   "en": "Read again and match",
   "ar": "اقرا تاني ووصّل"
  },
  "lead": {
   "en": "Match each word from the poem to the feeling.",
   "ar": "وصّل كل كلمة من القصيدة بالشعور."
  },
  "rules": {
   "en": "Choose the feeling that goes with the word.",
   "ar": "اختار الشعور اللي يناسب الكلمة."
  },
  "qs": [
   {
    "q": "play",
    "o": [
     "happy",
     "sad",
     "nervous"
    ],
    "a": 0,
    "why": {
     "en": "When I'm really happy, I play.",
     "ar": "لما أكون مبسوط، بلعب."
    }
   },
   {
    "q": "cry",
    "o": [
     "sad",
     "happy",
     "nervous"
    ],
    "a": 0,
    "why": {
     "en": "When I'm really sad, I cry.",
     "ar": "لما أكون زعلان، بعيّط."
    }
   },
   {
    "q": "laugh",
    "o": [
     "happy",
     "nervous",
     "sad"
    ],
    "a": 0,
    "why": {
     "en": "Happy: I smile and laugh.",
     "ar": "مبسوط: أضحك."
    }
   },
   {
    "q": "be brave and carry on",
    "o": [
     "nervous",
     "sad",
     "happy"
    ],
    "a": 0,
    "why": {
     "en": "Nervous: I'm brave and carry on.",
     "ar": "متوتر: أكون شجاع وأكمل."
    }
   }
  ]
 }
];

/* ---------- PRACTICE: eight grammar questions and eight word questions ---------- */
window.PRACTICE = {"pass": 0.7, "draw": 15, "gIntro": {"en": "Grammar questions", "ar": "أسئلة القواعد"}, "gBody": {"en": "Every item here asks about this session only: asking how someone feels and answering yes or no.", "ar": "كل سؤال هنا عن هذه الجلسة فقط: السؤال عن شعور أحد والإجابة بنعم أو لا."}, "vIntro": {"en": "Word questions", "ar": "أسئلة الكلمات"}, "vBody": {"en": "Every item here asks about the words of this session and the sounds ch, sh and th.", "ar": "كل سؤال هنا عن كلمات هذه الجلسة وأصوات ch وsh وth."}, "grammarIds": ["g1", "g2", "g3", "g4", "g5", "g6", "g7", "g8"], "vocabIds": ["v1", "v2", "v3", "v4", "v5", "v6", "v7", "v8"], "bank": [{"id": "g1", "kind": "mc", "ctx": "Asking about you", "q": "___ you tired?", "o": ["Are", "Is", "Am", "Do"], "a": 0, "why": "You ask about one person you are talking to with Are: \"Are you tired?\"", "ar": "تسأل عن الشخص الذي تكلمه بـ Are."}, {"id": "g2", "kind": "mc", "ctx": "Yes", "q": "Are you scared? Yes, I ___.", "o": ["am", "are", "is", "do"], "a": 0, "why": "The question uses Are you, so the short answer is Yes, I am.", "ar": "السؤال بـ Are you، فالإجابة Yes, I am."}, {"id": "g3", "kind": "mc", "ctx": "No", "q": "Are you angry? No, I'm ___.", "o": ["not", "no", "don't", "aren't"], "a": 0, "why": "A negative short answer is No, I'm not.", "ar": "الإجابة المنفية No, I'm not."}, {"id": "g4", "kind": "mc", "ctx": "Asking about him", "q": "___ he nervous?", "o": ["Is", "Are", "Am", "Do"], "a": 0, "why": "One other person takes Is: \"Is he nervous?\"", "ar": "شخص واحد آخر يأخذ Is."}, {"id": "g5", "kind": "mc", "ctx": "No, about him", "q": "Is he hungry? No, he ___.", "o": ["isn't", "aren't", "am not", "don't"], "a": 0, "why": "The question uses Is he, so the short answer is No, he isn't.", "ar": "السؤال بـ Is he، فالإجابة No, he isn't."}, {"id": "g6", "kind": "mc", "ctx": "Asking about two people", "q": "___ they happy?", "o": ["Are", "Is", "Am", "Does"], "a": 0, "why": "Two people take Are: \"Are they happy?\"", "ar": "شخصان يأخذان Are."}, {"id": "g7", "kind": "mc", "ctx": "Yes, about them", "q": "Are they cold? Yes, they ___.", "o": ["are", "is", "am", "do"], "a": 0, "why": "The question uses Are they, so the short answer is Yes, they are.", "ar": "السؤال بـ Are they، فالإجابة Yes, they are."}, {"id": "g8", "kind": "mc", "ctx": "Talking about yourself", "q": "I ___ brave. I can do it!", "o": ["am", "is", "are", "be"], "a": 0, "why": "With I the verb is am: \"I am brave.\"", "ar": "مع I نستخدم am."}, {"id": "v1", "kind": "mc", "ctx": "ch, sh or th?", "q": "Which word begins with the sound /ch/?", "o": ["chair", "shoes", "fish", "thumb"], "a": 0, "why": "Chair begins with /ch/.", "ar": "chair تبدأ بصوت /ch/."}, {"id": "v2", "kind": "mc", "ctx": "ch, sh or th?", "q": "Which word begins with the sound /sh/?", "o": ["shoes", "chair", "thumb", "bath"], "a": 0, "why": "Shoes begins with /sh/.", "ar": "shoes تبدأ بصوت /sh/."}, {"id": "v3", "kind": "mc", "ctx": "ch, sh or th?", "q": "Which word begins with the sound /th/?", "o": ["thumb", "chair", "fish", "shoes"], "a": 0, "why": "Thumb begins with /th/.", "ar": "thumb تبدأ بصوت /th/."}, {"id": "v4", "kind": "mc", "ctx": "In the chant", "q": "Look at my ___, sitting on a chair.", "o": ["teacher", "shoes", "bath", "thumb"], "a": 0, "why": "The chant says \"Look at my teacher, sitting on a chair.\"", "ar": "الأنشودة تقول \"Look at my teacher, sitting on a chair.\""}, {"id": "v5", "kind": "mc", "ctx": "In the chant", "q": "Her ___ are blue.", "o": ["shoes", "fish", "thumb", "bath"], "a": 0, "why": "The chant says \"Her shoes are blue.\"", "ar": "الأنشودة تقول \"Her shoes are blue.\""}, {"id": "v6", "kind": "mc", "ctx": "Which sound?", "q": "Which word has the sound /sh/ in it?", "o": ["fish", "chair", "thumb", "bath"], "a": 0, "why": "Fish ends with /sh/.", "ar": "fish تنتهي بصوت /sh/."}, {"id": "v7", "kind": "mc", "ctx": "Which sound?", "q": "Which word has the sound /th/ in it?", "o": ["bath", "shoes", "teacher", "chair"], "a": 0, "why": "Bath ends with /th/.", "ar": "bath تنتهي بصوت /th/."}, {"id": "v8", "kind": "mc", "ctx": "Which sound?", "q": "Which word has the sound /ch/ in it?", "o": ["teacher", "fish", "bath", "shoes"], "a": 0, "why": "Teacher has /ch/ in the middle.", "ar": "teacher بها صوت /ch/ في الوسط."}]};

/* ---------- LISTENING: the deck's own chant recording ---------- */
window.LISTEN = {
 "people": {"Boy": {"en": "Boy", "ar": "ولد"}, "Sara": {"en": "Sara", "ar": "سارة"}},
 "title": {
  "en": "Listening: photos on my phone",
  "ar": "استماع: صور على تليفوني"
 },
 "lead": {
  "en": "A platform recording, made for this session: Sara shows family photos and the children practise the th, sh and ch sounds that come out of them. It uses has got and descriptions, and it is not the book's teacher or its picture.",
  "ar": "تسجيل من المنصة، معمول للجلسة دي: سارة بتوري صور العيلة والأطفال بيتدربوا على أصوات th وsh وch اللي فيها. بيستخدم has got والوصف، ومش مدرسة الكتاب ولا صورته."
 },
 "audio": "fu4s5-listen2.mp3",
 "tts": true,
 "intro": {
  "en": "Photos on my phone",
  "ar": "صور على تليفوني"
 },
 "dlg": {
  "audio": "fu4s5-listen2.mp3",
  "tts": true,
  "lines": [
   {
    "id": "l1",
    "who": "Boy",
    "text": "Show me the photos on your phone, Sara."
   },
   {
    "id": "l2",
    "who": "Sara",
    "text": "Look. This is my aunt. She's got short brown hair and a big smile."
   },
   {
    "id": "l3",
    "who": "Boy",
    "text": "Has she got a dog?"
   },
   {
    "id": "l4",
    "who": "Sara",
    "text": "Yes, she has. It's got three legs and one ear! Three. Th-ree."
   },
   {
    "id": "l5",
    "who": "Boy",
    "text": "Three. Thumb, three, bath. Those are hard sounds."
   },
   {
    "id": "l6",
    "who": "Sara",
    "text": "Say them slowly: th-umb, th-ree, b-ath. And here is my cousin with her fish."
   },
   {
    "id": "l7",
    "who": "Boy",
    "text": "Fish! Sh. And she's got new shoes. Sh-oo-s."
   },
   {
    "id": "l8",
    "who": "Sara",
    "text": "Ch-air, ch-eese, sh-oo-s, f-ish. Now you say them with me."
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
   "q": "What is Sara showing?",
   "o": [
    "Photos on her phone",
    "A book",
    "A dog",
    "Her shoes"
   ],
   "a": 0,
   "why": {
    "en": "The boy says \"Show me the photos on your phone, Sara.\"",
    "ar": "The boy says \"Show me the photos on your phone, Sara.\""
   }
  },
  {
   "id": "l2q",
   "q": "What has her aunt got?",
   "o": [
    "Short brown hair and a big smile",
    "Long black hair",
    "A new chair",
    "Three dogs"
   ],
   "a": 0,
   "why": {
    "en": "Sara says \"She's got short brown hair and a big smile.\"",
    "ar": "Sara says \"She's got short brown hair and a big smile.\""
   }
  },
  {
   "id": "l3q",
   "q": "What has the dog got?",
   "o": [
    "Three legs and one ear",
    "Two ears and a big smile",
    "Four legs",
    "New shoes"
   ],
   "a": 0,
   "why": {
    "en": "Sara says \"It's got three legs and one ear!\"",
    "ar": "Sara says \"It's got three legs and one ear!\""
   }
  },
  {
   "id": "l4q",
   "q": "Which sounds are hard for the boy?",
   "o": [
    "th, sh and ch",
    "a, e and i",
    "b, f and m",
    "s, t and p"
   ],
   "a": 0,
   "why": {
    "en": "He names three, thumb, bath, then fish and shoes: th, sh and ch.",
    "ar": "He names three, thumb, bath, then fish and shoes: th, sh and ch."
   }
  },
  {
   "id": "l5q",
   "q": "What has the cousin got?",
   "o": [
    "A fish and new shoes",
    "A dog and a chair",
    "A phone",
    "Short hair"
   ],
   "a": 0,
   "why": {
    "en": "Sara says her cousin has a fish, and the boy says she has new shoes.",
    "ar": "Sara says her cousin has a fish, and the boy says she has new shoes."
   }
  },
  {
   "id": "l6q",
   "q": "What does Sara ask the boy to do at the end?",
   "o": [
    "Say the sounds with her",
    "Go home",
    "Take a photo",
    "Feed the fish"
   ],
   "a": 0,
   "why": {
    "en": "She says \"Now you say them with me.\"",
    "ar": "She says \"Now you say them with me.\""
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
    "en": "Three things to hear: whose photos they are, what the aunt and the dog have got, and which sounds the children practise.",
    "ar": "تلات حاجات تسمعها: صور مين، وعند العمة والكلب إيه، والأطفال بيتدربوا على أنهي أصوات."
   },
   "where": {
    "en": "You will hear the whole conversation on the next step. Play it once, then answer the questions.",
    "ar": "هتسمع المحادثة كلها في الخطوة اللي بعدها. شغّلها مرة، وبعدين جاوب الأسئلة."
   }
  }
 ]
};

/* ---------- READING: the poem page, shown as the deck carries it ---------- */
window.READING = {
 "title": {
  "en": "Grandma's shop",
  "ar": "محل جدتي"
 },
 "pass": 0.6,
 "text": [
  "My grandma has got a small shop.",
  "She has got three chairs, a table and a big fish in a bowl.",
  "She has got cheese and fresh fish, and shoes next to the door.",
  "\"Say it slowly,\" she says. \"Ch-eese. F-ish. Sh-oo-s.\"",
  "My little brother has got a sore thumb. \"Th-umb,\" says Grandma.",
  "She has got a big smile, and she has got the best shop in the street."
 ],
 "note": {
  "en": "Six questions about the passage. Every answer is in it.",
  "ar": "ست أسئلة عن النص. كل إجابة موجودة فيه."
 },
 "qs": [
  {
   "id": "r1",
   "q": "What has Grandma got?",
   "o": [
    "A small shop",
    "A big school",
    "A farm",
    "A boat"
   ],
   "a": 0,
   "why": {
    "en": "The passage says she has got a small shop.",
    "ar": "The passage says she has got a small shop."
   }
  },
  {
   "id": "r2",
   "q": "How many chairs has she got?",
   "o": [
    "Three",
    "Two",
    "Five",
    "One"
   ],
   "a": 0,
   "why": {
    "en": "She has got three chairs.",
    "ar": "She has got three chairs."
   }
  },
  {
   "id": "r3",
   "q": "What is in the bowl?",
   "o": [
    "A big fish",
    "Cheese",
    "Shoes",
    "A thumb"
   ],
   "a": 0,
   "why": {
    "en": "She has got a big fish in a bowl.",
    "ar": "She has got a big fish in a bowl."
   }
  },
  {
   "id": "r4",
   "q": "Where are the shoes?",
   "o": [
    "Next to the door",
    "On the table",
    "In the bowl",
    "Behind the chairs"
   ],
   "a": 0,
   "why": {
    "en": "The passage says the shoes are next to the door.",
    "ar": "The passage says the shoes are next to the door."
   }
  },
  {
   "id": "r5",
   "q": "Who has got a sore thumb?",
   "o": [
    "Her little brother",
    "Grandma",
    "The fish",
    "The teacher"
   ],
   "a": 0,
   "why": {
    "en": "The passage says my little brother has got a sore thumb.",
    "ar": "The passage says my little brother has got a sore thumb."
   }
  },
  {
   "id": "r6",
   "q": "Which three sounds does Grandma practise?",
   "o": [
    "ch, sh and th",
    "a, e and i",
    "b, f and m",
    "s, t and p"
   ],
   "a": 0,
   "why": {
    "en": "She says ch-eese, f-ish and th-umb: ch, sh and th.",
    "ar": "She says ch-eese, f-ish and th-umb: ch, sh and th."
   }
  }
 ]
};

/* ---------- WRITING ---------- */
window.WRITING = {"sentences": 5, "minWords": 25, "needPhrases": 3, "prompt": {"en": "Write five sentences about how you feel and what you do.", "ar": "اكتب خمس جمل عن شعورك وما تفعله."}, "help": [{"en": "Start with how you feel: I'm happy today.", "ar": "ابدأ بشعورك: I'm happy today."}, {"en": "Then say what you do: When I'm happy, I play.", "ar": "ثم قُل ماذا تفعل."}, {"en": "Finish with a negative: I'm not sad.", "ar": "اختم بجملة منفية: I'm not sad."}], "starters": ["I'm happy today.", "When I'm happy, I ...", "Sometimes I am nervous.", "I'm not scared.", "I say, I can do it!"], "phrases": ["happy", "sad", "nervous", "brave", "tired", "angry", "scared", "laugh", "play", "cry", "my mum", "I can do it", "not", "really"], "model": ["I'm happy today.", "When I'm happy, I smile and play.", "Sometimes I am nervous, but I'm brave.", "I say, I can do it!", "I'm not sad today."]};

/* ---------- SPEAKING ---------- */
window.SPEAKING = {"minSeconds": 8, "fastSeconds": 4, "qs": [{"en": "Are you tired today? Answer yes or no, then say why.", "ar": "هل أنت تعبان اليوم؟ أجب بنعم أو لا، ثم قل لماذا."}, {"en": "What do you do when you are really happy?", "ar": "ماذا تفعل عندما تكون سعيدًا جدًا؟"}, {"en": "When are you nervous? What do you say?", "ar": "متى تكون متوترًا؟ وماذا تقول؟"}, {"en": "Say one thing you can do when you are scared.", "ar": "قُل شيئًا واحدًا تستطيع فعله عندما تكون خائفًا."}], "tips": [{"en": "Say a whole sentence, not one word.", "ar": "قُل جملة كاملة، لا كلمة واحدة."}, {"en": "Use the poem's words: I say, I can do it!", "ar": "استخدم كلمات القصيدة."}, {"en": "Take your time. Nothing here is timed.", "ar": "خُذ وقتك."}]};

/* ---------- SHADOWING: the song, verse by verse, all four read off the recording ---------- */
window.SHADOW = {
 "slow": "fu4s5-listen2-slow.mp3",
 "audio": "fu4s5-listen2.mp3",
 "minTakes": 1,
 "note": {
  "en": "Our own conversation, shadowed as one take from start to finish while it plays. The slow version is the same conversation at three quarters speed with the pitch kept.",
  "ar": "محادثتنا، تتظلل مرة واحدة من الأول للآخر وهي شغالة. النسخة البطيئة نفس المحادثة بسرعة تلات ترباع مع الحفاظ على النبرة."
 },
 "lines": [
  {
   "id": "s01",
   "who": "Conversation",
   "slow": "fu4s5-listen2-slow.mp3",
   "start": 0,
   "end": 54.2,
   "text": "The whole conversation, from the first turn to the last.",
   "ar": "المحادثة كلها، من أول دور لآخر دور.",
   "tip": {
    "en": "Play the slow version first, then shadow the natural one.",
    "ar": "شغّل النسخة البطيئة الأول، وبعدين ظلّل الطبيعية."
   }
  }
 ]
};

/* ---------- PREPARATION for Session 6 ---------- */
window.PREP = {"next": 6, "title": {"en": "Next time: I can ride a bike!", "ar": "المرة القادمة: أستطيع ركوب الدراجة!"}, "vocab": [{"en": "ride a bike", "ar": "يركب دراجة", "audio": "prep-fu4s5-w01.mp3"}, {"en": "ride a horse", "ar": "يركب حصانًا", "audio": "prep-fu4s5-w02.mp3"}, {"en": "skate", "ar": "يتزحلق على الجليد", "audio": "prep-fu4s5-w03.mp3"}, {"en": "skateboard", "ar": "لوح التزحلق", "audio": "prep-fu4s5-w04.mp3"}, {"en": "play tennis", "ar": "يلعب تنس", "audio": "prep-fu4s5-w05.mp3"}], "wordsAudio": true, "errorNote": {"en": "Each word is the recording's own, cut from Session 6's words track.", "ar": "كل كلمة من التسجيل نفسه."}, "quiz": [{"id": "q1", "q": "You do this on a horse.", "o": ["ride a horse", "ride a bike", "skate", "play tennis"], "a": 0, "why": "Ride a horse: you sit on the horse and it goes."}, {"id": "q2", "q": "You stand on a board with four wheels.", "o": ["skateboard", "skate", "play football", "ride a bike"], "a": 0, "why": "A skateboard is the board with four wheels."}, {"id": "q3", "q": "You hit a ball over a net with a racket.", "o": ["play tennis", "play football", "skate", "ride a horse"], "a": 0, "why": "Tennis is the game with a racket and a net."}, {"id": "q4", "q": "You move on ice with boots that have blades.", "o": ["skate", "skateboard", "ride a bike", "play tennis"], "a": 0, "why": "Skate: you move on the ice with skates."}], "pass": 0.7, "readingTitle": {"en": "The words you will hear", "ar": "الكلمات التي ستسمعها"}, "marks": [{"en": "ride a bike", "ar": "يركب دراجة"}, {"en": "ride a horse", "ar": "يركب حصانًا"}, {"en": "skate", "ar": "يتزحلق"}, {"en": "skateboard", "ar": "لوح التزحلق"}, {"en": "play tennis", "ar": "يلعب تنس"}], "readQ": {"en": "Which of these can you do? Say one you can do and one you can't.", "ar": "أي من هذه تستطيع فعله؟"}, "dialogue": [{"who": "Tim", "text": "Grandpa, can you help me? I can't ride a bike.", "audio": "prep-fu4s5-s01.mp3"}, {"who": "Grandpa", "text": "Yes, I can help you. Look at me.", "audio": "prep-fu4s5-s02.mp3"}, {"who": "Tim", "text": "Can I ride it now?", "audio": "prep-fu4s5-s03.mp3"}, {"who": "Grandpa", "text": "Yes, you can. You can ride a bike!", "audio": "prep-fu4s5-s04.mp3"}], "dialoguePending": false, "task": {"en": "Before next time: listen to the five words twice, and be ready to say one thing you can do and one thing you can't.", "ar": "قبل المرة القادمة: اسمع الكلمات الخمس مرتين."}};

/* ---------- THE STORY: the slot, ready and empty ----------
 Ahmed is writing the stories himself and will send them. The part sits in its place as the last part of the
 session and shows the platform's calm "coming" line until a story arrives. When it does it drops in as one
 part of this session: { id, session: 5, file, poster, line: { en, ar }, qs: [ { id, q, o, a, why } ] } */
window.STORY = {
 title: { en: 'The story', ar: 'القصة' },
 pass: 0.6,
 parts: []
};
