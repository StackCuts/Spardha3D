# Spardha3D PWA — Project Architecture & Agent Workflow

## 1. Core Project & Communication Rules
- Respond concisely in **Hindi** with clickable forward-slash `file:///` links.
- Never run `git push` unless explicitly instructed by the user.
- Work strictly **milestone-by-milestone / chapter-by-chapter** and verify math/answers carefully before claiming completion.
- Never claim the app "works offline" (Spardha3D requires internet).

## 2. Product Positioning & Curriculum
- **Target Exams:** Maharashtra Police Bharti, Talathi / Saralseva (TCS-IBPS), and MPSC Combine (Group B & C Prelims).
- **Subjects (24 Topics Total):**
  - **Part I — अंकगणित (`ankganit`, 14 Chapters):** `foundation-math` (Free Demo) through `mensuration-area`.
  - **Part II — बुद्धिमत्ता चाचणी (`buddhimatta`, 10 Chapters):** `series` through `puzzles` (`cubes-dice` 3D Lab Free Demo).
  - **Exam-Wise PYQ Vault (`/books/pyqs`):** Police Bharti, Talathi/TCS, MPSC Combine with Method 1 (Zero Base) + Method 2 (15s Shortcut).
  - **Shortcut Formula & Trick Notes (`/books/notes`):** 1-page revision cheat sheets and common traps.
- **Pricing (`src/lib/site-config.ts`):** `₹799` regular → `₹299` Launch Offer (365-day All-Exam Pass), `₹50` coupon discount (`₹249`, default code `SPARDHA50`), `₹50` manual ambassador commission.

## 3. Auth, Firebase & Razorpay Isolation
- Completely isolated from `c:\PWA` (`Abhyas3D`).
- Requires dedicated `NEXT_PUBLIC_FIREBASE_*`, `FIREBASE_SERVICE_ACCOUNT_JSON`, `RAZORPAY_KEY_ID`, `RAZORPAY_KEY_SECRET`, and `RAZORPAY_WEBHOOK_SECRET` in `.env.local` / Vercel for Spardha3D's own Firebase + Razorpay webhook.
- Runs safely in guest/starter mode even before Firebase client keys are populated (`hasFirebaseClientConfig()`).
