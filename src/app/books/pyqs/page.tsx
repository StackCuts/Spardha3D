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
import { isProUser, isPyqUnlocked } from "@/lib/access";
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
  { id: "talathi", label: { mr: "तलाठी / सरळसेवा TCS", semi: "Talathi / TCS", en: "Talathi / TCS" } },
  { id: "mpsc", label: { mr: "MPSC Combine", semi: "MPSC Combine", en: "MPSC Combine" } },
];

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

  return (
    <AppShell backHref="/books" title="असली भरती PYQs">
      <div className="space-y-4 p-4 pb-8">
        <Card className="overflow-hidden border-0 shadow-md">
          <div className="bg-gradient-to-br from-amber-600 via-orange-600 to-rose-600 p-5 text-white relative overflow-hidden">
            <div className="pointer-events-none absolute -right-6 -bottom-6 h-28 w-28 rounded-full border-[12px] border-white/10" />
            <div className="relative z-10 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                  <Sparkles className="h-3 w-3" />
                  Exam-Wise PYQ Vault
                </span>
                <span className="rounded-full bg-white text-slate-900 px-2.5 py-0.5 text-[11px] font-extrabold">
                  {liveCount} Starter Sets Live
                </span>
              </div>

              <h1 className="text-xl font-extrabold tracking-tight">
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

              <div className="pt-1 flex flex-wrap items-center gap-3 text-[11px] font-bold text-white/95">
                <span className="inline-flex items-center gap-1">
                  <Award className="h-3.5 w-3.5" />
                  {practicedIds.length}/{liveCount}{" "}
                  {t({ mr: "सेट पूर्ण", semi: "Practiced", en: "Practiced" })}
                </span>
              </div>
            </div>
          </div>
        </Card>

        {/* 3-Exam Filter Tabs */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {EXAM_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSelectedSubject(tab.id)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
                selectedSubject === tab.id
                  ? "bg-slate-900 text-white shadow-xs"
                  : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-100"
              }`}
            >
              {t(tab.label)}
            </button>
          ))}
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
                className={`overflow-hidden border shadow-xs transition ${
                  item.isLive
                    ? "border-slate-200 bg-white hover:border-orange-300"
                    : "border-dashed border-slate-300 bg-slate-50"
                }`}
              >
                <CardContent className="p-4 space-y-2.5">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-orange-100 px-2 py-0.5 text-[10px] font-extrabold uppercase text-orange-900">
                          {item.subject === "police"
                            ? "Police Bharti"
                            : item.subject === "talathi"
                              ? "Talathi / TCS"
                              : "MPSC Combine"}
                        </span>
                        <span className="text-[11px] font-bold text-slate-500">
                          {item.paperCode}
                        </span>
                      </div>
                      <h2 className="text-sm font-extrabold text-slate-900">
                        {t(item.session)}
                      </h2>
                    </div>

                    {item.isLive ? (
                      unlocked ? (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-bold text-emerald-800">
                          <CheckCircle2 className="h-3 w-3" />
                          {proActive ? "Pro Active" : "Free Demo"}
                        </span>
                      ) : (
                        <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-bold text-amber-800">
                          <Lock className="h-3 w-3" />
                          ₹{PRICING_CONFIG.allExamPassPrice} Pass
                        </span>
                      )
                    ) : (
                      <span className="shrink-0 rounded-full bg-slate-200 px-2.5 py-0.5 text-[10px] font-bold text-slate-700">
                        Upcoming
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    {t(item.highlights)}
                  </p>

                  {item.specialNote && (
                    <p className="text-[11px] font-medium text-amber-800">
                      {t(item.specialNote)}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-slate-100">
                    <div className="flex items-center gap-3 text-[11px] font-semibold text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <FileText className="h-3.5 w-3.5" />
                        {item.maxMarks} Marks
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="h-3.5 w-3.5" />
                        {item.durationMinutes} min
                      </span>
                      {practiced && (
                        <span className="text-emerald-700 font-bold">
                          ✓ Done{scoreInfo ? ` (${scoreInfo.totalScore}/${item.maxMarks})` : ""}
                        </span>
                      )}
                    </div>

                    {item.isLive && (
                      <Link
                        href={targetHref}
                        className="inline-flex items-center gap-1 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                      >
                        {unlocked ? (
                          <>
                            {t({ mr: "सोडवा", semi: "Solve Paper", en: "Solve Paper" })}
                            <ArrowRight className="h-3.5 w-3.5" />
                          </>
                        ) : (
                          <>
                            <Crown className="h-3.5 w-3.5 text-amber-300" />
                            Unlock Pass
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
