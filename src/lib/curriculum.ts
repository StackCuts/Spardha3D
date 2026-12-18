import type { LocalizedText } from "./i18n";

export type BookId = "ankganit" | "buddhimatta";

export type LevelBadge = "Zero Base" | "Police & TCS" | "MPSC Combine";

export interface ChapterMeta {
  id: string;
  number: number;
  title: LocalizedText;
  subtitle: LocalizedText;
  topicsCount: number;
  levelTag: LevelBadge;
  isDemoReady?: boolean;
  href: string;
  accentBg: string;
  accentText: string;
}

export interface BookMeta {
  id: BookId;
  partLabel: LocalizedText;
  title: LocalizedText;
  shortTitle: string;
  description: LocalizedText;
  gradient: string;
  badgeBg: string;
  chapters: ChapterMeta[];
}

export const SPARDHA_BOOKS: BookMeta[] = [
  {
    id: "ankganit",
    partLabel: {
      mr: "भाग १ — अंकगणित",
      semi: "Part I — Arithmetic (अंकगणित)",
      en: "Part I — Arithmetic (Ankganit)",
    },
    title: {
      mr: "अंकगणित (शून्य पाया ते MPSC)",
      semi: "अंकगणित / Arithmetic (Zero to MPSC)",
      en: "Arithmetic — Zero Foundation to MPSC",
    },
    shortTitle: "अंकगणित",
    description: {
      mr: "पायाभूत गणित, कसोट्या, शेकडेवारी, नफा-तोटा, व्याज, काळ-काम, रेल्वे व क्षेत्रफळ",
      semi: "Foundation Math, Percentage, Profit-Loss, Interest, Time-Work, Trains & Area",
      en: "14 Core Chapters with Basic Step-by-Step + 15-sec Exam Hall Shortcuts",
    },
    gradient: "from-indigo-700 via-blue-700 to-sky-600",
    badgeBg: "bg-indigo-100 text-indigo-800",
    chapters: [
      {
        id: "foundation-math",
        number: 1,
        title: {
          mr: "पायाभूत गणित (शून्य पाया)",
          semi: "Foundation Math (पायाभूत गणित)",
          en: "Foundation Math (Tables, Squares, Divisibility & BODMAS)",
        },
        subtitle: {
          mr: "पाढे १–३०, वर्ग-घन, विभाज्यतेच्या कसोट्या (२ ते ११) व BODMAS नियम",
          semi: "Tables 1–30, Squares/Cubes, Divisibility Tests & BODMAS Rules",
          en: "Calculation base for non-math / rural aspirants + Interactive Lab",
        },
        topicsCount: 4,
        levelTag: "Zero Base",
        isDemoReady: true,
        href: "/books/ankganit/foundation-math/",
        accentBg: "bg-indigo-50",
        accentText: "text-indigo-700",
      },
      {
        id: "number-system",
        number: 2,
        title: {
          mr: "संख्या व संख्यांचे प्रकार",
          semi: "Number System (संख्या पद्धती)",
          en: "Number System & Types of Numbers",
        },
        subtitle: {
          mr: "सम, विषम, मूळ, जोडमूळ, सहमूळ संख्या व एकक स्थानचा अंक ट्रिक",
          semi: "Prime, Co-prime, Twin-prime, Remainder & Unit Digit Shortcuts",
          en: "Classification, Unit Digit Cycle & Remainder Shortcuts",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        href: "/books/ankganit/number-system/",
        accentBg: "bg-blue-50",
        accentText: "text-blue-700",
      },
      {
        id: "fractions-decimals",
        number: 3,
        title: {
          mr: "अपूर्णांक व दशांश अपूर्णांक",
          semi: "Fractions & Decimals (अपूर्णांक)",
          en: "Fractions & Decimals",
        },
        subtitle: {
          mr: "व्यवहारी व आवर्ती दशांश, लहान-मोठेपणा ट्रिक व सरळरूप",
          semi: "Comparing Fractions, Recurring Decimals & Quick Simplification",
          en: "Common, Decimal & Recurring Fractions + Comparison Tricks",
        },
        topicsCount: 4,
        levelTag: "Zero Base",
        href: "/books/ankganit/fractions-decimals/",
        accentBg: "bg-sky-50",
        accentText: "text-sky-700",
      },
      {
        id: "lcm-hcf",
        number: 4,
        title: {
          mr: "ल.सा.वी. व म.सा.वी.",
          semi: "LCM & HCF (ल.सा.वी. व म.सा.वी.)",
          en: "LCM & HCF",
        },
        subtitle: {
          mr: "घंटा व वर्तुळाकार धावणे, दोन संख्यांचा गुणाकार व बाकी उरणारे प्रश्न",
          semi: "Bell Ringing, Remainder Word Problems & Product Rule",
          en: "Division Ladder, Bell/Lap Cycles & Exam Remainder Cases",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        href: "/books/ankganit/lcm-hcf/",
        accentBg: "bg-cyan-50",
        accentText: "text-cyan-700",
      },
      {
        id: "indices-surds",
        number: 5,
        title: {
          mr: "घातांक व करणी",
          semi: "Indices & Surds (घातांक व करणी)",
          en: "Indices & Surds",
        },
        subtitle: {
          mr: "घातांकाचे ८ नियम, अनंत करणी मालिका व तुलना ट्रिक्स",
          semi: "Laws of Exponents, Infinite Surds & Rationalization Tricks",
          en: "Exponent Laws, Nested Roots & Quick Comparison",
        },
        topicsCount: 4,
        levelTag: "MPSC Combine",
        href: "/books/ankganit/indices-surds/",
        accentBg: "bg-violet-50",
        accentText: "text-violet-700",
      },
      {
        id: "averages",
        number: 6,
        title: {
          mr: "सरासरी",
          semi: "Average (सरासरी)",
          en: "Averages",
        },
        subtitle: {
          mr: "नवीन व्यक्ती येणे-जाणे, चुकीने घेतलेला अंक, क्रिकेट धावा व वय सरासरी",
          semi: "Replacement Trick, Batting Average, Deviation Method",
          en: "Deviation Balance Visual + Cricket & Weight Replacement",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        href: "/books/ankganit/averages/",
        accentBg: "bg-indigo-50",
        accentText: "text-indigo-700",
      },
      {
        id: "percentage",
        number: 7,
        title: {
          mr: "शेकडेवारी (टक्केवारी)",
          semi: "Percentage (शेकडेवारी)",
          en: "Percentage",
        },
        subtitle: {
          mr: "अपूर्णांक ते टक्केवारी टेबल, लोकसंख्या वाढ-घट, निवडणूक व उत्तीर्ण-अनुत्तीर्ण",
          semi: "Fraction-to-% Matrix, Population, Election & Sugar Consumption",
          en: "Fraction Conversion, Successive Change & Exam Marks",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        href: "/books/ankganit/percentage/",
        accentBg: "bg-blue-50",
        accentText: "text-blue-700",
      },
      {
        id: "profit-loss",
        number: 8,
        title: {
          mr: "नफा, तोटा व सूट",
          semi: "Profit, Loss & Discount (नफा-तोटा)",
          en: "Profit, Loss & Discount",
        },
        subtitle: {
          mr: "खरेदी-विक्री किंमत, खोटे वजन, छापील किमतीवर सूट व दोन सलग सूट",
          semi: "CP/SP Ratio, Dishonest Dealer, Marked Price & Successive Discount",
          en: "Storefront Visual, Markup/Discount & Dishonest Weight Traps",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        href: "/books/ankganit/profit-loss/",
        accentBg: "bg-sky-50",
        accentText: "text-sky-700",
      },
      {
        id: "ratio-partnership",
        number: 9,
        title: {
          mr: "गुणोत्तर, प्रमाण व भागीदारी",
          semi: "Ratio, Proportion & Partnership",
          en: "Ratio, Proportion & Partnership",
        },
        subtitle: {
          mr: "दुध-पाणी मिश्रण, नाण्यांचे प्रश्न, भांडवल × मुदत = नफा गुणोत्तर",
          semi: "Coins, Alligation Mixtures & Capital × Time Partnership Split",
          en: "Merging Ratios, Mixture Rule & Business Profit Sharing",
        },
        topicsCount: 4,
        levelTag: "MPSC Combine",
        href: "/books/ankganit/ratio-partnership/",
        accentBg: "bg-cyan-50",
        accentText: "text-cyan-700",
      },
      {
        id: "ages",
        number: 10,
        title: {
          mr: "वयवारी",
          semi: "Problems on Ages (वयवारी)",
          en: "Problems on Ages",
        },
        subtitle: {
          mr: "आज, पूर्वी आणि नंतरचे गुणोत्तर — x न मानता क्रॉस-रेशो पद्धत",
          semi: "Past–Present–Future Timeline & Gap-Equalizing Shortcut",
          en: "Age Difference Invariant Visual + 10-Second Ratio Trick",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        href: "/books/ankganit/ages/",
        accentBg: "bg-violet-50",
        accentText: "text-violet-700",
      },
      {
        id: "interest",
        number: 11,
        title: {
          mr: "सरळव्याज व चक्रवाढ व्याज",
          semi: "Simple & Compound Interest",
          en: "Simple & Compound Interest",
        },
        subtitle: {
          mr: "दर व वर्ष स्लायडर, २ व ३ वर्षांच्या चक्रवाढ-सरळव्याज फरकाची ट्री पद्धत",
          semi: "Tree Method, SI-CI Difference Formula & Doubling Years Trick",
          en: "Interactive Rate/Time Lab, Tree Split & SI vs CI Comparison",
        },
        topicsCount: 4,
        levelTag: "MPSC Combine",
        href: "/books/ankganit/interest/",
        accentBg: "bg-indigo-50",
        accentText: "text-indigo-700",
      },
      {
        id: "time-work",
        number: 12,
        title: {
          mr: "काळ, काम व नळ-टाकी",
          semi: "Time, Work & Pipes (काळ-काम-वेग)",
          en: "Time, Work, Wages & Pipes/Cisterns",
        },
        subtitle: {
          mr: "LCM टोटल वर्क पद्धत, मधून काम सोडून जाणे, MDH सूत्र व गळती नळ",
          semi: "LCM Unit Method, Leaving Early, MDH Chain Rule & Tank Leaks",
          en: "Interactive Tank & Worker Sim + LCM Work Efficiency",
        },
        topicsCount: 4,
        levelTag: "MPSC Combine",
        href: "/books/ankganit/time-work/",
        accentBg: "bg-blue-50",
        accentText: "text-blue-700",
      },
      {
        id: "speed-trains",
        number: 13,
        title: {
          mr: "वेग, वेळ, अंतर — रेल्वे व बोट",
          semi: "Speed, Distance, Trains & Boats",
          en: "Speed, Time, Distance, Trains & Boats",
        },
        subtitle: {
          mr: "km/h ↔ m/s रूपांतरण, विरुद्ध/समान दिशा सापेक्ष वेग, बोगदा व प्रवाह",
          semi: "5/18 Trick, Relative Train Crossing Lab & Upstream/Downstream",
          en: "Live Dual-Train Track Visual, Platform Length & River Stream",
        },
        topicsCount: 4,
        levelTag: "MPSC Combine",
        href: "/books/ankganit/speed-trains/",
        accentBg: "bg-sky-50",
        accentText: "text-sky-700",
      },
      {
        id: "mensuration-area",
        number: 14,
        title: {
          mr: "क्षेत्रफळ व घनफळ (भूमिती पाया)",
          semi: "Mensuration (क्षेत्रफळ व घनफळ)",
          en: "Mensuration — Area, Perimeter & 3D Volume",
        },
        subtitle: {
          mr: "चौरस, आयत, त्रिकोण, वर्तुळ, गोलाकार मैदानाचा रस्ता व घनाकृती",
          semi: "2D Plots, Circular Track, Cube, Cylinder, Cone & Sphere 3D",
          en: "3D Geometry Visuals for Police Bharti & MPSC Prelims",
        },
        topicsCount: 4,
        levelTag: "MPSC Combine",
        href: "/books/ankganit/mensuration-area/",
        accentBg: "bg-cyan-50",
        accentText: "text-cyan-700",
      },
    ],
  },
  {
    id: "buddhimatta",
    partLabel: {
      mr: "भाग २ — बुद्धिमत्ता चाचणी",
      semi: "Part II — Reasoning (बुद्धिमत्ता चाचणी)",
      en: "Part II — Logical & Visual Reasoning",
    },
    title: {
      mr: "बुद्धिमत्ता चाचणी (3D व्हिज्युअल)",
      semi: "बुद्धिमत्ता चाचणी / Reasoning (3D Visual)",
      en: "Logical Reasoning with 3D Visual Labs",
    },
    shortTitle: "बुद्धिमत्ता",
    description: {
      mr: "मालिका, कोडिंग, नातेसंबंध, दिशा, घड्याळ, बैठक व्यवस्था व 3D ठोकळे-फासे",
      semi: "Series, Coding, Blood Relations, Clocks, Seating & 3D Dice/Cubes",
      en: "10 High-Scoring Reasoning Topics with 3D Dice, Clock & Mirror Labs",
    },
    gradient: "from-emerald-700 via-teal-700 to-cyan-600",
    badgeBg: "bg-emerald-100 text-emerald-800",
    chapters: [
      {
        id: "series",
        number: 1,
        title: {
          mr: "संख्या व अक्षर मालिका",
          semi: "Number & Alphabet Series (मालिका)",
          en: "Number, Letter & Mixed Series",
        },
        subtitle: {
          mr: "फरकांची मालिका, वर्ग-घन फरक, चुकीचे पद ओळखणे व लयबद्ध गट मालिका",
          semi: "Difference Ladder, Wrong Term Spotting & Cyclic Letter Groups",
          en: "Pattern Ladder, Odd-One-Out & EJOTY Alphabet Matrix",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        href: "/books/buddhimatta/series/",
        accentBg: "bg-emerald-50",
        accentText: "text-emerald-700",
      },
      {
        id: "coding-decoding",
        number: 2,
        title: {
          mr: "सांकेतिक भाषा (कोडिंग-डिकोडिंग)",
          semi: "Coding-Decoding (सांकेतिक भाषा)",
          en: "Coding & Decoding",
        },
        subtitle: {
          mr: "A–Z क्रमांक व विरुद्ध अक्षर ट्रिक, शब्द-कोड व नवीन TCS चिन्ह पॅटर्न",
          semi: "Opposite Pairs, Shift Matrix & Sentence Substitution Coding",
          en: "Positional Shifts, Reverse Pairs & Chinese Coding Elimination",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        href: "/books/buddhimatta/coding-decoding/",
        accentBg: "bg-teal-50",
        accentText: "text-teal-700",
      },
      {
        id: "blood-relations",
        number: 3,
        title: {
          mr: "नातेसंबंध",
          semi: "Blood Relations (नातेसंबंध)",
          en: "Blood Relations",
        },
        subtitle: {
          mr: "पिढी चार्ट (+ / - चिन्ह नियम), फोटोतील व्यक्ती व सांकेतिक नाती",
          semi: "Generation Tree Diagram, Pointing-to-Photo & Coded Relations",
          en: "Visual Family Tree Builder for Marathi & MPSC Word Traps",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        href: "/books/buddhimatta/blood-relations/",
        accentBg: "bg-cyan-50",
        accentText: "text-cyan-700",
      },
      {
        id: "direction-sense",
        number: 4,
        title: {
          mr: "दिशा व अंतर (पायथागोरस)",
          semi: "Direction Sense (दिशा व अंतर)",
          en: "Direction & Distance Sense",
        },
        subtitle: {
          mr: "८ दिशा होकायंत्र, ९०°/१३५° वळण, सावली व किमान अंतर त्रिकुट",
          semi: "Interactive Compass, Shadow at Sunrise/Sunset & Shortest Distance",
          en: "Live Turn Simulator, Morning/Evening Shadow & Triplets",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        href: "/books/buddhimatta/direction-sense/",
        accentBg: "bg-sky-50",
        accentText: "text-sky-700",
      },
      {
        id: "clock-calendar",
        number: 5,
        title: {
          mr: "घड्याळ व दिनदर्शिका",
          semi: "Clock & Calendar (घड्याळ व कॅलेंडर)",
          en: "Clocks & Calendars",
        },
        subtitle: {
          mr: "काट्यांमधील कोन (३०H − ५.५M), घड्याळ आरसा, लीप वर्ष व विषम दिवस",
          semi: "Interactive Clock Angle, 0°/90°/180° Overlaps & Calendar Odd Days",
          en: "Interactive Clock Hands, Mirror Time & Leap-Year Day Finder",
        },
        topicsCount: 4,
        levelTag: "MPSC Combine",
        href: "/books/buddhimatta/clock-calendar/",
        accentBg: "bg-emerald-50",
        accentText: "text-emerald-700",
      },
      {
        id: "seating-ranking",
        number: 6,
        title: {
          mr: "क्रमवारी व बैठक व्यवस्था",
          semi: "Ranking & Seating Arrangement",
          en: "Order, Ranking & Seating Arrangement",
        },
        subtitle: {
          mr: "रांगेतील एकूण मुले (L + R − 1), अदलाबदल, वर्तुळाकार व चौरस बैठक",
          semi: "Row Swap Formula, Circular Center-Facing & Multi-Row Puzzles",
          en: "Interactive Seat Visualizer for TCS & MPSC Group B/C",
        },
        topicsCount: 4,
        levelTag: "MPSC Combine",
        href: "/books/buddhimatta/seating-ranking/",
        accentBg: "bg-teal-50",
        accentText: "text-teal-700",
      },
      {
        id: "cubes-dice",
        number: 7,
        title: {
          mr: "ठोकळे व फासे (3D लॅब)",
          semi: "Cubes & Dice — 3D Lab (ठोकळे व फासे)",
          en: "3D Cubes, Dice & Painted Block Cuts",
        },
        subtitle: {
          mr: "मानक व सामान्य फासा, घड्याळ काटा नियम, उघडलेला फासा व रंगीत घन कापणे",
          semi: "Interactive 3D Cube Rotation, Opposite Face Rule & Painted Cuts",
          en: "Spin real 3D Dice, unfold Cube Nets & count 1/2/3-face cuts",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        isDemoReady: true,
        href: "/books/buddhimatta/cubes-dice/",
        accentBg: "bg-cyan-50",
        accentText: "text-cyan-700",
      },
      {
        id: "counting-mirror",
        number: 8,
        title: {
          mr: "आकृत्या मोजणे, आरसा व जलप्रतिमा",
          semi: "Counting Figures, Mirror & Water Image",
          en: "Counting Triangles/Squares, Mirror, Water & Paper Fold",
        },
        subtitle: {
          mr: "त्रिकोण-चौरस मोजण्याच्या ट्रिक्स, जल-आरसा प्रतिमा व कागद घडी काप",
          semi: "Base-Sum Triangle Trick, Mirror/Water Flip & Paper Cutting",
          en: "Visual Figure Breakdown & Symmetry Folding Simulator",
        },
        topicsCount: 4,
        levelTag: "Police & TCS",
        href: "/books/buddhimatta/counting-mirror/",
        accentBg: "bg-sky-50",
        accentText: "text-sky-700",
      },
      {
        id: "venn-syllogism",
        number: 9,
        title: {
          mr: "वेन आकृत्या व तर्कशास्त्र",
          semi: "Venn Diagrams & Syllogism (वेन आकृत्या)",
          en: "Venn Diagrams & Statements–Conclusions",
        },
        subtitle: {
          mr: "'सर्व', 'काही', 'कोणताही नाही' विधाने, किमान शक्य वेन आकृती व 'फक्त काही' ट्रॅप",
          semi: "All / Some / No Overlap Diagrams, Either-Or & Only-A-Few Rules",
          en: "Interactive Overlapping Sets & MPSC/TCS Logic Validation",
        },
        topicsCount: 4,
        levelTag: "MPSC Combine",
        href: "/books/buddhimatta/venn-syllogism/",
        accentBg: "bg-emerald-50",
        accentText: "text-emerald-700",
      },
      {
        id: "puzzles",
        number: 10,
        title: {
          mr: "कूटप्रश्न व तुलनात्मक कोडी",
          semi: "Logical Puzzles (कूटप्रश्न व कोडी)",
          en: "Analytical Puzzles, Cryptarithmetic & Decision Logic",
        },
        subtitle: {
          mr: "तुलना, मजले-शहर कोडी, हातमिळवणी/सामने सूत्र व अटींवर आधारित प्रश्न",
          semi: "Handshake n(n-1)/2, Floor/Profession Grids & MPSC Caselets",
          en: "Structured Grid Solving for High-Level MPSC Combine Prelims",
        },
        topicsCount: 4,
        levelTag: "MPSC Combine",
        href: "/books/buddhimatta/puzzles/",
        accentBg: "bg-teal-50",
        accentText: "text-teal-700",
      },
    ],
  },
];

export const ALL_SPARDHA_CHAPTERS = SPARDHA_BOOKS.flatMap((book) =>
  book.chapters.map((ch) => ({ ...ch, bookId: book.id })),
);
