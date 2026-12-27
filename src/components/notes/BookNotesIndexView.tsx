"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Crown,
  Lock,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { isChapterUnlocked, isProUser } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import { type BookId, SPARDHA_BOOKS } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import type { ChapterNoteIndexItem } from "@/lib/notes/types";
import { PRICING_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const MR_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function formatSheetNum(n: number, useDevanagari: boolean): string {
  const padded = String(n).padStart(2, "0");
  return useDevanagari
    ? padded.replace(/\d/g, (d) => MR_DIGITS[Number(d)] ?? d)
    : padded;
}

export function BookNotesIndexView({
  bookId,
  notes,
}: {
  bookId: BookId;
  notes: ChapterNoteIndexItem[];
}) {
  const { lang, t } = useLanguage();
  const { stage } = useDemoState();
  const { isAdmin } = useAuth();
  const proActive = isAdmin || isProUser(stage);
  const effectiveStage = proActive ? "paid_pro" : stage;
  const book = SPARDHA_BOOKS.find((b) => b.id === bookId) ?? SPARDHA_BOOKS[0];
  const isAnkganit = bookId === "ankganit";
  const useDevanagariDigits = lang === "mr";

  const ankCount = SPARDHA_BOOKS[0].chapters.length;
  const budCount = SPARDHA_BOOKS[1].chapters.length;

  return (
    <AppShell
      backHref="/home"
      title={t({
        mr: "पुस्तक ४: शॉर्टकट सूत्रे",
        semi: "Book 4: Formula Book",
        en: "Book 4: Formula Book",
      })}
    >
      <div className="space-y-3.5 p-3.5 pb-8 sm:p-4">
        {/* Part I vs Part II Bookmark Tabs (Zero Extra Intermediate Chooser Screen!) */}
        <div
          role="navigation"
          aria-label={t({
            mr: "सूत्र पुस्तिका विभाग निवडा",
            semi: "Select Formula Section",
            en: "Select Formula Section",
          })}
          className="grid grid-cols-2 gap-2"
        >
          <Link
            href="/books/notes/ankganit"
            aria-current={isAnkganit ? "page" : undefined}
            className={cn(
              "flex min-h-10 items-center justify-center rounded-xl border px-3 py-2 text-center text-xs font-extrabold transition-colors touch-manipulation",
              isAnkganit
                ? "border-brand bg-brand text-white shadow-2xs"
                : "border-book-edge bg-book-paper text-ink hover:bg-book-paper-tint",
            )}
          >
            {t({
              mr: `भाग १: अंकगणित (${formatSheetNum(ankCount, true)})`,
              semi: `Part I: अंकगणित (${ankCount})`,
              en: `Part I: Arithmetic (${ankCount})`,
            })}
          </Link>
          <Link
            href="/books/notes/buddhimatta"
            aria-current={!isAnkganit ? "page" : undefined}
            className={cn(
              "flex min-h-10 items-center justify-center rounded-xl border px-3 py-2 text-center text-xs font-extrabold transition-colors touch-manipulation",
              !isAnkganit
                ? "border-verified bg-verified text-white shadow-2xs"
                : "border-book-edge bg-book-paper text-ink hover:bg-book-paper-tint",
            )}
          >
            {t({
              mr: `भाग २: बुद्धिमत्ता (${formatSheetNum(budCount, true)})`,
              semi: `Part II: बुद्धिमत्ता (${budCount})`,
              en: `Part II: Reasoning (${budCount})`,
            })}
          </Link>
        </div>

        {/* Printed Pocketbook Table of Contents Sheet */}
        <article className="book-page-sheet overflow-hidden">
          <div
            aria-hidden="true"
            className="book-spine-groove pointer-events-none absolute inset-y-0 left-0 z-20 w-3.5"
          />

          {/* Top Formula Pocketbook Header Plate */}
          <div className="border-b border-book-edge bg-book-paper-tint/80 pl-5 pr-4 py-4">
            <div className="flex items-start gap-3.5">
              <div className="relative aspect-[16/11] w-24 sm:w-28 shrink-0 overflow-hidden rounded-lg border border-book-edge bg-[#1E293B] shadow-xs">
                <Image
                  src="/covers/notes-cover.webp"
                  alt={t({
                    mr: "शॉर्टकट सूत्र पुस्तिका",
                    semi: "Shortcut Formula Pocketbook",
                    en: "Shortcut Formula Pocketbook",
                  })}
                  width={720}
                  height={495}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <span
                  className={cn(
                    "inline-block rounded-full border px-2 py-0.5 text-[10px] font-extrabold",
                    isAnkganit
                      ? "border-blue-200 bg-brand-soft text-brand"
                      : "border-emerald-200 bg-emerald-50 text-verified",
                  )}
                >
                  {t(book.partLabel)} •{" "}
                  {t({
                    mr: "१-पान सूत्र वही",
                    semi: "1-Page Formula Book",
                    en: "1-Page Formula Book",
                  })}
                </span>
                <h1 className="text-base sm:text-lg font-extrabold leading-snug tracking-[-0.015em] text-ink">
                  {t({
                    mr: isAnkganit
                      ? "अंकगणित शॉर्टकट सूत्रे व ट्रिक्स"
                      : "बुद्धिमत्ता शॉर्टकट सूत्रे व ट्रिक्स",
                    semi: isAnkganit
                      ? "Ankganit 1-Page Formula Sheets"
                      : "Buddhimatta 1-Page Trick Sheets",
                    en: isAnkganit
                      ? "Arithmetic 1-Page Formula Sheets"
                      : "Reasoning 1-Page Shortcut Sheets",
                  })}
                </h1>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {t({
                    mr: "परीक्षेपूर्वी २ मिनिटांत रिव्हिजन — महत्त्वाची सूत्रे, १५-सेकंद ट्रिक्स व सामान्य चुका.",
                    semi: "Quick 2-min revision before exam — key formulas, 15s tricks & mistake traps.",
                    en: "Fast 2-minute exam revision — core formulas, 15-sec shortcuts & common traps.",
                  })}
                </p>
              </div>
            </div>
          </div>

          {/* अनुक्रमणिका Heading */}
          <div className="flex items-center justify-between border-b-2 border-double border-book-edge bg-book-paper pl-5 pr-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-ink-muted">
            <span>
              {t({
                mr: `सूत्र अनुक्रमणिका — ${formatSheetNum(notes.length, true)} पाने`,
                semi: `सूत्र अनुक्रमणिका (${notes.length} Formula Sheets)`,
                en: `Formula Sheets Index (${notes.length} Pages)`,
              })}
            </span>
            <span>
              {t({
                mr: "गुण / पान",
                semi: "Marks / Open",
                en: "Open",
              })}
            </span>
          </div>

          {/* Numbered Formula Sheet Rows (1-Tap Whole-Row Open) */}
          <ol className="divide-y divide-book-edge/80 pl-5 pr-3.5 sm:pr-4">
            {notes.map((note) => {
              const unlocked = isChapterUnlocked(note.chapterId, effectiveStage);
              const href = unlocked
                ? `/books/notes/${bookId}/${note.chapterId}`
                : "/upgrade";

              return (
                <li key={note.chapterId}>
                  <Link
                    href={href}
                    className="group block py-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-action rounded-xl touch-manipulation"
                  >
                    <div className="flex items-start justify-between gap-2.5">
                      <div className="flex min-w-0 flex-1 items-start gap-2.5">
                        <span
                          className={cn(
                            "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-extrabold tabular-nums",
                            unlocked
                              ? isAnkganit
                                ? "border-blue-200 bg-brand-soft text-brand"
                                : "border-emerald-200 bg-emerald-50 text-verified"
                              : "border-book-edge bg-book-paper-tint text-ink-muted",
                          )}
                        >
                          {formatSheetNum(note.chapterNumber, useDevanagariDigits)}
                        </span>

                        <div className="min-w-0 flex-1">
                          <h2 className="text-sm font-extrabold leading-snug text-ink group-hover:text-brand">
                            {t(note.title)}
                          </h2>
                          <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                            {t(note.examProbabilityLabel)}
                          </p>
                        </div>
                      </div>

                      {unlocked ? (
                        <span
                          className={cn(
                            "mt-0.5 inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold text-white transition-transform duration-150 group-active:scale-[0.97]",
                            isAnkganit
                              ? "bg-brand-action group-hover:bg-brand"
                              : "bg-verified group-hover:bg-[#065F46]",
                          )}
                        >
                          {t({ mr: "सूत्रे", semi: "Open", en: "Read" })}
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                        </span>
                      ) : (
                        <span className="mt-0.5 inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl border border-orange-200 bg-saffron-soft px-2.5 py-1.5 text-[11px] font-extrabold text-saffron-hover">
                          <Lock className="h-3 w-3 shrink-0" />
                          {t({ mr: "पास", semi: "Pass", en: "Pass" })}
                        </span>
                      )}
                    </div>

                    {/* Printed Formula Count Metadata Row */}
                    <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pl-10 text-[10px] font-bold">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {unlocked && !proActive && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-extrabold text-verified">
                            <Sparkles className="h-2.5 w-2.5 shrink-0" />
                            {t({ mr: "मोफत पान", semi: "Free Sheet", en: "Free Sheet" })}
                          </span>
                        )}
                        {unlocked && proActive && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 font-extrabold text-verified">
                            <CheckCircle2 className="h-2.5 w-2.5 shrink-0" />
                            {t({ mr: "अनलॉक", semi: "Unlocked", en: "Unlocked" })}
                          </span>
                        )}
                        <span className="rounded-md border border-book-edge/80 bg-book-paper-tint px-1.5 py-0.5 text-ink tabular-nums">
                          {note.formulasCount}{" "}
                          {t({ mr: "सूत्रे", semi: "Formulas", en: "Formulas" })}
                        </span>
                        <span className="rounded-md border border-rose-200/80 bg-rose-50/70 px-1.5 py-0.5 text-rose-800 tabular-nums">
                          {note.mistakesCount}{" "}
                          {t({ mr: "सावधगिरी", semi: "Traps", en: "Traps" })}
                        </span>
                        <span className="rounded-md border border-emerald-200/80 bg-emerald-50/70 px-1.5 py-0.5 text-verified tabular-nums">
                          {note.solvedCount}{" "}
                          {t({ mr: "उदाहरणे", semi: "Solved", en: "Solved" })}
                        </span>
                      </div>

                      <span className="font-mono text-[10px] font-bold text-brand tabular-nums">
                        {note.weightageMarks}
                      </span>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ol>
        </article>

        {/* Jump to Companion 3D Textbook */}
        <Link
          href={`/books/${bookId}`}
          className="group flex items-center justify-between gap-3 rounded-2xl border border-book-edge bg-book-paper px-4 py-3 transition-colors hover:bg-book-paper-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-action touch-manipulation"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <BookOpen className="h-4 w-4 shrink-0 text-brand" />
            <span className="truncate text-xs font-extrabold text-ink">
              {t({
                mr: `${t(book.title)} — ३D धडे व सराव पुस्तक उघडा`,
                semi: `Open ${t(book.title)} 3D Textbook`,
                en: `Open ${t(book.title)} 3D Textbook`,
              })}
            </span>
          </div>
          <ArrowRight className="h-4 w-4 shrink-0 text-brand transition-transform duration-150 group-hover:translate-x-0.5" />
        </Link>

        {/* Honest Upgrade Footnote for Free Visitors */}
        {!proActive && (
          <div className="flex flex-col gap-2.5 rounded-2xl border border-orange-200 bg-saffron-soft/85 p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-bold leading-relaxed text-ink tabular-nums">
              {t({
                mr: `पहिले सूत्र पान मोफत • सर्व २४ सूत्र पाने, २४ धडे व १२ PYQ पेपर्स ₹${PRICING_CONFIG.allExamPassPrice} मध्ये अनलॉक करा.`,
                semi: `Starter sheet free • Unlock all 24 formula sheets, 24 chapters & 12 PYQs for ₹${PRICING_CONFIG.allExamPassPrice}.`,
                en: `Starter sheet free • Unlock all 24 formula sheets, 24 chapters & 12 PYQs for ₹${PRICING_CONFIG.allExamPassPrice}.`,
              })}
            </p>
            <Link
              href="/upgrade"
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-saffron-cta px-4 py-2 text-xs font-extrabold text-white transition-[background-color,transform] duration-150 hover:bg-saffron-hover active:scale-[0.97] touch-manipulation"
            >
              <Crown className="h-3.5 w-3.5 shrink-0" />
              <span>
                {t({
                  mr: "सर्व सूत्रे अनलॉक करा",
                  semi: "Unlock Formula Book",
                  en: "Unlock Formula Book",
                })}
              </span>
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
