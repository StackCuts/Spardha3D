"use client";

import React, { useState } from "react";
import { Compass } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { Direction3DStageLoader } from "@/components/three/Direction3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  DIRECTION_SENSE_GAME_DECK,
  DIRECTION_SENSE_MODULES,
} from "@/lib/chapters/direction-sense";
import type { ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";

function DirectionDisplacementMiniLab() {
  const { t } = useLanguage();
  const [northKm, setNorthKm] = useState(10);
  const [southKm, setSouthKm] = useState(2);
  const [eastKm, setEastKm] = useState(6);
  const [westKm, setWestKm] = useState(0);

  const netY = northKm - southKm;
  const netX = eastKm - westKm;
  const direct = Number(Math.hypot(netX, netY).toFixed(2));
  const totalWalk = northKm + southKm + eastKm + westKm;

  const dirLabel =
    netX === 0 && netY === 0
      ? "मूळ जागी (0)"
      : netY > 0 && netX === 0
        ? "उत्तर (N)"
        : netY < 0 && netX === 0
          ? "दक्षिण (S)"
          : netX > 0 && netY === 0
            ? "पूर्व (E)"
            : netX < 0 && netY === 0
              ? "पश्चिम (W)"
              : netY > 0 && netX > 0
                ? "ईशान्य (NE)"
                : netY > 0 && netX < 0
                  ? "वायव्य (NW)"
                  : netY < 0 && netX > 0
                    ? "आग्नेय (SE)"
                    : "नैऋत्य (SW)";

  return (
    <Card className="border-emerald-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Compass className="h-4 w-4 text-emerald-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "N–S / E–W कॅन्सल व पायथागोरस सॉल्व्हर",
                semi: "Net Displacement (N−S, E−W) Solver",
                en: "Interactive N-S / E-W Displacement Calculator",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            2-sec Check
          </Badge>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
          {[
            { label: "उत्तर (N)", val: northKm, set: setNorthKm, cls: "accent-emerald-700" },
            { label: "दक्षिण (S)", val: southKm, set: setSouthKm, cls: "accent-rose-600" },
            { label: "पूर्व (E)", val: eastKm, set: setEastKm, cls: "accent-blue-700" },
            { label: "पश्चिम (W)", val: westKm, set: setWestKm, cls: "accent-amber-600" },
          ].map((item) => (
            <label key={item.label} className="space-y-1 rounded-xl border border-slate-200 bg-slate-50 p-2">
              <div className="flex justify-between font-bold text-slate-700">
                <span>{item.label}</span>
                <span>{item.val}</span>
              </div>
              <input
                type="range"
                min={0}
                max={24}
                value={item.val}
                onChange={(e) => item.set(Number(e.target.value))}
                className={`w-full cursor-pointer ${item.cls}`}
              />
            </label>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2">
            <p className="text-[10px] font-bold text-emerald-700">किमान अंतर (√)</p>
            <p className="text-sm font-extrabold text-emerald-950">{direct} युनिट</p>
            <p className="text-[10px] text-emerald-800">{dirLabel}</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
            <p className="text-[10px] font-bold text-slate-600">निव्वळ X / Y</p>
            <p className="text-sm font-extrabold text-slate-900">
              {Math.abs(netX)} ({netX >= 0 ? "E" : "W"}), {Math.abs(netY)} ({netY >= 0 ? "N" : "S"})
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
            <p className="text-[10px] font-bold text-slate-600">एकूण चालणे</p>
            <p className="text-sm font-extrabold text-slate-900">{totalWalk} युनिट</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function DirectionSenseLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={DIRECTION_SENSE_MODULES}
        accentColor="emerald"
      >
        <Card className="border-emerald-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D होकायंत्र मार्ग व सूर्य-सावली सिम्युलेटर",
                  semi: "Interactive 3D Compass Route & Sun/Shadow Lab",
                  en: "Interactive 3D Compass & Shadow Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <Direction3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <DirectionDisplacementMiniLab />

      <ChapterGameArena deck={DIRECTION_SENSE_GAME_DECK} />
    </div>
  );
}
