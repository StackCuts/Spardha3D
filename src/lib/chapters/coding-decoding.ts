import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const CODING_DECODING_MODULES: ChapterTopicModule[] = [
  {
    id: "coding-decoding-m1",
    shortCode: "M1",
    badge: "EJOTY व 27 नियम",
    title: {
      mr: "A–Z क्रमांक (EJOTY = 5-10-15-20-25) आणि विरुद्ध अक्षर जोडी (बेरीज २७)",
      semi: "A–Z Ranks via EJOTY & Opposite Letter Pairs (Sum = 27 Rule)",
      en: "Alphabet Positions (EJOTY) & Opposite Pair Shortcuts",
    },
    summary: {
      mr: "कोडिंग-डिकोडिंगमध्ये वेळ वाचवायचा असेल तर परीक्षेत A ते Z संपूर्ण लिहून बोटाने मोजू नका! फक्त 'EJOTY' (5, 10, 15, 20, 25) हा ५ अक्षरांचा पाढा आणि 'बेरीज २७' नियम लक्षात ठेवला तर प्रत्येक अक्षराचा नंबर १ सेकंदात मिळतो.",
      semi: "Stop counting A-B-C on your fingers! Memorize EJOTY (5,10,15,20,25) and Opposite = 27 − Rank to solve letter codes in 5 seconds.",
      en: "Use EJOTY multiples of 5 and the Sum-to-27 invariant to locate any letter or opposite instantly.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (A=1 ते Z=26 क्रमांक व उलट मोजणी)",
      semi: "Method 1: Basic Forward (1..26) & Reverse (26..1) Alphabet Strip",
      en: "Method 1: Complete 26-Letter Forward & Reverse Table",
    },
    basicBody: {
      mr: "इंग्रजीत २६ अक्षरे असतात: डावीकडून मोजल्यास A=1, B=2, ..., M=13, N=14, ..., Z=26. उलट्या बाजूने मोजल्यास Z=1, Y=2, ..., A=26. कोणत्याही अक्षराची डावीकडून जागा आणि उजवीकडून जागा यांची बेरीज नेहमी 26 + 1 = 27 येते!",
      semi: "Forward A=1..Z=26 and Reverse Z=1..A=26. At any position, Forward + Reverse always equals 27!",
      en: "Any letter's forward index plus reverse index equals 27.",
    },
    shortcutTitle: {
      mr: "पद्धत २: EJOTY खांब व १३ सोप्या मराठी विरुद्ध जोड्या",
      semi: "Method 2: EJOTY (5-10-15-20-25) & Marathi Opposite Memory Pairs",
      en: "Method 2: EJOTY Anchors & 27-Complement Tricks",
    },
    shortcutBody: {
      mr: "१) EJOTY नियम: E=5, J=10, O=15, T=20, Y=25 (किंवा CFILORUX = ३ चा पाढा!). २) विरुद्ध अक्षर = 27 − क्रमांक. सोप्या जोड्या: AZ (आझाद), BY (बाय), CX (सिक्स), DW (दूधवाला), EV (इव्हन), FU (फन), GT (जीटी रोड), HS (हायस्कूल), IR (इंडियन रेल्वे), JQ (जंगल क्वीन), KP (काला पाणी), LO (लव्ह), MN (मॅन)!",
      semi: "EJOTY = 5,10,15,20,25. Opposite = 27 − Pos (A↔Z, B↔Y, C↔X, D↔W, E↔V, F↔U, G↔T, H↔S, I↔R, J↔Q, K↔P, L↔O, M↔N).",
      en: "Locate any letter via EJOTY and subtract from 27 to get its exact opposite.",
    },
    shortcutFormulaLatex:
      "\\text{EJOTY} = (5, 10, 15, 20, 25) \\quad|\\quad \\text{Opposite Pos} = 27 - \\text{Pos}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती / तलाठी): जर 'KING' चे कोडिंग त्याच्या विरुद्ध अक्षरांनी केले तर 'RAIL' चे कोडिंग काय होईल?",
      semi: "Ex (Police / Talathi): If 'KING' is coded using opposite letters (P-R-M-T), how is 'RAIL' coded?",
      en: "Ex: Code 'RAIL' using the opposite-letter rule (Sum = 27).",
    },
    exampleAnswer: {
      mr: "प्रत्येक अक्षराची विरुद्ध जोडी घ्या: R ↔ I (इंडियन रेल्वे), A ↔ Z (आझाद), I ↔ R, L ↔ O (लव्ह) ⇒ उत्तर: 'IZRO'!",
      semi: "R(18)↔I(9), A(1)↔Z(26), I(9)↔R(18), L(12)↔O(15) ⇒ 'IZRO'!",
      en: "R↔I, A↔Z, I↔R, L↔O ⇒ 'IZRO'.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: अक्षरांची बेरीज कधी २६ वरून मोजण्याची चूक करू नका! २६ अक्षरे असल्याने विरुद्ध बेरीज नेहमी २६ नाही तर २७ असते (जसे A=1 + Z=26 = 27).",
      semi: "Trap: Opposite rank sum is 27, NEVER 26 (e.g., A=1 + Z=26 = 27)!",
      en: "Trap: Subtract from 27 (not 26) to find opposite positions.",
    },
  },
  {
    id: "coding-decoding-m2",
    shortCode: "M2",
    badge: "शिफ्ट व क्रॉस",
    title: {
      mr: "अक्षर शिफ्ट (+k / −k), उलट क्रम व क्रॉस-पेअर कोडिंग (TCS पॅटर्न)",
      semi: "Letter Shifts (+1/+2/..), Half-Reverse & Cross-Pair Patterns",
      en: "Sequential Shifts, Block Reversals & Cross-Coding",
    },
    summary: {
      mr: "दोन शब्दांमधील अक्षरे सारखीच असतील तर समजा की फक्त जागा (अदलाबदल / उलटा क्रम) बदलली आहे! आणि अक्षरे वेगळी असतील तर पहिल्या अक्षराच्या क्रमांकावरून फरक (+1, +2, +3 किंवा −2) तपासा.",
      semi: "Same letters scrambled = Position/Cross swap! New letters = Numerical shift (+1, +2, +3 or alternating +/−).",
      en: "Check first whether letters are rearranged or shifted arithmetically.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (प्रत्येक अक्षराखाली त्याचा क्रमांक लिहिणे)",
      semi: "Method 1: Write Numeric Ranks Above Both Words",
      en: "Method 1: Align Ranks Vertically to Spot Differences",
    },
    basicBody: {
      mr: "शब्द `MPSC` (13, 16, 19, 3) आणि कोड `ORUE` (15, 18, 21, 5) एकाखाली एक लिहा. लगेच दिसते: 13+2=15, 16+2=18, 19+2=21, 3+2=5 ⇒ संपूर्ण शब्दाला सरळ `+2` नियम आहे!",
      semi: "Align MPSC (13,16,19,3) with ORUE (15,18,21,5) ⇒ clear uniform +2 pattern!",
      en: "Writing letter numbers immediately turns letter puzzles into simple arithmetic.",
    },
    shortcutTitle: {
      mr: "पद्धत २: ५ मुख्य पॅटर्न स्कॅन (First-Last क्रॉस व २-२ जोडी स्वॅप)",
      semi: "Method 2: 5 Instant Scans (Uniform, Escalating +1,+2,+3, Cross & Reverse)",
      en: "Method 2: Cross-Swaps & Escalating Shifts",
    },
    shortcutBody: {
      mr: "१) सरळ फरक: प्रत्येक अक्षरात +k किंवा −k (उदा. +2). २) चढता फरक: +1, +2, +3, +4... किंवा एक आड +1, −1. ३) शेवट-ते-पहिले क्रॉस (Reverse Shift): पहिल्या अक्षराचा नियम शेवटी लिहितात (उदा. `ROSE` चे शेवटून `E+1, S+1, O+1, R+1`). ४) गट अदलाबदल: ६ अक्षरी शब्द असेल तर `3-3` अर्धे उलट किंवा `2-2` जोड्या पलटणे (उदा. `POLICE` → `OP-IL-EC`).",
      semi: "1) Uniform ±k, 2) Escalating +1,+2,+3, 3) Reverse-end shift (last letter shifts to first!), 4) Pair/Half-swap (POLICE → OP|IL|EC).",
      en: "Always check Reverse-End shifting if the first-to-first letter gap looks random!",
    },
    shortcutFormulaLatex:
      "\\text{New Pos} = \\big((\\text{Pos} - 1 + k) \\bmod 26\\big) + 1",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): एका सांकेतिक भाषेत 'MUMBAI' हा शब्द 'MUNABI' असा लिहिला, तर 'PUNE' कसा लिहाल? (किंवा 'POLICE' च्या २-२ जोड्या बदलून 'OPILEC' लिहिल्यास 'FRIEND' कसे लिहाल?)",
      semi: "Ex (TCS / Police): If 'POLICE' is coded in 2-letter reversed pairs as 'OPILEC', how is 'FRIEND' coded?",
      en: "Ex: In 2-letter pair reversal where 'POLICE' → 'OPILEC', code 'FRIEND'.",
    },
    exampleAnswer: {
      mr: "'POLICE' चे २-२ गट: PO→OP, LI→IL, CE→EC. तसेच 'FRIEND' चे २-२ गट: FR→RF, IE→EI, ND→DN ⇒ उत्तर: 'RFEIDN'!",
      semi: "Pairs of FRIEND: FR→RF, IE→EI, ND→DN ⇒ 'RFEIDN'!",
      en: "FR→RF, IE→EI, ND→DN ⇒ 'RFEIDN'.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: विद्यार्थी फक्त १→१ अक्षर तपासतात; पण बऱ्याचदा नियम शेवटच्या अक्षरापासून पहिल्या अक्षराकडे क्रॉस (Diagonal) असतो — विशेषतः जेव्हा १ ते १ अंतर विचित्र वाटते!",
      semi: "Trap: If 1st→1st letter shift looks weird, check 1st→LAST letter (diagonal reverse shift) before giving up!",
      en: "Trap: Check reverse-diagonal mapping whenever forward mapping fails.",
    },
  },
  {
    id: "coding-decoding-m3",
    shortCode: "M3",
    badge: "संख्या व सिम्बॉल",
    title: {
      mr: "शब्द ते संख्या कोडिंग (Word-to-Number), स्वर-व्यंजन व डायरेक्ट सिम्बॉल (TCS)",
      semi: "Word-to-Number Coding, Vowel/Consonant Rules & Direct Symbol Substitution",
      en: "Numeric Word Coding & TCS Direct Symbol Puzzles",
    },
    summary: {
      mr: "जेव्हा `CAT = 24` किंवा `PEN = 35` दिले जाते, तेव्हा समजा की अक्षरांच्या क्रमांकांची बेरीज वापरली आहे! कधी बेरीज थेट असते, तर कधी विरुद्ध क्रमांकांची बेरीज किंवा × अक्षरांची संख्या वापरली जाते.",
      semi: "Word-to-Number puzzles sum forward ranks (CAT=3+1+20=24), opposite ranks, or multiply by letter count.",
      en: "Test direct rank sum, opposite rank sum, and letter-count multipliers for numeric coding.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (अक्षरांचे अंक जोडून तपासणी)",
      semi: "Method 1: Add Direct Alphabet Values & Compare Target",
      en: "Method 1: Sum Forward Ranks First",
    },
    basicBody: {
      mr: "`CAT`: C=3, A=1, T=20 ⇒ बेरीज 3 + 1 + 20 = 24 (बरोबर!). आता `DOG`: D=4, O=15, G=7 ⇒ 4 + 15 + 7 = 26! जर `CAT = 48` असेल तर बेरीज 24 × 2 = 48 (दुप्पट नियम!).",
      semi: "CAT = 3+1+20 = 24; DOG = 4+15+7 = 26. If CAT = 48, rule is Sum × 2!",
      en: "Compare your sum against the given number to spot ×2, +length, or opposite-sum rules.",
    },
    shortcutTitle: {
      mr: "पद्धत २: ५ नंबर-कोड लॉजिक्स व डायरेक्ट कॉपी सिम्बॉल (Copy-Paste)",
      semi: "Method 2: 5 Numeric Coding Rules & Direct Copy-Paste Symbol Code",
      en: "Method 2: Number Code Checklist & Direct Symbol Lookup",
    },
    shortcutBody: {
      mr: "१) सरळ बेरीज (Sum). २) विरुद्ध अक्षरांची बेरीज: जर `GO = 32` असेल तर G(7)+O(15)=22 नाही, विरुद्ध T(20)+L(12)=32! ३) बेरीज × अक्षर संख्या (किंवा स्वर संख्या). ४) प्रत्येक अक्षराचा स्वतःचा अंक / सिंगल डिजिट (उदा. `J=10 → 1+0=1`). ५) सिम्बॉल कोडिंग (`WORK = 5@#2` व `EAT = 3$7`): जर विचारलेल्या शब्दातील सर्व अक्षरे उदाहरणांमध्ये सापडली, तर काहीही गणित न करता समोरचा अंक/चिन्ह जसाच्या तसा कॉपी करा (`KITE = 2?73`)!",
      semi: "Check: 1) Sum, 2) Opposite sum (GO→T+L=32), 3) Digit-sum (J=10→1), 4) Sum × N, 5) Direct Symbol Copy if all asked letters already appear in examples!",
      en: "For symbol codes (WORK=5@#2), check if all target letters exist in the given words for direct lookup.",
    },
    shortcutFormulaLatex:
      "\\text{Opp Sum} = (27\\times N) - \\text{Direct Sum}",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS / पोलीस भरती): जर A = 1, CAT = 24 असेल, तर 'POLICE' = किती?",
      semi: "Ex (Talathi / Police): If A = 1 and CAT = 24, what is the numeric code for 'POLICE'?",
      en: "Ex: If A=1 and CAT=24, find 'POLICE'.",
    },
    exampleAnswer: {
      mr: "P(16) + O(15) + L(12) + I(9) + C(3) + E(5) = 16 + 15 + 12 + 9 + 3 + 5 = 60!",
      semi: "16 + 15 + 12 + 9 + 3 + 5 = 60!",
      en: "16 + 15 + 12 + 9 + 3 + 5 = 60.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: मोठी बेरीज दिसेल तेव्हा आधी सरळ बेरीज न जमल्यास लगेच `(27 × अक्षरे) − सरळ बेरीज` करून विरुद्ध बेरीज तपासा — उदाहरणार्थ `GO = 32` किंवा `Z = 1, A = 26`!",
      semi: "Trap: Watch for reversed numbering (`Z=1..A=26`): quickly test Opposite Sum = 27×N − Direct Sum!",
      en: "Trap: Quickly flip Direct Sum to Opposite Sum via (27×N − Direct Sum) without re-counting letters.",
    },
  },
  {
    id: "coding-decoding-m4",
    shortCode: "M4",
    badge: "वाक्य व रंग ट्रॅप",
    title: {
      mr: "चायनीज कोडिंग (Sentence Substitution) आणि 'याला ते म्हणतात' (Called-As) ट्रॅप",
      semi: "Sentence (Chinese) Coding Elimination & 'Means / Called-As' Color Trap",
      en: "Common-Word Elimination & Word-Substitution Logic",
    },
    summary: {
      mr: "पोलीस भरतीमध्ये 'पाण्याला हवा, हवेला आग, आगीला माती म्हटले तर तहान लागल्यावर काय प्याल?' हा १ मार्काचा फुकट प्रश्न येतो! तर MPSC/TCS मध्ये ३-४ वाक्यांची सांकेतिक भाषा ('चायनीज कोडिंग') विचारली जाते.",
      semi: "Master 'Called-As' 1-step jump (never chain!) and Chinese Sentence Coding via common word cancellation.",
      en: "Solve Called-As questions in 2 seconds via single-step lookup and sentence codes via shared-word intersection.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (वाक्यांमधील समान शब्द गोल करून कापणे)",
      semi: "Method 1: Match Common Words Between Two Sentences",
      en: "Method 1: Line-by-Line Common Word & Code Cancellation",
    },
    basicBody: {
      mr: "वाक्य १: `good morning sir` = `la pa ka`. वाक्य २: `morning tea good` = `ka si la`. दोन्ही वाक्यांत `good` आणि `morning` समान आहेत; उजवीकडे `la` आणि `ka` समान आहेत. उरलेले एकमेव `sir = pa` आणि `tea = si` एका क्षणात वेगळे होतात!",
      semi: "Compare 2 lines: common words `{good, morning}` match common codes `{la, ka}` ⇒ unique leftovers `sir=pa` and `tea=si` instantly!",
      en: "Cancel matching word pairs across lines to isolate unique code mappings.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'म्हणतात' (Called As) १-पाऊल नियम विरुद्ध 'म्हणजे' (Means) नियम",
      semi: "Method 2: 'Called As' (+1 Step Forward) vs 'Means' (Step Backward) Golden Rule",
      en: "Method 2: One-Step Lookup Rule for Substitution Word Traps",
    },
    shortcutBody: {
      mr: "१) नेहमी शेवटचा खरा प्रश्न आधी वाचा: उदा. 'रक्ताचा रंग कोणता?' ⇒ खरे उत्तर = `लाल`. २) आता वर पहा 'लालला काय म्हणतात (Called)?' जर दिले असेल 'लालला निळा, निळ्याला हिरवा म्हणतात' ⇒ उत्तर फक्त १ पाऊल पुढे **`निळा`** (पुढे हिरवा घेऊ नका!). ३) जर मराठीत `'लाल म्हणजे निळा'` आणि `'काळा म्हणजे लाल'` (Means) असेल, तर खऱ्या उत्तराच्या (`लाल`) आधी काय दिलेय (`काळा`) ते उत्तर येते!",
      semi: "Read real question FIRST (e.g., Sky = Blue). For 'Called as': jump +1 forward from real answer. Never follow the chain further!",
      en: "Identify the factual answer first, then perform strictly one substitution step.",
    },
    shortcutFormulaLatex:
      "\\text{Real Answer} \\xrightarrow{\\text{1 Step (म्हणतात / Called)}} \\text{Final Code}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): जर लालला पांढरा, पांढऱ्याला काळा, काळ्याला निळा आणि निळ्याला पिवळा म्हटले, तर आकाशाचा रंग कोणता?",
      semi: "Ex (Police Bharti): Red is called White, White Black, Black Blue, Blue Yellow. What is the color of the Sky?",
      en: "Ex: Red→White, White→Black, Black→Blue, Blue→Yellow. Color of Sky?",
    },
    exampleAnswer: {
      mr: "आकाशाचा खरा रंग = निळा. प्रश्न विचारतो 'निळ्याला काय म्हटले?' ⇒ निळ्याला **पिवळा** म्हटले! उत्तर = पिवळा (१ पाऊल पुढे).",
      semi: "Real color of sky = Blue. 'Blue is called Yellow' ⇒ Answer = Yellow!",
      en: "Sky is Blue, and Blue is called Yellow ⇒ Yellow.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: एकापेक्षा जास्त पावले पुढे जाऊ नका, आणि वाक्याच्या क्रमाने कोडिंग मानू नका! `la pa ka` म्हणजे पहिला शब्द पहिलाच कोड असेल असे अजिबात नसते — फक्त दोन वाक्यांतील सामायिक (Common) शब्दांवरूनच कोड ठरतो.",
      semi: "Trap: In Sentence Coding, codes are NOT positionally ordered! Always match common words across lines.",
      en: "Trap: Sentence codes are unordered; never match 1st word to 1st code without cross-checking another line.",
    },
  },
];

