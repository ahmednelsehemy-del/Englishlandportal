/* EB3, Session 3. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'eb3s3';
window.SESSION_LEVEL = 3;
window.SESSION_N = 3;
/* English Land, EB3, Session 3.: family and possessives.
 src: "session" = from the EB3 Session3 session, "audio" = from the recordings,
 "auth" = written for this session. */
window.COURSE = {
 student: { name: 'Omar' },
 cefr: ['A1', 'A2', 'B1', 'B2'],
 bands: [
 { band: 'A1', levels: [1, 2, 3, 4], now: 3 },
 { band: 'A2', levels: [5, 6, 7, 8] },
 { band: 'B1', levels: [9, 10, 11, 12], sixMonth: true },
 { band: 'B2', levels: [13, 14, 15, 16], goal: true }
 ],
 levelNow: 3,
 session: {
 n: 3,
 title: { en: 'Family and possessives: who is who?', ar: 'العيلة والملكية: مين ده؟' },
 unit: { en: 'Family and possessives', ar: 'الوحدة 2: العيلة والملكية' }
 },
 sessions: [
 { n: 1, title: { en: 'EB3 Session 1', ar: 'جلسة 1' }, src: 'session' },
 { n: 2, title: { en: 'EB3 Session 2', ar: 'جلسة 2' }, src: 'session' },
 { n: 3, title: { en: 'Family and possessives: who is who?', ar: 'العيلة والملكية: مين ده؟' }, src: 'session' },
 { n: 4, title: { en: 'Review A and writing a family description', ar: 'مراجعة A وكتابة وصف عيلة' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: Brooklyn\'s photo', ar: 'التحضير: صورة بروكلين' },
 lead: { en: 'Brooklyn\'s photo is the photo in this session\'s reading. In it: her brother Lucas, her sister Mary, her father Sam, her aunt Liz, her grandma, her grandpa, her sister Sophia and her sister Emma. Your partner asks Who\'s he? Who\'s she? Who are they? How old is she? and you answer from the photo.', ar: 'صورة بروكلين هي الصورة اللي في قراية الجلسة. فيها: أخوها لوكاس، وأختها ماري، وأبوها سام، وخالتها ليز، وتيتا، وجدو، وأختها صوفيا، وأختها إيما. زميلك يسأل Who\'s he? و Who\'s she? و Who are they? و How old is she? وأنت تجاوب من الصورة.' },
 ask: ['Who\'s he?', 'Who\'s she?', 'Who are they?', 'How old is she?'],
 tell: ['Tell the class about one person in Brooklyn\'s photo.', 'Which family word was new for you?'] },

 { id: 'words', type: 'phrases', src: 'audio',
 title: { en: 'The family words', ar: 'كلمات العيلة' },
 lead: { en: 'These are the nine words from the, in the order the recording says them. The short forms come from.', ar: 'دي التسع كلمات من تراك 33 في الجلسة، بالترتيب اللي التسجيل بيقولهم بيه. والاختصارات من تراك 36.' },
 items: [
 { en: 'grandmother / grandma', ar: 'الجدة / تيتة', ex: 'She\'s my grandma. She\'s 76.' },
 { en: 'grandfather / grandpa', ar: 'الجد / جدو', ex: 'My grandpa is great.' },
 { en: 'mother / mom', ar: 'الأم / ماما', ex: 'She\'s my mom.' },
 { en: 'father / dad', ar: 'الأب / بابا', ex: 'He\'s my dad.' },
 { en: 'aunt', ar: 'خالة أو عمة', ex: 'Her sister, my aunt Liz, is here.' },
 { en: 'uncle', ar: 'خال أو عم', ex: 'My uncle is a teacher.' },
 { en: 'brother', ar: 'أخ', ex: 'My brother is Lucas.' },
 { en: 'sister', ar: 'أخت', ex: 'My sister is Mary.' },
 { en: 'cousin', ar: 'ابن أو بنت العم/الخال', ex: 'My cousin is fifteen.' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: his, her, their, and the \'s', ar: 'القواعد: his و her و their وعلامة الملكية' },
 lead: { en: 'Two ways to say what belongs to somebody. The possessive adjective goes before the thing: his phone, her phone. The \'s goes after the person: Nick\'s phone, Alicia\'s phone. Both say the same thing.', ar: 'طريقتين تقول بيهم إن حاجة لحد. صفة الملكية بتيجي قبل الحاجة: his phone و her phone. وعلامة الملكية بتيجي بعد الشخص: Nick\'s phone و Alicia\'s phone. الاتنين بيعنوا نفس الحاجة.' },
 rows: [
 { q: 'Nick\'s phone isn\'t purple. His phone is black.',
 a: { en: 'The \'s names the owner; his replaces the name in the next sentence.', ar: 'علامة الملكية بتسمي صاحب الحاجة، و his بتحل محل الاسم في الجملة اللي بعدها.' } },
 { q: 'It\'s Alicia\'s. Her phone is purple.',
 a: { en: 'For a woman or a girl, her.', ar: 'للبنت أو الست بنقول her.' } },
 { q: 'They\'re my sisters, Sophia and Emma.',
 a: { en: 'More than one person: they, and their.', ar: 'أكتر من شخص: they و their.' } },
 { q: 'Is she your dad\'s mom? Yes, she is.',
 a: { en: 'Two owners in one phrase: your dad\'s mom.', ar: 'مالكين في عبارة واحدة: your dad\'s mom.' } },
 { q: 'My family and I are big fans of her band.',
 a: { en: 'Her band: the band belongs to Liz.', ar: 'her band: الفرقة بتاعة ليز.' } }
 ],
 rules: [
 { en: 'Possessive adjectives: my, your, his, her, our, their. They never change with the thing: his phone, his phones.', ar: 'صفات الملكية: my و your و his و her و our و their. ومبتتغيرش مع الحاجة: his phone و his phones.' },
 { en: 'The \'s goes after the owner: Nick\'s phone. Never the phone of Nick in speech.', ar: 'علامة الملكية بعد صاحب الحاجة: Nick\'s phone.' },
 { en: 'A plural owner ending in s takes the apostrophe alone: my parents\' house.', ar: 'لو المالك جمع منتهي بـ s، بنحط الفاصلة بس: my parents\' house.' },
 { en: 'Who\'s = who is. Whose = belongs to who. Who\'s he? He\'s my dad. Whose phone is this? It\'s Nick\'s.', ar: 'Who\'s معناها who is، و whose بتسأل عن المالك.' }
 ], },

 { id: 'class', type: 'class', src: 'session',
 title: { en: 'In class: talk about Brooklyn\'s photo', ar: 'في الحصة: اتكلم عن صورة بروكلين' },
 lead: { en: 'Work in pairs. One of you answers as Brooklyn, the other asks the questions, then swap and answer about a different person in the photo.', ar: 'اشتغلوا في أزواج. واحد يجاوب مكان بروكلين والتاني يسأل، وبعدين اتبدلوا وجاوبوا عن شخص تاني في الصورة.' },
 ask: ['What is her brother\'s name?', 'Who is her father?', 'How old is her sister Sophia?', 'How old is her grandma?', 'Whose photo is it?'],
 tell: ['Tell the class one thing about Brooklyn\'s family.', 'Say one sentence with his or her about someone in the photo.'] },

 {
 "id": "familygame",
 "type": "game",
 "src": "session",
 "title": {
 "en": "Game: who is in the family?",
 "ar": "لعبة: مين في العيلة؟"
 },
 "lead": {
 "en": "The family words: nine people from the recording, and you choose the word that fits.",
 "ar": "كلمات العيلة بتتلعب هنا: تسع أشخاص من التسجيل، وانت تختار الكلمة المناسبة."
 },
 "rules": {
 "en": "Choose the word, then check. One point for each right answer.",
 "ar": "اختار الكلمة، وبعدين اعمل تحقق. نقطة لكل إجابة صح."
 },
 "qs": [
 {
 "q": "My mother's mother is my ___.",
 "o": [
 "grandmother",
 "aunt",
 "sister",
 "cousin"
 ],
 "a": 0,
 "why": {
 "en": "Your mother's mother is your grandmother, or grandma.",
 "ar": "أم أمك هي grandmother أو grandma."
 }
 },
 {
 "q": "My father's father is my ___.",
 "o": [
 "uncle",
 "grandfather",
 "brother",
 "cousin"
 ],
 "a": 1,
 "why": {
 "en": "Your father's father is your grandfather, or grandpa.",
 "ar": "أب أبوك هو grandfather أو grandpa."
 }
 },
 {
 "q": "My father's sister is my ___.",
 "o": [
 "sister",
 "mother",
 "aunt",
 "cousin"
 ],
 "a": 2,
 "why": {
 "en": "Your father's sister is your aunt.",
 "ar": "أخت أبوك هي aunt."
 }
 },
 {
 "q": "My mother's brother is my ___.",
 "o": [
 "brother",
 "father",
 "cousin",
 "uncle"
 ],
 "a": 3,
 "why": {
 "en": "Your mother's brother is your uncle.",
 "ar": "أخ أمك هو uncle."
 }
 },
 {
 "q": "My mother's son is my ___.",
 "o": [
 "brother",
 "uncle",
 "cousin",
 "grandfather"
 ],
 "a": 0,
 "why": {
 "en": "A son of your mother is your brother.",
 "ar": "ابن أمك هو أخوك."
 }
 },
 {
 "q": "My father's daughter is my ___.",
 "o": [
 "aunt",
 "sister",
 "cousin",
 "grandmother"
 ],
 "a": 1,
 "why": {
 "en": "A daughter of your father is your sister.",
 "ar": "بنت أبوك هي أختك."
 }
 },
 {
 "q": "My uncle's son is my ___.",
 "o": [
 "brother",
 "uncle",
 "cousin",
 "grandfather"
 ],
 "a": 2,
 "why": {
 "en": "Your uncle's son is your cousin.",
 "ar": "ابن عمك أو خالك هو cousin."
 }
 },
 {
 "q": "Which one is your mother, in a short word?",
 "o": [
 "dad",
 "aunt",
 "sister",
 "mom"
 ],
 "a": 3,
 "why": {
 "en": "Mom is the short word for mother.",
 "ar": "mom كلمة قصيرة لـ mother."
 }
 },
 {
 "q": "Which one is your father, in a short word?",
 "o": [
 "dad",
 "mom",
 "uncle",
 "brother"
 ],
 "a": 0,
 "why": {
 "en": "Dad is the short word for father.",
 "ar": "dad كلمة قصيرة لـ father."
 }
 }
 ]
 },

 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Write four or five sentences about Brooklyn\'s family, starting "Hello! This is Brooklyn\'s family."', ar: 'اكتب أربع أو خمس جمل عن عيلة بروكلين، وابدأ بـ Hello! This is Brooklyn\'s family.' },
 { en: 'Draw Brooklyn\'s family tree with the nine words from the lecture.', ar: 'ارسم شجرة عيلة بروكلين بالكلمات التسعة من المحاضرة.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Shadowing: listen again and speak with the recording, on this page.', ar: 'التقليد الصوتي: اسمع تاني واتكلم مع التسجيل مع التسجيل ده.' },
 { en: 'Write five sentences with his, her and their about the people in Brooklyn\'s photo.', ar: 'اكتب خمس جمل بـ his و her و their عن الناس اللي في صورة بروكلين.' }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
 pass: 0.7, draw: 15,
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 {"id": "g1", "kind": "mc", "ctx": "In the living room", "q": "This is my brother. ___ name is Sam.", "o": ["His", "He's", "Him", "His's"], "a": 0, "why": {"en": "A name belongs to a person, so the possessive adjective His is the only form that fits before a noun.", "ar": "الاسم بيخص شخص، فـ His هي الصيغة الوحيدة اللي تيجي قبل اسم."}, "w": ["", "He's is the contraction of he is, so a verb would stand where a possessive is needed.", "Him is an object pronoun and never comes before a noun.", "His's is not an English form: a possessive adjective never takes 's."]},
 {"id": "g2", "kind": "mc", "ctx": "At school", "q": "That is my sister. ___ bag is blue.", "o": ["Her", "She's", "Hers", "Her's"], "a": 0, "why": {"en": "Before a noun the possessive adjective is Her.", "ar": "قبل الاسم بنستخدم Her."}, "w": ["", "She's means she is, a verb rather than a possessive.", "Hers stands alone and cannot come before a noun.", "Her's is not an English form."]},
 {"id": "g3", "kind": "mc", "ctx": "At the door", "q": "These are my cousins. ___ house is near the school.", "o": ["Their", "They're", "Them", "Theirs"], "a": 0, "why": {"en": "A plural owner before a noun takes Their.", "ar": "المالك جمع وقبل اسم، فبنقول Their."}, "w": ["", "They're means they are, so a verb would replace the possessive.", "Them is an object pronoun, never used before a noun.", "Theirs stands alone and takes no noun after it."]},
 {"id": "g4", "kind": "mc", "ctx": "In the car", "q": "My mother and father love music. ___ favourite band is old.", "o": ["Their", "There", "They're", "Theirs"], "a": 0, "why": {"en": "The possessive adjective before a noun is Their.", "ar": "الصفة الملكية قبل الاسم هي Their."}, "w": ["", "There is a place word, not a possessive.", "They're means they are.", "Theirs cannot be followed by a noun."]},
 {"id": "g5", "kind": "mc", "ctx": "On the phone", "q": "This phone belongs to my uncle. It is ___.", "o": ["my uncle's", "my uncles", "my uncle", "of my uncle"], "a": 0, "why": {"en": "The owner takes 's: my uncle's.", "ar": "المالك بياخد 's: my uncle's."}, "w": ["", "My uncles is a plural noun with no possessive, so it cannot show ownership.", "My uncle is the bare noun; without 's nothing marks the owner.", "Of my uncle is not used in this position in English."]},
 {"id": "g6", "kind": "mc", "ctx": "In the street", "q": "The car belongs to my two brothers. It is ___.", "o": ["my brothers'", "my brother's", "my brothers", "my brothers's"], "a": 0, "why": {"en": "A plural owner ending in s takes the apostrophe alone: my brothers'.", "ar": "المالك جمع منتهي بـ s بياخد الفاصلة بس: my brothers'."}, "w": ["", "My brother's is singular, so it marks one brother, not two.", "My brothers with no apostrophe shows no ownership.", "My brothers's puts an s after the plural ending, which English does not do."]},
 {"id": "g7", "kind": "mc", "ctx": "At the gate", "q": "My aunt has a new house. We are standing at ___ gate.", "o": ["my aunt's", "my aunts", "my aunts'", "my aunt"], "a": 0, "why": {"en": "One aunt owns the gate, so my aunt's.", "ar": "خالة واحدة بتملك البوابة، فـ my aunt's."}, "w": ["", "My aunts is a plural noun with no possessive marker.", "My aunts' marks several aunts, but only one is mentioned.", "My aunt with no 's shows no ownership."]},
 {"id": "g8", "kind": "mc", "ctx": "At home", "q": "___ your mother and father at home? \"No, they're out.\"", "o": ["Are", "Is", "Do", "Am"], "a": 0, "why": {"en": "Two people take Are at the front of a yes or no question.", "ar": "شخصين، فالسؤال يبدأ بـ Are."}, "w": ["", "Is goes with one person only.", "Do needs a main verb after it, and there is none here.", "Am is only used with I."]},
 {"id": "g9", "kind": "mc", "ctx": "On the stairs", "q": "___ is this bag? \"It is my cousin's.\"", "o": ["Whose", "Who's", "Who", "What"], "a": 0, "why": {"en": "The answer names an owner, so the question word is Whose.", "ar": "الإجابة بتحدد المالك، فالكلمة هي Whose."}, "w": ["", "Who's means who is, which would ask about a person, not an owner.", "Who needs a verb after it and cannot stand before is.", "What asks about a thing, and the answer here is a person."]},
 {"id": "g10", "kind": "mc", "ctx": "In the kitchen", "q": "___ that man? \"He is my uncle.\"", "o": ["Who is", "Whose is", "Who are", "Whom"], "a": 0, "why": {"en": "One man takes Who is.", "ar": "راجل واحد، فبنقول Who is."}, "w": ["", "Whose is needs a noun after it, as in whose car is that.", "'Who are' is plural and does not agree with that man.", "Whom is an object form and cannot be the subject of is."]},
 {"id": "g11", "kind": "mc", "ctx": "After the photo", "q": "Are they your grandma and grandpa? \"Yes, ___. \"", "o": ["they are", "they're", "they", "are they"], "a": 0, "why": {"en": "A short answer repeats the subject and the verb in full: they are.", "ar": "الإجابة القصيرة بتعيد الفاعل والفعل: they are."}, "w": ["", "They're cannot end a sentence.", "They alone has no verb.", "Are they is question order, not answer order."]},
 {"id": "g12", "kind": "mc", "ctx": "At the album", "q": "Is your mother in this photo? \"No, she ___.\"", "o": ["isn't", "aren't", "not", "doesn't"], "a": 0, "why": {"en": "One person takes is, and its negative is isn't.", "ar": "شخص واحد بياخد is، والنفي isn't."}, "w": ["", "Aren't goes with a plural subject.", "Not cannot stand alone without the verb be.", "Doesn't needs a main verb after it, and there is none here."]},
 {"id": "v1", "kind": "mc", "ctx": "On the phone", "q": "My mother's brother came from Cairo. My ___ stayed with us for three days.", "o": ["uncle", "aunt", "cousin", "brother"], "a": 0, "why": {"en": "The brother of your mother is your uncle.", "ar": "أخو أمك هو خالك."}, "w": ["", "Aunt is a woman, and the sentence names a brother.", "Cousin is the child of an aunt or uncle, one generation down.", "Brother would make him a son of your parents."]},
 {"id": "v2", "kind": "mc", "ctx": "At school", "q": "My father's sister teaches maths. My ___ has two sons.", "o": ["aunt", "uncle", "cousin", "sister"], "a": 0, "why": {"en": "The sister of your father is your aunt.", "ar": "أخت أبوك هي عمتك."}, "w": ["", "Uncle is a man, and the sentence names a sister.", "Cousin is one generation down.", "Sister shares your parents."]},
 {"id": "v3", "kind": "mc", "ctx": "At the door", "q": "The son of my mother's sister is my ___.", "o": ["cousin", "brother", "uncle", "sister"], "a": 0, "why": {"en": "The child of an aunt is your cousin.", "ar": "ابن الخالة هو cousin."}, "w": ["", "Brother shares your parents.", "Uncle is a brother of a parent, one generation up.", "Sister is a woman, and this is a son."]},
 {"id": "v4", "kind": "mc", "ctx": "In the kitchen", "q": "My grandma married again. Her husband is my ___.", "o": ["grandpa", "dad", "uncle", "brother"], "a": 0, "why": {"en": "The husband of your grandma is your grandpa.", "ar": "جوز جدتك هو جدك."}, "w": ["", "Dad is the husband of your mother.", "Uncle is the brother of a parent.", "Brother is the same generation as you."]},
 {"id": "v5", "kind": "mc", "ctx": "In the living room", "q": "My dad's mother comes every Friday. My ___ brings sweets.", "o": ["grandma", "aunt", "sister", "mom"], "a": 0, "why": {"en": "The mother of your dad is your grandma.", "ar": "أم أبوك هي جدتك."}, "w": ["", "Aunt is a sister of a parent.", "Sister is the same generation as you.", "Mom is your own mother, not your dad's."]},
 {"id": "v6", "kind": "mc", "ctx": "At home", "q": "My aunt's children are my ___.", "o": ["cousins", "brothers", "uncles", "sisters"], "a": 0, "why": {"en": "The children of an aunt are your cousins.", "ar": "ولاد الخالة هما cousins."}, "w": ["", "Brothers share your parents.", "Uncles are a generation up.", "Sisters share your parents."]},
 {"id": "v7", "kind": "mc", "ctx": "In the street", "q": "My father's brother is my ___.", "o": ["uncle", "aunt", "cousin", "dad"], "a": 0, "why": {"en": "The brother of your father is your uncle.", "ar": "أخو أبوك هو عمك."}, "w": ["", "Aunt is a woman.", "Cousin is one generation down.", "Dad is your own father."]},
 {"id": "v8", "kind": "mc", "ctx": "At school", "q": "\"Is she your sister?\"  \"No, she is my ___. She is my uncle's daughter.\"", "o": ["cousin", "aunt", "sister", "grandma"], "a": 0, "why": {"en": "An uncle's daughter is your cousin.", "ar": "بنت العم هي cousin."}, "w": ["", "Aunt is a generation up.", "Sister shares your parents.", "Grandma is two generations up."]},
 {"id": "v9", "kind": "mc", "ctx": "In the photo", "q": "\"Who is the man next to your mom?\"  \"That is my ___, her brother.\"", "o": ["uncle", "aunt", "dad", "cousin"], "a": 0, "why": {"en": "The brother of your mother is your uncle.", "ar": "أخو أمك هو خالك."}, "w": ["", "Aunt is a woman.", "Dad is her husband, not her brother.", "Cousin is one generation down."]},
 {"id": "v10", "kind": "mc", "ctx": "After class", "q": "\"Are those two boys your brothers?\"  \"No, they are my ___. They are my aunt's sons.\"", "o": ["cousins", "brothers", "uncles", "sisters"], "a": 0, "why": {"en": "The sons of an aunt are your cousins.", "ar": "ولاد الخالة هما cousins."}, "w": ["", "Brothers share your parents.", "Uncles are a generation up.", "Sisters are girls, and these are boys."]},
 {"id": "v11", "kind": "mc", "ctx": "At the album", "q": "\"How old is she?\"  \"She is 76. She is my ___, my father's mother.\"", "o": ["grandma", "aunt", "sister", "mom"], "a": 0, "why": {"en": "The mother of your father is your grandma.", "ar": "أم أبوك هي جدتك."}, "w": ["", "Aunt is a sister of a parent.", "Sister is the same generation as you.", "Mom is your own mother."]},
 {"id": "v12", "kind": "mc", "ctx": "On the stairs", "q": "\"Who is the woman with the baby?\"  \"She is my ___. She is my mother's sister.\"", "o": ["aunt", "uncle", "cousin", "sister"], "a": 0, "why": {"en": "The sister of your mother is your aunt.", "ar": "أخت أمك هي خالتك."}, "w": ["", "Uncle is a man.", "Cousin is one generation down.", "Sister shares your parents."]}
 ]
};

