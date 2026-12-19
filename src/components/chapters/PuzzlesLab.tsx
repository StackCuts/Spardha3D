"use client";

import React, { useState } from "react";
import { Calculator, PieChart } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { PuzzlesDI3DStageLoader } from "@/components/three/PuzzlesDI3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  PUZZLES_GAME_DECK,
  PUZZLES_MODULES,
} from "@/lib/chapters/puzzles";
import { useLanguage } from "@/lib/i18n";

function PuzzlesAndDIMiniLab() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"puzzle" | "pie">("puzzle");

  // Mode A: Handshakes & Heads-Legs
  const [people, setPeople] = useState(10);
  const [heads, setHeads] = useState(20);
  const [cows, setCows] = useState(8);
  const hens = Math.max(0, heads - cows);
  const totalLegs = cows * 4 + hens * 2;
  const handshakes = (people * (people - 1)) / 2;
  const gifts = people * (people - 1);

  // Mode B: Pie Degree <-> % & Amount
  const [angleDeg, setAngleDeg] = useState(72);
  const [budgetK, setBudgetK] = useState(40); // in thousands ₹
  const pct = Number(((angleDeg / 360) * 100).toFixed(1));
  const amount = Math.round((angleDeg / 360) * budgetK * 1000);

  return (
    <Card className="border-emerald-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {tab === "puzzle" ? (
              <Calculator className="h-4 w-4 text-emerald-700" />
            ) : (
              <PieChart className="h-4 w-4 text-indigo-700" />
            )}
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह कूटप्रश्न (हातमिळवणी/डोके-पाय) व Pie DI (° ↔ %) कॅल्क्युलेटर",
                semi: "Interactive Handshake / Heads–Legs & Pie DI (° ↔ %) Solver",
                en: "Live Puzzle & Pie Chart DI Calculator",
              })}
            </h2>
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("puzzle")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "puzzle"
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              हातमिळवणी / डोके–पाय
            </button>
            <button
              type="button"
              onClick={() => setTab("pie")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "pie"
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              Pie Chart (° ↔ ₹)
            </button>
          </div>
        </div>

        {tab === "puzzle" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <label className="block space-y-1">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>व्यक्ती / संघ संख्या (n)</span>
                  <span className="text-emerald-700 tabular-nums">{people}</span>
                </div>
                <input
                  type="range"
                  min={4}
                  max={25}
                  value={people}
                  onChange={(e) => setPeople(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer"
                />
              </label>

              <div className="grid grid-cols-2 gap-2 text-center font-extrabold tabular-nums">
                <div className="rounded-lg border border-emerald-200 bg-white p-2 text-emerald-950">
                  <div className="text-[10px] font-bold text-emerald-700">
                    हस्तांदोलने n(n−1)/2
                  </div>
                  <div className="text-sm">{handshakes}</div>
                </div>
                <div className="rounded-lg border border-indigo-200 bg-white p-2 text-indigo-950">
                  <div className="text-[10px] font-bold text-indigo-700">
                    भेटवस्तू n(n−1)
                  </div>
                  <div className="text-sm">{gifts}</div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <label className="block space-y-1">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>एकूण डोकी (H)</span>
                  <span className="text-indigo-700 tabular-nums">{heads}</span>
                </div>
                <input
                  type="range"
                  min={10}
                  max={40}
                  value={heads}
                  onChange={(e) => {
                    const nextH = Number(e.target.value);
                    setHeads(nextH);
                    if (cows > nextH) setCows(Math.floor(nextH / 2));
                  }}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>गायी (४-पायी) संख्या सेट करा</span>
                  <span className="text-amber-700 tabular-nums">
                    {cows} गायी + {hens} कोंबड्या
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={heads - 1}
                  value={cows}
                  onChange={(e) => setCows(Number(e.target.value))}
                  className="w-full accent-amber-600 cursor-pointer"
                />
              </label>

              <div className="rounded-lg border border-amber-200 bg-white px-2.5 py-1.5 font-bold text-slate-800 tabular-nums">
                एकूण पाय L = {totalLegs} ⇒ सूत्र ({totalLegs} − 2×{heads}) ÷ 2 ={" "}
                <span className="text-emerald-700">{cows} गायी</span>
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <label className="block space-y-1">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>Pie Chart कोन (θ°)</span>
                  <span className="text-indigo-700 tabular-nums">{angleDeg}°</span>
                </div>
                <input
                  type="range"
                  min={18}
                  max={180}
                  step={18}
                  value={angleDeg}
                  onChange={(e) => setAngleDeg(Number(e.target.value))}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
              </label>

              <label className="block space-y-1">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>एकूण बजेट / संख्या</span>
                  <span className="text-emerald-700 tabular-nums">
                    ₹{(budgetK * 1000).toLocaleString("en-IN")}
                  </span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={120}
                  step={10}
                  value={budgetK}
                  onChange={(e) => setBudgetK(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer"
                />
              </label>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 flex flex-col justify-between">
              <div className="flex items-center justify-between font-bold text-slate-700">
                <span>झटपट Pie रूपांतरण:</span>
                <Badge variant="outline" className="text-[10px]">
                  1% = 3.6°
                </Badge>
              </div>
              <div className="grid grid-cols-2 gap-2 text-center font-extrabold tabular-nums">
                <div className="rounded-lg border border-indigo-200 bg-white p-2 text-indigo-950">
                  <div className="text-[10px] font-bold text-indigo-700">टक्केवारी (%)</div>
                  <div className="text-sm">{pct}%</div>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-white p-2 text-emerald-950">
                  <div className="text-[10px] font-bold text-emerald-700">रक्कम (₹)</div>
                  <div className="text-sm">₹{amount.toLocaleString("en-IN")}</div>
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700 tabular-nums">
                ({angleDeg}° ÷ 3.6) = {pct}% × ₹{budgetK}k = ₹
                {amount.toLocaleString("en-IN")}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function PuzzlesLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={PUZZLES_MODULES}
        accentColor="emerald"
      >
        <Card className="border-emerald-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D मजले/तुलना कोडी व Pie/Bar DI लॅब",
                  semi: "Interactive 3D Puzzles & Pie/Bar Data Interpretation Lab",
                  en: "Interactive 3D Puzzles & DI Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <PuzzlesDI3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <PuzzlesAndDIMiniLab />

      <ChapterGameArena deck={PUZZLES_GAME_DECK} />
    </div>
  );
}
