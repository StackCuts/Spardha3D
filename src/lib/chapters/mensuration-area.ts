import type { ChapterGameDeck } from "@/components/chapters/ChapterGameArena";
import type { ChapterTopicModule } from "@/lib/chapters/types";

export const MENSURATION_AREA_MODULES: ChapterTopicModule[] = [
  {
    id: "mensuration-area-m1",
    shortCode: "M1",
    badge: "2D भूखंड, रस्ता व समभुज",
    title: {
      mr: "शून्य पाया: चौरस, आयत रस्ता ट्रिक [2w(L+B±2w)], समभुज त्रिकोण व चौकोन",
      semi: "Zero Foundation: 2D Plots, Border Path [2w(L+B±2w)], Equilateral & Rhombus",
      en: "2D Area, Perimeter, Garden Path & Rhombus Shortcuts",
    },
    summary: {
      mr: "पोलीस भरती व सरळसेवेतील २डी क्षेत्रफळ गणितांत लांब गुणाकार टाळा: चौरसाचे क्षेत्रफळ थेट d²/2 ने काढा, बाहेरील/आतील रस्त्यासाठी 2w(L+B±2w) वापरा, आणि समभुज चौकोनाची बाजू ½ कर्ण पायथागोरसने शोधा!",
      semi: "Skip tedious subtractions: square area = d²/2, garden path = 2w(L+B±2w), equilateral triangle = (√3/4)a², and rhombus side comes from half-diagonals!",
      en: "Master fast 2D area identities for squares, paths, equilateral triangles, and rhombuses.",
    },
    basicTitle: {
      mr: "पद्धत १: चौरस (d²/2), समभुज त्रिकोण (√3/4 a²) व समभुज चौकोन (½ d₁d₂)",
      semi: "Method 1: Square Diagonal Area, Equilateral Triangle & Rhombus",
      en: "Method 1: Core 2D Area Formulas",
    },
    basicBody: {
      mr: "चौरसाचा कर्ण d = a√2, म्हणून क्षेत्रफळ = a² किंवा थेट d² ÷ 2! समभुज त्रिकोणाचे क्षेत्रफळ = (√3/4)a² व उंची = (√3/2)a. समभुज चौकोन (Rhombus) चे क्षेत्रफळ = ½ × d₁ × d₂ आणि कर्ण ९०° मध्ये दुभागतात (उदा. 12, 16 ⇒ अर्धे 6, 8 ⇒ बाजू 10, परिमिती 40)!",
      semi: "Square: d = a√2 and Area = d²/2. Equilateral triangle: Area = (√3/4)a², Height = (√3/2)a. Rhombus diagonals bisect at 90°: half-diagonals (6, 8) give side 10 via 6-8-10 triplet!",
      en: "Use d²/2 for squares, (√3/4)a² for equilateral triangles, and right-triangle triplets for rhombuses.",
    },
    shortcutTitle: {
      mr: "पद्धत २: आयताच्या बागेबाहेर किंवा आतल्या रस्त्याचे क्षेत्रफळ (१०-सेकंद सूत्र)",
      semi: "Method 2: Uniform Path Outside (+2w) or Inside (−2w) Rectangle",
      en: "Method 2: Rectangular Garden Path Formula",
    },
    shortcutBody: {
      mr: "L × B बागेच्या बाजूने w रुंदीचा रस्ता: जर रस्ता बाहेरून असेल तर क्षेत्रफळ = 2w(L + B + 2w); जर रस्ता आतून असेल तर 2w(L + B − 2w); आणि बागेच्या मध्यातून छेदणारे २ रस्ते असतील तर w(L + B − w)!",
      semi: "Uniform path width w: Outside = 2w(L + B + 2w); Inside = 2w(L + B − 2w); Two cross-roads through middle = w(L + B − w)!",
      en: "Pick +2w for outer border, −2w for inner border, and w(L+B−w) for cross-paths.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\text{बाहेर रस्ता: } 2w(L+B+2w) \\quad|\\quad \\text{आत रस्ता: } 2w(L+B-2w) \\\\[4pt] \\text{समभुज }\\triangle = \\frac{\\sqrt{3}}{4}a^2,\\quad \\text{समभुज }\\square = \\frac{1}{2}d_1d_2 \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती / TCS): 20m × 12m बागेच्या बाहेरून 2m रुंदीचा रस्ता असल्यास रस्त्याचे क्षेत्रफळ व कर्ण 12 व 16 असलेल्या समभुज चौकोनाची परिमिती काढा.",
      semi: "Ex (Police / TCS): Find area of a 2m outer path around a 20m × 12m plot, and perimeter of a rhombus with diagonals 12 & 16 cm.",
      en: "Ex: 2m outer path around 20m×12m plot, and rhombus perimeter for diagonals 12 & 16.",
    },
    exampleAnswer: {
      mr: "रस्ता = 2×2×(20 + 12 + 4) = 4×36 = 144 m²; आणि अर्धे कर्ण 6 व 8 असल्याने बाजू 10 ⇒ परिमिती = 4 × 10 = 40 cm!",
      semi: "Path = 4 × (20 + 12 + 4) = 144 m²; Half-diagonals 6 & 8 give side 10 ⇒ Perimeter = 40 cm!",
      en: "Path area = 144 m²; Rhombus perimeter = 40 cm.",
    },
    examTrap: {
      mr: "रस्त्याचे गणित वाचताना 'बाहेरून (Outside)' आहे की 'आतून (Inside)' हे नक्की पहा — बाहेरून +2w व आतून −2w या एका चिन्हाने संपूर्ण उत्तर बदलते!",
      semi: "Always check 'Outside' (+2w) vs 'Inside' (−2w) — flipping that single sign is the #1 path trap!",
      en: "Confirm outside (+2w) vs inside (−2w) before substituting.",
    },
  },
  {
    id: "mensuration-area-m2",
    shortCode: "M2",
    badge: "वर्तुळ (r=7 ट्रिक) व चाकाचे फेरे",
    title: {
      mr: "वर्तुळ 'r = 7' सुवर्ण प्रमाण, अर्धवर्तुळ परिमिती (36r/7) व चाकाचे फेरे",
      semi: "Circle 'r = 7' Scaling Table, Semicircle (36r/7) & Wheel Rotations",
      en: "Circle 7–44–154 Scaling, Semicircle & Track Ring",
    },
    summary: {
      mr: "परीक्षेत π = 22/7 वापरून वेळ वाया घालवू नका: त्रिज्या r = 7 असल्यास परीघ = 44 व क्षेत्रफळ = 154 पाठ ठेवा! त्रिज्या k पट झाल्यास परीघ k पट पण क्षेत्रफळ k² पट होते.",
      semi: "Memorize base circle (r=7 ⇒ C=44, Area=154)! When radius scales by k, circumference scales by k while area scales by k² — e.g., r=14 (k=2) ⇒ C=88, Area=154×4=616!",
      en: "Scale from (r=7, C=44, A=154) and use 36r/7 for semicircle perimeters.",
    },
    basicTitle: {
      mr: "पद्धत १: सुवर्ण कोष्टक (r = 7 ⇒ C = 44, A = 154) व चाकाचे फेरे",
      semi: "Method 1: Base Circle Scaling (k vs k²) & Wheel Rotations",
      en: "Method 1: Circle Scaling & Wheel Revolutions",
    },
    basicBody: {
      mr: "r = 7 साठी C = 44 व A = 154. मग r = 14 (k=2) ⇒ C = 88, A = 616; r = 3.5 (k=½) ⇒ C = 22, A = 38.5! तसेच चाकाचे फेरे = एकूण अंतर (cm/m) ÷ वर्तुळाचा परीघ (2πr).",
      semi: "Base r=7 → C=44, A=154. Scale r by k: C_new = 44k, A_new = 154k²! Wheel rotations = Total Distance ÷ Circumference (2πr) — match km/m/cm units first!",
      en: "Multiply C by k and A by k²; divide total distance by 2πr for wheel revolutions.",
    },
    shortcutTitle: {
      mr: "पद्धत २: अर्धवर्तुळ परिमिती (36r/7) व गोलाकार रस्ता π(R+r)(R−r)",
      semi: "Method 2: Semicircle Perimeter (36r/7) & Concentric Ring Area",
      en: "Method 2: Semicircle Perimeter & Circular Ring",
    },
    shortcutBody: {
      mr: "अर्धवर्तुळाची परिमिती फक्त πr नसते — तिला तळाचा व्यास (2r) जोडावा लागतो: πr + 2r = (22/7 + 2)r = (36/7)r! तसेच R व r त्रिज्येच्या गोलाकार रस्त्याचे क्षेत्रफळ = π(R + r)(R − r).",
      semi: "Semicircle perimeter INCLUDES the straight diameter: πr + 2r = (36/7)r (for r=7, perimeter = 36, NOT 22!). Ring area = π(R+r)(R−r).",
      en: "Add 2r diameter to πr for semicircle perimeter (36r/7); factor R²−r² as (R+r)(R−r).",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} r=7\\cdot k \\implies C=44k,\\; A=154k^2 \\\\[4pt] \\text{अर्धवर्तुळ परिमिती}=\\pi r+2r=\\frac{36}{7}r \\quad|\\quad \\text{रस्ता}=\\pi(R+r)(R-r) \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (MPSC / पोलीस भरती): 7 cm त्रिज्येच्या अर्धवर्तुळाची परिमिती किती? आणि r = 14 cm त्रिज्येच्या वर्तुळाचे क्षेत्रफळ किती?",
      semi: "Ex (MPSC / Police): Find the perimeter of a semicircle of radius 7 cm and area of a circle of radius 14 cm.",
      en: "Ex: Semicircle perimeter for r = 7 cm, and circle area for r = 14 cm.",
    },
    exampleAnswer: {
      mr: "अर्धवर्तुळ परिमिती = (36/7)×7 = 36 cm; आणि वर्तुळाचे क्षेत्रफळ (r=14 ⇒ k=2) = 154 × 2² = 616 cm² (५ सेकंदात तोंडी उत्तर!).",
      semi: "Semicircle perimeter = (36/7)×7 = 36 cm; Circle area (k=2) = 154 × 4 = 616 cm²!",
      en: "36 cm and 616 cm².",
    },
    examTrap: {
      mr: "अर्धवर्तुळाची परिमिती विचारताच 90% विद्यार्थी πr = 22 लिहून मोकळे होतात! व्यास 2r = 14 जोडणे विसरू नका: 22 + 14 = 36 cm!",
      semi: "90% answer πr = 22 for semicircle perimeter and forget the flat diameter (+2r)! Always use (36/7)r!",
      en: "Semicircle perimeter is πr + 2r = (36/7)r, never just πr.",
    },
  },
  {
    id: "mensuration-area-m3",
    shortCode: "M3",
    badge: "घन, इष्टिकाचिती व दंडगोल",
    title: {
      mr: "3D घनाकृती: घन (कर्ण a√3), खोलीच्या चार भिंती [2h(l+b)] व दंडगोल",
      semi: "3D Solids: Cube (Diagonal a√3), 4 Walls of Room [2h(l+b)] & Cylinder",
      en: "Cube, Cuboid (4 Walls) & Cylinder Formulas",
    },
    summary: {
      mr: "3D आकारांत तीन सूत्रे समजून घ्या: कोणत्याही सरळ उभ्या आकाराचे घनफळ = पायाचे क्षेत्रफळ × उंची! म्हणून घन a³, इष्टिकाचिती lbh, खोलीच्या चार भिंती 2h(l+b), आणि दंडगोल πr²h.",
      semi: "Universal 3D prism rule: Volume = Base Area × Height! Memorize cube diagonal a√3, four room walls = perimeter × height = 2h(l+b), and cylinder = πr²h.",
      en: "Compute volumes and surface areas of cubes, cuboids, room walls, and cylinders.",
    },
    basicTitle: {
      mr: "पद्धत १: घन (Cube) व इष्टिकाचिती (Cuboid — ४ भिंती व सर्वात मोठी काठी)",
      semi: "Method 1: Cube & Cuboid (4 Walls & Longest Rod)",
      en: "Method 1: Cube & Cuboid Formulas",
    },
    basicBody: {
      mr: "घन: घनफळ a³, एकूण पृष्ठफळ 6a², कर्ण (सर्वात मोठी काठी) = a√3. इष्टिकाचिती: घनफळ l×b×h, एकूण पृष्ठफळ 2(lb+bh+lh), चार भिंतींचे क्षेत्रफळ = 2h(l+b), आणि खोलीत मावणारी सर्वात मोठी काठी = √(l²+b²+h²)!",
      semi: "Cube: V = a³, TSA = 6a², Diagonal = a√3. Cuboid: V = lbh, 4 Walls = 2h(l+b), Longest rod inside room = √(l²+b²+h²)!",
      en: "Use 2h(l+b) for 4 walls and √(l²+b²+h²) for the space diagonal.",
    },
    shortcutTitle: {
      mr: "पद्धत २: दंडगोल (Cylinder) — वक्रपृष्ठफळ व एकूण पृष्ठफळ",
      semi: "Method 2: Cylinder Volume, Curved & Total Surface Area",
      en: "Method 2: Cylinder Formulas",
    },
    shortcutBody: {
      mr: "दंडगोलाचा पाया वर्तुळ असल्याने घनफळ = πr²h, वक्रपृष्ठफळ (Curved SA) = 2πrh (रोड रोलरने एका फेऱ्यात सपाट केलेले क्षेत्रफळ!), आणि बंद दंडगोलाचे एकूण पृष्ठफळ = 2πrh + 2πr² = 2πr(r + h).",
      semi: "Cylinder: Volume = πr²h, CSA (one road-roller revolution!) = 2πrh, and closed TSA = 2πr(r + h).",
      en: "Distinguish lateral surface 2πrh from total closed surface 2πr(r + h).",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\text{घन कर्ण}=a\\sqrt{3},\\; V=a^3 \\quad|\\quad \\text{४ भिंती}=2h(l+b) \\\\[4pt] \\text{दंडगोल: } V=\\pi r^2h,\\; \\mathrm{CSA}=2\\pi rh,\\; \\mathrm{TSA}=2\\pi r(r+h) \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (पोलीस भरती / TCS): एका घनाचा कर्ण 5√3 cm असल्यास त्याचे घनफळ किती? आणि 10m × 8m × 4m खोलीच्या ४ भिंतींचे क्षेत्रफळ किती?",
      semi: "Ex (Police / TCS): Find the volume of a cube with diagonal 5√3 cm, and 4-wall area of a 10m × 8m × 4m room.",
      en: "Ex: Cube volume from diagonal 5√3 cm; 4-wall area for 10m × 8m × 4m room.",
    },
    exampleAnswer: {
      mr: "कर्ण a√3 = 5√3 ⇒ बाजू a = 5 ⇒ घनफळ = 5³ = 125 cm³; आणि ४ भिंती = 2 × 4 × (10 + 8) = 8 × 18 = 144 m²!",
      semi: "Side a = 5 ⇒ Volume = 5³ = 125 cm³; 4 Walls = 2×4×(10+8) = 144 m²!",
      en: "125 cm³ and 144 m².",
    },
    examTrap: {
      mr: "रोड रोलर (दंडगोल) किंवा खोलीला रंग देताना विचारलेलं 'फक्त ४ भिंती (2h(l+b))' आहे की 'छत+४ भिंती (+lb)' हे काळजीपूर्वक वाचा!",
      semi: "Check whether painting/tiling a room includes the ceiling (+lb) or strictly the 4 walls (2h(l+b)), and check CSA vs TSA for open pipes!",
      en: "Verify whether top/bottom caps are included before picking CSA vs TSA.",
    },
  },
  {
    id: "mensuration-area-m4",
    shortCode: "M4",
    badge: "शंकू, गोल, अर्धगोल व % बदल",
    title: {
      mr: "शंकू (⅓ दंडगोल), गोल, भरीव अर्धगोल (3πr² सापळा!), वितळवणे व % बदल",
      semi: "Cone (⅓ Cylinder), Sphere, Hemisphere (3πr² Trap!), Melting & % Change",
      en: "Cone, Sphere, Hemisphere, Volume Conservation & % Change",
    },
    summary: {
      mr: "MPSC चे तीन आवडते प्रश्न: (१) समान r व h साठी दंडगोल : शंकू = 3 : 1, (२) भरीव अर्धगोलाचे एकूण पृष्ठफळ = 3πr², आणि (३) धातू वितळवून गोळ्या बनवताना एकूण घनफळ समान राहते!",
      semi: "Three MPSC favorites: Cylinder:Cone = 3:1 (equal r,h), Solid Hemisphere TSA = 3πr² (curved 2πr² + flat circle πr²), and Melting conserves Volume!",
      en: "Master Cone, Sphere, Solid Hemisphere, melting count problems, and % scaling.",
    },
    basicTitle: {
      mr: "पद्धत १: शंकू (⅓πr²h), गोल (4/3 πr³) व भरीव अर्धगोल (3πr²)",
      semi: "Method 1: Cone Slant Height (l²=r²+h²), Sphere & Solid Hemisphere",
      en: "Method 1: Cone, Sphere & Hemisphere Formulas",
    },
    basicBody: {
      mr: "शंकू: घनफळ = ⅓πr²h, तिरकस उंची l = √(r²+h²), वक्रपृष्ठ = πrl. गोल: घनफळ = 4/3 πr³, पृष्ठफळ = 4πr². भरीव अर्धगोल: घनफळ = ⅔πr³, वक्रपृष्ठ = 2πr², पण एकूण पृष्ठफळ = 2πr² + πr² = 3πr²!",
      semi: "Cone: V = ⅓πr²h, slant l = √(r²+h²), CSA = πrl. Sphere: V = 4/3 πr³, TSA = 4πr². Solid Hemisphere: V = ⅔πr³, CSA = 2πr², TSA = 3πr²!",
      en: "Solid hemisphere adds flat top circle πr² to curved 2πr² for 3πr² total surface area.",
    },
    shortcutTitle: {
      mr: "पद्धत २: धातू वितळवणे (n = मोठे V ÷ लहान V) व क्षेत्रफळ/घनफळ % बदल",
      semi: "Method 2: Melting Count (π cancels!) & % Change in Area / Volume",
      en: "Method 2: Melting Conservation & % Scaling",
    },
    shortcutBody: {
      mr: "(१) एक मोठा आकार वितळवून n लहान गोळ्या बनवल्यास n = मोठे घनफळ ÷ लहान घनफळ (दोन्हीकडचा π कट होऊन फक्त त्रिज्या/बाजूचा भागाकार उरतो!). (२) त्रिज्या 10% वाढ ⇒ क्षेत्रफळ = 10+10+1 = 21%, आणि घनफळ = (1.1)³ − 1 = 33.1%!",
      semi: "(1) Melting count n = V_big ÷ V_small (cancel π and 4/3 immediately: e.g. R=4, r=1 ⇒ 4³/1³ = 64!). (2) Radius +x%: Area changes by 2x + x²/100; Volume scales as (1 + x/100)³ − 1 (10% → +33.1%)!",
      en: "Cancel common constants when dividing volumes; apply successive % twice for area and thrice for volume.",
    },
    shortcutFormulaLatex:
      "\\begin{gathered} \\text{शंकू } V=\\frac{1}{3}\\pi r^2h,\\; l=\\sqrt{r^2+h^2} \\quad|\\quad \\text{भरीव अर्धगोल TSA}=3\\pi r^2 \\\\[4pt] \\text{गोळा } V=\\frac{4}{3}\\pi r^3 \\quad|\\quad r\\text{ }+10\\% \\implies \\Delta A=+21\\%,\\; \\Delta V=+33.1\\% \\end{gathered}",
    examplePrompt: {
      mr: "उदा. (MPSC Combine): 7 cm त्रिज्येच्या भरीव अर्धगोलाचे एकूण पृष्ठफळ किती? आणि गोलाची त्रिज्या 10% वाढवल्यास घनफळ किती % वाढेल?",
      semi: "Ex (MPSC Combine): Find the total surface area of a solid hemisphere of radius 7 cm, and % increase in volume when radius rises 10%.",
      en: "Ex: Solid hemisphere TSA for r=7 cm, and % volume rise if radius increases by 10%.",
    },
    exampleAnswer: {
      mr: "भरीव अर्धगोल TSA = 3πr² = 3 × 154 = 462 cm² (कारण r=7 ⇒ πr² = 154!); आणि त्रिज्या 10% वाढ ⇒ घनफळ = (1.1)³ − 1 = 33.1% वाढ!",
      semi: "Solid Hemisphere TSA = 3 × (πr²) = 3 × 154 = 462 cm²; Volume increase = 33.1%!",
      en: "462 cm² and 33.1%.",
    },
    examTrap: {
      mr: "भरीव अर्धगोलाचे 'एकूण पृष्ठफळ' विचारल्यास 2πr² = 308 लिहू नका — तळाचे वर्तुळ (πr²) जोडून 3πr² = 462 लिहा! तसेच 10% वाढीला सरळ 3×10 = 30% करू नका (चक्रवाढप्रमाणे 33.1% येते).",
      semi: "Don't answer 2πr² (308) for Solid Hemisphere TOTAL surface area — add flat circle πr² to get 3πr² = 462! And 10% thrice compounds to 33.1%, NOT 30%!",
      en: "Use 3πr² for solid hemisphere TSA and compound 10% three times to 33.1% for volume.",
    },
  },
];

