"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  RotateCcw,
  Sparkles,
  XCircle,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Button } from "@/components/ui/button";
import { FREE_PYQ_IDS, isProUser } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage, type LocalizedText } from "@/lib/i18n";
import { useProgress } from "@/lib/progress-store";
import { LIVE_PYQ_PAPER_IDS } from "@/lib/pyqs/vault";
import { cn } from "@/lib/utils";

const DAILY_DRILL_XP_KEY = "spardha3d_daily_drill_xp_date_v1";
const MR_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function formatWorkbookNum(n: number, useDevanagari: boolean): string {
  const padded = String(n).padStart(2, "0");
  return useDevanagari
    ? padded.replace(/\d/g, (d) => MR_DIGITS[Number(d)] ?? d)
    : padded;
}

function getTodayKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
}

interface DrillQuestion {
  id: string;
  tag: LocalizedText;
  question: LocalizedText;
  options: LocalizedText[];
  correctIdx: number;
  basic: LocalizedText;
  shortcut: LocalizedText;
}

const SPEED_DRILL_QUESTIONS: DrillQuestion[] = [
  {
    id: "sp-drill-1",
    tag: {
      mr: "शेकडेवारी • पोलीस भरती",
      semi: "शेकडेवारी • Police Bharti",
      en: "Percentage • Police Bharti",
    },
    question: {
      mr: "३०० चे २५% + २०० चे १५% = किती?",
      semi: "25% of 300 + 15% of 200 = ?",
      en: "What is 25% of 300 + 15% of 200?",
    },
    options: [
      { mr: "९५", semi: "95", en: "95" },
      { mr: "१०५", semi: "105", en: "105" },
      { mr: "११०", semi: "110", en: "110" },
      { mr: "११५", semi: "115", en: "115" },
    ],
    correctIdx: 1,
    basic: {
      mr: "(25/100)×300 = 75 आणि (15/100)×200 = 30. एकूण बेरीज = 75 + 30 = 105.",
      semi: "(25/100)×300 = 75 and (15/100)×200 = 30. Total = 105.",
      en: "0.25 × 300 = 75; 0.15 × 200 = 30; 75 + 30 = 105.",
    },
    shortcut: {
      mr: "% चे दोन शून्य मनात कापा: 25×3 = 75 आणि 15×2 = 30 ⇒ 75 + 30 = 105!",
      semi: "Cancel % with two zeros mentally: 25×3 (75) + 15×2 (30) = 105!",
      en: "Cancel % with zeros: 25×3 + 15×2 = 75 + 30 = 105.",
    },
  },
  {
    id: "sp-drill-2",
    tag: {
      mr: "पायाभूत गणित • VBODMAS",
      semi: "पायाभूत गणित • VBODMAS",
      en: "Foundation Math • VBODMAS",
    },
    question: {
      mr: "60 ÷ 5 × 2 + 6 = किती?",
      semi: "60 ÷ 5 × 2 + 6 = ?",
      en: "Evaluate: 60 ÷ 5 × 2 + 6",
    },
    options: [
      { mr: "१२", semi: "12", en: "12" },
      { mr: "२४", semi: "24", en: "24" },
      { mr: "३०", semi: "30", en: "30" },
      { mr: "३६", semi: "36", en: "36" },
    ],
    correctIdx: 2,
    basic: {
      mr: "डावीकडून उजवीकडे: (60 ÷ 5) = 12. मग 12 × 2 = 24. शेवटी 24 + 6 = 30.",
      semi: "Left-to-right: (60 ÷ 5) = 12 ⇒ 12 × 2 = 24 ⇒ 24 + 6 = 30.",
      en: "Left-to-right for ÷ and ×: 12 × 2 + 6 = 24 + 6 = 30.",
    },
    shortcut: {
      mr: "५×२=१० चुकून आधी करू नका! आधी भागाकार (६०÷५=१२) मग ×२ = २४ + ६ = ३०.",
      semi: "Never do 5×2 first! Divide first: 12 × 2 + 6 = 30.",
      en: "Always evaluate ÷ before × when ÷ is on the left: 12×2 + 6 = 30.",
    },
  },
  {
    id: "sp-drill-3",
    tag: {
      mr: "बुद्धिमत्ता • 3D ठोकळा",
      semi: "बुद्धिमत्ता • 3D Cube",
      en: "Reasoning • 3D Cube",
    },
    question: {
      mr: "३ सेमी बाजू असलेला रंगीत घन १ सेमी च्या छोट्या घनांमध्ये कापल्यास, एकही बाजू न रंगलेले (0-face) किती घन असतील?",
      semi: "3 cm चा रंगीत घन 1 cm च्या तुकड्यांत कापल्यास, रंग नसलेले किती घन?",
      en: "A 3 cm painted cube is cut into 1 cm cubes. How many cubes have 0 painted faces?",
    },
    options: [
      { mr: "०", semi: "0", en: "0" },
      { mr: "१", semi: "1", en: "1" },
      { mr: "६", semi: "6", en: "6" },
      { mr: "८", semi: "8", en: "8" },
    ],
    correctIdx: 1,
    basic: {
      mr: "n = 3÷1 = 3. आतील गाभ्यातील रंगहीन घन = (n − 2)³ = (3 − 2)³ = 1³ = 1.",
      semi: "n = 3. Inner unpainted cubes = (n − 2)³ = (3 − 2)³ = 1.",
      en: "n = 3. Unpainted inner core = (n − 2)³ = (3 − 2)³ = 1 cube.",
    },
    shortcut: {
      mr: "३×३×३ घनाच्या बरोबर मध्यभागी फक्त १ च अदृश्य घन असतो (१³ = १)!",
      semi: "A 3×3×3 cube has only 1 hidden center core cube!",
      en: "Think of a 3×3×3 Rubik's cube — only 1 center core piece is unpainted!",
    },
  },
  {
    id: "sp-drill-4",
    tag: {
      mr: "सरासरी • MPSC / तलाठी",
      semi: "सरासरी • MPSC / Talathi",
      en: "Average • MPSC / Talathi",
    },
    question: {
      mr: "पाच क्रमवार विषम संख्यांची सरासरी २७ आहे, तर सर्वात मोठी संख्या कोणती?",
      semi: "5 क्रमवार विषम संख्यांची सरासरी 27 आहे, तर सर्वात मोठी संख्या कोणती?",
      en: "The average of 5 consecutive odd numbers is 27. Find the largest number.",
    },
    options: [
      { mr: "२९", semi: "29", en: "29" },
      { mr: "३१", semi: "31", en: "31" },
      { mr: "३३", semi: "33", en: "33" },
      { mr: "२३", semi: "23", en: "23" },
    ],
    correctIdx: 1,
    basic: {
      mr: "x + (x+2) + (x+4) + (x+6) + (x+8) = 5×27 = 135 ⇒ 5x + 20 = 135 ⇒ x = 23. मोठी = 23 + 8 = 31.",
      semi: "Sum = 5×27 = 135; 5x + 20 = 135 ⇒ x = 23; Largest = 23 + 8 = 31.",
      en: "x + (x+2) + (x+4) + (x+6) + (x+8) = 135 ⇒ x = 23, largest = 31.",
    },
    shortcut: {
      mr: "सरासरी म्हणजे मधली (३ री) संख्या! २७ च्या पुढे दोन विषम संख्या चला: २९, ३१!",
      semi: "Average is strictly the middle (3rd) number! Step +2 twice from 27 → 29 → 31!",
      en: "Average = exact middle term (27). Two odd steps right: 29, 31!",
    },
  },
  {
    id: "sp-drill-5",
    tag: {
      mr: "रेल्वे व वेग • पोलीस भरती",
      semi: "रेल्वे व वेग • Police Bharti",
      en: "Speed & Trains • Police Bharti",
    },
    question: {
      mr: "७२ किमी/तास म्हणजे किती मीटर/सेकंद?",
      semi: "72 km/h = किती m/s?",
      en: "Convert 72 km/h into m/s.",
    },
    options: [
      { mr: "१५ m/s", semi: "15 m/s", en: "15 m/s" },
      { mr: "१८ m/s", semi: "18 m/s", en: "18 m/s" },
      { mr: "२० m/s", semi: "20 m/s", en: "20 m/s" },
      { mr: "२५ m/s", semi: "25 m/s", en: "25 m/s" },
    ],
    correctIdx: 2,
    basic: {
      mr: "72 × (5 / 18) = 4 × 5 = 20 मीटर/सेकंद.",
      semi: "72 × (5 / 18) = 4 × 5 = 20 m/s.",
      en: "72 × (5 / 18) = 20 m/s.",
    },
    shortcut: {
      mr: "१८ च्या पाढ्यात ७२ चौथ्या स्थानी (१८×४=७२) ⇒ ५ चा पाढा चौथ्या स्थानी: ५×४ = २० m/s!",
      semi: "18 × 4 = 72 ⇒ 5 × 4 = 20 m/s directly!",
      en: "18 × 4 = 72, so 5 × 4 = 20 m/s instantly!",
    },
  },
];

