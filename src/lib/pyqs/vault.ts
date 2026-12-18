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

export const SPARDHA_PYQ_VAULT: PyqVaultEntry[] = [
  {
    id: "police-2024-sample",
    year: 2024,
    subject: "police",
    session: {
      mr: "महाराष्ट्र पोलीस भरती (फ्री डेमो सेट)",
      semi: "Maharashtra Police Bharti (Starter Set)",
      en: "Maharashtra Police Bharti (Starter Demo)",
    },
    paperCode: "Police Pattern • Basic + 15s Shortcut",
    maxMarks: 4,
    durationMinutes: 10,
    highlights: {
      mr: "शेकडेवारी, रेल्वे वेग, घड्याळ व मानक फासा — शून्य पाया + शॉर्टकट ट्रिकसह",
      semi: "Percentage, Trains, Clock & Standard Dice with Basic + 15s Trick",
      en: "Core Police Bharti questions with Dual Solutions (Zero Base + Trick)",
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
    id: "talathi-tcs-2023-pack",
    year: 2023,
    subject: "talathi",
    session: {
      mr: "तलाठी व सरळसेवा TCS पॅटर्न (लवकरच)",
      semi: "Talathi / Saralseva TCS Pack (Upcoming)",
      en: "Talathi & Saralseva TCS Pattern Pack (Upcoming)",
    },
    paperCode: "TCS-IBPS • Official Answer-Key Sync",
    maxMarks: 50,
    durationMinutes: 30,
    highlights: {
      mr: "TCS-IBPS चे अधिकृत २५ प्रश्न (५० गुण) अधिकृत उत्तरतालिकेसह जोडले जात आहेत",
      semi: "Official 25 Qs (50 Marks) TCS–IBPS shift sets queued for next batch",
      en: "Official TCS–IBPS 25-Question sets queued for next content update",
    },
    specialNote: {
      mr: "अधिकृत पेपर PDF व्हेरिफिकेशननंतर लाइव्ह होईल.",
      semi: "Will go live right after official answer-key verification.",
      en: "Queued for verification against official answer keys.",
    },
    isLive: false,
  },
];

export const SSC_PYQ_VAULT = SPARDHA_PYQ_VAULT;

export const LIVE_PYQ_PAPER_IDS = SPARDHA_PYQ_VAULT.filter((p) => p.isLive).map(
  (p) => p.id,
);

export const PYQ_SCORE_META: Record<string, PyqPaperScoreMeta> = {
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
