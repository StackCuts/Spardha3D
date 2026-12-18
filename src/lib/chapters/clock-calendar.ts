import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { LocalizedText } from "@/lib/i18n";
import type { LiveModuleId } from "@/lib/progress-store";

export interface ChapterTopicModule {
  id: LiveModuleId;
  shortCode: string;
  badge: string;
  title: LocalizedText;
  summary: LocalizedText;
  basicTitle: LocalizedText;
  basicBody: LocalizedText;
  shortcutTitle: LocalizedText;
  shortcutBody: LocalizedText;
  shortcutFormulaLatex: string;
  examplePrompt: LocalizedText;
  exampleAnswer: LocalizedText;
  examTrap: LocalizedText;
}

export const CLOCK_CALENDAR_MODULES: ChapterTopicModule[] = [
  {
    id: "clock-calendar-m1",
    shortCode: "M1",
    badge: "घड्याळ • कोन",
    title: {
      mr: "घड्याळाच्या काट्यांमधील कोन (Angle)",
      semi: "Angle Between Clock Hands |30H − 5.5M|",
      en: "Angle Between Hour & Minute Hands",
    },
    summary: {
      mr: "तास काटा दर मिनिटाला ०.५° सरकतो आणि मिनिट काटा ६° सरकतो; या फरकावरून कोणताही कोन ५ सेकंदांत निघतो.",
      semi: "Hour hand moves 0.5°/min & Minute hand 6°/min — find any angle in 5 seconds.",
      en: "Find interior & reflex angles instantly using relative hand speeds.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (काट्यांचा वेग)",
      semi: "Method 1: Zero Base (Hand Speeds)",
      en: "Method 1: Basic Hand Speed Concept",
    },
    basicBody: {
      mr: "मिनिट काटा ६० मिनिटांत ३६०° फिरतो म्हणजे १ मिनिटात ६°. तास काटा ६० मिनिटांत फक्त ३०° (१ तास) फिरतो म्हणजे १ मिनिटात ०.५°. म्हणून सापेक्ष वेग = ५.५°/मिनिट.",
      semi: "Minute hand = 6°/min; Hour hand = 30°/hr = 0.5°/min. Combined relative formula directly gives |30H − 5.5M|.",
      en: "Minute hand moves 6°/min while hour hand moves 0.5°/min, creating a relative angular shift.",
    },
    shortcutTitle: {
      mr: "पद्धत २: १५-सेकंद परीक्षा हॉल सूत्र",
      semi: "Method 2: 15-sec Exam Hall Formula",
      en: "Method 2: 15-sec Exam Formula",
    },
    shortcutBody: {
      mr: "दिलेल्या वेळेतून थेट |30H − 5.5M| किंवा |30H − (11/2)M| काढा. उत्तर १८०° पेक्षा मोठे आले तर ३६०° मधून वजा करा!",
      semi: "Compute |30H − 5.5M|. If result > 180°, subtract from 360° to get the interior angle!",
      en: "Calculate |30H − 5.5M|. If > 180°, take 360° − θ for the smaller angle.",
    },
    shortcutFormulaLatex: "\\theta = \\left|30H - \\frac{11}{2}M\\right| = |30H - 5.5M|",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): ३ वाजून १५ मिनिटांनी दोन्ही काट्यांत किती अंशाचा कोन असेल?",
      semi: "Ex (Police Bharti): Find the angle between hands at 3:15.",
      en: "Ex (Police Bharti): Angle between clock hands at 3:15?",
    },
    exampleAnswer: {
      mr: "|30(3) − 5.5(15)| = |90 − 82.5| = 7.5° (७.५ अंश!)",
      semi: "|30(3) − 5.5(15)| = |90 − 82.5| = 7.5°",
      en: "|30(3) − 5.5(15)| = |90 − 82.5| = 7.5°",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: विद्यार्थी ३:१५ ला ०° उत्तर लिहितात! १५ मिनिटांत तास काटा ७.५° पुढे सरकलेला असतो.",
      semi: "Trap: Don't mark 0° at 3:15! The hour hand shifts 7.5° past 3.",
      en: "Trap: 3:15 is NOT 0° — the hour hand has moved 15 × 0.5° = 7.5° past 3.",
    },
  },
  {
    id: "clock-calendar-m2",
    shortCode: "M2",
    badge: "आरसा • संयोग",
    title: {
      mr: "आरसा, जलप्रतिमा व ०°/९०°/१८०° संयोग",
      semi: "Mirror/Water Time & 0°/90°/180° Overlaps",
      en: "Mirror/Water Reflection & Special Overlaps",
    },
    summary: {
      mr: "उभ्या आरशासाठी ११:६० मधून वजाबाकी, जलप्रतिमेसाठी १८:३० (किंवा १७:९०) मधून वजाबाकी आणि २४ तासांत संयोगांची निश्चित संख्या.",
      semi: "11:60 − T for Mirror, 18:30/17:90 − T for Water, and 22/22/44 special angle counts.",
      en: "Instant subtraction tricks for mirror/water clocks plus 12h vs 24h overlap counts.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (संयोग मोजणी)",
      semi: "Method 1: Zero Base (Why 11, Not 12?)",
      en: "Method 1: Why Only 11 Overlaps in 12 Hours?",
    },
    basicBody: {
      mr: "१२ तासांत तास व मिनिट काटा ११ वेळा ०° वर (११ ते १ मध्ये फक्त १२ लाच १ वेळा) आणि ११ वेळा १८०° वर (५ ते ७ मध्ये फक्त ६ लाच १ वेळा) येतात. ९०° कोन मात्र २२ वेळा होतो.",
      semi: "Between 11–1, 0° occurs once (at 12:00). Between 5–7, 180° occurs once (at 6:00). So in 12h: 11, 11, 22.",
      en: "In 12 hrs: 0° happens 11 times (missing between 11–1), 180° happens 11 times (missing 5–7), 90° happens 22 times.",
    },
    shortcutTitle: {
      mr: "पद्धत २: आरसा (11:60) व जल (18:30) ट्रिक",
      semi: "Method 2: Mirror (11:60) & Water (18:30)",
      en: "Method 2: 3-Second Mirror & Water Rules",
    },
    shortcutBody: {
      mr: "आरसा प्रतिमा = ११:६० − T (तास १२ किंवा ० असल्यास २३:६० − T). जलप्रतिमा = १८:३० − T (मिनिटे > ३० असल्यास १७:९० − T).",
      semi: "Mirror = 11:60 − T (or 23:60 − T for 12:xx). Water = 18:30 − T (or 17:90 − T if M > 30).",
      en: "Mirror = 11:60 − T (23:60 − T for 12:xx). Water = 18:30 − T (17:90 − T if M > 30).",
    },
    shortcutFormulaLatex:
      "\\text{Mirror} = 11{:}60 - T \\quad | \\quad 24\\text{h: } 0^{\\circ}=22,\\; 180^{\\circ}=22,\\; 90^{\\circ}=44",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): घड्याळात १२:४० वाजले असतील तर उभ्या आरशात किती वाजलेले दिसतील?",
      semi: "Ex (Talathi TCS): Real time is 12:40. Find its vertical mirror image time.",
      en: "Ex (Talathi TCS): Real time 12:40 → vertical mirror image?",
    },
    exampleAnswer: {
      mr: "२३:६० − १२:४० = ११:२० (किंवा ०:४० ला ११:६० − ०:४० = ११:२०)!",
      semi: "23:60 − 12:40 = 11:20 (Note: 12:xx treats 12 as 00 in 11:60 rule!).",
      en: "23:60 − 12:40 = 11:20.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: १२:४० ची आरसा प्रतिमा काढताना ११:६० मधून थेट वजा होत नाही — १२ ला ०० मानून २३:६० मधून वजा करा!",
      semi: "Trap: For 12:xx, subtract from 23:60 (NOT 11:60!), and check if question asks 12h or 24h overlaps!",
      en: "Trap: Read carefully whether overlap count is asked for 12 hours (22 right angles) or 24 hours (44 right angles).",
    },
  },
  {
    id: "clock-calendar-m3",
    shortCode: "M3",
    badge: "लीप व वार",
    title: {
      mr: "लीप वर्ष, शतक ट्रॅप व विषम दिवस (Odd Days)",
      semi: "Leap Year Century Trap & Odd Days (100/200/300/400)",
      en: "Leap Years, Century Rule & Calendar Odd Days",
    },
    summary: {
      mr: "सर्वसाधारण वर्षात १ व लीप वर्षात २ विषम दिवस असतात; शतक वर्षाला ४०० ने भाग गेल्यासच ते लीप असते.",
      semi: "Normal year = 1 odd day, Leap = 2 odd days; Century years must divide by 400 to be Leap.",
      en: "Compute day of week for any date using century & month odd-day remainders.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (३६५ ÷ ७)",
      semi: "Method 1: Zero Base (Remainder ÷ 7)",
      en: "Method 1: Why Remainder Modulo 7 Works",
    },
    basicBody: {
      mr: "३६५ दिवस = ५२ आठवडे + १ जास्त दिवस (विषम दिवस). ३६६ दिवसांच्या लीप वर्षात ५२ आठवडे + २ विषम दिवस. प्रत्येक १०० वर्षांत २४ लीप + ७६ साधी वर्षे = १२४ = ५ विषम दिवस उरतात.",
      semi: "365 = 52×7 + 1 (1 odd day); 366 = 52×7 + 2 (2 odd days). In 100 yrs, year 100 is NOT leap → 24 leap + 76 ord = 5 odd days.",
      en: "Weeks repeat every 7 days, so only remainder (days ÷ 7) shifts the weekday forward.",
    },
    shortcutTitle: {
      mr: "पद्धत २: ५-३-१-० शतक कोड व महिना कोड",
      semi: "Method 2: 5-3-1-0 Century Odd-Day Chain",
      en: "Method 2: 5-3-1-0 Century Shortcut",
    },
    shortcutBody: {
      mr: "१०० वर्षे = ५, २०० = ३, ३०० = १, ४०० = ० विषम दिवस! शतकातील लीप तपासण्यासाठी ÷ ४ ऐवजी ÷ ४०० करा (उदा. १९०० साधे, २००० लीप). वार कोड: ०=रवि, १=सोम ... ५=शुक्र, ६=शनि.",
      semi: "100y=5, 200y=3, 300y=1, 400y=0 odd days. Weekday map: 0=Sun, 1=Mon, ..., 5=Fri, 6=Sat.",
      en: "100→5, 200→3, 300→1, 400→0 odd days. Modulo 7 gives 0=Sun .. 6=Sat.",
    },
    shortcutFormulaLatex:
      "100\\text{y}=5,\\; 200\\text{y}=3,\\; 300\\text{y}=1,\\; 400\\text{y}=0 \\quad (\\text{Century Leap } \\iff y \\div 400)",
    examplePrompt: {
      mr: "उदा. (MPSC / सरळसेवा): १५ ऑगस्ट १९४७ रोजी कोणता वार होता?",
      semi: "Ex (MPSC / TCS): What day of the week was 15 August 1947?",
      en: "Ex (MPSC): What day of the week was 15 August 1947?",
    },
    exampleAnswer: {
      mr: "१६००(०) + ३००(१) + ४६ वर्षे [११ लीप + ३५ साधे = ५७ ≡ १] + Jan..Jul(३+०+३+२+३+२+३ ≡ २) + १५(१) = ५ ≡ शुक्रवार (Friday)!",
      semi: "1600(0) + 300(1) + 46 yrs (11L+35O ≡ 1) + Jan–Jul(2) + 15(1) = 5 ⇒ Friday!",
      en: "0 + 1 + 1 + 2 + 1 = 5 odd days ⇒ Friday!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: १९०० या वर्षाला ४ ने भाग जातो म्हणून ते लीप मानण्याची चूक करू नका! शतक वर्ष (शेवटी 00) फक्त ४०० ने भाग गेल्यासच लीप असते.",
      semi: "Trap: 1900 divides by 4, NOT by 400 — so 1900 is an Ordinary Year (28 days in Feb)!",
      en: "Trap: Century years (1700, 1800, 1900, 2100) are NOT leap years unless divisible by 400.",
    },
  },
  {
    id: "clock-calendar-m4",
    shortCode: "M4",
    badge: "पुनरावृत्ती • वेग",
    title: {
      mr: "समान कॅलेंडर पुनरावृत्ती व पुढे/मागे घड्याळ",
      semi: "Calendar Repeat (+28/+6/+11) & Fast/Slow Clocks",
      en: "Calendar Repetition Rules & Gain/Loss Clocks",
    },
    summary: {
      mr: "एखाद्या वर्षाचे संपूर्ण कॅलेंडर पुन्हा कधी येते हे +६ / +११ / +२८ ट्रिकने २ सेकंदांत व सदोष घड्याळाचा अचूक वेळ प्रमाणाने निघतो.",
      semi: "Find exact calendar repeat years in 2s with +28/+6/+11 rule and solve fast/slow clocks.",
      en: "Instant calendar repeat lookup and proportion method for faulty fast/slow clocks.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (विषम दिवसांची बेरीज ७)",
      semi: "Method 1: Zero Base (Odd Days Sum = Multiple of 7)",
      en: "Method 1: Why Odd Days Must Sum to 7 or 14",
    },
    basicBody: {
      mr: "जेव्हा लागोपाठच्या वर्षांच्या विषम दिवसांची बेरीज ७ किंवा १४ होते व दोन्ही वर्षांचा प्रकार (साधे vs लीप) सारखा असतो, तेव्हा संपूर्ण कॅलेंडर तंतोतंत जुळते.",
      semi: "Calendar repeats when cumulative odd days reach 7/14 AND leap status matches (leap ↔ leap, normal ↔ normal).",
      en: "Calendars repeat identically once odd days sum to 7 or 14 without crossing leap mismatch.",
    },
    shortcutTitle: {
      mr: "पद्धत २: ४ ने भागा → +२८ / +६ / +११ ट्रिक",
      semi: "Method 2: Divide Year by 4 → +28 / +6 / +11",
      en: "Method 2: Remainder Rule (+28 / +6 / +11)",
    },
    shortcutBody: {
      mr: "वर्षाला ४ ने भाग दिल्यावर: बाकी ० (लीप) ⇒ +२८ वर्षे; बाकी १ (लीप+१) ⇒ +६ वर्षे; बाकी २ किंवा ३ ⇒ +११ वर्षे! (टीप: मधून १९००/२१०० सारखे अ-लीप शतक जात नसेल तर.)",
      semi: "Year % 4: Rem 0 → +28 yrs; Rem 1 → +6 yrs; Rem 2 or 3 → +11 yrs (inside same 400/normal century block).",
      en: "Rem 0: +28, Rem 1: +6, Rem 2/3: +11 (valid unless crossing a non-leap century like 2100).",
    },
    shortcutFormulaLatex:
      "\\text{Rem } 0 \\to +28,\\quad \\text{Rem } 1 \\to +6,\\quad \\text{Rem } 2,3 \\to +11",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती / MPSC): २०२५ चे कॅलेंडर पुन्हा कोणत्या वर्षी जसेच्या तसे वापरता येईल?",
      semi: "Ex: In which upcoming year will the calendar of 2025 repeat identically?",
      en: "Ex: Which future year shares the exact same calendar as 2025?",
    },
    exampleAnswer: {
      mr: "२०२५ ÷ ४ ⇒ बाकी १ (लीप+१) म्हणून २०२५ + ६ = २०३१!",
      semi: "2025 % 4 = 1 ⇒ 2025 + 6 = 2031!",
      en: "2025 mod 4 = 1 ⇒ Add 6 ⇒ 2031!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: सदोष घड्याळ तासाला ५ मिनिटे पुढे जात असेल तर सकाळी ६ ते दुपारी १२ (६ तासांत) ते ६ × ५ = ३० मिनिटे पुढे म्हणजे १२:३० दाखवेल (१२:०५ नव्हे!).",
      semi: "Trap: Faulty clock gain/loss multiplies by ALL elapsed hours — never forget total hour count!",
      en: "Trap: Always multiply per-hour gain/loss by total elapsed hours, and check if question asks Correct Time or Shown Time.",
    },
  },
];

