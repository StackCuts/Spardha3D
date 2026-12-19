import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const LCM_HCF_MODULES: ChapterTopicModule[] = [
  {
    id: "lcm-hcf-m1",
    shortCode: "M1",
    badge: "शून्य पाया व शिडी पद्धत",
    title: {
      mr: "शून्य पाया: म.सा.वी. (HCF) बनाम ल.सा.वी. (LCM) — शिडी पद्धत व सहमूळ संख्या",
      semi: "Zero Foundation: HCF vs LCM via Division Ladder & Co-Prime Rules",
      en: "Foundation: HCF, LCM, Division Ladder & Co-Primes",
    },
    summary: {
      mr: "म.सा.वी. म्हणजे सर्व संख्यांना भाग जाणारा सर्वात मोठा कॉमन भाग; तर ल.सा.वी. म्हणजे सर्व संख्यांनी भाग जाणारी सर्वात लहान संख्या. एकाच शिडीतून दोन्ही काढा!",
      semi: "HCF stops as soon as no factor divides ALL numbers; LCM continues dividing until all rows hit 1. Extract both together from one ladder!",
      en: "Compute both HCF and LCM from a single common division ladder and master co-prime shortcuts.",
    },
    basicTitle: {
      mr: "पद्धत १: एकाच 'शिडी पद्धती'ने HCF आणि LCM (उदा. 24, 36, 48)",
      semi: "Method 1: One Common Ladder for Both HCF & LCM",
      en: "Method 1: Combined Division Ladder",
    },
    basicBody: {
      mr: "24, 36, 48 ला तिघांनाही भाग जाईपर्यंत भागा: 2 ने भागल्यावर (12, 18, 24), पुन्हा 2 ने (6, 9, 12), पुन्हा 3 ने (2, 3, 4). तिघांना भाग थांबला ⇒ HCF = 2×2×3 = 12! पुढे 1 उरेपर्यंत भागून सर्वांचा गुणाकार ⇒ LCM = 144!",
      semi: "Divide 24, 36, 48 while ALL share a factor: ÷2 → (12,18,24), ÷2 → (6,9,12), ÷3 → (2,3,4). Stop for HCF = 2×2×3 = 12! Continue dividing pairs down to (1,1,1) for LCM = 12×2×3×2 = 144.",
      en: "Common divisors multiply to HCF; continuing until all quotients reach 1 yields LCM.",
    },
    shortcutTitle: {
      mr: "पद्धत २: सहमूळ (Co-Prime) व 'दोन संख्यांत फरक' १५-सेकंद म.सा.वी. ट्रिक",
      semi: "Method 2: Co-Prime Shortcut & Difference Method for HCF",
      en: "Method 2: Co-Prime & Gap Trick for HCF",
    },
    shortcutBody: {
      mr: "ज्या संख्यांमध्ये 1 सोडून कोणताच कॉमन भाग नसतो (उदा. क्रमवार संख्या 15, 16 किंवा दोन मूळ संख्या) त्यांचा HCF = 1 आणि LCM = सरळ त्यांचा गुणाकार! तसेच मोठ्या संख्यांचा HCF त्यांच्यातील सर्वात लहान फरकाचा (Diff) विभाजक असतो.",
      semi: "Co-primes (like consecutive 15 & 16 or distinct primes) always have HCF = 1 and LCM = Product! For large numbers, HCF always divides the smallest gap between them.",
      en: "Consecutive integers are always co-prime (HCF = 1, LCM = Product); HCF divides |a − b|.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\text{सहमूळ (Co-prime): } \\mathrm{HCF}=1,\\; \\mathrm{LCM}=a\\times b \\\\[4pt] \\text{HCF always divides } |a-b| \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): दोन सहमूळ संख्यांचा गुणाकार 117 असल्यास त्यांचा ल.सा.वी. व म.सा.वी. किती?",
      semi: "Ex (Police Bharti): Product of two co-prime numbers is 117. Find their LCM and HCF.",
      en: "Ex: Product of two co-primes is 117; find their LCM and HCF.",
    },
    exampleAnswer: {
      mr: "HCF = 1 आणि LCM = 117 — सहमूळ संख्यांचा म.सा.वी. नेहमी 1 असतो, त्यामुळे ल.सा.वी. हा त्यांच्या गुणाकाराएवढाच (117) असतो!",
      semi: "HCF = 1 and LCM = 117 — since co-primes share no common factor > 1, their LCM equals their product 117.",
      en: "HCF = 1; LCM = 117.",
    },
    examTrap: {
      mr: "'सहमूळ (Co-prime)' म्हणजे दोन्ही संख्या मूळ (Prime) असाव्यात असे नाही! 8 आणि 9 दोन्ही संयुक्त आहेत, पण म.सा.वी. 1 असल्याने त्या सहमूळ आहेत.",
      semi: "Co-prime numbers do NOT have to be prime! 8 and 9 are composite, yet HCF(8, 9) = 1 makes them co-prime.",
      en: "Co-prime means HCF = 1, not that each number itself is prime.",
    },
  },
  {
    id: "lcm-hcf-m2",
    shortCode: "M2",
    badge: "सुवर्ण नियम व अपूर्णांक",
    title: {
      mr: "सुवर्ण नियम (LCM × HCF = a × b), गुणोत्तर व अपूर्णांकांचा ल.सा.वी.–म.सा.वी.",
      semi: "Golden Product Rule (a × b = LCM × HCF), Ratios & Fraction LCM/HCF",
      en: "Product Rule, Ratio Formula & Fractions LCM/HCF",
    },
    summary: {
      mr: "सरळसेवा व MPSC मधील दोन मोठे टाइप: (१) एक संख्या दिल्यास दुसरी काढणे, आणि (२) 2/3, 4/9 यांसारख्या अपूर्णांकांचा ल.सा.वी. किंवा म.सा.वी. ५ सेकंदांत काढणे!",
      semi: "Solve missing-number & ratio problems via LCM×HCF = a×b, and compute fraction LCM/HCF in 5 seconds without converting to decimals!",
      en: "Apply the 2-number product theorem and the numerator/denominator fraction rules.",
    },
    basicTitle: {
      mr: "पद्धत १: सुवर्ण नियम व गुणोत्तर (Ratio h·x, h·y ⇒ LCM = h·x·y)",
      semi: "Method 1: Golden Rule & Ratio Scaling (h·x, h·y)",
      en: "Method 1: Product & Ratio Identity",
    },
    basicBody: {
      mr: "फक्त २ संख्यांसाठी: पहिली संख्या × दुसरी संख्या = LCM × HCF. तसेच दोन संख्यांचे गुणोत्तर 3:4 व म.सा.वी. 5 असल्यास संख्या 15, 20 आणि ल.सा.वी. सरळ 5 × 3 × 4 = 60 येतो!",
      semi: "For 2 numbers: a × b = LCM × HCF. If two numbers are in ratio x:y (coprime) with HCF = h, numbers are h·x, h·y and LCM = h·x·y immediately!",
      en: "Use a × b = LCM × HCF, and for ratio x:y with HCF h, compute LCM = h·x·y.",
    },
    shortcutTitle: {
      mr: "पद्धत २: अपूर्णांक ट्रिक ('जे काढायचे ते अंशाचे, उलट छेदाचे!')",
      semi: "Method 2: Fraction LCM & HCF Shortcut",
      en: "Method 2: Fraction LCM / HCF Formula",
    },
    shortcutBody: {
      mr: "अपूर्णांकांचा LCM काढायचा असल्यास अंशाचा LCM भागिले छेदाचा HCF करा; आणि HCF काढायचा असल्यास अंशाचा HCF भागिले छेदाचा LCM घ्या! (फक्त आधी प्रत्येक अपूर्णांक संक्षिप्त रूपात असू द्या.)",
      semi: "Fraction LCM = LCM(Numerators) ÷ HCF(Denominators); Fraction HCF = HCF(Numerators) ÷ LCM(Denominators). Always reduce each fraction to lowest form first!",
      en: "Reduce fractions first, then match the requested operation on numerators and the opposite on denominators.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\mathrm{LCM}\\left(\\frac{a}{b},\\frac{c}{d}\\right)=\\frac{\\mathrm{LCM}(a,c)}{\\mathrm{HCF}(b,d)},\\quad \\mathrm{HCF}\\left(\\frac{a}{b},\\frac{c}{d}\\right)=\\frac{\\mathrm{HCF}(a,c)}{\\mathrm{LCM}(b,d)} \\\\[4pt] a \\times b = \\mathrm{LCM} \\times \\mathrm{HCF} \\;(\\text{फक्त }2\\text{ संख्यांसाठी}) \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (TCS / MPSC): 2/3, 4/9 आणि 5/6 यांचा ल.सा.वी. (LCM) काढा.",
      semi: "Ex (TCS / MPSC): Find the LCM of 2/3, 4/9, and 5/6.",
      en: "Ex: Calculate the LCM of 2/3, 4/9, and 5/6.",
    },
    exampleAnswer: {
      mr: "20/3 — अंशाचा LCM(2, 4, 5) = 20 आणि छेदाचा HCF(3, 9, 6) = 3 ⇒ उत्तर = 20/3!",
      semi: "20/3 — LCM(2, 4, 5) = 20 over HCF(3, 9, 6) = 3 gives 20/3 directly.",
      en: "LCM(2,4,5) / HCF(3,9,6) = 20/3.",
    },
    examTrap: {
      mr: "(१) a × b = LCM × HCF हा नियम फक्त २ संख्यांसाठीच लागू होतो, ३ संख्यांसाठी नाही! (२) अपूर्णांक (उदा. 4/6) आधी संक्षिप्त (2/3) केल्याशिवाय सूत्र लावू नका.",
      semi: "(1) Product rule LCM×HCF = Product holds ONLY for 2 numbers, never 3! (2) Always simplify fractions (e.g., 4/6 → 2/3) before taking LCM/HCF.",
      en: "Never apply a×b = LCM×HCF to three numbers, and always reduce fractions first.",
    },
  },
  {
    id: "lcm-hcf-m3",
    shortCode: "M3",
    badge: "घंटा, ट्रॅक व फरशा",
    title: {
      mr: "व्यावहारिक प्रश्न: घंटा वाजणे, वर्तुळाकार ट्रॅक (+1 सापळा!) व चौरस फरशा",
      semi: "Word Problems: Ringing Bells (+1 Trap!), Circular Laps & Room Tiles",
      en: "Applications: Bells, Circular Tracks & Square Tiling",
    },
    summary: {
      mr: "'पुन्हा एकत्र कधी?' विचारल्यास नेहमी LCM काढा; तर 'मोठ्यात मोठी समान फरशी/माप/गट' विचारल्यास HCF काढा. घंटा मोजणीत सुरुवातीची '+1' घंटा विसरू नका!",
      semi: "Use LCM whenever events synchronize again (bells, lights, laps); use HCF when cutting/tiling into largest equal squares. Always watch the t=0 '+1' bell trap!",
      en: "Match 'meet again' phrasing to LCM (+1 initial count) and 'largest equal tile/container' to HCF.",
    },
    basicTitle: {
      mr: "पद्धत १: घंटा / ट्रॅफिक दिवे / धावपट्टी (LCM + सुरुवातीची +1 मोजणी)",
      semi: "Method 1: Synchronization Bells & Circular Track Laps",
      en: "Method 1: Bell Intervals & +1 Rule",
    },
    basicBody: {
      mr: "एकत्र वाजण्याचा कालावधी = सर्व वेळांचा LCM. जर 't = 0 ला एकत्र वाजून पुढच्या T मिनिटांत एकूण किती वेळा एकत्र वाजतील?' असे विचारले तर उत्तर = (T ÷ LCM) + 1 (कारण t = 0 ची पहिली वेळ मोजावी लागते!).",
      semi: "Sync interval = LCM of individual periods. Total simultaneous rings over duration T starting together at t = 0 equals (T ÷ LCM) + 1!",
      en: "Wait time equals LCM of cycles; total simultaneous events from t = 0 over T equal ⌊T / LCM⌋ + 1.",
    },
    shortcutTitle: {
      mr: "पद्धत २: खोलीत कमीतकमी चौरस फरशा (Side = HCF, Tiles = (L÷H)×(B÷H))",
      semi: "Method 2: Minimum Square Tiles & Maximum Container Size",
      en: "Method 2: Tiling & Equal-Group HCF Trick",
    },
    shortcutBody: {
      mr: "L × B खोलीत कमीतकमी चौरस फरशा लावायच्या असल्यास प्रत्येक फरशीची बाजू H = HCF(L, B) घ्या. मग एकूण फरशा सरळ (L ÷ H) × (B ÷ H) करा — मोठा गुणाकार टाळून २ सेकंदांत उत्तर!",
      semi: "Largest square tile side is H = HCF(L, B). Minimum tile count is simply (L ÷ H) × (B ÷ H) — no messy large multiplication!",
      en: "Tile side equals HCF(L, B) and total tiles equal (L / H) × (B / H).",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\text{एकूण घंटा} = \\left\\lfloor \\frac{T}{\\mathrm{LCM}} \\right\\rfloor + 1 \\\\[4pt] \\text{किमान चौरस फरशा} = \\frac{L}{\\mathrm{HCF}(L,B)} \\times \\frac{B}{\\mathrm{HCF}(L,B)} \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): सहा घंटा 2, 4, 6, 8, 10, 12 सेकंदांनी वाजतात. सुरुवातीपासून 30 मिनिटांत त्या एकूण किती वेळा एकत्र वाजतील?",
      semi: "Ex (Police Bharti): Six bells toll at 2, 4, 6, 8, 10, 12s. Including the first ring, how many times do they toll together in 30 minutes?",
      en: "Ex: Six bells toll every 2,4,6,8,10,12s. How many times together in 30 mins from start?",
    },
    exampleAnswer: {
      mr: "16 वेळा — LCM(2, 4, 6, 8, 10, 12) = 120 सेकंद = 2 मिनिटे. त्यामुळे 30 मिनिटांत (30 ÷ 2) + 1 = 15 + 1 = 16 वेळा एकत्र वाजतील!",
      semi: "16 times — LCM = 120s = 2 min. Over 30 mins, (30 ÷ 2) + 1 = 16 times!",
      en: "LCM = 120s (2 min) ⇒ (30/2) + 1 = 16 times.",
    },
    examTrap: {
      mr: "90% विद्यार्थी 30 ÷ 2 = 15 ला टिक करतात आणि t = 0 ची सुरुवातीची पहिली घंटा (+1) विसरतात! प्रश्न 'सुरुवातीला एकत्र वाजल्यानंतर 30 मिनिटांत एकूण' असा असेल तर +1 नक्की करा.",
      semi: "90% pick 30/2 = 15 and forget the +1 initial ring at t = 0! Check whether 'starting together / एकूण किती वेळा' is included.",
      en: "Remember +1 whenever the count includes the initial simultaneous event at t = 0.",
    },
  },
  {
    id: "lcm-hcf-m4",
    shortCode: "M4",
    badge: "बाकी उरणारे MPSC प्रकार",
    title: {
      mr: "बाकी उरणारे सर्व ३ MPSC प्रकार (समान बाकी, समान फरक व अज्ञात समान बाकी)",
      semi: "All 3 Exam Remainder Cases: Same Remainder, Constant Gap & HCF Diff",
      en: "All 3 LCM & HCF Remainder Word Problem Templates",
    },
    summary: {
      mr: "बाकी उरणारे प्रश्न MPSC Combine मध्ये हुकमी गुण देतात. फक्त तीन पॅटर्न पाठ ठेवा: (1) k·LCM + r, (2) k·LCM − d (वेगळी बाकी), (3) HCF(|a−b|, |b−c|).",
      semi: "Master the 3 golden remainder templates: LCM + r (same remainder), LCM − d (different remainders with constant divisor-gap d), and HCF of pairwise differences!",
      en: "Distinguish fixed-remainder LCM, constant-gap LCM, and equal-unknown-remainder HCF cases.",
    },
    basicTitle: {
      mr: "प्रकार १ व २: LCM मध्ये समान बाकी (+r) बनाम वेगवेगळी बाकी (−d)",
      semi: "Types 1 & 2: LCM + r (Same) vs LCM − d (Constant Gap)",
      en: "Types 1 & 2: LCM Remainder Templates",
    },
    basicBody: {
      mr: "जेव्हा प्रत्येक वेळी एकच बाकी r उरते, तेव्हा उत्तर = k·LCM + r. जेव्हा भाजक (12, 15, 18) व बाकी (10, 13, 16) वेगवेगळी पण फरक समान d = 2 असतो, तेव्हा उत्तर = k·LCM − d (येथे 180 − 2 = 178)!",
      semi: "Same remainder r ⇒ k·LCM + r. Different remainders with uniform gap d = (divisor − remainder), e.g. 12−10 = 15−13 = 18−16 = 2 ⇒ k·LCM − 2 = 178!",
      en: "Add uniform remainder r to LCM; subtract constant (divisor − remainder) gap d from LCM.",
    },
    shortcutTitle: {
      mr: "प्रकार ३: HCF — ठराविक बाकी r किंवा 'अज्ञात समान बाकी' (Diff Trick)",
      semi: "Type 3: HCF Leaving Remainder r or Unknown Same Remainder",
      en: "Type 3: HCF Remainder & Pairwise Difference Rule",
    },
    shortcutBody: {
      mr: "a, b, c ला भागल्यास अनुक्रमे r₁, r₂, r₃ बाकी उरवणारी मोठी संख्या = HCF(a−r₁, b−r₂, c−r₃). जर 'प्रत्येक वेळी समान बाकी' सांगितली पण r दिलाच नसेल, तर बाकी वजा न करता सरळ फरक घ्या: HCF(|a−b|, |b−c|, |c−a|)!",
      semi: "Given remainders r₁, r₂, r₃ ⇒ HCF(a−r₁, b−r₂, c−r₃). If 'same remainder' is stated WITHOUT giving r, compute HCF(|a−b|, |b−c|, |c−a|) directly!",
      en: "Subtract known remainders before taking HCF; take pairwise differences when the common remainder is unknown.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\text{समान बाकी } r \\Rightarrow k\\cdot\\mathrm{LCM}+r \\quad|\\quad \\text{समान फरक } d \\Rightarrow k\\cdot\\mathrm{LCM}-d \\\\[4pt] \\text{HCF अज्ञात समान बाकी} \\Rightarrow \\mathrm{HCF}(|a-b|, |b-c|, |c-a|) \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): ज्या सर्वात मोठ्या संख्येने 43, 91 आणि 183 ला भागल्यास प्रत्येक वेळी समान बाकी उरेल, ती संख्या कोणती?",
      semi: "Ex (MPSC Combine): Find the greatest number dividing 43, 91, and 183 leaving the same remainder in each case.",
      en: "Ex: Greatest divisor of 43, 91, 183 leaving the same remainder.",
    },
    exampleAnswer: {
      mr: "4 — फरक काढा: 91−43 = 48, 183−91 = 92, 183−43 = 140. आता HCF(48, 92, 140) = 4 (तपासून पहा: प्रत्येक वेळी बाकी 3 उरते!).",
      semi: "4 — Pairwise gaps: 91−43 = 48, 183−91 = 92, 183−43 = 140. HCF(48, 92, 140) = 4!",
      en: "HCF(48, 92, 140) = 4.",
    },
    examTrap: {
      mr: "LCM मध्ये वेगवेगळ्या बाकीच्या वेळी बाकी मिळवण्याची चूक होते! नेहमी भाजकातून बाकी वजा करून समान फरक d काढा आणि तो LCM मधून वजा (LCM − d) करा.",
      semi: "For different remainders in LCM problems, NEVER add remainders — find the uniform gap d = divisor − remainder and SUBTRACT d from LCM!",
      en: "Always subtract the common gap d from LCM (never add) in multi-remainder LCM questions.",
    },
  },
];

