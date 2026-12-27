"use client";

import { useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Box,
  CheckCircle2,
  FileCheck2,
  Lock,
  Sparkles,
  Target,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { MathFormula } from "@/components/ui/MathFormula";
import { isChapterUnlocked, isProUser } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import type { ChapterExamNote, ChapterNoteNavLink } from "@/lib/notes/types";
import { cn } from "@/lib/utils";

const MR_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function formatNum(n: number, useDevanagari: boolean): string {
  const padded = String(n).padStart(2, "0");
  return useDevanagari
    ? padded.replace(/\d/g, (d) => MR_DIGITS[Number(d)] ?? d)
    : padded;
}

export function ChapterNotesReader({
  note,
  prevNote = null,
  nextNote = null,
}: {
  note: ChapterExamNote;
  prevNote?: ChapterNoteNavLink | null;
  nextNote?: ChapterNoteNavLink | null;
}) {
  const { lang, t } = useLanguage();
  const { stage } = useDemoState();
  const { isAdmin } = useAuth();
  const [onlyFormulasMode, setOnlyFormulasMode] = useState(false);

  const isAnkganit = note.bookId === "ankganit";
  const proActive = isAdmin || isProUser(stage);
  const effectiveStage = proActive ? "paid_pro" : stage;
  const useDevanagari = lang === "mr";
  const sheetNum = formatNum(note.chapterNumber, useDevanagari);

  return (
    <AppShell
      backHref={`/books/notes/${note.bookId}`}
      title={t({
        mr: `सूत्र पान ${sheetNum}: ${t(note.title)}`,
        semi: `Ch.${note.chapterNumber} ${t(note.title)}`,
        en: `Ch.${note.chapterNumber} ${t(note.title)}`,
      })}
    >
      {/* Print-block message if user invokes browser Print / Save PDF */}
      <div className="hidden print:block p-8 text-center space-y-2">
        <p className="text-base font-extrabold text-slate-900">
          Spardha3D — Shortcut &amp; Formula Notes
        </p>
        <p className="text-xs text-slate-600">
          Printing or PDF export is disabled. Study interactively inside Spardha3D (spardha3d.vercel.app).
        </p>
      </div>

      {/* Protected Cream-Paper Formula Pocketbook Sheet */}
      <div
        className="notes-protected p-3.5 pb-10 sm:p-4 print:hidden"
        onContextMenu={(e) => e.preventDefault()}
        onCopy={(e) => e.preventDefault()}
        onDragStart={(e) => e.preventDefault()}
      >
        <article className="book-page-sheet overflow-hidden">
          <div
            aria-hidden="true"
            className="book-spine-groove pointer-events-none absolute inset-y-0 left-0 z-20 w-3.5"
          />

          {/* Top Formula Sheet Masthead */}
          <div className="border-b-2 border-double border-book-edge bg-book-paper-tint/85 pl-5 pr-4 py-4 space-y-2.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span
                className={cn(
                  "rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold",
                  isAnkganit
                    ? "border-blue-200 bg-brand-soft text-brand"
                    : "border-emerald-200 bg-emerald-50 text-verified",
                )}
              >
                {isAnkganit
                  ? t({
                      mr: `पुस्तक ४ • अंकगणित सूत्र पान ${sheetNum}`,
                      semi: `Book 4 • Ankganit Sheet ${sheetNum}`,
                      en: `Book 4 • Arithmetic Sheet ${sheetNum}`,
                    })
                  : t({
                      mr: `पुस्तक ४ • बुद्धिमत्ता सूत्र पान ${sheetNum}`,
                      semi: `Book 4 • Buddhimatta Sheet ${sheetNum}`,
                      en: `Book 4 • Reasoning Sheet ${sheetNum}`,
                    })}
              </span>

              <span className="rounded-full border border-orange-200 bg-saffron-soft px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-saffron-hover tabular-nums">
                {note.weightageMarks}
              </span>
            </div>

            <h1 className="text-lg font-extrabold leading-snug tracking-[-0.015em] text-ink">
              {t(note.title)}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => setOnlyFormulasMode((prev) => !prev)}
                className={cn(
                  "inline-flex min-h-9 cursor-pointer items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors touch-manipulation",
                  onlyFormulasMode
                    ? "border-saffron-cta bg-saffron-cta text-white"
                    : "border-book-edge bg-white text-ink hover:bg-book-paper",
                )}
              >
                <Zap className="h-3.5 w-3.5 shrink-0" />
                {onlyFormulasMode
                  ? t({
                      mr: "✓ फक्त सूत्रे मोड चालू (सर्व पहा)",
                      semi: "✓ 2-Min Formula Mode On (Show All)",
                      en: "✓ 2-Min Formula Mode (Show Full Sheet)",
                    })
                  : t({
                      mr: "२-मिनिट झटपट मोड (फक्त सूत्रे)",
                      semi: "2-Min Quick Mode (Formulas Only)",
                      en: "2-Min Quick Mode (Formulas Only)",
                    })}
              </button>

              <Link
                href={note.chapterHubHref}
                className={cn(
                  "inline-flex min-h-9 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold text-white transition-colors touch-manipulation",
                  isAnkganit
                    ? "bg-brand-action hover:bg-brand"
                    : "bg-verified hover:bg-[#065F46]",
                )}
              >
                <Box className="h-3.5 w-3.5 shrink-0" />
                {t({
                  mr: "3D धडा उघडा",
                  semi: "Open 3D Chapter",
                  en: "Open 3D Chapter",
                })}
              </Link>
            </div>
          </div>

          {/* Printed Sheet Body */}
          <div className="space-y-4 pl-5 pr-4 py-4">
            {/* Section 1: Exam Weightage & Blueprint */}
            <section className="rounded-xl border border-book-edge bg-book-paper-tint p-3.5 space-y-1.5">
              <div className="flex items-center gap-1.5">
                <Target className="h-4 w-4 shrink-0 text-brand" />
                <h2 className="text-[11px] font-extrabold uppercase tracking-wider text-brand">
                  {t({
                    mr: "भरती व MPSC परीक्षेत येण्याची शक्यता",
                    semi: "Exam Probability & Question Pattern",
                    en: "Exam Weightage & Question Pattern",
                  })}
                </h2>
              </div>
              <p className="text-xs font-extrabold leading-relaxed text-ink">
                {t(note.examProbabilityLabel)}
              </p>
              {!onlyFormulasMode && (
                <p className="rounded-lg border border-book-edge/80 bg-white p-2.5 text-[11px] leading-relaxed text-ink-muted">
                  {t(note.blueprintSummary)}
                </p>
              )}
            </section>

            {/* Section 2: Must-Know Formulas & 15-sec Shortcuts */}
            <section className="space-y-2.5">
              <div className="flex items-center gap-1.5 border-b border-book-edge pb-1.5">
                <Sparkles className="h-4 w-4 text-saffron-cta" />
                <h2 className="text-sm font-extrabold text-ink">
                  {t({
                    mr: "अत्यावश्यक सूत्रे व १५-सेकंद शॉर्टकट्स",
                    semi: "Must-Know Formulas & 15-sec Shortcuts",
                    en: "Must-Know Formulas & 15-sec Shortcuts",
                  })}
                </h2>
              </div>

              <div className="space-y-2.5">
                {note.formulasAndShortcuts.map((item, idx) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-book-edge bg-white p-3.5 space-y-2"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <h3 className="text-xs font-extrabold text-ink">
                        <span className="mr-1.5 text-brand">
                          {formatNum(idx + 1, useDevanagari)}.
                        </span>
                        {t(item.title)}
                      </h3>
                      <span
                        className={cn(
                          "rounded-full border px-2 py-0.5 text-[10px] font-extrabold",
                          item.probability === "Sure-Shot"
                            ? "border-orange-200 bg-saffron-soft text-saffron-hover"
                            : "border-blue-200 bg-brand-soft text-brand",
                        )}
                      >
                        {item.probability === "Sure-Shot"
                          ? t({
                              mr: "अति-संभाव्य ★",
                              semi: "Sure-Shot ★",
                              en: "Sure-Shot ★",
                            })
                          : item.tag}
                      </span>
                    </div>

                    <div className="no-scrollbar overflow-x-auto rounded-lg border border-book-edge/75 bg-book-paper px-2.5 py-2 text-ink [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
                      <MathFormula latex={item.latex} display />
                    </div>

                    <p className="text-[11px] leading-relaxed text-ink-muted">
                      {t(item.note)}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* Section 3: Optional Proofs / Rules */}
            {note.theorems.length > 0 && (
              <section className="space-y-2.5">
                <div className="flex items-center gap-1.5 border-b border-book-edge pb-1.5">
                  <Award className="h-4 w-4 text-brand" />
                  <h2 className="text-sm font-extrabold text-ink">
                    {t({
                      mr: "महत्त्वाचे नियम व सिद्धता",
                      semi: "Core Rules & Proofs",
                      en: "Core Rules & Proofs",
                    })}
                  </h2>
                </div>

                {note.theorems.map((thm) => (
                  <div
                    key={thm.id}
                    className="rounded-xl border border-book-edge bg-book-paper-tint p-3.5 space-y-2.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-1.5">
                      <h3 className="text-xs font-extrabold text-ink">
                        {t(thm.title)}
                      </h3>
                      <span className="rounded-full border border-book-edge bg-white px-2 py-0.5 text-[10px] font-extrabold text-brand">
                        {thm.marks}
                      </span>
                    </div>

                    <div className="rounded-lg border border-book-edge bg-white p-2.5 text-xs leading-relaxed text-ink">
                      <span className="font-extrabold text-brand">
                        {t({
                          mr: "विधान: ",
                          semi: "Statement: ",
                          en: "Statement: ",
                        })}
                      </span>
                      {t(thm.statement)}
                    </div>

                    <ol className="space-y-1.5">
                      {thm.steps.map((st, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2 rounded-lg border border-book-edge/70 bg-white px-2.5 py-1.5 text-xs text-ink"
                        >
                          <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand text-[10px] font-bold text-white">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{t(st)}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ))}
              </section>
            )}

            {/* Section 4: Common Exam Hall Mistakes */}
            {!onlyFormulasMode && (
              <section className="space-y-2.5">
                <div className="flex items-center gap-1.5 border-b border-book-edge pb-1.5">
                  <AlertTriangle className="h-4 w-4 text-rose-600" />
                  <h2 className="text-sm font-extrabold text-ink">
                    {t({
                      mr: "येथे गुण कापले जातात! (सामान्य चुका टाळा)",
                      semi: "Common Exam Mistakes (Avoid Losing Marks!)",
                      en: "Common Mistakes & How to Avoid Them",
                    })}
                  </h2>
                </div>

                <div className="space-y-2">
                  {note.commonMistakes.map((m) => (
                    <div
                      key={m.id}
                      className="rounded-xl border border-book-edge bg-white p-3 space-y-2 text-xs"
                    >
                      <div className="rounded-lg border border-rose-200/80 bg-rose-50/80 p-2 text-rose-950">
                        <span className="font-extrabold">
                          ✗ {t({ mr: "चूक: ", semi: "Mistake: ", en: "Wrong: " })}
                        </span>
                        {t(m.wrong)}
                      </div>
                      <div className="rounded-lg border border-emerald-200/80 bg-emerald-50/80 p-2 text-emerald-950">
                        <span className="font-extrabold">
                          ✓{" "}
                          {t({
                            mr: "बरोबर पद्धत: ",
                            semi: "Fix: ",
                            en: "Correct: ",
                          })}
                        </span>
                        {t(m.right)}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Section 5: Solved Exam-Pattern Questions */}
            {!onlyFormulasMode && (
              <section className="space-y-2.5">
                <div className="flex items-center gap-1.5 border-b border-book-edge pb-1.5">
                  <FileCheck2 className="h-4 w-4 text-verified" />
                  <h2 className="text-sm font-extrabold text-ink">
                    {t({
                      mr: "सोडवलेली संभाव्य परीक्षा उदाहरणे",
                      semi: "Solved Exam-Pattern Questions",
                      en: "Solved Exam-Pattern Examples",
                    })}
                  </h2>
                </div>

                <div className="space-y-3">
                  {note.solvedExamples.map((ex, idx) => (
                    <div
                      key={ex.id}
                      className="rounded-xl border border-book-edge bg-white p-3.5 space-y-2.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rounded-md border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-verified">
                          {t(ex.marksLabel)}
                        </span>
                        <span className="font-mono text-[10px] font-bold text-ink-muted">
                          Q.{idx + 1}
                        </span>
                      </div>

                      <p className="text-xs font-extrabold leading-relaxed text-ink">
                        {t(ex.question)}
                      </p>

                      {ex.questionLatex && (
                        <div className="overflow-x-auto rounded-lg border border-book-edge/75 bg-book-paper px-2.5 py-1.5">
                          <MathFormula latex={ex.questionLatex} display />
                        </div>
                      )}

                      <div className="space-y-2 border-t border-book-edge/70 pt-2">
                        {ex.steps.map((st, sIdx) => (
                          <div key={sIdx} className="space-y-1">
                            <p className="text-[11px] font-semibold text-ink">
                              {sIdx + 1}. {t(st.text)}
                            </p>
                            {st.latex && (
                              <div className="overflow-x-auto rounded-lg border border-book-edge/75 bg-book-paper px-2.5 py-1.5">
                                <MathFormula latex={st.latex} display />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>

                      <div className="flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-extrabold text-emerald-950">
                        <CheckCircle2 className="h-4 w-4 shrink-0 text-verified" />
                        <span>{t(ex.finalAnswer)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Companion 3D Chapter Bridge (Truthful Copy — Zero Audio Claim!) */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-book-edge bg-book-paper-tint p-3.5">
              <div className="min-w-0">
                <p className="text-xs font-extrabold text-ink">
                  {t({
                    mr: "प्रत्यक्ष ३D आकृती फिरवून समजून घ्या!",
                    semi: "Want deeper clarity? Open the 3D Chapter!",
                    en: "Practice with Interactive 3D Models",
                  })}
                </p>
                <p className="truncate text-[11px] text-ink-muted">
                  {t({
                    mr: "3D मॉडेल, १५s ट्रिक्स, सराव लॅब व ६०-सेकंद चॅलेंजसह",
                    semi: "With 3D Models, 15s Tricks, Lab & 60s Challenge",
                    en: "Includes 3D Stage, 15s Shortcuts, Lab & 60s Quiz",
                  })}
                </p>
              </div>
              <Link
                href={note.chapterHubHref}
                className={cn(
                  "inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold text-white transition-colors touch-manipulation",
                  isAnkganit
                    ? "bg-brand-action hover:bg-brand"
                    : "bg-verified hover:bg-[#065F46]",
                )}
              >
                <Box className="h-3.5 w-3.5 shrink-0" />
                {t({ mr: "3D उघडा", semi: "Open 3D", en: "Open 3D" })}
              </Link>
            </div>

            {/* Bottom Prev / Next Formula Sheet Footer */}
            <div className="grid grid-cols-2 gap-2 border-t border-book-edge pt-3">
              {prevNote ? (
                <Link
                  href={
                    isChapterUnlocked(prevNote.chapterId, effectiveStage)
                      ? `/books/notes/${prevNote.bookId}/${prevNote.chapterId}`
                      : "/upgrade"
                  }
                  className="flex min-h-11 items-center gap-1.5 rounded-xl border border-book-edge bg-white px-3 py-2 text-xs font-extrabold text-ink transition-colors hover:bg-book-paper-tint touch-manipulation"
                >
                  <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                  <span className="truncate">
                    {formatNum(prevNote.chapterNumber, useDevanagari)}.{" "}
                    {t(prevNote.title)}
                  </span>
                </Link>
              ) : (
                <div />
              )}

              {nextNote ? (
                (() => {
                  const nextUnlocked = isChapterUnlocked(
                    nextNote.chapterId,
                    effectiveStage,
                  );
                  return (
                    <Link
                      href={
                        nextUnlocked
                          ? `/books/notes/${nextNote.bookId}/${nextNote.chapterId}`
                          : "/upgrade"
                      }
                      className={cn(
                        "flex min-h-11 items-center justify-end gap-1.5 rounded-xl border px-3 py-2 text-xs font-extrabold transition-colors touch-manipulation",
                        nextUnlocked
                          ? "border-book-edge bg-white text-ink hover:bg-book-paper-tint"
                          : "border-orange-200 bg-saffron-soft text-saffron-hover hover:bg-orange-100",
                      )}
                    >
                      <span className="truncate">
                        {formatNum(nextNote.chapterNumber, useDevanagari)}.{" "}
                        {t(nextNote.title)}
                      </span>
                      {nextUnlocked ? (
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      ) : (
                        <Lock className="h-3.5 w-3.5 shrink-0" />
                      )}
                    </Link>
                  );
                })()
              ) : (
                <div />
              )}
            </div>
          </div>
        </article>
      </div>
    </AppShell>
  );
}
