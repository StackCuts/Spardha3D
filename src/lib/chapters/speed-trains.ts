import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const SPEED_TRAINS_MODULES: ChapterTopicModule[] = [
  {
    id: "speed-trains-m1",
    shortCode: "M1",
    badge: "वेग व ५/१८",
    title: {
      mr: "वेग-वेळ-अंतर, km/h ↔ m/s व सरासरी वेग",
      semi: "5/18 Conversion Trick & Average Speed 2xy/(x+y)",
      en: "Speed Conversion (5/18 Rule) & Average Speed",
    },
    summary: {
      mr: "km/h ला ५/१८ ने गुणल्यास थेट m/s मिळतो आणि समान अंतराच्या दोन वेगांचा सरासरी वेग कधीही (x+y)/2 नसतो!",
      semi: "Multiply by 5/18 for m/s, 18/5 for km/h, and always use 2xy/(x+y) for equal-distance average speed.",
      en: "Convert units cleanly with 5/18 or 18/5 and avoid the classic (x+y)/2 average speed trap.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (५/१८ का येतो?)",
      semi: "Method 1: Zero Base (Why 5/18 Works)",
      en: "Method 1: Derivation of 5/18",
    },
    basicBody: {
      mr: "१ किमी = १००० मीटर आणि १ तास = ३६०० सेकंद. म्हणून 1 km/h = 1000 ÷ 3600 = 5/18 m/s. याउलट m/s मधून km/h करताना १८/५ ने गुणावे.",
      semi: "1 km / 1 hr = 1000 m / 3600 s = 5/18 m/s. Remember: Small unit (m/s) → small numerator (5/18); Big unit (km/h) → 18/5.",
      en: "1000 m / 3600 s reduces to 5/18 m/s. Reverse conversion multiplies by 18/5.",
    },
    shortcutTitle: {
      mr: "पद्धत २: १८ चा पाढा व २xy/(x+y) सूत्र",
      semi: "Method 2: Table of 18 & Harmonic Mean Shortcut",
      en: "Method 2: Table of 18 Shortcut",
    },
    shortcutBody: {
      mr: "१८ = ५, ३६ = १०, ५४ = १५, ७२ = २०, ९० = २५, १०८ = ३० m/s! जाताना वेग x व येताना वेग y असल्यास सरासरी वेग = 2xy/(x+y).",
      semi: "18→5, 36→10, 54→15, 72→20, 90→25 m/s! For equal distance round-trip, Avg Speed = 2xy/(x+y).",
      en: "Memorize multiples of 18 ↔ multiples of 5. Round-trip Avg Speed = 2xy/(x+y).",
    },
    shortcutFormulaLatex:
      "\\text{m/s} = \\text{km/h}\\times\\frac{5}{18} \\quad|\\quad V_{\\text{avg}} = \\frac{2xy}{x+y}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): एका गावातून A ते B ३० km/h वेगाने जाऊन ६० km/h वेगाने परत आल्यास सरासरी वेग किती?",
      semi: "Ex (Police Bharti): Goes at 30 km/h and returns same route at 60 km/h. Find Avg Speed.",
      en: "Ex: Travels A→B at 30 km/h and returns at 60 km/h. Average speed?",
    },
    exampleAnswer: {
      mr: "२ × ३० × ६० ÷ (३० + ६०) = ३६०० ÷ ९० = ४० km/h (४५ नव्हे!).",
      semi: "(2 × 30 × 60) / (30 + 60) = 3600 / 90 = 40 km/h (NOT 45!).",
      en: "(2 × 30 × 60) / 90 = 40 km/h.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: विद्यार्थी (30+60)/2 = 45 km/h टिक करतात — समान अंतरासाठी नेहमी 2xy/(x+y) वापरा!",
      semi: "Trap: Never take (x+y)/2 for equal-distance round trips!",
      en: "Trap: Arithmetic mean (x+y)/2 is wrong when distances are equal and times differ.",
    },
  },
  {
    id: "speed-trains-m2",
    shortCode: "M2",
    badge: "रेल्वे व पूल",
    title: {
      mr: "रेल्वे — खांब/माणूस व पूल/बोगदा ओलांडणे",
      semi: "Train Crossing Pole vs Bridge/Platform (L₁ + L₂)",
      en: "Train Crossing Stationary Pole, Platform & Tunnel",
    },
    summary: {
      mr: "खांब किंवा स्थिर माणूस ओलांडताना रेल्वे फक्त स्वतःची लांबी कापते; पूल/प्लॅटफॉर्म ओलांडताना दोन्ही लांबींची बेरीज करावी लागते.",
      semi: "Crossing a pole covers L_train only; crossing a bridge/tunnel covers L_train + L_bridge.",
      en: "Total crossing distance equals Train Length + Object Length (0 for pole/tree).",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (३D मधील सुरुवात ते शेवट)",
      semi: "Method 1: Zero Base (Front-In to Tail-Out)",
      en: "Method 1: Why Train + Bridge Lengths Add",
    },
    basicBody: {
      mr: "इंजिन पुलावर चढल्यापासून ते शेवटचा डबा पुलाबाहेर पडेपर्यंत इंजिनाला पुलाची लांबी + स्वतःच्या डब्यांची लांबी इतके अंतर चालावे लागते.",
      semi: "Crossing finishes only when the last guard coach exits the bridge — so nose moves L_bridge + L_train!",
      en: "From nose entering bridge to tail leaving bridge, displacement equals Bridge + Train length.",
    },
    shortcutTitle: {
      mr: "पद्धत २: अंतर बेरीज शॉर्टकट",
      semi: "Method 2: 5-Second Crossing Formula",
      en: "Method 2: Instant Crossing Time Formula",
    },
    shortcutBody: {
      mr: "खांब ओलांडणे: वेळ = L_train ÷ वेग(m/s). पूल/बोगदा: वेळ = (L_train + L_bridge) ÷ वेग(m/s).",
      semi: "Time = (L_train + L_platform) ÷ (Speed × 5/18). Set L_platform = 0 for poles/trees.",
      en: "Time = (L₁ + L₂) / Speed_ms. For poles/stationary persons, L₂ = 0.",
    },
    shortcutFormulaLatex: "t = \\frac{L_{\\text{train}} + L_{\\text{platform}}}{v_{\\text{m/s}}}",
    examplePrompt: {
      mr: "उदा. (सरळसेवा): १८० मी लांबीची रेल्वे ७२ km/h वेगाने २२० मी लांबीचा पूल किती सेकंदांत ओलांडेल?",
      semi: "Ex (Talathi): 180m train at 72 km/h crosses a 220m bridge in how many seconds?",
      en: "Ex: A 180m train at 72 km/h crosses a 220m bridge in how many seconds?",
    },
    exampleAnswer: {
      mr: "एकूण अंतर = १८० + २२० = ४०० मी; वेग = ७२ × ५/१८ = २० m/s ⇒ वेळ = ४०० ÷ २० = २० सेकंद!",
      semi: "Total = 180+220 = 400m; Speed = 72×5/18 = 20 m/s ⇒ Time = 400/20 = 20s!",
      en: "(180 + 220) ÷ 20 = 20 seconds!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: विद्यार्थी फक्त पुलाची लांबी (220m) भागून ११ सेकंद लिहितात — नेहमी रेल्वे + पूल दोन्ही जोडा!",
      semi: "Trap: Always add train length too! Dividing only 220m gives a wrong trap option (11s).",
      en: "Trap: Always convert km/h to m/s FIRST before dividing meters.",
    },
  },
  {
    id: "speed-trains-m3",
    shortCode: "M3",
    badge: "सापेक्ष वेग",
    title: {
      mr: "दोन रेल्वे (विरुद्ध व समान दिशा) व चोर-पोलीस",
      semi: "Two Trains (Opposite v₁+v₂ vs Same |v₁−v₂|)",
      en: "Relative Speed: Opposite vs Same Direction",
    },
    summary: {
      mr: "दोन्ही गाड्या विरुद्ध दिशेने येत असतील तर वेगांची बेरीज (v₁+v₂) व एकाच दिशेने धावत असतील तर वजाबाकी (v₁−v₂) घ्यावी.",
      semi: "Opposite direction adds speeds (v₁ + v₂); Same direction subtracts speeds (v₁ − v₂); lengths ALWAYS add!",
      en: "Add lengths in every train-crossing sum; add speeds if opposite, subtract if same direction.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (सापेक्ष वेग का बदलतो?)",
      semi: "Method 1: Zero Base (Intuition Behind Relative Speed)",
      en: "Method 1: Intuition for Opposite vs Same Direction",
    },
    basicBody: {
      mr: "समोरून येणारी गाडी झटक्यात पार होते कारण दोन्ही वेग एकत्र येतात (बेरीज). एकाच दिशेने जाताना पुढची गाडी पुढे सरकत असल्याने सापेक्ष वेग कमी होतो (वजाबाकी).",
      semi: "Head-on closure sums both speeds; chasing/overtaking only closes the gap at (v₁ − v₂).",
      en: "Closing gap happens faster when approaching (v₁ + v₂) and slower when overtaking (v₁ − v₂).",
    },
    shortcutTitle: {
      mr: "पद्धत २: लांबी नेहमी बेरीज, वेग दिशेनुसार",
      semi: "Method 2: Length Always Adds + Thief-Police Gap/v_rel",
      en: "Method 2: Unified Relative Crossing Formula",
    },
    shortcutBody: {
      mr: "वेळ = (L₁ + L₂) ÷ सापेक्ष वेग(m/s). चोर-पोलीस: पकडण्याची वेळ = प्रारंभिक अंतर ÷ (पोलीस वेग − चोर वेग).",
      semi: "Time = (L₁ + L₂) / v_rel. For Thief-Police chase: Catch Time = Gap / (v_police − v_thief).",
      en: "Time = (L₁ + L₂) / v_rel (Opposite: v₁+v₂, Same: |v₁−v₂|).",
    },
    shortcutFormulaLatex:
      "T = \\frac{L_1 + L_2}{(v_1 \\pm v_2)\\times\\frac{5}{18}} \\quad (\\text{Opp } +,\\; \\text{Same } -)",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): १४० मी व १६० मी लांबीच्या दोन रेल्वे अनुक्रमे ६० km/h व ४८ km/h वेगाने विरुद्ध दिशेने धावत असल्यास किती सेकंदांत एकमेकींना ओलांडतील?",
      semi: "Ex (MPSC): 140m (60 km/h) & 160m (48 km/h) trains run opposite. Crossing time?",
      en: "Ex (MPSC): 140m (60 km/h) & 160m (48 km/h) in opposite directions. Time to cross?",
    },
    exampleAnswer: {
      mr: "एकूण अंतर = ३०० मी; सापेक्ष वेग = ६० + ४८ = १०८ km/h = ३० m/s ⇒ वेळ = ३०० ÷ ३० = १० सेकंद!",
      semi: "L = 300m; v_rel = 60+48 = 108 km/h = 30 m/s ⇒ Time = 300/30 = 10s!",
      en: "Total = 300m; v_rel = 108 km/h = 30 m/s ⇒ 10 seconds!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: समान दिशेने धावणाऱ्या रेल्वेतही विद्यार्थी लांबीची वजाबाकी (L₁ − L₂) करतात — लांबीची नेहमीच बेरीज होते!",
      semi: "Trap: Even in Same Direction overtaking, distances L₁ + L₂ ALWAYS ADD — never subtract lengths!",
      en: "Trap: Only speeds subtract in Same Direction; train lengths L₁ and L₂ always add.",
    },
  },
  {
    id: "speed-trains-m4",
    shortCode: "M4",
    badge: "बोट व प्रवाह",
    title: {
      mr: "बोट व प्रवाह + उशिरा/लवकर पोहोचण्याचा शॉर्टकट",
      semi: "Boats & Streams + Early/Late Office Distance Formula",
      en: "Boats & Streams + Late/Early Arrival Distance Trick",
    },
    summary: {
      mr: "प्रवाहाच्या दिशेने वेग D = x + y, प्रवाहाविरुद्ध U = x − y; तसेच दोन्ही वेग व वेळेतील फरकावरून अंतर थेट निघते.",
      semi: "Downstream D = x+y, Upstream U = x−y; given D & U, Boat = (D+U)/2 & Stream = (D−U)/2.",
      en: "Solve river stream problems and early/late travel distances in 10 seconds.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (प्रवाहाची मदत व विरोध)",
      semi: "Method 1: Zero Base (Stream Assists vs Opposes)",
      en: "Method 1: Downstream Push vs Upstream Drag",
    },
    basicBody: {
      mr: "संथ पाण्यात बोटीचा वेग x आणि प्रवाहाचा वेग y असल्यास, प्रवाहासोबत वेग वाढतो (x + y) व प्रवाहाविरुद्ध वेग कमी होतो (x − y).",
      semi: "Water adds speed +y going downstream (D = x + y) and opposes by −y going upstream (U = x − y).",
      en: "With still-water speed x and stream y: Downstream D = x+y, Upstream U = x−y.",
    },
    shortcutTitle: {
      mr: "पद्धत २: (D±U)/2 व उशिरा-लवकर अंतर सूत्र",
      semi: "Method 2: Boat/Stream Reverse + Late-Early Shortcut",
      en: "Method 2: Instant Formulas for Boats & Arrival Gap",
    },
    shortcutBody: {
      mr: "x = (D + U)/2, y = (D − U)/2. दोन वेगांत वेळेचा फरक Δt (तासांत) असल्यास अंतर = [v₁·v₂ ÷ (v₁ − v₂)] × Δt.",
      semi: "Boat x = (D+U)/2, Stream y = (D−U)/2. Late/Early Distance = (v₁v₂ / |v₁−v₂|) × (Δt in hrs).",
      en: "x = (D+U)/2, y = (D−U)/2. Distance when arrival shifts by Δt = (v₁v₂/|v₁−v₂|) × Δt.",
    },
    shortcutFormulaLatex:
      "x = \\frac{D+U}{2},\\; y = \\frac{D-U}{2} \\quad|\\quad \\text{Dist} = \\frac{v_1 v_2}{|v_1-v_2|}\\times\\Delta t",
    examplePrompt: {
      mr: "उदा. (MPSC / TCS): एक बोट प्रवाहाच्या दिशेने १६ km/h व विरुद्ध दिशेने १० km/h वेगाने जाते, तर प्रवाहाचा वेग किती?",
      semi: "Ex (TCS): Downstream speed = 16 km/h, Upstream = 10 km/h. Stream speed y = ?",
      en: "Ex: Downstream = 16 km/h, Upstream = 10 km/h. Find stream speed.",
    },
    exampleAnswer: {
      mr: "प्रवाहाचा वेग y = (१६ − १०) ÷ २ = ३ km/h (आणि संथ पाण्यात बोट x = (१६+१०)÷२ = १३ km/h).",
      semi: "Stream y = (16 − 10) / 2 = 3 km/h (Still Boat x = 13 km/h).",
      en: "y = (16 − 10) / 2 = 3 km/h.",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: एकदा ५ मिनिटे लवकर आणि दुसऱ्या वेळी १० मिनिटे उशिरा पोहोचल्यास Δt = १० − ५ = ५ नव्हे, तर बेरीज १५ मिनिटे (१५/६० तास) होते!",
      semi: "Trap: '5 min Early + 10 min Late' gives Δt = 15 min (ADD opposite early/late, subtract same-side early/early!).",
      en: "Trap: Opposite arrival signs (Early + Late) ADD to give total Δt; same signs (Late + Late) subtract!",
    },
  },
];