export const MENSURATION_AREA_GAME_DECK: ChapterGameDeck = {
  chapterId: "mensuration-area",
  chapterTitle: {
    mr: "क्षेत्रफळ व घनफळ (Mensuration)",
    semi: "Mensuration — Area & 3D Volume",
    en: "Mensuration — Area & Volume",
  },
  sprintSubtitle: {
    mr: "बागेचा रस्ता, समभुज त्रिकोण, वर्तुळ (r=7), अर्धवर्तुळ, दंडगोल-शंकू व अर्धगोल यांचे १० जलद सवाल!",
    semi: "10 rapid drills on border paths, rhombus, r=7 circle scaling, 4 walls, cones & spheres!",
    en: "10 rapid exam drills across 2D and 3D mensuration.",
  },
  matchSubtitle: {
    mr: "प्रमुख 2D व 3D आकारांची अचूक सूत्रे एका सेकंदात जोडा!",
    semi: "Match core 2D/3D mensuration terms with their exact formulas!",
    en: "Match 2D and 3D mensuration rules with formulas.",
  },
  sprintCards: [
    {
      id: "ma-s1",
      prompt: {
        mr: "20m लांब व 12m रुंद आयताकृती बागेच्या बाहेरून सर्व बाजूंनी 2m रुंदीचा रस्ता बनवल्यास रस्त्याचे क्षेत्रफळ किती?",
        semi: "A 2m wide path runs outside a 20m × 12m rectangular garden. What is the area of the path?",
        en: "Find the area of a 2m outer path around a 20m × 12m garden.",
      },
      options: [
        { label: "144 m²", correct: true },
        { label: "112 m²", correct: false },
        { label: "128 m²", correct: false },
        { label: "240 m²", correct: false },
      ],
      hint: {
        mr: "बाहेरचा रस्ता = 2w(L + B + 2w) = 2×2×(20 + 12 + 4) = 4 × 36 = 144 m²!",
        semi: "Outer path = 2w(L+B+2w) = 4 × (20+12+4) = 144 m².",
        en: "2×2×(20+12+4) = 144 m².",
      },
    },
    {
      id: "ma-s2",
      prompt: {
        mr: "8 cm बाजू असलेल्या समभुज त्रिकोणाचे (Equilateral Triangle) क्षेत्रफळ किती?",
        semi: "What is the area of an equilateral triangle with side 8 cm?",
        en: "Find the area of an equilateral triangle of side 8 cm.",
      },
      promptLatex: "\\frac{\\sqrt{3}}{4} a^2",
      options: [
        { label: "16√3 cm²", correct: true },
        { label: "32√3 cm²", correct: false },
        { label: "8√3 cm²", correct: false },
        { label: "64√3 cm²", correct: false },
      ],
      hint: {
        mr: "(√3 / 4) × 8² = (√3 / 4) × 64 = 16√3 cm²!",
        semi: "(√3/4) × 64 = 16√3 cm².",
        en: "16√3 cm².",
      },
    },
    {
      id: "ma-s3",
      prompt: {
        mr: "एका समभुज चौकोनाचे (Rhombus) दोन कर्ण 12 cm व 16 cm आहेत, तर त्याची परिमिती किती?",
        semi: "The diagonals of a rhombus are 12 cm and 16 cm. Find its perimeter.",
        en: "Find the perimeter of a rhombus with diagonals 12 cm and 16 cm.",
      },
      options: [
        { label: "40 cm", correct: true },
        { label: "96 cm", correct: false },
        { label: "20 cm", correct: false },
        { label: "56 cm", correct: false },
      ],
      hint: {
        mr: "अर्धे कर्ण 6 व 8 असल्याने काटकोन त्रिकूट 6-8-10 वरून बाजू = 10 ⇒ परिमिती = 4 × 10 = 40 cm!",
        semi: "Half-diagonals 6 & 8 give side 10 ⇒ Perimeter = 4 × 10 = 40 cm.",
        en: "4 × 10 = 40 cm.",
      },
    },
    {
      id: "ma-s4",
      prompt: {
        mr: "14 cm त्रिज्या असलेल्या वर्तुळाचे क्षेत्रफळ व परीघ अनुक्रमे किती येतील?",
        semi: "What are the area and circumference of a circle with radius 14 cm?",
        en: "Find the area and circumference of a circle of radius 14 cm.",
      },
      options: [
        { label: "616 cm² आणि 88 cm", correct: true },
        { label: "308 cm² आणि 88 cm", correct: false },
        { label: "616 cm² आणि 44 cm", correct: false },
        { label: "154 cm² आणि 44 cm", correct: false },
      ],
      hint: {
        mr: "r=7 साठी (44, 154); येथे r=14 (k=2) ⇒ परीघ 44×2 = 88 आणि क्षेत्रफळ 154×2² = 616!",
        semi: "k = 14/7 = 2 ⇒ C = 44×2 = 88 cm, Area = 154×2² = 616 cm².",
        en: "616 cm² and 88 cm.",
      },
    },
    {
      id: "ma-s5",
      prompt: {
        mr: "7 cm त्रिज्या असलेल्या अर्धवर्तुळाची (Semicircle) परिमिती किती?",
        semi: "What is the perimeter of a semicircle of radius 7 cm?",
        en: "Find the perimeter of a semicircle with radius 7 cm.",
      },
      options: [
        { label: "36 cm", correct: true },
        { label: "22 cm", correct: false },
        { label: "44 cm", correct: false },
        { label: "29 cm", correct: false },
      ],
      hint: {
        mr: "अर्धवर्तुळ परिमिती = πr + व्यास 2r = (36/7) × 7 = 36 cm (22 + 14)!",
        semi: "Semicircle perimeter = (36/7) × 7 = 36 cm (curved 22 + diameter 14)!",
        en: "(36/7)×7 = 36 cm.",
      },
    },
    {
      id: "ma-s6",
      prompt: {
        mr: "10m लांब, 8m रुंद व 4m उंच खोलीच्या चारही भिंतींचे एकूण क्षेत्रफळ किती?",
        semi: "Find the total area of the 4 walls of a room measuring 10m × 8m × 4m.",
        en: "Area of 4 walls of a 10m × 8m × 4m room?",
      },
      options: [
        { label: "144 m²", correct: true },
        { label: "320 m²", correct: false },
        { label: "72 m²", correct: false },
        { label: "224 m²", correct: false },
      ],
      hint: {
        mr: "चार भिंती = 2h(l + b) = 2 × 4 × (10 + 8) = 8 × 18 = 144 m²!",
        semi: "4 Walls = 2×4×(10+8) = 144 m².",
        en: "2×4×(10+8) = 144 m².",
      },
    },
    {
      id: "ma-s7",
      prompt: {
        mr: "एका घनाचा (Cube) कर्ण 5√3 cm असल्यास त्याचे घनफळ किती?",
        semi: "If the diagonal of a cube is 5√3 cm, what is its volume?",
        en: "Cube diagonal is 5√3 cm. Find its volume.",
      },
      options: [
        { label: "125 cm³", correct: true },
        { label: "150 cm³", correct: false },
        { label: "25 cm³", correct: false },
        { label: "216 cm³", correct: false },
      ],
      hint: {
        mr: "कर्ण = a√3 = 5√3 ⇒ बाजू a = 5 cm ⇒ घनफळ = 5³ = 125 cm³!",
        semi: "a√3 = 5√3 ⇒ side a = 5 ⇒ Volume = 5³ = 125 cm³.",
        en: "5³ = 125 cm³.",
      },
    },
    {
      id: "ma-s8",
      prompt: {
        mr: "समान त्रिज्या व समान उंची असलेल्या दंडगोल (Cylinder) आणि शंकू (Cone) यांच्या घनफळांचे गुणोत्तर किती?",
        semi: "What is the ratio of the volumes of a cylinder and a cone of equal radius and equal height?",
        en: "Ratio of volumes of a cylinder to a cone with identical r and h?",
      },
      options: [
        { label: "3 : 1", correct: true },
        { label: "1 : 3", correct: false },
        { label: "2 : 1", correct: false },
        { label: "4 : 3", correct: false },
      ],
      hint: {
        mr: "दंडगोल = πr²h आणि शंकू = ⅓πr²h ⇒ गुणोत्तर सरळ 3 : 1!",
        semi: "πr²h : ⅓πr²h = 3 : 1!",
        en: "3 : 1.",
      },
    },
    {
      id: "ma-s9",
      prompt: {
        mr: "7 cm त्रिज्येच्या भरीव अर्धगोलाचे (Solid Hemisphere) एकूण पृष्ठफळ किती?",
        semi: "What is the total surface area of a solid hemisphere of radius 7 cm?",
        en: "Total surface area of a solid hemisphere of radius 7 cm?",
      },
      promptLatex: "\\mathrm{TSA} = 3\\pi r^2",
      options: [
        { label: "462 cm²", correct: true },
        { label: "308 cm²", correct: false },
        { label: "616 cm²", correct: false },
        { label: "154 cm²", correct: false },
      ],
      hint: {
        mr: "भरीव अर्धगोलाचे एकूण पृष्ठफळ = 3πr² = 3 × 154 = 462 cm² (2πr² = 308 नव्हे)!",
        semi: "Solid Hemisphere TSA = 3πr² = 3 × 154 = 462 cm²!",
        en: "3 × 154 = 462 cm².",
      },
    },
    {
      id: "ma-s10",
      prompt: {
        mr: "एका गोलाची त्रिज्या 10% ने वाढवली, तर त्याच्या घनफळात किती टक्के वाढ होईल?",
        semi: "If the radius of a sphere increases by 10%, by what percent does its volume increase?",
        en: "Sphere radius increases by 10%. Find % increase in volume.",
      },
      options: [
        { label: "33.1%", correct: true },
        { label: "30%", correct: false },
        { label: "21%", correct: false },
        { label: "10%", correct: false },
      ],
      hint: {
        mr: "घनफळ त्रिज्येच्या घनावर अवलंबून असते: 1.1 × 1.1 × 1.1 = 1.331 ⇒ +33.1%!",
        semi: "Volume scales as r³: (1.1)³ = 1.331 ⇒ +33.1% increase!",
        en: "(1.1)³ − 1 = 33.1%.",
      },
    },
  ],
  matchRounds: [
    {
      id: "ma-round-1",
      title: {
        mr: "फेरी १: 2D भूखंड, रस्ता व वर्तुळ नियम",
        semi: "Round 1: 2D Shapes, Path & Circle Formulas",
        en: "Round 1: 2D Mensuration Formulas",
      },
      pairs: [
        { id: "map1", left: "चौरसाचे क्षेत्रफळ (कर्णावरून)", rightLatex: "\\frac{d^2}{2}" },
        { id: "map2", left: "बागेबाहेर w रुंदीचा रस्ता", rightLatex: "2w(L+B+2w)" },
        { id: "map3", left: "अर्धवर्तुळाची परिमिती", rightLatex: "\\pi r + 2r = \\frac{36}{7}r" },
        { id: "map4", left: "समभुज त्रिकोण क्षेत्रफळ", rightLatex: "\\frac{\\sqrt{3}}{4}a^2" },
      ],
    },
    {
      id: "ma-round-2",
      title: {
        mr: "फेरी २: 3D घनाकृती — भिंती, दंडगोल, शंकू व अर्धगोल",
        semi: "Round 2: 3D Solids & Surface/Volume Rules",
        en: "Round 2: 3D Mensuration Formulas",
      },
      pairs: [
        { id: "map5", left: "खोलीच्या ४ भिंतींचे क्षेत्रफळ", rightLatex: "2h(l+b)" },
        { id: "map6", left: "घनाचा कर्ण व घनफळ", rightLatex: "d=a\\sqrt{3},\\; V=a^3" },
        { id: "map7", left: "दंडगोल : शंकू घनफळ (समान r,h)", rightLatex: "3 : 1" },
        { id: "map8", left: "भरीव अर्धगोल एकूण पृष्ठफळ", rightLatex: "3\\pi r^2" },
      ],
    },
  ],
};
