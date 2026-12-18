"use client";

import React, { useState } from "react";
import { IndianRupee } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { ProfitLoss3DStageLoader } from "@/components/three/ProfitLoss3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PROFIT_LOSS_GAME_DECK, PROFIT_LOSS_MODULES } from "@/lib/chapters/profit-loss";
import type { ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";

function CpMrpGoldenMiniLab() {
  const { t } = useLanguage();
  const [mrp, setMrp] = useState(1500);
  const [discountPct, setDiscountPct] = useState(20);
  const [profitPct, setProfitPct] = useState(20);

  const sp = Math.round(mrp * (1 - discountPct / 100));
  const cp = Number((mrp * ((100 - discountPct) / (100 + profitPct))).toFixed(2));
  const profitRs = Number((sp - cp).toFixed(2));

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <IndianRupee className="h-4 w-4 text-indigo-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "CP : MRP सुवर्ण गुणोत्तर सॉल्व्हर",
                semi: "Golden CP : MRP & Discount Calculator",
                en: "Interactive CP-SP-MRP Solver",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            2-sec Check
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          {[
            { label: "छापील किंमत (MRP ₹)", val: mrp, min: 500, max: 3000, step: 100, set: setMrp },
            { label: "सूट (Discount %)", val: discountPct, min: 0, max: 50, step: 5, set: setDiscountPct },
            { label: "अपेक्षित नफा (Profit %)", val: profitPct, min: 0, max: 50, step: 5, set: setProfitPct },
          ].map((item) => (
            <label
              key={item.label}
              className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-2"
            >
              <div className="flex justify-between font-bold text-slate-700">
                <span>{item.label}</span>
                <span className="tabular-nums">{item.val}</span>
              </div>
              <input
                type="range"
                min={item.min}
                max={item.max}
                step={item.step}
                value={item.val}
                onChange={(e) => item.set(Number(e.target.value))}
                className="w-full accent-indigo-700 cursor-pointer"
              />
            </label>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-2">
            <p className="text-[10px] font-bold text-indigo-700">खरेदी (Golden CP)</p>
            <p className="text-sm font-extrabold text-indigo-950 tabular-nums">₹{cp}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
            <p className="text-[10px] font-bold text-slate-600">विक्री किंमत (SP)</p>
            <p className="text-sm font-extrabold text-slate-900 tabular-nums">₹{sp}</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2">
            <p className="text-[10px] font-bold text-emerald-700">प्रत्यक्ष नफा</p>
            <p className="text-sm font-extrabold text-emerald-950 tabular-nums">₹{profitRs}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ProfitLossLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={PROFIT_LOSS_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D CP–SP–MRP टॉवर्स व खोटे वजन तराजू",
                  semi: "Interactive 3D Profit-Loss & Balance Scale Lab",
                  en: "Interactive 3D Profit, Discount & Scale Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <ProfitLoss3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <CpMrpGoldenMiniLab />

      <ChapterGameArena deck={PROFIT_LOSS_GAME_DECK} />
    </div>
  );
}
