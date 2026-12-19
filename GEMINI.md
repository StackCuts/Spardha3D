# Spardha3D PWA — Project Architecture, Roadmap & Agent Workflow

## 1. Core Project & Communication Rules
- Respond concisely in **Hindi** with clickable forward-slash `file:///` links.
- Never run `git push` unless explicitly instructed by the user.
- Work strictly **milestone-by-milestone / paper-by-paper / chapter-by-chapter**:
  - **MANDATORY CROSS-CHECK RULE:** Before building Paper/Chapter `N+1`, ALWAYS audit & cross-check Paper/Chapter `N` against its official PDF & Answer Key first!
  - **BEGINNER CLARITY RULE (POST-COMPLETION AUDIT):** Keep every explanation simple, step-by-step, and intuitive for rural/beginner students (`शून्य पाया` + concrete everyday examples). After completing all chapters, run a dedicated student-clarity audit across all modules & notes!
- Never claim the app "works offline" (Spardha3D requires internet).

## 2. Master Build Sequence (DO NOT FORGET)
1. **Phase A — Official PYQ Papers First (1-by-1 with Answer-Key Verification):**
   - **Police Bharti PDFs (`reference_pdfs/police/`):**
     - #1 Pune City (`22 Mar 2026`, Set B, Q.26–Q.75) — **LIVE & VERIFIED (`d87fc0c`)**
     - #2 Akola (`2024–25`, Set C, Q.1–Q.50, Revised Final Key) — **LIVE & VERIFIED (`b55aaea`)**
     - #3 Amravati Rural (`15 Mar 2026`, Set A, Q.26–Q.50 & Q.76–Q.100) — **LIVE & VERIFIED (`1a053d7`)**
     - #4 Thane (`29 Mar 2026`, Set D, 40 Qs available — Page 9/Q.77–Q.88 omitted in scan) — **LIVE & VERIFIED (`8a06436`)**
     - #5 Navi Mumbai (`2026`, Constable PDF, Q.1–Q.25 & Q.77–Q.100, 49 Qs + 7 SVGs) — **LIVE & VERIFIED (`80580a3`)**
   - **Talathi / Saralseva TCS PDFs (`reference_pdfs/talathi/`):**
     - #1 Talathi 2023 (`17 Aug 2023 • Shift 1 • TCS`, General Intelligence 25 Qs = 50 Marks + 2 Venn SVGs + `06 Dec 2023` Objections Redressal PDF verified) — **LIVE & VERIFIED (`c0dc5c4`)**
     - #2 Talathi 2023 (`17 Aug 2023 • Shift 2 • TCS`, General Intelligence 25 Qs = 50 Marks + `06 Dec 2023` Objections Redressal Q.8 `LOCO` Full Marks note verified) — **LIVE & VERIFIED (`008eaab`)**
     - #3 Talathi 2023 (`17 Aug 2023 • Shift 3 • TCS`, General Intelligence 25 Qs = 50 Marks + `06 Dec 2023` Objections Redressal zero-change verified — Day 1 Shifts 1–3 Complete!) — **LIVE & VERIFIED (`adfb1ee`)**
   - **MPSC Combine Prelims PDFs (`reference_pdfs/mpsc/`):**
     - #1 MPSC Combine Group B & C Prelims 2023 (`30 Apr 2023 • Set A`, Q.81–Q.100 = 20 Qs / 20 Marks + 3 SVGs + `7 Jun 2023` Official Final Key verified) — **LIVE & VERIFIED (`9a2ee17`)**
     - #2 MPSC Group C Services Combine Prelims 2022 (`05 Nov 2022 • Set A`, Q.86–Q.100 = 15 Qs / 15 Marks + `05 Dec 2022` Official Final Key verified + `PyqPaperViewer.tsx` long-option wrap & dynamic marks fix) — **LIVE & VERIFIED (`bd9ae0b`)**
   - **Phase A Official PYQ Archive Status:** **10 Official Papers + 2 Starter Samples (12 Papers LIVE)** — Next: **Phase C Beginner Clarity Audit**!
