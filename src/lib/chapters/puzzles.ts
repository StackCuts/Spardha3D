import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const PUZZLES_MODULES: ChapterTopicModule[] = [
  {
    id: "puzzles-m1",
    shortCode: "M1",
    badge: "मजले व तुलना (Grid)",
    title: {
      mr: "शून्य पाया: मजले (Floors), डबे व तुलनात्मक क्रम कोडी (>, <)",
      semi: "Zero Foundation: Floor/Box Grids & Comparative Ranking Puzzles (>, <)",
      en: "Structured Grid Solving: Floor, Box & Comparison Puzzles",
    },
    summary: {
      mr: "MPSC/TCS चे ५ मजल्यांचे किंवा उंची-गुणांचे कूटप्रश्न वाचताना कधीच डोक्यात सोडवू नका — आधी ठोस (Anchor) अटी जागेवर बसवा आणि नकारात्मक अटी बाजूला लिहा!",
      semi: "Never solve MPSC/TCS puzzles mentally — draw numbered slots first, lock positive Anchor clues immediately, and park negative clues beside the grid.",
      en: "Use fixed-slot grids: place definite anchor clues first, then resolve relative above/below clues.",
    },
    basicTitle: {
      mr: "पद्धत १: 'लगेच वर/खाली' vs 'कुठेतरी वर/खाली' हा फरक",
      semi: "Method 1: 'Immediately Above' vs 'Anywhere Above' Trap",
      en: "Method 1: Adjacent vs Non-Adjacent Positioning",
    },
    basicBody: {
      mr: "'B हा A च्या वर आहे' म्हणजे मधोमध जागा रिकामी असू शकते; पण 'B हा A च्या लगेच वर (Immediately above)' असेल तर दोघांना जोड्यासारखे एकत्र पकडून (AB ब्लॉक) चाला!",
      semi: "'B is above A' allows gaps between them; 'Immediately above' glues [B/A] into one rigid block.",
      en: "Treat immediate neighbors as one connected block before sliding into open grid slots.",
    },
    shortcutTitle: {
      mr: "पद्धत २: तुलनात्मक साखळी (Inequality Chain A > B > C)",
      semi: "Method 2: Inequality Chain & Anchor-Slot Elimination",
      en: "Method 2: Rapid Inequality Chaining",
    },
    shortcutBody: {
      mr: "'P हा Q पेक्षा मोठा, पण R पेक्षा लहान' असे वाक्य दिसताच ताबडतोब एका बाणाने लिहा: R > P > Q. नंतर वेगळे तुकडे जोडून १ ते ५ क्रम क्षणात तयार होतो.",
      semi: "Translate 'P > Q but P < R' instantly to R > P > Q, then merge chains without re-reading the paragraph.",
      en: "Convert verbose sentences into short > chains and merge shared variables.",
    },
    shortcutFormulaLatex:
      "\\text{Positive Anchor} \\to \\text{Block Glue [B/A]} \\to \\text{Eliminate Negative Slots}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): ५ मजल्यांच्या इमारतीत (१ तळ, ५ वर) C हा ३ वर राहतो. E हा C च्या लगेच वर आहे. A सर्वात वर आहे. D हा १ वर नाही, तर मजला २ वर कोण?",
      semi: "Ex (MPSC): In a 5-floor building (1=ground, 5=top), C lives on 3, E is immediately above C, A is at top, D is not on 1. Who lives on floor 2?",
      en: "Ex: 5 floors (1–5). C=3, E immediately above C, A=top, D≠1. Who is on floor 2?",
    },
    exampleAnswer: {
      mr: "मजला २ वर D (५=A, ३=C, C च्या लगेच वर ४=E; D हा १ वर नसल्याने मजला २=D आणि मजला १=B).",
      semi: "Floor 2 = D (5=A, 3=C, 4=E right above C; D ≠ 1 leaves Floor 2 = D and Floor 1 = B).",
      en: "D lives on Floor 2 (5:A, 4:E, 3:C, 2:D, 1:B).",
    },
    examTrap: {
      mr: "'E हा C च्या वर' व 'E हा C च्या लगेच वर' या दोन वाक्यांत गोंधळ करू नका — 'लगेच' म्हणजे मधे एकही मजला नाही!",
      semi: "Never confuse 'above' with 'immediately above' — 'immediately' leaves zero floors in between!",
      en: "Distinguish 'immediately above' (adjacent) from general 'above' (can have gaps).",
    },
  },
  {
    id: "puzzles-m2",
    shortCode: "M2",
    badge: "हातमिळवणी व डोके-पाय",
    title: {
      mr: "हातमिळवणी n(n−1)/2, सामने, भेटवस्तू व प्राणी (डोके–पाय) सूत्रे",
      semi: "Handshakes n(n−1)/2, Gift Exchange n(n−1), Heads–Legs & Truth/Liar Logic",
      en: "Classical Counting Puzzles & Heads–Legs Formula",
    },
    summary: {
      mr: "पोलीस भरती व सरळसेवेचे सर्वाधिक विचारले जाणारे प्रश्न: दोन व्यक्तींमधील एक-वेळची क्रिया (हातमिळवणी/सामने) अर्धी होते, पण परस्पर भेटवस्तू (Gifts) दुप्पट राहतात!",
      semi: "Mutual handshakes/matches count once per pair ⇒ n(n−1)/2, whereas two-way gift exchange gives n(n−1). Animals: 4-Leg = (Legs − 2×Heads)/2!",
      en: "Use n(n−1)/2 for handshakes, n(n−1) for directional gifts, and (L−2H)/2 for 4-legged animals.",
    },
    basicTitle: {
      mr: "पद्धत १: हातमिळवणी vs भेटवस्तू व ४-पायी प्राणी ट्रिक",
      semi: "Method 1: Handshake (/2) vs Gift (no /2) & Heads–Legs Trick",
      en: "Method 1: Pairwise Formulas & Animal Leg Shortcut",
    },
    basicBody: {
      mr: "१) हस्तांदोलन / साखळी सामने = n(n−1)/2. २) प्रत्येकजण दुसऱ्याला १ भेटवस्तू देतो = n(n−1). ३) प्राणी (२-पायी व ४-पायी): जास्त असलेले पाय म्हणजे ४-पायी प्राणी = (एकूण पाय − 2 × डोके) ÷ 2.",
      semi: "1) Handshakes = n(n−1)/2. 2) Gifts = n(n−1). 3) 4-legged count = (Legs − 2×Heads)/2 (no x,y equations!).",
      en: "Avoid simultaneous equations by applying (L − 2H)/2 directly for 4-legged animals.",
    },
    shortcutTitle: {
      mr: "पद्धत २: उलट प्रश्न (६६ हस्तांदोलने ⇒ n?) १५-सेकंद चावी",
      semi: "Method 2: Reverse Handshake Trick (Total = 66 ⇒ n = ?)",
      en: "Method 2: Reverse Handshake Solving",
    },
    shortcutBody: {
      mr: "एकूण हस्तांदोलने H दिली असल्यास आधी 2H काढा (६६ × २ = १३२), आणि लगतच्या दोन संख्यांचा गुणाकार पहा: १२ × ११ = १३२ ⇒ मोठी संख्या १२ हेच उत्तर!",
      semi: "Given H handshakes, double it (2H = 132) and factor into consecutive integers (12 × 11) ⇒ larger factor 12 is n!",
      en: "Double the given handshake total and find two consecutive integers whose product equals 2H.",
    },
    shortcutFormulaLatex:
      "H = \\frac{n(n-1)}{2} \\quad|\\quad G = n(n-1) \\quad|\\quad N_4 = \\frac{L - 2H}{2}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): एका शेतात गायी व कोंबड्या मिळून २० डोकी व ५६ पाय आहेत, तर गायी किती?",
      semi: "Ex (Police Bharti): Cows and hens together have 20 heads and 56 legs. Find the number of cows.",
      en: "Ex: 20 heads and 56 legs (cows + hens). How many cows?",
    },
    exampleAnswer: {
      mr: "८ गायी — सूत्र: गायी = (५६ − २×२०) ÷ २ = १६ ÷ २ = ८ (आणि कोंबड्या = २० − ८ = १२).",
      semi: "8 Cows — Formula: Cows = (56 − 2×20) / 2 = 16 / 2 = 8 (Hens = 20 − 8 = 12).",
      en: "8 cows via (56 − 40)/2 = 8.",
    },
    examTrap: {
      mr: "भेटवस्तू (Gifts) च्या गणितात चुकूनही ÷ 2 करू नका (n(n−1) वापरतात), आणि 'हस्तांदोलने' विचारल्यास नक्की ÷ 2 करा!",
      semi: "Never divide Gifts by 2 (use n(n−1)), and never forget /2 for Handshakes & Matches!",
      en: "Do not confuse handshake n(n−1)/2 with directional gift-exchange n(n−1).",
    },
  },
  {
    id: "puzzles-m3",
    shortCode: "M3",
    badge: "तक्ता व स्तंभालेख DI",
    title: {
      mr: "Data Interpretation (Table & Bar DI) — % वाढ, सरासरी व गुणोत्तर ट्रिक्स",
      semi: "Data Interpretation (Table & Bar Graphs) — % Change, Ratio & Fast Estimation",
      en: "Bar Graph & Table DI Speed Calculations",
    },
    summary: {
      mr: "Talathi (TCS) व MPSC Combine मध्ये Table आणि Bar Graph वर सलग ३–५ प्रश्न येतात. पूर्ण गुणाकार-भागाकार टाळून 'बेस %' आणि 'अंकीय गुणोत्तर' वापरल्यास अख्खा सेट ९० सेकंदांत सुटतो!",
      semi: "TCS Talathi & MPSC feature multi-question Table & Bar DI sets. Skip tedious multiplication by using Base % shifts and simplified ratios.",
      en: "Master Table and Bar DI questions via quick percentage change and direct ratio simplification.",
    },
    basicTitle: {
      mr: "पद्धत १: % वाढ किंवा घट (Base Value कधीच चुकवू नका!)",
      semi: "Method 1: % Increase/Decrease — Choosing the Right Base",
      en: "Method 1: Base Selection in % Change",
    },
    basicBody: {
      mr: "'२०२२ पेक्षा २०२३ मध्ये किती % वाढ?' विचारल्यास २०२२ (जुनी किंमत) नेहमी छेदात (Denominator) येते. याउलट 'A हे B च्या किती %?' विचारल्यास 'च्या' जवळचा B छेदात येतो!",
      semi: "For '% increase from 2022 to 2023', 2022 is ALWAYS the denominator. For 'A is what % of B', B goes in the denominator!",
      en: "Denominator is always the reference ('from' or 'of') value.",
    },
    shortcutTitle: {
      mr: "पद्धत २: तक्त्यातील टक्केवारी व गुणोत्तर झटपट कसे काढावे?",
      semi: "Method 2: Zero-Cutting Ratios & 10% / 1% Mental Splitting",
      en: "Method 2: Mental Ratio Cancellation & 10%/1% Splits",
    },
    shortcutBody: {
      mr: "मोठ्या संख्येचे समान शून्य आधी उडवा (उदा. 4,50,000 : 6,00,000 ⇒ 45 : 60 ⇒ 3 : 4). टक्के काढताना आधी १०% (एक शून्य कमी) व १% (दोन दशांश) पहा — उत्तर ऑप्शनवरून १० सेकंदात कळते!",
      semi: "Cancel common trailing zeros before dividing ratios, and break percentages into 10% + 1% mental chunks.",
      en: "Trim common zeros for instant ratios and use 10%/1% decomposition for quick percentages.",
    },
    shortcutFormulaLatex:
      "\\%\\text{Change} = \\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100 \\quad|\\quad \\%\\text{More} = \\frac{A - B}{B} \\times 100",
    examplePrompt: {
      mr: "उदा. (TCS Talathi DI): एका केंद्रावरील उत्तीर्ण विद्यार्थी २०२२ मध्ये ४० व २०२३ मध्ये ५० झाले, तर २०२३ मधील % वाढ किती?",
      semi: "Ex (TCS Talathi DI): Selected candidates rose from 40 in 2022 to 50 in 2023. Find the % increase.",
      en: "Ex: Value grew from 40 (2022) to 50 (2023). What is the % growth?",
    },
    exampleAnswer: {
      mr: "२५% वाढ — फरक (५० − ४० = १०) ÷ मूळ २०२२ किंमत (४०) × १०० = १/४ × १०० = २५%!",
      semi: "25% increase — Difference (50 − 40 = 10) ÷ Base 2022 (40) × 100 = 25%!",
      en: "25% increase ((10/40) × 100).",
    },
    examTrap: {
      mr: "'२०२२ पेक्षा २०२३ मध्ये किती % वाढ?' विचारल्यास छेदात ५० घेण्याची चूक करू नका — नेहमी जुने वर्ष ४० छेदात येते!",
      semi: "Never divide % growth by the NEW value (50); the OLD base year (40) always goes in the denominator!",
      en: "Keep the reference ('from') value in the denominator when computing % increase.",
    },
  },
  {
    id: "puzzles-m4",
    shortCode: "M4",
    badge: "Pie Chart (360° ↔ 100%)",
    title: {
      mr: "Pie Chart DI — अंश ↔ टक्केवारी (1% = 3.6°) व थेट फरक काढण्याची जादू",
      semi: "Pie Chart DI — Degree ↔ Percentage Key (1% = 3.6°) & Direct Sector-Diff Shortcut",
      en: "Pie Chart Data Interpretation Shortcuts",
    },
    summary: {
      mr: "संपूर्ण वर्तुळ म्हणजे ३६०° किंवा १००%! म्हणून १% = ३.६° आणि १०% = ३६° ही एकच चावी पाठ ठेवा — MPSC चा कोणताही Pie Chart प्रश्न ५ सेकंदांत सुटतो!",
      semi: "Full circle = 360° = 100%, so 1% = 3.6° and 10% = 36°. Memorize multiples of 18° (5%) and 36° (10%) to convert sectors instantly!",
      en: "Convert angles using 36° = 10% and compute sector differences from Δθ before multiplying by Total.",
    },
    basicTitle: {
      mr: "पद्धत १: सुवर्ण कोन तक्ता (18° = 5%, 36° = 10%, 72° = 20%, 90° = 25%)",
      semi: "Method 1: Golden Degree–Percent Table (36°=10%, 54°=15%, 72°=20%, 90°=25%, 108°=30%)",
      en: "Method 1: Instant Degree-to-Fraction Conversions",
    },
    basicBody: {
      mr: "३६° = १०% (१/१०) | ५४° = १५% (३/२०) | ७२° = २०% (१/५) | ९०° = २५% (१/४) | १०८° = ३०% (३/१०) | १४४° = ४०% (२/५). १८ चा पाढा आला की टक्केवारी तोंडपाठ निघते!",
      semi: "Simply divide degrees by 3.6 (or use 18°=5%): 36°→10%, 54°→15%, 72°→20%, 90°→25%, 108°→30%, 144°→40%!",
      en: "Divide central angle by 3.6 to obtain exact % share.",
    },
    shortcutTitle: {
      mr: "पद्धत २: दोन क्षेत्रांच्या खर्चातील फरक काढताना स्वतंत्र रुपये काढू नका!",
      semi: "Method 2: Never Convert Both Sectors Separately — Subtract Angles First!",
      en: "Method 2: Direct Angle-Difference Shortcut (Δθ / 360° × Total)",
    },
    shortcutBody: {
      mr: "शिक्षण (90°) आणि प्रवास (54°) मधील फरक विचारल्यास आधी कोन वजा करा: 90° − 54° = 36° (म्हणजे थेट 10% किंवा 1/10)! एकाच भागाकाराने ५ सेकंदात उत्तर येते.",
      semi: "To find the difference between two sectors (90° vs 54°), take Δθ = 36° = 10% first, then take 10% of Total in one step!",
      en: "Always compute Δθ or Δ% first, then apply once to the total budget.",
    },
    shortcutFormulaLatex:
      "1\\% = 3.6^\\circ \\quad|\\quad 10\\% = 36^\\circ \\quad|\\quad \\Delta\\text{Value} = \\frac{\\theta_1 - \\theta_2}{360^\\circ} \\times \\text{Total}",
    examplePrompt: {
      mr: "उदा. (MPSC Pie DI): एका कुटुंबाचे मासिक उत्पन्न ₹४०,००० आहे. शिक्षण 90° व प्रवास 54° असल्यास, या दोन्हींमधील खर्चाचा फरक किती?",
      semi: "Ex (MPSC Pie DI): Total monthly budget is ₹40,000. Education is 90° and Travel is 54°. Find the spending difference.",
      en: "Ex: Total = ₹40,000. Education = 90°, Travel = 54°. Find the difference in rupees.",
    },
    exampleAnswer: {
      mr: "₹४,००० — कोन फरक Δθ = 90° − 54° = 36° (म्हणजे १०% किंवा १/१०) ⇒ ₹४०,००० चा १/१० = ₹४,०००!",
      semi: "₹4,000 — Angle diff Δθ = 90° − 54° = 36° (= 10% = 1/10) ⇒ 10% of ₹40,000 = ₹4,000!",
      en: "₹4,000 via (36°/360°) × 40,000.",
    },
    examTrap: {
      mr: "Pie Chart मधल्या कोनाला (उदा. 72°) चुकूनही थेट 72% मानू नका — नेहमी ३.६ ने भागा किंवा 36° = 10% वापरा!",
      semi: "Never treat Pie angles directly as % (72° is NOT 72% — divide by 3.6° to get 20%)!",
      en: "Always convert sector angles using 1% = 3.6° before reading percentages.",
    },
  },
];

