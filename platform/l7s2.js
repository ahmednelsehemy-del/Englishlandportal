/* Level 7 Session 2 - Always doing something, built from Session2 (3).pptx.
   The deck's own material: the "What's Jacob's flatmate like?" listening, the
   Notice box that puts always with a continuous verb for a thing somebody does
   too often, exercise B and its seven sentences to turn round, the pair work,
   the strategy page on at least, the three conversations to add at least to,
   the funny-little-habits group work, the discussion on a famous person, the
   four biographies with the adjective match, the "I didn't know that!" chart,
   and the personal profile writing.
   The listening (62.42 s, two colleagues in an office kitchen), the six slow
   clips and the preparation video (49.14 s, six cards, "Before Session 3") are
   in this folder and every window is measured from the recording. The script
   they came from is audio-scripts/l7s2.txt. Two settled points are kept there
   and here: l08 and shadow s03 read "she's" because the voice says "she's",
   and "organised" keeps its s throughout.
   Author: English Land builder <builder@englishlandacademy.info>
*/
window.SESSION_KEY = 'l7s2';
window.SESSION_N = 2;

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];

/* small helpers, so every item below reads as one line */
const T = (en, ar) => ({ en: en, ar: ar });
const MC = (id, ctx, q, o, a, whyEn, whyAr, w) => ({ id: id, kind: 'mc', ctx: ctx, q: q, o: o, a: a, why: whyEn, ar: whyAr, w: w });
const Q = (id, q, o, a, whyEn, whyAr) => ({ id: id, q: q, o: o, a: a, why: T(whyEn, whyAr) });