/* ---------- 3. LISTENING ---------- */
/* The recordings. Track 34 is the main listening, "Who's who?"; is the nine family
 words; is the cell phone; tracks 37 and 38 are the photo questions. Each recording opens with
 the instruction, and that instruction is the first line of its transcript. */
window.LISTEN = {
 "title": {"en": "Listening: four short recordings", "ar": "الاستماع: أربع تسجيلات قصيرة"},
 "lead": {
  "en": "Four short recordings. In the first, Brooklyn shows a friend a photo of her family and answers questions about the people in it. The second is about two phones, the third about who is who in a photo, and the fourth about the grandparents. Each question below plays the recording it comes from.",
  "ar": "أربع تسجيلات قصيرة. في الأول، بروكلين بتوري صاحبتها صورة عيلتها وبتجاوب على أسئلة عن الناس اللي فيها. والتاني عن موبايلين، والتالت عن مين ده في الصورة، والرابع عن الجد والجدة. كل سؤال تحت بيشغّل التسجيل اللي جاي منه."
 },
 "src": {"en": "Four recordings written for this part", "ar": "أربع تسجيلات مكتوبة للجزء ده"},
 "people": {"Book": {"en": "The instruction", "ar": "التعليمات"}, "Friend": {"en": "Friend", "ar": "الصاحبة"}, "Brooklyn": {"en": "Brooklyn", "ar": "بروكلين"}, "Nick": {"en": "Nick", "ar": "نيك"}},
 "points": [
  {"id": "p1", "head": {"en": "First: the family photo", "ar": "الأول: صورة العيلة"}, "phrase": "Is that your family in that picture?", "where": {"en": "Recording 1", "ar": "التسجيل 1"},
   "body": {"en": "Brooklyn shows a photo. Listen for who is in it and who is not.", "ar": "بروكلين بتوري صورة. اسمع مين فيها ومين مش فيها."}},
  {"id": "p2", "head": {"en": "Then: two phones", "ar": "بعدين: موبايلين"}, "phrase": "Whose phone is purple?", "where": {"en": "Recording 2", "ar": "التسجيل 2"},
   "body": {"en": "Two phones and two owners. Listen for his and her, and for the 's.", "ar": "موبايلين وصاحبين. اسمع لـ his و her و for الـ 's."}},
  {"id": "p3", "head": {"en": "Then: who is who, and how old", "ar": "بعدين: مين ده، وعنده كام"}, "phrase": "She's Sophia. She's six.", "where": {"en": "Recording 3", "ar": "التسجيل 3"},
   "body": {"en": "Who's she? Who's this girl? Listen for the names and the ages.", "ar": "مين دي؟ ومين البنت دي؟ اسمع الأسماء والأعمار."}},
  {"id": "p4", "head": {"en": "Last: the grandparents", "ar": "الأخير: الجد والجدة"}, "phrase": "She's 76. She's great.", "where": {"en": "Recording 4", "ar": "التسجيل 4"},
   "body": {"en": "Are the grandparents in the photo? Listen for the answer and the age.", "ar": "الجد والجدة في الصورة؟ اسمع الإجابة والسن."}}
 ],
 "dlg": {
  "audio": "eb3s3-a1.mp3",
  "tracks": [
   {"id": "a1", "audio": "eb3s3-a1.mp3", "label": {"en": "1 · The family photo", "ar": "1 · صورة العيلة"}, "lines": [
    {"id": "l01", "who": "Book", "text": "Listening. Exercises 1 and 2.", "tip": {"en": "the instruction, read aloud, before the conversation starts.", "ar": "تعليمات النص بصوت عالي قبل ما المحادثة تبدأ."}, "start": 2, "end": 4.94},
    {"id": "l02", "who": "Friend", "text": "Hey, Brooklyn.", "tip": {"en": "Friendly and quick.", "ar": "ودودة وسريعة."}, "start": 5.44, "end": 6.36},
    {"id": "l03", "who": "Brooklyn", "text": "Oh, hi.", "tip": {"en": "Warm and short.", "ar": "بترحيب وقصيرة."}, "start": 6.86, "end": 7.86},
    {"id": "l04", "who": "Friend", "text": "Is that your family in that picture?", "tip": {"en": "A yes or no question: voice up at the end.", "ar": "سؤال نعم أو لا: ارفع صوتك في الآخر."}, "start": 8.36, "end": 10.45},
    {"id": "l05", "who": "Brooklyn", "text": "Yes, look. They're my brother and sister. My brother is Lucas, and my sister is Mary.", "tip": {"en": "Three short sentences, two names.", "ar": "تلات جمل قصيرة واسمين."}, "start": 10.95, "end": 16.5},
    {"id": "l06", "who": "Brooklyn", "text": "He's my father, Sam.", "tip": {"en": "Short, with the name at the end.", "ar": "قصير، والاسم في الآخر."}, "start": 17, "end": 18.71},
    {"id": "l07", "who": "Friend", "text": "Uh-huh. Where's your mother in the picture?", "tip": {"en": "Where asks about a place.", "ar": "Where بتسأل عن مكان."}, "start": 19.21, "end": 22.74},
    {"id": "l08", "who": "Brooklyn", "text": "My mother isn't in the picture. But her sister, my aunt Liz, is here.", "tip": {"en": "isn't carries the stress.", "ar": "isn't عليها النبر."}, "start": 23.24, "end": 28.19},
    {"id": "l09", "who": "Brooklyn", "text": "Liz is very cool. She's a singer in a band.", "tip": {"en": "very cool with the stress on cool.", "ar": "very cool والنبر على cool."}, "start": 28.69, "end": 32.33},
    {"id": "l10", "who": "Brooklyn", "text": "My family and I are big fans of her band.", "tip": {"en": "are, not is, because there are two subjects.", "ar": "بنقول are لأن الفاعل اتنين."}, "start": 32.83, "end": 35.62}
   ]},
   {"id": "a2", "audio": "eb3s3-a2.mp3", "label": {"en": "2 · Two mobile phones", "ar": "2 · موبايلين"}, "lines": [
    {"id": "a2-01", "who": "Book", "text": "Listening. Two mobile phones.", "tip": {"en": "the instruction.", "ar": "التعليمات."}, "start": 2, "end": 5.25},
    {"id": "a2-02", "who": "Friend", "text": "Is this your phone, Nick?", "tip": {"en": "A yes or no question.", "ar": "سؤال نعم أو لا."}, "start": 5.75, "end": 7.21},
    {"id": "a2-03", "who": "Nick", "text": "No, it isn't. My phone is black.", "tip": {"en": "No first, then the colour.", "ar": "لا الأول، وبعدها اللون."}, "start": 7.71, "end": 11.84},
    {"id": "a2-04", "who": "Nick", "text": "That one is purple. So, whose phone is purple?", "tip": {"en": "Whose asks about the owner.", "ar": "Whose بتسأل عن الصاحب."}, "start": 12.34, "end": 14.79},
    {"id": "a2-05", "who": "Friend", "text": "It's Alicia's. Her phone is purple and it is new.", "tip": {"en": "Alicia's: the 's marks the owner.", "ar": "Alicia's: الـ 's بتحدد الصاحب."}, "start": 15.29, "end": 18.83}
   ]},
   {"id": "a3", "audio": "eb3s3-a3.mp3", "label": {"en": "3 · Who is who", "ar": "3 · مين ده"}, "lines": [
    {"id": "a3-01", "who": "Book", "text": "Listening. Look at the photo.", "tip": {"en": "the instruction.", "ar": "التعليمات."}, "start": 2, "end": 4.04},
    {"id": "a3-02", "who": "Friend", "text": "Who's she?", "tip": {"en": "Short, with the stress on she.", "ar": "قصير والنبر على she."}, "start": 4.54, "end": 5.46},
    {"id": "a3-03", "who": "Brooklyn", "text": "She's Sophia. She's six.", "tip": {"en": "Name, then age.", "ar": "الاسم، وبعدها السن."}, "start": 5.96, "end": 7.91},
    {"id": "a3-04", "who": "Friend", "text": "And who is this girl?", "tip": {"en": "A second question about the same photo.", "ar": "سؤال تاني عن نفس الصورة."}, "start": 8.41, "end": 10.19},
    {"id": "a3-05", "who": "Brooklyn", "text": "That's Emma. Emma's ten.", "tip": {"en": "That's for a person at a distance.", "ar": "That's لشخص بعيد."}, "start": 10.69, "end": 12.86},
    {"id": "a3-06", "who": "Friend", "text": "Ten? She's tall for ten.", "tip": {"en": "Ten at the start is a surprised question.", "ar": "Ten في الأول سؤال باستغراب."}, "start": 13.36, "end": 16.07},
    {"id": "a3-07", "who": "Brooklyn", "text": "Yes, she is.", "tip": {"en": "A short answer, agreeing.", "ar": "إجابة قصيرة بالموافقة."}, "start": 16.57, "end": 18.46}
   ]},
   {"id": "a4", "audio": "eb3s3-a4.mp3", "label": {"en": "4 · The grandparents", "ar": "4 · الجد والجدة"}, "lines": [
    {"id": "a4-01", "who": "Book", "text": "Listening. One more photo.", "tip": {"en": "the instruction.", "ar": "التعليمات."}, "start": 2, "end": 4.82},
    {"id": "a4-02", "who": "Friend", "text": "Are your grandma and grandpa in this photo?", "tip": {"en": "Two people take are.", "ar": "اتنين بياخدوا are."}, "start": 5.32, "end": 7.52},
    {"id": "a4-03", "who": "Brooklyn", "text": "Yes, they are. Look. They're here with my mother.", "tip": {"en": "Yes, they are, then the place in the photo.", "ar": "Yes, they are وبعدها المكان في الصورة."}, "start": 8.02, "end": 11.11},
    {"id": "a4-04", "who": "Friend", "text": "How old is your grandma?", "tip": {"en": "How old asks about age.", "ar": "How old بتسأل عن السن."}, "start": 11.61, "end": 13.27},
    {"id": "a4-05", "who": "Brooklyn", "text": "She's 76. She's great.", "tip": {"en": "The number carries the stress.", "ar": "النبر على الرقم."}, "start": 13.77, "end": 16.06}
   ]}
  ]
 },
"qs": [
  {
   "id": "q1",
   "track": "a1",
   "item": "family",
   "q": {
    "en": "What does the friend ask about at the start?",
    "ar": "الصاحبة بتسأل عن إيه في الأول؟"
   },
   "o": [
    "The family in the picture",
    "Brooklyn's school",
    "The weather"
   ],
   "a": 0,
   "why": {
    "en": "She asks: Is that your family in that picture?",
    "ar": "بتسأل: Is that your family in that picture?"
   }
  , "start": 33.91, "end": 37.06
  },
  {
   "id": "q2",
   "track": "a1",
   "item": "family",
   "q": {
    "en": "Who are the brother and sister?",
    "ar": "مين الأخ والأخت؟"
   },
   "o": [
    "Lucas and Mary",
    "Sam and Liz",
    "Nick and Alicia"
   ],
   "a": 0,
   "why": {
    "en": "Brooklyn says: My brother is Lucas, and my sister is Mary.",
    "ar": "بروكلين بتقول: My brother is Lucas, and my sister is Mary."
   }
  },
  {
   "id": "q3",
   "track": "a1",
   "item": "family",
   "q": {
    "en": "Who is Sam?",
    "ar": "مين سام؟"
   },
   "o": [
    "Her father",
    "Her brother",
    "Her uncle"
   ],
   "a": 0,
   "why": {
    "en": "She says: He's my father, Sam.",
    "ar": "بتقول: He's my father, Sam."
   }
  },
  {
   "id": "q4",
   "track": "a1",
   "item": "family",
   "q": {
    "en": "Where is her mother?",
    "ar": "فين أمها؟"
   },
   "o": [
    "She is not in the picture",
    "She is next to her father",
    "She is in the car"
   ],
   "a": 0,
   "why": {
    "en": "She says: My mother isn't in the picture.",
    "ar": "بتقول: My mother isn't in the picture."
   }
  },
  {
   "id": "q5",
   "track": "a1",
   "item": "family",
   "q": {
    "en": "Who is Liz?",
    "ar": "مين ليز؟"
   },
   "o": [
    "Her aunt, her mother's sister",
    "Her sister",
    "Her cousin"
   ],
   "a": 0,
   "why": {
    "en": "She says: her sister, my aunt Liz.",
    "ar": "بتقول: her sister, my aunt Liz."
   }
  },
  {
   "id": "q6",
   "track": "a1",
   "item": "family",
   "q": {
    "en": "What does Liz do?",
    "ar": "ليز بتشتغل إيه؟"
   },
   "o": [
    "She is a singer in a band",
    "She is a teacher",
    "She is a doctor"
   ],
   "a": 0,
   "why": {
    "en": "She says: She's a singer in a band.",
    "ar": "بتقول: She's a singer in a band."
   }
  },
  {
   "id": "q7",
   "track": "a2",
   "item": "cell phone",
   "q": {
    "en": "Whose phone is black?",
    "ar": "موبايل مين الأسود؟"
   },
   "o": [
    "Nick's",
    "Alicia's",
    "Karen's"
   ],
   "a": 0,
   "why": {
    "en": "The recording says: No, Nick's phone isn't purple. His phone is black.",
    "ar": "التسجيل بيقول: Nick's phone isn't purple. His phone is black."
   }
  },
  {
   "id": "q8",
   "track": "a2",
   "item": "cell phone",
   "q": {
    "en": "Whose phone is purple?",
    "ar": "موبايل مين البنفسجي؟"
   },
   "o": [
    "Alicia's",
    "Nick's",
    "Her brother's"
   ],
   "a": 0,
   "why": {
    "en": "It's Alicia's. Her phone is purple.",
    "ar": "It's Alicia's. Her phone is purple."
   }
  },
  {
   "id": "q9",
   "track": "a3",
   "item": "photo",
   "q": {
    "en": "How old is Sophia?",
    "ar": "صوفيا عندها كام سنة؟"
   },
   "o": [
    "Six",
    "Ten",
    "Sixteen"
   ],
   "a": 0,
   "why": {
    "en": "Sophia's six and Emma's ten.",
    "ar": "Sophia عندها ستة و Emma عشرة."
   }
  },
  {
   "id": "q10",
   "track": "a3",
   "item": "photo",
   "q": {
    "en": "How old is Emma?",
    "ar": "إيما عندها كام سنة؟"
   },
   "o": [
    "Ten",
    "Six",
    "Seventy-six"
   ],
   "a": 0,
   "why": {
    "en": "Emma's ten.",
    "ar": "Emma عندها عشرة."
   }
  },
  {
   "id": "q11",
   "track": "a4",
   "item": "photo",
   "q": {
    "en": "How old is the grandma?",
    "ar": "الجدة عندها كام سنة؟"
   },
   "o": [
    "76",
    "67",
    "66"
   ],
   "a": 0,
   "why": {
    "en": "She says: She's 76. She's great.",
    "ar": "بتقول: She's 76."
   }
  },
  {
   "id": "q12",
   "track": "a4",
   "item": "photo",
   "q": {
    "en": "Are the grandma and grandpa in the photo?",
    "ar": "الجد والجدة في الصورة؟"
   },
   "o": [
    "Yes, they are",
    "No, they are not",
    "Only the grandma"
   ],
   "a": 0,
   "why": {
    "en": "The answer is: Yes, they are. My grandma and grandpa are great.",
    "ar": "الإجابة: Yes, they are."
   }
  }
 ]
};

