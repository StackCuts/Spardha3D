import type { ChapterExamNote } from "@/lib/notes/types";

export const BUDDHIMATTA_EXAM_NOTES: ChapterExamNote[] = [
  {
    chapterId: "clock-calendar",
    bookId: "buddhimatta",
    chapterNumber: 5,
    title: {
      mr: "घड्याळ व दिनदर्शिका — कोन, आरसा, लीप व विषम दिवस",
      semi: "Clock & Calendar — Angle, Mirror, Leap Trap & Odd Days",
      en: "Clocks & Calendars — Angles, Reflections & Odd-Day Tricks",
    },
    weightageMarks: "2–4 Marks Sure-Shot",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी TCS व MPSC Combine मध्ये प्रत्येक पेपरमध्ये हमखास येणारा घटक",
      semi: "Repeated in almost every Police Bharti, Talathi TCS & MPSC Prelims paper",
      en: "Top high-frequency reasoning chapter across Police, Talathi & MPSC Prelims",
    },
    blueprintSummary: {
      mr: "घड्याळातील कोनासाठी |30H − 5.5M|, आरशासाठी 11:60 − T, तर कॅलेंडरसाठी 100/200/300/400 = 5/3/1/0 विषम दिवस नियम ५ सेकंदांत अचूक उत्तर देतो.",
      semi: "Memorize |30H − 5.5M| for clock angles, 11:60 − T for mirror time, and 5-3-1-0 odd days for exact calendar weekdays.",
      en: "Combine |30H − 5.5M| for hands, 11:60 − T for mirror time, and 5-3-1-0 century odd days for instant solutions.",
    },
    formulasAndShortcuts: [
      {
        id: "cc-angle",
        title: {
          mr: "दोन्ही काट्यांमधील कोन (Clock Angle Formula)",
          semi: "Angle Between Hour & Minute Hands",
          en: "Clock Hands Angle Formula",
        },
        latex: "\\theta = \\left|30H - \\frac{11}{2}M\\right| = |30H - 5.5M|",
        note: {
          mr: "उत्तर १८०° पेक्षा जास्त आल्यास लहान (आतील) कोनासाठी ३६०° मधून वजा करा.",
          semi: "If θ > 180°, compute 360° − θ to get the smaller interior angle.",
          en: "If θ exceeds 180°, subtract from 360° for the smaller angle.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "cc-mirror-water",
        title: {
          mr: "आरसा व जलप्रतिमा ट्रिक (Mirror & Water Time)",
          semi: "Vertical Mirror & Water Reflection Tricks",
          en: "Mirror & Water Clock Subtraction",
        },
        latex: "\\begin{gathered} \\text{Mirror} = 11{:}60 - T \\;\\; (23{:}60\\text{ at }12\\text{:}xx) \\\\ \\text{Water} = 18{:}30 - T \\;\\; (17{:}90\\text{ if }M>30) \\end{gathered}",
        note: {
          mr: "जलप्रतिमेमध्ये मिनिटे ३० पेक्षा जास्त असतील तर १८:३० ऐवजी १७:९० मधून वजा करा.",
          semi: "For Water image, use 17:90 − T whenever minutes M > 30.",
          en: "For Water time when M > 30, subtract from 17:90 instead of 18:30.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
      {
        id: "cc-overlaps",
        title: {
          mr: "१२ तास व २४ तासांतील संयोग (0°, 180°, 90°)",
          semi: "Coincide, Opposite & Right-Angle Counts",
          en: "Special Clock Hand Alignments",
        },
        latex: "\\begin{gathered} 12\\text{h: } 0^{\\circ}=11,\\; 180^{\\circ}=11,\\; 90^{\\circ}=22 \\\\ 24\\text{h: } 0^{\\circ}=22,\\; 180^{\\circ}=22,\\; 90^{\\circ}=44 \\end{gathered}",
        note: {
          mr: "११ ते १ मध्ये ०° फक्त १२ ला होतो आणि ५ ते ७ मध्ये १८०° फक्त ६ ला होतो.",
          semi: "0° misses 1 cycle between 11–1; 180° misses 1 cycle between 5–7.",
          en: "Hands overlap once every 65 5/11 minutes — giving 11 times in 12 hours.",
        },
        tag: "Concept",
        probability: "High",
      },
      {
        id: "cc-odd-days",
        title: {
          mr: "शतक विषम दिवस व कॅलेंडर पुनरावृत्ती नियम",
          semi: "Century Odd Days (5-3-1-0) & Calendar Repeat (+28/+6/+11)",
          en: "Century Odd Days & Calendar Repeat Shortcuts",
        },
        latex: "\\begin{gathered} 100\\text{y}=5,\\;200\\text{y}=3,\\;300\\text{y}=1,\\;400\\text{y}=0 \\\\ \\text{Rem }0\\to+28,\\;1\\to+6,\\;2/3\\to+11 \\end{gathered}",
        note: {
          mr: "शतक वर्ष (१९००, २१००) लीप तपासण्यासाठी ४०० ने भाग जातो का ते पहा.",
          semi: "Century year (1900, 2100) is Leap ONLY if divisible by 400.",
          en: "Century years ending in 00 must divide by 400 to count as leap years.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "cc-m1",
        wrong: {
          mr: "३ वाजून १५ मिनिटांनी तास काटा ३ वर व मिनिट काटा ३ वर मानून कोन ०° काढणे",
          semi: "Assuming angle is 0° at 3:15 because both seem to point at 3",
          en: "Marking 0° at 3:15, 6:30, or 9:45",
        },
        right: {
          mr: "१५ मिनिटांत तास काटा ७.५° पुढे सरकतो! नेहमी |30H − 5.5M| = |90 − 82.5| = 7.5° सूत्र वापरा.",
          semi: "Hour hand shifts 0.5° per minute → at 3:15 angle is |90 − 82.5| = 7.5°!",
          en: "Always compute |30H − 5.5M|; at 3:15 it equals 7.5°.",
        },
      },
      {
        id: "cc-m2",
        wrong: {
          mr: "१९०० ला ४ ने भाग जातो म्हणून १९०० हे लीप वर्ष मानणे",
          semi: "Treating 1900 or 2100 as Leap Years since they divide by 4",
          en: "Treating century year 1900 as a Leap Year (÷ 4)",
        },
        right: {
          mr: "शतक वर्ष (शेवटी 00) फक्त ४०० ने भाग गेल्यासच लीप असते (२००० लीप, १९०० साधे वर्ष!).",
          semi: "Divide century years by 400: 1900 % 400 ≠ 0 (Ordinary), 2000 % 400 = 0 (Leap).",
          en: "Divide century years by 400: 1900 is Ordinary (28 days in Feb).",
        },
      },
      {
        id: "cc-m3",
        wrong: {
          mr: "१२:४० ची आरसा प्रतिमा काढताना ११:६० मधून थेट वजा करण्याचा प्रयत्न करणे",
          semi: "Subtracting 12:40 directly from 11:60 and getting negative hours",
          en: "Using 11:60 − 12:40 directly for 12:xx times",
        },
        right: {
          mr: "१२ वाजल्यावर १२ म्हणजे ०० मानून ११:६० − ०:४० = ११:२० (किंवा २३:६० − १२:४० = ११:२०) काढा.",
          semi: "For 12:xx, use 23:60 − 12:40 = 11:20 (treat 12 as 00).",
          en: "Subtract from 23:60 whenever time is between 12:00 and 12:59.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "cc-ex1",
        marksLabel: { mr: "पोलीस भरती टाइप", semi: "Police Bharti Type", en: "Police Bharti Type" },
        question: {
          mr: "घड्याळात ७ वाजून २० मिनिटे झाली असताना दोन्ही काट्यांमध्ये किती अंशाचा कोन असेल?",
          semi: "७:२० वाजता घड्याळाच्या तास व मिनिट काट्यात किती अंशाचा कोन होईल?",
          en: "Find the angle between the hour and minute hands at 7:20.",
        },
        steps: [
          {
            text: {
              mr: "पद्धत १ (बेसिक मांडणी): तास काटा ७ वरून पुढे = 7×30 + 20×0.5 = 220°. मिनिट काटा = 20×6 = 120°.",
              semi: "Method 1 (Basic): Hour hand = 210° + 10° = 220°; Minute hand = 20 × 6° = 120°.",
              en: "Method 1 (Basic): Hour hand position = 220°, Minute hand = 120°.",
            },
          },
          {
            text: {
              mr: "पद्धत २ (सूत्र ट्रिक): θ = |30(7) − 5.5(20)| = |210 − 110| = 100°.",
              semi: "Method 2 (Shortcut): θ = |30(7) − 5.5(20)| = |210 − 110| = 100°.",
              en: "Method 2 (Shortcut): |30(7) − 5.5(20)| = |210 − 110| = 100°.",
            },
            latex: "|210 - 110| = 100^{\\circ}",
          },
        ],
        finalAnswer: { mr: "१००°", semi: "100°", en: "100°" },
      },
      {
        id: "cc-ex2",
        marksLabel: { mr: "तलाठी TCS टाइप", semi: "Talathi TCS Type", en: "Talathi TCS Type" },
        question: {
          mr: "जर २ ऑक्टोबर २००१ रोजी मंगळवार होता, तर २ ऑक्टोबर २००५ रोजी कोणता वार असेल?",
          semi: "2 Oct 2001 = मंगळवार, तर 2 Oct 2005 रोजी कोणता वार असेल?",
          en: "If 2 October 2001 was Tuesday, what day was 2 October 2005?",
        },
        steps: [
          {
            text: {
              mr: "पद्धत १ (बेसिक): २००२ (+१), २००३ (+१), २००४ लीप असल्यामुळे फेब्रुवारी २९ पार होतो म्हणून (+२), २००५ (+१).",
              semi: "Method 1 (Basic): 2002(+1), 2003(+1), 2004(+2 since Feb 29 lies between), 2005(+1).",
              en: "Method 1: Add +1 for normal years 2002, 2003, 2005 and +2 for leap year 2004.",
            },
          },
          {
            text: {
              mr: "पद्धत २ (विषम दिवस बेरीज): १ + १ + २ + १ = ५ दिवस पुढे. मंगळवार + ५ = रविवार!",
              semi: "Method 2 (Odd-Days): 1 + 1 + 2 + 1 = +5 days → Tuesday + 5 = Sunday!",
              en: "Method 2: Total +5 odd days → Tuesday + 5 = Sunday!",
            },
          },
        ],
        finalAnswer: { mr: "रविवार (Sunday)", semi: "रविवार (Sunday)", en: "Sunday" },
      },
      {
        id: "cc-ex3",
        marksLabel: { mr: "MPSC Combine टाइप", semi: "MPSC Combine Type", en: "MPSC Combine Type" },
        question: {
          mr: "१५ ऑगस्ट १९४७ रोजी कोणता वार होता?",
          semi: "15 August 1947 रोजी कोणता वार होता ते काढा.",
          en: "What day of the week was 15 August 1947?",
        },
        steps: [
          {
            text: {
              mr: "पूर्ण वर्षे १९४६ = १६००(०) + ३००(१) + ४६ वर्षे [११ लीप + ३५ साधे = ५७ ≡ १ विषम दिवस]. एकूण वर्षे = २.",
              semi: "Completed 1946 yrs = 1600(0) + 300(1) + 46 yrs (11L + 35O = 57 ≡ 1) → 2 odd days.",
              en: "Completed 1946 yrs give 0 + 1 + 1 = 2 odd days.",
            },
          },
          {
            text: {
              mr: "१९४७ चे महिने Jan..Jul (३+०+३+२+३+२+३ = १६ ≡ २) + १५ ऑगस्ट (१५ ≡ १) ⇒ एकूण = २ + २ + १ = ५ ≡ शुक्रवार!",
              semi: "Jan–Jul 1947 (16 ≡ 2) + 15 Aug (1) ⇒ Total = 2 + 2 + 1 = 5 (Friday)!",
              en: "Jan–Jul (2) + 15 Aug (1) + 2 = 5 odd days ⇒ Friday!",
            },
            latex: "0 + 1 + 1 + 2 + 1 = 5 \\implies \\text{Friday}",
          },
        ],
        finalAnswer: { mr: "शुक्रवार (Friday)", semi: "शुक्रवार (Friday)", en: "Friday" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/clock-calendar/",
  },
  {
    chapterId: "cubes-dice",
    bookId: "buddhimatta",
    chapterNumber: 7,
    title: {
      mr: "ठोकळे व फासे — मानक, सामान्य व कापलेले घन",
      semi: "3D Cubes & Dice — Standard, Open Net & Painted Cuts",
      en: "Cubes & Dice — Opposite Faces, Nets & Painted Cuts",
    },
    weightageMarks: "2–4 Marks High-Scoring",
    examProbabilityLabel: {
      mr: "पोलीस भरती, तलाठी व MPSC Combine मध्ये निश्चित येणारे प्रश्न",
      semi: "Sure-shot visual topic in Police Bharti, TCS & MPSC Prelims",
      en: "High-frequency visual reasoning chapter across all Maharashtra exams",
    },
    blueprintSummary: {
      mr: "एकाच फाश्याच्या दोन स्थितींमध्ये १ अंक समान असेल, तर घड्याळाच्या काट्याच्या दिशेने (Clockwise) फिरवून ३ ही विरुद्ध जोड्या ५ सेकंदांत निघतात.",
      semi: "One common face between two dice views? Rotate clockwise from that face to get all opposite pairs in 5 seconds.",
      en: "With 1 common face in two views, list numbers clockwise from the common face to match all opposites.",
    },
    formulasAndShortcuts: [
      {
        id: "cd-standard",
        title: {
          mr: "मानक फासा नियम (Standard Dice)",
          semi: "Standard Dice Opposite Sum Rule",
          en: "Standard Dice Sum Rule",
        },
        latex: "\\text{Top} + \\text{Bottom} = 7 \\quad (1\\leftrightarrow6,\\; 2\\leftrightarrow5,\\; 3\\leftrightarrow4)",
        note: {
          mr: "शेजारील कोणत्याही दोन अंकांची बेरीज ७ नसेल, तर तो मानक फासा असतो.",
          semi: "If no two adjacent visible faces add up to 7, it is a Standard Dice.",
          en: "If no pair of adjacent faces sums to 7, opposite faces always sum to 7.",
        },
        tag: "Formula",
        probability: "Sure-Shot",
      },
      {
        id: "cd-cuts",
        title: {
          mr: "रंगीत घन कापण्याचे सूत्र (n × n × n)",
          semi: "Painted Cube Cut Formulas (Side split n)",
          en: "Painted Cube Cut Formulas",
        },
        latex: "3\\text{-face} = 8,\\quad 2\\text{-face} = 12(n-2),\\quad 1\\text{-face} = 6(n-2)^2,\\quad 0\\text{-face} = (n-2)^3",
        note: {
          mr: "३ बाजू रंगलेले नेहमी कोपरे म्हणजे ८ च असतात! n = मोठ्या बाजूची लांबी ÷ लहान बाजूची लांबी.",
          semi: "3-face painted is always 8 corners! n = Big side / Small cut side.",
          en: "3-face painted cubes are always the 8 corners; inner colorless cubes = (n−2)³.",
        },
        tag: "Shortcut",
        probability: "Sure-Shot",
      },
    ],
    theorems: [],
    commonMistakes: [
      {
        id: "cd-m1",
        wrong: {
          mr: "प्रत्येक फाश्यावर ४ च्या विरुद्ध ३ च मानून चालणे",
          semi: "Assuming 4 is always opposite 3 on every dice question",
          en: "Assuming Standard Dice (7 − x) on General Dice problems",
        },
        right: {
          mr: "आधी शेजारील अंकांची बेरीज ७ होते का तपासा (उदा. 4 आणि 3 शेजारी असतील तर तो सामान्य फासा आहे!).",
          semi: "First check if adjacent faces sum to 7 — if yes, apply Clockwise / Common-Face rule!",
          en: "First verify adjacent sums; if any two adjacent visible faces sum to 7, use Common-Face rule.",
        },
      },
    ],
    solvedExamples: [
      {
        id: "cd-ex1",
        marksLabel: { mr: "MPSC / पोलीस भरती टाइप", semi: "MPSC / Police Type", en: "MPSC / Police Type" },
        question: {
          mr: "४ सेमी बाजू असलेल्या एका रंगीत घनापासून १ सेमी बाजूचे छोटे घन कापल्यास, एकाही बाजूला रंग नसलेले किती छोटे घन मिळतील?",
          semi: "4 cm चा रंगीत घन 1 cm च्या छोट्या घनांमध्ये कापल्यास, रंग नसलेले (0-face) किती घन मिळतील?",
          en: "A 4 cm painted cube is cut into 1 cm small cubes. How many small cubes have 0 painted faces?",
        },
        steps: [
          {
            text: {
              mr: "पद्धत १ (बेसिक मांडणी): n = 4 ÷ 1 = 4. रंग नसलेले घन फक्त अगदी मधल्या गाभ्यात (n−2)³ आकारात असतात.",
              semi: "Method 1 (Basic): n = 4 ÷ 1 = 4. Unpainted cubes lie strictly inside the core.",
              en: "Method 1 (Basic): n = 4/1 = 4. Unpainted cubes form the inner core of size (n−2).",
            },
          },
          {
            text: {
              mr: "पद्धत २ (सूत्र ट्रिक): 0-face = (n − 2)³ = (4 − 2)³ = 2³ = 8 छोटे घन.",
              semi: "Method 2 (Shortcut): (n − 2)³ = (4 − 2)³ = 2³ = 8 cubes.",
              en: "Method 2 (Shortcut): (n − 2)³ = 2³ = 8 cubes.",
            },
          },
        ],
        finalAnswer: { mr: "८ छोटे घन", semi: "8 Small Cubes", en: "8 Small Cubes" },
      },
    ],
    chapterHubHref: "/books/buddhimatta/cubes-dice/",
  },
];
