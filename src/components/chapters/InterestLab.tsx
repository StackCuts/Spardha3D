"use client";

import React, { useState } from "react";
import { TrendingUp } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { Interest3DStageLoader } from "@/components/three/Interest3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { INTEREST_GAME_DECK, INTEREST_MODULES } from "@/lib/chapters/interest";
import type { ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";

function SiCiDifferenceMiniLab() {
  const { t } = useLanguage();
  const [principal, setPrincipal] = useState(10000);
  const [rate, setRate] = useState(10);

  const diff2Yr = Number((principal * Math.pow(rate / 100, 2)).toFixed(2));
  const diff3Yr = Number((diff2Yr * ((300 + rate) / 100)).toFixed(2));
  const siTripleYears = Number((200 / rate).toFixed(1));

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-indigo-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "CI − SI फरक व तिप्पट वर्षे सॉल्व्हर",
                semi: "2-Yr / 3-Yr CI − SI Difference & Doubling Solver",
                en: "Interactive CI − SI & Tripling Solver",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            2-sec Check
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
          <label className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-2">
            <div className="flex justify-between font-bold text-slate-700">
              <span>मुद्दल (Principal P)</span>
              <span className="tabular-nums">₹{principal}</span>
            </div>
            <input
              type="range"
              min={2000}
              max={50000}
              step={1000}
              value={principal}
              onChange={(e) => setPrincipal(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </label>
          <label className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-2">
            <div className="flex justify-between font-bold text-slate-700">
              <span>व्याजदर (Rate R%)</span>
              <span className="tabular-nums">{rate}%</span>
            </div>
            <input
              type="range"
              min={4}
              max={25}
              step={1}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </label>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-2">
            <p className="text-[10px] font-bold text-indigo-700">२ वर्षे फरक (D₂)</p>
            <p className="text-sm font-extrabold text-indigo-950 tabular-nums">₹{diff2Yr}</p>
          </div>
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2">
            <p className="text-[10px] font-bold text-emerald-700">३ वर्षे फरक (D₃)</p>
            <p className="text-sm font-extrabold text-emerald-950 tabular-nums">₹{diff3Yr}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
            <p className="text-[10px] font-bold text-slate-600">SI तिप्पट वर्षे</p>
            <p className="text-sm font-extrabold text-slate-900 tabular-nums">{siTripleYears} वर्षे</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function InterestLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={INTEREST_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D सरळव्याज vs चक्रवाढ वाढ व पास्कल ट्री लॅब",
                  semi: "Interactive 3D SI vs CI Growth & Pascal Tree Lab",
                  en: "Interactive 3D SI vs CI Growth Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <Interest3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <SiCiDifferenceMiniLab />

      <ChapterGameArena deck={INTEREST_GAME_DECK} />
    </div>
  );
}
