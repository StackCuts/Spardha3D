"use client";

import React, { useState } from "react";
import { Calculator } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { TankWork3DStageLoader } from "@/components/three/TankWork3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TIME_WORK_GAME_DECK, TIME_WORK_MODULES } from "@/lib/chapters/time-work";
import type { ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";

function MdhChainMiniLab() {
  const { t } = useLanguage();
  const [m1, setM1] = useState(12);
  const [d1, setD1] = useState(10);
  const [h1, setH1] = useState(8);
  const [m2, setM2] = useState(16);
  const [h2, setH2] = useState(5);

  const totalManHours = m1 * d1 * h1;
  const d2 = Number((totalManHours / (m2 * h2)).toFixed(2));

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-indigo-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "MDH साखळी सूत्र सॉल्व्हर (M₁D₁H₁ = M₂D₂H₂)",
                semi: "Interactive MDH Chain Rule Solver",
                en: "Interactive MDH Chain Rule Solver",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            2-sec Check
          </Badge>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs">
          {[
            { label: "M₁ (मजूर १)", val: m1, min: 2, max: 30, set: setM1 },
            { label: "D₁ (दिवस १)", val: d1, min: 2, max: 30, set: setD1 },
            { label: "H₁ (तास १)", val: h1, min: 1, max: 12, set: setH1 },
            { label: "M₂ (मजूर २)", val: m2, min: 2, max: 40, set: setM2 },
            { label: "H₂ (तास २)", val: h2, min: 1, max: 12, set: setH2 },
          ].map((item) => (
            <label
              key={item.label}
              className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-2"
            >
              <div className="flex justify-between font-bold text-slate-700">
                <span>{item.label}</span>
                <span>{item.val}</span>
              </div>
              <input
                type="range"
                min={item.min}
                max={item.max}
                value={item.val}
                onChange={(e) => item.set(Number(e.target.value))}
                className="w-full accent-indigo-700 cursor-pointer"
              />
            </label>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
            <p className="text-[10px] font-bold text-slate-600">एकूण Man-Hours</p>
            <p className="text-sm font-extrabold text-slate-900 tabular-nums">{totalManHours}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
            <p className="text-[10px] font-bold text-slate-600">गट २ रोज तास (M₂×H₂)</p>
            <p className="text-sm font-extrabold text-slate-900 tabular-nums">{m2 * h2}</p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-2">
            <p className="text-[10px] font-bold text-indigo-700">लागणारे दिवस (D₂)</p>
            <p className="text-sm font-extrabold text-indigo-950 tabular-nums">{d2} दिवस</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function TimeWorkLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={TIME_WORK_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D नळ-टाकी सिम्युलेटर व LCM काम-ब्लॉक्स",
                  semi: "Interactive 3D Tank Pipes & LCM Work Lab",
                  en: "Interactive 3D Tank & LCM Work Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <TankWork3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <MdhChainMiniLab />

      <ChapterGameArena deck={TIME_WORK_GAME_DECK} />
    </div>
  );
}
