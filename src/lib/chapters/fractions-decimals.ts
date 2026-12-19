import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const FRACTIONS_DECIMALS_MODULES: ChapterTopicModule[] = [
  {
    id: "fractions-decimals-m1",
    shortCode: "M1",
    badge: "लहान–मोठेपणा ट्रिक",
    title: {
      mr: "शून्य पाया: व्यवहारी अपूर्णांक व लहान–मोठेपणा (Cross-Multiply + समान फरक)",
      semi: "Zero Foundation: Comparing Fractions — Cross-Multiply & Equal-Diff Rule",
      en: "Fraction Types & Rapid Size Comparison",
    },
    summary: {
      mr: "ल.सा.वी. काढून वेळ न घालवता कोणतेही २ अपूर्णांक 'तिरप्या गुणाकाराने' २ सेकंदांत तुलना करा; आणि ४–५ अपूर्णांक दिल्यास 'समान फरक नियम' पहा!",
      semi: "Skip tedious LCM conversions: compare any two fractions via Cross-Multiplication (a×d vs b×c) in 2 seconds, or use the Equal-Difference rule on 4-fraction lists!",
      en: "Use cross-multiplication for pairs and equal-difference ranking for lists of proper fractions.",
    },
    basicTitle: {
      mr: "पद्धत १: तिरपा गुणाकार (a/b vs c/d ⇒ a×d बनाम b×c)",
      semi: "Method 1: Upward Cross-Multiply (a×d vs b×c)",
      en: "Method 1: Cross-Multiplication Comparison",
    },
    basicBody: {
      mr: "3/4 आणि 5/7 ची तुलना करताना उजव्या खालून डाव्या वर तिरपा गुणाकार लिहा: (3 × 7 = 21) विरुद्ध (5 × 4 = 20). 21 > 20 असल्याने तात्काळ 3/4 मोठा!",
      semi: "Compare 3/4 vs 5/7 by multiplying upward: left gets 3×7 = 21, right gets 5×4 = 20. Since 21 > 20, 3/4 is bigger!",
      en: "Multiply each numerator by the opposite denominator and compare the two integers.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'समान फरक' (Equal Difference) १५-सेकंद MPSC ट्रिक",
      semi: "Method 2: Proper Fraction Equal-Difference Rule",
      en: "Method 2: Equal-Difference Ordering Trick",
    },
    shortcutBody: {
      mr: "जर सर्व अपूर्णांक शुद्ध (अंश < छेद) असतील आणि अंश व छेदातील फरक समान असेल (उदा. 5/6, 7/8, 9/10, 11/12 मध्ये फरक 1 आहे), तर ज्याचा अंश मोठा तो अपूर्णांक सर्वात मोठा (11/12)!",
      semi: "When all proper fractions (N < D) share the same gap (D − N), the fraction with the LARGEST numerator is ALWAYS the largest (11/12 > 9/10 > 7/8 > 5/6)!",
      en: "Among proper fractions with identical (D − N), larger numerator implies larger fraction.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\frac{a}{b} > \\frac{c}{d} \\iff ad > bc \\\\[4pt] N<D \\text{ व } (D-N)\\text{ समान} \\implies \\text{मोठा अंश मोठा} \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): 5/6, 7/8, 9/10, 11/12 यांपैकी सर्वात मोठा व सर्वात लहान अपूर्णांक कोणता?",
      semi: "Ex (Police Bharti): Among 5/6, 7/8, 9/10, 11/12, find the largest and smallest fraction.",
      en: "Ex: Identify the largest and smallest among 5/6, 7/8, 9/10, 11/12.",
    },
    exampleAnswer: {
      mr: "सर्वात मोठा 11/12 व सर्वात लहान 5/6 — सर्व शुद्ध अपूर्णांकांत फरक 1 समान असल्याने फक्त अंश (11 मोठा, 5 लहान) पहा!",
      semi: "Largest 11/12, Smallest 5/6 — all are proper with gap 1, so largest numerator 11 wins!",
      en: "Largest is 11/12; smallest is 5/6.",
    },
    examTrap: {
      mr: "'समान फरक' नियम उलट फक्त अशुद्ध अपूर्णांकात (अंश > छेद, उदा. 7/6 vs 11/10) बदलतो — म्हणून आधी अंश < छेद आहे का नक्की पहा!",
      semi: "The Equal-Difference rule REVERSES for improper fractions (N > D)! Always confirm N < D first.",
      en: "Verify every fraction is proper (Numerator < Denominator) before applying the largest-numerator shortcut.",
    },
  },
  {
    id: "fractions-decimals-m2",
    shortCode: "M2",
    badge: "दशांश घर व भागाकार",
    title: {
      mr: "दशांश गुणाकार–भागाकार व 'समान दशांश घर' शॉर्टकट",
      semi: "Decimal Multiplication & Division — 'Balance Decimal Places' Trick",
      en: "Decimal Operations & Place-Balancing Shortcut",
    },
    summary: {
      mr: "पोलीस भरती व सरळसेवेतील सर्वात जास्त चुकणारे गणित म्हणजे 0.04 × 0.005 किंवा 0.48 ÷ 0.012! शून्य मोजून 'समान दशांश घर' केले की एकही चूक होत नाही.",
      semi: "Police & Saralseva candidates drop easy marks on decimal zeros (0.04 × 0.005 or 0.48 ÷ 0.012). Balance trailing decimal places before dividing!",
      en: "Sum decimal places in multiplication; equalize decimal places to cancel decimals in division.",
    },
    basicTitle: {
      mr: "पद्धत १: गुणाकारात एकूण दशांश घरे मोजा (0 मोजणी)",
      semi: "Method 1: Total Decimal Places in Multiplication",
      en: "Method 1: Decimal Digit Counting Rule",
    },
    basicBody: {
      mr: "0.04 × 0.005 सोडवताना दशांश विसरा: 4 × 5 = 20. आता एकूण दशांश घरे मोजा: 2 + 3 = 5 घरे! डावीकडे शून्य लावून 5 घरे पूर्ण करा ⇒ 0.00020 = 0.0002!",
      semi: "For 0.04 × 0.005: multiply 4 × 5 = 20, count 2 + 3 = 5 decimal digits ⇒ 0.00020 = 0.0002 (note: trailing 0 after 2 comes from 4×5=20!).",
      en: "Multiply integers, then place the decimal point left by the sum of decimal digit counts.",
    },
    shortcutTitle: {
      mr: "पद्धत २: भागाकारात 'समान घरे करून दशांश उडवा' नियम",
      semi: "Method 2: Equalize Decimal Places to Eliminate Points in Division",
      en: "Method 2: Decimal Cancellation in Division",
    },
    shortcutBody: {
      mr: "0.48 ÷ 0.012 मध्ये अंशात २ घरे व छेदात ३ घरे आहेत. अंशात १ शून्य वाढवून दोन्हीकडे ३-३ घरे करा: 0.480 ÷ 0.012 ⇒ आता दशांश कट = 480 ÷ 12 = 40!",
      semi: "In 0.48 ÷ 0.012, equalize to 3 decimal places each by adding a zero: 0.480 ÷ 0.012 = 480 ÷ 12 = 40 cleanly!",
      en: "Pad zeros until numerator and denominator match in decimal length, then divide integers.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} 0.04 \\times 0.005 \\xrightarrow{2+3=5\\text{ घरांत}} 0.00020 = 0.0002 \\\\[4pt] \\frac{0.48}{0.012} = \\frac{0.480}{0.012} = \\frac{480}{12} = 40 \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): 0.04 × 0.005 आणि 0.48 ÷ 0.012 यांची अचूक उत्तरे काढा.",
      semi: "Ex (Police Bharti): Compute 0.04 × 0.005 and 0.48 ÷ 0.012 without decimal slip-ups.",
      en: "Ex: Evaluate 0.04 × 0.005 and 0.48 ÷ 0.012.",
    },
    exampleAnswer: {
      mr: "0.0002 आणि 40 — (4×5=20, 5 घरे मागे ⇒ 0.00020 = 0.0002; तसेच 480 ÷ 12 = 40!).",
      semi: "0.0002 & 40 — (20 shifted 5 places left = 0.0002; 0.480/0.012 = 480/12 = 40!).",
      en: "0.0002 and 40.",
    },
    examTrap: {
      mr: "0.04 × 0.005 मध्ये 20 मधला '0' धरून 5 घरे मोजावी लागतात; आधीच 0 कापला तर 0.00002 ही गंभीर चूक होते!",
      semi: "Always keep the trailing 0 of 4 × 5 = 20 BEFORE counting 5 decimal places left (0.00020 = 0.0002)!",
      en: "Count total decimal places before dropping any trailing zeros from integer products.",
    },
  },
  {
    id: "fractions-decimals-m3",
    shortCode: "M3",
    badge: "आवर्ती दशांश (9/90 ट्रिक)",
    title: {
      mr: "आवर्ती दशांश अपूर्णांक (Recurring Decimals) → साधे अपूर्णांक p/q ट्रिक",
      semi: "Recurring Decimals to p/q — Pure (9 / 99) & Mixed (90) 10-Sec Rule",
      en: "Converting Pure & Mixed Recurring Decimals",
    },
    summary: {
      mr: "0.333..., 0.2727... किंवा 0.2777... चे p/q रूप विचारल्यास x, 10x, 100x समीकरण मांडू नका — थेट 'रेघ = ९, बिना-रेघ = ०' नियम वापरा!",
      semi: "Never set up x, 10x, 100x algebra! Use the 5-sec Bar Rule: every digit under bar puts 9, non-bar decimal digit puts 0 in denominator, and subtract non-bar from numerator!",
      en: "Convert any repeating decimal using 9s for bar digits and 0s for non-bar decimal digits.",
    },
    basicTitle: {
      mr: "पद्धत १: शुद्ध आवर्ती (सगळ्या अंकांवर रेघ: 0.a̅, 0.ab̅)",
      semi: "Method 1: Pure Recurring (All Decimal Digits Under Bar)",
      en: "Method 1: Pure Recurring Conversion",
    },
    basicBody: {
      mr: "जेवढ्या अंकांवर रेघ तेवढे ९ छेदात द्या: 0.3̅ = 3/9 = 1/3 | 0.27̅ = 27/99 = 3/11 | 0.123̅ = 123/999 = 41/333.",
      semi: "Denominator gets one 9 per bar digit: 0.3̅ = 3/9 = 1/3 | 0.27̅ = 27/99 = 3/11!",
      en: "Divide the repeating block by as many 9s as repeating digits.",
    },
    shortcutTitle: {
      mr: "पद्धत २: मिश्र आवर्ती (0.ab̅ → (ab − a) / 90 नियम)",
      semi: "Method 2: Mixed Recurring (0.ab̅ = (ab − a) / 90)",
      en: "Method 2: Mixed Recurring Formula",
    },
    shortcutBody: {
      mr: "0.27̅ (फक्त 7 वर रेघ): अंशात पूर्ण संख्या 27 मधून बिना-रेघ 2 वजा करा (27 − 2 = 25). छेदात १ रेघेचा ९ व १ बिना-रेघेचा ० (= 90) ⇒ 25/90 = 5/18!",
      semi: "For 0.27̅ (bar on 7 only): Numerator = 27 − 2 = 25; Denominator = 90 (one 9, one 0) ⇒ 25/90 = 5/18!",
      en: "Subtract the non-repeating prefix from total digits and divide by 9s followed by 0s.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} 0.\\overline{ab} = \\frac{ab}{99} \\quad|\\quad 0.a\\overline{b} = \\frac{ab - a}{90} \\\\[4pt] 0.2\\overline{7} = \\frac{27 - 2}{90} = \\frac{25}{90} = \\frac{5}{18} \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (MPSC/TCS): 0.2777... (0.27̅) चे संक्षिप्त p/q रूप कोणते?",
      semi: "Ex (MPSC/TCS): Express 0.2777... (0.27̅) as a simplified fraction p/q.",
      en: "Ex: Convert 0.2777... into lowest fraction form.",
    },
    exampleAnswer: {
      mr: "5/18 — अंशात (27 − 2 = 25) व छेदात 90 ⇒ 25/90 = 5/18!",
      semi: "5/18 — Numerator (27 − 2) = 25 over 90 ⇒ 25/90 = 5/18!",
      en: "5/18 (from 25/90).",
    },
    examTrap: {
      mr: "जर दशांशाआधी पूर्णांक असेल (उदा. 2.3̅), तर पूर्णांक बाजूला ठेवून 2 + 3/9 = 2 + 1/3 = 7/3 करा — 23/90 करण्याची चूक करू नका!",
      semi: "Keep whole numbers BEFORE the decimal point separate: 2.3̅ = 2 + 3/9 = 7/3 (never subtract across the point into denominator 90)!",
      en: "Apply the 9/90 rule only to digits after the decimal point; add whole integer part separately.",
    },
  },
  {
    id: "fractions-decimals-m4",
    shortCode: "M4",
    badge: "सरळरूप व शिडी अपूर्णांक",
    title: {
      mr: "बीजगणितीय दशांश सरळरूप ((a³±b³)) व शिडी अपूर्णांक (Ladder Fractions)",
      semi: "Algebraic Decimal Simplification (a³±b³) & Ladder Fractions",
      en: "Algebraic Decimal Identities & Continued Fractions",
    },
    summary: {
      mr: "(0.73³ + 0.27³) सारख्या विशाल दशांश गणितात कधीही घन काढायचा नसतो — नित्यसमीकरणे ओळखल्यास फक्त (a + b) किंवा (a − b) ने २ सेकंदांत उत्तर येते!",
      semi: "Never cube decimals like 0.73³! Spot standard algebraic patterns where numerator/denominator cancel to leave simply (a + b) or (a − b)!",
      en: "Recognize cube/square decimal identities and resolve continued ladder fractions bottom-up.",
    },
    basicTitle: {
      mr: "पद्धत १: नित्यसमीकरण शॉर्टकट ((a³+b³)/(a²−ab+b²) = a+b)",
      semi: "Method 1: Instant Cube & Square Cancellation Rules",
      en: "Method 1: Algebraic Identity Shortcuts",
    },
    basicBody: {
      mr: "१) (a³ + b³) ÷ (a² − ab + b²) = थेट (a + b). २) (a³ − b³) ÷ (a² + ab + b²) = थेट (a − b). ३) [(a+b)² + (a−b)²] ÷ (a² + b²) = नेहमी 2 आणि [(a+b)² − (a−b)²] ÷ ab = नेहमी 4!",
      semi: "1) (a³+b³)/(a²−ab+b²) = a+b. 2) (a³−b³)/(a²+ab+b²) = a−b. 3) ((a+b)²+(a−b)²)/(a²+b²) = 2; ((a+b)²−(a−b)²)/(ab) = 4!",
      en: "Identify a and b and evaluate the reduced linear expression directly.",
    },
    shortcutTitle: {
      mr: "पद्धत २: शिडी अपूर्णांक (Continued Fraction) खालून वर सोडवणे",
      semi: "Method 2: Bottom-Up Ladder Fraction Evaluation",
      en: "Method 2: Solving Continued Fractions Bottom-Up",
    },
    shortcutBody: {
      mr: "1 + 1/(1 + 1/3) सोडवताना सगळ्यात तळातून सुरुवात करा: 1 + 1/3 = 4/3; नंतर 1/(4/3) म्हणजे व्यस्त 3/4; शेवटी 1 + 3/4 = 7/4!",
      semi: "For 1 + 1/(1 + 1/3), evaluate the deepest denominator first: 1 + 1/3 = 4/3, flip to 3/4, then 1 + 3/4 = 7/4!",
      en: "Resolve the bottom-most denominator, invert when dividing into 1, and climb upward.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\frac{a^3 + b^3}{a^2 - ab + b^2} = a + b \\quad|\\quad \\frac{a^3 - b^3}{a^2 + ab + b^2} = a - b \\\\[4pt] \\frac{(a+b)^2 - (a-b)^2}{ab} = 4 \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): (0.73 × 0.73 × 0.73 + 0.27 × 0.27 × 0.27) ÷ (0.73² − 0.73 × 0.27 + 0.27²) = ?",
      semi: "Ex (MPSC): Evaluate (0.73³ + 0.27³) ÷ (0.73² − 0.73×0.27 + 0.27²).",
      en: "Ex: Simplify (0.73³ + 0.27³) / (0.73² − 0.73×0.27 + 0.27²).",
    },
    exampleAnswer: {
      mr: "1 — a = 0.73 आणि b = 0.27 असल्याने उत्तर थेट a + b = 0.73 + 0.27 = 1.00!",
      semi: "1 — Recognizing (a³+b³)/(a²−ab+b²) = a + b gives 0.73 + 0.27 = 1!",
      en: "1 (via a + b = 0.73 + 0.27).",
    },
    examTrap: {
      mr: "जर वजाबाकी (a³ − b³) वर असेल तर उत्तर (a − b) घ्या; आणि कधीकधी परीक्षा हॉलमध्ये उलटे विचारून 1/(a+b) देतात — अंश व छेद नीट पहा!",
      semi: "Check if (a²−ab+b²) is on TOP or BOTTOM: if inverted, the answer becomes 1/(a+b)!",
      en: "Verify whether the cube sum sits in numerator or denominator before taking a ± b.",
    },
  },
];

