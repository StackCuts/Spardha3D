"use client";

import React, { useState } from "react";
import { CheckCircle2, CircleDot } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { VennSyllogism3DStageLoader } from "@/components/three/VennSyllogism3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  VENN_SYLLOGISM_GAME_DECK,
  VENN_SYLLOGISM_MODULES,
} from "@/lib/chapters/venn-syllogism";
import { useLanguage } from "@/lib/i18n";

const RULE_CHECKER = [
  {
    id: "all",
    title: "सर्व A हे B आहेत",
    definiteTrue: "काही A हे B √ | काही B हे A √",
    definiteFalse: "कोणताही A हा B नाही ×",
    possibility: "सर्व B हे A होणे शक्य ?",
  },
  {
    id: "some",
    title: "काही A हे B आहेत",
    definiteTrue: "काही B हे A √",
    definiteFalse: "कोणताही A हा B नाही ×",
    possibility: "सर्व A हे B (किंवा काही A नाही B) शक्य ?",
  },
  {
    id: "no",
    title: "कोणताही A हा B नाही",
    definiteTrue: "कोणताही B हा A नाही √ | काही A हे B नाहीत √",
    definiteFalse: "काही A हे B आहेत × | सर्व A हे B आहेत ×",
    possibility: "कोणतीही होकारार्थी शक्यता × (अशक्य)",
  },
  {
    id: "onlyfew",
    title: "फक्त काही A हे B आहेत",
    definiteTrue: "काही A हे B √ | काही A हे B नाहीत √",
    definiteFalse: "सर्व A हे B असण्याची शक्यता × (अशक्य!)",
    possibility: "सर्व B हे A होणे शक्य √",
  },
] as const;

function SyllogismDecisionAndVennSolverMiniLab() {
  const { t } = useLanguage();
  const [selectedRule, setSelectedRule] = useState<(typeof RULE_CHECKER)[number]["id"]>("onlyfew");

  const [total, setTotal] = useState(100);
  const [setA, setSetA] = useState(65);
  const [setB, setSetB] = useState(55);
  const [neither, setNeither] = useState(15);

  const union = Math.max(0, total - neither);
  const both = setA + setB - union;
  const onlyA = setA - both;
  const onlyB = setB - both;

  const activeRule = RULE_CHECKER.find((r) => r.id === selectedRule) ?? RULE_CHECKER[0];

  return (
    <Card className="border-emerald-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CircleDot className="h-4 w-4 text-emerald-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "निष्कर्ष चाचणी बोर्ड व पास-नापास / संच वेन सॉल्व्हर",
                semi: "Interactive Conclusion Verifier & Pass-Fail / Union Solver",
                en: "Syllogism Verdict Tester & Venn Set Solver",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            Exam Logic
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {/* Syllogism conclusion tester */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <p className="font-bold text-slate-700">विधान निवडा (तात्काळ निष्कर्ष नियम पहा):</p>
            <div className="flex flex-wrap gap-1">
              {RULE_CHECKER.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedRule(item.id)}
                  className={`rounded-lg px-2 py-1 font-bold cursor-pointer ${
                    selectedRule === item.id
                      ? "bg-emerald-700 text-white"
                      : "border border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  {item.title}
                </button>
              ))}
            </div>
            <div className="space-y-1.5 rounded-lg border border-slate-200 bg-white p-2.5">
              <p className="font-bold text-emerald-800 inline-flex items-start gap-1">
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 mt-0.5" />
                निश्चित सत्य: {activeRule.definiteTrue}
              </p>
              <p className="font-semibold text-rose-700">चूक / अशक्य: {activeRule.definiteFalse}</p>
              <p className="font-semibold text-amber-800">शक्यता (Possibility): {activeRule.possibility}</p>
            </div>
          </div>

          {/* Quantitative Pass-Fail / Venn Union calculator */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <p className="font-bold text-slate-700">
              पास-नापास / संच सूत्र: Both = A + B − (Total − Neither)
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
              <label className="space-y-0.5">
                <span className="text-[10px] font-semibold text-slate-500">Total</span>
                <input
                  type="number"
                  value={total}
                  onChange={(e) => setTotal(Math.max(10, Number(e.target.value) || 100))}
                  className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] font-semibold text-slate-500">A पास</span>
                <input
                  type="number"
                  value={setA}
                  onChange={(e) => setSetA(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] font-semibold text-slate-500">B पास</span>
                <input
                  type="number"
                  value={setB}
                  onChange={(e) => setSetB(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] font-semibold text-slate-500">दोन्ही नाही</span>
                <input
                  type="number"
                  value={neither}
                  onChange={(e) => setNeither(Math.max(0, Number(e.target.value) || 0))}
                  className="w-full rounded border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center font-extrabold tabular-nums">
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-1.5 text-amber-950">
                दोन्ही (A∩B): {both}
              </div>
              <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-1.5 text-indigo-950">
                फक्त A: {onlyA}
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-950">
                फक्त B: {onlyB}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function VennSyllogismLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={VENN_SYLLOGISM_MODULES}
        accentColor="emerald"
      >
        <Card className="border-emerald-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D वेन आकृती व संच छेदन लॅब",
                  semi: "Interactive 3D Venn Rings & Set Union Lab",
                  en: "Interactive 3D Venn Diagrams & Syllogism Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <VennSyllogism3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <SyllogismDecisionAndVennSolverMiniLab />

      <ChapterGameArena deck={VENN_SYLLOGISM_GAME_DECK} />
    </div>
  );
}
