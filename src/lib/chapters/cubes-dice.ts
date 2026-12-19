import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const CUBES_DICE_MODULES: ChapterTopicModule[] = [
  {
    id: "cubes-dice-m1",
    shortCode: "M1",
    badge: "मानक vs सामान्य फासा",
    title: {
      mr: "शून्य पाया: मानक (Standard) विरुद्ध सामान्य फासा (General Dice) ओळख",
      semi: "Zero Foundation: Standard Dice (Sum=7) vs General Dice Test",
      en: "Standard vs General Dice Classification",
    },
    summary: {
      mr: "प्रत्येक फाश्यावर ७ मधून वजा करण्याची घाई करू नका! आधी शेजारी दिसणाऱ्या कोणत्याही दोन अंकांची बेरीज ७ होते का ते पहा — नसेल तरच तो मानक फासा!",
      semi: "Never subtract from 7 blindly! First check if any two visible adjacent faces add up to 7: if NO pair sums to 7, it is Standard Dice.",
      en: "Verify adjacent sums first: Standard Dice has opposite sums equal to 7 and zero adjacent sums equal to 7.",
    },
    basicTitle: {
      mr: "पद्धत १: मानक फासा नियम (1↔6, 2↔5, 3↔4)",
      semi: "Method 1: Standard Dice Opposite Sum = 7",
      en: "Method 1: Fixed Standard Dice Pairs",
    },
    basicBody: {
      mr: "आपल्या घरच्या लुडो/सापशिडीच्या फाश्यावर नेहमी विरुद्ध बाजूंची बेरीज ७ असते: १ विरुद्ध ६, २ विरुद्ध ५ आणि ३ विरुद्ध ४. वरील 3D फासा फिरवून पहा — ४ आणि ३ कधीच शेजारी येत नाहीत!",
      semi: "On a standard Ludo die, opposite pairs always sum to 7: 1↔6, 2↔5, 3↔4. Spin the 3D die above — 4 and 3 never touch!",
      en: "Opposite faces always sum to 7 on a standard die: (1,6), (2,5), (3,4).",
    },
    shortcutTitle: {
      mr: "पद्धत २: ५-सेकंद ओळख चाचणी (Adjacent Sum = 7 Trap Check)",
      semi: "Method 2: 5-Second Adjacent Sum = 7 Detector",
      en: "Method 2: Instant Adjacent-Pair Test",
    },
    shortcutBody: {
      mr: "दिसणाऱ्या ३ अंकांच्या जोड्या करून बेरीज पहा (उदा. 4, 3, 2 ⇒ 4 + 3 = 7!). जर बेरीज ७ आली तर तो सामान्य फासा आहे; तिथे 7 − x चालत नाही!",
      semi: "Add pairs among the 3 visible faces (e.g., 4, 3, 2 has 4 + 3 = 7). Any sum of 7 proves General Dice — never use 7 − x!",
      en: "If any two visible faces sum to 7, it is a General Dice and 7 − x is invalid.",
    },
    shortcutFormulaLatex:
      "\\text{Standard: } \\text{Opp Sum} = 7 \\quad|\\quad \\text{Adj Sum} = 7 \\Rightarrow \\text{General}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): एका एकट्या फाश्यावर समोर २, वर ६ आणि उजवीकडे ४ दिसत असेल, तर ६ च्या विरुद्ध कोणता अंक असेल?",
      semi: "Ex (Police Bharti): One die shows 2, 6, and 4 on visible faces. Which number lies opposite 6?",
      en: "Ex: Visible faces are 2, 6, 4. Find the number opposite 6.",
    },
    exampleAnswer: {
      mr: "१ — शेजारील बेरजा (2+6=8, 6+4=10, 2+4=6) पैकी एकही ७ नाही ⇒ मानक फासा ⇒ 7 − 6 = 1!",
      semi: "1 — Adjacent sums (8, 10, 6) are not 7 ⇒ Standard Dice ⇒ 7 − 6 = 1!",
      en: "1 (no adjacent pair sums to 7, so 7 − 6 = 1).",
    },
    examTrap: {
      mr: "फक्त १ चित्र पाहूनच लगेच 7 − x लावण्यापूर्वी २ सेकंदात ३ बेरजा नक्की तपासा (उदा. 5 व 2 शेजारी असतील तर ते विरुद्ध नाहीत!).",
      semi: "Always check the 3 adjacent pair sums first before applying 7 − x on a single-die figure!",
      en: "Never assume Standard Dice without checking all three visible adjacent sums.",
    },
  },
  {
    id: "cubes-dice-m2",
    shortCode: "M2",
    badge: "१ व २ समान अंक ट्रिक",
    title: {
      mr: "एकाच फाश्याच्या दोन/तीन स्थिती — Clockwise नियम व २-समान अंक नियम",
      semi: "Multiple Dice Views — 1-Common Clockwise Rule & 2-Common Elimination",
      en: "Multi-View Dice Rules (1-Common & 2-Common Faces)",
    },
    summary: {
      mr: "सामान्य फाश्याच्या २ आकृत्या दिल्यावर फक्त 'किती अंक समान आहेत?' हे मोजा: १ अंक समान असेल तर Clockwise फिरवा; २ अंक समान असतील तर उरलेले २ थेट विरुद्ध!",
      semi: "Given 2 views of a die, count common faces: 1 common face ⇒ rotate Clockwise from it; 2 common faces ⇒ remaining 2 faces are strictly opposite!",
      en: "Count shared numbers between two views to pick either Clockwise Rotation (1 common) or Direct Pair (2 common).",
    },
    basicTitle: {
      mr: "पद्धत १: १ अंक समान नियम (Clockwise ↻ मांडणी)",
      semi: "Method 1: 1-Common-Face Clockwise Rule",
      en: "Method 1: Clockwise Alignment Rule",
    },
    basicBody: {
      mr: "दोन्ही फाश्यांत फक्त एकच अंक समान (समजा २) असेल, तर २ पासून घड्याळाच्या काट्याच्या दिशेने ३-३ अंक एकाखाली एक लिहा. समान अंकाच्या विरुद्ध उरलेला गायब अंक असतो!",
      semi: "List 3 faces clockwise starting from the single common number in both views; stacked columns give all opposite pairs, and the missing 6th number goes opposite the common face!",
      en: "Write both views clockwise starting at the shared number; aligned positions are opposite.",
    },
    shortcutTitle: {
      mr: "पद्धत २: २ अंक समान नियम (5-Sec Elimination)",
      semi: "Method 2: 2-Common-Face Direct Opposite Trick",
      en: "Method 2: Two-Common-Faces Shortcut",
    },
    shortcutBody: {
      mr: "दोन फाश्यांवर कोणतेही दोन अंक समान दिसले (उदा. 1 आणि 4 दोन्हीत आहेत), तर दोन्ही चित्रांतील उरलेले एकमेव अंक (6 आणि 2) तात्काळ एकमेकांच्या विरुद्ध ठरतात!",
      semi: "When two numbers match across two views (say 1 & 4), simply cancel them — the two leftover numbers (e.g., 6 and 2) are opposite!",
      en: "If two faces match in two views, the remaining unmatched faces are directly opposite.",
    },
    shortcutFormulaLatex:
      "1\\text{ Common}: \\text{Clockwise } (A\\to B\\to C) \\quad|\\quad 2\\text{ Common}: \\text{Leftover}_1 \\leftrightarrow \\text{Leftover}_2",
    examplePrompt: {
      mr: "उदा. (MPSC/TCS): दोन स्थितींत घडीच्या दिशेने क्रम (2 → 4 → 3) आणि (2 → 5 → 6) असल्यास, ३ च्या विरुद्ध कोणता अंक?",
      semi: "Ex (MPSC/TCS): Two views list clockwise sequences (2 → 4 → 3) and (2 → 5 → 6). What is opposite 3?",
      en: "Ex: Clockwise views (2→4→3) and (2→5→6). Which face is opposite 3?",
    },
    exampleAnswer: {
      mr: "६ — समान अंक २ खाली २ ठेवून: (2 → 4 → 3) व (2 → 5 → 6) ⇒ 4↔5, 3↔6 आणि 2↔1!",
      semi: "6 — Aligning clockwise from 2 gives 4↔5, 3↔6, and missing 1↔2!",
      en: "6 (from aligned clockwise triplets 2→4→3 and 2→5→6).",
    },
    examTrap: {
      mr: "१ अंक समान असताना एका फाश्यावर Clockwise आणि दुसऱ्यावर Anti-Clockwise फिरवू नका — दोन्ही चित्रांवर सारखीच दिशा ठेवा!",
      semi: "Always rotate BOTH dice views in the SAME direction (both clockwise) from the common face!",
      en: "Mixing clockwise on view 1 with counter-clockwise on view 2 reverses the answer.",
    },
  },
  {
    id: "cubes-dice-m3",
    shortCode: "M3",
    badge: "उघडलेला फासा (Net)",
    title: {
      mr: "उघडलेला फासा (Open Cube Net) — एक सोडून एक नियम व चूक ओळखणे",
      semi: "Open Cube Nets — Alternate-Face Opposite Rule & Illegal Fold Check",
      en: "Unfolded Cube Nets & Valid Fold Detection",
    },
    summary: {
      mr: "कागदाचा उघडलेला फासा (Net) दुमडल्यावर कसा दिसेल हे विचारल्यास वरील 3D Net पहा: सरळ रेषेत 'एक सोडून एक' चौरस विरुद्ध असतात आणि विरुद्ध पृष्ठभाग कधीच शेजारी येत नाहीत!",
      semi: "In an open cube net, skip one square along any straight strip to find opposite faces! When folded, opposite pairs can NEVER appear adjacent in a 3D view.",
      en: "Alternate tiles in a straight net strip fold opposite each other; eliminate options showing opposites together.",
    },
    basicTitle: {
      mr: "पद्धत १: सरळ पट्टीत 'एक सोडून एक' (Alternate Pair) नियम",
      semi: "Method 1: Skip-One Rule Along Straight Net Strips",
      en: "Method 1: Alternate-Square Pairing",
    },
    basicBody: {
      mr: "जर उभ्या रांगेत क्रमाने 2 — 1 — 5 — 6 असतील, तर एक घर सोडून: 2 ↔ 5 आणि 1 ↔ 6 विरुद्ध! आणि उरलेल्या डाव्या-उजव्या बाजू (3 ↔ 4) एकमेकांच्या विरुद्ध होतात.",
      semi: "In a 4-square strip 2—1—5—6, alternate faces pair opposite: 2↔5 and 1↔6. Remaining side wings (3↔4) automatically fold opposite!",
      en: "Skip one tile along straight lines (2↔5, 1↔6); remaining wings pair up (3↔4).",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'विरुद्ध जोडी शेजारी नको' पर्याय उडवणे",
      semi: "Method 2: Eliminate Options Showing Opposite Faces Together",
      en: "Method 2: Adjacent-Opposite Contradiction Check",
    },
    shortcutBody: {
      mr: "चार उत्तरांपैकी ज्या फाश्यावर (1, 6) किंवा (2, 5) किंवा (3, 4) एकत्र शेजारी दिसतील, तो पर्याय १ सेकंदात बाद करा — उरलेला एकमेव पर्याय योग्य असतो!",
      semi: "Reject any 3D option where an opposite pair (1&6, 2&5, or 3&4) appears side by side — the sole surviving option is correct!",
      en: "Any folded option showing two opposite symbols simultaneously is invalid.",
    },
    shortcutFormulaLatex:
      "\\text{Strip } A\\text{–}B\\text{–}C\\text{–}D \\implies A \\leftrightarrow C,\\; B \\leftrightarrow D",
    examplePrompt: {
      mr: "उदा. (TCS Talathi): उघडलेल्या फाश्यात विरुद्ध जोड्या (1↔6, 2↔5, 3↔4) असल्यास, (1, 2, 3) आणि (1, 6, 3) पैकी कोणता फासा शक्य नाही?",
      semi: "Ex (TCS Talathi): With opposite pairs (1↔6, 2↔5, 3↔4), why is view (1, 6, 3) impossible?",
      en: "Ex: Given opposites 1↔6, 2↔5, 3↔4, can (1, 6, 3) be folded from this net?",
    },
    exampleAnswer: {
      mr: "(1, 6, 3) अशक्य — कारण १ आणि ६ विरुद्ध आहेत, ते कधीच एका कोपऱ्याजवळ शेजारी दिसू शकत नाहीत!",
      semi: "(1, 6, 3) is impossible — opposite faces 1 & 6 can never be adjacent!",
      en: "(1, 6, 3) is impossible because 1 and 6 are opposite faces.",
    },
    examTrap: {
      mr: "Z-आकाराच्या सरकलेल्या Net मध्ये एक घर बाजूला सरकले तरी विरुद्ध नियम बदलत नाही — ३ ही जोड्या आधी लिहून मगच पर्याय तपासा.",
      semi: "Write down all 3 opposite pairs cleanly BEFORE checking the 4 option dice figures!",
      en: "List all three opposite pairs first before scanning multiple-choice dice figures.",
    },
  },
  {
    id: "cubes-dice-m4",
    shortCode: "M4",
    badge: "रंगीत घन कापणे (n³)",
    title: {
      mr: "रंगीत घन कापण्याची ४ जादूची सूत्रे (३, २, १ व ० बाजू रंगलेले छोटे घन)",
      semi: "Painted Cube Cuts (n×n×n) — 3-Face, 2-Face, 1-Face & 0-Face Formulas",
      en: "Painted Cube Cutting Formulas",
    },
    summary: {
      mr: "मोठ्या रंगीत घनाचे समान भाग n = मोठ्या बाजूची लांबी ÷ लहान तुकड्याची लांबी काढल्यावर, कोपरे (8), कडा (12), पृष्ठभाग (6) आणि गाभा (1) ही ४ सूत्रे अचूक उत्तर देतात!",
      semi: "Compute n = Big Side / Cut Side first, then map corners (3-face = 8), edges (2-face), face centers (1-face), and hidden core (0-face)!",
      en: "Once n = Big/Small is known, evaluate 8, 12(n−2), 6(n−2)², and (n−2)³ instantly.",
    },
    basicTitle: {
      mr: "पद्धत १: घनाचे ४ भाग समजून घ्या (3D रंगावरून पहा!)",
      semi: "Method 1: Corner = 3, Edge = 2, Center = 1, Core = 0",
      en: "Method 1: Geometric Meaning of Each Formula",
    },
    basicBody: {
      mr: "वरील 3D कापलेला घन पहा: लाल कोपरे नेहमी ८ च असतात (३ बाजू रंगलेल्या); पिवळ्या कडा १२ असल्याने २-बाजू = 12(n−2); हिरवे मध्य भाग ६ पृष्ठांवर असल्याने १-बाजू = 6(n−2)²; आणि आत लपलेला गाभा = (n−2)³!",
      semi: "Inspect the 3D Cut Cube above: 8 Red corners (3-face), 12 Amber edge strips = 12(n−2), 6 Green face interiors = 6(n−2)², hidden core = (n−2)³!",
      en: "Corners give 3 faces (8); edge internals give 2 faces (12(n−2)); face interiors give 1 face (6(n−2)²); inner core gives 0 faces.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'किमान १ / किमान २ बाजू' (At Least) प्रश्नांचा १५s शॉर्टकट",
      semi: "Method 2: 'At Least 2 Faces' & Total Check (n³)",
      en: "Method 2: 'At Least' Aggregates & Sum Verification",
    },
    shortcutBody: {
      mr: "एकूण छोटे घन = n³. जर 'किमान २ बाजू रंगलेले' विचारले तर 3-face + 2-face (म्हणजे 8 + 12(n−2)) करा! आणि 'किमान १ बाजू रंगलेले' = एकूण n³ − 0-face ((n−2)³)!",
      semi: "Total cubes = n³. 'At least 2 faces painted' = 3-face + 2-face. 'At least 1 face painted' = n³ − (n−2)³!",
      en: "'At least 1 face' is fastest via Total n³ minus unpainted core (n−2)³.",
    },
    shortcutFormulaLatex:
      "3\\text{F}=8 \\;|\\; 2\\text{F}=12(n-2) \\;|\\; 1\\text{F}=6(n-2)^2 \\;|\\; 0\\text{F}=(n-2)^3",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): ६ सेमी बाजूचा सर्व बाजूंनी रंगवलेला घन २ सेमीच्या छोट्या घनांत कापला, तर २ बाजू रंगलेले छोटे घन किती?",
      semi: "Ex (MPSC): A 6 cm painted cube is cut into 2 cm small cubes. How many have exactly 2 painted faces?",
      en: "Ex: A 6 cm painted cube is cut into 2 cm cubes. Find the count with 2 painted faces.",
    },
    exampleAnswer: {
      mr: "१२ छोटे घन — आधी n = ६ ÷ २ = ३; नंतर 2-face = 12(3 − 2) = 12 × 1 = 12 (आणि एकूण = 3³ = 27)!",
      semi: "12 small cubes — First n = 6/2 = 3; then 2-face = 12(3 − 2) = 12 (Total = 27)!",
      en: "12 cubes (n = 6/2 = 3 ⇒ 12(3 − 2) = 12).",
    },
    examTrap: {
      mr: "मोठ्या बाजूची लांबी (उदा. ६ सेमी) थेट n म्हणून घेऊ नका — नेहमी लहान तुकड्याच्या लांबीने (२ सेमी) भागूनच n = 6 ÷ 2 = 3 काढा!",
      semi: "Never plug side length (6 cm) directly as n — ALWAYS compute n = Big Side ÷ Small Cut Side first!",
      en: "Always divide Big Side by Cut Side to obtain n before using (n−2) formulas.",
    },
  },
];

