/* Level 4, Session 3. The content file for one session, fetched when a student opens it. */
window.SESSION_KEY = 'l4s3';
window.SESSION_LEVEL = 4;
window.SESSION_N = 3;
/* English Land, Level 4, Session 3.: Making friends, (compliments and saying no) and
 (hobbies and free time).
 src: "session" = from Session3-lvl4.file, "session-t" = transcribed from a picture,
 "audio" = from the recordings, "auth" = written for this session. */
window.COURSE = {
 student: { name: 'Omar' },
 cefr: ['A1', 'A2', 'B1', 'B2'],
 bands: [
 { band: 'A1', levels: [1, 2, 3, 4], now: 4 },
 { band: 'A2', levels: [5, 6, 7, 8] },
 { band: 'B1', levels: [9, 10, 11, 12], sixMonth: true },
 { band: 'B2', levels: [13, 14, 15, 16], goal: true }
 ],
 levelNow: 4,
 session: {
 n: 3,
 title: { en: 'Compliments, and saying no nicely', ar: 'المجاملة، والرفض بلطف' },
 unit: { en: 'Making friends — it\'s cold tonight, and hobbies', ar: 'الوحدة 1: تكوين صداقات — الدرس C: الليلة برد، والدرس D: الهوايات' }
 },
 sessions: [
 { n: 1, title: { en: 'Making friends: getting to know you', ar: 'نتعرف على بعض' }, src: 'session' },
 { n: 2, title: { en: 'Starting a conversation', ar: 'إزاي تبدأ كلام' }, src: 'session' },
 { n: 3, title: { en: 'Compliments, and saying no nicely', ar: 'المجاملة، والرفض بلطف' }, src: 'session' }
 ]
};

window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.STAGE_KIND = { lecture: 'read', grammar: 'bank', vocab: 'bank', listen: 'listen', reading: 'passage', writing: 'write', speaking: 'speak', shadowing: 'shadow', retrieval: 'bank', prep: 'prep' };