2. **Phase B — Interactive Chapters & 3D/Visual Labs (24/24 = 100% COMPLETE!):**
   - Built full interactive 3D/Visual modules, Dual Solutions (`पद्धत १: शून्य पाया` + `पद्धत २: १५-सेकंद ट्रिक`), 1-Page Trick Notes, and Chapter Speed Drills (`10` Sprint + `8` Match) for **all 24 Topics** (`14 अंकगणित` + `10 बुद्धिमत्ता चाचणी`).
   - **#1 `clock-calendar` (`Clock3DStage` Angle & Mirror/Water 3D + MPSC Odd-Days Lab + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`4b7d34f`)**
   - **#2 `speed-trains` (`Train3DStage` Train+Bridge & 2-Trains Relative 3D + Boat & Stream Lab + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`bdb1a53`)**
   - **#3 `direction-sense` (`Direction3DStage` 3D Compass Route & Sun/Shadow Lab + N-S/E-W Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`c90b21d`)**
   - **#4 `time-work` (`TankWork3DStage` 3D Water Tank & LCM Work Blocks Lab + MDH Chain Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`201658b`)**
   - **#5 `percentage` (`Percentage3DStage` 3D 10×10 Grid & Successive % Pillars Lab + AB Reverse Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`f6eea11`)**
   - **#6 `profit-loss` (`ProfitLoss3DStage` 3D CP-SP-MRP Towers & False Weight Balance Scale + Golden CP:MRP Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`ef03d74`)**
   - **#7 `interest` (`Interest3DStage` 3D SI vs CI Growth Towers & 2:1/3:3:1 Pascal Tree Lab + Difference/Doubling Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`80faf57`)**
   - **#8 `ratio-partnership` (`RatioMixture3DStage` 3D Milk-Water Mixture Beakers & Partnership Capital×Time Pillars + A:B:C & Coin Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`86be338`)**
   - **#9 `averages` (`Average3DStage` 3D Equal Leveling Towers & Replacement Gift Lab + Speed 2xy/(x+y) Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`c7512df`)**
   - **#10 `ages` (`Ages3DStage` 3D Constant Age Gap-Lock & Past-Now-Future Timeline + (S±D)/2 Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`b76674e`)**
   - **#11 `counting-mirror` (`CountingMirror3DStage` 3D Triangle Base-Sum × Floors & Mirror/Water Flip + R×C Grid & Word Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`c897a9b`)**
   - **#12 `venn-syllogism` (`VennSyllogism3DStage` 3D All/Some/No/Only-a-Few Rings & Set Union Stack + Conclusion Verifier + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`8bbffab`)**
   - **#13 `coding-decoding` (`CodingDecoding3DStage` 3D EJOTY Shifts & Opposite Pairs Sum=27 + Live Word-Rank Tester + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`7d60396`)**
   - **#14 `series` (`Series3DStage` 3D Difference Ladder Δ₁/Δ₂ & Power Towers n²±n/n³−n + Live Solver & Cyclic Slicer + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`4806d89`)**
   - **#15 `blood-relations` (`BloodRelations3DStage` 3D Generation Tree Layers G+2..G0 & Coded ΔG Ladder + Live Marathi Relation Tester + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`1923a25`)**
   - **#16 `seating-ranking` (`SeatingRanking3DStage` 3D Row Ranking L+R−1 & Circular In/Out Table + Live Max/Min Overlap Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`db71b64`)**
   - **#17 `puzzles` (`PuzzlesDI3DStage` 3D Floor/Comparison Tower & 3D Pie 360°/Bar DI Lab + Handshakes/Heads–Legs & Pie °↔₹ Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`1ec39c4`)**
   - **#18 `cubes-dice` (`DiceCubeStage` 3D Standard Dice + n×n×n Painted Cuts + 3D Open Cube Net + Live Cuts/Clockwise Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`6f14631` — Buddhimatta Part-2 ALL 10 Chapters 100% Complete!)**
   - **#19 `number-system` (`NumberSystem3DStage` 3D Unit Digit Cyclicity ÷4 & Primes/n! Zeros + Live Unit Digit & Zeros Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`413718d`)**
   - **#20 `fractions-decimals` (`FractionsDecimals3DStage` 3D Fraction Comparison Bars & Recurring 9/90 Blocks + Cross-Multiply & 0.ab̅ Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`708926f`)**
   - **#21 `lcm-hcf` (`LcmHcf3DStage` 3D Bell/Track Sync Rings & HCF Square Tiles + Product Balance + Live LCM/HCF/Remainder/Fraction Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`87da800`)**
   - **#22 `indices-surds` (`IndicesSurds3DStage` 3D Exponent Laws/Zero Power & Infinite Surds/LCM Ranking + Live Nested Surd & Comparator Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`60aad66`)**
   - **#23 `mensuration-area` (`Mensuration3DStage` 3D Circular Ring/Garden Path & Cylinder:Cone 3:1/Sphere/Cube + Live 2D/3D Solver + 4 Modules + 60s Sprint/Match + 1-Page Exam Notes)** — **LIVE & VERIFIED (`90802f9`)**
   - **#24 `foundation-math` (`FoundationMath3DStage` 3D 9-Cancel/11 Towers & VBODMAS Pyramid + 3² vs 3³ Cubes + Live Divisibility & Squares/VBODMAS Lab + 4 Modules + 60s Sprint/Match + Upgraded Notes)** — **LIVE & VERIFIED (`cf3ce3a` — All 24/24 Phase B Chapters 100% COMPLETE!)**
   - **Phase B Coverage Summary:**
     - **Buddhimatta Part-2 (10/10):** **100% COMPLETE!**
     - **Ankganit Part-1 (14/14):** **100% COMPLETE!**