export const CUBES_DICE_GAME_DECK: ChapterGameDeck = {
  chapterId: "cubes-dice",
  chapterTitle: {
    mr: "ठोकळे व फासे (Cubes & Dice Arena)",
    semi: "Cubes, Dice, Open Nets & Painted Cuts Arena",
    en: "3D Cubes & Dice Sprint",
  },
  sprintSubtitle: {
    mr: "मानक फासा, Clockwise नियम, उघडलेला फासा व घन कापणे — ६० सेकंद रॅपिड फायर!",
    semi: "60-sec drill across Standard/General Dice, Nets & Painted Cube Cuts!",
    en: "Test opposite faces and n×n×n cut formulas under exam speed.",
  },
  matchSubtitle: {
    mr: "फाश्याचे नियम आणि रंगीत घन कापण्याची ४ सूत्रे झटपट जुळवा!",
    semi: "Match Dice Opposite Rules & Painted Cube Formulas!",
    en: "Pair dice classification rules and n³ cut formulas.",
  },
  sprintCards: [
    {
      id: "cd-s1",
      prompt: {
        mr: "एका मानक फाश्यावर (Standard Dice) वरच्या बाजूला ४ असल्यास, तळाशी कोणता अंक असेल?",
        semi: "On a Standard Dice, if 4 is on the top face, which number is at the bottom?",
        en: "On a Standard Dice with 4 on top, find the bottom number.",
      },
      promptLatex: "\\text{Top} + \\text{Bottom} = 7",
      options: [
        { label: "3", correct: true },
        { label: "5", correct: false },
        { label: "2", correct: false },
        { label: "6", correct: false },
      ],
      hint: {
        mr: "मानक फाश्याच्या विरुद्ध बाजूंची बेरीज नेहमी ७ असते ⇒ 7 − 4 = 3!",
        semi: "Standard Dice opposite sum = 7 ⇒ 7 − 4 = 3.",
        en: "7 − 4 = 3.",
      },
    },
    {
      id: "cd-s2",
      prompt: {
        mr: "फाश्याच्या दोन स्थितींत समान अंक २ पासून घडीच्या दिशेने (2 → 4 → 3) आणि (2 → 5 → 6) क्रम आहे, तर ३ च्या विरुद्ध कोणता अंक?",
        semi: "Two views show clockwise order (2 → 4 → 3) and (2 → 5 → 6). What is opposite 3?",
        en: "Clockwise sequences from shared 2 are (2→4→3) and (2→5→6). Opposite of 3?",
      },
      promptLatex: "2\\to 4\\to 3 \\quad|\\quad 2\\to 5\\to 6",
      options: [
        { label: "6", correct: true },
        { label: "5", correct: false },
        { label: "2", correct: false },
        { label: "1", correct: false },
      ],
      hint: {
        mr: "तिसऱ्या स्थानी ३ खाली ६ येतो ⇒ 3 ↔ 6 (आणि 4 ↔ 5, 2 ↔ 1)!",
        semi: "Aligning clockwise puts 6 directly under 3 ⇒ 3 ↔ 6!",
        en: "Both 3 and 6 occupy the 3rd clockwise slot from 2.",
      },
    },
    {
      id: "cd-s3",
      prompt: {
        mr: "एकाच फाश्याच्या दोन चित्रांत (1, 4, 6) व (1, 4, 2) अंक दिसत असतील, तर ६ च्या विरुद्ध कोणता अंक असेल?",
        semi: "Two views show (1, 4, 6) and (1, 4, 2). What is opposite 6?",
        en: "Two views show (1,4,6) and (1,4,2). Which number is opposite 6?",
      },
      options: [
        { label: "2", correct: true },
        { label: "4", correct: false },
        { label: "1", correct: false },
        { label: "5", correct: false },
      ],
      hint: {
        mr: "२-समान अंक नियम: दोन्हीत १ आणि ४ समान आहेत ⇒ उरलेले ६ आणि २ एकमेकांच्या विरुद्ध!",
        semi: "2-Common Rule: 1 & 4 match across both views ⇒ remaining 6 & 2 are opposite!",
        en: "Cancel common faces 1 and 4 ⇒ 6 is opposite 2.",
      },
    },
    {
      id: "cd-s4",
      prompt: {
        mr: "उघडलेल्या फाश्याच्या सरळ पट्टीत क्रमाने 2 — 1 — 5 — 6 असतील, तर १ च्या विरुद्ध कोणता अंक असेल?",
        semi: "In a straight strip 2 — 1 — 5 — 6 of an open cube net, which number lies opposite 1?",
        en: "In straight net strip 2—1—5—6, find the opposite of 1.",
      },
      options: [
        { label: "6", correct: true },
        { label: "5", correct: false },
        { label: "2", correct: false },
        { label: "3", correct: false },
      ],
      hint: {
        mr: "एक सोडून एक नियम: १ नंतर ५ सोडून ६ हा १ च्या विरुद्ध येतो!",
        semi: "Skip one tile along the strip: 1 skips 5 and pairs with 6!",
        en: "Alternate tiles in the strip give 1 ↔ 6.",
      },
    },
    {
      id: "cd-s5",
      prompt: {
        mr: "जर उघडलेल्या फाश्याच्या विरुद्ध जोड्या (1↔6, 2↔5, 3↔4) असतील, तर कोणता ३D फासा बनू शकत नाही?",
        semi: "Given opposite pairs (1↔6, 2↔5, 3↔4), which 3D visible set CANNOT be formed?",
        en: "With opposites 1↔6, 2↔5, 3↔4, which visible triplet is impossible?",
      },
      options: [
        { label: "(1, 6, 3)", correct: true },
        { label: "(1, 2, 3)", correct: false },
        { label: "(4, 5, 6)", correct: false },
        { label: "(2, 4, 6)", correct: false },
      ],
      hint: {
        mr: "१ आणि ६ विरुद्ध बाजू आहेत — ते कधीच एकत्र शेजारी दिसू शकत नाहीत!",
        semi: "Opposite faces 1 & 6 can never appear adjacent in (1, 6, 3)!",
        en: "Opposite faces cannot touch.",
      },
    },
    {
      id: "cd-s6",
      prompt: {
        mr: "६ सेमी बाजूच्या मोठ्या घनापासून २ सेमी बाजूचे छोटे घन कापले, तर एकूण किती छोटे घन तयार होतील?",
        semi: "A 6 cm cube is cut into small 2 cm cubes. How many total small cubes are produced?",
        en: "Cut a 6 cm cube into 2 cm cubes. Find total small cubes.",
      },
      promptLatex: "n = \\frac{6}{2} = 3,\\; \\text{Total} = n^3",
      options: [
        { label: "27", correct: true },
        { label: "36", correct: false },
        { label: "9", correct: false },
        { label: "64", correct: false },
      ],
      hint: {
        mr: "n = 6 ÷ 2 = 3 ⇒ एकूण घन = 3³ = 27!",
        semi: "n = 6/2 = 3 ⇒ Total = 3³ = 27.",
        en: "3³ = 27.",
      },
    },
    {
      id: "cd-s7",
      prompt: {
        mr: "५ सेमी बाजूचा रंगीत घन १ सेमीच्या छोट्या घनांत कापला (n = 5), तर फक्त ३ बाजू रंगलेले किती घन मिळतील?",
        semi: "A 5 cm painted cube is cut into 1 cm cubes (n = 5). How many have 3 painted faces?",
        en: "For n = 5 painted cube cuts, how many cubes have 3 painted faces?",
      },
      options: [
        { label: "8", correct: true },
        { label: "12", correct: false },
        { label: "27", correct: false },
        { label: "36", correct: false },
      ],
      hint: {
        mr: "३ बाजू रंगलेले छोटे घन फक्त कोपऱ्यांवर असतात — आणि घनाचे कोपरे नेहमी ८ च असतात!",
        semi: "3-face painted cubes exist ONLY at the 8 corners regardless of n!",
        en: "Always 8 corner cubes.",
      },
    },
    {
      id: "cd-s8",
      prompt: {
        mr: "४ सेमी बाजूचा रंगीत घन १ सेमीच्या छोट्या घनांत कापला (n = 4), तर फक्त २ बाजू रंगलेले किती घन मिळतील?",
        semi: "A 4 cm painted cube is cut into 1 cm cubes (n = 4). How many have exactly 2 painted faces?",
        en: "For n = 4 painted cube cuts, count the 2-face painted cubes.",
      },
      promptLatex: "2\\text{F} = 12(n-2)",
      options: [
        { label: "24", correct: true },
        { label: "12", correct: false },
        { label: "8", correct: false },
        { label: "36", correct: false },
      ],
      hint: {
        mr: "12(n − 2) = 12(4 − 2) = 12 × 2 = 24!",
        semi: "12 × (4 − 2) = 24.",
        en: "12(4 − 2) = 24.",
      },
    },
    {
      id: "cd-s9",
      prompt: {
        mr: "५ सेमी बाजूचा रंगीत घन १ सेमीच्या घनांत कापल्यास (n = 5), फक्त १ बाजू रंगलेले किती छोटे घन मिळतील?",
        semi: "For a 5×5×5 painted cube (n = 5), how many small cubes have exactly 1 painted face?",
        en: "For n = 5 painted cube cuts, count 1-face painted cubes.",
      },
      promptLatex: "1\\text{F} = 6(n-2)^2",
      options: [
        { label: "54", correct: true },
        { label: "36", correct: false },
        { label: "27", correct: false },
        { label: "60", correct: false },
      ],
      hint: {
        mr: "6(n − 2)² = 6 × (5 − 2)² = 6 × 9 = 54!",
        semi: "6 × 3² = 6 × 9 = 54.",
        en: "6(5 − 2)² = 54.",
      },
    },
    {
      id: "cd-s10",
      prompt: {
        mr: "४ सेमी बाजूचा रंगीत घन १ सेमीच्या घनांत कापल्यास (n = 4), एकही बाजू न रंगलेले (0-face) किती छोटे घन मिळतील?",
        semi: "A 4 cm painted cube is cut into 1 cm cubes (n = 4). How many small cubes have 0 painted faces?",
        en: "For n = 4 painted cube cuts, how many small cubes are completely unpainted?",
      },
      promptLatex: "0\\text{F} = (n-2)^3",
      options: [
        { label: "8", correct: true },
        { label: "16", correct: false },
        { label: "24", correct: false },
        { label: "27", correct: false },
      ],
      hint: {
        mr: "0-face = (n − 2)³ = (4 − 2)³ = 2³ = 8 छोटे घन!",
        semi: "(4 − 2)³ = 2³ = 8 unpainted inner cubes.",
        en: "(4 − 2)³ = 8.",
      },
    },
  ],
  matchRounds: [
    {
      id: "cd-match-1",
      title: {
        mr: "राउंड १: फाश्याचे नियम अचूक जुळवा",
        semi: "Round 1: Match Dice Opposite-Face Rules",
        en: "Round 1: Match Dice Classification Rules",
      },
      pairs: [
        {
          id: "cdp1",
          left: "मानक फासा (Standard Dice)",
          rightLatex: "\\text{Opp Sum} = 7",
        },
        {
          id: "cdp2",
          left: "१ अंक समान (1 Common Face)",
          rightLatex: "\\text{Clockwise } \\circlearrowright",
        },
        {
          id: "cdp3",
          left: "२ अंक समान (2 Common Faces)",
          rightLatex: "\\text{Leftover}_1 \\leftrightarrow \\text{Leftover}_2",
        },
        {
          id: "cdp4",
          left: "उघडलेला फासा (Open Cube Net)",
          rightLatex: "\\text{Alternate Tile} \\leftrightarrow \\text{Opp}",
        },
      ],
    },
    {
      id: "cd-match-2",
      title: {
        mr: "राउंड २: रंगीत घन कापण्याची ४ सूत्रे जुळवा",
        semi: "Round 2: Match Painted Cube (n×n×n) Formulas",
        en: "Round 2: Painted Cube Formulas",
      },
      pairs: [
        {
          id: "cdp5",
          left: "३ बाजू रंगलेले घन (Corners)",
          rightLatex: "8\\text{ (Always Fixed)}",
        },
        {
          id: "cdp6",
          left: "२ बाजू रंगलेले घन (Edges)",
          rightLatex: "12(n-2)",
        },
        {
          id: "cdp7",
          left: "१ बाजू रंगलेले घन (Centers)",
          rightLatex: "6(n-2)^2",
        },
        {
          id: "cdp8",
          left: "० बाजू / रंगहीन गाभा (Core)",
          rightLatex: "(n-2)^3",
        },
      ],
    },
  ],
};
