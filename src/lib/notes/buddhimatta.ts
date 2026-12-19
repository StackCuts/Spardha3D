import type { ChapterExamNote } from "@/lib/notes/types";

export const BUDDHIMATTA_EXAM_NOTES: ChapterExamNote[] = [
  {
    chapterId: "series",
    bookId: "buddhimatta",
    chapterNumber: 1,
    title: {
      mr: "संख्या व अक्षर मालिका — Δ₁/Δ₂ पायरी, n²±n, n³−n, चुकीचे पद व लयबद्ध गट",
      semi: "Number & Letter Series — Difference Ladder, Power Forms, Wrong Term & Cyclic Groups",
      en: "Number & Letter Series — Pattern Recognition & Quick Formulas",
    },
    weightageMarks: "3–6 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मधील सर्वाधिक गुण देणारा ३–६ प्रश्नांचा घटक",
      semi: "Top 3–6 question high-weightage topic in Police, Talathi TCS & MPSC Prelims",
      en: "Highest-frequency reasoning chapter across Police, Talathi TCS & MPSC Prelims",
    },
    blueprintSummary: {
      mr: "हळू वाढ दिसल्यास Δ₁ → Δ₂ पायरी काढा; 0,6,24,60,120 म्हणजे n³−n व 2,6,12,20 म्हणजे n²+n लक्षात ठेवा; चुकीच्या पदात दोन शेजारचे फरक बिघडतात; आणि लयबद्ध गटांत एकूण लांबी N मोजून समान भाग पाडा.",
      semi: "Compute Δ₁ → Δ₂ for gradual series, spot n²+n / n³−n benchmarks instantly, pinpoint wrong terms via two broken gaps, and slice cyclic blanks by total length N.",
      en: "Solve linear/quadratic series via difference ladders, memorize power templates, isolate faulty terms by double-gap breaks, and factor rhythmic letter strings.",
    },
    formulasAndShortcuts: [
      {
        id: "sr-ladder",
        title: {
          mr: "पायरी पद्धत (Δ₁ व दुहेरी फरक Δ₂)",
          semi: "First & Second Difference Ladder (Δ₁ → Δ₂)",
          en: "Two-Level Difference Ladder",
        },
        latex: "\\Delta_1 = T_{k+1} - T_k \\quad|\\quad \\Delta_2 = \\Delta_1(k+1) - \\Delta_1(k) = \\text{स्थिर}",
        note: {
          mr: "हळू वाढत्या ७०% मालिका पहिल्या किंवा दुसऱ्या फरकाच्या पायरीतच सुटतात.",
          semi: "70% of slow-growing series stabilize to a constant step at Δ₁ or Δ₂.",
          en: "Take differences until constant, then step back upward.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "sr-power",
        title: {
          mr: "वर्ग-घन साचे (n²+n, n²−1, n³−n)",
          semi: "Standard Power Templates (n²±n, n³−n)",
          en: "Benchmark Square & Cube Patterns",
        },
        latex: "n^2+n:\\; 2,6,12,20,30,42 \\quad|\\quad n^3-n:\\; 0,6,24,60,120,210",
        note: {
          mr: "2,6,12,20 किंवा 0,6,24,60 दिसताच थेट n²+n किंवा n³−n लावा — फरक काढायची गरज नाही!",
          semi: "Recognize 2,6,12,20,30 as n²+n and 0,6,24,60,120 as n³−n on sight.",
          en: "Instant landmark recognition avoids slow gap calculations.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "sr-cyclic",
        title: {
          mr: "लयबद्ध अक्षर गट नियम (एकूण लांबी N)",
          semi: "Cyclic Letter Series Total-Length Rule",
          en: "Block Partitioning for Letter Blanks",
        },
        latex: "N=12 \\Rightarrow 3\\times 4 \\text{ किंवा } 4\\times 3 \\quad|\\quad N=15 \\Rightarrow 3\\times 5 \\quad|\\quad N=16 \\Rightarrow 4\\times 4",
        note: {
          mr: "अक्षरे + '_' रिकाम्या जागा दोन्ही मिळून एकूण N मोजा आणि समान गटांत रेषा मारा.",
          semi: "Count blanks '_' included in N, slice evenly, and copy matching block columns.",
          en: "Include underscore slots when calculating total string length N.",
        },
        tag: "Concept",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "sr-m1",
        wrong: {
          mr: "2, 3, 5, 7, 11, 13 नंतर विषम संख्या समजून 15 उत्तर निवडणे",
          semi: "Picking 15 after 2, 3, 5, 7, 11, 13 by confusing primes with odd numbers",
          en: "Mistaking prime sequence for odd numbers and selecting 15",
        },
        right: {
          mr: "सुरुवात 2 ने असेल तर त्या मूळ संख्या (Primes) असतात; 13 नंतर 17 येते (15 मूळ नाही!).",
          semi: "2 is even, so 2,3,5,7,11,13 is Prime series — next term is 17 (not 15)!",
          en: "Presence of 2 signals primes; next prime after 13 is 17.",
        },
      },
      {
        id: "sr-m2",
        wrong: {
          mr: "a_ca_cab_... सारख्या मालिकेत फक्त अक्षरे मोजून गट पाडणे ('_' सोडून देणे)",
          semi: "Counting only visible letters while ignoring '_' blanks in cyclic group partitioning",
          en: "Omitting blank slots when finding total cyclic length N",
        },
        right: {
          mr: "अक्षरे आणि रिकाम्या जागा दोन्ही मिळून एकूण N मोजा (उदा. 8 अक्षरे + 4 रकाने = 12 ⇒ 3×4 गट).",
          semi: "Always include blank underscores in N (e.g., 8 letters + 4 blanks = 12 → 3×4 blocks).",
          en: "Always sum letters plus blanks before factoring into equal groups.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "sr-ex1",
        marksLabel: { mr: "MPSC / तलाठी टाइप", semi: "MPSC / Talathi Type", en: "MPSC / Talathi Type" },
        question: {
          mr: "5, 10, 17, 26, 39, 50 या मालिकेत चुकीचे पद (Wrong Term) कोणते व त्याजागी काय हवे?",
          semi: "Find the wrong number in 5, 10, 17, 26, 39, 50 and its correct replacement.",
          en: "Identify the wrong term in 5, 10, 17, 26, 39, 50.",
        },
        steps: [
          {
            text: {
              mr: "पायरी १: फरक काढा ⇒ +5, +7, +9, +13, +11.",
              semi: "Step 1: Consecutive differences = +5, +7, +9, +13, +11.",
              en: "Step 1: Compute adjacent differences: +5, +7, +9, +13, +11.",
            },
          },
          {
            text: {
              mr: "पायरी २: +5, +7, +9 नंतर +11 आणि +13 हवे होते (किंवा n²+1: 2²+1..7²+1); येथे 39 मुळे दोन्ही शेजारचे फरक बिघडले, म्हणून 39 ऐवजी 6²+1 = 37 हवे!",
              semi: "Step 2: Both gaps around 39 (+13, +11) deviate from +11, +13 (n²+1 rule: 6²+1 = 37).",
              en: "Step 2: Both neighbors of 39 break the odd-difference progression (+11, +13); 39 should be 37.",
            },
            latex: "6^2 + 1 = 37 \\neq 39 \\implies \\Delta = +11, +13 \\text{ बरोबर!}",
          },
        ],
        finalAnswer: { mr: "३९ चुकीचे (बरोबर ३७)", semi: "39 is wrong (Correct: 37)", en: "39 (should be 37)" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/series/",
  },
  {
    chapterId: "coding-decoding",
    bookId: "buddhimatta",
    chapterNumber: 2,
    title: {
      mr: "सांकेतिक भाषा (कोडिंग-डिकोडिंग) — EJOTY, 27 विरुद्ध नियम व चायनीज कोडिंग",
      semi: "Coding-Decoding — EJOTY, Sum=27 Opposites, Number Codes & Sentence Elimination",
      en: "Coding & Decoding — Positional Shifts, Opposites & Substitution Notes",
    },
    weightageMarks: "2–5 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये हमखास २ ते ५ प्रश्न येणारा स्कोअरिंग घटक",
      semi: "High-frequency 2–5 question scoring topic across Police, Talathi TCS & MPSC Prelims",
      en: "Guaranteed high-weightage reasoning topic across Maharashtra exams",
    },
    blueprintSummary: {
      mr: "EJOTY (5,10,15,20,25) वरून अक्षर क्रमांक व 27 − क्रमांक वरून विरुद्ध जोडी काढा; संख्या कोडमध्ये बेरीज / विरुद्ध बेरीज तपासा; आणि 'म्हणतात' प्रश्नात फक्त १ पाऊल पुढे जा.",
      semi: "Use EJOTY (5-10-15-20-25) for ranks, 27 − rank for opposites, Direct/Opposite sum for word numbers, and 1-step forward lookup for 'Called-As' traps.",
      en: "Memorize EJOTY and Sum=27 complements, verify forward/reverse-diagonal shifts, and solve sentence codes via common-word cancellation.",
    },
    formulasAndShortcuts: [
      {
        id: "cd-ejoty-27",
        title: {
          mr: "EJOTY व विरुद्ध जोडी नियम (Sum = 27)",
          semi: "EJOTY Anchors & Opposite Pair Complement",
          en: "Alphabet Ranks & Opposite Pairs",
        },
        latex: "\\text{EJOTY} = (5, 10, 15, 20, 25) \\quad|\\quad \\text{Opp Pos} = 27 - \\text{Pos}",
        note: {
          mr: "१३ विरुद्ध जोड्या: AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN.",
          semi: "13 pairs sum to 27: AZ, BY, CX, DW, EV, FU, GT, HS, IR, JQ, KP, LO, MN.",
          en: "Every opposite pair adds to 27 (e.g., H=8 ↔ S=19).",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "cd-num-code",
        title: {
          mr: "उलट क्रमांक / विरुद्ध अक्षर बेरीज ट्रिक",
          semi: "Opposite Rank Sum Shortcut",
          en: "Word Opposite-Sum Formula",
        },
        latex: "\\text{Opp Sum} = (27 \\times N) - \\text{Direct Sum}",
        note: {
          mr: "जसे GO = 7+15 = 22, तर विरुद्ध बेरीज = (27×2) − 22 = 54 − 22 = 32!",
          semi: "Quickly switch from direct rank sum to opposite sum using (27×letters) − Direct Sum.",
          en: "Switch to opposite-rank totals without looking up reverse positions individually.",
        },
        tag: "Shortcut",
        probability: "High",
      },
      {
        id: "cd-called-as",
        title: {
          mr: "'म्हणतात' (Called-As) १-पाऊल नियम",
          semi: "Called-As Single-Step Substitution",
          en: "Word Substitution One-Step Rule",
        },
        latex: "\\text{खरे उत्तर} \\xrightarrow{+1\\text{ पाऊल (म्हणतात)}} \\text{अंतिम कोड}",
        note: {
          mr: "नेहमी शेवटचा प्रश्न आधी वाचा, खरे उत्तर शोधा आणि फक्त १ पाऊल पुढे जा — साखळी पुढे वाचू नका!",
          semi: "Find factual answer first, then jump exactly 1 step forward in the substitution chain.",
          en: "Never chain past one 'is called' substitution.",
        },
        tag: "Concept",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "cd-m1",
        wrong: {
          mr: "विपरीत अक्षरासाठी २७ ऐवजी २६ मधून वजा करणे (उदा. 26 − 8 = 18 'R' घेणे)",
          semi: "Subtracting letter rank from 26 instead of 27 to find opposite letters",
          en: "Computing 26 − pos instead of 27 − pos for opposites",
        },
        right: {
          mr: "नेहमी 27 मधून वजा करा! कारण A=1 आणि Z=26 ची बेरीज 27 होते (H=8 ⇒ 27−8 = 19 = S).",
          semi: "Always subtract from 27 (e.g., H=8 ⇒ 27−8 = 19 = S)!",
          en: "Opposite ranks always sum to 27 (not 26).",
        },
      },
      {
        id: "cd-m2",
        wrong: {
          mr: "चायनीज कोडिंगमध्ये पहिला शब्द = पहिला कोड (स्थानानुसार) मानून टाकणे",
          semi: "Assuming positional 1-to-1 order in Sentence / Chinese coding",
          en: "Matching sentence words to codes purely by left-to-right order",
        },
        right: {
          mr: "चायनीज कोडिंगचा क्रम नेहमी उलट-सुलट असतो; दोन वाक्यांतील समान शब्द व समान कोड कापूनच उत्तर काढा!",
          semi: "Sentence codes are shuffled — match strictly by intersecting common words across two lines.",
          en: "Isolate common words and common codes across statements.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "cd-ex1",
        marksLabel: { mr: "पोलीस भरती / तलाठी टाइप", semi: "Police / Talathi Type", en: "Police / Talathi Type" },
        question: {
          mr: "जर A = 26, SUN = 27 असेल, तर 'CAT' ची किंमत किती होईल?",
          semi: "If A = 26 and SUN = 27 (opposite ranks), what is 'CAT'?",
          en: "If A = 26 and SUN = 27 (opposite ranks), find 'CAT'.",
        },
        steps: [
          {
            text: {
              mr: "पायरी १: C(3) + A(1) + T(20) = सरळ बेरीज 24.",
              semi: "Step 1: Direct Sum of CAT = 3 + 1 + 20 = 24.",
              en: "Step 1: Direct Sum = 3 + 1 + 20 = 24.",
            },
          },
          {
            text: {
              mr: "पायरी २: विरुद्ध बेरीज = (27 × 3) − 24 = 81 − 24 = 57! (किंवा X=24, Z=26, G=7 ⇒ 24+26+7 = 57).",
              semi: "Step 2: Opposite Sum = (27 × 3) − 24 = 81 − 24 = 57!",
              en: "Step 2: Opposite Sum = 81 − 24 = 57.",
            },
            latex: "\\text{CAT (Opp)} = (27 \\times 3) - (3 + 1 + 20) = 81 - 24 = 57",
          },
        ],
        finalAnswer: { mr: "५७", semi: "57", en: "57" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/coding-decoding/",
  },
  {
    chapterId: "blood-relations",
    bookId: "buddhimatta",
    chapterNumber: 3,
    title: {
      mr: "नातेसंबंध — पिढी चार्ट (+/−), 'माझ्या' पासून उलटे चालणे व सांकेतिक ΔG ट्रिक",
      semi: "Blood Relations — Tree Symbols, 'My' Reverse Anchor & Coded ΔG Notes",
      en: "Blood Relations — Family Trees, Pointing & Coded Elimination Notes",
    },
    weightageMarks: "2–4 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये हमखास २ ते ४ प्रश्न येणारा घटक",
      semi: "Guaranteed 2–4 marks across Police Bharti, Talathi TCS & MPSC Combine",
      en: "High-accuracy 2–4 question topic across Maharashtra exams",
    },
    blueprintSummary: {
      mr: "पुरुष (+), स्त्री (−), पती-पत्नी (⇔) चिन्हे वापरा; फोटो प्रश्नात 'माझ्या / मी' पासून तुकडा जोडा; सांकेतिक नात्यांत लिंग + पिढी फरक ΔG मोजून ३ पर्याय बाद करा; आणि 'A चे B शी' मध्ये नेहमी A चे उत्तर द्या.",
      semi: "Draw trees with (+/−/⇔), break pointing clues at 'Me/My', eliminate coded options via Target Gender + ΔG sum, and answer for the person before 'चे/ची'.",
      en: "Standardize gender/generation symbols, split dialogue clues at 'Me', prune coded choices with ΔG, and avoid subject-reversal.",
    },
    formulasAndShortcuts: [
      {
        id: "br-symbols",
        title: {
          mr: "पिढी चार्ट व मराठी शब्द फरक",
          semi: "Tree Notation & Marathi Kinship Pairs",
          en: "Tree Symbols & Key Kinship Distinctions",
        },
        latex: "\\begin{gathered} (+) = \\text{पुरुष} \\;|\\; (-) = \\text{स्त्री} \\;|\\; \\Leftrightarrow = \\text{पती-पत्नी} \\\\[4pt] \\text{भाऊ} \\to \\text{पुतण्या},\\; \\text{बहीण} \\to \\text{भाचा} \\end{gathered}",
        note: {
          mr: "भावाचा मुलगा = पुतण्या आणि बहिणीचा मुलगा = भाचा; तसेच मुलाची पत्नी = सून आणि मुलीचा पती = जावई.",
          semi: "Brother's son = पुतण्या | Sister's son = भाचा | Son's wife = सून | Daughter's husband = जावई.",
          en: "Keep paternal (पुतण्या/काका) and maternal (भाचा/मामा) terms strictly separated.",
        },
        tag: "Concept",
        probability: "Sure-Shot",
      },
      {
        id: "br-delta-g",
        title: {
          mr: "सांकेतिक नाते ΔG पिढी बाद ट्रिक",
          semi: "Coded Relation Generation Delta (ΔG) Rule",
          en: "Generation Gap Elimination Formula",
        },
        latex: "\\begin{gathered} \\Delta G(\\text{वडील/आई})=+1 \\\\[4pt] \\Delta G(\\text{भाऊ/पत्नी})=0,\\; \\Delta G(\\text{मुलगा})=-1 \\end{gathered}",
        note: {
          mr: "आजोबांसाठी ΔG = +2 व पुरुष (+), तर वडिलांसाठी ΔG = +1 व पुरुष (+) हवा — लगेच ३ पर्याय बाद होतात!",
          semi: "Match Target Gender first, then check cumulative ΔG (+2 for Grandfather, +1 for Father, 0 for Sibling).",
          en: "Target gender + ΔG sum eliminates 3 wrong options before drawing a tree.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "br-who-to-whom",
        title: {
          mr: "'A चे B शी नाते?' — A उत्तर नियम",
          semi: "'How is A related to B?' Subject-First Rule",
          en: "Preventing Answer Reversal ('A चे B शी')",
        },
        latex: "\\begin{gathered} \\text{A चे B शी नाते?} \\\\[4pt] \\implies \\text{B हा A ला काय म्हणतो? (उत्तर = A)} \\end{gathered}",
        note: {
          mr: "'चे / ची' आधी जे नाव असेल, त्याचे नाते सांगा — काका व पुतण्या उलट होऊ देऊ नका!",
          semi: "Always label the first person ('A') from B's viewpoint — never swap Uncle and Nephew!",
          en: "Output the role of A relative to B, never the reverse.",
        },
        tag: "Formula",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "br-m1",
        wrong: {
          mr: "नावावरून (किरण, सोनू, ज्योती) किंवा 'A हा B चा भाऊ' वरून B चे लिंग गृहीत धरणे",
          semi: "Assuming gender from names or assuming B's gender from 'A is brother of B'",
          en: "Inferring unstated gender from names or one-sided brother/sister clues",
        },
        right: {
          mr: "फक्त स्पष्ट शब्दांवरूनच (+)/(−) ठरवा; लिंग न दिल्यास उत्तर 'भाऊ किंवा बहीण / ठरवता येत नाही' निवडा.",
          semi: "Only explicit words like father/mother/husband/wife lock gender; otherwise mark Cannot Be Determined.",
          en: "Assign gender strictly from explicit kinship words.",
        },
      },
      {
        id: "br-m2",
        wrong: {
          mr: "'A चे B शी नाते काय?' मध्ये चुकून B चे नाते (उलटे उत्तर) टिक करणे",
          semi: "Answering B's relation to A instead of A's relation to B",
          en: "Reversing subject and object in 'How is A related to B?'",
        },
        right: {
          mr: "नेहमी 'चे/ची' पूर्वीच्या व्यक्तीवर (A वर) बोट ठेवा आणि त्याचेच नाते निवडा.",
          semi: "Always answer what the first person (before 'चे/ची') is to the second person.",
          en: "Anchor on the person preceding 'चे/ची' (A).",
        },
      },
    ],
    solvedExamples: [
      {
        id: "br-ex1",
        marksLabel: { mr: "तलाठी / पोलीस टाइप", semi: "Talathi / Police Type", en: "Talathi / Police Type" },
        question: {
          mr: "P @ Q म्हणजे P हे Q चे वडील (+1), P % Q म्हणजे P हा Q चा भाऊ (0). तर 'X @ Y % Z' मध्ये X हे Z चे कोण?",
          semi: "If @ = Father (+1) and % = Brother (0), how is X related to Z in 'X @ Y % Z'?",
          en: "If @ is Father (+1) and % is Brother (0), find X's relation to Z in 'X @ Y % Z'.",
        },
        steps: [
          {
            text: {
              mr: "पायरी १: X(+) हे Y चे वडील आहेत (+1) आणि Y(+) हा Z चा भाऊ आहे (0).",
              semi: "Step 1: X(+) is Father of Y (+1), and Y(+) is Brother of Z (0).",
              en: "Step 1: X(+) is father of Y (+1); Y(+) is brother of Z (0).",
            },
          },
          {
            text: {
              mr: "पायरी २: एकूण ΔG = +1 + 0 = +1 आणि X पुरुष (+) असल्याने X हे Z चे 'वडील' आहेत!",
              semi: "Step 2: Total ΔG = +1 + 0 = +1 with X Male (+) ⇒ X is Father of Z!",
              en: "Step 2: Total ΔG = +1 and X is male ⇒ X is Z's Father.",
            },
            latex: "\\begin{gathered} \\Delta G = (+1) + (0) = +1 \\\\[4pt] X(+) \\implies \\text{X हे Z चे वडील} \\end{gathered}",
          },
        ],
        finalAnswer: { mr: "वडील", semi: "वडील (Father)", en: "Father" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/blood-relations/",
  },
  {
    chapterId: "direction-sense",
    bookId: "buddhimatta",
    chapterNumber: 4,
    title: {
      mr: "दिशा व अंतर — L-R कॅन्सल, त्रिकुटे व सावली ट्रिक",
      semi: "Direction Sense — Turns, Triplets & Sun Shadow Notes",
      en: "Direction & Distance Sense — Formulas & Exam Traps",
    },
    weightageMarks: "2–4 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये हमखास २–३ प्रश्न येणारा घटक",
      semi: "Guaranteed 2–3 visual reasoning marks in Police Bharti, TCS & MPSC Prelims",
      en: "Consistent 2–3 question scoring topic in Police, Talathi & MPSC Prelims",
    },
    blueprintSummary: {
      mr: "फक्त तोंडाची दिशा विचारल्यास L व R जोडे कापा; अंतर विचारल्यास N−S व E−W वजा करून (3-4-5, 5-12-13, 8-15-17) त्रिकुटाने ३ सेकंदांत कर्ण काढा.",
      semi: "Cancel Left-Right turns for final direction, or reduce ΔN−S & ΔE−W into Pythagoras triplets for shortest distance.",
      en: "Cancel L-R pairs for direction, apply Pythagoras triplets for shortest path, and remember Morning=West shadow.",
    },
    formulasAndShortcuts: [
      {
        id: "ds-turns",
        title: {
          mr: "उजवे-डावे वळण व कोन नियम (L-R Cancel)",
          semi: "Turn Cancellation & Signed Angle Formula",
          en: "Left-Right & Net Angular Turn Rules",
        },
        latex: "\\begin{gathered} 1\\text{L}+1\\text{R}=0,\\; 2\\text{R}=\\text{Opp},\\; 4\\text{R}=\\text{Same} \\\\ \\theta_{\\text{net}} = \\Sigma\\text{CW} - \\Sigma\\text{ACW} \\end{gathered}",
        note: {
          mr: "Right = +९०° (CW), Left = −९०° (ACW). ४५° म्हणजे १ उपदिशा पुढे/मागे.",
          semi: "Every 45° step equals 1 sub-direction sector (N ↔ NE ↔ E ...).",
          en: "Each 45° shift moves one sector around the 8-point compass.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "ds-pyth",
        title: {
          mr: "किमान सरळ अंतर व पायथागोरस त्रिकुटे",
          semi: "Shortest Distance & Golden Exam Triplets",
          en: "Shortest Displacement & Pythagoras Triplets",
        },
        latex: "\\begin{gathered} d = \\sqrt{(\\Delta N\\text{-}S)^2 + (\\Delta E\\text{-}W)^2} \\\\ (3,4,5),\\;(6,8,10),\\;(5,12,13),\\;(8,15,17) \\end{gathered}",
        note: {
          mr: "उत्तर व दक्षिण नेहमी परस्परांतून वजा करा; तसेच पूर्व व पश्चिम वजा करून राहिलेले X आणि Y घ्या.",
          semi: "Always cancel opposite axes (N vs S, E vs W) before applying the triplet.",
          en: "Cancel North vs South and East vs West first, then apply Pythagoras.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "ds-shadow",
        title: {
          mr: "सूर्योदय व सूर्यास्त सावली चार्ट",
          semi: "Sunrise & Sunset Shadow Orientation",
          en: "Morning vs Evening Shadow Rules",
        },
        latex: "\\begin{gathered} \\text{Morning: } L\\to N,\\; R\\to S \\;(\\text{Shadow W}) \\\\ \\text{Evening: } L\\to S,\\; R\\to N \\;(\\text{Shadow E}) \\end{gathered}",
        note: {
          mr: "सकाळी सूर्य पूर्वेला असल्याने सावली नेहमी पश्चिमेस; संध्याकाळी सूर्य पश्चिमेला असल्याने सावली नेहमी पूर्वेस!",
          semi: "Morning shadows fall West; evening shadows fall East — regardless of facing!",
          en: "Morning = West shadow; Evening = East shadow.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "ds-m1",
        wrong: {
          mr: "'शेवटच्या बिंदूपासून प्रारंभ बिंदू कोणत्या दिशेला?' विचारल्यास प्रारंभपासूनचीच दिशा लिहिणे",
          semi: "Answering Start → End direction when question asks End → Start direction",
          en: "Confusing 'from starting point' with 'relative to ending point'",
        },
        right: {
          mr: "प्रारंभ ते शेवट 'ईशान्य (NE)' असेल तर 'शेवटपासून प्रारंभ' ठीक उलट म्हणजे 'नैऋत्य (SW)' असतो!",
          semi: "If End is NE from Start, then Start is SW (exact opposite) from End!",
          en: "Flip the final direction (NE ↔ SW, N ↔ S) whenever measured back from End to Start.",
        },
      },
      {
        id: "ds-m2",
        wrong: {
          mr: "३:०० वाजता मिनिट काटाही पूर्वेकडे मानणे (जेव्हा १२ = उत्तर दिले असते)",
          semi: "Assuming minute hand also points East at 3:00 sharp",
          en: "Mixing up Hour hand vs Minute hand direction at exact o'clock times",
        },
        right: {
          mr: "ठीक ३:०० वाजता तास काटा ३ (पूर्व) वर पण मिनिट काटा १२ (उत्तर) वरच असतो — विचारलेला काटा नीट वाचा!",
          semi: "At 3:00 sharp, Hour hand points East (3), Minute hand points North (12).",
          en: "Verify whether the question asks about the Hour hand or the Minute hand.",
        },
      },
      {
        id: "ds-m3",
        wrong: {
          mr: "'सकाळी रामची सावली श्यामच्या उजवीकडे पडली' म्हणजे रामचे तोंड दक्षिण मानणे",
          semi: "Applying the Left/Right shadow rule to the person casting the shadow instead of the observer",
          en: "Assigning facing direction to the shadow owner instead of the Left/Right observer",
        },
        right: {
          mr: "सावली ज्याच्या डाव्या/उजव्या बाजूला पडते (श्यामच्या), त्याचे तोंड दक्षिण; समोरचा राम उत्तर दिशेला पाहत असतो!",
          semi: "The observer whose Right sees West shadow (Shyam) faces South; Ram opposite him faces North.",
          en: "Check whose Left/Right sees the shadow first; the opposite friend faces the opposite direction.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "ds-ex1",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "सुनीता उत्तरेला १० मी गेली, नंतर उजवीकडे ६ मी गेली व पुन्हा उजवीकडे २ मी चालली. तर ती मूळ जागेपासून किती अंतरावर व कोणत्या दिशेला आहे?",
          semi: "Walks 10m N, right 6m E, right 2m S. Shortest distance & direction from start?",
          en: "Sunita walks 10m N, 6m E, and 2m S. Find distance and direction from start.",
        },
        steps: [
          {
            text: {
              mr: "निव्वळ उत्तर = 10 − 2 = 8 मी; निव्वळ पूर्व = 6 मी.",
              semi: "Net North = 10 − 2 = 8m; Net East = 6m.",
              en: "Net N = 8m, Net E = 6m.",
            },
          },
          {
            text: {
              mr: "त्रिकुट (6, 8, 10) ⇒ अंतर = √(8² + 6²) = 10 मी, दिशा = उत्तर-पूर्व (ईशान्य).",
              semi: "Triplet (6, 8, 10) ⇒ 10 m, Direction = North-East (NE).",
              en: "Distance = √(64+36) = 10 m North-East.",
            },
            latex: "\\sqrt{8^2+6^2} = 10\\text{ m (NE)}",
          },
        ],
        finalAnswer: { mr: "१० मीटर (ईशान्य)", semi: "10 m (North-East)", en: "10 m (North-East)" },
      },
      {
        id: "ds-ex2",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "एका सकाळी कबीर व रोहन समोरासमोर बोलत उभे असताना रोहनची सावली कबीरच्या ठीक डावीकडे पडली, तर रोहनचे तोंड कोणत्या दिशेला आहे?",
          semi: "At sunrise, Rohan's shadow falls strictly to Kabir's LEFT. Which way is Rohan facing?",
          en: "One morning Rohan's shadow falls directly to Kabir's left. Which way does Rohan face?",
        },
        steps: [
          {
            text: {
              mr: "सकाळी सावली नेहमी पश्चिमेला असते. ती कबीरच्या डावीकडे म्हणजे कबीरची डावी बाजू = पश्चिम ⇒ कबीरचे तोंड उत्तर (N).",
              semi: "Morning shadow = West = Kabir's LEFT ⇒ Kabir faces North.",
              en: "Morning Left Shadow means Kabir faces North.",
            },
          },
          {
            text: {
              mr: "दोघे समोरासमोर असल्याने रोहनचे तोंड कबीरच्या विरुद्ध म्हणजे दक्षिण (South) दिशेला असेल!",
              semi: "Since they face each other, Rohan faces opposite = South!",
              en: "Facing each other means Rohan faces South!",
            },
          },
        ],
        finalAnswer: { mr: "दक्षिण (South)", semi: "दक्षिण (South)", en: "South" },
      },
      {
        id: "ds-ex3",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "दक्षिणेकडे तोंड असलेला एक अधिकारी प्रथम ९०° घड्याळाच्या उलट दिशेने (ACW) आणि नंतर १३५° घड्याळाच्या दिशेने (CW) वळतो, तर आता त्याचे तोंड कोठे आहे?",
          semi: "Facing South, turns 90° ACW then 135° CW. Final facing direction?",
          en: "An officer facing South turns 90° ACW and then 135° CW. Final direction?",
        },
        steps: [
          {
            text: {
              mr: "निव्वळ कोन = +135° (CW) − 90° (ACW) = +45° (CW).",
              semi: "Net turn = +135° (CW) − 90° (ACW) = +45° (CW).",
              en: "Net turn = 135° − 90° = +45° CW.",
            },
            latex: "+135^{\\circ} - 90^{\\circ} = +45^{\\circ}\\text{ (CW)}",
          },
          {
            text: {
              mr: "दक्षिणेपासून ४५° घड्याळाच्या दिशेने (CW) वळल्यास नैऋत्य (South-West) दिशा मिळते.",
              semi: "Rotating 45° CW from South lands cleanly on South-West (SW).",
              en: "45° clockwise from South is South-West (SW).",
            },
          },
        ],
        finalAnswer: { mr: "नैऋत्य (South-West)", semi: "नैऋत्य (South-West)", en: "South-West (SW)" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/direction-sense/",
  },
  {
    chapterId: "clock-calendar",
    bookId: "buddhimatta",
    chapterNumber: 5,
    title: {
      mr: "घड्याळ व दिनदर्शिका — कोन, आरसा, लीप व विषम दिवस",
      semi: "Clock & Calendar — Angle, Mirror, Leap Trap & Odd Days",
      en: "Clocks & Calendars — Angles, Reflections & Odd-Day Tricks",
    },
    weightageMarks: "2–4 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये प्रत्येक पेपरमध्ये हमखास येणारा घटक",
      semi: "Repeated in almost every Police Bharti, Talathi TCS & MPSC Prelims paper",
      en: "Top high-frequency reasoning chapter across Police, Talathi & MPSC Prelims",
    },
    blueprintSummary: {
      mr: "घड्याळातील कोनासाठी |30H − 5.5M|, आरशासाठी 11:60 − T, तर कॅलेंडरसाठी 100/200/300/400 = 5/3/1/0 विषम दिवस नियम ५ सेकंदांत अचूक उत्तर देतो.",
      semi: "Memorize |30H − 5.5M| for clock angles, 11:60 − T for mirror time, and 5-3-1-0 odd days for exact calendar weekdays.",
      en: "Combine |30H − 5.5M| for hands, 11:60 − T for mirror time, and 5-3-1-0 century odd days for instant solutions.",
    },
    formulasAndShortcuts: [
      {
        id: "cc-angle",
        title: {
          mr: "दोन्ही काट्यांमधील कोन (Clock Angle Formula)",
          semi: "Angle Between Hour & Minute Hands",
          en: "Clock Hands Angle Formula",
        },
        latex: "\\theta = \\left|30H - \\frac{11}{2}M\\right| = |30H - 5.5M|",
        note: {
          mr: "उत्तर १८०° पेक्षा जास्त आल्यास लहान (आतील) कोनासाठी ३६०° मधून वजा करा.",
          semi: "If θ > 180°, compute 360° − θ to get the smaller interior angle.",
          en: "If θ exceeds 180°, subtract from 360° for the smaller angle.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "cc-mirror-water",
        title: {
          mr: "आरसा व जलप्रतिमा ट्रिक (Mirror & Water Time)",
          semi: "Vertical Mirror & Water Reflection Tricks",
          en: "Mirror & Water Clock Subtraction",
        },
        latex: "\\begin{gathered} \\text{Mirror} = 11{:}60 - T \\;\\; (23{:}60\\text{ at }12\\text{:}xx) \\\\ \\text{Water} = 18{:}30 - T \\;\\; (17{:}90\\text{ if }M>30) \\end{gathered}",
        note: {
          mr: "जलप्रतिमेमध्ये मिनिटे ३० पेक्षा जास्त असतील तर १८:३० ऐवजी १७:९० मधून वजा करा.",
          semi: "For Water image, use 17:90 − T whenever minutes M > 30.",
          en: "For Water time when M > 30, subtract from 17:90 instead of 18:30.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "cc-overlaps",
        title: {
          mr: "१२ तास व २४ तासांतील संयोग (0°, 180°, 90°)",
          semi: "Coincide, Opposite & Right-Angle Counts",
          en: "Special Clock Hand Alignments",
        },
        latex: "\\begin{gathered} 12\\text{h: } 0^{\\circ}=11,\\; 180^{\\circ}=11,\\; 90^{\\circ}=22 \\\\ 24\\text{h: } 0^{\\circ}=22,\\; 180^{\\circ}=22,\\; 90^{\\circ}=44 \\end{gathered}",
        note: {
          mr: "११ ते १ मध्ये ०° फक्त १२ ला होतो आणि ५ ते ७ मध्ये १८०° फक्त ६ ला होतो.",
          semi: "0° misses 1 cycle between 11–1; 180° misses 1 cycle between 5–7.",
          en: "Hands overlap once every 65 5/11 minutes — giving 11 times in 12 hours.",
        },
        tag: "Concept",
        probability: "High",
      },
      {
        id: "cc-odd-days",
        title: {
          mr: "शतक विषम दिवस व कॅलेंडर पुनरावृत्ती नियम",
          semi: "Century Odd Days (5-3-1-0) & Calendar Repeat (+28/+6/+11)",
          en: "Century Odd Days & Calendar Repeat Shortcuts",
        },
        latex: "\\begin{gathered} 100\\text{y}=5,\\;200\\text{y}=3,\\;300\\text{y}=1,\\;400\\text{y}=0 \\\\ \\text{Rem }0\\to+28,\\;1\\to+6,\\;2/3\\to+11 \\end{gathered}",
        note: {
          mr: "शतक वर्ष (१९००, २१००) लीप तपासण्यासाठी ४०० ने भाग जातो का ते पहा.",
          semi: "Century year (1900, 2100) is Leap ONLY if divisible by 400.",
          en: "Century years ending in 00 must divide by 400 to count as leap years.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "cc-m1",
        wrong: {
          mr: "३ वाजून १५ मिनिटांनी तास काटा ३ वर व मिनिट काटा ३ वर मानून कोन ०° काढणे",
          semi: "Assuming angle is 0° at 3:15 because both seem to point at 3",
          en: "Marking 0° at 3:15, 6:30, or 9:45",
        },
        right: {
          mr: "१५ मिनिटांत तास काटा ७.५° पुढे सरकतो! नेहमी |30H − 5.5M| = |90 − 82.5| = 7.5° सूत्र वापरा.",
          semi: "Hour hand shifts 0.5° per minute → at 3:15 angle is |90 − 82.5| = 7.5°!",
          en: "Always compute |30H − 5.5M|; at 3:15 it equals 7.5°.",
        },
      },
      {
        id: "cc-m2",
        wrong: {
          mr: "१९०० ला ४ ने भाग जातो म्हणून १९०० हे लीप वर्ष मानणे",
          semi: "Treating 1900 or 2100 as Leap Years since they divide by 4",
          en: "Treating century year 1900 as a Leap Year (÷ 4)",
        },
        right: {
          mr: "शतक वर्ष (शेवटी 00) फक्त ४०० ने भाग गेल्यासच लीप असते (२००० लीप, १९०० साधे वर्ष!).",
          semi: "Divide century years by 400: 1900 % 400 ≠ 0 (Ordinary), 2000 % 400 = 0 (Leap).",
          en: "Divide century years by 400: 1900 is Ordinary (28 days in Feb).",
        },
      },
      {
        id: "cc-m3",
        wrong: {
          mr: "१२:४० ची आरसा प्रतिमा काढताना ११:६० मधून थेट वजा करण्याचा प्रयत्न करणे",
          semi: "Subtracting 12:40 directly from 11:60 and getting negative hours",
          en: "Using 11:60 − 12:40 directly for 12:xx times",
        },
        right: {
          mr: "१२ वाजल्यावर १२ म्हणजे ०० मानून ११:६० − ०:४० = ११:२० (किंवा २३:६० − १२:४० = ११:२०) काढा.",
          semi: "For 12:xx, use 23:60 − 12:40 = 11:20 (treat 12 as 00).",
          en: "Subtract from 23:60 whenever time is between 12:00 and 12:59.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "cc-ex1",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "घड्याळात ७ वाजून २० मिनिटे झाली असताना दोन्ही काट्यांमध्ये किती अंशाचा कोन असेल?",
          semi: "७:२० वाजता घड्याळाच्या तास व मिनिट काट्यात किती अंशाचा कोन होईल?",
          en: "Find the angle between the hour and minute hands at 7:20.",
        },
        steps: [
          {
            text: {
              mr: "पद्धत १ (बेसिक मांडणी): तास काटा ७ वरून पुढे = 7×30 + 20×0.5 = 220°. मिनिट काटा = 20×6 = 120°.",
              semi: "Method 1 (Basic): Hour hand = 210° + 10° = 220°; Minute hand = 20 × 6° = 120°.",
              en: "Method 1 (Basic): Hour hand position = 220°, Minute hand = 120°.",
            },
          },
          {
            text: {
              mr: "पद्धत २ (सूत्र ट्रिक): θ = |30(7) − 5.5(20)| = |210 − 110| = 100°.",
              semi: "Method 2 (Shortcut): θ = |30(7) − 5.5(20)| = |210 − 110| = 100°.",
              en: "Method 2 (Shortcut): |30(7) − 5.5(20)| = |210 − 110| = 100°.",
            },
            latex: "|210 - 110| = 100^{\\circ}",
          },
        ],
        finalAnswer: { mr: "१००°", semi: "100°", en: "100°" },
      },
      {
        id: "cc-ex2",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "जर २ ऑक्टोबर २००१ रोजी मंगळवार होता, तर २ ऑक्टोबर २००५ रोजी कोणता वार असेल?",
          semi: "2 Oct 2001 = मंगळवार, तर 2 Oct 2005 रोजी कोणता वार असेल?",
          en: "If 2 October 2001 was Tuesday, what day was 2 October 2005?",
        },
        steps: [
          {
            text: {
              mr: "पद्धत १ (बेसिक): २००२ (+१), २००३ (+१), २००४ लीप असल्यामुळे फेब्रुवारी २९ पार होतो म्हणून (+२), २००५ (+१).",
              semi: "Method 1 (Basic): 2002(+1), 2003(+1), 2004(+2 since Feb 29 lies between), 2005(+1).",
              en: "Method 1: Add +1 for normal years 2002, 2003, 2005 and +2 for leap year 2004.",
            },
          },
          {
            text: {
              mr: "पद्धत २ (विषम दिवस बेरीज): १ + १ + २ + १ = ५ दिवस पुढे. मंगळवार + ५ = रविवार!",
              semi: "Method 2 (Odd-Days): 1 + 1 + 2 + 1 = +5 days → Tuesday + 5 = Sunday!",
              en: "Method 2: Total +5 odd days → Tuesday + 5 = Sunday!",
            },
          },
        ],
        finalAnswer: { mr: "रविवार (Sunday)", semi: "रविवार (Sunday)", en: "Sunday" },
      },
      {
        id: "cc-ex3",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "१५ ऑगस्ट १९४७ रोजी कोणता वार होता?",
          semi: "15 August 1947 रोजी कोणता वार होता ते काढा.",
          en: "What day of the week was 15 August 1947?",
        },
        steps: [
          {
            text: {
              mr: "पूर्ण वर्षे १९४६ = १६००(०) + ३००(१) + ४६ वर्षे [११ लीप + ३५ साधे = ५७ ≡ १ विषम दिवस]. एकूण वर्षे = २.",
              semi: "Completed 1946 yrs = 1600(0) + 300(1) + 46 yrs (11L + 35O = 57 ≡ 1) → 2 odd days.",
              en: "Completed 1946 yrs give 0 + 1 + 1 = 2 odd days.",
            },
          },
          {
            text: {
              mr: "१९४७ चे महिने Jan..Jul (३+०+३+२+३+२+३ = १६ ≡ २) + १५ ऑगस्ट (१५ ≡ १) ⇒ एकूण = २ + २ + १ = ५ ≡ शुक्रवार!",
              semi: "Jan–Jul 1947 (16 ≡ 2) + 15 Aug (1) ⇒ Total = 2 + 2 + 1 = 5 (Friday)!",
              en: "Jan–Jul (2) + 15 Aug (1) + 2 = 5 odd days ⇒ Friday!",
            },
            latex: "0 + 1 + 1 + 2 + 1 = 5 \\implies \\text{Friday}",
          },
        ],
        finalAnswer: { mr: "शुक्रवार (Friday)", semi: "शुक्रवार (Friday)", en: "Friday" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/clock-calendar/",
  },
  {
    chapterId: "seating-ranking",
    bookId: "buddhimatta",
    chapterNumber: 6,
    title: {
      mr: "क्रमवारी व बैठक व्यवस्था — L+R−1, अदलाबदल, किमान Overlap व वर्तुळ नियम",
      semi: "Ranking & Seating — L+R−1, Swap, Max/Min Overlap & Circular Direction Notes",
      en: "Order, Ranking & Seating — Formulas & Clause Rules",
    },
    weightageMarks: "3–5 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये हमखास ३ ते ५ गुण देणारा घटक",
      semi: "Guaranteed 3–5 scoring marks across Police, Talathi TCS & MPSC Prelims",
      en: "Essential 3–5 question scoring topic in Maharashtra exams",
    },
    blueprintSummary: {
      mr: "एकूण मुले = L + R − 1 आणि उलट रँक = (T − L) + 1 वापरा; अदलाबदलीत एकूण = नवीन(A) + जुनी(B) − 1 लावा; केंद्राकडे तोंड असल्यास उजवी बाजू Anti-clockwise (↺) ठेवा; आणि 'जो (Who)' नेहमी जवळच्या २ऱ्या व्यक्तीला जोडा.",
      semi: "Use T = L+R−1 & R = T−L+1; Swap T = New(A)+Old(B)−1; Max vs Min = L+R+M vs L+R−M−2; Center-facing Right = Anti-CW; and 'Who (जो)' binds to the 2nd person.",
      en: "Apply row rank/swap invariants, Max vs Min overlap checks, inward/outward rotational directions, and Who/And clause binding.",
    },
    formulasAndShortcuts: [
      {
        id: "sk-total-rank",
        title: {
          mr: "रांग क्रमवारी व उलट क्रमांक सूत्र",
          semi: "Row Total & Reverse Rank Formula",
          en: "Total Row Count & Opposite Rank",
        },
        latex: "T = L + R - 1 \\quad|\\quad R = T - L + 1",
        note: {
          mr: "टोटलमधून रँक वजा केल्यानंतर +1 करायला कधीच विसरू नका!",
          semi: "Always add +1 after subtracting a rank from total T.",
          en: "Remember +1 when solving for one end's rank from total.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "sk-swap-overlap",
        title: {
          mr: "जागा अदलाबदल (Swap) व कमाल-किमान (Max vs Min)",
          semi: "Swap Trick & Max vs Min Overlap Formulas",
          en: "Position Interchange & Overlap Capacity",
        },
        latex: "\\begin{gathered} T_{\\text{swap}} = L_{\\text{new}} + R_{\\text{old}} - 1 \\\\[4pt] \\text{Min} = L + R - M - 2 \\end{gathered}",
        note: {
          mr: "Overlap किमान सूत्र फक्त तेव्हाच वैध असते जेव्हा मधली संख्या M < min(L, R) − 1 असेल.",
          semi: "Overlap Minimum applies ONLY when M < min(L, R) − 1.",
          en: "Verify M < min(L, R) − 1 before computing overlap minimum.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "sk-circle-who",
        title: {
          mr: "वर्तुळ दिशा (Inward) व 'जो (Who)' vs 'आणि (And)'",
          semi: "Inward Circle Directions & Who/And Rule",
          en: "Circular Rotation & Clause Connectors",
        },
        latex: "\\text{Inward: Right}=\\circlearrowleft,\\; \\text{Left}=\\circlearrowright \\quad|\\quad \\text{जो (Who)}\\to \\text{जवळचा २रा}",
        note: {
          mr: "केंद्राकडे तोंड असताना नेहमी ६ वाजताच्या खालच्या आसनापासून सुरुवात करा म्हणजे हात जुळतात!",
          semi: "Start inward circles at the bottom (6 o'clock) seat so Left/Right match your hands!",
          en: "Anchor inward circular puzzles at the bottom seat.",
        },
        tag: "Concept",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "sk-m1",
        wrong: {
          mr: "४५ मुलांच्या रांगेत वरून १६ वा असल्यास खालून क्रमांक ४५ − १६ = २९ टिक करणे",
          semi: "Computing 45 − 16 = 29 without adding +1 for opposite-end rank",
          en: "Forgetting +1 when subtracting known rank from total",
        },
        right: {
          mr: "नेहमी (४५ − १६) + १ = ३० टिक करा! कारण वजाबाकीत त्या मुलाची स्वतःची जागा निघून जाते.",
          semi: "Always add +1: (45 − 16) + 1 = 30th!",
          en: "Correct rank is (T − Known) + 1 = 30.",
        },
      },
      {
        id: "sk-m2",
        wrong: {
          mr: "'A हा B च्या डावीकडे आहे, जो C शेजारी बसलाय' यामध्ये 'जो' A साठी घेणे",
          semi: "Binding 'Who (जो)' to the first subject A instead of the adjacent B",
          en: "Connecting 'who' clauses back to the first person instead of the nearest noun",
        },
        right: {
          mr: "'जो / ज्याच्या (Who)' नेहमी जवळच्या २ऱ्या व्यक्तीसाठी (B) असतो; 'आणि / परंतु (And)' १ल्या व्यक्तीसाठी (A) असतो.",
          semi: "'Who' binds to nearest 2nd person (B); 'And/But' binds to 1st person (A).",
          en: "Bind 'who' to B and 'and' to A.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "sk-ex1",
        marksLabel: { mr: "तलाठी / MPSC टाइप", semi: "Talathi / MPSC Type", en: "Talathi / MPSC Type" },
        question: {
          mr: "राम डावीकडून १० वा व श्याम उजवीकडून १५ वा आहे. जागा बदलल्यास राम डावीकडून १८ वा होतो, तर एकूण मुले व श्यामची नवीन जागा किती?",
          semi: "Ram=10L, Shyam=15R. After swap Ram=18L. Find Total and Shyam's new right rank.",
          en: "Ram=10L, Shyam=15R; after swap Ram=18L. Find Total and Shyam's new rank.",
        },
        steps: [
          {
            text: {
              mr: "पायरी १: एकूण T = राम(नवीन १८) + श्याम(जुनी १५) − १ = ३२ मुले.",
              semi: "Step 1: Total T = Ram(New 18) + Shyam(Old 15) − 1 = 32.",
              en: "Step 1: Total = 18 + 15 − 1 = 32.",
            },
          },
          {
            text: {
              mr: "पायरी २: राम १० वरून १८ (+८ वाढला), म्हणून श्याम १५ + ८ = २३ वा (उजवीकडून)!",
              semi: "Step 2: Ram shifted +8 (10→18), so Shyam shifts +8 → 15 + 8 = 23rd from right!",
              en: "Step 2: Shyam's new right rank = 15 + 8 = 23.",
            },
            latex: "T = 18 + 15 - 1 = 32 \\quad|\\quad R_{\\text{new}} = 15 + (18 - 10) = 23",
          },
        ],
        finalAnswer: { mr: "एकूण ३२, श्याम २३ वा", semi: "Total 32, Shyam 23rd", en: "32 students; 23rd" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/seating-ranking/",
  },
  {
    chapterId: "cubes-dice",
    bookId: "buddhimatta",
    chapterNumber: 7,
    title: {
      mr: "ठोकळे व फासे — मानक, सामान्य व कापलेले घन",
      semi: "3D Cubes & Dice — Standard, Open Net & Painted Cuts",
      en: "Cubes & Dice — Opposite Faces, Nets & Painted Cuts",
    },
    weightageMarks: "2–4 Marks High-Scoring",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी व MPSC Combine मध्ये निश्चित येणारे प्रश्न",
      semi: "Sure-shot visual topic in Police Bharti, TCS & MPSC Prelims",
      en: "High-frequency visual reasoning chapter across all Maharashtra exams",
    },
    blueprintSummary: {
      mr: "एकाच फाश्याच्या दोन स्थितींमध्ये १ अंक समान असेल, तर घड्याळाच्या काट्याच्या दिशेने (Clockwise) फिरवून ३ ही विरुद्ध जोड्या ५ सेकंदांत निघतात.",
      semi: "One common face between two dice views? Rotate clockwise from that face to get all opposite pairs in 5 seconds.",
      en: "With 1 common face in two views, list numbers clockwise from the common face to match all opposites.",
    },
    formulasAndShortcuts: [
      {
        id: "cd-standard",
        title: {
          mr: "मानक फासा नियम (Standard Dice)",
          semi: "Standard Dice Opposite Sum Rule",
          en: "Standard Dice Sum Rule",
        },
        latex: "\\text{Top} + \\text{Bottom} = 7 \\quad (1\\leftrightarrow6,\\; 2\\leftrightarrow5,\\; 3\\leftrightarrow4)",
        note: {
          mr: "शेजारील कोणत्याही दोन अंकांची बेरीज ७ नसेल, तर तो मानक फासा असतो.",
          semi: "If no two adjacent visible faces add up to 7, it is a Standard Dice.",
          en: "If no pair of adjacent faces sums to 7, opposite faces always sum to 7.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "cd-clockwise-net",
        title: {
          mr: "१-समान Clockwise, २-समान व Open Net नियम",
          semi: "1-Common Clockwise, 2-Common & Open Net Alternate Rule",
          en: "Multi-View Clockwise & Unfolded Net Rules",
        },
        latex: "\\text{Strip } A\\text{–}B\\text{–}C\\text{–}D \\implies A\\leftrightarrow C,\\; B\\leftrightarrow D",
        note: {
          mr: "१ अंक समान: दोन्हीकडे Clockwise फिरवा. २ अंक समान: उरलेले २ थेट विरुद्ध. Open Net मध्ये सरळ रेषेत एक घर सोडून एक विरुद्ध!",
          semi: "1 common: Clockwise align. 2 common: leftover faces pair opposite. Open Net: skip-one in straight strip!",
          en: "Use Clockwise align for 1 common face, leftover pairs for 2 common faces, and skip-one for open nets.",
        },
        tag: "Concept",
        probability: "Sure-Shot",
      },
      {
        id: "cd-cuts",
        title: {
          mr: "रंगीत घन कापण्याचे सूत्र (n × n × n)",
          semi: "Painted Cube Cut Formulas (Side split n)",
          en: "Painted Cube Cut Formulas",
        },
        latex: "3\\text{-face} = 8,\\; 2\\text{-face} = 12(n-2) \\\\[4pt] 1\\text{-face} = 6(n-2)^2,\\; 0\\text{-face} = (n-2)^3",
        note: {
          mr: "३ बाजू रंगलेले नेहमी कोपरे म्हणजे ८ च असतात! n = मोठ्या बाजूची लांबी ÷ लहान बाजूची लांबी.",
          semi: "3-face painted is always 8 corners! n = Big side / Small cut side.",
          en: "3-face painted cubes are always the 8 corners; inner colorless cubes = (n−2)³.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "cd-m1",
        wrong: {
          mr: "प्रत्येक फाश्यावर ४ च्या विरुद्ध ३ च मानून चालणे",
          semi: "Assuming 4 is always opposite 3 on every dice question",
          en: "Assuming Standard Dice (7 − x) on General Dice problems",
        },
        right: {
          mr: "आधी शेजारील अंकांची बेरीज ७ होते का तपासा (उदा. 4 आणि 3 शेजारी असतील तर तो सामान्य फासा आहे!).",
          semi: "First check if adjacent faces sum to 7 — if yes, apply Clockwise / Common-Face rule!",
          en: "First verify adjacent sums; if any two adjacent visible faces sum to 7, use Common-Face rule.",
        },
      },
      {
        id: "cd-m2",
        wrong: {
          mr: "६ सेमी बाजूच्या घनापासून २ सेमी चे तुकडे कापल्यावर सूत्रात थेट n = 6 घेणे",
          semi: "Plugging big side (6 cm) directly as n instead of dividing by cut size (2 cm)",
          en: "Substituting outer cube side length directly as n without dividing by small cube size",
        },
        right: {
          mr: "नेहमी n = मोठी बाजू ÷ लहान बाजू (उदा. 6 ÷ 2 = 3) काढूनच 12(n−2), 6(n−2)² आणि (n−2)³ वापरा!",
          semi: "Always compute n = Big Side / Cut Side (6/2 = 3) BEFORE plugging into (n−2) formulas!",
          en: "Divide outer length by cut length first to get n.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "cd-ex1",
        marksLabel: { mr: "MPSC / पोलीस भरती टाइप", semi: "MPSC / Police Type", en: "MPSC / Police Type" },
        question: {
          mr: "४ सेमी बाजू असलेल्या एका रंगीत घनापासून १ सेमी बाजूचे छोटे घन कापल्यास, एकाही बाजूला रंग नसलेले किती छोटे घन मिळतील?",
          semi: "4 cm चा रंगीत घन 1 cm च्या छोट्या घनांमध्ये कापल्यास, रंग नसलेले (0-face) किती घन मिळतील?",
          en: "A 4 cm painted cube is cut into 1 cm small cubes. How many small cubes have 0 painted faces?",
        },
        steps: [
          {
            text: {
              mr: "पद्धत १ (बेसिक मांडणी): n = 4 ÷ 1 = 4. रंग नसलेले घन फक्त अगदी मधल्या गाभ्यात (n−2)³ आकारात असतात.",
              semi: "Method 1 (Basic): n = 4 ÷ 1 = 4. Unpainted cubes lie strictly inside the core.",
              en: "Method 1 (Basic): n = 4/1 = 4. Unpainted cubes form the inner core of size (n−2).",
            },
          },
          {
            text: {
              mr: "पद्धत २ (सूत्र ट्रिक): 0-face = (n − 2)³ = (4 − 2)³ = 2³ = 8 छोटे घन.",
              semi: "Method 2 (Shortcut): (n − 2)³ = (4 − 2)³ = 2³ = 8 cubes.",
              en: "Method 2 (Shortcut): (n − 2)³ = 2³ = 8 cubes.",
            },
          },
        ],
        finalAnswer: { mr: "८ छोटे घन", semi: "8 Small Cubes", en: "8 Small Cubes" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/cubes-dice/",
  },
  {
    chapterId: "counting-mirror",
    bookId: "buddhimatta",
    chapterNumber: 8,
    title: {
      mr: "आकृत्या मोजणे, आरसा, जलप्रतिमा व कागद घडी काप",
      semi: "Counting Figures, Mirror/Water Reflection & Paper Folding",
      en: "Counting Triangles/Grids, Mirror/Water Images & Paper Cutting",
    },
    weightageMarks: "2–4 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी व MPSC Combine मध्ये प्रत्येक वर्षी येणारे व्हिज्युअल प्रश्न",
      semi: "Repeated in Police Bharti, Talathi TCS & MPSC Prelims every cycle",
      en: "High-yield visual reasoning topic across all Maharashtra exams",
    },
    blueprintSummary: {
      mr: "त्रिकोण = तळाची बेरीज × मजले; क्रॉस चौरस = 2n; R×C चौरस उतरता गुणाकार; आणि उभ्या आरशात डावी↔उजवी तर जलप्रतिमेत वर↔खाली बदलते.",
      semi: "Memorize Base-Sum × Floors for triangles, 2n for crossed boxes, R×C descending products for squares, and Near-to-Near flips for mirror/water.",
      en: "Combine n(n+1)/2 × H triangles, 2n crossed squares, R×C grid totals, and Near-Stays-Near mirror/water flips.",
    },
    formulasAndShortcuts: [
      {
        id: "cm-triangle",
        title: {
          mr: "त्रिकोण मोजणे व क्रॉस चौरस सूत्र",
          semi: "Triangle Base-Sum × Floors & Crossed Square Rule",
          en: "Triangle Splits & Crossed Box Rule",
        },
        latex: "\\triangle = H \\times \\frac{n(n+1)}{2} \\quad|\\quad \\text{Crossed Box} = 2n",
        note: {
          mr: "२ आडव्या रेषा असल्यास ३ मजले (H = 3) असतात! दोन क्रॉस चौरस जोडल्यास मध्यभागी +2 लपलेले त्रिकोण मिळतात.",
          semi: "2 interior cuts = 3 floors (H=3). Two joined 4-part crossed squares = 8 + 8 + 2 = 18 triangles.",
          en: "2 interior horizontal cuts create 3 layers; joined 4-part squares add 2 center triangles.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "cm-grid",
        title: {
          mr: "R×C ग्रिडमध्ये चौरस व आयत (Only Rectangles सह)",
          semi: "Squares, Total Rectangles & Only-Rectangles in R×C Grid",
          en: "Grid Square vs Rectangle Formulas",
        },
        latex: "\\begin{gathered} \\text{Sq} = \\sum_{k=0}(R-k)(C-k) \\\\[4pt] \\text{Rect} = \\frac{R(R+1)}{2} \\times \\frac{C(C+1)}{2} \\end{gathered}",
        note: {
          mr: "फक्त आयत (जे चौरस नाहीत) = एकूण आयत − चौरस. उदा. 3×3 मध्ये फक्त आयत = 36 − 14 = 22.",
          semi: "Only-Rectangles = Total Rectangles − Squares (e.g., 36 − 14 = 22 in 3×3).",
          en: "Subtract Squares from Total Rectangles whenever 'Only Rectangles' is asked.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "cm-mirror-water",
        title: {
          mr: "आरसा व जलप्रतिमा घड्याळ / अक्षर नियम",
          semi: "Mirror (|) vs Water (—) Clock & Unchanged Letters",
          en: "Mirror & Water Reflection Shortcuts",
        },
        latex: "\\begin{gathered} \\text{Mirror} = 11{:}60 - T \\\\[4pt] \\text{Water} = 18{:}30 - T\\;(17{:}90\\text{ if }M>30) \\end{gathered}",
        note: {
          mr: "उभ्या आरशात 11 अक्षरे (A,H,I,M,O,T,U,V,W,X,Y) आणि जलप्रतिमेत 9 अक्षरे (B,C,D,E,H,I,K,O,X) समान राहतात.",
          semi: "Mirror preserves 11 capitals (AHIMOTUVWXY); Water preserves 9 capitals (BCDEHIKOX).",
          en: "11 letters stay symmetric vertically; 9 letters stay symmetric horizontally.",
        },
        tag: "Concept",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "cm-m1",
        wrong: {
          mr: "3×3 ग्रिडमध्ये 'फक्त आयत' (Only Rectangles) विचारल्यासही 36 उत्तर लिहिणे किंवा फक्त 9 मोजणे",
          semi: "Answering 36 for 'Only Rectangles' or forgetting squares count inside rectangles",
          en: "Confusing Total Rectangles (36) with Strictly Non-Square Rectangles (22)",
        },
        right: {
          mr: "'एकूण आयत' = 36, चौरस = 14, म्हणून 'फक्त आयत' = 36 − 14 = 22! प्रश्न नीट वाचा.",
          semi: "Always subtract Squares from Total Rectangles if the question asks 'Only Rectangles' (36 − 14 = 22).",
          en: "Only Rectangles = Total Rectangles − Total Squares.",
        },
      },
      {
        id: "cm-m2",
        wrong: {
          mr: "आरशाच्या प्रश्नात शब्द वर-खाली पलटवणे किंवा शेवटचे अक्षर आधी न तपासणे",
          semi: "Flipping top-to-bottom in a vertical mirror or failing to check the closest letter first",
          en: "Confusing vertical mirror (L↔R) with horizontal water flip (T↔B)",
        },
        right: {
          mr: "जवळ ते जवळ नियम: आरशाशेजारचे अक्षर प्रतिमेत सर्वात आधी (उलटे) दिसेल, आणि जलप्रतिमेत फक्त वर-खाली पलटेल!",
          semi: "Near-stays-Near: Mirror reverses Left↔Right keeping Top fixed; Water reverses Top↔Bottom.",
          en: "Start from the character closest to the mirror line and apply horizontal flip only.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "cm-ex1",
        marksLabel: { mr: "MPSC / तलाठी टाइप", semi: "MPSC / Talathi Type", en: "MPSC / Talathi Type" },
        question: {
          mr: "एका 3 × 4 ग्रिडमध्ये एकूण किती चौरस आणि किती 'फक्त आयत' (जे चौरस नाहीत) आहेत?",
          semi: "In a 3 × 4 grid, find total Squares and 'Only Rectangles'.",
          en: "Find total squares and strictly non-square rectangles in a 3×4 grid.",
        },
        steps: [
          {
            text: {
              mr: "पद्धत १ (चौरस): 3×4 + 2×3 + 1×2 = 12 + 6 + 2 = 20 चौरस.",
              semi: "Step 1 (Squares): 3×4 + 2×3 + 1×2 = 12 + 6 + 2 = 20 squares.",
              en: "Step 1 (Squares): 12 + 6 + 2 = 20.",
            },
          },
          {
            text: {
              mr: "पद्धत २ (आयत): (1+2+3) × (1+2+3+4) = 6 × 10 = 60 एकूण आयत ⇒ फक्त आयत = 60 − 20 = 40.",
              semi: "Step 2 (Rectangles): 6 × 10 = 60 total ⇒ Only Rectangles = 60 − 20 = 40.",
              en: "Step 2 (Only Rectangles): 60 − 20 = 40.",
            },
            latex: "\\text{Only Rect} = (6 \\times 10) - (12 + 6 + 2) = 60 - 20 = 40",
          },
        ],
        finalAnswer: { mr: "२० चौरस व ४० फक्त आयत", semi: "20 Squares & 40 Only-Rectangles", en: "20 Squares & 40 Only-Rectangles" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/counting-mirror/",
  },
  {
    chapterId: "venn-syllogism",
    bookId: "buddhimatta",
    chapterNumber: 9,
    title: {
      mr: "वेन आकृत्या व तर्कशास्त्र (Syllogism, 'फक्त काही' व संच गणित)",
      semi: "Venn Diagrams & Syllogism — All/Some/No, Only a Few & Set Union",
      en: "Venn Diagrams, Syllogism Logic & Quantitative Set Puzzles",
    },
    weightageMarks: "2–4 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये प्रत्येक पेपरमध्ये हमखास येणारे २–४ प्रश्न",
      semi: "Guaranteed 2–4 questions in Police Bharti, Talathi TCS & MPSC Combine Prelims",
      en: "Core reasoning topic with recurring questions across all Maharashtra exams",
    },
    blueprintSummary: {
      mr: "किमान छेदन आकृती काढा; सकारात्मक विधानांतून नकारात्मक निष्कर्ष कधीच निघत नाही; 'फक्त काही' = होकार+नकार दोन्ही; आणि संच गणितात मध्यापासून (Intersection) भरणे सुरू करा.",
      semi: "Draw minimum-overlap Venn circles, reject definite negative results from positive statements, treat 'Only a few' as dual truth, and fill set puzzles center-out.",
      en: "Use minimum-overlap Venn circles, check sign polarity, decode 'Only a few' cleanly, and compute n(A∪B) without double counting.",
    },
    formulasAndShortcuts: [
      {
        id: "vs-rules",
        title: {
          mr: "सर्व / फक्त काही / फक्त नियम (Venn Logic)",
          semi: "All, Only a Few & Only A are B Rules",
          en: "Syllogism Keyword Translation",
        },
        latex: "\\begin{gathered} \\text{All } A\\to B \\implies \\text{Some } B\\to A \\\\[4pt] \\text{Only } A\\text{ are } B \\implies \\text{All } B\\to A \\end{gathered}",
        note: {
          mr: "'फक्त काही A हे B' म्हणजे 'काही A हे B' + 'काही A हे B नाहीत' दोन्ही सत्य; म्हणून 'सर्व A हे B असण्याची शक्यता' अशक्य!",
          semi: "'Only a few A are B' forbids 'All A being B', while allowing 'All B being A'.",
          en: "'Only a few' makes All A in B impossible; 'Only A are B' means All B are exclusively in A.",
        },
        tag: "Concept",
        probability: "Sure-Shot",
      },
      {
        id: "vs-either",
        title: {
          mr: "Either I or II (किंवा) पूरक जोड्या",
          semi: "Complementary Pairs for Either-Or",
          en: "Either-Or Complementary Checklist",
        },
        latex: "\\begin{gathered} \\text{Valid: Some}+\\text{No} \\\\[4pt] \\text{Valid: All}+\\text{Some Not} \\\\[4pt] \\text{Invalid: All}+\\text{No} \\end{gathered}",
        note: {
          mr: "दोन्ही घटक समान, दोन्ही स्वतंत्रपणे संशयित, १ होकार + १ नकार. अपवाद: 'All + No' मध्ये Either-Or लागत नाही!",
          semi: "Both doubtful + same Subject/Predicate + (Some+No or All+Some Not). Never All+No!",
          en: "Require same terms, two individually doubtful results, and valid complementary polarity.",
        },
        tag: "Shortcut",
        probability: "High",
      },
      {
        id: "vs-union",
        title: {
          mr: "दोन संच व पास-नापास सूत्र",
          semi: "Two-Set Union & Pass-Fail Inclusion Formula",
          en: "Inclusion-Exclusion Set Formula",
        },
        latex: "\\begin{gathered} n(A \\cup B) = n(A) + n(B) - n(A \\cap B) \\\\[4pt] \\text{Total} = n(A \\cup B) + \\text{Neither} \\end{gathered}",
        note: {
          mr: "फक्त A = n(A) − n(A∩B). पास-नापास गणितात सर्व टक्केवारी एकतर 'पास' किंवा 'नापास' मध्ये बदलूनच सूत्र वापरा.",
          semi: "Only A = n(A) − Both. Keep all percentages in the same unit (all Pass % or all Fail %) first!",
          en: "Subtract intersection once to avoid double counting; unify Pass/Fail % before applying.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "vs-m1",
        wrong: {
          mr: "'सर्व A हे B आहेत' आणि 'कोणताही A हा B नाही' या जोडीला Either I or II निवडणे",
          semi: "Applying Either-Or to the pair 'All A are B' and 'No A is B'",
          en: "Marking Either-Or for an (All + No) conclusion pair",
        },
        right: {
          mr: "All + No ही जोडी Either-Or नसते! जर प्रत्यक्षात 'काही A हे B' असतील तर दोन्ही निष्कर्ष एकाच वेळी खोटे ठरतात.",
          semi: "Use Either-Or ONLY on (Some + No) or (All + Some Not) — NEVER on (All + No)!",
          en: "Only (Some + No) and (All + Some not) qualify as complementary Either-Or pairs.",
        },
      },
      {
        id: "vs-m2",
        wrong: {
          mr: "'फक्त डॉक्टर खेळाडू आहेत' (Only doctors are players) चे 'सर्व डॉक्टर खेळाडू आहेत' असे चित्र काढणे",
          semi: "Drawing 'Only A are B' as 'All A are B' instead of 'All B are A'",
          en: "Reversing set containment in 'Only A are B' statements",
        },
        right: {
          mr: "'Only A are B' मध्ये दुसरा शब्द नेहमी आत जातो: 'सर्व खेळाडू (B) हे डॉक्टर (A) आहेत'!",
          semi: "'Only A are B' ALWAYS flips to 'All B are A' (and B is exclusive to A)!",
          en: "Put B inside A whenever a statement says 'Only A are B'.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "vs-ex1",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "एका परीक्षेत 65% विद्यार्थी गणितात पास झाले, 55% इंग्रजीत पास झाले आणि 15% दोन्ही विषयांत नापास झाले, तर दोन्ही विषयांत पास किती टक्के?",
          semi: "65% passed Math, 55% passed English, and 15% failed BOTH. What % passed BOTH?",
          en: "65% pass Math, 55% pass English, 15% fail both. Percentage passing both?",
        },
        steps: [
          {
            text: {
              mr: "पायरी १: 15% दोन्हीत नापास ⇒ किमान एका विषयात पास = 100% − 15% = 85%.",
              semi: "Step 1: 15% fail both ⇒ At least one pass = 100 − 15 = 85%.",
              en: "Step 1: Union pass % = 100 − 15 = 85%.",
            },
          },
          {
            text: {
              mr: "पायरी २: दोन्हीत पास = 65% + 55% − 85% = 120% − 85% = 35%.",
              semi: "Step 2: Both pass = 65 + 55 − 85 = 35%.",
              en: "Step 2: Both pass = 65 + 55 − 85 = 35%.",
            },
            latex: "\\text{Both Pass} = 65\\% + 55\\% - 85\\% = 35\\%",
          },
        ],
        finalAnswer: { mr: "३५%", semi: "35%", en: "35%" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/venn-syllogism/",
  },
  {
    chapterId: "puzzles",
    bookId: "buddhimatta",
    chapterNumber: 10,
    title: {
      mr: "कूटप्रश्न, तुलना कोडी व Data Interpretation (Pie/Bar DI)",
      semi: "Logical Puzzles, Handshakes/Heads–Legs & Pie/Bar Data Interpretation",
      en: "Analytical Puzzles & Quantitative Data Interpretation (Pie/Bar/Table DI)",
    },
    weightageMarks: "3–6 Marks High-Weight",
    examProbabilityLabel: {
      mr: "MPSC Combine व TCS तलाठी/पोलीस भरतीमध्ये मजले कोडी, हातमिळवणी, डोके-पाय आणि Pie/Bar DI चे ३–६ हमखास गुण",
      semi: "3–6 guaranteed marks in MPSC Combine & TCS exams across Floor Grids, Handshakes, Heads–Legs & DI",
      en: "High-yield analytical reasoning and DI topic across Prelims and Saralseva papers",
    },
    blueprintSummary: {
      mr: "मजले व क्रम कोडी सोडवताना आधी ठोस Anchor जागा बसवा; 'लगेच वर' = जोडलेला ब्लॉक; हातमिळवणीसाठी n(n−1)/2 तर ४-पायी प्राण्यासाठी (L−2H)/2; आणि Pie Chart मध्ये 36° = 10% (1% = 3.6°) ही चावी वापरा.",
      semi: "Lock fixed Anchor slots first in Floor/Rank grids; use n(n−1)/2 for handshakes, (L−2H)/2 for 4-legged animals, and 36° = 10% for instant Pie DI.",
      en: "Anchor definite clues in grids, apply direct pairwise/leg formulas, and convert Pie DI via 36° = 10%.",
    },
    formulasAndShortcuts: [
      {
        id: "pz-hs",
        title: {
          mr: "हातमिळवणी, सामने व भेटवस्तू सूत्रे",
          semi: "Handshakes, Matches & Gift Exchange",
          en: "Pairwise Handshake vs Gift Formula",
        },
        latex: "H = \\frac{n(n-1)}{2} \\quad|\\quad \\text{Gifts} = n(n-1)",
        note: {
          mr: "हस्तांदोलन व साखळी सामन्यात २ ने भागतो; पण एकमेकांना भेटवस्तू देताना (Gifts) २ ने भागत नाही! उलट प्रश्नात 2H चे लगतचे २ अवयव पाडा (उदा. 132 = 12×11).",
          semi: "Divide by 2 for mutual handshakes/matches; never divide for mutual gifts. Reverse: factor 2H into consecutive numbers!",
          en: "Halve for symmetric pairs; keep full n(n−1) for directional exchanges.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "pz-legs",
        title: {
          mr: "डोके व पाय (२-पायी व ४-पायी प्राणी ट्रिक)",
          semi: "Heads & Legs Shortcut (4-Legged vs 2-Legged)",
          en: "Instant 4-Legged Animal Formula",
        },
        latex: "N_4 = \\frac{L - 2H}{2}, \\quad N_2 = H - N_4",
        note: {
          mr: "समीकरण x, y न मांडता एकूण पायांमधून (L) डोक्यांच्या दुप्पट (2H) वजा करून निम्मे करा — थेट गायी/हरणे मिळतात!",
          semi: "Skip x, y algebra: subtract 2×Heads from Legs and halve to get 4-legged count instantly!",
          en: "Half of excess legs (L − 2H)/2 yields the count of four-legged animals.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "pz-di",
        title: {
          mr: "Pie Chart (360° ↔ 100%) व Bar DI % चावी",
          semi: "Pie DI Degree–Percent Key & Bar DI % Change",
          en: "Pie Angle Conversion & DI Growth Rate",
        },
        latex: "1\\% = 3.6^\\circ,\\; 10\\% = 36^\\circ \\quad|\\quad \\Delta = \\frac{\\theta_1 - \\theta_2}{360^\\circ} \\times \\text{Total}",
        note: {
          mr: "दोन Pie विभागांमधील फरक काढताना स्वतंत्र रुपये न काढता आधी कोन वजा करा (Δθ ÷ 3.6 = Δ%). Bar/Table DI मध्ये मूळ वर्ष नेहमी छेदात ठेवा.",
          semi: "Subtract Pie angles first (Δθ / 360 × Total) instead of computing each rupee value separately!",
          en: "Compute angular difference Δθ before scaling by Total; always divide Bar DI change by the Old base.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "pz-m1",
        wrong: {
          mr: "भेटवस्तू वाटप (Gift Exchange) आणि 'कोणते % कोणाच्या पेक्षा जास्त' मध्ये चुकीचा छेद वापरणे",
          semi: "Dividing Gift Exchange by 2, or taking the NEW value as base in % Increase DI",
          en: "Using n(n−1)/2 for gifts or dividing % increase by the final value",
        },
        right: {
          mr: "भेटवस्तू = n(n−1) (भागाकार २ नाही!). तसेच '२०२२ पेक्षा २०२३ मध्ये किती % वाढ?' साठी नेहमी २०२२ ची मूळ किंमत छेदात घ्या.",
          semi: "Gifts use n(n−1) without /2; '% growth from 2022 to 2023' ALWAYS divides by 2022!",
          en: "Keep full n(n−1) for directional gifts and Old value as denominator in % growth.",
        },
      },
      {
        id: "pz-m2",
        wrong: {
          mr: "Pie Chart मधील '72°' ला थेट '72%' मानणे किंवा दोन्ही विभाग स्वतंत्र काढून वेळ वाया घालवणे",
          semi: "Confusing 72° directly with 72% instead of dividing by 3.6° (= 20%)",
          en: "Treating central degrees as direct percentages without the 3.6° conversion factor",
        },
        right: {
          mr: "१% = ३.६° लक्षात ठेवा: ३६°=१०%, ५४°=१५%, ७२°=२०%, ९०°=२५%, १०८°=३०%!",
          semi: "Always divide degrees by 3.6 (36°=10%, 54°=15%, 72°=20%, 90°=25%, 108°=30%)!",
          en: "Use the golden 18° = 5% and 36° = 10% scale on every Pie Chart problem.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "pz-ex1",
        marksLabel: { mr: "MPSC Pie DI टाइप", semi: "MPSC Pie DI Type", en: "MPSC Pie DI Type" },
        question: {
          mr: "एकूण मासिक बजेट ₹४०,००० असून शिक्षण 90° व प्रवास 54° असल्यास, या दोन्हींमधील खर्चाचा फरक किती रुपये?",
          semi: "Total monthly budget is ₹40,000. Education is 90° and Travel is 54°. Find their spending difference.",
          en: "Budget = ₹40,000. Education = 90°, Travel = 54°. Spending difference?",
        },
        steps: [
          {
            text: {
              mr: "पायरी १: कोनांचा फरक घ्या ⇒ Δθ = 90° − 54° = 36°.",
              semi: "Step 1: Subtract angles first ⇒ Δθ = 90° − 54° = 36°.",
              en: "Step 1: Δθ = 90° − 54° = 36°.",
            },
          },
          {
            text: {
              mr: "पायरी २: ३६° म्हणजे १०% (१/१०) ⇒ ₹४०,००० चा १/१० भाग = ₹४,०००!",
              semi: "Step 2: 36° = 10% = 1/10 ⇒ 1/10 of ₹40,000 = ₹4,000!",
              en: "Step 2: (36/360) × 40,000 = ₹4,000.",
            },
            latex: "\\Delta = \\frac{36^\\circ}{360^\\circ} \\times 40000 = ₹4,000",
          },
        ],
        finalAnswer: { mr: "₹४,०००", semi: "₹4,000", en: "₹4,000" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/puzzles/",
  },
];
