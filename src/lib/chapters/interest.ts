import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const INTEREST_MODULES: ChapterTopicModule[] = [
  {
    id: "interest-m1",
    shortCode: "M1",
    badge: "सरळव्याज %",
    title: {
      mr: "सरळव्याज (SI), दिवस/महिने रूपांतर व दामदुप्पट ट्रिक",
      semi: "Simple Interest & SI Doubling/Tripling Trick",
      en: "Simple Interest Formula & Times Doubling Shortcut",
    },
    summary: {
      mr: "सरळव्याज दरवर्षी फक्त मुद्दलावरच (P) लागतो म्हणून दरवर्षी समान राहतो! 'किती वर्षांत रक्कम दुप्पट/तिप्पट होईल' हे विचारल्यास R×T = 100(n−1) हे ३-सेकंद सूत्र वापरा.",
      semi: "Simple Interest stays constant every year. For doubling/tripling in SI, use R × T = 100(n − 1)!",
      en: "SI accumulates solely on initial Principal; solve n-times questions in 3 seconds with R×T = 100(n−1).",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (SI = P×R×T/100)",
      semi: "Method 1: Standard SI Formula & P = 100",
      en: "Method 1: Standard P×R×T/100 Equation",
    },
    basicBody: {
      mr: "मुद्दल P = 100 मानल्यास रक्कम तिप्पट (300) होणे म्हणजे निव्वळ व्याज SI = 300 − 100 = 200! जर दर 10% असेल तर 200 = (100 × 10 × T)/100 ⇒ T = 20 वर्षे.",
      semi: "Set P = 100: Tripling to 300 gives SI = 200. At 10% rate ⇒ 200 = 10 × T ⇒ T = 20 years.",
      en: "With P=100, tripling gives SI=200; divide by annual rate R to get time T.",
    },
    shortcutTitle: {
      mr: "पद्धत २: दामदुप्पट व (n₂−1)/(n₁−1) झटपट सूत्र",
      semi: "Method 2: R×T = 100(n−1) & Ratio Jump",
      en: "Method 2: Instant R×T = 100(n−1) Shortcut",
    },
    shortcutBody: {
      mr: "१) R × T = 100 × (पट n − 1)! २) जर ५ वर्षांत दुप्पट (n₁=2 ⇒ 100% व्याज) होते, तर ४ पट (n₂=4 ⇒ 300% व्याज) होण्यास = [(4−1)÷(2−1)] × 5 = 15 वर्षे लागतील! दिवस दिल्यास 365 ने व महिने दिल्यास 12 ने भागा.",
      semi: "1) R×T = 100(n−1). 2) T₂/T₁ = (n₂−1)/(n₁−1)! Always divide days by 365 or months by 12.",
      en: "Use R×T = 100(n−1) and scale times linearly on (n−1) interest multiples.",
    },
    shortcutFormulaLatex:
      "\\text{SI} = \\frac{P\\cdot R\\cdot T}{100} \\quad|\\quad R\\cdot T = 100(n - 1)",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): एका रकमेची सरळव्याजाने 5 वर्षांत दुप्पट होते, तर त्याच दराने ती रक्कम 4 पट होण्यास किती वर्षे लागतील?",
      semi: "Ex (Police Bharti): At SI, a sum doubles in 5 years. In how many years will it become 4 times?",
      en: "Ex: A sum doubles at SI in 5 years. How many years to become 4 times?",
    },
    exampleAnswer: {
      mr: "T₂ = [(4 − 1) ÷ (2 − 1)] × 5 = (3 ÷ 1) × 5 = 15 वर्षे!",
      semi: "T₂ = (3 / 1) × 5 = 15 years!",
      en: "T₂ = (4−1)/(2−1) × 5 = 15 years!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: सरळव्याजात '5 वर्षांत दुप्पट ⇒ 10 वर्षांत चौपट' होत नाही! व्याज फक्त मुद्दलावर लागते — दुप्पट (100% व्याज) ला 5 वर्षे तर 4 पट (300% व्याज) ला 5×3 = 15 वर्षे लागतात!",
      semi: "Trap: In SI, 5 yrs doubles ⇒ 4x takes 15 yrs (NOT 10 yrs!). Only in CI does 4x take 10 yrs!",
      en: "Trap: Confusing SI n-times rule (100(n−1)) with CI exponent doubling rule.",
    },
  },
  {
    id: "interest-m2",
    shortCode: "M2",
    badge: "चक्रवाढ ट्री",
    title: {
      mr: "चक्रवाढ व्याज (CI): २:१, ३:३:१ ट्री व गुणोत्तर शिडी",
      semi: "Compound Interest: 2:1 / 3:3:1 Tree & Ratio Ladder",
      en: "CI Ratio Method, Pascal Tree & Exponential Doubling",
    },
    summary: {
      mr: "(1+r/100)^n चे मोठे घातांक विसरा! २ वर्षांसाठी (२:१), ३ वर्षांसाठी (३:३:१) पास्कल ट्री किंवा गुणोत्तर शिडीने १५ सेकंदांत चक्रवाढ व्याज काढा.",
      semi: "Skip A = P(1+r/100)^n exponents! Solve 2-yr (2:1) & 3-yr (3:3:1) CI orally in integers.",
      en: "Replace power expansion with Pascal 2:1 / 3:3:1 ratios and fraction ladders.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (अपारंपरिक वर्षनिहाय ट्री)",
      semi: "Method 1: Year-by-Year Interest on Interest",
      en: "Method 1: Sequential Year-by-Year Compounding",
    },
    basicBody: {
      mr: "₹10,000 वर 10%: वर्ष १ = ₹1,000; वर्ष २ = 1,000 + 1,000 चा 10% (100) = 1,100; वर्ष ३ = 1,000 + 100 + 100 + 10 = 1,210 ⇒ एकूण 3 वर्षे CI = ₹3,310!",
      semi: "10% of 10,000: Y1=1000, Y2=1000+100, Y3=1000+200+10 ⇒ Total CI = ₹3,310.",
      en: "Add 10% of principal plus 10% of prior accumulated interest each year.",
    },
    shortcutTitle: {
      mr: "पद्धत २: पास्कल २:१, ३:३:१ व CI घात-पट ट्रिक",
      semi: "Method 2: 2:1 / 3:3:1 & CI Doubling Power Rule",
      en: "Method 2: 2:1 / 3:3:1 Ratio & CI Exponential Powers",
    },
    shortcutBody: {
      mr: "१) २ वर्षे = 2a + b; ३ वर्षे = 3a + 3b + c (येथे a = P×r%, b = a×r%, c = b×r%). २) CI मध्ये सलग टक्के: 10% (2yr=21%, 3yr=33.1%); 5% (2yr=10.25%). ३) CI पट ट्रिक: ४ वर्षांत 2 पट ⇒ 8 (2³) पट होण्यास 4 × 3 = 12 वर्षे!",
      semi: "2yr: 2a+b; 3yr: 3a+3b+c. For CI n-times: raise base factor to power k and multiply time by k!",
      en: "Use 3a + 3b + c for 3-yr CI; in CI doubling, 2^k times takes k × base years.",
    },
    shortcutFormulaLatex:
      "\\text{CI}_{2}=2a+b,\\quad \\text{CI}_{3}=3a+3b+c \\quad|\\quad 2^k\\text{ पट} \\Rightarrow k\\cdot T",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): चक्रवाढ व्याजाने एक रक्कम 4 वर्षांत दुप्पट होते, तर त्याच दराने ती 8 पट होण्यास किती वर्षे लागतील?",
      semi: "Ex (Talathi TCS): Under CI, a sum doubles in 4 years. How many years to become 8 times?",
      en: "Ex: Under CI, a sum doubles in 4 years. How long to become 8 times?",
    },
    exampleAnswer: {
      mr: "8 = 2³ (तिसरा घात k = 3) ⇒ वेळ = 4 वर्षे × 3 = 12 वर्षे!",
      semi: "8 = 2³ ⇒ Years = 4 × 3 = 12 years!",
      en: "8 = 2³ ⇒ 4 × 3 = 12 years!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: एकाच प्रश्नात 'सरळव्याज' आहे की 'चक्रवाढ व्याज' हे पहा — 4 वर्षांत दुप्पट ⇒ 8 पट होण्यास CI मध्ये 12 वर्षे, पण सरळव्याजात 4×(8−1) = 28 वर्षे लागतील!",
      semi: "Trap: 4 yrs to double → 8x takes 12 yrs in CI (2³), whereas in SI it takes 4×7 = 28 yrs!",
      en: "Trap: Always check SI vs CI before picking between linear (n−1) and exponential 2^k.",
    },
  },
  {
    id: "interest-m3",
    shortCode: "M3",
    badge: "SI-CI फरक",
    title: {
      mr: "२ व ३ वर्षांच्या चक्रवाढ आणि सरळव्याजातील फरक (CI − SI)",
      semi: "CI − SI Difference Formulas (2-Yr & 3-Yr)",
      en: "Difference Between Compound & Simple Interest",
    },
    summary: {
      mr: "MPSC Combine व TCS मध्ये सर्वाधिक विचारला जाणारा प्रकार: २ व ३ वर्षांचा CI व SI मधील फरक दिल्यास पूर्ण गणित न मांडता थेट (R/100)² सूत्राने उत्तर काढा.",
      semi: "Solve 2-year and 3-year CI − SI difference prompts directly via P(r/100)² in 5 seconds.",
      en: "Use exact 2-yr and 3-yr CI − SI formulas to find either Difference or Principal P.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (ट्री मधला अतिरिक्त भाग)",
      semi: "Method 1: Extra Branches in Pascal Tree",
      en: "Method 1: Compound Extra Terms (b or 3b+c)",
    },
    basicBody: {
      mr: "२ वर्षांत SI = 2a व CI = 2a + b ⇒ फरक = फक्त b = a चे R% = P(R/100)². ३ वर्षांत SI = 3a व CI = 3a + 3b + c ⇒ फरक = 3b + c!",
      semi: "2-yr diff = b = P(R/100)²; 3-yr diff = 3b + c!",
      en: "SI has only 'a' terms; CI minus SI equals the compound branches b (2yr) or 3b+c (3yr).",
    },
    shortcutTitle: {
      mr: "पद्धत २: थेट MPSC फरक सूत्रे (2Yr & 3Yr)",
      semi: "Method 2: Direct 2-Year & 3-Year Difference Formulas",
      en: "Method 2: Instant 2-Yr & 3-Yr CI − SI Equations",
    },
    shortcutBody: {
      mr: "१) २ वर्षे फरक D₂ = P × (R/100)². २) ३ वर्षे फरक D₃ = P × (R/100)² × (300 + R)/100! जर D₂ दिले व मुद्दल P विचारले तर P = D₂ × (100/R)² वापरा!",
      semi: "2-yr Diff = P(R/100)²; 3-yr Diff = P(R/100)² × (300+R)/100. Note: Ratio D₃ / D₂ = (300+R)/100!",
      en: "Solve for P or D directly with P(R/100)² for 2 yrs and ×(300+R)/100 for 3 yrs.",
    },
    shortcutFormulaLatex:
      "D_2 = P\\left(\\frac{R}{100}\\right)^2,\\quad D_3 = D_2\\cdot\\frac{300+R}{100}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): कोणत्या मुद्दलाचे द.सा.द.शे. १०% दराने २ वर्षांच्या चक्रवाढ व सरळव्याजातील फरक ₹५० येईल?",
      semi: "Ex (MPSC Combine): Find Principal if CI − SI difference at 10% for 2 years is ₹50.",
      en: "Ex: For what Principal is the 2-year CI − SI difference at 10% equal to ₹50?",
    },
    exampleAnswer: {
      mr: "50 = P × (10/100)² = P × (1/100) ⇒ P = 50 × 100 = ₹5,000!",
      semi: "50 = P / 100 ⇒ P = ₹5,000!",
      en: "50 = P × (1/10)² ⇒ P = ₹5,000!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: १ वर्षाच्या वार्षिक आकारणीत चक्रवाढ व्याज व सरळव्याज नेहमी समान असतात (फरक = ₹0); फरक फक्त २+ वर्षे किंवा सहामाही आकारणीतच येतो!",
      semi: "Trap: For 1 year compounded annually, CI equals SI (Diff = ₹0). Differences appear from 2+ yrs or half-yearly!",
      en: "Trap: Annual 1-year CI and SI are identical (difference = 0).",
    },
  },
  {
    id: "interest-m4",
    shortCode: "M4",
    badge: "सहामाही दर",
    title: {
      mr: "सहामाही (Half-Yearly), तिमाही आकारणी व हप्ते (Installments)",
      semi: "Half-Yearly / Quarterly Compounding & CI Installments",
      en: "Half-Yearly, Quarterly Compounding & CI Installments",
    },
    summary: {
      mr: "आकारणी सहामाही म्हटल्यास दर निम्मा (R/2) व मुदत दुप्पट (2T) करा; तिमाही म्हटल्यास दर एक-चतुर्थांश (R/4) व मुदत चौपट (4T) करा!",
      semi: "Half-yearly: halve R and double T (R/2, 2T). Quarterly: quarter R and quadruple T (R/4, 4T).",
      en: "Adjust rate and compounding periods cleanly for half-yearly, quarterly, and CI installments.",
    },
    basicTitle: {
      mr: "पद्धत १: दर व टप्पे रूपांतर नियम",
      semi: "Method 1: Rate & Period Scaling",
      en: "Method 1: Scale Rate and Periods First",
    },
    basicBody: {
      mr: "द.सा.द.शे. 20% दराने 1 वर्षाचे सहामाही चक्रवाढ व्याज म्हणजे नवीन दर = 20 ÷ 2 = 10% आणि एकूण टप्पे = 1 × 2 = 2 टप्पे ⇒ 10% ने 2 टप्प्यांत 21% व्याज मिळते!",
      semi: "20% p.a. half-yearly for 1 yr ⇒ Effective Rate = 10%, Periods = 2 ⇒ Net CI = 10+10+1 = 21%.",
      en: "Convert 20% for 1 yr half-yearly into 10% for 2 cycles → 21% net interest.",
    },
    shortcutTitle: {
      mr: "पद्धत २: सहामाही/तिमाही व २-हप्ता गुणोत्तर ट्रिक",
      semi: "Method 2: Period Table & 2-Year Equal Installment",
      en: "Method 2: Instant Scaling & Installment Ratio",
    },
    shortcutBody: {
      mr: "सहामाही: (R/2, 2T); तिमाही: (R/4, 4T)! २ समान वार्षिक हप्ते (Rate 10% = 1/10): वर्ष १ (10→11) ला 11 ने गुणा ⇒ (110→121) + वर्ष २ (100→121) ⇒ कर्ज = 210, प्रत्येक हप्ता = 121!",
      semi: "2 Equal CI Installments at 10%: 10:11 → 110:121, 100:121 ⇒ Total Loan 210 pays two ₹121 installments!",
      en: "Scale year-1 ratio (a:b) by b to match installment b² in both years.",
    },
    shortcutFormulaLatex:
      "\\text{Half-Yr: } \\frac{R}{2},\\,2T \\quad|\\quad \\text{Quarter: } \\frac{R}{4},\\,4T",
    examplePrompt: {
      mr: "उदा. (पोलीस/TCS): ₹10,000 वर द.सा.द.शे. 20% दराने सहामाही आकारणीने 1 वर्षाचे चक्रवाढ व्याज किती?",
      semi: "Ex (TCS): Find CI on ₹10,000 at 20% p.a. compounded half-yearly for 1 year.",
      en: "Ex: CI on ₹10,000 at 20% p.a. compounded half-yearly for 1 year:",
    },
    exampleAnswer: {
      mr: "नवीन दर = 10%, टप्पे = 2 ⇒ 2 वर्षांचे प्रभावी व्याज = 21% ⇒ 10,000 × 21% = ₹2,100!",
      semi: "New R = 10%, n = 2 ⇒ 21% of 10,000 = ₹2,100!",
      en: "10% for 2 cycles = 21% of ₹10,000 = ₹2,100!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: १ वर्षाचे सहामाही चक्रवाढ व वार्षिक सरळव्याज यांत फरक असतो! २०% वार्षिक SI = ₹2,000 पण सहामाही CI = ₹2,100 (₹100 जास्त)!",
      semi: "Trap: 1-yr half-yearly CI is HIGHER than 1-yr annual SI by P(R/200)²!",
      en: "Trap: 1-year half-yearly CI exceeds 1-year SI because interest compounds at 6 months.",
    },
  },
];

