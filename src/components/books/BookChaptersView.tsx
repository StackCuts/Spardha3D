"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Crown,
  FileCheck2,
  Lock,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { isChapterFree, isChapterUnlocked, isProUser } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import { SPARDHA_BOOKS, type BookId, type LevelBadge } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { type LiveChapterId, useProgress } from "@/lib/progress-store";
import { PRICING_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const MR_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function formatChapterNum(n: number, useDevanagari: boolean): string {
  const padded = String(n).padStart(2, "0");
  return useDevanagari
    ? padded.replace(/\d/g, (d) => MR_DIGITS[Number(d)] ?? d)
    : padded;
}

const LEVEL_LABELS: Record<LevelBadge, { mr: string; semi: string; en: string }> = {
  "Zero Base": { mr: "शून्य पाया", semi: "Zero Base", en: "Zero Base" },
  "Police & TCS": { mr: "पोलीस व TCS", semi: "Police & TCS", en: "Police & TCS" },
  "MPSC Combine": { mr: "MPSC गट-ब/क", semi: "MPSC Combine", en: "MPSC Combine" },
};

function toStoreChapterId(id: string): LiveChapterId {
  return (id === "coordinate-geometry" ? "coordinate" : id) as LiveChapterId;
}

export function BookChaptersView({ bookId }: { bookId: BookId }) {
  const { lang, t } = useLanguage();
  const { stage } = useDemoState();
  const { isAdmin } = useAuth();
  const { getChapterSummary } = useProgress();

  const book = SPARDHA_BOOKS.find((b) => b.id === bookId) ?? SPARDHA_BOOKS[0];
  const isAnkganit = book.id === "ankganit";
  const proActive = isProUser(stage) || isAdmin;
  const effectiveStage = proActive ? "paid_pro" : stage;
  const useDevanagariDigits = lang === "mr";

  const ankganitBook = SPARDHA_BOOKS[0];
  const buddhimattaBook = SPARDHA_BOOKS[1];

  const totalModules = book.chapters.reduce((acc, ch) => acc + ch.topicsCount, 0);
  const completedModules = book.chapters.reduce(
    (acc, ch) => acc + getChapterSummary(toStoreChapterId(ch.id)).completedCount,
    0,
  );
  const bookPercent =
    totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  const coverSrc = isAnkganit
    ? "/covers/ankganit-cover.webp"
    : "/covers/buddhimatta-cover.webp";

  return (
    <AppShell
      backHref="/home"
      title={t({
        mr: isAnkganit ? "पुस्तक १: अंकगणित" : "पुस्तक २: बुद्धिमत्ता",
        semi: isAnkganit ? "Book 1: अंकगणित" : "Book 2: बुद्धिमत्ता",
        en: isAnkganit ? "Book 1: Arithmetic" : "Book 2: Reasoning",
      })}
    >
      <div className="space-y-3.5 p-3.5 pb-8 sm:p-4">
        {/* 1-Tap Book Volume Bookmark Switcher (Zero Back-Forth Clicks) */}
        <div
          role="navigation"
          aria-label={t({
            mr: "पुस्तक निवडा",
            semi: "Switch Textbook",
            en: "Switch Textbook",
          })}
          className="grid grid-cols-2 gap-2"
        >
          <Link
            href="/books/ankganit"
            aria-current={isAnkganit ? "page" : undefined}
            className={cn(
              "flex min-h-10 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-center text-xs font-extrabold transition-colors touch-manipulation",
              isAnkganit
                ? "border-brand bg-brand text-white shadow-2xs"
                : "border-book-edge bg-book-paper text-ink hover:bg-book-paper-tint",
            )}
          >
            <span>
              {t({
                mr: `पुस्तक १: अंकगणित (${formatChapterNum(ankganitBook.chapters.length, true)})`,
                semi: `Book 1: अंकगणित (${ankganitBook.chapters.length})`,
                en: `Book 1: Arithmetic (${ankganitBook.chapters.length})`,
              })}
            </span>
          </Link>
          <Link
            href="/books/buddhimatta"
            aria-current={!isAnkganit ? "page" : undefined}
            className={cn(
              "flex min-h-10 items-center justify-center gap-1.5 rounded-xl border px-3 py-2 text-center text-xs font-extrabold transition-colors touch-manipulation",
              !isAnkganit
                ? "border-verified bg-verified text-white shadow-2xs"
                : "border-book-edge bg-book-paper text-ink hover:bg-book-paper-tint",
            )}
          >
            <span>
              {t({
                mr: `पुस्तक २: बुद्धिमत्ता (${formatChapterNum(buddhimattaBook.chapters.length, true)})`,
                semi: `Book 2: बुद्धिमत्ता (${buddhimattaBook.chapters.length})`,
                en: `Book 2: Reasoning (${buddhimattaBook.chapters.length})`,
              })}
            </span>
          </Link>
        </div>

        {/* Authentic Printed Book Sheet: Title Plate + अनुक्रमणिका (Table of Contents) */}
        <article className="book-page-sheet overflow-hidden">
          <div
            aria-hidden="true"
            className="book-spine-groove pointer-events-none absolute inset-y-0 left-0 z-20 w-3.5"
          />

          {/* Top Book Title Plate */}
          <div className="border-b border-book-edge bg-book-paper-tint/80 pl-5 pr-4 py-4">
            <div className="flex items-start gap-3.5">
              {/* Miniature Hardcover Jacket */}
              <div
                className={cn(
                  "relative aspect-[16/11] w-24 sm:w-28 shrink-0 overflow-hidden rounded-lg border border-book-edge shadow-xs",
                  isAnkganit ? "bg-[#172554]" : "bg-[#064E3B]",
                )}
              >
                <Image
                  src={coverSrc}
                  alt={t(book.title)}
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
                  {t(book.partLabel)}
                </span>
                <h1 className="text-base sm:text-lg font-extrabold leading-snug tracking-[-0.015em] text-ink">
                  {t(book.title)}
                </h1>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {t(book.description)}
                </p>
              </div>
            </div>

            {/* Book Progress + 1-Tap Formula Book Companion Bar */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-book-edge/80 pt-3">
              <div className="min-w-[150px] flex-1 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold text-ink-muted tabular-nums">
                  <span>
                    {completedModules}/{totalModules}{" "}
                    {t({
                      mr: "मॉड्यूल्स पूर्ण",
                      semi: "Modules Done",
                      en: "Modules Completed",
                    })}
                  </span>
                  <span className="font-mono text-ink">{bookPercent}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-book-edge/70">
                  <div
                    className={cn(
                      "h-full rounded-full transition-all",
                      isAnkganit ? "bg-brand-action" : "bg-verified",
                    )}
                    style={{
                      width: `${completedModules > 0 ? Math.max(8, bookPercent) : 0}%`,
                    }}
                  />
                </div>
              </div>

              <Link
                href={`/books/notes/${bookId}`}
                className={cn(
                  "inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-xl border px-3 py-1.5 text-xs font-extrabold transition-colors active:scale-[0.98] touch-manipulation",
                  isAnkganit
                    ? "border-blue-200 bg-brand-soft text-brand hover:bg-blue-100"
                    : "border-emerald-200 bg-emerald-50 text-verified hover:bg-emerald-100",
                )}
              >
                <FileCheck2 className="h-3.5 w-3.5 shrink-0" />
                <span>
                  {t({
                    mr: "संपूर्ण सूत्र पुस्तिका",
                    semi: "All Formula Sheets",
                    en: "Formula Sheets",
                  })}
                </span>
                <ArrowRight className="h-3 w-3 shrink-0" />
              </Link>
            </div>
          </div>

          {/* Printed Table of Contents Heading (अनुक्रमणिका) */}
          <div className="flex items-center justify-between border-b-2 border-double border-book-edge bg-book-paper pl-5 pr-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-ink-muted">
            <span>
              {t({
                mr: `अनुक्रमणिका — एकूण ${formatChapterNum(book.chapters.length, true)} धडे`,
                semi: `अनुक्रमणिका (Index • ${book.chapters.length} Chapters)`,
                en: `Table of Contents (${book.chapters.length} Chapters)`,
              })}
            </span>
            <span>
              {t({
                mr: "पान उघडा",
                semi: "Open Page",
                en: "Page",
              })}
            </span>
          </div>

          {/* Printed Chapter Index Rows */}
          <ol className="divide-y divide-book-edge/80 pl-5 pr-3.5 sm:pr-4">
            {book.chapters.map((ch) => {
              const storeChapterId = toStoreChapterId(ch.id);
              const sum = getChapterSummary(storeChapterId);
              const unlocked = isChapterUnlocked(ch.id, effectiveStage);
              const freeChapter = isChapterFree(ch.id);
              const targetHref = unlocked ? ch.href : "/upgrade";
              const moduleCount = ch.topicsCount;
              const isChapterDone =
                moduleCount > 0 && sum.completedCount >= moduleCount;

              return (
                <li key={ch.id} className="py-3">
                  {/* Primary 1-Tap Chapter Row Link */}
                  <Link
                    href={targetHref}
                    className="group flex items-start justify-between gap-2.5 rounded-xl py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-action touch-manipulation"
                  >
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-extrabold tabular-nums",
                          isChapterDone
                            ? "border-emerald-300 bg-emerald-50 text-verified"
                            : unlocked
                              ? isAnkganit
                                ? "border-blue-200 bg-brand-soft text-brand"
                                : "border-emerald-200 bg-emerald-50 text-verified"
                              : "border-book-edge bg-book-paper-tint text-ink-muted",
                        )}
                      >
                        {formatChapterNum(ch.number, useDevanagariDigits)}
                      </span>

                      <div className="min-w-0 flex-1">
                        <h2 className="text-sm font-extrabold leading-snug text-ink group-hover:text-brand">
                          {t(ch.title)}
                        </h2>
                        <p className="mt-0.5 line-clamp-2 text-xs leading-relaxed text-ink-muted">
                          {t(ch.subtitle)}
                        </p>
                      </div>
                    </div>

                    {/* Right Page-Open Pill (Inside Main Link — Zero Nested Interactive Elements) */}
                    {unlocked ? (
                      <span
                        className={cn(
                          "mt-0.5 inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl px-3 py-1.5 text-xs font-extrabold text-white transition-transform duration-150 group-active:scale-[0.97]",
                          isAnkganit
                            ? "bg-brand-action group-hover:bg-brand"
                            : "bg-verified group-hover:bg-[#065F46]",
                        )}
                      >
                        {t({ mr: "वाचा", semi: "Open", en: "Read" })}
                        <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                      </span>
                    ) : (
                      <span className="mt-0.5 inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl border border-orange-200 bg-saffron-soft px-2.5 py-1.5 text-[11px] font-extrabold text-saffron-hover tabular-nums">
                        <Lock className="h-3 w-3 shrink-0" />
                        {t({
                          mr: "पास",
                          semi: "Pass",
                          en: "Pass",
                        })}
                      </span>
                    )}
                  </Link>

                  {/* Sub-Row: Status Badges + Direct 1-Tap Chapter Formula Sheet Link */}
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pl-10">
                    <div className="flex flex-wrap items-center gap-1.5">
                      {unlocked && freeChapter && !proActive && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-verified">
                          <Sparkles className="h-2.5 w-2.5 shrink-0" />
                          {t({
                            mr: "मोफत धडा",
                            semi: "Free Chapter",
                            en: "Free Chapter",
                          })}
                        </span>
                      )}

                      {unlocked && (sum.completedCount > 0 || sum.visitedCount > 0) && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-blue-200 bg-brand-soft px-2 py-0.5 text-[10px] font-extrabold text-brand tabular-nums">
                          <CheckCircle2 className="h-2.5 w-2.5 shrink-0" />
                          {t({
                            mr: `${sum.completedCount}/${moduleCount} पूर्ण`,
                            semi: `${sum.completedCount}/${moduleCount} Done`,
                            en: `${sum.completedCount}/${moduleCount} Done`,
                          })}
                        </span>
                      )}

                      <span className="rounded-md border border-book-edge/80 bg-book-paper-tint px-1.5 py-0.5 text-[10px] font-bold text-ink-muted">
                        {t(LEVEL_LABELS[ch.levelTag])}
                      </span>
                    </div>

                    {unlocked && (
                      <Link
                        href={`/books/notes/${bookId}/${ch.id}`}
                        className="inline-flex min-h-8 shrink-0 items-center gap-1 rounded-lg border border-book-edge bg-book-paper-tint px-2.5 py-1 text-[11px] font-extrabold text-brand transition-colors hover:border-blue-300 hover:bg-brand-soft active:scale-[0.98] touch-manipulation"
                      >
                        <FileCheck2 className="h-3 w-3 shrink-0" />
                        <span>
                          {t({
                            mr: "१-पान सूत्रे",
                            semi: "1-Page Notes",
                            en: "Formula Sheet",
                          })}
                        </span>
                        <ArrowRight className="h-3 w-3 shrink-0" />
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </article>

        {/* Honest 1-Year Pass Footnote for Free Visitors */}
        {!proActive && (
          <div className="flex flex-col gap-2.5 rounded-2xl border border-orange-200 bg-saffron-soft/85 p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-bold leading-relaxed text-ink tabular-nums">
              {t({
                mr: `पहिला धडा कायमचा मोफत • या पुस्तकातील सर्व ${formatChapterNum(book.chapters.length, true)} धडे व २४ सूत्र पाने ₹${PRICING_CONFIG.allExamPassPrice} मध्ये अनलॉक करा.`,
                semi: `Starter chapter forever free • Unlock all ${book.chapters.length} chapters & 12 PYQ sets for ₹${PRICING_CONFIG.allExamPassPrice}.`,
                en: `Starter chapter forever free • Unlock all ${book.chapters.length} chapters & 12 PYQ papers for ₹${PRICING_CONFIG.allExamPassPrice}.`,
              })}
            </p>
            <Link
              href="/upgrade"
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-saffron-cta px-4 py-2 text-xs font-extrabold text-white transition-[background-color,transform] duration-150 hover:bg-saffron-hover active:scale-[0.97] touch-manipulation"
            >
              <Crown className="h-3.5 w-3.5 shrink-0" />
              <span>
                {t({
                  mr: "सर्व धडे अनलॉक करा",
                  semi: "Unlock All Chapters",
                  en: "Unlock All Chapters",
                })}
              </span>
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
