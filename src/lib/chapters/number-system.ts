import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const NUMBER_SYSTEM_MODULES: ChapterTopicModule[] = [
  {
    id: "number-system-m1",
    shortCode: "M1",
    badge: "मूळ, जोडमूळ व सहमूळ",
    title: {
      mr: "शून्य पाया: नैसर्गिक, पूर्ण, मूळ (Prime = 25), जोडमूळ व सहमूळ संख्या",
      semi: "Zero Foundation: Prime (25), Even-Prime (2), Twin-Prime & Co-Prime Rules",
      en: "Classification of Numbers & Summation Shortcuts",
    },
    summary: {
      mr: "पोलीस भरती व सरळसेवेत संख्यांच्या प्रकारावर थेट १–२ सोपे गुण येतात: '२' ही एकमेव सम मूळ संख्या, '१' ही न मूळ ना संयुक्त, आणि १ ते १०० मध्ये नेमक्या २५ मूळ संख्या असतात!",
      semi: "Police & TCS exams always ask core facts: 2 is the only even prime, 1 is neither prime nor composite, 1–100 holds 25 primes (15 up to 50 + 10 from 51–100).",
      en: "Memorize prime counts (1–100 = 25), twin primes (8 pairs), and co-prime definition (HCF = 1).",
    },
    basicTitle: {
      mr: "पद्धत १: मूळ, जोडमूळ व सहमूळ संख्येची पक्की ओळख",
      semi: "Method 1: Prime vs Twin-Prime vs Co-Prime Definitions",
      en: "Method 1: Key Number Types",
    },
    basicBody: {
      mr: "१) मूळ (Prime): फक्त १ व स्वतःने भाग जाणारे (2,3,5,7...; 1–100 मध्ये 25). २) जोडमूळ (Twin-Prime): ज्यांच्यात २ चा फरक (एकूण ८ जोड्या: (3,5),(5,7),(11,13),(17,19),(29,31),(41,43),(59,61),(71,73)). ३) सहमूळ (Co-Prime): ज्यांचा म.सा.वी. = १ (उदा. 8 व 15 — स्वतः मूळ असण्याची गरज नाही!).",
      semi: "1) Prime: exactly 2 factors (25 in 1–100). 2) Twin-Prime: prime pairs with diff 2 (8 pairs up to 100). 3) Co-Prime: HCF = 1 (e.g., 8 & 15 don't need to be prime!).",
      en: "Distinguish prime (2 factors), twin primes (gap 2), and co-primes (HCF = 1).",
    },
    shortcutTitle: {
      mr: "पद्धत २: नैसर्गिक, सम व विषम बेरीज १५-सेकंद सूत्रे",
      semi: "Method 2: Instant Sums — Natural, First n Odd (n²) & First n Even",
      en: "Method 2: Rapid Summation Formulas",
    },
    shortcutBody: {
      mr: "१) पहिल्या n नैसर्गिक बेरीज = n(n+1)/2. २) पहिल्या n विषम संख्यांची बेरीज = n² (उदा. पहिल्या १५ विषम = 15² = 225!). ३) पहिल्या n सम संख्यांची बेरीज = n(n+1).",
      semi: "1) Sum 1..n = n(n+1)/2. 2) Sum of FIRST n odd numbers = n² (First 15 odd = 225!). 3) Sum of FIRST n even = n(n+1).",
      en: "Use n², n(n+1), and n(n+1)/2 instead of adding terms one by one.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\Sigma_{\\text{Odd}(n)} = n^2 \\;|\\; \\Sigma_{\\text{Even}(n)} = n(n+1) \\\\[4pt] \\Sigma_n = \\frac{n(n+1)}{2} \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): पहिल्या १५ विषम संख्यांची बेरीज आणि १ ते १०० मधील मूळ संख्या किती?",
      semi: "Ex (Police Bharti): Find the sum of the first 15 odd numbers, plus the count of primes from 1 to 100.",
      en: "Ex: Sum of first 15 odd numbers and number of primes in 1–100?",
    },
    exampleAnswer: {
      mr: "२२५ आणि २५ — पहिल्या १५ विषम = 15² = 225; १ ते १०० मधील मूळ संख्या = 25!",
      semi: "225 & 25 — First 15 odd sum = 15² = 225; primes from 1 to 100 = 25!",
      en: "225 (15²) and 25 primes.",
    },
    examTrap: {
      mr: "'सहमूळ संख्या नेहमी मूळच असाव्या लागतात' हा गैरसमज टाळा! (8, 15) आणि कोणतीही सलग जोडी (उदा. 14, 15) नेहमी सहमूळ असते.",
      semi: "Co-primes do NOT need to be prime! Consecutive numbers like (14, 15) or (8, 15) are always co-prime (HCF = 1).",
      en: "Any two consecutive integers are always co-prime.",
    },
  },
  {
    id: "number-system-m2",
    shortCode: "M2",
    badge: "स्थानिक–दर्शनी व भाज्य",
    title: {
      mr: "स्थानिक किंमत (Place), दर्शनी किंमत (Face), भाज्य नियम व संख्येतील अंक",
      semi: "Place vs Face Value, Euclid Division (Dividend = D×Q + R) & Digit Swaps",
      en: "Place/Face Value & Division Algorithm",
    },
    summary: {
      mr: "स्थानिक व दर्शनी किमतीतील फरक किंवा 'भाज्य = भाजक × भागाकार + बाकी' यांवर सरळसेवेत प्रत्येक पेपरमध्ये सोपा पण वेगवान प्रश्न असतो.",
      semi: "Place vs Face value difference and Dividend = Divisor × Quotient + Remainder appear in almost every Police/Talathi shift.",
      en: "Master Place vs Face differences and Dividend = Divisor × Quotient + Remainder.",
    },
    basicTitle: {
      mr: "पद्धत १: स्थानिक (Place) vs दर्शनी (Face) किंमत फरक",
      semi: "Method 1: Place Value (with Zeros) vs Face Value (Itself)",
      en: "Method 1: Place Value vs Face Value",
    },
    basicBody: {
      mr: "दर्शनी किंमत कधीच बदलत नाही (45,832 मध्ये 5 ची दर्शनी = 5). पण स्थानिक किंमत म्हणजे संख्येच्या स्थानानुसार शून्य लावणे (5 ची स्थानिक = 5,000). फरक = 5,000 − 5 = 4,995!",
      semi: "Face value of 5 in 45,832 is 5; Place value is 5,000 ⇒ Difference = 5,000 − 5 = 4,995!",
      en: "Place value scales by 10^position; face value is the digit itself.",
    },
    shortcutTitle: {
      mr: "पद्धत २: भाज्य सूत्र व दुहेरी बाकी (Double Remainder) ट्रिक",
      semi: "Method 2: Division Rule & Successive Divisor Shortcut",
      en: "Method 2: Division Formula & Remainder Transfer",
    },
    shortcutBody: {
      mr: "जर एका संख्येला ५६ ने भागल्यास बाकी २९ उरते, तर त्याच संख्येला ८ ने भागल्यास किती बाकी उरेल? (अट: 56 ला 8 ने भाग जातो!) फक्त जुन्या बाकी २९ ला ८ ने भागा: 29 ÷ 8 ⇒ बाकी = 5!",
      semi: "If N divided by 56 leaves remainder 29, divide N by 8? Since 8 divides 56, just divide old remainder 29 by 8 ⇒ Remainder = 5!",
      en: "When the new divisor divides the old divisor, divide the old remainder directly by the new divisor.",
    },
    shortcutFormulaLatex:
      "\\text{Dividend} = (\\text{Divisor} \\times \\text{Quotient}) + \\text{Remainder}",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): 45,832 मधील 5 च्या स्थानिक व दर्शनी किमतीतील फरक किती? तसेच संख्येला 56 ने भागता बाकी 29 उरली, तर 8 ने भागता बाकी किती?",
      semi: "Ex (TCS): Find Place − Face difference of 5 in 45,832; also remainder when dividing by 8 if ÷ 56 left 29.",
      en: "Ex: Place − Face value of 5 in 45,832; remainder by 8 if ÷ 56 gives 29.",
    },
    exampleAnswer: {
      mr: "4,995 आणि बाकी 5 — (5000 − 5 = 4995; तसेच 29 ÷ 8 मध्ये 8×3 = 24 ⇒ बाकी = 5!).",
      semi: "4,995 and Remainder 5 — (5000 − 5 = 4995; and 29 mod 8 = 5!).",
      en: "4,995 and remainder 5.",
    },
    examTrap: {
      mr: "दशांश संख्येत (उदा. 12.345 मधील 4 ची) स्थानिक किंमत काढताना 4/100 (= 0.04) असते, 40 किंवा 400 नाही!",
      semi: "In decimals like 12.345, place value of 4 is 4/100 = 0.04 (not 40)!",
      en: "Watch decimal positions carefully when computing place values.",
    },
  },
  {
    id: "number-system-m3",
    shortCode: "M3",
    badge: "एकक अंक ÷ 4 व बाकी",
    title: {
      mr: "एकक स्थानचा अंक (Unit Digit Cyclicity ÷ 4) व बाकी प्रमेय (Remainder)",
      semi: "Unit Digit Power Cyclicity (÷ 4 Rule) & Negative Remainder Theorem",
      en: "Unit Digit Cycles & Remainder Shortcuts",
    },
    summary: {
      mr: "केवढ्याही मोठ्या घाताचा (उदा. 437²⁵ किंवा 248¹⁶) एकक अंक काढण्यासाठी संपूर्ण गुणाकार न करता फक्त शेवटच्या अंकाची सायकल (०,१,५,६ समान | ४,९ सम-विषम | २,३,७,८ ÷ ४) पहा!",
      semi: "Find unit digit of huge powers like 437^25 in 3 seconds: 0,1,5,6 stay unchanged; 4,9 follow odd/even; 2,3,7,8 divide power by 4 (rem 0 ⇒ power 4)!",
      en: "Split digits into three cycle families (period 1, 2, 4) and apply negative remainders.",
    },
    basicTitle: {
      mr: "पद्धत १: ३ गटांची सोपी चावी (0,1,5,6 | 4,9 | 2,3,7,8)",
      semi: "Method 1: Three Unit-Digit Families (Period 1, 2, and 4)",
      en: "Method 1: Unit Digit Period Rules",
    },
    basicBody: {
      mr: "१) 0, 1, 5, 6 → कोणताही घात असला तरी एकक अंक तोच राहतो! २) 4^विषम=4, 4^सम=6; 9^विषम=9, 9^सम=1. ३) 2, 3, 7, 8 → घाताच्या शेवटच्या २ अंकांना 4 ने भागा; उरलेली बाकी नवीन घात ठेवा (बाकी 0 उरली तर घात 4 घ्या!).",
      semi: "1) 0,1,5,6: unchanged. 2) 4,9: check Odd/Even power. 3) 2,3,7,8: divide power's last 2 digits by 4; if remainder is 0, ALWAYS raise to power 4 (not 0!).",
      en: "If remainder mod 4 equals 0 for base 2, 3, 7, or 8, use exponent 4.",
    },
    shortcutTitle: {
      mr: "पद्धत २: (-1) बाकी प्रमेय (MPSC Remainder Trick: xⁿ mod (x+1))",
      semi: "Method 2: Negative (−1) Remainder Trick for High Powers",
      en: "Method 2: Negative Remainder Shortcut",
    },
    shortcutBody: {
      mr: "(67⁶⁷ + 67) ला 68 ने भागल्यास 67 म्हणजे 68 पेक्षा १ ने कमी (−1)! म्हणून (-1)⁶⁷ + (-1) = -1 - 1 = -2 ⇒ खरी बाकी = 68 − 2 = 66!",
      semi: "For (67^67 + 67) ÷ 68, write 67 ≡ −1 (mod 68): (−1)^67 + 67 = −1 + 67 = 66 directly!",
      en: "Replace (D − 1) with (−1) inside modular power expressions to simplify instantly.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\text{Base } 2,3,7,8 \\Rightarrow n \\bmod 4 \\;(\\text{rem } 0 \\to 4) \\\\[4pt] (D-1)^{\\text{odd}} \\equiv -1 \\pmod D \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): (248)¹⁶ चा एकक अंक कोणता? आणि (67⁶⁷ + 67) ÷ 68 ची बाकी किती?",
      semi: "Ex (MPSC): Find unit digit of (248)^16, and remainder when (67^67 + 67) is divided by 68.",
      en: "Ex: Unit digit of 248^16, and remainder of (67^67 + 67) ÷ 68?",
    },
    exampleAnswer: {
      mr: "एकक अंक 6 आणि बाकी 66 — (16÷4 बाकी 0 ⇒ 8⁴=4096 ⇒ 6; तसेच (-1)⁶⁷ + 67 = -1 + 67 = 66!).",
      semi: "Unit digit = 6, Remainder = 66 — (16 mod 4 = 0 ⇒ 8⁴ ends in 6; (−1)^67 + 67 = 66!).",
      en: "Unit digit 6; remainder 66.",
    },
    examTrap: {
      mr: "भागाकारात बाकी 0 आल्यास (उदा. 248¹⁶ मध्ये 16÷4 = 0), चुकूनही 8⁰ = 1 करू नका — नेहमी घात 4 घेऊन 8⁴ = 6 काढा!",
      semi: "When power mod 4 is 0, NEVER compute x⁰ = 1! Always use x⁴ (e.g., 8⁴ = 6, 2⁴ = 6, 7⁴ = 1)!",
      en: "Remainder 0 on division by 4 always maps to power 4, never power 0.",
    },
  },
  {
    id: "number-system-m4",
    shortCode: "M4",
    badge: "n! शून्य व विभाजक संख्या",
    title: {
      mr: "शेवटी येणारे शून्य (Trailing Zeros in n!) व एकूण विभाजक (Total Factors)",
      semi: "Trailing Zeros in Factorials (n!) & Total Number of Factors",
      en: "Factorial Trailing Zeros & Divisor Counting",
    },
    summary: {
      mr: "1 × 2 × ... × 100 (म्हणजे 100!) च्या गुणाकाराच्या शेवटी किती शून्य येतील किंवा 72 चे एकूण किती विभाजक (Factors) आहेत — हे दोन्ही प्रश्न ५-सेकंद सूत्रांनी सुटतात!",
      semi: "Count trailing zeros in n! by summing ⌊n/5⌋ + ⌊n/25⌋ + ..., and count total factors of pᵃ·qᵇ via (a+1)(b+1)!",
      en: "Use repeated division by 5 for trailing zeros in n! and exponent-plus-1 product for factor counts.",
    },
    basicTitle: {
      mr: "पद्धत १: n! मधील शून्यांची संख्या (फक्त ५ मोजा!)",
      semi: "Method 1: Trailing Zeros in n! via Repeated Division by 5",
      en: "Method 1: Counting Factors of 5 in n!",
    },
    basicBody: {
      mr: "शून्य बनतो 2 × 5 मुळे; n! मध्ये 2 भरपूर असतात पण 5 कमी, म्हणून फक्त 5 किती वेळा येतो ते मोजा: n ला 5 ने भागा, मग भागाकाराला पुन्हा 5 ने भागा (भागाकार 5 पेक्षा लहान होईपर्यंत) आणि सर्व भागाकार जोडा!",
      semi: "Divide n by 5, take integer quotient, divide again by 5 until quotient < 5, and add all quotients: 100/5=20 + 20/5=4 ⇒ 24 zeros!",
      en: "Sum integer quotients of n ÷ 5, then ÷ 25, ÷ 125 until 0.",
    },
    shortcutTitle: {
      mr: "पद्धत २: एकूण विभाजक संख्या (Total Factors = (a+1)(b+1))",
      semi: "Method 2: Prime Factorization → Total Divisors (a+1)(b+1)",
      en: "Method 2: Total Divisor Formula",
    },
    shortcutBody: {
      mr: "संख्‍येचे मूळ अवयव पाडून घातांकांत लिहा (उदा. 72 = 8 × 9 = 2³ × 3²). आता प्रत्येक घातात १ मिळवून गुणाकार करा: (3 + 1) × (2 + 1) = 4 × 3 = 12 विभाजक!",
      semi: "Express N as prime powers pᵃ × qᵇ (72 = 2³ × 3²). Add 1 to each power and multiply: (3+1)(2+1) = 12 total factors!",
      en: "Multiply (exponent + 1) across all prime factors.",
    },
    shortcutFormulaLatex:
      "\\text{Zeros}(n!) = \\lfloor n/5\\rfloor + \\lfloor n/25\\rfloor + \\dots \\quad|\\quad d(p^a q^b) = (a+1)(b+1)",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): 100! च्या शेवटी एकूण किती शून्य येतील? तसेच 72 चे एकूण विभाजक किती?",
      semi: "Ex (MPSC): Find trailing zeros in 100! and total number of divisors of 72.",
      en: "Ex: Trailing zeros in 100! and total factors of 72?",
    },
    exampleAnswer: {
      mr: "24 शून्य आणि 12 विभाजक — (100/5=20 + 20/5=4 = 24; तसेच 72 = 2³×3² ⇒ 4×3 = 12!).",
      semi: "24 zeros & 12 factors — (20 + 4 = 24; 72 = 2³ × 3² ⇒ (3+1)(2+1) = 12!).",
      en: "24 trailing zeros; 12 factors.",
    },
    examTrap: {
      mr: "100! मध्ये 100 ÷ 5 = 20 वरच थांबू नका — 25, 50, 75, 100 मध्ये एक्स्ट्रा ५ लपलेले असतात, म्हणून 20 ÷ 5 = 4 नक्की मिळवा!",
      semi: "Don't stop at 100/5 = 20! Multiples of 25 add extra 5s, so keep dividing quotients by 5 (20 + 4 = 24)!",
      en: "Always include higher powers of 5 (25, 125) when counting zeros.",
    },
  },
];