3. **Phase C — Final Polish, Audits & Production Wiring (Clarity Audit COMPLETE -> Next: Backend & Deploy):**
   - **Data Interpretation (`Pie/Bar/Table DI`)** practice coverage (`puzzles` M4 + 3D Pie/Bar Lab) — **COMPLETE (`1ec39c4`)**.
   - **Extra Official PYQ PDFs:** Talathi `17 Aug` Shifts #2 & #3 (`008eaab`, `adfb1ee`) + MPSC Group C Prelims 2022 (`bd9ae0b`) — **COMPLETE (10 Official + 2 Sample Papers LIVE)**.
   - **Beginner Clarity Audit (All 24 Chapters & 1-Page Notes):** Removed literal backticks/bold across `5` chapters (`coding-decoding`, `counting-mirror`, `seating-ranking`, `series`, `venn-syllogism`), wrapped wide `buddhimatta.ts` KaTeX boxes for 292px Mobile fit (`0` overflow across `483/483` formulas) — **COMPLETE**.
   - **Backend, Auth, Razorpay Webhook, Firestore Rules & KYC Audit:** Fixed `grant-pro` dynamic `validUntil` calculation, hardened `saveProfile` non-empty `name`/`district` guard against Firestore rules, updated `firestore.rules` (`spardha3d` + `pyqPracticed`/`pyqMarks <= 100` via `firestore-rules-author`), created `.env.example`, cleaned leftover `Board Pass`/`board PYQ` copy, and browser-verified all 9 KYC/Login/Upgrade routes + `SPARDHA50` coupon (`₹299 → ₹249`) — **COMPLETE**.
   - **Remaining Production Milestone (`Option B`):** User sets up dedicated `spardha3d` Firebase project + Razorpay webhook -> populate `.env.local` & Vercel Env Vars -> `git push` & Production Deploy!

## 3. Product Positioning & Pricing (`src/lib/site-config.ts`)
- **Target Exams:** Maharashtra Police Bharti, Talathi / Saralseva (TCS-IBPS), and MPSC Combine (Group B & C Prelims).
- **Pricing:** `₹799` regular → `₹299` Launch Offer (365-day All-Exam Pass), `₹50` coupon discount (`₹249`, default code `SPARDHA50`), `₹50` manual ambassador commission.

## 4. Auth, Firebase & Razorpay Isolation
- Completely isolated from `c:\PWA` (`Abhyas3D`).
- Requires dedicated `NEXT_PUBLIC_FIREBASE_*`, `FIREBASE_SERVICE_ACCOUNT_JSON`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` in `.env.local` / Vercel for Spardha3D's own Firebase + Razorpay webhook.
- Runs safely in guest/starter mode even before Firebase client keys are populated (`hasFirebaseClientConfig()`).

## 5. Active Email-Switch Resume Checkpoint
- **Last Completed & Verified Milestone:** **Backend, Auth, Razorpay Webhook, Firestore Rules & KYC Production Readiness Audit (`Phase C — Option A`)** — all 8 API routes, 9 KYC/Login/Upgrade pages, `SPARDHA50` coupon (`₹299 → ₹249`), `firestore.rules`, and `.env.example` verified!
- **Mandatory Next Cross-Check Target:** Cross-check the Backend/KYC readiness changes (`grant-pro/route.ts`, `auth-context.tsx`, `firestore.rules`, `.env.example`, `.gitignore`, `access.ts` Pro lock) BEFORE starting **Option B (Credentials + Live Deploy)**.
- **Next Step (`Phase C — Option B`):** User creates dedicated `spardha3d` Firebase project + configures Razorpay Webhook (`https://spardha3d.vercel.app/api/razorpay/webhook`) -> populate `.env.local` & Vercel Env Vars -> `git push` & live Vercel verification!
