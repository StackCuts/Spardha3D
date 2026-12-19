import type { PyqVaultEntry } from "@/lib/pyqs/types";

export interface PyqSectionScoreMeta {
  id: string;
  totalMarks: number;
  maxCountedQuestions?: number;
  attemptRule: string;
  questionIds: string[];
}

export interface PyqPaperScoreMeta {
  id: string;
  maxMarks: number;
  sections: PyqSectionScoreMeta[];
}

const PUNE_2026_ANKGANIT_IDS = Array.from(
  { length: 25 },
  (_, i) => `pune26-q${26 + i}`,
);
const PUNE_2026_BUDDHIMATTA_IDS = Array.from(
  { length: 25 },
  (_, i) => `pune26-q${51 + i}`,
);
const AKOLA_2026_ANKGANIT_IDS = Array.from(
  { length: 25 },
  (_, i) => `akola26-q${1 + i}`,
);
const AKOLA_2026_BUDDHIMATTA_IDS = Array.from(
  { length: 25 },
  (_, i) => `akola26-q${26 + i}`,
);
const AMRAVATI_2026_BUDDHIMATTA_IDS = Array.from(
  { length: 25 },
  (_, i) => `amravati26-q${26 + i}`,
);
const AMRAVATI_2026_ANKGANIT_IDS = Array.from(
  { length: 25 },
  (_, i) => `amravati26-q${76 + i}`,
);
const THANE_2026_ANKGANIT_IDS = [
  1, 2, 3, 4, 5, 6, 7, 19, 23, 24, 47, 62, 69, 73, 91, 92, 93, 95, 96, 97, 99, 100,
].map((n) => `thane26-q${n}`);
const THANE_2026_BUDDHIMATTA_IDS = [
  8, 9, 10, 11, 12, 13, 14, 15, 16, 49, 53, 58, 63, 64, 68, 89, 94, 98,
].map((n) => `thane26-q${n}`);
const NAVI_2026_ANKGANIT_IDS = Array.from(
  { length: 24 },
  (_, i) => `navi26-q${77 + i}`,
);
const NAVI_2026_BUDDHIMATTA_IDS = Array.from(
  { length: 25 },
  (_, i) => `navi26-q${1 + i}`,
);
const TALATHI_2023_A17_S1_ANKGANIT_IDS = [
  3, 7, 11, 13, 14, 15, 16, 18, 19, 20, 23, 24,
].map((n) => `t23a17s1-q${n}`);
const TALATHI_2023_A17_S1_BUDDHIMATTA_IDS = [
  1, 2, 4, 5, 6, 8, 9, 10, 12, 17, 21, 22, 25,
].map((n) => `t23a17s1-q${n}`);
const TALATHI_2023_A17_S2_ANKGANIT_IDS = [
  1, 2, 4, 5, 6, 7, 12, 14, 16, 20, 24, 25,
].map((n) => `t23a17s2-q${n}`);
const TALATHI_2023_A17_S2_BUDDHIMATTA_IDS = [
  3, 8, 9, 10, 11, 13, 15, 17, 18, 19, 21, 22, 23,
].map((n) => `t23a17s2-q${n}`);
const TALATHI_2023_A17_S3_ANKGANIT_IDS = [
  1, 3, 4, 5, 8, 11, 12, 17, 18, 19, 20, 25,
].map((n) => `t23a17s3-q${n}`);
const TALATHI_2023_A17_S3_BUDDHIMATTA_IDS = [
  2, 6, 7, 9, 10, 13, 14, 15, 16, 21, 22, 23, 24,
].map((n) => `t23a17s3-q${n}`);
const MPSC_2023_COMBINE_ANKGANIT_IDS = [
  81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 94,
].map((n) => `mpsc23-q${n}`);
const MPSC_2023_COMBINE_BUDDHIMATTA_IDS = [
  91, 92, 93, 95, 96, 97, 98, 99, 100,
].map((n) => `mpsc23-q${n}`);
const MPSC_2022_GROUPC_ANKGANIT_IDS = [
  87, 91, 94, 95, 96, 97, 99, 100,
].map((n) => `mpsc22c-q${n}`);
const MPSC_2022_GROUPC_BUDDHIMATTA_IDS = [
  86, 88, 89, 90, 92, 93, 98,
].map((n) => `mpsc22c-q${n}`);

