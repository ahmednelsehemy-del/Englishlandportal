/* The third level exam: EB3 in the prep track and Level 3 in the older-student track are one
   material, so one file serves both, the same way exam-l1.js does. One file per level, fetched
   when a student opens the exam. No audio and no pictures: an exam that needs no binaries cannot
   go stale and needs nothing from anyone.
   Every item is written from what the seven sessions of this level teach, and nothing else:
   nationalities and countries (S1), the Olympic text and information questions (S2), family and
   possessives (S3), the review of be, question words and possessive adjectives (S4), places in the
   city with next to, across from and between (S5), there is and there are with any, in, on, under,
   this, that, these, those (S6), and the review and writing of S7. */
window.EXAM = {
  level: 3,
  title: { en: 'The third level exam', ar: 'اختبار المستوى الثالث' },
  lead: {
    en: 'Twenty-four questions on the seven sessions: a short text first, then the verb be, questions and short answers, question words, nationalities and countries, family and possessives, there is and there are with any, the prepositions of place, and this, that, these and those.',
    ar: 'أربعة وعشرون سؤالاً على الجلسات السبع: نص قصير في الأول، وبعده فعل be، والأسئلة والإجابات القصيرة، وأدوات الاستفهام، والجنسيات والبلاد، والعيلة والملكية، وthere is وthere are مع any، وحروف المكان، وthis وthat وthese وthose.'
  },
  minutes: 25,
  pass: 0.6,
  preamble: 'Camila is from Brazil. She is fifteen years old, and she is a student at a language school in Cairo. Her father is a teacher and her mother is a nurse. She has two brothers; their names are Luca and Tarek. Camila is a big fan of the Olympic Games, and she is a fast runner. Her favourite place is a small café next to the school. There is a big table in the café, and there are photos of football players on the wall. The café belongs to her uncle, and she goes there every Friday with her brothers.',
  qs: [
    { id: 'a1', ctx: 'The text', q: 'What is Camila\'s nationality?', o: ['Brazilian', 'Egyptian', 'Japanese', 'French'], a: 0,
      why: { en: 'The text says she is from Brazil, so she is Brazilian.', ar: 'النص بيقول إنها من البرازيل، فهي Brazilian.' } },
    { id: 'a2', ctx: 'The text', q: 'How old is Camila?', o: ['Five', 'Fifteen', 'Twelve', 'Fifty'], a: 1,
      why: { en: 'The text says she is fifteen years old.', ar: 'النص بيقول إن عندها خمسة عشر عاماً.' } },
    { id: 'a3', ctx: 'The text', q: 'What is her mother\'s job?', o: ['A teacher', 'A runner', 'A nurse', 'A student'], a: 2,
      why: { en: 'The text says her mother is a nurse. Her father is the teacher.', ar: 'النص بيقول إن أمها ممرضة. أما الأب فهو المدرّس.' } },
    { id: 'a4', ctx: 'The text', q: 'Where is the café?', o: ['Across from the school', 'Under the school', 'Between the school and the bank', 'Next to the school'], a: 3,
      why: { en: 'The text says her favourite place is a small café next to the school.', ar: 'النص بيقول إن مكانها المفضل كافيه صغير next to the school، أي جنب المدرسة.' } },
    { id: 'a5', ctx: 'The text', q: 'What is on the wall?', o: ['Photos of football players', 'A big table', 'Photos of her brothers', 'A map of Brazil'], a: 0,
      why: { en: 'The text says there are photos of football players on the wall.', ar: 'النص بيقول إن في صور لاعبين كورة على الحيطة.' } },

    { id: 'a6', ctx: 'The verb be', q: 'Camila ___ from Brazil.', o: ['am', 'is', 'are', 'be'], a: 1,
      why: { en: 'One person, she, takes is: she is from Brazil.', ar: 'الشخص الواحد she بياخد is: she is from Brazil.' } },
    { id: 'a7', ctx: 'The verb be, negative', q: 'She ___ very tall, but she is fast.', o: ['are not', 'am not', 'is not', 'not is'], a: 2,
      why: { en: 'The negative of she is is she is not, or she isn\'t.', ar: 'النفي بتاع she is هو she is not، أو she isn\'t.' } },
    { id: 'a8', ctx: 'Questions with be', q: '___ you from Egypt?', o: ['Is', 'Am', 'Do', 'Are'], a: 3,
      why: { en: 'You takes are in a question: are you from Egypt?', ar: 'you بتاخد are في السؤال: are you from Egypt؟' } },
    { id: 'a9', ctx: 'Short answers', q: 'Is Camila a student? — Yes, ___.', o: ['she is', 'she does', 'is she', 'he is'], a: 0,
      why: { en: 'A short answer repeats the subject and be: yes, she is. We do not say yes, she does with be.', ar: 'الإجابة القصيرة بتعيد الفاعل وbe: yes, she is. ومبنقولش yes, she does مع be.' } },
    { id: 'a10', ctx: 'Short answers', q: 'Are they from Japan? — No, ___.', o: ['they do not', 'they are not', 'not they are', 'they not'], a: 1,
      why: { en: 'The negative short answer is no, they are not, or no, they aren\'t.', ar: 'الإجابة القصيرة بالنفي هي no, they are not، أو no, they aren\'t.' } },

    { id: 'a11', ctx: 'Question words', q: '___ are you from?', o: ['What', 'Who', 'Where', 'When'], a: 2,
      why: { en: 'Where asks about a place: where are you from?', ar: 'Where بتسأل عن المكان: where are you from؟' } },
    { id: 'a12', ctx: 'Question words', q: '___ is her name?', o: ['Where', 'How old', 'Who', 'What'], a: 3,
      why: { en: 'What asks for the name itself: what is her name?', ar: 'What بتسأل عن الاسم نفسه: what is her name؟' } },
    { id: 'a13', ctx: 'This, that, these and those', q: '___ photos on the wall are new.', o: ['These', 'This', 'That', 'Those'], a: 0,
      why: { en: 'Photos is plural and they are here, so these: these photos are new.', ar: 'photos جمع وقريبة مننا، فبنقول these: these photos are new.' } },

    { id: 'a14', ctx: 'Nationalities', q: 'He is from Japan. He is ___.', o: ['Japan', 'Japanese', 'Japanish', 'Japanian'], a: 1,
      why: { en: 'The country is Japan and the nationality is Japanese.', ar: 'البلد Japan والجنسية Japanese.' } },
    { id: 'a15', ctx: 'Nationalities', q: 'They are from Egypt. They are ___.', o: ['Egypt', 'Egyptians', 'Egyptian', 'Egyptish'], a: 2,
      why: { en: 'The nationality is Egyptian. It does not take an s here: they are Egyptian.', ar: 'الجنسية Egyptian، ومبتاخدش s هنا: they are Egyptian.' } },
    { id: 'a16', ctx: 'Nationalities', q: 'People from China are ___.', o: ['China', 'Chinan', 'Chineses', 'Chinese'], a: 3,
      why: { en: 'The country is China and the nationality is Chinese, like Japanese: it does not take -an.', ar: 'البلد China والجنسية Chinese، زي Japanese: مبتاخدش -an.' } },

    { id: 'a17', ctx: 'Possessive adjectives', q: 'Luca and Tarek are her brothers. ___ names are Luca and Tarek.', o: ['Their', 'His', 'Her', 'Our'], a: 0,
      why: { en: 'Two people, so their: their names.', ar: 'شخصين، فبنستخدم their: أسماؤهم.' } },
    { id: 'a18', ctx: 'Possessive adjectives', q: 'Camila likes her brother. ___ name is Luca.', o: ['Her', 'His', 'Their', 'Its'], a: 1,
      why: { en: 'The brother is one man, so his: his name is Luca.', ar: 'الأخ ولد واحد، فبنستخدم his: اسمه لوكا.' } },
    { id: 'a19', ctx: 'The possessive \'s', q: 'This bag belongs to Camila. It is ___ bag.', o: ['Camila', 'Camila is', 'Camila\'s', 'the Camila'], a: 2,
      why: { en: 'The \'s goes after the owner: Camila\'s bag.', ar: 'علامة الملكية بتجي بعد صاحب الحاجة: Camila\'s bag.' } },
    { id: 'a20', ctx: 'The family words', q: 'My mother\'s brother is my ___.', o: ['aunt', 'cousin', 'grandfather', 'uncle'], a: 3,
      why: { en: 'Your mother\'s brother is your uncle. Her sister is your aunt.', ar: 'أخو أمك هو عمك أو خالك، بالإنجليزي uncle. وأختها aunt.' } },

    { id: 'a21', ctx: 'there is and there are', q: '___ two brothers in her family.', o: ['There are', 'There is', 'It is', 'They is'], a: 0,
      why: { en: 'Two brothers is plural, so there are.', ar: 'اتنين إخوة جمع، فبنقول there are.' } },
    { id: 'a22', ctx: 'there is and there are', q: 'There ___ any photos in my bedroom.', o: ['is not', 'are not', 'not are', 'is no'], a: 1,
      why: { en: 'Photos is plural and any goes with a negative: there are not any photos.', ar: 'photos جمع، وany بتجي مع النفي: there are not any photos.' } },
    { id: 'a23', ctx: 'In, on and under', q: 'The photos are ___ the wall.', o: ['in', 'under', 'on', 'between'], a: 2,
      why: { en: 'A picture on a wall is on the wall, not in it.', ar: 'الصورة على الحيطة، فبنقول on the wall مش in.' } },
    { id: 'a24', ctx: 'Next to, across from, between', q: 'The café is ___ the school and the bank.', o: ['across from', 'next to', 'under', 'between'], a: 3,
      why: { en: 'Between names the two things on either side: between the school and the bank.', ar: 'between بتحدد الحاجتين اللي على الجانبين: بين المدرسة والبنك.' } }
  ]
};
