import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const AVERAGE_MODULES: ChapterTopicModule[] = [
  {
    id: "averages-m1",
    shortCode: "M1",
    badge: "मूळ व सलग",
    title: {
      mr: "सरासरी म्हणजे 'समान वाटप' व सलग/सम/विषम संख्यांची २-सेकंद ट्रिक",
      semi: "Average as Equal Sharing & Consecutive Number Rule",
      en: "Average Meaning & Consecutive Series Shortcut",
    },
    summary: {
      mr: "सरासरी म्हणजे मोठी बेरीज नाही — सर्व ठोकळे समान उंचीचे करणे! जेव्हा संख्यांमध्ये अंतर समान असते (उदा. 1,2,3.. किंवा 11,13,15..), तेव्हा सगळ्यांची बेरीज न करता फक्त मधली संख्या किंवा (पहिली + शेवटची) ÷ 2 घ्या!",
      semi: "Average means leveling every item equally! When spacing is equal (consecutive/even/odd/multiples), Average = Middle number or (First + Last) ÷ 2.",
      en: "Understand average as equal distribution; solve equally spaced sequences via (First+Last)/2.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (बेरीज ÷ एकूण संख्या)",
      semi: "Method 1: Total Sum ÷ Count",
      en: "Method 1: Direct Sum Divided by Count",
    },
    basicBody: {
      mr: "जर 11, 13, 15, 17, 19 ची सरासरी विचारली तर आधी बेरीज = 11+13+15+17+19 = 75. आता एकूण 5 संख्या आहेत म्हणून 75 ÷ 5 = 15. पण 1 ते 50 विचारल्यास ही बेरीज खूप वेळ घेते!",
      semi: "Sum = 11+13+15+17+19 = 75; divide by 5 ⇒ 15. Safe, but slow for long lists like 1 to 100!",
      en: "Sum all numbers and divide by total count.",
    },
    shortcutTitle: {
      mr: "पद्धत २: (पहिली + शेवटची) ÷ 2 व मधली संख्या ट्रिक",
      semi: "Method 2: Middle Number & (First + Last) ÷ 2",
      en: "Method 2: Exact Middle or Endpoint Average",
    },
    shortcutBody: {
      mr: "संख्यांमधील फरक समान असल्यास: १) विषम संख्येत (उदा. 5 किंवा 7 संख्या) अगदी मधली संख्या म्हणजे सरासरी! उदा. 11, 13, [15], 17, 19 ⇒ सरासरी = 15! २) सम संख्येत किंवा मोठ्या यादीत (उदा. 1 ते 25) फक्त (पहिली + शेवटची) ÷ 2 = (1 + 25) ÷ 2 = 13!",
      semi: "For equal gaps: odd count ⇒ center term is exact average! Even/long list ⇒ (First + Last) ÷ 2!",
      en: "Take the center item for odd counts or (First + Last)/2 for any arithmetic progression.",
    },
    shortcutFormulaLatex:
      "\\text{सरासरी} = \\frac{\\text{एकूण बेरीज}}{N} \\quad|\\quad \\text{समान फरक} \\Rightarrow \\frac{\\text{पहिली} + \\text{शेवटची}}{2}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): 7 च्या पहिल्या 5 पाढ्यातील संख्यांची (7, 14, 21, 28, 35) आणि 1 ते 25 या नैसर्गिक संख्यांची सरासरी किती?",
      semi: "Ex (Police Bharti): Find average of first 5 multiples of 7 AND natural numbers 1 to 25.",
      en: "Ex: Average of first 5 multiples of 7, and average of 1 to 25.",
    },
    exampleAnswer: {
      mr: "७ चे पाढे: मधली संख्या = 21 (किंवा (7+35)÷2 = 21)! आणि 1 ते 25: (1 + 25) ÷ 2 = 26 ÷ 2 = 13!",
      semi: "Multiples of 7: middle = 21; 1 to 25: (1+25)/2 = 13!",
      en: "First 5 multiples of 7 ⇒ 21; 1 to 25 ⇒ 13!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: पेपरमध्ये विचारतात 'सलग 5 सम संख्यांची सरासरी 40 आहे, तर सर्वात मोठी कोणती?' येथे 40 ही बरोबर ३-री (मधली) संख्या असते! म्हणून आधी 38, 36 आणि पुढे 42, 44 ⇒ सर्वात मोठी = 44!",
      semi: "Trap: If 5 consecutive EVEN numbers average 40, put 40 at 3rd spot: 36, 38, [40], 42, 44 ⇒ Largest = 44!",
      en: "Trap: Place the given average squarely in the middle slot to read smallest or largest immediately.",
    },
  },
  {
    id: "averages-m2",
    shortCode: "M2",
    badge: "बदली गिफ्ट",
    title: {
      mr: "व्यक्ती येणे, जाणे व बदली — 'प्रत्येकाला समान गिफ्ट' ट्रिक",
      semi: "Join / Leave / Replacement — Equal Gift Intuition",
      en: "Joining, Leaving & Replacement Without Big Multiplication",
    },
    summary: {
      mr: "४० किलोचा माणूस जाऊन नवीन माणूस आला आणि ८ जणांची सरासरी २ किलोने वाढली — याचा साधा अर्थ नवीन माणसाने जुने ४० किलो तर भरून काढलेच, शिवाय सर्व ८ जणांना २-२ किलो अधिक गिफ्ट वाटले (एकूण ४० + १६ = ५६ kg)!",
      semi: "Newcomer = Outgoing weight + (Total People × Change in Average)! No big multiplications required.",
      en: "Think of average change as a gift/tax distributed equally across every member.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (जुनी व नवीन एकूण बेरीज वजाबाकी)",
      semi: "Method 1: Total New Sum − Total Old Sum",
      en: "Method 1: Comparing Total Weight/Age Sums",
    },
    basicBody: {
      mr: "10 मुलांचे सरासरी वय 15 वर्षे ⇒ एकूण बेरीज = 10 × 15 = 150. शिक्षक आल्यावर 11 जणांची सरासरी 16 झाली ⇒ नवीन बेरीज = 11 × 16 = 176. म्हणून शिक्षकाचे वय = 176 − 150 = 26 वर्षे.",
      semi: "10×15 = 150; with teacher: 11×16 = 176 ⇒ Teacher = 176 − 150 = 26 years.",
      en: "Multiply counts by averages before and after, then subtract.",
    },
    shortcutTitle: {
      mr: "पद्धत २: बदली व सामील होण्याची तोंडी गिफ्ट ट्रिक",
      semi: "Method 2: Oral Replacement & Addition Gift Rule",
      en: "Method 2: Direct Delta Distribution Rule",
    },
    shortcutBody: {
      mr: "१) बदली (लोक तेवढेच N राहतात): नवीन व्यक्ती = गेलेल्याचे वजन ± (N × सरासरीतील बदल). उदा. 8 जण, गेला 40kg, वाढ +2kg ⇒ 40 + (8×2) = 56kg! २) नवीन व्यक्ती सामील (N → N+1): नवीन = जुनी सरासरी ± (नवीन संख्या × बदल). उदा. 15 + (11 × 1) = 26 वर्षे! (कमी झाल्यास वजा करा.)",
      semi: "Replace: Old ± (N × ΔAvg). Join: OldAvg ± (NewCount × ΔAvg). Subtract if average drops!",
      en: "Add/subtract N × ΔAvg for replacements; use NewCount × ΔAvg when someone joins.",
    },
    shortcutFormulaLatex:
      "\\text{नवीन} = \\text{जुने} \\pm (N \\times \\Delta\\text{सरासरी})",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): 8 माणसांचे सरासरी वजन 2 kg ने वाढते, जेव्हा त्यातील 40 kg वजनाच्या माणसाऐवजी एक नवीन माणूस येतो. तर नवीन माणसाचे वजन किती?",
      semi: "Ex (Talathi TCS): Average of 8 men rises by 2 kg when a 40 kg man is replaced. Weight of new man?",
      en: "Ex: Replacing a 40 kg man among 8 increases average by 2 kg. New man's weight?",
    },
    exampleAnswer: {
      mr: "जुने 40 kg ठेवून वरून 8 जणांना प्रत्येकी +2 kg दिले ⇒ 40 + (8 × 2) = 40 + 16 = 56 kg!",
      semi: "40 + (8 × 2) = 56 kg!",
      en: "40 + 16 = 56 kg!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: जर कोणी 'निघून गेल्यामुळे (Excluded)' सरासरी कमी झाली, तर तो माणूस स्वतः सोबत आपला वाटा घेऊन गेला म्हणून बेरीज होते! उदा. 5 जणांची सरासरी 20; 1 गेल्यावर 4 जणांची 18 झाली ⇒ राहिलेल्या 4 जणांचा 2-2 हिस्सा गेलेल्याने नेला ⇒ 20 + (4×2) = 28!",
      semi: "Trap: If excluding 1 person DROPS average, the person who left took extra above average ⇒ Add back!",
      en: "Trap: Exclusion lowering the remaining average means the excluded number was ABOVE average.",
    },
  },
  {
    id: "averages-m3",
    shortCode: "M3",
    badge: "चूक व क्रिकेट",
    title: {
      mr: "चुकीने वाचलेला अंक दुरुस्ती व क्रिकेट फलंदाजी सरासरी",
      semi: "Misread Value Correction & Cricket Batting Average",
      en: "Error Correction & Cricket Innings Average Trick",
    },
    summary: {
      mr: "गुणाकारात गोंधळ नको! 'बरोबर अंक − चुकीचा अंक' हा फरक काढून सर्व संख्यांमध्ये समान वाटून द्या. आणि क्रिकेटमध्ये शेवटच्या डावाचा वाढीव हिस्सा जुन्या डावांमधून वजा करा!",
      semi: "Compute (Correct − Wrong) difference and divide by N! For cricket, subtract prior innings' extra runs from today's score.",
      en: "Fix misread entries via net error/N and solve cricket innings in 1 line.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (बेरीज दुरुस्ती व x समीकरण)",
      semi: "Method 1: Corrected Sum & Algebraic Innings Equation",
      en: "Method 1: Algebraic Total Correction",
    },
    basicBody: {
      mr: "क्रिकेट उदा: 16 डावांची सरासरी A मानली तर 16A + 85 = 17(A + 3) ⇒ 16A + 85 = 17A + 51 ⇒ A = 34. म्हणजे 17 व्या डावानंतर नवीन सरासरी = 34 + 3 = 37.",
      semi: "16A + 85 = 17(A+3) ⇒ A = 34; New Average = 34 + 3 = 37.",
      en: "Set prior average as A, equate runs, solve for A, and add the increment.",
    },
    shortcutTitle: {
      mr: "पद्धत २: तोंडी चूक दुरुस्ती व क्रिकेट (डाव − 1) ट्रिक",
      semi: "Method 2: Net Error/N & Cricket Prior-Innings Trick",
      en: "Method 2: Instant Net Delta & Innings Shortcut",
    },
    shortcutBody: {
      mr: "१) चुकीचा अंक: बदल = (+ बरोबर − चुकीचे) ÷ N. उदा. 32 ऐवजी 52 पाहिजे होते (N=10): फरक = +52 − 32 = +20 ⇒ +20 ÷ 10 = +2 ⇒ नवी सरासरी = 30 + 2 = 32! २) क्रिकेट (n व्या डावात सरासरी R ने वाढली): नवीन सरासरी = शेवटच्या डावाच्या धावा − [(n − 1) × वाढ R]. उदा. 85 − (16 × 3) = 85 − 48 = 37!",
      semi: "Error shift = (Correct − Wrong)/N. Cricket New Avg = Today's Score − (Prior Innings × Rise)!",
      en: "Divide misread difference by N; in cricket subtract (n−1)×rise from current innings score.",
    },
    shortcutFormulaLatex:
      "\\Delta\\text{Avg} = \\frac{\\text{बरोबर} - \\text{चुकीचे}}{N} \\quad|\\quad \\text{New}_{\\text{Bat}} = S_n - (n-1)r",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): एका फलंदाजाने 17 व्या डावात 85 धावा काढल्यामुळे त्याची सरासरी 3 ने वाढली, तर 17 व्या डावानंतरची त्याची सरासरी किती?",
      semi: "Ex (MPSC Combine): A batsman scores 85 in his 17th innings, raising his average by 3. New average after 17th?",
      en: "Ex: Batsman scores 85 in 17th innings, raising average by 3. Average after 17th?",
    },
    exampleAnswer: {
      mr: "आजच्या 85 धावांपैकी जुन्या 16 डावांना प्रत्येकी 3 धावा (= 48) वाटल्या ⇒ स्वतःजवळ राहिलेल्या = 85 − 48 = 37 धावा (नवीन सरासरी)!",
      semi: "Gave 16×3 = 48 runs to prior 16 innings ⇒ New Avg = 85 − 48 = 37!",
      en: "85 − (16 × 3) = 37 runs!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: प्रश्न '17 व्या डावापूर्वीची (जुनी)' सरासरी विचारतोय की '17 व्या डावानंतरची (नवीन)' ते नक्की पहा! जुनी = 37 − 3 = 34 आणि नवीन = 37.",
      semi: "Trap: Check carefully if question asks OLD average (before 17th = 34) vs NEW average (after 17th = 37)!",
      en: "Trap: Separate prior average (34) from post-innings new average (37).",
    },
  },
  {
    id: "averages-m4",
    shortCode: "M4",
    badge: "वेग व तापमान",
    title: {
      mr: "सरासरी वेग 2xy/(x+y) आणि सोमवार–गुरुवार तापमान गट प्रश्न",
      semi: "Harmonic Average Speed 2xy/(x+y) & Overlapping Day Groups",
      en: "Average Speed & Overlapping Temperature/Age Groups",
    },
    summary: {
      mr: "जाताना वेग x आणि येताना वेग y असेल (समान अंतर), तर सरासरी वेग (x+y)/2 नसतो तर 2xy/(x+y) असतो! आणि सोम-बुध vs मंगळ-गुरु मध्ये मधले दोन दिवस आपोआप कट होतात.",
      semi: "Equal-distance round trips NEVER average to (x+y)/2; use 2xy/(x+y)! In overlapping day triplets, common days cancel.",
      en: "Use 2xy/(x+y) for equal-distance trips and cancel overlapping middle days in group questions.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (एकूण अंतर ÷ एकूण वेळ)",
      semi: "Method 1: Total Distance ÷ Total Time (LCM Distance)",
      en: "Method 1: Total Distance Over Total Time",
    },
    basicBody: {
      mr: "A ते B अंतर 120 km माना (40 व 60 चा LCM). जाताना वेळ = 120/40 = 3 तास; येताना = 120/60 = 2 तास. एकूण अंतर = 240 km, एकूण वेळ = 5 तास ⇒ सरासरी वेग = 240/5 = 48 km/h.",
      semi: "Assume distance = LCM(40,60) = 120 km. Total dist = 240, Total time = 3+2 = 5h ⇒ 48 km/h.",
      en: "Pick LCM distance so both travel times are integers.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 2xy/(x+y) सूत्र व तापमान गट वजाबाकी ट्रिक",
      semi: "Method 2: 2xy/(x+y) & Overlap Cancellation",
      en: "Method 2: 2xy/(x+y) & Direct Group Subtraction",
    },
    shortcutBody: {
      mr: "१) समान अंतर दोन वेगाने कापले तर: सरासरी वेग = 2xy ÷ (x + y). उदा. (2×40×60)÷100 = 48 km/h! २) सोम-मंगळ-बुध (36°C) आणि मंगळ-बुध-गुरु (38°C): मंगळ व बुध दोन्हीकडे समान! फक्त (गुरु − सोम) = 3 × (38 − 36) = +6°C ⇒ सोमवार 35° असेल तर गुरुवार = 35 + 6 = 41°C!",
      semi: "Equal trips: 2xy/(x+y). Overlapping 3-day span: Thu − Mon = 3 × (Avg₂ − Avg₁)!",
      en: "Apply 2xy/(x+y) directly and multiply group average difference by 3 for day swaps.",
    },
    shortcutFormulaLatex:
      "V_{\\text{avg}} = \\frac{2xy}{x+y} \\quad|\\quad \\text{Thu} - \\text{Mon} = 3(\\bar{T}_2 - \\bar{T}_1)",
    examplePrompt: {
      mr: "उदा. (MPSC / तलाठी): सोम, मंगळ व बुध चे सरासरी तापमान 36°C आणि मंगळ, बुध व गुरु चे 38°C आहे. जर सोमवार 35°C असेल, तर गुरुवारचे तापमान किती?",
      semi: "Ex: Mon-Wed avg temp is 36°C; Tue-Thu avg is 38°C. If Mon = 35°C, find Thu.",
      en: "Ex: Mon-Wed avg 36°C, Tue-Thu avg 38°C. Mon = 35°C ⇒ Thu?",
    },
    exampleAnswer: {
      mr: "गुरु − सोम = 3 × (38 − 36) = 3 × 2 = 6°C ⇒ गुरुवार = 35 + 6 = 41°C!",
      semi: "Thu − Mon = 3 × 2 = 6 ⇒ Thu = 35 + 6 = 41°C!",
      en: "Thu = 35 + 3×(38−36) = 41°C!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: 40 km/h ने जाऊन 60 km/h ने आल्यास सरासरी वेग (40+60)÷2 = 50 km/h लिहिण्याची मोठी चूक करू नका! अंतर समान असल्याने नेहमी 2xy/(x+y) = 48 km/h येते (कमजोर वेगाकडे झुकलेले उत्तर).",
      semi: "Trap: Average speed of 40 and 60 over equal distance is 48 km/h — NEVER (40+60)/2 = 50 km/h!",
      en: "Trap: Arithmetic mean of speeds is wrong whenever distances (not times) are equal.",
    },
  },
];

