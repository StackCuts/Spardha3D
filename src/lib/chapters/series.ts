import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const SERIES_MODULES: ChapterTopicModule[] = [
  {
    id: "series-m1",
    shortCode: "M1",
    badge: "पायरी पद्धत",
    title: {
      mr: "शून्य पाया: फरकाची पायरी पद्धत (Δ₁ व Δ₂) व हळू vs वेगवान वाढ",
      semi: "Zero Foundation: Difference Ladder (Δ₁ & Double Difference Δ₂)",
      en: "Difference Ladder & Growth Speed Identification",
    },
    summary: {
      mr: "मालिका (Series) पाहताच घाबरू नका! सर्वात आधी फक्त शेजारच्या दोन संख्यांमधील फरक (Δ₁) काढा. जर पहिल्या पायरीवर पॅटर्न दिसला नाही, तर फरकाचा फरक (Δ₂) काढा — स्पर्धा परीक्षेतील ७०% मालिका या दोन पायऱ्यांत सुटतात!",
      semi: "Don't guess blindly! Always compute first differences (Δ₁). If Δ₁ looks uneven, take second differences (Δ₂) — 70% of exam series crack here.",
      en: "Diagnose growth rate first, then inspect Δ₁ and Δ₂ differences to reveal hidden linear rules.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (वाढीचा वेग ओळखणे: +, ×, की वर्ग)",
      semi: "Method 1: Basic Speed Check — Addition vs Multiplication",
      en: "Method 1: Detecting Additive vs Multiplicative Jumps",
    },
    basicBody: {
      mr: "१) संख्या हळूहळू वाढत असेल (उदा. 3, 7, 13, 21, 31) तर 'बेरीज किंवा फरक (+/−)' असतो. २) संख्या एकदम झपाट्याने मोठी होत असेल (उदा. 2, 5, 11, 23, 47, 95) तर नक्कीच 'गुणाकार + बेरीज (×2+1, ×3−2)' असतो.",
      semi: "Slow steady growth means +/− differences. Rapid exploding growth means multiplication patterns like ×2 + 1 or ×3 − 1.",
      en: "Gradual increases indicate arithmetic differences; steep jumps indicate geometric multipliers.",
    },
    shortcutTitle: {
      mr: "पद्धत २: दुहेरी फरकाची पायरी (Double Difference Ladder Δ₂)",
      semi: "Method 2: Double Difference Ladder (Δ₁ → Δ₂)",
      en: "Method 2: The 2-Level Difference Ladder",
    },
    shortcutBody: {
      mr: "पहिल्या ओळीत फरक Δ₁ लिहा; जर तो सारखा नसेल तर त्याच्या खाली Δ₁ मधला फरक (Δ₂) लिहा. Δ₂ नेहमी साधा (+2, +3, किंवा दुप्पट) असतो — तिथून उलट वर जाऊन उत्तर १० सेकंदांत मिळते!",
      semi: "Write Δ₁ below adjacent pairs, then Δ₂ below Δ₁. Once Δ₂ stabilizes (e.g. +2), add back upward to lock the next term.",
      en: "Take differences of differences until the step stabilizes, then step back up.",
    },
    shortcutFormulaLatex:
      "\\Delta_1(k) = T_{k+1} - T_k \\quad|\\quad \\Delta_2 = \\Delta_1(k+1) - \\Delta_1(k) = \\text{स्थिर}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती / तलाठी): 3, 7, 13, 21, 31, ? या मालिकेतील पुढील संख्या कोणती?",
      semi: "Ex (Police / Talathi): Find the next number in 3, 7, 13, 21, 31, ?",
      en: "Ex: Complete the series 3, 7, 13, 21, 31, ?",
    },
    exampleAnswer: {
      mr: "पायरी १ (Δ₁): +4, +6, +8, +10. पायरी २ (Δ₂): प्रत्येकात +2 वाढत आहे! म्हणून पुढील फरक = 10 + 2 = +12 ⇒ 31 + 12 = 43!",
      semi: "Δ₁ = +4, +6, +8, +10 (Δ₂ = +2 constant) ⇒ Next Δ₁ = +12 ⇒ 31 + 12 = 43!",
      en: "Δ₁ = 4, 6, 8, 10, 12 ⇒ 31 + 12 = 43.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: पहिल्या फरकाची ओळ (+4, +6, +8...) पाहून गोंधळू नका — नेहमी दुसरी पायरी Δ₂ काढा, कारण परीक्षक सरळ फरकाऐवजी दुहेरी फरक देतात!",
      semi: "Trap: Never stop after Δ₁ if it varies — always check Δ₂ before hunting complex tricks!",
      en: "Trap: Stopping at Δ₁ misses simple quadratic arithmetic progressions.",
    },
  },
  {
    id: "series-m2",
    shortCode: "M2",
    badge: "वर्ग, घन व मूळ",
    title: {
      mr: "वर्ग-घन साचा (n²±n, n³−n), मूळ संख्या व एकाआड एक (Alternate) मालिका",
      semi: "Squares & Cubes (n²±n, n³−n), Primes & Alternating Series",
      en: "Power Series (n²±n, n³−n), Primes & Twin Alternating Series",
    },
    summary: {
      mr: "MPSC व TCS चे सर्वात आवडते प्रश्न n² ± n आणि n³ − n वर असतात! तसेच जेव्हा मालिका एकदा वर आणि एकदा खाली जाते (उदा. 10, 18, 15, 23, 20), तेव्हा ती प्रत्यक्षात 'दोन स्वतंत्र मालिकांची जोडगोळी' असते.",
      semi: "MPSC & TCS love n²±n and n³−n! And whenever a series swings up-down-up-down, split it into two independent alternating chains.",
      en: "Spot benchmark square/cube shapes immediately and split oscillating sequences into odd/even positions.",
    },
    basicTitle: {
      mr: "पद्धत १: पाठ हवेत असे जादूई वर्ग-घन साचे व मूळ संख्या",
      semi: "Method 1: Must-Know Square/Cube Signatures & Prime Numbers",
      en: "Method 1: Standard Power Landmarks & Primes",
    },
    basicBody: {
      mr: "लक्षात ठेवा: (१) 0, 6, 24, 60, 120, 210 म्हणजे थेट n³ − n! (२) 2, 6, 12, 20, 30, 42 म्हणजे n² + n! (३) मूळ संख्या (Primes): 2, 3, 5, 7, 11, 13, 17, 19, 23, 29... यात १ ही मूळ संख्या नाही!",
      semi: "Memorize: 0, 6, 24, 60, 120, 210 = n³−n; 2, 6, 12, 20, 30, 42 = n²+n; Primes start at 2 (2,3,5,7,11,13,17...).",
      en: "Recognize n³−n (0,6,24,60...) and n²+n (2,6,12,20...) instantly alongside primes starting at 2.",
    },
    shortcutTitle: {
      mr: "पद्धत २: चढ-उतार दिसताच 'एकाआड एक (Alternate)' जोड्या मोजा",
      semi: "Method 2: Alternating Up-Down Twin-Series Split",
      en: "Method 2: Split Odd-Index & Even-Index Sub-Series",
    },
    shortcutBody: {
      mr: "जर संख्या कधी वाढत आणि लगेच कमी होत असतील, तर १ली-३री-५वी संख्या वेगळी आणि २री-४थी-६वी संख्या वेगळी लिहा — दोन्हीकडे एकदम सोपा + किंवा − पॅटर्न मिळेल!",
      semi: "When numbers rise and drop alternately, link positions 1→3→5→7 and 2→4→6 separately for instant linear patterns.",
      en: "Group odd indices and even indices separately whenever values oscillate.",
    },
    shortcutFormulaLatex:
      "T_n = n^2 \\pm n \\quad|\\quad T_n = n^3 - n \\in \\{0, 6, 24, 60, 120, 210\\}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine / TCS): 0, 6, 24, 60, 120, ? या मालिकेतील प्रश्नचिन्हाच्या जागी काय येईल?",
      semi: "Ex (MPSC Combine / TCS): Find the missing term in 0, 6, 24, 60, 120, ?",
      en: "Ex: Complete 0, 6, 24, 60, 120, ?",
    },
    exampleAnswer: {
      mr: "प्रत्येक पद म्हणजे n³ − n: 1³−1=0, 2³−2=6, 3³−3=24, 4³−4=60, 5³−5=120. म्हणून ६ वे पद = 6³ − 6 = 216 − 6 = 210!",
      semi: "Each term is n³ − n: 1³−1=0, ..., 5³−5=120 ⇒ Next = 6³ − 6 = 216 − 6 = 210!",
      en: "n³ − n gives 6³ − 6 = 210.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: 2, 3, 5, 7, 11, 13, ? पाहून 'विषम संख्या' समजून १५ लिहू नका! १५ ही ३×५ ने भाग जाणारी संयुक्त संख्या आहे; १३ नंतरची मूळ संख्या १७ आहे!",
      semi: "Trap: 2, 3, 5, 7, 11, 13 are PRIMES, not odd numbers — the next after 13 is 17 (NOT 15)!",
      en: "Trap: Starting with 2 signals Prime numbers, so 13 is followed by 17 (15 is composite).",
    },
  },
  {
    id: "series-m3",
    shortCode: "M3",
    badge: "चुकीचे पद",
    title: {
      mr: "चुकीचे पद ओळखा (Wrong Term in Series) — दोन शेजारचे फरक नियम",
      semi: "Spotting the Wrong Term (The Two-Neighbor Break Rule)",
      en: "Wrong Number Series: Double-Gap Fault Isolation",
    },
    summary: {
      mr: "तलाठी व MPSC मध्ये 'खालीलपैकी चुकीची संख्या ओळखा' हा प्रश्न वेळेचा अपव्यय करतो — पण एक गुपित लक्षात ठेवा: जी संख्या चुकीची असते, तिच्या डावीकडचा आणि उजवीकडचा असे 'दोन सलग फरक' बिघडतात!",
      semi: "In Wrong-Term questions, a single bad number breaks TWO consecutive gaps (left & right of it), while earlier gaps stay clean!",
      en: "A faulty interior term corrupts two adjacent differences simultaneously, pinpointing its exact index.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (सर्व फरक किंवा वर्ग साचा ओळीने तपासा)",
      semi: "Method 1: Write All Consecutive Gaps Side-by-Side",
      en: "Method 1: Map All Consecutive Differences",
    },
    basicBody: {
      mr: "सर्व संख्यांमधले फरक किंवा जवळचे वर्ग (n²±1) एका ओळीत लिहा. पहिल्या ३-४ पायऱ्यांत जो नियम जुळतो, तो नियम पुढे कोणत्या एका संख्येमुळे मोडतो ते पहा.",
      semi: "List every gap or square-offset rule from left to right. Find the exact index where the consistent rule suddenly breaks.",
      en: "Establish the dominant rule from clean intervals, then locate the two broken gaps.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'दोन बिघडलेल्या पायऱ्यांचा मध्यबिंदू' शॉर्टकट",
      semi: "Method 2: Midpoint of Two Broken Differences Shortcut",
      en: "Method 2: Common Vertex of Both Faulty Gaps",
    },
    shortcutBody: {
      mr: "जर गॅप #4 आणि गॅप #5 हे दोन्ही नियम मोडत असतील, तर त्या दोन्ही गॅपच्या बरोबर मधली संख्या (T₅) चुकीची असते! आणि जर फक्त शेवटचा गॅप चुकला असेल तर शेवटची संख्या चुकीची असते.",
      semi: "If Gap(4↔5) and Gap(5↔6) both deviate from the pattern, the shared middle term T₅ is guaranteed wrong!",
      en: "If gaps before and after T_k break while earlier gaps hold, T_k is the wrong term.",
    },
    shortcutFormulaLatex:
      "\\text{Broken}(\\Delta_k) \\land \\text{Broken}(\\Delta_{k+1}) \\implies T_{k+1} \\text{ चुकीचे!}",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): 5, 10, 17, 26, 39, 50 या मालिकेत चुकीचे पद (Wrong Term) कोणते?",
      semi: "Ex (Talathi TCS): Find the wrong number in 5, 10, 17, 26, 39, 50.",
      en: "Ex: Identify the wrong term in 5, 10, 17, 26, 39, 50.",
    },
    exampleAnswer: {
      mr: "फरक पहा: +5, +7, +9, +13, +11! येथे +5, +7, +9 नंतर +11 आणि +13 हवे होते (किंवा 2²+1, 3²+1, 4²+1, 5²+1, 6²+1=37, 7²+1=50). म्हणून 39 चुकीचे (तिथे 37 हवे होते)!",
      semi: "Pattern is n²+1: 2²+1=5, 3²+1=10, 4²+1=17, 5²+1=26, 6²+1=37 (NOT 39!), 7²+1=50. So 39 is wrong!",
      en: "Square+1 sequence requires 6²+1 = 37, so 39 is the wrong term.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: शेवटची संख्या 50 बदलून 54 करण्याची घाई करू नका! 39 मुळे दोन्हींकडचे फरक (+13 व +11) बिघडले आहेत, 39 ला 37 केल्यास दोन्ही बाजूंनी +11 व +13 बरोबर बसतात.",
      semi: "Trap: Never alter 50 at the end — changing 39 → 37 fixes BOTH broken gaps (+11 and +13) at once!",
      en: "Trap: Fixing an interior term must restore both neighboring differences simultaneously.",
    },
  },
  {
    id: "series-m4",
    shortCode: "M4",
    badge: "अक्षर व लयबद्ध गट",
    title: {
      mr: "अक्षर मालिका (EJOTY गॅप) व रिकाम्या जागांची लयबद्ध मालिका (a_ba_c)",
      semi: "Letter Series (EJOTY Shifts) & Cyclic Blank-Filling Groups",
      en: "Alphabet Clusters & Rhythmic Block Partitioning",
    },
    summary: {
      mr: "a_ca_cab_ab_ सारख्या मालिकेसाठी पर्याय बसवून वेळ वाया घालवू नका! फक्त रिकाम्या जागांसह 'एकूण अक्षरे मोजा' आणि त्यांचे समान गट (उदा. 12 = 3×4 किंवा 4×3) पाडा — लगेच लय सापडते!",
      semi: "Never waste minutes testing all 4 options on `a_ca_c...`! Count TOTAL characters including blanks and slice into equal blocks (12 → 3×4 or 4×3).",
      en: "Count total length N (letters + blanks) and partition into equal cyclic blocks to reveal the template instantly.",
    },
    basicTitle: {
      mr: "पद्धत १: तीन अक्षरांचे गट (BDF, CFI...) EJOTY ने सोडवणे",
      semi: "Method 1: Solve Letter Clusters Column-by-Column via EJOTY",
      en: "Method 1: Parallel Column Tracking for Letter Clusters",
    },
    basicBody: {
      mr: "प्रत्येक गटातील पहिले अक्षर पहिल्या अक्षराशी जोडा, दुसरे दुसऱ्याशी आणि तिसरे तिसऱ्याशी (उदा. B(2)→C(3)→D(4)→E(5)). नेहमी १ल्या अक्षराचा नंबर पाहताच अर्धे पर्याय बाद होतात!",
      semi: "Compare 1st-to-1st, 2nd-to-2nd, and 3rd-to-3rd letter ranks independently using EJOTY.",
      en: "Track each letter position vertically across clusters instead of scanning horizontally.",
    },
    shortcutTitle: {
      mr: "पद्धत २: एकूण लांबी N मोजून गट पाडण्याचा नियम (Cyclic Slicing)",
      semi: "Method 2: Count Total N (Including Blanks) → Equal Blocks",
      en: "Method 2: Block Factoring Rule (12, 15, 16, 20)",
    },
    shortcutBody: {
      mr: "एकूण अक्षरे + रिकाम्या जागा मोजा: N = 12 ⇒ 3 किंवा 4 चे गट पाडा; N = 15 ⇒ 3 किंवा 5 चे गट; N = 16 ⇒ 4 चे 4 गट; N = 20 ⇒ 4 किंवा 5 चे गट. पहिल्या अक्षरावरून गटाची लय तपासा!",
      semi: "N=12 → blocks of 3 or 4; N=15 → 3 or 5; N=16 → 4×4; N=20 → 4×5. Slice by `|` and match every position across blocks!",
      en: "Factor N into uniform slices (3, 4, or 5) and align missing positions across repeated blocks.",
    },
    shortcutFormulaLatex:
      "N=12 \\Rightarrow 3\\times 4 \\text{ किंवा } 4\\times 3 \\quad|\\quad N=16 \\Rightarrow 4\\times 4 \\quad|\\quad N=15 \\Rightarrow 3\\times 5",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती / MPSC): a _ c a _ c a b _ a b _ या लयबद्ध मालिकेत रिकाम्या जागांवर क्रमाने कोणती अक्षरे येतील?",
      semi: "Ex (Police / MPSC): Fill the blanks in a _ c a _ c a b _ a b _",
      en: "Ex: Fill the rhythmic letter series a _ c a _ c a b _ a b _",
    },
    exampleAnswer: {
      mr: "एकूण जागा = 12 (8 अक्षरे + 4 रकाने) ⇒ 3-3 चे 4 गट पाडा: [a_c] | [a_c] | [ab_] | [ab_]. प्रत्येक गट 'abc' बनतो! म्हणून रिकाम्या जागा = b, b, c, c ⇒ 'bbcc'!",
      semi: "Total = 12 → four 3-letter blocks: [a_c] | [a_c] | [ab_] | [ab_]. Every block repeats `abc` ⇒ blanks = bbcc!",
      en: "12 chars slice into four `abc` blocks ⇒ blanks are `bbcc`.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: अक्षरे मोजताना रिकाम्या जागा ('_') मोजायचे विसरू नका! फक्त लिहिलेली ८ अक्षरे मोजली तर गट चुकतात.",
      semi: "Trap: Always count the blank slots (`_`) as part of total length N before factoring into blocks!",
      en: "Trap: Total length N must include both given letters and empty underscores.",
    },
  },
];

