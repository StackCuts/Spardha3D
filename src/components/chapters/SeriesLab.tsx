"use client";

import React, { useState } from "react";
import { ListOrdered, Sparkles } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { Series3DStageLoader } from "@/components/three/Series3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import { SERIES_GAME_DECK, SERIES_MODULES } from "@/lib/chapters/series";
import { useLanguage } from "@/lib/i18n";

const SEQUENCE_PRESETS = [
  { label: "3, 7, 13, 21, 31", value: "3, 7, 13, 21, 31" },
  { label: "2, 6, 12, 20, 30", value: "2, 6, 12, 20, 30" },
  { label: "0, 6, 24, 60, 120", value: "0, 6, 24, 60, 120" },
];

const CYCLIC_PRESETS = [
  { label: "a_ca_cab_ab_ (3×4)", pattern: "a_ca_cab_ab_", blockSize: 3 },
  { label: "a_bbaa_ba_bb (4×3)", pattern: "a_bbaa_ba_bb", blockSize: 4 },
  { label: "pq_s_qrsp_rs (4×3)", pattern: "pq_s_qrsp_rs", blockSize: 4 },
];

function SeriesLadderAndRhythmMiniLab() {
  const { t } = useLanguage();
  const [seqInput, setSeqInput] = useState("3, 7, 13, 21, 31");
  const [cyclicIdx, setCyclicIdx] = useState(0);

  const parsedTerms = seqInput
    .split(/[,\s]+/)
    .map((s) => Number(s.trim()))
    .filter((n) => Number.isFinite(n))
    .slice(0, 7);

  const validTerms = parsedTerms.length >= 3 ? parsedTerms : [3, 7, 13, 21, 31];
  const d1 = validTerms.slice(1).map((v, i) => v - validTerms[i]);
  const d2 = d1.slice(1).map((v, i) => v - d1[i]);
  const isD1Const = d1.length > 0 && d1.every((v) => v === d1[0]);
  const isD2Const = d2.length > 0 && d2.every((v) => v === d2[0]);

  let predictedNext: number | null = null;
  let ruleLabel = "गॅप तपासा";
  if (isD1Const) {
    predictedNext = validTerms[validTerms.length - 1] + d1[0];
    ruleLabel = `Δ₁ स्थिर (+${d1[0]})`;
  } else if (isD2Const) {
    const nextD1 = d1[d1.length - 1] + d2[0];
    predictedNext = validTerms[validTerms.length - 1] + nextD1;
    ruleLabel = `Δ₂ स्थिर (${d2[0] >= 0 ? `+${d2[0]}` : d2[0]}) ⇒ पुढील Δ₁ = ${nextD1 >= 0 ? `+${nextD1}` : nextD1}`;
  } else if (validTerms.length >= 4) {
    const d3 = d2.slice(1).map((v, i) => v - d2[i]);
    const isD3Const = d3.length > 0 && d3.every((v) => v === d3[0]);
    if (isD3Const) {
      const nextD2 = d2[d2.length - 1] + d3[0];
      const nextD1 = d1[d1.length - 1] + nextD2;
      predictedNext = validTerms[validTerms.length - 1] + nextD1;
      ruleLabel = `Δ₃ स्थिर (${d3[0] >= 0 ? `+${d3[0]}` : d3[0]})`;
    }
  }

  const activeCyclic = CYCLIC_PRESETS[cyclicIdx] ?? CYCLIC_PRESETS[0];
  const rawChars = activeCyclic.pattern.split("");
  const blocks: string[][] = [];
  for (let i = 0; i < rawChars.length; i += activeCyclic.blockSize) {
    blocks.push(rawChars.slice(i, i + activeCyclic.blockSize));
  }
  const solvedTemplate = Array.from({ length: activeCyclic.blockSize }, (_, col) => {
    for (const blk of blocks) {
      if (blk[col] && blk[col] !== "_") return blk[col];
    }
    return "?";
  });
  const blanksFill = blocks
    .flatMap((blk) =>
      blk.map((ch, col) => (ch === "_" ? solvedTemplate[col] : null)).filter(Boolean),
    )
    .join("");

  return (
    <Card className="border-emerald-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <ListOrdered className="h-4 w-4 text-emerald-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह पायरी कॅल्क्युलेटर (Δ₁ / Δ₂) व लयबद्ध गट स्लायसर",
                semi: "Live Δ₁/Δ₂ Difference Solver & Cyclic Block Slicer",
                en: "Interactive Difference Ladder & Cyclic Series Lab",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            70% Exam Solver
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="font-bold text-slate-700">मालिका टाका:</span>
              <div className="flex flex-wrap gap-1">
                {SEQUENCE_PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setSeqInput(p.value)}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                      seqInput === p.value
                        ? "bg-emerald-700 text-white"
                        : "border border-slate-300 bg-white text-slate-600"
                    }`}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <input
              type="text"
              value={seqInput}
              onChange={(e) => setSeqInput(e.target.value)}
              aria-label="Number series analyzer input"
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-center font-extrabold text-slate-900 tabular-nums"
            />
            <div className="space-y-1 rounded-lg border border-slate-200 bg-white p-2 tabular-nums">
              <div className="text-slate-700">
                <span className="font-bold text-indigo-700">Δ₁ फरक:</span>{" "}
                {d1.map((x) => (x >= 0 ? `+${x}` : `${x}`)).join(", ")}
              </div>
              {d2.length > 0 && (
                <div className="text-slate-700">
                  <span className="font-bold text-emerald-700">Δ₂ फरक:</span>{" "}
                  {d2.map((x) => (x >= 0 ? `+${x}` : `${x}`)).join(", ")}
                </div>
              )}
              <div className="font-extrabold text-amber-800">
                {predictedNext !== null
                  ? `${ruleLabel} → पुढील पद = ${predictedNext}`
                  : "× किंवा मूळ संख्या पॅटर्न तपासा"}
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <div className="flex flex-wrap items-center justify-between gap-1.5">
              <span className="font-bold text-slate-700 inline-flex items-center gap-1">
                <Sparkles className="h-3.5 w-3.5 text-indigo-700" />
                लयबद्ध गट (N={rawChars.length}):
              </span>
              <div className="flex flex-wrap gap-1">
                {CYCLIC_PRESETS.map((c, idx) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={() => setCyclicIdx(idx)}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                      cyclicIdx === idx
                        ? "bg-indigo-700 text-white"
                        : "border border-slate-300 bg-white text-slate-600"
                    }`}
                  >
                    गट {idx + 1}
                  </button>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap justify-center gap-1.5 rounded-lg border border-slate-200 bg-white p-2 font-mono font-extrabold text-slate-900">
              {blocks.map((blk, bIdx) => (
                <span
                  key={`blk-${bIdx}`}
                  className="rounded border border-indigo-200 bg-indigo-50 px-2 py-0.5"
                >
                  {blk.join("")}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-center font-extrabold">
              <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-1.5 text-indigo-950">
                मूळ गट: {solvedTemplate.join("")}
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-950">
                रिकाम्या जागा: {blanksFill}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function SeriesLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={SERIES_MODULES}
        accentColor="emerald"
      >
        <Card className="border-emerald-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D पायरी पद्धत (Δ₁/Δ₂) व वर्ग-घन टॉवर लॅब",
                  semi: "Interactive 3D Difference Ladder & Power Tower Lab",
                  en: "Interactive 3D Series Visualization Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <Series3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <SeriesLadderAndRhythmMiniLab />

      <ChapterGameArena deck={SERIES_GAME_DECK} />
    </div>
  );
}
