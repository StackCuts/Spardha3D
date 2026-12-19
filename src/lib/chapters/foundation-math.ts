import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const FOUNDATION_MATH_MODULES: ChapterTopicModule[] = [
  {
    id: "foundation-math-m1",
    shortCode: "M1",
    badge: "विभाज्यता व ९-Cancel",
    title: {
      mr: "शून्य पाया: २ ते ११ विभाज्यता कसोट्या आणि ९-Cancel ट्रिक",
      semi: "Zero Foundation: Divisibility Tests (2 to 11) & 9-Cancel Trick",
      en: "Divisibility Tests (2–11) & 9-Cancel Trick",
    },
    summary: {
      mr: "कोणत्याही मोठ्या संख्येला प्रत्यक्षात भागाकार न करता २ सेकंदांत ३, ४, ८, ९, ११ व ७२ ने भाग जातो का ते तपासा.",
      semi: "Check divisibility by 3, 4, 8, 9, 11, and 72 in 2 seconds without long division.",
      en: "Eliminate wrong MCQ options instantly using digit-sum, last-digit, and alternate-sum rules.",
    },
    basicTitle: {
      mr: "पद्धत १: प्रत्येक कसोटीमागील तर्क (२, ३, ४, ८, ९, ११)",
      semi: "Method 1: Why Each Divisibility Rule Works",
      en: "Method 1: Core Divisibility Rules Explained",
    },
    basicBody: {
      mr: "४ साठी शेवटचे २ अंक (कारण 100 ÷ 4), ८ साठी शेवटचे ३ अंक (कारण 1000 ÷ 8), तर ३ व ९ साठी सर्व अंकांची बेरीज पाहतात. ११ साठी विषम व सम स्थानच्या अंकांच्या बेरजेतील फरक 0, 11, 22... असावा लागतो.",
      semi: "Last 2 digits for ÷4, last 3 for ÷8, digit sum for ÷3 & ÷9, and |Odd − Even| = 0 or 11k for ÷11.",
      en: "Check last 2 digits for 4, last 3 digits for 8, full digit sum for 3/9, and alternating difference for 11.",
    },
    shortcutTitle: {
      mr: "पद्धत २: ९-Cancel आणि Co-Prime जोड्या (१५s ट्रिक)",
      semi: "Method 2: 9-Cancel & Co-Prime Factors (15s Trick)",
      en: "Method 2: 9-Cancel & Co-Prime Factor Rule",
    },
    shortcutBody: {
      mr: "मोठी बेरीज करत बसू नका! अंकांमधून ९ किंवा बेरीज ९ होणाऱ्या जोड्या (4+5, 7+2, 6+3) जागेवरच कापा. मोठ्या भाजकासाठी (जसे 72, 88) नेहमी सहमूळ (Co-prime, म.सा.वी.=1) जोड्या घ्या: 72 = 8×9 आणि 88 = 8×11.",
      semi: "Strike out 9s and pairs summing to 9 right inside the number! For 72 or 88, split into co-prime pairs (8×9 or 8×11).",
      en: "Cancel digit pairs summing to 9 in place; split composite divisors into co-primes (72 = 8×9).",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\text{Sum of digits} \\equiv 0 \\pmod{9} \\;|\\; |O - E| \\in \\{0, 11, 22\\} \\\\[4pt] 72 = 8 \\times 9 \\;(\\gcd(8,9)=1) \\end{gathered}",
    examplePrompt: {
      mr: "जर 45*2 या ४-अंकी संख्येला ९ ने पूर्ण भाग जात असेल, तर * च्या जागी कोणता अंक येईल?",
      semi: "If 45*2 is divisible by 9, find the digit *.",
      en: "If 45*2 is completely divisible by 9, what digit replaces *?",
    },
    exampleAnswer: {
      mr: "४+५ = ९ जागेवरच कापा! उरले * + २ = ९ ⇒ थेट * = ७!",
      semi: "Cancel 4+5=9 directly! Remaining * + 2 = 9 ⇒ * = 7.",
      en: "Cancel 4+5=9 in place; * + 2 = 9 gives * = 7 instantly.",
    },
    examTrap: {
      mr: "७२ ने भाग पाहताना 6×12 किंवा 4×18 जोडी घेऊ नका (त्या सहमूळ नाहीत); नेहमी ८ आणि ९ चीच कसोटी वापरा!",
      semi: "Never test 72 via 6×12 (not co-prime); always split into co-prime pair 8 × 9.",
      en: "Only co-prime factor pairs work reliably (use 8×9 for 72, not 6×12).",
    },
  },
  {
    id: "foundation-math-m2",
    shortCode: "M2",
    badge: "VBODMAS व रेषा कंस",
    title: {
      mr: "VBODMAS नियम, रेषा कंस (Bar) व ‘चे’ (Of) चा सापळा",
      semi: "VBODMAS Order, Vinculum Bar & 'Of' Priority",
      en: "VBODMAS Priority, Bar Bracket & 'Of' Trap",
    },
    summary: {
      mr: "सरळरूप द्या (Simplification) प्रश्नांमध्ये चुकीचा क्रम घेतल्याने उत्तर बदलते; योग्य क्रमाने ५ सेकंदांत अचूक उत्तर काढा.",
      semi: "Master bracket hierarchy and the crucial 'Of' before Division rule in simplification questions.",
      en: "Avoid classic left-to-right and 'of' before ÷ errors in exam simplifications.",
    },
    basicTitle: {
      mr: "पद्धत १: पायरी-पायरीने प्राधान्य क्रम",
      semi: "Method 1: Full VBODMAS Hierarchy",
      en: "Method 1: Step-by-Step Operation Hierarchy",
    },
    basicBody: {
      mr: "क्रम नेहमी: १) V (रेषा कंस / Vinculum), २) B (कंस: () → {} → []), ३) O (‘चे’ / Of / घात), ४) D/M (÷ व × डावीकडून उजवीकडे), ५) A/S (+ व − डावीकडून उजवीकडे).",
      semi: "Strict order: 1) Bar (Vinculum), 2) Brackets () {} [], 3) Of (चे), 4) ÷ & × left-to-right, 5) + & − left-to-right.",
      en: "Follow Vinculum → Brackets → Of → (÷, × left-to-right) → (+, − left-to-right).",
    },
    shortcutTitle: {
      mr: "पद्धत २: Term-Cut पद्धत आणि ‘चे’ लॉक (१५s ट्रिक)",
      semi: "Method 2: Term-Cut & 'Of' Lock (15s Trick)",
      en: "Method 2: Plus/Minus Term Splitter & 'Of' Lock",
    },
    shortcutBody: {
      mr: "गणित लांब असल्यास मोकळ्या + आणि − चिन्हांवर तुकडे (Terms) पाडा व प्रत्येक तुकडा वेगळा सोडवा. तसेच '12 ÷ 3 चे 2' दिसल्यास आधी 3×2 = 6 करून मग 12 ÷ 6 = 2 करा!",
      semi: "Split long expressions at top-level + and − into small independent terms, and bind 'Of' tighter than ÷.",
      en: "Break expressions at top-level +/− signs; always multiply 'of' before dividing.",
    },
    shortcutFormulaLatex:
      "\\text{V (Bar)} \\to ()\\{\\}[] \\to \\text{Of} \\to (\\div, \\times) \\to (+, -)",
    examplePrompt: {
      mr: "सोडवा: 48 ÷ 6 × 2 + 12 ÷ 3 चे 2 − bar(5 − 2) = ?",
      semi: "Evaluate: 48 ÷ 6 × 2 + 12 ÷ 3 of 2 − bar(5 − 2)",
      en: "Simplify: 48 ÷ 6 × 2 + 12 ÷ 3 of 2 − (5−2) under vinculum",
    },
    exampleAnswer: {
      mr: "(48÷6)×2 = 16; 12 ÷ (3×2) = 2; रेषा कंस (5−2) = 3 ⇒ 16 + 2 − 3 = 15!",
      semi: "(48÷6)×2 = 16; 12÷6 = 2; bar(5−2) = 3 ⇒ 16 + 2 − 3 = 15.",
      en: "16 + 2 − 3 = 15 (solving bar, 'of', and left-to-right ÷× cleanly).",
    },
    examTrap: {
      mr: "8 − bar(5 − 2) मध्ये आधी 5 − 2 = 3 करा व नंतर 8 − 3 = 5 काढा; -5 - 2 = -7 करू नका! तसेच ÷ नंतर × असल्यास आधी ÷ करा.",
      semi: "The minus before a bar stays outside: 8 − bar(5−2) = 8 − 3 = 5, NOT 8 − 5 − 2 = 1.",
      en: "A minus sign in front of a vinculum applies AFTER evaluating what is under the bar.",
    },
  },
  {
    id: "foundation-math-m3",
    shortCode: "M3",
    badge: "वर्ग-घन व मूळ ट्रिक्स",
    title: {
      mr: "१–३० वर्ग, १–१५ घन आणि २-सेकंद वर्गमूळ-घनमूळ ट्रिक्स",
      semi: "1–30 Squares, 1–15 Cubes & Instant Root Tricks",
      en: "Fast Squares, Cubes & 2-Second Roots",
    },
    summary: {
      mr: "पोलीस भरती व तलाठी परीक्षेत वेग दुप्पट करण्यासाठी वर्ग-घनाचे पॅटर्न आणि शेवटच्या अंकावरून मूळ ओळखणे शिका.",
      semi: "Use 50±d, n5², and 3-digit cube-root slicing to compute squares and roots mentally.",
      en: "Master 50±d, ending-in-5 squares, and 1-second perfect cube roots.",
    },
    basicTitle: {
      mr: "पद्धत १: एकक स्थानचा पक्का नियम (वर्ग व घन)",
      semi: "Method 1: Unit Digit Signatures of Squares & Cubes",
      en: "Method 1: Last-Digit Fingerprints",
    },
    basicBody: {
      mr: "कोणत्याही पूर्ण वर्ग संख्येचा शेवटचा अंक कधीही 2, 3, 7 किंवा 8 नसतो! तर पूर्ण घनामध्ये 2↔8 आणि 3↔7 यांची जोडी असते; बाकी सर्व अंक (0,1,4,5,6,9) तेच राहतात.",
      semi: "Perfect squares NEVER end in 2, 3, 7, or 8. In cubes, unit digits flip 2↔8 and 3↔7; all others stay identical.",
      en: "Squares never end in 2,3,7,8; cubes swap 2↔8 and 3↔7 uniquely.",
    },
    shortcutTitle: {
      mr: "पद्धत २: n5², (50±d)² व ∛ कापण्याची पद्धत (१५s ट्रिक)",
      semi: "Method 2: n5², (50±d)² & Cube-Root 3-Digit Cut",
      en: "Method 2: Mental Squares & Cube Root Slicing",
    },
    shortcutBody: {
      mr: "शेवटी ५ असल्यास: n5² = n(n+1) | 25 (उदा. 75² = 5625). ५० जवळचे वर्ग: (50±d)² = (25±d) | d² (उदा. 47² = 22|09 = 2209). घनमूळ (∛): शेवटच्या अंकावरून एकक ठरवा, शेवटचे ३ अंक कापा व पुढच्या संख्येपेक्षा लहान घन घ्या!",
      semi: "n5² = n(n+1)|25; (50±d)² = (25±d)|d² (2 digits!); Cube root: match unit digit, drop last 3 digits, floor-cube the front.",
      en: "Use n(n+1)|25 for *5², (25±d)|d² near 50, and cut last 3 digits for ∛.",
    },
    shortcutFormulaLatex:
      "(n5)^2 = n(n+1)\\mid 25 \\quad|\\quad (50\\pm d)^2 = (25\\pm d)\\mid d^2",
    examplePrompt: {
      mr: "तोंडी काढा: 47² आणि ∛17576 ची बेरीज किती?",
      semi: "Find mentally: 47² + ∛17576 = ?",
      en: "Calculate mentally: 47² + cube root of 17576.",
    },
    exampleAnswer: {
      mr: "47 = 50−3 ⇒ (25−3)|09 = 2209; 17576 शेवट 6 ⇒ एकक 6, 576 कापा, 17 पेक्षा लहान घन 2³=8 ⇒ 26 ⇒ बेरीज = 2235!",
      semi: "47² = 2209; ∛17576 = 26 (ends in 6, floor ∛17 = 2) ⇒ 2209 + 26 = 2235.",
      en: "2209 + 26 = 2235 in under 5 seconds.",
    },
    examTrap: {
      mr: "(50±d)² मध्ये d² नेहमी २ अंकी लिहा (उदा. 52² मध्ये 2² = 04 घ्या ⇒ 2704; चुकून 274 लिहू नका!).",
      semi: "Always pad d² to 2 digits in (50±d)² (e.g. 52² = 27|04, never 274).",
      en: "Pad d² with a leading zero when d ≤ 3 (52² = 2704, 48² = 2304).",
    },
  },
  {
    id: "foundation-math-m4",
    shortCode: "M4",
    badge: "वेगवान बेरीज व पक्षांतर",
    title: {
      mr: "×11 ट्रिक, 9-10 वजाबाकी, पूर्णांक अपूर्णांक व समीकरण पक्षांतर",
      semi: "×11 Multiply, 1000-Subtract & Equation Transposition",
      en: "×11 Split, 9-10 Complement & Transposition",
    },
    summary: {
      mr: "पेन न वापरता वेगवान आकडेमोड आणि x चे समीकरण सोडवण्याचे मूळ नियम (पक्षांतर) पक्के करा.",
      semi: "Multiply by 11 in 1 second, subtract from 1000/10000 cleanly, and solve linear equations error-free.",
      en: "Build mental arithmetic fluency plus rock-solid linear equation transposition.",
    },
    basicTitle: {
      mr: "पद्धत १: पक्षांतर (Transposition) आणि तिरकस गुणाकार",
      semi: "Method 1: Transposing Signs Across '='",
      en: "Method 1: Moving Terms Safely Across '='",
    },
    basicBody: {
      mr: "बरोबर (=) चिन्हाच्या पलीकडे जाताना + चे −, − चे +, × चे ÷ आणि ÷ चे × होते. मिश्र अपूर्णांकांची बेरीज करताना पूर्णांक वेगळे आणि अपूर्णांक वेगळे जोडा.",
      semi: "Across '=', + becomes −, × becomes ÷. Add mixed fractions by separating integer and fractional parts.",
      en: "Flip +↔− and ×↔÷ across '='; keep whole parts separate in mixed fraction sums.",
    },
    shortcutTitle: {
      mr: "पद्धत २: ×11 बेरीज मध्ये टाका & 9-10 वजाबाकी ट्रिक",
      semi: "Method 2: ab × 11 Split & 9-10 Subtraction",
      en: "Method 2: ab×11 Neighbor Sum & 9–10 Subtraction",
    },
    shortcutBody: {
      mr: "ab × 11 = a | (a+b) | b (उदा. 47×11 = 4|(11)|7 = 517). तसेच 1000 − 364 मध्ये पहिले अंक 9 मधून व शेवटचा अंक 10 मधून वजा करा: (9−3)(9−6)(10−4) = 636!",
      semi: "ab × 11 puts (a+b) in the middle (carry if ≥10); for 10^n − x, subtract leading digits from 9, last non-zero digit from 10.",
      en: "Insert digit sum between digits for ×11; subtract from 9 (last from 10) for base powers.",
    },
    shortcutFormulaLatex:
      "\\overline{ab} \\times 11 = a\\mid (a+b)\\mid b \\quad|\\quad 10^n - x \\Rightarrow (9\\text{-rest},\\; 10\\text{-last})",
    examplePrompt: {
      mr: "सोडवा: 48 × 11 + (1000 − 364) = ? आणि 3x + 7 = 28 ⇒ x = ?",
      semi: "Find: 48 × 11 + (1000 − 364), and solve 3x + 7 = 28.",
      en: "Evaluate 48 × 11 + (1000 − 364) and solve 3x + 7 = 28.",
    },
    exampleAnswer: {
      mr: "48×11 = 528; 1000−364 = 636 ⇒ बेरीज 1164! समीकरण: 3x = 28−7 = 21 ⇒ x = 7.",
      semi: "48×11 = 528, 1000−364 = 636 ⇒ 1164; 3x = 21 ⇒ x = 7.",
      en: "528 + 636 = 1164; subtracting 7 first gives 3x = 21 ⇒ x = 7.",
    },
    examTrap: {
      mr: "समीकरणात (3x + 7 = 28) आधी +7 तिकडे नेऊन −7 करा; आधी ३ ने फक्त २८ ला भाग देऊ नका!",
      semi: "In 3x + 7 = 28, always move +7 first before dividing by 3.",
      en: "Undo addition/subtraction before undoing multiplication/division during transposition.",
    },
  },
];

export const FOUNDATION_MATH_GAME_DECK: ChapterGameDeck = {
  chapterId: "foundation-math",
  chapterTitle: {
    mr: "पायाभूत गणित वेग चॅलेंज",
    semi: "Foundation Speed & Trick Sprint",
    en: "Foundation Math Speed Challenge",
  },
  sprintSubtitle: {
    mr: "कसोटी, VBODMAS, वर्ग-घन आणि ×11 चे १० रॅपिड फायर प्रश्न",
    semi: "10 quick Police & Talathi drills on divisibility, VBODMAS & squares",
    en: "10 rapid drills on divisibility, VBODMAS, powers & mental tricks",
  },
  matchSubtitle: {
    mr: "कसोटी, चिन्ह नियम आणि वर्ग-घनमूळ यांच्या अचूक जोड्या जुळवा",
    semi: "Match rules, power values & shortcut fingerprints",
    en: "Pair foundational math rules with their instant values",
  },
  sprintCards: [
    {
      id: "fm-s1",
      prompt: {
        mr: "जर 45*2 या संख्येला ९ ने पूर्ण भाग जात असेल, तर * च्या जागी कोणता अंक येईल?",
        semi: "If 45*2 is divisible by 9, find *.",
        en: "If 45*2 is divisible by 9, what digit replaces *?",
      },
      options: [
        { label: "6", correct: false },
        { label: "7", correct: true },
        { label: "8", correct: false },
        { label: "9", correct: false },
      ],
      hint: {
        mr: "९-Cancel ट्रिक: ४+५=९ कापा ⇒ उरले *+२ = ९ ⇒ थेट * = ७!",
        semi: "Cancel 4+5=9 ⇒ *+2=9 ⇒ *=7.",
        en: "Cancel 4+5=9; * + 2 = 9 gives 7.",
      },
    },
    {
      id: "fm-s2",
      prompt: {
        mr: "खालीलपैकी कोणत्या संख्येला ११ ने पूर्ण भाग जातो?",
        semi: "Which of the following is divisible by 11?",
        en: "Which number below is completely divisible by 11?",
      },
      options: [
        { label: "1331", correct: true },
        { label: "1241", correct: false },
        { label: "4562", correct: false },
        { label: "2345", correct: false },
      ],
      hint: {
        mr: "1331 मध्ये विषम (1+3=4) व सम (3+1=4) बेरजेतील फरक 4−4 = 0 ⇒ ११ ने विभाज्य!",
        semi: "In 1331, |(1+3) − (3+1)| = 0, hence divisible by 11.",
        en: "|(1+3) − (3+1)| = 0 proves 1331 is divisible by 11.",
      },
    },
    {
      id: "fm-s3",
      prompt: {
        mr: "सोडवा: 60 ÷ 5 × 2 + 4 = ?",
        semi: "Evaluate: 60 ÷ 5 × 2 + 4 = ?",
        en: "Simplify: 60 ÷ 5 × 2 + 4 = ?",
      },
      options: [
        { label: "10", correct: false },
        { label: "24", correct: false },
        { label: "28", correct: true },
        { label: "16", correct: false },
      ],
      hint: {
        mr: "÷ व × डावीकडून उजवीकडे: (60÷5)×2 + 4 = 12×2 + 4 = 24 + 4 = 28!",
        semi: "Left-to-right (÷, ×): (60÷5)×2 + 4 = 24 + 4 = 28.",
        en: "(60 ÷ 5) × 2 + 4 = 24 + 4 = 28.",
      },
    },
    {
      id: "fm-s4",
      prompt: {
        mr: "सोडवा: 24 ÷ 4 चे 3 = ?",
        semi: "Evaluate: 24 ÷ 4 of 3 = ?",
        en: "Simplify: 24 ÷ 4 of 3 = ?",
      },
      options: [
        { label: "18", correct: false },
        { label: "2", correct: true },
        { label: "6", correct: false },
        { label: "8", correct: false },
      ],
      hint: {
        mr: "‘चे’ (Of) नेहमी ÷ च्या आधी सोडवावे: 4 × 3 = 12 ⇒ 24 ÷ 12 = 2!",
        semi: "Solve 'of' before ÷: 24 ÷ (4×3) = 24 ÷ 12 = 2.",
        en: "'Of' binds before division: 24 ÷ 12 = 2.",
      },
    },
    {
      id: "fm-s5",
      prompt: {
        mr: "सोडवा: 15 − [8 − (5 − bar(3 − 1))] = ?",
        semi: "Simplify: 15 − [8 − (5 − bar(3 − 1))]",
        en: "Evaluate: 15 − [8 − (5 − (3−1)bar)]",
      },
      options: [
        { label: "10", correct: true },
        { label: "12", correct: false },
        { label: "8", correct: false },
        { label: "14", correct: false },
      ],
      hint: {
        mr: "रेषा कंस 3−1=2 ⇒ 5−2=3 ⇒ 8−3=5 ⇒ 15−5 = 10!",
        semi: "bar(3−1)=2 ⇒ 5−2=3 ⇒ 8−3=5 ⇒ 15−5 = 10.",
        en: "3−1=2 → 5−2=3 → 8−3=5 → 15−5 = 10.",
      },
    },
    {
      id: "fm-s6",
      prompt: {
        mr: "47² ची किंमत किती? (50−3 चा वर्ग ट्रिक)",
        semi: "What is 47²?",
        en: "Find the value of 47².",
      },
      options: [
        { label: "2109", correct: false },
        { label: "2209", correct: true },
        { label: "2309", correct: false },
        { label: "2219", correct: false },
      ],
      hint: {
        mr: "47 = 50 − 3 ⇒ (25 − 3) | 3² = 22 | 09 = 2209!",
        semi: "(25 − 3) | 09 = 2209.",
        en: "(25 − 3) | 3² = 2209.",
      },
    },
    {
      id: "fm-s7",
      prompt: {
        mr: "∛17576 = ?",
        semi: "Find ∛17576.",
        en: "Find the cube root of 17576.",
      },
      options: [
        { label: "24", correct: false },
        { label: "26", correct: true },
        { label: "36", correct: false },
        { label: "16", correct: false },
      ],
      hint: {
        mr: "शेवट 6 ⇒ एकक 6; 576 कापा; 17 पेक्षा लहान घन 2³=8 ⇒ उत्तर 26!",
        semi: "Unit digit 6, drop 576, largest cube ≤ 17 is 2³=8 ⇒ 26.",
        en: "Unit digit 6 and floor cube root of 17 = 2 give 26.",
      },
    },
    {
      id: "fm-s8",
      prompt: {
        mr: "67 × 11 = ?",
        semi: "Calculate 67 × 11.",
        en: "Multiply 67 × 11 mentally.",
      },
      options: [
        { label: "637", correct: false },
        { label: "727", correct: false },
        { label: "737", correct: true },
        { label: "747", correct: false },
      ],
      hint: {
        mr: "6 | (6+7) | 7 = 6 | 13 | 7 ⇒ १ हातचा ६ मध्ये मिळवा ⇒ 737!",
        semi: "6 | (6+7) | 7 with carry 1 ⇒ 737.",
        en: "6 | 13 | 7 carries 1 to 6 ⇒ 737.",
      },
    },
    {
      id: "fm-s9",
      prompt: {
        mr: "जर संख्येला ७२ ने पूर्ण भाग जायचा असेल, तर कोणत्या दोन सहमूळ संख्यांची कसोटी लावाल?",
        semi: "Which co-prime pair tests divisibility by 72?",
        en: "Which co-prime divisor pair is used to test divisibility by 72?",
      },
      options: [
        { label: "6 आणि 12", correct: false },
        { label: "4 आणि 18", correct: false },
        { label: "8 आणि 9", correct: true },
        { label: "3 आणि 24", correct: false },
      ],
      hint: {
        mr: "८ व ९ यांचा म.सा.वी. = १ (सहमूळ) आणि 8×9=72; बाकी जोड्या सहमूळ नाहीत!",
        semi: "Only 8 and 9 are co-prime (GCD=1) with product 72.",
        en: "8 and 9 are co-prime (HCF=1) and 8×9 = 72.",
      },
    },
    {
      id: "fm-s10",
      prompt: {
        mr: "खालीलपैकी कोणती संख्या कधीच पूर्ण वर्ग (Perfect Square) असू शकत नाही?",
        semi: "Which number CANNOT be a perfect square?",
        en: "Which of the following can NEVER be a perfect square?",
      },
      options: [
        { label: "4489", correct: false },
        { label: "5625", correct: false },
        { label: "7396", correct: false },
        { label: "8467", correct: true },
      ],
      hint: {
        mr: "कोणत्याही पूर्ण वर्गाचा शेवटचा अंक 2, 3, 7 किंवा 8 कधीच नसतो; 8467 शेवटी 7 आहे!",
        semi: "Perfect squares never end in 2, 3, 7, or 8; 8467 ends in 7.",
        en: "No perfect square ends in 2, 3, 7, or 8 — so 8467 is eliminated at sight.",
      },
    },
  ],
  matchRounds: [
    {
      id: "fm-round-1",
      title: {
        mr: "राउंड १: विभाज्यता कसोट्या व क्रमिक नियम",
        semi: "Round 1: Divisibility Rules & Order",
        en: "Round 1: Divisibility Tests & Priority",
      },
      pairs: [
        { id: "fmp1", left: "४ ची विभाज्यता कसोटी", rightLatex: "\\text{Last } 2 \\text{ digits} \\div 4" },
        { id: "fmp2", left: "८ ची विभाज्यता कसोटी", rightLatex: "\\text{Last } 3 \\text{ digits} \\div 8" },
        { id: "fmp3", left: "११ ची विभाज्यता कसोटी", rightLatex: "|O - E| = 0 \\text{ or } 11k" },
        { id: "fmp4", left: "‘चे’ (Of) vs ÷ क्रम", rightLatex: "\\text{Of} \\to \\div \\to \\times" },
      ],
    },
    {
      id: "fm-round-2",
      title: {
        mr: "राउंड २: वर्ग, घन व वेगवान शॉर्टकट",
        semi: "Round 2: Squares, Cubes & Speed Tricks",
        en: "Round 2: Squares, Cubes & Mental Math",
      },
      pairs: [
        { id: "fmp5", left: "75² (n5² ट्रिक)", rightLatex: "5625" },
        { id: "fmp6", left: "52² ((50+2)²)", rightLatex: "2704" },
        { id: "fmp7", left: "12³ (घन मूल्य)", rightLatex: "1728" },
        { id: "fmp8", left: "1000 − 467", rightLatex: "533" },
      ],
    },
  ],
};