export const SPARDHA_PYQ_VAULT: PyqVaultEntry[] = [
  {
    id: "police-2026-pune",
    year: 2026,
    subject: "police",
    session: {
      mr: "पुणे शहर पोलीस भरती (२२ मार्च २०२६ • संच B)",
      semi: "Pune City Police Bharti (22 Mar 2026 • Set B)",
      en: "Pune City Police Bharti 2024–25 (Held 22 Mar 2026 • Set B)",
    },
    paperCode: "Official Q.26–Q.75 • 50 Marks (Basic + 15s Trick)",
    maxMarks: 50,
    durationMinutes: 45,
    highlights: {
      mr: "अधिकृत पुणे शहर पेपरमधील सर्व ५० अंकगणित + बुद्धिमत्ता प्रश्न • संच B उत्तरतालिकेसह १००% पडताळणी",
      semi: "All 50 Arithmetic & Reasoning Qs from Pune City Paper • 100% Set B Verified",
      en: "Full 50 Qs (25 Maths + 25 Reasoning) with Dual Basic + Shortcut Solutions",
    },
    isLive: true,
  },
  {
    id: "police-2026-akola",
    year: 2026,
    subject: "police",
    session: {
      mr: "अकोला पोलीस भरती २०२४–२५ (संच C)",
      semi: "Akola Police Bharti 2024–25 (Set C)",
      en: "Akola Police Bharti 2024–25 (Set C)",
    },
    paperCode: "Official Q.1–Q.50 • 50 Marks (Revised Key + Dual Trick)",
    maxMarks: 50,
    durationMinutes: 45,
    highlights: {
      mr: "अधिकृत अकोला पोलीस पेपरमधील सर्व ५० अंकगणित + बुद्धिमत्ता प्रश्न • सुधारित संच C उत्तरतालिकेसह १००% पडताळणी",
      semi: "All 50 Arithmetic & Reasoning Qs from Akola Police • 100% Set C Revised Key Verified",
      en: "Full 50 Qs (Q.1–Q.50) verified against Akola Revised Answer Key with Dual Solutions",
    },
    isLive: true,
  },
  {
    id: "police-2026-amravati",
    year: 2026,
    subject: "police",
    session: {
      mr: "अमरावती ग्रामीण पोलीस भरती (१५ मार्च २०२६ • संच A)",
      semi: "Amravati Rural Police Bharti (15 Mar 2026 • Set A)",
      en: "Amravati Rural Police Bharti (15 Mar 2026 • Set A)",
    },
    paperCode: "Official Q.26–Q.50 & Q.76–Q.100 • 50 Marks (Basic + 15s Trick)",
    maxMarks: 50,
    durationMinutes: 45,
    highlights: {
      mr: "अमरावती ग्रामीण पेपरमधील सर्व ५० अंकगणित + बुद्धिमत्ता प्रश्न • संच A उत्तरतालिकेसह पडताळणी",
      semi: "All 50 Reasoning & Arithmetic Qs from Amravati Rural • Set A Verified",
      en: "Full 50 Qs (Q.26–Q.50 & Q.76–Q.100) from Official Set A with Dual Solutions",
    },
    isLive: true,
  },
  {
    id: "police-2026-thane",
    year: 2026,
    subject: "police",
    session: {
      mr: "ठाणे शहर पोलीस भरती (२९ मार्च २०२६ • संच D)",
      semi: "Thane City Police Bharti (29 Mar 2026 • Set D)",
      en: "Thane City Police Bharti (29 Mar 2026 • Set D)",
    },
    paperCode: "Official Set D • 40 Qs (40 Marks • Dual Trick)",
    maxMarks: 40,
    durationMinutes: 40,
    highlights: {
      mr: "ठाणे आयुक्तालय पेपरमधील सर्व ४० उपलब्ध अंकगणित + बुद्धिमत्ता प्रश्न • संच D उत्तरतालिकेसह पडताळणी",
      semi: "All 40 available Maths & Reasoning Qs from Thane City • Set D Verified",
      en: "40 Verified Maths & Reasoning Qs (Q.5 Bonus included; Page 9 omitted in source PDF)",
    },
    isLive: true,
  },
  {
    id: "police-2026-navimumbai",
    year: 2026,
    subject: "police",
    session: {
      mr: "नवी मुंबई पोलीस भरती (२०२६ • संच)",
      semi: "Navi Mumbai Police Bharti (2026)",
      en: "Navi Mumbai Police Bharti (2026)",
    },
    paperCode: "Official Paper • 49 Qs (49 Marks • Dual Trick)",
    maxMarks: 49,
    durationMinutes: 49,
    highlights: {
      mr: "नवी मुंबई पेपरमधील सर्व ४९ अंकगणित + बुद्धिमत्ता प्रश्न • ७ SVG आकृत्या व बेसिक-ट्रिक सोल्यूशन्ससह",
      semi: "All 49 Maths & Reasoning Qs from Navi Mumbai 2026 • 7 SVGs Verified",
      en: "49 Mathematically Verified Maths & Reasoning Qs with 7 custom SVGs",
    },
    isLive: true,
  },
  {
    id: "mpsc-2023-combine-prelims",
    year: 2023,
    subject: "mpsc",
    session: {
      mr: "MPSC संयुक्त गट-ब व गट-क पूर्व परीक्षा २०२३ (संच A)",
      semi: "MPSC Combine Group B & C Prelims 2023 (Set A)",
      en: "MPSC Non-Gazetted Group B & C Combined Prelims 2023 (Set A)",
    },
    paperCode: "Set A • Q.81–Q.100 (20 Marks • Final Key Verified)",
    maxMarks: 20,
    durationMinutes: 25,
    highlights: {
      mr: "३० एप्रिल २०२३ संयुक्त पूर्व परीक्षा (संच A) मधील सर्व २० अंकगणित व बुद्धिमत्ता प्रश्न • ७ जून २०२३ अंतिम उत्तरतालिकेसह १००% पडताळलेले",
      semi: "All 20 Math & Reasoning Qs (Q.81–Q.100, Set A) from 30 Apr 2023 Combine Prelims • 100% Final Key Verified",
      en: "Official 30 Apr 2023 Combine Group B & C Prelims (Q.81–Q.100) with Zero Base + 15s Tricks & 3 custom SVGs",
    },
    isLive: true,
  },
  {
    id: "mpsc-2022-groupc-prelims",
    year: 2022,
    subject: "mpsc",
    session: {
      mr: "MPSC गट-क सेवा संयुक्त पूर्व परीक्षा २०२२ (संच A)",
      semi: "MPSC Group C Services Combine Prelims 2022 (Set A)",
      en: "MPSC Maharashtra Group C Services Combined Prelims 2022 (Set A)",
    },
    paperCode: "Set A • Q.86–Q.100 (15 Marks • Final Key Verified)",
    maxMarks: 15,
    durationMinutes: 20,
    highlights: {
      mr: "५ नोव्हेंबर २०२२ गट-क संयुक्त पूर्व परीक्षा (संच A) मधील सर्व १५ अंकगणित व बुद्धिमत्ता प्रश्न (प्र. ८६–१००) • ५ डिसेंबर २०२२ अंतिम उत्तरतालिकेसह १००% पडताळलेले",
      semi: "All 15 Math & Reasoning Qs (Q.86–Q.100, Set A) from 05 Nov 2022 Group C Prelims • 100% Final Key Verified",
      en: "Official 05 Nov 2022 Group C Combine Prelims (Q.86–Q.100) with Zero Base + 15s Tricks",
    },
    isLive: true,
  },
  {
    id: "police-2024-sample",
    year: 2024,
    subject: "police",
    session: {
      mr: "पोलीस भरती मिनी सॅम्पल (४ प्रश्न)",
      semi: "Police Bharti Mini Starter (4 Qs)",
      en: "Police Bharti Mini Starter (4 Qs)",
    },
    paperCode: "Quick Demo • Basic + 15s Shortcut",
    maxMarks: 4,
    durationMinutes: 10,
    highlights: {
      mr: "शेकडेवारी, रेल्वे वेग, घड्याळ व मानक फासा — शून्य पाया + शॉर्टकट ट्रिकसह",
      semi: "Percentage, Trains, Clock & Standard Dice with Basic + 15s Trick",
      en: "Quick 4-question starter with Dual Solutions (Zero Base + Trick)",
    },
    isLive: true,
  },
  {
    id: "mpsc-2024-sample",
    year: 2024,
    subject: "mpsc",
    session: {
      mr: "MPSC संयुक्त गट-ब व क (फ्री डेमो सेट)",
      semi: "MPSC Combine Group B/C (Starter Set)",
      en: "MPSC Combine Group B & C (Starter Demo)",
    },
    paperCode: "MPSC Prelims • Basic + 15s Shortcut",
    maxMarks: 4,
    durationMinutes: 10,
    highlights: {
      mr: "काळ-काम (LCM), सलग शेकडेवारी, संख्या मालिका व दिशा-पायथागोरस",
      semi: "Time-Work LCM, Successive %, Number Series & Direction Triplets",
      en: "MPSC Combine Prelims Math & Reasoning with Dual Solutions",
    },
    isLive: true,
  },
  {
    id: "talathi-2023-aug17-s1",
    year: 2023,
    subject: "talathi",
    session: {
      mr: "तलाठी भरती २०२३ (१७ ऑगस्ट • शिफ्ट १ • TCS)",
      semi: "Talathi Bharti 2023 (17 Aug • Shift 1 • TCS)",
      en: "Maharashtra Talathi Bharti 2023 (17 Aug • Shift 1 • TCS)",
    },
    paperCode: "TCS Shift 1 • General Intelligence 25 Qs (50 Marks)",
    maxMarks: 50,
    durationMinutes: 30,
    highlights: {
      mr: "तलाठी २०२३ च्या पहिल्याच शिफ्टमधील (१७ ऑगस्ट, सकाळी ९ ते ११) सर्व २५ अंकगणित व बुद्धिमत्ता चाचणी प्रश्न (५० गुण) • अंतिम आक्षेप तालिकेसह १००% पडताळलेले",
      semi: "All 25 Arithmetic & Reasoning Qs (50 Marks) from 17 Aug 2023 Shift 1 • Verified with Final Objections Key",
      en: "Official 17 Aug 2023 Shift 1 (General Intelligence) • 25 Qs (50 Marks) verified with Objections PDF",
    },
    isLive: true,
  },
  {
    id: "talathi-2023-aug17-s2",
    year: 2023,
    subject: "talathi",
    session: {
      mr: "तलाठी भरती २०२३ (१७ ऑगस्ट • शिफ्ट २ • TCS)",
      semi: "Talathi Bharti 2023 (17 Aug • Shift 2 • TCS)",
      en: "Maharashtra Talathi Bharti 2023 (17 Aug • Shift 2 • TCS)",
    },
    paperCode: "TCS Shift 2 • General Intelligence 25 Qs (50 Marks)",
    maxMarks: 50,
    durationMinutes: 30,
    highlights: {
      mr: "तलाठी २०२३ च्या दुसऱ्या शिफ्टमधील (१७ ऑगस्ट, दुपारी १२:३० ते २:३०) सर्व २५ अंकगणित व बुद्धिमत्ता चाचणी प्रश्न (५० गुण) • अंतिम आक्षेप तालिकेसह १००% पडताळलेले",
      semi: "All 25 Arithmetic & Reasoning Qs (50 Marks) from 17 Aug 2023 Shift 2 • Verified with Final Objections Key",
      en: "Official 17 Aug 2023 Shift 2 (General Intelligence) • 25 Qs (50 Marks) verified with Objections PDF",
    },
    isLive: true,
  },
  {
    id: "talathi-2023-aug17-s3",
    year: 2023,
    subject: "talathi",
    session: {
      mr: "तलाठी भरती २०२३ (१७ ऑगस्ट • शिफ्ट ३ • TCS)",
      semi: "Talathi Bharti 2023 (17 Aug • Shift 3 • TCS)",
      en: "Maharashtra Talathi Bharti 2023 (17 Aug • Shift 3 • TCS)",
    },
    paperCode: "TCS Shift 3 • General Intelligence 25 Qs (50 Marks)",
    maxMarks: 50,
    durationMinutes: 30,
    highlights: {
      mr: "तलाठी २०२३ च्या तिसऱ्या शिफ्टमधील (१७ ऑगस्ट • शिफ्ट ३) सर्व २५ अंकगणित व बुद्धिमत्ता चाचणी प्रश्न (५० गुण) • अंतिम आक्षेप तालिकेसह १००% पडताळलेले",
      semi: "All 25 Arithmetic & Reasoning Qs (50 Marks) from 17 Aug 2023 Shift 3 • Verified with Final Objections Key",
      en: "Official 17 Aug 2023 Shift 3 (General Intelligence) • 25 Qs (50 Marks) verified with Objections PDF",
    },
    isLive: true,
  },
];