export const FRACTIONS_DECIMALS_GAME_DECK: ChapterGameDeck = {
  chapterId: "fractions-decimals",
  chapterTitle: {
    mr: "अपूर्णांक व दशांश (Fractions Arena)",
    semi: "Fractions, Decimals & Recurring p/q Arena",
    en: "Fractions & Decimals Sprint",
  },
  sprintSubtitle: {
    mr: "तिरपा गुणाकार, समान फरक, दशांश घरे व 0.ab̅ → 9/90 — ६० सेकंद रॅपिड फायर!",
    semi: "60-sec drill on Fraction Comparison, Decimal Cancellation & Recurring p/q!",
    en: "Test fraction comparison & recurring decimal shortcuts under timer pressure.",
  },
  matchSubtitle: {
    mr: "आवर्ती दशांश रूपे आणि बीजगणितीय सरळरूप सूत्रे जुळवा!",
    semi: "Match Recurring Decimals & Algebraic Simplification Identities!",
    en: "Pair recurring decimals and simplification identities.",
  },
  sprintCards: [
    {
      id: "fd-s1",
      prompt: {
        mr: "3/4 आणि 5/7 यांपैकी मोठा अपूर्णांक कोणता?",
        semi: "Which fraction is larger between 3/4 and 5/7?",
        en: "Compare 3/4 and 5/7 — which is larger?",
      },
      promptLatex: "3\\times 7 = 21 \\;\\text{vs}\\; 4\\times 5 = 20",
      options: [
        { label: "3/4", correct: true },
        { label: "5/7", correct: false },
        { label: "दोन्ही समान", correct: false },
        { label: "सांगता येत नाही", correct: false },
      ],
      hint: {
        mr: "तिरपा गुणाकार: 3 × 7 = 21 > 4 × 5 = 20 ⇒ 3/4 मोठा!",
        semi: "Cross multiply: 21 > 20 ⇒ 3/4 is larger!",
        en: "21 > 20 ⇒ 3/4.",
      },
    },
    {
      id: "fd-s2",
      prompt: {
        mr: "5/6, 7/8, 9/10, 11/12 यांपैकी सर्वात मोठा अपूर्णांक कोणता?",
        semi: "Which is the largest among 5/6, 7/8, 9/10, and 11/12?",
        en: "Find the largest fraction: 5/6, 7/8, 9/10, 11/12.",
      },
      options: [
        { label: "11/12", correct: true },
        { label: "5/6", correct: false },
        { label: "9/10", correct: false },
        { label: "7/8", correct: false },
      ],
      hint: {
        mr: "समान फरक नियम (सर्व शुद्ध अपूर्णांत फरक = 1) ⇒ सर्वात मोठा अंश 11/12!",
        semi: "Proper fractions with equal gap 1 ⇒ largest numerator 11/12 wins!",
        en: "Equal diff (1) on proper fractions ⇒ 11/12.",
      },
    },
    {
      id: "fd-s3",
      prompt: {
        mr: "0.04 × 0.005 या गुणाकाराची अचूक किंमत किती?",
        semi: "What is the exact value of 0.04 × 0.005?",
        en: "Evaluate 0.04 × 0.005.",
      },
      promptLatex: "4 \\times 5 = 20 \\;(2 + 3 = 5\\text{ places})",
      options: [
        { label: "0.0002", correct: true },
        { label: "0.002", correct: false },
        { label: "0.00002", correct: false },
        { label: "0.02", correct: false },
      ],
      hint: {
        mr: "4 × 5 = 20 आणि 2 + 3 = 5 दशांश घरे मागे ⇒ 0.00020 = 0.0002!",
        semi: "20 shifted 5 places left = 0.00020 = 0.0002.",
        en: "5 decimal places: 0.00020 = 0.0002.",
      },
    },
    {
      id: "fd-s4",
      prompt: {
        mr: "0.48 ÷ 0.012 ची अचूक किंमत किती येईल?",
        semi: "Calculate the value of 0.48 ÷ 0.012.",
        en: "Divide 0.48 by 0.012.",
      },
      promptLatex: "\\frac{0.480}{0.012} = \\frac{480}{12}",
      options: [
        { label: "40", correct: true },
        { label: "4", correct: false },
        { label: "0.4", correct: false },
        { label: "400", correct: false },
      ],
      hint: {
        mr: "दोन्हीकडे ३-३ दशांश घरे करून पॉइंट उडवा: 480 ÷ 12 = 40!",
        semi: "Equalize decimal places: 0.480 / 0.012 = 480 / 12 = 40!",
        en: "480 ÷ 12 = 40.",
      },
    },
    {
      id: "fd-s5",
      prompt: {
        mr: "0.333... (0.3̅) या आवर्ती दशांशाचे संक्षिप्त साधे अपूर्णांक रूप कोणते?",
        semi: "Convert 0.333... (0.3̅) into its simplest fraction p/q.",
        en: "Express 0.333... as a simplified fraction.",
      },
      promptLatex: "0.\\overline{3} = \\frac{3}{9}",
      options: [
        { label: "1/3", correct: true },
        { label: "3/10", correct: false },
        { label: "1/9", correct: false },
        { label: "3/99", correct: false },
      ],
      hint: {
        mr: "एका अंकावर रेघ ⇒ 3/9 = 1/3!",
        semi: "One repeating digit ⇒ 3/9 = 1/3.",
        en: "3/9 simplifies to 1/3.",
      },
    },
    {
      id: "fd-s6",
      prompt: {
        mr: "0.272727... (0.27̅) चे संक्षिप्त अपूर्णांक (p/q) रूप कोणते?",
        semi: "What is the simplified p/q form of 0.272727... (0.27̅)?",
        en: "Convert 0.272727... to lowest fraction form.",
      },
      promptLatex: "0.\\overline{27} = \\frac{27}{99}",
      options: [
        { label: "3/11", correct: true },
        { label: "27/100", correct: false },
        { label: "3/10", correct: false },
        { label: "9/33", correct: false },
      ],
      hint: {
        mr: "२ अंकांवर रेघ ⇒ 27/99; ९ ने भाग देऊन 3/11!",
        semi: "27/99 divides by 9 to give 3/11!",
        en: "27/99 = 3/11.",
      },
    },
    {
      id: "fd-s7",
      prompt: {
        mr: "0.1666... (0.16̅) चे साधे अपूर्णांक (p/q) रूप कोणते?",
        semi: "Express the mixed recurring decimal 0.1666... (0.16̅) as p/q.",
        en: "Convert 0.1666... into a fraction.",
      },
      promptLatex: "\\frac{16 - 1}{90}",
      options: [
        { label: "1/6", correct: true },
        { label: "16/99", correct: false },
        { label: "1/16", correct: false },
        { label: "5/30", correct: false },
      ],
      hint: {
        mr: "(16 − 1) ÷ 90 = 15/90 = 1/6!",
        semi: "(16 − 1)/90 = 15/90 = 1/6!",
        en: "15/90 = 1/6.",
      },
    },
    {
      id: "fd-s8",
      prompt: {
        mr: "0.2777... (0.27̅) चे संक्षिप्त p/q रूप काढा.",
        semi: "Find the simplest fraction p/q for 0.2777... (0.27̅).",
        en: "Simplify 0.2777... as p/q.",
      },
      promptLatex: "\\frac{27 - 2}{90}",
      options: [
        { label: "5/18", correct: true },
        { label: "27/90", correct: false },
        { label: "3/11", correct: false },
        { label: "7/25", correct: false },
      ],
      hint: {
        mr: "(27 − 2)/90 = 25/90 = 5/18!",
        semi: "25/90 simplifies by 5 to 5/18!",
        en: "25/90 = 5/18.",
      },
    },
    {
      id: "fd-s9",
      prompt: {
        mr: "(0.73³ + 0.27³) ÷ (0.73² − 0.73×0.27 + 0.27²) ची किंमत किती?",
        semi: "Evaluate (0.73³ + 0.27³) ÷ (0.73² − 0.73×0.27 + 0.27²).",
        en: "Simplify (0.73³ + 0.27³) / (0.73² − 0.73×0.27 + 0.27²).",
      },
      promptLatex: "\\frac{a^3 + b^3}{a^2 - ab + b^2} = a + b",
      options: [
        { label: "1", correct: true },
        { label: "0.46", correct: false },
        { label: "0.73", correct: false },
        { label: "2", correct: false },
      ],
      hint: {
        mr: "थेट सूत्र: a + b = 0.73 + 0.27 = 1.00!",
        semi: "Result = a + b = 0.73 + 0.27 = 1!",
        en: "0.73 + 0.27 = 1.",
      },
    },
    {
      id: "fd-s10",
      prompt: {
        mr: "1 + 1/(1 + 1/3) या शिडी अपूर्णांकाची किंमत किती?",
        semi: "Evaluate the continued fraction 1 + 1/(1 + 1/3).",
        en: "Compute 1 + 1/(1 + 1/3).",
      },
      promptLatex: "1 + \\frac{1}{1 + \\frac{1}{3}}",
      options: [
        { label: "7/4", correct: true },
        { label: "4/3", correct: false },
        { label: "5/4", correct: false },
        { label: "7/3", correct: false },
      ],
      hint: {
        mr: "तळापासून वर: 1 + 1/3 = 4/3 ⇒ व्यस्त 3/4 ⇒ 1 + 3/4 = 7/4!",
        semi: "Bottom-up: 1 + 1/3 = 4/3 ⇒ flip 3/4 ⇒ 1 + 3/4 = 7/4!",
        en: "1 + 3/4 = 7/4.",
      },
    },
  ],
  matchRounds: [
    {
      id: "fd-match-1",
      title: {
        mr: "राउंड १: आवर्ती दशांश (Recurring) व p/q रूपे जुळवा",
        semi: "Round 1: Match Recurring Decimals to Fractions",
        en: "Round 1: Recurring Decimals to p/q",
      },
      pairs: [
        {
          id: "fdp1",
          left: "0.333... (0.3̅)",
          rightLatex: "\\frac{3}{9} = \\frac{1}{3}",
        },
        {
          id: "fdp2",
          left: "0.2727... (0.27̅)",
          rightLatex: "\\frac{27}{99} = \\frac{3}{11}",
        },
        {
          id: "fdp3",
          left: "0.1666... (0.16̅)",
          rightLatex: "\\frac{16-1}{90} = \\frac{1}{6}",
        },
        {
          id: "fdp4",
          left: "0.2777... (0.27̅)",
          rightLatex: "\\frac{27-2}{90} = \\frac{5}{18}",
        },
      ],
    },
    {
      id: "fd-match-2",
      title: {
        mr: "राउंड २: बीजगणितीय दशांश सरळरूप सूत्रे जुळवा",
        semi: "Round 2: Match Algebraic Simplification Rules",
        en: "Round 2: Algebraic Identity Rules",
      },
      pairs: [
        {
          id: "fdp5",
          left: "(a³ + b³) ÷ (a² − ab + b²)",
          rightLatex: "a + b",
        },
        {
          id: "fdp6",
          left: "(a³ − b³) ÷ (a² + ab + b²)",
          rightLatex: "a - b",
        },
        {
          id: "fdp7",
          left: "[(a+b)² + (a−b)²] ÷ (a² + b²)",
          rightLatex: "2",
        },
        {
          id: "fdp8",
          left: "[(a+b)² − (a−b)²] ÷ ab",
          rightLatex: "4",
        },
      ],
    },
  ],
};