/* ---------- 1. THE LECTURE ---------- */
window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
 title: { en: 'Warm-up: homework, then the presentation', ar: 'التحضير: الواجب، وبعدها الجلسة' },
 lead: { en: 'This session opens with the homework from Session 2 and then a presentation. Give your presentation about what you found out: who you talked to, the questions you asked, and the one thing you have in common.', ar: 'الجلسة بيبدأ بواجب الجلسة 2 وبعدها عرض. اعمل عرضك عن اللي عرفته: اتكلمت مع مين، وسألت إيه، والحاجة الواحدة اللي بينكم من شبه.' },
 ask: ['Who did you talk to, and where were you?', 'What did you say first?', 'Which questions did you ask?', 'What did you find out about them?', 'What do you have in common?'],
 tell: ['Give your presentation in one minute, without reading every word.', 'Then say which opener worked best, and why.'] },

 { id: 'pics1', type: 'pics', src: 'session-t',
 title: { en: 'Starting a conversation: six starters', ar: 'بداية الكلام: ست بدايات' },
 lead: { en: 'The page for. Six conversation starters in a box, two short conversations under it, and one answer is given so you can see the pattern. Choose the starter that fits each conversation.', ar: 'جزء الدرس ست بدايات كلام في صندوق، وتحتهم محادثتين قصيرتين، وإجابة واحدة معمولة عشان تشوف الطريقة. اختار البداية اللي تناسب كل محادثة.' },
 figs: [
 { img: 'img-l4s3-starters.png',
 cap: { en: 'the starters are Is this your first English class here? / Hi. Are you new here? Do you live around here? / Is it me, or is it kind of noisy in here? / You look really nice today. That\'s a beautiful jacket. / Boy, the food is great. And this cake is really wonderful. / Oh, it\'s cold. Can I close the window? Conversation 1: A Oh, it\'s cold. Can I close the window? B Sorry, I just opened it. I\'m a little warm, actually. Conversation 2: A You look really nice today. That\'s a beautiful jacket. B Thanks. Actually, it\'s from China.', ar: 'البدايات هي Is this your first English class here؟ و Hi. Are you new here? Do you live around here؟ و Is it me, or is it kind of noisy in here؟ و You look really nice today. That\'s a beautiful jacket. و Boy, the food is great. And this cake is really wonderful. و Oh, it\'s cold. Can I close the window؟ المحادثة 1: A Oh, it\'s cold. Can I close the window؟ B Sorry, I just opened it. I\'m a little warm, actually. المحادثة 2: A You look really nice today. That\'s a beautiful jacket. B Thanks. Actually, it\'s from China.' } }
 ],
 },

 { id: 'pics2', type: 'pics', src: 'session-t',
 title: { en: 'Um, actually: match the starter to the answer', ar: 'Um, actually: وصّل البداية بالإجابة' },
 lead: { en: 'The next page, and the heart of this lesson: every answer in the right-hand box uses actually, and actually is doing a different job in each one. It can soften a no, correct what the other person expects, or add a small surprising fact.', ar: 'النص اللي بعدها في الجلسة، وقلب الدرس ده: كل إجابة في الصندوق اليمين فيها actually، و actually شغالة شغلانة مختلفة في كل واحدة. مرة بتلطف رفض، ومرة بتصحح اللي التاني متوقعه، ومرة بتضيف حقيقة صغيرة مفاجئة.' },
 figs: [
 { img: 'img-l4s3-match.png',
 cap: { en: 'Match each conversation with its answer: 1 It\'s really hot in here. b It often gets hot in here. But I feel OK today, actually. 2 Do you know anyone in this class? c No, um actually. I\'m a little shy. 3 Do you live in this neighborhood? e Actually, no, but I work near here. 4 Do you walk to class? a Yes, most days. It\'s actually only five minutes from work. 5 I like your necklace. d Thanks. It\'s actually from Colombia. 6 Do you like coffee? f Yeah, I do. Actually, there\'s a great coffee shop across the street.', ar: 'بإجابات النص: 1 It\'s really hot in here. مع b. 2 Do you know anyone in this class؟ مع c No, um actually. I\'m a little shy. 3 Do you live in this neighborhood؟ مع e Actually, no, but I work near here. 4 Do you walk to class؟ مع a Yes, most days. It\'s actually only five minutes from work. 5 I like your necklace. مع d Thanks. It\'s actually from Colombia. 6 Do you like coffee؟ مع f Yeah, I do. Actually, there\'s a great coffee shop across the street.' } }
 ],
 },

 { id: 'pics3', type: 'pics', src: 'session-t',
 title: { en: 'Eight tips for great social conversations', ar: 'تمانين نصيحة لكلام اجتماعي حلو' },
 lead: { en: 'The reading page. Read the eight tips, then answer the question above them: which of the five statements are good suggestions? Two of them are, three are the opposite of what the tips say.', ar: 'نص القراءة اقرأ التمانين نصيحة، وبعدين جاوب السؤال اللي فوقهم: أنهي خمس جمل نصايح حلوة؟ اتنين منهم صح وتلاتة عكس اللي النصايح بتقوله.' },
 figs: [
 { img: 'img-l4s3-tips.png',
 cap: { en: '1 Have some topics ready to start a conversation. 2 Make the conversation interesting. 3 Be a good listener: eye contact, and say Yes, Hmm, Uh-huh, Right, I know. 4 Don\'t be boring: don\'t just say yes or no. 5 Don\'t talk all the time: ask How about you? 6 Ask information questions: What do you do in your free time? 7 Be positive: negative comments can sound rude, and if you don\'t want to answer, say Oh, I\'m not sure I can answer that, or I\'d rather not say. 8 Smile. The good suggestions are Ask questions that start with what, where, how, or when, and Have some good topics to discuss.', ar: '1 جهّز مواضيع تبدأ بيها الكلام. 2 خلي الكلام ممتع. 3 اسمع كويس: تواصل بالعين وقول Yes و Hmm و Uh-huh و Right و I know. 4 ما تبقاش ممل: ما تجاوبش أيوه أو لأ بس. 5 ما تتكلمش طول الوقت: اسأل How about you؟ 6 اسأل أسئلة معلومات: What do you do in your free time؟ 7 خليك إيجابي: التعليقات السلبية بتبقى قليلة الأدب، ولو ما عايزش تجاوب قول Oh, I\'m not sure I can answer that أو I\'d rather not say. 8 ابتسم. والنصايح الصح هي Ask questions that start with what, where, how, or when و Have some good topics to discuss.' } }
 ],
 },

 { id: 'clip1', type: 'clip', src: 'audio',
 title: { en: 'The recording: Brad answers five questions', ar: 'التسجيل: براد بيجاوب خمس أسئلة' },
 lead: { en: 'The recording. A student reporter asks Brad five questions and you hear Brad answer them. The order he answers in is: 1 What are your hobbies? 2 What else do you enjoy doing in your free time? 3 Can you play a musical instrument? 4 Are you good at sports? 5 Are you interested in learning new things? Listen once without reading, then again with the lines.', ar: 'التسجيل نفسه. مراسل طالب بيسأل براد خمس أسئلة وإنت بتسمع براد بيجاوب. ترتيب إجاباته: 1 What are your hobbies؟ 2 What else do you enjoy doing in your free time؟ 3 Can you play a musical instrument؟ 4 Are you good at sports؟ 5 Are you interested in learning new things؟ اسمع مرة من غير ما تقرا، ومرة تانية مع السطور.' },
 audio: 'l4s3-a1.mp3',
 lines: [
 { en: 'Well, I enjoy writing. I like to do a bit of creative writing every day, in the evenings mostly.', ar: 'بحب الكتابة. بكتب كتابة إبداعية شوية كل يوم، بالليل غالباً.' },
 { en: 'Someday I want to write a novel, but for now it\'s just a hobby.', ar: 'يوماً ما عايز أكتب رواية، بس دلوقتي دي مجرد هواية.' },
 { en: 'Well, I design cards. I\'m good at drawing, and I\'m really into computer graphics, so I sit and learn new programs and I play around with them.', ar: 'أنا بصمم كروت. شاطر في الرسم، وبحب الجرافيك بالكمبيوتر قوي، فبقعد أتعلم برامج جديدة وأجرب فيها.' },
 { en: 'Yeah, I play the saxophone, and I can play the piano a little, but not very well.', ar: 'أيوه بعزف ساكسفون، وبعرف أعزف بيانو شوية، بس مش أوي.' },
 { en: 'I\'d like to play in a jazz band or something. And I like to sing, but I really can\'t sing at all.', ar: 'نفسي أعزف في باند جاز أو حاجة. وبحب أغني، بس ما بعرفش أغني خالص.' },
 { en: 'Not really. I prefer to watch sports on TV. I like to play pool.', ar: 'مش أوي. أفضل أتفرج على الرياضة في التلفزيون. وبحب ألعب بلياردو.' },
 { en: 'I guess I jog occasionally, but I hate going to the gym and working out.', ar: 'بجري أحياناً، بس بكره الجيم والتمرين.' },
 { en: 'Yeah, I love to do new stuff all the time, learn new skills, you know?', ar: 'أيوه، بحب أعمل حاجات جديدة طول الوقت، وأتعلم مهارات جديدة.' },
 { en: 'I\'m really excited about writing for The College News.', ar: 'أنا متحمس جداً إني أكتب في جريدة الكلية.' }
 ] },

 { id: 'clip2', type: 'clip', src: 'audio',
 title: { en: 'The recording: Sara and Greg', ar: 'التسجيل: سارة وجريج' },
 lead: { en: 'The recording. Listen for how Sara says no three times without being rude.', ar: 'التسجيل نفسه، وأحسن مثال في الدرس: شخصين بيعرفوا بعض بيعملوا إيه في وقت فراغهم، والاتنين بيقولوا لأ قبل ما يقولوا اللي بيحبوه. اسمع سارة بتقول لأ تلات مرات من غير ما تبقى قليلة الأدب.' },
 audio: 'l4s3-a2.mp3',
 lines: [
 { en: 'Hmm, that smells really good. What is it?', ar: 'ريحته حلوة قوي. ده إيه؟' },
 { en: 'Homemade lasagna.', ar: 'لازانيا بيتي.' },
 { en: 'Nice. Do you do a lot of cooking?', ar: 'حلو. بتطبخ كتير؟' },
 { en: 'Not really. But I like to make pasta dishes. How about you? Do you enjoy cooking?', ar: 'مش أوي. بس بحب أعمل أطباق مكرونة. وإنتي؟ بتحبي الطبخ؟' },
 { en: 'Um, no, not really. I mean, I cook every day, but I\'m not really into it.', ar: 'لأ، مش أوي. يعني بطبخ كل يوم، بس مش متحمسة ليه.' },
 { en: 'So what do you do in your free time? Do you have any hobbies, or.?', ar: 'طب بتعملي إيه في وقت فراغك؟ عندك هوايات ولا.؟' },
 { en: 'Well no, I don\'t really have much time. But I do a little photography. I have a blog and post my photos on it.', ar: 'لأ، معنديش وقت كتير بصراحة. بس بعمل تصوير شوية. عندي بلوج وبنزل صوري عليه.' },
 { en: 'Yeah? I\'d really like to take a look sometime.', ar: 'بجد؟ نفسي أشوفه.' },
 { en: 'Sure. I can email you the link. Or stop by my desk later, and I can show you some photos.', ar: 'أكيد. أقدر أبعتهولك على الإيميل. أو عدّي على مكتبي بعدين وأوريك صور.' }
 ] },

 { id: 'clip3', type: 'clip', src: 'audio',
 title: { en: 'The recording: four people, four hobbies', ar: 'التسجيل: أربعة أشخاص وأربع هوايات' },
 lead: { en: 'The recording. Bill, Sue, Jeff and Laurie talk about their hobbies, and the pictures on the page are in a different order. The order they speak in is: 1 Bill, fixing up motorcycles. 2 Sue, hiking. 3 Jeff, collecting baseball memorabilia. 4 Laurie, editing videos. Every one of them says no before they say what they do like: that is the same soft no from the last session.', ar: 'التسجيل نفسه. بيل وسو وجيف ولوري بيتكلموا عن هواياتهم، والصور في النص بترتيب مختلف. ترتيب كلامهم: 1 بيل، تصليح الموتوسيكلات. 2 سو، المشي في الجبال. 3 جيف، تجميع تذكارات البيسبول. 4 لوري، مونتاج الفيديوهات. وكلهم بيقولوا لأ قبل ما يقولوا اللي بيحبوه: وده نفس الرفض اللطيف بتاع الجلسة اللي فاتت.' },
 audio: 'l4s3-a3.mp3',
 lines: [
 { en: 'Well, not really. I mean, I know a bit about them, but I actually prefer motorcycles.', ar: 'مش أوي. يعني أعرف عنهم شوية، بس أنا في الحقيقة بحب الموتوسيكلات أكتر.' },
 { en: 'I like to fix up old motorcycles. I spend a lot of time on it, like every weekend.', ar: 'بحب أصلح موتوسيكلات قديمة. بصرف وقت كتير عليها، تقريباً كل ويك إند.' },
 { en: 'Well, I\'m really busy with work and the family, but I really like hiking.', ar: 'أنا مشغولة قوي بالشغل والعيلة، بس بحب المشي في الجبال قوي.' },
 { en: 'I\'d like to go every weekend, but I only go a few times a year.', ar: 'نفسي أروح كل ويك إند، بس بروح كام مرة في السنة بس.' },
 { en: 'Well, I like watching baseball and going to games, but I really love collecting baseball memorabilia.', ar: 'بحب أتفرج على البيسبول وأروح الماتشات، بس بحب تجميع تذكارات البيسبول قوي.' },
 { en: 'Stuff like baseball cards, pictures of players, signed balls, lots of hats.', ar: 'حاجات زي كروت البيسبول، وصور اللاعبين، وكور موقعة، وطواقي كتير.' },
 { en: 'Well, I like editing videos on the computer. That\'s kind of a hobby, I guess.', ar: 'بحب أعمل مونتاج فيديو على الكمبيوتر. ده نوع من الهواية أظن.' },
 { en: 'I use the computer to edit the videos, add music, special effects. I try to make them into fun movies.', ar: 'بستخدم الكمبيوتر أعدل الفيديوهات، وأحط موسيقى ومؤثرات. بحاول أخليها أفلام ممتعة.' }
 ] },

 { id: 'grammar', type: 'grammar', src: 'session-t',
 title: { en: 'Grammar: compliments, actually, and saying no nicely', ar: 'القواعد: المجاملة، و actually، والرفض بلطف' },
 lead: { en: 'Three things carry this lesson. First, a compliment is a starter like any other: You look really nice today. That\'s a beautiful jacket. Second, actually sits in almost every answer, and its place changes the job: at the front it corrects, at the end it softens. Third, saying no nicely is a skill with a shape: a small no, a reason, and then something you do like.', ar: 'تلات حاجات ماشية الدرس ده. الأول: المجاملة بداية زي أي بداية: You look really nice today. That\'s a beautiful jacket. التاني: actually في كل إجابة تقريباً، ومكانها بيغير شغلها: في الأول بتصحح، وفي الآخر بتلطف. التالت: الرفض بلطف مهارة ليها شكل: لا صغيرة، وبعدها سبب، وبعدها حاجة إنت بتحبها.' },
 rows: [
 { q: 'You look really nice today. That\'s a beautiful jacket.',
 a: { en: 'A compliment is a starter. The answer thanks first, then adds a fact: Thanks. Actually, it\'s from China.', ar: 'المجاملة بداية. والإجابة بتشكر الأول وبعدها بتزود حقيقة: Thanks. Actually, it\'s from China.' } },
 { q: 'Actually, no, but I work near here.',
 a: { en: 'actually at the front corrects what the other person expected.', ar: 'actually في الأول بتصحح اللي التاني متوقعه.' } },
 { q: 'It often gets hot in here. But I feel OK today, actually.',
 a: { en: 'actually at the end softens the disagreement.', ar: 'actually في الآخر بتلطف الاختلاف.' } },
 { q: 'Um, no, not really. I mean, I cook every day, but I\'m not really into it.',
 a: { en: 'A soft no has three steps: not really, a small reason, then the truth.', ar: 'الرفض اللطيف تلات خطوات: not really، وبعدها سبب صغير، وبعدها الحقيقة.' } },
 { q: 'Oh, I\'m not sure I can answer that. / I\'d rather not say.',
 a: { en: 'Two sentences that refuse a question without sounding rude.', ar: 'جملتين بيرفضوا سؤال من غير ما يبقوا قليلين الأدب.' } },
 { q: 'Do you enjoy cooking? / Are you good at sports? / Can you play a musical instrument?',
 a: { en: 'Hobby questions come in three shapes: do you + verb, are you + adjective, can you + verb.', ar: 'أسئلة الهوايات بتيجي بتلات أشكال: do you + فعل، و are you + صفة، و can you + فعل.' } },
 { q: 'I\'m not really into it.',
 a: { en: 'be into something = like it a lot. The negative is a polite way to say no.', ar: 'be into something يعني بتحبه قوي. والنفي طريقة مؤدبة للرفض.' } }
 ],
 rules: [
 { en: 'Thank first, then add something: Thanks. Actually, it\'s from Colombia.', ar: 'اشكر الأول وبعدها زود حاجة: Thanks. Actually, it\'s from Colombia.' },
 { en: 'A soft no is three steps: not really, a reason, then what you do like.', ar: 'الرفض اللطيف تلات خطوات: not really، وسبب، وبعدها اللي بتحبه.' },
 { en: 'actually corrects at the front, softens at the end.', ar: 'actually بتصحح في الأول وبتلطف في الآخر.' },
 { en: 'Hobby questions: Do you cook? Are you good at sports? Can you play the piano?', ar: 'أسئلة الهوايات: Do you cook؟ Are you good at sports؟ Can you play the piano؟' },
 { en: 'If you do not want to answer, say so politely: I\'d rather not say.', ar: 'لو ما عايزش تجاوب، قولها بأدب: I\'d rather not say.' }
 ], },

 { id: 'talk', type: 'class', src: 'session',
 title: { en: 'Discuss: answer with more than yes or no', ar: 'ناقش: جاوب أكتر من أيوه أو لأ' },
 lead: { en: 'This session ends its discussion with seven questions and one instruction: say more than yes or no. Do that, and use the soft no from this lesson when the true answer is no.', ar: 'الجلسة بيخلص النقاش بسبع أسئلة وتعليمة واحدة: قول أكتر من أيوه أو لأ. اعمل كده، واستخدم الرفض اللطيف من الدرس ده لما الإجابة الحقيقية تكون لأ.' },
 ask: ['Are you into photography?', 'Do you read a lot?', 'Are you good at fixing things?', 'Are you interested in sports?', 'Do you do any martial arts?', 'Do you like to play board games?', 'Can you swim? I mean, are you a good swimmer?'],
 tell: ['Answer two of them with a soft no and a reason.', 'Then ask the class one question of your own that starts with what, where, how or when.'] },

 {"id": "rp1", "type": "roleplay", "title": {"en": "Pair work: are you into it?", "ar": "شغل زوجين: مهتم بإيه؟"}, "lead": {"en": "This session's pair work. Seven questions, and this session asks you to say more than yes or no. Ask all seven, answer all seven, then swap.", "ar": "شغل الزوجين في الجلسة، بيتعمل هنا. سبع أسئلة، والجلسة بيطلب منك تقول أكتر من أيوه أو لأ. اسأل السبعة، وجاوب السبعة، وبعدين اتبادلوا."}, "rules": {"en": "English only. Every answer is a full sentence, and add one more thing about yourself. Tick each question when it has been asked and answered.", "ar": "إنجليزي بس. كل إجابة جملة كاملة، وزوّد حاجة عن نفسك. علّم على كل سؤال بعد ما يتسأل ويتجاوب."}, "done": {"en": "Both roles done", "ar": "الدورين خلصوا"}, "hint": {"en": "Tick each question as you do it", "ar": "علّم على كل سؤال بعد ما تعمله"}, "roles": [{"role": "A: you ask first", "brief": "Ask all seven, and react to each answer.", "tasks": ["Are you into photography?", "Do you read a lot?", "Are you good at fixing things?", "Are you interested in sports?", "Do you do any martial arts?", "Do you like to play board games?", "Can you swim? I mean, are you a good swimmer?"], "phrases": ["Are you into.?", "Do you.?", "Can you.?", "Really? Me too."]}, {"role": "B: you answer first", "brief": "Answer with a full sentence, then ask the same question back.", "tasks": ["Answer: Are you into photography?", "Answer: Do you read a lot?", "Answer: Are you good at fixing things?", "Answer: Are you interested in sports?", "Answer: Do you do any martial arts?", "Answer: Do you like to play board games?", "Answer: Can you swim? Are you a good swimmer?"], "phrases": ["I'm into.", "I do, actually.", "Not really.", "What about you?"]}]},
 { id: 'home', type: 'home', src: 'session',
 title: { en: 'Tasks at home', ar: 'مهام المنزل' },
 days: [
 { d: { en: 'Day 1', ar: 'اليوم الأول' }, t: [
 { en: 'Words: every word in the words part, each one in a sentence about your free time.', ar: 'كلمات: كل كلمة في جزء الكلمات، وكل واحدة في جملة عن وقت فراغك.' },
 { en: 'Write the eight tips in your own words, one line each.', ar: 'اكتب التمانين نصيحة بكلامك، سطر لكل واحدة.' }
 ] },
 { d: { en: 'Day 2', ar: 'اليوم الثاني' }, t: [
 { en: 'Reading: the passage in the reading part again, and its questions.', ar: 'قراءة: القطعة في جزء القراءة تاني، وأسئلتها.' },
 { en: 'Write a paragraph about your interests, and be ready to give a presentation about them.', ar: 'اكتب فقرة عن اهتماماتك، وكن مستعد تعمل عرض عنها.' },
 { en: 'Shadowing: the daily schedule page on esl-lab.', ar: 'التقليد الصوتي: جدولك اليومي.' }
 ] }
 ] }
];

