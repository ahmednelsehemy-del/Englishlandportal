/* Level 8 Session 3 - Smart Money. Draft: deck-backed parts only.
   Listening, shadowing and prep wait for the recordings; the story waits for the arc.
   Nothing here is wired into levels.js until the session is whole. */
window.SESSION_KEY = 'l8s3';
window.SESSION_LEVEL = 8;
window.SESSION_N = 3;
window.STAGES = ['lecture', 'grammar', 'vocab', 'listen', 'reading', 'writing', 'speaking', 'shadowing', 'retrieval', 'prep'];
window.COURSE = {
  levelNow: 8,
  session: { n: 3, title: { en: 'Smart money: spending, saving and the choices in between', ar: 'الفلوس الذكية: الصرف والتوفير والاختيارات بينهم' },
    unit: { en: 'Money words and the language of a budget', ar: 'كلمات الفلوس ولغة الميزانية' } }
};

window.STUDY = [
 { id: 'warm', type: 'class', src: 'session',
   title: { en: 'Picture this: three money moments', ar: 'بص على الصورة: تلات مواقف فلوس' },
   lead: { en: 'Three situations from the session. For each one, say what is happening and who is spending money, then say which one you did last week. One: buying a coffee every single morning. Two: a big red sign that says 50% OFF EVERYTHING. Three: splitting a restaurant bill with friends.', ar: 'تلات مواقف من الجلسة. لكل واحد قول إيه اللي بيحصل ومين بيصرف، وبعدين قول إنت عملت أنهي واحد الأسبوع اللي فات. واحد: بتشتري قهوة كل صباح. اتنين: لافتة حمرا كبيرة مكتوب عليها خصم 50% على كل حاجة. تلاتة: بتتقاسموا حساب مطعم مع أصحابك.' },
   ask: ['What is happening in each of the three situations?', 'Who is spending money in each one, and how much do you think?', 'Which of the three did you do last week?'],
   tell: ['Answer in three sentences, one for each situation.', 'Then say the one you would change if you could.'] },

 { id: 'lead', type: 'class', src: 'session',
   title: { en: 'Can money buy happiness?', ar: 'الفلوس بتجيب السعادة؟' },
   lead: { en: 'The session opens with this question. Answer it out loud before you go on: can money buy happiness? Give one reason for your answer and one example from your own life. There is no right answer here; the session comes back to the question at the end.', ar: 'الجلسة بتفتح بالسؤال ده. جاوب بصوت عالي قبل ما تكمل: الفلوس بتجيب السعادة؟ ادّي سبب واحد لإجابتك ومثال من حياتك. مفيش إجابة صح هنا؛ الجلسة بترجع للسؤال في الآخر.' },
   ask: ['Can money buy happiness? Why or why not?', 'What is one thing money made easier in your life?'],
   tell: ['Say your answer in two sentences, then one example.'] },

 { id: 'library', type: 'class', src: 'session',
   title: { en: 'The new study space at English Academy', ar: 'مكان الدراسة الجديد في إنجلش أكاديمي' },
   lead: { en: 'Read the session\'s first text once, then answer the question under it. English Academy is growing and wants to build a new library. Building a big library costs a lot of money, so it is a major expense. Every month, the academy gets money from course fees. This money is their income. The managers make a careful budget to plan exactly how to use this money. They decide to save some money every month. They do not want to borrow money from a bank because they do not want to have any debt. After a year, they check their bank account. They have enough money, and they can finally afford to start building! The managers also decide to splurge on very nice, comfortable chairs and big TVs for the students to enjoy. They know it is always smart to invest their money in a good place for students to learn.', ar: 'اقرأ أول نص في الجلسة مرة، وبعدين جاوب على السؤال اللي تحته. النص كامل في النسخة الإنجليزية، ومعناه: الأكاديمية بتكبر وعايزة تبني مكتبة جديدة، وده مصروف كبير. كل شهر بيدخلها فلوس من رسوم الكورسات، ودي الإيراد. المديرين بيعملوا ميزانية مدروسة، وبيوفروا كل شهر، ومش عايزين يقترضوا من بنك عشان ما يكونش عليهم دين. بعد سنة لقوا إنهم يقدروا يبدأوا البناء، وصرفوا كمان على كراسي وشاشات مريحة، لأن الاستثمار في مكان كويس للطلبة صح.' },
   ask: ['How will English Academy build the study space?', 'Why do the managers refuse to borrow money?', 'What do they splurge on, and why is it still called smart?'],
   tell: ['Answer the three questions in full sentences, using budget, income, expense and debt.'] },

 { id: 'words', type: 'phrases', src: 'session',
   title: { en: 'The eight money words', ar: 'كلمات الفلوس التمانية' },
   lead: { en: 'The session\'s own vocabulary, with the deck\'s definitions. Tap any word to hear it.', ar: 'مفردات الجلسة، بتعريفات الديك نفسه. اضغط أي كلمة تسمعها.' },
   items: [
     { en: 'budget', ar: 'ميزانية: خطة للصرف والتوفير' },
     { en: 'income', ar: 'الدخل: الفلوس اللي بتكسبها بانتظام' },
     { en: 'expense', ar: 'مصروف: فلوس بتدفعها على حاجة' },
     { en: 'save', ar: 'توفّر: تحتفظ بالفلوس بدل ما تصرفها' },
     { en: 'splurge', ar: 'تصرف كتير على حاجة ممتعة' },
     { en: 'debt', ar: 'دين: فلوس عليك لحد أو لبنك' },
     { en: 'invest', ar: 'تستثمر: تحط فلوس في حاجة عشان تكسب أكتر بعدين' },
     { en: 'afford', ar: 'تقدر تدفع تمن حاجة' }
   ] },

 { id: 'use', type: 'class', src: 'session',
   title: { en: 'Use it: your own spending', ar: 'استخدمها: صرفك إنت' },
   lead: { en: 'Use three of the new words to describe your own spending habits, out loud. Then complete this sentence: "Last month I had to ___ on a birthday gift for a friend." Then answer: which word means to spend a lot on something enjoyable?', ar: 'استخدم تلات كلمات من الجديدة عشان توصف عادات صرفك، بصوت عالي. وبعدين كمل الجملة: "الشهر اللي فات كان لازم ___ على هدية عيد ميلاد لصاحب". وبعدها جاوب: أنهي كلمة معناها إنك تصرف كتير على حاجة ممتعة؟' },
   ask: ['Which three words describe your spending?', 'Which word fits the birthday gift sentence?', 'Which word means spending a lot on something enjoyable?'],
   tell: ['Say the answers, then one sentence about what you want to change.'] },

 { id: 'adam', type: 'class', src: 'session',
   title: { en: 'Adam\'s story: the car that took money away', ar: 'حكاية آدم: العربية اللي كانت بتاخد فلوس' },
   lead: { en: 'The session\'s second text. Adam sold high-ticket items, cars and consulting packages with a high price that need trust and time to sell. He was good at closing, at persuading a customer to sign. Then he bought a luxury car on a big loan. The car took money out of his pocket every month: payments, insurance, fuel. It was a liability, the opposite of an asset. Later he used his money to buy a small flat and rented it out. The flat put money into his pocket every month, so it was an asset. His profit on paper was good, but late payments from clients caused cash flow problems: his monthly income was sometimes smaller than his monthly expenses. He earned a commission on every sale, a percentage paid when the sale was complete.', ar: 'تاني نص في الجلسة. آدم كان بيبيع حاجات غالية زي العربيات والباكدجات الاستشارية، وكان شاطر في إنه يقفل البيعة. وبعدها اشترى عربية فخمة بقرض كبير، والعربية كانت بتاخد منه فلوس كل شهر، فكانت liability مش asset. بعدين اشترى شقة صغيرة وأجّرها، فبقت بتدخل له فلوس كل شهر. ربحه على الورق كان كويس، بس تأخير العملاء في الدفع عمله مشكلة cash flow، وكان بياخد commission على كل بيعة.' },
   ask: ['Why was the car a liability and the flat an asset?', 'What caused Adam\'s cash flow problem?', 'What is the difference between profit and cash flow, in your own words?'],
   tell: ['Answer all three in full sentences, using asset, liability, cash flow and commission.'] },

 { id: 'biz', type: 'phrases', src: 'session',
   title: { en: 'The business words from the story', ar: 'كلمات الشغل من الحكاية' },
   lead: { en: 'Seven more words from the session, each with the deck\'s own example. Tap to hear it.', ar: 'سبع كلمات كمان من الجلسة، كل واحدة بمثال الديك. اضغط تسمعها.' },
   items: [
     { en: 'high ticket', ar: 'حاجة غالية محتاجة وقت وثقة في البيع' },
     { en: 'closing', ar: 'إنك تقفل البيعة وتخلي العميل يوافق' },
     { en: 'asset', ar: 'حاجة بتحط فلوس في جيبك' },
     { en: 'liability', ar: 'حاجة بتاخد فلوس من جيبك' },
     { en: 'profit', ar: 'الربح بعد كل المصاريف' },
     { en: 'cash flow', ar: 'الدخل الشهري مقابل المصروف الشهري' },
     { en: 'commission', ar: 'نسبة بتاخدها لما تبيع' }
   ] },

 { id: 'gaps', type: 'class', src: 'session',
   title: { en: 'Fill the blanks: Hana at the gym', ar: 'كمل الفراغات: هنا في الجيم' },
   lead: { en: 'The session\'s own gapped sentences. Read them, then say the missing word before you look at the list. When Hana decided to get fit, she hired a ___ and signed up for a gym ___. At first she trained hard every day, but soon she suffered a small ___ in her knee. Her trainer explained that ___ matters more than pushing too hard. She also learned that ___ plays a huge role in reaching any fitness ___. Slowly she began to see real ___, and after six months she felt stronger than ever.', ar: 'جمل الفراغات من الجلسة. اقرأها وقول الكلمة الناقصة قبل ما تبص على القائمة. هنا قررت تبقى لائقة، فجابت مدرب شخصي واشتركت في جيم، وبعدين حصل لها إصابة صغيرة في ركبتها، فاتعلمت إن الاستمرارية أهم من الإجهاد، وإن التغذية مهمة للوصول للهدف، وبعد ست شهور شافت تقدم حقيقي.' },
   ask: ['Which seven words fill the blanks?', 'Which two of them are about the body, and which two are about planning?'],
   tell: ['Say the seven words in order, then the sentence with the word you found hardest.'] },

 { id: 'tf', type: 'class', src: 'session',
   title: { en: 'True or false, with a reason', ar: 'صح ولا غلط، ومع السبب' },
   lead: { en: 'The session\'s own ten statements about money and health habits. Answer each one true or false and give a reason in one sentence: 1 You need to exercise for at least two hours a day to see any benefits. 2 Saving ten percent of your income every month adds up over time. 3 Small, regular habits are usually more effective than occasional intense effort. 4 Everyone needs exactly the same budget. 5 Rest days are unnecessary if you want to save faster.', ar: 'عشر جمل من الجلسة عن الفلوس والعادات. جاوب صح أو غلط وادّي سبب في جملة: ١ لازم تتمرن ساعتين يومياً عشان تستفيد. ٢ توفير ١٠% من دخلك كل شهر بيتجمع مع الوقت. ٣ العادات الصغيرة المنتظمة أنفع من المجهود العنيف أحياناً. ٤ كل الناس محتاجين نفس الميزانية. ٥ أيام الراحة مش مهمة لو عايز توفر أسرع.' },
   ask: ['Which statements are false, and why?', 'Which statement do you disagree with most?'],
   tell: ['Give your answer for each statement in one sentence.'] },

 { id: 'alex', type: 'class', src: 'session',
   title: { en: 'The five hundred pound decision', ar: 'قرار الخمسمية' },
   lead: { en: 'The session\'s scenario. Your friend Alex just received five hundred pounds as a birthday gift. Alex is deciding between three options: save it in a bank account, spend it on a new gadget and a weekend trip, or put it in a beginner-friendly fund. Rank the three from best to worst for Alex, say what you would need to know about Alex first (income, goals, debt), and say whether there is one correct answer or it depends on the person. Explain why.', ar: 'سيناريو الجلسة. صاحبك أليكس خد خمسمية جنيه هدية. عنده تلات اختيارات: يوفرهم في البنك، أو يصرفهم على جهاز و رحلة، أو يحطهم في صندوق استثمار للمبتدئين. رتب التلاتة من الأحسن للأسوأ، وقول إيه اللي محتاج تعرفه عن أليكس الأول (دخله وأهدافه وديونه)، وهل فيه إجابة صح واحدة ولا الموضوع بيعتمد على الشخص. واشرح ليه.' },
   ask: ['Which option comes first for Alex, and why?', 'What would you need to know about Alex first?', 'Is there one correct answer, or does it depend on the person?'],
   tell: ['Say your ranking, then your reason in two sentences.'] },

 { id: 'maria', type: 'class', src: 'session',
   title: { en: 'Budget rescue: Maria and 1,800 pounds', ar: 'إنقاذ الميزانية: ماريا و١٨٠٠ جنيه' },
   lead: { en: 'The session\'s problem-solving task. Maria earns 1,800 pounds a month. Her expenses are: rent 700, food 400, transport 150, subscriptions 120, entertainment 300, shopping 250. That leaves nothing for savings. She wants to save 200 every month. Step one: find which expenses can be reduced and by how much. Step two: write the new budget with 200 in savings. Step three: be ready to explain and defend your choices.', ar: 'مهمة حل المشكلة في الجلسة. ماريا بتكسب ١٨٠٠ جنيه في الشهر. مصاريفها: إيجار ٧٠٠، أكل ٤٠٠، مواصلات ١٥٠، اشتراكات ١٢٠، ترفيه ٣٠٠، تسوق ٢٥٠. مفيش توفير خالص. عايزة توفر ٢٠٠ كل شهر. الخطوة الأولى: أنهي مصاريف تنقص وكام. الخطوة التانية: اكتب الميزانية الجديدة وفيها ٢٠٠ توفير. الخطوة التالتة: جهز نفسك تشرح وتدافع عن اختياراتك.' },
   ask: ['Which two expenses would you cut, and by how much?', 'What does the new budget look like?', 'What would you say if Maria disagreed with your cuts?'],
   tell: ['Say the new budget as a list, then defend one cut in two sentences.'] },

 { id: 'talk', type: 'class', src: 'session',
   title: { en: 'Money talk, and the wrap-up', ar: 'كلام عن الفلوس، والخاتمة' },
   lead: { en: 'The session\'s discussion questions, one at a time, answered by you alone: how often do you check your bank balance? What was the last thing you splurged on? Would you lend money to a friend, and under what conditions? What does financial freedom mean to you? Then the wrap-up: one new word you learned today, one idea that changed how you think about money, and one money goal you have for this month.', ar: 'أسئلة المناقشة في الجلسة، واحد ورا التاني، تجاوبها إنت لوحدك: بتشيك على رصيدك كل قد إيه؟ آخر حاجة صرفت عليها كتير كانت إيه؟ تقرض صاحبك فلوس، وبأي شروط؟ الاستقلال المالي معناه إيه عندك؟ وبعدها الخاتمة: كلمة جديدة اتعلمتها النهاردة، وفكرة غيرت طريقة تفكيرك في الفلوس، وهدف فلوس للشهر ده.' },
   ask: ['How often do you check your bank balance?', 'Would you lend money to a friend? Under what conditions?', 'What does financial freedom mean to you?'],
   tell: ['Answer the three questions, then say your one money goal for this month.'] }
];

