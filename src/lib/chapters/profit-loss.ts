import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const PROFIT_LOSS_MODULES: ChapterTopicModule[] = [
  {
    id: "profit-loss-m1",
    shortCode: "M1",
    badge: "CP-SP मूळ",
    title: {
      mr: "खरेदी-विक्री मूळ नियम व 'x वस्तू CP = y वस्तू SP' ट्रिक",
      semi: "CP/SP Profit Rule & Article Count Trick",
      en: "CP-Based Profit/Loss & Article Count Ratio",
    },
    summary: {
      mr: "नफा किंवा तोटा % नेहमी खरेदी किमतीवर (CP) काढला जातो! पण '१२ पेनांची खरेदी = १० पेनांची विक्री' या प्रश्नात वस्तूंची अदलाबदल करून SP च्या संख्येने भाग द्या.",
      semi: "Profit/Loss % is ALWAYS on CP — except in 'x CP = y SP' article swaps, where you divide by sold count y!",
      en: "Calculate % on CP for prices, or divide by sold article count y in 'x CP = y SP' problems.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (रुपये तुलना व गुणोत्तर)",
      semi: "Method 1: Ratio Swap (CP/SP = y/x)",
      en: "Method 1: Exact Ratio Method (CP/SP = y/x)",
    },
    basicBody: {
      mr: "जर 12 × CP = 10 × SP, तर CP / SP = 10 / 12 = 5 / 6. म्हणजे CP = ₹5 आणि SP = ₹6 ⇒ नफा ₹1 ⇒ शेकडा नफा = (1 ÷ 5) × 100 = 20%!",
      semi: "12×CP = 10×SP ⇒ CP/SP = 10/12. Profit = 12 − 10 = 2 on CP 10 ⇒ (2/10)×100 = 20%!",
      en: "12×CP = 10×SP gives CP/SP = 10/12; Profit % = (2/10) × 100 = 20%.",
    },
    shortcutTitle: {
      mr: "पद्धत २: उलटे करा (CP ₹100 + वस्तू स्वॅप ट्रिक)",
      semi: "Method 2: Article Swap (x−y)/y × 100 & SP Rule",
      en: "Method 2: 5-Sec Article Swap & Direct SP Chain",
    },
    shortcutBody: {
      mr: "वस्तू संख्येत थेट सूत्र: नफा/तोटा% = [(खरेदी वस्तू x − विक्री वस्तू y) ÷ y] × 100! आणि ₹720 ला विकल्यास 10% तोटा होत असेल तर 20% नफ्यासाठी = 720 × (120 ÷ 90) = ₹960!",
      semi: "Article Swap: (Bought x − Sold y)/Sold y × 100. New SP = Old SP × (100+Want)/(100±Old)!",
      en: "Compute (Bought − Sold)/Sold × 100; jump straight to target SP via (100+P₂)/(100±P₁).",
    },
    shortcutFormulaLatex:
      "P\\% = \\frac{\\text{SP}-\\text{CP}}{\\text{CP}}\\times 100 \\quad|\\quad x\\,\\text{CP}=y\\,\\text{SP} \\Rightarrow \\frac{x-y}{y}\\times 100",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती): १२ पेनांची खरेदी किंमत १० पेनांच्या विक्री किमतीइतकी आहे, तर शेकडा नफा किती?",
      semi: "Ex (Police Bharti): Cost price of 12 pens equals selling price of 10 pens. Profit %?",
      en: "Ex: CP of 12 pens equals SP of 10 pens. Find profit percentage.",
    },
    exampleAnswer: {
      mr: "(12 − 10) ÷ 10 × 100 = (2 ÷ 10) × 100 = 20% नफा!",
      semi: "(12 − 10) / 10 × 100 = 20% Profit!",
      en: "(12 − 10) / 10 × 100 = 20% Profit!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: १२ पेन व १० पेन पाहून '२/१२ = १६⅔%' उत्तर लावू नका — वस्तूंच्या प्रश्नात छेदात नेहमी 'विकलेल्या (SP) वस्तूंची संख्या १०' येते!",
      semi: "Trap: Do NOT divide by 12! With article counts (not rupees), ALWAYS divide by sold count 10!",
      en: "Trap: In article count swaps, divide difference by sold articles (y = 10), never by bought articles.",
    },
  },
  {
    id: "profit-loss-m2",
    shortCode: "M2",
    badge: "दोन वस्तू %",
    title: {
      mr: "समान विक्री किंमत (Same SP) व फरक-स्प्रेड प्रश्न",
      semi: "Two Items at Same SP & Profit-Loss Spread",
      en: "Equal Selling Price (±x%) & SP Difference Rule",
    },
    summary: {
      mr: "दोन वस्तू प्रत्येकी समान किमतीला विकल्या व एकावर x% नफा व दुसरीवर x% तोटा झाला, तर एकूण व्यवहारात 'ना नफा ना तोटा' होत नाही — नेहमी (x²/100)% तोटा होतो!",
      semi: "Selling two items at the SAME SP with +x% profit & −x% loss ALWAYS yields a net LOSS of x²/100%!",
      en: "Two equal-SP sales at +x% and −x% always result in an overall x²/100% loss.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (दोन्हीची स्वतंत्र CP काढणे)",
      semi: "Method 1: Find Both Cost Prices Separately",
      en: "Method 1: Individual CP Sum Comparison",
    },
    basicBody: {
      mr: "जर प्रत्येक गाय ₹9,900 ला विकली: पहिलीवर 10% नफा ⇒ CP₁ = 9900/1.1 = ₹9,000; दुसरीवर 10% तोटा ⇒ CP₂ = 9900/0.9 = ₹11,000. एकूण CP = ₹20,000 व एकूण SP = ₹19,800 ⇒ ₹200 (1%) तोटा!",
      semi: "At SP ₹9,900 each: CP₁ = 9,000, CP₂ = 11,000 ⇒ Total CP 20,000 vs Total SP 19,800 = 1% Loss!",
      en: "CP₁ = 9,000 & CP₂ = 11,000 → Total CP 20,000 vs SP 19,800 ⇒ 1% loss.",
    },
    shortcutTitle: {
      mr: "पद्धत २: रामबाण −x²/100 सूत्र व CP स्प्रेड ट्रिक",
      semi: "Method 2: Instant Loss = x²/100% & Δ% Spread",
      en: "Method 2: 2-Sec x²/100 Loss & Spread Trick",
    },
    shortcutBody: {
      mr: "समान SP नियम: नेहमी तोटा% = x² ÷ 100! (उदा. +10%, −10% ⇒ 1% तोटा; +20%, −20% ⇒ 4% तोटा). आणि एकदा 10% तोटा व एकदा 10% नफा यांचा फरक ₹80 ⇒ (10+10)% = 80 ⇒ CP = ₹400!",
      semi: "Same SP (+x%,−x%): Loss = x²/100%! Note: Same CP (+x%,−x%) = 0% change! Check 'Bought Same vs Sold Same'!",
      en: "Same SP (+x%,−x%) → Loss x²/100%. Same CP (+x%,−x%) → 0% net change.",
    },
    shortcutFormulaLatex:
      "\\text{Same SP } (+x\\%, -x\\%) \\Rightarrow \\text{Loss} = \\frac{x^2}{100}\\%",
    examplePrompt: {
      mr: "उदा. (तलाठी TCS): एक वस्तू १०% तोट्याऐवजी १०% नफ्याने विकली असती तर ₹८० जास्त मिळाले असते, तर तिची खरेदी किंमत किती?",
      semi: "Ex (Talathi TCS): Selling at 10% profit instead of 10% loss yields ₹80 more. Find CP.",
      en: "Ex: Selling at 10% profit instead of 10% loss gives ₹80 more. Find Cost Price.",
    },
    exampleAnswer: {
      mr: "−10% ते +10% एकूण अंतर = 20% = ₹80 ⇒ 1% = ₹4 ⇒ 100% (CP) = ₹400!",
      semi: "Gap from −10% to +10% is 20% = ₹80 ⇒ 100% CP = ₹400!",
      en: "20% of CP = ₹80 ⇒ CP = ₹400!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: प्रश्नात दोन वस्तूंची 'खरेदी किंमत समान (Same CP)' दिली की 'विक्री किंमत समान (Same SP)' दिली हे पहा — Same CP वर +x% व −x% चा निव्वळ परिणाम 0% असतो!",
      semi: "Trap: Same CP (+x%,−x%) = 0% No Profit No Loss! ONLY Same SP (+x%,−x%) yields x²/100% loss!",
      en: "Trap: Same CP gives 0% net change; only Same SP produces x²/100% loss.",
    },
  },
  {
    id: "profit-loss-m3",
    shortCode: "M3",
    badge: "छापील व सूट",
    title: {
      mr: "छापील किंमत (MRP), समतुल्य सूट व CP:MRP सुवर्ण सूत्र",
      semi: "Marked Price, Equivalent Discount & CP/MRP Ratio",
      en: "MRP, Successive Discounts & Golden CP:MRP Rule",
    },
    summary: {
      mr: "सूट (Discount) नेहमी छापील किमतीवर (MRP) दिली जाते! आणि दोन सलग सूट (d₁%, d₂%) दिल्यावरही P% नफा कमावला असल्यास एका ओळीत CP : MRP काढा.",
      semi: "Discount is ALWAYS on MRP! Connect CP & MRP in one glance using (100 − D) : (100 + P).",
      en: "Master Equivalent Discount and the CP/MRP = (100 − D)/(100 + P) shortcut.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (MRP → SP → CP उलट प्रवास)",
      semi: "Method 1: Stepwise MRP → SP → CP",
      en: "Method 1: Compute SP from MRP, then CP from SP",
    },
    basicBody: {
      mr: "MRP ₹1,500 वर 20% सूट ⇒ SP = 1500 × 80/100 = ₹1,200. या ₹1,200 वर 20% नफा असल्याने CP × 120/100 = 1200 ⇒ CP = ₹1,000!",
      semi: "MRP 1500 − 20% = SP 1200. Since profit is 20%, CP = 1200 / 1.20 = ₹1,000.",
      en: "SP = 80% of 1500 = 1200; CP = 1200 / 1.2 = ₹1,000.",
    },
    shortcutTitle: {
      mr: "पद्धत २: CP/MRP सुवर्ण गुणोत्तर & समतुल्य सूट",
      semi: "Method 2: Golden Ratio & Single Equivalent Discount",
      en: "Method 2: Instant CP/MRP Ratio & Equivalent Discount",
    },
    shortcutBody: {
      mr: "१) CP / MRP = (100 − D%) ÷ (100 + P%)! २) दोन सलग सूट (d₁ व d₂) ची एकच सूट = d₁ + d₂ − (d₁×d₂)/100! (उदा. 20% + 10% ⇒ 30 − 2 = 28% सूट, 30% नाही!)",
      semi: "1) CP/MRP = (100−D)/(100+P). 2) Equivalent Discount = d₁ + d₂ − d₁d₂/100!",
      en: "Use CP/MRP = (100−D)/(100+P) and successive discount d₁ + d₂ − d₁d₂/100.",
    },
    shortcutFormulaLatex:
      "\\frac{\\text{CP}}{\\text{MRP}} = \\frac{100 - D\\%}{100 + P\\%} \\quad|\\quad D_{\\text{eq}} = d_1 + d_2 - \\frac{d_1 d_2}{100}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): एका पुस्तकाची छापील किंमत ₹1,500 असून २०% सूट देऊनही दुकानदाराला २०% नफा होतो, तर पुस्तकाची खरेदी किंमत किती?",
      semi: "Ex (MPSC): Book MRP ₹1,500. Giving 20% discount still yields 20% profit. Find CP.",
      en: "Ex: MRP is ₹1,500. After 20% discount seller still gains 20%. Find CP.",
    },
    exampleAnswer: {
      mr: "CP ÷ MRP = (100 − 20) ÷ (100 + 20) = 80 ÷ 120 = 2/3 ⇒ CP = 1500 × (2/3) = ₹1,000!",
      semi: "CP/1500 = 80/120 = 2/3 ⇒ CP = ₹1,000!",
      en: "CP = 1500 × (80 / 120) = ₹1,000!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: '३ वस्तूंच्या खरेदीवर १ मोफत (Buy 3 Get 1 Free)' म्हणजे सूट १/३ (33.33%) नाही — ग्राहकाला एकूण ४ वस्तू मिळतात, म्हणून सूट = 1/(3+1) = 25% असते!",
      semi: "Trap: 'Buy 3 Get 1 Free' = 1 free out of TOTAL 4 items = 1/4 = 25% discount (NOT 33.33%)!",
      en: "Trap: 'Buy X Get Y Free' discount = Y / (X + Y) × 100.",
    },
  },
  {
    id: "profit-loss-m4",
    shortCode: "M4",
    badge: "खोटे वजन",
    title: {
      mr: "बेईमान व्यापारी व खोटे वजन (Dishonest Dealer)",
      semi: "Dishonest Shopkeeper & False Weight Tricks",
      en: "Dishonest Dealer & Faulty Scale Formula",
    },
    summary: {
      mr: "ग्राहकाकडून 1000g चे पैसे घेऊन फक्त 800g वजन दिल्यास दुकानदाराचा खर्च फक्त 800g इतकाच असतो — म्हणून नफा नेहमी 'प्रत्यक्ष दिलेल्या वजनावर' मोजला जातो!",
      semi: "Shopkeeper only pays for what actually leaves his shop (e.g. 800g), so divide weight error by ACTUAL weight given!",
      en: "Profit % on false weights = (Error / Actual Weight Given) × 100.",
    },
    basicTitle: {
      mr: "पद्धत १: शून्य पाया (₹1 = 1 ग्राम गृहीत धरणे)",
      semi: "Method 1: ₹1 per Gram Cost Equivalence",
      en: "Method 1: Assume Cost = ₹1 per Gram",
    },
    basicBody: {
      mr: "1g = ₹1 मानले तर 1000g चे बिल = ₹1,000 (ही विक्री SP). पण दुकानदाराने दिले फक्त 800g म्हणजे त्याची खरी खरेदी CP = ₹800! आता नफा ₹200 ⇒ (200 ÷ 800) × 100 = 25%!",
      semi: "Let 1g = ₹1: Billed SP = ₹1,000, Actual Cost CP = ₹800 ⇒ Profit = (200/800)×100 = 25%!",
      en: "SP = ₹1000, true CP = ₹800 → Profit = 200/800 × 100 = 25%.",
    },
    shortcutTitle: {
      mr: "पद्धत २: 'दिलेल्या वजनावर भाग द्या' व दुहेरी बेईमानी",
      semi: "Method 2: Error/Delivered & Dual Cheating Multiplier",
      en: "Method 2: Instant Error/Actual & Combined Multiplier",
    },
    shortcutBody: {
      mr: "फक्त खोटे वजन: नफा% = (1000 − दिलेले वजन) ÷ दिलेले वजन × 100! आणि जर भाव +x% वाढवला व वजन y ग्राम दिले: ग्राहकाचे बिल = 1000(1+x%) व दिलेले = y ⇒ नफा% = [(बिल − y) ÷ y] × 100!",
      semi: "Weight only: (Error/Actual)×100. Markup +x% + Weight g: Profit% = (Billed − g)/g × 100!",
      en: "Convert markup into billed grams 1000(1+x%) and compare with delivered grams g.",
    },
    shortcutFormulaLatex:
      "\\text{नफा}\\% = \\frac{\\text{ग्राहक बिल} - \\text{दिलेले वजन}}{\\text{दिलेले वजन}}\\times 100",
    examplePrompt: {
      mr: "उदा. (पोलीस/तलाठी): एक व्यापारी खरेदीवर १०% नफा लावून विकतो व १ किलोऐवजी ८०० ग्रॅम वजन देतो, तर त्याचा एकूण नफा % किती?",
      semi: "Ex (TCS): Trader marks +10% above CP AND gives 800g instead of 1 kg. Total profit %?",
      en: "Ex: Trader charges 10% markup and gives 800g instead of 1000g. Net profit %?",
    },
    exampleAnswer: {
      mr: "ग्राहक बिल = 1000 + 10% = 1100g चे पैसे; प्रत्यक्ष दिले = 800g ⇒ नफा = (1100 − 800) ÷ 800 × 100 = 300/8 = 37.5%!",
      semi: "Billed = 1100g, Given = 800g ⇒ Profit = (300/800) × 100 = 37.5%!",
      en: "(1100 − 800) / 800 × 100 = 37.5%!",
    },
    examTrap: {
      mr: "सावधान ट्रॅप: '1 kg ऐवजी 800g दिले' या प्रश्नात 200 ÷ 1000 = 20% काढण्याची चूक ९०% मुले करतात — दुकानदाराची खरेदी 800g असल्याने छेदात 800 घ्या (उत्तर 25%)!",
      semi: "Trap: Never divide 200g by 1000g (= 20%)! The trader only spent 800g, so divide by 800g (= 25%)!",
      en: "Trap: Always divide stolen weight by actual weight handed over (800g), never 1000g.",
    },
  },
];