/* ---------- 2. PRACTICE BANK ---------- */
const mc = (id, ctx, q, o, a, why, ar) => ({ id, kind: 'mc', ctx, q, o, a, why, ar });
window.PRACTICE = {
 pass: 0.7, draw: 15,
 gIntro: { en: 'Grammar questions', ar: 'أسئلة القواعد' },
 gBody: { en: 'Grammar only: the hobby questions with do, be and can, the short answers, actually in its two places, and the three steps of a soft no.', ar: 'قواعد بس: أسئلة الهوايات بـ do و be و can، والإجابات القصيرة، و actually في مكانيها، وتلات خطوات الرفض اللطيف.' },
 vIntro: { en: 'Vocabulary questions', ar: 'أسئلة المفردات' },
 vBody: { en: 'Words only: hobbies and free-time words from the recordings, and the words that soften a no.', ar: 'كلمات بس: الهوايات وكلمات وقت الفراغ من التسجيلات، والكلمات اللي بتلطف الرفض.' },
 grammarIds: ['g1','g2','g3','g4','g5','g6','g7','g8','g9','g10','g11','g12'],
 vocabIds: ['v1','v2','v3','v4','v5','v6','v7','v8','v9','v10','v11','v12'],
 bank: [
 {
  "id": "g1",
  "kind": "mc",
  "ctx": "hobby questions",
  "q": "___ you into photography?",
  "o": [
   "Are",
   "Do",
   "Does",
   "Can"
  ],
  "a": 0,
  "why": "Into is a preposition, so a question about an interest uses be: are you into photography.",
  "ar": "into حرف جر، فالسؤال عن الاهتمام بياخد be: are you into photography.",
  "w": [
   "",
   "Do needs a main verb after it, and into is not a verb.",
   "Does goes with he, she and it, not with you.",
   "Can asks about ability, not about what someone is interested in."
  ]
 },
 {
  "id": "g2",
  "kind": "mc",
  "ctx": "hobby questions",
  "q": "___ you take any martial arts classes?",
  "o": [
   "Do",
   "Are",
   "Does",
   "Is"
  ],
  "a": 0,
  "why": "Take is a main verb, so the question about it uses do: do you take any classes.",
  "ar": "take فعل أساسي، فالسؤال عنه بياخد do: do you take any classes.",
  "w": [
   "",
   "Are needs a noun or an adjective, and take is a verb.",
   "Does goes with he, she and it, not with you.",
   "Is cannot stand before the verb do."
  ]
 },
 {
  "id": "g3",
  "kind": "mc",
  "ctx": "hobby questions",
  "q": "\"___ you swim?\" \"No, I can't at all.\"",
  "o": [
   "Can",
   "Are",
   "Do",
   "Is"
  ],
  "a": 0,
  "why": "The answer uses can't, so the question asks about ability with can.",
  "ar": "الإجابة فيها can't، فالسؤال عن القدرة بياخد can.",
  "w": [
   "",
   "Are would be answered with I'm not.",
   "Do would be answered with I don't.",
   "Is goes with he, she and it, not with you."
  ]
 },
 {
  "id": "g4",
  "kind": "mc",
  "ctx": "hobby questions",
  "q": "___ you good at fixing things?",
  "o": [
   "Are",
   "Do",
   "Can",
   "Does"
  ],
  "a": 0,
  "why": "Good at is an adjective phrase, so the question uses be: are you good at.",
  "ar": "good at عبارة وصفية، فالسؤال بياخد be: are you good at.",
  "w": [
   "",
   "Do needs a main verb, and good at is not a verb.",
   "Can would ask about ability, and the sentence already says good at.",
   "Does goes with he, she and it, not with you."
  ]
 },
 {
  "id": "g5",
  "kind": "mc",
  "ctx": "short answers",
  "q": "\"Do you enjoy cooking?\" \"No, I ___.\"",
  "o": [
   "don't",
   "am not",
   "can't",
   "not"
  ],
  "a": 0,
  "why": "The question used do, so the short answer repeats do: no, I don't.",
  "ar": "السؤال كان بـ do، فالإجابة القصيرة بتعيد do: no, I don't.",
  "w": [
   "",
   "Am not answers a question with be.",
   "Can't answers a question with can.",
   "Not cannot stand alone; the verb has to come with it."
  ]
 },
 {
  "id": "g6",
  "kind": "mc",
  "ctx": "short answers",
  "q": "\"Are you interested in sports?\" \"Yes, I ___.\"",
  "o": [
   "am",
   "do",
   "can",
   "is"
  ],
  "a": 0,
  "why": "The question used are, so the answer about I takes am.",
  "ar": "السؤال كان بـ are، فالإجابة عن I بتاخد am.",
  "w": [
   "",
   "Do answers a question with a main verb.",
   "Can answers a question with can.",
   "Is goes with he, she and it, not with I."
  ]
 },
 {
  "id": "g7",
  "kind": "mc",
  "ctx": "short answers",
  "q": "\"Can you swim?\" \"Yes, I ___.\"",
  "o": [
   "can",
   "do",
   "am",
   "could"
  ],
  "a": 0,
  "why": "The question used can, so the short answer repeats can.",
  "ar": "السؤال كان بـ can، فالإجابة القصيرة بتعيد can.",
  "w": [
   "",
   "Do answers a question with a main verb.",
   "Am answers a question with be.",
   "Could is the past, and the question is about now."
  ]
 },
 {
  "id": "g8",
  "kind": "mc",
  "ctx": "actually",
  "q": "\"You're a doctor, right?\" \"___, I'm a nurse.\"",
  "o": [
   "Actually",
   "By the way",
   "Really",
   "Kind of"
  ],
  "a": 0,
  "why": "At the front, actually corrects what the other person expects.",
  "ar": "في الأول، actually بتصحح اللي الشخص التاني متوقعه.",
  "w": [
   "",
   "By the way adds new information; it does not correct.",
   "Really shows surprise, not a correction.",
   "Kind of makes something less exact; it does not correct a fact."
  ]
 },
 {
  "id": "g9",
  "kind": "mc",
  "ctx": "actually",
  "q": "\"You must be exhausted after the flight.\" \"I'm fine, ___.\"",
  "o": [
   "actually",
   "too",
   "either",
   "by the way"
  ],
  "a": 0,
  "why": "At the end, actually softens what you say, so the answer sounds gentler.",
  "ar": "في الآخر، actually بتلطّف الكلام، فالإجابة تبان أهدى.",
  "w": [
   "",
   "Too agrees with a positive sentence; it does not soften.",
   "Either agrees with a negative sentence.",
   "By the way adds a new topic; it does not soften the answer."
  ]
 },
 {
  "id": "g10",
  "kind": "mc",
  "ctx": "soft no",
  "q": "Which is the soft no in three steps?",
  "o": [
   "Um, no, not really. I cook every day, but I'm not really into it.",
   "No.",
   "I don't like cooking.",
   "Cooking is boring."
  ],
  "a": 0,
  "why": "A soft no starts with a hesitation, gives a reason, and only then says the truth.",
  "ar": "الرفض اللطيف بيبدأ بتردد، وبعدين سبب، وبعد كده الحقيقة.",
  "w": [
   "",
   "No on its own is the hard no this lesson replaces.",
   "This says the truth with no reason and no softening.",
   "This judges the other person's interest instead of answering gently."
  ]
 },
 {
  "id": "g11",
  "kind": "mc",
  "ctx": "soft no",
  "q": "You do not want to answer a personal question. What do you say?",
  "o": [
   "I'd rather not say.",
   "Why do you ask?",
   "That is a bad question.",
   "Nothing, and you walk away."
  ],
  "a": 0,
  "why": "I'd rather not say refuses the question politely, and the lesson gives it for exactly this.",
  "ar": "I'd rather not say بترفض السؤال بأدب، والدرس بيديها للحالة دي بالظبط.",
  "w": [
   "",
   "Why do you ask turns the question back on the person and can sound rude.",
   "Calling the question bad is rude.",
   "Walking away says nothing at all, and the lesson asks for words."
  ]
 },
 {
  "id": "g12",
  "kind": "mc",
  "ctx": "compliments",
  "q": "\"You look really nice today.\" Which answer fits?",
  "o": [
   "Thanks. Actually, it's from China.",
   "No, it isn't.",
   "Yes, I do.",
   "You look nice too, actually not."
  ],
  "a": 0,
  "why": "Thank first, then add a small fact with actually.",
  "ar": "اشكر الأول، وبعدين ضيف معلومة صغيرة بـ actually.",
  "w": [
   "",
   "No, it isn't refuses the compliment, which the lesson says not to do.",
   "Yes, I do answers a question, and this was a compliment.",
   "Actually not is not English in this position."
  ]
 },
 {
  "id": "v1",
  "kind": "mc",
  "ctx": "Hobbies",
  "q": "She takes photos every weekend and puts them on a blog. She does a little ___.",
  "o": [
   "photography",
   "cooking",
   "hiking",
   "editing"
  ],
  "a": 0,
  "why": "Taking photos is photography.",
  "ar": "التصوير اسمه photography.",
  "w": [
   "",
   "Cooking is making food.",
   "Hiking is walking a long way in the mountains.",
   "Editing is cutting and arranging video or text."
  ]
 },
 {
  "id": "v2",
  "kind": "mc",
  "ctx": "Hobbies",
  "q": "For dinner he made spaghetti and lasagna. He likes to make ___ dishes.",
  "o": [
   "pasta",
   "board",
   "baseball",
   "editing"
  ],
  "a": 0,
  "why": "Spaghetti and lasagna are pasta dishes.",
  "ar": "السباجيتي واللازانيا أطباق pasta.",
  "w": [
   "",
   "A board is a flat piece of wood.",
   "Baseball is a sport.",
   "Editing is work on video or text, not food."
  ]
 },
 {
  "id": "v3",
  "kind": "mc",
  "ctx": "Hobbies",
  "q": "They walked in the mountains all day on Saturday. They went ___.",
  "o": [
   "hiking",
   "editing",
   "fixing",
   "collecting"
  ],
  "a": 0,
  "why": "A long walk in the mountains is hiking.",
  "ar": "المشي الطويل في الجبال هو hiking.",
  "w": [
   "",
   "Editing is work on a computer, not a walk.",
   "Fixing is repairing something.",
   "Collecting is keeping a set of things."
  ]
 },
 {
  "id": "v4",
  "kind": "mc",
  "ctx": "Hobbies",
  "q": "He cuts and arranges video clips on his computer. He is ___ videos.",
  "o": [
   "editing",
   "hiking",
   "collecting",
   "fixing up"
  ],
  "a": 0,
  "why": "Cutting and arranging video is editing.",
  "ar": "تقطيع وترتيب الفيديو هو editing.",
  "w": [
   "",
   "Hiking is walking in the mountains.",
   "Collecting is keeping things, not changing them.",
   "Fixing up is repairing something old."
  ]
 },
 {
  "id": "v5",
  "kind": "mc",
  "ctx": "Hobbies",
  "q": "She repairs old motorbikes in her garage. She is ___ motorcycles.",
  "o": [
   "fixing up",
   "editing",
   "collecting",
   "taking up"
  ],
  "a": 0,
  "why": "Repairing something old is fixing it up.",
  "ar": "إصلاح حاجة قديمة هو fixing up.",
  "w": [
   "",
   "Editing is work on video or text.",
   "Collecting is keeping things; it does not repair them.",
   "Taking up means starting a new hobby, not repairing."
  ]
 },
 {
  "id": "v6",
  "kind": "mc",
  "ctx": "Hobbies",
  "q": "He keeps old baseball cards and a shirt from his team. He is ___ baseball memorabilia.",
  "o": [
   "collecting",
   "editing",
   "hiking",
   "fixing up"
  ],
  "a": 0,
  "why": "Keeping a set of things like cards and shirts is collecting.",
  "ar": "إنك تحتفظ بمجموعة زي الكروت والتيشيرتات هو collecting.",
  "w": [
   "",
   "Editing is work on video or text.",
   "Hiking is walking in the mountains.",
   "Fixing up is repairing, not keeping."
  ]
 },
 {
  "id": "v7",
  "kind": "mc",
  "ctx": "Free time",
  "q": "He loves photography and spends every weekend on it. He is really ___ photography.",
  "o": [
   "into",
   "on",
   "at",
   "in"
  ],
  "a": 0,
  "why": "To be into something is to like it a lot.",
  "ar": "be into something معناها إنك بتحبها جداً.",
  "w": [
   "",
   "On follows interested, not the idea of liking something.",
   "At follows good, not liking.",
   "In follows interested, not liking."
  ]
 },
 {
  "id": "v8",
  "kind": "mc",
  "ctx": "Free time",
  "q": "She can fix anything in the house. She is good ___ fixing things.",
  "o": [
   "at",
   "in",
   "on",
   "into"
  ],
  "a": 0,
  "why": "Good at comes before a skill or an activity.",
  "ar": "good at بتيجي قبل المهارة أو النشاط.",
  "w": [
   "",
   "In is not used after good for a skill.",
   "On is not used after good for a skill.",
   "Into is about interest, not skill."
  ]
 },
 {
  "id": "v9",
  "kind": "mc",
  "ctx": "Free time",
  "q": "He wants to learn more about photography. He is interested ___ learning new things.",
  "o": [
   "in",
   "at",
   "on",
   "into"
  ],
  "a": 0,
  "why": "Interested in is the fixed phrase.",
  "ar": "interested in هي العبارة الثابتة.",
  "w": [
   "",
   "At follows good, not interested.",
   "On is not used after interested.",
   "Into follows be, as in be into something."
  ]
 },
 {
  "id": "v10",
  "kind": "mc",
  "ctx": "Soft no",
  "q": "\"___, no, not really.\" Which word makes the no gentler and comes first?",
  "o": [
   "Um",
   "Yes",
   "So",
   "Too"
  ],
  "a": 0,
  "why": "Um is the hesitation that softens the no before it comes.",
  "ar": "Um هي التردد اللي بيلطّف الرفض قبل ما ترفض.",
  "w": [
   "",
   "Yes agrees; it cannot start a no.",
   "So starts a result, not a hesitation.",
   "Too agrees with a positive sentence."
  ]
 },
 {
  "id": "v11",
  "kind": "mc",
  "ctx": "Soft no",
  "q": "I cook every day, but I am not really ___ it.",
  "o": [
   "into",
   "on",
   "at",
   "about"
  ],
  "a": 0,
  "why": "Not really into it means you do not like it much.",
  "ar": "not really into it معناها إنك مش بتحبها أوي.",
  "w": [
   "",
   "On does not follow this phrase.",
   "At follows good, not this phrase.",
   "About is not used with this phrase."
  ]
 },
 {
  "id": "v12",
  "kind": "mc",
  "ctx": "Conversation",
  "q": "A ___ is a nice thing you say about someone, like \"You look really nice today.\"",
  "o": [
   "compliment",
   "question",
   "reason",
   "hobby"
  ],
  "a": 0,
  "why": "A nice thing you say about someone is a compliment.",
  "ar": "الكلام الحلو اللي بتقوله لحد هو compliment.",
  "w": [
   "",
   "A question asks for information.",
   "A reason explains why something happened.",
   "A hobby is something you do in your free time."
  ]
 }
]
};

