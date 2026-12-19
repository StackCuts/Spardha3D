import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const BLOOD_RELATIONS_MODULES: ChapterTopicModule[] = [
  {
    id: "blood-relations-m1",
    shortCode: "M1",
    badge: "पिढी चार्ट (+ / −)",
    title: {
      mr: "शून्य पाया: पिढी चार्ट (Generation Tree) व मराठी नातेसंबंधांचे अचूक नियम",
      semi: "Zero Foundation: Generation Tree (+/− Symbols) & Marathi Relation Map",
      en: "Family Tree Notation (+/−) & Exact Marathi/English Kinship Terms",
    },
    summary: {
      mr: "नातेसंबंध तोंडी विचार करून सोडवू नका — डोक्याचा गोंधळ होतो! फक्त ५ चिन्हांचा पिढी चार्ट काढा आणि पुतण्या-भाचा, काका-मामा, मेव्हणा-दीर या मराठी शब्दांमधील फरक पक्का करा.",
      semi: "Never guess relations in your head! Draw a 5-symbol Generation Tree (+ Male, − Female, ⇔ Spouse, — Sibling, ↓ Child) to get 100% accuracy.",
      en: "Standardize gender, generation levels, and Marathi paternal/maternal distinctions using tree notation.",
    },
    basicTitle: {
      mr: "पद्धत १: ५ चिन्हांचा साचा व मराठी शब्दांचा कोष्टक",
      semi: "Method 1: 5-Symbol Family Tree & Essential Marathi Terms",
      en: "Method 1: Tree Symbols & Core Kinship Dictionary",
    },
    basicBody: {
      mr: "चिन्हे: पुरुष (+), स्त्री (−), पती-पत्नी (⇔), भाऊ-बहीण (—), आई-वडील ते मूल (↓). मराठी पक्के शब्द: वडिलांचा भाऊ = काका | आईचा भाऊ = मामा | भावाचा मुलगा = पुतण्या | बहिणीचा मुलगा = भाचा | मुलाची बायको = सून | मुलीचा नवरा = जावई | बहिणीचा नवरा = मेव्हणा.",
      semi: "Symbols: (+) Male, (−) Female, (⇔) Married, (—) Sibling, (↓) Child. Brother's son = पुतण्या | Sister's son = भाचा | Son's wife = सून | Daughter's husband = जावई.",
      en: "Use (+) for male, (−) for female, double-arrow for spouse, single line for siblings, vertical drop for children.",
    },
    shortcutTitle: {
      mr: "पद्धत २: नावावरून लिंग कधीच ठरवू नका (Gender Lock नियम)",
      semi: "Method 2: Never Assume Gender From First Names",
      en: "Method 2: Strict Explicit-Gender Verification",
    },
    shortcutBody: {
      mr: "प्रश्नात 'किरण', 'ज्योती', 'सोनू' किंवा 'A, B' असे नाव असल्यास जोपर्यंत प्रश्नात 'भाऊ / मुलगा / पती' किंवा 'बहीण / आई / पत्नी' लिहिलेले नाही, तोपर्यंत (+) किंवा (−) लिहू नका!",
      semi: "Even for names like Kiran or Sonu, NEVER assign (+) or (−) unless explicitly stated as brother/husband/mother/wife!",
      en: "Only assign gender from explicit relationship words, never from culturally unisex or gendered names.",
    },
    shortcutFormulaLatex:
      "(+) = \\text{पुरुष} \\quad|\\quad (-) = \\text{स्त्री} \\quad|\\quad \\Leftrightarrow = \\text{पती-पत्नी} \\quad|\\quad \\downarrow = \\text{पुढील पिढी}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): अ हा ब चा भाऊ आहे. क ही ब ची आई आहे. ड हा क चा पती आहे, तर ड चे अ शी नाते काय?",
      semi: "Ex (Police): A is brother of B. C is mother of B. D is husband of C. How is D related to A?",
      en: "Ex: A is brother of B; C is B's mother; D is C's husband. How is D related to A?",
    },
    exampleAnswer: {
      mr: "अ(+) — ब हे भावंडे आहेत. त्यांची आई क(−) आहे व क चा पती ड(+) आहे ⇒ ड हे अ चे वडील आहेत!",
      semi: "A(+) — B share mother C(−); C's husband D(+) is Father of both A and B ⇒ वडील (Father)!",
      en: "D(+) is husband of A's mother C(−), so D is A's Father.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: 'अ हा ब चा भाऊ आहे' वरून ब हा अ चा भाऊ आहे असे मानू नका — ब चे लिंग माहिती नसल्याने ब हा 'भाऊ किंवा बहीण' दोन्ही असू शकतो!",
      semi: "Trap: 'A is brother of B' proves A is male, NOT B — B can still be brother OR sister!",
      en: "Trap: 'A is brother of B' leaves B's gender undetermined.",
    },
  },
  {
    id: "blood-relations-m2",
    shortCode: "M2",
    badge: "फोटो / बोट दाखवणे",
    title: {
      mr: "फोटो / व्यक्तीकडे बोट दाखवणे ('माझ्या / मी' पासून उलटे चालण्याची ट्रिक)",
      semi: "Pointing to Photo / Person (Reverse-from-'Me' Anchor Trick)",
      en: "Dialogue & Pointing Puzzles: Right-to-Left Break Method",
    },
    summary: {
      mr: "'या चित्रातील माणसाची आई माझ्या वडिलांच्या एकुलत्या एक मुलाची पत्नी आहे' अशी लांब वाक्ये वाचून विद्यार्थी गोंधळतात. शॉर्टकट: वाक्याची सुरुवात थेट 'माझ्या / मी' शब्दापासून करा!",
      semi: "Long pointing sentences confuse beginners! Split at 'माझ्या / My' first, solve the speaker's side completely, then match the photo side!",
      en: "Anchor immediately at 'Me / My' to decode the speaker's reference before connecting the target person.",
    },
    basicTitle: {
      mr: "पद्धत १: वाक्य दोन तुकड्यांत तोडणे ('चित्रातील व्यक्ती' = 'माझ्या...')",
      semi: "Method 1: Split Sentence at 'माझ्या / My' Into Two Halves",
      en: "Method 1: Two-Half Sentence Decomposition",
    },
    basicBody: {
      mr: "वाक्यात 'मी / माझ्या' जिथे येईल तिथे पेनाने रेष मारा. आधी 'माझ्या...' पासून शेवटपर्यंत टप्प्याटप्प्याने नाते जोडा, आणि तेच नाव चित्रातील व्यक्तीच्या नात्याला जोडा.",
      semi: "Divide the statement into Left (target person) and Right (starting from 'Me'). Evaluate 'Me' first, step-by-step.",
      en: "Resolve the 'My...' chain from the speaker outward, then equate to the pointed person's clause.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'एकुलता एक मुलगा / एकुलती एक मुलगी' जादूई कीवर्ड",
      semi: "Method 2: 'Only Son / Only Daughter' Collapse Shortcut",
      en: "Method 2: Instant Collapse on 'Only Child' Phrases",
    },
    shortcutBody: {
      mr: "जर बोलणारा पुरुष असेल आणि तो म्हणे 'माझ्या वडिलांचा एकुलता एक मुलगा' = तो स्वतः! आणि बोलणारी स्त्री म्हणे 'माझ्या आईची एकुलती एक मुलगी' = ती स्वतः! लगेच वाक्य अर्धे लहान होते.",
      semi: "Male speaker saying 'my father's only son' = HIMSELF! Female saying 'my mother's only daughter' = HERSELF!",
      en: "Collapse 'my father's only son' (male speaker) directly to 'Me' in one second.",
    },
    shortcutFormulaLatex:
      "\\text{मी (पुरुष)} \\to \\text{वडिलांचा एकुलता एक मुलगा} = \\text{मी स्वतः!}",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): एका चित्राकडे पाहून एकुलता एक मुलगा असलेला अजय म्हणाला, 'या चित्रातील मुलाची आई माझ्या वडिलांची एकुलती एक सून आहे.' तो मुलगा अजयचा कोण?",
      semi: "Ex (Talathi TCS): Ajay (only son) points to a boy: 'His mother is my father's only daughter-in-law.' How is the boy related to Ajay?",
      en: "Ex: Ajay (only son) says of a boy: 'His mother is my father's only daughter-in-law.' Relation?",
    },
    exampleAnswer: {
      mr: "पायरी १ ('माझ्या' पासून): अजयच्या वडिलांची एकुलती एक सून = अजयची पत्नी (अजय एकुलता एक मुलगा असल्याने). पायरी २: मुलाची आई = अजयची पत्नी ⇒ तो मुलगा अजयचा 'मुलगा' आहे!",
      semi: "Ajay's father's only daughter-in-law = Ajay's Wife → Boy's mother = Ajay's Wife ⇒ The boy is Ajay's SON (मुलगा)!",
      en: "Ajay's father's only daughter-in-law is Ajay's wife, making the boy Ajay's son.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: वाक्यात 'एकुलता एक मुलगा' लिहिले नसेल तर वडिलांना दुसरा भाऊ (म्हणजे सून = भावजय) असू शकते का ते नक्की वाचा!",
      semi: "Trap: If 'only son' is NOT stated, speaker's father could have another son (making the child a nephew)!",
      en: "Trap: Without 'only son', alternative sibling branches may exist.",
    },
  },
  {
    id: "blood-relations-m3",
    shortCode: "M3",
    badge: "सांकेतिक नाती ΔG",
    title: {
      mr: "सांकेतिक नातेसंबंध (A + B × C) — लिंग व पिढी फरक (ΔG) बाद ट्रिक",
      semi: "Coded Blood Relations — 5-Sec Gender & Generation-Gap (ΔG) Elimination",
      en: "Coded Relations: Gender Check + Generation Delta Pruning",
    },
    summary: {
      mr: "MPSC व TCS मध्ये 'खालीलपैकी कोणत्या समीकरणातून P हे Q चे आजोबा ठरतात?' असे ४ मोठे पर्याय देतात. प्रत्येक पर्यायाचे झाड काढू नका! फक्त 'लिंग (+/−)' आणि 'पिढी फरक ΔG' मोजून ३ पर्याय ५ सेकंदांत बाद करा!",
      semi: "Never draw 4 full family trees in MPSC coded MCQs! Eliminate 3 options in 5 seconds using Target Gender (+/−) + Generation Sum (ΔG)!",
      en: "Prune coded-relation options rapidly via required target gender and cumulative generation offset ΔG.",
    },
    basicTitle: {
      mr: "पद्धत १: प्रत्येक चिन्हाची पिढी किंमत (+1, 0, −1) लिहिणे",
      semi: "Method 1: Assign Numeric Generation Weight (+1, 0, −1) to Symbols",
      en: "Method 1: Tag Symbols With (+1 / 0 / −1) Level Shifts",
    },
    basicBody: {
      mr: "दिलेल्या संकेतांवर पेनाने लिहा: वडील/आई (+1), भाऊ/बहीण/पती/पत्नी (0), मुलगा/मुलगी (−1). आजोबा/आजीसाठी एकूण बेरीज +2, आई/वडिलांसाठी +1, आणि भाऊ/पत्नीसाठी 0 येणे आवश्यक असते!",
      semi: "Father/Mother = +1; Sibling/Spouse = 0; Son/Daughter = −1. Grandfather requires ΔG = +2; Uncle/Parent = +1; Sibling/Spouse = 0.",
      en: "Sum level shifts along the path: Grandfather (+2), Parent (+1), Same Generation (0), Child (−1).",
    },
    shortcutTitle: {
      mr: "पद्धत २: दोन-चरणी बाद ट्रिक (Gender Check → ΔG Sum)",
      semi: "Method 2: Two-Pass Elimination (Gender First, Then ΔG Sum)",
      en: "Method 2: Rapid Gender & ΔG Prune",
    },
    shortcutBody: {
      mr: "१) आधी विचारलेल्या व्यक्तीचे लिंग बघा: जर 'P हा Q चा आजोबा' हवे तर P(+) हवा — जिथे P शेवटी असेल किंवा स्त्री असेल ते पर्याय थेट बाद करा! २) राहिलेल्या पर्यायांत ΔG ची बेरीज +2 होते का मोजा.",
      semi: "Pass 1: Check required gender of target person (discard female/unknown options). Pass 2: Sum ΔG across operators — keep only matching ΔG!",
      en: "Eliminate mismatched genders first, then verify the exact ΔG total before drawing the surviving tree.",
    },
    shortcutFormulaLatex:
      "\\Delta G(\\text{आई/वडील})=+1 \\;|\\; \\Delta G(\\text{भाऊ/पत्नी})=0 \\;|\\; \\Delta G(\\text{मुलगा/मुलगी})=-1",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): जर P @ Q म्हणजे P हे Q चे वडील (+1), आणि P % Q म्हणजे P हा Q चा भाऊ (0), तर 'X @ Y % Z' मध्ये X चे Z शी नाते काय?",
      semi: "Ex (MPSC Combine): P @ Q = P is father of Q (+1); P % Q = P is brother of Q (0). In 'X @ Y % Z', how is X related to Z?",
      en: "Ex: @ is father (+1), % is brother (0). Find X's relation to Z in 'X @ Y % Z'.",
    },
    exampleAnswer: {
      mr: "X(+) @ (+1) Y % (0) Z ⇒ एकूण ΔG = +1 + 0 = +1 आणि X(+) पुरुष आहे! म्हणून X हे Y व Z दोघांचे 'वडील' आहेत!",
      semi: "ΔG = (+1) + (0) = +1 and X is Male (+) ⇒ X is Father (वडील) of Z!",
      en: "ΔG = +1 and X is male (+), so X is Z's father.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: संकेताची दिशा वाचा! नेहमी 'P + Q म्हणजे P हा Q चा...' (सरळ) असतेच असे नाही — कधी कधी 'P + Q म्हणजे Q हा P चा...' (उलट) देऊन फसवतात!",
      semi: "Trap: Always check symbol direction — 'P + Q means Q is father of P' reverses the arrow and ΔG sign!",
      en: "Trap: Watch for backward-defined operators ('P + Q means Q is ... of P').",
    },
  },
  {
    id: "blood-relations-m4",
    shortCode: "M4",
    badge: "कोडे व अंतिम नियम",
    title: {
      mr: "'कोणाचे कोणाशी' नाते अचूक देणे व संयुक्त कुटुंब कोडे सोडवणे",
      semi: "Family Puzzle Solving & Avoiding the 'Who-to-Whom' Reversal Trap",
      en: "Multi-Statement Family Puzzles & 'Che/Shi' Direction Accuracy",
    },
    summary: {
      mr: "सर्व चार्ट बरोबर काढूनही २५% विद्यार्थी शेवटच्या एका शब्दात १ मार्क गमावतात: 'रामचे शामशी नाते काय?' याचे उत्तर 'मामा' येते की 'भाचा'? नियम सोपा: जो शब्द 'चे / ची / हा' आधी आहे, त्याचे उत्तर द्या!",
      semi: "Even after drawing the tree right, students pick the reverse option! Rule: Always answer what the person BEFORE 'चे / ची' (or first person in 'How is A related to B') is!",
      en: "Prevent answer reversal between pairs like Uncle/Nephew by anchoring on the subject before 'चे/ची'.",
    },
    basicTitle: {
      mr: "पद्धत १: संयुक्त कुटुंबाची जोडणी (सर्वात आधी जोडी + मुले मांडा)",
      semi: "Method 1: Build Multi-Clue Family Trees From Couples Downward",
      en: "Method 1: Anchor Married Couples & Common Persons First",
    },
    basicBody: {
      mr: "कोड्यातील सर्व वाक्ये वाचून ज्या दोन वाक्यांत समान नाव (Common Person) असेल ते आधी जोडा. लग्न झालेल्या जोडप्यांची संख्या दिलेली असल्यास '⇔' जोडे आधी पक्के करा.",
      semi: "Connect sentences sharing a common name first, locking married couples (⇔) to fix generation tiers.",
      en: "Link clues via shared individuals and pin married couples early to prevent floating nodes.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'A चे B शी नाते काय?' — नेहमी A चे उत्तर द्या!",
      semi: "Method 2: 'A चे B शी नाते काय?' = Who is A to B? (Answer for A!)",
      en: "Method 2: Subject-First Rule ('A's relation to B' = Label A)",
    },
    shortcutBody: {
      mr: "मराठीत 'A चे B शी नाते काय?' किंवा इंग्रजीत 'How is A related to B?' विचारल्यास बोट A वर ठेवा आणि B कडून A ला काय म्हणतात ते सांगा — म्हणजे काका vs पुतण्या कधीही उलट होणार नाही!",
      semi: "Put your finger on A ('How is A related to B' / 'A चे B शी'): answer what B calls A!",
      en: "Always output the role that A holds with respect to B.",
    },
    shortcutFormulaLatex:
      "\\text{A चे B शी नाते?} \\implies \\text{B हा A ला काय म्हणतो? (उत्तर = A)}",
    examplePrompt: {
      mr: "उदा. (MPSC): एका कुटुंबात ६ सदस्य A, B, C, D, E, F आहेत. C ही F ची बहीण आहे. B हा E च्या पतीचा भाऊ आहे. D हा A चा वडील व F चा आजोबा आहे. कुटुंबात २ वडील, ३ भाऊ व १ आई असल्यास, E चे F शी नाते काय?",
      semi: "Ex (MPSC Classic): C is sister of F. B is brother of E's husband. D is father of A and grandfather of F. With 2 fathers, 3 brothers & 1 mother, how is E related to F?",
      en: "Ex: C is F's sister; B is brother of E's husband; D is A's father & F's grandfather (2 fathers, 3 brothers, 1 mother). Relation of E to F?",
    },
    exampleAnswer: {
      mr: "D(+) हे A(+) चे वडील व F चे आजोबा ⇒ A(+) हा F चा वडील, B(+) हा A चा भाऊ (काका). B हा E च्या पतीचा म्हणजे A चा भाऊ आहे ⇒ E(−) ही A ची पत्नी म्हणजेच F ची 'आई' आहे!",
      semi: "D(+) → A(+) (Father) → F & C(−); B(+) is A's brother and E's husband's brother ⇒ E(−) is A's wife = Mother (आई) of F!",
      en: "A is E's husband and F's father, so E is F's mother.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: या प्रश्नात एकूण ३ भाऊ आहेत (A, B हे भाऊ व F हा C चा भाऊ!). तसेच E चे F शी नाते 'आई' आहे — चुकून 'मुलगा/मुलगी' निवडू नका!",
      semi: "Trap: 'How is E related to F?' asks for E (= Mother), NEVER F's relation to E!",
      en: "Trap: Do not reverse E (Mother) with F (Child) at the final step.",
    },
  },
];

