import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const PERCENTAGE_MODULES: ChapterTopicModule[] = [
  {
    id: "percentage-m1",
    shortCode: "M1",
    badge: "अपूर्णांक %",
    title: {
      mr: "अपूर्णांक ते टक्केवारी टेबल व AB रूल (जास्त/कमी %)",
      semi: "Fraction ↔ Percentage Table & AB Rule",
      en: "Fraction-to-% Matrix & Reverse % Rule",
    },
    summary: {
      mr: "१६⅔% किंवा १२.५% सारख्या गणितांत ×(1/100) करू नका — १/२ ते १/१६ चे अपूर्णांक थेट वापरा! तसेच 'A हा B पेक्षा २५% जास्त' तर B किती % कमी यासाठी AB रूल वापरा.",
      semi: "Turn ugly mixed percents like 16⅔% into 1/6 instantly, and master the AB Reverse % rule!",
      en: "Use standard Fraction ↔ % values and the AB rule for instant comparison questions.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (१०० मानून तुलना)",
      semi: "Method 1: Base-100 Comparison",
      en: "Method 1: Assume Base = 100",
    },
    basicBody: {
      mr: "जर B = 100 मानला आणि A हा B पेक्षा 25% जास्त असेल, तर A = 125 होतो. आता B (100) हा A (125) पेक्षा 25 ने लहान आहे; म्हणून टक्के कमी = (25 ÷ 125) × 100 = 20%!",
      semi: "Set B = 100 ⇒ A = 125. Difference 25 is compared on NEW base A = 125 ⇒ (25/125)×100 = 20%.",
      en: "Let B = 100 so A = 125; % less of B w.r.t A is (25/125) × 100 = 20%.",
    },
    shortcutTitle: {
      mr: "पद्धत २: Spardha3D अपूर्णांक शिडी व AB सूत्र",
      semi: "Method 2: Fraction Ladder & Instant AB Formula",
      en: "Method 2: 2-Sec Fraction Shift & AB Rule",
    },
    shortcutBody: {
      mr: "१/२=50%, १/३=33⅓%, १/४=25%, १/५=20%, १/६=16⅔%, १/७=14²⁄₇%, १/८=12.5%, १/९=11⅑%, १/११=9¹⁄₁₁%, १/१२=8⅓%! AB रूल: जर 1/n जास्त (+) तर उलट 1/(n+1) कमी (−)!",
      semi: "Shortcut: If A is +1/n more than B, B is ALWAYS −1/(n+1) less than A! (+1/4 = +25% ⇒ −1/5 = −20%).",
      en: "If A exceeds B by +1/n, then B is less than A by −1/(n+1). Zero division!",
    },
    shortcutFormulaLatex:
      "\\text{कमी}\\% = \\frac{x}{100+x}\\times 100 \\quad|\\quad \\text{जास्त}\\% = \\frac{x}{100-x}\\times 100",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): ३६० चे १६⅔% + ८०० चे १२.५% बरोबर किती?",
      semi: "Ex (Police Bharti): Find 16⅔% of 360 + 12.5% of 800.",
      en: "Ex: Evaluate 16⅔% of 360 + 12.5% of 800.",
    },
    exampleAnswer: {
      mr: "१६⅔% = १/६ आणि १२.५% = १/८ ⇒ (360 × 1/6) + (800 × 1/8) = 60 + 100 = 160! (३ सेकंदांत उत्तर!)",
      semi: "16⅔% = 1/6, 12.5% = 1/8 ⇒ (360/6) + (800/8) = 60 + 100 = 160!",
      en: "(360 / 6) + (800 / 8) = 60 + 100 = 160!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: 'A हा B पेक्षा २५% जास्त तर B हा A पेक्षा २५% च कमी' असा पर्याय पहिल्याच क्रमांकावर असतो — तळाशी 'पेक्षा / च्या (Of/Than)' नंतरची संख्या नेहमी छेदात ठेवा!",
      semi: "Trap: 25% more NEVER means 25% less! The number after 'than / च्या' ALWAYS goes in denominator!",
      en: "Trap: Always divide by the value following 'than' (here A = 125, not B = 100).",
    },
  },
  {
    id: "percentage-m2",
    shortCode: "M2",
    badge: "सलग वाढ-घट",
    title: {
      mr: "सलग वाढ-घट, लोकसंख्या व साखर-खर्च स्थिर नियम",
      semi: "Successive %, Population & Sugar-Budget Trick",
      en: "Successive Change, Population & Price×Consumption",
    },
    summary: {
      mr: "सलग बदल (क्षेत्रफळ, पगार, सूट, लोकसंख्या) एका ओळीत x + y + xy/100 ने काढा; तसेच चहा-साखर दर वाढल्यास वापर किती % कमी करावा ते १० सेकंदांत सोडवा.",
      semi: "Combine two successive % shifts using x + y + xy/100 and balance Price×Consumption effortlessly.",
      en: "Use x + y + xy/100 for areas, salaries, discounts, and compound population shifts.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (१०० मानून दोन टप्पे)",
      semi: "Method 1: Base-100 Two-Step Multiplication",
      en: "Method 1: Sequential Multipliers on 100",
    },
    basicBody: {
      mr: "१०० वर आधी +20% म्हणजे 120; नंतर 120 वर −20% म्हणजे 120 × 80/100 = 96. सुरुवातीचे 100 व शेवटचे 96 ⇒ 4% घट (Loss)!",
      semi: "100 → (+20%) → 120 → (−20%) → 96. Comparing 96 vs 100 gives −4% net loss.",
      en: "100 × 1.2 × 0.8 = 96, showing a net −4% change.",
    },
    shortcutTitle: {
      mr: "पद्धत २: रामबाण सलग सूत्र & लोकसंख्या गुणोत्तर",
      semi: "Method 2: Successive Formula & Ratio Multiplication",
      en: "Method 2: x + y + xy/100 & Ratio Chain",
    },
    shortcutBody: {
      mr: "सलग बदल = x + y + (xy/100). जर समान +x% व −x% असेल तर नेहमी घटच होते = −(x²/100)%! लोकसंख्या २ वर्षांपूर्वीची काढण्यासाठी 'भाग द्या' (÷ (1+r/100)²).",
      semi: "Equal +x% & −x% ALWAYS yields loss = −x²/100%! Past population = Present ÷ (1 + r/100)^n.",
      en: "Equal ±x% gives −(x²/100)%. For past population divide by (1+r/100)^n; for future multiply.",
    },
    shortcutFormulaLatex:
      "\\text{Net}\\% = x + y + \\frac{xy}{100} \\quad|\\quad +x,-x \\Rightarrow -\\frac{x^2}{100}\\%",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): साखरेचे दर २५% वाढल्यास गृहिणीने खर्च स्थिर ठेवण्यासाठी वापर किती टक्के कमी करावा?",
      semi: "Ex (Talathi TCS): Sugar price rises by 25%. By what % must consumption be cut to keep spend same?",
      en: "Ex: Sugar price rises 25%. By what % should consumption decrease for zero budget rise?",
    },
    exampleAnswer: {
      mr: "दर +25% (+1/4: 4 → 5) तर वापर 5 → 4 म्हणजे (1/5) × 100 = 20% कमी करावा! (सूत्र: 25/125 × 100 = 20%).",
      semi: "Price 4→5 (+25%) ⇒ Consumption 5→4 = −1/5 = 20% cut!",
      en: "Cut% = (25 / 125) × 100 = 20%!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: एका आयताची लांबी +20% वाढली व रुंदी −20% कमी झाली तर क्षेत्रफळ बदल '0% (काहीच फरक नाही)' मानू नका — नेहमी −4% घट होते!",
      semi: "Trap: +20% length & −20% breadth is NEVER 0% change! Always −(20²/100) = −4%!",
      en: "Trap: +20% and −20% do not cancel to 0%; they produce −4%.",
    },
  },
  {
    id: "percentage-m3",
    shortCode: "M3",
    badge: "निवडणूक %",
    title: {
      mr: "निवडणूक मतदान व 'उरलेल्यापैकी' उत्पन्न-खर्च साखळी",
      semi: "Elections (Valid/Invalid) & Remaining-Income Chain",
      en: "Election Vote Margins & Remaining-of-Remaining Chain",
    },
    summary: {
      mr: "निवडणुकीत एकूण मते vs वैध मते हा फरक ओळखा; तसेच उत्पन्न-खर्च गणितात 'उरलेल्यापैकी (Of Remaining)' शब्द आल्यास सलग अपूर्णांक गुणाकाराची साखळी वापरा.",
      semi: "Distinguish Total vs Valid votes cleanly, and use fraction chains whenever 'Of Remaining' appears!",
      en: "Separate Total vs Valid votes in elections and multiply survival fractions for 'of remaining' expenses.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (ट्री / पायरी डायग्राम)",
      semi: "Method 1: 100x Stepwise Tree",
      en: "Method 1: Step-by-Step 100x Tree",
    },
    basicBody: {
      mr: "एकूण मते 100x माना. 20% बाद ⇒ वैध मते = 80x. आता विजयी उमेदवाराला वैध 80x च्या 60% = 48x आणि पराभूत उमेदवाराला उरलेले 40% = 32x ⇒ फरक = 16x = 1600 ⇒ x=100 ⇒ एकूण = 10,000!",
      semi: "Total=100x → Invalid 20% → Valid=80x → Winner 60% of 80x=48x, Loser=32x ⇒ Diff 16x=1600 ⇒ Total=10,000.",
      en: "Trace 100x → Valid 80x → Winner 48x vs Loser 32x → Diff 16x = 1600.",
    },
    shortcutTitle: {
      mr: "पद्धत २: वन-लाइन अपूर्णांक साखळी (Chain Multiply)",
      semi: "Method 2: One-Line Fraction Chain",
      en: "Method 2: Direct One-Line Multiplier",
    },
    shortcutBody: {
      mr: "निवडणूक: T × (वैध %) × (w − l)% = मताधिक्य! उत्पन्न-खर्च: T × (1−x₁%) × (1−x₂%) = अंतिम शिल्लक! अवघे १० सेकंदांत समीकरण मांडले जाते.",
      semi: "Election: T × ValidFrac × (2w − 1) = Margin! Expenses: Income × Rem₁ × Rem₂ = Savings!",
      en: "Chain multiply survival/valid fraction with win margin (w−l)% in one single line.",
    },
    shortcutFormulaLatex:
      "T \\times (\\text{Valid}) \\times (2w - 1) = \\text{Margin}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): एका निवडणुकीत २०% मते अवैध ठरली; विजयी उमेदवाराने वैध मतांच्या ६०% मते मिळवून १६०० मतांनी विजय मिळवला, तर एकूण मतदान किती?",
      semi: "Ex (MPSC Combine): 20% votes invalid. Winner gets 60% of VALID votes and wins by 1,600 votes. Total votes?",
      en: "Ex: 20% votes invalid; winner gets 60% of valid votes and wins by 1,600. Find total votes.",
    },
    exampleAnswer: {
      mr: "T × (4/5) × (60% − 40%) = 1600 ⇒ T × (4/5) × (1/5) = 1600 ⇒ T = 1600 × 25 / 4 = 10,000 मते!",
      semi: "T × (0.80) × (0.20) = 1600 ⇒ 0.16 T = 1600 ⇒ T = 10,000 votes!",
      en: "T × 0.8 × 0.2 = 1600 ⇒ T = 10,000 votes!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: विजयी उमेदवाराला 'वैध मतांच्या' 60% मिळाल्यास पराभूतला 40% मिळतात; पण 'एकूण मतांच्या' 60% म्हटल्यास पराभूतला (Valid − 60% Total) मिळतात — शब्द काळजीपूर्वक वाचा!",
      semi: "Trap: Check whether winner got 60% of VALID votes or 60% of TOTAL votes; and never add 'of remaining' percents linearly!",
      en: "Trap: Read carefully whether % share is of VALID votes or TOTAL votes.",
    },
  },
  {
    id: "percentage-m4",
    shortCode: "M4",
    badge: "पास-नापास %",
    title: {
      mr: "उत्तीर्ण-अनुत्तीर्ण गुण ट्रिक व वेन-डायग्राम पास %",
      semi: "Pass/Fail Marks Shortcut & Exam Venn %",
      en: "Pass/Fail Marks Formula & Two-Subject Venn %",
    },
    summary: {
      mr: "दोन विद्यार्थ्यांचे % गुण व पासपेक्षा कमी/जास्त गुण दिले असल्यास पास रेषा समान मानून Δ% = गुणांमधील फरक काढा; तसेच दोन विषयांच्या नापास-पास प्रश्नांत n(A∪B) नियम वापरा.",
      semi: "Equate passing marks line using Δ% = mark gap trick, and solve dual-subject exams via Venn %.",
      en: "Use % difference = mark difference to find max marks in 5 seconds.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (पास गुण x मानून समीकरण)",
      semi: "Method 1: Equating Passing Score",
      en: "Method 1: Equal Passing Threshold Equation",
    },
    basicBody: {
      mr: "एकूण गुण M माना. पहिल्याचे पास गुण = 30% of M + 20 आणि दुसऱ्याचे पास गुण = 40% of M − 30. दोन्ही समान मानता 10% of M = 50 ⇒ M = 500 गुण!",
      semi: "Pass Score = 0.30M + 20 = 0.40M − 30 ⇒ 0.10M = 50 ⇒ Max Marks M = 500.",
      en: "0.30M + 20 = 0.40M − 30 → 10% of M = 50 → M = 500.",
    },
    shortcutTitle: {
      mr: "पद्धत २: '% फरक = गुणांची बेरीज/वजाबाकी' & वेन ट्रिक",
      semi: "Method 2: Instant Δ% Trick & Unified Venn Rule",
      en: "Method 2: Δ% = Mark Spread & Pass-Pass-Pass Venn",
    },
    shortcutBody: {
      mr: "१ पास + १ नापास ⇒ गुण जोडा; दोन्ही पास/दोन्ही नापास ⇒ गुण वजा करा! तोंडी: Δ% = Spread ⇒ 100% = M. वेनसाठी तिन्ही संख्या एकाच युनिटमध्ये ('पास' किंवा 'नापास') आणा: एकूण पास = A + B − Both!",
      semi: "Opposite sides (Fail+Extra) ADD marks; same sides SUBTRACT! For Venn, convert all 3 stats to PASS (or all to FAIL), then Union = A + B − Both.",
      en: "Opposite signs add; same signs subtract. Convert all Venn terms to the same label (all Pass or all Fail).",
    },
    shortcutFormulaLatex:
      "M = \\frac{\\text{Fail} + \\text{Extra}}{\\%_2 - \\%_1}\\times 100",
    examplePrompt: {
      mr: "उदा. (पोलीस/तलाठी): एका परीक्षेत ६०% विद्यार्थी गणितात, ७०% इंग्रजीत आणि ५०% दोन्ही विषयांत पास झाले, तर दोन्ही विषयांत किती % विद्यार्थी नापास झाले?",
      semi: "Ex (Exam): 60% passed Math, 70% passed English, 50% passed BOTH. What % failed BOTH?",
      en: "Ex: 60% passed Math, 70% English, 50% both. Find % who failed both.",
    },
    exampleAnswer: {
      mr: "किमान एका विषयात पास = 60% + 70% − 50% = 80%! म्हणून दोन्ही विषयांत नापास = 100% − 80% = 20%!",
      semi: "Passed in at least 1 = 60 + 70 − 50 = 80% ⇒ Failed BOTH = 100 − 80 = 20%!",
      en: "At least one pass = 60 + 70 − 50 = 80%; failed both = 20%!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: एका वाक्यात 'नापास %' व दोन्हीमध्ये 'पास %' दिले असल्यास थेट 60+70−50 करू नका! आधी तिघांना 'पास' किंवा तिघांना 'नापास' करून मगच A + B − Both लावा.",
      semi: "Trap: Never mix Pass% with Fail% inside A + B − Both! Convert all three to the SAME type first.",
      en: "Trap: Always convert all three Venn numbers to the same state (all Pass or all Fail).",
    },
  },
];