export const PROFIT_LOSS_GAME_DECK: ChapterGameDeck = {
  chapterId: "profit-loss",
  chapterTitle: {
    mr: "नफा, तोटा व सूट",
    semi: "Profit, Loss & Discount",
    en: "Profit, Loss & Discount",
  },
  sprintSubtitle: {
    mr: "६० सेकंदांत CP-SP, समान SP, छापील सूट आणि खोटे वजन सोडवा!",
    semi: "60-second Police Bharti, Talathi TCS & MPSC Speed Sprint!",
    en: "Master CP/SP, MRP Discounts & False Weights in 60 seconds!",
  },
  matchSubtitle: {
    mr: "खोटे वजन, सूट आणि वस्तू स्वॅपच्या अचूक जोड्या जुळवा.",
    semi: "Match Profit-Loss & Discount Rules to Exact Values.",
    en: "Pair Profit, Loss & Discount rules cleanly.",
  },
  sprintCards: [
    {
      id: "pl-s1",
      prompt: {
        mr: "एका वस्तूची खरेदी किंमत ₹400 व विक्री किंमत ₹500 आहे, तर शेकडा नफा किती?",
        semi: "CP = ₹400, SP = ₹500. Find Profit %.",
        en: "CP = ₹400 and SP = ₹500. Profit percentage:",
      },
      options: [
        { label: "20%", correct: false },
        { label: "25%", correct: true },
        { label: "100%", correct: false },
        { label: "15%", correct: false },
      ],
      hint: {
        mr: "नफा ₹100 नेहमी खरेदी ₹400 वर ⇒ 100/400 × 100 = 25%.",
        semi: "100 / 400 × 100 = 25%.",
        en: "Profit / CP = 100/400 = 25%.",
      },
    },
    {
      id: "pl-s2",
      prompt: {
        mr: "एक वस्तू ₹720 ला विकल्यास 10% तोटा होतो, तर 20% नफा मिळवण्यासाठी ती कितीला विकावी?",
        semi: "Selling at ₹720 gives 10% loss. SP for 20% profit?",
        en: "Sold for ₹720 at 10% loss. Selling price needed for 20% profit:",
      },
      promptLatex: "720 \\times \\frac{120}{90}",
      options: [
        { label: "₹864", correct: false },
        { label: "₹900", correct: false },
        { label: "₹960", correct: true },
        { label: "₹1,000", correct: false },
      ],
      hint: {
        mr: "90% = 720 ⇒ 1% = 8 ⇒ 120% = 8 × 120 = ₹960.",
        semi: "720 × 120 / 90 = ₹960.",
        en: "8 × 120 = ₹960.",
      },
    },
    {
      id: "pl-s3",
      prompt: {
        mr: "12 पेनांची खरेदी किंमत 10 पेनांच्या विक्री किमतीएवढी आहे, तर शेकडा नफा किती?",
        semi: "CP of 12 pens = SP of 10 pens. Profit %?",
        en: "Cost price of 12 pens equals selling price of 10 pens. Profit %:",
      },
      options: [
        { label: "16⅔%", correct: false },
        { label: "20%", correct: true },
        { label: "25%", correct: false },
        { label: "10%", correct: false },
      ],
      hint: {
        mr: "(12 − 10) ÷ 10 × 100 = 20% नफा.",
        semi: "2 / 10 × 100 = 20%.",
        en: "(12−10)/10 × 100 = 20%.",
      },
    },
    {
      id: "pl-s4",
      prompt: {
        mr: "15 वस्तूंची खरेदी किंमत 20 वस्तूंच्या विक्री किमतीएवढी आहे, तर शेकडा तोटा किती?",
        semi: "CP of 15 items = SP of 20 items. Loss %?",
        en: "CP of 15 items equals SP of 20 items. Loss percentage:",
      },
      options: [
        { label: "33⅓% तोटा", correct: false },
        { label: "25% तोटा", correct: true },
        { label: "20% तोटा", correct: false },
        { label: "5% तोटा", correct: false },
      ],
      hint: {
        mr: "(15 − 20) ÷ 20 × 100 = −5/20 × 100 = 25% तोटा.",
        semi: "5 / 20 × 100 = 25% Loss.",
        en: "(20−15)/20 × 100 = 25% loss.",
      },
    },
    {
      id: "pl-s5",
      prompt: {
        mr: "दोन गायी प्रत्येकी ₹9,900 ला विकल्या; एकावर 10% नफा व दुसरीवर 10% तोटा झाला. एकूण व्यवहारात काय झाले?",
        semi: "Two cows sold at ₹9,900 EACH: 10% profit on one, 10% loss on other. Overall?",
        en: "Two items sold at ₹9,900 each (+10% on 1st, −10% on 2nd). Overall result:",
      },
      options: [
        { label: "ना नफा ना तोटा (0%)", correct: false },
        { label: "1% तोटा", correct: true },
        { label: "1% नफा", correct: false },
        { label: "2% तोटा", correct: false },
      ],
      hint: {
        mr: "समान SP नियम: −(10²/100)% = 1% तोटा!",
        semi: "Same SP (+x%,−x%) ⇒ Loss x²/100 = 1%.",
        en: "Same SP gives 10²/100 = 1% loss.",
      },
    },
    {
      id: "pl-s6",
      prompt: {
        mr: "एक वस्तू 10% तोट्याऐवजी 10% नफ्याने विकली असती तर ₹80 जास्त मिळाले असते, तर तिची खरेदी किंमत (CP) किती?",
        semi: "Sold at 10% profit instead of 10% loss → ₹80 more. Find CP.",
        en: "10% profit instead of 10% loss gives ₹80 more. Cost Price:",
      },
      options: [
        { label: "₹800", correct: false },
        { label: "₹400", correct: true },
        { label: "₹500", correct: false },
        { label: "₹200", correct: false },
      ],
      hint: {
        mr: "(10 + 10)% = 20% = ₹80 ⇒ 100% = ₹400.",
        semi: "20% = 80 ⇒ 100% = ₹400.",
        en: "20% of CP = ₹80 ⇒ CP = ₹400.",
      },
    },
    {
      id: "pl-s7",
      prompt: {
        mr: "एका वस्तूवर 20% व 10% अशा दोन सलग सूट दिल्यास एकूण समतुल्य सूट किती टक्के?",
        semi: "Single discount equivalent to two successive discounts of 20% and 10%?",
        en: "Equivalent single discount for successive 20% and 10% discounts:",
      },
      promptLatex: "20 + 10 - \\frac{20\\times 10}{100}",
      options: [
        { label: "30%", correct: false },
        { label: "28%", correct: true },
        { label: "25%", correct: false },
        { label: "32%", correct: false },
      ],
      hint: {
        mr: "20 + 10 − 2 = 28% सूट.",
        semi: "20 + 10 − (200/100) = 28%.",
        en: "30 − 2 = 28%.",
      },
    },
    {
      id: "pl-s8",
      prompt: {
        mr: "MRP ₹1,500 वर 20% सूट देऊनही दुकानदाराला 20% नफा होतो, तर वस्तूची खरेदी किंमत (CP) किती?",
        semi: "MRP ₹1,500, 20% discount still leaves 20% profit. Find CP.",
        en: "On MRP ₹1,500, a 20% discount still yields 20% profit. Find CP:",
      },
      promptLatex: "\\frac{\\text{CP}}{1500} = \\frac{100-20}{100+20}",
      options: [
        { label: "₹1,200", correct: false },
        { label: "₹1,000", correct: true },
        { label: "₹900", correct: false },
        { label: "₹1,125", correct: false },
      ],
      hint: {
        mr: "CP = 1500 × (80/120) = 1500 × 2/3 = ₹1,000.",
        semi: "CP = 1500 × (2/3) = ₹1,000.",
        en: "1500 × 80 / 120 = ₹1,000.",
      },
    },
    {
      id: "pl-s9",
      prompt: {
        mr: "एक बेईमान व्यापारी खरेदी किमतीवर विकतो पण 1 kg ऐवजी 800g वजन वापरतो. त्याचा नफा टक्के किती?",
        semi: "Dishonest trader sells at CP but uses 800g instead of 1 kg. Profit %?",
        en: "Trader claims selling at CP but gives 800g per 1 kg. Profit %:",
      },
      options: [
        { label: "20%", correct: false },
        { label: "25%", correct: true },
        { label: "15%", correct: false },
        { label: "30%", correct: false },
      ],
      hint: {
        mr: "(200 ÷ 800) × 100 = 25% नफा.",
        semi: "200 / 800 × 100 = 25%.",
        en: "(1000−800)/800 × 100 = 25%.",
      },
    },
    {
      id: "pl-s10",
      prompt: {
        mr: "एक व्यापारी खरेदीवर 10% नफा लावून विकतो व 1 kg ऐवजी 800g वजन देतो, तर त्याचा एकूण नफा टक्के किती?",
        semi: "Marks +10% above CP AND gives 800g instead of 1 kg. Total profit %?",
        en: "Trader marks up +10% and uses 800g weight instead of 1000g. Profit %:",
      },
      options: [
        { label: "35%", correct: false },
        { label: "37.5%", correct: true },
        { label: "30%", correct: false },
        { label: "40%", correct: false },
      ],
      hint: {
        mr: "बिल 1100g चे, दिले फक्त 800g ⇒ (300 ÷ 800) × 100 = 37.5%!",
        semi: "(1100 − 800) / 800 × 100 = 37.5%.",
        en: "300 / 800 × 100 = 37.5%.",
      },
    },
  ],
  matchRounds: [
    {
      id: "pl-mr-1",
      title: {
        mr: "राउंड १: वस्तू स्वॅप व सूट जोड्या",
        semi: "Round 1: Article Swap & Discounts",
        en: "Round 1: Profit-Loss & Discounts",
      },
      pairs: [
        { id: "plp1", left: "12 CP = 10 SP", rightLatex: "+20\\%\\text{ नफा}" },
        { id: "plp2", left: "15 CP = 20 SP", rightLatex: "-25\\%\\text{ तोटा}" },
        { id: "plp3", left: "समान SP (+10%, −10%)", rightLatex: "1\\%\\text{ तोटा}" },
        { id: "plp4", left: "सूट 20% व 10% सलग", rightLatex: "28\\%\\text{ सूट}" },
      ],
    },
    {
      id: "pl-mr-2",
      title: {
        mr: "राउंड २: CP:MRP व खोटे वजन",
        semi: "Round 2: Golden Ratio & Weights",
        en: "Round 2: MRP Ratio & Weights",
      },
      pairs: [
        { id: "plp5", left: "CP / MRP गुणोत्तर", rightLatex: "\\frac{100-D}{100+P}" },
        { id: "plp6", left: "1 kg ऐवजी 800g वजन", rightLatex: "+25\\%\\text{ नफा}" },
        { id: "plp7", left: "1 kg ऐवजी 900g वजन", rightLatex: "11\\tfrac{1}{9}\\%\\text{ नफा}" },
        { id: "plp8", left: "नफा/तोटा% चा पाया", rightLatex: "\\text{नेहमी CP वर}" },
      ],
    },
  ],
};