export const BLOOD_RELATIONS_GAME_DECK: ChapterGameDeck = {
  chapterId: "blood-relations",
  chapterTitle: {
    mr: "नातेसंबंध सराव (Blood Relations Mastery)",
    semi: "Generation Tree & Coded Relations Arena",
    en: "Blood Relations Practice Arena",
  },
  sprintSubtitle: {
    mr: "पिढी चार्ट, फोटो-व्यक्ती, सांकेतिक ΔG व मराठी नाते ट्रॅप्सचे १० अचूक प्रश्न",
    semi: "10 timed questions on generation trees, pointing puzzles, coded ΔG & Marathi traps",
    en: "10 rapid drills across pointing, tree, and coded blood relations",
  },
  matchSubtitle: {
    mr: "अचूक मराठी नाते व सांकेतिक पिढी नियम एका क्लिकमध्ये जुळवा",
    semi: "Pair each Marathi kinship description and symbol rule accurately",
    en: "Match kinship phrases and coded generation rules",
  },
  sprintCards: [
    {
      id: "br-s1",
      prompt: {
        mr: "एका मुलीकडे बोट दाखवत राम म्हणाला, 'ती माझ्या आजोबांच्या एकुलत्या एक मुलाची मुलगी आहे.' ती मुलगी रामची कोण?",
        semi: "Pointing to a girl, Ram says: 'She is the daughter of my grandfather's only son.' Who is she to Ram?",
        en: "Ram says of a girl: 'She is the daughter of my grandfather's only son.' Relation to Ram?",
      },
      options: [
        { label: "चुलत बहीण", correct: false },
        { label: "बहीण (सख्खी)", correct: true },
        { label: "मुलगी", correct: false },
        { label: "आई", correct: false },
      ],
      hint: {
        mr: "आजोबांचा एकुलता एक मुलगा = रामचे वडील ⇒ वडिलांची मुलगी = रामची सख्खी बहीण!",
        semi: "Grandfather's only son = Ram's Father → Father's daughter = Ram's Sister!",
        en: "Ram's father's daughter is Ram's sister.",
      },
    },
    {
      id: "br-s2",
      prompt: {
        mr: "अ हा ब चा भाऊ आहे. क ही अ ची आई आहे. ड हा क चा पती आहे, तर ड चे ब शी नाते काय?",
        semi: "A is brother of B. C is mother of A. D is husband of C. How is D related to B?",
        en: "A is B's brother; C is A's mother; D is C's husband. How is D related to B?",
      },
      options: [
        { label: "वडील", correct: true },
        { label: "काका", correct: false },
        { label: "भाऊ", correct: false },
        { label: "आजोबा", correct: false },
      ],
      hint: {
        mr: "अ व ब भावंडे आहेत; त्यांची आई क व क चा पती ड म्हणजे अ आणि ब दोघांचे वडील!",
        semi: "C is mother of both A & B, and D is C's husband ⇒ D is B's Father!",
        en: "D is husband of B's mother C, so D is B's father.",
      },
    },
    {
      id: "br-s3",
      prompt: {
        mr: "सोनालीच्या भावाचा मुलगा 'अर्णव' आहे, तर अर्णव हा सोनालीचा कोण लागतो?",
        semi: "Arnav is the son of Sonali's brother. What is Arnav to Sonali (in Marathi)?",
        en: "Sonali's brother's son Arnav is Sonali's:",
      },
      options: [
        { label: "पुतण्या", correct: true },
        { label: "भाचा", correct: false },
        { label: "मुलगा", correct: false },
        { label: "मेव्हणा", correct: false },
      ],
      hint: {
        mr: "लक्षात ठेवा: भावाचा मुलगा = पुतण्या; तर बहिणीचा मुलगा = भाचा!",
        semi: "Brother's son = पुतण्या (while Sister's son = भाचा)!",
        en: "Brother's son is called पुतण्या in Marathi.",
      },
    },
    {
      id: "br-s4",
      prompt: {
        mr: "एकुलता एक मुलगा असलेला अजय एका मुलाकडे बोट दाखवून म्हणाला, 'याची आई माझ्या वडिलांची एकुलती एक सून आहे.' तो मुलगा अजयचा कोण?",
        semi: "Ajay (only son) points to a boy: 'His mother is my father's only daughter-in-law.' Relation to Ajay?",
        en: "Ajay (only son) says of a boy: 'His mother is my father's only daughter-in-law.' Relation?",
      },
      options: [
        { label: "पुतण्या", correct: false },
        { label: "भाचा", correct: false },
        { label: "मुलगा", correct: true },
        { label: "भाऊ", correct: false },
      ],
      hint: {
        mr: "अजय एकुलता एक मुलगा असल्याने वडिलांची एकुलती एक सून = अजयची पत्नी ⇒ तिचा मुलगा = अजयचा मुलगा!",
        semi: "Ajay's father's only daughter-in-law = Ajay's wife → Boy is Ajay's Son!",
        en: "The boy's mother is Ajay's wife, so the boy is Ajay's son.",
      },
    },
    {
      id: "br-s5",
      prompt: {
        mr: "P × Q = P ही Q ची आई; P + Q = P हा Q चा भाऊ. तर 'M × N + K' मध्ये M चे K शी नाते काय?",
        semi: "If P × Q = P is mother of Q, and P + Q = P is brother of Q, in 'M × N + K' how is M related to K?",
        en: "× means mother, + means brother. In 'M × N + K', M is K's:",
      },
      options: [
        { label: "मावशी", correct: false },
        { label: "आई", correct: true },
        { label: "आजी", correct: false },
        { label: "बहीण", correct: false },
      ],
      hint: {
        mr: "N हा K चा भाऊ आहे आणि M ही N ची आई आहे ⇒ M ही K ची सुद्धा आई (ΔG = +1 + 0 = +1)!",
        semi: "N is K's brother and M is N's mother ⇒ M is Mother of K!",
        en: "M is mother of N who is K's brother, so M is K's mother.",
      },
    },
    {
      id: "br-s6",
      prompt: {
        mr: "सांकेतिक प्रश्नात 'X हे Y चे आजोबा आहेत' हे बरोबर ठरण्यासाठी X पासून Y पर्यंत एकूण पिढी फरक (ΔG) व X चे लिंग काय हवे?",
        semi: "In coded questions, for 'X is Grandfather of Y' to be true, what must be ΔG(X→Y) and X's gender?",
        en: "To verify 'X is Grandfather of Y', ΔG and X's gender must be:",
      },
      options: [
        { label: "ΔG = +1 व स्त्री (−)", correct: false },
        { label: "ΔG = +2 व पुरुष (+)", correct: true },
        { label: "ΔG = 0 व पुरुष (+)", correct: false },
        { label: "ΔG = −2 व पुरुष (+)", correct: false },
      ],
      hint: {
        mr: "आजोबा दोन पिढ्या वर असतात म्हणून ΔG = +2 आणि पुरुष (+) असणे अनिवार्य आहे!",
        semi: "Grandfather sits 2 generations above (+2) and must be Male (+)!",
        en: "Two generations up (+2) and Male (+).",
      },
    },
    {
      id: "br-s7",
      prompt: {
        mr: "रवी आणि गीता हे सख्खे भाऊ-बहीण आहेत. गीताचे लग्न संजयशी झाले, तर संजय हा रवीचा कोण?",
        semi: "Ravi and Geeta are brother and sister. Geeta is married to Sanjay. How is Sanjay related to Ravi?",
        en: "Ravi's sister Geeta married Sanjay. Sanjay is Ravi's:",
      },
      options: [
        { label: "सासरा", correct: false },
        { label: "दीर", correct: false },
        { label: "मेव्हणा", correct: true },
        { label: "भाचा", correct: false },
      ],
      hint: {
        mr: "बहिणीचा पती = मेव्हणा (किंवा भावोजी / Brother-in-law)!",
        semi: "Sister's husband = मेव्हणा (Brother-in-law)!",
        en: "Sister's husband is मेव्हणा.",
      },
    },
    {
      id: "br-s8",
      prompt: {
        mr: "सावधान ट्रॅप! 'A हा B चा भाऊ आहे आणि C ही B ची आई आहे' — या माहितीवरून B चे A शी नाते काय?",
        semi: "Watch the trap! 'A is brother of B and C is mother of B' — how is B related to A?",
        en: "A is B's brother and C is B's mother. How is B related to A?",
      },
      options: [
        { label: "भाऊ", correct: false },
        { label: "बहीण", correct: false },
        { label: "भाऊ किंवा बहीण (लिंग अपूर्ण)", correct: true },
        { label: "चुलत भाऊ", correct: false },
      ],
      hint: {
        mr: "A हा पुरुष (+) हे नक्की आहे, पण B चे लिंग दिलेले नाही — म्हणून B भाऊ किंवा बहीण असू शकतो!",
        semi: "A's gender is Male (+), but B's gender is never stated → Brother or Sister!",
        en: "B's gender is unknown, so B can be either brother or sister.",
      },
    },
    {
      id: "br-s9",
      prompt: {
        mr: "सीमा ही अनिलची पत्नी आहे आणि रमा ही अनिलची आई आहे, तर सीमा ही रमाची कोण?",
        semi: "Seema is Anil's wife and Rama is Anil's mother. How is Seema related to Rama?",
        en: "Seema is Anil's wife; Rama is Anil's mother. Seema is Rama's:",
      },
      options: [
        { label: "सून", correct: true },
        { label: "जावई", correct: false },
        { label: "नणंद", correct: false },
        { label: "वहिनी", correct: false },
      ],
      hint: {
        mr: "मुलाची (अनिलची) पत्नी सीमा ही आई रमाची 'सून' (Daughter-in-law) लागते!",
        semi: "Son's wife = सून (Daughter-in-law)!",
        en: "Son's wife is सून.",
      },
    },
    {
      id: "br-s10",
      prompt: {
        mr: "एक व्यक्ती म्हणते, 'या मुलाची आई माझ्या मित्राच्या पत्नीच्या वडिलांची एकुलती एक मुलगी आहे.' तो मुलगा त्या मित्राचा कोण?",
        semi: "A boy's mother is 'my friend's wife's father's only daughter'. How is that boy related to the friend?",
        en: "A boy's mother is the friend's wife's father's only daughter. Boy to friend:",
      },
      options: [
        { label: "भाचा", correct: false },
        { label: "पुतण्या", correct: false },
        { label: "मुलगा", correct: true },
        { label: "भाऊ", correct: false },
      ],
      hint: {
        mr: "मित्राच्या पत्नीच्या वडिलांची एकुलती एक मुलगी = मित्राची पत्नी स्वतः! तिचा मुलगा = मित्राचा मुलगा!",
        semi: "Wife's father's only daughter = Friend's Wife herself ⇒ Boy is the Friend's Son!",
        en: "The only daughter is the friend's wife, making the boy the friend's son.",
      },
    },
  ],
  matchRounds: [
    {
      id: "br-match-1",
      title: {
        mr: "फेरी १: अचूक मराठी नातेसंबंध जोडा",
        semi: "Round 1: Exact Marathi Kinship Terms",
        en: "Round 1: Match Marathi Relations",
      },
      pairs: [
        { id: "brp1", left: "भावाचा मुलगा", rightLatex: "\\text{पुतण्या}" },
        { id: "brp2", left: "बहिणीचा मुलगा", rightLatex: "\\text{भाचा}" },
        { id: "brp3", left: "मुलाची पत्नी", rightLatex: "\\text{सून}" },
        { id: "brp4", left: "मुलीचा पती", rightLatex: "\\text{जावई}" },
      ],
    },
    {
      id: "br-match-2",
      title: {
        mr: "फेरी २: पिढी व चिन्ह शॉर्टकट नियम",
        semi: "Round 2: Tree Symbols & ΔG Shortcuts",
        en: "Round 2: Tree & ΔG Rules",
      },
      pairs: [
        { id: "brp5", left: "पुरुष / स्त्री चिन्ह नियम", rightLatex: "(+) \\;/\\; (-)" },
        { id: "brp6", left: "पती-पत्नी (विवाहित जोडी)", rightLatex: "A \\Leftrightarrow B" },
        { id: "brp7", left: "आजोबा ते नातू पिढी अंतर", rightLatex: "\\Delta G = +2" },
        { id: "brp8", left: "A हा B चा भाऊ ⇒ B चे लिंग?", rightLatex: "\\text{ठरवता येत नाही}" },
      ],
    },
  ],
};
