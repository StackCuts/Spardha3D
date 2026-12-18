"use client";

import React, { useState } from "react";
import { Hourglass } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { Ages3DStageLoader } from "@/components/three/Ages3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import { AGES_GAME_DECK, AGES_MODULES } from "@/lib/chapters/ages";
import { useLanguage } from "@/lib/i18n";

function AgeGapAndSumDiffMiniLab() {
  const { t } = useLanguage();
  const [sumAges, setSumAges] = useState(36);
  const [diffAges, setDiffAges] = useState(8);

  const older = Number(((sumAges + diffAges) / 2).toFixed(1));
  const younger = Number(((sumAges - diffAges) / 2).toFixed(1));

  const [pastYears, setPastYears] = useState(6);
  const [futureYears, setFutureYears] = useState(4);

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Hourglass className="h-4 w-4 text-indigo-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "(S±D)/2 तोंडी वय व पूर्वी-नंतर वेळ अंतर सॉल्व्हर",
                semi: "Interactive (S±D)/2 & Past-Future Span Solver",
                en: "Interactive Sum-Diff & Time Bridge Solver",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            2-sec Check
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <p className="font-bold text-slate-700">
              बेरीज (S) आणि फरक (D) वरून थेट वये: (S±D) ÷ 2
            </p>
            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-1">
                <div className="flex justify-between font-bold text-slate-600">
                  <span>बेरीज (S)</span>
                  <span className="tabular-nums">{sumAges}Y</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={80}
                  step={2}
                  value={sumAges}
                  onChange={(e) => setSumAges(Number(e.target.value))}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
              </label>
              <label className="space-y-1">
                <div className="flex justify-between font-bold text-slate-600">
                  <span>फरक (D)</span>
                  <span className="tabular-nums">{diffAges}Y</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={18}
                  step={2}
                  value={diffAges}
                  onChange={(e) => setDiffAges(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer"
                />
              </label>
            </div>
            <div className="grid grid-cols-2 gap-2 text-center font-extrabold tabular-nums">
              <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-1.5 text-indigo-950">
                मोठा: {older} वर्षे
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-950">
                लहान: {younger} वर्षे
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <p className="font-bold text-slate-700">
              भूत ↔ भविष्य काळ प्रवास: पूर्वी (t₁) + नंतर (t₂)
            </p>
            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-1">
                <span className="text-[10px] font-semibold text-slate-500">वर्षे पूर्वी (t₁)</span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={pastYears}
                  onChange={(e) => setPastYears(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
              <label className="space-y-1">
                <span className="text-[10px] font-semibold text-slate-500">वर्षे नंतर (t₂)</span>
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={futureYears}
                  onChange={(e) => setFutureYears(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-1.5 text-center font-extrabold text-amber-950 tabular-nums">
              एकूण काळ उडी = {pastYears} + {futureYears} = {pastYears + futureYears} वर्षे!
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function AgesLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={AGES_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D वयातील स्थिर फरक (Gap-Lock) व काळरेषा लॅब",
                  semi: "Interactive 3D Age Gap-Lock & Timeline Lab",
                  en: "Interactive 3D Age Gap-Lock Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <Ages3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <AgeGapAndSumDiffMiniLab />

      <ChapterGameArena deck={AGES_GAME_DECK} />
    </div>
  );
}
