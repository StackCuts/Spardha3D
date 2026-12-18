import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const RATIO_PARTNERSHIP_MODULES: ChapterTopicModule[] = [
  {
    id: "ratio-partnership-m1",
    shortCode: "M1",
    badge: "विलीनीकरण",
    title: {
      mr: "गुणोत्तर विलीनीकरण (A:B:C) व मध्यम/तृतीय/चतुर्थ प्रमाण",
      semi: "Ratio Merging (Neighbor Plot) & Mean/Third/Fourth Proportion",
      en: "Merging Ratios & Proportion Identities",
    },
    summary: {
      mr: "जर A:B आणि B:C दिले असतील तर जुने x मानणे टाळा — 'शेजारचा रिकामा प्लॉट भरा' (Neighbor Trick) वापरून 3 सेकंदांत A:B:C काढा!",
      semi: "Fill empty adjacent slots with the neighbor value to merge A:B:C in 3 seconds without LCM friction.",
      en: "Merge multi-term ratios instantly via Neighbor Filling and compute mean/third/fourth proportionals.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (LCM सममूल्य पद्धत)",
      semi: "Method 1: Equalizing Common Middle Term B",
      en: "Method 1: Equalizing the Shared Term via LCM",
    },
    basicBody: {
      mr: "A:B = 2:3 आणि B:C = 4:5 मध्ये B दोन्हीकडे आहे. B समान (LCM 12) करण्यासाठी पहिल्याला 4 ने आणि दुसऱ्याला 3 ने गुणा ⇒ 8:12 आणि 12:15 ⇒ A:B:C = 8:12:15.",
      semi: "Multiply A:B=2:3 by 4 and B:C=4:5 by 3 to make B=12 ⇒ 8:12:15.",
      en: "Scale ratios so the shared variable B equals LCM(3,4)=12.",
    },
    shortcutTitle: {
      mr: "पद्धत २: शेजारी बसवा ट्रिक व प्रमाण सूत्रे",
      semi: "Method 2: Neighbor Trick & Proportion Shortcuts",
      en: "Method 2: Reverse-N / Neighbor Method & Proportion Rules",
    },
    shortcutBody: {
      mr: "१) पहिल्या ओळीत 2 : 3 : [3] (शेजारी 3 बसवला), दुसऱ्या ओळीत [4] : 4 : 5 (शेजारी 4 बसवला). आता उभे गुणाकार: 2×4 : 3×4 : 3×5 = 8 : 12 : 15! २) मध्यम प्रमाण = √(ab), तृतीय प्रमाण = b²/a, चतुर्थ प्रमाण = bc/a.",
      semi: "Write 2:3:(3) over (4):4:5 & multiply vertically ⇒ 8:12:15! Mean=√(ab), Third=b²/a, Fourth=bc/a.",
      en: "Fill blank slots with adjacent numbers and multiply columns; apply √(ab), b²/a, and bc/a directly.",
    },
    shortcutFormulaLatex:
      "\\text{Mean}=\\sqrt{ab},\\quad \\text{3rd}=\\frac{b^2}{a},\\quad \\text{4th}=\\frac{bc}{a}",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): जर A:B = 2:3 आणि B:C = 4:5 असेल, तर A:B:C किती? (तसेच 4 व 12 चे तृतीय प्रमाण काढा.)",
      semi: "Ex (Talathi TCS): If A:B = 2:3 and B:C = 4:5, find A:B:C. Also find third proportional to 4 & 12.",
      en: "Ex: Merge A:B = 2:3, B:C = 4:5 and find third proportional to 4 and 12.",
    },
    exampleAnswer: {
      mr: "A:B:C = (2×4):(3×4):(3×5) = 8 : 12 : 15! तृतीय प्रमाण = 12² / 4 = 144 / 4 = 36!",
      semi: "A:B:C = 8:12:15; Third proportional = 12²/4 = 36!",
      en: "A:B:C = 8 : 12 : 15; Third proportional = 36.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: पेपरमध्ये A:B = 2:3 आणि C:B = 5:4 असे उलटे देतात! आधी मध्यस्थ B मध्यभागी आणून B:C = 4:5 करा आणि मगच शेजारी बसवा ट्रिक लावा.",
      semi: "Trap: If C:B is given reversed (e.g., 5:4), flip it to B:C = 4:5 first before multiplying!",
      en: "Trap: Reverse-ordered shared ratios (like C:B instead of B:C) ruin alignment unless flipped first.",
    },
  },
  {
    id: "ratio-partnership-m2",
    shortCode: "M2",
    badge: "Alligation",
    title: {
      mr: "मिश्रण Alligation नियम व साखळी बदली सूत्र x(1−y/x)ⁿ",
      semi: "Alligation Cross Method & Successive Replacement Rule",
      en: "Rule of Alligation & Repeated Replacement Formula",
    },
    summary: {
      mr: "दोन दरांच्या वस्तू एकत्र करताना किंमत, टक्केवारी किंवा सरासरीचे तिरपे वजाबाकी (Cross-Difference) गुणोत्तर म्हणजे Alligation!",
      semi: "Cross-subtract cheaper and dearer rates from the mean value to get exact mixing weights in 5 seconds.",
      en: "Use the Alligation cross to find mixing ratios and x(1−y/x)^n for repeated vessel replacements.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (सरासरी किंमत समीकरण)",
      semi: "Method 1: Weighted Average Equation",
      en: "Method 1: Weighted Price Balance Equation",
    },
    basicBody: {
      mr: "₹40/kg व ₹60/kg तांदूळ m:n प्रमाणात मिसळून ₹48/kg मिश्रण हवे तर 40m + 60n = 48(m+n) ⇒ 12n = 8m ⇒ m:n = 3:2.",
      semi: "40m + 60n = 48(m+n) ⇒ 8m = 12n ⇒ m : n = 3 : 2.",
      en: "Equate total cost before and after mixing to solve the linear weight ratio.",
    },
    shortcutTitle: {
      mr: "पद्धत २: क्रॉस Alligation व बदली सूत्र",
      semi: "Method 2: Cross-Diagram & Replacement Power",
      en: "Method 2: Alligation Cross & x(1 − y/x)^n",
    },
    shortcutBody: {
      mr: "१) डावीकडे स्वस्त (40), उजवीकडे महाग (60), मध्यभागी मिश्रण (48). तिरकी वजाबाकी: (60−48) : (48−40) = 12 : 8 = 3 : 2! २) जर x लिटर शुद्ध दुधातून दरवेळी y लिटर काढून पाणी घातले (n वेळा), तर उरलेले दूध = x(1 − y/x)ⁿ.",
      semi: "Cross-diff: (60−48):(48−40) = 12:8 = 3:2. For n replacements of y from x: Milk Left = x(1−y/x)^n.",
      en: "Subtract diagonally around mean; repeated y-litre swaps n times leave x(1−y/x)^n milk.",
    },
    shortcutFormulaLatex:
      "\\frac{Q_1}{Q_2}=\\frac{D-M}{M-C} \\quad|\\quad \\text{Left}=x\\left(1-\\frac{y}{x}\\right)^n",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): 40 लिटर शुद्ध दुधातून 4 लिटर दूध काढून तितकेच पाणी घातले. हीच क्रिया आणखी एकदा (एकूण 2 वेळा) केल्यास भांड्यात किती लिटर दूध शिल्लक राहील?",
      semi: "Ex (MPSC Combine): From 40L pure milk, 4L is replaced with water twice total. Milk left?",
      en: "Ex: From 40L milk, 4L is replaced with water 2 times total. Remaining milk?",
    },
    exampleAnswer: {
      mr: "उरलेले दूध = 40 × (1 − 4/40)² = 40 × (9/10)² = 40 × 0.81 = 32.4 लिटर!",
      semi: "40 × (1 − 4/40)² = 40 × 0.81 = 32.4 L!",
      en: "40 × (9/10)^2 = 32.4 Litres!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: ऑलगेशनमध्ये मध्य किंमत ही 'खरेदी किंमत (CP)' असली पाहिजे! जर '20% नफ्याने ₹60 ला विकले' असे दिले असेल, तर आधी CP = ₹50 काढून मगच ऑलगेशन लावा.",
      semi: "Trap: Never mix SP in middle with CP on sides! Convert SP back to CP first, then apply Alligation.",
      en: "Trap: All three terms in Alligation (Cheaper, Dearer, Mean) must share the same Cost Price unit.",
    },
  },
  {
    id: "ratio-partnership-m3",
    shortCode: "M3",
    badge: "दूध व नाणी",
    title: {
      mr: "दूध-पाणी (एक घटक स्थिर ट्रिक) आणि पिशवीतील नाणी (₹1:50p:25p)",
      semi: "Constant Component Milk-Water & Coin Bag Ratio-to-Rupee",
      en: "Single-Addition Mixtures & Coin Value Conversion",
    },
    summary: {
      mr: "मिश्रणात फक्त पाणी घातल्यास दुधाचे प्रमाण लिटरमध्ये बदलत नाही! आणि नाण्यांच्या प्रश्नात नेहमी संख्या × मूल्य = एकूण रुपये करा.",
      semi: "When pure water is added, Milk litres stay invariant! For coins, multiply count ratio by coin value first.",
      en: "Hold the untouched liquid constant in additions; convert coin counts to rupee units immediately.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (लिटर व नाणी x समीकरण)",
      semi: "Method 1: Explicit Litres & Coin Equations",
      en: "Method 1: Algebraic Component Splitting",
    },
    basicBody: {
      mr: "45L (4:1) मध्ये दूध = 36L, पाणी = 9L. x लिटर पाणी घातल्यास 36/(9+x) = 3/2 ⇒ 72 = 27+3x ⇒ x = 15L.",
      semi: "Milk=36L, Water=9L. 36/(9+x) = 3/2 ⇒ 27+3x = 72 ⇒ x = 15L.",
      en: "Compute exact initial litres, add x to the denominator, and cross-multiply.",
    },
    shortcutTitle: {
      mr: "पद्धत २: स्थिर घटक स्केलिंग व कॉईन पॅक ट्रिक",
      semi: "Method 2: Lock Constant Term & Coin Pack Unit",
      en: "Method 2: Anchor Invariant Liquid & Group Coins",
    },
    shortcutBody: {
      mr: "१) दूध-पाणी: जुने 4:1 (बेरीज 5 भाग = 45L ⇒ 1 भाग = 9L ⇒ दूध 36, पाणी 9). नवे 3:2 मध्ये दूध (3 भाग) = 36L ठेवल्यास 1 भाग = 12L ⇒ नवे पाणी (2 भाग) = 24L ⇒ वाढ = 24−9 = 15L! २) नाणी (₹1:50p:25p) संख्या 2:3:4 असेल तर 1 पॅक = ₹2 + ₹1.5 + ₹1 = ₹4.5! एकूण रक्कम ÷ 4.5 = पॅक संख्या.",
      semi: "Keep Milk=36L fixed: new 3:2 means 3=36 ⇒ water 2=24L ⇒ +15L! For coins 2:3:4, 1 pack = ₹4.5; divide total ₹ by ₹4.5.",
      en: "Scale the new ratio so the unchanged ingredient matches, then read the increase directly.",
    },
    shortcutFormulaLatex:
      "\\text{Milk}_{\\text{old}}=\\text{Milk}_{\\text{new}} \\quad|\\quad \\text{Total ₹} = k\\sum(n_i \\cdot v_i)",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): एका पिशवीत ₹1, 50 पैसे व 25 पैशांची नाणी 2:3:4 प्रमाणात असून एकूण रक्कम ₹180 आहे, तर 50 पैशांची नाणी किती?",
      semi: "Ex (Police Bharti): Coins of ₹1, 50p, 25p are in ratio 2:3:4 totaling ₹180. Count of 50p coins?",
      en: "Ex: ₹1, 50p, 25p coins in ratio 2:3:4 total ₹180. Find count of 50p coins.",
    },
    exampleAnswer: {
      mr: "1 पॅक मूल्य = 2(₹1) + 3(₹0.5) + 4(₹0.25) = ₹4.5. पॅक्स = 180 / 4.5 = 40 ⇒ 50 पैशांची नाणी = 3 × 40 = 120 नाणी!",
      semi: "1 pack = ₹4.5 ⇒ 180/4.5 = 40 packs ⇒ 50p coins = 3 × 40 = 120!",
      en: "Pack = ₹4.5; k = 180/4.5 = 40 ⇒ 50p coins = 120.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: प्रश्न 'नाण्यांची संख्या' विचारतोय की 'नाण्यांचे मूल्य (रुपये)' विचारतोय हे नेहमी शेवटच्या ओळीत तपासा! मूल्य रेशो दिला असल्यास आधी संख्येवर जा.",
      semi: "Trap: Distinguish coin count ratio vs coin value ratio! Divide value by denomination to get counts.",
      en: "Trap: Never mix up value ratios with coin-count ratios in bag problems.",
    },
  },
  {
    id: "ratio-partnership-m4",
    shortCode: "M4",
    badge: "भागीदारी",
    title: {
      mr: "भागीदारी (Profit = भांडवल × मुदत) व क्रॉस-डिफरन्स ट्रिक",
      semi: "Partnership (Capital × Time = Profit) & Cross-Diff Ratio",
      en: "Partnership Profit Sharing & Cross-Multiplication",
    },
    summary: {
      mr: "व्यवसायातील नफा नेहमी (गुंतवलेले भांडवल C × गुंतवणुकीचा कालावधी T) या प्रमाणात वाटला जातो! ॲक्टिव्ह पार्टनरला पगार दिला असल्यास आधी एकूण नफ्यातून पगार वजा करा.",
      semi: "Profit splits purely in C₁T₁ : C₂T₂! Deduct active partner salary from gross profit before sharing the rest.",
      en: "Profit shares follow Capital × Time; handle mid-year joins and working partner salaries cleanly.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (प्रत्येक महिन्याचा गुणाकार)",
      semi: "Method 1: Explicit Capital × Months Calculation",
      en: "Method 1: Calculating Full Rupee-Months",
    },
    basicBody: {
      mr: "A ने ₹6,000 वर्षभर (12 महिने) आणि B ने 4 महिन्यांनंतर म्हणजे 8 महिन्यांसाठी ₹12,000 गुंतवले तर A:B = (6000×12):(12000×8) = 72000:96000 = 3:4.",
      semi: "A = 6000×12 = 72k; B joins 4m late ⇒ 8m × 12000 = 96k ⇒ 3:4.",
      en: "Convert years into months, subtract late-joiner months, and simplify.",
    },
    shortcutTitle: {
      mr: "पद्धत २: हजार शून्ये कट + क्रॉस-मल्टिप्लिकेशन (संखेत ±k)",
      semi: "Method 2: Cancel Zeros First & Cross-Difference Rule",
      en: "Method 2: Zero-Trimmed C×T & Cross-Subtraction",
    },
    shortcutBody: {
      mr: "१) भागीदारीत रकमेची शून्ये आधीच कट करा: A(6×12) : B(12×8) = 72:96 = 3:4! २) जर दोन संख्या 3:5 मध्ये असतील व प्रत्येकातून 9 वजा केल्यास 12:23 होतात: तिरका फरक |(3×23)−(5×12)| = |69−60| = 9 भाग; खालचा फरक × 9 ⇒ 9(23−12) = 99 ⇒ 1 भाग = 11 ⇒ संख्या 33 व 55!",
      semi: "Strip thousands zeros before multiplying C×T! For ±k ratio shifts, use Cross-Multiplication difference.",
      en: "Cancel common zeros across capitals & times first; use cross-difference for uniform ±k shifts.",
    },
    shortcutFormulaLatex:
      "\\text{Profit}_1 : \\text{Profit}_2 = (C_1 \\cdot T_1) : (C_2 \\cdot T_2)",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): A ने ₹6,000 भांडवलासह व्यवसाय सुरू केला. 4 महिन्यांनंतर B ₹12,000 घेऊन सामील झाला. वर्षाअखेरीस नफ्याचे गुणोत्तर (A : B) किती?",
      semi: "Ex (MPSC Combine): A starts with ₹6,000. After 4 months B joins with ₹12,000. Year-end profit ratio?",
      en: "Ex: A starts with ₹6,000; 4 months later B joins with ₹12,000. Year-end A:B ratio?",
    },
    exampleAnswer: {
      mr: "A चा काळ = 12 महिने, B चा काळ = 12 − 4 = 8 महिने ⇒ (6×12) : (12×8) = 72 : 96 = 3 : 4!",
      semi: "B works 12−4 = 8 months ⇒ (6×12):(12×8) = 3 : 4!",
      en: "B invests for 8 months ⇒ 72 : 96 = 3 : 4!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: '4 महिन्यांनंतर B आला' म्हणजे B ची मुदत 4 महिने नाही, तर 12 − 4 = 8 महिने घ्यायची! तसेच 'वर्षाअंती' की '2 वर्षांअंती' ते काळजीपूर्वक वाचा.",
      semi: "Trap: 'Joins after 4 months' means Time = 12 − 4 = 8 months (NOT 4 months!).",
      en: "Trap: Subtract joining delay from total duration (12 − 4 = 8m), never plug delay directly as time.",
    },
  },
];

