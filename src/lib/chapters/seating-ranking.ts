import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const SEATING_RANKING_MODULES: ChapterTopicModule[] = [
  {
    id: "seating-ranking-m1",
    shortCode: "M1",
    badge: "L + R − 1 नियम",
    title: {
      mr: "शून्य पाया: रांगेतील एकूण मुले (L + R − 1) व उलट बाजूने क्रमांक काढणे",
      semi: "Zero Foundation: Total Students (L + R − 1) & Opposite-End Rank Formula",
      en: "Linear Ranking Basics: Total Count & Rank Conversion",
    },
    summary: {
      mr: "एकाच व्यक्तीचा क्रमांक दोन्ही टोकांकडून दिला असेल, तर तो व्यक्ती दोन वेळा मोजला जातो — म्हणून नेहमी L + R मधून १ वजा करतो! आणि एकूण टोटलमधून क्रमांक काढताना १ मिळवावा लागतो!",
      semi: "When one person's rank is given from both ends, they get counted twice — so Total = L + R − 1! Reverse: Other End = Total − Known + 1.",
      en: "Subtract 1 when summing two end-ranks for the same person; add 1 when subtracting a rank from total.",
    },
    basicTitle: {
      mr: "पद्धत १: हाताच्या बोटांवर १ वजा का करतो? (Overlap Logic)",
      semi: "Method 1: Why Subtract 1? (Visualizing the Double Count)",
      en: "Method 1: Avoiding the Double-Count Error",
    },
    basicBody: {
      mr: "रांगेत राम डावीकडून ५ वा आणि उजवीकडून ४ था असेल, तर त्याच्या डावीकडे ४ मुले आहेत, उजवीकडे ३ मुले आहेत आणि राम स्वतः १ ⇒ ४ + १ + ३ = ८! म्हणजेच ५ + ४ − १ = ८.",
      semi: "If Ram is 5th from left (4 before him) and 4th from right (3 after him), Total = 4 + 1 + 3 = 8 = 5 + 4 − 1!",
      en: "Count members strictly before, strictly after, plus the person themselves: (L−1) + 1 + (R−1) = L + R − 1.",
    },
    shortcutTitle: {
      mr: "पद्धत २: दोन्ही दिशांनी १५-सेकंद सूत्रे (Total व Reverse Rank)",
      semi: "Method 2: Two Instant Exam Equations (Total vs Other-End Rank)",
      en: "Method 2: Bidirectional Ranking Formulas",
    },
    shortcutBody: {
      mr: "१) एकूण T = L + R − 1 (किंवा Top + Bottom − 1). २) जर एकूण T माहित असेल व डावीकडून L दिला असेल, तर उजवीकडून R = (T − L) + 1!",
      semi: "1) Total T = L + R − 1. 2) Other-End Rank R = T − L + 1 (Add +1 after subtracting!).",
      en: "Compute T = L + R − 1 or R = T − L + 1 in one arithmetic step.",
    },
    shortcutFormulaLatex:
      "T = L + R - 1 \\quad|\\quad R = T - L + 1",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): ४५ विद्यार्थ्यांच्या रांगेत राजू वरून १६ वा आहे, तर त्याचा खालून कितवा क्रमांक असेल?",
      semi: "Ex (Police Bharti): In a class of 45 students, Raju ranks 16th from the top. What is his rank from the bottom?",
      en: "Ex: In a row of 45, Raju is 16th from top. Find his rank from bottom.",
    },
    exampleAnswer: {
      mr: "T = 45, वरून क्रमांक = 16 ⇒ खालून क्रमांक = (45 − 16) + 1 = 29 + 1 = 30 वा!",
      semi: "Bottom Rank = (45 − 16) + 1 = 29 + 1 = 30th!",
      en: "(45 − 16) + 1 = 30th from bottom.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: ४५ − १६ = २९ पाहून थेट २९ टिक करू नका! २९ मुले राजूच्या खाली आहेत, त्यामुळे राजूची स्वतःची जागा २९ + १ = ३० वी असते!",
      semi: "Trap: Never pick 45 − 16 = 29! 29 students sit below Raju, so Raju is 29 + 1 = 30th!",
      en: "Trap: Subtracting rank from total leaves out the person; always add +1.",
    },
  },
  {
    id: "seating-ranking-m2",
    shortCode: "M2",
    badge: "अदलाबदल व किमान",
    title: {
      mr: "जागा अदलाबदल (Position Swap) व कमाल vs किमान (Max vs Min Overlap)",
      semi: "Interchanging Positions Shortcut & Maximum vs Minimum Students",
      en: "Seat Swap Trick & Non-Overlap vs Overlap Cases",
    },
    summary: {
      mr: "तलाठी व MPSC मध्ये दोन मुले जागा बदलतात ('Swap'), किंवा दोघांमधील मुले देऊन कमाल/किमान संख्या विचारतात. ३ सेकंदांचा साचा पाठ करा — चित्र काढायचीही गरज नाही!",
      semi: "TCS & MPSC repeatedly ask Position-Swap and Max-vs-Min students between two ranks. Solve both in 5 seconds with zero guessing!",
      en: "Compute swapped totals, new swapped positions, and max/min row capacities using fixed invariants.",
    },
    basicTitle: {
      mr: "पद्धत १: कमाल (Max) बनाम किमान (Min Overlap) मोजणी",
      semi: "Method 1: Simple Separation (Max) vs Cross-Over (Min Overlap)",
      en: "Method 1: Max vs Minimum Overlap Row Formulas",
    },
    basicBody: {
      mr: "जर दोघांदरम्यान M मुले असतील तर: १) कमाल (Max) = L + R + M (एकमेकांना न ओलांडता). २) किमान (Min) = L + R − M − 2 (ओलांडून बसल्यास; अट: M < किमान(L, R) − 1).",
      semi: "Max = L + R + M (separated). Min Overlap = L + R − M − 2 (crossed over, valid only if M < min(L, R) − 1).",
      en: "Add M for maximum capacity; subtract M + 2 for overlapping minimum capacity.",
    },
    shortcutTitle: {
      mr: "पद्धत २: जागा अदलाबदलीचा 'नवीन + जुनी − १' शॉर्टकट",
      semi: "Method 2: Swap Shortcut — New Pos(1) + Old Pos(2) − 1",
      en: "Method 2: Instant Position-Interchange Trick",
    },
    shortcutBody: {
      mr: "जेव्हा A व B जागा बदलतात तेव्हा A हा B च्या जुन्या खुर्चीवर बसतो! म्हणून: १) एकूण T = A ची नवीन जागा + B ची जुनी जागा − 1! २) B ची नवीन जागा = A जेवढ्या पावलांनी वाढला/घटला तेवढाच बदल B मध्ये करा!",
      semi: "Total = A(New) + B(Old) − 1! And B's New Rank shifts by the exact same delta Δ that A experienced!",
      en: "One person's new rank equals the partner's old physical seat, locking Total = New(A) + Old(B) − 1.",
    },
    shortcutFormulaLatex:
      "T_{\\text{swap}} = L_{\\text{new}} + R_{\\text{old}} - 1 \\quad|\\quad \\text{Min} = L + R - M - 2",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): रांगेत अजय डावीकडून १० वा व विजय उजवीकडून १५ वा आहे. त्यांनी जागा अदलाबदल केल्यास अजय डावीकडून १८ वा होतो. एकूण मुले किती व विजय उजवीकडून कितवा?",
      semi: "Ex (Talathi TCS): Ajay is 10th from left, Vijay is 15th from right. After swapping, Ajay becomes 18th from left. Find Total & Vijay's new right rank.",
      en: "Ex: Ajay=10L, Vijay=15R. After swap Ajay=18L. Find total and Vijay's new right rank.",
    },
    exampleAnswer: {
      mr: "१) एकूण T = अजय(नवीन १८) + विजय(जुनी १५) − १ = ३३ − १ = ३२ मुले! २) अजय १० वरून १८ (+८ वाढला), म्हणून विजय १५ + ८ = २३ वा (उजवीकडून)!",
      semi: "Total = 18 + 15 − 1 = 32! Ajay shifted +8 (10→18), so Vijay shifts +8 (15→23rd from right)!",
      en: "Total = 18 + 15 − 1 = 32; Vijay's new rank = 15 + 8 = 23rd from right.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: किमान (Min Overlap) सूत्राची अट तपासा — जर मधली संख्या M ही लहान क्रमांकापेक्षा जास्त असेल तर ओव्हरलॅप शक्यच नसतो, तिथे फक्त Max एकच उत्तर असते!",
      semi: "Trap: Overlap (Min = L+R−M−2) is IMPOSSIBLE if Mid ≥ min(L, R) − 1!",
      en: "Trap: Always verify Mid < min(L, R) − 1 before applying the overlap formula.",
    },
  },
  {
    id: "seating-ranking-m3",
    shortCode: "M3",
    badge: "वर्तुळाकार बैठक",
    title: {
      mr: "वर्तुळाकार व चौरस बैठक व्यवस्था — केंद्राकडे vs केंद्राबाहेर घड्याळ नियम",
      semi: "Circular & Square Seating — Center-Facing vs Outward Clockwise Rules",
      en: "Circular & Square Table Direction Mapping",
    },
    summary: {
      mr: "गोलाकार टेबलाचे प्रश्न सोडवताना मुले उजवी-डावी बाजू उलट घेतात म्हणून संपूर्ण उत्तर चुकते! स्वतःला त्या खुर्चीवर बसलेले समजा आणि फक्त हा एक घड्याळ नियम लक्षात ठेवा.",
      semi: "Never confuse Left vs Right around a circle! Lock the Clockwise/Anti-clockwise direction rule for Facing Center vs Facing Outside.",
      en: "Map left and right cleanly to clockwise/anti-clockwise rotations before placing clues.",
    },
    basicTitle: {
      mr: "पद्धत १: केंद्राकडे तोंड (Inward) व केंद्राबाहेर (Outward) फरक",
      semi: "Method 1: Center (Inward) vs Outside (Outward) Hand Directions",
      en: "Method 1: Rotational Symmetry for Left & Right",
    },
    basicBody: {
      mr: "१) केंद्राकडे तोंड (Inward): उजवी बाजू = घड्याळाच्या काट्याच्या विरुद्ध (Anti-clockwise ↺) | डावी बाजू = घड्याळाच्या दिशेने (Clockwise ↻). २) केंद्राबाहेर तोंड (Outward): अगदी उलट! (समोरासमोरचा सल्ला: ८ किंवा ६ जणांत समोरासमोरचे आसन बरोबर अर्ध्या वर्तुळावर असते).",
      semi: "Facing Center: Right = Anti-clockwise (↺), Left = Clockwise (↻). Facing Outside: Exact opposite!",
      en: "Inward: Right moves CCW, Left moves CW. Outward flips both directions.",
    },
    shortcutTitle: {
      mr: "पद्धत २: कोड्याची सुरुवात कुठून करावी? (Definite Clue First)",
      semi: "Method 2: Always Start From a Definite Left/Right Anchor (Not 'Neighbor')",
      en: "Method 2: Anchoring First Placement Without Branching",
    },
    shortcutBody: {
      mr: "कधीही 'A हा B च्या शेजारी बसला आहे' अशा वाक्यापासून सुरुवात करू नका (त्यात २ बाजू शक्य असतात). नेहमी 'P हा Q च्या उजवीकडे ३ रा आहे' अशा पक्क्या वाक्याने तळाच्या ६ वाजताच्या खुर्चीपासून सुरुवात करा!",
      semi: "Skip ambiguous 'neighbor' clues initially! Place the definite '2nd/3rd to the right/left' pair at the bottom (6 o'clock seat) first.",
      en: "Anchor on fixed directional offsets at the bottom seat so facing Center matches your own left/right hands!",
    },
    shortcutFormulaLatex:
      "\\text{केंद्राकडे (In): उजवी}=\\circlearrowleft,\\; \\text{डावी}=\\circlearrowright \\quad|\\quad \\text{बाहेर (Out): उजवी}=\\circlearrowright",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): ६ मित्र A, B, C, D, E, F वर्तुळात केंद्राकडे तोंड करून बसले आहेत. C हा A च्या उजवीकडे २ रा आहे आणि D हा A च्या समोर आहे. B हा A च्या लगत उजवीकडे व E हा D च्या लगत उजवीकडे असल्यास, C च्या समोर कोण असेल?",
      semi: "Ex (MPSC Combine): 6 friends A..F sit facing center. C is 2nd right of A; D is opposite A; B is immediate right of A; E is immediate right of D. Who sits opposite C?",
      en: "Ex: 6 friends face center. C is 2nd right of A, D opposite A, B immediate right of A, E immediate right of D. Opposite C?",
    },
    exampleAnswer: {
      mr: "तळाशी A (6 वाजता) बसवा ⇒ उजवीकडे (Anti-CW): B (4 वाजता), C (2 वाजता); समोर D (12 वाजता) ⇒ D च्या उजवीकडे (Anti-CW) E (10 वाजता). उरलेला F (8 वाजता) बसतो — जो बरोबर C (2 वाजता) च्या समोर आहे! उत्तर: F.",
      semi: "Place A at 6 o'clock → Anti-CW: B(4), C(2); opposite D(12) → Anti-CW from D is E(10); remaining F sits at 8 o'clock, directly opposite C(2) ⇒ Answer: F!",
      en: "Seats CW from 6: A(6), F(8), E(10), D(12), C(2), B(4) ⇒ F sits opposite C.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: १२ वाजता (वरच्या खुर्चीवर) केंद्राकडे तोंड करून बसलेल्या व्यक्तीचा डावा हात आपल्या उजव्या हाताच्या बाजूला (२ वाजता) असतो! म्हणून सुरुवातीचा माणूस नेहमी ६ वाजता (तळाशी) बसवा!",
      semi: "Trap: A person at the TOP seat facing center has their Left on your Right! Always start your anchor at the BOTTOM seat!",
      en: "Trap: Bottom seat matches your own hands when facing center.",
    },
  },
  {
    id: "seating-ranking-m4",
    shortCode: "M4",
    badge: "रेषीय व 'जो' नियम",
    title: {
      mr: "रेषीय रांग, समांतर रांगा व 'जो / ज्याच्या (Who)' विरुद्ध 'आणि (And)' नियम",
      semi: "Linear/Parallel Rows & The Crucial 'Who (जो)' vs 'And (आणि)' Rule",
      en: "Linear Rows, North/South Facing & Relative Clause Anchoring",
    },
    summary: {
      mr: "MPSC व TCS च्या पॅराग्राफ प्रश्नांत एकाच शब्दामुळे संपूर्ण आकृती उलटी होते: 'जो / ज्याच्या (Who)' आणि 'आणि / परंतु (And)'! हा नियम एकदा समजला तर कठीण बैठक व्यवस्थाही १ मिनिटात अचूक बसते.",
      semi: "One connector word flips the entire MPSC puzzle: 'Who (जो)' always refers to the NEAREST 2nd person, while 'And (आणि)' refers to the 1st person!",
      en: "Parse 'Who' to the immediately preceding object and 'And/But' back to the clause subject.",
    },
    basicTitle: {
      mr: "पद्धत १: उत्तरेकडे vs दक्षिणेकडे तोंड असलेली रांग",
      semi: "Method 1: North-Facing vs South-Facing Linear Rows",
      en: "Method 1: Screen Left/Right Mapping for North & South Rows",
    },
    basicBody: {
      mr: "जर रांगेतील सर्वांचे तोंड उत्तरेकडे असेल तर तुमची डावी-उजवी बाजू हीच त्यांची बाजू! पण जर ते दक्षिणेकडे पाहत असतील (किंवा समांतर रांगेत वरची रांग दक्षिणेकडे पाहत असेल) तर उजवी-डावी पूर्ण उलट होते.",
      semi: "Facing North: your Left/Right = their Left/Right. Facing South: your Left = their Right, and vice versa!",
      en: "North aligns with screen directions; South mirrors Left and Right.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'जो (Who)' = शेजारचा दुसरा | 'आणि (And)' = पहिला व्यक्ती",
      semi: "Method 2: 'जो / Who' = 2nd Person (Nearest) | 'आणि / And' = 1st Person",
      en: "Method 2: Clause Connector Disambiguation Rule",
    },
    shortcutBody: {
      mr: "वाक्य पहा: 'A हा B च्या उजवीकडे २ रा आहे, जो C च्या शेजारी बसला आहे' ⇒ येथे 'जो' B साठी आहे (म्हणजे B हा C शेजारी). जर तिथे 'आणि C च्या शेजारी' असते तर A हा C शेजारी असता!",
      semi: "'A is 2nd right of B, WHO sits next to C' → B is next to C! Replace WHO with AND → A is next to C!",
      en: "'Who' binds to B; 'And' binds to A.",
    },
    shortcutFormulaLatex:
      "A \\dots B,\\; \\text{जो (Who)} \\implies B \\quad|\\quad A \\dots B \\text{ आणि (And)} \\implies A",
    examplePrompt: {
      mr: "उदा. (TCS / MPSC): ५ मित्र A, B, C, D, E उत्तरेकडे तोंड करून रांगेत बसले आहेत. C मधोमध आहे; A आणि B दोन्ही टोकांना आहेत; D हा C च्या लगत डावीकडे आहे. तर C च्या लगत उजवीकडे कोण आहे?",
      semi: "Ex (TCS / MPSC): 5 friends A..E sit facing North. C is in the exact middle; A & B occupy extreme ends; D sits immediate left of C. Who sits immediate right of C?",
      en: "Ex: A..E sit facing North. C in middle, A & B at ends, D immediate left of C. Immediate right of C?",
    },
    exampleAnswer: {
      mr: "५ जागा: [A/B] — [D] — [C] — [?] — [B/A]. टोकांना A व B आणि मधोमध C च्या डावीकडे D बसला ⇒ उजवीकडील एकमेव मोकळी जागा E साठी आहे! म्हणून उत्तर 'E'!",
      semi: "Seats: [A/B, D, C, _, B/A] ⇒ Only E remains for the immediate right of C → Answer: E!",
      en: "The 5 seats are [A/B, D, C, E, B/A], so E sits immediate right of C.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: टोकांना A व B आहेत म्हणजे A डावीकडेच आणि B उजवीकडेच असे धरू नका — ते बदलू शकतात, पण आपल्या प्रश्नात (C च्या लगत उजवीकडे) E ची जागा १००% पक्की आहे!",
      semi: "Trap: Do not lock A on the far left unless stated — solve directly for the unique middle slots!",
      en: "Trap: Leave symmetric end pairs flexible (`A/B`) until another clue breaks the tie.",
    },
  },
];

