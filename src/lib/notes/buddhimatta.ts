import type { ChapterExamNote } from "@/lib/notes/types";

export const BUDDHIMATTA_EXAM_NOTES: ChapterExamNote[] = [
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