export const AVERAGE_GAME_DECK: ChapterGameDeck = {
  chapterId: "averages",
  chapterTitle: {
    mr: "सरासरी (Averages)",
    semi: "Averages (सरासरी)",
    en: "Averages",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत सलग संख्या, बदली गिफ्ट, चूक दुरुस्ती, क्रिकेट व सरासरी वेग सोडवा!",
    semi: "60-second Consecutive, Replacement, Cricket & Speed Average Sprint!",
    en: "Master Leveling, Replacements, Misread Numbers & Speed in 60s!",
  },
  matchSubtitle: {
    mr: "सरासरीच्या सोप्या ट्रिक्स आणि सूत्रांच्या अचूक जोड्या जुळवा.",
    semi: "Match Average Rules & Formulas Accurately.",
    en: "Pair average shortcuts cleanly.",
  },
  sprintCards: [
    {
      id: "av-s1",
      prompt: {
        mr: "11, 13, 15, 17, 19 या पाच सलग विषम संख्यांची सरासरी किती?",
        semi: "Find the average of 11, 13, 15, 17, 19:",
        en: "Average of 11, 13, 15, 17, 19:",
      },
      options: [
        { label: "14", correct: false },
        { label: "15", correct: true },
        { label: "16", correct: false },
        { label: "17", correct: false },
      ],
      hint: {
        mr: "फरक समान आहे म्हणून मधली संख्या = 15 (किंवा (11+19)÷2 = 15)!",
        semi: "Equal gap ⇒ middle term = 15.",
        en: "Center number = 15.",
      },
    },
    {
      id: "av-s2",
      prompt: {
        mr: "1 ते 25 पर्यंतच्या सर्व नैसर्गिक संख्यांची सरासरी किती?",
        semi: "Average of natural numbers from 1 to 25:",
        en: "Average of 1 to 25:",
      },
      promptLatex: "\\frac{\\text{पहिली} + \\text{शेवटची}}{2}",
      options: [
        { label: "12.5", correct: false },
        { label: "13", correct: true },
        { label: "13.5", correct: false },
        { label: "12", correct: false },
      ],
      hint: {
        mr: "(1 + 25) ÷ 2 = 26 ÷ 2 = 13.",
        semi: "(1 + 25) / 2 = 13.",
        en: "(1+25)/2 = 13.",
      },
    },
    {
      id: "av-s3",
      prompt: {
        mr: "8 माणसांचे सरासरी वजन 2 kg ने वाढते जेव्हा 40 kg च्या माणसाऐवजी नवीन माणूस येतो. तर नवीन माणसाचे वजन किती?",
        semi: "Avg of 8 men rises by 2 kg when a 40 kg man is replaced. New man's weight?",
        en: "Avg of 8 men rises by 2 kg replacing a 40 kg man. New weight:",
      },
      options: [
        { label: "42 kg", correct: false },
        { label: "48 kg", correct: false },
        { label: "56 kg", correct: true },
        { label: "60 kg", correct: false },
      ],
      hint: {
        mr: "गेलेले 40 kg + (8 जणांना प्रत्येकी +2 kg गिफ्ट = +16) = 56 kg!",
        semi: "40 + (8 × 2) = 56 kg.",
        en: "40 + 16 = 56 kg.",
      },
    },
    {
      id: "av-s4",
      prompt: {
        mr: "10 विद्यार्थ्यांचे सरासरी वय 15 वर्षे आहे. शिक्षक सामील झाल्याने सरासरी 16 वर्षे होते, तर शिक्षकाचे वय किती?",
        semi: "Avg age of 10 students is 15 yrs; with teacher it becomes 16 yrs. Teacher's age?",
        en: "10 students avg 15 yrs; with teacher avg 16 yrs. Teacher's age:",
      },
      options: [
        { label: "25 वर्षे", correct: false },
        { label: "26 वर्षे", correct: true },
        { label: "21 वर्षे", correct: false },
        { label: "30 वर्षे", correct: false },
      ],
      hint: {
        mr: "जुनी सरासरी 15 + (आता एकूण 11 जणांवर +1 वाढ) = 15 + 11 = 26 वर्षे!",
        semi: "15 + (11 × 1) = 26 years.",
        en: "11×16 − 10×15 = 26 years.",
      },
    },
    {
      id: "av-s5",
      prompt: {
        mr: "10 संख्यांची सरासरी 30 होती. नंतर कळले की 52 ऐवजी चुकून 32 घेतले होते, तर अचूक सरासरी किती?",
        semi: "Avg of 10 numbers was 30; 52 was misread as 32. Correct average?",
        en: "Avg of 10 numbers is 30; 52 was misread as 32. Correct average:",
      },
      options: [
        { label: "28", correct: false },
        { label: "31", correct: false },
        { label: "32", correct: true },
        { label: "34", correct: false },
      ],
      hint: {
        mr: "बरोबर 52 − चूक 32 = +20 कमी घेतले होते ⇒ +20 ÷ 10 = +2 ⇒ 30 + 2 = 32!",
        semi: "(+52 − 32)/10 = +2 ⇒ 30 + 2 = 32.",
        en: "30 + 20/10 = 32.",
      },
    },
    {
      id: "av-s6",
      prompt: {
        mr: "एका फलंदाजाने 17 व्या डावात 85 धावा काढल्यामुळे त्याची सरासरी 3 ने वाढली, तर 17 व्या डावानंतरची सरासरी किती?",
        semi: "Batsman scores 85 in 17th innings, raising average by 3. Average after 17th innings?",
        en: "Score 85 in 17th innings raises average by 3. Average after 17th:",
      },
      promptLatex: "S_n - (n-1)r",
      options: [
        { label: "34 धावा", correct: false },
        { label: "37 धावा", correct: true },
        { label: "40 धावा", correct: false },
        { label: "31 धावा", correct: false },
      ],
      hint: {
        mr: "85 − (मागील 16 डाव × 3) = 85 − 48 = 37 धावा!",
        semi: "85 − (16 × 3) = 37 runs.",
        en: "85 − 48 = 37.",
      },
    },
    {
      id: "av-s7",
      prompt: {
        mr: "5 संख्यांची सरासरी 20 आहे. त्यातील 1 संख्या वगळल्यास सरासरी 18 होते, तर वगळलेली संख्या कोणती?",
        semi: "Avg of 5 numbers is 20; excluding 1 makes avg 18. Excluded number?",
        en: "Avg of 5 is 20; exclude 1 ⇒ avg 18. Excluded number:",
      },
      options: [
        { label: "22", correct: false },
        { label: "28", correct: true },
        { label: "26", correct: false },
        { label: "24", correct: false },
      ],
      hint: {
        mr: "5×20 − 4×18 = 100 − 72 = 28 (किंवा 20 + 4×2 = 28)!",
        semi: "100 − 72 = 28.",
        en: "20 + 4×2 = 28.",
      },
    },
    {
      id: "av-s8",
      prompt: {
        mr: "एक कार A ते B 40 km/h वेगाने जाते आणि त्याच मार्गाने 60 km/h वेगाने परत येते, तर सरासरी वेग किती?",
        semi: "Car goes A→B at 40 km/h and returns at 60 km/h. Average speed?",
        en: "Equal round trip at 40 km/h & 60 km/h. Average speed:",
      },
      promptLatex: "\\frac{2xy}{x+y}",
      options: [
        { label: "50 km/h", correct: false },
        { label: "48 km/h", correct: true },
        { label: "45 km/h", correct: false },
        { label: "52 km/h", correct: false },
      ],
      hint: {
        mr: "(2 × 40 × 60) ÷ (40 + 60) = 4800 ÷ 100 = 48 km/h!",
        semi: "4800 / 100 = 48 km/h.",
        en: "2×40×60/100 = 48 km/h.",
      },
    },
    {
      id: "av-s9",
      prompt: {
        mr: "सोम-मंगळ-बुध सरासरी तापमान 36°C व मंगळ-बुध-गुरु 38°C आहे. सोमवार 35°C असल्यास गुरुवारचे तापमान किती?",
        semi: "Mon-Wed avg 36°C; Tue-Thu avg 38°C. If Mon = 35°C, find Thu:",
        en: "Mon-Wed 36°C, Tue-Thu 38°C; Mon = 35°C ⇒ Thu:",
      },
      options: [
        { label: "37°C", correct: false },
        { label: "39°C", correct: false },
        { label: "41°C", correct: true },
        { label: "43°C", correct: false },
      ],
      hint: {
        mr: "गुरु − सोम = 3 × (38 − 36) = +6°C ⇒ 35 + 6 = 41°C!",
        semi: "35 + 3×2 = 41°C.",
        en: "35 + 6 = 41°C.",
      },
    },
    {
      id: "av-s10",
      prompt: {
        mr: "7 च्या पहिल्या 5 पटींची (7, 14, 21, 28, 35) सरासरी किती?",
        semi: "Average of first 5 multiples of 7 (7, 14, 21, 28, 35):",
        en: "Average of first 5 multiples of 7:",
      },
      options: [
        { label: "14", correct: false },
        { label: "21", correct: true },
        { label: "28", correct: false },
        { label: "17.5", correct: false },
      ],
      hint: {
        mr: "पाढे समान फरकाचे (7 च्या पटीत) असल्याने मधली संख्या = 21!",
        semi: "Middle multiple = 21.",
        en: "Middle term = 21.",
      },
    },
  ],
  matchRounds: [
    {
      id: "av-mr-1",
      title: {
        mr: "राउंड १: सलग संख्या, बदली व सरासरी वेग",
        semi: "Round 1: Consecutive, Replacement & Average Speed",
        en: "Round 1: Core Average Rules",
      },
      pairs: [
        { id: "avp1", left: "समान फरक मालिका सरासरी", rightLatex: "\\frac{\\text{पहिली} + \\text{शेवटची}}{2}" },
        { id: "avp2", left: "बदली (नवीन व्यक्ती)", rightLatex: "\\text{जुने} \\pm (N\\cdot\\Delta)" },
        { id: "avp3", left: "समान अंतर सरासरी वेग", rightLatex: "\\frac{2xy}{x+y}" },
        { id: "avp4", left: "40 व 60 km/h सरासरी वेग", rightLatex: "48\\text{ km/h}" },
      ],
    },
    {
      id: "av-mr-2",
      title: {
        mr: "राउंड २: चूक दुरुस्ती, क्रिकेट व तापमान",
        semi: "Round 2: Error Correction, Cricket & Days",
        en: "Round 2: Applied Shortcuts",
      },
      pairs: [
        { id: "avp5", left: "चूक दुरुस्ती सरासरी बदल", rightLatex: "\\frac{\\text{बरोबर} - \\text{चुकीचे}}{N}" },
        { id: "avp6", left: "क्रिकेट नवीन सरासरी", rightLatex: "S_n - (n-1)r" },
        { id: "avp7", left: "सोम-बुध vs मंगळ-गुरु", rightLatex: "3(\\bar{T}_2 - \\bar{T}_1)" },
        { id: "avp8", left: "1 ते 25 नैसर्गिक सरासरी", rightLatex: "13" },
      ],
    },
  ],
};