export const SPEED_TRAINS_GAME_DECK: ChapterGameDeck = {
  chapterId: "speed-trains",
  chapterTitle: {
    mr: "वेग, वेळ, अंतर — रेल्वे व बोट",
    semi: "Speed, Trains & Boats",
    en: "Speed, Trains & Boats",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत ५/१८, रेल्वे पूल आणि बोट-प्रवाहाचे वेगवान प्रश्न सोडवा!",
    semi: "60-second Police Bharti, TCS & MPSC Speed Drill!",
    en: "Test your 15-sec speed conversions, train crossings & boat tricks!",
  },
  matchSubtitle: {
    mr: "रेल्वे व बोट-प्रवाह शॉर्टकट सूत्रांच्या अचूक जोड्या जुळवा.",
    semi: "Match Speed, Train & Boat Situations with Exact Formulas.",
    en: "Match Speed, Train & Stream scenarios to their formulas.",
  },
  sprintCards: [
    {
      id: "st-s1",
      prompt: {
        mr: "७२ km/h या वेगाचे मीटर/सेकंद (m/s) मध्ये रूपांतर किती?",
        semi: "Convert 72 km/h into m/s:",
        en: "Convert 72 km/h to m/s:",
      },
      promptLatex: "72 \\times \\frac{5}{18}",
      options: [
        { label: "15 m/s", correct: false },
        { label: "20 m/s", correct: true },
        { label: "25 m/s", correct: false },
        { label: "18 m/s", correct: false },
      ],
      hint: {
        mr: "72 × 5/18 = 4 × 5 = 20 m/s.",
        semi: "72 × 5/18 = 20 m/s.",
        en: "72 × 5/18 = 20 m/s.",
      },
    },
    {
      id: "st-s2",
      prompt: {
        mr: "२५ m/s या वेगाचे km/h मध्ये रूपांतर किती?",
        semi: "Convert 25 m/s into km/h:",
        en: "Convert 25 m/s to km/h:",
      },
      promptLatex: "25 \\times \\frac{18}{5}",
      options: [
        { label: "72 km/h", correct: false },
        { label: "80 km/h", correct: false },
        { label: "90 km/h", correct: true },
        { label: "108 km/h", correct: false },
      ],
      hint: {
        mr: "25 × 18/5 = 5 × 18 = 90 km/h.",
        semi: "25 × 18/5 = 90 km/h.",
        en: "25 × 18/5 = 90 km/h.",
      },
    },
    {
      id: "st-s3",
      prompt: {
        mr: "२० km/h ने जाऊन ३० km/h वेगाने तेच अंतर परत आल्यास सरासरी वेग किती?",
        semi: "Goes at 20 km/h & returns same distance at 30 km/h. Avg Speed?",
        en: "Average speed for equal distances at 20 km/h and 30 km/h:",
      },
      promptLatex: "\\frac{2(20)(30)}{20+30}",
      options: [
        { label: "25 km/h", correct: false },
        { label: "24 km/h", correct: true },
        { label: "26 km/h", correct: false },
        { label: "22 km/h", correct: false },
      ],
      hint: {
        mr: "(2 × 20 × 30) / 50 = 1200 / 50 = 24 km/h.",
        semi: "2xy/(x+y) = 1200/50 = 24 km/h.",
        en: "1200 / 50 = 24 km/h.",
      },
    },
    {
      id: "st-s4",
      prompt: {
        mr: "१५० मी लांबीची रेल्वे ५४ km/h वेगाने एका स्थिर खांबाला किती सेकंदांत ओलांडेल?",
        semi: "150m train at 54 km/h crosses an electric pole in:",
        en: "150m train at 54 km/h crosses a pole in:",
      },
      options: [
        { label: "8 sec", correct: false },
        { label: "10 sec", correct: true },
        { label: "12 sec", correct: false },
        { label: "15 sec", correct: false },
      ],
      hint: {
        mr: "वेग = 54×5/18 = 15 m/s; वेळ = 150 ÷ 15 = 10 सेकंद.",
        semi: "Speed = 15 m/s; Time = 150 / 15 = 10s.",
        en: "54 km/h = 15 m/s ⇒ 150/15 = 10s.",
      },
    },
    {
      id: "st-s5",
      prompt: {
        mr: "१८० मी रेल्वे ७२ km/h वेगाने २२० मी लांबीचा प्लॅटफॉर्म किती सेकंदांत ओलांडेल?",
        semi: "180m train at 72 km/h crosses a 220m platform in:",
        en: "180m train at 72 km/h crosses a 220m platform in:",
      },
      options: [
        { label: "11 sec", correct: false },
        { label: "18 sec", correct: false },
        { label: "20 sec", correct: true },
        { label: "22 sec", correct: false },
      ],
      hint: {
        mr: "(180+220) ÷ 20 m/s = 400 ÷ 20 = 20 sec.",
        semi: "400m / 20 m/s = 20 sec.",
        en: "(180+220) / 20 = 20s.",
      },
    },
    {
      id: "st-s6",
      prompt: {
        mr: "१४० मी (६० km/h) व १६० मी (४८ km/h) या दोन रेल्वे विरुद्ध दिशेने एकमेकींना किती सेकंदांत पार करतील?",
        semi: "140m (60 km/h) & 160m (48 km/h) trains run opposite. Crossing time?",
        en: "Crossing time for 140m (60 km/h) & 160m (48 km/h) opposite trains:",
      },
      options: [
        { label: "10 sec", correct: true },
        { label: "15 sec", correct: false },
        { label: "25 sec", correct: false },
        { label: "90 sec", correct: false },
      ],
      hint: {
        mr: "अंतर = 300m; वेग = 60+48 = 108 km/h = 30 m/s ⇒ 10s.",
        semi: "300m / 30 m/s = 10 sec.",
        en: "300 / (108 × 5/18) = 10s.",
      },
    },
    {
      id: "st-s7",
      prompt: {
        mr: "प्रवाहाच्या दिशेने वेग १६ km/h व विरुद्ध दिशेने १० km/h असल्यास प्रवाहाचा वेग किती?",
        semi: "Downstream = 16 km/h, Upstream = 10 km/h. Stream speed?",
        en: "Downstream 16 km/h, Upstream 10 km/h. Stream speed:",
      },
      options: [
        { label: "3 km/h", correct: true },
        { label: "6 km/h", correct: false },
        { label: "13 km/h", correct: false },
        { label: "2 km/h", correct: false },
      ],
      hint: {
        mr: "प्रवाह y = (16 − 10) ÷ 2 = 3 km/h.",
        semi: "(D − U) / 2 = (16 − 10) / 2 = 3 km/h.",
        en: "(16 − 10) / 2 = 3 km/h.",
      },
    },
    {
      id: "st-s8",
      prompt: {
        mr: "संथ पाण्यात बोटीचा वेग १२ km/h आणि प्रवाहाचा वेग ३ km/h असल्यास प्रवाहाच्या विरुद्ध वेग किती?",
        semi: "Boat = 12 km/h, Stream = 3 km/h. Upstream speed?",
        en: "Still boat = 12 km/h, Stream = 3 km/h. Upstream speed:",
      },
      options: [
        { label: "15 km/h", correct: false },
        { label: "9 km/h", correct: true },
        { label: "4 km/h", correct: false },
        { label: "7.5 km/h", correct: false },
      ],
      hint: {
        mr: "प्रवाहाविरुद्ध U = x − y = 12 − 3 = 9 km/h.",
        semi: "Upstream = 12 − 3 = 9 km/h.",
        en: "12 − 3 = 9 km/h.",
      },
    },
    {
      id: "st-s9",
      prompt: {
        mr: "समान दिशेने ५० km/h व ३२ km/h वेगाने जाणाऱ्या १२० मी व १३० मी रेल्वे किती सेकंदांत ओलांडतील?",
        semi: "120m (50 km/h) overtakes 130m (32 km/h) same direction in:",
        en: "120m at 50 km/h overtakes 130m at 32 km/h (same direction):",
      },
      options: [
        { label: "25 sec", correct: false },
        { label: "50 sec", correct: true },
        { label: "40 sec", correct: false },
        { label: "60 sec", correct: false },
      ],
      hint: {
        mr: "अंतर = 250m; सापेक्ष वेग = 50−32 = 18 km/h = 5 m/s ⇒ 250÷5 = 50s.",
        semi: "250m / (18×5/18 = 5 m/s) = 50 sec.",
        en: "250m / 5 m/s = 50s.",
      },
    },
    {
      id: "st-s10",
      prompt: {
        mr: "चोर १०० मी पुढे असून ८ m/s वेगाने पळतोय; पोलीस १० m/s ने पाठलाग करत असल्यास किती सेकंदांत पकडतील?",
        semi: "Thief is 100m ahead at 8 m/s; Police chases at 10 m/s. Catch time?",
        en: "Thief 100m ahead (8 m/s), Police chases at 10 m/s. Catch time:",
      },
      options: [
        { label: "40 sec", correct: false },
        { label: "50 sec", correct: true },
        { label: "10 sec", correct: false },
        { label: "25 sec", correct: false },
      ],
      hint: {
        mr: "वेळ = अंतर ÷ सापेक्ष वेग = 100 ÷ (10 − 8) = 50 सेकंद.",
        semi: "100 / (10 − 8) = 50 sec.",
        en: "100 / (10 − 8) = 50s.",
      },
    },
  ],
  matchRounds: [
    {
      id: "st-mr-1",
      title: {
        mr: "राउंड १: रूपांतरण व रेल्वे सूत्रे",
        semi: "Round 1: Conversions & Train Rules",
        en: "Round 1: Units & Crossing Formulas",
      },
      pairs: [
        { id: "stp1", left: "km/h → m/s", rightLatex: "\\times\\frac{5}{18}" },
        { id: "stp2", left: "m/s → km/h", rightLatex: "\\times\\frac{18}{5}" },
        { id: "stp3", left: "सरासरी वेग (समान अंतर)", rightLatex: "\\frac{2xy}{x+y}" },
        { id: "stp4", left: "रेल्वे + पूल अंतर", rightLatex: "L_1 + L_2" },
      ],
    },
    {
      id: "st-mr-2",
      title: {
        mr: "राउंड २: सापेक्ष वेग व बोट-प्रवाह",
        semi: "Round 2: Relative Speed & Stream Formulas",
        en: "Round 2: Relative Motion & River Streams",
      },
      pairs: [
        { id: "stp5", left: "विरुद्ध दिशा वेग", rightLatex: "v_1 + v_2" },
        { id: "stp6", left: "समान दिशा वेग", rightLatex: "|v_1 - v_2|" },
        { id: "stp7", left: "संथ पाण्यात बोट (x)", rightLatex: "\\frac{D+U}{2}" },
        { id: "stp8", left: "प्रवाहाचा वेग (y)", rightLatex: "\\frac{D-U}{2}" },
      ],
    },
  ],
};
