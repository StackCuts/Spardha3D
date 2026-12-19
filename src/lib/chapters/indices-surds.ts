import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const INDICES_SURDS_MODULES: ChapterTopicModule[] = [
  {
    id: "indices-surds-m1",
    shortCode: "M1",
    badge: "घातांकाचे ८ नियम",
    title: {
      mr: "शून्य पाया: घातांकाचे ८ सुवर्ण नियम, ऋण घात व 'पाया समान' समीकरणे",
      semi: "Zero Foundation: 8 Laws of Indices, Negative Exponents & Same-Base Equations",
      en: "Foundation: Laws of Exponents & Base Matching",
    },
    summary: {
      mr: "स्पर्धा परीक्षेत घातांकाचे ३ नियम सर्वाधिक विचारले जातात: पाया समान असेल तर गुणाकारात बेरीज, भागाकारात वजाबाकी, ऋण घातासाठी अंश–छेद उलटा आणि a⁰ = 1!",
      semi: "Master exponent simplification: match bases, add powers on multiply, subtract on divide, flip fractions to clear negative powers, and always use a⁰ = 1.",
      en: "Unify bases to reduce exponential expressions and linear exponent equations in seconds.",
    },
    basicTitle: {
      mr: "पद्धत १: ८ मूलभूत नियम (aᵐ × aⁿ, a⁻ⁿ व (a/b)⁻ⁿ)",
      semi: "Method 1: Core Exponent Rules & Flip-for-Negative Power",
      en: "Method 1: Core Exponent Identities",
    },
    basicBody: {
      mr: "पाया समान असल्यास aᵐ × aⁿ = aᵐ⁺ⁿ आणि aᵐ ÷ aⁿ = aᵐ⁻ⁿ. तसेच (a/b)⁻ⁿ ची ऋण खूण घालवण्यासाठी अपूर्णांक उलटा: (b/a)ⁿ! कोणत्याही शून्येतर संख्येचा शून्य घात a⁰ = 1 असतो.",
      semi: "For base a ≠ 0: aᵐ·aⁿ = aᵐ⁺ⁿ, aᵐ÷aⁿ = aᵐ⁻ⁿ, (aᵐ)ⁿ = aᵐⁿ, a⁰ = 1, and (a/b)⁻ⁿ = (b/a)ⁿ (flip fraction to turn negative exponent positive!).",
      en: "Flip fractions to invert negative powers; apply additive/subtractive exponent laws on equal bases.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'पाया समान करा' (x-समीकरण) १५-सेकंद MPSC ट्रिक",
      semi: "Method 2: 'Equalize Both Bases' 15-Sec Equation Shortcut",
      en: "Method 2: Base Matching Trick",
    },
    shortcutBody: {
      mr: "जर 3^(x−2) = 81 दिले असेल, तर 81 ला 3 च्या घातात रूपांतरित करा: 81 = 3⁴. दोन्ही बाजूंचा पाया 3 समान झाल्याने सरळ घात समान करा: x − 2 = 4 ⇒ x = 6!",
      semi: "Given a^f(x) = a^k, directly equate exponents f(x) = k! Example: 3^(x−2) = 81 = 3⁴ ⇒ x − 2 = 4 ⇒ x = 6!",
      en: "Rewrite constants as powers of the same base and equate exponents directly.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} a^m\\cdot a^n = a^{m+n},\\quad \\frac{a^m}{a^n} = a^{m-n},\\quad a^0 = 1 \\\\[4pt] \\left(\\frac{a}{b}\\right)^{-n} = \\left(\\frac{b}{a}\\right)^n,\\quad a^x = a^y \\implies x=y \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती / TCS): जर 3^(x−2) = 81 आणि (3/5)⁻² विचारले तर उत्तरे काय येतील?",
      semi: "Ex (Police / TCS): Solve 3^(x−2) = 81 and evaluate (3/5)⁻².",
      en: "Ex: Find x if 3^(x−2) = 81, and evaluate (3/5)⁻².",
    },
    exampleAnswer: {
      mr: "x = 6 (कारण 81 = 3⁴ ⇒ x − 2 = 4) आणि (3/5)⁻² = (5/3)² = 25/9!",
      semi: "x = 6 (81 = 3⁴ ⇒ x − 2 = 4) and (3/5)⁻² = (5/3)² = 25/9!",
      en: "x = 6 and 25/9.",
    },
    examTrap: {
      mr: "(2³)² आणि 2^(3²) हे दोन्ही सारखे नसतात! कंस असल्यास गुणाकार (2⁶ = 64), पण कंस नसल्यास वरचा घात आधी सोडवावा लागतो (2⁹ = 512)!",
      semi: "HUGE TRAP: (2³)² = 2^(3×2) = 2⁶ = 64, whereas 2^(3²) = 2⁹ = 512! Brackets decide whether you multiply powers or evaluate top-down.",
      en: "Distinguish (aᵐ)ⁿ = aᵐⁿ from stacked powers a^(mⁿ).",
    },
  },
  {
    id: "indices-surds-m2",
    shortCode: "M2",
    badge: "अनंत व मर्यादित करणी",
    title: {
      mr: "अनंत करणी मालिका (+ / − / ×) व मर्यादित करणी (n वेळा) ५-सेकंद ट्रिक्स",
      semi: "Infinite Nested Surds (+ / − / ×) & Finite Root-Chain Formula",
      en: "Nested Infinite & Finite Surd Patterns",
    },
    summary: {
      mr: "MPSC व सरळसेवेतील आवडता प्रश्न: अनंत वेळा √(k + √(k+...)) आणि मर्यादित √(p√(p√p))! यांत १ मिनिट वर्ग करून न बसता थेट अवयव किंवा 2ⁿ सूत्र वापरा.",
      semi: "Solve nested infinite roots (+, −, ×) and finite root chains visually in under 5 seconds without squaring equations!",
      en: "Apply consecutive factorization for +/− infinite surds and 2ⁿ formula for finite product roots.",
    },
    basicTitle: {
      mr: "पद्धत १: बेरीज/वजाबाकी अनंत मालिका — 'लगतचे अवयव n × (n+1)'",
      semi: "Method 1: Consecutive Factor Rule k = n(n+1) for + / − Chains",
      en: "Method 1: Consecutive Factor Infinite Surds",
    },
    basicBody: {
      mr: "संख्या k चे असे दोन लगतचे अवयव पाडा ज्यांचा फरक 1 असेल: k = n × (n+1). जर मालिकेत '+' चिन्ह असेल तर मोठा अवयव (n+1) हे उत्तर, आणि '−' असेल तर लहान अवयव (n) हे उत्तर! (अवयव नसल्यास (√(4k+1) ± 1)/2 वापरा.)",
      semi: "Factor k = n(n+1). With '+' signs, pick larger factor (n+1); with '−', pick smaller factor n! Example: √(30+√(30+...)) → 5×6 → answer 6!",
      en: "Factor k = n(n+1): '+' selects n+1 and '−' selects n.",
    },
    shortcutTitle: {
      mr: "पद्धत २: गुणाकार अनंत (∞) बनाम मर्यादित (n वेळा) वर्गमूळ नियम",
      semi: "Method 2: Infinite Product √(p√(p...∞)) vs Finite n-Root Chain",
      en: "Method 2: Infinite vs Finite Product Surds",
    },
    shortcutBody: {
      mr: "जर √(p√(p√(p... ∞))) अनंत वेळा असेल, तर सरळ उत्तर = p! पण जर फक्त n वेळा (उदा. ३ वेळा √(7√(7√7))) मर्यादित असेल, तर उत्तर = p^((2ⁿ−1)/2ⁿ) म्हणजे 7^(7/8)!",
      semi: "Infinite product √(p√(p...∞)) = p directly! Finite n-nested roots equal p^((2ⁿ−1)/2ⁿ) (for n=3: exponent 7/8).",
      en: "Infinite nested product equals p; finite n-times nested product equals p^((2ⁿ−1)/2ⁿ).",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\sqrt{n(n\\!+\\!1) \\pm \\sqrt{n(n\\!+\\!1)\\pm\\dots}} = \\begin{cases} n+1 & (+) \\\\ n & (-) \\end{cases} \\\\[4pt] \\sqrt{p\\sqrt{p\\dots\\infty}} = p \\quad|\\quad \\text{Finite } n: \\; p^{\\frac{2^n-1}{2^n}} \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): √(30 + √(30 + ... ∞)) आणि मर्यादित √(7√(7√7)) काढा.",
      semi: "Ex (MPSC Combine): Evaluate infinite √(30 + √(30 + ...)) and finite √(7√(7√7)).",
      en: "Ex: Evaluate √(30 + √(30 + ...)) and finite √(7√(7√7)).",
    },
    exampleAnswer: {
      mr: "पहिले उत्तर = 6 (कारण 30 = 5 × 6 आणि '+' चिन्ह); दुसरे उत्तर = 7^(7/8) (कारण n = 3 असल्याने (2³−1)/2³ = 7/8)!",
      semi: "First = 6 (30 = 5×6 with '+'); Second = 7^(7/8) (since n=3 gives (8−1)/8 = 7/8)!",
      en: "6 and 7^(7/8).",
    },
    examTrap: {
      mr: "मर्यादित प्रश्नात '... ∞' टिंब नसतात — अशा वेळी थेट p लिहू नका! नेहमी √ किती वेळा आहे (n) मोजून (2ⁿ−1)/2ⁿ घात लिहा.",
      semi: "Watch for missing '∞' dots! When the product stops after n radicals, NEVER answer p — use p^((2ⁿ−1)/2ⁿ).",
      en: "Check whether dots (∞) exist before simplifying a nested product to p.",
    },
  },
  {
    id: "indices-surds-m3",
    shortCode: "M3",
    badge: "परिमेयीकरण व टेलिस्कोपिंग",
    title: {
      mr: "परिमेयीकरण (Rationalization), '1/(√a−√b)' चिन्ह बदल व √(8+2√15) ट्रिक",
      semi: "Rationalization, Sign-Flip Telescoping Series & √(a + 2√b) Trick",
      en: "Rationalization, Telescoping Series & Compound Surds",
    },
    summary: {
      mr: "छेद करणीमुक्त (Rationalize) करताना फक्त चिन्ह उलटे करा; लांबलचक बेरजेची मालिका १० सेकंदांत 'मोठा − लहान' ने सुटते; आणि √(a ± 2√b) चे वर्गमूळ तोंडी निघते!",
      semi: "Flip signs when a−b=1, collapse 99-term telescoping surd sums to (Largest − Smallest), and unpack √(a ± 2√b) mentally via sum-and-product factors!",
      en: "Master denominator sign-flip, telescoping sums, and compound surd square roots.",
    },
    basicTitle: {
      mr: "पद्धत १: संयुग जोडी (Conjugate Flip) व लांब मालिका 'मोठा − लहान'",
      semi: "Method 1: Conjugate Sign Flip & Telescoping Sum Rule",
      en: "Method 1: Rationalizing Conjugates",
    },
    basicBody: {
      mr: "1/(√a + √b) चा छेद परिमेयीकरण केल्यास (√a − √b)/(a − b) मिळते. त्यामुळे 1/(√1+√2) + 1/(√2+√3) + ... + 1/(√99+√100) मध्ये मधली सर्व पदे कट होऊन शेवटी फक्त √100 − √1 = 10 − 1 = 9 उरते!",
      semi: "1/(√k + √(k+1)) = √(k+1) − √k. So 1/(√1+√2) + ... + 1/(√99+√100) telescopes completely to √100 − √1 = 10 − 1 = 9!",
      en: "Adjacent square-root difference conjugates cancel all middle terms, leaving √last − √first.",
    },
    shortcutTitle: {
      mr: "पद्धत २: मिश्र करणीचे वर्गमूळ √(S ± 2√P) = √x ± √y",
      semi: "Method 2: Compound Root √((x+y) ± 2√(xy)) = √x ± √y",
      en: "Method 2: Splitting Compound Surds",
    },
    shortcutBody: {
      mr: "√(8 + 2√15) सोडवताना आतल्या करणीबाहेर '2' असल्याची खात्री करा. मग अशा २ संख्या शोधा ज्यांची बेरीज = 8 आणि गुणाकार = 15 (म्हणजे 5 आणि 3)! उत्तर थेट √5 + √3!",
      semi: "Ensure factor '2' sits before the inner root in √(S ± 2√P). Split S = x + y and P = x·y (e.g., 8 = 5+3, 15 = 5×3) ⇒ √5 + √3 (always write larger first for '−')!",
      en: "With coefficient 2 outside the inner radical, pick x > y satisfying x+y = S and xy = P.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\frac{1}{\\sqrt{a}\\pm\\sqrt{b}} = \\frac{\\sqrt{a}\\mp\\sqrt{b}}{a-b} \\\\[4pt] \\sqrt{(x+y) \\pm 2\\sqrt{xy}} = \\sqrt{x} \\pm \\sqrt{y} \\;(x>y) \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (MPSC / TCS): √(8 + 2√15) काढा व 1/(√1+√2) + ... + 1/(√99+√100) ची किंमत काढा.",
      semi: "Ex (MPSC / TCS): Find √(8 + 2√15) and the sum 1/(√1+√2) + ... + 1/(√99+√100).",
      en: "Ex: Simplify √(8 + 2√15) and evaluate the 99-term surd series.",
    },
    exampleAnswer: {
      mr: "√(8 + 2√15) = √5 + √3; आणि लांब मालिकेचे उत्तर = √100 − √1 = 10 − 1 = 9!",
      semi: "√5 + √3 (since 5+3=8, 5×3=15) and √100 − √1 = 9!",
      en: "√5 + √3 and 9.",
    },
    examTrap: {
      mr: "जर √(7 + √48) दिले आणि बाहेर 2 नसेल, तर आधी आतल्या 48 मधून 4 बाहेर काढून 2√12 करा: √(7 + 2√12) ⇒ 4+3=7, 4×3=12 ⇒ √4 + √3 = 2 + √3!",
      semi: "If '2' is missing (e.g., √(7 + √48)), pull 4 out from inside first: √48 = 2√12 ⇒ √(7 + 2√12) = 2 + √3!",
      en: "Always extract a factor of 2 before matching sum and product.",
    },
  },
  {
    id: "indices-surds-m4",
    shortCode: "M4",
    badge: "करणी व मोठा घात तुलना",
    title: {
      mr: "करणी तुलना (घात-LCM ट्रिक), मोठा घात (2⁵⁰ vs 3⁴⁰) व समान बेरीज नियम",
      semi: "Ranking Surds via Power-LCM, Large Powers via HCF & Equal-Sum Rules",
      en: "Comparing Surds & Large Exponents in 5 Seconds",
    },
    summary: {
      mr: "√2, ³√3, ⁴√5 किंवा 2⁵⁰, 3⁴⁰, 4³⁰ यांपैकी सर्वात मोठी संख्या विचारल्यास अंदाजावर उत्तर देऊ नका — करणीत मुळांचा LCM घ्या, आणि मोठ्या घातांत घातांचा HCF काढा!",
      semi: "Rank radical orders via LCM of indices; shrink huge powers via HCF of exponents; rank equal-sum root pairs (√a+√b) by product a×b!",
      en: "Standardize radical orders using LCM and reduce giant powers using HCF.",
    },
    basicTitle: {
      mr: "पद्धत १: करणी तुलना — मुळांच्या संख्येचा LCM गुणून पूर्ण संख्या बनवा",
      semi: "Method 1: Multiply Fractional Powers by LCM of Roots",
      en: "Method 1: LCM Power Scaling for Surds",
    },
    basicBody: {
      mr: "√2 (घात 1/2), ³√3 (1/3), ⁴√5 (1/4) मध्ये 2, 3, 4 चा LCM = 12 ने प्रत्येक घाताला गुणा ⇒ 2⁶ = 64, 3⁴ = 81, 5³ = 125! यावरून तात्काळ ⁴√5 > ³√3 > √2!",
      semi: "For √2, ³√3, ⁴√5: LCM(2,3,4) = 12. Raise each to 12th power: 2⁶ = 64, 3⁴ = 81, 5³ = 125 ⇒ ⁴√5 is clearly largest!",
      en: "Raise every surd to the LCM of their root indices to compare plain integers.",
    },
    shortcutTitle: {
      mr: "पद्धत २: मोठे घात (HCF भाग) व समान बेरीज जोडी नियम",
      semi: "Method 2: Shrink Huge Exponents by HCF & Equal-Sum Product Rule",
      en: "Method 2: Large-Exponent HCF & Sum-Pair Comparison",
    },
    shortcutBody: {
      mr: "(१) 2⁵⁰, 3⁴⁰, 4³⁰, 5²⁰ मध्ये घातांचा HCF = 10 ने भागा ⇒ 2⁵=32, 3⁴=81, 4³=64, 5²=25 ⇒ 3⁴⁰ मोठा! (२) जर √8+√5 आणि √10+√3 मध्ये बेरीज समान (13) असेल, तर ज्याचा गुणाकार मोठा (8×5=40 > 30) ती जोडी मोठी!",
      semi: "(1) Divide huge powers by HCF(50,40,30,20)=10 ⇒ 2⁵=32, 3⁴=81, 4³=64, 5²=25 ⇒ 3⁴⁰ wins! (2) When (a+b) matches (√8+√5 vs √10+√3, sum=13), larger product (40 > 30) is larger!",
      en: "Divide giant exponents by HCF; compare equal-sum positive radical pairs via product ab.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\sqrt[n]{a},\\sqrt[m]{b} \\xrightarrow{\\text{घात}\\times\\mathrm{LCM}(n,m)} a^{L/n},\\; b^{L/m} \\\\[4pt] a+b = c+d \\implies (\\sqrt{a}+\\sqrt{b} > \\sqrt{c}+\\sqrt{d} \\iff ab > cd) \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): 2⁵⁰, 3⁴⁰, 4³⁰, 5²⁰ यांपैकी सर्वात मोठी संख्या कोणती?",
      semi: "Ex (MPSC Combine): Which is the greatest among 2⁵⁰, 3⁴⁰, 4³⁰, and 5²⁰?",
      en: "Ex: Find the largest among 2⁵⁰, 3⁴⁰, 4³⁰, 5²⁰.",
    },
    exampleAnswer: {
      mr: "3⁴⁰ — सर्वांच्या घातांना HCF = 10 ने भागल्यास 2⁵=32, 3⁴=81, 4³=64, 5²=25 मिळतात; यात 81 सर्वात मोठा म्हणून 3⁴⁰ मोठी!",
      semi: "3⁴⁰ — dividing exponents by HCF 10 reduces them to 2⁵=32, 3⁴=81, 4³=64, 5²=25 (max 81 ⇒ 3⁴⁰)!",
      en: "3⁴⁰ (since 3⁴ = 81 is greatest).",
    },
    examTrap: {
      mr: "समान बेरीज (√a+√b) गणितात '+' ऐवजी '−' चिन्ह (√8−√5 बनाम √10−√3) असेल, तर नियम उलटतो — तिथे लहान गुणाकार किंवा जवळचे अंक मोठे असतात (नेहमी परिमेयीकरण करून तपासा)!",
      semi: "For MINUS pairs (√8−√5 vs √10−√3) with equal differences/gaps, larger-product rule reverses — rationalize 1/(√8+√5) to be 100% sure!",
      en: "Large-product shortcut applies to √a + √b sums; invert via conjugate for differences.",
    },
  },
];

