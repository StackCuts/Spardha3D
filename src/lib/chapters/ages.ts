import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const AGES_MODULES: ChapterTopicModule[] = [
  {
    id: "ages-m1",
    shortCode: "M1",
    badge: "फरक स्थिर",
    title: {
      mr: "सुवर्ण नियम: दोन लोकांच्या वयातील फरक कधीच बदलत नाही! (Gap-Lock)",
      semi: "Golden Rule: Age Difference NEVER Changes Across Time",
      en: "Age Difference Invariant & Ratio Gap Equalizer",
    },
    summary: {
      mr: "जर वडील आज मुलापेक्षा २४ वर्षांनी मोठे असतील, तर १० वर्षांपूर्वीही ते २४ वर्षांनीच मोठे होते आणि २० वर्षांनंतरही २४ वर्षांनीच मोठे राहतील! हा फरक समान केल्यास कोणतेही वयवारीचे गणित x न मानता १० सेकंदांत सुटते.",
      semi: "Age gap stays locked forever! Make the vertical difference between ratios equal, then read 1 part directly in years.",
      en: "Since both ages shift equally with time, match ratio gaps to solve without algebraic equations.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (x मानून तिरका गुणाकार)",
      semi: "Method 1: Traditional x Cross-Multiplication",
      en: "Method 1: Setting Present Ages as Ratio × x",
    },
    basicBody: {
      mr: "आज A व B 4:5 (4x, 5x). 6 वर्षांनंतर (4x+6)/(5x+6) = 5/6 ⇒ 24x + 36 = 25x + 30 ⇒ x = 6 ⇒ आज A = 4×6 = 24 वर्षे.",
      semi: "(4x+6)/(5x+6) = 5/6 ⇒ 24x+36 = 25x+30 ⇒ x = 6 ⇒ A = 24 years.",
      en: "Add 6 to both terms and cross-multiply fractions.",
    },
    shortcutTitle: {
      mr: "पद्धत २: फरक समान (Gap-Lock) ट्रिक",
      semi: "Method 2: Equalize Ratio Gap & Read Jump Directly",
      en: "Method 2: Gap-Equalizer Instant Jump",
    },
    shortcutBody: {
      mr: "१) दोन्ही गुणोत्तरातील आडवा फरक पहा! आज 4:5 (फरक 1) आणि 6 वर्षांनंतर 5:6 (फरक 1). फरक आधीच समान आहे! उभी उडी पहा: 4 → 5 (किंवा 5 → 6) = +1 भाग = 6 वर्षे ⇒ थेट A = 4 × 6 = 24 वर्षे! २) फरक असमान असल्यास (उदा. आज 3:1 फरक 2, पूर्वी 5:1 फरक 4), वरच्याला 2 ने गुणा ⇒ 6:2 (फरक 4)! आता 5 → 6 = +1 भाग = वर्षे!",
      semi: "Check horizontal gaps! If 4:5 (gap 1) → 5:6 (gap 1), jump 4→5 (+1 part) = 6 yrs! If unequal gaps, cross-multiply gaps first.",
      en: "Equalize internal differences across ratios, then equate vertical part increase to elapsed years.",
    },
    shortcutFormulaLatex:
      "\\text{फरक } (A-B) = \\text{स्थिर} \\quad|\\quad 1\\text{ भाग} = \\frac{\\Delta\\text{वर्षे}}{\\Delta\\text{भाग}}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): आज वडील मुलाच्या तिप्पट (3:1) आहेत. 10 वर्षांपूर्वी वडील मुलाच्या 5 पट (5:1) होते, तर वडिलांचे आजचे वय किती?",
      semi: "Ex (MPSC): Father is 3× son today (3:1). 10 years ago he was 5× (5:1). Father's present age?",
      en: "Ex: Today 3:1, 10 years ago 5:1. Father's present age?",
    },
    exampleAnswer: {
      mr: "10 पूर्वी = 5:1 (फरक 4); आज = 3:1 (फरक 2). आजला ×2 करा ⇒ 6:2 (फरक 4 समान!). उडी 5→6 = 1 भाग = 10 वर्षे ⇒ आज वडील = 6 × 10 = 60 वर्षे!",
      semi: "5:1 (gap 4) & 3:1×2 = 6:2 (gap 4). Jump 5→6 = 1 part = 10 yrs ⇒ Father = 6×10 = 60!",
      en: "Scale 3:1 → 6:2 (gap 4). Jump = 1 part = 10 yrs ⇒ Father = 60 yrs!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: शेवटी प्रश्न 'आजचे वय' विचारतोय की '5 वर्षांपूर्वीचे / 5 वर्षांनंतरचे' ते नक्की तपासा! आधी नेहमी एका टप्प्याचे वय काढा आणि मग आजवर या.",
      semi: "Trap: Do NOT stop after multiplying an old/future ratio — shift back to PRESENT age if asked!",
      en: "Trap: Always check the target year (Past / Present / Future) before marking the answer.",
    },
  },
  {
    id: "ages-m2",
    shortCode: "M2",
    badge: "पूर्वी→नंतर",
    title: {
      mr: "पूर्वी ते नंतर प्रवास (t₁ + t₂ नियम) व क्रॉस-मल्टिप्लिकेशन",
      semi: "Past-to-Future Jump (t₁ + t₂) & Cross Ratio Trick",
      en: "Bridging Past & Future Intervals cleanly",
    },
    summary: {
      mr: "जर एक गुणोत्तर '6 वर्षांपूर्वी' आणि दुसरे '4 वर्षांनंतर' दिले असेल, तर एकूण काळातील फरक 6 − 4 = 2 नव्हे, तर 6 + 4 = 10 वर्षे असतो! कारण आधी 6 वर्षे पुढे येऊन आजवर यायचे आणि मग 4 वर्षे भविष्यात जायचे.",
      semi: "From '6 yrs ago' to '4 yrs later', total elapsed time is 6 + 4 = 10 years! Never subtract opposite time directions.",
      en: "Add elapsed years across Past↔Future boundaries; subtract only when both timestamps are on the same side of Today.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (पूर्वी + t₁ + t₂ समीकरण)",
      semi: "Method 1: Anchor Ages at Past Point",
      en: "Method 1: Equation Anchored at Past Ratio",
    },
    basicBody: {
      mr: "6 वर्षांपूर्वी A व B = 6x, 5x माना. 4 वर्षांनंतर म्हणजे त्यापासून 10 वर्षांनी: (6x+10)/(5x+10) = 11/10 ⇒ 60x+100 = 55x+110 ⇒ x = 2 ⇒ आज B = 5(2) + 6 = 16 वर्षे.",
      semi: "(6x+10)/(5x+10) = 11/10 ⇒ x = 2 ⇒ Today B = 5(2) + 6 = 16 years.",
      en: "Anchor variables at the past mark, add t₁+t₂, and solve.",
    },
    shortcutTitle: {
      mr: "पद्धत २: टायमिंग जोडणी (t₁ + t₂) व भूत-भविष्य तक्ता",
      semi: "Method 2: Time-Bridge Rule & Same-Side Subtract",
      en: "Method 2: Opposite Sides Add / Same Side Subtract",
    },
    shortcutBody: {
      mr: "१) वेगवेगळ्या बाजू (पूर्वी + नंतर) ⇒ बेरीज (t₁ + t₂). २) एकाच बाजू (पूर्वी-पूर्वी किंवा नंतर-नंतर) ⇒ वजाबाकी |t₁ − t₂|! उदा. 6 पूर्वी = 6:5 (फरक 1), 4 नंतर = 11:10 (फरक 1). प्रवास = 6 + 4 = 10 वर्षे = 5 भाग (6→11) ⇒ 1 भाग = 2 वर्षे ⇒ 6 पूर्वी B = 10 ⇒ आज B = 10 + 6 = 16 वर्षे!",
      semi: "Opposite sides (Ago+Later) = ADD (t₁+t₂). Same side = SUBTRACT |t₁−t₂|! Here 5 parts = 10 yrs ⇒ 1 part = 2.",
      en: "Opposite temporal markers sum; same-side markers subtract before equating part jumps.",
    },
    shortcutFormulaLatex:
      "\\text{पूर्वी} \\leftrightarrow \\text{नंतर} \\Rightarrow \\Delta T = t_1 + t_2",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): 6 वर्षांपूर्वी A व B च्या वयाचे गुणोत्तर 6:5 होते. 4 वर्षांनंतर ते 11:10 होईल, तर B चे आजचे वय किती?",
      semi: "Ex (Talathi TCS): 6 yrs ago A:B = 6:5; 4 yrs hence A:B = 11:10. Present age of B?",
      en: "Ex: 6 yrs ago A:B = 6:5; 4 yrs later 11:10. Present age of B?",
    },
    exampleAnswer: {
      mr: "वेळ अंतर = 6 + 4 = 10 वर्षे. 6:5 → 11:10 मध्ये +5 भाग = 10 वर्षे ⇒ 1 भाग = 2 वर्षे. 6 पूर्वी B = 5×2 = 10 ⇒ आज B = 10 + 6 = 16 वर्षे!",
      semi: "ΔT = 6+4 = 10 yrs = 5 parts ⇒ 1 part = 2 yrs. B(6 ago)=10 ⇒ Today B = 16 years!",
      en: "10 yrs = 5 parts ⇒ 1 part = 2 ⇒ B = 5(2) + 6 = 16 years!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: विद्यार्थी 6:5 (6 पूर्वी) मधून B = 10 काढून ऑप्शन '10' ला क्लिक करतात! पण ते 6 वर्षांपूर्वीचे वय होते — आजचे वय काढण्यासाठी +6 मिळवून 16 करा!",
      semi: "Trap: Do NOT click 10! That is B's age 6 years AGO; add +6 to get today's age = 16!",
      en: "Trap: Never pick the past-ratio age without shifting back +t₁ to the present.",
    },
  },
  {
    id: "ages-m3",
    shortCode: "M3",
    badge: "लग्न व बाळ",
    title: {
      mr: "सरासरी वय, कुटुंब विस्तार व पती-पत्नी-बाळ प्रश्न",
      semi: "Family Average Ages, Marriage & Newborn Questions",
      en: "Average Ages Across Time & Family Additions",
    },
    summary: {
      mr: "वेळ जसा पुढे जातो तसा प्रत्येक जिवंत व्यक्तीच्या वयात तितकीच वर्षे आपोआप वाढतात — म्हणून सरासरीसुद्धा तितक्याच वर्षांनी वाढते! लग्नावेळची सरासरी ५ वर्षांनंतर आज ५ ने वाढलेली असते.",
      semi: "If k years pass with NO new member, the group's average ALSO rises by exact +k years! Shift past averages to today first.",
      en: "Every surviving member's age advances equally, so translate group averages to Present before subtracting.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (भूतकाळातील बेरीज आजवर आणणे)",
      semi: "Method 1: Update Past Sum to Present Sum",
      en: "Method 1: Translate Each Member's Past Total to Now",
    },
    basicBody: {
      mr: "5 वर्षांपूर्वी पती व पत्नी सरासरी 23 ⇒ त्यावेळी दोघांची बेरीज = 2×23 = 46. आज 5 वर्षांनंतर दोघेही 5-5 वर्षांनी वाढले ⇒ आजची बेरीज = 46 + 10 = 56 वर्षे. बाळासह आज तिघांची बेरीज = 3×20 = 60 ⇒ बाळ = 60 − 56 = 4 वर्षे.",
      semi: "Past sum = 46; +5 yrs for 2 people = +10 ⇒ Present H+W = 56. Today H+W+C = 60 ⇒ Child = 4!",
      en: "Add N×t years to bring historical sum to present, then subtract from new total.",
    },
    shortcutTitle: {
      mr: "पद्धत २: थेट आजची सरासरी शिफ्ट (Avg_now = Avg_past + t)",
      semi: "Method 2: Shift Past Average Directly by +t",
      en: "Method 2: Present Avg = Past Avg + t",
    },
    shortcutBody: {
      mr: "५ वर्षांपूर्वी पती-पत्नीची सरासरी 23 होती, तर आज त्यांची सरासरी = 23 + 5 = 28 आहे! म्हणून आज दोघांची बेरीज = 2 × 28 = 56. बाळासह आज तिघांची बेरीज = 3 × 20 = 60 ⇒ बाळाचे आजचे वय = 60 − 56 = 4 वर्षे! (तोंडी 5 सेकंद!)",
      semi: "Present H&W avg = 23 + 5 = 28 ⇒ Sum = 56. Today 3-member sum = 60 ⇒ Baby = 60 − 56 = 4 yrs!",
      en: "Shift average directly (+t), double it, and subtract from current 3-person total.",
    },
    shortcutFormulaLatex:
      "\\text{आज सरासरी} = \\text{पूर्वीची सरासरी} + t \\quad|\\quad \\text{बाळ} = \\text{तिघांची बेरीज} - \\text{दोघांची बेरीज}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): 5 वर्षांपूर्वी पती-पत्नीचे सरासरी वय 23 वर्षे होते. आज पती, पत्नी व त्यांचे बाळ यांचे सरासरी वय 20 वर्षे आहे, तर बाळाचे वय किती?",
      semi: "Ex (Police Bharti): 5 yrs ago H&W avg was 23. Today H, W & Child avg is 20. Child's age?",
      en: "Ex: 5 yrs ago H&W avg was 23; today H, W & baby avg is 20. Baby's age?",
    },
    exampleAnswer: {
      mr: "आज पती-पत्नीची सरासरी = 23 + 5 = 28 ⇒ बेरीज = 56. बाळासह तिघांची बेरीज = 3×20 = 60 ⇒ बाळ = 60 − 56 = 4 वर्षे!",
      semi: "Today H&W = 2×28 = 56; H+W+C = 60 ⇒ Child = 4 years!",
      en: "60 − 56 = 4 years!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: लग्नावेळच्या 46 बेरजेत फक्त +5 मिळवण्याची चूक करू नका — दोघांचेही वय 5-5 वर्षे वाढल्याने एकूण +10 वर्षे वाढतात!",
      semi: "Trap: Adding +5 instead of +10 (5 per spouse) is the classic trap! Always scale by member count.",
      en: "Trap: Two spouses age by 5 years EACH (+10 total, never +5).",
    },
  },
  {
    id: "ages-m4",
    shortCode: "M4",
    badge: "बेरीज-फरक",
    title: {
      mr: "बेरीज (S), फरक (D) व गुणाकार वयवारी — (S±D)/2 ट्रिक",
      semi: "Sum, Difference & Product Age Problems — (S±D)/2 Rule",
      en: "Sum-Difference Shortcut & Factor-Pair Product Rule",
    },
    summary: {
      mr: "दोन व्यक्तींच्या वयाची बेरीज S आणि फरक D दिल्यास समीकरण मांडू नका — (S+D)÷2 म्हणजे मोठे वय आणि (S−D)÷2 म्हणजे लहान वय! गुणाकार दिल्यास अवयव जोडी शोधा.",
      semi: "Given Sum S & Diff D: Older = (S+D)/2, Younger = (S−D)/2! For product problems, split into exact factor pairs.",
      en: "Solve Sum/Difference ages in 3 seconds with (S±D)/2 and factorize products directly.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (a+b व a−b दोन समीकरणे)",
      semi: "Method 1: Solving Simultaneous Equations a+b=S, a−b=D",
      en: "Method 1: Standard Simultaneous Linear Equations",
    },
    basicBody: {
      mr: "दोन भावांच्या वयाची बेरीज a+b = 36 आणि फरक a−b = 8. दोन्ही बेरीज करून 2a = 44 ⇒ मोठा a = 22 आणि लहान b = 22 − 8 = 14 वर्षे.",
      semi: "a+b=36, a−b=8 ⇒ 2a=44 ⇒ a=22, b=14.",
      en: "Add equations to eliminate b and solve a and b.",
    },
    shortcutTitle: {
      mr: "पद्धत २: (S+D)/2 व (S−D)/2 तोंडी सूत्र",
      semi: "Method 2: Instant (S+D)/2 & (S−D)/2 + Option Factor Split",
      en: "Method 2: Instant (S±D)/2 & Factor Pairs",
    },
    shortcutBody: {
      mr: "१) मोठे वय = (S + D) ÷ 2; लहान वय = (S − D) ÷ 2! उदा. बेरीज 36 व फरक 8 ⇒ लहान भाऊ = (36 − 8) ÷ 2 = 28 ÷ 2 = 14 वर्षे! २) गुणाकार 120 व फरक 2 असेल तर 120 चे शेजारी अवयव पाडा: 12 × 10 = 120 (फरक 2) ⇒ मोठा = 12 वर्षे!",
      semi: "Younger = (S−D)/2 = (36−8)/2 = 14! For product 120 & diff 2: factor 120 = 12 × 10 ⇒ Older = 12!",
      en: "Apply (S±D)/2 directly; split product into two numbers matching the given condition.",
    },
    shortcutFormulaLatex:
      "\\text{मोठा} = \\frac{S+D}{2},\\quad \\text{लहान} = \\frac{S-D}{2}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): दोन भावांच्या वयाची बेरीज 36 वर्षे व फरक 8 वर्षे आहे, तर लहान भावाचे वय किती?",
      semi: "Ex (Police Bharti): Sum of two brothers' ages is 36 and difference is 8. Younger brother's age?",
      en: "Ex: Two brothers' ages sum to 36 with difference 8. Younger age?",
    },
    exampleAnswer: {
      mr: "लहान वय = (बेरीज − फरक) ÷ 2 = (36 − 8) ÷ 2 = 28 ÷ 2 = 14 वर्षे!",
      semi: "Younger = (36 − 8) / 2 = 14 years!",
      en: "(36 − 8) / 2 = 14 years!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: शेवटी लहान भावाचे वय विचारले आहे की मोठ्या भावाचे, ते नक्की पहा — (36+8)÷2 = 22 मोठा आहे आणि 14 लहान आहे!",
      semi: "Trap: Double-check if YOUNGER ((S−D)/2 = 14) or OLDER ((S+D)/2 = 22) is requested.",
      en: "Trap: Verify whether smaller or larger age is required before clicking.",
    },
  },
];

