"use client";

import React, { useState } from "react";
import { Box, RotateCw } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { DiceCubeStageLoader } from "@/components/three/DiceCubeStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  CUBES_DICE_GAME_DECK,
  CUBES_DICE_MODULES,
} from "@/lib/chapters/cubes-dice";
import { useLanguage } from "@/lib/i18n";

function CubesDiceMiniLab() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"cuts" | "clockwise">("cuts");

  // Mode A: Painted Cube Cuts Calculator
  const [nSplit, setNSplit] = useState(4);
  const totalCubes = Math.pow(nSplit, 3);
  const c3 = 8;
  const c2 = 12 * Math.max(0, nSplit - 2);
  const c1 = 6 * Math.pow(Math.max(0, nSplit - 2), 2);
  const c0 = Math.pow(Math.max(0, nSplit - 2), 3);

  // Mode B: 1-Common Clockwise Interactive View
  const [common, setCommon] = useState(2);
  const [v1B, setV1B] = useState(4);
  const [v1C, setV1C] = useState(3);
  const [v2B, setV2B] = useState(5);
  const [v2C, setV2C] = useState(6);

  const usedNumbers = new Set([common, v1B, v1C, v2B, v2C]);
  const missingFace = [1, 2, 3, 4, 5, 6].find((x) => !usedNumbers.has(x)) ?? 1;
  const isValidTwoViews = usedNumbers.size === 5;

  return (
    <Card className="border-emerald-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {tab === "cuts" ? (
              <Box className="h-4 w-4 text-emerald-700" />
            ) : (
              <RotateCw className="h-4 w-4 text-indigo-700" />
            )}
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह घन कापणे (n³) व Clockwise फासा Solver",
                semi: "Interactive Painted Cube (n³) & Clockwise Opposite Solver",
                en: "Live Cube Cuts & Clockwise Dice Solver",
              })}
            </h2>
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("cuts")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "cuts"
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              घन कापणे (n×n×n)
            </button>
            <button
              type="button"
              onClick={() => setTab("clockwise")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "clockwise"
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              Clockwise (१ समान अंक)
            </button>
          </div>
        </div>

        {tab === "cuts" ? (
          <div className="space-y-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-slate-700">
                <span>मोठ्या बाजूचे समान भाग (n = मोठी बाजू ÷ लहान बाजू):</span>
                <Badge variant="outline" className="text-[11px] tabular-nums">
                  n = {nSplit} ⇒ एकूण घन = {totalCubes}
                </Badge>
              </div>
              <input
                type="range"
                min={2}
                max={8}
                value={nSplit}
                onChange={(e) => setNSplit(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-extrabold tabular-nums">
              <div className="rounded-xl border border-red-200 bg-red-50 p-2.5 text-red-950">
                <div className="text-[10px] font-bold text-red-700">३ बाजू (कोपरे)</div>
                <div className="text-base">{c3}</div>
              </div>
              <div className="rounded-xl border border-amber-200 bg-amber-50 p-2.5 text-amber-950">
                <div className="text-[10px] font-bold text-amber-700">
                  २ बाजू 12(n−2)
                </div>
                <div className="text-base">{c2}</div>
              </div>
              <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-2.5 text-emerald-950">
                <div className="text-[10px] font-bold text-emerald-700">
                  १ बाजू 6(n−2)²
                </div>
                <div className="text-base">{c1}</div>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-100 p-2.5 text-slate-900">
                <div className="text-[10px] font-bold text-slate-600">
                  ० बाजू (n−2)³
                </div>
                <div className="text-base">{c0}</div>
              </div>
            </div>

            <div className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 font-semibold text-slate-700 tabular-nums">
              बेरीज तपासणी: {c3} + {c2} + {c1} + {c0} = {c3 + c2 + c1 + c0} (= {nSplit}³) •
              किमान १ बाजू रंगलेले = {totalCubes - c0}
            </div>
          </div>
        ) : (
          <div className="space-y-3 text-xs">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
                <div className="font-bold text-slate-800">
                  दोन फाश्यांचा Clockwise क्रम निवडा:
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <label className="space-y-1">
                    <span className="text-[10px] font-bold text-indigo-700">समान अंक</span>
                    <select
                      value={common}
                      onChange={(e) => setCommon(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-600">फासा १ (पुढचा)</span>
                    <select
                      value={v1B}
                      onChange={(e) => setV1B(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-600">फासा १ (तिसरा)</span>
                    <select
                      value={v1C}
                      onChange={(e) => setV1C(Number(e.target.value))}
                      className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                    >
                      {[1, 2, 3, 4, 5, 6].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg border border-indigo-200 bg-indigo-50 px-2 py-1 text-center font-extrabold text-indigo-800">
                    {common} (समान)
                  </div>
                  <select
                    aria-label="Dice 2 second clockwise face"
                    value={v2B}
                    onChange={(e) => setV2B(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                  <select
                    aria-label="Dice 2 third clockwise face"
                    value={v2C}
                    onChange={(e) => setV2C(Number(e.target.value))}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                  >
                    {[1, 2, 3, 4, 5, 6].map((n) => (
                      <option key={n} value={n}>
                        {n}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex flex-col justify-between space-y-2">
                <div className="font-bold text-slate-800">तात्काळ ३ विरुद्ध जोड्या:</div>
                {isValidTwoViews ? (
                  <div className="grid grid-cols-3 gap-1.5 text-center font-extrabold tabular-nums">
                    <div className="rounded-lg border border-indigo-200 bg-white p-2 text-indigo-900">
                      <div className="text-[10px] text-indigo-600">समान ↔ गायब</div>
                      <div>
                        {common} ↔ {missingFace}
                      </div>
                    </div>
                    <div className="rounded-lg border border-emerald-200 bg-white p-2 text-emerald-900">
                      <div className="text-[10px] text-emerald-600">दुसरी जोडी</div>
                      <div>
                        {v1B} ↔ {v2B}
                      </div>
                    </div>
                    <div className="rounded-lg border border-amber-200 bg-white p-2 text-amber-900">
                      <div className="text-[10px] text-amber-600">तिसरी जोडी</div>
                      <div>
                        {v1C} ↔ {v2C}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-lg border border-amber-300 bg-amber-50 p-2 text-amber-900 font-semibold">
                    १ समान अंकाच्या नियमासाठी ५ वेगवेगळे अंक निवडा (उदा. 2→4→3 आणि 2→5→6)!
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function CubesDiceLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={CUBES_DICE_MODULES}
        accentColor="emerald"
      >
        <Card className="border-emerald-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D ठोकळे, उघडलेला फासा (Net) व कापलेला घन लॅब",
                  semi: "Interactive 3D Dice, Open Cube Net & Cut Cube Lab",
                  en: "Interactive 3D Dice, Net & Painted Cube Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <DiceCubeStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <CubesDiceMiniLab />

      <ChapterGameArena deck={CUBES_DICE_GAME_DECK} />
    </div>
  );
}