export const LCM_HCF_GAME_DECK: ChapterGameDeck = {
  chapterId: "lcm-hcf",
  chapterTitle: {
    mr: "ल.सा.वी. व म.सा.वी. (LCM & HCF)",
    semi: "LCM & HCF (ल.सा.वी. व म.सा.वी.)",
    en: "LCM & HCF",
  },
  sprintSubtitle: {
    mr: "सहमूळ, अपूर्णांक, घंटा, फरशा व MPSC बाकी प्रश्नांचे १० जलद सवाल!",
    semi: "10 rapid exam drills on co-primes, fraction LCM/HCF, bells, tiles & remainder traps!",
    en: "10 rapid drills across LCM & HCF question patterns.",
  },
  matchSubtitle: {
    mr: "प्रमुख LCM–HCF नियम आणि त्यांचे तत्काळ सूत्र/उत्तर जोडा!",
    semi: "Match core LCM & HCF problem templates with their 5-second formulas!",
    en: "Match LCM & HCF rules with their exact formulas.",
  },
  sprintCards: [
    {
      id: "lh-s1",
      prompt: {
        mr: "24 आणि 36 या दोन संख्यांचा म.सा.वी. (HCF) आणि ल.सा.वी. (LCM) अनुक्रमे किती?",
        semi: "What are the HCF and LCM of 24 and 36 respectively?",
        en: "Find the HCF and LCM of 24 and 36.",
      },
      options: [
        { label: "12 आणि 72", correct: true },
        { label: "6 आणि 72", correct: false },
        { label: "12 आणि 108", correct: false },
        { label: "24 आणि 36", correct: false },
      ],
      hint: {
        mr: "दोघांतील फरक 12 ने दोघांना भाग जातो ⇒ HCF = 12; LCM = (24×36)÷12 = 72!",
        semi: "Gap 36−24 = 12 divides both ⇒ HCF = 12; LCM = 72!",
        en: "HCF = 12, LCM = 72.",
      },
    },
    {
      id: "lh-s2",
      prompt: {
        mr: "दोन सहमूळ (Co-prime) संख्यांचा गुणाकार 117 आहे, तर त्यांचा ल.सा.वी. (LCM) किती?",
        semi: "The product of two co-prime numbers is 117. What is their LCM?",
        en: "Product of two co-prime numbers is 117. Find their LCM.",
      },
      options: [
        { label: "117", correct: true },
        { label: "1", correct: false },
        { label: "39", correct: false },
        { label: "13", correct: false },
      ],
      hint: {
        mr: "सहमूळ संख्यांचा HCF = 1 असतो, त्यामुळे LCM = गुणाकार ÷ 1 = 117!",
        semi: "Co-prime HCF = 1 ⇒ LCM = Product = 117!",
        en: "HCF = 1 ⇒ LCM = 117.",
      },
    },
    {
      id: "lh-s3",
      prompt: {
        mr: "दोन संख्यांचा म.सा.वी. 12 व ल.सा.वी. 144 आहे. एक संख्या 36 असल्यास दुसरी संख्या कोणती?",
        semi: "HCF and LCM of two numbers are 12 and 144. If one number is 36, find the other.",
        en: "If HCF = 12, LCM = 144 and one number is 36, find the other.",
      },
      promptLatex: "36 \\times b = 12 \\times 144",
      options: [
        { label: "48", correct: true },
        { label: "36", correct: false },
        { label: "54", correct: false },
        { label: "60", correct: false },
      ],
      hint: {
        mr: "b = (12 × 144) ÷ 36 = 144 ÷ 3 = 48!",
        semi: "b = (12 × 144) / 36 = 48.",
        en: "b = 48.",
      },
    },
    {
      id: "lh-s4",
      prompt: {
        mr: "2/3, 4/9 आणि 5/6 या अपूर्णांकांचा ल.सा.वी. (LCM) किती येईल?",
        semi: "What is the LCM of the fractions 2/3, 4/9, and 5/6?",
        en: "Compute the LCM of 2/3, 4/9, and 5/6.",
      },
      promptLatex: "\\frac{\\mathrm{LCM}(2,4,5)}{\\mathrm{HCF}(3,9,6)}",
      options: [
        { label: "20/3", correct: true },
        { label: "1/18", correct: false },
        { label: "20/18", correct: false },
        { label: "10/3", correct: false },
      ],
      hint: {
        mr: "अंशाचा LCM(2,4,5) = 20 आणि छेदाचा HCF(3,9,6) = 3 ⇒ 20/3!",
        semi: "LCM(2,4,5)/HCF(3,9,6) = 20/3.",
        en: "20/3.",
      },
    },
    {
      id: "lh-s5",
      prompt: {
        mr: "तीन घंटा 12, 15 आणि 18 सेकंदांनी वाजतात. सकाळी 8:00 ला एकत्र वाजल्यास त्या पुन्हा एकत्र कधी वाजतील?",
        semi: "Three bells toll at 12s, 15s, 18s. If they ring together at 8:00 AM, when will they ring together next?",
        en: "Bells toll every 12s, 15s, 18s from 8:00 AM. Next sync time?",
      },
      options: [
        { label: "8:03 AM", correct: true },
        { label: "8:02 AM", correct: false },
        { label: "8:05 AM", correct: false },
        { label: "8:06 AM", correct: false },
      ],
      hint: {
        mr: "LCM(12, 15, 18) = 180 सेकंद = 3 मिनिटे ⇒ 8:00 + 3 मिनिटे = 8:03 AM!",
        semi: "LCM = 180s = 3 minutes ⇒ 8:03 AM!",
        en: "180s = 3 min ⇒ 8:03 AM.",
      },
    },
    {
      id: "lh-s6",
      prompt: {
        mr: "सहा घंटा 2, 4, 6, 8, 10, 12 सेकंदांनी वाजतात. सुरुवातीला एकत्र वाजून पुढील 30 मिनिटांत त्या एकूण किती वेळा एकत्र वाजतील?",
        semi: "Six bells toll at 2,4,6,8,10,12s. Including the initial start, how many times do they toll together in 30 minutes?",
        en: "How many total simultaneous rings in 30 mins for cycles 2,4,6,8,10,12s (including t=0)?",
      },
      options: [
        { label: "16 वेळा", correct: true },
        { label: "15 वेळा", correct: false },
        { label: "30 वेळा", correct: false },
        { label: "12 वेळा", correct: false },
      ],
      hint: {
        mr: "LCM = 120 सेकंद = 2 मिनिटे ⇒ (30 ÷ 2) + सुरुवातीची 1 = 16 वेळा!",
        semi: "LCM = 2 min ⇒ (30 ÷ 2) + 1 initial ring = 16 times!",
        en: "15 + 1 = 16 times.",
      },
    },
    {
      id: "lh-s7",
      prompt: {
        mr: "36 मी. लांब व 24 मी. रुंद खोलीत कमीतकमी किती समान चौरस फरशा बसतील?",
        semi: "What is the minimum number of identical square tiles required to pave a 36m × 24m floor?",
        en: "Minimum square tiles for a 36m × 24m room?",
      },
      options: [
        { label: "6 फरशा", correct: true },
        { label: "12 फरशा", correct: false },
        { label: "24 फरशा", correct: false },
        { label: "18 फरशा", correct: false },
      ],
      hint: {
        mr: "बाजू H = HCF(36, 24) = 12m ⇒ फरशा = (36÷12) × (24÷12) = 3 × 2 = 6!",
        semi: "Tile side = HCF(36, 24) = 12m ⇒ (36/12) × (24/12) = 6 tiles.",
        en: "3 × 2 = 6 tiles.",
      },
    },
    {
      id: "lh-s8",
      prompt: {
        mr: "12, 15 आणि 20 ने भागल्यास प्रत्येक वेळी बाकी 3 उरणारी सर्वात लहान संख्या कोणती?",
        semi: "Find the smallest number that leaves remainder 3 when divided by 12, 15, and 20.",
        en: "Smallest number leaving remainder 3 on division by 12, 15, 20?",
      },
      options: [
        { label: "63", correct: true },
        { label: "57", correct: false },
        { label: "60", correct: false },
        { label: "123", correct: false },
      ],
      hint: {
        mr: "समान बाकी प्रकार ⇒ LCM(12, 15, 20) + 3 = 60 + 3 = 63!",
        semi: "LCM(12, 15, 20) + 3 = 60 + 3 = 63.",
        en: "60 + 3 = 63.",
      },
    },
    {
      id: "lh-s9",
      prompt: {
        mr: "12, 15 आणि 18 ने भागल्यास अनुक्रमे 10, 13 आणि 16 बाकी उरणारी सर्वात लहान संख्या कोणती?",
        semi: "Find the smallest number leaving remainders 10, 13, 16 when divided by 12, 15, 18 respectively.",
        en: "Smallest number leaving remainders 10, 13, 16 on division by 12, 15, 18?",
      },
      options: [
        { label: "178", correct: true },
        { label: "182", correct: false },
        { label: "180", correct: false },
        { label: "88", correct: false },
      ],
      hint: {
        mr: "समान फरक d = 12−10 = 15−13 = 18−16 = 2 ⇒ LCM(12,15,18) − 2 = 180 − 2 = 178!",
        semi: "Constant gap d = 2 ⇒ LCM(12,15,18) − 2 = 180 − 2 = 178!",
        en: "180 − 2 = 178.",
      },
    },
    {
      id: "lh-s10",
      prompt: {
        mr: "ज्या सर्वात मोठ्या संख्येने 43, 91 आणि 183 ला भागल्यास प्रत्येक वेळी समान बाकी उरते, ती संख्या कोणती?",
        semi: "Find the greatest number that divides 43, 91, and 183 leaving the same remainder each time.",
        en: "Greatest divisor of 43, 91, 183 leaving identical remainder?",
      },
      options: [
        { label: "4", correct: true },
        { label: "7", correct: false },
        { label: "9", correct: false },
        { label: "13", correct: false },
      ],
      hint: {
        mr: "अज्ञात समान बाकी ⇒ HCF(91−43, 183−91, 183−43) = HCF(48, 92, 140) = 4!",
        semi: "HCF(48, 92, 140) = 4 (common remainder is 3).",
        en: "HCF(48, 92, 140) = 4.",
      },
    },
  ],
  matchRounds: [
    {
      id: "lh-round-1",
      title: {
        mr: "फेरी १: सुवर्ण नियम, सहमूळ व अपूर्णांक ल.सा.वी.–म.सा.वी.",
        semi: "Round 1: Core Identities & Fraction Rules",
        en: "Round 1: Core LCM & HCF Formulas",
      },
      pairs: [
        { id: "lhp1", left: "दोन संख्यांचा सुवर्ण नियम", rightLatex: "a\\times b = \\mathrm{LCM}\\times\\mathrm{HCF}" },
        { id: "lhp2", left: "सहमूळ संख्या (Co-prime)", rightLatex: "\\mathrm{HCF}=1,\\; \\mathrm{LCM}=ab" },
        { id: "lhp3", left: "अपूर्णांकांचा ल.सा.वी.", rightLatex: "\\frac{\\mathrm{LCM}(\\text{अंश})}{\\mathrm{HCF}(\\text{छेद})}" },
        { id: "lhp4", left: "अपूर्णांकांचा म.सा.वी.", rightLatex: "\\frac{\\mathrm{HCF}(\\text{अंश})}{\\mathrm{LCM}(\\text{छेद})}" },
      ],
    },
    {
      id: "lh-round-2",
      title: {
        mr: "फेरी २: घंटा, फरशा आणि बाकी उरणारे प्रकार",
        semi: "Round 2: Word Problems & Remainder Cases",
        en: "Round 2: Applications & Remainders",
      },
      pairs: [
        { id: "lhp5", left: "T वेळात एकूण घंटा (t=0 धरून)", rightLatex: "\\lfloor T/\\mathrm{LCM}\\rfloor + 1" },
        { id: "lhp6", left: "L×B खोलीत किमान चौरस फरशा", rightLatex: "(L/H)\\times(B/H)" },
        { id: "lhp7", left: "समान फरक d व वेगळी बाकी", rightLatex: "k\\cdot\\mathrm{LCM} - d" },
        { id: "lhp8", left: "अज्ञात समान बाकी (HCF)", rightLatex: "\\mathrm{HCF}(|a-b|, |b-c|)" },
      ],
    },
  ],
};
