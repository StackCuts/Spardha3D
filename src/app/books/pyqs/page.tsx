"use client";

import React, { useState } from "react";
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
import { Card, CardContent } from "@/components/ui/card";
import { isProUser, isPyqFree, isPyqUnlocked } from "@/lib/access";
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

const EXAM_TABS: { id: "all" | PyqSubject; label: { mr: string; semi: string; en: string } }[] = [
  { id: "all", label: { mr: "सर्व परीक्षा", semi: "All Exams", en: "All Exams" } },
  { id: "police", label: { mr: "पोलीस भरती", semi: "Police Bharti", en: "Police Bharti" } },
  { id: "talathi", label: { mr: "तलाठी / TCS", semi: "Talathi / TCS", en: "Talathi / TCS" } },
  { id: "mpsc", label: { mr: "MPSC Combine", semi: "MPSC Combine", en: "MPSC Combine" } },
];

const SUBJECT_BADGE_LABELS: Record<PyqSubject, { mr: string; semi: string; en: string }> = {
  police: { mr: "पोलीस भरती", semi: "Police Bharti", en: "Police Bharti" },
  talathi: { mr: "तलाठी / TCS", semi: "Talathi / TCS", en: "Talathi / TCS" },
  mpsc: { mr: "MPSC Combine", semi: "MPSC Combine", en: "MPSC Combine" },
};