/* ---------- 4. READING (written for this session, from the language) ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'Brooklyn\'s photo', ar: 'صورة بروكلين' },
 text: [
 'Brooklyn has a big photo on her phone. Her friend asks: Is that your family in that picture? Yes, she says. Look. They are my brother and sister. My brother is Lucas and my sister is Mary. He is my father, Sam.',
 'Where is your mother? her friend asks. My mother is not in the picture, Brooklyn says. But her sister, my aunt Liz, is here. Liz is very cool. She is a singer in a band, and my family and I are big fans of her band.',
 'In another photo there are four people: my grandma, my grandpa, my sister Sophia and my sister Emma. Sophia is six and Emma is ten. My grandma is seventy-six and she is great. My grandpa is a teacher. Their house is near the school, and we go there every Friday.'
 ],
 qs: [
 { id: 'r1', q: 'Who is in the first photo?',
 o: ['Her brother, her sister and her father', 'Her mother and her aunt', 'Her grandparents'], a: 0,
 why: { en: 'The text names Lucas, Mary and Sam.', ar: 'النص بيسمي لوكاس وماري وسام.' } },
 { id: 'r2', q: 'Why is her mother not in the photo?',
 o: ['Because she is not in the picture, as Brooklyn says', 'Because she is a singer', 'Because she is at school'], a: 0,
 why: { en: 'Brooklyn only says her mother is not in the picture.', ar: 'بروكلين بتقول بس إن أمها مش في الصورة.' } },
 { id: 'r3', q: 'What is Liz\'s job?',
 o: ['A singer', 'A teacher', 'A student'], a: 0,
 why: { en: 'She is a singer in a band.', ar: 'هي مغنية في فرقة.' } },
 { id: 'r4', q: 'How old is Emma?',
 o: ['Ten', 'Six', 'Seventy-six'], a: 0,
 why: { en: 'Sophia is six and Emma is ten.', ar: 'صوفيا ستة وإيما عشرة.' } },
 { id: 'r5', q: 'Who is a teacher?',
 o: ['Her grandpa', 'Her father', 'Her aunt'], a: 0,
 why: { en: 'The text says: My grandpa is a teacher.', ar: 'النص بيقول: My grandpa is a teacher.' } },
 { id: 'r6', q: 'When do they go to their grandparents\' house?',
 o: ['Every Friday', 'Every Sunday', 'Every day'], a: 0,
 why: { en: 'The text says they go there every Friday.', ar: 'النص بيقول بيروحوا كل جمعة.' } }
 ],
 personal: {
 q: { en: 'Describe Brooklyn\'s family photo in four sentences: who is in it, and what they are like.', ar: 'اوصف صورة بروكلين في أربع جمل: مين فيها، وشبه إيه.' },
 help: [
 { en: 'Start with: This is Brooklyn\'s family photo.', ar: 'ابدأ بـ: This is Brooklyn\'s family photo.' },
 { en: 'Use his, her and their: Her name is Mary. His name is Sam.', ar: 'استخدم his و her و their: Her name is Mary. His name is Sam.' },
 { en: 'Say the ages: Her sister Sophia is six.', ar: 'قول الأعمار: Her sister Sophia is six.' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 5, minWords: 40, needPhrases: 2,
 prompt: { en: 'Write four or five sentences about Brooklyn\'s family, for your teacher. Start with "Hello! This is Brooklyn\'s family."', ar: 'اكتب أربع أو خمس جمل عن عيلة بروكلين لمدرسك. ابدأ بـ Hello! This is Brooklyn\'s family.' },
 help: [
 { en: 'Say who is in the family: There are … people in my family.', ar: 'قول مين في العيلة: There are … people in my family.' },
 { en: 'Use his and her with names and ages: My mother\'s name is Mona. She is 36.', ar: 'استخدم his و her مع الأسماء والأعمار.' },
 { en: 'Finish with one thing you do together.', ar: 'اختم بحاجة بتعملوها مع بعض.' }
 ],
 starters: ['Hello! This is Brooklyn\'s family…', 'There are eight people in her family…', 'Her brother\'s name is Lucas…', 'Her sister Sophia is six years old…', 'They go to their grandparents\' house every Friday…'],
 phrases: ['her brother\'s name', 'his name', 'her name', 'years old', 'There are'],
 model: 'Hello! This is Brooklyn\'s family. There are eight people in her family: her father Sam, her mother, her brother Lucas, her sisters Mary, Sophia and Emma, her aunt Liz, and her grandparents. Her brother\'s name is Lucas and he is a football player. Her sister Sophia is six years old. They go to their grandparents\' house every Friday.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 tips: [
 { en: 'Answer in full sentences: He\'s my father. Not just father.', ar: 'أجب بجمل كاملة: He\'s my father. مش father بس.' },
 { en: 'Use his, her and their, and the \'s, in every answer.', ar: 'استخدم his و her و their وعلامة الملكية في كل إجابة.' },
 { en: 'If you stop, say one more person from the photo.', ar: 'لو وقفت، قول شخص تاني من الصورة.' }
 ],
 qs: [
 { id: 's1', q: 'Who is in Brooklyn\'s family photo? Say who each person is.',
 qAr: 'مين في صورة بروكلين؟ قول كل واحد مين.',
 use: ['This is …', 'He\'s her …', 'She\'s her …'],
 model: 'This is Brooklyn\'s photo. This is her brother, Lucas. He is a football player. This is her sister, Mary. And this is her father, Sam.',
 modelAr: 'دي صورة بروكلين. ده أخوها لوكاس، وهو لاعب كورة. ودي أختها ماري. وده أبوها سام.' },
 { id: 's2', q: 'Who is Brooklyn\'s aunt Liz, and what does she do?',
 qAr: 'مين خالة بروكلين ليز، وبتعمل إيه؟',
 use: ['She is her …', 'She is a …'],
 model: 'Her aunt Liz is her mother\'s sister. She is a singer in a band, and Brooklyn is a big fan of her band.',
 modelAr: 'خالتها ليز هي أخت أمها. هي مغنية في فرقة، وبروكلين من أكبر مشجعين الفرقة.' },
 { id: 's3', q: 'Ask me three questions about Brooklyn\'s family photo.',
 qAr: 'اسألني تلات أسئلة عن صورة بروكلين.',
 use: ['Who\'s he?', 'Who\'s she?', 'How old is she?'],
 model: 'Who\'s he? Who\'s she? How old is her sister Sophia?',
 modelAr: 'مين ده؟ ومين دي؟ وأختها صوفيا عندها كام سنة؟' },
 { id: 's4', q: 'Describe Brooklyn\'s grandparents: their ages and their house.',
 qAr: 'اوصف جدود بروكلين: أعمارهم وبيتهم.',
 use: ['Her grandma is …', 'Their house is …'],
 model: 'My grandma is seventy-six. My grandpa is eighty. Their house is near the school, and we go there every Friday.',
 modelAr: 'جدتي عندها ستة وسبعين، وجدي تمانين. بيتهم قريب من المدرسة، وبنروح كل جمعة.' },
 { id: 's5', q: 'Whose phone is in your hand? Describe it with his, her or their.',
 qAr: 'موبايل مين اللي في إيدك؟ اوصفه بـ his أو her أو their.',
 use: ['It\'s my …\'s phone.', 'His phone is …', 'Her phone is …'],
 model: 'It\'s my sister\'s phone. Her phone is purple, and it is very small.',
 modelAr: 'ده موبايل أختي. موبايلها بنفسجي وصغير جداً.' },
 { id: 's6', q: 'Tell me about a family you know with a brother and a sister. How old are they?',
 qAr: 'احكيلي عن عيلة تعرفها فيها أخ وأخت. عندهم كام سنة؟',
 use: ['He is … years old.', 'She is … years old.'],
 model: 'My cousins are Sophia and Emma. Sophia is six and Emma is ten. Their brother Lucas is fifteen.',
 modelAr: 'ولاد خالتي صوفيا وإيما. صوفيا ست سنين وإيما عشر سنين. وأخوهم لوكاس عنده خمستاشر.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
/* Every line is a sentence from the recordings: (the photo conversation)
 (the cell phone) and (the photo questions). */
