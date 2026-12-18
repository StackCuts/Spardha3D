import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const TIME_WORK_MODULES: ChapterTopicModule[] = [
  {
    id: "time-work-m1",
    shortCode: "M1",
    badge: "LCM पद्धत",
    title: {
      mr: "LCM टोटल वर्क व १ दिवसाची कार्यक्षमता",
      semi: "LCM Total Work & 1-Day Efficiency",
      en: "LCM Total Work Method (Zero Fractions)",
    },
    summary: {
      mr: "१/x + १/y चे अपूर्णांक विसरा! दोन्ही दिवसांचा लसावि (LCM) = एकूण काम मानून एका दिवसाच्या युनिट्सवरून १५ सेकंदांत उत्तर काढा.",
      semi: "Skip 1/x + 1/y fractions! Take LCM of days as Total Work and solve with whole integers.",
      en: "Avoid fraction addition by taking LCM(days) as Total Work units.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (अपूर्णांक पद्धत)",
      semi: "Method 1: Basic 1-Day Fraction (1/x + 1/y)",
      en: "Method 1: Basic Unitary Fraction Method",
    },
    basicBody: {
      mr: "जर A चे काम x दिवसांत व B चे y दिवसांत पूर्ण होत असेल, तर A चे १ दिवसाचे काम = 1/x आणि B चे = 1/y. दोघांचे एकत्र १ दिवसाचे काम = (1/x + 1/y) = (x+y)/(xy) असल्याने पूर्ण दिवस = xy/(x+y) लागतात.",
      semi: "1 day work of A = 1/x, B = 1/y ⇒ Combined 1-day = (x+y)/xy ⇒ Total Days = xy/(x+y).",
      en: "Add 1-day fractions 1/x + 1/y and invert to get total days xy/(x+y).",
    },
    shortcutTitle: {
      mr: "पद्धत २: Spardha3D LCM बॉक्स ट्रिक",
      semi: "Method 2: 5-Sec LCM Total Work + Efficiency",
      en: "Method 2: LCM Total Work & Efficiency Divide",
    },
    shortcutBody: {
      mr: "१) एकूण काम W = LCM(x, y) माना. २) कार्यक्षमता E_A = W ÷ x आणि E_B = W ÷ y काढा. ३) एकूण वेळ T = W ÷ (E_A + E_B)! तोंडी पूर्णांकात आकडे मिळतात.",
      semi: "1) W = LCM(days). 2) Daily Efficiency E = W / days. 3) Days = W / (E_A + E_B). Works even for 3 workers!",
      en: "Set W = LCM(days), find each daily rate W/days, and divide W by combined rate.",
    },
    shortcutFormulaLatex:
      "W = \\text{LCM}(x,y),\\quad E = \\frac{W}{x} + \\frac{W}{y},\\quad T = \\frac{W}{E}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): A एक काम १२ दिवसांत व B तेच काम १५ दिवसांत पूर्ण करतो, तर दोघे मिळून ते काम किती दिवसांत पूर्ण करतील?",
      semi: "Ex (Police Bharti): A finishes a job in 12 days and B in 15 days. Together in how many days?",
      en: "Ex: A takes 12 days, B takes 15 days. How long working together?",
    },
    exampleAnswer: {
      mr: "LCM(12, 15) = 60 युनिट! A = 60 ÷ 12 = 5/दिन, B = 60 ÷ 15 = 4/दिन. एकत्र = 9/दिन ⇒ 60 ÷ 9 = 6⅔ दिवस (६ दिवस १६ तास)!",
      semi: "LCM(12,15) = 60 units → A = 5, B = 4 ⇒ Combined = 9/day ⇒ 60/9 = 6⅔ days!",
      en: "LCM = 60; rates 5 & 4 → 60 / (5+4) = 6⅔ days!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: १२ आणि १५ ची सरासरी (१२+१५)÷२ = १३.५ दिवस काढू नका! एकत्र काम केल्यास दिवस नेहमी लहान संख्येपेक्षाही (१२ पेक्षा) कमी लागतात.",
      semi: "Trap: Never average days! Combined days must ALWAYS be LESS than the fastest worker's days!",
      en: "Trap: Working together always takes strictly fewer days than the fastest single worker.",
    },
  },
  {
    id: "time-work-m2",
    shortCode: "M2",
    badge: "सोडून जाणे",
    title: {
      mr: "मधून काम सोडून जाणे व आलटून-पालटून",
      semi: "Leaving Mid-Way & Alternate Days",
      en: "Workers Leaving Early & Alternate Days",
    },
    summary: {
      mr: "'सुरुवातीपासून k दिवसांनी सोडले' तर काम वजा करा; पण 'संपण्याच्या k दिवस आधी सोडले' तर त्याचे k दिवसांचे काम मिळवा! हाच TCS/IBPS चा मुख्य नियम आहे.",
      semi: "Left AFTER k days → subtract done work. Left k days BEFORE end → ADD their extra k-day work!",
      en: "Differentiate 'after k days' vs 'before completion', plus 2-day cycles for alternate days.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (टप्प्याटप्प्याने हिशेब)",
      semi: "Method 1: Step-by-Step Timeline Split",
      en: "Method 1: Chronological Work Split",
    },
    basicBody: {
      mr: "पहिल्या टप्प्यात जेवढे दिवस दोघे एकत्र होते तेवढे काम (E_A+E_B)×k काढून एकूण कामातून वजा करा; उरलेले काम एकट्या उरलेल्या कामगाराच्या कार्यक्षमतेने भागा.",
      semi: "Compute joint work done in Phase 1, subtract from Total Work W, divide remaining by survivor's rate.",
      en: "Subtract Phase-1 joint work from W and divide remainder by the remaining worker's rate.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'आधी सोडल्यास जोडा' + २-दिन सायकल",
      semi: "Method 2: 'Before End → Add Work' & Cycle Trick",
      en: "Method 2: Before-End Add Rule & Cycle Grouping",
    },
    shortcutBody: {
      mr: "जर A काम संपण्याच्या k दिवस आधी सोडत असेल, तर त्याला शेवटपर्यंत थांबवा — म्हणजे एकूण कामात (E_A × k) जोडा आणि (E_A + E_B) ने भागा! आलटून-पालटूनसाठी २ दिवसांचा गट LCM च्या जवळ न्या.",
      semi: "Before-end k days: Add (E_left × k) to W and divide by (E_A + E_B). For alternate days, group 2 days as 1 cycle!",
      en: "If someone leaves k days before end, add (E_left × k) to W and divide by combined efficiency.",
    },
    shortcutFormulaLatex:
      "\\text{Before End: } T = \\frac{W + E_{\\text{left}}\\cdot k}{E_A + E_B}",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): A (10 दिवस) व B (15 दिवस) एकत्र काम सुरू करतात; ४ दिवसांनी A सोडून जातो, तर उरलेले काम B एकटा किती दिवसांत संपवेल?",
      semi: "Ex (Talathi TCS): A(10d) & B(15d) start together; A leaves after 4 days. Remaining work done by B in?",
      en: "Ex: A(10d) & B(15d) start together. A leaves after 4 days. Days B takes for remaining work?",
    },
    exampleAnswer: {
      mr: "LCM = 30 (A=3, B=2). ४ दिवसांत (3+2)×4 = 20 युनिट काम झाले! उरलेले = 30 − 20 = 10 युनिट ⇒ B एकटा 10 ÷ 2 = 5 दिवसांत पूर्ण करेल.",
      semi: "W=30 (A=3, B=2). In 4 days: 5×4 = 20 done. Remaining = 10 ⇒ B finishes in 10 ÷ 2 = 5 days!",
      en: "W=30; 4 days together = 20 units; remaining 10 units done by B at 2/day = 5 days.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: प्रश्नात 'उरलेले काम किती दिवसांत होईल' विचारले आहे की 'एकूण काम किती दिवसांत पूर्ण झाले' (४+५ = ९ दिवस) हे शेवटची ओळ वाचूनच टिक करा!",
      semi: "Trap: Check if the question asks for REMAINING days (5) or TOTAL days (4 + 5 = 9)!",
      en: "Trap: Always verify whether the prompt asks for remaining days or total days.",
    },
  },
  {
    id: "time-work-m3",
    shortCode: "M3",
    badge: "MDH व स्त्री",
    title: {
      mr: "MDH साखळी सूत्र व 'पुरुष किंवा स्त्री' ट्रिक",
      semi: "MDH Chain Rule & OR-AND Formula",
      en: "MDH Chain Rule & Men-Women Equations",
    },
    summary: {
      mr: "मजूर, दिवस, तास आणि काम यांसाठी M₁D₁H₁/W₁ सूत्र वापरा; तसेच '३ पुरुष किंवा ६ स्त्रिया' प्रश्नांसाठी 'पाहिजे ÷ दिलेले' भागकार ट्रिकने ५ सेकंदांत उत्तर काढा.",
      semi: "Use M₁D₁H₁/W₁ = M₂D₂H₂/W₂ for Chain Rule and Wanted/Given shortcut for OR-AND questions!",
      en: "Master the MDH chain rule and instant Wanted/Given ratio for OR-AND problems.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (समता व रूपांतर)",
      semi: "Method 1: Convert All Men into Women",
      en: "Method 1: Equal Capacity Substitution",
    },
    basicBody: {
      mr: "३ पुरुष = ६ स्त्रिया ⇒ १ पुरुष = २ स्त्रिया. आता विचारलेल्या गटाचे रूपांतर स्त्रियांत करा (उदा. २ पुरुष + ४ स्त्रिया = ४+४ = ८ स्त्रिया) व M₁D₁ = M₂D₂ वापरा.",
      semi: "Equate 3M = 6W ⇒ 1M = 2W. Convert target team to all women and solve M₁D₁ = M₂D₂.",
      en: "Convert Men into Women via capacity ratio, then apply inverse proportion M₁D₁ = M₂D₂.",
    },
    shortcutTitle: {
      mr: "पद्धत २: MDH + 'पाहिजे ÷ दिलेले' ३-सेकंद ट्रिक",
      semi: "Method 2: MDH & Wanted/Given Denominator Trick",
      en: "Method 2: Instant MDH & OR-AND Divisor",
    },
    shortcutBody: {
      mr: "साखळी नियम: M₁D₁H₁ / W₁ = M₂D₂H₂ / W₂ (काम W आणि मजुरी ₹ नेहमी छेदात ठेवा!). AND/OR साठी: दिवस = दिलेले दिवस ÷ [(पाहिजे पुरुष/दिलेले पुरुष) + (पाहिजे स्त्रिया/दिलेल्या स्त्रिया)].",
      semi: "Put Work W & Wages in denominator! For OR-AND: Days = D ÷ (M₂/M₁ + W₂/W₁).",
      en: "Keep Work/Wages in denominator; for OR-AND divide original days by (M₂/M₁ + W₂/W₁).",
    },
    shortcutFormulaLatex:
      "\\frac{M_1 D_1 H_1}{W_1} = \\frac{M_2 D_2 H_2}{W_2}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): १२ मजूर रोज ८ तास काम करून एक काम १० दिवसांत करतात, तर १६ मजूर रोज ५ तास काम करून तेच काम किती दिवसांत करतील?",
      semi: "Ex (Police Bharti): 12 men working 8 hrs/day finish a job in 10 days. 16 men working 5 hrs/day?",
      en: "Ex: 12 men × 8 h/day finish in 10 days. How many days for 16 men × 5 h/day?",
    },
    exampleAnswer: {
      mr: "12 × 8 × 10 = 16 × 5 × D₂ ⇒ 960 = 80 × D₂ ⇒ D₂ = 960 ÷ 80 = 12 दिवस!",
      semi: "12 × 8 × 10 = 16 × 5 × D₂ ⇒ D₂ = 960 / 80 = 12 days!",
      en: "(12 × 8 × 10) / (16 × 5) = 12 days!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: '५ मांजरे ५ उंदीर ५ मिनिटांत पकडतात' सारख्या प्रश्नात उंदीर हे 'काम (W)' असल्याने ते छेदात येते ⇒ ५×D ÷ ५ नाही, तर (5×5)/5 = (1×D)/1 ⇒ D = ५ मिनिटेच!",
      semi: "Trap: '5 cats catch 5 mice in 5 mins' → Mice = Work W (goes in denominator) ⇒ 1 cat takes 5 mins, NOT 1 min!",
      en: "Trap: Items produced/walls built/mice caught are Work (W) in the denominator.",
    },
  },
  {
    id: "time-work-m4",
    shortCode: "M4",
    badge: "नळ व गळती",
    title: {
      mr: "नळ व पाण्याची टाकी (Positive / Negative Work)",
      semi: "Pipes, Cisterns & Tank Leak Formula",
      en: "Pipes, Cisterns & Leak Subtraction",
    },
    summary: {
      mr: "नळ-टाकी हे वेळेचेच दुसरे रूप आहे: भरणारे नळ (+) कार्यक्षमता तर रिकामा करणारा नळ किंवा गळती (−) कार्यक्षमता घ्या. सर्व प्रश्न तोंडी सुटतात!",
      semi: "Inlet pipes have POSITIVE (+) efficiency; outlets & leaks have NEGATIVE (−) efficiency.",
      en: "Treat inlets as positive work rates and outlets/leaks as negative rates on LCM capacity.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (+ भरणा व − निचरा)",
      semi: "Method 1: Tank Capacity = LCM of Hours",
      en: "Method 1: Signed LCM Rates",
    },
    basicBody: {
      mr: "समजा टाकीची क्षमता = LCM(A, B, C) लिटर. आता प्रत्येक तासात A (+), B (+) पाणी भरतात तर C (−) लिटर पाणी बाहेर काढतो. निव्वळ बेरीज धन असल्यास टाकी भरेल, ऋण असल्यास रिकामी होईल.",
      semi: "Tank Capacity = LCM(hours). Net hourly flow = +Inlets − Outlets. Divide capacity by net rate.",
      en: "Compute LCM capacity and sum signed hourly rates (+inlets − outlets).",
    },
    shortcutTitle: {
      mr: "पद्धत २: गळती (Leak) शोधण्याचे थेट सूत्र",
      semi: "Method 2: Instant Leak Time = A×B / (B − A)",
      en: "Method 2: Leak Discovery Shortcut",
    },
    shortcutBody: {
      mr: "जर नळ एकटा A तासांत भरतो पण तळाशी गळतीमुळे B तास (जास्त वेळ) लागतात, तर फक्त गळती भरलेली टाकी (A × B) ÷ (B − A) तासांत रिकामी करेल!",
      semi: "Pipe fills in A hrs, with leak takes B hrs ⇒ Leak empties full tank in (A×B)/(B−A) hrs!",
      en: "When leak slows filling from A to B hours, leak alone empties in AB/(B−A) hours.",
    },
    shortcutFormulaLatex:
      "T_{\\text{leak}} = \\frac{A\\times B}{B - A}\\quad|\\quad E_{\\text{net}} = E_{\\text{in}} - E_{\\text{out}}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): एक नळ पाण्याची टाकी १० तासांत भरतो, परंतु तळाशी गळती असल्याने टाकी भरायला १२ तास लागतात, तर फक्त गळतीमुळे भरलेली टाकी किती तासांत रिकामी होईल?",
      semi: "Ex (MPSC): Pipe fills tank in 10 hrs; with bottom leak takes 12 hrs. Leak alone empties in?",
      en: "Ex: Pipe fills in 10h; due to leak takes 12h. How long for leak alone to empty full tank?",
    },
    exampleAnswer: {
      mr: "गळतीचा वेळ = (10 × 12) ÷ (12 − 10) = 120 ÷ 2 = 60 तास! (LCM तपासणी: 60 मध्ये +6 वरून निव्वळ +5 आले ⇒ गळती = −1/hr ⇒ 60 तास.)",
      semi: "Leak time = (10×12) / (12−10) = 120/2 = 60 hrs!",
      en: "(10 × 12) / (12 − 10) = 60 hours!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: टाकी अर्धीच किंवा ३/४ भरलेली असेल, तर गळती पूर्ण (60 तासांऐवजी) फक्त तितकाच हिस्सा म्हणजे 30 किंवा 45 तासांत रिकामा करेल — प्रश्नातील 'पूर्ण की अर्धी टाकी' तपासा!",
      semi: "Trap: If tank starts half-full or 3/4 full, multiply total time by that fraction!",
      en: "Trap: Check if the tank starts partially full (e.g. half or 2/3) before dividing.",
    },
  },
];