export const CLOCK_CALENDAR_GAME_DECK: ChapterGameDeck = {
  chapterId: "clock-calendar",
  chapterTitle: {
    mr: "घड्याळ व दिनदर्शिका",
    semi: "Clock & Calendar",
    en: "Clocks & Calendars",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत जास्तीत जास्त अचूक उत्तरे देऊन वेग तपासा!",
    semi: "60-second Police Bharti, TCS & MPSC Speed Sprint!",
    en: "Answer as many real exam questions as possible in 60 seconds!",
  },
  matchSubtitle: {
    mr: "घड्याळ व दिनदर्शिका शॉर्टकट ट्रिक्सच्या अचूक जोड्या जुळवा.",
    semi: "Match Exam Traps & Question Patterns with Exact Shortcuts.",
    en: "Match key Clock & Calendar concepts with their exam formulas.",
  },
  sprintCards: [
    {
      id: "cc-s1",
      prompt: {
        mr: "३ वाजून १५ मिनिटांनी दोन्ही काट्यांत किती अंशाचा कोन असेल?",
        semi: "Angle between clock hands at 3:15?",
        en: "Find the angle between hands at 3:15.",
      },
      promptLatex: "\\theta = |30(3) - 5.5(15)|",
      options: [
        { label: "0°", correct: false },
        { label: "7.5°", correct: true },
        { label: "15°", correct: false },
        { label: "22.5°", correct: false },
      ],
      hint: {
        mr: "|90 − 82.5| = 7.5° (१५ मिनिटांत तास काटा ७.५° सरकतो).",
        semi: "|90 − 82.5| = 7.5°.",
        en: "|30×3 − 5.5×15| = 7.5°.",
      },
    },
    {
      id: "cc-s2",
      prompt: {
        mr: "घड्याळात ७:२० वाजले असतील तर दोन्ही काट्यांमधील कोन किती?",
        semi: "Angle between hands at 7:20?",
        en: "Find the angle between hands at 7:20.",
      },
      promptLatex: "\\theta = |30(7) - 5.5(20)|",
      options: [
        { label: "90°", correct: false },
        { label: "100°", correct: true },
        { label: "110°", correct: false },
        { label: "120°", correct: false },
      ],
      hint: {
        mr: "|210 − 110| = 100°.",
        semi: "|210 − 110| = 100°.",
        en: "|210 − 110| = 100°.",
      },
    },
    {
      id: "cc-s3",
      prompt: {
        mr: "३:२५ वाजता उभ्या आरशात घड्याळात कोणती वेळ दिसेल?",
        semi: "Vertical mirror image of 3:25?",
        en: "Mirror image time of 3:25 is:",
      },
      promptLatex: "11{:}60 - 03{:}25",
      options: [
        { label: "8:35", correct: true },
        { label: "8:25", correct: false },
        { label: "9:35", correct: false },
        { label: "7:35", correct: false },
      ],
      hint: {
        mr: "11:60 − 3:25 = 8:35.",
        semi: "Subtract from 11:60 ⇒ 8:35.",
        en: "11:60 − 3:25 = 8:35.",
      },
    },
    {
      id: "cc-s4",
      prompt: {
        mr: "१२:४० ची आरशातील वेळ कोणती?",
        semi: "Vertical mirror image of 12:40?",
        en: "Mirror image time of 12:40:",
      },
      promptLatex: "23{:}60 - 12{:}40",
      options: [
        { label: "12:20", correct: false },
        { label: "11:20", correct: true },
        { label: "10:20", correct: false },
        { label: "01:20", correct: false },
      ],
      hint: {
        mr: "१२ वाजल्यावर २३:६० मधून वजा करा ⇒ ११:२०.",
        semi: "Use 23:60 − 12:40 = 11:20.",
        en: "23:60 − 12:40 = 11:20.",
      },
    },
    {
      id: "cc-s5",
      prompt: {
        mr: "एका दिवसात (२४ तासांत) घड्याळाचे दोन्ही काटे किती वेळा काटकोन (90°) करतात?",
        semi: "How many times are clock hands at right angle (90°) in 24 hours?",
        en: "How many times are hands at 90° in 24 hours?",
      },
      options: [
        { label: "22 वेळा", correct: false },
        { label: "24 वेळा", correct: false },
        { label: "44 वेळा", correct: true },
        { label: "48 वेळा", correct: false },
      ],
      hint: {
        mr: "१२ तासांत २२ वेळा, म्हणून २४ तासांत ४४ वेळा!",
        semi: "22 times in 12 hours → 44 times in 24 hours.",
        en: "22 × 2 = 44 times in 24 hours.",
      },
    },
    {
      id: "cc-s6",
      prompt: {
        mr: "पहिल्या १०० वर्षांमध्ये किती विषम दिवस (Odd Days) असतात?",
        semi: "How many odd days are there in 100 years?",
        en: "Number of odd days in 100 years:",
      },
      options: [
        { label: "5", correct: true },
        { label: "3", correct: false },
        { label: "1", correct: false },
        { label: "0", correct: false },
      ],
      hint: {
        mr: "100=5, 200=3, 300=1, 400=0.",
        semi: "100=5, 200=3, 300=1, 400=0.",
        en: "24 leap + 76 ord = 124 days ≡ 5 odd days.",
      },
    },
    {
      id: "cc-s7",
      prompt: {
        mr: "खालीलपैकी कोणते वर्ष 'लीप वर्ष' (Leap Year) नाही?",
        semi: "Which of the following is NOT a Leap Year?",
        en: "Which year is NOT a Leap Year?",
      },
      options: [
        { label: "1600", correct: false },
        { label: "1900", correct: true },
        { label: "2000", correct: false },
        { label: "2024", correct: false },
      ],
      hint: {
        mr: "१९०० हे शतक वर्ष असून त्याला ४०० ने पूर्ण भाग जात नाही!",
        semi: "1900 is a century year not divisible by 400.",
        en: "1900 % 400 ≠ 0, hence ordinary year.",
      },
    },
    {
      id: "cc-s8",
      prompt: {
        mr: "२०२५ चे कॅलेंडर पुन्हा कोणत्या वर्षी जसेच्या तसे रिपीट होईल?",
        semi: "Calendar of 2025 will repeat identically in:",
        en: "Which year repeats the 2025 calendar?",
      },
      promptLatex: "2025 \\pmod 4 = 1",
      options: [
        { label: "2030", correct: false },
        { label: "2031", correct: true },
        { label: "2036", correct: false },
        { label: "2037", correct: false },
      ],
      hint: {
        mr: "लीप + १ वर्ष ⇒ +६ वर्षे = २०२५ + ६ = २०३१.",
        semi: "Leap + 1 adds +6 years ⇒ 2031.",
        en: "Remainder 1 adds +6 years ⇒ 2031.",
      },
    },
    {
      id: "cc-s9",
      prompt: {
        mr: "४ वाजून ४० मिनिटांची जलप्रतिमा (Water Image) काय असेल?",
        semi: "Water image time of 4:40?",
        en: "Water image time of 4:40:",
      },
      promptLatex: "17{:}90 - 04{:}40",
      options: [
        { label: "1:50", correct: true },
        { label: "2:50", correct: false },
        { label: "7:20", correct: false },
        { label: "1:20", correct: false },
      ],
      hint: {
        mr: "१७:९० − ४:४० = १३:५० ⇒ १:५०!",
        semi: "17:90 − 4:40 = 13:50 = 1:50.",
        en: "17:90 − 4:40 = 13:50 → 1:50.",
      },
    },
    {
      id: "cc-s10",
      prompt: {
        mr: "१५ ऑगस्ट १९४७ रोजी कोणता वार होता?",
        semi: "What day was 15 August 1947?",
        en: "Day of the week on 15 Aug 1947:",
      },
      options: [
        { label: "गुरुवार (Thu)", correct: false },
        { label: "शुक्रवार (Fri)", correct: true },
        { label: "शनिवार (Sat)", correct: false },
        { label: "सोमवार (Mon)", correct: false },
      ],
      hint: {
        mr: "विषम दिवस बेरीज = ५ ⇒ शुक्रवार (Friday).",
        semi: "Total odd days = 5 ⇒ Friday.",
        en: "5 odd days ⇒ Friday.",
      },
    },
  ],
  matchRounds: [
    {
      id: "cc-mr-1",
      title: {
        mr: "राउंड १: घड्याळ सूत्र जोड्या",
        semi: "Round 1: Clock Formula Pairs",
        en: "Round 1: Match Clock Patterns to Formulas",
      },
      pairs: [
        { id: "p1", left: "कोन (Angle θ)", rightLatex: "|30H - 5.5M|" },
        { id: "p2", left: "आरसा प्रतिमा (Mirror)", rightLatex: "11{:}60 - T" },
        { id: "p3", left: "जलप्रतिमा (M ≤ 30)", rightLatex: "18{:}30 - T" },
        { id: "p4", left: "२४ तासांत ९०° कोन", rightLatex: "44\\text{ times}" },
      ],
    },
    {
      id: "cc-mr-2",
      title: {
        mr: "राउंड २: दिनदर्शिका शॉर्टकट जोड्या",
        semi: "Round 2: Calendar Odd-Days & Repeats",
        en: "Round 2: Calendar Odd Days & Repeat Rules",
      },
      pairs: [
        { id: "p5", left: "100 वर्षे Odd Days", rightLatex: "5" },
        { id: "p6", left: "400 वर्षे Odd Days", rightLatex: "0" },
        { id: "p7", left: "लीप + १ वर्ष रिपीट", rightLatex: "+6\\text{ yrs}" },
        { id: "p8", left: "लीप वर्ष रिपीट", rightLatex: "+28\\text{ yrs}" },
      ],
    },
  ],
};
