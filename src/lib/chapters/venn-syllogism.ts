import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const VENN_SYLLOGISM_MODULES: ChapterTopicModule[] = [
  {
    id: "venn-syllogism-m1",
    shortCode: "M1",
    badge: "किमान आकृती",
    title: {
      mr: "वेन आकृत्यांचे ४ मूलभूत संबंध: 'सर्व', 'काही', 'नाही' व किमान छेदन नियम",
      semi: "4 Core Venn Rules: All, Some, No & Minimum-Overlap Diagram",
      en: "Core Venn Relations & Minimum Overlapping Principle",
    },
    summary: {
      mr: "तर्कशास्त्र (Syllogism) म्हणजे स्वतःचे सामान्य ज्ञान वापरणे नव्हे — विधानांत जर 'सर्व कुत्रे मांजर आहेत' लिहिले असेल, तर ते १००% खरे मानून फक्त वर्तुळ काढायचे! नेहमी 'किमान छेदन' (जेवढे विधानात सांगितले तेवढेच स्पर्श करा) अशी आकृती काढल्यास निष्कर्ष कधीच चुकत नाही.",
      semi: "Treat given statements as 100% truth even if illogical in real life, and always draw the Minimum-Overlap Basic Diagram first.",
      en: "Follow statements strictly via minimum-overlap circles without touching unrelated sets unnecessarily.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (गाव-तालुका-जिल्हा उदाहरणावरून ३ वेन वर्तुळे)",
      semi: "Method 1: Real-World Geography Example (All vs Some vs Disjoint)",
      en: "Method 1: Intuitive Set Inclusion & Disjointness",
    },
    basicBody: {
      mr: "१) 'सर्व पुणे हे महाराष्ट्र आहे' = पुण्याचा छोटा वर्तुळ महाराष्ट्राच्या मोठ्या वर्तुळात आत! म्हणून 'काही महाराष्ट्र पुणे आहे' नक्की खरे! २) 'काही डॉक्टर खेळाडू आहेत' = दोन वर्तुळे फक्त मधून थोडी छेदतात. ३) 'कोणतीही नदी डोंगर नाही' = दोन्ही वर्तुळे वेगवेगळी (मध्ये × रेषा).",
      semi: "All A in B = small circle A inside big B. Some = partial intersection. No = separated circles with × line.",
      en: "Inside circle = All; intersecting lens = Some; separated circles = No relation.",
    },
    shortcutTitle: {
      mr: "पद्धत २: किमान आकृती सुवर्ण नियम व तात्काळ निष्कर्ष चाचणी",
      semi: "Method 2: Golden Definite-Conclusion Checklist",
      en: "Method 2: Definite Conclusion Elimination Rules",
    },
    shortcutBody: {
      mr: "१) 'निश्चित निष्कर्ष (Definite)' तोच बरोबर असतो जो प्रत्येक संभाव्य आकृतीत (किमान आकृतीतही) खरा ठरतो! २) A आणि B चा थेट संबंध नसेल तर कोणताही निश्चित निष्कर्ष लागत नाही (फक्त 'शक्यता / Possibility' लागते). ३) 'सर्व A हे B' मधून उलट फक्त 'काही B हे A' नक्की निघते, पण 'सर्व B हे A' निश्चित नसते!",
      semi: "A definite conclusion must hold in the Basic Minimum Diagram. No direct link = definite fails; reverse of 'All A are B' is strictly 'Some B are A'.",
      en: "Unlinked sets never give a definite result; 'All A are B' definitely implies 'Some B are A'.",
    },
    shortcutFormulaLatex:
      "\\text{All } A \\to B \\;\\Longrightarrow\\; \\text{Some } B \\text{ are } A \\quad|\\quad A \\cap C = ? \\;\\text{(No link)}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती / तलाठी): विधाने: १) सर्व पेन वह्या आहेत. २) सर्व वह्या पुस्तके आहेत. निष्कर्ष: (I) सर्व पेन पुस्तके आहेत. (II) सर्व पुस्तके पेन आहेत.",
      semi: "Ex (Police / Talathi): Statements: All pens are notebooks. All notebooks are books. Conclusions: (I) All pens are books. (II) All books are pens.",
      en: "Ex: All pens are notebooks; All notebooks are books. Test (I) All pens are books, (II) All books are pens.",
    },
    exampleAnswer: {
      mr: "पेन ⊂ वह्या ⊂ पुस्तके! आतून बाहेर (पेन → पुस्तके) 'सर्व' बरोबर ⇒ निष्कर्ष (I) सत्य √! पण बाहेरून आत (पुस्तके → पेन) 'सर्व' होत नाही ⇒ (II) चूक ×!",
      semi: "Pen ⊂ Notebook ⊂ Book. Inside→Outside 'All' is TRUE (I √); Outside→Inside 'All' fails (II ×)!",
      en: "Inside-to-outside 'All' holds (I √); outside-to-inside 'All' fails (II ×).",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: आतून बाहेर जाताना 'सर्व' व 'काही' दोन्ही बरोबर असतात; पण बाहेरून आत येताना फक्त 'काही' बरोबर असते, 'सर्व' चूक ठरते!",
      semi: "Trap: Inside→Outside supports BOTH All and Some; Outside→Inside supports ONLY Some (not All)!",
      en: "Trap: Never invert 'All A are B' into 'All B are A'.",
    },
  },
  {
    id: "venn-syllogism-m2",
    shortCode: "M2",
    badge: "Either-Or नियम",
    title: {
      mr: "होकारार्थी-नकारार्थी नियम, 'शक्यता' (Possibility) आणि 'किंवा' (Either I or II)",
      semi: "Positive-Negative Sign Rule, Possibility vs Definite & Either-Or Conditions",
      en: "Polarity Rule, Possibilities & Either-Or Complementary Pairs",
    },
    summary: {
      mr: "अनेकदा दोन्ही निष्कर्ष स्वतंत्रपणे चूक वाटतात, पण पर्याय असतो 'निष्कर्ष I किंवा II सत्य' (Either I or II)! शिवाय फक्त सकारात्मक विधानांमधून नकारात्मक निष्कर्ष कधीही निश्चित बरोबर निघत नाही.",
      semi: "Positive statements NEVER yield a definite negative conclusion. Learn the exact 3 checks for 'Either I or II' in 10 seconds.",
      en: "Check sign polarity first, then verify the 3 mandatory conditions before choosing Either-Or.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (निश्चित सत्य विरुद्ध 'शक्यता' फरक)",
      semi: "Method 1: Why 'Some' Leaves Negative Doubt as a Possibility",
      en: "Method 1: Definite Disproof vs Unknown Relationship",
    },
    basicBody: {
      mr: "विधाने: 'काही शिक्षक डॉक्टर आहेत' आणि 'काही डॉक्टर खेळाडू आहेत'. शिक्षक आणि खेळाडू वर्तुळांचा एकमेकांशी कोणताही स्पर्श नाही — म्हणून 'काही शिक्षक खेळाडू आहेत' निश्चित सांगता येत नाही (×), आणि 'कोणताही शिक्षक खेळाडू नाही' हेही निश्चित नाही (×). पण या दोघांपैकी एक नक्की खरे असणार — यालाच 'Either-Or' म्हणतात!",
      semi: "If Teacher & Player have no given link: 'Some Teachers are Players' (wrong) AND 'No Teacher is Player' (wrong) together form Either-Or!",
      en: "When two statements leave two sets unrelated, opposing conclusions trigger Either-Or.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'किंवा (Either I or II)' च्या ३ पक्क्या अटी व चिन्ह नियम",
      semi: "Method 2: 3 Golden Conditions for Either-Or & Sign Rule",
      en: "Method 2: Sign Rule & 3 Either-Or Checks",
    },
    shortcutBody: {
      mr: "१) चिन्ह नियम: सर्व विधाने होकारार्थी (+) असतील तर कोणताही नकारार्थी (−) निश्चित निष्कर्ष (जसे 'कोणताही नाही / काही नाही') थेट चूक ×! २) Either-Or च्या ३ अटी: (अ) दोन्ही निष्कर्ष स्वतंत्रपणे चूक/संशयित असावेत, (ब) दोन्हीमधील दोघे घटक (Subject-Object) समान असावेत, (क) १ होकारार्थी + १ नकारार्थी जोडी असावी — 'काही + कोणताही नाही' (Some + No) किंवा 'सर्व + काही नाही' (All + Some Not)! ३) अपवाद: 'सर्व + कोणताही नाही' (All + No) मध्ये Either-Or लागत नाही!",
      semi: "1) Positive statements cannot yield definite negative. 2) Either-Or requires: both individually doubtful + same pair + complementary pair (Some+No OR All+Some Not). NEVER All+No!",
      en: "Complementary pairs for Either-Or: (Some + No) or (All + Some not) — NEVER (All + No).",
    },
    shortcutFormulaLatex:
      "\\text{Either-Or} = (\\text{Some} + \\text{No}) \\;\\text{or}\\; (\\text{All} + \\text{Some Not}) \\quad|\\quad \\text{All}+\\text{No} \\neq \\text{Either}",
    examplePrompt: {
      mr: "उदा. (MPSC / TCS): विधाने: काही रस्ते गावे आहेत. सर्व गावे शहरे आहेत. निष्कर्ष: (I) काही शहरे गावे आहेत. (II) कोणताही रस्ता शहर नाही.",
      semi: "Ex (MPSC / TCS): Some roads are villages. All villages are cities. (I) Some cities are villages. (II) No road is city.",
      en: "Ex: Some roads are villages; All villages are cities. Check (I) Some cities are villages, (II) No road is city.",
    },
    exampleAnswer: {
      mr: "दोन्ही विधाने होकारार्थी (+) आहेत! (I) 'काही शहरे गावे आहेत' — सर्व गावे शहरांत असल्याने १००% सत्य √! (II) नकारात्मक असल्याने तात्काळ चूक ×! उत्तर: फक्त निष्कर्ष I.",
      semi: "Both statements are positive! (I) follows from All villages⊂cities (√); (II) is negative hence rejected instantly (×). Only I follows!",
      en: "Positive statements kill negative conclusion (II); (I) is definitely true.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: TCS परीक्षेत 'सर्व A हे B आहेत' आणि 'कोणताही A हा B नाही' ही जोडी देऊन Either-Or पर्याय ठेवतात — पण All + No ला 'Neither nor' निवडावे लागते (कारण जर 'काही' खरे असेल तर दोन्ही खोटे ठरतात)!",
      semi: "Trap: Do NOT mark Either-Or on 'All A are B' + 'No A is B' — if 'Some A are B', BOTH fail simultaneously!",
      en: "Trap: All + No is NOT a complementary Either-Or pair.",
    },
  },
  {
    id: "venn-syllogism-m3",
    shortCode: "M3",
    badge: "'फक्त काही' ट्रॅप",
    title: {
      mr: "TCS व MPSC चा #१ ट्रॅप: 'फक्त काही' (Only a Few) आणि 'फक्त' (Only)",
      semi: "TCS & MPSC #1 Trap: 'Only a Few' (Dual Truth) & 'Only A are B' (Reverse All)",
      en: "Handling 'Only a Few' and 'Only' Statements Accurately",
    },
    summary: {
      mr: "आधुनिक TCS-IBPS (तलाठी) व MPSC परीक्षेत साध्या 'सर्व/काही' ऐवजी 'फक्त काही A हे B आहेत' (Only a few A are B) विचारले जाते. या एका शब्दात दोन नियम लपलेले असतात!",
      semi: "'Only a few A are B' means BOTH 'Some A are B' AND 'Some A are NOT B' simultaneously!",
      en: "'Only a few' enforces both positive overlap and strict exclusion; 'Only A are B' reverses to 'All B are A (exclusive)'.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (फक्त काही = होकार + नकार दोन्ही)",
      semi: "Method 1: Breaking 'Only a few' into Two Sub-Statements",
      en: "Method 1: Dual Meaning of 'Only a few'",
    },
    basicBody: {
      mr: "समजा वर्गात 'फक्त काही मुले क्रिकेट खेळतात' म्हटले, तर याचा अर्थ: १) काही मुले नक्की खेळतात, आणि २) उरलेली काही मुले अजिबात खेळत नाहीत! म्हणून 'सर्व मुले क्रिकेट खेळू शकतात का?' — अजिबात नाही (×)! पण 'सर्व क्रिकेट (B) हे मुले (A) असू शकतात का?' — होय (√)!",
      semi: "'Only a few A are B' locks out 'All A can be B' (×), while keeping 'All B can be A' still possible (√)!",
      en: "A cannot fully enter B, though B can still sit entirely inside A.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'फक्त काही' (Dual) विरुद्ध 'फक्त A हे B' (उलटे All + Exclusive)",
      semi: "Method 2: 'Only a few' vs 'Only A are B' Instant Translation Rules",
      en: "Method 2: Keyword-to-Logic Translation",
    },
    shortcutBody: {
      mr: "१) 'फक्त काही A हे B' = 'काही A हे B आहेत' (√) + 'काही A हे B नाहीत' (√) ⇒ 'सर्व A हे B असण्याची शक्यता' चूक ×! २) 'फक्त A हे B आहेत' (Only A are B) = उलट करा: 'सर्व B हे A आहेत' आणि 'B चा दुसऱ्या कोणाशीही (C शी) संबंध अशक्य!' ३) शब्द समानार्थक पहा: 'प्रत्येक / सर्व / १००%' = All; 'किमान / बहुतेक / ७०% / थोडे' = Some; '०% / कोणीच नाही' = No!",
      semi: "'Only a few A are B' = Some A are B + Some A are not B. 'Only A are B' = All B are A (and B touches NO third set C). Every/100% = All; Few/Most = Some.",
      en: "Translate percentages and quantifiers cleanly: 100% = All, 1–99% = Some, 0% = No.",
    },
    shortcutFormulaLatex:
      "\\text{Only a few } A\\to B = (\\text{Some } A\\text{ is }B) + (\\text{Some }A\\text{ is not }B)",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS टाइप): विधान: फक्त काही फुले लाल आहेत. सर्व लाल रंग आहेत. निष्कर्ष: (I) सर्व फुले रंग असण्याची शक्यता आहे. (II) सर्व फुले लाल असण्याची शक्यता आहे.",
      semi: "Ex (TCS Type): Only a few flowers are red. All red are colors. (I) All flowers being colors is a possibility. (II) All flowers being red is a possibility.",
      en: "Ex: Only a few flowers are red; All red are colors. Test possibility (I) All flowers in colors, (II) All flowers in red.",
    },
    exampleAnswer: {
      mr: "(I) फुले मोठ्या 'रंग' वर्तुळात पूर्ण मावू शकतात कारण फक्त 'लाल' भागाशीच मर्यादा आहे ⇒ (I) शक्यता सत्य √! (II) 'फक्त काही फुले लाल' असल्याने काही फुले कधीच लाल होऊ शकत नाहीत ⇒ (II) अशक्य (चूक ×)!",
      semi: "(I) Flowers can sit inside outer Color circle outside Red → Possibility (I) TRUE √! (II) Some flowers are permanently NOT Red → Possibility (II) FALSE ×!",
      en: "Flowers can fit in Colors around Red (I √), but never fully inside Red (II ×).",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: 'फक्त काही A हे B' म्हणजे 'सर्व B हे A असू शकतात' का? होय! अडचण फक्त A → B ला असते, B → A ला नाही!",
      semi: "Trap: Restriction in 'Only a few A are B' is one-way (`All A in B` blocked), NOT `All B in A`!",
      en: "Trap: Never block 'All B being A' under 'Only a few A are B'.",
    },
  },
  {
    id: "venn-syllogism-m4",
    shortCode: "M4",
    badge: "संच व ३ वर्तुळे",
    title: {
      mr: "संख्यात्मक वेन आकृती व संच सूत्र (चहा-कॉफी, पास-नापास व ३ वर्तुळे)",
      semi: "Quantitative Venn Diagrams: n(A∪B), Both/Neither & 3-Circle Puzzles",
      en: "Set Theory & 3-Circle Quantitative Venn Diagrams",
    },
    summary: {
      mr: "पोलीस भरती व MPSC Combine मध्ये शाब्दिक वेन आकृत्यांचे प्रश्न हमखास येतात (उदा. '६० विद्यार्थ्यांपैकी ३५ मराठी, ३० हिंदी व १५ दोन्ही बोलतात'). येथे मोजताना मधला 'दोन्ही' (Intersection) भाग दुहेरी मोजला जाऊ नये याची काळजी घेणे हीच ट्रिक आहे!",
      semi: "Always fill from the innermost Intersection outward ('Both' / 'All 3' first) so no person gets double-counted!",
      en: "Fill multi-set Venn diagrams from the deepest intersection outward before adding exclusive regions.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (वेन डायग्राम आतून बाहेर भरणे)",
      semi: "Method 1: Fill Inner Intersection First, Then Subtract for 'Only'",
      en: "Method 1: Core-First Filling Step by Step",
    },
    basicBody: {
      mr: "एकूण = 60, मराठी (A) = 35, हिंदी (B) = 30, दोन्ही (A∩B) = 15. आधी मधोमध `15` लिहा. आता फक्त मराठी = 35 − 15 = 20; फक्त हिंदी = 30 − 15 = 15. किमान एक भाषा = 20 + 15 + 15 = 50 ⇒ एकही नाही = 60 − 50 = 10!",
      semi: "Put 15 in middle first. Only A = 35−15 = 20; Only B = 30−15 = 15. Union = 20+15+15 = 50 ⇒ Neither = 60−50 = 10!",
      en: "Subtract overlap from each total to isolate Only A and Only B, then sum cleanly.",
    },
    shortcutTitle: {
      mr: "पद्धत २: दोघांची संच सूत्रे (Union Formula) व 'फक्त / किमान' शब्दकोश",
      semi: "Method 2: Union Formula & 'Only' vs 'Pass-Fail' 5-Sec Shortcut",
      en: "Method 2: Inclusion-Exclusion & Word Mapping",
    },
    shortcutBody: {
      mr: "१) सूत्र: n(A ∪ B) = n(A) + n(B) − n(A ∩ B), आणि एकूण (Total) = n(A ∪ B) + दोन्ही नाही (Neither). २) टक्केवारी पास-नापास ट्रिक: जर ६०% गणितात पास, ७०% इंग्रजीत पास आणि १०% दोन्हीत नापास असतील, तर किमान एक पास = १०० − १० = ९०% ⇒ दोन्हीत पास = ६० + ७० − ९० = ४०%! ३) आकृतीतील ३ वर्तुळे (उदा. डॉक्टर-शिक्षक-खेळाडू): ज्या गुणाचा 'फक्त' उल्लेख असतो (उदा. 'फक्त डॉक्टर जे खेळाडू आहेत, पण शिक्षक नाहीत'), त्या वर्तुळात (शिक्षक) येणारे सर्व अंक बंद करा!",
      semi: "n(A∪B) = n(A)+n(B)−n(A∩B). If 10% fail both, 90% pass at least one ⇒ Both Pass = Pass(A)+Pass(B)−90%. For 3 circles, cover the excluded circle!",
      en: "Both Pass % = P(A) + P(B) − (100% − Both Fail %); mask excluded shapes in 3-circle diagrams.",
    },
    shortcutFormulaLatex:
      "n(A \\cup B) = n(A) + n(B) - n(A \\cap B), \\quad \\text{Total} = n(A \\cup B) + \\text{Neither}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): एका परीक्षेत 65% विद्यार्थी गणितात पास झाले, 55% इंग्रजीत पास झाले आणि 15% दोन्ही विषयांत नापास झाले, तर दोन्ही विषयांत पास किती टक्के?",
      semi: "Ex (MPSC Combine): In an exam 65% passed Math, 55% passed English, and 15% failed BOTH. What % passed BOTH?",
      en: "Ex: 65% pass Math, 55% pass English, 15% fail both. % passing both?",
    },
    exampleAnswer: {
      mr: "दोन्हीत नापास = 15% ⇒ किमान एका विषयात पास = 100 − 15 = 85%! म्हणून दोन्हीत पास = 65% + 55% − 85% = 120 − 85 = 35%!",
      semi: "At least one pass = 100 − 15 = 85% ⇒ Both Pass = 65 + 55 − 85 = 35%!",
      en: "65 + 55 − (100 − 15) = 35%!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: एका विषयाचे 'पास %' आणि दुसऱ्याचे 'नापास %' दिलेले असतात! सूत्र वापरण्यापूर्वी तिन्ही संख्या एकतर पूर्णपणे 'पास %' मध्ये किंवा पूर्णपणे 'नापास %' मध्ये बदला.",
      semi: "Trap: Convert ALL given numbers into the SAME unit (all Pass % or all Fail %) before subtracting!",
      en: "Trap: Never mix Pass % with Fail % directly inside n(A)+n(B)−n(A∪B).",
    },
  },
];