/* ---------- 3. LISTENING: a new conversation, same target language ---------- */
window.LISTEN = {
 "title": {
  "en": "Listening: two neighbours in the gym",
  "ar": "الاستماع: جيران في الجيم"
 },
 "lead": {
  "en": "A new conversation: two neighbours meet in the small gym in their building and find out what each of them does in their free time.",
  "ar": "محادثة جديدة مكتوبة للجلسة دي: جيران اتقابلوا في الجيم الصغير في عمارتهم وعرفوا كل واحد بيعمل إيه في وقت فراغه. وهي مش التسجيل؛ التسجيلات في المحاضرة."
 },
 "src": {
  "en": "Written for this session, using the hobby questions with do, be and can, the soft no in three steps, and actually from the lecture.",
  "ar": "مكتوبة للجلسة دي، وبتستخدم أسئلة الهوايات بـ do و be و can، والرفض اللطيف بتلات خطوات، و actually من المحاضرة."
 },
 "people": {
  "Hana": {
   "en": "Hana",
   "ar": "هنا"
  },
  "Tarek": {
   "en": "Tarek",
   "ar": "طارق"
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
    "en": "Hana and Tarek live in the same building and meet on the treadmill. Listen for three things: what each of them is good at, the hobby they both say no to, and what they decide to do together.",
    "ar": "هنا وطارق ساكنين في نفس العمارة واتقابلوا على المشاية. اسمع تلات حاجات: كل واحد شاطر في إيه، والهواية اللي الاتنين قالوا عليها لأ، واللي قرروا يعملوه مع بعض."
   },
   "phrase": "Morning. Are you into running, or is the treadmill just a good place to think?",
   "line": "l01",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"Are you into\" runs together as /əjə wɪntə/, and the choice question rises on the first part and falls at the end.",
    "ar": "«Are you into» بتتقال /əjə wɪntə/، وسؤال الاختيار بيطلع في أوله وينزل في آخره."
   }
  },
  {
   "id": "p2",
   "head": {
    "en": "How the words join",
    "ar": "الكلمات بتتصل إزاي"
   },
   "body": {
    "en": "Three joins. First, \"Are you into\" runs together as /əjə wɪntə/, so \"Are you into running?\" sounds like one long word. Second, the soft no is three quick pieces with a pause after the first: \"Um, no, not really.\" Third, actually is quiet and fast wherever it sits: \"I'm not really into it, actually.\"",
    "ar": "تلات وصلات. الأول: Are you into بتتصل /əjə wɪntə/، فـ Are you into running؟ بتطلع كلمة طويلة واحدة. التاني: الرفض اللطيف تلات قطع سريعة ووقفة بعد الأولى: Um, no, not really. التالت: actually هادية وسريعة في أي مكان: I'm not really into it, actually."
   },
   "phrase": "I do. Third floor. Are you good at anything else, or only bikes?",
   "line": "l04",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "natural": {
    "label": {
     "en": "The whole conversation",
     "ar": "المحادثة كلها"
    }
   },
   "where": {
    "en": "\"good at\" runs together as /ɡʊdət/, and \"Are you\" as /əjə/.",
    "ar": "«good at» بتتقال /ɡʊdət/، و«Are you» /əjə/."
   }
  },
  {
   "id": "p3",
   "head": {
    "en": "The answers",
    "ar": "الإجابات"
   },
   "body": {
    "en": "Listen for the moment one of them says no without stopping the conversation: that is the whole lesson in one turn. Then answer the questions.",
    "ar": "اسمع اللحظة اللي واحد فيهم بيقول لأ من غير ما يوقف الكلام: دي الدرس كله في دور واحد. وبعدها جاوب الأسئلة."
   },
   "phrase": "Both, actually. I run three times a week, but I am not really into races.",
   "line": "l02",
   "careful": {
    "label": {
     "en": "One line at a time",
     "ar": "سطر سطر"
    }
   },
   "where": {
    "en": "\"not really\" is said quickly, and the stress falls on \"races\".",
    "ar": "«not really» بتتقال بسرعة، والنبرة على races."
   }
  }
 ],
 "dlg": {
  "tts": true,
  "audio": "l4s3-listen.mp3",
  "note": {
   "en": "Hana and Tarek meet in the gym in their building. Ten lines.",
   "ar": "هنا وطارق اتقابلوا في جيم العمارة. عشر سطور."
  },
  "lines": [
   {
    "id": "l01",
    "start": 0,
    "end": 5.36,
    "who": "Tarek",
    "text": "Morning. Are you into running, or is the treadmill just a good place to think?",
    "ar": "صباح الخير. إنت بتحبي الجري ولا المشاية مجرد مكان حلو للتفكير؟",
    "tip": {
     "en": "Are you into runs together.",
     "ar": "Are you into بتتصل."
    }
   },
   {
    "id": "l02",
    "start": 5.81,
    "end": 11.53,
    "who": "Hana",
    "text": "Both, actually. I run three times a week, but I am not really into races.",
    "ar": "الاتنين في الحقيقة. بجري تلات مرات في الأسبوع، بس مش بحب السباقات أوي.",
    "tip": {
     "en": "actually after the short answer.",
     "ar": "actually بعد الإجابة القصيرة."
    }
   },
   {
    "id": "l03",
    "start": 11.98,
    "end": 16.78,
    "who": "Tarek",
    "text": "Me neither. I am more of a bike person. Do you live in this building?",
    "ar": "وأنا كمان لأ. أنا بحب العجلة أكتر. إنتي ساكنة في العمارة دي؟",
    "tip": {
     "en": "Me neither agrees with the negative.",
     "ar": "Me neither موافقة على النفي."
    }
   },
   {
    "id": "l04",
    "start": 17.23,
    "end": 21.79,
    "who": "Hana",
    "text": "I do. Third floor. Are you good at anything else, or only bikes?",
    "ar": "أيوه. الدور التالت. إنت شاطر في حاجة تانية ولا العجل بس؟",
    "tip": {
     "en": "good at + noun.",
     "ar": "good at + اسم."
    }
   },
   {
    "id": "l05",
    "start": 22.24,
    "end": 30.64,
    "who": "Tarek",
    "text": "I am good at fixing things, actually. Bikes, doors, phones. Anything with screws.",
    "ar": "أنا شاطر في التصليح في الحقيقة. عجل، أبواب، موبايلات. أي حاجة فيها مسامير.",
    "tip": {
     "en": "actually at the end softens the boast.",
     "ar": "actually في الآخر بتلطف الكلام."
    }
   },
   {
    "id": "l06",
    "start": 31.09,
    "end": 35.49,
    "who": "Hana",
    "text": "That is useful. Can you play anything? Music, I mean.",
    "ar": "ده مفيد. بتعرف تعزف حاجة؟ موسيقى يعني.",
    "tip": {
     "en": "Can you + verb.",
     "ar": "Can you + فعل."
    }
   },
   {
    "id": "l07",
    "start": 35.94,
    "end": 43.86,
    "who": "Tarek",
    "text": "Um, no, not really. I tried the guitar for a year and gave up.",
    "ar": "لأ، مش أوي. جربت الجيتار سنة وبطلت.",
    "tip": {
     "en": "The soft no: um, no, not really.",
     "ar": "الرفض اللطيف: um, no, not really."
    }
   },
   {
    "id": "l08",
    "start": 44.31,
    "end": 50.47,
    "who": "Hana",
    "text": "I am not into music either. But I am interested in board games. Do you play?",
    "ar": "أنا كمان مش بحب الموسيقى أوي. بس مهتمة بألعاب الطاولة. بتلعب؟",
    "tip": {
     "en": "interested in + noun.",
     "ar": "interested in + اسم."
    }
   },
   {
    "id": "l09",
    "start": 50.92,
    "end": 56.72,
    "who": "Tarek",
    "text": "I do, actually. There is a games cafe on the next street. Do you want to go on Friday?",
    "ar": "بلعب في الحقيقة. فيه كافيه ألعاب في الشارع اللي بعدنا. تحبي نروح الجمعة؟",
    "tip": {
     "en": "Do you want to rises at the end.",
     "ar": "Do you want to بترتفع في الآخر."
    }
   },
   {
    "id": "l10",
    "start": 57.17,
    "end": 61.25,
    "who": "Hana",
    "text": "Sure. And bring your screwdriver, my door handle is loose.",
    "ar": "أكيد. وهات المفك بتاعك، أكرة الباب عندي مهزوزة.",
    "tip": {
     "en": "A joke closes the conversation.",
     "ar": "نكتة بتقفل المحادثة."
    }
   }
  ]
 },
 "qs": [
  {
   "id": "q1",
   "q": "Where are Hana and Tarek?",
   "o": [
    "In the gym in their building",
    "In a cafe",
    "At work"
   ],
   "a": 0,
   "why": {
    "en": "They meet on the treadmill.",
    "ar": "اتقابلوا على المشاية."
   }
  },
  {
   "id": "q2",
   "q": "How often does Hana run?",
   "o": [
    "Three times a week",
    "Every day",
    "Once a month"
   ],
   "a": 0,
   "why": {
    "en": "I run three times a week.",
    "ar": "بجري تلات مرات في الأسبوع."
   }
  },
  {
   "id": "q3",
   "q": "What is Tarek good at?",
   "o": [
    "Fixing things",
    "Running races",
    "Playing the guitar"
   ],
   "a": 0,
   "why": {
    "en": "I am good at fixing things, he says.",
    "ar": "بيقول: أنا شاطر في التصليح."
   }
  },
  {
   "id": "q4",
   "q": "What do they both say no to?",
   "o": [
    "Music",
    "Board games",
    "Running"
   ],
   "a": 0,
   "why": {
    "en": "He is not into music and she is not either.",
    "ar": "هو مش بيحب الموسيقى وهي كمان."
   }
  },
  {
   "id": "q5",
   "q": "What do they decide to do on Friday?",
   "o": [
    "Go to a games cafe",
    "Run together",
    "Fix her door"
   ],
   "a": 0,
   "why": {
    "en": "There is a games cafe on the next street.",
    "ar": "فيه كافيه ألعاب في الشارع اللي بعدهم."
   }
  },
  {
   "id": "q6",
   "q": "What does Hana ask him to bring?",
   "o": [
    "A screwdriver",
    "A guitar",
    "A board game"
   ],
   "a": 0,
   "why": {
    "en": "My door handle is loose, she says.",
    "ar": "بتقول: أكرة الباب عندي مهزوزة."
   }
  }
 ]
};

