import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const DIRECTION_SENSE_MODULES: ChapterTopicModule[] = [
  {
    id: "direction-sense-m1",
    shortCode: "M1",
    badge: "८ दिशा",
    title: {
      mr: "८ दिशा होकायंत्र व उजवे-डावे वळण (L-R Cancel)",
      semi: "8 Directions Compass & Left-Right Turn Cancel Rule",
      en: "8 Directions & Left-Right Cancellation Shortcut",
    },
    summary: {
      mr: "प्रत्येक उजवे वळण म्हणजे ९०° घड्याळाच्या दिशेने (CW) आणि प्रत्येक डावे वळण म्हणजे ९०° उलट दिशेने (ACW); एक L व एक R परस्परांना कापतात.",
      semi: "Right = +90° Clockwise, Left = −90° Anticlockwise. Every Left + Right pair cancels to 0°!",
      en: "Cancel matching Left-Right pairs first to find final facing direction in 3 seconds.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (NEWS व उपदिशा)",
      semi: "Method 1: Zero Base (4 Main + 4 Sub-Directions)",
      en: "Method 1: Standard North-Up Compass Grid",
    },
    basicBody: {
      mr: "कागदावर नेहमी वर = उत्तर (N), खाली = दक्षिण (S), उजवीकडे = पूर्व (E), डावीकडे = पश्चिम (W) घ्या. उपदिशा: ईशान्य (NE), आग्नेय (SE), नैऋत्य (SW), वायव्य (NW).",
      semi: "Standard layout: Top=North, Bottom=South, Right=East, Left=West; diagonals NE, SE, SW, NW at 45°.",
      en: "Main axes N/E/S/W sit at 90°; NE, SE, SW, NW sit cleanly at 45° midpoints.",
    },
    shortcutTitle: {
      mr: "पद्धत २: L-R कट करून उरलेली वळणे मोजणे",
      semi: "Method 2: Left-Right Cancellation Trick",
      en: "Method 2: Instant L-R Pair Cancellation",
    },
    shortcutBody: {
      mr: "संपूर्ण प्रश्नातील सर्व R आणि L मोजून सम-समान जोडे कापा! उरलेल्या ४R किंवा ४L म्हणजे तीच दिशा; २R/२L म्हणजे ठीक विरुद्ध दिशा.",
      semi: "Count all Rights (R) and Lefts (L), cancel pairs! 2R or 2L = Opposite direction; 4R or 4L = Same direction.",
      en: "Cancel L and R turns: 2 turns left/right reverses direction, 4 returns to start.",
    },
    shortcutFormulaLatex: "1\\text{L} + 1\\text{R} = 0^{\\circ},\\quad 2\\text{R} = \\text{Opposite},\\quad 4\\text{R} = \\text{Same}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): रमेश पूर्वेकडे तोंड करून चालतो; तो ३ वेळा उजवीकडे (R, R, R) आणि २ वेळा डावीकडे (L, L) वळला, तर आता त्याचे तोंड कोणत्या दिशेला असेल?",
      semi: "Ex: Facing East, turns R, R, R, L, L. Which direction is he facing now?",
      en: "Ex: Starts East and makes turns R, R, R, L, L. Final facing direction?",
    },
    exampleAnswer: {
      mr: "३R − २L = १R शिल्लक! पूर्व + १ उजवे (९०° CW) = दक्षिण (South)!",
      semi: "3R − 2L = 1R net → 1 Right turn from East = South!",
      en: "3R − 2L = 1R from East ⇒ South!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: विद्यार्थी प्रत्येक वळणाची आकृती काढण्यात १ मिनिट घालवतात — निव्वळ उरलेल्या दिशा विचारल्यास फक्त L-R कापा!",
      semi: "Trap: If question asks ONLY final facing direction, don't waste time drawing turns — cancel L vs R!",
      en: "Trap: Only draw segment lengths when distance is asked; for direction-only questions just cancel L & R.",
    },
  },
  {
    id: "direction-sense-m2",
    shortCode: "M2",
    badge: "त्रिकुट अंतर",
    title: {
      mr: "किमान सरळ अंतर व पायथागोरस त्रिकुट (3-4-5, 5-12-13)",
      semi: "Shortest Displacement & Pythagoras Triplets",
      en: "Shortest Direct Distance & Pythagoras Triplets",
    },
    summary: {
      mr: "प्रारंभ आणि अंतिम बिंदूंमधील सरळ (किमान) अंतर काढण्यासाठी N–S व E–W वजाबाकी करून थेट त्रिकुट लावा.",
      semi: "Combine net N−S and E−W displacements, then compute √(Δx² + Δy²) using standard triplets.",
      en: "Compute net vertical (N−S) and horizontal (E−W) shifts to find shortest Euclidean distance.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (बेरीज vs सरळ अंतर)",
      semi: "Method 1: Zero Base (Total Walked vs Shortest Path)",
      en: "Method 1: Total Path Length vs Displacement",
    },
    basicBody: {
      mr: "एकूण चाललेले अंतर = सर्व पावलांची बेरीज; परंतु 'सुरुवातीपासून किती अंतरावर' म्हणजे कर्ण = √(पाया² + उंची²).",
      semi: "Total walked = sum of steps; Shortest distance from start = hypotenuse √(Δx² + Δy²).",
      en: "Shortest distance is always the straight-line hypotenuse joining Start and End.",
    },
    shortcutTitle: {
      mr: "पद्धत २: N-S / E-W कॅन्सल + ५ सेकंद त्रिकुटे",
      semi: "Method 2: Axis Reduction + Golden Triplets",
      en: "Method 2: Golden Exam Triplets",
    },
    shortcutBody: {
      mr: "लक्षात ठेवा: (3,4,5), (6,8,10), (5,12,13), (8,15,17), (7,24,25). तसेच उत्तर आणि दक्षिण वजा होतात; पूर्व आणि पश्चिम वजा होतात.",
      semi: "Memorize (3,4,5), (5,12,13), (6,8,10), (8,15,17), (7,24,25). Net ΔN−S and ΔE−W give answer directly!",
      en: "Use (3,4,5), (5,12,13), (8,15,17), (7,24,25) directly without squaring large digits.",
    },
    shortcutFormulaLatex:
      "d = \\sqrt{(\\Delta N-S)^2 + (\\Delta E-W)^2} \\quad | \\quad (3,4,5),\\;(5,12,13),\\;(8,15,17)",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): प्रिया १० मी उत्तरेकडे गेली, नंतर उजवीकडे वळून ६ मी गेली, पुन्हा उजवीकडे वळून २ मी चालली. आता ती मूळ जागेपासून किती अंतरावर आहे?",
      semi: "Ex (TCS): Walks 10m N, turns right 6m E, turns right 2m S. Distance from start?",
      en: "Ex: 10m N, right 6m E, right 2m S. Shortest distance from starting point?",
    },
    exampleAnswer: {
      mr: "निव्वळ उत्तर = १० − २ = ८ मी; निव्वळ पूर्व = ६ मी ⇒ त्रिकुट (6, 8, 10) वरून उत्तर १० मी (ईशान्य)!",
      semi: "Net North = 10 − 2 = 8m, East = 6m ⇒ (6, 8, 10) triplet = 10 m North-East!",
      en: "Net 8m N, 6m E ⇒ √(8²+6²) = 10 m!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: प्रश्न 'सुरुवातीच्या बिंदूपासून दिशा' विचारतो की 'शेवटच्या बिंदूपासून प्रारंभ बिंदूची दिशा' — उलट विचारल्यास नेहमी उलट दिशा (NE ↔ SW) घ्या!",
      semi: "Trap: Read direction reference carefully: 'End from Start' (NE) is opposite to 'Start from End' (SW)!",
      en: "Trap: Check whether direction is asked relative to Start Point or End Point!",
    },
  },
  {
    id: "direction-sense-m3",
    shortCode: "M3",
    badge: "कोनीय वळण",
    title: {
      mr: "४५° / ९०° / १३५° कोनीय वळण व घड्याळ दिशा",
      semi: "Angular Turns (45°/135° CW-ACW) & Clock Directions",
      en: "Angular Turns (45° / 135°) & Clock Hand Mapping",
    },
    summary: {
      mr: "संपूर्ण घड्याळाचे कोनीय वळण बेरीज-वजाबाकीने निघते: CW ला (+) व ACW ला (−) चिन्ह देऊन निव्वळ कोन काढा.",
      semi: "Assign (+) to Clockwise turns and (−) to Anticlockwise turns, find net angle in 5 seconds.",
      en: "Sum Clockwise (+) and Anticlockwise (−) angles to compute final direction in one step.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (प्रत्येक उपदिशा = ४५°)",
      semi: "Method 1: Zero Base (1 Sector = 45°)",
      en: "Method 1: 8-Sector 45° Compass Steps",
    },
    basicBody: {
      mr: "८ प्रमुख दिशा समान ४५° अंतरावर असतात. म्हणून ९०° म्हणजे २ घरे, १३५° म्हणजे ३ घरे आणि १८०° म्हणजे ठीक विरुद्ध (४ घरे).",
      semi: "45° = 1 sector, 90° = 2 sectors, 135° = 3 sectors, 180° = 4 sectors (opposite).",
      en: "Each step between N, NE, E, SE, S, SW, W, NW equals exactly 45°.",
    },
    shortcutTitle: {
      mr: "पद्धत २: निव्वळ कोन (CW − ACW) सूत्र",
      semi: "Method 2: Net Turn Angle Shortcut",
      en: "Method 2: Net Signed Angle Rule",
    },
    shortcutBody: {
      mr: "उदा. १३५° CW आणि ९०° ACW असल्यास निव्वळ = +१३५° − ९०° = +४५° घड्याळाच्या दिशेने (१ घर पुढे)!",
      semi: "Net = Σ(CW) − Σ(ACW). Positive → rotate CW; Negative → rotate ACW.",
      en: "Compute Net = ΣCW − ΣACW once, then rotate the starting direction a single time.",
    },
    shortcutFormulaLatex:
      "\\theta_{\\text{net}} = \\Sigma\\theta_{\\text{CW}} - \\Sigma\\theta_{\\text{ACW}} \\quad (45^{\\circ} = 1\\text{ sector})",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): मी उत्तरेकडे तोंड करून उभा आहे. प्रथम १३५° घड्याळाच्या दिशेने (CW) आणि नंतर १८०° उलट दिशेने (ACW) फिरलो, तर आता माझे तोंड कोठे असेल?",
      semi: "Ex (MPSC): Facing North, turns 135° CW then 180° ACW. Final direction?",
      en: "Ex (MPSC): Facing North, turns 135° CW and then 180° ACW. Final facing direction?",
    },
    exampleAnswer: {
      mr: "निव्वळ = +१३५° − १८०° = −४५° (४५° ACW) ⇒ उत्तर मधून ४५° डावीकडे = वायव्य (NW)!",
      semi: "Net = +135° − 180° = −45° (45° ACW) → North shifted 45° ACW = North-West (NW)!",
      en: "135° − 180° = −45° (ACW) from North ⇒ North-West (NW)!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: घड्याळ दिशा प्रश्नांत '४:३० वाजता तास काटा' म्हणतात तेव्हा तास काटा ४ आणि ५ च्या मध्ये म्हणजे दक्षिण-पूर्व (SE) दिशेला असतो!",
      semi: "Trap: At 4:30, hour hand sits at 4.5 (South-East if 12=North); don't treat it as South!",
      en: "Trap: Check both starting compass orientation (e.g. if 3 points South) and half-hour hand positions.",
    },
  },
  {
    id: "direction-sense-m4",
    shortCode: "M4",
    badge: "सावली ट्रिक",
    title: {
      mr: "सूर्योदय/सूर्यास्त सावली व दिशा कोडिंग ('उत्तर म्हणजे पूर्व')",
      semi: "Morning/Evening Shadows & Direction Renaming",
      en: "Sunrise/Sunset Shadow Tricks & Direction Coding",
    },
    summary: {
      mr: "सकाळी सूर्य पूर्वेला ⇒ सावली नेहमी पश्चिमेला; संध्याकाळी सूर्य पश्चिमेला ⇒ सावली नेहमी पूर्वेला! डावा-उजवा पाहून ३ सेकंदांत तोंड ठरवा.",
      semi: "Morning shadow always West; Evening shadow always East! Match person's Left/Right to West/East.",
      en: "Solve sunrise/sunset shadows and coded direction shifts effortlessly.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (उन्हाची व सावलीची बाजू)",
      semi: "Method 1: Zero Base (Shadow Opposite to Sun)",
      en: "Method 1: Fixed Shadow Compass Direction",
    },
    basicBody: {
      mr: "सकाळी सूर्य पूर्व दिशेत असल्याने प्रत्येक खांब व माणसाची सावली पश्चिमेस (डावीकडे, जर तोंड उत्तर असेल) पडते. संध्याकाळी याउलट सावली पूर्वेस पडते.",
      semi: "Morning: Sun=East → Shadow=West (Person's Left if facing North, Right if South). Evening reverses both!",
      en: "At Sunrise all shadows fall West; at Sunset all shadows fall East.",
    },
    shortcutTitle: {
      mr: "पद्धत २: स-उ-द (Morning) & दिशा फिरवणे",
      semi: "Method 2: 3-Sec Shadow Table + Rotation Shift",
      en: "Method 2: Instant Shadow Lookup & Shift Rule",
    },
    shortcutBody: {
      mr: "सकाळी सावली डावीकडे ⇒ तोंड उत्तर (N); उजवीकडे ⇒ दक्षिण (S). संध्याकाळी डावीकडे ⇒ दक्षिण (S); उजवीकडे ⇒ उत्तर (N). तसेच 'अमुक दिशा तमुक झाली' तर सर्व दिशांना तोच कोन फिरवा!",
      semi: "Morning Left Shadow = Facing North (Right = South). Evening Left Shadow = Facing South (Right = North).",
      en: "Morning Left→North, Right→South; Evening Left→South, Right→North. For renaming, apply identical rotation angle.",
    },
    shortcutFormulaLatex:
      "\\text{Morning Left}=N,\\;\\text{Right}=S \\quad|\\quad \\text{Evening Left}=S,\\;\\text{Right}=N",
    examplePrompt: {
      mr: "उदा. (सरळसेवा): एका सकाळी समीर व अजित समोरासमोर बोलत उभे आहेत. अजितची सावली समीरच्या ठीक उजव्या बाजूला पडली, तर समीरचे तोंड कोणत्या दिशेला असेल?",
      semi: "Ex (Police/Talathi): One morning Ajit's shadow falls strictly to Samir's RIGHT. Which way does Samir face?",
      en: "Ex: One morning Ajit's shadow falls directly to Samir's right. Which direction is Samir facing?",
    },
    exampleAnswer: {
      mr: "सकाळी सर्व सावल्या पश्चिमेला असतात! ही सावली समीरच्या उजवीकडे म्हणजे समीरची उजवी बाजू = पश्चिम ⇒ समीरचे तोंड दक्षिण (South) दिशेला!",
      semi: "Morning shadow is West. Samir's RIGHT is West ⇒ Samir faces SOUTH (and Ajit faces North)!",
      en: "Morning shadow = West. Since West is to Samir's RIGHT, Samir faces SOUTH!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: सावली कोणाची आहे (अजितची) यापेक्षा सावली कोणाच्या डावी/उजवीकडे पडली (समीरच्या) हे अत्यंत महत्त्वाचे असते!",
      semi: "Trap: Whose shadow it is doesn't matter — check whose Left/Right side it falls on!",
      en: "Trap: Focus on the observer whose Left/Right sees the shadow, not whose shadow it is.",
    },
  },
];

