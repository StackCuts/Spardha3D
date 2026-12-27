"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Crown,
  FileText,
  Lock,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { isProUser, isPyqFree, isPyqUnlocked } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import {
  LIVE_PYQ_PAPER_IDS,
  PYQ_SCORE_META,
  SPARDHA_PYQ_VAULT,
} from "@/lib/pyqs/vault";
import {
  computePaperScore,
  usePyqPaperMarks,
  usePyqProgress,
} from "@/lib/pyqs/progress";
import type { PyqSubject } from "@/lib/pyqs/types";
import { PRICING_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const MR_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function formatPaperNum(n: number, useDevanagari: boolean): string {
  const padded = String(n).padStart(2, "0");
  return useDevanagari
    ? padded.replace(/\d/g, (d) => MR_DIGITS[Number(d)] ?? d)
    : padded;
}

const EXAM_TABS: {
  id: "all" | PyqSubject;
  label: { mr: string; semi: string; en: string };
}[] = [
  { id: "all", label: { mr: "सर्व", semi: "All", en: "All" } },
  { id: "police", label: { mr: "पोलीस भरती", semi: "Police Bharti", en: "Police Bharti" } },
  { id: "talathi", label: { mr: "तलाठी / TCS", semi: "Talathi / TCS", en: "Talathi / TCS" } },
  { id: "mpsc", label: { mr: "MPSC Combine", semi: "MPSC Combine", en: "MPSC Combine" } },
];

const SUBJECT_BADGE_LABELS: Record<
  PyqSubject,
  { mr: string; semi: string; en: string }
> = {
  police: { mr: "पोलीस भरती", semi: "Police Bharti", en: "Police Bharti" },
  talathi: { mr: "तलाठी / TCS", semi: "Talathi / TCS", en: "Talathi / TCS" },
  mpsc: { mr: "MPSC Combine", semi: "MPSC Combine", en: "MPSC Combine" },
};

export default function PyqsHubPage() {
  const { lang, t } = useLanguage();
  const { stage } = useDemoState();
  const { isAdmin } = useAuth();
  const proActive = isProUser(stage) || isAdmin;
  const effectiveStage = proActive ? "paid_pro" : stage;
  const useDevanagariDigits = lang === "mr";

  const { practicedIds, isPracticed } = usePyqProgress();
  const { allMarks } = usePyqPaperMarks();

  const [selectedSubject, setSelectedSubject] = useState<"all" | PyqSubject>("all");

  const filtered = SPARDHA_PYQ_VAULT.filter((item) => {
    if (selectedSubject !== "all" && item.subject !== selectedSubject) return false;
    return true;
  });

  const liveCount = LIVE_PYQ_PAPER_IDS.length;
  const freeCount = LIVE_PYQ_PAPER_IDS.filter((id) => isPyqFree(id)).length;
  const practicedCount = practicedIds.filter((id) =>
    LIVE_PYQ_PAPER_IDS.includes(id),
  ).length;
  const pyqPercent =
    liveCount > 0 ? Math.round((practicedCount / liveCount) * 100) : 0;

  const getTabCount = (id: "all" | PyqSubject) =>
    id === "all"
      ? SPARDHA_PYQ_VAULT.length
      : SPARDHA_PYQ_VAULT.filter((item) => item.subject === id).length;

  return (
    <AppShell
      backHref="/home"
      title={t({
        mr: "पुस्तक ३: PYQ प्रश्नपत्रिका",
        semi: "Book 3: PYQ Papers",
        en: "Book 3: PYQ Papers",
      })}
    >
      <div className="space-y-3.5 p-3.5 pb-8 sm:p-4">
        {/* Exam Category Filter Bookmark Tabs */}
        <div
          role="group"
          aria-label={t({
            mr: "परीक्षा फिल्टर",
            semi: "Filter by exam",
            en: "Filter by exam",
          })}
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {EXAM_TABS.map((tab) => {
            const active = selectedSubject === tab.id;
            const count = getTabCount(tab.id);
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSubject(tab.id)}
                className={cn(
                  "inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-xl border px-3 text-xs font-extrabold transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.97] touch-manipulation",
                  active
                    ? "border-saffron-cta bg-saffron-cta text-white shadow-2xs"
                    : "border-book-edge bg-book-paper text-ink hover:bg-book-paper-tint",
                )}
              >
                <span>{t(tab.label)}</span>
                <span
                  className={cn(
                    "tabular-nums text-[11px]",
                    active ? "text-white/85" : "text-ink-muted",
                  )}
                >
                  ({useDevanagariDigits ? formatPaperNum(count, true) : count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Authentic Printed Exam Paper Booklet Index Sheet */}
        <article className="book-page-sheet overflow-hidden">
          <div
            aria-hidden="true"
            className="book-spine-groove pointer-events-none absolute inset-y-0 left-0 z-20 w-3.5"
          />

          {/* Top Exam Booklet Title Plate */}
          <div className="border-b border-book-edge bg-book-paper-tint/80 pl-5 pr-4 py-4">
            <div className="flex items-start gap-3.5">
              <div className="relative aspect-[16/11] w-24 sm:w-28 shrink-0 overflow-hidden rounded-lg border border-book-edge bg-[#9A3412] shadow-xs">
                <Image
                  src="/covers/pyqs-cover.webp"
                  alt={t({
                    mr: "असली प्रश्नपत्रिका संच कव्हर",
                    semi: "Official PYQ Question Booklet Cover",
                    en: "Official PYQ Question Booklet Cover",
                  })}
                  width={720}
                  height={495}
                  priority
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <span className="inline-block rounded-full border border-orange-200 bg-saffron-soft px-2 py-0.5 text-[10px] font-extrabold text-saffron-hover">
                  {t({
                    mr: "पुस्तक ३ • शासकीय प्रश्नपत्रिका संच",
                    semi: "Book 3 • Official Exam Paper Set",
                    en: "Book 3 • Official Exam Paper Set",
                  })}
                </span>
                <h1 className="text-base sm:text-lg font-extrabold leading-snug tracking-[-0.015em] text-ink">
                  {t({
                    mr: "असली भरती व MPSC प्रश्नपत्रिका (PYQs)",
                    semi: "Official Bharti & MPSC PYQ Booklet",
                    en: "Police, Talathi TCS & MPSC PYQ Booklet",
                  })}
                </h1>
                <p className="text-xs leading-relaxed text-ink-muted">
                  {t({
                    mr: "लाईव्ह परीक्षा टायमर + प्रत्येक प्रश्नाखाली पद्धत १ (शून्य पाया) व पद्धत २ (१५s ट्रिक).",
                    semi: "Live Exam Timer + Method 1 (Zero Base) & Method 2 (15s Trick) on every question.",
                    en: "Live Exam Timer + Basic Step-by-Step & 15-sec Exam Shortcut on every sum.",
                  })}
                </p>
              </div>
            </div>

            {/* Booklet Solved Progress Bar */}
            <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2.5 border-t border-book-edge/80 pt-3">
              <div className="min-w-[160px] flex-1 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold text-ink-muted tabular-nums">
                  <span className="inline-flex items-center gap-1">
                    <Award className="h-3.5 w-3.5 text-saffron-cta" />
                    {practicedCount}/{liveCount}{" "}
                    {t({
                      mr: "प्रश्नपत्रिका सोडवल्या",
                      semi: "Papers Solved",
                      en: "Papers Solved",
                    })}
                  </span>
                  <span className="font-mono text-ink">{pyqPercent}%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-book-edge/70">
                  <div
                    className="h-full rounded-full bg-saffron transition-all"
                    style={{
                      width: `${practicedCount > 0 ? Math.max(8, pyqPercent) : 0}%`,
                    }}
                  />
                </div>
              </div>

              <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold text-verified tabular-nums">
                <Sparkles className="h-3 w-3 shrink-0" />
                {proActive
                  ? t({
                      mr: `सर्व ${liveCount} अनलॉक`,
                      semi: `All ${liveCount} Unlocked`,
                      en: `All ${liveCount} Unlocked`,
                    })
                  : t({
                      mr: `${freeCount} पेपर्स मोफत`,
                      semi: `${freeCount} Free Papers`,
                      en: `${freeCount} Free Papers`,
                    })}
              </span>
            </div>
          </div>

          {/* Printed Booklet Index Heading */}
          <div className="flex items-center justify-between border-b-2 border-double border-book-edge bg-book-paper pl-5 pr-4 py-2.5 text-[11px] font-extrabold uppercase tracking-wider text-ink-muted">
            <span>
              {t({
                mr: `प्रश्नपत्रिका अनुक्रमणिका (${formatPaperNum(filtered.length, true)})`,
                semi: `प्रश्नपत्रिका यादी (${filtered.length} Papers)`,
                en: `Question Paper Index (${filtered.length})`,
              })}
            </span>
            <span>
              {t({
                mr: "पेपर उघडा",
                semi: "Solve",
                en: "Open",
              })}
            </span>
          </div>

          {/* Numbered Exam Paper Rows (1-Tap Whole-Row Clickable!) */}
          <ol className="divide-y divide-book-edge/80 pl-5 pr-3.5 sm:pr-4">
            {filtered.map((item, idx) => {
              const unlocked = isPyqUnlocked(item.id, effectiveStage);
              const freePaper = isPyqFree(item.id);
              const practiced = isPracticed(item.id);
              const meta = PYQ_SCORE_META[item.id];
              const scoreInfo =
                meta && allMarks[item.id]
                  ? computePaperScore(meta, allMarks[item.id])
                  : null;
              const targetHref = unlocked ? `/books/pyqs/${item.id}` : "/upgrade";
              const paperNumber = idx + 1;

              const rowBody = (
                <>
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex min-w-0 flex-1 items-start gap-2.5">
                      <span
                        className={cn(
                          "mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border text-xs font-extrabold tabular-nums",
                          practiced
                            ? "border-emerald-300 bg-emerald-50 text-verified"
                            : unlocked
                              ? "border-orange-200 bg-saffron-soft text-saffron-hover"
                              : "border-book-edge bg-book-paper-tint text-ink-muted",
                        )}
                      >
                        {formatPaperNum(paperNumber, useDevanagariDigits)}
                      </span>

                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span className="rounded-md border border-orange-200/80 bg-saffron-soft px-1.5 py-0.5 text-[10px] font-extrabold uppercase text-saffron-hover">
                            {t(SUBJECT_BADGE_LABELS[item.subject])}
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-ink-muted">
                            {item.paperCode}
                          </span>
                        </div>

                        <h2 className="text-sm font-extrabold leading-snug text-ink group-hover:text-brand">
                          {t(item.session)}
                        </h2>
                        <p className="line-clamp-2 text-xs leading-relaxed text-ink-muted">
                          {t(item.highlights)}
                        </p>
                      </div>
                    </div>

                    {item.isLive ? (
                      unlocked ? (
                        <span className="mt-0.5 inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl bg-brand-action px-3 py-1.5 text-xs font-extrabold text-white transition-transform duration-150 group-hover:bg-brand group-active:scale-[0.97]">
                          {t({ mr: "सोडवा", semi: "Solve", en: "Solve" })}
                          <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                        </span>
                      ) : (
                        <span className="mt-0.5 inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl border border-orange-200 bg-saffron-soft px-2.5 py-1.5 text-[11px] font-extrabold text-saffron-hover">
                          <Lock className="h-3 w-3 shrink-0" />
                          {t({ mr: "पास", semi: "Pass", en: "Pass" })}
                        </span>
                      )
                    ) : (
                      <span className="mt-0.5 shrink-0 rounded-full bg-book-paper-tint px-2.5 py-1 text-[10px] font-bold text-ink-muted">
                        {t({ mr: "लवकरच", semi: "Soon", en: "Soon" })}
                      </span>
                    )}
                  </div>

                  {item.specialNote && (
                    <p className="mt-1.5 pl-10 text-[11px] font-semibold text-amber-900">
                      {t(item.specialNote)}
                    </p>
                  )}

                  {/* Bottom Exam Metadata Strip */}
                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pl-10 text-[11px] font-semibold tabular-nums text-ink-muted">
                    <div className="flex flex-wrap items-center gap-2.5">
                      {unlocked && freePaper && !proActive && (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[10px] font-extrabold text-verified">
                          <Sparkles className="h-2.5 w-2.5 shrink-0" />
                          {t({ mr: "मोफत पेपर", semi: "Free Paper", en: "Free Paper" })}
                        </span>
                      )}

                      <span className="inline-flex items-center gap-1">
                        <FileText className="h-3.5 w-3.5 text-ink-muted/80" />
                        {item.maxMarks}{" "}
                        {t({ mr: "गुण", semi: "Marks", en: "Marks" })}
                      </span>

                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-ink-muted/80" />
                        {item.durationMinutes}{" "}
                        {t({ mr: "मिनि.", semi: "min", en: "min" })}
                      </span>
                    </div>

                    {practiced && (
                      <span className="inline-flex items-center gap-1 font-extrabold text-verified">
                        <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                        {t({ mr: "सोडवला", semi: "Solved", en: "Solved" })}
                        {scoreInfo ? ` (${scoreInfo.totalScore}/${item.maxMarks})` : ""}
                      </span>
                    )}
                  </div>
                </>
              );

              return (
                <li key={item.id}>
                  {item.isLive ? (
                    <Link
                      href={targetHref}
                      className="group block py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-action rounded-xl touch-manipulation"
                    >
                      {rowBody}
                    </Link>
                  ) : (
                    <div className="py-3.5 opacity-75">{rowBody}</div>
                  )}
                </li>
              );
            })}
          </ol>
        </article>

        {/* Honest Pass Upgrade Footnote for Free Visitors */}
        {!proActive && (
          <div className="flex flex-col gap-2.5 rounded-2xl border border-orange-200 bg-saffron-soft/85 p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs font-bold leading-relaxed text-ink tabular-nums">
              {t({
                mr: `${freeCount} पेपर्स कायमचे मोफत • सर्व ${liveCount} असली सरकारी व सराव PYQ पेपर्स ₹${PRICING_CONFIG.allExamPassPrice} मध्ये अनलॉक करा.`,
                semi: `${freeCount} papers forever free • Unlock all ${liveCount} official & sample PYQ papers for ₹${PRICING_CONFIG.allExamPassPrice}.`,
                en: `${freeCount} papers forever free • Unlock all ${liveCount} official & sample PYQ papers for ₹${PRICING_CONFIG.allExamPassPrice}.`,
              })}
            </p>
            <Link
              href="/upgrade"
              className="inline-flex min-h-10 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-saffron-cta px-4 py-2 text-xs font-extrabold text-white transition-[background-color,transform] duration-150 hover:bg-saffron-hover active:scale-[0.97] touch-manipulation"
            >
              <Crown className="h-3.5 w-3.5 shrink-0" />
              <span>
                {t({
                  mr: "सर्व पेपर्स अनलॉक करा",
                  semi: "Unlock All Papers",
                  en: "Unlock All Papers",
                })}
              </span>
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