/* ---------- 4. READING ---------- */
window.READING = {
 pass: 0.6,
 title: { en: 'Sara and Greg at the office fridge', ar: 'سارة وجريج عند تلاجة المكتب' },
 text: [
 'Sara walks into the office kitchen and stops at the fridge. Something smells good, and it is Greg\'s lunch: homemade lasagna. She says so, and that one sentence starts a conversation. Greg asks if she does a lot of cooking. She says no, not really, and then she explains: she cooks every day, but she is not really into it. That is a soft no, and the conversation does not stop.',
 'Greg does not stop either. He says he likes to make pasta dishes, then turns the question around: how about you, do you enjoy cooking? When Sara says no, he asks the next question instead of the same one again: what do you do in your free time, do you have any hobbies? Sara says she does not really have much time, and then gives the one thing she does do: a little photography, with a blog where she posts her photos.',
 'Greg says he would like to take a look, and Sara offers two ways: she can email him the link, or he can stop by her desk later and she can show him some photos. Three times in one short conversation Sara says no, and not once does the conversation end, because every no comes with a reason and then something true.'
 ],
 qs: [
 { id: 'r1', q: 'What is Greg\'s lunch?',
 o: ['Homemade lasagna', 'A pasta salad', 'A sandwich'], a: 0,
 why: { en: 'Homemade lasagna, he says.', ar: 'بيقول: لازانيا بيتي.' } },
 { id: 'r2', q: 'Does Sara enjoy cooking?',
 o: ['No, not really, but she cooks every day', 'Yes, she loves it', 'No, and she never cooks'], a: 0,
 why: { en: 'She cooks every day but is not into it.', ar: 'بتطبخ كل يوم بس مش متحمسة.' } },
 { id: 'r3', q: 'What does Greg like to make?',
 o: ['Pasta dishes', 'Lasagna only', 'Cakes'], a: 0,
 why: { en: 'I like to make pasta dishes.', ar: 'بحب أعمل أطباق مكرونة.' } },
 { id: 'r4', q: 'What is Sara\'s hobby?',
 o: ['A little photography', 'Cooking', 'Hiking'], a: 0,
 why: { en: 'I do a little photography.', ar: 'بعمل تصوير شوية.' } },
 { id: 'r5', q: 'Where does she post her photos?',
 o: ['On her blog', 'On the office wall', 'In a magazine'], a: 0,
 why: { en: 'I have a blog and post my photos on it.', ar: 'عندي بلوج وبنزل صوري عليه.' } },
 { id: 'r6', q: 'How does Greg get to see the photos?',
 o: ['By email, or at her desk later', 'At the weekend', 'He does not ask'], a: 0,
 why: { en: 'She offers the link by email or her desk.', ar: 'بتقول تبعتله اللينك أو يعدي على مكتبها.' } }
 ],
 personal: {
 q: { en: 'Write four sentences about a hobby of yours: what it is, how often you do it, what you are good at, and one hobby you are not into.', ar: 'اكتب أربع جمل عن هواية عندك: هي إيه، وبتعملها قد إيه، وشاطر في إيه، وهواية واحدة مش متحمس لها.' },
 help: [
 { en: 'Start with: I am really into.', ar: 'ابدأ بـ: I am really into …' },
 { en: 'Then: I do it. times a week, and I am good at.', ar: 'وبعدها: I do it … times a week, and I am good at …' },
 { en: 'Then the soft no: I am not really into., actually.', ar: 'وبعدها الرفض اللطيف: I am not really into …, actually.' }
 ]
 }
};

