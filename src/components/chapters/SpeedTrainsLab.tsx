"use client";

import React, { useState } from "react";
import { Waves } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { Train3DStageLoader } from "@/components/three/Train3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  SPEED_TRAINS_GAME_DECK,
  SPEED_TRAINS_MODULES,
} from "@/lib/chapters/speed-trains";
import type { ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";

function BoatStreamMiniLab() {
  const { t } = useLanguage();
  const [boatSpeed, setBoatSpeed] = useState(12);
  const [streamSpeed, setStreamSpeed] = useState(3);
  const [distanceKm, setDistanceKm] = useState(36);

  const effStream = Math.min(streamSpeed, boatSpeed - 1);
  const downstream = boatSpeed + effStream;
  const upstream = boatSpeed - effStream;
  const downHours = Number((distanceKm / downstream).toFixed(2));
  const upHours = Number((distanceKm / upstream).toFixed(2));
  const totalHours = Number((downHours + upHours).toFixed(2));

  return (
    <Card className="border-sky-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Waves className="h-4 w-4 text-sky-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "बोट व प्रवाह (Downstream / Upstream) लॅब",
                semi: "Boat & River Stream Interactive Lab",
                en: "Boat & Stream Speed Lab",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            MPSC Favorite
          </Badge>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>संथ बोट (x)</span>
              <span className="text-blue-700">{boatSpeed} km/h</span>
            </div>
            <input
              type="range"
              min={5}
              max={24}
              value={boatSpeed}
              onChange={(e) => setBoatSpeed(Number(e.target.value))}
              className="w-full accent-blue-700 cursor-pointer"
            />
          </label>

          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>प्रवाह वेग (y)</span>
              <span className="text-cyan-700">{effStream} km/h</span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              value={streamSpeed}
              onChange={(e) => setStreamSpeed(Number(e.target.value))}
              className="w-full accent-cyan-600 cursor-pointer"
            />
          </label>

          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>नदी अंतर (D)</span>
              <span className="text-indigo-700">{distanceKm} km</span>
            </div>
            <input
              type="range"
              min={12}
              max={72}
              step={6}
              value={distanceKm}
              onChange={(e) => setDistanceKm(Number(e.target.value))}
              className="w-full accent-indigo-600 cursor-pointer"
            />
          </label>
        </div>

        <div className="grid grid-cols-3 gap-2 text-center text-xs">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2">
            <p className="text-[10px] font-bold text-emerald-700">प्रवाहासोबत (D = x+y)</p>
            <p className="text-sm font-extrabold text-emerald-950">{downstream} km/h</p>
            <p className="text-[10px] text-emerald-800">{downHours} तास</p>
          </div>
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-2">
            <p className="text-[10px] font-bold text-amber-800">प्रवाहाविरुद्ध (U = x−y)</p>
            <p className="text-sm font-extrabold text-amber-950">{upstream} km/h</p>
            <p className="text-[10px] text-amber-900">{upHours} तास</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2">
            <p className="text-[10px] font-bold text-slate-600">जाऊन-येऊन एकूण</p>
            <p className="text-sm font-extrabold text-slate-900">{totalHours} तास</p>
            <p className="text-[10px] text-slate-600">{distanceKm * 2} km</p>
          </div>
        </div>

        <p className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-semibold text-slate-700">
          रिव्हर्स ट्रिक: D={downstream} व U={upstream} दिले असल्यास संथ बोट = ({downstream}+{upstream})÷2 ={" "}
          <strong>{(downstream + upstream) / 2} km/h</strong>, प्रवाह = ({downstream}−{upstream})÷2 ={" "}
          <strong>{(downstream - upstream) / 2} km/h</strong>.
        </p>
      </CardContent>
    </Card>
  );
}

export function SpeedTrainsLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={SPEED_TRAINS_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D रेल्वे, पूल व सापेक्ष वेग सिम्युलेटर",
                  semi: "Interactive 3D Train Crossing & Relative Speed Lab",
                  en: "Interactive 3D Train & Bridge Simulator",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <Train3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <BoatStreamMiniLab />

      <ChapterGameArena deck={SPEED_TRAINS_GAME_DECK} />
    </div>
  );
}
