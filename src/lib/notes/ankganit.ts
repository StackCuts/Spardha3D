import type { ChapterExamNote } from "@/lib/notes/types";

export const ANKGANIT_EXAM_NOTES: ChapterExamNote[] = [
  {
    chapterId: "foundation-math",
    bookId: "ankganit",
    chapterNumber: 1,
    title: {
      mr: "पायाभूत गणित — कसोट्या, वर्ग-घन व BODMAS",
      semi: "Foundation Math — Divisibility, Squares & BODMAS",
      en: "Foundation Math — Divisibility Tests, Squares & BODMAS",
    },
    weightageMarks: "Foundation + 2–4 Qs Direct",
    examProbabilityLabel: {
      mr: "पोलीस भरती व सरळसेवा परीक्षांमध्ये वेग वाढवण्यासाठी १००% आवश्यक पाया",
      semi: "Essential speed base for Police Bharti, Talathi & MPSC Prelims",
      en: "High-frequency calculation speed base across Police, Talathi & MPSC",
    },
    blueprintSummary: {
      mr: "विभाज्यतेच्या कसोट्या (३, ४, ८, ९, ११) मुळे मोठे भागाकार पेन न वापरता २ सेकंदांत तपासता येतात.",
      semi: "Divisibility tests (3, 4, 8, 9, 11) help eliminate wrong MCQ options in 2 seconds.",
      en: "Use divisibility rules (3, 4, 8, 9, 11) to eliminate wrong options instantly.",
    },
    formulasAndShortcuts: [
      {
        id: "fm-div-3-9",
        title: {
          mr: "३ व ९ ची विभाज्यता कसोटी",
          semi: "Divisibility Rule of 3 & 9",
          en: "Divisibility Test of 3 & 9",
        },
        latex: "\\text{Sum of digits} \\div 9 \\implies \\text{Number} \\div 9",
        note: {
          mr: "संख्येतील सर्व अंकांची बेरीज ३ किंवा ९ च्या पटीत असल्यास संख्येला ३ किंवा ९ ने पूर्ण भाग जातो.",
          semi: "If sum of all digits is divisible by 3 or 9, the full number is divisible.",
          en: "Sum all digits; if that sum is a multiple of 3 (or 9), the number is divisible.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "fm-div-11",
        title: {
          mr: "११ ची विभाज्यता कसोटी",
          semi: "Divisibility Rule of 11",
          en: "Divisibility Test of 11",
        },
        latex: "|(\\text{Sum of Odd Pos}) - (\\text{Sum of Even Pos})| = 0 \\text{ or } 11k",
        note: {
          mr: "विषम व सम स्थानांवरील अंकांच्या बेरजेतील फरक ० किंवा ११ च्या पटीत हवा (उदा. 1331 → (1+3)-(3+1)=0).",
          semi: "Difference of alternating digit sums must be 0 or 11, 22... (e.g. 1331).",
          en: "Difference between sums of alternate digits is 0 or a multiple of 11.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "fm-bodmas",
        title: {
          mr: "VBODMAS क्रम नियम",
          semi: "VBODMAS Priority Order",
          en: "VBODMAS Operation Order",
        },
        latex: "\\text{Vinculum} \\to () \\to \\text{Of} \\to \\div \\to \\times \\to + \\to -",
        note: {
          mr: "‘चे’ (Of) हे नेहमी भागाकार (÷) आणि गुणाकार (×) याआधी सोडवावे.",
          semi: "Solve Bar (Vinculum), Brackets, and 'Of' strictly before ÷ and ×.",
          en: "'Of' has higher priority than division (÷) and multiplication (×).",
        },
        tag: "Concept",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "fm-m1",
        wrong: {
          mr: "60 ÷ 5 × 2 मध्ये आधी 5 × 2 = 10 करून 60 ÷ 10 = 6 काढणे",
          semi: "Doing 5 × 2 = 10 first in 60 ÷ 5 × 2 to get 6",
          en: "Evaluating 5 × 2 before 60 ÷ 5 in 60 ÷ 5 × 2",
        },
        right: {
          mr: "÷ आणि × यांचा स्तर समान असल्याने डावीकडून उजवीकडे सोडवा: (60 ÷ 5) × 2 = 12 × 2 = 24",
          semi: "Solve ÷ and × strictly left-to-right: (60 ÷ 5) × 2 = 24",
          en: "÷ and × share equal priority, so evaluate left-to-right: (60 ÷ 5) × 2 = 24",
        },
      },
    ],
    solvedExamples: [
      {
        id: "fm-ex1",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "जर 45*2 या संख्येला ९ ने पूर्ण भाग जात असेल, तर * च्या जागी कोणता अंक येईल?",
          semi: "जर 45*2 ला 9 ने पूर्ण भाग जात असेल, तर * = ?",
          en: "If 45*2 is completely divisible by 9, find the digit *.",
        },
        steps: [
          {
            text: {
              mr: "पद्धत १ (बेसिक): अंकांची बेरीज = 4 + 5 + * + 2 = 11 + *.",
              semi: "Method 1 (Basic): Sum of digits = 4 + 5 + * + 2 = 11 + *.",
              en: "Method 1 (Basic): Sum = 4 + 5 + * + 2 = 11 + *.",
            },
          },
          {
            text: {
              mr: "पद्धत २ (शॉर्टकट): ११ नंतर ९ च्या पाढ्यात येणारी पुढची संख्या १८ आहे ⇒ १८ − ११ = ७.",
              semi: "Method 2 (Shortcut): Next multiple of 9 after 11 is 18 ⇒ 18 − 11 = 7.",
              en: "Method 2 (Shortcut): Next multiple of 9 is 18 ⇒ 18 − 11 = 7.",
            },
          },
        ],
        finalAnswer: { mr: "* = ७", semi: "* = 7", en: "* = 7" },
      },
    ],
    chapterHubHref: "/books/ankganit/foundation-math/",
  },
  {
    chapterId: "speed-trains",
    bookId: "ankganit",
    chapterNumber: 13,
    title: {
      mr: "वेग, वेळ, अंतर — रेल्वे व बोट-प्रवाह",
      semi: "Speed, Distance, Trains & Boats — Formula Notes",
      en: "Speed, Time, Distance, Trains & Boats",
    },
    weightageMarks: "3–5 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये सर्वाधिक गुण देणारा घटक",
      semi: "Must-score chapter across Police Bharti, Talathi & MPSC Prelims",
      en: "High-weightage arithmetic topic across all Maharashtra exams",
    },
    blueprintSummary: {
      mr: "५/१८ रूपांतरण, रेल्वे + पूल लांबीची बेरीज आणि विरुद्ध (v₁+v₂) vs समान (v₁−v₂) सापेक्ष वेग या ३ सूत्रांवर ९०% प्रश्न सुटतात.",
      semi: "90% of questions solve via 5/18 unit conversion, L₁ + L₂ train crossing, and relative speed rules.",
      en: "Master 5/18 conversion, L₁+L₂ distance addition, and relative speed to solve 90% of sums in 15s.",
    },
    formulasAndShortcuts: [
      {
        id: "st-conv",
        title: {
          mr: "एकक रूपांतरण व सरासरी वेग (समान अंतर)",
          semi: "km/h ↔ m/s Rule & Harmonic Avg Speed",
          en: "Unit Conversion & Equal-Distance Avg Speed",
        },
        latex: "\\begin{gathered} \\text{km/h}\\times\\frac{5}{18} = \\text{m/s},\\quad \\text{m/s}\\times\\frac{18}{5} = \\text{km/h} \\\\ V_{\\text{avg}} = \\frac{2xy}{x+y} \\;\\; (\\text{NOT } \\frac{x+y}{2}) \\end{gathered}",
        note: {
          mr: "१८ = ५, ३६ = १०, ५४ = १५, ७२ = २०, ९० = २५, १०८ = ३० m/s तोंडपाठ ठेवा.",
          semi: "Quick table: 18→5, 36→10, 54→15, 72→20, 90→25, 108→30 m/s.",
          en: "Multiples of 18 km/h equal exact multiples of 5 m/s.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "st-crossing",
        title: {
          mr: "रेल्वे पूल / सापेक्ष वेग ओलांडणे",
          semi: "Train Crossing Bridge & Relative Speed",
          en: "Train Crossing Platform & Two Trains",
        },
        latex: "\\begin{gathered} t = \\frac{L_1 + L_2}{v_{\\text{rel}}} \\\\ \\text{Opposite: } v_1+v_2,\\quad \\text{Same: } |v_1-v_2| \\end{gathered}",
        note: {
          mr: "खांब/झाड/स्थिर माणूस असल्यास L₂ = ० घ्या; समान दिशेतही लांबी नेहमी बेरीज (L₁+L₂) करा!",
          semi: "Pole/Tree: L₂ = 0. Train lengths ALWAYS add (L₁ + L₂) even in same direction!",
          en: "Set L₂ = 0 for poles; lengths always add in both opposite and same direction.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "st-boats",
        title: {
          mr: "बोट व प्रवाह (Downstream / Upstream)",
          semi: "Boats & Streams Short Formulas",
          en: "Boats & River Streams",
        },
        latex: "\\begin{gathered} D = x+y,\\quad U = x-y \\\\ x = \\frac{D+U}{2},\\quad y = \\frac{D-U}{2} \\end{gathered}",
        note: {
          mr: "x = संथ पाण्यात बोटीचा वेग, y = प्रवाहाचा वेग.",
          semi: "x = still water boat speed, y = river stream speed.",
          en: "Here x is still boat speed and y is stream speed.",
        },
        tag: "Formula",
        probability: "High",
      },
      {
        id: "st-late",
        title: {
          mr: "उशिरा / लवकर पोहोचण्याचे अंतर सूत्र",
          semi: "Early / Late Arrival Distance Trick",
          en: "Early / Late Travel Distance Shortcut",
        },
        latex: "\\text{Dist} = \\frac{v_1 \\cdot v_2}{|v_1 - v_2|} \\times \\Delta t\\text{ (hrs)}",
        note: {
          mr: "एकदा लवकर व एकदा उशिरा असल्यास दोन्ही मिनिटांची बेरीज (Δt) घ्या; दोन्हीकडे उशिरा असल्यास वजाबाकी घ्या.",
          semi: "Add minutes for Early+Late; subtract for Late+Late or Early+Early; divide Δt by 60 for hours.",
          en: "Add arrival shifts for Early+Late, subtract for same-side delays, and divide minutes by 60.",
        },
        tag: "Shortcut",
        probability: "High",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "st-m1",
        wrong: {
          mr: "३० आणि ६० km/h वेगाने जाऊन परत आल्यास सरासरी वेग (३०+६०)÷२ = ४५ km/h काढणे",
          semi: "Taking (30+60)/2 = 45 km/h for round-trip average speed",
          en: "Computing (x+y)/2 = 45 km/h instead of 2xy/(x+y)",
        },
        right: {
          mr: "समान अंतरासाठी नेहमी 2xy/(x+y) वापरा: (2×30×60)÷90 = 40 km/h!",
          semi: "Always use 2xy/(x+y) for equal distance = 40 km/h!",
          en: "Use 2×30×60 / (30+60) = 40 km/h.",
        },
      },
      {
        id: "st-m2",
        wrong: {
          mr: "१८० मी रेल्वेने २२० मी पूल ओलांडताना अंतर फक्त २२० मी घेणे",
          semi: "Using only bridge length (220m) instead of 180 + 220 = 400m",
          en: "Forgetting to add train length L₁ when crossing a bridge L₂",
        },
        right: {
          mr: "रेल्वेचा शेवटचा डबा पुलाबाहेर पडेपर्यंत अंतर = रेल्वे + पूल = १८० + २२० = ४०० मी घ्या.",
          semi: "Crossing completes only when tail exits bridge → Distance = 180 + 220 = 400m.",
          en: "Total distance = Train length + Bridge length = 400m.",
        },
      },
      {
        id: "st-m3",
        wrong: {
          mr: "समान दिशेत धावणाऱ्या दोन रेल्वेंसाठी लांबीची वजाबाकी (L₁ − L₂) करणे",
          semi: "Subtracting train lengths (L₁ − L₂) in same-direction overtaking",
          en: "Subtracting lengths in same-direction train questions",
        },
        right: {
          mr: "फक्त वेगांची वजाबाकी (v₁ − v₂) होते; दोन रेल्वेची लांबी L₁ + L₂ नेहमीच जोडली जाते!",
          semi: "Only speeds subtract (v₁ − v₂); lengths L₁ + L₂ ALWAYS add!",
          en: "Lengths L₁ + L₂ always add regardless of direction.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "st-ex1",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "१८० मीटर लांबीची रेल्वे ७२ km/h वेगाने २२० मीटर लांबीचा पूल किती सेकंदांत ओलांडेल?",
          semi: "180m train at 72 km/h crosses a 220m bridge in how many seconds?",
          en: "How many seconds will a 180m train at 72 km/h take to cross a 220m bridge?",
        },
        steps: [
          {
            text: {
              mr: "वेग रूपांतरण: 72 × 5/18 = 20 m/s.",
              semi: "Speed conversion: 72 × 5/18 = 20 m/s.",
              en: "Convert speed: 72 × 5/18 = 20 m/s.",
            },
          },
          {
            text: {
              mr: "एकूण अंतर = 180 + 220 = 400 मी ⇒ वेळ = 400 ÷ 20 = 20 सेकंद.",
              semi: "Distance = 180 + 220 = 400 m ⇒ Time = 400 / 20 = 20 sec.",
              en: "Total distance = 400 m ⇒ Time = 400 / 20 = 20 sec.",
            },
            latex: "t = \\frac{180+220}{20} = 20\\text{ s}",
          },
        ],
        finalAnswer: { mr: "२० सेकंद", semi: "20 Seconds", en: "20 Seconds" },
      },
      {
        id: "st-ex2",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "एक विद्यार्थी २० km/h वेगाने शाळेत गेल्यास १० मिनिटे उशिरा पोहोचतो; २४ km/h वेगाने गेल्यास ५ मिनिटे लवकर पोहोचतो. तर घरापासून शाळेचे अंतर किती?",
          semi: "At 20 km/h a student is 10 min late; at 24 km/h he is 5 min early. Distance?",
          en: "At 20 km/h a student arrives 10 min late; at 24 km/h, 5 min early. Find distance.",
        },
        steps: [
          {
            text: {
              mr: "एकदा उशिरा (10) व एकदा लवकर (5) ⇒ Δt = 10 + 5 = 15 मिनिटे = 15/60 = 1/4 तास.",
              semi: "Late + Early → Δt = 10 + 5 = 15 min = 1/4 hr.",
              en: "Opposite signs add: Δt = 10 + 5 = 15 min = 1/4 hr.",
            },
          },
          {
            text: {
              mr: "अंतर = [20 × 24 ÷ (24 − 20)] × 1/4 = (480 ÷ 4) × 1/4 = 120 × 1/4 = 30 किमी.",
              semi: "Dist = [20×24 / (24−20)] × 1/4 = 120 × 1/4 = 30 km.",
              en: "Dist = (20×24 / 4) × 1/4 = 30 km.",
            },
            latex: "D = \\frac{20\\times 24}{4}\\times\\frac{15}{60} = 30\\text{ km}",
          },
        ],
        finalAnswer: { mr: "३० किमी", semi: "30 km", en: "30 km" },
      },
      {
        id: "st-ex3",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "एक बोट प्रवाहाच्या दिशेने ३६ किमी अंतर ३ तासांत व प्रवाहाविरुद्ध तेवढेच अंतर ४.५ तासांत पार करते, तर संथ पाण्यात बोटीचा वेग किती?",
          semi: "Boat goes 36 km downstream in 3 hrs and 36 km upstream in 4.5 hrs. Boat speed?",
          en: "A boat covers 36 km downstream in 3 h and upstream in 4.5 h. Find still-water speed.",
        },
        steps: [
          {
            text: {
              mr: "प्रवाहासोबत D = 36 ÷ 3 = 12 km/h; प्रवाहाविरुद्ध U = 36 ÷ 4.5 = 8 km/h.",
              semi: "Downstream D = 36/3 = 12 km/h; Upstream U = 36/4.5 = 8 km/h.",
              en: "Downstream D = 12 km/h; Upstream U = 8 km/h.",
            },
          },
          {
            text: {
              mr: "संथ पाण्यात बोट x = (D + U) ÷ 2 = (12 + 8) ÷ 2 = 10 km/h.",
              semi: "Still boat x = (12 + 8)/2 = 10 km/h (and stream y = 2 km/h).",
              en: "Boat speed x = (12 + 8) / 2 = 10 km/h.",
            },
          },
        ],
        finalAnswer: { mr: "१० km/h", semi: "10 km/h", en: "10 km/h" },
      },
    ],
    chapterHubHref: "/books/ankganit/speed-trains/",
  },
];
