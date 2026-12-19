"use client";

import React, { useState } from "react";
import { Layers, Sparkles } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { IndicesSurds3DStageLoader } from "@/components/three/IndicesSurds3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  INDICES_SURDS_GAME_DECK,
  INDICES_SURDS_MODULES,
} from "@/lib/chapters/indices-surds";
import { useLanguage } from "@/lib/i18n";

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a: number, b: number): number {
  return (a * b) / gcd(a, b);
}

function IndicesSurdsMiniLab() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"nested" | "compare">("nested");

  // Tab 1: Infinite (+ / - / *) & Finite Surd Explorer for k = n(n+1)
  const [nVal, setNVal] = useState(3); // 1..9 -> k = 2, 6, 12, 20, 30, 42, 56, 72, 90
  const [mode, setMode] = useState<"plus" | "minus" | "infMul" | "finiteMul">("plus");
  const [finiteCount, setFiniteCount] = useState(3); // 2..5

  const kVal = nVal * (nVal + 1);
  const twoPowN = Math.pow(2, finiteCount);
  const nestedAnswer =
    mode === "plus"
      ? `${nVal + 1}`
      : mode === "minus"
        ? `${nVal}`
        : mode === "infMul"
          ? `${kVal}`
          : `${kVal}^(${twoPowN - 1}/${twoPowN})`;

  // Tab 2: Power-LCM Surd Comparator (n√a vs m√b)
  const [rootA, setRootA] = useState(3);
  const [baseA, setBaseA] = useState(3);
  const [rootB, setRootB] = useState(4);
  const [baseB, setBaseB] = useState(5);

  const rootLcm = lcm(rootA, rootB);
  const powA = rootLcm / rootA;
  const powB = rootLcm / rootB;
  const scaledA = Math.pow(baseA, powA);
  const scaledB = Math.pow(baseB, powB);
  const cmp = scaledA > scaledB ? ">" : scaledA < scaledB ? "<" : "=";

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {tab === "nested" ? (
              <Sparkles className="h-4 w-4 text-indigo-700" />
            ) : (
              <Layers className="h-4 w-4 text-emerald-700" />
            )}
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह अनंत/मर्यादित करणी व करणी-तुलना (LCM) Solver",
                semi: "Interactive Infinite/Finite Surd & Root-LCM Comparator",
                en: "Live Nested Surd & Power-LCM Comparator",
              })}
            </h2>
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("nested")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "nested"
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              अनंत / मर्यादित करणी
            </button>
            <button
              type="button"
              onClick={() => setTab("compare")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "compare"
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              करणी तुलना (LCM)
            </button>
          </div>
        </div>

        {tab === "nested" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <label className="block space-y-1">
                <span className="font-bold text-slate-700">
                  संख्या k = {nVal} × {nVal + 1} = {kVal}
                </span>
                <input
                  type="range"
                  min={1}
                  max={9}
                  value={nVal}
                  onChange={(e) => setNVal(Number(e.target.value))}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
              </label>

              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "plus", label: "अनंत (+)" },
                    { id: "minus", label: "अनंत (−)" },
                    { id: "infMul", label: "अनंत (× ∞)" },
                    { id: "finiteMul", label: "मर्यादित (n वेळा)" },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setMode(item.id)}
                    className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                      mode === item.id
                        ? "bg-indigo-700 text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>

              {mode === "finiteMul" && (
                <label className="block space-y-1">
                  <span className="font-bold text-slate-700">
                    वर्गमूळ संख्या n ({finiteCount} वेळा)
                  </span>
                  <input
                    type="range"
                    min={2}
                    max={5}
                    value={finiteCount}
                    onChange={(e) => setFiniteCount(Number(e.target.value))}
                    className="w-full accent-violet-700 cursor-pointer"
                  />
                </label>
              )}
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between space-y-2 tabular-nums">
              <div className="rounded-xl border border-indigo-200 bg-white p-2.5 text-center">
                <div className="text-[11px] font-bold text-indigo-700">
                  {mode === "plus"
                    ? `√(${kVal} + √(${kVal} + ... ∞))`
                    : mode === "minus"
                      ? `√(${kVal} − √(${kVal} − ... ∞))`
                      : mode === "infMul"
                        ? `√(${kVal}√(${kVal}√(${kVal}... ∞)))`
                        : `${finiteCount} वेळा मर्यादित √(${kVal}√...)`}{" "}
                  चे थेट उत्तर:
                </div>
                <div className="text-xl font-black text-indigo-950">{nestedAnswer}</div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700">
                {mode === "plus"
                  ? `ट्रिक: ${kVal} = ${nVal} × ${nVal + 1} ⇒ '+' चिन्हामुळे मोठा अवयव ${nVal + 1}!`
                  : mode === "minus"
                    ? `ट्रिक: ${kVal} = ${nVal} × ${nVal + 1} ⇒ '−' चिन्हामुळे लहान अवयव ${nVal}!`
                    : mode === "infMul"
                      ? `ट्रिक: अनंत गुणाकारात उत्तर नेहमी आतली संख्या ${kVal} च असते!`
                      : `ट्रिक: (2^${finiteCount} − 1)/2^${finiteCount} = ${twoPowN - 1}/${twoPowN} ⇒ ${kVal}^(${twoPowN - 1}/${twoPowN})`}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">करणी १: {rootA}√{baseA}</span>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min={2}
                      max={6}
                      value={rootA}
                      onChange={(e) => setRootA(Math.min(6, Math.max(2, Number(e.target.value) || 2)))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                    />
                    <input
                      type="number"
                      min={2}
                      max={15}
                      value={baseA}
                      onChange={(e) => setBaseA(Math.min(15, Math.max(2, Number(e.target.value) || 2)))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                    />
                  </div>
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">करणी २: {rootB}√{baseB}</span>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min={2}
                      max={6}
                      value={rootB}
                      onChange={(e) => setRootB(Math.min(6, Math.max(2, Number(e.target.value) || 2)))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                    />
                    <input
                      type="number"
                      min={2}
                      max={15}
                      value={baseB}
                      onChange={(e) => setBaseB(Math.min(15, Math.max(2, Number(e.target.value) || 2)))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                    />
                  </div>
                </label>
              </div>
              <p className="font-semibold text-slate-600 tabular-nums">
                LCM({rootA}, {rootB}) = {rootLcm} ⇒ घात {powA} आणि {powB}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 tabular-nums">
              <div className="rounded-xl border border-emerald-200 bg-white p-2.5 text-center">
                <div className="text-[11px] font-bold text-emerald-700">
                  {baseA}^{powA} ({scaledA}) बनाम {baseB}^{powB} ({scaledB})
                </div>
                <div className="text-xl font-black text-emerald-950">
                  {rootA}√{baseA} {cmp} {rootB}√{baseB}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700">
                निष्कर्ष: {scaledA > scaledB ? `${rootA}√${baseA} मोठी!` : scaledA < scaledB ? `${rootB}√${baseB} मोठी!` : "दोन्ही करणी समान आहेत!"}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function IndicesSurdsLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={INDICES_SURDS_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D घातांक नियम, अनंत करणी व तुलना लॅब",
                  semi: "Interactive 3D Exponent Laws & Surd Ranking Lab",
                  en: "Interactive 3D Indices & Surds Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <IndicesSurds3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <IndicesSurdsMiniLab />

      <ChapterGameArena deck={INDICES_SURDS_GAME_DECK} />
    </div>
  );
}
