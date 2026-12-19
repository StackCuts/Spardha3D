"use client";

import React, { useState } from "react";
import { Binary, Hash } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { NumberSystem3DStageLoader } from "@/components/three/NumberSystem3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  NUMBER_SYSTEM_GAME_DECK,
  NUMBER_SYSTEM_MODULES,
} from "@/lib/chapters/number-system";
import { useLanguage } from "@/lib/i18n";

function computeUnitDigit(baseDigit: number, power: number): {
  digit: number;
  ruleNote: string;
} {
  if ([0, 1, 5, 6].includes(baseDigit)) {
    return {
      digit: baseDigit,
      ruleNote: `अंक ${baseDigit} चा कोणताही घात असला तरी एकक अंक ${baseDigit} च राहतो!`,
    };
  }
  if (baseDigit === 4 || baseDigit === 9) {
    const isEven = power % 2 === 0;
    const digit = baseDigit === 4 ? (isEven ? 6 : 4) : isEven ? 1 : 9;
    return {
      digit,
      ruleNote: `घात ${power} हा ${isEven ? "सम (Even)" : "विषम (Odd)"} असल्याने ${baseDigit}^${power} → ${digit}`,
    };
  }
  const rem = power % 4;
  const effPower = rem === 0 ? 4 : rem;
  const digit = Math.pow(baseDigit, effPower) % 10;
  return {
    digit,
    ruleNote:
      rem === 0
        ? `${power} ÷ 4 बाकी 0 ⇒ घात 4 घ्या (${baseDigit}⁴ → ${digit})`
        : `${power} ÷ 4 बाकी ${rem} ⇒ ${baseDigit}^${rem} → ${digit}`,
  };
}

function countTrailingZeros(n: number): {
  total: number;
  breakdown: string;
} {
  const parts: number[] = [];
  let div = 5;
  while (div <= n) {
    parts.push(Math.floor(n / div));
    div *= 5;
  }
  const total = parts.reduce((a, b) => a + b, 0);
  return {
    total,
    breakdown: parts.length ? parts.join(" + ") : "0",
  };
}

function NumberSystemMiniLab() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"unit" | "zeros">("unit");
  const [baseDigit, setBaseDigit] = useState(7);
  const [power, setPower] = useState(25);
  const [factN, setFactN] = useState(100);

  const unitRes = computeUnitDigit(baseDigit, power);
  const zeroRes = countTrailingZeros(factN);

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {tab === "unit" ? (
              <Binary className="h-4 w-4 text-indigo-700" />
            ) : (
              <Hash className="h-4 w-4 text-emerald-700" />
            )}
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह एकक अंक (aᵇ) व n! शेवटचे शून्य Solver",
                semi: "Interactive Unit Digit (aᵇ) & Factorial Zeros (n!) Solver",
                en: "Live Unit Digit & Factorial Trailing Zeros Calculator",
              })}
            </h2>
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("unit")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "unit"
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              एकक अंक (aᵇ)
            </button>
            <button
              type="button"
              onClick={() => setTab("zeros")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "zeros"
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              n! शून्य मोजणी
            </button>
          </div>
        </div>

        {tab === "unit" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <div className="space-y-1">
                <div className="font-bold text-slate-700">पाया एकक अंक निवडा (Base Digit):</div>
                <div className="flex flex-wrap gap-1">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => (
                    <button
                      key={d}
                      type="button"
                      onClick={() => setBaseDigit(d)}
                      className={`h-7 w-7 rounded-lg font-extrabold cursor-pointer ${
                        baseDigit === d
                          ? "bg-indigo-700 text-white"
                          : "border border-slate-200 bg-white text-slate-700"
                      }`}
                    >
                      {d}
                    </button>
                  ))}
                </div>
              </div>

              <label className="block space-y-1">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>घात (Exponent b)</span>
                  <span className="text-indigo-700 tabular-nums">{power}</span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={99}
                  value={power}
                  onChange={(e) => setPower(Number(e.target.value))}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
              </label>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between space-y-2">
              <div className="flex items-center justify-between font-bold text-slate-700">
                <span>झटपट निकाल:</span>
                <Badge variant="outline" className="text-[10px]">
                  {baseDigit}^{power}
                </Badge>
              </div>
              <div className="rounded-xl border border-indigo-200 bg-white p-3 text-center">
                <div className="text-[11px] font-bold text-indigo-700">एकक स्थानचा अंक (Unit Digit)</div>
                <div className="text-2xl font-black text-indigo-950 tabular-nums">
                  {unitRes.digit}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700">
                {unitRes.ruleNote}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <label className="block space-y-1">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>क्रमान्वित गुणाकार (n!)</span>
                  <span className="text-emerald-700 tabular-nums">{factN}!</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={250}
                  step={5}
                  value={factN}
                  onChange={(e) => setFactN(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer"
                />
              </label>
              <div className="flex flex-wrap gap-1.5">
                {[25, 50, 100, 125, 200].map((val) => (
                  <button
                    key={val}
                    type="button"
                    onClick={() => setFactN(val)}
                    className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                      factN === val
                        ? "bg-emerald-700 text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {val}!
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between space-y-2">
              <div className="rounded-xl border border-emerald-200 bg-white p-3 text-center">
                <div className="text-[11px] font-bold text-emerald-700">
                  {factN}! च्या शेवटी येणारे एकूण शून्य
                </div>
                <div className="text-2xl font-black text-emerald-950 tabular-nums">
                  {zeroRes.total} शून्य
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700 tabular-nums">
                ५ च्या घातांची बेरीज: {zeroRes.breakdown} = {zeroRes.total}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function NumberSystemLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={NUMBER_SYSTEM_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D एकक अंक चक्र (÷ 4) व मूळ–शून्य लॅब",
                  semi: "Interactive 3D Unit Digit Cyclicity & Primes/Zeros Lab",
                  en: "Interactive 3D Number System Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <NumberSystem3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <NumberSystemMiniLab />

      <ChapterGameArena deck={NUMBER_SYSTEM_GAME_DECK} />
    </div>
  );
}