export const CODING_DECODING_GAME_DECK: ChapterGameDeck = {
  chapterId: "coding-decoding",
  chapterTitle: {
    mr: "सांकेतिक भाषा (कोडिंग-डिकोडिंग)",
    semi: "Coding & Decoding",
    en: "Coding & Decoding",
  },
  sprintSubtitle: {
    mr: "EJOTY, 27-विरुद्ध जोडी, +k शिफ्ट व नंबर-सिम्बॉल कोडिंगवर १० जलद प्रश्न!",
    semi: "10 Police/TCS/MPSC drills on EJOTY, Opposite=27, Word-Number & Sentence codes!",
    en: "10 rapid coding-decoding drills across Police, TCS & MPSC patterns.",
  },
  matchSubtitle: {
    mr: "अक्षर, क्रमांक किंवा विरुद्ध जोडी अचूक जुळवा!",
    semi: "Pair each alphabet rule, opposite letter, or code formula cleanly!",
    en: "Match each coding shortcut accurately.",
  },
  sprintCards: [
    {
      id: "cd-s1",
      prompt: {
        mr: "EJOTY नियमानुसार 'Q' आणि 'W' या अक्षरांचे अनुक्रमे क्रमांक कोणते?",
        semi: "Using EJOTY (5-10-15-20-25), what are the alphabet ranks of 'Q' and 'W'?",
        en: "Alphabet ranks of Q and W:",
      },
      options: [
        { label: "16 आणि 22", correct: false },
        { label: "17 आणि 23", correct: true },
        { label: "18 आणि 24", correct: false },
        { label: "17 आणि 24", correct: false },
      ],
      hint: {
        mr: "O=15 ⇒ P=16, Q=17! तसेच T=20 ⇒ U=21, V=22, W=23!",
        semi: "O=15 → Q=17; T=20 → W=23!",
        en: "Q=17 and W=23.",
      },
    },
    {
      id: "cd-s2",
      prompt: {
        mr: "जर 'H' चे विरुद्ध अक्षर 'S' आहे (8+19=27), तर 'K' या अक्षराचे विरुद्ध अक्षर कोणते?",
        semi: "If opposite of H(8) is S(19), what is the opposite letter of K(11)?",
        en: "Opposite letter of K(11):",
      },
      options: [
        { label: "O (15)", correct: false },
        { label: "P (16)", correct: true },
        { label: "Q (17)", correct: false },
        { label: "N (14)", correct: false },
      ],
      hint: {
        mr: "27 − 11 = 16 = P (काला पाणी जोडी: K↔P)!",
        semi: "27 − 11 = 16 ⇒ P!",
        en: "27 − 11 = 16 (P).",
      },
    },
    {
      id: "cd-s3",
      prompt: {
        mr: "एका संकेतानुसार 'MPSC' हे 'ORUE' असे लिहिले (+2 नियम), तर 'EXAM' कसे लिहाल?",
        semi: "In a code, 'MPSC' is written as 'ORUE' (+2 shift). How is 'EXAM' coded?",
        en: "Code 'EXAM' using +2 uniform letter shift:",
      },
      options: [
        { label: "GZCO", correct: true },
        { label: "FYBN", correct: false },
        { label: "GZCN", correct: false },
        { label: "FXCO", correct: false },
      ],
      hint: {
        mr: "E+2=G, X+2=Z, A+2=C, M+2=O ⇒ उत्तर 'GZCO'!",
        semi: "E(5)→G(7), X(24)→Z(26), A(1)→C(3), M(13)→O(15) ⇒ GZCO!",
        en: "E→G, X→Z, A→C, M→O ⇒ GZCO.",
      },
    },
    {
      id: "cd-s4",
      prompt: {
        mr: "जर CAT = 24 आणि DOG = 26 असेल, तर 'PEN' बरोबर किती?",
        semi: "If CAT = 24 and DOG = 26, what does 'PEN' equal?",
        en: "If CAT = 24 and DOG = 26, find PEN:",
      },
      options: [
        { label: "32", correct: false },
        { label: "34", correct: false },
        { label: "35", correct: true },
        { label: "36", correct: false },
      ],
      hint: {
        mr: "सरळ क्रमांकांची बेरीज: P(16) + E(5) + N(14) = 35!",
        semi: "P(16) + E(5) + N(14) = 35!",
        en: "16 + 5 + 14 = 35.",
      },
    },
    {
      id: "cd-s5",
      prompt: {
        mr: "जर A = 26 आणि Z = 1 (उलट क्रमांक / 27−x), तर 'GO' ची बेरीज किती होईल?",
        semi: "If A = 26 and Z = 1 (opposite rank 27−x), what is the sum of 'GO'?",
        en: "Using opposite values (A=26..Z=1), find GO:",
      },
      options: [
        { label: "22", correct: false },
        { label: "30", correct: false },
        { label: "32", correct: true },
        { label: "35", correct: false },
      ],
      hint: {
        mr: "G(7) चा विरुद्ध T=20 आणि O(15) चा विरुद्ध L=12 ⇒ 20 + 12 = 32! (किंवा 54 − 22 = 32)",
        semi: "Opposite of G(7)=20, O(15)=12 ⇒ 20 + 12 = 32!",
        en: "20 + 12 = 32.",
      },
    },
    {
      id: "cd-s6",
      prompt: {
        mr: "जर 'POLICE' चा २-२ जोडी अदलाबदल कोड 'OPILEC' आहे, तर 'FRIEND' चा कोड काय असेल?",
        semi: "If 'POLICE' → 'OPILEC' (2-letter pair swap), how is 'FRIEND' coded?",
        en: "Using 2-letter pair reversal ('POLICE'→'OPILEC'), code 'FRIEND':",
      },
      options: [
        { label: "RFEDNI", correct: false },
        { label: "RFEIDN", correct: true },
        { label: "DNEIRF", correct: false },
        { label: "IRFDNE", correct: false },
      ],
      hint: {
        mr: "FR → RF, IE → EI, ND → DN ⇒ उत्तर 'RFEIDN'!",
        semi: "Swap pairs: FR→RF, IE→EI, ND→DN ⇒ RFEIDN!",
        en: "RF + EI + DN = RFEIDN.",
      },
    },
    {
      id: "cd-s7",
      prompt: {
        mr: "जर 'WORK' = '5@#2' आणि 'EAT' = '3$7', तर डायरेक्ट कोडनुसार 'KITE' (I='$' मानून नाही तर 'ATE') म्हणजे 'TAKE' कसे लिहाल?",
        semi: "If WORK = '5@#2' and EAT = '3$7', what is the direct symbol code for 'TAKE'?",
        en: "Direct symbol code for 'TAKE' from WORK='5@#2' and EAT='3$7':",
      },
      options: [
        { label: "7$23", correct: true },
        { label: "7$32", correct: false },
        { label: "3$27", correct: false },
        { label: "7#23", correct: false },
      ],
      hint: {
        mr: "T=7, A=$, K=2, E=3 ⇒ सरळ उचला: '7$23'!",
        semi: "Direct lookup: T→7, A→$, K→2, E→3 ⇒ '7$23'!",
        en: "T=7, A=$, K=2, E=3 ⇒ 7$23.",
      },
    },
    {
      id: "cd-s8",
      prompt: {
        mr: "जर लालला निळा, निळ्याला हिरवा आणि हिरव्याला पिवळा म्हटले, तर माणसाच्या रक्ताचा रंग कोणता?",
        semi: "Red is called Blue, Blue Green, Green Yellow. What is the color of human blood?",
        en: "Red→Blue, Blue→Green, Green→Yellow. Color of human blood?",
      },
      options: [
        { label: "लाल", correct: false },
        { label: "निळा", correct: true },
        { label: "हिरवा", correct: false },
        { label: "पिवळा", correct: false },
      ],
      hint: {
        mr: "रक्ताचा खरा रंग लाल. लालला निळा म्हटले ⇒ १ पाऊल नियम = 'निळा'!",
        semi: "Blood is Red; Red is called Blue ⇒ 1 step forward = Blue!",
        en: "Real = Red → called Blue.",
      },
    },
    {
      id: "cd-s9",
      prompt: {
        mr: "सांकेतिक भाषेत 'sky is blue' = 'pa la si' आणि 'blue water clean' = 'ka si mo' असेल, तर 'blue' चा कोड कोणता?",
        semi: "If 'sky is blue' = 'pa la si' and 'blue water clean' = 'ka si mo', find the code for 'blue':",
        en: "Code for 'blue' from common word intersection:",
      },
      options: [
        { label: "pa", correct: false },
        { label: "la", correct: false },
        { label: "si", correct: true },
        { label: "ka", correct: false },
      ],
      hint: {
        mr: "दोन्ही वाक्यांत एकमेव समान शब्द 'blue' आहे आणि समान कोड 'si' आहे!",
        semi: "Only common word = 'blue'; only common code = 'si'!",
        en: "Common token is 'si'.",
      },
    },
    {
      id: "cd-s10",
      prompt: {
        mr: "एका संकेतानुसार 'ROSE' चे अक्षरे उलट क्रमाने (+1) करून 'FTPS' लिहिले (`E+1=F, S+1=T, O+1=P, R+1=S`), तर 'LAMP' कसे लिहाल?",
        semi: "If 'ROSE' is reversed and shifted +1 per letter to form 'FTPS', how is 'LAMP' coded?",
        en: "Reverse 'LAMP' and shift each letter by +1 (like ROSE → FTPS):",
      },
      options: [
        { label: "QNBM", correct: true },
        { label: "MBNQ", correct: false },
        { label: "QBNM", correct: false },
        { label: "PBMQ", correct: false },
      ],
      hint: {
        mr: "'LAMP' उलट = PMAL ⇒ आता +1: P+1=Q, M+1=N, A+1=B, L+1=M ⇒ उत्तर 'QNBM'!",
        semi: "LAMP reversed = PMAL; shift +1 each: P→Q, M→N, A→B, L→M ⇒ 'QNBM'!",
        en: "PMAL + 1 = QNBM.",
      },
    },
  ],
  matchRounds: [
    {
      id: "cd-mr-1",
      title: {
        mr: "राउंड १: EJOTY व विरुद्ध जोड्या",
        semi: "Round 1: EJOTY & Opposite Pairs",
        en: "Round 1: Ranks & Opposites",
      },
      pairs: [
        { id: "cdp1", left: "EJOTY गट क्रमांक", rightLatex: "5, 10, 15, 20, 25" },
        { id: "cdp2", left: "विरुद्ध अक्षर जोडी सूत्र", rightLatex: "\\text{Pos}_1 + \\text{Pos}_2 = 27" },
        { id: "cdp3", left: "H (8) चे विरुद्ध अक्षर", rightLatex: "S\\;(19)" },
        { id: "cdp4", left: "L (12) चे विरुद्ध अक्षर", rightLatex: "O\\;(15)" },
      ],
    },
    {
      id: "cd-mr-2",
      title: {
        mr: "राउंड २: शब्द व वाक्य कोडिंग ट्रिक",
        semi: "Round 2: Word & Substitution Rules",
        en: "Round 2: Coding Shortcuts",
      },
      pairs: [
        { id: "cdp5", left: "विरुद्ध क्रमांकांची बेरीज", rightLatex: "(27 \\times N) - \\text{Direct Sum}" },
        { id: "cdp6", left: "Called-As ('म्हणतात') प्रश्न", rightLatex: "\\text{खरे उत्तर} + 1\\text{ पाऊल}" },
        { id: "cdp7", left: "चायनीज वाक्य कोडिंग", rightLatex: "\\text{Common शब्द} = \\text{Common कोड}" },
        { id: "cdp8", left: "CAT (3+1+20) संख्या कोड", rightLatex: "24" },
      ],
    },
  ],
};