export const SSC_PYQ_VAULT = SPARDHA_PYQ_VAULT;

export const LIVE_PYQ_PAPER_IDS = SPARDHA_PYQ_VAULT.filter((p) => p.isLive).map(
  (p) => p.id,
);

export const PYQ_SCORE_META: Record<string, PyqPaperScoreMeta> = {
  "police-2026-pune": {
    id: "police-2026-pune",
    maxMarks: 50,
    sections: [
      {
        id: "sec-ankganit",
        totalMarks: 25,
        attemptRule: "25/25",
        questionIds: PUNE_2026_ANKGANIT_IDS,
      },
      {
        id: "sec-buddhimatta",
        totalMarks: 25,
        attemptRule: "25/25",
        questionIds: PUNE_2026_BUDDHIMATTA_IDS,
      },
    ],
  },
  "police-2026-akola": {
    id: "police-2026-akola",
    maxMarks: 50,
    sections: [
      {
        id: "sec-ankganit",
        totalMarks: 25,
        attemptRule: "25/25",
        questionIds: AKOLA_2026_ANKGANIT_IDS,
      },
      {
        id: "sec-buddhimatta",
        totalMarks: 25,
        attemptRule: "25/25",
        questionIds: AKOLA_2026_BUDDHIMATTA_IDS,
      },
    ],
  },
  "police-2026-amravati": {
    id: "police-2026-amravati",
    maxMarks: 50,
    sections: [
      {
        id: "sec-buddhimatta",
        totalMarks: 25,
        attemptRule: "25/25",
        questionIds: AMRAVATI_2026_BUDDHIMATTA_IDS,
      },
      {
        id: "sec-ankganit",
        totalMarks: 25,
        attemptRule: "25/25",
        questionIds: AMRAVATI_2026_ANKGANIT_IDS,
      },
    ],
  },
  "police-2026-thane": {
    id: "police-2026-thane",
    maxMarks: 40,
    sections: [
      {
        id: "sec-ankganit",
        totalMarks: 22,
        attemptRule: "22/22",
        questionIds: THANE_2026_ANKGANIT_IDS,
      },
      {
        id: "sec-buddhimatta",
        totalMarks: 18,
        attemptRule: "18/18",
        questionIds: THANE_2026_BUDDHIMATTA_IDS,
      },
    ],
  },
  "police-2026-navimumbai": {
    id: "police-2026-navimumbai",
    maxMarks: 49,
    sections: [
      {
        id: "sec-ankganit",
        totalMarks: 24,
        attemptRule: "24/24",
        questionIds: NAVI_2026_ANKGANIT_IDS,
      },
      {
        id: "sec-buddhimatta",
        totalMarks: 25,
        attemptRule: "25/25",
        questionIds: NAVI_2026_BUDDHIMATTA_IDS,
      },
    ],
  },
  "talathi-2023-aug17-s1": {
    id: "talathi-2023-aug17-s1",
    maxMarks: 50,
    sections: [
      {
        id: "sec-ankganit",
        totalMarks: 24,
        attemptRule: "12/12",
        questionIds: TALATHI_2023_A17_S1_ANKGANIT_IDS,
      },
      {
        id: "sec-buddhimatta",
        totalMarks: 26,
        attemptRule: "13/13",
        questionIds: TALATHI_2023_A17_S1_BUDDHIMATTA_IDS,
      },
    ],
  },
  "talathi-2023-aug17-s2": {
    id: "talathi-2023-aug17-s2",
    maxMarks: 50,
    sections: [
      {
        id: "sec-ankganit",
        totalMarks: 24,
        attemptRule: "12/12",
        questionIds: TALATHI_2023_A17_S2_ANKGANIT_IDS,
      },
      {
        id: "sec-buddhimatta",
        totalMarks: 26,
        attemptRule: "13/13",
        questionIds: TALATHI_2023_A17_S2_BUDDHIMATTA_IDS,
      },
    ],
  },
  "talathi-2023-aug17-s3": {
    id: "talathi-2023-aug17-s3",
    maxMarks: 50,
    sections: [
      {
        id: "sec-ankganit",
        totalMarks: 24,
        attemptRule: "12/12",
        questionIds: TALATHI_2023_A17_S3_ANKGANIT_IDS,
      },
      {
        id: "sec-buddhimatta",
        totalMarks: 26,
        attemptRule: "13/13",
        questionIds: TALATHI_2023_A17_S3_BUDDHIMATTA_IDS,
      },
    ],
  },
  "mpsc-2023-combine-prelims": {
    id: "mpsc-2023-combine-prelims",
    maxMarks: 20,
    sections: [
      {
        id: "sec-ankganit",
        totalMarks: 11,
        attemptRule: "11/11",
        questionIds: MPSC_2023_COMBINE_ANKGANIT_IDS,
      },
      {
        id: "sec-buddhimatta",
        totalMarks: 9,
        attemptRule: "9/9",
        questionIds: MPSC_2023_COMBINE_BUDDHIMATTA_IDS,
      },
    ],
  },
  "mpsc-2022-groupc-prelims": {
    id: "mpsc-2022-groupc-prelims",
    maxMarks: 15,
    sections: [
      {
        id: "sec-ankganit",
        totalMarks: 8,
        attemptRule: "8/8",
        questionIds: MPSC_2022_GROUPC_ANKGANIT_IDS,
      },
      {
        id: "sec-buddhimatta",
        totalMarks: 7,
        attemptRule: "7/7",
        questionIds: MPSC_2022_GROUPC_BUDDHIMATTA_IDS,
      },
    ],
  },
  "police-2024-sample": {
    id: "police-2024-sample",
    maxMarks: 4,
    sections: [
      {
        id: "sec1",
        totalMarks: 4,
        attemptRule: "4/4",
        questionIds: ["pol-demo-q1", "pol-demo-q2", "pol-demo-q3", "pol-demo-q4"],
      },
    ],
  },
  "mpsc-2024-sample": {
    id: "mpsc-2024-sample",
    maxMarks: 4,
    sections: [
      {
        id: "sec1",
        totalMarks: 4,
        attemptRule: "4/4",
        questionIds: [
          "mpsc-demo-q1",
          "mpsc-demo-q2",
          "mpsc-demo-q3",
          "mpsc-demo-q4",
        ],
      },
    ],
  },
};
