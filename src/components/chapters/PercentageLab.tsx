"use client";

import React, { useState } from "react";
import { Percent } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { Percentage3DStageLoader } from "@/components/three/Percentage3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { PERCENTAGE_GAME_DECK, PERCENTAGE_MODULES } from "@/lib/chapters/percentage";
import type { ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";

function ReverseAndSuccessiveMiniLab() {
  const { t } = useLanguage();
  const [baseAmount, setBaseAmount] = useState(1000);
  const [change1, setChange1] = useState(20);
  const [change2, setChange2] = useState(-20);

  const after1 = Math.round(baseAmount * (1 + change1 / 100));
  const finalAmount = Math.round(after1 * (1 + change2 / 100));
  const netPct = Number((((finalAmount - baseAmount) / baseAmount) * 100).toFixed(2));
  const abCancelCut =
    change1 > 0
      ? Number(((change1 / (100 + change1)) * 100).toFixed(2))
      : 0;

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Percent className="h-4 w-4 text-indigo-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "सलग % बदल व AB रिव्हर्स कॅल्क्युलेटर",
                semi: "Successive % & AB Reverse Calculator",
                en: "Successive Change & AB Rule Solver",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            2-sec Check
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          {[
            { label: "मूळ किंमत / लोकसंख्या", val: baseAmount, min: 100, max: 5000, step: 100, set: setBaseAmount },
            { label: "पहिले बदल (%)", val: change1, min: -50, max: 50, step: 5, set: setChange1 },
            { label: "दुसरे बदल (%)", val: change2, min: -50, max: 50, step: 5, set: setChange2 },
          ].map((item) => (
            <label
              key={item.label}
              className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-2"
            >
              <div className="flex justify-between font-bold text-slate-700">
                <span>{item.label}</span>
                <span className="tabular-nums">
                  {item.label.includes("%") && item.val > 0 ? "+" : ""}
                  {item.val}
                  {item.label.includes("%") ? "%" : ""}
                </span>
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
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
            <p className="text-[10px] font-bold text-slate-600">अंतिम मूल्य</p>
            <p className="text-sm font-extrabold text-slate-900 tabular-nums">{finalAmount}</p>
            <p className="text-[10px] text-slate-500">टप्पा १: {after1}</p>
          </div>
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-2">
            <p className="text-[10px] font-bold text-indigo-700">निव्वळ बदल</p>
            <p className="text-sm font-extrabold text-indigo-950 tabular-nums">
              {netPct > 0 ? "+" : ""}
              {netPct}%
            </p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2">
            <p className="text-[10px] font-bold text-emerald-700">वापर कपात (AB रूल)</p>
            <p className="text-sm font-extrabold text-emerald-950 tabular-nums">
              {change1 > 0 ? `−${abCancelCut}%` : "N/A (+x साठी)"}
            </p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function PercentageLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={PERCENTAGE_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D १०×१० टक्केवारी ग्रिड व सलग वाढ-घट लॅब",
                  semi: "Interactive 3D 10×10 Grid & Successive % Lab",
                  en: "Interactive 3D Percentage Matrix Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <Percentage3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <ReverseAndSuccessiveMiniLab />

      <ChapterGameArena deck={PERCENTAGE_GAME_DECK} />
    </div>
  );
}
