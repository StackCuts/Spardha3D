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
];