export const SEATING_RANKING_GAME_DECK: ChapterGameDeck = {
  chapterId: "seating-ranking",
  chapterTitle: {
    mr: "क्रमवारी व बैठक व्यवस्था (Seating & Ranking)",
    semi: "Ranking, Swaps & Circular Seating Arena",
    en: "Order, Ranking & Seating Arena",
  },
  sprintSubtitle: {
    mr: "L+R−1, जागा अदलाबदल, किमान Overlap, वर्तुळ व 'जो/आणि' नियमांचे १० प्रश्न",
    semi: "10 timed questions on L+R−1, swaps, overlap min, circular In/Out & 'Who' traps",
    en: "10 rapid drills across row ranking, swaps, overlaps, and circular seating",
  },
  matchSubtitle: {
    mr: "क्रमवारी सूत्र व बैठक दिशेचा अचूक नियम एका क्लिकमध्ये जोडा",
    semi: "Match each ranking formula or seating rule cleanly",
    en: "Pair ranking formulas and circular seating directions",
  },
  sprintCards: [
    {
      id: "sk-s1",
      prompt: {
        mr: "एका रांगेत सोहम डावीकडून १२ वा आणि उजवीकडून १९ वा आहे, तर रांगेत एकूण मुले किती?",
        semi: "Soham is 12th from left and 19th from right in a row. How many total students are there?",
        en: "Soham is 12th from left and 19th from right. Total students:",
      },
      options: [
        { label: "31", correct: false },
        { label: "30", correct: true },
        { label: "29", correct: false },
        { label: "32", correct: false },
      ],
      hint: {
        mr: "T = L + R − 1 = 12 + 19 − 1 = 30!",
        semi: "T = L + R − 1 = 12 + 19 − 1 = 30!",
        en: "12 + 19 − 1 = 30.",
      },
    },
    {
      id: "sk-s2",
      prompt: {
        mr: "४५ विद्यार्थ्यांच्या वर्गात राजू वरून १६ वा आहे, तर त्याचा खालून कितवा क्रमांक येईल?",
        semi: "In a class of 45 students, Raju ranks 16th from the top. Find his rank from the bottom:",
        en: "In 45 students, 16th from top gives bottom rank:",
      },
      options: [
        { label: "29", correct: false },
        { label: "30", correct: true },
        { label: "31", correct: false },
        { label: "28", correct: false },
      ],
      hint: {
        mr: "खालून = (एकूण − वरून) + 1 = (45 − 16) + 1 = 29 + 1 = 30!",
        semi: "Bottom = (45 − 16) + 1 = 30!",
        en: "(45 − 16) + 1 = 30.",
      },
    },
    {
      id: "sk-s3",
      prompt: {
        mr: "अजय डावीकडून १० वा व विजय उजवीकडून १५ वा आहे. जागा बदलल्यास अजय डावीकडून १८ वा होतो. रांगेत एकूण मुले किती?",
        semi: "Ajay=10L, Vijay=15R. After swapping seats, Ajay becomes 18th from left. Total students?",
        en: "Ajay=10L, Vijay=15R; after swap Ajay=18L. Total students:",
      },
      options: [
        { label: "33", correct: false },
        { label: "32", correct: true },
        { label: "31", correct: false },
        { label: "28", correct: false },
      ],
      hint: {
        mr: "Swap सूत्र: अजय(नवीन १८) + विजय(जुनी १५) − 1 = 32!",
        semi: "Total = Ajay(New 18) + Vijay(Old 15) − 1 = 32!",
        en: "18 + 15 − 1 = 32.",
      },
    },
    {
      id: "sk-s4",
      prompt: {
        mr: "वरील प्रश्नात (अजय 10→18, विजय जुना 15 वा), जागा अदलाबदल झाल्यावर विजयची उजवीकडून नवीन जागा कोणती?",
        semi: "In the same swap (Ajay 10L→18L, Vijay old 15R), what is Vijay's new rank from the right?",
        en: "Vijay's new right-end rank after the swap:",
      },
      options: [
        { label: "22", correct: false },
        { label: "23", correct: true },
        { label: "24", correct: false },
        { label: "21", correct: false },
      ],
      hint: {
        mr: "अजय 10 वरून 18 (+8 वाढला) ⇒ विजय 15 वरून 15 + 8 = 23 वा!",
        semi: "Ajay increased by +8 (10→18), so Vijay increases by +8: 15 + 8 = 23rd!",
        en: "15 + (18 − 10) = 23.",
      },
    },
    {
      id: "sk-s5",
      prompt: {
        mr: "वर्तुळाकार टेबलाभोवती केंद्राकडे तोंड (Facing Center) करून बसलेल्या व्यक्तीची 'उजवी बाजू' कोणत्या दिशेने असते?",
        semi: "Around a circular table facing the center, which rotational direction is 'To the Right'?",
        en: "Facing the center of a circle, 'to the right' moves:",
      },
      options: [
        { label: "घड्याळाच्या काट्याच्या दिशेने (Clockwise)", correct: false },
        { label: "घड्याळाच्या काट्याच्या विरुद्ध (Anti-clockwise)", correct: true },
        { label: "केंद्राबाहेर सरळ", correct: false },
        { label: "फक्त वरच्या दिशेने", correct: false },
      ],
      hint: {
        mr: "केंद्राकडे तोंड असल्यास उजवीकडे = Anti-clockwise (↺) व डावीकडे = Clockwise (↻)!",
        semi: "Facing Center: Right = Anti-clockwise (↺)!",
        en: "Inward-facing right hand points anti-clockwise.",
      },
    },
    {
      id: "sk-s6",
      prompt: {
        mr: "८ मित्र वर्तुळात केंद्राकडे तोंड करून बसले आहेत. ज्या व्यक्तीचे तोंड उत्तरेकडे आहे, तिच्या बरोबर समोरच्या व्यक्तीचे तोंड कोणत्या दिशेला असेल?",
        semi: "8 friends sit facing the center. If A faces North, which direction does the person opposite A face?",
        en: "In an inward circle, the person opposite someone facing North faces:",
      },
      options: [
        { label: "उत्तर (North)", correct: false },
        { label: "दक्षिण (South)", correct: true },
        { label: "पूर्व (East)", correct: false },
        { label: "पश्चिम (West)", correct: false },
      ],
      hint: {
        mr: "केंद्राकडे पाहत समोरासमोर बसलेले दोघे विरुद्ध दिशांना पाहतात ⇒ उत्तरच्या समोरचा व्यक्ती दक्षिणेकडे पाहतो!",
        semi: "Opposite inward seats face directly opposite directions ⇒ opposite North-facing is South-facing!",
        en: "Facing inward across a circle puts opposite people facing opposite directions (South).",
      },
    },
    {
      id: "sk-s7",
      prompt: {
        mr: "'A हा B च्या डावीकडे २ रा आहे, जो C च्या समोर बसला आहे' — या वाक्यात 'जो (Who)' कोणासाठी वापरला आहे?",
        semi: "In 'A is 2nd left of B, WHO sits opposite C', whom does 'WHO' refer to?",
        en: "In 'A is 2nd left of B, who sits opposite C', 'who' refers to:",
      },
      options: [
        { label: "A साठी", correct: false },
        { label: "B साठी (जवळचा व्यक्ती)", correct: true },
        { label: "C साठी", correct: false },
        { label: "A व B दोघांसाठी", correct: false },
      ],
      hint: {
        mr: "'जो / ज्याच्या (Who)' सर्वनाम नेहमी त्याच्या अगदी आधी आलेल्या जवळच्या व्यक्तीसाठी (B) असतो!",
        semi: "'Who / जो' always binds to the immediately preceding person (B)!",
        en: "'Who' always modifies the nearest preceding noun (B).",
      },
    },
    {
      id: "sk-s8",
      prompt: {
        mr: "राम डावीकडून १४ वा आणि श्याम उजवीकडून १२ वा आहे; त्यांच्यामध्ये ४ मुले आहेत. तर रांगेत कमाल (Maximum) किती मुले आहेत?",
        semi: "Ram is 14th from left, Shyam is 12th from right, with 4 students between them. Maximum total?",
        en: "14L, 12R, and 4 between them — Maximum students:",
      },
      options: [
        { label: "26", correct: false },
        { label: "30", correct: true },
        { label: "28", correct: false },
        { label: "20", correct: false },
      ],
      hint: {
        mr: "कमाल संख्या = सरळ बेरीज: 14 + 12 + 4 = 30!",
        semi: "Max = 14 + 12 + 4 = 30!",
        en: "Max = L + R + Mid = 30.",
      },
    },
    {
      id: "sk-s9",
      prompt: {
        mr: "राम डावीकडून १४ वा, श्याम उजवीकडून १२ वा आणि मधे ४ मुले आहेत — तर रांगेत किमान (Minimum Overlap) मुले किती?",
        semi: "With Ram 14L, Shyam 12R and 4 between them, what is the Minimum overlapping row size?",
        en: "14L, 12R, 4 between — Minimum overlapping students:",
      },
      options: [
        { label: "22", correct: false },
        { label: "20", correct: true },
        { label: "24", correct: false },
        { label: "18", correct: false },
      ],
      hint: {
        mr: "किमान (Overlap) = L + R − Mid − 2 = 14 + 12 − 4 − 2 = 20!",
        semi: "Min = 14 + 12 − 4 − 2 = 20!",
        en: "Min = 14 + 12 − 4 − 2 = 20.",
      },
    },
    {
      id: "sk-s10",
      prompt: {
        mr: "A, B, C, D, E उत्तरेकडे तोंड करून बसलेत. C मधोमध; A व B टोकांना; D हा C च्या लगत डावीकडे — तर C च्या लगत उजवीकडे कोण?",
        semi: "A..E face North: C in middle, A & B at ends, D immediate left of C. Who is immediate right of C?",
        en: "5 friends facing North: C middle, A & B ends, D left of C. Immediate right of C:",
      },
      options: [
        { label: "D", correct: false },
        { label: "E", correct: true },
        { label: "A", correct: false },
        { label: "B", correct: false },
      ],
      hint: {
        mr: "[A/B, D, C, ?, B/A] या रचनेत C च्या लगत उजवीकडे फक्त 'E' उरतो!",
        semi: "Seat sequence is [A/B, D, C, E, B/A] → E sits immediate right of C!",
        en: "Only E fits between C and the right-end seat.",
      },
    },
  ],
  matchRounds: [
    {
      id: "sk-match-1",
      title: {
        mr: "फेरी १: क्रमवारीची ४ जादूई सूत्रे",
        semi: "Round 1: 4 Essential Ranking Formulas",
        en: "Round 1: Ranking Formulas",
      },
      pairs: [
        { id: "skp1", left: "रांगेतील एकूण मुले (L, R)", rightLatex: "L + R - 1" },
        { id: "skp2", left: "खालून क्रमांक (एकूण T, वरून Top)", rightLatex: "T - \\text{Top} + 1" },
        { id: "skp3", left: "कमाल मुले (मध्यम M मुले)", rightLatex: "L + R + M" },
        { id: "skp4", left: "किमान मुले (Overlap नियम)", rightLatex: "L + R - M - 2" },
      ],
    },
    {
      id: "sk-match-2",
      title: {
        mr: "फेरी २: बैठक दिशा व शब्द नियम",
        semi: "Round 2: Seating Directions & Clauses",
        en: "Round 2: Seating & Connector Rules",
      },
      pairs: [
        { id: "skp5", left: "केंद्राकडे तोंड → उजवी बाजू", rightLatex: "\\text{Anti-clockwise } (\\circlearrowleft)" },
        { id: "skp6", left: "केंद्राकडे तोंड → डावी बाजू", rightLatex: "\\text{Clockwise } (\\circlearrowright)" },
        { id: "skp7", left: "'जो / ज्याचा (Who)' सर्वनाम", rightLatex: "\\text{जवळचा २ रा व्यक्ती}" },
        { id: "skp8", left: "'आणि / परंतु (And)' संयोग", rightLatex: "\\text{पहिला मुख्य व्यक्ती}" },
      ],
    },
  ],
};
