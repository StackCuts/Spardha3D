"use client";

import React, { useState } from "react";
import { Scale } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { Average3DStageLoader } from "@/components/three/Average3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import { AVERAGE_GAME_DECK, AVERAGE_MODULES } from "@/lib/chapters/averages";
import { useLanguage } from "@/lib/i18n";

function AverageGiftAndSpeedMiniLab() {
  const { t } = useLanguage();
  const [groupN, setGroupN] = useState(8);
  const [leftWeight, setLeftWeight] = useState(40);
  const [avgGain, setAvgGain] = useState(2);

  const [speedX, setSpeedX] = useState(40);
  const [speedY, setSpeedY] = useState(60);

  const newPerson = leftWeight + groupN * avgGain;
  const harmonicSpeed = Number(((2 * speedX * speedY) / (speedX + speedY)).toFixed(2));

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Scale className="h-4 w-4 text-indigo-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "बदली 'गिफ्ट' सॉल्व्हर व 2xy/(x+y) सरासरी वेग",
                semi: "Interactive Replacement Gift & Average Speed Lab",
                en: "Interactive Replacement & Average Speed Solver",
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
              बदली तोंडी ट्रिक: नवीन = गेलेले वजन + (लोक × सरासरी वाढ)
            </p>
            <div className="grid grid-cols-3 gap-1.5 text-center">
              <label className="space-y-0.5">
                <span className="text-[10px] font-semibold text-slate-500">लोक (N)</span>
                <input
                  type="number"
                  min={2}
                  max={50}
                  value={groupN}
                  onChange={(e) => setGroupN(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] font-semibold text-slate-500">गेलेले kg</span>
                <input
                  type="number"
                  min={10}
                  max={120}
                  value={leftWeight}
                  onChange={(e) => setLeftWeight(Math.max(1, Number(e.target.value) || 1))}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
              <label className="space-y-0.5">
                <span className="text-[10px] font-semibold text-slate-500">सरासरी +Δ</span>
                <input
                  type="number"
                  min={-10}
                  max={10}
                  value={avgGain}
                  onChange={(e) => setAvgGain(Number(e.target.value) || 0)}
                  className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 text-center font-bold"
                />
              </label>
            </div>
            <div className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 text-center font-extrabold text-indigo-950 tabular-nums">
              {leftWeight} + ({groupN} × {avgGain >= 0 ? `+${avgGain}` : avgGain}) = नवीन {newPerson} kg
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <p className="font-bold text-slate-700">
              समान अंतर सरासरी वेग: 2xy ÷ (x + y)
            </p>
            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-1">
                <div className="flex justify-between font-bold text-slate-600">
                  <span>जाताना (x)</span>
                  <span className="tabular-nums">{speedX} km/h</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={100}
                  step={10}
                  value={speedX}
                  onChange={(e) => setSpeedX(Number(e.target.value))}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
              </label>
              <label className="space-y-1">
                <div className="flex justify-between font-bold text-slate-600">
                  <span>येताना (y)</span>
                  <span className="tabular-nums">{speedY} km/h</span>
                </div>
                <input
                  type="range"
                  min={20}
                  max={100}
                  step={10}
                  value={speedY}
                  onChange={(e) => setSpeedY(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer"
                />
              </label>
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-center font-extrabold text-emerald-950 tabular-nums">
              सरासरी वेग = {harmonicSpeed} km/h (साधी बेरीज/2 नाही!)
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function AveragesLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={AVERAGE_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D समान वाटप ठोकळे व बदली गिफ्ट लॅब",
                  semi: "Interactive 3D Average Leveling & Replacement Lab",
                  en: "Interactive 3D Average Leveling Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <Average3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <AverageGiftAndSpeedMiniLab />

      <ChapterGameArena deck={AVERAGE_GAME_DECK} />
    </div>
  );
}