export const INDICES_SURDS_GAME_DECK: ChapterGameDeck = {
  chapterId: "indices-surds",
  chapterTitle: {
    mr: "घातांक व करणी (Indices & Surds)",
    semi: "Indices & Surds (घातांक व करणी)",
    en: "Indices & Surds",
  },
  sprintSubtitle: {
    mr: "घातांक नियम, अनंत/मर्यादित करणी, परिमेयीकरण व करणी तुलना यांचे १० जलद सवाल!",
    semi: "10 rapid exam drills on index laws, infinite/finite surds, telescoping & comparison!",
    en: "10 rapid drills across Indices & Surds exam patterns.",
  },
  matchSubtitle: {
    mr: "घातांक व करणीचे सुवर्ण नियम आणि त्यांचे थेट सूत्र जोडा!",
    semi: "Match core Indices & Surds templates with their exact formulas!",
    en: "Match Indices & Surds concepts with exact identities.",
  },
  sprintCards: [
    {
      id: "is-s1",
      prompt: {
        mr: "(2³)² ÷ 2⁴ या घातांकाची अचूक किंमत किती येईल?",
        semi: "Evaluate (2³)² ÷ 2⁴.",
        en: "Simplify (2³)² ÷ 2⁴.",
      },
      promptLatex: "\\frac{(2^3)^2}{2^4}",
      options: [
        { label: "4", correct: true },
        { label: "32", correct: false },
        { label: "8", correct: false },
        { label: "2", correct: false },
      ],
      hint: {
        mr: "(2³)² = 2^(3×2) = 2⁶; मग 2⁶ ÷ 2⁴ = 2^(6−4) = 2² = 4!",
        semi: "(2³)² = 2⁶; 2⁶ ÷ 2⁴ = 2² = 4!",
        en: "2⁶ ÷ 2⁴ = 2² = 4.",
      },
    },
    {
      id: "is-s2",
      prompt: {
        mr: "जर 3^(x−2) = 81 असेल, तर x ची किंमत किती?",
        semi: "If 3^(x−2) = 81, find the value of x.",
        en: "Solve for x: 3^(x−2) = 81.",
      },
      promptLatex: "3^{x-2} = 81",
      options: [
        { label: "6", correct: true },
        { label: "4", correct: false },
        { label: "5", correct: false },
        { label: "2", correct: false },
      ],
      hint: {
        mr: "81 = 3⁴ ⇒ पाया समान असल्याने x − 2 = 4 ⇒ x = 6!",
        semi: "81 = 3⁴ ⇒ x − 2 = 4 ⇒ x = 6.",
        en: "x − 2 = 4 ⇒ x = 6.",
      },
    },
    {
      id: "is-s3",
      prompt: {
        mr: "(3/5)⁻² या ऋण घातांकाची किंमत किती?",
        semi: "Evaluate the negative power (3/5)⁻².",
        en: "Find the value of (3/5)⁻².",
      },
      promptLatex: "\\left(\\frac{3}{5}\\right)^{-2}",
      options: [
        { label: "25/9", correct: true },
        { label: "−9/25", correct: false },
        { label: "9/25", correct: false },
        { label: "−6/10", correct: false },
      ],
      hint: {
        mr: "ऋण घात धन करण्यासाठी अपूर्णांक उलटा: (5/3)² = 25/9!",
        semi: "Flip fraction to remove negative exponent: (5/3)² = 25/9!",
        en: "(5/3)² = 25/9.",
      },
    },
    {
      id: "is-s4",
      prompt: {
        mr: "√(30 + √(30 + √(30 + ... ∞))) या अनंत मालिकेची किंमत किती?",
        semi: "What is the value of √(30 + √(30 + √(30 + ... ∞)))?",
        en: "Evaluate √(30 + √(30 + ... ∞)).",
      },
      promptLatex: "\\sqrt{30+\\sqrt{30+\\sqrt{30+\\dots}}}",
      options: [
        { label: "6", correct: true },
        { label: "5", correct: false },
        { label: "15", correct: false },
        { label: "30", correct: false },
      ],
      hint: {
        mr: "30 = 5 × 6 (लगतचे अवयव); '+' चिन्ह असल्याने मोठा अवयव = 6!",
        semi: "30 = 5 × 6; '+' selects larger factor 6.",
        en: "5 × 6 with '+' gives 6.",
      },
    },
    {
      id: "is-s5",
      prompt: {
        mr: "√(20 − √(20 − √(20 − ... ∞))) या अनंत मालिकेची किंमत किती?",
        semi: "What is the value of √(20 − √(20 − √(20 − ... ∞)))?",
        en: "Evaluate √(20 − √(20 − ... ∞)).",
      },
      promptLatex: "\\sqrt{20-\\sqrt{20-\\sqrt{20-\\dots}}}",
      options: [
        { label: "4", correct: true },
        { label: "5", correct: false },
        { label: "10", correct: false },
        { label: "−4", correct: false },
      ],
      hint: {
        mr: "20 = 4 × 5; '−' चिन्ह असल्याने लहान अवयव = 4!",
        semi: "20 = 4 × 5; '−' selects smaller factor 4.",
        en: "4 × 5 with '−' gives 4.",
      },
    },
    {
      id: "is-s6",
      prompt: {
        mr: "√(7√(7√7)) या मर्यादित करणी (३ वेळा √) ची किंमत किती?",
        semi: "What is the value of the finite nested root √(7√(7√7))?",
        en: "Evaluate finite nested surd √(7√(7√7)).",
      },
      promptLatex: "\\sqrt{7\\sqrt{7\\sqrt{7}}}",
      options: [
        { label: "7^(7/8)", correct: true },
        { label: "7", correct: false },
        { label: "7^(3/8)", correct: false },
        { label: "7^(1/8)", correct: false },
      ],
      hint: {
        mr: "मर्यादित n = 3 वेळा ⇒ घात = (2³−1)/2³ = 7/8 ⇒ उत्तर 7^(7/8)!",
        semi: "Finite n = 3 ⇒ power (2³−1)/2³ = 7/8!",
        en: "Finite 3 radicals ⇒ 7^(7/8).",
      },
    },
    {
      id: "is-s7",
      prompt: {
        mr: "√(8 + 2√15) या मिश्र करणीचे सरळ रूप कोणते?",
        semi: "Simplify the compound surd √(8 + 2√15).",
        en: "Evaluate √(8 + 2√15).",
      },
      promptLatex: "\\sqrt{8 + 2\\sqrt{15}}",
      options: [
        { label: "√5 + √3", correct: true },
        { label: "√6 + √2", correct: false },
        { label: "√5 − √3", correct: false },
        { label: "5 + √3", correct: false },
      ],
      hint: {
        mr: "5 + 3 = 8 आणि 5 × 3 = 15 ⇒ उत्तर = √5 + √3!",
        semi: "5 + 3 = 8 and 5 × 3 = 15 ⇒ √5 + √3.",
        en: "√5 + √3.",
      },
    },
    {
      id: "is-s8",
      prompt: {
        mr: "1/(√1+√2) + 1/(√2+√3) + ... + 1/(√99+√100) या मालिकेची बेरीज किती?",
        semi: "Find the sum: 1/(√1+√2) + 1/(√2+√3) + ... + 1/(√99+√100).",
        en: "Sum the telescoping series up to 1/(√99+√100).",
      },
      options: [
        { label: "9", correct: true },
        { label: "10", correct: false },
        { label: "11", correct: false },
        { label: "99", correct: false },
      ],
      hint: {
        mr: "परिमेयीकरणानंतर मधली सर्व पदे कट होतात: √100 − √1 = 10 − 1 = 9!",
        semi: "Middle terms telescope cleanly: √100 − √1 = 10 − 1 = 9!",
        en: "10 − 1 = 9.",
      },
    },
    {
      id: "is-s9",
      prompt: {
        mr: "√2, ³√3 आणि ⁴√5 यांपैकी सर्वात मोठी करणी कोणती?",
        semi: "Which is the largest among √2, ³√3, and ⁴√5?",
        en: "Find the greatest among √2, ³√3, and ⁴√5.",
      },
      options: [
        { label: "⁴√5", correct: true },
        { label: "³√3", correct: false },
        { label: "√2", correct: false },
        { label: "सर्व समान", correct: false },
      ],
      hint: {
        mr: "LCM(2,3,4) = 12 घात घेतल्यास: 2⁶=64, 3⁴=81, 5³=125 ⇒ ⁴√5 सर्वात मोठी!",
        semi: "12th powers: 2⁶=64, 3⁴=81, 5³=125 ⇒ ⁴√5 is greatest!",
        en: "125 > 81 > 64 ⇒ ⁴√5.",
      },
    },
    {
      id: "is-s10",
      prompt: {
        mr: "2⁵⁰, 3⁴⁰, 4³⁰ आणि 5²⁰ यांपैकी सर्वात मोठी संख्या कोणती?",
        semi: "Which is the greatest among 2⁵⁰, 3⁴⁰, 4³⁰, and 5²⁰?",
        en: "Greatest among 2⁵⁰, 3⁴⁰, 4³⁰, 5²⁰?",
      },
      options: [
        { label: "3⁴⁰", correct: true },
        { label: "4³⁰", correct: false },
        { label: "2⁵⁰", correct: false },
        { label: "5²⁰", correct: false },
      ],
      hint: {
        mr: "घातांना HCF = 10 ने भागल्यास 2⁵=32, 3⁴=81, 4³=64, 5²=25 ⇒ 3⁴⁰ मोठी!",
        semi: "Divide powers by 10: 32, 81, 64, 25 ⇒ 3⁴⁰ wins!",
        en: "3⁴ = 81 ⇒ 3⁴⁰.",
      },
    },
  ],
  matchRounds: [
    {
      id: "is-round-1",
      title: {
        mr: "फेरी १: घातांक नियम व अनंत करणी मालिका",
        semi: "Round 1: Index Laws & Infinite Surds",
        en: "Round 1: Exponent Laws & Infinite Surds",
      },
      pairs: [
        { id: "isp1", left: "शून्य व ऋण घात", rightLatex: "a^0=1,\\; (a/b)^{-n}=(b/a)^n" },
        { id: "isp2", left: "अनंत बेरीज √(n(n+1)+...)", rightLatex: "n+1\\;(\\text{मोठा अवयव})" },
        { id: "isp3", left: "अनंत गुणाकार √(p√(p...∞))", rightLatex: "p" },
        { id: "isp4", left: "मर्यादित n वेळा √(p√p...)", rightLatex: "p^{\\frac{2^n-1}{2^n}}" },
      ],
    },
    {
      id: "is-round-2",
      title: {
        mr: "फेरी २: परिमेयीकरण, मिश्र वर्गमूळ व तुलना",
        semi: "Round 2: Rationalization & Surd Comparison",
        en: "Round 2: Rationalization & Ranking",
      },
      pairs: [
        { id: "isp5", left: "मिश्र करणी √(S ± 2√P)", rightLatex: "\\sqrt{x}\\pm\\sqrt{y}\\;(xy=P)" },
        { id: "isp6", left: "टेलिस्कोपिंग बेरीज (1..100)", rightLatex: "\\sqrt{100}-\\sqrt{1}=9" },
        { id: "isp7", left: "करणी तुलना नियम", rightLatex: "\\text{घात}\\times\\mathrm{LCM}(n,m)" },
        { id: "isp8", left: "समान बेरीज जोडी √a+√b", rightLatex: "\\text{मोठा } ab \\implies \\text{मोठी}" },
      ],
    },
  ],
};