window.PRACTICE = {"pass":0.7,"draw":15,"gIntro":{"en":"Review of the grammar from the last session: dynamic verbs describe an action in progress and take -ing, stative verbs describe a feeling, a thought or a fact and rarely take -ing. Every item here is that grammar, in new money situations. This is review, not a new grammar point.","ar":"مراجعة قواعد الجلسة اللي فاتت: أفعال الحركة بتوصف فعل بيحصل دلوقتي وبتاخد ing، وأفعال الحالة بتوصف إحساس أو فكرة أو حقيقة ونادرًا بتاخد ing. كل سؤال هنا بالقاعدة دي، في مواقف فلوس جديدة. ده مراجعة مش قاعدة جديدة."},"gBody":{"en":"Eight questions, each one a money situation: a salary on rent day, a debt on a card, a budget at the kitchen table, a fund in a bank. Watch the verb in each one. If the sentence describes an action happening now, it takes -ing. If it reports a feeling, a thought or a fact, it does not.","ar":"تمانية أسئلة، كل واحد موقف فلوس: مرتب يوم الإيجار، دين على كارت، ميزانية على ترابيزة المطبخ، صندوق في بنك. خد بالك من الفعل في كل جملة. لو الجملة بتوصف فعل بيحصل دلوقتي، بياخد ing. ولو بتنقل إحساس أو فكرة أو حقيقة، ما بياخدش."},"vBody":{"en":"Eight questions on the words themselves: budget, income, expense, save, splurge, debt, and the two business words from Adam's story, asset and cash flow. Each sentence is new; none of them is copied from the lecture or from the reading.","ar":"تمانية أسئلة على الكلمات نفسها: budget و income و expense و save و splurge و debt، وكلمتين من حكاية آدم: asset و cash flow. كل جملة جديدة، ومفيش واحدة منهم منقولة من المحاضرة ولا من القراءة."},"vIntro":{"en":"The money words of the session and the business words from Adam's story, in new sentences.","ar":"كلمات الفلوس بتاعة الجلسة وكلمات الشغل من حكاية آدم، في جمل جديدة."},"bank":[{"id":"g1","kind":"mc","ctx":"At home","q":"He ___ money for a new laptop this month.","o":["saves always","save","is saving","saving"],"a":2,"why":{"en":"This month, in progress: is saving.","ar":"الشهر ده وشغال دلوقتي: is saving."},"w":["Saves always puts the adverb in the wrong place, and this month asks for the action in progress.","Save is the bare form, and he needs the -s or the continuous.","","Saving has no auxiliary, so it cannot be the verb."]},{"id":"g2","kind":"mc","ctx":"At the ticket office","q":"I ___ how much the ticket costs.","o":["am knowing","knows","knowing","know"],"a":3,"why":{"en":"Know is stative: it does not take -ing.","ar":"know فعل حالة، ما بياخدش ing."},"w":["Know is stative, so it does not take the continuous.","Knows goes with he, she and it, not with I.","Knowing has no auxiliary and cannot be the verb.",""]},{"id":"g3","kind":"mc","ctx":"Every month","q":"She ___ her salary on rent and food.","o":["spends","is spending always","spend","spending"],"a":0,"why":{"en":"A regular fact, so the simple present.","ar":"حقيقة منتظمة، فالمضارع البسيط."},"w":["","Is spending always puts the adverb in the wrong place, and a regular fact takes the simple form.","Spend is the bare form, and she needs spends.","Spending has no auxiliary."]},{"id":"g4","kind":"mc","ctx":"At the car showroom","q":"They ___ about buying a car, but the debt worries them.","o":["think always","thinks","are thinking","thinking"],"a":2,"why":{"en":"A thought in progress now: are thinking.","ar":"تفكير شغال دلوقتي: are thinking."},"w":["Think always puts the adverb in the wrong place; the adverb goes before the verb: always think.","Thinks goes with he, she and it, not with they.","","Thinking has no auxiliary."]},{"id":"g5","kind":"mc","ctx":"On the phone","q":"He ___ his landlord two months of rent.","o":["is owing","owes","owe","owing"],"a":1,"why":{"en":"Owe is stative, and he needs the -s.","ar":"owe فعل حالة، وبياخد s مع he."},"w":["Owe is stative, so it does not take the continuous.","","Owe is the bare form, and he needs owes.","Owing has no auxiliary."]},{"id":"g6","kind":"mc","ctx":"At the kitchen table","q":"We ___ a budget for the trip right now.","o":["makes","are making","make always","making"],"a":1,"why":{"en":"Right now, in progress: are making.","ar":"دلوقتي وشغال: are making."},"w":["Makes goes with he, she and it, not with we.","","Make always puts the adverb in the wrong place, and right now asks for the action in progress.","Making has no auxiliary."]},{"id":"g7","kind":"mc","ctx":"In a bank","q":"I ___ that a small fund carries risk too.","o":["am believing","believes","believing","believe"],"a":3,"why":{"en":"Believe is stative, so the simple present.","ar":"believe فعل حالة، فالمضارع البسيط."},"w":["Believe is stative, so it does not take the continuous.","Believes goes with he, she and it, not with I.","Believing has no auxiliary.",""]},{"id":"g8","kind":"mc","ctx":"At the course office","q":"The course ___ three thousand pounds this year.","o":["is costing always","costs","cost","costing"],"a":1,"why":{"en":"A fact about the price: costs.","ar":"حقيقة عن السعر: costs."},"w":["Is costing always puts the adverb in the wrong place, and a price is a fact, not an action in progress.","","Cost is the bare form, and the course needs costs.","Costing has no auxiliary."]},{"id":"v1","kind":"mc","ctx":"Money words","q":"A plan for how you will spend and save your money is a ___.","o":["debt","income","commission","budget"],"a":3,"why":{"en":"A plan for spending and saving is a budget.","ar":"الخطة للصرف والتوفير هي budget."},"w":["A debt is money you owe, not a plan.","Income is the money coming in, not the plan for it.","A commission is a payment to a seller, not a plan.",""]},{"id":"v2","kind":"mc","ctx":"Money words","q":"The money you earn or receive regularly is your ___.","o":["income","expense","debt","profit"],"a":0,"why":{"en":"Regular money coming in is income.","ar":"الفلوس اللي بتيجي بانتظام هي income."},"w":["","An expense is money going out.","A debt is money you owe.","Profit is what is left after costs."]},{"id":"v3","kind":"mc","ctx":"Money words","q":"Money that you spend on something is an ___.","o":["expense","asset","income","afford"],"a":0,"why":{"en":"Money going out on something is an expense.","ar":"الفلوس اللي بتطلع على حاجة هي expense."},"w":["","An asset is something you own that pays you.","Income is money coming in.","Afford is a verb, and the sentence needs a noun."]},{"id":"v4","kind":"mc","ctx":"Money words","q":"To keep money for the future instead of spending it is to ___.","o":["splurge","afford","owe","save"],"a":3,"why":{"en":"Keeping money for later is saving.","ar":"تحتفظ بالفلوس لقدام يعني save."},"w":["Splurge is the opposite: spending a lot on something enjoyable.","Afford means you have enough money for something, not that you keep it.","Owe means you must pay someone back.",""]},{"id":"v5","kind":"mc","ctx":"Money words","q":"To spend a lot of money on something enjoyable is to ___.","o":["save","invest","splurge","lend"],"a":2,"why":{"en":"Spending a lot on something enjoyable is splurging.","ar":"الصرف الكتير على حاجة ممتعة هو splurge."},"w":["Save is the opposite: keeping money for later.","Invest is putting money in to get a return.","","Lend is giving money that must come back."]},{"id":"v6","kind":"mc","ctx":"Money words","q":"Money that you owe to another person or a bank is a ___.","o":["asset","profit","debt","budget"],"a":2,"why":{"en":"Money you owe is a debt.","ar":"الفلوس اللي عليك هي debt."},"w":["An asset is something you own.","Profit is what is left after costs.","","A budget is a plan for spending."]},{"id":"v7","kind":"mc","ctx":"Business words","q":"Anything you own that puts money into your pocket is an ___.","o":["liability","asset","expense","injury"],"a":1,"why":{"en":"Something that pays you is an asset.","ar":"الحاجة اللي بتدفع لك هي asset."},"w":["A liability is the opposite: something that costs you money.","","An expense is money you spend, not something you own.","An injury is a hurt to the body."]},{"id":"v8","kind":"mc","ctx":"Business words","q":"Your monthly income compared with your monthly expenses is your ___.","o":["cash flow","commission","profit","closing"],"a":0,"why":{"en":"Income against expenses is cash flow.","ar":"الدخل مقابل المصروف هو cash flow."},"w":["","Commission is a payment to a seller.","Profit is what is left after costs, not the flow itself.","Closing is shutting something, and it is not a money term here."]},{"id":"g9","kind":"mc","ctx":"Every month","q":"She ___ her bills on the same day every month.","o":["pays","is paying","pay","paying"],"a":0,"why":{"en":"A regular fact takes the simple present: pays.","ar":"حقيقة منتظمة بتاخد المضارع البسيط: pays."},"w":["","Is paying suggests it is happening right now, and every month is a regular fact.","Pay is the bare form, and she needs pays.","Paying has no auxiliary."]},{"id":"g10","kind":"mc","ctx":"On the phone","q":"I ___ the price will go up next year.","o":["think","am thinking","thinks","thinking"],"a":0,"why":{"en":"Think for an opinion stays in the simple form: I think.","ar":"think بمعنى الرأي بتفضل بسيطة: I think."},"w":["","Am thinking describes a thought in progress, not the opinion itself.","Thinks goes with he, she and it, not with I.","Thinking has no auxiliary."]},{"id":"g11","kind":"mc","ctx":"Correcting a sentence","q":"Which sentence is right?","o":["He is needing a loan.","He needs a loan.","He needing a loan.","He need a loan."],"a":1,"why":{"en":"Need here is stative, so it takes the simple form with -s: he needs.","ar":"need هنا فعل حالة، فبياخد الصيغة البسيطة بـ s: he needs."},"w":["Need here is stative, so it does not take the continuous.","","Needing has no auxiliary and no tense.","Need goes with I, you, we and they; he takes needs."]},{"id":"g12","kind":"mc","ctx":"At home","q":"They ___ a new flat at the moment, so money is tight.","o":["are renting","rent","rents","renting"],"a":0,"why":{"en":"At the moment asks for the action in progress: are renting.","ar":"at the moment بيطلب الفعل اللي بيحصل دلوقتي: are renting."},"w":["","Rent is the simple form, and at the moment asks for the action in progress.","Rents goes with he, she and it, not with they.","Renting has no auxiliary."]},{"id":"v9","kind":"mc","ctx":"Business words","q":"The shop pays 500 pounds a month in rent and takes 2,000, so its ___ is 1,500.","o":["profit","debt","commission","income"],"a":0,"why":{"en":"What is left after the costs is the profit.","ar":"اللي بيفضل بعد التكاليف هو profit."},"w":["","A debt is money the shop owes.","A commission is a payment to a seller.","Income is the money coming in before costs, not what is left."]},{"id":"v10","kind":"mc","ctx":"Business words","q":"Something you own that costs you money every month, like an old car, is a ___.","o":["liability","asset","income","budget"],"a":0,"why":{"en":"Something that takes money from you is a liability.","ar":"الحاجة اللي بتاخد منك فلوس هي liability."},"w":["","An asset pays you; this one costs you.","Income is money coming in.","A budget is a plan for spending."]},{"id":"v11","kind":"mc","ctx":"Money words","q":"I cannot ___ a new phone this month: I have nothing left.","o":["afford","save","owe","spend"],"a":0,"why":{"en":"Afford means you have enough money for something.","ar":"afford معناها إن معاك فلوس كفاية لحاجة."},"w":["","Save is keeping money, not having enough for something.","Owe is to have a debt to someone.","Spend is the opposite of what the sentence means."]},{"id":"v12","kind":"mc","ctx":"Business words","q":"She sold the flat and the buyer paid her two per cent of the price as ___.","o":["commission","budget","debt","income"],"a":0,"why":{"en":"A payment to the seller out of the price is a commission.","ar":"الدفعة للبايع من السعر هي commission."},"w":["","A budget is a plan for spending.","A debt is money owed.","Income is regular money coming in, not a one-off payment like this."]}]};