window.STUDY = [
 {
  "id": "s01",
  "type": "class",
  "src": "deck slide 1",
  "title": {
   "en": "Session 2: habits and little known facts",
   "ar": "الجلسة ٢: العادات وحقائق مش معروفة"
  },
  "lead": {
   "en": "This session is about habits: things people do again and again, with always and a continuous verb. Then we read about famous people and listen to five people saying something we did not know about them.",
   "ar": "الجلسة دي عن العادات: حاجات الناس بتعملها كل شوية، بـ always والفعل المستمر. وبعدين نقرا عن مشاهير ونسمع خمسة ناس بيقولوا حاجة مش عارفينها عنهم."
  }
 },
 {
  "id": "s02",
  "type": "game",
  "src": "deck slide 2 - conversation strategy",
  "title": {
   "en": "Who is describing a habit?",
   "ar": "مين بيوصف عادة؟"
  },
  "lead": {
   "en": "Read the two sentences. Kate says her brother is always borrowing her car and it is annoying. Jenny says sometimes her brother borrows her car, but that is OK. Who is describing a habit, and why?",
   "ar": "اقرا الجملتين. كيت بتقول أخوها دايمًا بياخد عربيتها وده بيضايقها. چيني بتقول ساعات أخوها بياخد العربيتة ومفيش مشكلة. مين اللي بيوصف عادة، وليه؟"
  },
  "rules": {
   "en": "One name, then the reason.",
   "ar": "اسم واحد، وبعده السبب."
  },
  "qs": [
   {
    "q": "Who is describing a habit, Kate or Jenny?",
    "a": "Kate",
    "why": {
     "en": "Kate says is always borrowing: always plus a continuous verb describes something a person does again and again, and the tone shows it bothers her. Jenny says sometimes, which is an occasional event, not a habit.",
     "ar": "كيت بتقول is always borrowing: always مع الفعل المستمر بتوصف حاجة الشخص بيعملها كل شوية، والنبرة بتوضح إنها مضايقة. چيني بتقول sometimes، وده حدث أحيانًا مش عادة."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/l7s2/img1.webp"
   },
   {
    "file": "deck/l7s2/img2.webp"
   }
  ]
 },
 {
  "id": "s03",
  "type": "game",
  "src": "deck slide 3 - listening",
  "title": {
   "en": "Listening: what is Jacob's roommate like?",
   "ar": "سماع: زميل جيكوب عامله إيه؟"
  },
  "lead": {
   "en": "Play the recording once. Alexis asks Jacob about his new roommate. Answer the two questions below from what you hear.",
   "ar": "شغّل التسجيل مرة. أليكسيس بتسأل جيكوب عن زميله الجديد. جاوب السؤالين دول من اللي بتسمعه."
  },
  "rules": {
   "en": "Short answers, in your own words.",
   "ar": "إجابات قصيرة بكلامك."
  },
  "qs": [
   {
    "q": "What is Jacob's new roommate like?",
    "a": "He is always working, at the library or sitting at the computer. He is easygoing, he does not mind Jacob borrowing his things, and he does not throw wild parties or play music all night.",
    "why": {
     "en": "Jacob says: he's always working... he's pretty easygoing. I'm always borrowing his stuff, and he doesn't mind. Alexis adds: at least he's not always throwing wild parties or playing music all night.",
     "ar": "جيكوب بيقول: he's always working... he's pretty easygoing. I'm always borrowing his stuff, and he doesn't mind. وأليكسيس بتضيف: at least he's not always throwing wild parties or playing music all night."
    }
   },
   {
    "q": "What was Jacob's old roommate like?",
    "a": "She was unpleasant: she was always talking about people behind their backs.",
    "why": {
     "en": "Alexis says: she was so unpleasant... she was always talking about people behind their backs.",
     "ar": "أليكسيس بتقول: she was so unpleasant... she was always talking about people behind their backs."
    }
   }
  ],
  "audio": "l7s2-track1.mp3"
 },
 {
  "id": "s04",
  "type": "class",
  "src": "deck slide 4 - listen and read",
  "title": {
   "en": "Listen and read the conversation",
   "ar": "اتسمع واقرا المحادثة"
  },
  "lead": {
   "en": "Play the recording again and read the conversation. Then read it in pairs, one of you Alexis and one Jacob, and swap. Notice every place where always is used with a continuous verb.",
   "ar": "شغّل التسجيل تاني واقرا المحادثة. وبعدين اقراها في مجموعات اتنين، واحد أليكسيس وواحد جيكوب، وبعدين اتبادلوا. ركّز على كل مكان فيه always مع فعل مستمر."
  },
  "pics": [
   {
    "file": "deck/l7s2/img4.webp"
   }
  ],
  "audio": "l7s2-track1.mp3"
 },
 {
  "id": "s05",
  "type": "game",
  "src": "deck slides 5 and 6 - the exercise",
  "title": {
   "en": "Change these sentences to habits",
   "ar": "حوّل الجمل دي لعادات"
  },
  "lead": {
   "en": "Change the underlined parts to describe habits with always and a continuous verb. Number 1 is done for you: I lose things becomes I'm always losing things.",
   "ar": "حوّل الأجزاء اللي تحتها خط لتصف عادات بـ always وفعل مستمر. رقم ١ محلول: I lose things تبقى I'm always losing things."
  },
  "rules": {
   "en": "One sentence for each number.",
   "ar": "جملة واحدة لكل رقم."
  },
  "qs": [
   {
    "q": "2 Everyone in my family loves music. We sing together.",
    "a": "We're always singing together.",
    "why": {
     "en": "always plus the continuous of sing.",
     "ar": "always مع الفعل المستمر لـ sing."
    }
   },
   {
    "q": "3 My brother is really generous with his time. He fixes my computer.",
    "a": "He's always fixing my computer.",
    "why": {
     "en": "always plus the continuous of fix.",
     "ar": "always مع الفعل المستمر لـ fix."
    }
   },
   {
    "q": "4 My father is a workaholic. He comes home late. And he brings work home with him, too.",
    "a": "He's always coming home late. And he's always bringing work home with him, too.",
    "why": {
     "en": "Both verbs become always plus continuous.",
     "ar": "الفعلين بيبقوا always مع الفعل المستمر."
    }
   },
   {
    "q": "5 My college roommate was really funny. She made us laugh. You know, she told jokes.",
    "a": "She was always making us laugh. You know, she was always telling jokes.",
    "why": {
     "en": "Past habit, so was always plus the -ing form.",
     "ar": "عادة في الماضي، فـ was always مع الفعل + ing."
    }
   },
   {
    "q": "6 A friend of mine complains she's broke, but she buys herself expensive clothes.",
    "a": "She's always complaining she's broke, but she's always buying herself expensive clothes.",
    "why": {
     "en": "Both verbs take always plus continuous.",
     "ar": "الفعلين بياخدوا always مع الفعل المستمر."
    }
   },
   {
    "q": "7 One of my friends is totally unreliable. He cancels plans at the last minute.",
    "a": "He's always cancelling plans at the last minute.",
    "why": {
     "en": "Note the double l in cancelling.",
     "ar": "خد بالك من اللام المضعّفة في cancelling."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/l7s2/img5.webp"
   },
   {
    "file": "deck/l7s2/img6.webp"
   }
  ]
 },
 {
  "id": "s06",
  "type": "class",
  "src": "deck slide 7 - pair work",
  "title": {
   "en": "Tell your partner about a habit",
   "ar": "احكي لزميلك عن عادة"
  },
  "lead": {
   "en": "Pair work: tell your partner about your habits, or the habits of your family and friends, using the ideas on the page or your own. Example: My brother's really funny. He's always telling jokes. Listen to your partner and ask one question about each habit.",
   "ar": "شغل مجموعات اتنين: احكي لزميلك عن عاداتك، أو عادات أهلك وأصحابك، بالأفكار اللي في الصفحة أو من عندك. مثال: My brother's really funny. He's always telling jokes. اسمع زميلك واسأله سؤال واحد عن كل عادة."
  },
  "pics": [
   {
    "file": "deck/l7s2/img7.webp"
   }
  ]
 },
 {
  "id": "s07",
  "type": "class",
  "src": "deck slide 8 - strategy plus",
  "title": {
   "en": "At least: find the positive side",
   "ar": "At least: شوف الناحية الحلوة"
  },
  "lead": {
   "en": "At least points out the positive side of a situation. Jacob's friend says his roommate is always working, and the answer is: Well, at least he's not always throwing wild parties. The page notes at least is one of the top 500 words and expressions.",
   "ar": "At least بتوضح الناحية الحلوة في الموقف. صاحب جيكوب بيقول زميله دايمًا شغال، والرد: Well, at least he's not always throwing wild parties. والصفحة بتقول إن at least من أكتر ٥٠٠ كلمة وتعبير استخدامًا."
  },
  "pics": [
   {
    "file": "deck/l7s2/img8.webp"
   }
  ]
 },
 {
  "id": "s08",
  "type": "game",
  "src": "deck slide 9 - the exercise",
  "title": {
   "en": "Add at least in two places",
   "ar": "حط at least في مكانين"
  },
  "lead": {
   "en": "In each conversation, find two places to add at least so the speaker points out the positive side. Then practise the conversations in pairs. Conversation 1 has one place done for you: Yeah, but at least she apologizes.",
   "ar": "في كل محادثة، لاقي مكانين تحط فيهم at least عشان المتكلم يوضح الناحية الحلوة. وبعدين اتمرن على المحادثات في مجموعات اتنين. المحادثة ١ فيها مكان محلول: Yeah, but at least she apologizes."
  },
  "rules": {
   "en": "Two places for each conversation.",
   "ar": "مكانين لكل محادثة."
  },
  "qs": [
   {
    "q": "Conversation 1: the girlfriend is always late and always apologizing; the other girlfriend never says she is sorry.",
    "a": "B: Yeah, but at least she apologizes. And A: I know, and at least my girlfriend calls to say she'll be late.",
    "why": {
     "en": "The two positives are that she apologizes and that she calls to say she will be late.",
     "ar": "الحاجتين الحلوين إنها بتعتذر وإنها بتتصل تقول إنها هتتأخر."
    }
   },
   {
    "q": "Conversation 2: the friend is always borrowing CDs and giving them back weeks later.",
    "a": "B: Well, at least he returns them to you. And A: Yeah, and at least he never damages any of them.",
    "why": {
     "en": "The positives are that he returns them and never damages them.",
     "ar": "الحاجتين الحلوين إنه بيرجعهم ومش بيبوّظهم."
    }
   },
   {
    "q": "Conversation 3: the brother is always getting good grades and it is impossible to keep up with him.",
    "a": "B: Yeah, but at least you're doing your best, right? And A: That's true. And at least I enjoy my classes.",
    "why": {
     "en": "The positives are doing your best and enjoying your classes.",
     "ar": "الحاجتين الحلوين إنك بتعمل اللي تقدر عليه وإنك مستمتع بالحصص."
    }
   }
  ],
  "pics": [
   {
    "file": "deck/l7s2/img9.webp"
   }
  ]
 },
 {
  "id": "s09",
  "type": "class",
  "src": "deck slide 10 - talk about it",
  "title": {
   "en": "Funny little habits",
   "ar": "عادات صغيرة مضحكة"
  },
  "lead": {
   "en": "Group work: who in your group is always doing these things? Ask about each item on the list: always checking phone messages, eating candy or chewing gum, falling asleep in class, singing or whistling, forgetting things, telling jokes, losing things, daydreaming, breaking things, looking in mirrors. Then think of something positive to say about each habit with at least. Example: I'm always checking my messages, but at least I don't do it in class.",
   "ar": "شغل مجموعات: مين في المجموعة بتاعكم دايمًا بيعمل الحاجات دي؟ اسألوا عن كل بند في القايمة: بيتشيك على الرسايل، بياكل حلوى أو بيمضغ لبانة، بينام في الحصة، بيغني أو بيصفّر، بينسى، بيقول نكت، بيضيّع حاجات، بيحلم في الهوا، بيكسر حاجات، بيبص في المراية. وبعدين لاقوا حاجة حلوة تقولوها عن كل عادة بـ at least. مثال: I'm always checking my messages, but at least I don't do it in class."
  },
  "pics": [
   {
    "file": "deck/l7s2/img10.webp"
   }
  ]
 },
 {
  "id": "s10",
  "type": "class",
  "src": "deck slide 11 - a famous person",
  "title": {
   "en": "An interesting fact about a famous person",
   "ar": "حقيقة مثيرة عن مشهور"
  },
  "lead": {
   "en": "Do you know an interesting fact about a famous person? Tell the class one fact, not the person's job: something surprising about them, the way the reading on the next cards does. The slide shows three famous faces to start you off.",
   "ar": "انت عارف حقيقة مثيرة عن حد مشهور؟ قول للفصل حقيقة واحدة، مش وظيفته: حاجة تفاجئ الناس، زي اللي في القراية اللي جاية. السلايد فيها تلات وجوه مشهورة تبدأ بيهم."
  },
  "pics": [
   {
    "file": "deck/l7s2/img11.webp"
   },
   {
    "file": "deck/l7s2/img12.webp"
   },
   {
    "file": "deck/l7s2/img13.webp"
   },
   {
    "file": "deck/l7s2/img14.webp"
   }
  ]
 },
 {
  "id": "s11",
  "type": "class",
  "src": "deck slide 12 - vocabulary",
  "title": {
   "en": "Match the adjectives to the definitions",
   "ar": "وصّل الصفات بالمعاني"
  },
  "lead": {
   "en": "Find these six adjectives in the biographies on the next cards, then match each one to its definition: supportive, versatile, demanding, humble, impeccable, accomplished.",
   "ar": "لاقي الست صفات دول في السير اللي في الكروت الجاية، وبعدين وصّل كل واحدة بمعناها: supportive و versatile و demanding و humble و impeccable و accomplished."
  },
  "pics": [
   {
    "file": "deck/l7s2/img15.webp"
   }
  ]
 },
 {
  "id": "s12",
  "type": "game",
  "src": "deck slide 12 - the matching",
  "title": {
   "en": "Six adjectives, six definitions",
   "ar": "ست صفات وست معاني"
  },
  "lead": {
   "en": "Match each adjective to its definition. One definition for each adjective, and every definition is used once.",
   "ar": "وصّل كل صفة بمعناها. معنى واحد لكل صفة، وكل معنى بيتستخدم مرة واحدة."
  },
  "rules": {
   "en": "One letter for each number.",
   "ar": "حرف واحد لكل رقم."
  },
  "qs": [
   {
    "q": "1 supportive",
    "a": "e. helpful and encouraging",
    "why": {
     "en": "Supportive people help you and encourage you. Alicia Keys's mother was supportive and always encouraged her to keep playing.",
     "ar": "الشخص الـ supportive بيساعدك وبيشجعك. أم أليشيا كيز كانت supportive ودايمًا بتشجعها تكمل العزف."
    }
   },
   {
    "q": "2 versatile",
    "a": "a. multitalented, having many skills",
    "why": {
     "en": "Versatile means able to do many different things well, like a performer who sings, plays and writes.",
     "ar": "versatile يعني قادر يعمل حاجات كتير مختلفة كويس، زي فنان بيغني وبيلعب وبيكتب."
    }
   },
   {
    "q": "3 demanding",
    "a": "f. difficult to please or work with",
    "why": {
     "en": "Demanding describes someone hard to please or hard to work with. The reading says actors can be demanding.",
     "ar": "demanding بتوصف حد صعب يترضّى أو صعب تشتغل معاه. القراية بتقول actors can be demanding."
    }
   },
   {
    "q": "4 humble",
    "a": "b. modest, not talking too much about your abilities",
    "why": {
     "en": "Humble means modest: you do not boast about what you can do.",
     "ar": "humble يعني متواضع: مش بتتفاخر بقدراتك."
    }
   },
   {
    "q": "5 impeccable",
    "a": "d. perfect",
    "why": {
     "en": "Impeccable means perfect, with nothing wrong. The reading uses it for grooming habits.",
     "ar": "impeccable يعني مثالي، مفيش فيه غلط. القراية استخدمتها في عادات النظافة."
    }
   },
   {
    "q": "6 accomplished",
    "a": "c. talented, skillful",
    "why": {
     "en": "Accomplished means talented and skillful, good at what you do.",
     "ar": "accomplished يعني موهوب وماهر، شاطر في اللي بيعمله."
    }
   }
  ]
 },
 {
  "id": "s13",
  "type": "class",
  "src": "deck slide 13 - the reading",
  "title": {
   "en": "Five things you didn't know about...",
   "ar": "خمس حاجات مش عارفها عن..."
  },
  "lead": {
   "en": "Read the four biographies: Alicia Keys, Matt Damon, Alex Rodriguez and Lucy Liu. Then answer: which fact do you think is most interesting about each person, and why? Read for the adjectives you matched: supportive, versatile, demanding, humble, impeccable, accomplished all appear in these texts.",
   "ar": "اقرا السير الأربعة: أليشيا كيز، مات ديمون، أليكس رودريجيز، لوسي ليو. وبعدين جاوب: أنهي حقيقة شايفها أكتر حاجة مثيرة عن كل واحد، وليه؟ واقرا وأنت بتدور على الصفات اللي وصّلتها: supportive و versatile و demanding و humble و impeccable و accomplished كلهم موجودين في النصوص دي."
  },
  "pics": [
   {
    "file": "deck/l7s2/img17.webp"
   },
   {
    "file": "deck/l7s2/img16.webp"
   }
  ]
 },
 {
  "id": "s14",
  "type": "class",
  "src": "deck slide 14 - pair work",
  "title": {
   "en": "Which person would you most like to meet?",
   "ar": "مين أكتر واحد تحب تقابله؟"
  },
  "lead": {
   "en": "Pair work: which of the four people would you most like to meet, and why? Give a reason from the reading, not only the person's fame.",
   "ar": "شغل مجموعات اتنين: أنهي واحد من الأربعة تحب تقابله أكتر، وليه؟ ادّي سبب من القراية، مش شهرته بس."
  },
  "pics": [
   {
    "file": "deck/l7s2/img18.webp"
   },
   {
    "file": "deck/l7s2/img19.webp"
   },
   {
    "file": "deck/l7s2/img20.webp"
   },
   {
    "file": "deck/l7s2/img21.webp"
   },
   {
    "file": "deck/l7s2/img22.webp"
   }
  ]
 },
 {
  "id": "s15",
  "type": "game",
  "src": "deck slide 15 - second listening",
  "title": {
   "en": "I didn't know that: write the names",
   "ar": "I didn't know that: اكتب الأسماء"
  },
  "lead": {
   "en": "Play the recording. Five people say something about themselves: Diana, Lincoln, Miguel, Natalie and Penny. Write each name next to what the person says. Diana is done for you: I'm allergic to strawberries.",
   "ar": "شغّل التسجيل. خمسة ناس بيقولوا حاجات عن نفسهم: ديانا، لينكولن، ميجيل، ناتالي، بيني. اكتب كل اسم جنب اللي الشخص بيقوله. ديانا محلولة: I'm allergic to strawberries."
  },
  "rules": {
   "en": "One name for each statement.",
   "ar": "اسم واحد لكل جملة."
  },
  "qs": [
   {
    "q": "I can speak Tagalog.",
    "a": "Miguel",
    "why": {
     "en": "Miguel speaks English, Spanish and Tagalog, and grew up in the Philippines.",
     "ar": "ميجيل بيتكلم إنجليزي وإسباني وتاجالوج، واتربى في الفلبين."
    }
   },
   {
    "q": "My first name is really Ashley.",
    "a": "Natalie",
    "why": {
     "en": "Natalie says her first name is really Ashley and Natalie is her middle name.",
     "ar": "ناتالي بتقول اسمها الأول أشلي وناتالي اسمها الأوسط."
    }
   },
   {
    "q": "I can be very impatient sometimes.",
    "a": "Lincoln",
    "why": {
     "en": "Lincoln is patient with his students but gets impatient in heavy traffic.",
     "ar": "لينكولن صبور مع طلابه بس بيتعصب في الزحمة."
    }
   },
   {
    "q": "I really wanted to be a pilot.",
    "a": "Penny",
    "why": {
     "en": "Penny wanted to be a pilot as a child so she could fly to visit her grandparents.",
     "ar": "بيني وهي صغيرة كانت عايزة تبقى طيّارة عشان تزور جدودها."
    }
   }
  ],
  "audio": "l7s2-track2.mp3"
 },
 {
  "id": "s16",
  "type": "class",
  "src": "deck slide 16 - writing",
  "title": {
   "en": "Write your personal profile",
   "ar": "اكتب بروفايلك الشخصي"
  },
  "lead": {
   "en": "Write five things people don't know about you, without writing your name. Use the model profile and the useful expressions: I was born and raised in..., At the age of 17 I..., I can be..., I work for a company called..., I'm an accomplished..., I started playing the flute... Five sentences, one fact each, and use at least one adjective from this session.",
   "ar": "اكتب خمس حاجات الناس مش عارفاها عنك، من غير ما تكتب اسمك. استخدم البروفايل النموذجي والتعبيرات المفيدة: I was born and raised in... و At the age of 17 I... و I can be... و I work for a company called... و I'm an accomplished... و I started playing the flute... خمس جمل، حقيقة في كل جملة، واستخدم صفة واحدة على الأقل من الجلسة دي."
  },
  "pics": [
   {
    "file": "deck/l7s2/img24.webp"
   }
  ]
 },
 {
  "id": "s17",
  "type": "class",
  "src": "deck slide 17 - group work",
  "title": {
   "en": "Guess who the profile is about",
   "ar": "خمّن البروفايل عن مين"
  },
  "lead": {
   "en": "Group work: exchange profiles and take turns reading them aloud. Can the group guess who each one is about? The writer must not say the name until the group has guessed.",
   "ar": "شغل مجموعات: اتبادلوا البروفايلات واقروها بصوت عالي بالدور. المجموعة تقدر تخمّن كل واحد عن مين؟ اللي كاتب ميقولش الاسم غير لما المجموعة تخمّن."
  },
  "pics": [
   {
    "file": "deck/l7s2/img25.webp"
   }
  ]
 }
];

window.PRACTICE = {
  pass: 0.7, draw: 15,
  gIntro: T('Always with the continuous, and at least', 'always مع الفعل المستمر، و at least'),
  gBody: T('Always with the present continuous is a complaint about something that happens too often: she is always losing her keys. The verb after is, are or am is the -ing form, never the simple. At least goes before a number and says the number is a minimum.',
           'always مع المضارع المستمر شكوى من حاجة بتحصل أكتر من اللازم: she is always losing her keys. الفعل بعد is أو are أو am بيبقى بـ ing، مش بسيط. و at least بتيجي قبل الرقم ومعناها إن الرقم حد أدنى.'),
  vIntro: T('Qualities, and the small habits that irritate', 'الصفات، والعادات الصغيرة اللي بتضايق'),
  vBody: T('The unit\'s own words: what somebody is like, and the verbs for the small things people do that drive the people around them mad.',
          'كلمات الوحدة: الشخص شكله إيه، والأفعال للحاجات الصغيرة اللي الناس بتعملها وبتجنن اللي حواليهم.'),
  bank: [
    MC('g1','After is always','She is always ___ her keys. — I am tired of it.',['losing','loses','lose','lost'],0,
       'After is always the verb takes the -ing form.','بعد is always الفعل بياخد ing.',['','Loses is the simple; after is always the -ing form is required.','Lose is the base form, and it cannot follow is.','Lost is the past, and it cannot follow is here.']),
    MC('g2','They with always','They ___ always singing in the kitchen.',['are','is','do','does'],0,
       'They takes are, and the -ing form follows it.','they بتاخد are، وبعدها الفعل بـ ing.',['','Is goes with he, she and it.','Do cannot stand before an -ing form.','Does goes with he, she and it.']),
    MC('g3','Bringing work home','He is always ___ work home at the weekend.',['bringing','brings','bring','brought'],0,
       'The -ing form follows is always.','الفعل بـ ing بيجي بعد is always.',['','Brings is the simple, and it cannot follow is.','Bring is the base form, and it cannot follow is.','Brought is the past, and it cannot follow is.']),
    MC('g4','Forgetting','I am always ___ my glasses.',['forgetting','forget','forgets','forgot'],0,
       'Am always takes the -ing form.','am always بتاخد الفعل بـ ing.',['','Forget is the base form, and it cannot follow am.','Forgets is for he, she and it.','Forgot is the past, and it cannot follow am.']),
    MC('g5','The two ends of a number','The journey takes at least twenty minutes, and ___ thirty on a bad day.',['at most','at least','least','most'],0,
       'The second number is the maximum, so it takes at most.','الرقم التاني هو الحد الأقصى، فبياخد at most.',['','At least would say thirty is the minimum, which contradicts the first half.','Least alone is missing at.','Most alone is missing at.']),
    MC('g6','At least before a number','She has ___ three brothers.',['at least','at least of','least','at the least'],0,
       'At least goes straight before the number.','at least بتيجي على طول قبل الرقم.',['','Of has no place after at least.','Least alone is missing at.','At the least is not the phrase for a minimum number.']),
    MC('g7','Late every day','He arrives ___ ten minutes late every day.',['at least','at least of','least','the least'],0,
       'At least before the number says ten minutes is the minimum.','at least قبل الرقم معناها إن عشر دقايق حد أدنى.',['','Of has no place after at least.','Least alone is missing at.','The least is the superlative, not this phrase.']),
    MC('g8','A question with always','Why ___ you always complaining about the noise?',['are','do','is','have'],0,
       'Complaining is an -ing form, so the question takes are.','complaining فعل بـ ing، فالسؤال بياخد are.',['','Do cannot stand before an -ing form.','Is goes with he, she and it.','Have you complaining is not a question form.']),
    MC('g9','He with always','He ___ always leaving his plates in the sink.',['is','are','do','does'],0,
       'He takes is before always and the -ing form.','he بتاخد is قبل always والفعل بـ ing.',['','Are goes with you, we and they.','Do cannot stand before always and an -ing form.','Does cannot stand before always and an -ing form.']),
    MC('g10','Breaking things','The children are always ___ things.',['breaking','break','breaks','broke'],0,
       'The -ing form follows are always.','الفعل بـ ing بيجي بعد are always.',['','Break is the base form, and it cannot follow are.','Breaks is the simple, and it cannot follow are.','Broke is the past, and it cannot follow are.']),
    MC('g11','Asking the time','She is always ___ me what day it is.',['asking','asks','ask','asked'],0,
       'Is always takes the -ing form.','is always بتاخد الفعل بـ ing.',['','Asks is the simple, and it cannot follow is.','Ask is the base form, and it cannot follow is.','Asked is the past, and it cannot follow is.']),
    MC('g12','At least at the start','___ least three people called while you were out.',['At','In','On','For'],0,
       'The phrase is at least.','التعبير هو at least.',['','In least is not English.','On least is not English.','For least is not English.'])
    ,
    MC('v1','easygoing','Nobody in the flat argues about small things: everybody there is ___ .',['easygoing','demanding','impatient','unreliable'],0,
       'Easygoing means relaxed and not easily upset.','easygoing معناها هادي ومش بتزعل بسرعة.',['','Demanding means asking a lot of other people.','Impatient means not able to wait.','Unreliable means you cannot depend on them.']),
    MC('v2','disorganised','Her desk is covered in papers and she never knows where anything is: she is completely ___ .',['disorganised','organised','generous','humble'],0,
       'Disorganised means not able to keep things in order.','disorganised معناها مش قادر ينظم حاجته.',['','Organised is the opposite: everything in its place.','Generous is about giving.','Humble is about not talking about your success.']),
    MC('v3','generous','He pays for everybody and never asks for the money back: he is very ___ .',['generous','demanding','impeccable','organised'],0,
       'Generous means giving a lot and not asking for anything back.','generous معناها بيدي كتير ومش بيطلب حاجة مقابل.',['','Demanding means asking a lot of people.','Impeccable means with no faults.','Organised is about order, not about giving.']),
    MC('v4','unreliable','He says he will come and then does not, three times in one month: he is ___ .',['unreliable','supportive','versatile','accomplished'],0,
       'Unreliable means you cannot depend on somebody.','unreliable معناها مش تقدر تعتمد عليه.',['','Supportive means giving help and encouragement.','Versatile means doing many things well.','Accomplished means having done a lot and being good at it.']),
    MC('v5','organised','Everything is in its place and she plans the week on Sunday: she is very ___ .',['organised','disorganised','easygoing','impatient'],0,
       'Organised means keeping things in order and planning ahead.','organised معناها منظم وبيخطط.',['','Disorganised is the opposite.','Easygoing is about being relaxed, not about order.','Impatient is about waiting, not about order.']),
    MC('v6','borrow','"Can I ___ your pen for a minute?" "Yes, but give it back."',['borrow','lend','bring','take'],0,
       'You borrow something from somebody; they lend it to you.','انت بتستلف حاجة من حد بـ borrow، وهو بيسلفها لك بـ lend.',['','Lend goes the other way: the owner lends.','Bring is about carrying something here.','Take is about carrying something away, not about asking for it.']),
    MC('v7','interrupt','Please do not ___ me while I am talking: wait until I finish.',['interrupt','complain','forget','argue'],0,
       'Interrupt means to start speaking while somebody else is speaking.','interrupt معناها تبدأ تتكلم وحد تاني بيتكلم.',['','Complain means saying you are not happy about something.','Forget means not remember.','Argue means disagreeing angrily.']),
    MC('v8','complain','He is always ___ about the noise, the food and the weather.',['complaining','borrowing','breaking','daydreaming'],0,
       'Complain means saying you are not happy about something.','complain معناها تقول إنك مش مبسوط من حاجة.',['','Borrow is about asking for something and returning it.','Break is about damaging something.','Daydream is about thinking about something else.']),
    MC('v9','mess','There are clothes and cups everywhere: the room is a ___ .',['mess','habit','mirror','subject'],0,
       'A mess is a place that is untidy.','mess معناها مكان مكركب.',['','A habit is something you do regularly.','A mirror is what you look in.','A subject is what you study.']),
    MC('v10','constantly','She checks her phone ___ : every two or three minutes, all day.',['constantly','humbly','impeccably','versatilely'],0,
       'Constantly means all the time, again and again.','constantly معناها طول الوقت، مرة ورا مرة.',['','Humbly is about not showing off.','Impeccably is about having no faults.','Versatilely is about doing many things well.']),
    MC('v11','forever','He is ___ leaving the door open: every single day.',['forever','humbly','generously','impeccably'],0,
       'Forever with always and the continuous means again and again, too often.','forever مع always والفعل المستمر معناها مرة ورا مرة، أكتر من اللازم.',['','Humbly is about not showing off.','Generously is about giving.','Impeccably is about having no faults.']),
    MC('v12','impatient','He cannot wait two minutes in a queue without getting angry: he is very ___ .',['impatient','easygoing','humble','organised'],0,
       'Impatient means not able to wait calmly.','impatient معناها مش قادر يستنى بهدوء.',['','Easygoing means relaxed and not easily upset.','Humble is about not talking about success.','Organised is about order.'])
  ]
};

window.LISTEN = {
 "title": {
  "en": "What is the new flatmate like?",
  "ar": "الشريكة الجديدة في الشقة شكلها إيه؟"
 },
 "lead": {
  "en": "Two colleagues in the office kitchen at lunch, with other colleagues in and out of the room. One of them has a new flatmate, and she describes her with always and the continuous.",
  "ar": "زميلين في مطبخ المكتب وقت الغدا، وزملاء تانيين داخلين خارجين. واحدة فيهم عندها شريكة جديدة في الشقة، وبتوصفها بـ always والفعل المستمر."
 },
 "src": {
  "en": "recorded for this session, 62.42 seconds; the script and the measured times are in audio-scripts/l7s2.txt",
  "ar": "متسجلة للجلسة دي، ٦٢٫٤٢ ثانية؛ السكربت والتوقيتات المقيسة في audio-scripts/l7s2.txt"
 },
 "people": {
  "Hassan": {
   "en": "Hassan, her colleague, calm, asking the questions",
   "ar": "حسن، زميلها، هادي، بيسأل الأسئلة"
  },
  "Nour": {
   "en": "Nour, talking about the new flatmate",
   "ar": "نور، بتتكلم عن الشريكة الجديدة"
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
    "en": "Two colleagues, one new flatmate. Before you hear it, say how you would describe somebody who is easy to live with, and somebody who is difficult.",
    "ar": "زميلين، وشريكة جديدة في الشقة. قبل ما تسمع، قول هتوصف إزاي حد سهل تعيش معاه، وحد صعب."
   },
   "phrase": "so how is the new flat working out?",
   "line": "l01",
   "say": {
    "start": 2,
    "end": 6.59
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "While you listen",
    "ar": "وانت بتسمع"
   },
   "body": {
    "en": "Count the things the new flatmate is always doing. There are four before the conversation ends.",
    "ar": "عد الحاجات اللي الشريكة الجديدة بتعملها دايمًا. فيه أربعة قبل ما الكلام يخلص."
   },
   "phrase": "she is always laughing at something",
   "line": "l04",
   "say": {
    "start": 13.87,
    "end": 18.75
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "After you listen",
    "ar": "بعد ما تسمع"
   },
   "body": {
    "en": "The last line turns the pattern round: Hassan is always complaining about noise. Say which of the two of them the recording is harder on.",
    "ar": "آخر جملة بتعكس الشكل: حسن دايمًا بيشتكي من الصوت. قول مين فيهم التسجيل أقسى عليه."
   },
   "phrase": "you are always complaining about noise",
   "line": "l14",
   "say": {
    "start": 57.75,
    "end": 60.42
   }
  }
 ],
 "dlg": {
  "audio": "l7s2-listen.mp3",
  "lines": [
   {
    "id": "l01",
    "who": "Hassan",
    "start": 2,
    "end": 6.59,
    "text": "So how is the new flat working out? You have three people there now.",
    "ar": "الشقة الجديدة ماشية إزاي؟ بقى عندك تلاتة هناك دلوقتي."
   },
   {
    "id": "l02",
    "who": "Nour",
    "start": 7.09,
    "end": 10.85,
    "text": "Four, with me. And the new one is a nice surprise, actually.",
    "ar": "أربعة معايا. والجديدة مفاجأة حلوة، بجد."
   },
   {
    "id": "l03",
    "who": "Hassan",
    "start": 11.85,
    "end": 13.37,
    "text": "What is she like?",
    "ar": "شكلها إيه؟"
   },
   {
    "id": "l04",
    "who": "Nour",
    "start": 13.87,
    "end": 18.75,
    "text": "Easygoing. She is always laughing at something, and she never complains about the mess.",
    "ar": "هادية. دايمًا بتضحك على حاجة، وعمرها ما اشتكت من الكركبة."
   },
   {
    "id": "l05",
    "who": "Hassan",
    "start": 19.25,
    "end": 21.36,
    "text": "That is better than the last one.",
    "ar": "ده أحسن من اللي قبلها."
   },
   {
    "id": "l06",
    "who": "Nour",
    "start": 21.86,
    "end": 26.63,
    "text": "Much better. The last one was always leaving her plates in the sink and then saying it was not her.",
    "ar": "أحسن بكتير. اللي قبلها كانت دايمًا تسيب أطباقها في الحوض وبعدين تقول مش أنا."
   },
   {
    "id": "l07",
    "who": "Hassan",
    "start": 27.63,
    "end": 30.89,
    "text": "And the new one? Is she organised?",
    "ar": "والجديدة؟ هي منظمة؟"
   },
   {
    "id": "l08",
    "who": "Nour",
    "start": 31.39,
    "end": 37.21,
    "text": "Not at all. She's always losing her keys, and she's always asking me what day it is.",
    "ar": "خالص لأ. دايمًا بتضيع مفاتيحها، ودايمًا بتسألني النهاردة أنهي يوم."
   },
   {
    "id": "l09",
    "who": "Hassan",
    "start": 37.71,
    "end": 41.44,
    "text": "So she is disorganised, but easygoing.",
    "ar": "يعني مش منظمة، بس هادية."
   },
   {
    "id": "l10",
    "who": "Nour",
    "start": 41.94,
    "end": 46.45,
    "text": "Exactly. And generous: she is always buying things for the flat and never asking for the money.",
    "ar": "بالظبط. وكريمة: دايمًا بتشتري حاجات للشقة وعمرها ما طلبت الفلوس."
   },
   {
    "id": "l11",
    "who": "Hassan",
    "start": 47.45,
    "end": 48.53,
    "text": "What does she do?",
    "ar": "بتعمل إيه؟"
   },
   {
    "id": "l12",
    "who": "Nour",
    "start": 49.03,
    "end": 54.91,
    "text": "She teaches music. That is why she is always singing in the kitchen, even at seven in the morning.",
    "ar": "بتدرّس موسيقى. عشان كده دايمًا بتغني في المطبخ، حتى الساعة سبعة الصبح."
   },
   {
    "id": "l13",
    "who": "Hassan",
    "start": 55.41,
    "end": 57.25,
    "text": "I would find that difficult.",
    "ar": "أنا هتلاقي ده صعب عليا."
   },
   {
    "id": "l14",
    "who": "Nour",
    "start": 57.75,
    "end": 60.42,
    "text": "You would. You are always complaining about noise.",
    "ar": "أكيد. انت دايمًا بتشتكي من الصوت."
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "How many people speak, and where are they?",
   "o": [
    "Two colleagues, in the office kitchen at lunch",
    "Three colleagues, in a restaurant",
    "Two flatmates, in their flat",
    "A teacher and a student, in a classroom"
   ],
   "a": 0,
   "why": {
    "en": "Hassan and Nour speak, in the office kitchen at lunch; the other colleagues come and go but do not speak.",
    "ar": "حسن ونور بيتكلموا، في مطبخ المكتب وقت الغدا؛ الزملاء التانيين بيجوا ويروحوا بس مش بيتكلموا."
   }
  },
  {
   "id": "q2",
   "q": "What is the new flatmate like?",
   "o": [
    "Easygoing and generous, but disorganised",
    "Organised and quiet, but unfriendly",
    "Impatient and demanding",
    "Unreliable and unfriendly"
   ],
   "a": 0,
   "why": {
    "en": "Nour calls her easygoing and generous, and then says she is not organised at all.",
    "ar": "نور بتقول عليها هادية وكريمة، وبعدين بتقول إنها مش منظمة خالص."
   }
  },
  {
   "id": "q3",
   "q": "What was the flatmate before her always doing?",
   "o": [
    "Leaving her plates in the sink",
    "Singing in the kitchen",
    "Losing her keys",
    "Buying things for the flat"
   ],
   "a": 0,
   "why": {
    "en": "The last one was always leaving her plates in the sink and then saying it was not her.",
    "ar": "اللي قبلها كانت دايمًا تسيب أطباقها في الحوض وبعدين تقول مش أنا."
   }
  },
  {
   "id": "q4",
   "q": "Which two things is the new flatmate always doing?",
   "o": [
    "Losing her keys and asking what day it is",
    "Singing and dancing",
    "Complaining and arguing",
    "Forgetting names and losing money"
   ],
   "a": 0,
   "why": {
    "en": "She is always losing her keys, and she is always asking what day it is.",
    "ar": "دايمًا بتضيع مفاتيحها، ودايمًا بتسأل النهاردة أنهي يوم."
   }
  },
  {
   "id": "q5",
   "q": "What does the new flatmate do for a living?",
   "o": [
    "She teaches music",
    "She works in the office with them",
    "She studies at the university",
    "She works in a kitchen"
   ],
   "a": 0,
   "why": {
    "en": "Nour says she teaches music, which is why she is always singing.",
    "ar": "نور بتقول إنها بتدرّس موسيقى، وعشان كده دايمًا بتغني."
   }
  },
  {
   "id": "q6",
   "q": "What does Nour say about Hassan at the end?",
   "o": [
    "He is always complaining about noise",
    "He is always singing",
    "He is always late",
    "He is always losing things"
   ],
   "a": 0,
   "why": {
    "en": "Her last line is: You would. You are always complaining about noise.",
    "ar": "آخر جملة ليها: You would. You are always complaining about noise."
   }
  }
 ]
};
window.READING = {
  title: T('Reading: the flat on the third floor', 'القراءة: الشقة في الدور التالت'),
  lead: T('A short passage about three people who share a flat, and the habits that make a shared flat work or not. Read it once, then answer.',
          'نص قصير عن تلاتة بيشاركوا شقة، والعادات اللي بتخلي الشقة المشتركة تمشي أو لأ. اقراه مرة، وبعدين جاوب.'),
  src: T('written for this session, from the deck\'s own habits list', 'مكتوب للجلسة دي، من قائمة العادات في الديك'),
  passage: [
    'Three people share the flat on the third floor, and they have a rule that everybody who visits hears about: nothing is anybody\'s fault, everything is somebody\'s habit. Hana, who has lived there longest, is the organised one. She keeps a list on the kitchen door, and she is the reason there is always bread and never any milk.',
    'Karim is the easygoing one. He is always losing his keys, and he is always asking the others what day it is, but he is also the one who fixes the washing machine at eleven at night and never mentions it again. The third is Salma, who joined in September. She is generous and funny, and she is always singing in the kitchen, which is lovely at six in the evening and less lovely at seven in the morning.',
    'In January they started writing the irritating habits on a piece of paper and putting it on the fridge, without names. The list lasted three weeks. Hana says it worked, because nobody was accused and everybody recognised themselves. Karim says it did not work, because he was always the first name guessed. They still keep the paper on the fridge, and the flat is quieter than it was in December.'
  ],
  pass: 0.7,
  personal: {
    q: T('Now write about yourself, in four sentences: one habit of yours that the people around you like, one that irritates them, who complains about it, and what you are going to do about it.',
         'اكتب عن نفسك في أربع جمل: عادة عندك الناس اللي حواليك بيحبوها، وعادة بتضايقهم، ومين بيشتكي منها، وهتعمل إيه فيها.'),
    help: [
      T('Start with: I am always ... , and my ... is always telling me about it.', 'ابدأ بـ: I am always ... , و ... دايمًا بيقولي عليها.'),
      T('Use at least once: at least, and once the simple: I always ...', 'استخدم مرة at least، ومرة المضارع البسيط: I always ...')
    ]
  },
  qs: [
    Q('r1','What is the rule of the flat?',['Nothing is anybody\'s fault, everything is somebody\'s habit','Everybody cleans on Sunday','Nobody speaks in the morning','The list on the door is the law'],0,
      'The first sentence gives the rule: nothing is anybody\'s fault, everything is somebody\'s habit.','أول جملة بتقول القاعدة: مفيش حاجة غلطة حد، كل حاجة عادة حد.'),
    Q('r2','Who is the organised one, and how does the passage show it?',['Hana, who keeps a list on the kitchen door','Karim, who fixes the washing machine','Salma, who sings in the kitchen','Nobody; the passage does not say'],0,
      'Hana is called the organised one, and she keeps a list on the kitchen door.','هنا هي المنظمة، وبتعمل ليستة على باب المطبخ.'),
    Q('r3','What is Karim always doing, and what does he also do?',['Losing his keys, and fixing the washing machine at night','Singing, and complaining about noise','Writing lists, and forgetting them','Buying bread, and never buying milk'],0,
      'He is always losing his keys and asking what day it is, and he fixes the washing machine at eleven at night.','دايمًا بيضيع مفاتيحه وبيسأل النهاردة أنهي يوم، وبصلح الغسالة الساعة حداشر بالليل.'),
    Q('r4','Why is Salma\'s singing a problem in the morning?',['She sings at seven in the morning, which the others do not like','She sings badly','She sings in the bathroom','She never sings at all'],0,
      'The passage says it is lovely at six in the evening and less lovely at seven in the morning.','النص بيقول إنه حلو الساعة ستة بالليل وأقل حلاوة الساعة سبعة الصبح.'),
    Q('r5','What did they start doing in January?',['Writing the irritating habits on paper without names','Moving out one by one','Buying a new washing machine','Making a new rule about singing'],0,
      'They started writing the irritating habits on a piece of paper and putting it on the fridge, without names.','بدأوا يكتبوا العادات المضايقة على ورقة ويحطوها على التلاجة، من غير أسماء.'),
    Q('r6','Why does Hana think the list worked, and why does Karim disagree?',['Nobody was accused, but he was always the first name guessed','It was long, but he never read it','It was short, but she wrote it','Everybody signed it, but nobody agreed'],0,
      'Hana says nobody was accused and everybody recognised themselves; Karim says he was always the first name guessed.','هنا بتقول محدش اتهم وكل واحد عرف نفسه؛ كريم بيقول إنه دايمًا أول اسم بيتخمن.')
  ]
};

window.WRITING = {"title":{"en":"Writing: a profile of a classmate","ar":"الكتابة: بروفايل زميل"},"lead":{"en":"Write five sentences about a classmate for the class magazine: where they were born and grew up, what they are like, one thing they are always doing, one thing they are good at and one they would like to learn. Forty to seventy words, and one sentence uses always with the continuous.","ar":"اكتب خمس جمل عن زميل لمجلة الفصل: اتولد وكبر فين، شكله إيه، حاجة بيعملها دايماً، حاجة شاطر فيها وحاجة عايز يتعلمها. من أربعين لسبعين كلمة، وجملة واحدة بـ always مع الفعل المستمر."},"min":40,"max":70,"must":["where your classmate was born and where they grew up","what they are like, with one of the unit adjectives","one thing they are always doing, with always and the -ing form","one thing they are good at, and one thing they would like to learn"],"rubric":["Five sentences that make a profile of your classmate and hold together.","Always with the present continuous, correctly formed: is always doing.","At least two adjectives from the unit, used for the right meaning.","One sentence with at least and a number.","The spelling of organised with its s, and of disorganised."],"model":"Hana was born in Tanta, and she grew up in a small town near the river. She is quite organised at work and completely disorganised at home. She is always losing her keys, and her sister is always telling her about it. She is good at fixing things, and she would like to learn to swim. She gets to the pool at least twice a week, and she stays in the shallow end.","checklist":["Five sentences about one classmate, holding together as a profile.","Always with is or are plus the -ing form, once.","Two unit adjectives, each in the right place.","At least with a number, once.","I read it aloud before I sent it."]};

window.SPEAKING = {
  title: T('Speaking: habits, and the people who live with them', 'التحدث: العادات، والناس اللي عايشة معاها'),
  lead: T('One minute for each question. Use always with the continuous for the habits that irritate, and the simple for the ones you like.',
          'دقيقة لكل سؤال. استخدم always مع الفعل المستمر للعادات اللي بتضايق، والمضارع البسيط للعادات اللي بتحبها.'),
  need: 60,
  prompts: [
    'Who do you live with, and what is one habit of theirs you like?',
    'What is one habit of theirs that irritates you, and how do you say it with always?',
    'What are you always doing that irritates somebody else?',
    'Which of the funny little habits on the deck page do you have?',
    'Describe somebody you know without naming them, using three habits, and let the class guess.'
  ]
};

window.SHADOW = {
  audio: 'l7s2-listen.mp3',
  minTakes: 1,
  note: T('Six lines, one per clip, in Nour\'s voice. Each window is that line\'s own measured window in the recording.',
         'ست جمل، واحدة لكل مقطع، بصوت نور. كل نافذة هي نافذة الجملة المقاسة في التسجيل.'),
  lines: [
    { id: 's01', who: 'Nour', slow: 'l7s2-s01-slow.mp3', text: 'Easygoing. She is always laughing at something, and she never complains about the mess.', start: 13.87, end: 18.75, ref: 'l04' },
    { id: 's02', who: 'Nour', slow: 'l7s2-s02-slow.mp3', text: 'Much better. The last one was always leaving her plates in the sink and then saying it was not her.', start: 21.86, end: 26.63, ref: 'l06' },
    { id: 's03', who: 'Nour', slow: 'l7s2-s03-slow.mp3', text: 'Not at all. She\'s always losing her keys, and she\'s always asking me what day it is.', start: 31.39, end: 37.21, ref: 'l08' },
    { id: 's04', who: 'Nour', slow: 'l7s2-s04-slow.mp3', text: 'Exactly. And generous: she is always buying things for the flat and never asking for the money.', start: 41.94, end: 46.45, ref: 'l10' },
    { id: 's05', who: 'Nour', slow: 'l7s2-s05-slow.mp3', text: 'She teaches music. That is why she is always singing in the kitchen, even at seven in the morning.', start: 49.03, end: 54.91, ref: 'l12' },
    { id: 's06', who: 'Nour', slow: 'l7s2-s06-slow.mp3', text: 'You would. You are always complaining about noise.', start: 57.75, end: 60.42, ref: 'l14' }
  ]
};

window.RETRIEVAL = {
  title: T('Spaced retrieval', 'الاسترجاع المتباعد'),
  intro: T('Language from the levels before this one, in sentences it has never been in. Answer from memory first: the reasons come after you answer.',
          'لغة من المستويات اللي قبل كده، في جمل عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد ما تجاوب.'),
  sourceLine: T('Levels 4, 5 and 6', 'المستويات ٤ و٥ و٦'),
  pools: {
    d1: { items: [
      Q('d1a','"I ___ in this town since I was ten, and I still like it."',['have lived','live','lived','am living'],0,
        'Since with a point in the past takes the present perfect.','since مع نقطة في الماضي بتاخد المضارع التام.'),
      Q('d1b','"She ___ the letter and then went out."',['read','reads','has read','is reading'],0,
        'Two finished actions in order take the past simple.','حدثين خلصوا بالترتيب بياخدوا الماضي البسيط.'),
      Q('d1c','"This is the ___ book I have ever read."',['best','better','good','most good'],0,
        'Ever read marks the superlative.','ever read بتحدد التفضيل.'),
      Q('d1d','"He is used to ___ up at five."',['getting','get','got','gets'],0,
        'Used to with a habit takes the -ing form.','used to مع العادة بتاخد ing.')
    ]},
    d3: { items: [
      Q('d3a','"If you ___ the button, the machine starts."',['press','will press','pressed','are press'],0,
        'After if, the present simple carries the future meaning.','بعد if المضارع البسيط بيحمل معنى المستقبل.'),
      Q('d3b','"You ___ smoke here: it is a hospital."',['must not','do not have to','might not','need not'],0,
        'A rule that forbids takes must not.','المنع بالقانون بياخد must not.'),
      Q('d3c','"She asked me where I ___ from."',['came','come','am coming','will come'],0,
        'Reported speech moves the verb back a tense.','الكلام المنقول بيرجع الزمن خطوة.'),
      Q('d3d','"There is ___ milk: only a drop."',['little','a little','few','many'],0,
        'Little with an uncountable means almost none.','little مع غير المعدود معناها تقريباً مفيش.')
    ]},
    d6: { items: [
      Q('d6a','"He has been working here ___ three years."',['for','since','from','during'],0,
        'For takes a length of time.','for بتاخد مدة.'),
      Q('d6b','"The film was so long ___ I fell asleep."',['that','as','then','which'],0,
        'So ... that links the cause to the result.','so ... that بتربط السبب بالنتيجة.'),
      Q('d6c','"I would rather ___ at home tonight."',['stay','to stay','staying','stayed'],0,
        'Would rather takes the bare verb.','would rather بتاخد الفعل بدون to.'),
      Q('d6d','"She is much ___ than her brother."',['taller','tallest','more tall','tall'],0,
        'Than takes the comparative, and short adjectives take -er.','than بتاخد المقارنة، والصفة القصيرة بتاخد er.')
    ]}
  },
  reading: {
    from: T('Level 6', 'المستوى ٦'),
    text: ['Nadia works in a small clinic and shares a flat with her cousin. For two years they argued about the washing up, until they wrote a list and put it on the wall. The list did not stop the argument, but it made them laugh, and after that the argument was shorter. Her cousin is always leaving cups in the sink, and Nadia is always moving them, and both of them know it.'],
    qs: [
      Q('rr1','Who does Nadia live with?',['Her cousin','Her sister','A colleague','Alone'],0,'The text says she shares a flat with her cousin.','النص بيقول إنها بتشارك شقة مع بنت خالتها.'),
      Q('rr2','What did they argue about for two years?',['The washing up','The rent','The noise','The shopping'],0,'They argued about the washing up.','اتخانقوا على غسل المواعين.'),
      Q('rr3','Did the list stop the argument?',['No, but it made it shorter','Yes, completely','No, and it made it longer','The text does not say'],0,'The list did not stop the argument, but it made them laugh and made the argument shorter.','الليستة ماوقفتش الخناق، بس خلتهم يضحكوا وخليت الخناق أقصر.')
    ]
  }
};

window.PREP = {
  title: T('Before Session 3: habits, and how often', 'قبل الجلسة ٣: العادات، وكام مرة'),
  next: { level: 7, session: 3, title: T('How often, and the difference between a habit you accept and one that irritates', 'كام مرة، والفرق بين عادة بتقبلها وعادة بتضايقك') },
  pass: 0.7, marks: ['constantly', 'forever', 'all the time', 'again and again', 'borrow', 'interrupt', 'complain', 'make a mess'],
  readingTitle: T('The conversation: the neighbour upstairs', 'المحادثة: الجار اللي فوق'),
  errorNote: T('This is preparation, not a test. A wrong answer costs nothing; it only tells you which word to listen to again.',
              'ده تحضير، مش امتحان. الإجابة الغلط مش بتكلف حاجة؛ بس بتقولك تسمع أنهي كلمة تاني.'),
  vocab: [
    { en: 'constantly', ar: 'بشكل مستمر', pct: 100, ex: 'He is constantly checking his phone during meetings.', def: 'All the time, again and again.', src: 'session' },
    { en: 'forever', ar: 'دايمًا / على طول', pct: 100, ex: 'She is forever leaving her umbrella on the bus.', def: 'With always and the continuous: too often.', src: 'session' },
    { en: 'all the time', ar: 'طول الوقت', pct: 100, ex: 'They are arguing all the time about the same thing.', def: 'Without a break, very often.', src: 'session' },
    { en: 'again and again', ar: 'مرة ورا مرة', pct: 100, ex: 'He tells the same story again and again.', def: 'Repeated many times.', src: 'session' },
    { en: 'borrow', ar: 'يستلف', pct: 100, ex: 'He is always borrowing my charger and forgetting to return it.', def: 'To take something for a time and give it back.', src: 'session' },
    { en: 'interrupt', ar: 'يقاطع', pct: 100, ex: 'She is always interrupting me when I am on the phone.', def: 'To start speaking while somebody else is speaking.', src: 'session' },
    { en: 'complain', ar: 'يشتكي', pct: 100, ex: 'He is always complaining about the noise from the street.', def: 'To say you are not happy about something.', src: 'session' },
    { en: 'make a mess', ar: 'يكركب', pct: 100, ex: 'The children are always making a mess in the kitchen.', def: 'To make a place untidy.', src: 'session' }
  ],
  quiz: [
    { id: 'p1', q: '"He is ___ checking his phone during meetings."', o: ['constantly', 'constant', 'constancy', 'constants'], a: 0, why: T('Constantly is the adverb, and it goes before the -ing form.', 'constantly هي الظرف، وبتيجي قبل الفعل بـ ing.') },
    { id: 'p2', q: '"She is ___ leaving her umbrella on the bus."', o: ['forever', 'for ever and', 'foreverly', 'forever more'], a: 0, why: T('Forever with always and the continuous means too often.', 'forever مع always والفعل المستمر معناها أكتر من اللازم.') },
    { id: 'p3', q: '"He is always ___ my charger and forgetting to return it."', o: ['borrowing', 'lending', 'borrowed', 'borrow'], a: 0, why: T('You borrow something from somebody, and the -ing form follows is always.', 'انت بتستلف من حد بـ borrow، والفعل بـ ing بيجي بعد is always.') },
    { id: 'p4', q: '"She is always ___ me when I am on the phone."', o: ['interrupting', 'interrupts', 'interrupted', 'interrupt'], a: 0, why: T('The -ing form follows is always.', 'الفعل بـ ing بيجي بعد is always.') },
    { id: 'p5', q: '"The children are always ___ a mess in the kitchen."', o: ['making', 'doing', 'make', 'made'], a: 0, why: T('A mess takes make, and the -ing form follows are always.', 'mess بتاخد make، والفعل بـ ing بيجي بعد are always.') }
  ],
  dialogue: [
    { who: 'Adel', text: 'You look tired this morning, Karim. Is the new neighbour keeping you awake?', ar: 'شكلك تعبان الصبح ده يا كريم. الجار الجديد مسهرك؟', audio: 'prep-l7s2-s01.mp3' },
    { who: 'Karim', text: 'Not keeping me awake. He is always moving furniture at eleven at night, and then he is always apologising in the morning.', ar: 'مش مسهرني. دايمًا بيحرك العفش الساعة حداشر بالليل، وبعدين دايمًا بيعتذر الصبح.', audio: 'prep-l7s2-s02.mp3' },
    { who: 'Adel', text: 'And his brother, the one who visits every weekend?', ar: 'وأخوه، اللي بيجي كل ويك إند؟', audio: 'prep-l7s2-s03.mp3' },
    { who: 'Karim', text: 'He is forever borrowing things: a ladder, a drill, my tools. He brings them back, but not always in one piece.', ar: 'دايمًا بيستلف حاجات: سلم، شنيور، عدّتي. بيرجّعها، بس مش دايمًا سليمة.', audio: 'prep-l7s2-s04.mp3' },
    { who: 'Adel', text: 'My brother is the same. He is constantly complaining about his own flat, and all the time asking to use our kitchen.', ar: 'أخويا كده برضه. دايمًا بيشتكي من شقته، وطول الوقت بيطلب يستخدم مطبخنا.', audio: 'prep-l7s2-s05.mp3' },
    { who: 'Karim', text: 'So we are both living next to somebody who is always doing something. At least they are friendly.', ar: 'يعني إحنا الاتنين ساكنين جنب حد دايمًا بيعمل حاجة. على الأقل هما ودودين.', audio: 'prep-l7s2-s06.mp3' }
  ],
  readQ: { q: 'What is the neighbour always doing at eleven at night?', o: ['Moving furniture', 'Borrowing tools', 'Complaining about his flat', 'Apologising'], a: 0,
    why: T('Karim says he is always moving furniture at eleven at night.', 'كريم بيقول إنه دايمًا بيحرك العفش الساعة حداشر بالليل.') },
  dialoguePending: false,
  wordsAudio: false,
  video: {
    file: 'l7s2-prep.mp4', poster: 'l7s2-prep-poster.webp',
    covers: [
      T('the title: before Session 3, habits and how often', 'العنوان: قبل الجلسة ٣، العادات وكام مرة'),
      T('always with a continuous verb means too often, and usually carries feeling', 'always مع الفعل المستمر معناها أكتر من اللازم، وفيها إحساس'),
      T('the words for how often: constantly, forever, all the time, again and again', 'كلمات التكرار: constantly و forever و all the time و again and again'),
      T('the verbs for the small things that irritate: borrow, leave something somewhere, interrupt, complain, forget, make a mess', 'أفعال الحاجات الصغيرة المضايقة: borrow و leave و interrupt و complain و forget و make a mess'),
      T('a habit you accept takes the simple; a habit that irritates takes the continuous', 'العادة اللي بتقبلها بتاخد المضارع البسيط؛ واللي بتضايق بتاخد المستمر'),
      T('the task: two sentences about somebody you live or work with', 'المهمة: جملتين عن حد ساكن أو شغال معاك')
    ]
  },
  videoQs: [
    { id: 'v1', q: 'What does always with a continuous verb add to a sentence?', o: ['Too often, and usually feeling', 'A finished action', 'A future plan', 'A number'], a: 0, why: T('The video says it means too often and usually carries feeling.', 'الفيديو بيقول إنها معناها أكتر من اللازم وفيها إحساس.') },
    { id: 'v2', q: 'Which of these is one of the how-often words in the video?', o: ['constantly', 'carefully', 'suddenly', 'probably'], a: 0, why: T('The video lists constantly, forever, all the time and again and again.', 'الفيديو بيذكر constantly و forever و all the time و again and again.') },
    { id: 'v3', q: 'Which verb does the video use for starting to speak while somebody else speaks?', o: ['interrupt', 'complain', 'borrow', 'forget'], a: 0, why: T('Interrupt is starting to speak while somebody else is speaking.', 'interrupt معناها تبدأ تتكلم وحد تاني بيتكلم.') },
    { id: 'v4', q: 'What does the video ask you to bring?', o: ['Two sentences about somebody you live or work with', 'A photograph of your flat', 'A list of five verbs', 'One question for the teacher'], a: 0, why: T('The last card asks for two sentences: one habit you like, one that irritates you.', 'آخر كارت بيطلب جملتين: عادة بتحبها، وعادة بتضايقك.') }
  ]
};