export const NUMBER_SYSTEM_GAME_DECK: ChapterGameDeck = {
  chapterId: "number-system",
  chapterTitle: {
    mr: "संख्या पद्धती (Number System Arena)",
    semi: "Number System, Unit Digit & Factors Arena",
    en: "Number System Speed Sprint",
  },
  sprintSubtitle: {
    mr: "मूळ संख्या, स्थानिक किंमत, एकक अंक ÷ 4, बाकी व n! शून्य — ६० सेकंद रॅपिड फायर!",
    semi: "60-sec drill across Primes, Unit Digit Cycles, Remainders & Zeros!",
    en: "Test number system shortcuts under exam timer pressure.",
  },
  matchSubtitle: {
    mr: "संख्या पद्धतीची मुख्य सूत्रे आणि एकक अंक नियम अचूक जुळवा!",
    semi: "Match Number System Rules & Cyclicity Formulas!",
    en: "Pair summation rules, factor counts & cyclicity formulas.",
  },
  sprintCards: [
    {
      id: "ns-s1",
      prompt: {
        mr: "१ ते १०० दरम्यान एकूण किती मूळ संख्या (Prime numbers) आहेत?",
        semi: "How many prime numbers lie between 1 and 100?",
        en: "Total prime numbers from 1 to 100?",
      },
      options: [
        { label: "25", correct: true },
        { label: "24", correct: false },
        { label: "26", correct: false },
        { label: "21", correct: false },
      ],
      hint: {
        mr: "१ ते ५० = १५ आणि ५१ ते १०० = १० ⇒ एकूण २५ मूळ संख्या (१ ही मूळ नाही!).",
        semi: "15 in 1–50 plus 10 in 51–100 = 25 primes (1 is not prime).",
        en: "15 + 10 = 25.",
      },
    },
    {
      id: "ns-s2",
      prompt: {
        mr: "एकमेव सम मूळ संख्या (Even Prime Number) कोणती?",
        semi: "Which is the ONLY even prime number?",
        en: "Identify the only even prime number.",
      },
      options: [
        { label: "2", correct: true },
        { label: "4", correct: false },
        { label: "1", correct: false },
        { label: "0", correct: false },
      ],
      hint: {
        mr: "२ ही सर्वात लहान आणि एकमेव सम मूळ संख्या आहे!",
        semi: "2 is the smallest prime and the only even prime.",
        en: "2 has only divisors 1 and 2.",
      },
    },
    {
      id: "ns-s3",
      prompt: {
        mr: "45,832 या संख्येतील '5' ची स्थानिक किंमत व दर्शनी किंमत यांतील फरक किती?",
        semi: "Find the difference between Place Value and Face Value of 5 in 45,832.",
        en: "Place value minus face value of 5 in 45,832?",
      },
      promptLatex: "5000 - 5",
      options: [
        { label: "4,995", correct: true },
        { label: "4,990", correct: false },
        { label: "5,005", correct: false },
        { label: "4,950", correct: false },
      ],
      hint: {
        mr: "स्थानिक = 5,000 आणि दर्शनी = 5 ⇒ 5,000 − 5 = 4,995!",
        semi: "5,000 − 5 = 4,995.",
        en: "5000 − 5 = 4995.",
      },
    },
    {
      id: "ns-s4",
      prompt: {
        mr: "पहिल्या १५ विषम संख्यांची (1 + 3 + 5 + ... ) बेरीज किती होईल?",
        semi: "What is the sum of the first 15 odd natural numbers?",
        en: "Find the sum of the first 15 odd numbers.",
      },
      promptLatex: "\\Sigma_{\\text{Odd}(15)} = 15^2",
      options: [
        { label: "225", correct: true },
        { label: "240", correct: false },
        { label: "210", correct: false },
        { label: "196", correct: false },
      ],
      hint: {
        mr: "पहिल्या n विषम संख्यांची बेरीज = n² ⇒ 15² = 225!",
        semi: "First n odd sum = n² ⇒ 15² = 225.",
        en: "15² = 225.",
      },
    },
    {
      id: "ns-s5",
      prompt: {
        mr: "(437)²⁵ या घातांकाचा एकक स्थानचा अंक (Unit Digit) कोणता येईल?",
        semi: "What is the unit digit of (437)^25?",
        en: "Find the unit digit of 437^25.",
      },
      promptLatex: "25 \\bmod 4 = 1 \\implies 7^1",
      options: [
        { label: "7", correct: true },
        { label: "9", correct: false },
        { label: "3", correct: false },
        { label: "1", correct: false },
      ],
      hint: {
        mr: "25 ÷ 4 ⇒ बाकी 1 ⇒ 7¹ = 7!",
        semi: "25 mod 4 = 1 ⇒ 7¹ = 7.",
        en: "Remainder on ÷ 4 is 1 ⇒ 7¹ = 7.",
      },
    },
    {
      id: "ns-s6",
      prompt: {
        mr: "(248)¹⁶ या घातांकाच्या शेवटी एकक स्थानचा अंक कोणता येईल?",
        semi: "Find the unit digit of (248)^16.",
        en: "Find the unit digit of 248^16.",
      },
      promptLatex: "16 \\bmod 4 = 0 \\implies 8^4",
      options: [
        { label: "6", correct: true },
        { label: "8", correct: false },
        { label: "4", correct: false },
        { label: "2", correct: false },
      ],
      hint: {
        mr: "16 ला 4 ने पूर्ण भाग (बाकी 0) ⇒ घात 4 घ्या: 8⁴ = 64 × 64 ⇒ 4 × 4 = 6!",
        semi: "16 mod 4 = 0 ⇒ use power 4: 8⁴ ends in 6!",
        en: "8⁴ = (8²)² = 64² ⇒ ends in 6.",
      },
    },
    {
      id: "ns-s7",
      prompt: {
        mr: "(67⁶⁷ + 67) ला 68 ने भागल्यास बाकी किती उरेल?",
        semi: "What remainder is left when (67^67 + 67) is divided by 68?",
        en: "Find the remainder when (67^67 + 67) is divided by 68.",
      },
      promptLatex: "(-1)^{67} + 67 \\pmod{68}",
      options: [
        { label: "66", correct: true },
        { label: "1", correct: false },
        { label: "67", correct: false },
        { label: "2", correct: false },
      ],
      hint: {
        mr: "67 म्हणजे (68 − 1) ⇒ (−1)⁶⁷ + 67 = −1 + 67 = 66!",
        semi: "67 ≡ −1 (mod 68) ⇒ (−1)^67 + 67 = −1 + 67 = 66.",
        en: "(−1)^67 + 67 = 66.",
      },
    },
    {
      id: "ns-s8",
      prompt: {
        mr: "100! (1 × 2 × 3 × ... × 100) च्या गुणाकाराच्या शेवटी एकूण किती शून्य येतील?",
        semi: "How many trailing zeros are at the end of 100! (1 × 2 × ... × 100)?",
        en: "Count trailing zeros in 100!.",
      },
      promptLatex: "\\lfloor 100/5\\rfloor + \\lfloor 100/25\\rfloor",
      options: [
        { label: "24", correct: true },
        { label: "20", correct: false },
        { label: "25", correct: false },
        { label: "22", correct: false },
      ],
      hint: {
        mr: "100 ÷ 5 = 20 आणि पुन्हा 20 ÷ 5 = 4 ⇒ 20 + 4 = 24 शून्य!",
        semi: "100/5 = 20 and 20/5 = 4 ⇒ 20 + 4 = 24 zeros.",
        en: "20 + 4 = 24.",
      },
    },
    {
      id: "ns-s9",
      prompt: {
        mr: "72 या संख्येचे एकूण किती विभाजक (Total Factors) आहेत?",
        semi: "How many total positive factors (divisors) does 72 have?",
        en: "Find the total number of factors of 72.",
      },
      promptLatex: "72 = 2^3 \\times 3^2 \\implies (3+1)(2+1)",
      options: [
        { label: "12", correct: true },
        { label: "10", correct: false },
        { label: "8", correct: false },
        { label: "6", correct: false },
      ],
      hint: {
        mr: "72 = 2³ × 3² ⇒ (3 + 1)(2 + 1) = 4 × 3 = 12 विभाजक!",
        semi: "72 = 2³ × 3² ⇒ (3+1)(2+1) = 12.",
        en: "4 × 3 = 12 factors.",
      },
    },
    {
      id: "ns-s10",
      prompt: {
        mr: "ज्या दोन संख्यांचा म.सा.वी. (HCF) नेहमी १ असतो (उदा. 8 व 15), त्यांना काय म्हणतात?",
        semi: "Two numbers whose HCF is strictly 1 (like 8 and 15) are called?",
        en: "Numbers whose HCF equals 1 are known as?",
      },
      options: [
        { label: "सहमूळ संख्या (Co-Prime)", correct: true },
        { label: "जोडमूळ संख्या (Twin-Prime)", correct: false },
        { label: "संयुक्त संख्या (Composite)", correct: false },
        { label: "परिमेय वर्ग (Rational)", correct: false },
      ],
      hint: {
        mr: "१ शिवाय कोणताही सामायिक विभाजक नसेल (HCF = 1), तर त्या सहमूळ (Co-Prime) असतात!",
        semi: "HCF = 1 defines Co-Prime pairs.",
        en: "HCF = 1 means Co-Prime.",
      },
    },
  ],
  matchRounds: [
    {
      id: "ns-match-1",
      title: {
        mr: "राउंड १: संख्या बेरीज व गुणधर्म सूत्रे जुळवा",
        semi: "Round 1: Match Summation & Factor Formulas",
        en: "Round 1: Match Number System Formulas",
      },
      pairs: [
        {
          id: "nsp1",
          left: "पहिल्या n विषम संख्यांची बेरीज",
          rightLatex: "n^2",
        },
        {
          id: "nsp2",
          left: "पहिल्या n सम संख्यांची बेरीज",
          rightLatex: "n(n+1)",
        },
        {
          id: "nsp3",
          left: "पहिल्या n नैसर्गिक संख्यांची बेरीज",
          rightLatex: "\\frac{n(n+1)}{2}",
        },
        {
          id: "nsp4",
          left: "एकूण विभाजक (N = pᵃ · qᵇ)",
          rightLatex: "(a+1)(b+1)",
        },
      ],
    },
    {
      id: "ns-match-2",
      title: {
        mr: "राउंड २: एकक अंक चक्र व n! शून्य नियम जुळवा",
        semi: "Round 2: Match Unit Digit & Factorial Rules",
        en: "Round 2: Cyclicity & Zeros Rules",
      },
      pairs: [
        {
          id: "nsp5",
          left: "एकक अंक बदलत नाही (Constant)",
          rightLatex: "0,\\; 1,\\; 5,\\; 6",
        },
        {
          id: "nsp6",
          left: "सम-विषम घात नियम (Cycle 2)",
          rightLatex: "4,\\; 9",
        },
        {
          id: "nsp7",
          left: "घाताला ÷ 4 नियम (Cycle 4)",
          rightLatex: "2,\\; 3,\\; 7,\\; 8",
        },
        {
          id: "nsp8",
          left: "n! शेवटचे शून्य मोजणे",
          rightLatex: "\\lfloor n/5\\rfloor + \\lfloor n/25\\rfloor + \\dots",
        },
      ],
    },
  ],
};