window.READING = {
  title: { en: 'Reading: the study space', ar: 'القراءة: مكان الدراسة' },
  lead: { en: 'Read the text once, then answer the four questions. Every answer is in the text itself.', ar: 'اقرأ النص مرة، وبعدها جاوب على الأربع أسئلة. كل إجابة موجودة في النص نفسه.' },
  src: { en: 'The text is the session deck\'s own, used whole.', ar: 'النص نص الجلسة نفسه، مستخدم كامل.' },
  passage: [
    'English Academy is growing and wants to build a new library. Building a big library costs a lot of money, so it is a major expense.',
    'Every month, the academy gets money from course fees. This money is their income. The managers make a careful budget to plan exactly how to use this money, and they decide to save some money every month.',
    'They do not want to borrow money from a bank because they do not want to have any debt. After a year, they check their bank account. They have enough money, and they can finally afford to start building.',
    'The managers also decide to splurge on very nice, comfortable chairs and big TVs for the students to enjoy. They know it is always smart to invest their money in a good place for students to learn.'
  ],
    pass: 0.7,
qs: [
    { id: 'r1', q: 'What is the library called in the text?', o: ['A major income', 'A small debt', 'A major expense', 'A monthly budget'], a: 2, why: { en: 'The text calls it a major expense.', ar: 'النص بيقول إنه مصروف كبير.' } },
    { id: 'r2', q: 'Where does the academy get its income?', o: ['From course fees', 'From a bank loan', 'From the library', 'From the chairs'], a: 0, why: { en: 'The money comes from course fees, and the text names it as their income.', ar: 'الفلوس بتيجي من رسوم الكورسات، والنص بيسميها الإيراد.' } },
    { id: 'r3', q: 'Why do the managers refuse to borrow from a bank?', o: ['The bank said no', 'They want no debt', 'The fees are too high', 'They are saving for chairs'], a: 1, why: { en: 'They do not want to have any debt.', ar: 'مش عايزين يكون عليهم دين.' } },
    { id: 'r4', q: 'How long do they save before they can afford to build?', o: ['One month', 'Six months', 'Three years', 'One year'], a: 3, why: { en: 'After a year they have enough money.', ar: 'بعد سنة يكون معاهم فلوس كفاية.' } }
  ]
};