export default function PyqsHubPage() {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const proActive = isProUser(stage);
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

  const getTabCount = (id: "all" | PyqSubject) =>
    id === "all"
      ? SPARDHA_PYQ_VAULT.length
      : SPARDHA_PYQ_VAULT.filter((item) => item.subject === id).length;

  return (
    <AppShell
      backHref="/books"
      title={t({
        mr: "असली भरती PYQs",
        semi: "PYQ Vault",
        en: "PYQ Vault",
      })}
    >
      <div className="space-y-4 p-4 pb-8">
        <Card className="overflow-hidden rounded-2xl border-0 shadow-sm">
          <div className="relative overflow-hidden bg-gradient-to-br from-[#9A3412] via-[#C2410C] to-[#EA580C] p-5 text-white">
            <div className="pointer-events-none absolute -bottom-6 -right-6 h-28 w-28 rounded-full border-[12px] border-white/10" />
            <div className="relative z-10 space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                  <Sparkles className="h-3 w-3" />
                  {t({
                    mr: "परीक्षानिहाय PYQ संच",
                    semi: "Exam-Wise PYQ Vault",
                    en: "Exam-Wise PYQ Vault",
                  })}
                </span>
                <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-extrabold tabular-nums text-ink">
                  {proActive
                    ? t({
                        mr: `${liveCount} पेपर्स • सर्व अनलॉक`,
                        semi: `${liveCount} Live Papers • All Unlocked`,
                        en: `${liveCount} Live Papers • All Unlocked`,
                      })
                    : t({
                        mr: `${liveCount} पेपर्स • ${freeCount} मोफत`,
                        semi: `${liveCount} Live Papers • ${freeCount} Free`,
                        en: `${liveCount} Live Papers • ${freeCount} Free`,
                      })}
                </span>
              </div>

              <h1 className="text-xl font-extrabold leading-tight tracking-tight">
                {t({
                  mr: "असली भरती व MPSC प्रश्नपत्रिका (PYQs)",
                  semi: "Official Bharti & MPSC PYQ Vault",
                  en: "Police Bharti, Talathi TCS & MPSC Combine PYQs",
                })}
              </h1>
              <p className="text-xs leading-relaxed text-white/95">
                {t({
                  mr: "प्रत्येक प्रश्नाखाली पद्धत १ (शून्य पाया बेसिक) + पद्धत २ (१५-सेकंद शॉर्टकट ट्रिक) आणि टायमर मोड.",
                  semi: "Every PYQ includes Method 1 (Zero Base) + Method 2 (15s Shortcut) & Timer.",
                  en: "Every question includes Basic Step-by-Step + 15-sec Exam Shortcut & Timer.",
                })}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1 text-[11px] font-bold tabular-nums text-white/95">
                <span className="inline-flex items-center gap-1">
                  <Award className="h-3.5 w-3.5" />
                  {practicedCount}/{liveCount}{" "}
                  {t({ mr: "सेट पूर्ण", semi: "Practiced", en: "Practiced" })}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* Exam Filter Tabs */}
        <div
          role="group"
          aria-label={t({
            mr: "परीक्षा फिल्टर",
            semi: "Filter by exam",
            en: "Filter by exam",
          })}
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-1"
        >
          {EXAM_TABS.map((tab) => {
            const active = selectedSubject === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSelectedSubject(tab.id)}
                className={`inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-full px-3 text-xs font-bold transition-[background-color,color,border-color,transform] duration-150 ease-out active:scale-[0.97] touch-manipulation ${
                  active
                    ? "bg-ink text-white"
                    : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span>{t(tab.label)}</span>
                <span
                  className={`tabular-nums text-[11px] ${
                    active ? "text-white/80" : "text-slate-500"
                  }`}
                >
                  ({getTabCount(tab.id)})
                </span>
              </button>
            );
          })}
        </div>

        <div className="space-y-3">
          {filtered.map((item) => {
            const unlocked = isPyqUnlocked(item.id, stage);
            const practiced = isPracticed(item.id);
            const meta = PYQ_SCORE_META[item.id];
            const scoreInfo =
              meta && allMarks[item.id]
                ? computePaperScore(meta, allMarks[item.id])
                : null;
            const targetHref = item.isLive
              ? unlocked
                ? `/books/pyqs/${item.id}`
                : "/upgrade"
              : "#";

            return (
              <Card
                key={item.id}
                className={`overflow-hidden rounded-2xl border transition-colors ${
                  item.isLive
                    ? "border-slate-200 bg-white hover:border-orange-300"
                    : "border-dashed border-slate-300 bg-slate-50"
                }`}
              >
                <CardContent className="space-y-2.5 p-4">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0 space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-orange-100 px-2 py-0.5 text-[10px] font-extrabold uppercase text-orange-900">
                          {t(SUBJECT_BADGE_LABELS[item.subject])}
                        </span>
                        <span className="text-[11px] font-semibold leading-snug text-slate-600">
                          {item.paperCode}
                        </span>
                      </div>
                      <h2 className="text-sm font-extrabold leading-snug text-ink">
                        {t(item.session)}
                      </h2>
                    </div>

                    {item.isLive ? (
                      unlocked ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold text-emerald-700 border border-emerald-200">
                          <CheckCircle2 className="h-3 w-3" />
                          {proActive
                            ? t({ mr: "PRO सक्रिय", semi: "PRO Active", en: "PRO Active" })
                            : t({ mr: "मोफत डेमो", semi: "Free Demo", en: "Free Demo" })}
                        </span>
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 text-[10px] font-bold tabular-nums text-amber-800">
                          <Lock className="h-3 w-3" />
                          {t({
                            mr: `₹${PRICING_CONFIG.allExamPassPrice} पास`,
                            semi: `₹${PRICING_CONFIG.allExamPassPrice} Pass`,
                            en: `₹${PRICING_CONFIG.allExamPassPrice} Pass`,
                          })}
                        </span>
                      )
                    ) : (
                      <span className="shrink-0 rounded-full bg-slate-200 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">
                        {t({ mr: "लवकरच", semi: "Upcoming", en: "Upcoming" })}
                      </span>
                    )}
                  </div>

                  <p className="text-xs leading-relaxed text-slate-600">
                    {t(item.highlights)}
                  </p>

                  {item.specialNote && (
                    <p className="text-[11px] font-medium text-amber-800">
                      {t(item.specialNote)}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5">
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold tabular-nums text-slate-600">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="h-3.5 w-3.5 text-slate-400" />
                        {item.maxMarks}{" "}
                        {t({ mr: "गुण", semi: "Marks", en: "Marks" })}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5 text-slate-400" />
                        {item.durationMinutes}{" "}
                        {t({ mr: "मिनि.", semi: "min", en: "min" })}
                      </span>
                      {practiced && (
                        <span className="font-bold text-emerald-700">
                          ✓ {t({ mr: "पूर्ण", semi: "Done", en: "Done" })}
                          {scoreInfo ? ` (${scoreInfo.totalScore}/${item.maxMarks})` : ""}
                        </span>
                      )}
                    </div>

                    {item.isLive && (
                      <Link
                        href={targetHref}
                        className={`inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl px-3.5 text-xs font-bold text-white transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] touch-manipulation ${
                          unlocked
                            ? "bg-brand-action hover:bg-brand"
                            : "bg-saffron-cta hover:bg-saffron-hover"
                        }`}
                      >
                        {unlocked ? (
                          <>
                            {t({ mr: "सोडवा", semi: "Solve Paper", en: "Solve Paper" })}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            <Crown className="h-3.5 w-3.5" />
                            {t({ mr: "पास घ्या", semi: "Unlock Pass", en: "Unlock Pass" })}
                          </>
                        )}
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