export const TIME_WORK_GAME_DECK: ChapterGameDeck = {
  chapterId: "time-work",
  chapterTitle: {
    mr: "काळ, काम व नळ-टाकी",
    semi: "Time, Work & Pipes",
    en: "Time, Work & Pipes",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत LCM, MDH, सोडून जाणे आणि नळ-गळतीचे प्रश्न सोडवा!",
    semi: "60-second Police Bharti, Talathi TCS & MPSC Speed Sprint!",
    en: "Master LCM Work, MDH & Pipes in 60 seconds!",
  },
  matchSubtitle: {
    mr: "सूत्रे आणि झटपट उत्तरांच्या अचूक जोड्या जुळवा.",
    semi: "Match Time & Work / Pipe Scenarios to Answers.",
    en: "Pair Work, MDH & Pipe shortcuts accurately.",
  },
  sprintCards: [
    {
      id: "tw-s1",
      prompt: {
        mr: "A एक काम १० दिवसांत व B १५ दिवसांत पूर्ण करतो, तर दोघे मिळून किती दिवसांत करतील?",
        semi: "A finishes in 10 days, B in 15 days. Together?",
        en: "A takes 10 days, B takes 15 days. Working together:",
      },
      promptLatex: "\\text{LCM}(10,15) = 30",
      options: [
        { label: "12.5 दिवस", correct: false },
        { label: "6 दिवस", correct: true },
        { label: "5 दिवस", correct: false },
        { label: "8 दिवस", correct: false },
      ],
      hint: {
        mr: "LCM = 30 ⇒ A=3, B=2 ⇒ 30 ÷ 5 = 6 दिवस.",
        semi: "W=30, rates 3+2=5 ⇒ 30/5 = 6 days.",
        en: "(10×15)/(10+15) = 6 days.",
      },
    },
    {
      id: "tw-s2",
      prompt: {
        mr: "A व B मिळून एक काम १२ दिवसांत करतात. एकटा A ते काम २० दिवसांत करतो, तर एकटा B किती दिवसांत करेल?",
        semi: "A+B finish in 12 days, A alone in 20 days. B alone?",
        en: "A and B together take 12 days; A alone takes 20 days. B alone:",
      },
      options: [
        { label: "8 दिवस", correct: false },
        { label: "24 दिवस", correct: false },
        { label: "30 दिवस", correct: true },
        { label: "32 दिवस", correct: false },
      ],
      hint: {
        mr: "LCM = 60 ⇒ E(A+B)=5, E(A)=3 ⇒ E(B)=2 ⇒ 60 ÷ 2 = 30 दिवस.",
        semi: "W=60, 5−3=2 ⇒ 60/2 = 30 days.",
        en: "(20×12)/(20−12) = 30 days.",
      },
    },
    {
      id: "tw-s3",
      prompt: {
        mr: "A ची कार्यक्षमता B पेक्षा दुप्पट आहे. दोघे मिळून काम १२ दिवसांत संपवतात, तर एकटा A किती दिवसांत संपवेल?",
        semi: "A is twice as efficient as B. Together 12 days. A alone?",
        en: "A is twice as fast as B. Together 12 days. Days for A alone:",
      },
      options: [
        { label: "18 दिवस", correct: true },
        { label: "24 दिवस", correct: false },
        { label: "36 दिवस", correct: false },
        { label: "6 दिवस", correct: false },
      ],
      hint: {
        mr: "क्षमता A:B = 2:1 ⇒ एकूण काम = (2+1)×12 = 36 ⇒ A = 36 ÷ 2 = 18 दिवस.",
        semi: "Work = 3×12 = 36 ⇒ A = 36/2 = 18 days.",
        en: "Total work = 3×12 = 36; A = 36/2 = 18 days.",
      },
    },
    {
      id: "tw-s4",
      prompt: {
        mr: "A (10d) व B (15d) एकत्र सुरू करतात. ४ दिवसांनी A सोडून गेल्यास उरलेले काम B किती दिवसांत पूर्ण करेल?",
        semi: "A(10d) & B(15d) start together; A leaves after 4 days. Remaining by B?",
        en: "A(10d), B(15d) work 4 days together, then A leaves. Remaining days for B:",
      },
      options: [
        { label: "4 दिवस", correct: false },
        { label: "5 दिवस", correct: true },
        { label: "6 दिवस", correct: false },
        { label: "9 दिवस", correct: false },
      ],
      hint: {
        mr: "LCM = 30 ⇒ 4 दिवसांत (3+2)×4 = 20 पूर्ण; उरलेले 10 ÷ 2 = 5 दिवस.",
        semi: "20 done, 10 left ⇒ 10/2 = 5 days.",
        en: "Remaining 10 units / 2 = 5 days.",
      },
    },
    {
      id: "tw-s5",
      prompt: {
        mr: "A (12d) व B (24d) एकत्र काम करतात; परंतु काम संपण्याच्या ३ दिवस आधी A सोडून जातो, तर संपूर्ण काम किती दिवसांत होईल?",
        semi: "A(12d) & B(24d) work together; A leaves 3 days BEFORE completion. Total days?",
        en: "A(12d) & B(24d) start; A leaves 3 days before completion. Total days:",
      },
      options: [
        { label: "8 दिवस", correct: false },
        { label: "10 दिवस", correct: true },
        { label: "11 दिवस", correct: false },
        { label: "12 दिवस", correct: false },
      ],
      hint: {
        mr: "आधी सोडल्यास जोडा! W=24 + (2×3) = 30 ⇒ 30 ÷ (2+1) = 10 दिवस.",
        semi: "Add before-end work: (24 + 2×3) / (2+1) = 30/3 = 10 days.",
        en: "(24 + 6) / 3 = 10 days.",
      },
    },
    {
      id: "tw-s6",
      prompt: {
        mr: "A एक काम १० दिवसांत व B १५ दिवसांत करतो. पहिल्या दिवशी A व दुसऱ्या दिवशी B असे आलटून-पालटून काम किती दिवसांत होईल?",
        semi: "A(10d) & B(15d) work on ALTERNATE days starting with A. Total days?",
        en: "A(10d) and B(15d) work alternate days starting with A. Total days:",
      },
      options: [
        { label: "10 दिवस", correct: false },
        { label: "12 दिवस", correct: true },
        { label: "12.5 दिवस", correct: false },
        { label: "15 दिवस", correct: false },
      ],
      hint: {
        mr: "LCM = 30 ⇒ २ दिवसांत (3+2) = 5 युनिट ⇒ 30 ÷ 5 = 6 cycles ⇒ 6×2 = 12 दिवस.",
        semi: "2-day cycle = 3+2 = 5 units ⇒ 6 cycles × 2 = 12 days.",
        en: "6 cycles × 2 days = 12 days.",
      },
    },
    {
      id: "tw-s7",
      prompt: {
        mr: "१८ मजूर रोज ६ तास काम करून एक काम १२ दिवसांत करतात, तर २४ मजूर रोज ९ तास काम करून तेच काम किती दिवसांत करतील?",
        semi: "18 men × 6 hrs/day finish in 12 days. 24 men × 9 hrs/day?",
        en: "18 men working 6h/day finish in 12 days. 24 men working 9h/day:",
      },
      promptLatex: "18\\times 6\\times 12 = 24\\times 9\\times D_2",
      options: [
        { label: "6 दिवस", correct: true },
        { label: "8 दिवस", correct: false },
        { label: "9 दिवस", correct: false },
        { label: "12 दिवस", correct: false },
      ],
      hint: {
        mr: "(18 × 6 × 12) ÷ (24 × 9) = 1296 ÷ 216 = 6 दिवस.",
        semi: "1296 / 216 = 6 days.",
        en: "(18×6×12)/(24×9) = 6 days.",
      },
    },
    {
      id: "tw-s8",
      prompt: {
        mr: "३ पुरुष किंवा ६ स्त्रिया एक काम १६ दिवसांत करतात, तर ४ पुरुष व ८ स्त्रिया मिळून तेच काम किती दिवसांत करतील?",
        semi: "3 Men OR 6 Women take 16 days. 4 Men AND 8 Women take?",
        en: "3 Men or 6 Women finish in 16 days. 4 Men and 8 Women finish in:",
      },
      options: [
        { label: "4 दिवस", correct: false },
        { label: "6 दिवस", correct: true },
        { label: "8 दिवस", correct: false },
        { label: "12 दिवस", correct: false },
      ],
      hint: {
        mr: "16 ÷ (4/3 + 8/6) = 16 ÷ (8/3) = 6 दिवस!",
        semi: "16 / (4/3 + 8/6) = 16 / (8/3) = 6 days.",
        en: "Wanted/Given: 16 ÷ (8/3) = 6 days.",
      },
    },
    {
      id: "tw-s9",
      prompt: {
        mr: "नळ A (१२ तास) व B (१५ तास) टाकी भरतात, तर नळ C (२० तास) रिकामा करतो. तिन्ही एकत्र उघडल्यास टाकी किती तासांत भरेल?",
        semi: "Pipe A (+12h), B (+15h), Drain C (−20h) opened together. Fill time?",
        en: "Pipes A (+12h), B (+15h), and drain C (−20h) opened together. Fill time:",
      },
      options: [
        { label: "10 तास", correct: true },
        { label: "12 तास", correct: false },
        { label: "8 तास", correct: false },
        { label: "15 तास", correct: false },
      ],
      hint: {
        mr: "LCM = 60 ⇒ +5 + 4 − 3 = +6/hr ⇒ 60 ÷ 6 = 10 तास.",
        semi: "60 / (5 + 4 − 3) = 10 hours.",
        en: "60 / 6 = 10 hours.",
      },
    },
    {
      id: "tw-s10",
      prompt: {
        mr: "एक नळ टाकी ६ तासांत भरतो, परंतु तळाशी गळती असल्याने भरायला ८ तास लागतात. फक्त गळतीमुळे भरलेली टाकी किती तासांत रिकामी होईल?",
        semi: "Pipe fills in 6h; with leak takes 8h. Leak alone empties full tank in?",
        en: "Pipe fills in 6h; due to leak takes 8h. Leak alone empties full tank in:",
      },
      promptLatex: "\\frac{6\\times 8}{8-6}",
      options: [
        { label: "14 तास", correct: false },
        { label: "18 तास", correct: false },
        { label: "24 तास", correct: true },
        { label: "48 तास", correct: false },
      ],
      hint: {
        mr: "(6 × 8) ÷ (8 − 6) = 48 ÷ 2 = 24 तास.",
        semi: "AB/(B−A) = 48/2 = 24 hours.",
        en: "(6×8)/(8−6) = 24 hours.",
      },
    },
  ],
  matchRounds: [
    {
      id: "tw-mr-1",
      title: {
        mr: "राउंड १: LCM व कार्यक्षमता जोड्या",
        semi: "Round 1: LCM & Efficiency Match",
        en: "Round 1: LCM Work & Efficiency",
      },
      pairs: [
        { id: "twp1", left: "A=10d, B=15d एकत्र", rightLatex: "6\\text{ दिवस}" },
        { id: "twp2", left: "A=12d, B=24d एकत्र", rightLatex: "8\\text{ दिवस}" },
        { id: "twp3", left: "(A+B)=12d, A=20d ⇒ B", rightLatex: "30\\text{ दिवस}" },
        { id: "twp4", left: "क्षमता A:B = 2:1, एकत्र 12d ⇒ A", rightLatex: "18\\text{ दिवस}" },
      ],
    },
    {
      id: "tw-mr-2",
      title: {
        mr: "राउंड २: MDH व नळ-टाकी सूत्रे",
        semi: "Round 2: MDH & Pipes Shortcuts",
        en: "Round 2: MDH & Pipe Shortcuts",
      },
      pairs: [
        { id: "twp5", left: "साखळी नियम (Chain Rule)", rightLatex: "\\frac{M_1 D_1 H_1}{W_1}=\\frac{M_2 D_2 H_2}{W_2}" },
        { id: "twp6", left: "भरणा 6h, गळतीसह 8h", rightLatex: "\\text{गळती}=24\\text{h}" },
        { id: "twp7", left: "नळ +12h, गळती −24h", rightLatex: "\\text{भरेल}=24\\text{h}" },
        { id: "twp8", left: "A=10d, B=15d (आलटून)", rightLatex: "12\\text{ दिवस}" },
      ],
    },
  ],
};