window.WRITING = {
 title: { en: 'Writing: Maria\'s new budget', ar: 'الكتابة: ميزانية ماريا الجديدة' },
 lead: { en: 'Write Maria\'s new budget in sentences, 60 to 90 words. Name her income, list her six expenses, cut at least two of them, add 200 in savings, and finish with one sentence saying why you cut what you cut. Then check yourself against the rubric.', ar: 'اكتب ميزانية ماريا الجديدة بجمل، من ٦٠ لـ ٩٠ كلمة. اذكر دخلها، واذكر مصاريفها الستة، وانقص اثنين على الأقل، وضيف ٢٠٠ توفير، واختم بجملة واحدة تقول ليه قصيت اللي قصيته. وبعدها راجع نفسك على معايير التصحيح.' },
 min: 60, max: 90,
 must: ['her income and all six expenses', 'at least two expenses cut, with the new numbers', '200 in savings', 'one sentence saying why'],
 rubric: [
  { mark: 4, en: 'All the numbers are right, the budget balances, and the reason is clear.' },
  { mark: 3, en: 'The budget works, one number is missing or the reason is thin.' },
  { mark: 2, en: 'The budget does not balance, or two requirements are missing.' },
  { mark: 1, en: 'Task incomplete.' }
 ],
 model: 'Maria earns 1,800 pounds a month and saves nothing. Her rent is 700 and her food is 400, and she cannot change those two. She spends 300 on entertainment and 250 on shopping, so she can cut 150 from entertainment and 100 from shopping. Her subscriptions cost 120, and she can keep two and drop the rest for 50. Transport stays at 150. With these changes she has 200 pounds left every month, and she puts it in savings, because a small amount every month is better than nothing.'
};