export const VENN_SYLLOGISM_GAME_DECK: ChapterGameDeck = {
  chapterId: "venn-syllogism",
  chapterTitle: {
    mr: "वेन आकृत्या व तर्कशास्त्र",
    semi: "Venn Diagrams & Syllogism",
    en: "Venn Diagrams & Syllogism",
  },
  sprintSubtitle: {
    mr: "All/Some/No, Either-Or, 'फक्त काही' व संच गणितावर १० जलद प्रश्न — ट्रिक वापरा!",
    semi: "10 Police/TCS/MPSC drills on Syllogism, Only a Few, Either-Or & Venn Set counts!",
    en: "10 rapid reasoning drills on Venn diagrams and syllogism logic.",
  },
  matchSubtitle: {
    mr: "वेन विधान व त्याच्या अचूक अर्थाची जोडी लावा!",
    semi: "Match each syllogism statement or set rule to its exact meaning!",
    en: "Pair each logical statement or Venn rule accurately.",
  },
  sprintCards: [
    {
      id: "vs-s1",
      prompt: {
        mr: "विधान: 'सर्व सफरचंद फळे आहेत.' खालीलपैकी कोणता निश्चित निष्कर्ष बरोबर आहे?",
        semi: "Statement: 'All apples are fruits.' Which definite conclusion holds?",
        en: "Statement: 'All apples are fruits.' Valid definite conclusion:",
      },
      options: [
        { label: "सर्व फळे सफरचंद आहेत", correct: false },
        { label: "काही फळे सफरचंद आहेत", correct: true },
        { label: "काही फळे सफरचंद नाहीत", correct: false },
        { label: "एकही नाही", correct: false },
      ],
      hint: {
        mr: "बाहेरून आत ('फळे → सफरचंद') येताना नेहमी फक्त 'काही' बरोबर असते!",
        semi: "Outside→Inside of 'All A are B' gives strictly 'Some B are A'!",
        en: "All A are B ⇒ Some B are A.",
      },
    },
    {
      id: "vs-s2",
      prompt: {
        mr: "जर सर्व विधाने होकारार्थी (Positive) असतील, तर 'कोणताही A हा B नाही' हा निश्चित निष्कर्ष काय असेल?",
        semi: "If all given statements are Positive, a definite conclusion 'No A is B' is:",
        en: "Positive statements yield negative definite conclusion 'No A is B':",
      },
      options: [
        { label: "नेहमी चूक (False)", correct: true },
        { label: "नेहमी बरोबर", correct: false },
        { label: "फक्त शक्यतेशिवाय बरोबर", correct: false },
        { label: "सर्व बरोबर", correct: false },
      ],
      hint: {
        mr: "चिन्ह नियम: सकारात्मक विधानांमधून नकारात्मक निश्चित निष्कर्ष कधीच निघत नाही!",
        semi: "Sign rule: Positive statements NEVER give a definite negative conclusion!",
        en: "Positive premises cannot yield a definite negative.",
      },
    },
    {
      id: "vs-s3",
      prompt: {
        mr: "विधाने: सर्व किल्ले डोंगर आहेत. सर्व डोंगर नद्या आहेत. निष्कर्ष: (I) सर्व किल्ले नद्या आहेत. (II) काही नद्या किल्ले आहेत.",
        semi: "All forts are hills. All hills are rivers. (I) All forts are rivers. (II) Some rivers are forts.",
        en: "All forts are hills; All hills are rivers. Test (I) and (II):",
      },
      options: [
        { label: "फक्त I बरोबर", correct: false },
        { label: "फक्त II बरोबर", correct: false },
        { label: "I आणि II दोन्ही बरोबर", correct: true },
        { label: "दोन्ही चूक", correct: false },
      ],
      hint: {
        mr: "किल्ले ⊂ डोंगर ⊂ नद्या ⇒ आतून बाहेर (I: सर्व) आणि बाहेरून आत (II: काही) दोन्ही १००% बरोबर!",
        semi: "Fort ⊂ Hill ⊂ River: Both (I) inner→outer All and (II) outer→inner Some hold!",
        en: "Both I and II follow.",
      },
    },
    {
      id: "vs-s4",
      prompt: {
        mr: "'फक्त काही पेन निळे आहेत' (Only a few pens are blue) या विधानाचा अचूक अर्थ कोणता?",
        semi: "What is the exact meaning of 'Only a few pens are blue'?",
        en: "Exact logic of 'Only a few pens are blue':",
      },
      options: [
        { label: "फक्त काही पेन निळे आहेत (बाकी सर्व निळे असू शकतात)", correct: false },
        { label: "काही पेन निळे आहेत + काही पेन निळे नाहीत", correct: true },
        { label: "सर्व निळे पेन आहेत", correct: false },
        { label: "कोणतेही पेन निळे नाही", correct: false },
      ],
      hint: {
        mr: "'फक्त काही' = काही होकार + काही नकार दोन्ही सत्य! म्हणून 'सर्व पेन निळे होण्याची शक्यता' अशक्य असते.",
        semi: "'Only a few' = Some ARE + Some are NOT simultaneously!",
        en: "Both 'Some A are B' and 'Some A are not B'.",
      },
    },
    {
      id: "vs-s5",
      prompt: {
        mr: "खालीलपैकी कोणत्या जोडीमध्ये दोन्ही घटक समान व स्वतंत्रपणे संशयित असताना 'Either I or II' लागत नाही?",
        semi: "Which pair does NOT qualify for 'Either I or II' even when both are individually doubtful?",
        en: "Which pair is NEVER an Either-Or complementary pair?",
      },
      options: [
        { label: "काही A हे B + कोणताही A हा B नाही", correct: false },
        { label: "सर्व A हे B + काही A हे B नाहीत", correct: false },
        { label: "सर्व A हे B + कोणताही A हा B नाही", correct: true },
        { label: "दोन्ही I आणि II", correct: false },
      ],
      hint: {
        mr: "सावधान! 'All + No' जोडीमध्ये Either-Or लागत नाही (जर 'काही' खरे असेल तर दोन्ही चूक ठरतात)!",
        semi: "'All + No' is NEVER Either-Or — only (Some + No) and (All + Some not) work!",
        en: "All + No fails when Some A are B.",
      },
    },
    {
      id: "vs-s6",
      prompt: {
        mr: "विधान: 'फक्त तारे ग्रह आहेत' (Only stars are planets). याचे वेन डायग्राम रूपांतर काय होईल?",
        semi: "How does 'Only stars are planets' translate into standard Venn logic?",
        en: "Standard Venn form of 'Only stars are planets':",
      },
      options: [
        { label: "सर्व तारे ग्रह आहेत", correct: false },
        { label: "सर्व ग्रह तारे आहेत (आणि ग्रह इतर कशालाच स्पर्श करत नाही)", correct: true },
        { label: "काही तारे ग्रह नाहीत", correct: false },
        { label: "कोणताही तारा ग्रह नाही", correct: false },
      ],
      hint: {
        mr: "'Only A are B' चा क्रम नेहमी उलट होतो: 'All B are A' (आणि B फक्त A चाच भाग असतो)!",
        semi: "'Only A are B' reverses to 'All B are A' (exclusive to A)!",
        en: "All planets are stars.",
      },
    },
    {
      id: "vs-s7",
      prompt: {
        mr: "६० खेळाडूंपैकी ३५ क्रिकेट खेळतात, ३० फुटबॉल खेळतात आणि १५ दोन्ही खेळ खेळतात, तर 'फक्त क्रिकेट' खेळणारे किती?",
        semi: "Out of 60 players, 35 play Cricket, 30 play Football, and 15 play BOTH. How many play ONLY Cricket?",
        en: "35 Cricket, 30 Football, 15 Both. Count ONLY Cricket:",
      },
      options: [
        { label: "15 खेळाडू", correct: false },
        { label: "20 खेळाडू", correct: true },
        { label: "25 खेळाडू", correct: false },
        { label: "35 खेळाडू", correct: false },
      ],
      hint: {
        mr: "फक्त क्रिकेट = एकूण क्रिकेट − दोन्ही = 35 − 15 = 20 खेळाडू!",
        semi: "Only Cricket = 35 − 15 = 20!",
        en: "35 − 15 = 20.",
      },
    },
    {
      id: "vs-s8",
      prompt: {
        mr: "५० विद्यार्थ्यांपैकी २८ चहा पितात, २४ कॉफी पितात आणि १० दोन्ही पितात, तर 'चहा किंवा कॉफी एकही न पिणारे' किती?",
        semi: "Out of 50 students, 28 drink Tea, 24 drink Coffee, 10 drink BOTH. How many drink NEITHER?",
        en: "50 students: 28 Tea, 24 Coffee, 10 Both. Count Neither:",
      },
      options: [
        { label: "8 विद्यार्थी", correct: true },
        { label: "10 विद्यार्थी", correct: false },
        { label: "12 विद्यार्थी", correct: false },
        { label: "42 विद्यार्थी", correct: false },
      ],
      hint: {
        mr: "किमान एक पेय = 28 + 24 − 10 = 42 ⇒ एकही नाही = 50 − 42 = 8!",
        semi: "Union = 28 + 24 − 10 = 42 ⇒ Neither = 50 − 42 = 8!",
        en: "50 − (28 + 24 − 10) = 8.",
      },
    },
    {
      id: "vs-s9",
      prompt: {
        mr: "एका परीक्षेत ६५% विद्यार्थी गणितात पास, ५५% इंग्रजीत पास आणि १५% दोन्ही विषयांत नापास झाले, तर दोन्हीत पास किती %?",
        semi: "65% pass Math, 55% pass English, 15% fail BOTH. Find % who pass BOTH:",
        en: "65% pass Math, 55% pass English, 15% fail both. % passing both:",
      },
      options: [
        { label: "20%", correct: false },
        { label: "25%", correct: false },
        { label: "35%", correct: true },
        { label: "45%", correct: false },
      ],
      hint: {
        mr: "किमान एक पास = 100 − 15 = 85% ⇒ दोन्हीत पास = 65 + 55 − 85 = 35%!",
        semi: "At least one pass = 85% ⇒ Both pass = 65 + 55 − 85 = 35%!",
        en: "65 + 55 − 85 = 35%.",
      },
    },
    {
      id: "vs-s10",
      prompt: {
        mr: "विधाने: कोणताही A हा B नाही. सर्व B हे C आहेत. निष्कर्ष: (I) कोणताही C हा A नाही. (II) काही C हे A नाहीत.",
        semi: "No A is B. All B are C. Conclusions: (I) No C is A. (II) Some C are not A.",
        en: "No A is B; All B are C. Test (I) No C is A, (II) Some C are not A:",
      },
      options: [
        { label: "फक्त I बरोबर", correct: false },
        { label: "फक्त II बरोबर", correct: true },
        { label: "I आणि II दोन्ही बरोबर", correct: false },
        { label: "दोन्ही चूक", correct: false },
      ],
      hint: {
        mr: "B हा C चा भाग आहे व B हा A पासून दूर आहे, म्हणून C मधील जो भाग B आहे तो कधीच A होऊ शकत नाही ⇒ (II) काही C हे A नाहीत सत्य √! (संपूर्ण C चा A शी दुरावा निश्चित नाही).",
        semi: "The B portion inside C can never touch A ⇒ 'Some C are not A' (II) is TRUE √! Complete C disjoint from A is uncertain.",
        en: "Part of C inside B cannot be A ⇒ Some C are not A (Only II follows).",
      },
    },
  ],
  matchRounds: [
    {
      id: "vs-mr-1",
      title: {
        mr: "राउंड १: तर्कशास्त्र नियम व ट्रॅप्स",
        semi: "Round 1: Syllogism Logic Pairs",
        en: "Round 1: Syllogism Rules",
      },
      pairs: [
        { id: "vsp1", left: "सर्व A हे B आहेत ⇒ निश्चित उलट", rightLatex: "\\text{काही } B \\text{ हे } A" },
        { id: "vsp2", left: "फक्त काही A हे B (Only a few)", rightLatex: "\\text{Some } + \\text{Some Not}" },
        { id: "vsp3", left: "फक्त A हे B (Only A are B)", rightLatex: "\\text{सर्व } B \\text{ हे } A" },
        { id: "vsp4", left: "Either-Or अशक्य जोडी", rightLatex: "\\text{All } + \\text{No}" },
      ],
    },
    {
      id: "vs-mr-2",
      title: {
        mr: "राउंड २: संच वेन सूत्रे",
        semi: "Round 2: Venn Count Formulas",
        en: "Round 2: Set Theory Tricks",
      },
      pairs: [
        { id: "vsp5", left: "किमान एक संच n(A ∪ B)", rightLatex: "n(A) + n(B) - n(A \\cap B)" },
        { id: "vsp6", left: "फक्त A (Only A)", rightLatex: "n(A) - n(A \\cap B)" },
        { id: "vsp7", left: "दोन्ही नाही (Neither)", rightLatex: "\\text{Total} - n(A \\cup B)" },
        { id: "vsp8", left: "३ वर्तुळे आकृती भरणे", rightLatex: "\\text{मध्यापासून बाहेर}" },
      ],
    },
  ],
};
