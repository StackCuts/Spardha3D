import type { PyqPaper } from "@/lib/pyqs/types";

export const POLICE_2024_SAMPLE: PyqPaper = {
  id: "police-2024-sample",
  year: 2024,
  session: {
    mr: "पोलीस भरती सॅम्पल (अंकगणित + बुद्धिमत्ता)",
    semi: "Police Bharti Starter Practice Set (Demo)",
    en: "Maharashtra Police Bharti Starter Set (Demo)",
  },
  examDate: "Starter Demo Pack",
  subject: "police",
  paperCode: "Police Bharti Pattern • 4 Qs Demo (Basic + 15s Trick)",
  durationMinutes: 10,
  maxMarks: 4,
  highlights: {
    mr: "शेकडेवारी, रेल्वे, घड्याळ आणि मानक फासा — प्रत्येक प्रश्नात पद्धत १ (बेसिक) + पद्धत २ (१५-सेकंद शॉर्टकट)",
    semi: "Percentage, Train, Clock & Dice — Both Basic Step + 15-sec Shortcut included",
    en: "Core Police Bharti questions with Step-by-Step Basic + Exam Hall Shortcut",
  },
  boardNotes: [
    {
      mr: "हा फ्री डेमो सेट आहे — यात प्रत्येक प्रश्नाखाली दोन्ही पद्धती (शून्य पाया + शॉर्टकट) दिल्या आहेत.",
      semi: "Free Starter Demo Set — Every question shows Method 1 (Zero Base) + Method 2 (Shortcut).",
      en: "Free Starter Demo Set — Every solution includes Method 1 (Basic) and Method 2 (Shortcut).",
    },
  ],
  sections: [
    {
      id: "sec1",
      shortNav: "भाग १",
      title: {
        mr: "१. पोलीस भरती सराव प्रश्न (अंकगणित + बुद्धिमत्ता)",
        semi: "1. Police Bharti Starter Questions (Maths + Reasoning)",
        en: "1. Police Bharti Starter Questions (Arithmetic + Reasoning)",
      },
      totalMarks: 4,
      attemptRule: "4/4",
      questions: [
        {
          id: "pol-demo-q1",
          label: "(1)",
          marks: 1,
          chapterRef: {
            mr: "अंकगणित • शेकडेवारी (Percentage)",
            semi: "Ankganit • Percentage",
            en: "Arithmetic • Percentage",
          },
          type: "mcq",
          prompt: {
            mr: "एका संख्येच्या २०% मध्ये ४० मिळवल्यास तीच संख्या मिळते, तर ती संख्या कोणती?",
            semi: "एका संख्येच्या 20% मध्ये 40 मिळवल्यास तीच संख्या मिळते, तर ती संख्या कोणती?",
            en: "When 40 is added to 20% of a number, the result is the number itself. Find the number.",
          },
          options: [
            { label: "A", text: { mr: "४०", semi: "40", en: "40" } },
            { label: "B", text: { mr: "५०", semi: "50", en: "50" } },
            { label: "C", text: { mr: "६०", semi: "60", en: "60" } },
            { label: "D", text: { mr: "८०", semi: "80", en: "80" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "पद्धत १ (शून्य बेसिक): ती संख्या x मानू. (20/100) × x + 40 = x ⇒ 0.2x + 40 = x ⇒ 0.8x = 40 ⇒ x = 40 / 0.8 = 50.",
              semi: "Method 1 (Basic): Let number = x. (20/100)x + 40 = x ⇒ 0.8x = 40 ⇒ x = 50.",
              en: "Method 1 (Basic): Let number = x. 0.2x + 40 = x ⇒ 0.8x = 40 ⇒ x = 50.",
            },
            {
              mr: "पद्धत २ (१५-सेकंद शॉर्टकट): पूर्ण संख्या म्हणजे १००%. त्यात २०% आधीच आहेत, म्हणजे उरलेले ८०% = ४०. जर ८०% = ४०, तर १००% = (४० × १००) / ८० = ५०!",
              semi: "Method 2 (15s Shortcut): Full number = 100%. Remaining 80% = 40 (half). So 100% = 50!",
              en: "Method 2 (15s Shortcut): 100% − 20% = 80% equals 40 (exactly half). So 100% = 50.",
            },
          ],
          finalAnswer: {
            mr: "(B) ५०",
            semi: "(B) 50",
            en: "(B) 50",
          },
          markingScheme: {
            mr: "१ गुण अचूक पर्यायासाठी",
            semi: "1 mark for correct option",
            en: "1 mark for correct option",
          },
        },
        {
          id: "pol-demo-q2",
          label: "(2)",
          marks: 1,
          chapterRef: {
            mr: "अंकगणित • रेल्वे, वेग व अंतर",
            semi: "Ankganit • Speed & Trains",
            en: "Arithmetic • Trains & Speed",
          },
          type: "mcq",
          prompt: {
            mr: "१८० मीटर लांबीची एक रेल्वे ताशी ५४ किमी वेगाने धावत असल्यास, एका खांबाला किती सेकंदांत ओलांडेल?",
            semi: "180m लांबीची रेल्वे 54 km/h वेगाने एका खांबाला किती सेकंदांत ओलांडेल?",
            en: "A 180 m long train running at 54 km/h will cross an electric pole in how many seconds?",
          },
          options: [
            { label: "A", text: { mr: "१० सेकंद", semi: "10 sec", en: "10 sec" } },
            { label: "B", text: { mr: "१२ सेकंद", semi: "12 sec", en: "12 sec" } },
            { label: "C", text: { mr: "१५ सेकंद", semi: "15 sec", en: "15 sec" } },
            { label: "D", text: { mr: "१८ सेकंद", semi: "18 sec", en: "18 sec" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "पद्धत १ (बेसिक): वेग km/h मधून m/s मध्ये करा: 54 × (5/18) = 15 मी/सेकंद. खांबाला ओलांडताना अंतर = रेल्वेची लांबी = 180 मी. वेळ = अंतर / वेग = 180 / 15 = 12 सेकंद.",
              semi: "Method 1 (Basic): Speed = 54 × (5/18) = 15 m/s. Time = 180 / 15 = 12 sec.",
              en: "Method 1 (Basic): Speed = 54 × (5/18) = 15 m/s. Time = 180 / 15 = 12 seconds.",
            },
            {
              mr: "पद्धत २ (शॉर्टकट टेबल): १८ चा पाढा लक्षात ठेवा — १८ km/h = ५ m/s. इथे १८ × ३ = ५४ km/h आहे, म्हणून वेग = ५ × ३ = १५ m/s. सरळ १८० ÷ १५ = १२ सेकंद!",
              semi: "Method 2 (Shortcut): 18 km/h = 5 m/s. Here 54 = 18×3 ⇒ 5×3 = 15 m/s ⇒ 180/15 = 12s.",
              en: "Method 2 (Shortcut): 18 km/h = 5 m/s ⇒ 54 km/h = 15 m/s ⇒ 180 ÷ 15 = 12s.",
            },
          ],
          finalAnswer: {
            mr: "(B) १२ सेकंद",
            semi: "(B) 12 sec",
            en: "(B) 12 sec",
          },
          markingScheme: {
            mr: "१ गुण अचूक पर्यायासाठी",
            semi: "1 mark for correct option",
            en: "1 mark for correct option",
          },
        },
        {
          id: "pol-demo-q3",
          label: "(3)",
          marks: 1,
          chapterRef: {
            mr: "बुद्धिमत्ता • घड्याळ (Clocks)",
            semi: "Buddhimatta • Clocks",
            en: "Reasoning • Clocks",
          },
          type: "mcq",
          prompt: {
            mr: "घड्याळात ३ वाजून ३० मिनिटे झाली असताना, तास काटा व मिनिट काटा यांमध्ये किती अंशाचा कोन होईल?",
            semi: "घड्याळात 3:30 वाजता तास व मिनिट काटा यांमध्ये किती अंशाचा कोन होईल?",
            en: "Find the angle between the hour hand and minute hand of a clock at 3:30.",
          },
          options: [
            { label: "A", text: { mr: "६०°", semi: "60°", en: "60°" } },
            { label: "B", text: { mr: "७५°", semi: "75°", en: "75°" } },
            { label: "C", text: { mr: "९०°", semi: "90°", en: "90°" } },
            { label: "D", text: { mr: "१०५°", semi: "105°", en: "105°" } },
          ],
          correctOption: "B",
          solutionSteps: [
            {
              mr: "पद्धत १ (बेसिक कल्पना): मिनिट काटा ६ वर (१८०°). तास काटा ३ व ४ च्या बरोबर मधे म्हणजे ३.५ × ३०° = १०५° वर. दोघांतील फरक = १८०° − १०५° = ७५°.",
              semi: "Method 1 (Basic): Minute hand at 6 (180°). Hour hand midway between 3 & 4 (105°). Diff = 75°.",
              en: "Method 1 (Basic): Minute hand = 180°, Hour hand = 105°. Angle = 180° − 105° = 75°.",
            },
            {
              mr: "पद्धत २ (सूत्र ट्रिक): कोन = |30H − 5.5M| = |30(3) − 5.5(30)| = |90 − 165| = 75°.",
              semi: "Method 2 (Formula): |30H − 5.5M| = |90 − 165| = 75°.",
              en: "Method 2 (Formula): |30(3) − 5.5(30)| = |90 − 165| = 75°.",
            },
          ],
          finalAnswer: {
            mr: "(B) ७५°",
            semi: "(B) 75°",
            en: "(B) 75°",
          },
          markingScheme: {
            mr: "१ गुण अचूक पर्यायासाठी",
            semi: "1 mark for correct option",
            en: "1 mark for correct option",
          },
        },
        {
          id: "pol-demo-q4",
          label: "(4)",
          marks: 1,
          chapterRef: {
            mr: "बुद्धिमत्ता • मानक फासा (3D Dice)",
            semi: "Buddhimatta • Standard Dice (3D)",
            en: "Reasoning • Standard Dice",
          },
          type: "mcq",
          prompt: {
            mr: "एका मानक फाश्याच्या (Standard Dice) वरच्या पृष्ठभागावर ४ हा अंक असेल, तर तळाच्या पृष्ठभागावर कोणता अंक असेल?",
            semi: "एका Standard Dice च्या वरच्या बाजूला 4 असेल, तर तळाशी कोणता अंक असेल?",
            en: "If 4 is on the top face of a Standard Dice, which number is on the bottom face?",
          },
          options: [
            { label: "A", text: { mr: "१", semi: "1", en: "1" } },
            { label: "B", text: { mr: "२", semi: "2", en: "2" } },
            { label: "C", text: { mr: "३", semi: "3", en: "3" } },
            { label: "D", text: { mr: "५", semi: "5", en: "5" } },
          ],
          correctOption: "C",
          solutionSteps: [
            {
              mr: "पद्धत १ (बेसिक नियम): मानक फाश्याच्या (Standard Dice) कोणत्याही दोन विरुद्ध पृष्ठभागांवरील अंकांची बेरीज नेहमी ७ असते.",
              semi: "Method 1 (Basic Rule): Opposite faces of a Standard Dice always sum to 7.",
              en: "Method 1 (Rule): In a Standard Dice, sum of opposite faces is always 7.",
            },
            {
              mr: "पद्धत २ (१-सेकंद उत्तर): ७ − ४ = ३. म्हणून ४ च्या विरुद्ध ३ हा अंक असेल.",
              semi: "Method 2 (Instant): 7 − 4 = 3.",
              en: "Method 2 (Instant): 7 − 4 = 3.",
            },
          ],
          finalAnswer: {
            mr: "(C) ३",
            semi: "(C) 3",
            en: "(C) 3",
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