/* ---------- 5. WRITING ---------- */
window.WRITING = {
 sentences: 8, minWords: 60, needPhrases: 3,
 prompt: { en: 'Write a paragraph of eight sentences about your free time: three things you are into, one thing you are good at, one thing you can do, and one soft no about something you are not into.', ar: 'اكتب فقرة من تماني جمل عن وقت فراغك: تلات حاجات بتحبها، وحاجة شاطر فيها، وحاجة بتعرف تعملها، ورفض لطيف لحاجة مش متحمس لها.' },
 help: [
 { en: 'First sentence: what you are into. I am really into.', ar: 'أول جملة: إيه اللي بتحبه. I am really into …' },
 { en: 'Then the questions you could ask another person: Are you into.? Do you.? Can you.?', ar: 'وبعدها الأسئلة اللي تسألها لحد تاني: Are you into …؟ Do you …؟ Can you …؟' },
 { en: 'Use at least three of: into, good at, interested in, actually, not really, I would rather.', ar: 'استخدم تلاتة على الأقل من: into و good at و interested in و actually و not really و I would rather.' }
 ],
 starters: ['In my free time I am really into.', 'I do it. times a week.', 'I am good at.', 'I can., but not very well.', 'I am interested in.', 'I am not really into., actually.', 'People often ask me: Are you into.?', 'I say: not really, but I.'],
 phrases: ['into', 'good at', 'interested in', 'actually', 'not really', 'I would rather'],
 model: 'In my free time I am really into photography, and I take photos of the river near my building. I do it two or three times a week, usually before work. I am good at fixing things, so I also repair old cameras for my friends. I can play the guitar a little, but not very well, and I am interested in learning the piano one day. People often ask me: are you into sports? I say: not really, but I walk a lot. I am not really into computer games, actually. My brother loves them, and I would rather read a book.'
};

