"use client";

import React, { useState } from "react";
import { Layers } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { RatioMixture3DStageLoader } from "@/components/three/RatioMixture3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  RATIO_PARTNERSHIP_GAME_DECK,
  RATIO_PARTNERSHIP_MODULES,
} from "@/lib/chapters/ratio-partnership";
import { useLanguage } from "@/lib/i18n";

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function RatioMergeAndCoinsMiniLab() {
  const { t } = useLanguage();
  const [aTerm, setATerm] = useState(2);
  const [b1Term, setB1Term] = useState(3);
  const [b2Term, setB2Term] = useState(4);
  const [cTerm, setCTerm] = useState(5);

  const rawA = aTerm * b2Term;
  const rawB = b1Term * b2Term;
  const rawC = b1Term * cTerm;
  const gAll = gcd(gcd(rawA, rawB), rawC);

  const coinPackRupees = 2 * 1 + 3 * 0.5 + 4 * 0.25; // ₹4.5 per pack
  const [bagRupees, setBagRupees] = useState(180);
  const coinPacks = Math.round(bagRupees / coinPackRupees);

  return (
    <Card className="border-emerald-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-emerald-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "A:B:C विलीनीकरण व नाणी पिशवी सॉल्व्हर",
                semi: "A:B:C Ratio Merger & Coin Bag Solver",
                en: "Interactive Ratio Merger & Coin Calculator",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            2-sec Check
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <p className="font-bold text-slate-700">शेजार ट्रिक: A:B व B:C मधून A:B:C</p>
            <div className="grid grid-cols-4 gap-1.5 text-center">
              <label className="space-y-0.5">
                <span className="text-[10px] font-semibold text-slate-500">A</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={aTerm}
                  onChange={(e) => setATerm(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] font-semibold text-slate-500">B₁</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={b1Term}
                  onChange={(e) => setB1Term(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] font-semibold text-slate-500">B₂</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={b2Term}
                  onChange={(e) => setB2Term(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] font-semibold text-slate-500">C</span>
                <input
                  type="number"
                  min={1}
                  max={12}
                  value={cTerm}
                  onChange={(e) => setCTerm(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-center font-extrabold text-emerald-900 tabular-nums">
              A : B : C = {rawA / gAll} : {rawB / gAll} : {rawC / gAll}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <div className="flex justify-between font-bold text-slate-700">
              <span>नाणी पिशवी (₹1:50p:25p = 2:3:4)</span>
              <span className="text-indigo-700 tabular-nums">₹{bagRupees}</span>
            </div>
            <input
              type="range"
              min={90}
              max={450}
              step={45}
              value={bagRupees}
              onChange={(e) => setBagRupees(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
            <div className="grid grid-cols-3 gap-1.5 text-center">
              <div className="rounded-lg bg-white border border-slate-200 p-1.5 font-bold text-slate-800 tabular-nums">
                ₹1 × {2 * coinPacks}
              </div>
              <div className="rounded-lg bg-indigo-50 border border-indigo-200 p-1.5 font-extrabold text-indigo-900 tabular-nums">
                50p × {3 * coinPacks}
              </div>
              <div className="rounded-lg bg-white border border-slate-200 p-1.5 font-bold text-slate-800 tabular-nums">
                25p × {4 * coinPacks}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function RatioPartnershipLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={RATIO_PARTNERSHIP_MODULES}
        accentColor="emerald"
      >
        <Card className="border-emerald-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D दूध-पाणी मिश्रण बीकर्स व भागीदारी नफा स्तंभ लॅब",
                  semi: "Interactive 3D Mixture Beakers & Partnership Lab",
                  en: "Interactive 3D Mixture & Partnership Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <RatioMixture3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <RatioMergeAndCoinsMiniLab />

      <ChapterGameArena deck={RATIO_PARTNERSHIP_GAME_DECK} />
    </div>
  );
}