export const DIRECTION_SENSE_GAME_DECK: ChapterGameDeck = {
  chapterId: "direction-sense",
  chapterTitle: {
    mr: "दिशा व अंतर",
    semi: "Direction Sense",
    en: "Direction & Distance Sense",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत वळणे, त्रिकुटे आणि सावलीचे अचूक प्रश्न सोडवा!",
    semi: "60-second Police Bharti, TCS & MPSC Speed Sprint!",
    en: "Master L-R cancellation, triplets & sunrise shadows in 60 seconds!",
  },
  matchSubtitle: {
    mr: "दिशा व सावलीच्या नियमांच्या अचूक जोड्या जुळवा.",
    semi: "Match Direction & Shadow Scenarios to Answers.",
    en: "Pair Direction Sense rules & triplets accurately.",
  },
  sprintCards: [
    {
      id: "ds-s1",
      prompt: {
        mr: "राजू उत्तर दिशेला ४ किमी चालून उजवीकडे वळतो व ३ किमी चालतो, तर सुरुवातीपासून तो किती अंतरावर आहे?",
        semi: "Walks 4 km North, turns right and walks 3 km East. Shortest distance?",
        en: "Walks 4 km North, then turns right for 3 km. Distance from start:",
      },
      promptLatex: "\\sqrt{4^2 + 3^2}",
      options: [
        { label: "7 km", correct: false },
        { label: "5 km", correct: true },
        { label: "6 km", correct: false },
        { label: "1 km", correct: false },
      ],
      hint: {
        mr: "३-४-५ पायथागोरस त्रिकुट ⇒ ५ किमी.",
        semi: "3-4-5 Pythagoras triplet ⇒ 5 km.",
        en: "√(16 + 9) = 5 km.",
      },
    },
    {
      id: "ds-s2",
      prompt: {
        mr: "पूर्वेकडे तोंड असताना ३ वेळा उजवीकडे व २ वेळा डावीकडे वळल्यास शेवटची दिशा कोणती?",
        semi: "Facing East, turns R, R, R, L, L. Final facing direction?",
        en: "Starts East with turns R, R, R, L, L. Final direction:",
      },
      options: [
        { label: "उत्तर (North)", correct: false },
        { label: "दक्षिण (South)", correct: true },
        { label: "पश्चिम (West)", correct: false },
        { label: "पूर्व (East)", correct: false },
      ],
      hint: {
        mr: "3R − 2L = 1R ⇒ पूर्वेपासून १ उजवे वळण = दक्षिण!",
        semi: "Net 1 Right turn from East ⇒ South.",
        en: "3R − 2L = 1R from East ⇒ South.",
      },
    },
    {
      id: "ds-s3",
      prompt: {
        mr: "सकाळी सूर्योदयाच्या वेळी एका व्यक्तीची सावली त्याच्या ठीक डाव्या बाजूला पडते, तर त्याचे तोंड कोठे आहे?",
        semi: "At sunrise, a person's shadow falls directly to his LEFT. Facing?",
        en: "At sunrise, shadow falls to a person's LEFT. Which way is he facing?",
      },
      options: [
        { label: "उत्तर (North)", correct: true },
        { label: "दक्षिण (South)", correct: false },
        { label: "पूर्व (East)", correct: false },
        { label: "पश्चिम (West)", correct: false },
      ],
      hint: {
        mr: "सकाळी सावली पश्चिम = व्यक्तीची डावी बाजू ⇒ तोंड उत्तर (North).",
        semi: "Morning shadow is West; Left=West when facing North.",
        en: "Morning Left Shadow = North.",
      },
    },
    {
      id: "ds-s4",
      prompt: {
        mr: "संध्याकाळी ५ वाजता एका खांबाची सावली कोणत्या दिशेला पडेल?",
        semi: "At 5 PM (sunset time), shadow of a pole falls towards:",
        en: "Direction of a pole's shadow at 5 PM (before sunset):",
      },
      options: [
        { label: "पश्चिम (West)", correct: false },
        { label: "पूर्व (East)", correct: true },
        { label: "उत्तर (North)", correct: false },
        { label: "दक्षिण (South)", correct: false },
      ],
      hint: {
        mr: "संध्याकाळी सूर्य पश्चिमेला असतो, म्हणून सावली नेहमी पूर्वेला!",
        semi: "Evening sun is West, so shadows fall East.",
        en: "Sun in West ⇒ Shadow falls East.",
      },
    },
    {
      id: "ds-s5",
      prompt: {
        mr: "एक व्यक्ती पूर्वेला १२ मी व नंतर उत्तरेला ५ मी चालली, तर प्रारंभ बिंदूपासून किमान अंतर किती?",
        semi: "Walks 12m East then 5m North. Shortest distance from start?",
        en: "12m East then 5m North. Shortest distance:",
      },
      promptLatex: "\\sqrt{12^2 + 5^2}",
      options: [
        { label: "17 m", correct: false },
        { label: "13 m", correct: true },
        { label: "15 m", correct: false },
        { label: "7 m", correct: false },
      ],
      hint: {
        mr: "(5, 12, 13) त्रिकुटावरून उत्तर १३ मी.",
        semi: "5-12-13 triplet ⇒ 13 m.",
        en: "√(144 + 25) = 13 m.",
      },
    },
    {
      id: "ds-s6",
      prompt: {
        mr: "उत्तरेकडे तोंड करून १३५° घड्याळाच्या दिशेने (CW) व १८०° उलट दिशेने (ACW) फिरल्यास तोंड कोठे असेल?",
        semi: "Facing North, rotates 135° CW then 180° ACW. Final direction?",
        en: "Facing North: 135° CW then 180° ACW leads to:",
      },
      options: [
        { label: "ईशान्य (NE)", correct: false },
        { label: "वायव्य (NW)", correct: true },
        { label: "नैऋत्य (SW)", correct: false },
        { label: "पश्चिम (W)", correct: false },
      ],
      hint: {
        mr: "+135° − 180° = −45° (४५° डावीकडे) ⇒ उत्तर मधून NW.",
        semi: "Net −45° from North ⇒ North-West (NW).",
        en: "45° anticlockwise from North = NW.",
      },
    },
    {
      id: "ds-s7",
      prompt: {
        mr: "जर 'दक्षिण' ला 'पूर्व' म्हटले व 'पश्चिम' ला 'दक्षिण' म्हटले, तर 'उत्तर' ला काय म्हणतील?",
        semi: "If South becomes East and West becomes South, what does North become?",
        en: "If South is called East & West is called South, North is called:",
      },
      options: [
        { label: "पश्चिम (West)", correct: true },
        { label: "पूर्व (East)", correct: false },
        { label: "ईशान्य (NE)", correct: false },
        { label: "दक्षिण (South)", correct: false },
      ],
      hint: {
        mr: "प्रत्येक दिशा ९०° ACW सरकली: S→E, W→S, तर N→W (पश्चिम).",
        semi: "Each direction shifts 90° ACW → North becomes West.",
        en: "90° shift maps N → W.",
      },
    },
    {
      id: "ds-s8",
      prompt: {
        mr: "दुपारी ठीक १२ वाजता घड्याळाचे दोन्ही काटे उत्तर दिशेला असतील, तर ३ वाजता मिनिट काटा कोठे असेल?",
        semi: "At 12:00 both hands point North. At 3:00 where does the MINUTE hand point?",
        en: "If 12 o'clock points North, at 3:00 the MINUTE hand points:",
      },
      options: [
        { label: "पूर्व (East)", correct: false },
        { label: "उत्तर (North)", correct: true },
        { label: "दक्षिण (South)", correct: false },
        { label: "पश्चिम (West)", correct: false },
      ],
      hint: {
        mr: "ट्रॅप प्रश्न! ठीक ३ वाजता तास काटा ३ (पूर्व) वर व मिनिट काटा १२ (उत्तर) वरच असतो!",
        semi: "Trap! At 3:00 sharp, HOUR hand points East (3), MINUTE hand points North (12)!",
        en: "At 3:00, the minute hand is on 12 (North)!",
      },
    },
    {
      id: "ds-s9",
      prompt: {
        mr: "संध्याकाळी २ मित्र समोरासमोर उभे असताना A ची सावली B च्या उजवीकडे पडली, तर B चे तोंड कोठे आहे?",
        semi: "At Sunset, A's shadow falls to B's RIGHT. Which way does B face?",
        en: "At sunset A's shadow falls to B's right. Direction B faces:",
      },
      options: [
        { label: "दक्षिण (South)", correct: false },
        { label: "उत्तर (North)", correct: true },
        { label: "पूर्व (East)", correct: false },
        { label: "पश्चिम (West)", correct: false },
      ],
      hint: {
        mr: "संध्याकाळी सावली पूर्वेला = B चा उजवा हात ⇒ B चे तोंड उत्तर (North).",
        semi: "Evening shadow = East; Right = East ⇒ B faces North.",
        en: "Evening Right Shadow = Facing North.",
      },
    },
    {
      id: "ds-s10",
      prompt: {
        mr: "अमन १० मी उत्तर, नंतर ६ मी पूर्व, नंतर २ मी दक्षिण चालला. मूळ बिंदूपासून अंतर किती?",
        semi: "Walks 10m North, 6m East, then 2m South. Shortest distance?",
        en: "10m North, 6m East, 2m South. Distance from start:",
      },
      promptLatex: "\\sqrt{(10-2)^2 + 6^2}",
      options: [
        { label: "18 m", correct: false },
        { label: "12 m", correct: false },
        { label: "10 m", correct: true },
        { label: "14 m", correct: false },
      ],
      hint: {
        mr: "निव्वळ ८ मी उत्तर व ६ मी पूर्व ⇒ (6, 8, 10) = १० मी.",
        semi: "Net 8m N & 6m E ⇒ 10 m.",
        en: "√(8² + 6²) = 10 m.",
      },
    },
  ],
  matchRounds: [
    {
      id: "ds-mr-1",
      title: {
        mr: "राउंड १: दिशा व कोन जोड्या",
        semi: "Round 1: Triplets & Turn Rules",
        en: "Round 1: Compass Rules & Triplets",
      },
      pairs: [
        { id: "dsp1", left: "1L + 1R वळण", rightLatex: "0^{\\circ}\\text{ (Same)}" },
        { id: "dsp2", left: "2R किंवा 2L वळण", rightLatex: "180^{\\circ}\\text{ (Opposite)}" },
        { id: "dsp3", left: "पाया 5, उंची 12", rightLatex: "\\text{कर्ण } = 13" },
        { id: "dsp4", left: "पाया 8, उंची 15", rightLatex: "\\text{कर्ण } = 17" },
      ],
    },
    {
      id: "ds-mr-2",
      title: {
        mr: "राउंड २: सूर्योदय-सूर्यास्त सावली",
        semi: "Round 2: Morning & Evening Shadows",
        en: "Round 2: Sun & Shadow Positions",
      },
      pairs: [
        { id: "dsp5", left: "सकाळी सावलीची दिशा", rightLatex: "\\text{West (पश्चिम)}" },
        { id: "dsp6", left: "संध्याकाळी सावलीची दिशा", rightLatex: "\\text{East (पूर्व)}" },
        { id: "dsp7", left: "सकाळी डाव्या बाजूस सावली", rightLatex: "\\text{Face North}" },
        { id: "dsp8", left: "सकाळी उजव्या बाजूस सावली", rightLatex: "\\text{Face South}" },
      ],
    },
  ],
};
