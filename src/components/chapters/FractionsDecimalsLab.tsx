"use client";

import React, { useState } from "react";
import { Repeat, Scale } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { FractionsDecimals3DStageLoader } from "@/components/three/FractionsDecimals3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  FRACTIONS_DECIMALS_GAME_DECK,
  FRACTIONS_DECIMALS_MODULES,
} from "@/lib/chapters/fractions-decimals";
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

function FractionsDecimalsMiniLab() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"compare" | "recurring">("compare");

  // Mode A: Cross-Multiply Fraction Comparator
  const [num1, setNum1] = useState(3);
  const [den1, setDen1] = useState(4);
  const [num2, setNum2] = useState(5);
  const [den2, setDen2] = useState(7);
  const crossLeft = num1 * den2;
  const crossRight = num2 * den1;
  const cmpSymbol = crossLeft > crossRight ? ">" : crossLeft < crossRight ? "<" : "=";

  // Mode B: Recurring Decimal 0.a(b̅) Converter
  const [nonBar, setNonBar] = useState(2); // 0..9
  const [barDigit, setBarDigit] = useState(7); // 1..9
  const [isPure, setIsPure] = useState(false);

  const rawNum = isPure ? nonBar * 10 + barDigit : nonBar * 10 + barDigit - nonBar;
  const rawDen = isPure ? 99 : 90;
  const g = gcd(rawNum, rawDen);
  const simpNum = rawNum / g;
  const simpDen = rawDen / g;

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {tab === "compare" ? (
              <Scale className="h-4 w-4 text-indigo-700" />
            ) : (
              <Repeat className="h-4 w-4 text-emerald-700" />
            )}
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह तिरपा गुणाकार तुलना व आवर्ती दशांश (p/q) Solver",
                semi: "Interactive Cross-Multiply Comparator & Recurring p/q Solver",
                en: "Live Fraction Comparison & Recurring p/q Converter",
              })}
            </h2>
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("compare")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "compare"
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              तिरपा गुणाकार तुलना
            </button>
            <button
              type="button"
              onClick={() => setTab("recurring")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "recurring"
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              आवर्ती दशांश → p/q
            </button>
          </div>
        </div>

        {tab === "compare" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <div className="font-bold text-indigo-800">पहिला अपूर्णांक: {num1}/{den1}</div>
                  <div className="flex gap-1.5">
                    <input
                      type="number"
                      aria-label="First numerator"
                      min={1}
                      max={30}
                      value={num1}
                      onChange={(e) => setNum1(Math.max(1, Number(e.target.value) || 1))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold text-center"
                    />
                    <input
                      type="number"
                      aria-label="First denominator"
                      min={1}
                      max={30}
                      value={den1}
                      onChange={(e) => setDen1(Math.max(1, Number(e.target.value) || 1))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold text-center"
                    />
                  </div>
                </div>
                <div className="space-y-1">
                  <div className="font-bold text-sky-800">दुसरा अपूर्णांक: {num2}/{den2}</div>
                  <div className="flex gap-1.5">
                    <input
                      type="number"
                      aria-label="Second numerator"
                      min={1}
                      max={30}
                      value={num2}
                      onChange={(e) => setNum2(Math.max(1, Number(e.target.value) || 1))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold text-center"
                    />
                    <input
                      type="number"
                      aria-label="Second denominator"
                      min={1}
                      max={30}
                      value={den2}
                      onChange={(e) => setDen2(Math.max(1, Number(e.target.value) || 1))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold text-center"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between space-y-2">
              <div className="grid grid-cols-2 gap-2 text-center font-extrabold tabular-nums">
                <div className="rounded-lg border border-indigo-200 bg-white p-2 text-indigo-950">
                  <div className="text-[10px] text-indigo-700">
                    डावा तिरपा ({num1}×{den2})
                  </div>
                  <div className="text-base">{crossLeft}</div>
                </div>
                <div className="rounded-lg border border-sky-200 bg-white p-2 text-sky-950">
                  <div className="text-[10px] text-sky-700">
                    उजवा तिरपा ({num2}×{den1})
                  </div>
                  <div className="text-base">{crossRight}</div>
                </div>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-center font-extrabold text-emerald-950 tabular-nums">
                निष्कर्ष: {num1}/{den1} {cmpSymbol} {num2}/{den2}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                <button
                  type="button"
                  onClick={() => setIsPure(false)}
                  className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                    !isPure
                      ? "bg-emerald-700 text-white"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  मिश्र (0.a(b̅) ÷ 90)
                </button>
                <button
                  type="button"
                  onClick={() => setIsPure(true)}
                  className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                    isPure
                      ? "bg-indigo-700 text-white"
                      : "border border-slate-200 bg-white text-slate-700"
                  }`}
                >
                  शुद्ध (0.(ab̅) ÷ 99)
                </button>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">पहिला अंक a ({nonBar})</span>
                  <input
                    type="range"
                    min={0}
                    max={9}
                    value={nonBar}
                    onChange={(e) => setNonBar(Number(e.target.value))}
                    className="w-full accent-emerald-700 cursor-pointer"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">आवर्ती अंक b ({barDigit})</span>
                  <input
                    type="range"
                    min={1}
                    max={9}
                    value={barDigit}
                    onChange={(e) => setBarDigit(Number(e.target.value))}
                    className="w-full accent-indigo-700 cursor-pointer"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between space-y-2">
              <div className="rounded-xl border border-emerald-200 bg-white p-2.5 text-center tabular-nums">
                <div className="text-[11px] font-bold text-emerald-700">
                  {isPure
                    ? `0.${nonBar}${barDigit}${nonBar}${barDigit}...`
                    : `0.${nonBar}${barDigit}${barDigit}${barDigit}...`}{" "}
                  चे संक्षिप्त p/q रूप:
                </div>
                <div className="text-xl font-black text-emerald-950">
                  {simpNum}/{simpDen}
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700 tabular-nums">
                {isPure
                  ? `सूत्र: ${nonBar}${barDigit} ÷ 99 = ${rawNum}/99 = ${simpNum}/${simpDen}`
                  : `सूत्र: (${nonBar}${barDigit} − ${nonBar}) ÷ 90 = ${rawNum}/90 = ${simpNum}/${simpDen}`}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function FractionsDecimalsLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={FRACTIONS_DECIMALS_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D अपूर्णांक तुलना व आवर्ती दशांश (9/90) लॅब",
                  semi: "Interactive 3D Fraction Bars & Recurring (9/90) Lab",
                  en: "Interactive 3D Fractions & Decimals Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <FractionsDecimals3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <FractionsDecimalsMiniLab />

      <ChapterGameArena deck={FRACTIONS_DECIMALS_GAME_DECK} />
    </div>
  );
}