window.SHADOW = {
 minTakes: 1,
 audio: 'eb3s3-a1.mp3',
 src: { en: "Eight lines from the listening, in the order they are spoken.", ar: "تمانية سطور من الاستماع، بالترتيب اللي اتقالوا بيه." },
 lines: [
{ id: 's01', who: 'Friend', text: 'Is that your family in that picture?',
 ar: 'دي عيلتك في الصورة دي؟',
 tip: { en: 'A yes or no question: voice up at the end.', ar: 'سؤال نعم أو لا: ارفع صوتك في الآخر.' }, start: 8.36, end: 10.45 },
{ id: 's02', who: 'Brooklyn', text: "They're my brother and sister.",
 ar: 'دول أخويا وأختي.',
 tip: { en: "They're runs together as one word.", ar: "they're تتكلم كلمة واحدة." }, start: 12.11, end: 13.25 },
{ id: 's03', who: 'Brooklyn', text: 'My brother is Lucas, and my sister is Mary.',
 ar: 'أخويا لوكاس، وأختي ماري.',
 tip: { en: 'Two names carry the two stresses: Lucas, then Mary.', ar: 'النبر على الاسمين: Lucas وبعدها Mary.' }, start: 14.6, end: 16.5 },
{ id: 's04', who: 'Brooklyn', text: "He's my father, Sam.",
 ar: 'ده أبويا، سام.',
 tip: { en: 'Short, with the name at the end.', ar: 'قصير، والاسم في الآخر.' }, start: 17.0, end: 18.71 },
{ id: 's05', who: 'Friend', text: "Where's your mother in the picture?",
 ar: 'أمك فين في الصورة؟',
 tip: { en: 'Where asks about a place: voice down at the end.', ar: 'Where بتسأل عن مكان: الصوت بينزل في الآخر.' }, start: 20.2, end: 22.74 },
{ id: 's06', who: 'Brooklyn', text: "My mother isn't in the picture.",
 ar: 'أمي مش في الصورة.',
 tip: { en: "isn't carries the stress; picture falls.", ar: "isn't عليها النبر، و picture تنزل." }, start: 23.24, end: 24.96 },
{ id: 's07', who: 'Brooklyn', text: "She's a singer in a band.",
 ar: 'هي مغنية في فرقة.',
 tip: { en: 'singer, then a band: the new information is at the end.', ar: 'singer وبعدها a band: المعلومة الجديدة في الآخر.' }, start: 30.92, end: 32.33 },
{ id: 's08', who: 'Brooklyn', text: 'My family and I are big fans of her band.',
 ar: 'عيلتي وأنا من أكبر مشجعي فرقتها.',
 tip: { en: 'My family and I are: are, not is.', ar: 'My family and I are: بنقول are مش is.' }, start: 32.83, end: 35.62 }
 ]
},
window.PREP = {
 "next": "eb3s4",
 "title": {
  "en": "Before Session 4",
  "ar": "قبل الجلسة 4"
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "vocab": [
  {"en": "a cousin", "ar": "ابن أو بنت العم أو الخال", "pct": 100, "ex": "My cousin Adam is six.", "src": "next"},
  {"en": "an aunt", "ar": "خالة أو عمة", "pct": 90, "ex": "My aunt Mona is a teacher.", "src": "next"},
  {"en": "an uncle", "ar": "عم أو خال", "pct": 80, "ex": "His uncle is old.", "src": "next"},
  {"en": "easy", "ar": "سهل", "pct": 70, "ex": "My math homework is easy.", "src": "next"},
  {"en": "hard", "ar": "صعب", "pct": 60, "ex": "Her English test is hard.", "src": "next"},
  {"en": "new", "ar": "جديد", "pct": 50, "ex": "His bike is new.", "src": "next"}
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "Which word means \"خالة أو عمة\"?",
   "o": ["an aunt", "an uncle", "a cousin", "a sister"],
   "a": 0,
   "why": {"en": "an aunt is خالة أو عمة. an uncle is a man, عم أو خال. a cousin is ابن أو بنت العم. a sister is أخت.", "ar": "an aunt هي خالة أو عمة. an uncle راجل، عم أو خال. a cousin ابن أو بنت العم. a sister أخت."}
  },
  {
   "id": "q2",
   "q": "My father's brother is my ___.",
   "o": ["an uncle", "an aunt", "a cousin", "a grandpa"],
   "a": 0,
   "why": {"en": "an uncle is your father's or mother's brother. an aunt is a woman. a cousin is not your father's brother. a grandpa is your father's father.", "ar": "an uncle هو أخو أبوك أو أمك. an aunt ست. a cousin مش أخو أبوك. a grandpa هو أبو أبوك."}
  },
  {
   "id": "q3",
   "q": "Her homework is not easy. It is ___.",
   "o": ["hard", "new", "old", "big"],
   "a": 0,
   "why": {"en": "hard is the opposite of easy. new and old are about age, not difficulty. big is about size.", "ar": "hard عكس easy. new وold عن العمر مش عن الصعوبة. big عن الحجم."}
  },
  {
   "id": "q4",
   "q": "Is this your sister? No, ___.",
   "o": ["she isn't", "he isn't", "it isn't", "they aren't"],
   "a": 0,
   "why": {"en": "a sister is a woman, so the short answer is she isn't. he is for a man. it is for a thing. they is for more than one person.", "ar": "الـ sister ست، فالإجابة she isn't. he للراجل. it للحاجة. they لأكتر من واحد."}
  },
  {
   "id": "q5",
   "q": "This is my aunt. ___ name is Mona.",
   "o": ["Her", "His", "Their", "Your"],
   "a": 0,
   "why": {"en": "an aunt is a woman, so it is Her. His is for a man. Their is for more than one. Your is the person you are speaking to.", "ar": "الـ aunt ست، فبتاخد Her. His للراجل. Their لأكتر من واحد. Your للشخص اللي بتكلمه."}
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "A new conversation about a photo, and a family",
  "ar": "محادثة جديدة عن صورة وعيلة"
 },
 "dialogue": [
  {"who": "Dina", "text": "Look at this photo. This is my family.", "ar": "بص على الصورة دي. دي عيلتي.", "audio": "prep-eb3s3-s01.mp3"},
  {"who": "Sami", "text": "Who's this? Is this your father?", "ar": "مين ده؟ ده باباك؟", "audio": "prep-eb3s3-s02.mp3"},
  {"who": "Dina", "text": "Yes, he is. His name is Hany. He's a teacher.", "ar": "أيوة. اسمه هاني. هو مدرس.", "audio": "prep-eb3s3-s03.mp3"},
  {"who": "Sami", "text": "And who's she? Is she your mother?", "ar": "وهي دي مين؟ دي مامتك؟", "audio": "prep-eb3s3-s04.mp3"},
  {"who": "Dina", "text": "No, she isn't. She's my aunt. Her name is Mona.", "ar": "لأ. دي خالتي. اسمها منى.", "audio": "prep-eb3s3-s05.mp3"},
  {"who": "Sami", "text": "Is this your grandpa? Is he old?", "ar": "ده جدك؟ هو عجوز؟", "audio": "prep-eb3s3-s06.mp3"},
  {"who": "Dina", "text": "Yes, he is. He's old, but his bike is new. And this is my cousin Adam. He's six.", "ar": "أيوة. هو عجوز، بس عجليته جديدة. وده ابن خالتي آدم. عنده ست سنين.", "audio": "prep-eb3s3-s07.mp3"}
 ],
 "readQ": {
  "id": "read1",
  "q": "How many people speak in this conversation?",
  "o": ["2", "3", "4", "5"],
  "a": 0,
  "why": {"en": "2 people speak: Dina and Sami.", "ar": "2 أشخاص بيتكلموا: Dina و Sami."}
 },
 "marks": ["a cousin", "an aunt", "an uncle", "easy", "hard", "new"],
 "videoQs": [
  {
   "id": "vq1",
   "q": "In the conversation, who is Mona?",
   "o": ["Dina's aunt", "Dina's mother", "Dina's sister", "Dina's cousin"],
   "a": 0,
   "why": {"en": "Dina says: She's my aunt. Her name is Mona. Her mother is not Mona.", "ar": "دينا بتقول: دي خالتي، اسمها منى. مش مامتها."}
  },
  {
   "id": "vq2",
   "q": "How old is Adam?",
   "o": ["Six", "Seven", "Twelve", "Ten"],
   "a": 0,
   "why": {"en": "Dina says: this is my cousin Adam. He's six.", "ar": "دينا بتقول: ده ابن خالتي آدم. عنده ست سنين."}
  }
 ],
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {"en": "The video for Session 4", "ar": "فيديو الجلسة 4"},
  "file": "eb3s3-prep-v2.mp4",
  "poster": "eb3s3-prep-s4-poster.jpg",
  "minutes": 2,
  "covers": [
   {"en": "A photo, and the words of the family chart", "ar": "صورة، وكلمات شجرة العيلة"},
   {"en": "Who's this? Is this your father?", "ar": "Who's this؟ وIs this your father؟"},
   {"en": "The four short answers", "ar": "الإجابات القصيرة الأربعة"},
   {"en": "His and her, on the same chart", "ar": "His وHer على نفس الجدول"},
   {"en": "The adjectives of the session", "ar": "صفات الجلسة"}
  ]
 }
};


