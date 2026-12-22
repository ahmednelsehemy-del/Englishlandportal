/* The first level exam: EB1 in the prep track and Level 1 in the older-student track are one
   material, so one file serves both. One file per level, fetched when a student opens the exam.
   No audio and no pictures: an exam that needs no binaries cannot go stale and needs nothing from anyone.
   Every item is written from what the six sessions of this level teach, and nothing else. */
window.EXAM = {
  level: 1,
  title: { en: 'The first level exam', ar: 'اختبار المستوى الأول' },
  lead: {
    en: 'Twenty-four questions on the six sessions: the verb to be, your name, your personal information, greetings, a and an, where things are, and his, her and their. One short text comes first.',
    ar: 'أربعة وعشرون سؤالاً على الجلسات الست: فعل to be، واسمك، وبياناتك الشخصية، والتحيات، وa وan، وأين الأشياء، وhis وher وtheir. وفي الأول نص قصير تقرأه.'
  },
  minutes: 25,
  pass: 0.6,
  preamble: 'My name is Dina Hassan. Hassan is my last name, and Dina is my first name. I am nineteen years old. I am from Egypt, and I live in Cairo. I am a student at a language school. My email address is dina.hassan@cup.org, and my phone number is 010-555-4412. My brother is a football player, and his matches are always exciting. After class I go home at six. My mother makes chicken and cheese for dinner.',
  qs: [
    { id: 'a1', ctx: 'The text', q: 'What is Dina\'s last name?', o: ['Dina', 'Hassan', 'Cairo', 'Egypt'], a: 1,
      why: { en: 'The first sentence says Hassan is her last name and Dina is her first name.', ar: 'أول جملة تقول إن Hassan هو اسم العائلة وDina هو الاسم الأول.' } },
    { id: 'a2', ctx: 'The text', q: 'How old is Dina?', o: ['Nine', 'Nineteen', 'Twenty', 'Ninety'], a: 1,
      why: { en: 'She says: I am nineteen years old.', ar: 'تقول: I am nineteen years old، أي عمرها تسعة عشر عاماً.' } },
    { id: 'a3', ctx: 'The text', q: 'Who is a football player?', o: ['Dina', 'her mother', 'her brother', 'her teacher'], a: 2,
      why: { en: 'She says: My brother is a football player.', ar: 'تقول: My brother is a football player، أي أخوها.' } },
    { id: 'a4', ctx: 'The text', q: 'What does her mother make for dinner?', o: ['chicken and cheese', 'pasta and bread', 'tea and cake', 'rice and fish'], a: 0,
      why: { en: 'The last sentence says her mother makes chicken and cheese for dinner.', ar: 'آخر جملة تقول إن أمها تطبخ دجاجاً وجبنة للعشاء.' } },

    { id: 'a5', ctx: 'The verb to be', q: '___ from Egypt.', o: ['I am', 'I is', 'I are', 'Am I'], a: 0,
      why: { en: 'I always takes am: I am from Egypt.', ar: 'I تأخذ am دائماً: I am from Egypt.' } },
    { id: 'a6', ctx: 'The verb to be', q: 'She ___ a student.', o: ['am', 'is', 'are', 'be'], a: 1,
      why: { en: 'One person, he or she, takes is: she is a student.', ar: 'الشخص الواحد he أو she يأخذ is: she is a student.' } },
    { id: 'a7', ctx: 'The verb to be', q: 'How old ___ you?', o: ['am', 'is', 'are', 'do'], a: 2,
      why: { en: 'You takes are: how old are you?', ar: 'you تأخذ are: how old are you؟' } },
    { id: 'a8', ctx: 'Greetings', q: 'It is eight in the evening and you meet your teacher. What do you say?', o: ['Good morning.', 'Good afternoon.', 'Good evening.', 'Good night.'], a: 2,
      why: { en: 'Good evening is the greeting in the evening. Good night is what you say when you leave.', ar: 'Good evening تحية المساء. أما Good night فتقولها عند المغادرة.' } },

    { id: 'a9', ctx: 'Classroom language', q: 'You did not hear the teacher. What do you say?', o: ['Can you repeat that, please?', 'Nice to meet you.', 'See you tomorrow.', 'How old are you?'], a: 0,
      why: { en: 'Can you repeat that, please? asks for the words again.', ar: 'Can you repeat that, please? تطلب بها إعادة الكلام.' } },
    { id: 'a10', ctx: 'Greetings', q: 'Someone says: Nice to meet you. What do you answer?', o: ['Nice to meet you too.', 'I am fine.', 'Good night.', 'Yes, please.'], a: 0,
      why: { en: 'The answer to Nice to meet you is Nice to meet you too.', ar: 'الرد على Nice to meet you هو Nice to meet you too.' } },
    { id: 'a11', ctx: 'Plurals', q: 'What is the plural of child?', o: ['childs', 'childrens', 'children', 'childes'], a: 2,
      why: { en: 'Child is irregular: one child, two children. Nothing is added to children.', ar: 'child جمعها شاذ: one child وtwo children، ولا نضيف شيئاً بعدها.' } },
    { id: 'a12', ctx: 'Greetings', q: 'When do you say Good night?', o: ['When you arrive at night', 'When you leave at night', 'When you arrive in the morning', 'When you answer the phone'], a: 1,
      why: { en: 'Good night is a goodbye, said when you leave at night.', ar: 'Good night وداع، تقولها عند المغادرة ليلاً.' } },

    { id: 'a13', ctx: 'The parts of a name', q: 'In Ahmed Mohamed Ali, which is the middle name?', o: ['Ahmed', 'Mohamed', 'Ali', 'Ahmed Mohamed'], a: 1,
      why: { en: 'The order is first, middle, last: Ahmed is first, Mohamed is middle, Ali is last.', ar: 'الترتيب: الأول ثم الأوسط ثم العائلة. أحمد أول، ومحمد أوسط، وعلي عائلة.' } },
    { id: 'a14', ctx: 'The parts of a name', q: 'You want the letters of a name, one by one. What do you ask?', o: ['How do you spell it?', 'What is your name?', 'How old are you?', 'Where are you?'], a: 0,
      why: { en: 'How do you spell it? asks for the letters.', ar: 'How do you spell it? تسأل بها عن الحروف.' } },
    { id: 'a15', ctx: 'The verb to be', q: 'We ___ in the same class.', o: ['am', 'is', 'are', 'be'], a: 2,
      why: { en: 'We takes are: we are in the same class.', ar: 'we تأخذ are: we are in the same class.' } },

    { id: 'a16', ctx: 'Personal information', q: 'You want someone\'s phone number. What do you ask?', o: ['What\'s your phone number?', 'How is your phone?', 'Where is your phone?', 'Who is your phone?'], a: 0,
      why: { en: 'What\'s your phone number? asks for the number itself.', ar: 'What\'s your phone number? تسأل بها عن الرقم نفسه.' } },
    { id: 'a17', ctx: 'Personal information', q: 'Someone asks: How are you doing? What is a natural answer?', o: ['Pretty good, thanks.', 'I am nineteen.', 'It is a phone.', 'Nice to meet you.'], a: 0,
      why: { en: 'How are you doing? asks about you, and Pretty good, thanks. answers it.', ar: 'How are you doing? سؤال عن حالك، والرد الطبيعي Pretty good, thanks.' } },
    { id: 'a18', ctx: 'The words', q: 'Which meal do you eat in the morning?', o: ['breakfast', 'lunch', 'dinner', 'a snack'], a: 0,
      why: { en: 'Breakfast is the morning meal. Lunch is in the middle of the day and dinner in the evening.', ar: 'breakfast وجبة الصباح، وlunch في منتصف النهار، وdinner في المساء.' } },

    { id: 'a19', ctx: 'a and an', q: 'I have ___ umbrella.', o: ['a', 'an', 'the', 'two'], a: 1,
      why: { en: 'We choose by the sound: umbrella starts with a vowel sound, so an umbrella.', ar: 'الاختيار بالصوت: umbrella تبدأ بصوت متحرك، فنقول an umbrella.' } },
    { id: 'a20', ctx: 'a and an', q: 'She is ___ English student.', o: ['a', 'an', 'the', 'two'], a: 1,
      why: { en: 'English starts with a vowel sound, so an English student.', ar: 'English تبدأ بصوت متحرك، فنقول an English student.' } },
    { id: 'a21', ctx: 'Where things are', q: 'Where ___ your brother now?', o: ['is', 'are', 'am', 'do'], a: 0,
      why: { en: 'Your brother is one person, so is: where is your brother?', ar: 'أخوك شخص واحد، فنستخدم is: where is your brother؟' } },
    { id: 'a22', ctx: 'Where things are', q: 'My pen is ___ home.', o: ['at', 'in', 'on', 'to'], a: 0,
      why: { en: 'We say at home: my pen is at home.', ar: 'نقول at home: قلمي في البيت.' } },

    { id: 'a23', ctx: 'his, her and their', q: 'Adele is a singer. ___ voice is beautiful.', o: ['His', 'Her', 'Their', 'Your'], a: 1,
      why: { en: 'Adele is a woman, so her: her voice is beautiful.', ar: 'أديل امرأة، فنستخدم her: صوتها جميل.' } },
    { id: 'a24', ctx: 'his, her and their', q: 'They are famous tennis players. ___ matches are always exciting.', o: ['His', 'Her', 'Their', 'Your'], a: 2,
      why: { en: 'They are more than one person, so their: their matches.', ar: 'هم أكثر من شخص، فنستخدم their: مبارياتهم.' } }
  ]
};