export const PERCENTAGE_GAME_DECK: ChapterGameDeck = {
  chapterId: "percentage",
  chapterTitle: {
    mr: "शेकडेवारी (टक्केवारी)",
    semi: "Percentage",
    en: "Percentage",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत अपूर्णांक %, AB रूल, सलग बदल, निवडणूक व पास गुण सोडवा!",
    semi: "60-second Police Bharti, Talathi TCS & MPSC Speed Sprint!",
    en: "Master Fraction %, AB Rule, Successive & Elections in 60 seconds!",
  },
  matchSubtitle: {
    mr: "अपूर्णांक ते टक्के आणि झटपट बदलांच्या जोड्या जुळवा.",
    semi: "Match Fractions to % and Successive Change Shortcuts.",
    en: "Pair Fractions & Percentage rules accurately.",
  },
  sprintCards: [
    {
      id: "pc-s1",
      prompt: {
        mr: "३६० चे १६⅔% + ८०० चे १२.५% = किती?",
        semi: "16⅔% of 360 + 12.5% of 800 = ?",
        en: "Evaluate 16⅔% of 360 + 12.5% of 800:",
      },
      promptLatex: "\\frac{1}{6}\\times 360 + \\frac{1}{8}\\times 800",
      options: [
        { label: "140", correct: false },
        { label: "160", correct: true },
        { label: "180", correct: false },
        { label: "150", correct: false },
      ],
      hint: {
        mr: "16⅔% = 1/6 (60) व 12.5% = 1/8 (100) ⇒ 60 + 100 = 160.",
        semi: "60 + 100 = 160.",
        en: "360/6 + 800/8 = 160.",
      },
    },
    {
      id: "pc-s2",
      prompt: {
        mr: "A चे उत्पन्न B पेक्षा २५% जास्त आहे, तर B चे उत्पन्न A पेक्षा किती टक्के कमी आहे?",
        semi: "A's income is 25% MORE than B's. How much % LESS is B's than A's?",
        en: "A earns 25% more than B. By what % does B earn less than A?",
      },
      options: [
        { label: "25%", correct: false },
        { label: "20%", correct: true },
        { label: "15%", correct: false },
        { label: "33.33%", correct: false },
      ],
      hint: {
        mr: "+25% (+1/4) ⇒ उलट −1/5 = 20% कमी! (25/125 × 100 = 20%).",
        semi: "25 / (100+25) × 100 = 20%.",
        en: "AB Rule: 25/125 = 20%.",
      },
    },
    {
      id: "pc-s3",
      prompt: {
        mr: "साखरेचे दर २०% ने कमी झाले, तर खर्च न वाढवता वापर किती टक्के वाढवता येईल?",
        semi: "Sugar price drops by 20%. By what % can consumption rise with same spend?",
        en: "Sugar price falls 20%. By what % can consumption increase for equal budget?",
      },
      options: [
        { label: "16⅔%", correct: false },
        { label: "20%", correct: false },
        { label: "25%", correct: true },
        { label: "30%", correct: false },
      ],
      hint: {
        mr: "20 / (100 − 20) × 100 = 20/80 × 100 = 25% वाढ.",
        semi: "−1/5 ⇒ +1/4 = +25%.",
        en: "20/80 × 100 = 25%.",
      },
    },
    {
      id: "pc-s4",
      prompt: {
        mr: "एका वस्तूची किंमत आधी २०% वाढवून नंतर २०% कमी केली, तर मूळ किमतीत निव्वळ बदल किती?",
        semi: "Price is increased by 20% then decreased by 20%. Net % change?",
        en: "Price increases 20%, then decreases 20%. Net percentage change:",
      },
      promptLatex: "-\\frac{x^2}{100}\\%",
      options: [
        { label: "0% (काहीच बदल नाही)", correct: false },
        { label: "4% घट (−4%)", correct: true },
        { label: "4% वाढ (+4%)", correct: false },
        { label: "2% घट (−2%)", correct: false },
      ],
      hint: {
        mr: "+20% व −20% = −(20²/100)% = 4% घट.",
        semi: "−(20²/100)% = −4%.",
        en: "Always a loss of x²/100 = 4%.",
      },
    },
    {
      id: "pc-s5",
      prompt: {
        mr: "चौरसाची प्रत्येक बाजू १०% ने वाढविल्यास त्याच्या क्षेत्रफळात किती टक्के वाढ होईल?",
        semi: "If each side of a square increases by 10%, % increase in area?",
        en: "Side of a square increases by 10%. Area increases by:",
      },
      options: [
        { label: "20%", correct: false },
        { label: "21%", correct: true },
        { label: "10%", correct: false },
        { label: "25%", correct: false },
      ],
      hint: {
        mr: "10 + 10 + (10×10)/100 = 21% वाढ.",
        semi: "10 + 10 + 1 = 21%.",
        en: "10 + 10 + (100/100) = 21%.",
      },
    },
    {
      id: "pc-s6",
      prompt: {
        mr: "एका गावाची लोकसंख्या दरवर्षी १०% वाढते. आज ती १२,१०० असल्यास २ वर्षांपूर्वी किती होती?",
        semi: "Town population grows 10%/yr. Today 12,100. What was it 2 years ago?",
        en: "Population rises 10%/yr and is 12,100 today. Population 2 years ago:",
      },
      options: [
        { label: "9,680", correct: false },
        { label: "10,000", correct: true },
        { label: "11,000", correct: false },
        { label: "10,500", correct: false },
      ],
      hint: {
        mr: "12100 ÷ (1.1 × 1.1) = 12100 ÷ 1.21 = 10,000.",
        semi: "12100 / 1.21 = 10,000.",
        en: "Past = Present / 1.1² = 10,000.",
      },
    },
    {
      id: "pc-s7",
      prompt: {
        mr: "एका निवडणुकीत २०% मते बाद झाली. विजयी उमेदवाराला वैध मतांच्या ६०% मते मिळून तो १६०० मतांनी जिंकला, तर एकूण मते किती?",
        semi: "20% votes invalid. Winner gets 60% of valid votes & wins by 1,600. Total votes?",
        en: "20% votes invalid. Winner takes 60% of valid votes & wins by 1,600. Total:",
      },
      options: [
        { label: "8,000", correct: false },
        { label: "10,000", correct: true },
        { label: "12,000", correct: false },
        { label: "16,000", correct: false },
      ],
      hint: {
        mr: "T × 0.80 × (60%−40%) = 1600 ⇒ 0.16 T = 1600 ⇒ T = 10,000.",
        semi: "T × 0.8 × 0.2 = 1600 ⇒ 10,000.",
        en: "0.16 × Total = 1600 ⇒ 10,000.",
      },
    },
    {
      id: "pc-s8",
      prompt: {
        mr: "राम उत्पन्नाच्या २०% अन्नावर व उरलेल्यापैकी २५% घरभाड्यावर खर्च करतो. उरलेले ₹६,००० शिल्लक असल्यास एकूण उत्पन्न किती?",
        semi: "Spends 20% on food & 25% of REMAINING on rent, saves ₹6,000. Income?",
        en: "Spends 20% on food and 25% of remaining on rent, saving ₹6,000. Total income:",
      },
      options: [
        { label: "₹12,000", correct: false },
        { label: "₹10,000", correct: true },
        { label: "₹10,909", correct: false },
        { label: "₹8,500", correct: false },
      ],
      hint: {
        mr: "100 → 80 → 80×0.75 = 60% = ₹6,000 ⇒ 100% = ₹10,000.",
        semi: "0.80 × 0.75 = 0.60 ⇒ 6000/0.6 = ₹10,000.",
        en: "0.8 × 0.75 × Income = 6000 ⇒ ₹10,000.",
      },
    },
    {
      id: "pc-s9",
      prompt: {
        mr: "एका विद्यार्थ्यास ३०% गुण मिळून तो २० गुणांनी नापास झाला; दुसऱ्यास ४०% मिळून पासापेक्षा ३० गुण जास्त मिळाले, तर एकूण गुण किती?",
        semi: "30% marks fails by 20; 40% scores 30 above pass mark. Maximum marks?",
        en: "30% fails by 20 marks; 40% gets 30 more than pass. Maximum marks:",
      },
      promptLatex: "M = \\frac{20 + 30}{40\\% - 30\\%}",
      options: [
        { label: "400", correct: false },
        { label: "500", correct: true },
        { label: "600", correct: false },
        { label: "250", correct: false },
      ],
      hint: {
        mr: "(40 − 30)% = 20 + 30 ⇒ 10% = 50 ⇒ 100% = 500 गुण.",
        semi: "10% = 50 ⇒ 100% = 500.",
        en: "10% = 50 → Max marks = 500.",
      },
    },
    {
      id: "pc-s10",
      prompt: {
        mr: "एका परीक्षेत ६०% विद्यार्थी गणितात, ७०% इंग्रजीत व ५०% दोन्ही विषयांत पास झाले, तर दोन्ही विषयांत नापास किती %?",
        semi: "60% pass Math, 70% pass English, 50% pass BOTH. % failed BOTH?",
        en: "60% pass Math, 70% English, 50% both. % who failed both subjects:",
      },
      options: [
        { label: "10%", correct: false },
        { label: "20%", correct: true },
        { label: "30%", correct: false },
        { label: "15%", correct: false },
      ],
      hint: {
        mr: "किमान एक पास = 60 + 70 − 50 = 80% ⇒ दोन्ही नापास = 100 − 80 = 20%.",
        semi: "Pass >=1: 60+70−50 = 80% ⇒ Both fail = 20%.",
        en: "100 − (60 + 70 − 50) = 20%.",
      },
    },
  ],
  matchRounds: [
    {
      id: "pc-mr-1",
      title: {
        mr: "राउंड १: टक्केवारी ते अपूर्णांक",
        semi: "Round 1: Mixed % to Fraction Match",
        en: "Round 1: Percentage to Fraction",
      },
      pairs: [
        { id: "pcp1", left: "16⅔%", rightLatex: "\\frac{1}{6}" },
        { id: "pcp2", left: "12.5%", rightLatex: "\\frac{1}{8}" },
        { id: "pcp3", left: "11⅑%", rightLatex: "\\frac{1}{9}" },
        { id: "pcp4", left: "37.5%", rightLatex: "\\frac{3}{8}" },
      ],
    },
    {
      id: "pc-mr-2",
      title: {
        mr: "राउंड २: सलग बदल व AB रूल",
        semi: "Round 2: Successive & AB Shortcuts",
        en: "Round 2: Successive & Reverse %",
      },
      pairs: [
        { id: "pcp5", left: "+x% व −x% सलग बदल", rightLatex: "-\\frac{x^2}{100}\\%" },
        { id: "pcp6", left: "A पेक्षा B: +25% ⇒ उलट", rightLatex: "-20\\%" },
        { id: "pcp7", left: "+10% व +10% वाढ", rightLatex: "+21\\%" },
        { id: "pcp8", left: "−20% व −30% सूट", rightLatex: "-44\\%" },
      ],
    },
  ],
};