window.SPEAKING = {
 title: { en: 'Speaking: your money, out loud', ar: 'التحدث: فلوسك بصوت عالي' },
 lead: { en: 'Record yourself answering the four prompts below. Ninety seconds is enough. Use at least four of the session\'s words: budget, income, expense, save, splurge, debt, invest, afford.', ar: 'سجّل نفسك وإنت بتجاوب على الأربع أسئلة اللي تحت. تسعين ثانية كفاية. استخدم أربع كلمات على الأقل من كلمات الجلسة: budget و income و expense و save و splurge و debt و invest و afford.' },
 need: 90,
 prompts: [
  'Say a budget in five sentences with invented numbers: an income, three expenses, and what is saved. Do not use your real finances; the point is the language.',
  'Explain the difference between an asset and a liability, with one example of each from your own life.',
  'Give Alex advice about the five hundred, with two reasons.',
  'Say one money habit you want to change, and how you will change it.'
 ]
};

window.RETRIEVAL = {"title":{"en":"Spaced retrieval","ar":"الاسترجاع المتباعد"},"intro":{"en":"Language from the last session and from earlier levels, in situations it has never been in. Answer from memory first: the reasons come after you answer.","ar":"لغة من الجلسة اللي فاتت ومن مستويات فاتت، في مواقف عمرها ما كانت فيها. جاوب من ذاكرتك الأول: الأسباب بتظهر بعد الإجابة."},"sourceLine":{"en":"the last session and earlier levels","ar":"الجلسة اللي فاتت ومستويات فاتت"},"pools":{"d1":{"from":{"en":"the last session","ar":"الجلسة اللي فاتت"},"items":[{"id":"d1a","type":"gap","q":"In a bank: \"I ___ what the interest rate is, but I do not know the fees.\"","o":["am knowing","know","knows","knowing"],"a":1,"why":{"en":"Know is stative: it does not take -ing.","ar":"know فعل حالة، ما بياخدش ing."}},{"id":"d1b","type":"choose","q":"\"She ___ for a flat this month, so she cannot save.\"","o":["is paying","pays always","pay","paying"],"a":0,"why":{"en":"This month, in progress: is paying.","ar":"الشهر ده وشغال: is paying."}},{"id":"d1c","type":"correct","q":"Which sentence is correct?","o":["I am believing the price is fair.","I believing the price is fair.","I believe the price is fair.","I believes the price is fair."],"a":2,"why":{"en":"Believe is stative, so the simple present with I.","ar":"believe فعل حالة، فالمضارع البسيط مع I."}},{"id":"d1d","type":"gap","q":"At the bank: \"She ___ open a savings account last week, but she changed her mind.\"","o":["was going to","will","is going to","goes to"],"a":0,"why":{"en":"A plan for the past that did not happen takes \"was going to\".","ar":"الخطة اللي كانت للفترة اللي فاتت ومعملتهاش بتاخد \"was going to\"."}},{"id":"d1e","type":"gap","q":"At home: \"We ___ the car next month. The deposit is paid.\"","o":["are buying","buy","bought","have bought"],"a":0,"why":{"en":"An arrangement already made takes the present continuous: are buying.","ar":"الترتيب اللي اتعمل خلاص بياخد المضارع المستمر: are buying."}}]},"d3":{"from":{"en":"earlier levels","ar":"مستويات فاتت"},"items":[{"id":"d3a","type":"gap","q":"About the future: \"By 2050, most people ___ work from home.\"  \"I think so too.\"","o":["will","are","did","were"],"a":0,"why":{"en":"A prediction about the future takes will.","ar":"التوقع عن المستقبل بياخد will."}},{"id":"d3b","type":"choose","q":"\"I ___ my cousin in Alexandria next Friday. The ticket is booked.\"","o":["am visiting","visit","visited","visiting"],"a":0,"why":{"en":"A fixed arrangement takes the present continuous.","ar":"الترتيب الثابت بياخد المضارع المستمر."}},{"id":"d3c","type":"correct","q":"Which question is correct?","o":["Where you went last summer?","Where do you went last summer?","Where are you go last summer?","Where did you go last summer?"],"a":3,"why":{"en":"A finished past action takes did plus the base verb.","ar":"حدث خلص في الماضي بياخد did والفعل الأساسي."}},{"id":"d3d","type":"gap","q":"At the shop: \"I ___ this phone two years ago.\"","o":["bought","buy","buys","am buying"],"a":0,"why":{"en":"\"Two years ago\" is finished time, so the past simple.","ar":"\"Two years ago\" وقت خلص، فالماضي البسيط."}},{"id":"d3e","type":"gap","q":"At the office: \"They ___ the budget last Friday.\"","o":["finished","finish","are finishing","have finished"],"a":0,"why":{"en":"\"Last Friday\" is finished time, so the past simple.","ar":"\"Last Friday\" وقت خلص، فالماضي البسيط."}}]},"d6":{"items":[{"id":"d6a","type":"gap","q":"At the till: \"___ does this cost?\"","o":["How much","How many","What","Which"],"a":0,"why":{"en":"A price is asked for with \"How much\".","ar":"السعر بيتسأل عنه بـ \"How much\"."}},{"id":"d6b","type":"gap","q":"At the bank: \"___ is the interest rate?\"  \"Twelve per cent.\"","o":["What","Who","Where","When"],"a":0,"why":{"en":"A rate is asked for with \"What\".","ar":"النسبة بتتسأل عنها بـ \"What\"."}},{"id":"d6c","type":"gap","q":"In the office: \"___ people work in this branch?\"  \"Twenty.\"","o":["How many","How much","What","Which"],"a":0,"why":{"en":"A countable plural takes \"How many\".","ar":"الجمع المعدود بياخد \"How many\"."}},{"id":"d6d","type":"gap","q":"At the bank: \"___ do you want to pay?\"  \"By card.\"","o":["How","What","Which","Who"],"a":0,"why":{"en":"The way you do something is asked for with \"How\".","ar":"الطريقة بيتسأل عنها بـ \"How\"."}}]}},"reading":{"from":{"en":"the last session and earlier levels","ar":"الجلسة اللي فاتت ومستويات فاتت"},"text":["Nadia is saving for a course in September. She earns 6,000 pounds a month, and her rent takes 2,500 of it. Last year she splurged on a new phone and had a small debt for four months, so this year she keeps a budget on her phone.","She is not investing yet. Her brother is going to help her open a small fund when the debt is finished, probably in the summer."],"personal": {"q": {"en": "Write four sentences about the place where you study best, and what it costs you or saves you.", "ar": "اكتب أربع جمل عن المكان اللي بتدرس فيه أحسن، وبيكلفك أو بيوفرلك إيه."}, "help": [{"en": "Start with: I study best in ...", "ar": "ابدأ بـ: ..."}, {"en": "Use cost, afford and worth at least once each.", "ar": "استخدم كلمة من كلمات الجلسة."}]}, "qs":[{"q":"How much of Nadia's income goes on rent?","o":["2,500 pounds","3,500 pounds","6,000 pounds","600 pounds"],"a":0,"why":{"en":"The passage says her rent takes 2,500 of her 6,000.","ar":"النص بيقول إن الإيجار ٢٥٠٠ من ٦٠٠٠."}},{"q":"Why does she keep a budget this year?","o":["Her brother asked her to","She splurged last year and had a debt","The course is free","She wants a new phone"],"a":1,"why":{"en":"She splurged on a phone last year and had a debt for four months.","ar":"صرفت كتير على تليفون السنة اللي فاتت وكان عليها دين أربع شهور."}},{"q":"When is her brother going to help her open a fund?","o":["Now","Next month","When the debt is finished","After the course"],"a":2,"why":{"en":"He will help when the debt is finished, probably in the summer.","ar":"هيساعدها لما الدين يخلص، غالباً في الصيف."}}]}};