export default function PracticePage() {
  const { lang, t } = useLanguage();
  const { stage } = useDemoState();
  const { isAdmin } = useAuth();
  const { totalXP, quizCorrectTotal, recordQuizAttempt, recordChapterGameResult } =
    useProgress();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showTrick, setShowTrick] = useState<Record<string, boolean>>({});
  const [recordedSprint, setRecordedSprint] = useState(false);
  const [sprintXpStatus, setSprintXpStatus] = useState<{
    awarded: number;
    alreadyClaimed: boolean;
  } | null>(null);
  const [timerStarted, setTimerStarted] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  const proActive = isProUser(stage) || isAdmin;
  const useDevanagari = lang === "mr";
  const livePyqCount = LIVE_PYQ_PAPER_IDS.length;
  const freePyqCount = FREE_PYQ_IDS.length;

  const answeredCount = Object.keys(answers).length;
  const isComplete = answeredCount === SPEED_DRILL_QUESTIONS.length;
  const correctCount = SPEED_DRILL_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIdx,
  ).length;

  useEffect(() => {
    if (!timerStarted || isComplete) return;
    const id = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerStarted, isComplete]);

  const handleSelect = (q: DrillQuestion, idx: number) => {
    if (answers[q.id] !== undefined) return;

    if (!timerStarted) {
      setTimerStarted(true);
    }

    const isCorrect = idx === q.correctIdx;
    const next = { ...answers, [q.id]: idx };
    setAnswers(next);
    recordQuizAttempt(q.id, isCorrect);

    if (Object.keys(next).length === SPEED_DRILL_QUESTIONS.length && !recordedSprint) {
      setRecordedSprint(true);

      const totalRight = SPEED_DRILL_QUESTIONS.filter(
        (item) => next[item.id] === item.correctIdx,
      ).length;

      const todayKey = getTodayKey();
      let alreadyClaimed = false;
      try {
        alreadyClaimed = window.localStorage.getItem(DAILY_DRILL_XP_KEY) === todayKey;
      } catch {
        // Ignore storage errors
      }

      const xpEarned = alreadyClaimed ? 0 : totalRight * 10;
      if (!alreadyClaimed) {
        try {
          window.localStorage.setItem(DAILY_DRILL_XP_KEY, todayKey);
        } catch {
          // Ignore storage errors
        }
      }

      recordChapterGameResult({
        chapterId: "daily-speed-drill",
        xpEarned,
        score: totalRight * 20,
        accuracy: Math.round((totalRight / SPEED_DRILL_QUESTIONS.length) * 100),
        maxCombo: totalRight,
      });
      setSprintXpStatus({ awarded: xpEarned, alreadyClaimed });
    }
  };

  const handleResetDrill = () => {
    setAnswers({});
    setShowTrick({});
    setRecordedSprint(false);
    setSprintXpStatus(null);
    setTimerStarted(false);
    setElapsedSec(0);
  };

  return (
    <AppShell
      title={t({
        mr: "रोजची सराव वही",
        semi: "Practice Workbook",
        en: "Practice Workbook",
      })}
    >
      <div className="space-y-4 p-3.5 pb-8 sm:p-4">
        {/* Authentic Printed Daily Practice Workbook Sheet */}
        <article className="book-page-sheet overflow-hidden">
          <div
            aria-hidden="true"
            className="book-spine-groove pointer-events-none absolute inset-y-0 left-0 z-20 w-3.5"
          />

          {/* Workbook Masthead Plate */}
          <div className="border-b-2 border-double border-book-edge bg-book-paper-tint/85 pl-5 pr-4 py-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-brand-soft px-2.5 py-0.5 text-[10px] font-extrabold text-brand">
                <ClipboardCheck className="h-3 w-3 shrink-0" />
                {t({
                  mr: "रोजची सराव वही • ५ झटपट प्रश्न",
                  semi: "Daily Practice Workbook • 5-Q Drill",
                  en: "Daily Practice Workbook • 5-Q Drill",
                })}
              </span>
              <span className="rounded-full border border-orange-200 bg-saffron-soft px-2.5 py-0.5 text-[11px] font-extrabold text-saffron-hover tabular-nums">
                {t({
                  mr: `एकूण ${totalXP} XP`,
                  semi: `${totalXP} Total XP`,
                  en: `${totalXP} Total XP`,
                })}
              </span>
            </div>

            <h1 className="text-lg font-extrabold leading-snug tracking-[-0.015em] text-ink">
              {t({
                mr: "अंकगणित व बुद्धिमत्ता स्पीड सराव",
                semi: "Daily Speed Workbook (Basic + 15s Trick)",
                en: "Daily Speed Workbook — Ankganit & Reasoning",
              })}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-book-edge bg-white px-3 py-2 text-xs font-bold text-ink">
              <span className="tabular-nums">
                {t({
                  mr: `एकूण अचूक: ${quizCorrectTotal} • आजचा सेट: ${correctCount}/${SPEED_DRILL_QUESTIONS.length}`,
                  semi: `Total solved: ${quizCorrectTotal} • Set: ${correctCount}/${SPEED_DRILL_QUESTIONS.length}`,
                  en: `Total solved: ${quizCorrectTotal} • Set: ${correctCount}/${SPEED_DRILL_QUESTIONS.length}`,
                })}
              </span>
              <span
                className="inline-flex items-center gap-1 rounded-full border border-book-edge bg-book-paper-tint px-2.5 py-0.5 font-mono text-[11px] font-extrabold text-ink tabular-nums"
                aria-label={t({
                  mr: "लागलेला वेळ",
                  semi: "Elapsed time",
                  en: "Elapsed time",
                })}
              >
                <Clock className="h-3 w-3 shrink-0 text-saffron-cta" />
                {formatDuration(elapsedSec)}
              </span>
            </div>
          </div>

          {/* Printed Numbered Workbook Questions */}
          <ol className="divide-y divide-book-edge/85 pl-5 pr-4">
            {SPEED_DRILL_QUESTIONS.map((q, index) => {
              const picked = answers[q.id];
              const isAnswered = picked !== undefined;
              const trickMode = Boolean(showTrick[q.id]);
              const qNum = formatWorkbookNum(index + 1, useDevanagari);

              return (
                <li key={q.id} className="space-y-3 py-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="inline-flex h-6 min-w-7 items-center justify-center rounded-md border border-book-edge bg-book-paper-tint px-1.5 text-[11px] font-extrabold text-ink tabular-nums">
                        {qNum}
                      </span>
                      <span className="text-[11px] font-bold text-brand">
                        {t(q.tag)}
                      </span>
                    </div>

                    {isAnswered && (
                      <span
                        className={cn(
                          "inline-flex items-center gap-1 text-xs font-extrabold",
                          picked === q.correctIdx ? "text-verified" : "text-red-700",
                        )}
                      >
                        {picked === q.correctIdx ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {t({ mr: "बरोबर!", semi: "Correct!", en: "Correct!" })}
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" />
                            {t({ mr: "चूक", semi: "Wrong", en: "Wrong" })}
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-extrabold leading-snug text-ink">
                    {t(q.question)}
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => {
                      const chosen = picked === idx;
                      const right = idx === q.correctIdx;
                      let cls =
                        "border-book-edge bg-white text-ink hover:bg-book-paper-tint active:scale-[0.98]";
                      if (isAnswered) {
                        if (right) {
                          cls =
                            "border-emerald-500 bg-emerald-50 text-emerald-950 font-extrabold";
                        } else if (chosen) {
                          cls = "border-red-400 bg-red-50 text-red-900";
                        } else {
                          cls = "border-book-edge/60 bg-book-paper-tint/50 text-ink-muted";
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelect(q, idx)}
                          className={cn(
                            "min-h-11 rounded-xl border px-3 py-2 text-left text-xs font-bold transition duration-150 ease-out sm:text-sm touch-manipulation",
                            isAnswered ? "cursor-default" : "cursor-pointer",
                            cls,
                          )}
                        >
                          {String.fromCharCode(65 + idx)}. {t(opt)}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="space-y-2.5 rounded-xl border border-book-edge bg-book-paper-tint p-3">
                      {/* Dual Solution Segmented Book Tabs */}
                      <div className="grid grid-cols-2 gap-1.5 rounded-xl border border-book-edge bg-white p-1">
                        <button
                          type="button"
                          onClick={() =>
                            setShowTrick((prev) => ({ ...prev, [q.id]: false }))
                          }
                          className={cn(
                            "inline-flex min-h-8 cursor-pointer items-center justify-center gap-1 rounded-lg px-2 py-1 text-[11px] font-extrabold transition-colors touch-manipulation",
                            !trickMode
                              ? "bg-brand text-white"
                              : "text-ink-muted hover:text-ink",
                          )}
                        >
                          <BookOpen className="h-3 w-3 shrink-0" />
                          {t({
                            mr: "पद्धत १: शून्य पाया",
                            semi: "Method 1: Basic",
                            en: "Method 1: Basic",
                          })}
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setShowTrick((prev) => ({ ...prev, [q.id]: true }))
                          }
                          className={cn(
                            "inline-flex min-h-8 cursor-pointer items-center justify-center gap-1 rounded-lg px-2 py-1 text-[11px] font-extrabold transition-colors touch-manipulation",
                            trickMode
                              ? "bg-saffron-cta text-white"
                              : "text-ink-muted hover:text-ink",
                          )}
                        >
                          <Zap className="h-3 w-3 shrink-0" />
                          {t({
                            mr: "पद्धत २: १५s ट्रिक",
                            semi: "Method 2: 15s Trick",
                            en: "Method 2: 15s Trick",
                          })}
                        </button>
                      </div>

                      <p className="rounded-lg border border-book-edge/75 bg-white p-2.5 text-xs leading-relaxed font-medium text-ink">
                        {t(trickMode ? q.shortcut : q.basic)}
                      </p>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>

          {/* Workbook Score Footer */}
          {answeredCount > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t-2 border-double border-book-edge bg-book-paper-tint pl-5 pr-4 py-3.5">
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-1.5 text-xs font-extrabold text-brand tabular-nums">
                  <Sparkles className="h-4 w-4 shrink-0 text-saffron-cta" />
                  <span>
                    {t({
                      mr: `स्कोर: ${correctCount}/${SPEED_DRILL_QUESTIONS.length} अचूक`,
                      semi: `Score: ${correctCount}/${SPEED_DRILL_QUESTIONS.length}`,
                      en: `Score: ${correctCount}/${SPEED_DRILL_QUESTIONS.length}`,
                    })}
                  </span>
                  {isComplete && (
                    <span className="font-mono text-[11px] font-semibold text-ink">
                      • {formatDuration(elapsedSec)}
                    </span>
                  )}
                </div>
                {isComplete && sprintXpStatus && (
                  <p className="text-[11px] font-medium text-ink-muted tabular-nums">
                    {sprintXpStatus.alreadyClaimed
                      ? t({
                          mr: "आजचा बोनस XP आधीच जमा झाला आहे — सराव सुरू ठेवा!",
                          semi: "Today's bonus XP already claimed — keep practicing!",
                          en: "Daily bonus XP already claimed today — keep practicing!",
                        })
                      : t({
                          mr: `आजचा बोनस: +${sprintXpStatus.awarded} XP जमा!`,
                          semi: `Daily Bonus: +${sprintXpStatus.awarded} XP earned!`,
                          en: `Daily Bonus: +${sprintXpStatus.awarded} XP earned!`,
                        })}
                  </p>
                )}
              </div>
              <Button size="sm" variant="outline" onClick={handleResetDrill}>
                <RotateCcw className="h-3.5 w-3.5" />
                {t({
                  mr: "पुन्हा सोडवा",
                  semi: "Retry Drill",
                  en: "Retry Drill",
                })}
              </Button>
            </div>
          )}
        </article>

        {/* Companion Link to Book 3 Official PYQ Booklet */}
        <Link
          href="/books/pyqs"
          className="group flex items-center justify-between gap-3 rounded-2xl border border-book-edge bg-book-paper px-4 py-3.5 transition-colors hover:bg-book-paper-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-action touch-manipulation"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <Award className="h-5 w-5 shrink-0 text-saffron-cta" />
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-ink">
                {t({
                  mr: "पुस्तक ३ उघडा: संपूर्ण टायमरसह असली PYQ पेपर्स",
                  semi: "Open Book 3: Full Timed Official PYQ Papers",
                  en: "Open Book 3: Full Timed Official PYQ Papers",
                })}
              </p>
              <p className="text-[11px] text-ink-muted tabular-nums">
                {proActive
                  ? t({
                      mr: `पोलीस भरती, तलाठी व MPSC — सर्व ${livePyqCount} पेपर्स अनलॉक`,
                      semi: `All ${livePyqCount} Official & Sample Papers Unlocked`,
                      en: `All ${livePyqCount} Official & Sample Papers Unlocked`,
                    })
                  : t({
                      mr: `पोलीस भरती, तलाठी व MPSC — ${livePyqCount} पेपर्स (${freePyqCount} मोफत)`,
                      semi: `${livePyqCount} Official & Sample Papers (${freePyqCount} Free)`,
                      en: `${livePyqCount} Official & Sample Papers (${freePyqCount} Free)`,
                    })}
              </p>
            </div>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-saffron-hover transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </AppShell>
  );
}