export const AGES_GAME_DECK: ChapterGameDeck = {
  chapterId: "ages",
  chapterTitle: {
    mr: "वयवारी (Problems on Ages)",
    semi: "Problems on Ages (वयवारी)",
    en: "Problems on Ages",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत फरक-स्थिर, पूर्वी-नंतर, बाळाचे वय व बेरीज-फरक प्रश्न सोडवा!",
    semi: "60-second Gap-Lock, Past-Future, Family & Sum-Diff Age Sprint!",
    en: "Master Age Ratios, Gap-Lock, Marriage Averages & Sum-Diff in 60s!",
  },
  matchSubtitle: {
    mr: "वयवारीचे सुवर्ण नियम आणि शॉर्टकट सूत्रांच्या जोड्या जुळवा.",
    semi: "Match Age Rules & Formulas Accurately.",
    en: "Pair age shortcuts cleanly.",
  },
  sprintCards: [
    {
      id: "ag-s1",
      prompt: {
        mr: "A आणि B च्या आजच्या वयाचे गुणोत्तर 4:5 आहे. 6 वर्षांनंतर ते 5:6 होईल, तर A चे आजचे वय किती?",
        semi: "Present age ratio of A:B is 4:5. After 6 years it becomes 5:6. Present age of A?",
        en: "Present A:B = 4:5; after 6 yrs 5:6. Present age of A:",
      },
      options: [
        { label: "20 वर्षे", correct: false },
        { label: "24 वर्षे", correct: true },
        { label: "30 वर्षे", correct: false },
        { label: "18 वर्षे", correct: false },
      ],
      hint: {
        mr: "फरक 1 समान आहे ⇒ 4→5 (+1 भाग) = 6 वर्षे ⇒ आज A = 4 × 6 = 24 वर्षे!",
        semi: "Same gap 1 ⇒ 1 part = 6 yrs ⇒ A = 4×6 = 24 years.",
        en: "1 part = 6 ⇒ A = 24 years.",
      },
    },
    {
      id: "ag-s2",
      prompt: {
        mr: "6 वर्षांपूर्वी A व B चे गुणोत्तर 6:5 होते. 4 वर्षांनंतर ते 11:10 होईल, तर B चे आजचे वय किती?",
        semi: "6 yrs ago A:B = 6:5; 4 yrs later 11:10. Present age of B?",
        en: "6 yrs ago A:B = 6:5; 4 yrs hence 11:10. Present age of B:",
      },
      promptLatex: "\\Delta T = 6 + 4 = 10",
      options: [
        { label: "10 वर्षे", correct: false },
        { label: "14 वर्षे", correct: false },
        { label: "16 वर्षे", correct: true },
        { label: "18 वर्षे", correct: false },
      ],
      hint: {
        mr: "प्रवास = 6+4 = 10 वर्षे = 5 भाग (6→11) ⇒ 1 भाग = 2. 6 पूर्वी B = 10 ⇒ आज = 10+6 = 16!",
        semi: "5 parts = 10 yrs ⇒ 1 part = 2. B(6 ago)=10 ⇒ Today = 16.",
        en: "5×2 + 6 = 16 years.",
      },
    },
    {
      id: "ag-s3",
      prompt: {
        mr: "आज वडील मुलाच्या तिप्पट (3:1) आहेत. 10 वर्षांपूर्वी वडील मुलाच्या 5 पट (5:1) होते, तर वडिलांचे आजचे वय किती?",
        semi: "Father is 3× son today; 10 yrs ago he was 5× son. Father's present age?",
        en: "Today 3:1; 10 yrs ago 5:1. Father's present age:",
      },
      options: [
        { label: "45 वर्षे", correct: false },
        { label: "50 वर्षे", correct: false },
        { label: "60 वर्षे", correct: true },
        { label: "70 वर्षे", correct: false },
      ],
      hint: {
        mr: "5:1 (फरक 4) व आज 3:1×2 = 6:2 (फरक 4) ⇒ 5→6 (1 भाग) = 10 वर्षे ⇒ वडील = 6×10 = 60!",
        semi: "Scale 3:1 → 6:2 (gap 4). 1 part = 10 ⇒ 60 years.",
        en: "6 × 10 = 60 years.",
      },
    },
    {
      id: "ag-s4",
      prompt: {
        mr: "वडील व मुलाच्या वयाचे गुणोत्तर 7:3 असून त्यांच्या वयाची बेरीज 60 वर्षे आहे, तर त्यांच्या वयातील फरक किती?",
        semi: "Father:Son ratio is 7:3 and sum of their ages is 60. Find age difference:",
        en: "Ratio 7:3, sum 60. Age difference:",
      },
      options: [
        { label: "18 वर्षे", correct: false },
        { label: "24 वर्षे", correct: true },
        { label: "30 वर्षे", correct: false },
        { label: "12 वर्षे", correct: false },
      ],
      hint: {
        mr: "7 + 3 = 10 भाग = 60 ⇒ 1 भाग = 6. फरक (7 − 3) = 4 भाग = 4 × 6 = 24 वर्षे!",
        semi: "10 parts = 60 ⇒ 1 part = 6 ⇒ 4 parts = 24 years.",
        en: "4 × 6 = 24 years.",
      },
    },
    {
      id: "ag-s5",
      prompt: {
        mr: "दोन भावांच्या वयाची बेरीज 36 वर्षे व फरक 8 वर्षे आहे, तर लहान भावाचे वय किती?",
        semi: "Sum of two brothers' ages is 36 and difference is 8. Younger brother's age?",
        en: "Sum 36, difference 8. Younger age:",
      },
      promptLatex: "\\frac{S - D}{2}",
      options: [
        { label: "22 वर्षे", correct: false },
        { label: "12 वर्षे", correct: false },
        { label: "14 वर्षे", correct: true },
        { label: "16 वर्षे", correct: false },
      ],
      hint: {
        mr: "(36 − 8) ÷ 2 = 28 ÷ 2 = 14 वर्षे!",
        semi: "(36 − 8)/2 = 14 years.",
        en: "28 / 2 = 14 years.",
      },
    },
    {
      id: "ag-s6",
      prompt: {
        mr: "5 वर्षांपूर्वी पती-पत्नीचे सरासरी वय 23 वर्षे होते. आज पती, पत्नी व बाळाचे सरासरी वय 20 वर्षे आहे, तर बाळाचे वय किती?",
        semi: "5 yrs ago H&W avg was 23. Today H, W & Child avg is 20. Child's age?",
        en: "5 yrs ago H&W avg 23; today H+W+C avg 20. Child's age:",
      },
      options: [
        { label: "3 वर्षे", correct: false },
        { label: "4 वर्षे", correct: true },
        { label: "5 वर्षे", correct: false },
        { label: "2 वर्षे", correct: false },
      ],
      hint: {
        mr: "आज H+W = 2×(23+5) = 56; तिघांची बेरीज = 3×20 = 60 ⇒ बाळ = 60 − 56 = 4 वर्षे!",
        semi: "60 − 56 = 4 years.",
        en: "3×20 − 2×28 = 4 years.",
      },
    },
    {
      id: "ag-s7",
      prompt: {
        mr: "A हा B पेक्षा 2 वर्षांनी मोठा आहे आणि B हा C च्या दुप्पट वयाचा आहे. तिघांच्या वयाची बेरीज 27 वर्षे असल्यास B चे वय किती?",
        semi: "A is 2 yrs older than B, who is twice C. Total of A, B, C is 27. Find B's age:",
        en: "A = B+2, B = 2C, A+B+C = 27. B's age:",
      },
      options: [
        { label: "5 वर्षे", correct: false },
        { label: "10 वर्षे", correct: true },
        { label: "12 वर्षे", correct: false },
        { label: "8 वर्षे", correct: false },
      ],
      hint: {
        mr: "C=x, B=2x, A=2x+2 ⇒ 5x+2 = 27 ⇒ x = 5 ⇒ B = 2×5 = 10 वर्षे!",
        semi: "5x + 2 = 27 ⇒ x = 5 ⇒ B = 10 years.",
        en: "B = 2×5 = 10 years.",
      },
    },
    {
      id: "ag-s8",
      prompt: {
        mr: "दोन भावांच्या वयाचा गुणाकार 120 आणि त्यांच्या वयातील फरक 2 वर्षे आहे, तर मोठ्या भावाचे वय किती?",
        semi: "Product of two brothers' ages is 120 and difference is 2 yrs. Older brother's age?",
        en: "Product 120, difference 2. Older age:",
      },
      options: [
        { label: "10 वर्षे", correct: false },
        { label: "12 वर्षे", correct: true },
        { label: "15 वर्षे", correct: false },
        { label: "20 वर्षे", correct: false },
      ],
      hint: {
        mr: "12 × 10 = 120 आणि 12 − 10 = 2 ⇒ मोठा भाऊ = 12 वर्षे!",
        semi: "12 × 10 = 120, diff 2 ⇒ Older = 12.",
        en: "12 × 10 = 120 ⇒ 12 years.",
      },
    },
    {
      id: "ag-s9",
      prompt: {
        mr: "10 वर्षांपूर्वी आईचे वय मुलीच्या 4 पट (4:1) होते. आज आई मुलीच्या दुप्पट (2:1) आहे, तर मुलीचे आजचे वय किती?",
        semi: "10 yrs ago Mother was 4× daughter; today Mother is 2× daughter. Daughter's present age?",
        en: "10 yrs ago Mother:Daughter = 4:1; today 2:1. Daughter today:",
      },
      options: [
        { label: "12 वर्षे", correct: false },
        { label: "15 वर्षे", correct: true },
        { label: "20 वर्षे", correct: false },
        { label: "10 वर्षे", correct: false },
      ],
      hint: {
        mr: "4:1 (फरक 3) व आज 2:1×3 = 6:3 (फरक 3) ⇒ 4→6 (2 भाग) = 10 वर्षे ⇒ 1 भाग = 5 ⇒ मुलगी = 3×5 = 15 वर्षे!",
        semi: "Scale 2:1 → 6:3 (gap 3). 2 parts = 10 ⇒ 1 part = 5 ⇒ 3×5 = 15 yrs.",
        en: "3 × 5 = 15 years.",
      },
    },
    {
      id: "ag-s10",
      prompt: {
        mr: "आज P व Q चे गुणोत्तर 5:7 आहे. जर Q चे आजचे वय व P चे 6 वर्षांनंतरचे वय यांतील फरक 2 वर्षे असेल, तर P आणि Q च्या आजच्या वयाची बेरीज किती?",
        semi: "Present P:Q = 5:7. Difference between Q's present age and P's age after 6 yrs is 2. Present sum?",
        en: "P:Q = 5:7; |Q − (P+6)| = 2. Sum of present ages:",
      },
      options: [
        { label: "36 वर्षे", correct: false },
        { label: "48 वर्षे", correct: true },
        { label: "60 वर्षे", correct: false },
        { label: "24 वर्षे", correct: false },
      ],
      hint: {
        mr: "7x − (5x + 6) = 2 ⇒ 2x = 8 ⇒ x = 4 ⇒ बेरीज (5+7)×4 = 12×4 = 48 वर्षे!",
        semi: "2x − 6 = 2 ⇒ x = 4 ⇒ 12 × 4 = 48 years.",
        en: "x = 4 ⇒ 12×4 = 48 years.",
      },
    },
  ],
  matchRounds: [
    {
      id: "ag-mr-1",
      title: {
        mr: "राउंड १: वयवारी सुवर्ण नियम व वेळ अंतर",
        semi: "Round 1: Golden Rules & Time Shift",
        en: "Round 1: Core Age Rules",
      },
      pairs: [
        { id: "agp1", left: "दोघांच्या वयातील फरक", rightLatex: "\\text{कायम स्थिर}" },
        { id: "agp2", left: "t₁ पूर्वी ↔ t₂ नंतर प्रवास", rightLatex: "t_1 + t_2" },
        { id: "agp3", left: "मोठे वय (बेरीज S, फरक D)", rightLatex: "\\frac{S + D}{2}" },
        { id: "agp4", left: "लहान वय (बेरीज S, फरक D)", rightLatex: "\\frac{S - D}{2}" },
      ],
    },
    {
      id: "ag-mr-2",
      title: {
        mr: "राउंड २: कुटुंब सरासरी व रेशो रूपांतर",
        semi: "Round 2: Family Average & Ratio Jump",
        en: "Round 2: Averages & Ratio Scale",
      },
      pairs: [
        { id: "agp5", left: "t वर्षांनंतरची सरासरी", rightLatex: "\\text{जुनी} + t" },
        { id: "agp6", left: "आज 3:1 (फरक 2) → फरक 4", rightLatex: "6 : 2" },
        { id: "agp7", left: "आज 2:1 (फरक 1) → फरक 3", rightLatex: "6 : 3" },
        { id: "agp8", left: "1 भाग मूल्य सूत्र", rightLatex: "\\frac{\\Delta\\text{वर्षे}}{\\Delta\\text{भाग}}" },
      ],
    },
  ],
};
