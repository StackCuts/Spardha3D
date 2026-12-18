import type { PyqPaper } from "@/lib/pyqs/types";

export const MPSC_2024_SAMPLE: PyqPaper = {
  id: "mpsc-2024-sample",
  year: 2024,
  session: {
    mr: "MPSC Combine सॅम्पल (गट-ब व क लॉजिक)",
    semi: "MPSC Combine Prelims Starter Set (Demo)",
    en: "MPSC Combine Group B & C Starter Set (Demo)",
  },
  examDate: "Starter Demo Pack",
  subject: "mpsc",
  paperCode: "MPSC Group B/C Pattern • 4 Qs Demo (Basic + 15s Trick)",
  durationMinutes: 10,
  maxMarks: 4,
  highlights: {
    mr: "काळ-काम (LCM पद्धत), सलग शेकडेवारी बदल, संख्या मालिका आणि दिशा-पायथागोरस — बेसिक व शॉर्टकटसह",
    semi: "Time-Work LCM, Successive %, Series & Direction Triplets — Basic + Shortcut",
    en: "MPSC-level Arithmetic & Reasoning with Dual Solutions (Zero Base + Exam Trick)",
  },
  boardNotes: [
    {
      mr: "हा फ्री डेमो सेट आहे — पुढच्या टप्प्यात तुमचे अधिकृत MPSC Combine पेपर PDFs जोडले जातील.",
      semi: "Free Starter Demo Set — Official MPSC Prelims PYQs will be added next.",
      en: "Free Starter Demo Set — Official MPSC Prelims papers will expand this vault.",
    },
  ],
  sections: [
    {
      id: "sec1",
      shortNav: "भाग १",
      title: {
        mr: "१. MPSC संयुक्त पूर्व सराव प्रश्न (गणित + बुद्धिमत्ता)",
        semi: "1. MPSC Combine Starter Questions (Maths + Reasoning)",
        en: "1. MPSC Combine Starter Questions (Arithmetic + Reasoning)",
      },
      totalMarks: 4,
      attemptRule: "4/4",
      questions: [
        {
          id: "mpsc-demo-q1",
          label: "(1)",
          marks: 1,
          chapterRef: {
            mr: "अंकगणित • काळ व काम (Time & Work)",
            semi: "Ankganit • Time & Work",
            en: "Arithmetic • Time & Work",
          },
          type: "mcq",
          prompt: {
            mr: "A आणि B मिळून एक काम १२ दिवसांत पूर्ण करतात. एकटा A तेच काम २० दिवसांत करतो, तर एकटा B ते काम किती दिवसांत पूर्ण करेल?",
            semi: "A व B मिळून एक काम 12 दिवसांत करतात. एकटा A ते 20 दिवसांत करतो, तर B एकटा ते काम किती दिवसांत करेल?",
            en: "A and B together can finish a work in 12 days. A alone finishes it in 20 days. In how many days can B alone finish it?",
          },
          options: [
            { label: "A", text: { mr: "२४ दिवस", semi: "24 Days", en: "24 Days" } },
            { label: "B", text: { mr: "२८ दिवस", semi: "28 Days", en: "28 Days" } },
            { label: "C", text: { mr: "३० दिवस", semi: "30 Days", en: "30 Days" } },
            { label: "D", text: { mr: "३२ दिवस", semi: "32 Days", en: "32 Days" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "पद्धत १ (LCM टोटल वर्क): १२ व २० चा ल.सा.वी. = ६० युनिट काम. (A+B) ची क्षमता = ६०/१२ = ५ युनिट/दिवस; A ची क्षमता = ६०/२० = ३ युनिट/दिवस. म्हणून B = ५ − ३ = २ युनिट/दिवस. दिवस = ६० / २ = ३० दिवस.",
              semi: "Method 1 (LCM Units): Total = LCM(12,20) = 60. (A+B)=5/day, A=3/day ⇒ B=2/day ⇒ 60/2 = 30 days.",
              en: "Method 1 (LCM): Total = 60 units. (A+B)=5/day, A=3/day ⇒ B=2/day ⇒ 60/2 = 30 days.",
            },
            {
              mr: "पद्धत २ (शॉर्टकट सूत्र): (x × y) / (y − x) = (१२ × २०) / (२० − १२) = २४० / ८ = ३० दिवस.",
              semi: "Method 2 (Shortcut): (12 × 20) / (20 − 12) = 240 / 8 = 30 days.",
              en: "Method 2 (Shortcut): xy/(y−x) = (12 × 20) / (20 − 12) = 30 days.",
            },
          ],
          finalAnswer: {
            mr: "(C) ३० दिवस",
            semi: "(C) 30 Days",
            en: "(C) 30 Days",
          },
          markingScheme: {
            mr: "१ गुण अचूक पर्यायासाठी",
            semi: "1 mark for correct option",
            en: "1 mark for correct option",
          },
        },
        {
          id: "mpsc-demo-q2",
          label: "(2)",
          marks: 1,
          chapterRef: {
            mr: "अंकगणित • शेकडेवारी / नफा-तोटा",
            semi: "Ankganit • Successive % Change",
            en: "Arithmetic • Successive % Change",
          },
          type: "mcq",
          prompt: {
            mr: "एका वस्तूची किंमत प्रथम २०% ने वाढवली आणि नंतर २०% ने कमी केली, तर मूळ किमतीत एकूण किती टक्के बदल होईल?",
            semi: "एका वस्तूची किंमत आधी 20% वाढवली व नंतर 20% कमी केली, तर एकूण किती % बदल होईल?",
            en: "The price of an item is increased by 20% and then decreased by 20%. Find the net percentage change.",
          },
          options: [
            { label: "A", text: { mr: "बदल नाही (०%)", semi: "No Change (0%)", en: "No Change (0%)" } },
            { label: "B", text: { mr: "४% घट", semi: "4% Decrease", en: "4% Decrease" } },
            { label: "C", text: { mr: "४% वाढ", semi: "4% Increase", en: "4% Increase" } },
            { label: "D", text: { mr: "२% घट", semi: "2% Decrease", en: "2% Decrease" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "पद्धत १ (१०० मानून बेसिक): मूळ किंमत ₹१०० मानू. २०% वाढ झाल्यावर = ₹१२०. आता १२० वर २०% घट म्हणजे १२० × ०.२ = ₹२४ कमी ⇒ नवी किंमत = १२० − २४ = ₹९६. म्हणून १०० − ९६ = ४% घट.",
              semi: "Method 1 (Base 100): 100 → +20% = 120 → −20% of 120 (24) = 96 ⇒ 4% Decrease.",
              en: "Method 1 (Base 100): 100 → +20% = 120 → −20% (24) = 96 ⇒ 4% Decrease.",
            },
            {
              mr: "पद्धत २ (५-सेकंद ट्रिक): समान x% वाढ व x% घट असल्यास नेहमी (x² / 100)% घट होते. इथे 20² / 100 = 400 / 100 = 4% घट!",
              semi: "Method 2 (5s Trick): Equal +x% and −x% always gives x²/100 % loss = 400/100 = 4% Decrease.",
              en: "Method 2 (5s Trick): Always x²/100 % decrease = 20²/100 = 4% Decrease.",
            },
          ],
          finalAnswer: {
            mr: "(B) ४% घट",
            semi: "(B) 4% Decrease",
            en: "(B) 4% Decrease",
          },
          markingScheme: {
            mr: "१ गुण अचूक पर्यायासाठी",
            semi: "1 mark for correct option",
            en: "1 mark for correct option",
          },
        },
        {
          id: "mpsc-demo-q3",
          label: "(3)",
          marks: 1,
          chapterRef: {
            mr: "बुद्धिमत्ता • संख्या मालिका (Series)",
            semi: "Buddhimatta • Number Series",
            en: "Reasoning • Number Series",
          },
          type: "mcq",
          prompt: {
            mr: "संख्या मालिका पूर्ण करा: ३, ७, १५, ३१, ६३, ?",
            semi: "मालिका पूर्ण करा: 3, 7, 15, 31, 63, ?",
            en: "Complete the number series: 3, 7, 15, 31, 63, ?",
          },
          options: [
            { label: "A", text: { mr: "९५", semi: "95", en: "95" } },
            { label: "B", text: { mr: "१२५", semi: "125", en: "125" } },
            { label: "C", text: { mr: "१२७", semi: "127", en: "127" } },
            { label: "D", text: { mr: "१३१", semi: "131", en: "131" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "पद्धत १ (फरकाची पद्धत): प्रत्येक दोन संख्यांतील फरक दुप्पट होत आहे: +4, +8, +16, +32 ⇒ पुढचा फरक +64. म्हणून 63 + 64 = 127.",
              semi: "Method 1 (Differences): +4, +8, +16, +32 ⇒ next +64 ⇒ 63 + 64 = 127.",
              en: "Method 1 (Differences): Differences double (+4, +8, +16, +32, +64). 63 + 64 = 127.",
            },
            {
              mr: "पद्धत २ (×2 + 1 नियम): 3×2+1=7, 7×2+1=15, ..., 63×2+1 = 127.",
              semi: "Method 2 (×2 + 1 Rule): 63 × 2 + 1 = 127.",
              en: "Method 2 (×2 + 1 Rule): 63 × 2 + 1 = 127.",
            },
          ],
          finalAnswer: {
            mr: "(C) १२७",
            semi: "(C) 127",
            en: "(C) 127",
          },
          markingScheme: {
            mr: "१ गुण अचूक पर्यायासाठी",
            semi: "1 mark for correct option",
            en: "1 mark for correct option",
          },
        },
        {
          id: "mpsc-demo-q4",
          label: "(4)",
          marks: 1,
          chapterRef: {
            mr: "बुद्धिमत्ता • दिशा व अंतर",
            semi: "Buddhimatta • Direction Sense",
            en: "Reasoning • Direction Sense",
          },
          type: "mcq",
          prompt: {
            mr: "राजू दक्षिणेकडे ४ किमी चालला, नंतर डावीकडे वळून ३ किमी चालला, तर तो मूळ स्थानापासून किती किमी अंतरावर आहे?",
            semi: "राजू दक्षिणेकडे 4 km चालला व डावीकडे वळून 3 km चालला, तर तो मूळ स्थानापासून किती km वर आहे?",
            en: "Raju walked 4 km South, then turned left and walked 3 km. How far is he from his starting point?",
          },
          options: [
            { label: "A", text: { mr: "५ किमी", semi: "5 km", en: "5 km" } },
            { label: "B", text: { mr: "७ किमी", semi: "7 km", en: "7 km" } },
            { label: "C", text: { mr: "६ किमी", semi: "6 km", en: "6 km" } },
            { label: "D", text: { mr: "४ किमी", semi: "4 km", en: "4 km" } },
          ],
          correctOption: "A",
          solutionSteps: [
            {
              mr: "पद्धत १ (पायथागोरस प्रमेय): ९०° काटकोन त्रिकोण तयार होतो. सरळ अंतर = √(4² + 3²) = √(16 + 9) = √25 = 5 किमी.",
              semi: "Method 1 (Pythagoras): Shortest distance = √(4² + 3²) = √25 = 5 km.",
              en: "Method 1 (Pythagoras): Hypotenuse = √(4² + 3²) = √25 = 5 km.",
            },
            {
              mr: "पद्धत २ (पायथागोरस त्रिकुट): (3, 4, 5) हे सर्वात प्रसिद्ध त्रिकुट आहे — पेन न उचलता थेट ५ किमी उत्तर!",
              semi: "Method 2 (Triplet Trick): Remember (3, 4, 5) triplet ⇒ instant 5 km!",
              en: "Method 2 (Triplet): Classic (3, 4, 5) triplet gives 5 km instantly.",
            },
          ],
          finalAnswer: {
            mr: "(A) ५ किमी",
            semi: "(A) 5 km",
            en: "(A) 5 km",
          },
          markingScheme: {
            mr: "१ गुण अचूक पर्यायासाठी",
            semi: "1 mark for correct option",
            en: "1 mark for correct option",
          },
        },
      ],
    },
  ],
};