/* ---------- 6. SPEAKING ---------- */
window.SPEAKING = {
 minSeconds: 20, fastSeconds: 5,
 tips: [
 { en: 'Ask with do, be or can, and answer with more than yes or no.', ar: 'اسأل بـ do أو be أو can، وجاوب أكتر من أيوه أو لأ.' },
 { en: 'Say no softly: not really, a reason, then something true.', ar: 'قول لأ بلطف: not really، وسبب، وبعدها حقيقة.' },
 { en: 'Give a compliment, then answer one.', ar: 'جامِل حد، وبعدها رد على مجاملة.' }
 ],
 qs: [
 { id: 's1', q: 'What are you really into, and how often do you do it?',
 qAr: 'إيه اللي بتحبه قوي، وبتعمله قد إيه؟',
 use: ['I am really into.', 'I do it. times a week.'],
 model: 'I am really into hiking. I go two times a month, early on Friday, with two friends from work.',
 modelAr: 'أنا بحب المشي في الجبال قوي. بروح مرتين في الشهر، بدري يوم الجمعة، مع صاحبين من الشغل.' },
 { id: 's2', q: 'What are you good at, and what can you do?',
 qAr: 'إنت شاطر في إيه، وبتعرف تعمل إيه؟',
 use: ['I am good at.', 'I can.'],
 model: 'I am good at cooking pasta, and I can make a very good cheesecake. I cannot play any instrument.',
 modelAr: 'أنا شاطر في طبخ المكرونة، وبعرف أعمل تشيز كيك حلو قوي. بس ما بعرفش أعزف أي آلة.' },
 { id: 's3', q: 'Ask someone if they are into something, and say no nicely about it yourself.',
 qAr: 'اسأل حد إذا كان بيحب حاجة، وقول لأ بلطف عن نفسك.',
 use: ['Are you into.?', 'Not really. I.'],
 model: 'Are you into board games? Not really. I mean, I play with my family at Eid, but I am not really into them.',
 modelAr: 'بتحب ألعاب الطاولة؟ مش أوي. يعني بلعب مع عيلتي في العيد، بس مش متحمس لها.' },
 { id: 's4', q: 'Someone says: I like your jacket. Answer with a compliment back.',
 qAr: 'حد قال: أنا بحب الجاكيت بتاعك. رد وجامِل كمان.',
 use: ['Thanks. Actually.', 'And I like your.'],
 model: 'Thanks. Actually, it is from my brother, and it is too big for him. And I like your shoes, they look new.',
 modelAr: 'شكراً. في الحقيقة هو بتاع أخويا وطلع كبير عليه. وأنا بحب الجزمة بتاعتك، شكلها جديدة.' },
 { id: 's5', q: 'Tell the class about a hobby you tried and gave up.',
 qAr: 'احكي للفصل عن هواية جربتها وبطلتها.',
 use: ['I tried. for a year', 'I gave up because.'],
 model: 'I tried the guitar for a year, and I gave up because my hands are small and I could not reach. I still like music, but I am not into playing.',
 modelAr: 'جربت الجيتار سنة وبطلت لأن إيدي صغيرة وما كنتش بوصل. لسه بحب الموسيقى بس مش بحب العزف.' },
 { id: 's6', q: 'Which of the eight tips is the hardest for you, and why?',
 qAr: 'أنهي نصيحة من التمانية أصعب حاجة عليك، وليه؟',
 use: ['For me, number. is hard', 'Because I.'],
 model: 'For me, number four is hard: do not be boring. I usually answer yes or no, and then the conversation stops.',
 modelAr: 'بالنسبة لي، النصيحة الرابعة صعبة: ما تبقاش ممل. أنا عادةً بجاوب أيوه أو لأ وبعدها الكلام بيقف.' }
 ]
};

/* ---------- 7. SHADOWING ---------- */
window.SHADOW = {
 minTakes: 1,
 audio: 'l4s3-listen.mp3',
 lines: [
 {"id":"s01","slow":"l4s3-s01-slow.wav","who":"Tarek","text":"Morning. Are you into running, or is the treadmill just a good place to think?","ar":"صباح الخير. إنت بتحبي الجري ولا المشاية مجرد مكان حلو للتفكير؟","tip":{"en":"Are you into runs together.","ar":"Are you into بتتصل."},"start":0,"end":5.36},
 {"id":"s02","slow":"l4s3-s02-slow.wav","who":"Hana","text":"Both, actually. I run three times a week, but I am not really into races.","ar":"الاتنين في الحقيقة. بجري تلات مرات في الأسبوع، بس مش بحب السباقات أوي.","tip":{"en":"actually after the short answer.","ar":"actually بعد الإجابة القصيرة."},"start":5.81,"end":11.53},
 {"id":"s03","slow":"l4s3-s03-slow.wav","who":"Tarek","text":"Me neither. I am more of a bike person. Do you live in this building?","ar":"وأنا كمان لأ. أنا بحب العجلة أكتر. إنتي ساكنة في العمارة دي؟","tip":{"en":"Me neither agrees with the negative.","ar":"Me neither موافقة على النفي."},"start":11.98,"end":16.78},
 {"id":"s04","slow":"l4s3-s04-slow.wav","who":"Hana","text":"I do. Third floor. Are you good at anything else, or only bikes?","ar":"أيوه. الدور التالت. إنت شاطر في حاجة تانية ولا العجل بس؟","tip":{"en":"good at + noun.","ar":"good at + اسم."},"start":17.23,"end":21.79},
 {"id":"s05","slow":"l4s3-s05-slow.wav","who":"Tarek","text":"I am good at fixing things, actually. Bikes, doors, phones. Anything with screws.","ar":"أنا شاطر في التصليح في الحقيقة. عجل، أبواب، موبايلات. أي حاجة فيها مسامير.","tip":{"en":"actually at the end softens the boast.","ar":"actually في الآخر بتلطف الكلام."},"start":22.24,"end":30.64},
 {"id":"s06","slow":"l4s3-s06-slow.wav","who":"Hana","text":"That is useful. Can you play anything? Music, I mean.","ar":"ده مفيد. بتعرف تعزف حاجة؟ موسيقى يعني.","tip":{"en":"Can you + verb.","ar":"Can you + فعل."},"start":31.09,"end":35.49},
 {"id":"s07","slow":"l4s3-s07-slow.wav","who":"Tarek","text":"Um, no, not really. I tried the guitar for a year and gave up.","ar":"لأ، مش أوي. جربت الجيتار سنة وبطلت.","tip":{"en":"The soft no: um, no, not really.","ar":"الرفض اللطيف: um, no, not really."},"start":35.94,"end":43.86},
 {"id":"s08","slow":"l4s3-s08-slow.wav","who":"Hana","text":"I am not into music either. But I am interested in board games. Do you play?","ar":"أنا كمان مش بحب الموسيقى أوي. بس مهتمة بألعاب الطاولة. بتلعب؟","tip":{"en":"interested in + noun.","ar":"interested in + اسم."},"start":44.31,"end":50.47}
 ],
 src: { en: 'Lines from the recording you heard in the lecture, in the order they are spoken. The recording has no pause after each line, so the model for each line is the device voice; the whole recording plays at the top of the stage.', ar: 'سطور من التسجيل اللي سمعته في المحاضرة، بالترتيب. التسجيل مفيهوش وقفة بعد كل سطر، فالموديل بصوت الجهاز؛ والتسجيل كله بيتشغل فوق.' }
};

