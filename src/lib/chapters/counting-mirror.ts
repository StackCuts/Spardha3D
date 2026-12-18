import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const COUNTING_MIRROR_MODULES: ChapterTopicModule[] = [
  {
    id: "counting-mirror-m1",
    shortCode: "M1",
    badge: "त्रिकोण मोजणे",
    title: {
      mr: "त्रिकोण मोजण्याची ३-सेकंद नंबरिंग ट्रिक (Base Sum × Floors & Crossed Square)",
      semi: "Counting Triangles: Base Numbering (1+2+...+n), Floors & 2n Cross",
      en: "Triangle Counting Shortcuts: Vertical Splits, Horizontal Cuts & Crosses",
    },
    summary: {
      mr: "एखाद्या मोठ्या त्रिकोणात वरून अनेक रेषा काढल्यास एक-एक त्रिकोण मोजताना नेहमी चूक होते! त्याऐवजी तळाच्या कप्प्यांना १, २, ३... नंबर द्या आणि सरळ बेरीज करा — कारण १ छोटा कप्पा, २ जोडून मध्यम, ३ जोडून मोठा असे सर्व आपोआप मोजले जातात!",
      semi: "Never count triangles one by one! Label base slices 1, 2, 3... and sum them; multiply by horizontal floors.",
      en: "Label base segments 1..n, sum n(n+1)/2, multiply by horizontal layers; for crossed squares count segments and double (2n).",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (एक-एक सुटा व जोडून त्रिकोण मोजणे)",
      semi: "Method 1: Basic Segment-by-Segment Counting",
      en: "Method 1: Manual Single + Combined Counting",
    },
    basicBody: {
      mr: "३ कप्पे असल्यास: सुटे छोटे त्रिकोण = 3 (A, B, C). दोन-दोन जोडून मध्यम त्रिकोण = 2 (AB, BC). तिन्ही जोडून १ मोठा त्रिकोण = 1 (ABC). एकूण = 3 + 2 + 1 = 6 त्रिकोण!",
      semi: "For 3 slices: 3 singles (A,B,C) + 2 doubles (AB,BC) + 1 triple (ABC) = 6 triangles.",
      en: "Count singles, pairs, triples systematically so zero shapes are missed.",
    },
    shortcutTitle: {
      mr: "पद्धत २: तळ नंबर बेरीज (1+2+...+n) × मजले (H) आणि चौरसातील क्रॉस (2n)",
      semi: "Method 2: n(n+1)/2 × H Trick & 2n Crossed Square Rule",
      en: "Method 2: Triangular Sum & 2n Star-Box Formula",
    },
    shortcutBody: {
      mr: "१) त्रिकोण नियम: तळाचे सर्व कप्पे मोजून बेरीज करा: 1 + 2 + ... + n = n(n+1)/2. जर मध्ये H आडव्या रेषा/मजले असतील, तर तितक्या मजल्यांनी गुणा! २) चौरसात क्रॉस (× / ✳) असल्यास: मधल्या केंद्रापासून निघणारे छोटे भाग n मोजा आणि थेट ×2 करा (4 भाग ⇒ 8, 8 भाग ⇒ 16 त्रिकोण!). ३) दोन असे चौरस बाजूला जोडल्यास मध्यभागी 2 लपलेले मोठे त्रिकोण (+2) जास्त मिळतात!",
      semi: "Triangles = [n(n+1)/2] × H. Crossed square with n slices = 2n triangles. Two joined crossed boxes = 8 + 8 + 2 = 18!",
      en: "Sum 1..n and multiply by floors H; inside a crossed box, double the central slice count (2n).",
    },
    shortcutFormulaLatex:
      "\\triangle = H \\times \\frac{n(n+1)}{2} \\quad|\\quad \\text{Crossed Box} = 2n",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती / तलाठी): एका त्रिकोणाच्या तळाचे ४ भाग केले आहेत आणि मध्ये २ आडव्या रेषा (म्हणजे ३ मजले) आहेत, तर एकूण त्रिकोण किती?",
      semi: "Ex (Police / Talathi): A triangle base has 4 vertical splits and 3 horizontal floors. Total triangles?",
      en: "Ex: Triangle split into 4 base parts with 3 horizontal floors. Find total triangles.",
    },
    exampleAnswer: {
      mr: "एका मजल्यावर = 1 + 2 + 3 + 4 = 10 त्रिकोण. एकूण 3 मजले असल्याने = 10 × 3 = 30 त्रिकोण!",
      semi: "Per floor = 1+2+3+4 = 10. For 3 floors = 10 × 3 = 30 triangles!",
      en: "Base sum = 10; 3 horizontal layers give 10 × 3 = 30 triangles!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: विद्यार्थी मजले (Floors) मोजण्याऐवजी 'फक्त आडव्या रेषा' मोजून चुकतात! लक्षात ठेवा: २ आडव्या कापांमुळे एकूण ३ मजले (मूळ तळ + २ रेषा) तयार होतात!",
      semi: "Trap: 2 internal horizontal lines create 3 floors (base + 2 cuts), NOT 2! Always count floors, not just interior lines.",
      en: "Trap: 2 interior horizontal cuts divide the triangle into 3 floors — count layers including the main base.",
    },
  },
  {
    id: "counting-mirror-m2",
    shortCode: "M2",
    badge: "चौरस व आयत",
    title: {
      mr: "चौरस (Squares) व आयत (Rectangles) मोजणे — 'फक्त आयत' ट्रॅपसह",
      semi: "Squares vs Rectangles in R×C Grids & 'Only Rectangles' Trap",
      en: "Counting Squares & Rectangles in Symmetrical / Asymmetric Grids",
    },
    summary: {
      mr: "प्रत्येक चौरस हा आयत असतो, कारण चौरसाचेही चारही कोन ९०° आणि समोरासमोरील बाजू समान असतात! पण प्रत्येक आयत चौरस नसतो. म्हणून R × C ग्रिडमध्ये चौरस व आयत वेगळ्या सूत्राने पण ५ सेकंदांत निघतात.",
      semi: "Every square is mathematically a rectangle! Use descending products for squares and row-sum × col-sum for total rectangles.",
      en: "Compute Squares by descending R×C products down to 1, and Total Rectangles by multiplying row sums and column sums.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (3×3 चेसमधले बॉक्स आकारानुसार मोजणे)",
      semi: "Method 1: Counting 1×1, 2×2, 3×3 Squares One by One",
      en: "Method 1: Size-by-Size Grid Enumeration",
    },
    basicBody: {
      mr: "3 × 3 ग्रिडमध्ये: 1×1 चे 9 छोटे चौरस, 2×2 चे 4 मध्यम चौरस, आणि 3×3 चा 1 मोठा चौरस ⇒ एकूण चौरस = 9 + 4 + 1 = 14.",
      semi: "In 3×3 grid: nine 1×1 + four 2×2 + one 3×3 = 14 squares.",
      en: "Count 1×1, 2×2, and 3×3 squares separately and add.",
    },
    shortcutTitle: {
      mr: "पद्धत २: R × C उतरता गुणाकार (चौरस) व रो-कॉलम बेरीज गुणाकार (आयत)",
      semi: "Method 2: Descending R×C Products (Squares) & Sum(R)×Sum(C) (Rectangles)",
      en: "Method 2: R×C Grid Formulas",
    },
    shortcutBody: {
      mr: "१) चौरस (Squares in R×C): सर्वात मोठ्या R×C ने सुरू करा आणि दोन्ही बाजू 1 ने कमी करत 1 येईपर्यंत गुणा व बेरीज करा! उदा. 3×4 साठी: (3×4) + (2×3) + (1×2) = 12 + 6 + 2 = 20 चौरस! २) एकूण आयत (Rectangles): आडव्या नंबरची बेरीज × उभ्या नंबरची बेरीज. उदा. 3×4 मध्ये (1+2+3) × (1+2+3+4) = 6 × 10 = 60 आयत! ३) जर 'फक्त आयत (Only Rectangles, जे चौरस नाहीत)' विचारले तर 60 − 20 = 40!",
      semi: "Squares(3×4) = 3×4 + 2×3 + 1×2 = 20. Total Rectangles = (1+2+3)×(1+2+3+4) = 6×10 = 60. Only-Rectangles = 60 − 20 = 40!",
      en: "Squares = sum(R−k)(C−k) down to 1. Total Rectangles = R(R+1)/2 × C(C+1)/2.",
    },
    shortcutFormulaLatex:
      "\\text{Sq} = \\sum (R-k)(C-k),\\quad \\text{Rect} = \\frac{R(R+1)}{2} \\times \\frac{C(C+1)}{2}",
    examplePrompt: {
      mr: "उदा. (MPSC / TCS): एका 3 × 3 चौरसाकृती जाळीमध्ये (Grid) एकूण किती चौरस आणि किती 'फक्त आयत' (Only Rectangles) आहेत?",
      semi: "Ex (MPSC / TCS): In a 3×3 grid, find total Squares and 'Only Rectangles' (excluding squares).",
      en: "Ex: Find total squares and strictly non-square rectangles in a 3×3 grid.",
    },
    exampleAnswer: {
      mr: "चौरस = 3² + 2² + 1² = 9 + 4 + 1 = 14. एकूण आयत = (1+2+3) × (1+2+3) = 6 × 6 = 36. म्हणून फक्त आयत = 36 − 14 = 22!",
      semi: "Squares = 9+4+1 = 14. Total Rectangles = 6×6 = 36. Only Rectangles = 36 − 14 = 22!",
      en: "Squares = 14; Total Rectangles = 36 ⇒ Only Rectangles = 36 − 14 = 22!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: पर्यायांमध्ये 36 आणि 22 दोन्ही दिलेले असतात! प्रश्नात 'एकूण आयत' (36) विचारलेत की 'फक्त आयत / जे चौरस नाहीत' (22) ते नीट वाचा.",
      semi: "Trap: Options often contain both 36 and 22! Read carefully whether the prompt asks for Total Rectangles or Only Rectangles.",
      en: "Trap: Check wording — 'Rectangles' usually implies total (36); 'Only Rectangles' subtracts squares (22).",
    },
  },
  {
    id: "counting-mirror-m3",
    shortCode: "M3",
    badge: "आरसा व पाणी",
    title: {
      mr: "आरसा (|) विरुद्ध जलप्रतिमा (—) — 'जवळ ते जवळ' व अक्षरांचा गोल्डन नियम",
      semi: "Mirror (|) vs Water (—) Image: Near-Stays-Near & Clock/Letter Tricks",
      en: "Vertical Mirror & Horizontal Water Reflections — Spatial Rules",
    },
    summary: {
      mr: "सकाळी आरशासमोर उभे राहता तेव्हा उजवी बाजू डावी दिसते पण डोके वरच राहते. तलावातील पाण्यात पाहता तेव्हा डोके खाली व पाय वर दिसतात, पण उजवी बाजू उजवीकडेच राहते! यावरून सर्व आकृत्या व शब्द १ सेकंदात सुटतात.",
      semi: "Vertical Mirror swaps Left↔Right keeping Top/Bottom fixed; Water Plane swaps Top↔Bottom keeping Left/Right fixed!",
      en: "Mirror flips horizontally (L↔R); Water flips vertically (T↔B). The edge closest to the reflection line stays closest.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया ('जवळ ते जवळ' आणि अक्षरे उलट तपासणे)",
      semi: "Method 1: Near-Stays-Near Principle Step-by-Step",
      en: "Method 1: Point-by-Point Closest Edge Mapping",
    },
    basicBody: {
      mr: "समजा `MAP` शब्दापुढे उभा आरसा (`|`) ठेवला: आरशाच्या सर्वात जवळ `P` आहे, म्हणून प्रतिमेत सर्वात आधी उलटे `P` दिसेल, नंतर `A`, आणि शेवटी `M`! ('P' मध्ये उभ्या रेषेच्या डावीकडे असलेला गोल आता उजवीकडे वळेल.)",
      semi: "For `MAP |`: `P` is closest to the mirror, so reversed `P` comes first, then `A`, then `M`!",
      en: "Reflect the closest character to the mirror line first and flip each asymmetric stroke.",
    },
    shortcutTitle: {
      mr: "पद्धत २: घड्याळ सूत्र व इंग्रजी अक्षरांची सारखी प्रतिमा (11 vs 9)",
      semi: "Method 2: Mirror/Water Clock Trick & Unchanged Letters (11 vs 9)",
      en: "Method 2: Clock Reflection Formula & Symmetric Alphabets",
    },
    shortcutBody: {
      mr: "१) घड्याळ आरसा वेळ = 11:60 − वेळ (12 च्या तासांत 23:60 − वेळ). २) घड्याळ जलप्रतिमा = 18:30 − वेळ (मिनिटे ३० पेक्षा जास्त असल्यास 17:90 − वेळ). ३) उभ्या आरशात जशीच्या तशी दिसणारी ११ मोठी अक्षरे: A, H, I, M, O, T, U, V, W, X, Y (आणि अंक 0, 8). ४) जलप्रतिमेत जशीच्या तशी दिसणारी ९ मोठी अक्षरे: B, C, D, E, H, I, K, O, X!",
      semi: "Mirror Clock: 11:60−T. Water Clock: 18:30−T (or 17:90−T). Mirror unchanged = 11 letters (AHIMOTUVWXY). Water unchanged = 9 letters (BCDEHIKOX).",
      en: "11 alphabets look identical in a vertical mirror; 9 look identical in horizontal water reflection.",
    },
    shortcutFormulaLatex:
      "\\text{Mirror} = 11{:}60 - T \\quad|\\quad \\text{Water} = 18{:}30 - T \\;(17{:}90\\text{ if }M>30)",
    examplePrompt: {
      mr: "उदा. (तलाठी / पोलीस भरती): घड्याळात 03:40 वाजले असतील, तर उभ्या आरशात आणि जलप्रतिमेत अनुक्रमे किती वाजलेले दिसतील?",
      semi: "Ex (Talathi / Police): At 03:40 on a clock, what are the Mirror Image time and Water Image time?",
      en: "Ex: Find Mirror time and Water time for 03:40.",
    },
    exampleAnswer: {
      mr: "आरसा = 11:60 − 03:40 = 08:20! जलप्रतिमा = मिनिटे 40 > 30 असल्याने 17:90 − 03:40 = 14:50 म्हणजे 02:50!",
      semi: "Mirror = 11:60 − 03:40 = 08:20. Water = 17:90 − 03:40 = 14:50 (02:50)!",
      en: "Mirror = 08:20; Water = 17:90 − 03:40 = 14:50 → 02:50.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: आरशात शब्द किंवा अक्षर उलट करताना अनेकजण जलप्रतिमेसारखे 'वर-खाली' उलट करतात! आरसा म्हणजे कागद उजवीकडून डावीकडे पलटणे, वर-खाली नव्हे — आणि ऑप्शन एलिमिनेशन पहिल्याच जवळच्या अक्षराने होते!",
      semi: "Trap: Do NOT invert top-to-bottom in a vertical mirror! Eliminate options instantly using the letter/dot closest to the mirror.",
      en: "Trap: Never flip vertically for a side mirror; check the single closest asymmetric letter first to eliminate 3 options.",
    },
  },
  {
    id: "counting-mirror-m4",
    shortCode: "M4",
    badge: "घडी व काप",
    title: {
      mr: "कागदाची घडी व काप (Paper Folding & Cutting) — उलट उघडणे (LIFO)",
      semi: "Paper Folding & Cutting + Embedded Figures: Reverse Unfold Rule",
      en: "Paper Folding, Punch-Hole Doubling & Hidden Embedded Figures",
    },
    summary: {
      mr: "कागद घडीचा प्रश्न कधीही डोक्यात फिरवून सोडवू नका — तो फक्त आरसा आणि जलप्रतिमेची साखळी आहे! जी घडी सर्वात शेवटी घातली, ती उघडताना सर्वात आधी उघडा आणि प्रत्येक घडीच्या रेषेवर आरसा/पाणी नियम लावा.",
      semi: "Paper unfolding is just reverse Mirror/Water chaining! Always unfold the LAST fold first (LIFO) across its crease line.",
      en: "Unfold cuts in reverse order (Last Fold First), treating horizontal creases as water mirrors and vertical creases as vertical mirrors.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (प्रत्येक घडीवर कागद उलगडून ठिपके तपासणे)",
      semi: "Method 1: Step-by-Step Reverse Unfold Sketch",
      en: "Method 1: Sequential Unfolding From Last Crease",
    },
    basicBody: {
      mr: "चौरस कागद प्रथम मधोमध उभा घडवला, नंतर आडवा घडवून १/४ भागाच्या मधोमध १ छिद्र पाडले. उलगडताना: आधी आडवी घडी (वर-खाली पाणी नियम) ⇒ २ छिद्रे होतील. मग उभी घडी (डावी-उजवी आरसा नियम) ⇒ एकूण ४ सिमेट्रिक छिद्रे तयार होतात!",
      semi: "Fold vertically then horizontally → 1 center punch → unfold up (2 holes) → unfold side (4 symmetric holes).",
      en: "Undo the last crease first to double dots symmetrically, then undo the first crease.",
    },
    shortcutTitle: {
      mr: "पद्धत २: छिद्र मोजणी (2ⁿ) व कोपऱ्याच्या कापाचा 'मध्य चौरस' नियम",
      semi: "Method 2: Hole Doubling (2^k) & Corner-Cut Center-Square Rule",
      en: "Method 2: Punch Multiplication & Center-Cut Merge",
    },
    shortcutBody: {
      mr: "१) n घड्यांनंतर (घडीच्या कडांना स्पर्श न करता) p छिद्रे पाडल्यास: एकूण छिद्रे = p × 2ⁿ (२ घड्या + १ छिद्र = 4; २ घड्या + २ छिद्रे = 8). २) खास नियम: जर कागदाच्या २ घड्या (१/४ भाग) करून अगदी 'बंद मध्य कोपऱ्यावर' (जिथे सर्व घड्या एकत्र येतात) तिरका किंवा चौकोनी काप दिला, तर उघडल्यावर मध्यभागी एकच एकत्रित 'डायमंड किंवा चौरस' छिद्र बनते (४ वेगळी छिद्रे नव्हेत)!",
      semi: "Non-edge punches double per fold: p × 2^n. If cut on the shared center corner of a 1/4 fold, it merges into 1 central diamond/square!",
      en: "Each unfold doubles isolated holes; cuts touching the center apex merge into a single central polygon.",
    },
    shortcutFormulaLatex:
      "\\text{Isolated Holes} = p \\times 2^n \\quad(\\text{Unfold Order: Last Fold} \\to \\text{First Fold})",
    examplePrompt: {
      mr: "उदा. (MPSC / TCS): एक चौरस कागद उजवीकडून डावीकडे आणि नंतर वरून खाली असा २ वेळा घडवून १/४ भागाच्या मधोमध २ वर्तुळाकार छिद्रे पाडली. कागद पूर्ण उघडल्यावर एकूण किती छिद्रे दिसतील?",
      semi: "Ex (MPSC / TCS): A square paper folded twice (right→left, top→bottom) gets 2 isolated punches. Total holes on unfolding?",
      en: "Ex: Folded twice (quarter square) with 2 interior holes punched. Total holes when unfolded?",
    },
    exampleAnswer: {
      mr: "२ घड्या (n = 2) आणि २ सुटी छिद्रे (p = 2) ⇒ 2 × 2² = 2 × 4 = 8 छिद्रे!",
      semi: "2 folds (n=2) with 2 holes (p=2) ⇒ 2 × 2² = 8 holes symmetrically placed!",
      en: "2 × 2² = 8 symmetric holes across all four quadrants!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: घडीच्या कडेवर किंवा कोपऱ्यावर अर्धवर्तुळ कापल्यास उघडल्यावर ते जुळून 'पूर्ण वर्तुळ' बनते; दोन वेगळे वर्तुळ नाही! तसेच लपलेल्या आकृतीमध्ये (Embedded Figure) जोपर्यंत रेषा फिरवण्याची (Rotation allowed) परवानगी नसेल, तोपर्यंत जशीच्या तशी सरळ आकृतीच शोधा.",
      semi: "Trap: A semicircle cut on a crease unfolds into 1 full circle, not 2! In Embedded Figures, never rotate unless allowed.",
      en: "Trap: Crease-edge cuts merge across the fold line; in embedded figures check orientation rules carefully.",
    },
  },
];