/* ---------- 4. LISTENING ---------- */
window.LISTEN = {
 title: { en: 'Listening: two colleagues, one payslip', ar: 'الاستماع: زميلين وكشف حساب واحد' },
 lead: { en: 'A new conversation, written for this session: the last class is over and three colleagues are in the staff room of a language school in Cairo. Hana asks Sherif why he looks tired, and the talk turns to his bank account. The transcript stays closed until you answer the questions.', ar: 'محادثة جديدة مكتوبة للجلسة دي: آخر حصة خلصت وتلات زمايل في غرفة المدرسين في مدرسة لغات في القاهرة. هناء بتسأل شريف ليه شكله تعبان، والكلام يروح على حسابه في البنك. النص مقفول لحد ما تجاوب على الأسئلة.' },
 src: { en: 'Recorded for this session: 15 turns, three voices, one continuous file of 1 minute 29 seconds. Hana and Sherif are teachers, and Amira is a third colleague marking papers at the next table.', ar: 'متسجلة للجلسة دي: 15 سطر، تلات أصوات، ملف واحد متواصل مدته دقيقة و29 ثانية. هناء وشريف مدرسين، وأميرة زميلة تالتة بتصحح أوراق على الترابيزة اللي جنبهم.' },
 people: { Hana: { en: 'Hana, a teacher at the school', ar: 'هناء، مدرسة في المدرسة' }, Sherif: { en: 'Sherif, a teacher at the school', ar: 'شريف، مدرس في المدرسة' }, Amira: { en: 'Amira, a third colleague', ar: 'أميرة، زميلة تالتة' } },
 audio: 'l8s3-listen.mp3',
 points: [
  { id: 'p1', head: { en: 'The money words in this conversation', ar: 'كلمات الفلوس في المحادثة دي' },
    body: { en: 'Sherif says he splurged on a new phone and now he has a debt on his card. Before you listen, say out loud what splurged means and what a debt is, then say the whole line in your own words.', ar: 'شريف بيقول إنه صرف كتير على تليفون جديد وعليه دين على الكارت. قبل ما تسمع، قول بصوت عالي splurged معناها إيه و debt إيه، وبعدين قول السطر كله بكلامك.' },
    phrase: "I splurged on a new phone, and now I've got a debt on my card.", say: true,
    where: { en: 'You hear this line early, when Hana asks what the problem is.', ar: 'هتسمع السطر ده بدري، لما هناء تسأل المشكلة إيه.' } },
  { id: 'p2', head: { en: 'Two words against each other', ar: 'كلمتين ضد بعض' },
    body: { en: 'Sherif puts two words against each other: what comes in and what goes out. Say the pair before you listen, then listen for which one he says is worse.', ar: 'شريف بيحط كلمتين ضد بعض: اللي بيدخل واللي بيطلع. قول الاتنين قبل ما تسمع، وبعدين اسمع هو بيقول إن أنهي واحد أوحش.' },
    phrase: "My income isn't bad, but my expenses are worse.", say: true,
    where: { en: 'He answers this when Hana asks how much he owes.', ar: 'بيجاوب كده لما هناء تسأله عليك كام.' } },
  { id: 'p3', head: { en: 'The advice you hear near the end', ar: 'النصيحة اللي هتسمعها قرب الآخر' },
    body: { en: 'A third colleague joins near the end. She does not say one choice is safer than another; she says what the choice depends on. Say her line before you listen, then check whether you heard it the same way.', ar: 'زميلة تالتة بتنضم قرب الآخر. هي مش بتقول إن اختيار أأمن من التاني؛ بتقول الاختيار بيعتمد على إيه. قول سطرها قبل ما تسمع، وبعدين شوف سمعته بنفس الشكل ولا لأ.' },
    phrase: 'Different funds carry different levels of risk.', say: true,
    where: { en: 'Amira says it, after Sherif mentions his cousin\'s advice.', ar: 'أميرة بتقولها، بعد ما شريف يذكر نصيحة ابن عمه.' } }
 ],
 dlg: { audio: 'l8s3-listen.mp3', note: { en: 'Three colleagues in the staff room after the last class: Hana, Sherif, and Amira at the next table. One continuous recording, one minute twenty-nine.', ar: 'تلات زمايل في غرفة المدرسين بعد آخر حصة: هناء وشريف وأميرة على الترابيزة اللي جنبهم. تسجيل واحد متواصل، دقيقة و29 ثانية.' }, lines: [
  { id: 'l01', who: 'Hana', start: 0.0, end: 4.32, en: 'You look tired. Was the last class difficult?', ar: 'شكلك تعبان. الحصة اللي فاتت كانت صعبة؟' },
  { id: 'l02', who: 'Sherif', start: 4.77, end: 9.45, en: 'No, the class was fine. I\'m thinking about my bank account, that\'s all.', ar: 'لأ، الحصة كانت تمام. أنا بس بفكر في حسابي في البنك.' },
  { id: 'l03', who: 'Hana', start: 9.9, end: 11.26, en: 'What\'s the problem?', ar: 'المشكلة إيه؟' },
  { id: 'l04', who: 'Sherif', start: 11.71, end: 18.43, en: 'I\'m spending too much. Last month I splurged on a new phone, and now I\'ve got a debt on my card.', ar: 'أنا بصرف كتير. الشهر اللي فات صرفت كتير على تليفون جديد، ودلوقتي عليّا دين على الكارت.' },
  { id: 'l05', who: 'Hana', start: 18.88, end: 20.84, en: 'How much do you owe?', ar: 'عليك كام؟' },
  { id: 'l06', who: 'Sherif', start: 21.29, end: 28.13, en: 'Four thousand pounds. My income isn\'t bad, but my expenses are worse.', ar: 'أربع آلاف جنيه. دخلي مش وحش، بس مصاريفي أوحش.' },
  { id: 'l07', who: 'Hana', start: 28.58, end: 34.46, en: 'Then you need a budget. Write down your income first, then every expense.', ar: 'يبقى انت محتاج ميزانية. اكتب دخلك الأول، وبعدين كل مصروف.' },
  { id: 'l08', who: 'Sherif', start: 34.91, end: 40.11, en: 'I know, I know. I believe it\'ll be depressing.', ar: 'عارف، عارف. أنا شايف إنها هتكون مكتئبة.' },
  { id: 'l09', who: 'Hana', start: 40.56, end: 50.16, en: 'It isn\'t depressing, it\'s useful. I\'m saving two thousand pounds a month for a course, and I can still afford a coffee with my friends.', ar: 'مش مكتئبة، دي مفيدة. أنا بوفر ألفين جنيه في الشهر لكورس، ولسه قادرة أدفع قهوة مع صحابي.' },
  { id: 'l10', who: 'Sherif', start: 50.61, end: 52.69, en: 'Really? How?', ar: 'بجد؟ إزاي؟' },
  { id: 'l11', who: 'Hana', start: 53.14, end: 57.98, en: 'I save on the small things. I don\'t buy lunch at work, I bring it from home.', ar: 'بوفر في الحاجات الصغيرة. مش بشتري غدا في الشغل، بجيبه من البيت.' },
  { id: 'l12', who: 'Sherif', start: 58.43, end: 65.87, en: 'That\'s a good idea. But I want to invest some money too. My cousin says a small fund is better than a bank account.', ar: 'دي فكرة حلوة. بس أنا عايز أستثمر شوية فلوس كمان. ابن عمي بيقول إن صندوق صغير أحسن من حساب بنك.' },
  { id: 'l13', who: 'Amira', start: 66.32, end: 74.88, en: 'Sorry, I couldn\'t help hearing. It depends. Different funds carry different levels of risk. Talk to someone who knows before you put money in.', ar: 'آسفة، مقدرتش ما أسمعش. ده بيعتمد. الصناديق مختلفة وفيها درجات خطر مختلفة. اتكلم مع حد فاهم قبل ما تحط فلوس.' },
  { id: 'l14', who: 'Hana', start: 75.33, end: 82.81, en: 'She\'s right. Pay off the debt first anyway. Debt is a liability, it takes money out of your pocket every month.', ar: 'هي صح. سدد الدين الأول على أي حال. الدين التزام، بياخد فلوس من جيبك كل شهر.' },
  { id: 'l15', who: 'Sherif', start: 83.26, end: 89.02, en: 'You both sound like my accountant. All right, I\'ll make a budget tonight.', ar: 'انتوا الاتنين بتتكلموا زي المحاسب بتاعي. ماشي، هعمل ميزانية الليلة.' }
 ]},
 qs: [
  { id: 'q1', q: 'What is Sherif thinking about?', o: ['His last class', 'His bank account', 'A new course', 'His cousin'], a: 1,
    why: { en: 'He says "I\'m thinking about my bank account, that\'s all."', ar: 'بيقول "I\'m thinking about my bank account, that\'s all".' } },
  { id: 'q2', q: 'What did he spend too much on last month?', o: ['A car', 'A new phone', 'A holiday', 'A course'], a: 1,
    why: { en: 'He says he splurged on a new phone last month.', ar: 'بيقول إنه صرف كتير على تليفون جديد الشهر اللي فات.' } },
  { id: 'q3', q: 'How much does he owe?', o: ['Two thousand pounds', 'Four thousand pounds', 'Six thousand pounds', 'Nothing'], a: 1,
    why: { en: 'He answers "Four thousand pounds."', ar: 'بيجاوب "أربع آلاف جنيه".' } },
  { id: 'q4', q: 'What is Hana saving for?', o: ['A car', 'A course', 'A phone', 'A flat'], a: 1,
    why: { en: 'She is saving two thousand pounds a month for a course.', ar: 'بتوفر ألفين جنيه في الشهر لكورس.' } },
  { id: 'q5', q: 'What does Amira say about funds?', o: ['A fund is always safer', 'Different funds carry different levels of risk', 'Nobody should invest', 'A fund is better than a bank account'], a: 1,
    why: { en: 'She says it depends, and that different funds carry different levels of risk.', ar: 'بتقول ده بيعتمد، والصناديق مختلفة فيها درجات خطر مختلفة.' } },
  { id: 'q6', q: 'What will Sherif do tonight?', o: ['Open a fund', 'Make a budget', 'Call his accountant', 'Pay off the debt'], a: 1,
    why: { en: 'His last line is "All right, I\'ll make a budget tonight."', ar: 'آخر سطر ليه: "هعمل ميزانية الليلة".' } }
 ]
};