/* Spaced retrieval: drawn item by item from the earlier sessions of this track, with the same answers
   and the same reasons those sessions use. */
window.RETRIEVAL = {
 "title": {
  "en": "Spaced retrieval",
  "ar": "الاسترجاع المتباعد"
 },
 "intro": {
  "en": "Language from earlier sessions and earlier levels, in situations it has never been in. Answer from memory first: the reasons come after you answer.",
  "ar": "لغة من جلسات ومستويات فاتت، في مواقف عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد الإجابة."
 },
 "pools": {
  "d1": {
   "from": {
    "en": "EB2S1, EB1S6",
    "ar": "جلسات فاتت"
   },
   "items": [
    {
     "id": "eb2s1-eb1s6-d1a",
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
     "id": "eb2s1-eb1s6-d1b",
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
     "id": "eb2s1-eb1s6-d1c",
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
 "id": "eb1s6-d1a",
 "q": "At the ticket office: \"___ your favourite singer?\"  \"Amr Diab.\"",
 "o": [
  "Who is",
  "Who are",
  "Who am",
  "Who be"
 ],
 "a": 0,
 "why": {
  "en": "With one person the verb is is: Who is your favourite singer?",
  "ar": "مع شخص واحد الفعل is: Who is your favourite singer؟"
 }
}
   ]
  },
  "d3": {
   "from": {
    "en": "EB1S5, EB1S4",
    "ar": "جلسات أقدم"
   },
   "items": [
    {
     "id": "eb1s5-d1a",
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
     "id": "eb1s5-d1b",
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
     "id": "eb1s4-d1a",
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
     "id": "eb1s4-d1b",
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
    }
   ]
  },
  "d6": {
   "from": {
    "en": "EB1S3, EB1S2",
    "ar": "مستويات أقدم"
   },
   "items": [
    {
     "id": "eb1s3-d1a",
     "q": "At the library desk: \"What is your ___ name?\"  \"It is Ragab.\"",
     "o": [
      "full",
      "family",
      "middle",
      "last"
     ],
     "a": 0,
     "why": {
      "en": "The whole name, first and last, is the full name.",
      "ar": "الاسم كله، الأول والأخير، هو الاسم الكامل."
     }
    },
    {
     "id": "eb1s3-d1b",
     "q": "The librarian asks for the letter in the middle of the name. \"My middle ___ is M.\"",
     "o": [
      "name",
      "letter",
      "initial",
      "word"
     ],
     "a": 2,
     "why": {
      "en": "A single letter taken from a name is an initial.",
      "ar": "حرف واحد من الاسم اسمه initial."
     }
    },
    {
     "id": "eb1s2-d1a",
     "q": "At the bus stop a man turns to you: \"Hello. ___ is your name?\"  \"My name is Nader.\"",
     "o": [
      "What",
      "Who",
      "How",
      "Where"
     ],
     "a": 0,
     "why": {
      "en": "A name is asked for with \"What is your name?\".",
      "ar": "الاسم بيتسأل عنه بـ \"What is your name?\"."
     }
    }
   ]
  }
 }
};

/* The slow model: one clip per shadow line, cut from this session's own recording and slowed with
   the pitch kept, so the pupil hears the same voice at two speeds. The clip is named after the line. */
window.SHADOW.lines.forEach((l) => { l.slow = 'eb3s3-shadow-slow-' + String(l.id).slice(1) + '.mp3'; });
window.SHADOW.lines.find((l) => l.id === 's03').start = 13.55;