export const COUNTING_MIRROR_GAME_DECK: ChapterGameDeck = {
  chapterId: "counting-mirror",
  chapterTitle: {
    mr: "आकृत्या मोजणे व आरसा",
    semi: "Counting Figures & Mirror",
    en: "Counting Figures & Mirror",
  },
  sprintSubtitle: {
    mr: "त्रिकोण, चौरस, आरसा-पाणी व घडी कापावर १० जलद प्रश्न — ट्रिक १५ सेकंदांत वापरा!",
    semi: "10 fast Police/TCS/MPSC drills on triangles, grids, mirror/water clocks & paper cuts!",
    en: "10 rapid reasoning drills on counting figures, mirror/water images & folding.",
  },
  matchSubtitle: {
    mr: "योग्य सूत्र व गुणधर्माची जोडी लावा!",
    semi: "Match each figure or reflection pattern to its exact rule!",
    en: "Pair each figure counting or reflection case with its exact formula.",
  },
  sprintCards: [
    {
      id: "cm-s1",
      prompt: {
        mr: "एका त्रिकोणाच्या तळाचे ५ समान भाग केले असतील, तर त्यात एकूण किती त्रिकोण आहेत?",
        semi: "A triangle base is divided into 5 parts by vertical lines from the apex. Total triangles?",
        en: "Triangle divided into 5 base parts from the apex. Total triangles?",
      },
      options: [
        { label: "10", correct: false },
        { label: "12", correct: false },
        { label: "15", correct: true },
        { label: "20", correct: false },
      ],
      hint: {
        mr: "बेस नंबरिंग बेरीज = 1 + 2 + 3 + 4 + 5 = 5×6/2 = 15 त्रिकोण!",
        semi: "Sum 1+2+3+4+5 = 15 triangles!",
        en: "5 × 6 / 2 = 15.",
      },
    },
    {
      id: "cm-s2",
      prompt: {
        mr: "तळाचे ४ भाग असलेल्या त्रिकोणामध्ये २ आडव्या रेषा (३ मजले) असतील, तर एकूण त्रिकोण किती?",
        semi: "Triangle with 4 base parts and 3 horizontal floors. Total triangles?",
        en: "Triangle with 4 base parts and 3 horizontal layers. Total triangles?",
      },
      options: [
        { label: "20", correct: false },
        { label: "30", correct: true },
        { label: "24", correct: false },
        { label: "40", correct: false },
      ],
      hint: {
        mr: "एका मजल्यावर 1+2+3+4 = 10 त्रिकोण. एकूण 3 मजले = 10 × 3 = 30 त्रिकोण!",
        semi: "(1+2+3+4) × 3 = 10 × 3 = 30 triangles!",
        en: "10 × 3 = 30.",
      },
    },
    {
      id: "cm-s3",
      prompt: {
        mr: "एका चौरसामध्ये दोन्ही कर्ण व मधून उभी-आडवी रेषा काढल्याने केंद्रापाशी ८ भाग झाले, तर एकूण त्रिकोण किती?",
        semi: "A square has diagonals and mid-lines forming 8 parts around the center. Total triangles?",
        en: "Square cut into 8 center-meeting triangular slices. Total triangles?",
      },
      options: [
        { label: "8", correct: false },
        { label: "12", correct: false },
        { label: "16", correct: true },
        { label: "20", correct: false },
      ],
      hint: {
        mr: "चौरस-क्रॉस नियम = 2 × n = 2 × 8 = 16 त्रिकोण!",
        semi: "Crossed-square rule: 2 × 8 = 16 triangles!",
        en: "2 × 8 = 16.",
      },
    },
    {
      id: "cm-s4",
      prompt: {
        mr: "3 × 3 चौरसाकृती जाळीमध्ये (Grid) एकूण किती चौरस (Squares) असतात?",
        semi: "How many total Squares are in a 3×3 grid?",
        en: "Total squares in a 3×3 grid?",
      },
      options: [
        { label: "9", correct: false },
        { label: "12", correct: false },
        { label: "14", correct: true },
        { label: "36", correct: false },
      ],
      hint: {
        mr: "3² + 2² + 1² = 9 + 4 + 1 = 14 चौरस!",
        semi: "3² + 2² + 1² = 14 squares!",
        en: "9 + 4 + 1 = 14.",
      },
    },
    {
      id: "cm-s5",
      prompt: {
        mr: "3 × 4 ग्रिडमध्ये एकूण किती आयत (Total Rectangles) आणि 'फक्त आयत' (Only Rectangles) असतील?",
        semi: "In a 3×4 grid, find Total Rectangles and Only Rectangles respectively:",
        en: "In a 3×4 grid, Total Rectangles vs Only Rectangles:",
      },
      options: [
        { label: "20 व 40", correct: false },
        { label: "60 व 40", correct: true },
        { label: "60 व 20", correct: false },
        { label: "40 व 20", correct: false },
      ],
      hint: {
        mr: "एकूण आयत = (1+2+3)×(1+2+3+4) = 6×10 = 60. चौरस = 3×4 + 2×3 + 1×2 = 20. फक्त आयत = 60 − 20 = 40!",
        semi: "Rect = 6×10 = 60; Sq = 12+6+2 = 20; Only-Rect = 60 − 20 = 40!",
        en: "Total = 60, Squares = 20, Only Rectangles = 40.",
      },
    },
    {
      id: "cm-s6",
      prompt: {
        mr: "घड्याळात 04:35 वाजले असतील, तर उभ्या आरशात किती वाजलेले दिसतील?",
        semi: "Clock shows 04:35. What time appears in a vertical Mirror?",
        en: "Mirror image time for 04:35?",
      },
      options: [
        { label: "07:25", correct: true },
        { label: "08:25", correct: false },
        { label: "07:35", correct: false },
        { label: "06:25", correct: false },
      ],
      hint: {
        mr: "आरसा वेळ = 11:60 − 04:35 = 07:25!",
        semi: "11:60 − 04:35 = 07:25!",
        en: "11:60 − 04:35 = 07:25.",
      },
    },
    {
      id: "cm-s7",
      prompt: {
        mr: "जर घड्याळात 02:45 वाजले असतील, तर पाण्यातील प्रतिबिंबात (Water Image) किती वाजलेले दिसतील?",
        semi: "Clock shows 02:45. What time appears in its Water Image?",
        en: "Water image time for 02:45?",
      },
      options: [
        { label: "04:45", correct: false },
        { label: "03:45", correct: false },
        { label: "15:45 (03:45)", correct: true },
        { label: "04:15", correct: false },
      ],
      hint: {
        mr: "मिनिटे 45 > 30 असल्याने 17:90 मधून वजा करा: 17:90 − 02:45 = 15:45 म्हणजे 03:45!",
        semi: "Since 45 > 30, use 17:90 − 02:45 = 15:45 = 03:45!",
        en: "17:90 − 02:45 = 15:45 (03:45).",
      },
    },
    {
      id: "cm-s8",
      prompt: {
        mr: "उभ्या आरशात इंग्रजीची एकूण किती मोठी अक्षरे (Capital Letters) जशीच्या तशी दिसतात?",
        semi: "How many English Capital Letters remain identical in a Vertical Mirror?",
        en: "How many capital English letters look identical in a vertical mirror?",
      },
      options: [
        { label: "9 अक्षरे", correct: false },
        { label: "10 अक्षरे", correct: false },
        { label: "11 अक्षरे", correct: true },
        { label: "12 अक्षरे", correct: false },
      ],
      hint: {
        mr: "एकूण 11 अक्षरे: A, H, I, M, O, T, U, V, W, X, Y!",
        semi: "11 letters: A, H, I, M, O, T, U, V, W, X, Y!",
        en: "11 letters (A, H, I, M, O, T, U, V, W, X, Y).",
      },
    },
    {
      id: "cm-s9",
      prompt: {
        mr: "एक चौरस कागद २ वेळा घडवून १/४ भागावर (कडेला न लागता) ३ छिद्रे पाडली, तर पूर्ण उघडल्यावर किती छिद्रे होतील?",
        semi: "Square paper folded twice (1/4th) has 3 interior punches. Total holes when unfolded?",
        en: "Folded twice with 3 isolated punches. Total holes on unfolding?",
      },
      options: [
        { label: "6 छिद्रे", correct: false },
        { label: "9 छिद्रे", correct: false },
        { label: "12 छिद्रे", correct: true },
        { label: "16 छिद्रे", correct: false },
      ],
      hint: {
        mr: "२ घड्या ⇒ 2² = 4 पट ⇒ 3 × 4 = 12 छिद्रे!",
        semi: "3 × 2² = 3 × 4 = 12 holes!",
        en: "3 × 4 = 12 holes.",
      },
    },
    {
      id: "cm-s10",
      prompt: {
        mr: "दोन क्रॉस असलेले चौरस (प्रत्येकात ४ त्रिकोणी भाग) शेजारी जोडल्यास एकूण किती त्रिकोण तयार होतात?",
        semi: "Two crossed squares (each having 4 internal parts) joined side-by-side form how many triangles?",
        en: "Two 4-part crossed squares joined side-by-side form how many triangles?",
      },
      options: [
        { label: "16 त्रिकोण", correct: false },
        { label: "18 त्रिकोण", correct: true },
        { label: "20 त्रिकोण", correct: false },
        { label: "14 त्रिकोण", correct: false },
      ],
      hint: {
        mr: "प्रत्येक चौरसाचे 8 + 8 = 16 आणि मधल्या सामायिक रेषेवर वर-खाली 2 मोठे लपलेले त्रिकोण ⇒ एकूण 18 त्रिकोण!",
        semi: "8 + 8 + 2 hidden joint triangles across the shared seam = 18 triangles!",
        en: "8 + 8 + 2 = 18 triangles.",
      },
    },
  ],
  matchRounds: [
    {
      id: "cm-mr-1",
      title: {
        mr: "फेरी १: आकृती मोजणी सूत्रे",
        semi: "Round 1: Counting Formulas",
        en: "Round 1: Figure Formulas",
      },
      pairs: [
        { id: "cmp1", left: "त्रिकोण (n तळ भाग × H मजले)", rightLatex: "H \\times \\frac{n(n+1)}{2}" },
        { id: "cmp2", left: "क्रॉस चौरस (n छोटे भाग)", rightLatex: "2n\\text{ त्रिकोण}" },
        { id: "cmp3", left: "3×3 ग्रिडमधील चौरस", rightLatex: "9 + 4 + 1 = 14" },
        { id: "cmp4", left: "3×3 ग्रिडमधील 'फक्त आयत'", rightLatex: "36 - 14 = 22" },
      ],
    },
    {
      id: "cm-mr-2",
      title: {
        mr: "फेरी २: आरसा, पाणी व घडी नियम",
        semi: "Round 2: Mirror, Water & Folding",
        en: "Round 2: Reflections & Cuts",
      },
      pairs: [
        { id: "cmp5", left: "उभा आरसा (|) बदल", rightLatex: "\\text{डावी} \\leftrightarrow \\text{उजवी}" },
        { id: "cmp6", left: "जलप्रतिमा (—) घड्याळ (M > 30)", rightLatex: "17{:}90 - T" },
        { id: "cmp7", left: "आरशात समान मोठी अक्षरे", rightLatex: "11\\text{ (AHIMOTUVWXY)}" },
        { id: "cmp8", left: "पेपर अनफोल्ड क्रम", rightLatex: "\\text{शेवटची घडी आधी}" },
      ],
    },
  ],
};