export const INTEREST_GAME_DECK: ChapterGameDeck = {
  chapterId: "interest",
  chapterTitle: {
    mr: "सरळव्याज व चक्रवाढ व्याज",
    semi: "Simple & Compound Interest",
    en: "Simple & Compound Interest",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत दामदुप्पट, २:१ / ३:३:१ ट्री, फरक व सहामाही प्रश्न सोडवा!",
    semi: "60-second Police Bharti, Talathi TCS & MPSC Speed Sprint!",
    en: "Master SI, CI Tree, Difference & Half-Yearly in 60 seconds!",
  },
  matchSubtitle: {
    mr: "पास्कल ट्री, फरक सूत्र आणि प्रभावी दरांच्या जोड्या जुळवा.",
    semi: "Match SI/CI Formulas & Rates Accurately.",
    en: "Pair SI/CI shortcuts and values cleanly.",
  },
  sprintCards: [
    {
      id: "in-s1",
      prompt: {
        mr: "₹5,000 वर द.सा.द.शे. 8% दराने 3 वर्षांचे सरळव्याज (SI) किती?",
        semi: "Simple Interest on ₹5,000 at 8% p.a. for 3 years?",
        en: "Find SI on ₹5,000 at 8% p.a. for 3 years:",
      },
      options: [
        { label: "₹1,000", correct: false },
        { label: "₹1,200", correct: true },
        { label: "₹1,400", correct: false },
        { label: "₹800", correct: false },
      ],
      hint: {
        mr: "(5000 × 8 × 3) ÷ 100 = 50 × 24 = ₹1,200.",
        semi: "50 × 8 × 3 = ₹1,200.",
        en: "PRT/100 = 5000 × 24% = ₹1,200.",
      },
    },
    {
      id: "in-s2",
      prompt: {
        mr: "सरळव्याजाने एक रक्कम 10% दराने किती वर्षांत तिप्पट (3 Times) होईल?",
        semi: "In how many years will a sum TRIPLE at 10% p.a. Simple Interest?",
        en: "In how many years does a sum triple at 10% SI?",
      },
      promptLatex: "R\\cdot T = 100(n-1)",
      options: [
        { label: "30 वर्षे", correct: false },
        { label: "20 वर्षे", correct: true },
        { label: "10 वर्षे", correct: false },
        { label: "25 वर्षे", correct: false },
      ],
      hint: {
        mr: "10 × T = 100 × (3 − 1) = 200 ⇒ T = 20 वर्षे.",
        semi: "10T = 200 ⇒ 20 years.",
        en: "T = 100(3−1)/10 = 20 years.",
      },
    },
    {
      id: "in-s3",
      prompt: {
        mr: "सरळव्याजाने एक रक्कम 5 वर्षांत दुप्पट होते, तर तीच रक्कम 4 पट (4 Times) होण्यास किती वर्षे लागतील?",
        semi: "Under SI, a sum doubles in 5 years. Years to become 4 times?",
        en: "A sum doubles in 5 yrs at SI. Years to become 4 times:",
      },
      options: [
        { label: "10 वर्षे", correct: false },
        { label: "15 वर्षे", correct: true },
        { label: "20 वर्षे", correct: false },
        { label: "12 वर्षे", correct: false },
      ],
      hint: {
        mr: "(4−1)/(2−1) × 5 = 3 × 5 = 15 वर्षे.",
        semi: "3 × 5 = 15 years.",
        en: "(4−1)/(2−1) × 5 = 15 years.",
      },
    },
    {
      id: "in-s4",
      prompt: {
        mr: "चक्रवाढ व्याजाने (CI) एक रक्कम 4 वर्षांत दुप्पट होते, तर त्याच दराने ती 8 पट होण्यास किती वर्षे लागतील?",
        semi: "Under CI, a sum doubles in 4 years. Years to become 8 times?",
        en: "Under CI a sum doubles in 4 yrs. Years to become 8 times:",
      },
      options: [
        { label: "28 वर्षे", correct: false },
        { label: "16 वर्षे", correct: false },
        { label: "12 वर्षे", correct: true },
        { label: "8 वर्षे", correct: false },
      ],
      hint: {
        mr: "CI घात नियम: 8 = 2³ ⇒ 4 × 3 = 12 वर्षे!",
        semi: "8 = 2³ ⇒ 4 × 3 = 12 years.",
        en: "2³ → 4 × 3 = 12 years.",
      },
    },
    {
      id: "in-s5",
      prompt: {
        mr: "₹10,000 वर 10% दराने 2 वर्षांचे चक्रवाढ व्याज (CI) किती?",
        semi: "Compound Interest on ₹10,000 at 10% p.a. for 2 years?",
        en: "Find CI on ₹10,000 at 10% p.a. for 2 years:",
      },
      options: [
        { label: "₹2,000", correct: false },
        { label: "₹2,100", correct: true },
        { label: "₹2,200", correct: false },
        { label: "₹1,100", correct: false },
      ],
      hint: {
        mr: "2 वर्षे पॅटर्न 2:1 ⇒ 2(1000) + 1(100) = ₹2,100.",
        semi: "21% of 10,000 = ₹2,100.",
        en: "2a + b = 2000 + 100 = ₹2,100.",
      },
    },
    {
      id: "in-s6",
      prompt: {
        mr: "₹10,000 वर 10% दराने 3 वर्षांचे चक्रवाढ व्याज (CI) किती?",
        semi: "Compound Interest on ₹10,000 at 10% p.a. for 3 years?",
        en: "Find CI on ₹10,000 at 10% p.a. for 3 years:",
      },
      promptLatex: "\\text{CI}_3 = 3a + 3b + c",
      options: [
        { label: "₹3,000", correct: false },
        { label: "₹3,300", correct: false },
        { label: "₹3,310", correct: true },
        { label: "₹3,610", correct: false },
      ],
      hint: {
        mr: "3:3:1 ⇒ 3(1000) + 3(100) + 1(10) = ₹3,310.",
        semi: "33.1% of 10,000 = ₹3,310.",
        en: "3000 + 300 + 10 = ₹3,310.",
      },
    },
    {
      id: "in-s7",
      prompt: {
        mr: "₹8,000 वर 5% दराने 2 वर्षांच्या चक्रवाढ व सरळव्याजातील फरक (CI − SI) किती?",
        semi: "Difference between CI and SI on ₹8,000 at 5% p.a. for 2 years?",
        en: "Find 2-year CI − SI difference on ₹8,000 at 5% p.a.:",
      },
      promptLatex: "P\\left(\\frac{R}{100}\\right)^2",
      options: [
        { label: "₹40", correct: false },
        { label: "₹20", correct: true },
        { label: "₹25", correct: false },
        { label: "₹10", correct: false },
      ],
      hint: {
        mr: "8000 × (5/100)² = 8000 × 1/400 = ₹20.",
        semi: "8000 / 400 = ₹20.",
        en: "8000 × (1/20)² = ₹20.",
      },
    },
    {
      id: "in-s8",
      prompt: {
        mr: "10% दराने 2 वर्षांच्या चक्रवाढ व सरळव्याजातील फरक ₹50 असेल, तर मुद्दल (Principal) किती?",
        semi: "2-year CI − SI difference at 10% p.a. is ₹50. Find Principal.",
        en: "At 10% p.a., 2-year CI − SI difference is ₹50. Principal:",
      },
      options: [
        { label: "₹500", correct: false },
        { label: "₹2,500", correct: false },
        { label: "₹5,000", correct: true },
        { label: "₹10,000", correct: false },
      ],
      hint: {
        mr: "50 = P × (10/100)² = P/100 ⇒ P = ₹5,000.",
        semi: "P = 50 × 100 = ₹5,000.",
        en: "50 = P/100 ⇒ ₹5,000.",
      },
    },
    {
      id: "in-s9",
      prompt: {
        mr: "₹10,000 वर 10% दराने 3 वर्षांच्या चक्रवाढ व सरळव्याजातील फरक किती?",
        semi: "3-year CI − SI difference on ₹10,000 at 10% p.a.?",
        en: "3-year CI − SI difference on ₹10,000 at 10% p.a.:",
      },
      options: [
        { label: "₹100", correct: false },
        { label: "₹300", correct: false },
        { label: "₹310", correct: true },
        { label: "₹410", correct: false },
      ],
      hint: {
        mr: "3:3:1 मधील '3b + c' = 3(100) + 10 = ₹310!",
        semi: "3b + c = 3(100) + 10 = ₹310.",
        en: "3310 − 3000 = ₹310.",
      },
    },
    {
      id: "in-s10",
      prompt: {
        mr: "₹10,000 वर द.सा.द.शे. 20% दराने सहामाही (Half-Yearly) आकारणीने 1 वर्षाचे चक्रवाढ व्याज किती?",
        semi: "CI on ₹10,000 at 20% p.a. compounded half-yearly for 1 year?",
        en: "CI on ₹10,000 at 20% p.a. compounded half-yearly for 1 yr:",
      },
      options: [
        { label: "₹2,000", correct: false },
        { label: "₹2,100", correct: true },
        { label: "₹2,200", correct: false },
        { label: "₹1,050", correct: false },
      ],
      hint: {
        mr: "सहामाही ⇒ दर = 10%, टप्पे = 2 ⇒ 21% of 10,000 = ₹2,100.",
        semi: "Half-yearly: 10% for 2 cycles = 21% = ₹2,100.",
        en: "10% for 2 periods = ₹2,100.",
      },
    },
  ],
  matchRounds: [
    {
      id: "in-mr-1",
      title: {
        mr: "राउंड १: पास्कल ट्री व फरक सूत्रे",
        semi: "Round 1: Pascal Tree & Difference Rules",
        en: "Round 1: CI Tree & Difference Match",
      },
      pairs: [
        { id: "inp1", left: "SI तिप्पट (n=3)", rightLatex: "R\\times T = 200" },
        { id: "inp2", left: "CI पॅटर्न २ वर्षे", rightLatex: "2 : 1" },
        { id: "inp3", left: "CI पॅटर्न ३ वर्षे", rightLatex: "3 : 3 : 1" },
        { id: "inp4", left: "2 वर्षांचा CI−SI फरक", rightLatex: "P\\left(\\frac{R}{100}\\right)^2" },
      ],
    },
    {
      id: "in-mr-2",
      title: {
        mr: "राउंड २: प्रभावी % व सहामाही नियम",
        semi: "Round 2: Effective CI% & Half-Yearly",
        en: "Round 2: Effective CI% & Doubling",
      },
      pairs: [
        { id: "inp5", left: "10% दर, 2 वर्षे CI %", rightLatex: "21\\%" },
        { id: "inp6", left: "10% दर, 3 वर्षे CI %", rightLatex: "33.1\\%" },
        { id: "inp7", left: "सहामाही चक्रवाढ नियम", rightLatex: "\\frac{R}{2},\\; 2T" },
        { id: "inp8", left: "CI: 4 वर्षांत दुप्पट ⇒ 8 पट", rightLatex: "12\\text{ वर्षे}" },
      ],
    },
  ],
};