export const RATIO_PARTNERSHIP_GAME_DECK: ChapterGameDeck = {
  chapterId: "ratio-partnership",
  chapterTitle: {
    mr: "गुणोत्तर, प्रमाण व भागीदारी",
    semi: "Ratio, Proportion & Partnership",
    en: "Ratio, Proportion & Partnership",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत गुणोत्तर विलीनीकरण, दूध-पाणी, नाणी व भागीदारी सोडवा!",
    semi: "60-second Ratio, Alligation, Coins & Partnership Speed Sprint!",
    en: "Master Merging, Mixtures, Coins & Partnership in 60 seconds!",
  },
  matchSubtitle: {
    mr: "प्रमाण, Alligation, बदली व भागीदारी सूत्रांच्या जोड्या जुळवा.",
    semi: "Match Proportion, Mixture & Partnership Rules Accurately.",
    en: "Pair proportion formulas and partnership rules cleanly.",
  },
  sprintCards: [
    {
      id: "rp-s1",
      prompt: {
        mr: "जर A:B = 2:3 आणि B:C = 4:5 असेल, तर A:B:C किती?",
        semi: "If A:B = 2:3 and B:C = 4:5, find A:B:C:",
        en: "If A:B = 2:3 and B:C = 4:5, what is A:B:C?",
      },
      promptLatex: "A:B = 2:3,\\quad B:C = 4:5",
      options: [
        { label: "8 : 12 : 15", correct: true },
        { label: "6 : 12 : 15", correct: false },
        { label: "8 : 15 : 12", correct: false },
        { label: "2 : 3 : 5", correct: false },
      ],
      hint: {
        mr: "शेजारी बसवा: (2×4) : (3×4) : (3×5) = 8 : 12 : 15.",
        semi: "Neighbor fill: 2×4 : 3×4 : 3×5 = 8 : 12 : 15.",
        en: "8 : 12 : 15.",
      },
    },
    {
      id: "rp-s2",
      prompt: {
        mr: "9 आणि 16 या संख्यांचे मध्यम प्रमाण (Mean Proportional) किती?",
        semi: "Find the Mean Proportional between 9 and 16:",
        en: "Mean proportional between 9 and 16:",
      },
      promptLatex: "\\sqrt{a\\cdot b}",
      options: [
        { label: "12.5", correct: false },
        { label: "12", correct: true },
        { label: "25", correct: false },
        { label: "14", correct: false },
      ],
      hint: {
        mr: "√(9 × 16) = √144 = 12.",
        semi: "√(9 × 16) = 12.",
        en: "√144 = 12.",
      },
    },
    {
      id: "rp-s3",
      prompt: {
        mr: "4 आणि 12 यांचे तृतीय प्रमाण (Third Proportional) किती?",
        semi: "Find the Third Proportional to 4 and 12:",
        en: "Third proportional to 4 and 12:",
      },
      options: [
        { label: "24", correct: false },
        { label: "48", correct: false },
        { label: "36", correct: true },
        { label: "16", correct: false },
      ],
      hint: {
        mr: "b² / a = 12² / 4 = 144 / 4 = 36.",
        semi: "12² / 4 = 36.",
        en: "b^2 / a = 36.",
      },
    },
    {
      id: "rp-s4",
      prompt: {
        mr: "45 लिटर दूध-पाणी मिश्रणात प्रमाण 4:1 आहे. त्यात किती पाणी टाकल्यास नवीन प्रमाण 3:2 होईल?",
        semi: "In 45L mixture (Milk:Water = 4:1), how much water to add so new ratio is 3:2?",
        en: "In 45L (4:1), water to add to reach 3:2:",
      },
      options: [
        { label: "10 लिटर", correct: false },
        { label: "15 लिटर", correct: true },
        { label: "12 लिटर", correct: false },
        { label: "20 लिटर", correct: false },
      ],
      hint: {
        mr: "दूध = 36L स्थिर (3 भाग = 36 ⇒ 1 भाग = 12L). नवे पाणी = 2×12 = 24L ⇒ +15L!",
        semi: "Milk fixed at 36L ⇒ new water 24L (up from 9L) ⇒ +15L.",
        en: "36L milk fixed ⇒ water grows 9L → 24L (+15L).",
      },
    },
    {
      id: "rp-s5",
      prompt: {
        mr: "₹40/kg व ₹60/kg दराचा तांदूळ कोणत्या प्रमाणात मिसळल्यास मिश्रणाची किंमत ₹48/kg होईल?",
        semi: "In what ratio mix ₹40/kg and ₹60/kg rice to get ₹48/kg mixture?",
        en: "Ratio to mix ₹40/kg and ₹60/kg rice for ₹48/kg:",
      },
      options: [
        { label: "2 : 3", correct: false },
        { label: "3 : 2", correct: true },
        { label: "4 : 3", correct: false },
        { label: "5 : 2", correct: false },
      ],
      hint: {
        mr: "Alligation: (60 − 48) : (48 − 40) = 12 : 8 = 3 : 2.",
        semi: "Cross diff: 12 : 8 = 3 : 2.",
        en: "(60−48):(48−40) = 3:2.",
      },
    },
    {
      id: "rp-s6",
      prompt: {
        mr: "40 लिटर शुद्ध दुधातून 4 लिटर काढून पाणी घातले (एकूण 2 वेळा क्रिया). शेवटी किती दूध उरेल?",
        semi: "From 40L milk, 4L replaced with water (2 operations total). Final milk left?",
        en: "40L milk, 4L replaced twice total. Milk left:",
      },
      promptLatex: "x\\left(1-\\frac{y}{x}\\right)^n",
      options: [
        { label: "32 लिटर", correct: false },
        { label: "32.4 लिटर", correct: true },
        { label: "36 लिटर", correct: false },
        { label: "29.16 लिटर", correct: false },
      ],
      hint: {
        mr: "40 × (1 − 4/40)² = 40 × 0.81 = 32.4 लिटर.",
        semi: "40 × 0.9² = 32.4L.",
        en: "40 × 0.81 = 32.4L.",
      },
    },
    {
      id: "rp-s7",
      prompt: {
        mr: "एका पिशवीत ₹1, 50 पैसे व 25 पैशांची नाणी 2:3:4 प्रमाणात असून एकूण रक्कम ₹180 आहे, तर 50 पैशांची नाणी किती?",
        semi: "₹1, 50p & 25p coins in ratio 2:3:4 sum to ₹180. Count of 50p coins?",
        en: "₹1, 50p, 25p coins (2:3:4) total ₹180. 50p coin count:",
      },
      options: [
        { label: "80 नाणी", correct: false },
        { label: "160 नाणी", correct: false },
        { label: "120 नाणी", correct: true },
        { label: "100 नाणी", correct: false },
      ],
      hint: {
        mr: "1 पॅक = ₹2 + ₹1.5 + ₹1 = ₹4.5 ⇒ 180/4.5 = 40 पॅक ⇒ 3 × 40 = 120 नाणी.",
        semi: "1 pack = ₹4.5 ⇒ 40 packs ⇒ 50p = 120 coins.",
        en: "40 packs × 3 = 120 coins.",
      },
    },
    {
      id: "rp-s8",
      prompt: {
        mr: "A ने ₹4,000 (12 महिने) व B ने ₹6,000 (8 महिने) गुंतवले. ₹5,000 नफ्यात B चा वाटा किती?",
        semi: "A invests ₹4,000 (12m) & B ₹6,000 (8m). Out of ₹5,000 profit, B's share?",
        en: "A(₹4k, 12m) & B(₹6k, 8m): B's share in ₹5,000 profit:",
      },
      options: [
        { label: "₹2,000", correct: false },
        { label: "₹3,000", correct: false },
        { label: "₹2,500", correct: true },
        { label: "₹1,500", correct: false },
      ],
      hint: {
        mr: "A:B = (4×12):(6×8) = 48:48 = 1:1 ⇒ B ला अर्धा = ₹2,500.",
        semi: "48:48 = 1:1 ⇒ ₹2,500 each.",
        en: "Ratio 1:1 ⇒ ₹2,500.",
      },
    },
    {
      id: "rp-s9",
      prompt: {
        mr: "A ने ₹6,000 ला व्यवसाय सुरू केला; 4 महिन्यांनंतर B ₹12,000 घेऊन आला. वर्षाअखेर A:B नफा गुणोत्तर?",
        semi: "A starts with ₹6,000; 4m later B joins with ₹12,000. Year-end A:B profit ratio?",
        en: "A(₹6k, 12m), B joins 4m later with ₹12k. Year-end A:B ratio:",
      },
      options: [
        { label: "1 : 2", correct: false },
        { label: "3 : 4", correct: true },
        { label: "2 : 3", correct: false },
        { label: "4 : 3", correct: false },
      ],
      hint: {
        mr: "B ची मुदत = 12−4 = 8 महिने ⇒ (6×12):(12×8) = 72:96 = 3:4.",
        semi: "72 : 96 = 3 : 4.",
        en: "6×12 : 12×8 = 3 : 4.",
      },
    },
    {
      id: "rp-s10",
      prompt: {
        mr: "दोन संख्या 3:5 प्रमाणात आहेत. प्रत्येकातून 9 वजा केल्यास प्रमाण 12:23 होते, तर लहान संख्या कोणती?",
        semi: "Two numbers are in ratio 3:5. Subtracting 9 from each gives 12:23. Smaller number?",
        en: "Numbers in 3:5; subtract 9 from each gives 12:23. Smaller number:",
      },
      options: [
        { label: "27", correct: false },
        { label: "33", correct: true },
        { label: "55", correct: false },
        { label: "44", correct: false },
      ],
      hint: {
        mr: "क्रॉस-फरक: |(3×23)−(5×12)| = 9 भाग = 9(23−12) = 99 ⇒ 1 भाग = 11 ⇒ 3×11 = 33.",
        semi: "9 parts = 99 ⇒ 1 part = 11 ⇒ Smaller = 33.",
        en: "3x = 3×11 = 33.",
      },
    },
  ],
  matchRounds: [
    {
      id: "rp-mr-1",
      title: {
        mr: "राउंड १: प्रमाण व मिश्रण सूत्रे",
        semi: "Round 1: Proportions & Replacement Formula",
        en: "Round 1: Proportions & Mixture Match",
      },
      pairs: [
        { id: "rpp1", left: "मध्यम प्रमाण (Mean)", rightLatex: "\\sqrt{a\\cdot b}" },
        { id: "rpp2", left: "तृतीय प्रमाण (3rd)", rightLatex: "\\frac{b^2}{a}" },
        { id: "rpp3", left: "चतुर्थ प्रमाण (4th)", rightLatex: "\\frac{b\\cdot c}{a}" },
        { id: "rpp4", left: "साखळी बदल उरलेले दूध", rightLatex: "x\\left(1-\\frac{y}{x}\\right)^n" },
      ],
    },
    {
      id: "rp-mr-2",
      title: {
        mr: "राउंड २: Alligation, नाणी व भागीदारी",
        semi: "Round 2: Alligation & Partnership Rules",
        en: "Round 2: Alligation & Partnership",
      },
      pairs: [
        { id: "rpp5", left: "भागीदारी नफा प्रमाण", rightLatex: "(C_1 T_1) : (C_2 T_2)" },
        { id: "rpp6", left: "Alligation वजन प्रमाण", rightLatex: "(D - M) : (M - C)" },
        { id: "rpp7", left: "A:B=2:3, B:C=4:5", rightLatex: "8 : 12 : 15" },
        { id: "rpp8", left: "4 महिन्यांनी आला ⇒ मुदत", rightLatex: "12 - 4 = 8\\text{ m}" },
      ],
    },
  ],
};
