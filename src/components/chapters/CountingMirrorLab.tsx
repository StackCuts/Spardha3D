"use client";

import React, { useState } from "react";
import { FlipHorizontal2, Grid3X3 } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { CountingMirror3DStageLoader } from "@/components/three/CountingMirror3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  COUNTING_MIRROR_GAME_DECK,
  COUNTING_MIRROR_MODULES,
} from "@/lib/chapters/counting-mirror";
import { useLanguage } from "@/lib/i18n";

const MIRROR_UNCHANGED = new Set(["A", "H", "I", "M", "O", "T", "U", "V", "W", "X", "Y"]);

function FigureCounterAndReflectionMiniLab() {
  const { t } = useLanguage();
  const [rows, setRows] = useState(3);
  const [cols, setCols] = useState(4);

  // Compute squares in R x C grid
  const minRC = Math.min(rows, cols);
  let squares = 0;
  for (let k = 0; k < minRC; k++) {
    squares += (rows - k) * (cols - k);
  }
  const totalRectangles = ((rows * (rows + 1)) / 2) * ((cols * (cols + 1)) / 2);
  const onlyRectangles = totalRectangles - squares;

  const [sampleWord, setSampleWord] = useState("POLICE");
  const cleanWord = sampleWord.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 10) || "POLICE";
  const reversedLetters = cleanWord.split("").reverse();

  return (
    <Card className="border-emerald-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Grid3X3 className="h-4 w-4 text-emerald-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "R×C चौरस-आयत गणक आणि आरसा अक्षर-क्रम सिम्युलेटर",
                semi: "Interactive R×C Grid Counter & Near-to-Near Mirror Word Tester",
                en: "R×C Grid Square/Rectangle Solver & Mirror Order Tester",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            Instant Proof
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {/* Grid Square vs Rectangle calculator */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <p className="font-bold text-slate-700">
              जाळीचा आकार निवडा (Rows × Columns):
            </p>
            <div className="grid grid-cols-2 gap-2">
              <label className="space-y-1">
                <div className="flex justify-between font-bold text-slate-600">
                  <span>आडव्या रांगा (R)</span>
                  <span className="tabular-nums">{rows}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={6}
                  step={1}
                  value={rows}
                  onChange={(e) => setRows(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer"
                />
              </label>
              <label className="space-y-1">
                <div className="flex justify-between font-bold text-slate-600">
                  <span>उभे स्तंभ (C)</span>
                  <span className="tabular-nums">{cols}</span>
                </div>
                <input
                  type="range"
                  min={2}
                  max={6}
                  step={1}
                  value={cols}
                  onChange={(e) => setCols(Number(e.target.value))}
                  className="w-full accent-sky-700 cursor-pointer"
                />
              </label>
            </div>
            <div className="grid grid-cols-3 gap-1.5 text-center font-extrabold tabular-nums">
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-950">
                चौरस: {squares}
              </div>
              <div className="rounded-lg border border-sky-200 bg-sky-50 p-1.5 text-sky-950">
                एकूण आयत: {totalRectangles}
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-1.5 text-amber-950">
                फक्त आयत: {onlyRectangles}
              </div>
            </div>
          </div>

          {/* Near-to-Near Mirror Word Tester */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-700 inline-flex items-center gap-1">
                <FlipHorizontal2 className="h-3.5 w-3.5 text-sky-700" />
                आरशातील अक्षर क्रम (Near-to-Near):
              </span>
              <div className="flex gap-1">
                {["POLICE", "MPSC", "MATH"].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setSampleWord(preset)}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                      cleanWord === preset
                        ? "bg-sky-700 text-white"
                        : "border border-slate-300 bg-white text-slate-600"
                    }`}
                  >
                    {preset}
                  </button>
                ))}
              </div>
            </div>
            <input
              type="text"
              value={sampleWord}
              onChange={(e) => setSampleWord(e.target.value)}
              maxLength={10}
              aria-label="Mirror test word"
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-center font-extrabold tracking-widest text-slate-900 uppercase"
            />
            <div className="flex items-center justify-center gap-2 rounded-lg border border-sky-200 bg-white px-3 py-2 text-sm font-extrabold">
              <span className="tracking-widest text-slate-800">{cleanWord}</span>
              <span className="h-5 w-0.5 bg-cyan-500" aria-hidden="true" />
              <span className="flex items-center gap-1 tracking-widest text-emerald-700">
                {reversedLetters.map((ch, i) => (
                  <span
                    key={`${ch}-${i}`}
                    className={
                      MIRROR_UNCHANGED.has(ch)
                        ? "rounded bg-emerald-50 px-1 text-emerald-800"
                        : "inline-block scale-x-[-1] rounded bg-amber-50 px-1 text-amber-800"
                    }
                    title={
                      MIRROR_UNCHANGED.has(ch)
                        ? "आरशात सारखे राहणारे अक्षर"
                        : "उलट फिरणारे अक्षर"
                    }
                  >
                    {ch}
                  </span>
                ))}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function CountingMirrorLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={COUNTING_MIRROR_MODULES}
        accentColor="emerald"
      >
        <Card className="border-emerald-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D त्रिकोण स्लायसर व आरसा-पाणी प्रतिबिंब लॅब",
                  semi: "Interactive 3D Triangle Layers & Mirror/Water Reflection Lab",
                  en: "Interactive 3D Counting Figures & Reflection Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <CountingMirror3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <FigureCounterAndReflectionMiniLab />

      <ChapterGameArena deck={COUNTING_MIRROR_GAME_DECK} />
    </div>
  );
}