export const SERIES_GAME_DECK: ChapterGameDeck = {
  chapterId: "series",
  chapterTitle: {
    mr: "संख्या व अक्षर मालिका (Series Mastery)",
    semi: "Number, Wrong-Term & Letter Series Arena",
    en: "Number & Letter Series Practice",
  },
  sprintSubtitle: {
    mr: "Δ₁/Δ₂ पायरी, n²±n, मूळ संख्या, चुकीचे पद व लयबद्ध गटांचे १० पक्के प्रश्न",
    semi: "10 timed questions on Δ₂ ladders, powers, primes, wrong terms & cyclic blanks",
    en: "10 rapid drills on arithmetic, power, wrong-term, and cyclic series",
  },
  matchSubtitle: {
    mr: "मालिका आणि तिचा नेमका नियम/पुढील उत्तर एका क्लिकमध्ये जोडा",
    semi: "Match each series with its exact pattern or missing term",
    en: "Pair each sequence with its exact rule and next term",
  },
  sprintCards: [
    {
      id: "sr-s1",
      prompt: {
        mr: "3, 7, 13, 21, 31, ? — मालिकेतील पुढील संख्या कोणती?",
        semi: "Find the next term in 3, 7, 13, 21, 31, ? (Δ₂ constant)",
        en: "Next number in 3, 7, 13, 21, 31, ?:",
      },
      options: [
        { label: "41", correct: false },
        { label: "43", correct: true },
        { label: "45", correct: false },
        { label: "42", correct: false },
      ],
      hint: {
        mr: "Δ₁ फरक पहा: +4, +6, +8, +10 ⇒ पुढचा फरक +12 (31 + 12 = 43).",
        semi: "Δ₁ = +4, +6, +8, +10 → next +12 ⇒ 31 + 12 = 43.",
        en: "Differences increase by +2; 31 + 12 = 43.",
      },
    },
    {
      id: "sr-s2",
      prompt: {
        mr: "2, 5, 11, 23, 47, ? — प्रश्नचिन्हाच्या जागी कोणती संख्या येईल?",
        semi: "Complete 2, 5, 11, 23, 47, ? using multiplier pattern:",
        en: "Next number in 2, 5, 11, 23, 47, ?:",
      },
      options: [
        { label: "95", correct: true },
        { label: "94", correct: false },
        { label: "91", correct: false },
        { label: "96", correct: false },
      ],
      hint: {
        mr: "नियम ×2 + 1: 47 × 2 + 1 = 94 + 1 = 95.",
        semi: "Rule ×2 + 1 ⇒ 47 × 2 + 1 = 95.",
        en: "Double and add 1: 47×2 + 1 = 95.",
      },
    },
    {
      id: "sr-s3",
      prompt: {
        mr: "2, 6, 12, 20, 30, 42, ? — n² + n साच्यातील पुढील संख्या?",
        semi: "Find the next n²+n term in 2, 6, 12, 20, 30, 42, ?:",
        en: "Next term in 2, 6, 12, 20, 30, 42, ?:",
      },
      options: [
        { label: "54", correct: false },
        { label: "58", correct: false },
        { label: "56", correct: true },
        { label: "60", correct: false },
      ],
      hint: {
        mr: "1×2, 2×3, 3×4, 4×5, 5×6, 6×7 ⇒ 7×8 = 56 (किंवा 7² + 7 = 56).",
        semi: "7×8 = 7² + 7 = 56.",
        en: "7² + 7 = 56.",
      },
    },
    {
      id: "sr-s4",
      prompt: {
        mr: "0, 6, 24, 60, 120, ? — ही प्रसिद्ध घन मालिका पूर्ण करा:",
        semi: "Complete this classic MPSC cube series: 0, 6, 24, 60, 120, ?",
        en: "Next term in 0, 6, 24, 60, 120, ?:",
      },
      options: [
        { label: "180", correct: false },
        { label: "216", correct: false },
        { label: "210", correct: true },
        { label: "240", correct: false },
      ],
      hint: {
        mr: "प्रत्येक पद n³ − n आहे: 6³ − 6 = 216 − 6 = 210.",
        semi: "Rule n³ − n ⇒ 6³ − 6 = 216 − 6 = 210.",
        en: "6³ − 6 = 210.",
      },
    },
    {
      id: "sr-s5",
      prompt: {
        mr: "2, 3, 5, 7, 11, 13, ? — सावध! पुढील अचूक संख्या कोणती?",
        semi: "Watch the trap! Find the next number in 2, 3, 5, 7, 11, 13, ?",
        en: "Next term in 2, 3, 5, 7, 11, 13, ?:",
      },
      options: [
        { label: "15", correct: false },
        { label: "17", correct: true },
        { label: "19", correct: false },
        { label: "16", correct: false },
      ],
      hint: {
        mr: "2 पासून सुरू झाल्याने या मूळ संख्या (Primes) आहेत; 13 नंतर 17 येते (15 ही मूळ नाही).",
        semi: "Prime sequence starting with 2 — next after 13 is 17 (NOT 15!).",
        en: "Primes after 13 continue with 17.",
      },
    },
    {
      id: "sr-s6",
      prompt: {
        mr: "10, 18, 15, 23, 20, 28, ? — एकाआड एक मालिका पूर्ण करा:",
        semi: "Complete the alternating series: 10, 18, 15, 23, 20, 28, ?",
        en: "Next term in 10, 18, 15, 23, 20, 28, ?:",
      },
      options: [
        { label: "25", correct: true },
        { label: "33", correct: false },
        { label: "24", correct: false },
        { label: "35", correct: false },
      ],
      hint: {
        mr: "पहिले पद 10 → 15 → 20 (+5 ने वाढत आहे) ⇒ 20 + 5 = 25.",
        semi: "Odd-index sub-series: 10 → 15 → 20 → 25 (+5).",
        en: "Odd positions increase by +5: 20 + 5 = 25.",
      },
    },
    {
      id: "sr-s7",
      prompt: {
        mr: "5, 10, 17, 26, 39, 50 — या मालिकेत चुकीची संख्या (Wrong Term) कोणती?",
        semi: "Spot the wrong number in 5, 10, 17, 26, 39, 50:",
        en: "Wrong term in 5, 10, 17, 26, 39, 50:",
      },
      options: [
        { label: "17", correct: false },
        { label: "26", correct: false },
        { label: "39", correct: true },
        { label: "50", correct: false },
      ],
      hint: {
        mr: "नियम n² + 1: 2²+1=5, 3²+1=10, 4²+1=17, 5²+1=26, 6²+1=37 हवे होते (39 चुकीचे!).",
        semi: "n² + 1 requires 6² + 1 = 37 (39 is wrong!).",
        en: "6² + 1 = 37, so 39 is wrong.",
      },
    },
    {
      id: "sr-s8",
      prompt: {
        mr: "3, 6, 12, 24, 46, 96 — चुकीचे पद शोधा:",
        semi: "Identify the wrong term in 3, 6, 12, 24, 46, 96:",
        en: "Wrong term in 3, 6, 12, 24, 46, 96:",
      },
      options: [
        { label: "12", correct: false },
        { label: "24", correct: false },
        { label: "46", correct: true },
        { label: "96", correct: false },
      ],
      hint: {
        mr: "प्रत्येक संख्या मागील संख्येच्या दुप्पट (×2) आहे: 24 × 2 = 48 हवे होते (46 चुकीचे!).",
        semi: "Each term doubles (×2): 24 × 2 = 48, not 46!",
        en: "Doubling 24 gives 48, so 46 is wrong.",
      },
    },
    {
      id: "sr-s9",
      prompt: {
        mr: "B, D, G, K, P, ? — अक्षरांच्या क्रमांकांचा फरक पाहून पुढील अक्षर शोधा:",
        semi: "Find the next letter in B, D, G, K, P, ? using EJOTY ranks:",
        en: "Next letter in B, D, G, K, P, ?:",
      },
      options: [
        { label: "U", correct: false },
        { label: "V", correct: true },
        { label: "W", correct: false },
        { label: "T", correct: false },
      ],
      hint: {
        mr: "क्रमांक 2, 4, 7, 11, 16 (+2,+3,+4,+5,+6) ⇒ 16 + 6 = 22 म्हणजे V!",
        semi: "Ranks 2, 4, 7, 11, 16 (+2,+3,+4,+5,+6) ⇒ 22 = V!",
        en: "Rank 16 + 6 = 22 = V.",
      },
    },
    {
      id: "sr-s10",
      prompt: {
        mr: "a _ c a _ c a b _ a b _ — लयबद्ध गट पाडून रिकाम्या जागा भरा:",
        semi: "Fill the cyclic blanks in a _ c a _ c a b _ a b _ (N = 12):",
        en: "Complete the rhythmic letter pattern a _ c a _ c a b _ a b _:",
      },
      options: [
        { label: "abcc", correct: false },
        { label: "bbcc", correct: true },
        { label: "bcbc", correct: false },
        { label: "ccbb", correct: false },
      ],
      hint: {
        mr: "12 अक्षरांचे 3-3 चे गट: [a_c][a_c][ab_][ab_] ⇒ सर्व गट 'abc' म्हणून bbcc.",
        semi: "Slice 12 into 3×4 blocks: [a_c][a_c][ab_][ab_] → each is 'abc' ⇒ bbcc!",
        en: "Four 'abc' blocks yield blanks b, b, c, c (bbcc).",
      },
    },
  ],
  matchRounds: [
    {
      id: "sr-match-1",
      title: {
        mr: "फेरी १: मालिका व पुढील उत्तर जोडा",
        semi: "Round 1: Series & Next Term",
        en: "Round 1: Match Series to Next Term",
      },
      pairs: [
        { id: "srp1", left: "3, 7, 13, 21, 31, ?", rightLatex: "43 \\;(\\Delta_2 = +2)" },
        { id: "srp2", left: "0, 6, 24, 60, 120, ?", rightLatex: "210 \\;(6^3 - 6)" },
        { id: "srp3", left: "2, 6, 12, 20, 30, ?", rightLatex: "42 \\;(6^2 + 6)" },
        { id: "srp4", left: "2, 5, 11, 23, 47, ?", rightLatex: "95 \\;(\\times 2 + 1)" },
      ],
    },
    {
      id: "sr-match-2",
      title: {
        mr: "फेरी २: चुकीचे पद, अक्षर व गट नियम",
        semi: "Round 2: Wrong Term, Letter & Block Rules",
        en: "Round 2: Match Series Rules",
      },
      pairs: [
        { id: "srp5", left: "B(2), D(4), G(7), K(11), ?", rightLatex: "16 \\;(P)" },
        { id: "srp6", left: "5, 10, 17, 26, [39], 50", rightLatex: "39 \\rightarrow 37 \\;(6^2+1)" },
        { id: "srp7", left: "12 अक्षरांची लयबद्ध मालिका", rightLatex: "3\\times 4 \\text{ किंवा } 4\\times 3" },
        { id: "srp8", left: "2, 3, 5, 7, 11, 13, ?", rightLatex: "17 \\;(\\text{मूळ})" },
      ],
    },
  ],
};