/* ---------- 8. SHADOWING ---------- */
window.SHADOW = {
 audio: 'l8s3-listen.mp3',
 minTakes: 2,
 lines: [
  { id: 's01', who: 'Sherif', slow: 'l8s3-sh-s01-slow.mp3', nat: 'l8s3-sh-s01.mp3', start: 4.77, end: 9.45,
    text: 'I\'m thinking about my bank account, that\'s all.', ar: 'أنا بس بفكر في حسابي في البنك.',
    tip: { en: '"I\'m thinking about": the continuous form for something on your mind now. Keep "that\'s all" light and quick at the end.', ar: '"I\'m thinking about": الصيغة المستمرة لحاجة في دماغك دلوقتي. و"that\'s all" خليها خفيفة وسريعة في الآخر.' } },
  { id: 's02', who: 'Sherif', slow: 'l8s3-sh-s02-slow.mp3', nat: 'l8s3-sh-s02.mp3', start: 11.71, end: 18.43,
    text: 'Last month I splurged on a new phone, and now I\'ve got a debt on my card.', ar: 'الشهر اللي فات صرفت كتير على تليفون جديد، ودلوقتي عليّا دين على الكارت.',
    tip: { en: '"splurged on" takes on plus the thing. "I\'ve got" is the present result of a past action.', ar: '"splurged on" بتاخد on وبعدها الحاجة. و"I\'ve got" نتيجة حاضرة لفعل في الماضي.' } },
  { id: 's03', who: 'Hana', slow: 'l8s3-sh-s03-slow.mp3', nat: 'l8s3-sh-s03.mp3', start: 28.58, end: 34.46,
    text: 'Then you need a budget. Write down your income first, then every expense.', ar: 'يبقى انت محتاج ميزانية. اكتب دخلك الأول، وبعدين كل مصروف.',
    tip: { en: '"Write down" is the phrasal verb: stress "down". The list order carries the meaning, so "first, then" stay clear.', ar: '"Write down" فعل مركب: الشدة على "down". والترتيب هو المعنى، فخلي "first, then" واضحين.' } },
  { id: 's04', who: 'Hana', slow: 'l8s3-sh-s04-slow.mp3', nat: 'l8s3-sh-s04.mp3', start: 40.56, end: 50.16,
    text: 'I\'m saving two thousand pounds a month for a course, and I can still afford a coffee with my friends.', ar: 'أنا بوفر ألفين جنيه في الشهر لكورس، ولسه قادرة أدفع قهوة مع صحابي.',
    tip: { en: '"I can still afford": can plus the base verb, with "still" before it. Keep the long line in two breaths, at the comma.', ar: '"I can still afford": can وبعدها الفعل الأساسي، و"still" قبلهم. خد نفسين في السطر الطويل، عند الفاصلة.' } },
  { id: 's05', who: 'Amira', slow: 'l8s3-sh-s05-slow.mp3', nat: 'l8s3-sh-s05.mp3', start: 66.32, end: 74.88,
    text: 'Different funds carry different levels of risk. Talk to someone who knows before you put money in.', ar: 'الصناديق مختلفة وفيها درجات خطر مختلفة. اتكلم مع حد فاهم قبل ما تحط فلوس.',
    tip: { en: 'Two sentences, two jobs: the first explains, the second advises. Slow down on "levels of risk".', ar: 'جملتين، وظيفتين: الأولى بتشرح والتانية بتنصح. اهدى على "levels of risk".' } },
  { id: 's06', who: 'Sherif', slow: 'l8s3-sh-s06-slow.mp3', nat: 'l8s3-sh-s06.mp3', start: 83.26, end: 89.02,
    text: 'All right, I\'ll make a budget tonight.', ar: 'ماشي، هعمل ميزانية الليلة.',
    tip: { en: '"I\'ll" for a decision made now, in the moment of speaking.', ar: '"I\'ll" لقرار بيتاخد دلوقتي، في لحظة الكلام.' } }
 ],
 src: { en: 'Six lines from this session\'s listening conversation, said by the same three voices. Each line has a natural take and a slow take that splits the line into breath groups. Play the slow take, say the line with it twice, then play the natural take and match its rhythm.', ar: 'ستة سطور من محادثة الاستماع بتاعة الجلسة دي، بنفس التلات أصوات. كل سطر ليه تسجيل طبيعي وتسجيل بطيء بيقسم السطر لمجموعات نفس. شغّل البطيء وقول السطر معاه مرتين، وبعدين شغّل الطبيعي وطابق إيقاعه.' }
};

