"use client";

import React, { useState } from "react";
import { ArrowLeftRight, Users } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { SeatingRanking3DStageLoader } from "@/components/three/SeatingRanking3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  SEATING_RANKING_GAME_DECK,
  SEATING_RANKING_MODULES,
} from "@/lib/chapters/seating-ranking";
import { useLanguage } from "@/lib/i18n";

function SeatingRankingMiniLab() {
  const { t } = useLanguage();
  const [leftRank, setLeftRank] = useState(14);
  const [rightRank, setRightRank] = useState(12);
  const [midCount, setMidCount] = useState(4);

  const singlePersonTotal = leftRank + rightRank - 1;
  const maxTotal = leftRank + rightRank + midCount;
  const canOverlap = midCount < Math.min(leftRank, rightRank) - 1;
  const minTotal = canOverlap ? leftRank + rightRank - midCount - 2 : null;

  return (
    <Card className="border-emerald-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-emerald-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह रांग व कमाल-किमान (Max vs Overlap Min) कॅल्क्युलेटर",
                semi: "Interactive Ranking & Max/Min Overlap Row Calculator",
                en: "Live Ranking & Max/Min Overlap Solver",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            L + R − 1 / Overlap
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
            <label className="block space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>डावीकडून क्रमांक (L)</span>
                <span className="text-indigo-700 tabular-nums">{leftRank} वा</span>
              </div>
              <input
                type="range"
                min={3}
                max={30}
                value={leftRank}
                onChange={(e) => setLeftRank(Number(e.target.value))}
                className="w-full accent-indigo-700 cursor-pointer"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>उजवीकडून क्रमांक (R)</span>
                <span className="text-emerald-700 tabular-nums">{rightRank} वा</span>
              </div>
              <input
                type="range"
                min={3}
                max={30}
                value={rightRank}
                onChange={(e) => setRightRank(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </label>

            <label className="block space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>दोघांमधील विद्यार्थी (Mid)</span>
                <span className="text-amber-700 tabular-nums">{midCount}</span>
              </div>
              <input
                type="range"
                min={0}
                max={12}
                value={midCount}
                onChange={(e) => setMidCount(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </label>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 flex flex-col justify-between">
            <div className="flex items-center gap-1.5 font-bold text-slate-700">
              <ArrowLeftRight className="h-3.5 w-3.5 text-emerald-700" />
              तात्काळ परीक्षा उत्तरे:
            </div>

            <div className="grid grid-cols-3 gap-1.5 text-center font-extrabold tabular-nums">
              <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-2 text-indigo-950">
                <div className="text-[10px] font-bold text-indigo-700">१ व्यक्ती (L+R−1)</div>
                <div className="text-sm">{singlePersonTotal}</div>
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2 text-emerald-950">
                <div className="text-[10px] font-bold text-emerald-700">कमाल (Max)</div>
                <div className="text-sm">{maxTotal}</div>
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-2 text-amber-950">
                <div className="text-[10px] font-bold text-amber-700">किमान (Overlap)</div>
                <div className="text-sm">
                  {minTotal !== null ? minTotal : "अशक्य"}
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700">
              {canOverlap
                ? `Overlap सूत्र वैध: ${leftRank} + ${rightRank} − ${midCount} − 2 = ${minTotal}`
                : `Mid (${midCount}) ≥ min(L,R) − 1 असल्याने Overlap शक्य नाही!`}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function SeatingRankingLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={SEATING_RANKING_MODULES}
        accentColor="emerald"
      >
        <Card className="border-emerald-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D क्रमवारी (L + R − 1) व वर्तुळाकार बैठक लॅब",
                  semi: "Interactive 3D Row Ranking & Circular Table Lab",
                  en: "Interactive 3D Ranking & Seating Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <SeatingRanking3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <SeatingRankingMiniLab />

      <ChapterGameArena deck={SEATING_RANKING_GAME_DECK} />
    </div>
  );
}
