import type { ChapterExamNote } from "@/lib/notes/types";

export const ANKGANIT_EXAM_NOTES: ChapterExamNote[] = [
  {
    chapterId: "foundation-math",
    bookId: "ankganit",
    chapterNumber: 1,
    title: {
      mr: "पायाभूत गणित — कसोट्या (9-Cancel), VBODMAS, वर्ग-घन व ×11 नोट्स",
      semi: "Foundation Math — Divisibility, VBODMAS, Squares & Speed Math Notes",
      en: "Foundation Math — Divisibility Tests, VBODMAS, Squares & Speed Tricks",
    },
    weightageMarks: "Foundation + 2–4 Qs Direct",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये वेग व अचूकतेसाठी १००% आवश्यक पाया",
      semi: "Essential speed base for Police Bharti, Talathi & MPSC Prelims",
      en: "High-frequency calculation speed base across Police, Talathi & MPSC",
    },
    blueprintSummary: {
      mr: "३ व ९ साठी ९-Cancel जोडी कापा; ७२ = ८×९ सहमूळ कसोटी वापरा; VBODMAS मध्ये ‘चे’ (Of) आधी व ÷× डावीकडून उजवीकडे सोडवा; (50±d)² मध्ये d² नेहमी २-अंकी ठेवा.",
      semi: "Strike 9-pairs for ÷9; split 72 into co-prime 8×9; solve Vinculum & 'Of' strictly before ÷/×; pad d² to 2 digits in (50±d)².",
      en: "Master 9-cancel divisibility, VBODMAS priority, (50±d)² & cube-root slicing, and ×11 / 9–10 speed math.",
    },
    formulasAndShortcuts: [
      {
        id: "fm-div-3-9",
        title: {
          mr: "९-Cancel, ८ (शेवटचे ३ अंक) व ७२ सहमूळ कसोटी",
          semi: "Divisibility Rules: 9-Cancel, 8 & Co-Prime 72",
          en: "Divisibility Rules (3, 4, 8, 9 & Co-Prime Split)",
        },
        latex: "\\begin{gathered} \\text{Sum of digits} \\equiv 0 \\pmod{9} \\;|\\; \\text{Last } 3 \\text{ digits} \\div 8 \\\\[4pt] 72 = 8 \\times 9 \\;(\\gcd(8,9)=1) \\end{gathered}",
        note: {
          mr: "९ च्या पटीतील जोड्या (4+5, 7+2) जागेवर कापा; ४ साठी शेवटचे २ अंक व ८ साठी शेवटचे ३ अंक पहा.",
          semi: "Cancel digit pairs summing to 9 in place; check last 2 digits for ÷4, last 3 for ÷8, co-primes 8×9 for ÷72.",
          en: "Strike 9-pairs directly; use co-prime divisor pairs for 6, 12, 72, and 88.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "fm-div-11",
        title: {
          mr: "११ ची विभाज्यता कसोटी व VBODMAS क्रम नियम",
          semi: "Divisibility of 11 & VBODMAS Priority Order",
          en: "Divisibility Test of 11 & VBODMAS Hierarchy",
        },
        latex: "\\begin{gathered} |(\\text{Odd Pos Sum}) - (\\text{Even Pos Sum})| = 0 \\text{ or } 11k \\\\[4pt] \\text{V (Bar)} \\to ()\\{\\}[] \\to \\text{Of} \\to (\\div,\\times) \\to (+,-) \\end{gathered}",
        note: {
          mr: "रेषा कंस (Bar) व ‘चे’ (Of) हे नेहमी भागाकार (÷) आणि गुणाकार (×) याआधी सोडवावे; ÷ आणि × डावीकडून उजवीकडे करा.",
          semi: "Alternate digit sum difference 0 or 11k checks ÷11; Vinculum & 'Of' run strictly before ÷ & ×.",
          en: "Solve Vinculum & 'Of' before ÷/×; evaluate equal-tier (÷, ×) left-to-right.",
        },
        tag: "Concept",
        probability: "Sure-Shot",
      },
      {
        id: "fm-sq-cube",
        title: {
          mr: "n5², (50±d)² वर्ग ट्रिक व घनमूळ (∛) नियम",
          semi: "n5², (50±d)² Square Tricks & Cube-Root Slicing",
          en: "Fast Squares & 2-Second Cube Root Rule",
        },
        latex: "\\begin{gathered} (n5)^2 = n(n+1)\\mid 25 \\;|\\; (50\\pm d)^2 = (25\\pm d)\\mid d^2 \\\\[4pt] \\text{Square ends} \\notin \\{2,3,7,8\\} \\;|\\; \\text{Cube: } 2\\leftrightarrow 8,\\; 3\\leftrightarrow 7 \\end{gathered}",
        note: {
          mr: "(50±d)² मध्ये d² नेहमी २ अंकी ठेवा (52² = 2704); घनमूळासाठी शेवटचे ३ अंक कापून पुढच्या संख्येपेक्षा लहान घन घ्या.",
          semi: "Always pad d² to 2 digits (52²=2704); for ∛, map last digit (2↔8, 3↔7), drop 3 digits & floor-cube front.",
          en: "Squares never end in 2,3,7,8; cubes swap 2↔8 and 3↔7.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "fm-speed-11",
        title: {
          mr: "×11 विभाजन, 9-10 वजाबाकी व पक्षांतर नियम",
          semi: "×11 Split, 9-10 Subtraction & Transposition",
          en: "ab×11 Neighbor Sum, 10^n−x & Transposition",
        },
        latex: "\\begin{gathered} \\overline{ab} \\times 11 = a\\mid (a+b)\\mid b \\\\[4pt] 1000 - \\overline{abc} = (9-a)(9-b)(10-c) \\end{gathered}",
        note: {
          mr: "समीकरणात पक्षांतर करताना आधी + आणि − तिकडे हलवा, मग × किंवा ÷ करा.",
          semi: "Insert digit sum (carry if ≥10) for ×11; subtract from 9 (last non-zero from 10) for 10^n−x.",
          en: "Move +/− terms across '=' before dividing/multiplying coefficients.",
        },
        tag: "Formula",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "fm-m1",
        wrong: {
          mr: "60 ÷ 5 × 2 मध्ये आधी 5 × 2 = 10 करून 60 ÷ 10 = 6 काढणे (किंवा 52² = 274 लिहिणे)",
          semi: "Doing 5 × 2 = 10 first in 60 ÷ 5 × 2 to get 6, or writing 52² = 274",
          en: "Evaluating 5 × 2 before 60 ÷ 5, or forgetting leading zero in 52² = 2704",
        },
        right: {
          mr: "÷ आणि × डावीकडून उजवीकडे सोडवा: (60 ÷ 5) × 2 = 24; तसेच (50+2)² मध्ये d² = 04 ⇒ 2704 घ्या",
          semi: "Evaluate ÷ & × left-to-right: (60 ÷ 5) × 2 = 24; pad 2² = 04 in 52² = 2704",
          en: "Run ÷ and × left-to-right (24), and always keep 2 digits for d² (2704)",
        },
      },
      {
        id: "fm-m2",
        wrong: {
          mr: "8 − bar(5 − 2) मध्ये आधी −5 − 2 करून 8 − 7 = 1 काढणे, किंवा ७२ साठी 6×12 कसोटी लावणे",
          semi: "Treating minus before vinculum as −5−2, or testing ÷72 via 6×12",
          en: "Distributing minus wrongly into vinculum or testing non-coprime 6×12 for ÷72",
        },
        right: {
          mr: "आधी रेषा कंस 5−2 = 3 करा ⇒ 8 − 3 = 5; तसेच ७२ साठी नेहमी सहमूळ जोड्या 8 आणि 9 वापरा",
          semi: "Solve inside bar first (8 − 3 = 5), and test ÷72 strictly with co-primes 8 & 9",
          en: "Evaluate under the bar first (8 − 3 = 5) and split composite divisors into co-primes (8×9)",
        },
      },
    ],
    solvedExamples: [
      {
        id: "fm-ex1",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "जर 45*2 या संख्येला ९ ने पूर्ण भाग जात असेल, तर * च्या जागी कोणता अंक येईल?",
          semi: "जर 45*2 ला 9 ने पूर्ण भाग जात असेल, तर * = ?",
          en: "If 45*2 is completely divisible by 9, find the digit *.",
        },
        steps: [
          {
            text: {
              mr: "पद्धत १ (बेसिक): अंकांची बेरीज = 4 + 5 + * + 2 = 11 + *.",
              semi: "Method 1 (Basic): Sum of digits = 4 + 5 + * + 2 = 11 + *.",
              en: "Method 1 (Basic): Sum = 4 + 5 + * + 2 = 11 + *.",
            },
          },
          {
            text: {
              mr: "पद्धत २ (९-Cancel ट्रिक): ४+५ = ९ जागेवरच कापा ⇒ उरले * + २ = ९ ⇒ थेट * = ७!",
              semi: "Method 2 (9-Cancel Trick): Strike 4+5=9 directly ⇒ * + 2 = 9 ⇒ * = 7!",
              en: "Method 2 (9-Cancel): Cancel 4+5=9 ⇒ * + 2 = 9 ⇒ * = 7.",
            },
          },
        ],
        finalAnswer: { mr: "* = ७", semi: "* = 7", en: "* = 7" },
      },
      {
        id: "fm-ex2",
        marksLabel: { mr: "तलाठी / सरळसेवा", semi: "Talathi TCS Type", en: "Talathi / Saralseva" },
        question: {
          mr: "सोडवा: 47² + ∛17576 − (24 ÷ 4 चे 3) = ?",
          semi: "Evaluate: 47² + ∛17576 − (24 ÷ 4 of 3)",
          en: "Evaluate: 47² + ∛17576 − (24 ÷ 4 of 3)",
        },
        steps: [
          {
            text: {
              mr: "पद्धत १ (शॉर्टकट): 47² = (25−3)|09 = 2209; ∛17576 = 26; 24 ÷ (4×3) = 2.",
              semi: "Step 1: 47² = 2209; ∛17576 = 26 (ends in 6, 2³ ≤ 17); 24 ÷ 12 = 2.",
              en: "47² = 2209; ∛17576 = 26; 24 ÷ (4×3) = 2.",
            },
          },
          {
            text: {
              mr: "पद्धत २ (शेवट): 2209 + 26 − 2 = 2235 − 2 = 2233!",
              semi: "Step 2: 2209 + 26 − 2 = 2233.",
              en: "Combine: 2209 + 26 − 2 = 2233.",
            },
          },
        ],
        finalAnswer: { mr: "2233", semi: "2233", en: "2233" },
      },
    ],
    chapterHubHref: "/books/ankganit/foundation-math/",
  },
  {
    chapterId: "number-system",
    bookId: "ankganit",
    chapterNumber: 2,
    title: {
      mr: "संख्या पद्धती — मूळ (25), एकक अंक ÷ 4, बाकी व n! शून्य नोट्स",
      semi: "Number System — Primes (25), Unit Digit ÷4 & Zeros Notes",
      en: "Number System, Unit Digit Cyclicity & Factorial Zeros Notes",
    },
    weightageMarks: "2–4 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये मूळ संख्या, एकक अंक व n! शून्य यांवर नियमित २–४ प्रश्न",
      semi: "Guaranteed 2–4 questions in Police Bharti, TCS & MPSC on Primes, Unit Digits & Zeros",
      en: "Core foundation topic with recurring questions across all Maharashtra papers",
    },
    blueprintSummary: {
      mr: "१–१०० मध्ये २५ मूळ संख्या ('२' एकमेव सम मूळ); पहिल्या n विषम बेरीज = n²; एकक अंकासाठी 0,1,5,6 समान, 4/9 सम-विषम, 2,3,7,8 साठी घाताला ÷ 4 (बाकी 0 ⇒ घात 4); आणि n! शून्य मोजण्यासाठी ५ ने सलग भागाकार.",
      semi: "1–100 holds 25 primes (only even prime = 2); first n odd sum = n²; unit digits use 4-cycle for 2,3,7,8 (rem 0 ⇒ power 4); trailing zeros sum ⌊n/5ᵏ⌋.",
      en: "Master prime counts, n² odd sum, mod-4 unit digit cycle, negative remainder (−1), and factorial zeros.",
    },
    formulasAndShortcuts: [
      {
        id: "ns-sums",
        title: {
          mr: "मूळ संख्या (25) व सम–विषम बेरीज सूत्रे",
          semi: "Prime Counts & Natural / Odd / Even Sum Rules",
          en: "Summation & Factor Count Formulas",
        },
        latex: "\\begin{gathered} \\Sigma_{\\text{Odd}(n)} = n^2 \\;|\\; \\Sigma_{\\text{Even}(n)} = n(n+1) \\\\[4pt] d(p^a q^b) = (a+1)(b+1) \\end{gathered}",
        note: {
          mr: "१–५० मध्ये १५ व ५१–१०० मध्ये १० = एकूण २५ मूळ संख्या; जोडमूळ (Twin-Prime) ८ जोड्या; सहमूळ (Co-Prime) म्हणजे म.सा.वी. = १.",
          semi: "15 primes in 1–50 + 10 in 51–100 = 25 total; 8 twin-prime pairs; co-primes share HCF = 1.",
          en: "Use n² for first n odd integers and (a+1)(b+1) for total positive divisors.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "ns-unit",
        title: {
          mr: "एकक अंक चक्र (÷ 4) व बाकी प्रमेय (−1)",
          semi: "Unit Digit Cyclicity (÷4) & Negative Remainder",
          en: "Unit Digit Period & Modular Remainder",
        },
        latex: "\\begin{gathered} \\text{Base } 2,3,7,8 \\Rightarrow n \\bmod 4 \\;(\\text{rem } 0 \\to 4) \\\\[4pt] (D-1)^{\\text{odd}} \\equiv -1 \\pmod D \\end{gathered}",
        note: {
          mr: "0,1,5,6 बदलत नाहीत; 4,9 फक्त सम/विषम पाहतात; आणि 2,3,7,8 मध्ये घाताला 4 ने भागून बाकी 0 आल्यास नेहमी घात 4 घ्या.",
          semi: "0,1,5,6 stay unchanged; 4,9 toggle by parity; 2,3,7,8 use n mod 4 (0 ⇒ power 4!).",
          en: "Remainder 0 mod 4 maps to exponent 4; replace (D−1) by −1 for fast remainders.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "ns-zeros",
        title: {
          mr: "n! मधील शेवटचे शून्य व स्थानिक–दर्शनी किंमत",
          semi: "Trailing Zeros in n! & Place vs Face Value",
          en: "Factorial Trailing Zeros Formula",
        },
        latex: "\\text{Zeros}(n!) = \\lfloor n/5\\rfloor + \\lfloor n/25\\rfloor + \\lfloor n/125\\rfloor + \\dots",
        note: {
          mr: "उदा. 100! = 20 + 4 = 24 शून्य. भाज्य = भाजक × भागाकार + बाकी; आणि जुन्या बाकीला थेट नव्या भाजकाने भागा (जर नवा भाजक जुन्याला भागतो तर).",
          semi: "100! = 20 + 4 = 24 zeros. When new divisor divides old divisor, just divide old remainder by new divisor!",
          en: "Keep dividing quotients by 5 until < 5 and sum them.",
        },
        tag: "Formula",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "ns-m1",
        wrong: {
          mr: "एकक अंक गणितात 16 ÷ 4 बाकी 0 आल्यास 8⁰ = 1 मानणे, किंवा 1 ला मूळ संख्या समजणे",
          semi: "Evaluating 8⁰ = 1 when power mod 4 = 0, or counting 1 as a prime number",
          en: "Treating remainder 0 mod 4 as power 0 or counting 1 as prime",
        },
        right: {
          mr: "बाकी 0 आल्यास नेहमी घात 4 घ्या (8⁴ = 6)! आणि '1' न मूळ ना संयुक्त — सर्वात लहान मूळ संख्या '2' आहे.",
          semi: "Remainder 0 mod 4 ALWAYS becomes exponent 4 (8⁴ ends in 6)! And 2 is the smallest prime (not 1).",
          en: "Map 0 remainder to power 4; start primes from 2.",
        },
      },
      {
        id: "ns-m2",
        wrong: {
          mr: "100! मधील शून्य मोजताना 100 ÷ 5 = 20 वरच थांबणे (25, 50, 75, 100 मधले एक्स्ट्रा ५ विसरणे)",
          semi: "Stopping at 100/5 = 20 zeros and forgetting extra factors of 5 in 25, 50, 75, 100",
          en: "Forgetting ⌊n/25⌋ and higher powers when counting trailing zeros",
        },
        right: {
          mr: "भाग जात राहीपर्यंत ५ ने भागत राहा: 100 ÷ 5 = 20, मग 20 ÷ 5 = 4 ⇒ 20 + 4 = 24 शून्य!",
          semi: "Keep dividing quotients by 5: 20 + 4 = 24 trailing zeros!",
          en: "Divide successive quotients by 5 until < 5.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "ns-ex1",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "(67⁶⁷ + 67) ला 68 ने भागल्यास बाकी किती उरेल?",
          semi: "What remainder is left when (67^67 + 67) is divided by 68?",
          en: "Find the remainder when (67^67 + 67) is divided by 68.",
        },
        steps: [
          {
            text: {
              mr: "पायरी १: 67 = 68 − 1 असल्याने 68 ने भागता बाकी −1 उरते.",
              semi: "Step 1: Since 67 = 68 − 1, 67 ≡ −1 (mod 68).",
              en: "Step 1: Replace 67 with −1 mod 68.",
            },
          },
          {
            text: {
              mr: "पायरी २: (−1)⁶⁷ + 67 = −1 + 67 = 66 (३ सेकंदात उत्तर!).",
              semi: "Step 2: (−1)^67 + 67 = −1 + 67 = 66.",
              en: "Step 2: (−1)^67 + 67 = 66.",
            },
            latex: "(-1)^{67} + 67 = -1 + 67 = 66",
          },
        ],
        finalAnswer: { mr: "६६", semi: "66", en: "66" },
      },
    ],
    chapterHubHref: "/books/ankganit/number-system/",
  },
  {
    chapterId: "fractions-decimals",
    bookId: "ankganit",
    chapterNumber: 3,
    title: {
      mr: "अपूर्णांक व दशांश — तुलना, दशांश घर व आवर्ती (9/90) नोट्स",
      semi: "Fractions & Decimals — Cross-Multiply, Decimal Shift & 9/90 Notes",
      en: "Fractions, Decimals & Recurring p/q Notes",
    },
    weightageMarks: "2–4 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये लहान-मोठेपणा, दशांश गुणाकार-भागाकार व आवर्ती दशांशांवर हमखास प्रश्न",
      semi: "Guaranteed 2–4 marks across Police Bharti, TCS & MPSC on Comparison, Decimals & Recurring p/q",
      en: "High-frequency scoring chapter across all Maharashtra competitive exams",
    },
    blueprintSummary: {
      mr: "दोन अपूर्णांकांची तुलना तिरप्या गुणाकाराने (ad बनाम bc) करा; शुद्ध अपूर्णांकात समान फरक असल्यास मोठा अंश मोठा; दशांश भागाकारात समान घरे करून पॉइंट उडवा; आणि आवर्ती दशांशात 'रेघ = ९, बिना-रेघ = ०' नियम वापरा.",
      semi: "Compare fractions via ad vs bc; equal-diff proper rule picks largest numerator; pad zeros to cancel decimals in division; use 9/90 rule for recurring decimals.",
      en: "Use cross-multiplication, equal-diff ranking, zero-padding division, and the 9/90 recurring rule.",
    },
    formulasAndShortcuts: [
      {
        id: "fd-cmp",
        title: {
          mr: "अपूर्णांक तुलना (तिरपा गुणाकार व समान फरक नियम)",
          semi: "Cross-Multiplication & Equal-Difference Rule",
          en: "Fraction Comparison Rules",
        },
        latex: "\\begin{gathered} \\frac{a}{b} > \\frac{c}{d} \\iff ad > bc \\\\[4pt] N < D \\;\\text{व}\\; (D-N)\\text{ समान} \\implies \\text{मोठा अंश मोठा} \\end{gathered}",
        note: {
          mr: "जर सर्व अपूर्णांक शुद्ध (अंश < छेद) व फरक समान असतील, तर फक्त सर्वात मोठा अंश पाहून उत्तर लिहा (उदा. 5/6 < 7/8 < 11/12).",
          semi: "For proper fractions with equal gap (D−N), largest numerator is largest!",
          en: "Cross-multiply pairs; rank equal-diff proper fractions directly by numerator.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "fd-rec",
        title: {
          mr: "आवर्ती दशांश (Recurring Decimals → p/q ट्रिक)",
          semi: "Pure (9/99) & Mixed (90) Recurring Rule",
          en: "Recurring Decimal Conversion",
        },
        latex: "0.\\overline{ab} = \\frac{ab}{99} \\quad|\\quad 0.a\\overline{b} = \\frac{ab - a}{90}",
        note: {
          mr: "दशांशानंतर जेवढ्या अंकांवर रेघ तेवढे ९ व बिना-रेघ अंकांचे तेवढे ० छेदात घ्या; पूर्ण अंकातून बिना-रेघ अंक वजा करा.",
          semi: "One 9 per bar digit, one 0 per non-bar decimal digit; subtract non-bar prefix in numerator!",
          en: "Put 9s for repeating digits and 0s for non-repeating decimal digits.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "fd-alg",
        title: {
          mr: "दशांश सरळरूप नित्यसमीकरणे (a³ ± b³)",
          semi: "Algebraic Decimal Cube & Square Shortcuts",
          en: "Algebraic Simplification Identities",
        },
        latex: "\\begin{gathered} \\frac{a^3+b^3}{a^2-ab+b^2} = a+b \\quad|\\quad \\frac{a^3-b^3}{a^2+ab+b^2} = a-b \\\\[4pt] \\frac{(a+b)^2 - (a-b)^2}{ab} = 4 \\end{gathered}",
        note: {
          mr: "गुणाकारात एकूण दशांश घरे जोडा; भागाकारात दोन्हीकडे शून्य लावून दशांश घरे समान करा व पॉइंट कट करा.",
          semi: "Add decimal counts in multiplication; equalize trailing decimal digits to cancel points in division.",
          en: "Spot algebraic identities before multiplying multi-digit decimals.",
        },
        tag: "Concept",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "fd-m1",
        wrong: {
          mr: "0.04 × 0.005 मध्ये 20 चा शेवटचा शून्य कापून उत्तर 0.00002 लिहिणे किंवा 0.27̅ ला 27/99 मानणे",
          semi: "Dropping the 0 of 20 before counting 5 decimal places, or converting 0.27̅ as 27/99",
          en: "Dropping trailing 0 before decimal shifting or forgetting to subtract non-bar prefix",
        },
        right: {
          mr: "20 मधला '0' धरून ५ घरे मागे या = 0.00020 (= 0.0002)! तसेच 0.27̅ मध्ये फक्त ७ वर रेघ असल्याने (27−2)/90 = 25/90 = 5/18!",
          semi: "Count 5 places INCLUDING the 0 of 20 ⇒ 0.0002! And 0.27̅ = (27−2)/90 = 5/18!",
          en: "0.04 × 0.005 = 0.00020 = 0.0002; 0.27̅ = (27 − 2)/90 = 5/18.",
        },
      },
      {
        id: "fd-m2",
        wrong: {
          mr: "0.48 ÷ 0.012 ची किंमत 4 किंवा 0.4 लिहिणे",
          semi: "Writing 0.48 ÷ 0.012 as 4 or 0.4 by miscounting decimal places",
          en: "Miscounting decimal offsets in decimal division",
        },
        right: {
          mr: "अंश व छेदात ३-३ घरे समान करा: 0.480 ÷ 0.012 ⇒ 480 ÷ 12 = 40!",
          semi: "Pad zero to match 3 decimal places each: 0.480 ÷ 0.012 = 480 ÷ 12 = 40!",
          en: "Balance decimal lengths first: 0.480 ÷ 0.012 = 480 ÷ 12 = 40.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "fd-ex1",
        marksLabel: { mr: "MPSC / TCS टाइप", semi: "MPSC / TCS Type", en: "MPSC / TCS Type" },
        question: {
          mr: "0.2777... (0.27̅) चे संक्षिप्त साधे अपूर्णांक (p/q) रूप काढा.",
          semi: "Convert 0.2777... (0.27̅) into its simplest fraction p/q.",
          en: "Express 0.2777... as a simplified fraction.",
        },
        steps: [
          {
            text: {
              mr: "पायरी १: अंशात पूर्ण संख्या 27 मधून बिना-रेघ अंक 2 वजा करा ⇒ 27 − 2 = 25.",
              semi: "Step 1: Numerator = 27 − 2 (non-bar digit) = 25.",
              en: "Step 1: Subtract non-repeating digit: 27 − 2 = 25.",
            },
          },
          {
            text: {
              mr: "पायरी २: १ रेघ अंक (9) आणि १ बिना-रेघ अंक (0) ⇒ छेद = 90 ⇒ 25/90 = 5/18.",
              semi: "Step 2: Denominator = 90 (one 9, one 0) ⇒ 25/90 = 5/18.",
              en: "Step 2: Divide by 90 and simplify by 5: 25/90 = 5/18.",
            },
            latex: "0.2\\overline{7} = \\frac{27 - 2}{90} = \\frac{25}{90} = \\frac{5}{18}",
          },
        ],
        finalAnswer: { mr: "५/१८", semi: "5/18", en: "5/18" },
      },
    ],
    chapterHubHref: "/books/ankganit/fractions-decimals/",
  },
  {
    chapterId: "lcm-hcf",
    bookId: "ankganit",
    chapterNumber: 4,
    title: {
      mr: "ल.सा.वी. व म.सा.वी. — सुवर्ण नियम, अपूर्णांक, घंटा व बाकी ट्रिक्स",
      semi: "LCM & HCF — Product Rule, Fractions, Bells, Tiles & Remainder Notes",
      en: "LCM & HCF Quick-Revision Exam Notes",
    },
    weightageMarks: "2–4 Marks Guaranteed",
    examProbabilityLabel: {
      mr: "प्रत्येक पोलीस भरती, TCS व MPSC पेपरमध्ये हमखास २–४ गुण",
      semi: "Guaranteed 2–4 marks across Police Bharti, Saralseva TCS & MPSC Prelims",
      en: "High-frequency topic across Police, TCS, and MPSC exams",
    },
    blueprintSummary: {
      mr: "'पुन्हा एकत्र कधी?' किंवा 'लहानात लहान' = LCM; 'मोठ्यात मोठी समान फरशी/माप' = HCF. अपूर्णांकांसाठी जे विचारले ते अंशाचे व उलट छेदाचे!",
      semi: "'Meet again' or 'smallest' = LCM; 'largest equal tile/size' = HCF. For fractions: match numerator to asked op, opposite to denominator!",
      en: "Smallest/sync = LCM; largest equal divisor/tile = HCF.",
    },
    formulasAndShortcuts: [
      {
        id: "lh-prod",
        title: {
          mr: "सुवर्ण नियम व सहमूळ संख्या",
          semi: "Product Rule & Co-Prime Numbers",
          en: "Product & Co-Prime Rule",
        },
        latex:
          "\\begin{gathered} a \\times b = \\mathrm{LCM} \\times \\mathrm{HCF} \\\\[4pt] \\text{Co-prime: } \\mathrm{HCF}=1,\\; \\mathrm{LCM}=ab \\end{gathered}",
        note: {
          mr: "फक्त २ संख्यांसाठी गुणाकार = LCM×HCF. क्रमवार किंवा सहमूळ संख्यांचा म.सा.वी. 1 असतो.",
          semi: "Valid for 2 numbers only. Co-prime pairs always satisfy HCF = 1, LCM = Product.",
          en: "Applies to pairs only; co-prime pairs have HCF = 1.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "lh-frac",
        title: {
          mr: "अपूर्णांकांचा ल.सा.वी. व म.सा.वी.",
          semi: "Fraction LCM & HCF Formula",
          en: "Fraction LCM & HCF",
        },
        latex:
          "\\begin{gathered} \\mathrm{LCM}\\left(\\tfrac{a}{b},\\tfrac{c}{d}\\right)=\\frac{\\mathrm{LCM}(a,c)}{\\mathrm{HCF}(b,d)} \\\\[4pt] \\mathrm{HCF}\\left(\\tfrac{a}{b},\\tfrac{c}{d}\\right)=\\frac{\\mathrm{HCF}(a,c)}{\\mathrm{LCM}(b,d)} \\end{gathered}",
        note: {
          mr: "आधी अपूर्णांक संक्षिप्त करा! मग विचारलेले रूप अंशावर व विरुद्ध रूप छेदावर लावा.",
          semi: "Reduce fractions first, then apply asked op on numerators and inverse op on denominators.",
          en: "Simplify fractions before applying numerator/denominator rule.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "lh-bells",
        title: {
          mr: "घंटा (+1 नियम) व किमान चौरस फरशा",
          semi: "Bell Sync (+1 Trap) & Square Tiling",
          en: "Bells (+1 Rule) & Square Tiles",
        },
        latex:
          "\\begin{gathered} \\text{एकूण घंटा} = \\left\\lfloor\\frac{T}{\\mathrm{LCM}}\\right\\rfloor + 1 \\\\[4pt] \\text{किमान फरशा} = \\frac{L}{H} \\times \\frac{B}{H},\\; H=\\mathrm{HCF}(L,B) \\end{gathered}",
        note: {
          mr: "सुरुवातीला एकत्र वाजल्यास +1 मोजायचे विसरू नका; चौरस फरशीची बाजू नेहमी HCF(L,B) असते.",
          semi: "Add +1 for initial ring at t=0; largest square tile side equals HCF(L, B).",
          en: "Include +1 initial ring; tile side equals HCF(L, B).",
        },
        tag: "Concept",
        probability: "High",
      },
      {
        id: "lh-rem",
        title: {
          mr: "बाकी उरणारे सर्व ३ प्रकार",
          semi: "All 3 Remainder Templates",
          en: "LCM & HCF Remainder Rules",
        },
        latex:
          "\\begin{gathered} \\text{समान } r \\Rightarrow k\\cdot\\mathrm{LCM}+r \\quad|\\quad \\text{फरक } d \\Rightarrow k\\cdot\\mathrm{LCM}-d \\\\[4pt] \\text{अज्ञात समान बाकी (HCF)} \\Rightarrow \\mathrm{HCF}(|a-b|,|b-c|) \\end{gathered}",
        note: {
          mr: "वेगळ्या बाकीत फरक d = भाजक − बाकी LCM मधून वजा करा; समान अज्ञात बाकीसाठी संख्यांच्या फरकांचा HCF घ्या.",
          semi: "Subtract constant divisor-gap d from LCM; take HCF of pairwise differences when remainder is unknown.",
          en: "Subtract common gap from LCM; take pairwise-difference HCF when remainder is unknown.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "lh-m1",
        wrong: {
          mr: "30 मिनिटांत 2 मिनिटांनी वाजणाऱ्या घंटा = 30÷2 = 15 वेळा मानणे, किंवा तीन संख्यांना a×b×c = LCM×HCF लावणे",
          semi: "Writing 30÷2 = 15 rings (missing +1 at t=0) or applying Product = LCM×HCF to 3 numbers",
          en: "Forgetting initial +1 bell or applying pair product rule to 3 numbers",
        },
        right: {
          mr: "t=0 सह एकूण घंटा = (T÷LCM)+1 = 16 वेळा! आणि Product = LCM×HCF फक्त २ संख्यांसाठीच लागू होतो.",
          semi: "Always add +1 when t=0 is counted (16 times)! Product = LCM×HCF works strictly for 2 numbers.",
          en: "Add +1 for initial simultaneous ring; pair product rule holds only for 2 numbers.",
        },
      },
      {
        id: "lh-m2",
        wrong: {
          mr: "12, 15, 18 ने भागता बाकी 10, 13, 16 उरल्यास LCM + 2 करणे",
          semi: "Adding the common gap (+2) instead of subtracting from LCM when remainders differ",
          en: "Adding gap instead of subtracting in multi-remainder LCM problems",
        },
        right: {
          mr: "नेहमी फरक d = (भाजक − बाकी) वजा करा: 180 − 2 = 178!",
          semi: "Always SUBTRACT the uniform gap d = (divisor − remainder): 180 − 2 = 178!",
          en: "Subtract d from LCM: 180 − 2 = 178.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "lh-ex1",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "12, 15 आणि 18 ने भागल्यास अनुक्रमे 10, 13 आणि 16 बाकी उरणारी सर्वात लहान संख्या कोणती?",
          semi: "Find the smallest number leaving remainders 10, 13, 16 when divided by 12, 15, 18.",
          en: "Smallest number leaving remainders 10, 13, 16 on division by 12, 15, 18.",
        },
        steps: [
          {
            text: {
              mr: "पायरी १: भाजक व बाकीतील फरक तपासा: 12−10 = 15−13 = 18−16 = 2 (समान फरक d = 2).",
              semi: "Step 1: Verify uniform gap: 12−10 = 15−13 = 18−16 = 2 (d = 2).",
              en: "Step 1: Compute constant gap d = 2.",
            },
          },
          {
            text: {
              mr: "पायरी २: LCM(12, 15, 18) = 180 ⇒ उत्तर = 180 − 2 = 178.",
              semi: "Step 2: LCM(12, 15, 18) = 180 ⇒ Answer = 180 − 2 = 178.",
              en: "Step 2: Subtract gap 2 from LCM 180 to get 178.",
            },
            latex: "\\mathrm{LCM}(12,15,18) - 2 = 180 - 2 = 178",
          },
        ],
        finalAnswer: { mr: "१७८", semi: "178", en: "178" },
      },
    ],
    chapterHubHref: "/books/ankganit/lcm-hcf/",
  },
  {
    chapterId: "indices-surds",
    bookId: "ankganit",
    chapterNumber: 5,
    title: {
      mr: "घातांक व करणी — ८ नियम, अनंत करणी, परिमेयीकरण व तुलना नोट्स",
      semi: "Indices & Surds — Index Laws, Infinite Surds & Ranking Notes",
      en: "Indices & Surds Quick-Revision Exam Notes",
    },
    weightageMarks: "2–4 Marks High-Scoring",
    examProbabilityLabel: {
      mr: "MPSC Combine, पोलीस भरती व TCS मध्ये अनंत करणी, पाया समान समीकरणे व करणी तुलना हमखास विचारतात",
      semi: "2–4 marks in MPSC Combine & TCS via Nested Roots, Base Matching & Surd Ranking",
      en: "High-frequency MPSC and TCS exam questions",
    },
    blueprintSummary: {
      mr: "पाया समान असल्यास गुणाकारात घात जोडा व भागाकारात वजा करा; अनंत √(n(n+1)±...) मध्ये '+' ला मोठा व '−' ला लहान अवयव घ्या; करणी तुलनेसाठी मुळांचा LCM गुणून पूर्ण संख्या बनवा.",
      semi: "Equalize bases for exponent laws; factor k = n(n+1) for infinite +/− surds; multiply root powers by LCM to rank radicals cleanly.",
      en: "Match bases, factor infinite +/− surds, and use LCM power scaling to rank radicals.",
    },
    formulasAndShortcuts: [
      {
        id: "is-laws",
        title: {
          mr: "घातांकाचे मुख्य नियम व कंस सापळा",
          semi: "Core Index Laws & Bracket Trap",
          en: "Exponent Laws & Parentheses Rule",
        },
        latex:
          "\\begin{gathered} a^m\\cdot a^n=a^{m+n},\\; a^0=1,\\; \\left(\\tfrac{a}{b}\\right)^{-n}=\\left(\\tfrac{b}{a}\\right)^n \\\\[4pt] (a^m)^n = a^{mn} \\;\\neq\\; a^{(m^n)} \\end{gathered}",
        note: {
          mr: "ऋण घातासाठी अंश–छेद उलटा आणि शून्य घात नेहमी 1 ठेवा. कंस (2³)² = 2⁶ ≠ 2^(3²) = 2⁹!",
          semi: "Flip fraction for negative power; a⁰ = 1. Watch bracket trap: (2³)² = 64 vs 2^(3²) = 512!",
          en: "Flip fraction to remove negative exponent; mind bracket precedence.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "is-inf",
        title: {
          mr: "अनंत करणी (+/−/×) व मर्यादित (n वेळा) नियम",
          semi: "Infinite (+ / − / ×) & Finite Nested Surds",
          en: "Nested Surd Shortcuts",
        },
        latex:
          "\\begin{gathered} \\sqrt{n(n\\!+\\!1)\\pm\\dots} \\Rightarrow (+)\\; n\\!+\\!1,\\; (-)\\; n \\\\[4pt] \\sqrt{p\\sqrt{p\\dots\\infty}}=p \\quad|\\quad \\text{Finite } n: \\; p^{\\frac{2^n-1}{2^n}} \\end{gathered}",
        note: {
          mr: "लगतचे अवयव नसल्यास (√(4k+1)±1)/2 वापरा; मर्यादित प्रश्नात '∞' नसल्यास (2ⁿ−1)/2ⁿ घात लिहा!",
          semi: "Use (√(4k+1)±1)/2 if k is not n(n+1); for finite n roots without ∞, always use (2ⁿ−1)/2ⁿ!",
          en: "Distinguish infinite product roots from finite n-radical chains.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "is-comp",
        title: {
          mr: "परिमेयीकरण, मिश्र करणी व करणी तुलना",
          semi: "Rationalization, Compound Root & LCM Ranking",
          en: "Rationalization & Surd Comparison",
        },
        latex:
          "\\begin{gathered} \\sqrt{(x+y)\\pm 2\\sqrt{xy}}=\\sqrt{x}\\pm\\sqrt{y}\\;(x>y) \\\\[4pt] \\sqrt[n]{a},\\sqrt[m]{b} \\xrightarrow{\\times\\mathrm{LCM}(n,m)} a^{L/n},\\; b^{L/m} \\end{gathered}",
        note: {
          mr: "आतल्या करणीबाहेर '2' आणून बेरीज=x+y, गुणाकार=xy शोधा; करणी तुलनेत मुळांचा LCM गुणून मोठेपणा ठरवा.",
          semi: "Pull out '2' before inner root to split S=x+y, P=xy; scale fractional indices by LCM(roots) to compare.",
          en: "Extract factor 2 for compound roots; scale powers by LCM to rank surds.",
        },
        tag: "Concept",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "is-m1",
        wrong: {
          mr: "(2³)² आणि 2^(3²) समान मानणे किंवा a⁰ = 0 आणि 5⁻¹ = −5 समजणे",
          semi: "Confusing (2³)² with 2^(3²), or writing a⁰ = 0 and 5⁻¹ = −5",
          en: "Equating (aᵐ)ⁿ with a^(mⁿ) or turning negative powers into negative numbers",
        },
        right: {
          mr: "(2³)² = 2⁶ = 64, पण 2^(3²) = 2⁹ = 512! तसेच a⁰ = 1 आणि 5⁻¹ = 1/5 असते.",
          semi: "(2³)² = 64 whereas 2^(3²) = 512; a⁰ = 1 and negative power flips reciprocal (1/5).",
          en: "Respect brackets, use a⁰ = 1, and convert a⁻ⁿ to 1/aⁿ.",
        },
      },
      {
        id: "is-m2",
        wrong: {
          mr: "मर्यादित √(7√(7√7)) चे उत्तर थेट 7 लिहिणे (अनंत '∞' समजून)",
          semi: "Answering 7 directly for finite √(7√(7√7)) as if it continued infinitely",
          en: "Confusing finite nested radicals with infinite product chains",
        },
        right: {
          mr: "'... ∞' टिंब नसल्यास मर्यादित सूत्र लावा: n=3 असल्याने 7^((2³−1)/2³) = 7^(7/8)!",
          semi: "Without '...∞', count the n=3 radicals and write 7^((2³−1)/2³) = 7^(7/8)!",
          en: "Use p^((2ⁿ−1)/2ⁿ) whenever the radical chain is finite.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "is-ex1",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "√2, ³√3 आणि ⁴√5 यांपैकी सर्वात मोठी करणी कोणती?",
          semi: "Find the largest surd among √2, ³√3, and ⁴√5.",
          en: "Determine the largest among √2, ³√3, and ⁴√5.",
        },
        steps: [
          {
            text: {
              mr: "पायरी १: मुळांची संख्या 2, 3, 4 यांचा LCM = 12 काढा आणि प्रत्येक घाताला 12 ने गुणा.",
              semi: "Step 1: Compute LCM(2, 3, 4) = 12 and raise each surd to the 12th power.",
              en: "Step 1: Multiply each fractional index by LCM(2,3,4) = 12.",
            },
          },
          {
            text: {
              mr: "पायरी २: 2⁶ = 64, 3⁴ = 81 आणि 5³ = 125 मिळतात; यात 125 सर्वात मोठा असल्याने ⁴√5 सर्वात मोठी!",
              semi: "Step 2: Compare 2⁶=64, 3⁴=81, 5³=125 ⇒ max 125 gives ⁴√5!",
              en: "Step 2: 125 is greatest, so ⁴√5 is largest.",
            },
            latex: "2^6 = 64 < 3^4 = 81 < 5^3 = 125 \\implies \\sqrt[4]{5}\\text{ सर्वात मोठी}",
          },
        ],
        finalAnswer: { mr: "⁴√५", semi: "⁴√5", en: "⁴√5" },
      },
    ],
    chapterHubHref: "/books/ankganit/indices-surds/",
  },
  {
    chapterId: "averages",
    bookId: "ankganit",
    chapterNumber: 6,
    title: {
      mr: "सरासरी — समान वाटप, बदली गिफ्ट व वेग नोट्स",
      semi: "Averages — Leveling, Replacement & Speed Notes",
      en: "Averages, Replacement & Average Speed Notes",
    },
    weightageMarks: "2–4 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी व MPSC Combine मधील सर्वात सोपा व खात्रीशीर गुण देणारा घटक",
      semi: "Guaranteed easy-scoring arithmetic topic across all exams",
      en: "High-frequency scoring chapter across Police Bharti, Talathi & MPSC",
    },
    blueprintSummary: {
      mr: "सरासरी म्हणजे 'समान वाटप'! सलग संख्यात (पहिली+शेवटची)/2, बदलीमध्ये जुने ± (N×Δ), चुकीच्या अंकात (+बरोबर − चुकीचे)/N, क्रिकेटमध्ये Sₙ−(n−1)r आणि वेगात 2xy/(x+y) वापरा.",
      semi: "Treat average as equal sharing! Use (First+Last)/2, Replacement N×Δ, Misread (Right−Wrong)/N, Cricket Sₙ−(n−1)r, and 2xy/(x+y).",
      en: "Solve consecutive series, person swaps, misread errors, cricket runs & round-trip speed in seconds.",
    },
    formulasAndShortcuts: [
      {
        id: "av-base",
        title: {
          mr: "मूळ सरासरी व समान फरकाच्या सलग संख्या",
          semi: "Basic Average & Consecutive / Equal-Gap Rule",
          en: "Basic Average & Arithmetic Progression Rule",
        },
        latex: "\\begin{gathered} \\text{सरासरी} = \\frac{\\text{एकूण बेरीज}}{N} \\\\ \\text{समान फरक} \\Rightarrow \\frac{\\text{पहिली} + \\text{शेवटची}}{2} \\end{gathered}",
        note: {
          mr: "सलग नैसर्गिक, सम, विषम किंवा पाढ्यातील संख्यांत विषम संख्या असल्यास अगदी मधली संख्या म्हणजे सरासरी!",
          semi: "For odd count of evenly spaced terms, the exact center number is the average!",
          en: "For equal intervals, no need to add all numbers — take the midpoint.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "av-rep",
        title: {
          mr: "व्यक्ती येणे / बदली — 'प्रत्येकाला समान गिफ्ट' ट्रिक",
          semi: "Person Replacement & Joining Gift Trick",
          en: "Replacement & Joining Delta Shortcut",
        },
        latex: "\\text{नवीन} = \\text{जुने} \\pm (N \\times \\Delta\\text{सरासरी})",
        note: {
          mr: "बदलीत N समान राहते; नवीन माणूस आल्यास एकूण संख्या (N+1) घ्या. सरासरी वाढल्यास '+' व कमी झाल्यास '−'!",
          semi: "Keep N in swaps; use (N+1) when a new person joins. Add on increase, subtract on decrease!",
          en: "Multiply total members by the shift in average instead of big total sums.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "av-err",
        title: {
          mr: "चुकीचा अंक दुरुस्ती व क्रिकेट फलंदाजी सरासरी",
          semi: "Misread Number Fix & Cricket Innings Shortcut",
          en: "Misread Value Fix & Cricket Average",
        },
        latex: "\\begin{gathered} \\Delta\\text{Avg} = \\frac{\\text{बरोबर} - \\text{चुकीचे}}{N} \\\\ \\text{New}_{\\text{Bat}} = S_n - (n-1)r \\end{gathered}",
        note: {
          mr: "क्रिकेटमध्ये n व्या डावात सरासरी r ने वाढली तर नवीन सरासरी = Sₙ − (n−1)r; जुनी सरासरी विचारल्यास r वजा करा.",
          semi: "Check carefully if OLD avg (before nth) or NEW avg (after nth) is asked.",
          en: "Give prior (n−1) innings r runs each; what stays is the new average.",
        },
        tag: "Shortcut",
        probability: "High",
      },
      {
        id: "av-spd",
        title: {
          mr: "समान अंतर सरासरी वेग व सोम–गुरुवार तापमान गट",
          semi: "Harmonic Speed 2xy/(x+y) & Day-Overlap Rule",
          en: "Round-Trip Speed & Overlapping Day Triplets",
        },
        latex: "\\begin{gathered} V_{\\text{avg}} = \\frac{2xy}{x+y} \\\\ \\text{Thu} - \\text{Mon} = 3(\\bar{T}_2 - \\bar{T}_1) \\end{gathered}",
        note: {
          mr: "जाणे व येणे अंतर समान असल्यास वेग कधीही (x+y)/2 नसतो; नेहमी 2xy/(x+y) वापरा!",
          semi: "Never take simple average (x+y)/2 when distances are equal!",
          en: "Equal-distance speed always uses harmonic mean 2xy/(x+y).",
        },
        tag: "Concept",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "av-m1",
        wrong: {
          mr: "40 km/h ने जाऊन 60 km/h ने परत आल्यास सरासरी वेग (40+60)÷2 = 50 km/h लिहिणे",
          semi: "Writing (40+60)/2 = 50 km/h for equal round-trip speeds",
          en: "Taking simple arithmetic mean of two equal-distance speeds",
        },
        right: {
          mr: "अंतर समान असल्याने 2×40×60 ÷ (40+60) = 4800 ÷ 100 = 48 km/h येते!",
          semi: "Equal distances always require 2xy/(x+y) = 48 km/h!",
          en: "Use 2xy/(x+y) to get 48 km/h.",
        },
      },
      {
        id: "av-m2",
        wrong: {
          mr: "क्रिकेट उदाहरणात '17 व्या डावानंतरची' विचारल्यावर जुनीच सरासरी उत्तर टिक करणे",
          semi: "Ticking old average (34) when post-17th new average (37) is asked",
          en: "Mixing up pre-innings old average and post-innings new average",
        },
        right: {
          mr: "85 − (16 × 3) = 37 ही 17 व्या डावानंतरची नवीन सरासरी असते; जुनी 34 असते.",
          semi: "85 − 16×3 = 37 is the NEW average after the 17th innings!",
          en: "S_n − (n−1)r directly yields the NEW average.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "av-ex1",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "8 माणसांचे सरासरी वजन 2 kg ने वाढते, जेव्हा त्यातील 40 kg वजनाच्या माणसाऐवजी एक नवीन माणूस येतो. तर नवीन माणसाचे वजन किती?",
          semi: "Avg of 8 men rises by 2 kg when a 40 kg man is replaced by a new man. New man's weight?",
          en: "Replacing a 40 kg man among 8 increases average by 2 kg. New weight?",
        },
        steps: [
          {
            text: {
              mr: "नवीन माणसाने गेलेल्या 40 kg ची जागा तर भरलीच, शिवाय सर्व 8 जणांना प्रत्येकी +2 kg दिले.",
              semi: "Newcomer covers 40 kg PLUS gives +2 kg extra to each of the 8 men.",
              en: "Covers 40 kg plus 8 × 2 kg extra.",
            },
          },
          {
            text: {
              mr: "नवीन वजन = 40 + (8 × 2) = 40 + 16 = 56 kg.",
              semi: "New weight = 40 + 16 = 56 kg.",
              en: "40 + 16 = 56 kg.",
            },
            latex: "\\text{नवीन वजन} = 40 + (8\\times 2) = 56\\text{ kg}",
          },
        ],
        finalAnswer: { mr: "56 kg", semi: "56 kg", en: "56 kg" },
      },
      {
        id: "av-ex2",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "एका फलंदाजाने 17 व्या डावात 85 धावा काढल्यामुळे त्याची सरासरी 3 ने वाढली, तर 17 व्या डावानंतरची त्याची सरासरी किती?",
          semi: "Batsman scores 85 in 17th innings, raising average by 3. Average after 17th?",
          en: "Batsman scores 85 in 17th innings (+3 avg). Average after 17th:",
        },
        steps: [
          {
            text: {
              mr: "जुन्या 16 डावांची सरासरी 3 ने वाढवण्यासाठी 16 × 3 = 48 धावा लागल्या.",
              semi: "Prior 16 innings needed 16 × 3 = 48 runs to raise their average by 3.",
              en: "16 × 3 = 48 runs went to lift past innings.",
            },
          },
          {
            text: {
              mr: "म्हणून नवीन सरासरी = 85 − 48 = 37 धावा.",
              semi: "Remaining for new average = 85 − 48 = 37 runs.",
              en: "New average = 85 − 48 = 37.",
            },
            latex: "\\text{New}_{\\text{Avg}} = 85 - (16\\times 3) = 37",
          },
        ],
        finalAnswer: { mr: "37 धावा", semi: "37 Runs", en: "37 Runs" },
      },
      {
        id: "av-ex3",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "सोम, मंगळ व बुध यांचे सरासरी तापमान 36°C आणि मंगळ, बुध व गुरु यांचे 38°C आहे. सोमवारचे तापमान 35°C असेल, तर गुरुवारचे तापमान किती?",
          semi: "Mon-Wed avg is 36°C; Tue-Thu avg is 38°C. If Mon = 35°C, find Thu temp.",
          en: "Mon-Wed 36°C, Tue-Thu 38°C; Mon = 35°C ⇒ Thu:",
        },
        steps: [
          {
            text: {
              mr: "मंगळ व बुध दोन्ही गटांत समान असल्याने (गुरु − सोम) = 3 × (38 − 36) = +6°C.",
              semi: "Tue & Wed cancel out ⇒ Thu − Mon = 3 × (38 − 36) = +6°C.",
              en: "Thu − Mon = 3 × 2 = +6°C.",
            },
          },
          {
            text: {
              mr: "गुरुवार = सोमवार + 6 = 35 + 6 = 41°C.",
              semi: "Thu = 35 + 6 = 41°C.",
              en: "Thu = 41°C.",
            },
            latex: "\\text{गुरुवार} = 35 + 3(38-36) = 41^{\\circ}\\text{C}",
          },
        ],
        finalAnswer: { mr: "41°C", semi: "41°C", en: "41°C" },
      },
    ],
    chapterHubHref: "/books/ankganit/averages/",
  },
  {
    chapterId: "percentage",
    bookId: "ankganit",
    chapterNumber: 7,
    title: {
      mr: "शेकडेवारी (टक्केवारी) — अपूर्णांक व सलग बदल नोट्स",
      semi: "Percentage — Fraction Matrix & Shortcuts",
      en: "Percentage & Successive Change Notes",
    },
    weightageMarks: "3–5 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "अंकगणित व DI चा पाया — पोलीस, तलाठी व MPSC मध्ये हमखास प्रश्न",
      semi: "Backbone of Arithmetic & Data Interpretation across all exams",
      en: "Foundation of Arithmetic, Profit-Loss, Interest & DI",
    },
    blueprintSummary: {
      mr: "१/२ ते १/१६ चे अपूर्णांक पाठ करा, AB रूल (x/(100±x)) आणि सलग बदलाचे x+y+xy/100 सूत्र वापरल्यास ९५% शेकडेवारी प्रश्न तोंडी सुटतात.",
      semi: "Memorize 1/2 to 1/16 fractions, AB Reverse rule, and x+y+xy/100 to solve 95% of % questions orally.",
      en: "Master Fraction-% equivalents, AB rule, and successive formula for fast oral solving.",
    },
    formulasAndShortcuts: [
      {
        id: "pc-frac",
        title: {
          mr: "अपूर्णांक ते % शिडी व AB रिव्हर्स रूल",
          semi: "Fraction ↔ % Table & AB Reverse Rule",
          en: "Fraction Conversion & AB Rule",
        },
        latex: "\\begin{gathered} \\frac{1}{6}=16\\tfrac{2}{3}\\%,\\; \\frac{1}{8}=12.5\\%,\\; \\frac{1}{9}=11\\tfrac{1}{9}\\% \\\\ \\text{Cut}\\% = \\frac{x}{100+x}\\times 100 \\end{gathered}",
        note: {
          mr: "A हा B पेक्षा +1/n जास्त ⇒ B हा A पेक्षा −1/(n+1) कमी! उदा. +25% (+1/4) ⇒ −20% (−1/5).",
          semi: "If +1/n more ⇒ reverse is −1/(n+1) less! E.g. +25% (+1/4) ⇒ −20% (−1/5).",
          en: "+1/n increase balances with −1/(n+1) decrease for constant product.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "pc-succ",
        title: {
          mr: "सलग वाढ-घट, क्षेत्रफळ व लोकसंख्या",
          semi: "Successive Change & Population Compound",
          en: "Successive % Change & Population",
        },
        latex: "\\begin{gathered} \\text{Net}\\% = x + y + \\frac{xy}{100} \\\\ (+x\\%, -x\\%) \\Rightarrow -\\frac{x^2}{100}\\%\\text{ घट} \\end{gathered}",
        note: {
          mr: "दोन वर्षांपूर्वीची लोकसंख्या काढण्यासाठी भाग द्या: P_past = P_now ÷ (1 + r/100)^n.",
          semi: "Past population: divide by (1 + r/100)^n; equal ±x% always loses x²/100%.",
          en: "Divide by (1 + r/100)^n to compute past population.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "pc-vote",
        title: {
          mr: "निवडणूक मते & 'उरलेल्यापैकी' साखळी",
          semi: "Election Margin & Remaining Income Chain",
          en: "Elections & Remaining-of-Remaining",
        },
        latex: "\\begin{gathered} T\\cdot (\\text{Valid})\\cdot (w - l) = \\text{Margin} \\\\ S = I\\cdot(1-r_1)(1-r_2) \\end{gathered}",
        note: {
          mr: "विजयी उमेदवारास वैध मतांच्या w% मिळाल्यास पराभूतास (100−w)% मिळतात; फरक = (2w−100)%.",
          semi: "Winner gets w% of valid → margin is (2w−100)% of valid votes.",
          en: "Multiply survival fractions sequentially whenever 'of remaining' appears.",
        },
        tag: "Shortcut",
        probability: "High",
      },
      {
        id: "pc-pass",
        title: {
          mr: "उत्तीर्ण गुण (Pass/Fail) & वेन सूत्र",
          semi: "Pass Marks Formula & Dual Exam Venn",
          en: "Pass-Fail Marks & Exam Venn",
        },
        latex: "\\begin{gathered} M = \\frac{\\text{Fail} + \\text{Extra}}{\\%_2 - \\%_1}\\times 100 \\\\ P_{A\\cup B} = P_A + P_B - P_{A\\cap B} \\end{gathered}",
        note: {
          mr: "एक नापास + एक पास ⇒ गुण जोडा; दोन्ही पास/नापास ⇒ गुण वजा करा! वेनसाठी तिन्ही एकाच (Pass किंवा Fail) रुपात घ्या.",
          semi: "Add Fail+Extra (or subtract if same sign). Keep all Venn terms all-Pass or all-Fail.",
          en: "Never mix Pass% and Fail% directly in Venn A + B − Both.",
        },
        tag: "Formula",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "pc-m1",
        wrong: {
          mr: "'A हा B पेक्षा २५% जास्त, म्हणून B हा A पेक्षा २५% च कमी' मानणे",
          semi: "Assuming 25% more reverses to 25% less",
          en: "Treating '+25% more' as symmetric to '−25% less'",
        },
        right: {
          mr: "तुलनेचा पाया (Base) बदलतो! +25% (+1/4) चे उलट नेहमी −20% (−1/5) = 25/125 × 100 असते.",
          semi: "Base shifts from B(100) to A(125) ⇒ reverse is 25/125 = 20% less!",
          en: "Base changes to 125, giving 25/125 = 20% less.",
        },
      },
      {
        id: "pc-m2",
        wrong: {
          mr: "आधी +20% वाढ आणि नंतर −20% घट केल्यास निव्वळ बदल 0% मानणे",
          semi: "Canceling +20% and −20% to 0% net change",
          en: "Thinking +20% followed by −20% gives 0% change",
        },
        right: {
          mr: "१०० → १२० → ९६ होते! समान वाढ व घट झाल्यास नेहमी −(x²/100)% म्हणजे ४% घटच होते.",
          semi: "100 → 120 → 96! Equal ±x% ALWAYS gives a loss of x²/100 = 4%!",
          en: "100 × 1.2 × 0.8 = 96, a guaranteed 4% decrease.",
        },
      },
      {
        id: "pc-m3",
        wrong: {
          mr: "'उरलेल्यापैकी २५% खर्च' आल्यास २०% + २५% = ४५% थेट एकूण उत्पन्नातून वजा करणे",
          semi: "Adding 20% + 25% = 45% directly when prompt says 'of remaining'",
          en: "Adding percents linearly on 'of remaining' expenditure prompts",
        },
        right: {
          mr: "१०० → ८० → ८० चे २५% (२०) जाऊन ६० शिल्लक राहतात (४०% खर्च, ४५% नाही)!",
          semi: "Apply sequentially: 100 → 80 → 80×0.75 = 60% saved (40% spent, NOT 45%)!",
          en: "Multiply remaining fractions: 0.8 × 0.75 = 0.60 saved.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "pc-ex1",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "साखरेचे दर २५% वाढल्यास गृहिणीने मासिक खर्च कायम ठेवण्यासाठी वापर किती टक्के कमी करावा?",
          semi: "Sugar price rises 25%. By what % should consumption drop for constant expense?",
          en: "Sugar price rises 25%. Find % reduction in consumption to keep spend unchanged.",
        },
        steps: [
          {
            text: {
              mr: "AB रूल: दर x = +25% वाढल्याने वापर कपात = x ÷ (100 + x) × 100.",
              semi: "Apply AB rule: Cut% = 25 / (100 + 25) × 100.",
              en: "AB Rule: Cut% = 25 / (100 + 25) × 100.",
            },
          },
          {
            text: {
              mr: "कपात = (25 ÷ 125) × 100 = 1/5 × 100 = 20%.",
              semi: "25/125 × 100 = 20% decrease.",
              en: "25/125 × 100 = 20%.",
            },
            latex: "\\text{कपात}\\% = \\frac{25}{125}\\times 100 = 20\\%",
          },
        ],
        finalAnswer: { mr: "२०% कमी", semi: "20% Decrease", en: "20% Decrease" },
      },
      {
        id: "pc-ex2",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "एका शहराची लोकसंख्या दरवर्षी १०% वाढते. आज ती १२,१०० असल्यास २ वर्षांपूर्वी किती होती?",
          semi: "Population grows 10%/yr and is 12,100 today. What was it 2 years ago?",
          en: "Population rises 10%/yr; today it is 12,100. Find population 2 years ago.",
        },
        steps: [
          {
            text: {
              mr: "10% = 1/10 वाढ म्हणजे दरवर्षी गुणक = 11/10; २ वर्षांपूर्वीसाठी भागाकार करा.",
              semi: "10% = 11/10 per year; divide by (11/10)² for 2 years ago.",
              en: "2 years growth factor = (11/10)² = 121/100.",
            },
          },
          {
            text: {
              mr: "P = 12,100 × (10/11) × (10/11) = 100 × 100 = 10,000.",
              semi: "P = 12,100 × (100/121) = 10,000.",
              en: "P = 12,100 ÷ 1.21 = 10,000.",
            },
            latex: "P = 12100\\times\\frac{10}{11}\\times\\frac{10}{11} = 10{,}000",
          },
        ],
        finalAnswer: { mr: "१०,०००", semi: "10,000", en: "10,000" },
      },
      {
        id: "pc-ex3",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "एका निवडणुकीत २०% मते अवैध ठरली. विजयी उमेदवारास वैध मतांच्या ६०% मते मिळून तो १६०० मतांनी जिंकला, तर एकूण मतदान किती?",
          semi: "20% votes invalid. Winner gets 60% of valid votes & wins by 1,600. Total votes?",
          en: "20% invalid votes. Winner gets 60% of valid votes & wins by 1,600. Total votes?",
        },
        steps: [
          {
            text: {
              mr: "वैध मते = T × 80/100 (4/5); विजयी (60%) व पराभूत (40%) फरक = वैध मतांच्या 20% (1/5).",
              semi: "Valid = 0.80 T; Margin = (60% − 40%) = 20% of Valid = 0.16 T.",
              en: "Valid = 0.80T; Win margin = 20% of Valid = 0.16T.",
            },
          },
          {
            text: {
              mr: "T × (4/5) × (1/5) = 1600 ⇒ T = 1600 × 25 / 4 = 10,000 मते.",
              semi: "0.16 T = 1600 ⇒ T = 10,000 votes.",
              en: "T = 1600 / 0.16 = 10,000.",
            },
            latex: "T\\times\\frac{4}{5}\\times\\frac{1}{5}=1600 \\Rightarrow T=10{,}000",
          },
        ],
        finalAnswer: { mr: "१०,००० मते", semi: "10,000 Votes", en: "10,000 Votes" },
      },
    ],
    chapterHubHref: "/books/ankganit/percentage/",
  },
  {
    chapterId: "profit-loss",
    bookId: "ankganit",
    chapterNumber: 8,
    title: {
      mr: "नफा, तोटा व सूट — CP:MRP व खोटे वजन नोट्स",
      semi: "Profit, Loss & Discount — Golden Formula Notes",
      en: "Profit, Loss, Discount & False Weight Notes",
    },
    weightageMarks: "3–5 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC मध्ये दरवर्षी येणारे हमखास प्रश्न",
      semi: "Guaranteed marks across Police Bharti, Talathi TCS & MPSC",
      en: "High-frequency commercial arithmetic chapter in all exams",
    },
    blueprintSummary: {
      mr: "नफा/तोटा% नेहमी CP वर, सूट नेहमी MRP वर, वस्तू स्वॅपमध्ये विकलेल्या संख्येवर, आणि खोट्या वजनात दिलेल्या वजनावर भाग देणे — हे ४ नियम लक्षात ठेवा.",
      semi: "Divide Profit% by CP, Discount by MRP, Article Swaps by Sold Count, and False Weights by Actual Weight.",
      en: "Master the exact denominator base for prices, article swaps, MRP discounts, and false weights.",
    },
    formulasAndShortcuts: [
      {
        id: "pl-base",
        title: {
          mr: "नफा/तोटा % व वस्तू स्वॅप (x CP = y SP)",
          semi: "Profit % on CP & Article Swap Rule",
          en: "CP Base & Article Swap Trick",
        },
        latex: "\\begin{gathered} P\\% = \\frac{\\text{SP}-\\text{CP}}{\\text{CP}}\\times 100 \\\\ x\\,\\text{CP} = y\\,\\text{SP} \\Rightarrow \\frac{x - y}{y}\\times 100 \\end{gathered}",
        note: {
          mr: "वस्तूंच्या संख्येत नेहमी विक्री संख्या (y) छेदात घ्या; नव्या विक्री किमतीसाठी: SP₂ = SP₁ × (100+P₂)/(100±P₁).",
          semi: "Use sold count y in denominator for article swaps; scale SP via (100+want)/(100±old).",
          en: "For article counts, divide difference by sold count y.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "pl-same",
        title: {
          mr: "समान विक्री किंमत (Same SP) व समतुल्य सूट",
          semi: "Same SP Loss & Equivalent Discount",
          en: "Equal Selling Price & Successive Discounts",
        },
        latex: "\\begin{gathered} \\text{Same SP } (\\pm x\\%) \\Rightarrow -\\frac{x^2}{100}\\%\\text{ तोटा} \\\\ D_{\\text{eq}} = d_1 + d_2 - \\frac{d_1 d_2}{100} \\end{gathered}",
        note: {
          mr: "दोन वस्तूंची विक्री किंमत समान असल्यास नेहमी तोटाच होतो; 'Buy 3 Get 1 Free' = 1/(3+1) = 25% सूट!",
          semi: "Same SP (±x%) always loses x²/100%; 'Buy X Get Y Free' discount = Y/(X+Y) × 100.",
          en: "Same SP always causes a loss; free-item offers divide free count by total received.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "pl-mrp",
        title: {
          mr: "CP : MRP सुवर्ण गुणोत्तर सूत्र",
          semi: "Golden CP : MRP Ratio Formula",
          en: "Direct CP to MRP Ratio",
        },
        latex: "\\frac{\\text{CP}}{\\text{MRP}} = \\frac{100 - D\\%}{100 + P\\%}",
        note: {
          mr: "D% सूट देऊनही P% नफा हवा असल्यास हे एकच गुणोत्तर ५ सेकंदांत CP किंवा MRP देते!",
          semi: "Links CP and MRP in one line whenever Discount D% and Profit P% are given.",
          en: "Directly find CP or MRP from Discount D% and Profit P%.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "pl-weight",
        title: {
          mr: "खोटे वजन (Dishonest Dealer)",
          semi: "False Weight Profit Formula",
          en: "Dishonest Shopkeeper Profit %",
        },
        latex: "\\text{नफा}\\% = \\frac{\\text{ग्राहक बिल} - \\text{दिलेले वजन}}{\\text{दिलेले वजन}}\\times 100",
        note: {
          mr: "1 kg ऐवजी 800g दिले ⇒ 200/800 = 25% नफा (20% नाही!). अधिक भाव लावल्यास बिल 1000(1+x%) घ्या.",
          semi: "800g for 1 kg ⇒ 200/800 = 25% (NOT 20%!). With markup +x%, set Billed = 1000(1+x%).",
          en: "Always divide weight error by actual grams handed over.",
        },
        tag: "Shortcut",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "pl-m1",
        wrong: {
          mr: "'12 पेनांची खरेदी = 10 पेनांची विक्री' मध्ये नफा 2/12 = 16⅔% काढणे",
          semi: "Dividing 2 by 12 = 16⅔% for '12 CP = 10 SP'",
          en: "Dividing by bought count 12 instead of sold count 10",
        },
        right: {
          mr: "वस्तू संख्येच्या स्वॅपमध्ये नेहमी विक्री संख्या १० ने भाग द्या ⇒ 2/10 × 100 = 20% नफा!",
          semi: "Divide by sold article count 10 ⇒ (2/10)×100 = 20% profit!",
          en: "Always divide by sold count y = 10 to get 20% profit.",
        },
      },
      {
        id: "pl-m2",
        wrong: {
          mr: "1 kg ऐवजी 800g वजन दिल्यावर नफा (200/1000) = 20% मानणे",
          semi: "Using 1000g as denominator (200/1000 = 20%) on false weights",
          en: "Dividing error 200g by 1000g instead of actual 800g given",
        },
        right: {
          mr: "दुकानदाराच्या खिशातून फक्त 800g माल गेला ⇒ नफा = (200 ÷ 800) × 100 = 25%!",
          semi: "Trader spends only 800g ⇒ Profit = (200 / 800) × 100 = 25%!",
          en: "Actual cost is 800g, so true profit is 25%.",
        },
      },
      {
        id: "pl-m3",
        wrong: {
          mr: "दोन सलग सूट 20% व 10% ची बेरीज 30% सूट किंवा दोन वस्तूंवर समान SP (±10%) = 0% मानणे",
          semi: "Adding discounts 20+10 = 30%, or treating Same SP (±10%) as 0%",
          en: "Adding successive discounts linearly or canceling Same SP ±x% to 0%",
        },
        right: {
          mr: "सलग सूट: 20 + 10 − 2 = 28%; तसेच समान SP वर ±10% मध्ये नेहमी 10²/100 = 1% तोटाच होतो!",
          semi: "Discounts: 20 + 10 − 2 = 28%; Same SP ±10% ALWAYS incurs 1% loss!",
          en: "Equivalent discount = 28%; Same SP ±10% = 1% net loss.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "pl-ex1",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "एक वस्तू ₹720 ला विकल्यास 10% तोटा होतो, तर 20% नफा मिळवण्यासाठी ती कितीला विकावी?",
          semi: "Sold at ₹720 for 10% loss. SP required for 20% profit?",
          en: "Selling at ₹720 gives 10% loss. Find SP needed for 20% profit.",
        },
        steps: [
          {
            text: {
              mr: "10% तोटा म्हणजे SP = CP च्या 90% = ₹720 ⇒ 1% = 720 ÷ 90 = ₹8.",
              semi: "10% loss means 90% = ₹720 ⇒ 1% = ₹8.",
              en: "90% of CP = ₹720 ⇒ 1% = ₹8.",
            },
          },
          {
            text: {
              mr: "20% नफ्यासाठी हवी किंमत = 120% = 120 × 8 = ₹960.",
              semi: "Target 120% = 120 × 8 = ₹960.",
              en: "Target SP = 120 × 8 = ₹960.",
            },
            latex: "\\text{SP}_2 = 720\\times\\frac{120}{90} = ₹960",
          },
        ],
        finalAnswer: { mr: "₹960", semi: "₹960", en: "₹960" },
      },
      {
        id: "pl-ex2",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "एका वस्तूची छापील किंमत ₹1,500 असून २०% सूट देऊनही दुकानदाराला २०% नफा होतो, तर खरेदी किंमत किती?",
          semi: "MRP ₹1,500; after 20% discount trader gains 20%. Find CP.",
          en: "On MRP ₹1,500, 20% discount still yields 20% profit. Find CP.",
        },
        steps: [
          {
            text: {
              mr: "CP ÷ MRP = (100 − D%) ÷ (100 + P%) = (100 − 20) ÷ (100 + 20) = 80 / 120 = 2/3.",
              semi: "CP / MRP = 80 / 120 = 2 / 3.",
              en: "Apply Golden Ratio: CP / 1500 = 80 / 120 = 2 / 3.",
            },
          },
          {
            text: {
              mr: "CP = 1,500 × (2/3) = ₹1,000.",
              semi: "CP = 1,500 × 2/3 = ₹1,000.",
              en: "CP = 1,500 × 2 / 3 = ₹1,000.",
            },
            latex: "\\text{CP} = 1500\\times\\frac{80}{120} = ₹1{,}000",
          },
        ],
        finalAnswer: { mr: "₹1,000", semi: "₹1,000", en: "₹1,000" },
      },
      {
        id: "pl-ex3",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "एक व्यापारी खरेदीवर 10% नफा लावून विकतो व 1 kg ऐवजी 800g वजन देतो, तर त्याचा एकूण नफा टक्के किती?",
          semi: "Trader charges +10% markup AND gives 800g per 1 kg. Total profit %?",
          en: "Trader marks up +10% and uses 800g instead of 1000g. Total profit %:",
        },
        steps: [
          {
            text: {
              mr: "1000g वर +10% ⇒ ग्राहकाचे बिल = 1100g चे पैसे; पण प्रत्यक्ष दिले फक्त 800g.",
              semi: "Billed = 1000 + 10% = 1100g value; Actual delivered = 800g.",
              en: "Billed = 1100g worth; Actual cost = 800g worth.",
            },
          },
          {
            text: {
              mr: "निव्वळ नफा% = (1100 − 800) ÷ 800 × 100 = 300/8 = 37.5%.",
              semi: "Profit% = (300 / 800) × 100 = 37.5%.",
              en: "Net Profit % = (300 / 800) × 100 = 37.5%.",
            },
            latex: "\\text{नफा}\\% = \\frac{1100-800}{800}\\times 100 = 37.5\\%",
          },
        ],
        finalAnswer: { mr: "37.5% नफा", semi: "37.5% Profit", en: "37.5% Profit" },
      },
    ],
    chapterHubHref: "/books/ankganit/profit-loss/",
  },
  {
    chapterId: "ratio-partnership",
    bookId: "ankganit",
    chapterNumber: 9,
    title: {
      mr: "गुणोत्तर, प्रमाण, मिश्रण व भागीदारी — शेजार व Alligation नोट्स",
      semi: "Ratio, Proportion, Mixture & Partnership Notes",
      en: "Ratio, Alligation & Partnership Notes",
    },
    weightageMarks: "3–5 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मधील सर्वाधिक विचारले जाणारे मिश्रण व भागीदारी गणिते",
      semi: "High-yield ratio, milk-water, coins & partnership chapter",
      en: "Core quantitative topic for Police Bharti, Talathi & MPSC",
    },
    blueprintSummary: {
      mr: "शेजार ट्रिकने A:B:C विलीनीकरण, दूध-पाणीत स्थिर घटक स्केलिंग, Alligation क्रॉस, x(1−y/x)ⁿ बदली आणि भांडवल×मुदत = नफा ही ५ सूत्रे पाठ ठेवा.",
      semi: "Master Neighbor ratio merge, Constant-Milk scaling, Alligation cross, x(1−y/x)^n, and Capital×Time.",
      en: "Merge multi-ratios, balance constant mixture ingredients, and split profits by Capital × Time.",
    },
    formulasAndShortcuts: [
      {
        id: "rp-merge",
        title: {
          mr: "गुणोत्तर विलीनीकरण (A:B:C) व मध्यम/तृतीय/चतुर्थ प्रमाण",
          semi: "Neighbor Merge & Mean / Third / Fourth Proportions",
          en: "Ratio Merging & Proportional Identities",
        },
        latex: "\\begin{gathered} A:B,\\; B:C \\Rightarrow A:B:C \\\\ \\text{Mean}=\\sqrt{ab},\\; \\text{3rd}=\\frac{b^2}{a},\\; \\text{4th}=\\frac{bc}{a} \\end{gathered}",
        note: {
          mr: "शेजारच्या रिकाम्या जागी शेजारचाच अंक भरून उभा गुणाकार करा; C:B उलटे दिले असल्यास आधी B:C करा.",
          semi: "Fill blanks with adjacent neighbor values; flip C:B to B:C before aligning.",
          en: "Fill adjacent slots to align the middle term before multiplying down.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "rp-mix",
        title: {
          mr: "Alligation क्रॉस नियम व साखळी बदली सूत्र",
          semi: "Rule of Alligation & Repeated Replacement",
          en: "Alligation Cross & Replacement Power",
        },
        latex: "\\begin{gathered} \\frac{Q_1}{Q_2} = \\frac{D - M}{M - C} \\\\ \\text{उरलेले दूध} = x\\left(1 - \\frac{y}{x}\\right)^n \\end{gathered}",
        note: {
          mr: "ऑलगेशनमध्ये तिन्ही किंमती नेहमी खरेदी किमतीत (CP) असाव्यात; बदली प्रक्रियेत n म्हणजे एकूण फेऱ्या.",
          semi: "Keep all three values in CP for Alligation; n is total replacement cycles.",
          en: "Always convert mean selling price to cost price before Alligation subtraction.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "rp-coins",
        title: {
          mr: "नाण्यांची पिशवी (₹1:50p:25p) व स्थिर दूध स्केलिंग",
          semi: "Coin Bag Pack Value & Constant Liquid Scaling",
          en: "Coin Count-to-Value & Invariant Component",
        },
        latex: "\\begin{gathered} \\text{पॅक मूल्य} = \\sum (n_i \\cdot v_i) \\\\ \\text{नवे पाणी} - \\text{जुने पाणी} = \\Delta W \\end{gathered}",
        note: {
          mr: "पाणी जोडल्यास दुधाचे लिटर प्रमाण स्थिर ठेवून नवीन गुणोत्तर जुळवा; नाण्यांत संख्या × दर्शनी किंमत करा.",
          semi: "Lock milk quantity when only water is added; multiply coin ratio by face value.",
          en: "Scale ratios using the untouched ingredient as anchor.",
        },
        tag: "Concept",
        probability: "High",
      },
      {
        id: "rp-partner",
        title: {
          mr: "भागीदारी नफा वाटप (भांडवल × मुदत) व क्रॉस-फरक",
          semi: "Partnership Profit (Capital × Time)",
          en: "Partnership Capital × Time Rule",
        },
        latex: "P_1 : P_2 = (C_1 \\cdot T_1) : (C_2 \\cdot T_2)",
        note: {
          mr: "उशिरा सामील झाल्यास '12 − विलंब महिने' ही मुदत घ्या; हजार शून्ये आधीच कट करा.",
          semi: "If partner joins m months late in a 1-year business, Time = 12 − m.",
          en: "Subtract joining delay from total duration before multiplying capital.",
        },
        tag: "Concept",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "rp-m1",
        wrong: {
          mr: "'B 4 महिन्यांनंतर आला' म्हणून B ची मुदत T₂ = 4 महिने घेणे",
          semi: "Taking Time = 4 months when partner joins AFTER 4 months",
          en: "Plugging joining delay directly as investment duration",
        },
        right: {
          mr: "वर्षाअंती नफ्यासाठी राहिलेली मुदत T₂ = 12 − 4 = 8 महिने घ्यायची!",
          semi: "Subtract delay from total period: Time = 12 − 4 = 8 months!",
          en: "Remaining business period is 12 − 4 = 8 months.",
        },
      },
      {
        id: "rp-m2",
        wrong: {
          mr: "A:B = 2:3 आणि C:B = 5:4 मध्ये C:B न उलटता सरळ शेजार गुणाकार करणे",
          semi: "Multiplying A:B and C:B directly without aligning middle term B",
          en: "Applying neighbor fill without placing shared term B in center",
        },
        right: {
          mr: "आधी C:B ला उलटे करून B:C = 4:5 करा, मगच A:B:C = 8:12:15 काढा!",
          semi: "Flip C:B = 5:4 into B:C = 4:5 first so common term B aligns vertically!",
          en: "Reorder C:B to B:C = 4:5 before merging.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "rp-ex1",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "45 लिटर दूध-पाणी मिश्रणात प्रमाण 4:1 आहे. त्यात किती लिटर पाणी टाकल्यास नवीन प्रमाण 3:2 होईल?",
          semi: "45L mixture has Milk:Water = 4:1. How much water to add so new ratio becomes 3:2?",
          en: "45L mixture (4:1): how much water to add to make ratio 3:2?",
        },
        steps: [
          {
            text: {
              mr: "सुरुवातीला 4+1 = 5 भाग = 45L ⇒ 1 भाग = 9L ⇒ दूध = 36L आणि पाणी = 9L.",
              semi: "5 parts = 45L ⇒ Milk = 36L, Water = 9L.",
              en: "Milk = 36L, Water = 9L.",
            },
          },
          {
            text: {
              mr: "फक्त पाणी घातल्याने दूध 36L स्थिर राहील. नव्या 3:2 मध्ये 3 भाग = 36L ⇒ 1 भाग = 12L ⇒ नवे पाणी = 2×12 = 24L ⇒ जोडलेले पाणी = 24−9 = 15L.",
              semi: "New 3 parts milk = 36L ⇒ 2 parts water = 24L ⇒ Added = 24 − 9 = 15L.",
              en: "36L stays fixed as 3 parts ⇒ water becomes 24L (+15L added).",
            },
            latex: "\\text{नवे पाणी} = 24\\text{L} \\Rightarrow +W = 24 - 9 = 15\\text{L}",
          },
        ],
        finalAnswer: { mr: "15 लिटर पाणी", semi: "15 Litres Water", en: "15 Litres Water" },
      },
      {
        id: "rp-ex2",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "एका पिशवीत ₹1, 50 पैसे व 25 पैशांची नाणी 2:3:4 प्रमाणात असून एकूण रक्कम ₹180 आहे, तर 50 पैशांची नाणी किती?",
          semi: "₹1, 50p, 25p coins in ratio 2:3:4 total ₹180. Find number of 50p coins.",
          en: "Bag of ₹1, 50p, 25p coins (2:3:4) sums to ₹180. Count of 50p coins:",
        },
        steps: [
          {
            text: {
              mr: "1 पॅक मूल्य = 2(₹1) + 3(₹0.50) + 4(₹0.25) = 2 + 1.5 + 1 = ₹4.50.",
              semi: "1 pack value = 2 + 1.5 + 1 = ₹4.50.",
              en: "Pack value = ₹4.50.",
            },
          },
          {
            text: {
              mr: "पॅक संख्या k = 180 / 4.5 = 40 ⇒ 50 पैशांची नाणी = 3 × 40 = 120.",
              semi: "k = 180 / 4.5 = 40 ⇒ 50p coins = 3 × 40 = 120.",
              en: "k = 40 ⇒ 50p coins = 120.",
            },
            latex: "k = \\frac{180}{4.5} = 40 \\Rightarrow 3\\times 40 = 120\\text{ नाणी}",
          },
        ],
        finalAnswer: { mr: "120 नाणी", semi: "120 Coins", en: "120 Coins" },
      },
      {
        id: "rp-ex3",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "40 लिटर शुद्ध दुधातून 4 लिटर काढून पाणी घातले (एकूण 2 वेळा क्रिया). शेवटी किती लिटर दूध शिल्लक राहील?",
          semi: "From 40L pure milk, 4L is replaced with water twice total. Remaining pure milk?",
          en: "40L pure milk, 4L replaced with water twice total. Milk remaining:",
        },
        steps: [
          {
            text: {
              mr: "दरवेळी काढलेला अंश y/x = 4/40 = 1/10 (10%) व एकूण फेऱ्या n = 2.",
              semi: "Fraction replaced y/x = 4/40 = 1/10; n = 2 cycles.",
              en: "y/x = 4/40 = 1/10, n = 2.",
            },
          },
          {
            text: {
              mr: "उरलेले दूध = 40 × (9/10)² = 40 × 0.81 = 32.4 लिटर.",
              semi: "Remaining Milk = 40 × (0.9)² = 32.4 L.",
              en: "Milk = 40 × 0.81 = 32.4 L.",
            },
            latex: "40\\left(1 - \\frac{4}{40}\\right)^2 = 40\\times\\frac{81}{100} = 32.4\\text{L}",
          },
        ],
        finalAnswer: { mr: "32.4 लिटर दूध", semi: "32.4 Litres Milk", en: "32.4 Litres Milk" },
      },
    ],
    chapterHubHref: "/books/ankganit/ratio-partnership/",
  },
  {
    chapterId: "ages",
    bookId: "ankganit",
    chapterNumber: 10,
    title: {
      mr: "वयवारी — फरक स्थिर, पूर्वी-नंतर व कुटुंब सरासरी नोट्स",
      semi: "Problems on Ages — Gap-Lock & Ratio Notes",
      en: "Problems on Ages Notes",
    },
    weightageMarks: "2–3 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मधील झटपट सुटणारे प्रश्न",
      semi: "Quick-scoring age ratio & average problems across all exams",
      en: "Consistent marks chapter in Police Bharti, Talathi TCS & MPSC",
    },
    blueprintSummary: {
      mr: "दोन लोकांच्या वयातील फरक कधीच बदलत नाही! फरक समान (Gap-Lock) करा, पूर्वी↔नंतर अंतर (t₁+t₂) जोडा आणि बेरीज-फरकासाठी (S±D)/2 वापरा.",
      semi: "Lock age differences across ratios, add t₁+t₂ across past/future, shift group averages by +t, and apply (S±D)/2.",
      en: "Solve age word problems without x using Gap-Lock, time-bridging, and (S±D)/2.",
    },
    formulasAndShortcuts: [
      {
        id: "ag-gap",
        title: {
          mr: "सुवर्ण नियम: वयातील फरक (Gap-Lock)",
          semi: "Constant Age Gap & Ratio Scaling",
          en: "Invariant Difference & Unit Jump",
        },
        latex: "\\begin{gathered} (A - B)_{\\text{कायम}} = \\text{स्थिर} \\\\ 1\\text{ भाग} = \\frac{\\Delta\\text{वर्षे}}{\\Delta\\text{भाग}} \\end{gathered}",
        note: {
          mr: "दोन्ही गुणोत्तरांतील आडवा फरक सारखा नसल्यास परस्पर फरकाने गुणून समान करा.",
          semi: "Equalize internal horizontal gaps of past and present ratios before reading the vertical jump.",
          en: "Cross-scale ratios so horizontal differences match before equating vertical shift.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "ag-span",
        title: {
          mr: "पूर्वी ↔ नंतर वेळ प्रवास व आज सरासरी शिफ्ट",
          semi: "Past-to-Future Jump & Average Age Shift",
          en: "Time Span & Family Average Shift",
        },
        latex: "\\begin{gathered} \\text{पूर्वी} \\leftrightarrow \\text{नंतर} \\Rightarrow \\Delta T = t_1 + t_2 \\\\ \\text{आज सरासरी} = \\text{पूर्वीची} + t \\end{gathered}",
        note: {
          mr: "विरुद्ध बाजूंचे वर्षे नेहमी जोडा; एकाच बाजूचे (उदा. दोन्ही 'नंतर') असल्यास वजाबाकी करा.",
          semi: "Add years when crossing Past↔Future; subtract when both are Past or both Future.",
          en: "Bridge past-to-future by adding t₁ + t₂; translate averages linearly by +t.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "ag-sd",
        title: {
          mr: "बेरीज (S) व फरक (D) वरून तोंडी वय",
          semi: "(S±D)/2 Sum-Difference Shortcut",
          en: "Direct Sum & Difference Formula",
        },
        latex: "\\text{मोठा} = \\frac{S+D}{2},\\quad \\text{लहान} = \\frac{S-D}{2}",
        note: {
          mr: "समीकरण मांडण्यापेक्षा थेट बेरीज आणि फरकाची अर्धी केल्यास ३ सेकंदांत अचूक उत्तर मिळते.",
          semi: "Half of (S+D) gives older age; half of (S−D) gives younger age immediately.",
          en: "Read both ages directly without setting up simultaneous equations.",
        },
        tag: "Concept",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "ag-m1",
        wrong: {
          mr: "6 वर्षांपूर्वीचे गुणोत्तर वापरून निघालेले वय थेट 'आजचे वय' म्हणून टिक करणे",
          semi: "Marking past age as today's present age",
          en: "Forgetting to add t₁ back when solving from a past ratio",
        },
        right: {
          mr: "6 वर्षांपूर्वीचे B = 10 निघाल्यास आजचे वय = 10 + 6 = 16 वर्षे होते!",
          semi: "If B was 10 six years ago, add +6 to reach today's age = 16!",
          en: "Always translate back to the exact target year requested.",
        },
      },
      {
        id: "ag-m2",
        wrong: {
          mr: "5 वर्षांपूर्वी पती-पत्नीची बेरीज 46 होती, म्हणून आज 46 + 5 = 51 मानणे",
          semi: "Adding +5 instead of +10 for two spouses over 5 years",
          en: "Advancing total sum by t instead of N×t",
        },
        right: {
          mr: "दोघांचेही वय 5-5 वर्षे वाढल्याने आजची बेरीज = 46 + (2×5) = 56 वर्षे असते!",
          semi: "Both age by 5 years each ⇒ add +10 ⇒ 56 years!",
          en: "Add 5 years per person (+10 total) before subtracting.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "ag-ex1",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "6 वर्षांपूर्वी A व B चे गुणोत्तर 6:5 होते. 4 वर्षांनंतर ते 11:10 होईल, तर B चे आजचे वय किती?",
          semi: "6 yrs ago A:B = 6:5; 4 yrs later 11:10. Present age of B?",
          en: "6 yrs ago A:B = 6:5; 4 yrs later 11:10. Present age of B?",
        },
        steps: [
          {
            text: {
              mr: "6 वर्षांपूर्वी ते 4 वर्षांनंतर असा एकूण प्रवास = 6 + 4 = 10 वर्षे.",
              semi: "Elapsed span across Present = 6 + 4 = 10 years.",
              en: "Total time span = 6 + 4 = 10 years.",
            },
          },
          {
            text: {
              mr: "6:5 आणि 11:10 दोन्हीत फरक 1 समान आहे. 6→11 (+5 भाग) = 10 वर्षे ⇒ 1 भाग = 2. म्हणून 6 पूर्वी B = 5×2 = 10 ⇒ आज B = 10 + 6 = 16 वर्षे.",
              semi: "5 parts = 10 yrs ⇒ 1 part = 2. B(6 ago)=10 ⇒ Today B = 16 yrs.",
              en: "5 parts = 10 ⇒ 1 part = 2 ⇒ B = 10 + 6 = 16 years.",
            },
            latex: "5\\text{ भाग} = 10\\text{ वर्षे} \\Rightarrow B_{\\text{आज}} = 5(2) + 6 = 16",
          },
        ],
        finalAnswer: { mr: "16 वर्षे", semi: "16 Years", en: "16 Years" },
      },
      {
        id: "ag-ex2",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "10 वर्षांपूर्वी आईचे वय मुलीच्या 4 पट होते. आज आई मुलीच्या दुप्पट आहे, तर मुलीचे आजचे वय किती?",
          semi: "10 yrs ago Mother was 4× daughter; today Mother is 2× daughter. Daughter's present age?",
          en: "10 yrs ago 4:1; today 2:1. Daughter's present age:",
        },
        steps: [
          {
            text: {
              mr: "10 पूर्वी = 4:1 (फरक 3); आज = 2:1 (फरक 1). फरक समान करण्यासाठी आजला ×3 करा ⇒ 6:3 (फरक 3).",
              semi: "10 ago 4:1 (gap 3); scale Today 2:1 by ×3 ⇒ 6:3 (gap 3).",
              en: "Scale 2:1 to 6:3 so gap matches 3.",
            },
          },
          {
            text: {
              mr: "उडी 4→6 = 2 भाग = 10 वर्षे ⇒ 1 भाग = 5 वर्षे ⇒ मुलीचे आजचे वय (3 भाग) = 3 × 5 = 15 वर्षे.",
              semi: "2 parts = 10 yrs ⇒ 1 part = 5 ⇒ Daughter = 3 × 5 = 15 years.",
              en: "2 parts = 10 ⇒ 1 part = 5 ⇒ Daughter = 15 years.",
            },
            latex: "2\\text{ भाग} = 10 \\Rightarrow 3\\text{ भाग} = 3\\times 5 = 15\\text{ वर्षे}",
          },
        ],
        finalAnswer: { mr: "15 वर्षे", semi: "15 Years", en: "15 Years" },
      },
      {
        id: "ag-ex3",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "5 वर्षांपूर्वी पती-पत्नीचे सरासरी वय 23 वर्षे होते. आज पती, पत्नी व बाळाचे सरासरी वय 20 वर्षे आहे, तर बाळाचे वय किती?",
          semi: "5 yrs ago H&W avg was 23; today H, W & Child avg is 20. Child's age?",
          en: "5 yrs ago H&W avg 23; today H, W & Child avg 20. Child's age:",
        },
        steps: [
          {
            text: {
              mr: "आज पती-पत्नीचे सरासरी वय = 23 + 5 = 28 ⇒ आज दोघांची बेरीज = 2 × 28 = 56 वर्षे.",
              semi: "Today H&W avg = 23+5 = 28 ⇒ Present sum = 56.",
              en: "Today H+W = 2×28 = 56.",
            },
          },
          {
            text: {
              mr: "आज तिघांची बेरीज = 3 × 20 = 60 ⇒ बाळाचे वय = 60 − 56 = 4 वर्षे.",
              semi: "Today H+W+C = 60 ⇒ Child = 60 − 56 = 4 years.",
              en: "Child = 60 − 56 = 4 years.",
            },
            latex: "\\text{बाळ} = (3\\times 20) - (2\\times 28) = 60 - 56 = 4\\text{ वर्षे}",
          },
        ],
        finalAnswer: { mr: "4 वर्षे", semi: "4 Years", en: "4 Years" },
      },
    ],
    chapterHubHref: "/books/ankganit/ages/",
  },
  {
    chapterId: "interest",
    bookId: "ankganit",
    chapterNumber: 11,
    title: {
      mr: "सरळव्याज व चक्रवाढ व्याज — पास्कल ट्री व फरक नोट्स",
      semi: "Simple & Compound Interest — Formula & Tree Notes",
      en: "Simple & Compound Interest Notes",
    },
    weightageMarks: "3–5 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मधील हमखास मार्क देणारा घटक",
      semi: "High-scoring core chapter across Police Bharti, Talathi & MPSC",
      en: "Frequently tested topic across all Maharashtra exams",
    },
    blueprintSummary: {
      mr: "SI मध्ये फक्त मुद्दलावर व्याज (R×T = 100(n−1)), तर CI मध्ये २:१ व ३:३:१ पास्कल ट्री आणि P(R/100)² फरक सूत्र वापरल्यास कोणतेही गणित १५ सेकंदांत सुटते.",
      semi: "Master R×T = 100(n−1) for SI, 2:1 / 3:3:1 Pascal Tree for CI, and P(R/100)² for CI−SI difference.",
      en: "Solve SI, CI, differences, and half-yearly compounding fast without heavy powers.",
    },
    formulasAndShortcuts: [
      {
        id: "in-si",
        title: {
          mr: "सरळव्याज (SI) व दामदुप्पट / तिप्पट सूत्र",
          semi: "Simple Interest & n-Times Doubling Rule",
          en: "SI Formula & Doubling Shortcut",
        },
        latex: "\\begin{gathered} \\text{SI} = \\frac{P\\cdot R\\cdot T}{100} \\\\ R\\cdot T = 100(n - 1) \\end{gathered}",
        note: {
          mr: "५ वर्षांत दुप्पट ⇒ ४ पट होण्यास [(4−1)÷(2−1)] × 5 = 15 वर्षे! दिवस ÷ 365, महिने ÷ 12 घ्या.",
          semi: "SI times ratio: T₂ = [(n₂−1)/(n₁−1)] × T₁. Divide days by 365 or months by 12.",
          en: "Scale time linearly on (n−1) in SI doubling questions.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "in-ci-tree",
        title: {
          mr: "चक्रवाढ व्याज (CI): २:१ / ३:३:१ ट्री व घात नियम",
          semi: "CI Pascal Tree (2:1, 3:3:1) & CI Power Rule",
          en: "CI Pascal Tree & Exponential Doubling",
        },
        latex: "\\begin{gathered} \\text{CI}_{2} = 2a + b,\\quad \\text{CI}_{3} = 3a + 3b + c \\\\ 2^k\\text{ पट} \\Rightarrow k\\cdot T\\text{ वर्षे} \\end{gathered}",
        note: {
          mr: "येथे a = P×R%, b = a×R%, c = b×R%. CI मध्ये 4 वर्षांत दुप्पट ⇒ 8 (2³) पट होण्यास 4 × 3 = 12 वर्षे!",
          semi: "Here a = P×R%, b = a×R%, c = b×R%. In CI doubling, multiply base years by exponent k!",
          en: "Compute a, b, c recursively by R% and multiply by 2:1 or 3:3:1.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "in-diff",
        title: {
          mr: "२ व ३ वर्षांच्या CI व SI मधील फरक",
          semi: "2-Yr & 3-Yr CI − SI Difference Formulas",
          en: "CI − SI Difference Shortcuts",
        },
        latex: "\\begin{gathered} D_2 = P\\left(\\frac{R}{100}\\right)^2 \\\\ D_3 = D_2\\cdot\\frac{300+R}{100} \\end{gathered}",
        note: {
          mr: "१०% ने २ वर्षे फरक ₹50 ⇒ 50 = P/100 ⇒ मुद्दल P = ₹5,000! (१ वर्षाचा वार्षिक फरक = ₹0).",
          semi: "D₃ / D₂ = (300+R)/100. For 1 yr annual compounding, CI − SI = 0!",
          en: "Directly invert P(R/100)² to recover Principal from difference.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "in-half",
        title: {
          mr: "सहामाही (Half-Yearly) व तिमाही आकारणी",
          semi: "Half-Yearly & Quarterly Rate Scaling",
          en: "Half-Yearly & Quarterly Compounding",
        },
        latex: "\\text{सहामाही: } \\frac{R}{2},\\; 2T \\quad|\\quad \\text{तिमाही: } \\frac{R}{4},\\; 4T",
        note: {
          mr: "२०% दराने १ वर्षाचे सहामाही = १०% दराने २ टप्पे = २१% चक्रवाढ व्याज!",
          semi: "20% p.a. half-yearly for 1 yr becomes 10% for 2 cycles = 21% net interest.",
          en: "Adjust rate down and cycles up before applying Pascal Tree or ratio ladder.",
        },
        tag: "Shortcut",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "in-m1",
        wrong: {
          mr: "'सरळव्याजाने 5 वर्षांत दुप्पट, तर 4 पट होण्यास 10 वर्षे' असे मानणे",
          semi: "Saying 5 yrs to double in SI means 4x takes 10 yrs",
          en: "Applying exponential doubling to Simple Interest instead of (n−1)",
        },
        right: {
          mr: "SI मध्ये व्याज फक्त मुद्दलावर लागते: दुप्पट (+100%) = 5 वर्षे, तर 4 पट (+300%) = 5 × 3 = 15 वर्षे!",
          semi: "In SI: +100% takes 5 yrs, so +300% (4 times) takes 5 × 3 = 15 yrs! (12 yrs only for CI).",
          en: "SI scales linearly on (n−1), so 4x takes (3/1)×5 = 15 years.",
        },
      },
      {
        id: "in-m2",
        wrong: {
          mr: "२ वर्षांचे चक्रवाढ व्याज SI च्या दुप्पट अधिक ० समजून सरळ 2×SI मानणे",
          semi: "Ignoring interest-on-interest 'b' in year 2 (treating CI = SI)",
          en: "Forgetting the extra b = P(R/100)² term in year 2 of CI",
        },
        right: {
          mr: "पहिल्या वर्षानंतर व्याजावरही R% व्याज लागते (2a + b); म्हणून 10% ने 2 वर्षांत 20% नाही तर 21% CI मिळते!",
          semi: "Year 2 earns R% on Year-1 interest (+b), making 10% over 2 yrs = 21% (not 20%)!",
          en: "Year-2 interest compounds on Year-1 interest, giving 21% at 10% rate.",
        },
      },
      {
        id: "in-m3",
        wrong: {
          mr: "सहामाही व्याजात दर R/2 करून मुदत T तशीच ठेवणे",
          semi: "Halving rate R/2 in half-yearly compounding but forgetting to double T to 2T",
          en: "Forgetting to double compounding periods T in half-yearly problems",
        },
        right: {
          mr: "दर निम्मा (R/2) करताच टप्पे दुप्पट (2T) करा — उदा. १ वर्षात २ सहामाही टप्पे असतात.",
          semi: "Half rate (R/2) MUST pair with double periods (2T), e.g., 1 year = 2 half-years.",
          en: "Always pair R/2 with 2T and R/4 with 4T.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "in-ex1",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "एक रक्कम सरळव्याजाने ५ वर्षांत दुप्पट होते, तर त्याच दराने ती ४ पट होण्यास किती वर्षे लागतील?",
          semi: "At Simple Interest, a sum doubles in 5 years. Years to become 4 times?",
          en: "A sum doubles at SI in 5 years. How many years to become 4 times?",
        },
        steps: [
          {
            text: {
              mr: "SI नियम: मुद्दल + व्याज 2 पट ⇒ व्याज = 1 पट ला 5 वर्षे.",
              semi: "SI rule: Doubling adds 1× principal as interest in 5 years.",
              en: "Doubling earns 1P interest in 5 yrs; 4× earns 3P interest.",
            },
          },
          {
            text: {
              mr: "T₂ = [(4 − 1) ÷ (2 − 1)] × 5 = 3 × 5 = 15 वर्षे.",
              semi: "T₂ = (3 / 1) × 5 = 15 years.",
              en: "T₂ = (4−1)/(2−1) × 5 = 15 years.",
            },
            latex: "T_2 = \\frac{4-1}{2-1}\\times 5 = 15\\text{ yrs}",
          },
        ],
        finalAnswer: { mr: "१५ वर्षे", semi: "15 Years", en: "15 Years" },
      },
      {
        id: "in-ex2",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "₹10,000 वर द.सा.द.शे. १०% दराने ३ वर्षांचे चक्रवाढ व्याज व सरळव्याज यांतील फरक काढा.",
          semi: "Find 3-year CI − SI difference on ₹10,000 at 10% p.a.",
          en: "Find the 3-year CI − SI difference on ₹10,000 at 10% p.a.",
        },
        steps: [
          {
            text: {
              mr: "पास्कल ३:३:१ ट्री: a = 10,000×10% = 1,000; b = 1,000×10% = 100; c = 100×10% = 10.",
              semi: "Tree 3:3:1 → a = 1,000, b = 100, c = 10.",
              en: "3:3:1 values: a = 1000, b = 100, c = 10.",
            },
          },
          {
            text: {
              mr: "फरक (CI − SI) = 3b + c = 3(100) + 10 = ₹310!",
              semi: "CI − SI = 3b + c = 300 + 10 = ₹310!",
              en: "CI − SI = 3b + c = 3(100) + 10 = ₹310!",
            },
            latex: "\\text{फरक} = 3(100) + 10 = ₹310",
          },
        ],
        finalAnswer: { mr: "₹३१०", semi: "₹310", en: "₹310" },
      },
      {
        id: "in-ex3",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "कोणत्या मुद्दलाचे १०% दराने २ वर्षांच्या चक्रवाढ व सरळव्याजातील फरक ₹५० येईल?",
          semi: "Find Principal if 2-year CI − SI difference at 10% p.a. is ₹50.",
          en: "What Principal yields a 2-year CI − SI difference of ₹50 at 10% p.a.?",
        },
        steps: [
          {
            text: {
              mr: "२ वर्षांचे फरक सूत्र: D₂ = P × (R/100)² ⇒ 50 = P × (10/100)².",
              semi: "Use 2-yr difference formula: 50 = P × (10/100)².",
              en: "Apply D₂ = P(R/100)²: 50 = P(10/100)².",
            },
          },
          {
            text: {
              mr: "50 = P × (1/100) ⇒ P = 50 × 100 = ₹5,000.",
              semi: "P = 50 × 100 = ₹5,000.",
              en: "P = 50 × 100 = ₹5,000.",
            },
            latex: "P = 50\\times\\left(\\frac{100}{10}\\right)^2 = ₹5{,}000",
          },
        ],
        finalAnswer: { mr: "₹५,०००", semi: "₹5,000", en: "₹5,000" },
      },
    ],
    chapterHubHref: "/books/ankganit/interest/",
  },
  {
    chapterId: "time-work",
    bookId: "ankganit",
    chapterNumber: 12,
    title: {
      mr: "काळ, काम, मजूर व नळ-टाकी — सूत्र व ट्रिक्स",
      semi: "Time, Work, MDH & Pipes — Formula Notes",
      en: "Time, Work, MDH & Pipes Notes",
    },
    weightageMarks: "3–5 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी व MPSC Combine मध्ये हमखास गुण देणारे प्रकरण",
      semi: "Guaranteed weightage in Police Bharti, Talathi TCS & MPSC",
      en: "Core high-yield arithmetic chapter across Maharashtra exams",
    },
    blueprintSummary: {
      mr: "१/x अपूर्णांकाऐवजी LCM टोटल वर्क, MDH साखळी सूत्र आणि भरणे (+)/गळती (−) ही तीन हत्यारे आत्मसात केल्यास प्रत्येक गणित १५ सेकंदांत सुटते.",
      semi: "Replace fractions with LCM Total Work, MDH Chain Rule, and Signed Pipes (+/−) to solve in 15s.",
      en: "Master LCM Total Work, MDH rule, and signed pipe rates (+/−) to solve every problem fast.",
    },
    formulasAndShortcuts: [
      {
        id: "tw-lcm",
        title: {
          mr: "LCM टोटल वर्क व कार्यक्षमता सूत्र",
          semi: "LCM Total Work & Efficiency Formula",
          en: "LCM Total Work & Daily Efficiency",
        },
        latex: "\\begin{gathered} W = \\text{LCM}(x,y),\\quad E = \\frac{W}{x} + \\frac{W}{y} \\\\ T_{\\text{एकत्र}} = \\frac{W}{E_A + E_B} \\end{gathered}",
        note: {
          mr: "जर (A+B) व A दिले असतील तर एकटा B = (A×AB) ÷ (A − AB) तास/दिवस!",
          semi: "Given (A+B) & A: B alone = (A × T_both) / (A − T_both).",
          en: "Efficiency is inversely proportional to time taken.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "tw-leave",
        title: {
          mr: "सोडून जाणे (आधी vs नंतर) & जोड्यांची (A+B, B+C, C+A) ट्रिक",
          semi: "Leaving Early vs Before End & Double-Pair Rule",
          en: "Leaving Mid-Way & Cyclic Pair Efficiency",
        },
        latex: "\\begin{gathered} \\text{Before End: } T = \\frac{W + E_{\\text{left}}\\cdot k}{E_A + E_B} \\\\ E_{A+B+C} = \\frac{E_{AB} + E_{BC} + E_{CA}}{2} \\end{gathered}",
        note: {
          mr: "काम संपण्याच्या k दिवस आधी सोडल्यास ते k दिवसांचे काम W मध्ये मिळवा; जोड्यांसाठी एकूण क्षमता २ ने भागा.",
          semi: "Leaving k days before completion → ADD (E_left × k) to W. For pairs, halve combined sum.",
          en: "Add work of someone leaving k days before end; halve cyclic pair sum for (A+B+C).",
        },
        tag: "Shortcut",
        probability: "High",
      },
      {
        id: "tw-mdh",
        title: {
          mr: "MDH साखळी सूत्र व 'पुरुष किंवा स्त्री (OR/AND)'",
          semi: "MDH Chain Rule & OR-AND Trick",
          en: "MDH Chain Rule & OR-AND Shortcut",
        },
        latex: "\\begin{gathered} \\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2} \\\\ D_{\\text{OR/AND}} = \\frac{D}{\\frac{M_2}{M_1} + \\frac{W_2}{W_1}} \\end{gathered}",
        note: {
          mr: "काम (W), लांबी, वस्तू किंवा मजुरी (₹) नेहमी छेदात ठेवा; OR/AND मध्ये 'पाहिजे ÷ दिलेले' जोडा.",
          semi: "Always place Work W / Wages in denominator; use Wanted/Given sum for OR-AND.",
          en: "Keep work done or wages in the denominator.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "tw-pipes",
        title: {
          mr: "नळ व पाण्याची टाकी (गळती सूत्र)",
          semi: "Pipes, Cisterns & Leak Discovery Formula",
          en: "Pipes & Tank Leak Shortcut",
        },
        latex: "\\begin{gathered} E_{\\text{net}} = E_{\\text{in}} - E_{\\text{out}} \\\\ T_{\\text{leak}} = \\frac{A\\times B}{B - A} \\end{gathered}",
        note: {
          mr: "एकट्या नळाला A तास व तळाच्या गळतीसह B तास लागल्यास, गळती पूर्ण टाकी AB/(B−A) तासांत रिकामी करते.",
          semi: "If pipe takes A hrs and with leak takes B hrs, leak empties full tank in AB/(B−A) hrs.",
          en: "Compute leak emptying time directly using AB/(B−A).",
        },
        tag: "Shortcut",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "tw-m1",
        wrong: {
          mr: "A १० दिवसांत व B १५ दिवसांत काम करतो, तर दोघे मिळून (१०+१५)÷२ = १२.५ दिवसांत करतील असे मानणे",
          semi: "Averaging days (10+15)/2 = 12.5 days for working together",
          en: "Averaging completion days instead of adding daily rates",
        },
        right: {
          mr: "दोन जण एकत्र काम केल्यास वेळ नेहमी एकट्यापेक्षा कमी लागतो ⇒ (१०×१५)÷२५ = ६ दिवस!",
          semi: "Combined time is ALWAYS less than the fastest worker ⇒ LCM 30 ÷ (3+2) = 6 days!",
          en: "Rates add, so combined time is 30 / (3+2) = 6 days.",
        },
      },
      {
        id: "tw-m2",
        wrong: {
          mr: "'संपण्याच्या ३ दिवस आधी सोडला' आणि 'सुरुवातीपासून ३ दिवसांनी सोडला' या दोन्हीत काम वजा करणे",
          semi: "Subtracting work in both 'after 3 days' and '3 days before end'",
          en: "Treating 'before completion' the same as 'after starting'",
        },
        right: {
          mr: "सुरुवातीपासून k दिवसांनी सोडल्यास वजा करा; पण संपण्याच्या k दिवस आधी सोडल्यास ते काम W मध्ये मिळवा!",
          semi: "After k days → subtract done work. Before k days → ADD their k-day work to Total W!",
          en: "Subtract done work for 'after k days'; add missed work for 'k days before end'.",
        },
      },
      {
        id: "tw-m3",
        wrong: {
          mr: "MDH गणितात काम (W) अंशात (Numerator) गुणणे किंवा अर्ध्या टाकीचा हिशेब विसरणे",
          semi: "Multiplying Work W in numerator or missing half-tank condition",
          en: "Placing Work in numerator of MDH or ignoring partial tank prompts",
        },
        right: {
          mr: "M₁, D₁, H₁ अंशात व W₁ (काम/मजुरी) नेहमी छेदात ठेवा; टाकी अर्धी/३-चतुर्थांश असल्यास वेळेला त्या अपूर्णांकाने गुणा.",
          semi: "Work W always goes in denominator; multiply full tank time by starting fill fraction.",
          en: "Always keep Work in denominator; scale time by initial fill fraction.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "tw-ex1",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "A+B एक काम १० दिवसांत, B+C १२ दिवसांत व C+A १५ दिवसांत करतात, तर तिघे मिळून ते काम किती दिवसांत करतील?",
          semi: "A+B finish in 10d, B+C in 12d, C+A in 15d. All three together in?",
          en: "A+B=10d, B+C=12d, C+A=15d. How many days for A+B+C together?",
        },
        steps: [
          {
            text: {
              mr: "LCM(10, 12, 15) = 60 युनिट ⇒ E(A+B)=6, E(B+C)=5, E(C+A)=4.",
              semi: "LCM = 60 ⇒ pair rates 6, 5, 4 (sum = 15 for 2(A+B+C)).",
              en: "LCM = 60; pair rates = 6, 5, 4 → 2(A+B+C) = 15/day.",
            },
          },
          {
            text: {
              mr: "तिघांची एकत्र क्षमता E(A+B+C) = 15 ÷ 2 = 7.5 युनिट/दिन ⇒ 60 ÷ 7.5 = 8 दिवस.",
              semi: "Rate(A+B+C) = 15/2 = 7.5 ⇒ Time = 60 / 7.5 = 8 days.",
              en: "Combined rate = 7.5/day → 60 / 7.5 = 8 days.",
            },
            latex: "T = \\frac{60}{15 / 2} = 8\\text{ days}",
          },
        ],
        finalAnswer: { mr: "८ दिवस", semi: "8 Days", en: "8 Days" },
      },
      {
        id: "tw-ex2",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "३ पुरुष किंवा ६ स्त्रिया एक काम १६ दिवसांत करतात, तर ४ पुरुष व ८ स्त्रिया मिळून तेच काम किती दिवसांत पूर्ण करतील?",
          semi: "3 Men OR 6 Women take 16 days. 4 Men AND 8 Women take?",
          en: "3 Men or 6 Women finish in 16 days. 4 Men and 8 Women finish in:",
        },
        steps: [
          {
            text: {
              mr: "पाहिजे ÷ दिलेले बेरीज = 4/3 + 8/6 = 4/3 + 4/3 = 8/3.",
              semi: "Wanted/Given sum = 4/3 + 8/6 = 8/3.",
              en: "Wanted/Given ratio sum = 4/3 + 8/6 = 8/3.",
            },
          },
          {
            text: {
              mr: "दिवस = 16 ÷ (8/3) = 16 × (3/8) = 6 दिवस.",
              semi: "Days = 16 / (8/3) = 6 days.",
              en: "Days = 16 × 3 / 8 = 6 days.",
            },
            latex: "D = \\frac{16}{\\frac{4}{3}+\\frac{8}{6}} = 6\\text{ days}",
          },
        ],
        finalAnswer: { mr: "६ दिवस", semi: "6 Days", en: "6 Days" },
      },
      {
        id: "tw-ex3",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "नळ A टाकी १२ तासांत व B १५ तासांत भरतो; पण गळती नळ C टाकी २० तासांत रिकामा करतो. तिन्ही एकत्र उघडल्यास टाकी किती तासांत भरेल?",
          semi: "Pipe A (+12h), B (+15h) fill; Leak C (−20h) drains. Opened together?",
          en: "Pipe A (+12h) & B (+15h) fill; C (−20h) drains. Time to fill together?",
        },
        steps: [
          {
            text: {
              mr: "टाकी क्षमता = LCM(12, 15, 20) = 60 युनिट; ताशी दर: A = +5, B = +4, C = −3.",
              semi: "Capacity = LCM(12,15,20) = 60; rates: +5, +4, −3.",
              en: "LCM = 60 units; hourly rates: +5, +4, −3.",
            },
          },
          {
            text: {
              mr: "निव्वळ भरणा = 5 + 4 − 3 = +6 युनिट/तास ⇒ वेळ = 60 ÷ 6 = 10 तास.",
              semi: "Net = +6/hr ⇒ Time = 60 / 6 = 10 hours.",
              en: "Net rate = +6/hr → 60 / 6 = 10 hours.",
            },
            latex: "T = \\frac{60}{5 + 4 - 3} = 10\\text{ hrs}",
          },
        ],
        finalAnswer: { mr: "१० तास", semi: "10 Hours", en: "10 Hours" },
      },
    ],
    chapterHubHref: "/books/ankganit/time-work/",
  },
  {
    chapterId: "speed-trains",
    bookId: "ankganit",
    chapterNumber: 13,
    title: {
      mr: "वेग, वेळ, अंतर — रेल्वे व बोट-प्रवाह",
      semi: "Speed, Distance, Trains & Boats — Formula Notes",
      en: "Speed, Time, Distance, Trains & Boats",
    },
    weightageMarks: "3–5 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये सर्वाधिक गुण देणारा घटक",
      semi: "Must-score chapter across Police Bharti, Talathi & MPSC Prelims",
      en: "High-weightage arithmetic topic across all Maharashtra exams",
    },
    blueprintSummary: {
      mr: "५/१८ रूपांतरण, रेल्वे + पूल लांबीची बेरीज आणि विरुद्ध (v₁+v₂) vs समान (v₁−v₂) सापेक्ष वेग या ३ सूत्रांवर ९०% प्रश्न सुटतात.",
      semi: "90% of questions solve via 5/18 unit conversion, L₁ + L₂ train crossing, and relative speed rules.",
      en: "Master 5/18 conversion, L₁+L₂ distance addition, and relative speed to solve 90% of sums in 15s.",
    },
    formulasAndShortcuts: [
      {
        id: "st-conv",
        title: {
          mr: "एकक रूपांतरण व सरासरी वेग (समान अंतर)",
          semi: "km/h ↔ m/s Rule & Harmonic Avg Speed",
          en: "Unit Conversion & Equal-Distance Avg Speed",
        },
        latex: "\\begin{gathered} \\text{km/h}\\times\\frac{5}{18} = \\text{m/s},\\quad \\text{m/s}\\times\\frac{18}{5} = \\text{km/h} \\\\ V_{\\text{avg}} = \\frac{2xy}{x+y} \\;\\; (\\text{NOT } \\frac{x+y}{2}) \\end{gathered}",
        note: {
          mr: "१८ = ५, ३६ = १०, ५४ = १५, ७२ = २०, ९० = २५, १०८ = ३० m/s तोंडपाठ ठेवा.",
          semi: "Quick table: 18→5, 36→10, 54→15, 72→20, 90→25, 108→30 m/s.",
          en: "Multiples of 18 km/h equal exact multiples of 5 m/s.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "st-crossing",
        title: {
          mr: "रेल्वे पूल / सापेक्ष वेग ओलांडणे",
          semi: "Train Crossing Bridge & Relative Speed",
          en: "Train Crossing Platform & Two Trains",
        },
        latex: "\\begin{gathered} t = \\frac{L_1 + L_2}{v_{\\text{rel}}} \\\\ \\text{Opposite: } v_1+v_2,\\quad \\text{Same: } |v_1-v_2| \\end{gathered}",
        note: {
          mr: "खांब/झाड/स्थिर माणूस असल्यास L₂ = ० घ्या; समान दिशेतही लांबी नेहमी बेरीज (L₁+L₂) करा!",
          semi: "Pole/Tree: L₂ = 0. Train lengths ALWAYS add (L₁ + L₂) even in same direction!",
          en: "Set L₂ = 0 for poles; lengths always add in both opposite and same direction.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "st-boats",
        title: {
          mr: "बोट व प्रवाह (Downstream / Upstream)",
          semi: "Boats & Streams Short Formulas",
          en: "Boats & River Streams",
        },
        latex: "\\begin{gathered} D = x+y,\\quad U = x-y \\\\ x = \\frac{D+U}{2},\\quad y = \\frac{D-U}{2} \\end{gathered}",
        note: {
          mr: "x = संथ पाण्यात बोटीचा वेग, y = प्रवाहाचा वेग.",
          semi: "x = still water boat speed, y = river stream speed.",
          en: "Here x is still boat speed and y is stream speed.",
        },
        tag: "Formula",
        probability: "High",
      },
      {
        id: "st-late",
        title: {
          mr: "उशिरा / लवकर पोहोचण्याचे अंतर सूत्र",
          semi: "Early / Late Arrival Distance Trick",
          en: "Early / Late Travel Distance Shortcut",
        },
        latex: "\\text{Dist} = \\frac{v_1 \\cdot v_2}{|v_1 - v_2|} \\times \\Delta t\\text{ (hrs)}",
        note: {
          mr: "एकदा लवकर व एकदा उशिरा असल्यास दोन्ही मिनिटांची बेरीज (Δt) घ्या; दोन्हीकडे उशिरा असल्यास वजाबाकी घ्या.",
          semi: "Add minutes for Early+Late; subtract for Late+Late or Early+Early; divide Δt by 60 for hours.",
          en: "Add arrival shifts for Early+Late, subtract for same-side delays, and divide minutes by 60.",
        },
        tag: "Shortcut",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "st-m1",
        wrong: {
          mr: "३० आणि ६० km/h वेगाने जाऊन परत आल्यास सरासरी वेग (३०+६०)÷२ = ४५ km/h काढणे",
          semi: "Taking (30+60)/2 = 45 km/h for round-trip average speed",
          en: "Computing (x+y)/2 = 45 km/h instead of 2xy/(x+y)",
        },
        right: {
          mr: "समान अंतरासाठी नेहमी 2xy/(x+y) वापरा: (2×30×60)÷90 = 40 km/h!",
          semi: "Always use 2xy/(x+y) for equal distance = 40 km/h!",
          en: "Use 2×30×60 / (30+60) = 40 km/h.",
        },
      },
      {
        id: "st-m2",
        wrong: {
          mr: "१८० मी रेल्वेने २२० मी पूल ओलांडताना अंतर फक्त २२० मी घेणे",
          semi: "Using only bridge length (220m) instead of 180 + 220 = 400m",
          en: "Forgetting to add train length L₁ when crossing a bridge L₂",
        },
        right: {
          mr: "रेल्वेचा शेवटचा डबा पुलाबाहेर पडेपर्यंत अंतर = रेल्वे + पूल = १८० + २२० = ४०० मी घ्या.",
          semi: "Crossing completes only when tail exits bridge → Distance = 180 + 220 = 400m.",
          en: "Total distance = Train length + Bridge length = 400m.",
        },
      },
      {
        id: "st-m3",
        wrong: {
          mr: "समान दिशेत धावणाऱ्या दोन रेल्वेंसाठी लांबीची वजाबाकी (L₁ − L₂) करणे",
          semi: "Subtracting train lengths (L₁ − L₂) in same-direction overtaking",
          en: "Subtracting lengths in same-direction train questions",
        },
        right: {
          mr: "फक्त वेगांची वजाबाकी (v₁ − v₂) होते; दोन रेल्वेची लांबी L₁ + L₂ नेहमीच जोडली जाते!",
          semi: "Only speeds subtract (v₁ − v₂); lengths L₁ + L₂ ALWAYS add!",
          en: "Lengths L₁ + L₂ always add regardless of direction.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "st-ex1",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "१८० मीटर लांबीची रेल्वे ७२ km/h वेगाने २२० मीटर लांबीचा पूल किती सेकंदांत ओलांडेल?",
          semi: "180m train at 72 km/h crosses a 220m bridge in how many seconds?",
          en: "How many seconds will a 180m train at 72 km/h take to cross a 220m bridge?",
        },
        steps: [
          {
            text: {
              mr: "वेग रूपांतरण: 72 × 5/18 = 20 m/s.",
              semi: "Speed conversion: 72 × 5/18 = 20 m/s.",
              en: "Convert speed: 72 × 5/18 = 20 m/s.",
            },
          },
          {
            text: {
              mr: "एकूण अंतर = 180 + 220 = 400 मी ⇒ वेळ = 400 ÷ 20 = 20 सेकंद.",
              semi: "Distance = 180 + 220 = 400 m ⇒ Time = 400 / 20 = 20 sec.",
              en: "Total distance = 400 m ⇒ Time = 400 / 20 = 20 sec.",
            },
            latex: "t = \\frac{180+220}{20} = 20\\text{ s}",
          },
        ],
        finalAnswer: { mr: "२० सेकंद", semi: "20 Seconds", en: "20 Seconds" },
      },
      {
        id: "st-ex2",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "एक विद्यार्थी २० km/h वेगाने शाळेत गेल्यास १० मिनिटे उशिरा पोहोचतो; २४ km/h वेगाने गेल्यास ५ मिनिटे लवकर पोहोचतो. तर घरापासून शाळेचे अंतर किती?",
          semi: "At 20 km/h a student is 10 min late; at 24 km/h he is 5 min early. Distance?",
          en: "At 20 km/h a student arrives 10 min late; at 24 km/h, 5 min early. Find distance.",
        },
        steps: [
          {
            text: {
              mr: "एकदा उशिरा (10) व एकदा लवकर (5) ⇒ Δt = 10 + 5 = 15 मिनिटे = 15/60 = 1/4 तास.",
              semi: "Late + Early → Δt = 10 + 5 = 15 min = 1/4 hr.",
              en: "Opposite signs add: Δt = 10 + 5 = 15 min = 1/4 hr.",
            },
          },
          {
            text: {
              mr: "अंतर = [20 × 24 ÷ (24 − 20)] × 1/4 = (480 ÷ 4) × 1/4 = 120 × 1/4 = 30 किमी.",
              semi: "Dist = [20×24 / (24−20)] × 1/4 = 120 × 1/4 = 30 km.",
              en: "Dist = (20×24 / 4) × 1/4 = 30 km.",
            },
            latex: "D = \\frac{20\\times 24}{4}\\times\\frac{15}{60} = 30\\text{ km}",
          },
        ],
        finalAnswer: { mr: "३० किमी", semi: "30 km", en: "30 km" },
      },
      {
        id: "st-ex3",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "एक बोट प्रवाहाच्या दिशेने ३६ किमी अंतर ३ तासांत व प्रवाहाविरुद्ध तेवढेच अंतर ४.५ तासांत पार करते, तर संथ पाण्यात बोटीचा वेग किती?",
          semi: "Boat goes 36 km downstream in 3 hrs and 36 km upstream in 4.5 hrs. Boat speed?",
          en: "A boat covers 36 km downstream in 3 h and upstream in 4.5 h. Find still-water speed.",
        },
        steps: [
          {
            text: {
              mr: "प्रवाहासोबत D = 36 ÷ 3 = 12 km/h; प्रवाहाविरुद्ध U = 36 ÷ 4.5 = 8 km/h.",
              semi: "Downstream D = 36/3 = 12 km/h; Upstream U = 36/4.5 = 8 km/h.",
              en: "Downstream D = 12 km/h; Upstream U = 8 km/h.",
            },
          },
          {
            text: {
              mr: "संथ पाण्यात बोट x = (D + U) ÷ 2 = (12 + 8) ÷ 2 = 10 km/h.",
              semi: "Still boat x = (12 + 8)/2 = 10 km/h (and stream y = 2 km/h).",
              en: "Boat speed x = (12 + 8) / 2 = 10 km/h.",
            },
          },
        ],
        finalAnswer: { mr: "१० km/h", semi: "10 km/h", en: "10 km/h" },
      },
    ],
    chapterHubHref: "/books/ankganit/speed-trains/",
  },
  {
    chapterId: "mensuration-area",
    bookId: "ankganit",
    chapterNumber: 14,
    title: {
      mr: "क्षेत्रफळ व घनफळ — 2D रस्ता, r=7 वर्तुळ, ४ भिंती व 3D घनाकृती नोट्स",
      semi: "Mensuration — 2D Paths, r=7 Circle, 4 Walls & 3D Volume Notes",
      en: "Mensuration Quick-Revision Exam Notes",
    },
    weightageMarks: "3–5 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC मध्ये क्षेत्रफळ, रस्ता, वर्तुळ व दंडगोल-शंकूवर ३–५ गुण हमखास",
      semi: "High-weightage 3–5 marks across Police Bharti, TCS & MPSC on 2D Paths, Circles & 3D Solids",
      en: "Consistent 3–5 marks in Maharashtra competitive exams",
    },
    blueprintSummary: {
      mr: "बागेचा रस्ता 2w(L+B±2w) ने काढा; वर्तुळासाठी r=7 ⇒ (44, 154) कोष्टक वापरा; अर्धवर्तुळ परिमिती (36/7)r घ्या; खोलीच्या ४ भिंती 2h(l+b) व समान r,h साठी दंडगोल : शंकू = 3 : 1 लक्षात ठेवा.",
      semi: "Use 2w(L+B±2w) for plot paths; scale circles from (r=7 ⇒ C=44, A=154); semicircle perimeter = (36/7)r; 4 walls = 2h(l+b); Cylinder:Cone = 3:1.",
      en: "Scale circles from r=7, use 36r/7 for semicircle perimeter, and memorize Cylinder:Cone = 3:1.",
    },
    formulasAndShortcuts: [
      {
        id: "ma-2d",
        title: {
          mr: "2D रस्ता, समभुज त्रिकोण व समभुज चौकोन",
          semi: "Border Path, Equilateral Triangle & Rhombus",
          en: "2D Plot Paths & Triangles",
        },
        latex:
          "\\begin{gathered} \\text{रस्ता: } 2w(L+B\\pm 2w) \\quad|\\quad \\text{चौरस }A=\\frac{d^2}{2} \\\\[4pt] \\text{समभुज }\\triangle = \\frac{\\sqrt{3}}{4}a^2,\\quad \\text{समभुज }\\square = \\frac{1}{2}d_1d_2 \\end{gathered}",
        note: {
          mr: "बाहेरच्या रस्त्यासाठी +2w व आतल्या रस्त्यासाठी −2w घ्या; समभुज चौकोनाचे कर्ण ९०° वर दुभागतात.",
          semi: "Use +2w for outer path, −2w for inner path; rhombus half-diagonals form a right triangle.",
          en: "Match ±2w to outside vs inside path.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "ma-circ",
        title: {
          mr: "वर्तुळ (r=7 कोष्टक) व अर्धवर्तुळ परिमिती",
          semi: "Circle Scaling (k vs k²) & Semicircle Perimeter",
          en: "Circle & Semicircle Shortcuts",
        },
        latex:
          "\\begin{gathered} r=7k \\implies C=44k,\\; A=154k^2 \\\\[4pt] \\text{अर्धवर्तुळ परिमिती}=\\frac{36}{7}r \\quad|\\quad \\text{रस्ता}=\\pi(R+r)(R-r) \\end{gathered}",
        note: {
          mr: "त्रिज्या k पट झाल्यास परीघ k पट पण क्षेत्रफळ k² पट होते; अर्धवर्तुळाच्या परिमितीत व्यास (+2r) जोडा!",
          semi: "Circumference scales by k while area scales by k²; semicircle perimeter includes +2r diameter!",
          en: "Remember +2r flat diameter in semicircle perimeter.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "ma-3d",
        title: {
          mr: "घन, इष्टिकाचिती (४ भिंती), दंडगोल व शंकू",
          semi: "Cube, 4 Room Walls, Cylinder & Cone",
          en: "3D Prisms, Cylinder & Cone",
        },
        latex:
          "\\begin{gathered} \\text{घन कर्ण}=a\\sqrt{3},\\; \\text{४ भिंती}=2h(l+b) \\\\[4pt] \\text{दंडगोल }\\pi r^2h = 3\\times\\text{शंकू }\\left(\\tfrac{1}{3}\\pi r^2h\\right) \\end{gathered}",
        note: {
          mr: "रोड रोलरचे एक फेरीचे क्षेत्रफळ = वक्रपृष्ठ 2πrh; शंकूची तिरकस उंची l = √(r²+h²).",
          semi: "Road-roller 1 roll = 2πrh; cone slant height l = √(r²+h²).",
          en: "Cylinder holds 3 equal-base/height cones.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "ma-hemi",
        title: {
          mr: "गोल, भरीव अर्धगोल (3πr²) व % बदल नियम",
          semi: "Sphere, Solid Hemisphere (3πr²) & % Change",
          en: "Sphere, Hemisphere & % Scaling",
        },
        latex:
          "\\begin{gathered} \\text{गोल }V=\\frac{4}{3}\\pi r^3,\\; \\text{भरीव अर्धगोल TSA}=3\\pi r^2 \\\\[4pt] r\\;+10\\% \\implies \\Delta A=+21\\%,\\; \\Delta V=+33.1\\% \\end{gathered}",
        note: {
          mr: "धातू वितळवताना π कट करून V₁ ÷ V₂ करा; घनफळातील % बदल नेहमी (1+x/100)³ ने काढा.",
          semi: "Cancel π when dividing melted volumes; volume % change compounds three times.",
          en: "Solid hemisphere TSA = 3πr²; volume compounds 3x.",
        },
        tag: "Concept",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "ma-m1",
        wrong: {
          mr: "अर्धवर्तुळाची परिमिती फक्त πr (= 22) मानणे किंवा भरीव अर्धगोलाचे एकूण पृष्ठफळ 2πr² (= 308) घेणे",
          semi: "Using πr (= 22) for semicircle perimeter or 2πr² (= 308) for Solid Hemisphere TSA",
          en: "Omitting the flat diameter in semicircle perimeter or flat circle in solid hemisphere TSA",
        },
        right: {
          mr: "अर्धवर्तुळ परिमिती = πr + 2r = (36/7)r = 36; आणि भरीव अर्धगोल TSA = 2πr² + πr² = 3πr² = 462!",
          semi: "Always add flat boundary: Semicircle = (36/7)r = 36; Solid Hemisphere TSA = 3πr² = 462!",
          en: "Use (36/7)r for semicircle perimeter and 3πr² for solid hemisphere TSA.",
        },
      },
      {
        id: "ma-m2",
        wrong: {
          mr: "गोलाची त्रिज्या 10% वाढवल्यास घनफळ 3 × 10% = 30% वाढते असे मानणे",
          semi: "Multiplying 10% by 3 to get 30% volume increase",
          en: "Multiplying linear % change by 3 instead of compounding",
        },
        right: {
          mr: "घनफळ घनानुसार बदलते: (1.1)³ − 1 = 1.331 − 1 = 33.1% वाढ!",
          semi: "Cube the scale factor: (1.1)³ − 1 = 33.1%!",
          en: "(1.1)³ − 1 = 33.1%.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "ma-ex1",
        marksLabel: { mr: "MPSC / TCS टाइप", semi: "MPSC / TCS Type", en: "MPSC / TCS Type" },
        question: {
          mr: "20m × 12m बागेच्या बाहेरून 2m रुंदीचा रस्ता बनवला तर रस्त्याचे क्षेत्रफळ किती?",
          semi: "Find the area of a 2m outer path around a 20m × 12m garden.",
          en: "Find the area of a 2m outer path around a 20m × 12m plot.",
        },
        steps: [
          {
            text: {
              mr: "पायरी १: बाहेरील रस्त्याचे थेट सूत्र 2w(L + B + 2w) वापरा (w = 2, L = 20, B = 12).",
              semi: "Step 1: Apply outer border formula 2w(L + B + 2w) with w=2, L=20, B=12.",
              en: "Step 1: Substitute w=2, L=20, B=12 into 2w(L + B + 2w).",
            },
          },
          {
            text: {
              mr: "पायरी २: 2 × 2 × (20 + 12 + 4) = 4 × 36 = 144 m² (१० सेकंदात अचूक उत्तर!).",
              semi: "Step 2: 4 × (20 + 12 + 4) = 4 × 36 = 144 m².",
              en: "Step 2: 4 × 36 = 144 m².",
            },
            latex: "2(2)(20 + 12 + 2\\cdot 2) = 4 \\times 36 = 144\\text{ m}^2",
          },
        ],
        finalAnswer: { mr: "१४४ चौ.मी.", semi: "144 m²", en: "144 m²" },
      },
    ],
    chapterHubHref: "/books/ankganit/mensuration-area/",
  },
];