export const PUZZLES_GAME_DECK: ChapterGameDeck = {
  chapterId: "puzzles",
  chapterTitle: {
    mr: "कूटप्रश्न व Data Interpretation (Puzzles + DI)",
    semi: "Logical Puzzles & Data Interpretation Arena",
    en: "Logical Puzzles & DI Sprint",
  },
  sprintSubtitle: {
    mr: "मजले, तुलना, हातमिळवणी, डोके-पाय, Bar DI व Pie 360° — ६० सेकंद रॅपिड फायर!",
    semi: "60-sec sprint across Floor Grids, Handshakes, Heads-Legs & Pie/Bar DI!",
    en: "Test puzzle & DI speed under exam timer pressure.",
  },
  matchSubtitle: {
    mr: "कूटप्रश्न सूत्रे आणि Pie Chart कोन ↔ टक्केवारी अचूक जोड्या जुळवा!",
    semi: "Match Puzzle Formulas & Pie Angle–Percent Conversions!",
    en: "Pair puzzle equations and Pie degrees with exact percentages.",
  },
  sprintCards: [
    {
      id: "pz-s1",
      prompt: {
        mr: "५ मजल्यांत (१–५): C हा ३ वर, E हा C च्या लगेच वर, A सर्वात वर (५). जर D हा १ वर नाही, तर मजला २ वर कोण?",
        semi: "5 floors (1–5): C=3, E immediately above C, A=5. If D ≠ 1, who is on floor 2?",
        en: "Floors 1–5: C=3, E right above C, A=5, D≠1. Who lives on floor 2?",
      },
      options: [
        { label: "D", correct: true },
        { label: "B", correct: false },
        { label: "E", correct: false },
        { label: "C", correct: false },
      ],
      hint: {
        mr: "५=A, ४=E, ३=C बसल्यावर १ व २ उरतात. D हा १ वर नाही ⇒ D = २!",
        semi: "5=A, 4=E, 3=C leaves 1 & 2. Since D ≠ 1, Floor 2 = D.",
        en: "Only slots 1 and 2 remain; D ≠ 1 puts D on 2.",
      },
    },
    {
      id: "pz-s2",
      prompt: {
        mr: "P पेक्षा Q मोठा आहे पण R पेक्षा लहान; S हा R पेक्षा मोठा पण T पेक्षा लहान आहे. तर सर्वात लहान कोण?",
        semi: "Q > P but Q < R; S > R but S < T. Who is the smallest?",
        en: "Q > P, Q < R, T > S > R. Find the smallest person.",
      },
      promptLatex: "T > S > R > Q > P",
      options: [
        { label: "P", correct: true },
        { label: "Q", correct: false },
        { label: "R", correct: false },
        { label: "S", correct: false },
      ],
      hint: {
        mr: "साखळी जुळवा: T > S > R > Q > P ⇒ सर्वात लहान P!",
        semi: "Full order: T > S > R > Q > P ⇒ P is smallest.",
        en: "Combine R > Q > P with T > S > R.",
      },
    },
    {
      id: "pz-s3",
      prompt: {
        mr: "एका मीटिंगमध्ये १० जणांनी प्रत्येकाशी एकेकदा हस्तांदोलन (Handshake) केले, तर एकूण किती हस्तांदोलने झाली?",
        semi: "In a room of 10 people, everyone shakes hands with everyone else once. Total handshakes?",
        en: "How many unique handshakes occur among 10 people?",
      },
      promptLatex: "H = \\frac{10 \\times 9}{2}",
      options: [
        { label: "45", correct: true },
        { label: "90", correct: false },
        { label: "55", correct: false },
        { label: "40", correct: false },
      ],
      hint: {
        mr: "H = n(n−1)/2 = (10 × 9)/2 = 45!",
        semi: "10 × 9 / 2 = 45.",
        en: "Use n(n−1)/2 = 10 × 9 / 2 = 45.",
      },
    },
    {
      id: "pz-s4",
      prompt: {
        mr: "एका साखळी स्पर्धेत प्रत्येक संघाने इतर प्रत्येक संघाशी १ सामना खेळला. एकूण ६६ सामने झाले, तर एकूण संघ किती होते?",
        semi: "Every team plays every other team once. If 66 matches were played, how many teams participated?",
        en: "In a round-robin tournament of 66 matches, find the number of teams.",
      },
      promptLatex: "\\frac{n(n-1)}{2} = 66",
      options: [
        { label: "12", correct: true },
        { label: "11", correct: false },
        { label: "13", correct: false },
        { label: "10", correct: false },
      ],
      hint: {
        mr: "२ × ६६ = १३२ = १२ × ११ ⇒ मोठी संख्या १२ संघ!",
        semi: "2 × 66 = 132 = 12 × 11 ⇒ n = 12 teams!",
        en: "Double 66 to get 132 = 12 × 11, so n = 12.",
      },
    },
    {
      id: "pz-s5",
      prompt: {
        mr: "दिवाळीत ८ मित्रांनी एकमेकांना प्रत्येकी १ भेटवस्तू (Gift) दिली, तर एकूण किती भेटवस्तू वाटल्या गेल्या?",
        semi: "8 friends each give 1 gift to every other friend. Total gifts exchanged?",
        en: "8 friends exchange 1 gift each with everyone else. Total gifts?",
      },
      promptLatex: "G = n(n-1)",
      options: [
        { label: "56", correct: true },
        { label: "28", correct: false },
        { label: "64", correct: false },
        { label: "48", correct: false },
      ],
      hint: {
        mr: "भेटवस्तूंमध्ये दोन्हीकडून गणती होते ⇒ ८ × ७ = ५६ (२ ने भागायचे नाही!).",
        semi: "Gifts are directional (do NOT divide by 2): 8 × 7 = 56!",
        en: "Apply n(n−1) = 8 × 7 = 56.",
      },
    },
    {
      id: "pz-s6",
      prompt: {
        mr: "गायी व कोंबड्या मिळून २० डोकी आणि ५६ पाय आहेत, तर गायी (४-पायी) किती?",
        semi: "Cows and hens total 20 heads and 56 legs. How many cows are there?",
        en: "20 heads, 56 legs among cows and hens. Count the cows.",
      },
      promptLatex: "N_4 = \\frac{56 - 2(20)}{2}",
      options: [
        { label: "8", correct: true },
        { label: "12", correct: false },
        { label: "10", correct: false },
        { label: "6", correct: false },
      ],
      hint: {
        mr: "गायी = (56 − 40) ÷ 2 = 16 ÷ 2 = 8!",
        semi: "(56 − 2×20) / 2 = 16 / 2 = 8 cows.",
        en: "(56 − 40)/2 = 8.",
      },
    },
    {
      id: "pz-s7",
      prompt: {
        mr: "अ, ब, क यांपैकी एक चोर आहे व फक्त चोर खोटे बोलतो. अ: 'क चोर नाही.' ब: 'मी चोर नाही.' क: 'ब चोर आहे.' तर चोर कोण?",
        semi: "Among A, B, C only the thief lies. A: 'C is not the thief.' B: 'I am not the thief.' C: 'B is the thief.' Who is the thief?",
        en: "Only the thief lies: A says C isn't thief; B says B isn't thief; C says B is thief. Who is guilty?",
      },
      options: [
        { label: "ब (B)", correct: true },
        { label: "अ (A)", correct: false },
        { label: "क (C)", correct: false },
        { label: "माहिती अपुरी", correct: false },
      ],
      hint: {
        mr: "ब चोर मानल्यास: ब खोटे बोलतो (मी चोर नाही) व अ आणि क दोघेही खरे ठरतात — १ च खोटारडा अट पूर्ण!",
        semi: "Assume B is thief: B lies, while A ('C is not thief') and C ('B is thief') both tell the truth!",
        en: "Only B being the thief produces exactly one liar.",
      },
    },
    {
      id: "pz-s8",
      prompt: {
        mr: "Bar DI: २०२२ मध्ये विक्री ४० लाख व २०२३ मध्ये ५० लाख झाली, तर २०२३ मध्ये किती % वाढ झाली?",
        semi: "Bar DI: Sales rose from 40 lakh (2022) to 50 lakh (2023). Find % increase.",
        en: "Bar DI: Sales increased from 40 to 50. Find percentage rise.",
      },
      promptLatex: "\\frac{50 - 40}{40} \\times 100",
      options: [
        { label: "25%", correct: true },
        { label: "20%", correct: false },
        { label: "10%", correct: false },
        { label: "30%", correct: false },
      ],
      hint: {
        mr: "फरक १० ÷ मूळ संख्या ४० × १०० = २५% (५० घ्यायचे नाही!).",
        semi: "Base is 40 (old year): 10 / 40 × 100 = 25%.",
        en: "10 / 40 = 1/4 = 25%.",
      },
    },
    {
      id: "pz-s9",
      prompt: {
        mr: "Pie Chart DI: एका वर्तुळ आलेखात 'अन्न' विभागाचा कोन 72° आहे, तर अन्नावरील खर्च एकूण खर्चाच्या किती %?",
        semi: "Pie DI: Food sector angle is 72°. What percentage of total budget is Food?",
        en: "Pie Chart: Convert 72° sector angle to percentage.",
      },
      promptLatex: "\\frac{72^\\circ}{360^\\circ} \\times 100",
      options: [
        { label: "20%", correct: true },
        { label: "25%", correct: false },
        { label: "18%", correct: false },
        { label: "15%", correct: false },
      ],
      hint: {
        mr: "३६° = १०% ⇒ ७२° = २०% (किंवा ७२ ÷ ३.६ = २०%).",
        semi: "36° = 10%, so 72° = 20%!",
        en: "72 / 360 = 1/5 = 20%.",
      },
    },
    {
      id: "pz-s10",
      prompt: {
        mr: "Pie DI: एकूण बजेट ₹४०,०००. शिक्षण 90° व प्रवास 54° असल्यास, या दोन्हींमधील खर्चाचा फरक किती रुपये?",
        semi: "Pie DI: Total = ₹40,000. Education = 90°, Travel = 54°. Find difference in rupees.",
        en: "Total ₹40,000: difference between 90° and 54° sectors?",
      },
      promptLatex: "\\frac{90^\\circ - 54^\\circ}{360^\\circ} \\times 40000",
      options: [
        { label: "₹4,000", correct: true },
        { label: "₹3,600", correct: false },
        { label: "₹6,000", correct: false },
        { label: "₹10,000", correct: false },
      ],
      hint: {
        mr: "आधी कोन वजा करा: 90° − 54° = 36° = 10%. ₹40,000 चे 10% = ₹4,000!",
        semi: "Δθ = 90° − 54° = 36° = 10% of ₹40,000 = ₹4,000!",
        en: "36° is 1/10 of 360° ⇒ 1/10 × 40,000 = ₹4,000.",
      },
    },
  ],
  matchRounds: [
    {
      id: "pz-match-1",
      title: {
        mr: "राउंड १: कूटप्रश्न व DI ची मुख्य सूत्रे जुळवा",
        semi: "Round 1: Match Puzzle & DI Core Formulas",
        en: "Round 1: Match Puzzle & DI Rules",
      },
      pairs: [
        {
          id: "pzp1",
          left: "हस्तांदोलन / साखळी सामने (Handshakes)",
          rightLatex: "\\frac{n(n-1)}{2}",
        },
        {
          id: "pzp2",
          left: "परस्पर भेटवस्तू वाटप (Gift Exchange)",
          rightLatex: "n(n-1)",
        },
        {
          id: "pzp3",
          left: "४-पायी प्राणी (डोके H, पाय L)",
          rightLatex: "\\frac{L - 2H}{2}",
        },
        {
          id: "pzp4",
          left: "टक्केवारी वाढ (Bar / Table DI)",
          rightLatex: "\\frac{\\text{New} - \\text{Old}}{\\text{Old}} \\times 100",
        },
      ],
    },
    {
      id: "pz-match-2",
      title: {
        mr: "राउंड २: Pie Chart कोन (Degrees) ↔ टक्केवारी व अपूर्णांक",
        semi: "Round 2: Match Pie Angles to % & Fractions",
        en: "Round 2: Pie Angle Conversions",
      },
      pairs: [
        {
          id: "pzp5",
          left: "Pie Chart कोन: 36°",
          rightLatex: "10\\% = \\frac{1}{10}",
        },
        {
          id: "pzp6",
          left: "Pie Chart कोन: 54°",
          rightLatex: "15\\% = \\frac{3}{20}",
        },
        {
          id: "pzp7",
          left: "Pie Chart कोन: 72°",
          rightLatex: "20\\% = \\frac{1}{5}",
        },
        {
          id: "pzp8",
          left: "Pie Chart कोन: 90°",
          rightLatex: "25\\% = \\frac{1}{4}",
        },
      ],
    },
  ],
};