/* ---------- 10. PREP: before Session 4, Health & Fitness ---------- */
window.PREP = {
 title: { en: 'Before Session 4: health and fitness', ar: 'قبل الجلسة 4: الصحة واللياقة' },
 next: 'session',
 pass: 0.75,
 marks: ['goal', 'stamina', 'injury', 'recover', 'stretch', 'workout', 'diet', 'nutrition', 'consistency', 'burn out'],
 errorNote: { en: 'Two things to watch. First, injury is the noun and injured is the adjective: he had an injury, his knee was injured. Second, recover takes from: he recovered from the injury, not he recovered the injury.', ar: 'خد بالك من حاجتين. الأول، injury اسم وinjured صفة: he had an injury و his knee was injured. والتاني، recover بتاخد from: he recovered from the injury، مش he recovered the injury.' },
 vocab: [
  { en: 'goal', ar: 'هدف', pct: 100, ex: 'My goal is to run five kilometres without stopping.', def: 'Something you are working towards.', src: 'session' },
  { en: 'stamina', ar: 'تحمّل', pct: 92, ex: 'His stamina is better than it was last month.', def: 'The strength to keep going for a long time.', src: 'session' },
  { en: 'injury', ar: 'إصابة', pct: 84, ex: 'It was a small injury, so he rested for four days.', def: 'Damage to your body from an accident or too much exercise.', src: 'session' },
  { en: 'recover', ar: 'يتعافى', pct: 76, ex: 'He recovered from the injury in a week.', def: 'To become healthy again after being ill or hurt.', src: 'session' },
  { en: 'stretch', ar: 'يتمدّد', pct: 68, ex: 'He stretches before every workout.', def: 'To move your arms and legs so your muscles are ready.', src: 'session' },
  { en: 'workout', ar: 'تمرين', pct: 60, ex: 'The first workout was twenty minutes.', def: 'A period of exercise.', src: 'session' },
  { en: 'diet', ar: 'نظام غذائي', pct: 52, ex: 'He changed his diet and ate more vegetables.', def: 'The food you usually eat.', src: 'session' },
  { en: 'nutrition', ar: 'تغذية', pct: 44, ex: 'Nutrition matters as much as training.', def: 'The food your body needs to be healthy.', src: 'session' },
  { en: 'consistency', ar: 'الاستمرارية', pct: 36, ex: 'Consistency beats one hard week and then a month off.', def: 'Doing something regularly, again and again.', src: 'session' },
  { en: 'burn out', ar: 'ينهار من الإرهاق', pct: 28, ex: 'He learned to stop before he burned out.', def: 'To become too tired to continue.', src: 'session' }
 ],
 readingTitle: { en: 'A new conversation with the words for Session 4', ar: 'محادثة جديدة بكلمات الجلسة 4' },
 readQ: { id: 'read1', q: 'Where does this conversation happen?', o: ['In the corridor of the building, near the small gym', 'In a restaurant', 'At the office', 'In a hospital'], a: 0,
   why: { en: 'Nour meets Karim in the corridor of their apartment building, near the small ground-floor gym.', ar: 'نور قابلت كريم في طرقة العمارة، جنب الجيم الصغير في الدور الأرضي.' } },
 dialoguePending: false,
 dialogue: [
  { who: 'Nour', audio: 'l8s3-prep-3a-01.mp3', text: 'You\'re back from the gym late again. Is the new membership worth it?', ar: 'راجع من الجيم متأخر تاني. العضوية الجديدة تستاهل؟' },
  { who: 'Karim', audio: 'l8s3-prep-3a-02.mp3', text: 'Yes, it\'s the only thing that\'s working. My goal is to run five kilometres without stopping.', ar: 'أيوه، هي الحاجة الوحيدة اللي ماشية. هدفي أجري خمسة كيلومتر من غير ما أقف.' },
  { who: 'Nour', audio: 'l8s3-prep-3a-03.mp3', text: 'How\'s your stamina?', ar: 'تحمّلك إيه الأخبار؟' },
  { who: 'Karim', audio: 'l8s3-prep-3a-04.mp3', text: 'Better than last month, but the first week was hard. I did too much and my knee hurt.', ar: 'أحسن من الشهر اللي فات، بس أول أسبوع كان صعب. عملت أكتر من اللازم وركبتي وجعتني.' },
  { who: 'Nour', audio: 'l8s3-prep-3a-05.mp3', text: 'Was it an injury?', ar: 'كانت إصابة؟' },
  { who: 'Karim', audio: 'l8s3-prep-3a-06.mp3', text: 'Not a real one, but I had to recover for four days. Now I stretch before every workout.', ar: 'مش إصابة حقيقية، بس كان لازم أتعافى أربع أيام. دلوقتي بتمدّد قبل كل تمرين.' },
  { who: 'Nour', audio: 'l8s3-prep-3a-07.mp3', text: 'And your diet? Are you eating better?', ar: 'وأكلك؟ بتاكل أحسن؟' },
  { who: 'Karim', audio: 'l8s3-prep-3a-08.mp3', text: 'A bit. My sister says nutrition matters as much as the training, and she\'s right. The habit is the hard part.', ar: 'شوية. أختي بتقول إن التغذية مهمة زي التمرين بالظبط، وهي صح. العادة هي الجزء الصعب.' },
  { who: 'Nour', audio: 'l8s3-prep-3a-09.mp3', text: 'Start small. Consistency beats one hard week and then a month off, and nobody wants to burn out.', ar: 'ابدأ صغير. الاستمرارية أحسن من أسبوع تقيل وبعدين شهر بطالة، ومحدش عايز ينهار من الإرهاق.' },
  { who: 'Karim', audio: 'l8s3-prep-3a-10.mp3', text: 'That\'s what motivates me. The personal trainer says the same thing: progress, not perfection.', ar: 'ده اللي بيحمسني. المدرب الشخصي بيقول نفس الكلام: تقدم، مش كمال.' }
 ],
 quiz: [
  { id: 'q1', q: '"After the run his legs hurt, so he had to ___ for three days."', o: ['recover', 'stretch', 'burn out'], a: 0,
    why: { en: 'Recover means to become healthy again after using your body too much.', ar: 'recover معناها إنك ترجع كويس تاني بعد ما تحمّل جسمك أكتر من اللازم.' } },
  { id: 'q2', q: '"It was only a small ___ , but he stopped training for a week."', o: ['injury', 'stamina', 'consistency'], a: 0,
    why: { en: 'Injury is the noun for damage to your body.', ar: 'injury هي الاسم للضرر في الجسم.' } },
  { id: 'q3', q: '"She runs every morning. Her ___ is much better than last year."', o: ['stamina', 'diet', 'goal'], a: 0,
    why: { en: 'Stamina is the strength to keep going.', ar: 'stamina هي القوة إنك تكمل.' } },
  { id: 'q4', q: '"Don\'t do too much in the first week, or you will ___ ."', o: ['burn out', 'recover', 'stretch'], a: 0,
    why: { en: 'Burn out means to become too tired to continue.', ar: 'burn out معناها إنك تتعب أكتر من قدرتك على إنك تكمل.' } }
 ],
 videoQs: [
  { id: 'vq1', q: 'What was Karim\'s goal?', o: ['To run five kilometres without stopping', 'To lose ten kilos', 'To join a football team', 'To swim every day'], a: 0,
    why: { en: 'The narration says he wanted to run five kilometres.', ar: 'التعليق بيقول إنه كان عايز يجري خمسة كيلومتر.' } },
  { id: 'vq2', q: 'What did the trainer tell him?', o: ['Chase consistency, not intensity', 'Train every day for two hours', 'Stop running and swim instead', 'Buy new shoes'], a: 0,
    why: { en: '"Don\'t chase intensity, chase consistency."', ar: '"Don\'t chase intensity, chase consistency".' } },
  { id: 'vq3', q: 'What happened after two weeks?', o: ['He could run one kilometre, then two', 'He stopped training', 'He changed gyms', 'He ran five kilometres'], a: 0,
    why: { en: 'The narration says he could see progress: one kilometre, then two.', ar: 'التعليق بيقول إنه شاف تقدم: كيلومتر وبعدين اتنين.' } },
  { id: 'vq4', q: 'What did he learn to do when his knee hurt?', o: ['Rest and recover before going back', 'Train through the pain', 'Take painkillers and continue', 'Change his diet'], a: 0,
    why: { en: 'He rested to recover, and learned to stop before he burned out.', ar: 'ارتاح لحد ما يتعافى، واتعلم يقف قبل ما ينهار.' } }
 ],
 video: {
  title: { en: 'Before Session 4: health and fitness', ar: 'قبل الجلسة 4: الصحة واللياقة' },
  file: 'l8s3-prep-s4.mp4',
  length: { en: '55 seconds', ar: '55 ثانية' },
  covers: [
   { en: 'Karim\'s goal and his first month at the gym', ar: 'هدف كريم وأول شهر ليه في الجيم' },
   { en: 'Stamina, injury, rest and consistency', ar: 'التحمّل والإصابة والراحة والاستمرارية' },
   { en: 'The words you need before Session 4', ar: 'الكلمات اللي هتحتاجها قبل الجلسة 4' }
  ]
 },
 wordsAudio: false
};