/* ---------- 8. PREPARATION FOR SESSION 4 ---------- */
/* Session 4 of Level 4 continues. Its session is the one file missing from the Level4 folder, so the
 words here are the free-time words this unit has used so far, and the check is the language of the
 last two sessions. To be replaced from the Session 4 session once its material is found. */
window.PREP = {
 "next": 4,
 "vocab": [
  {
   "en": "do a job-share",
   "ar": "تقاسم الوظيفة بين شخصين",
   "pct": 100,
   "ex": "",
   "src": "next"
  },
  {
   "en": "one of the perks",
   "ar": "من مميزات الشغل",
   "pct": 90,
   "ex": "",
   "src": "next"
  },
  {
   "en": "nine-to-five",
   "ar": "شغل من 9 لـ 5",
   "pct": 80,
   "ex": "",
   "src": "next"
  },
  {
   "en": "self-employed",
   "ar": "شغال لنفسك",
   "pct": 70,
   "ex": "",
   "src": "next"
  },
  {
   "en": "stuck in a rut",
   "ar": "واقف مكانك من غير تغيير",
   "pct": 60,
   "ex": "",
   "src": "next"
  },
  {
   "en": "a dead-end job",
   "ar": "شغل ملهوش مستقبل",
   "pct": 50,
   "ex": "",
   "src": "next"
  }
 ],
 "errorNote": {
  "en": "Say each word out loud three times, then cover the English and say it from the Arabic. A word you can say is a word you can use.",
  "ar": "قول كل كلمة بصوت عالي تلات مرات، وبعدين غطّي الإنجليزي وقولها من العربي. الكلمة اللي تعرف تقولها هي اللي تعرف تستخدمها."
 },
 "quiz": [
  {
   "id": "q1",
   "q": "Which word means \"تقاسم الوظيفة بين شخصين\"?",
   "o": [
    "one of the perks",
    "self-employed",
    "nine-to-five",
    "do a job-share"
   ],
   "a": 3,
   "why": {
    "en": "do a job-share means تقاسم الوظيفة بين شخصين.",
    "ar": "do a job-share معناها تقاسم الوظيفة بين شخصين."
   }
  },
  {
   "id": "q2",
   "q": "Which word means \"من مميزات الشغل\"?",
   "o": [
    "nine-to-five",
    "one of the perks",
    "do a job-share",
    "self-employed"
   ],
   "a": 1,
   "why": {
    "en": "one of the perks means من مميزات الشغل.",
    "ar": "one of the perks معناها من مميزات الشغل."
   }
  },
  {
   "id": "q3",
   "q": "Which word means \"شغل من 9 لـ 5\"?",
   "o": [
    "self-employed",
    "nine-to-five",
    "do a job-share",
    "one of the perks"
   ],
   "a": 1,
   "why": {
    "en": "nine-to-five means شغل من 9 لـ 5.",
    "ar": "nine-to-five معناها شغل من 9 لـ 5."
   }
  },
  {
   "id": "q4",
   "q": "Which word means \"شغال لنفسك\"?",
   "o": [
    "nine-to-five",
    "one of the perks",
    "self-employed",
    "do a job-share"
   ],
   "a": 2,
   "why": {
    "en": "self-employed means شغال لنفسك.",
    "ar": "self-employed معناها شغال لنفسك."
   }
  }
 ],
 "pass": 0.75,
 "readingTitle": {
  "en": "A new conversation with the words for the next session",
  "ar": "محادثة جديدة بكلمات الجلسة الجاية"
 },
 "dialogue": [
  {
   "who": "Faten",
   "text": "I do a job-share, so I am not nine-to-five.",
   "ar": "أنا بشتغل بالمشاركة، مش من 9 لـ5.",
   "audio": "prep-l4s3-s01.mp3"
  },
  {
   "who": "Ashraf",
   "text": "One of the perks is working from home.",
   "ar": "من المميزات الشغل من البيت.",
   "audio": "prep-l4s3-s02.mp3"
  },
  {
   "who": "Faten",
   "text": "I was self-employed for years.",
   "ar": "كنت بشتغل لحسابي سنين.",
   "audio": "prep-l4s3-s03.mp3"
  },
  {
   "who": "Ashraf",
   "text": "I am stuck in a rut, but it is not a dead-end job.",
   "ar": "أنا واقف في مكاني، بس مش شغل مسدود.",
   "audio": "prep-l4s3-s04.mp3"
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
   "en": "2 people speak: Faten and Ashraf.",
   "ar": "2 أشخاص بيتكلموا: Faten و Ashraf."
  }
 },
 "marks": [
  "do a job-share",
  "one of the perks",
  "nine-to-five",
  "self-employed",
  "stuck in a rut",
  "a dead-end job"
 ],
 "videoQs": [
  {
   "id": "vq1",
   "q": "Who speaks first?",
   "o": [
    "Faten",
    "Ashraf",
    "The teacher",
    "A third person"
   ],
   "a": 0,
   "why": {
    "en": "Faten speaks first.",
    "ar": "Faten هو أول من يتكلم."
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
    "en": "Two people speak: Faten and Ashraf.",
    "ar": "شخصان يتكلمان: Faten وAshraf."
   }
  }
 ],
 "title": {
  "en": "Words to memorise before the next session",
  "ar": "كلمات تحفظها قبل الجلسة الجاية"
 },
 "task": {
  "en": "Write one sentence with each new word and bring them to the class.",
  "ar": "اكتب جملة واحدة بكل كلمة جديدة وهاتهم معاك للحصة."
 },
 "dialoguePending": false,
 "wordsAudio": true,
 "video": {
  "title": {
   "en": "Before the next session",
   "ar": "قبل الجلسة القادمة"
  },
  "file": "l4s3-prep-v2.mp4",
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
    "en": "L4S2, L4S1",
    "ar": "جلسات فاتت"
   },
   "items": [
    {
     "id": "l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    },
    {
     "id": "l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g2",
     "q": "A crêpe is a kind of ___.",
     "o": [
      "dessert",
      "a dessert",
      "desserts",
      "the dessert"
     ],
     "a": 0,
     "why": {
      "en": "No article after a kind of.",
      "ar": "بدون أداة بعد a kind of."
     }
    },
    {
     "id": "l4s2-l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g3",
     "q": "A crêpe is kind of ___ a pancake.",
     "o": [
      "like",
      "as",
      "of",
      "from"
     ],
     "a": 0,
     "why": {
      "en": "The fixed phrase is kind of like.",
      "ar": "العبارة الثابتة هي kind of like."
     }
    },
    {
     "id": "l4s1-l3s7-l3s6-l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    }
   ]
  },
  "d3": {
   "from": {
    "en": "L3S7, L3S6",
    "ar": "جلسات أقدم"
   },
   "items": [
    {
     "id": "l3s7-l3s6-l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    },
    {
     "id": "l3s7-l3s6-l3s5-l3s4-l3s3-g2",
     "q": "A crêpe is a kind of ___.",
     "o": [
      "dessert",
      "a dessert",
      "desserts",
      "the dessert"
     ],
     "a": 0,
     "why": {
      "en": "No article after a kind of.",
      "ar": "بدون أداة بعد a kind of."
     }
    },
    {
     "id": "l3s6-l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    },
    {
     "id": "l3s6-l3s5-l3s4-l3s3-g2",
     "q": "A crêpe is a kind of ___.",
     "o": [
      "dessert",
      "a dessert",
      "desserts",
      "the dessert"
     ],
     "a": 0,
     "why": {
      "en": "No article after a kind of.",
      "ar": "بدون أداة بعد a kind of."
     }
    }
   ]
  },
  "d6": {
   "from": {
    "en": "L3S5, L3S4",
    "ar": "مستويات أقدم"
   },
   "items": [
    {
     "id": "l3s5-l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    },
    {
     "id": "l3s5-l3s4-l3s3-g2",
     "q": "A crêpe is a kind of ___.",
     "o": [
      "dessert",
      "a dessert",
      "desserts",
      "the dessert"
     ],
     "a": 0,
     "why": {
      "en": "No article after a kind of.",
      "ar": "بدون أداة بعد a kind of."
     }
    },
    {
     "id": "l3s4-l3s3-g1",
     "q": "Kimbap is a kind of ___.",
     "o": [
      "snack",
      "a snack",
      "snacks",
      "the snack"
     ],
     "a": 0,
     "why": {
      "en": "After a kind of the group word takes no article: a kind of snack.",
      "ar": "بعد a kind of كلمة المجموعة بدون أداة: a kind of snack."
     }
    }
   ]
  }
 }
};
