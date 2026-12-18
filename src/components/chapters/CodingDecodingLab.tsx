"use client";

import React, { useState } from "react";
import { Binary, KeyRound } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { CodingDecoding3DStageLoader } from "@/components/three/CodingDecoding3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  CODING_DECODING_GAME_DECK,
  CODING_DECODING_MODULES,
} from "@/lib/chapters/coding-decoding";
import { useLanguage } from "@/lib/i18n";

function AlphabetSumAndOppositeMiniLab() {
  const { t } = useLanguage();
  const [wordInput, setWordInput] = useState("POLICE");
  const [shift, setShift] = useState(2);

  const cleanWord = wordInput.toUpperCase().replace(/[^A-Z]/g, "").slice(0, 8) || "CAT";
  const letters = cleanWord.split("").map((ch) => {
    const pos = ch.charCodeAt(0) - 64;
    const oppPos = 27 - pos;
    const oppChar = String.fromCharCode(64 + oppPos);
    const shiftedChar = String.fromCharCode(65 + ((pos - 1 + shift + 26) % 26));
    return { ch, pos, oppPos, oppChar, shiftedChar };
  });

  const directSum = letters.reduce((acc, item) => acc + item.pos, 0);
  const oppSum = letters.reduce((acc, item) => acc + item.oppPos, 0);
  const shiftedWord = letters.map((l) => l.shiftedChar).join("");
  const oppWord = letters.map((l) => l.oppChar).join("");

  return (
    <Card className="border-emerald-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-emerald-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह शब्द-अंक बेरीज (Direct / Opposite 27) व शिफ्ट टेस्टर",
                semi: "Interactive Word Rank Sum (Direct vs Sum=27) & Shift Decoder",
                en: "Live Word-to-Number, Opposite & Shift Tester",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            EJOTY Check
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="font-bold text-slate-700 inline-flex items-center gap-1">
                <Binary className="h-3.5 w-3.5 text-emerald-700" />
                शब्द टाका:
              </span>
              <div className="flex gap-1">
                {["CAT", "PEN", "MPSC", "POLICE"].map((preset) => (
                  <button
                    key={preset}
                    type="button"
                    onClick={() => setWordInput(preset)}
                    className={`rounded px-1.5 py-0.5 text-[10px] font-bold cursor-pointer ${
                      cleanWord === preset
                        ? "bg-emerald-700 text-white"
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
              value={wordInput}
              onChange={(e) => setWordInput(e.target.value)}
              maxLength={8}
              aria-label="Word coding tester"
              className="w-full rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-center font-extrabold tracking-widest text-slate-900 uppercase"
            />
            <div className="flex flex-wrap justify-center gap-1.5">
              {letters.map((item, idx) => (
                <div
                  key={`${item.ch}-${idx}`}
                  className="rounded-lg border border-slate-200 bg-white px-2 py-1 text-center tabular-nums"
                >
                  <div className="font-extrabold text-slate-900">{item.ch}</div>
                  <div className="text-[10px] font-bold text-indigo-700">{item.pos}</div>
                  <div className="text-[10px] font-semibold text-emerald-700">
                    ↔{item.oppChar}({item.oppPos})
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <label className="block space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>शिफ्ट नियम (Shift k)</span>
                <span className="text-indigo-700 tabular-nums">
                  {shift >= 0 ? `+${shift}` : shift} → {shiftedWord}
                </span>
              </div>
              <input
                type="range"
                min={-3}
                max={5}
                step={1}
                value={shift}
                onChange={(e) => setShift(Number(e.target.value))}
                className="w-full accent-indigo-700 cursor-pointer"
              />
            </label>
            <div className="grid grid-cols-3 gap-1.5 text-center font-extrabold tabular-nums">
              <div className="rounded-lg border border-indigo-200 bg-indigo-50 p-1.5 text-indigo-950">
                सरळ बेरीज: {directSum}
              </div>
              <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-1.5 text-emerald-950">
                विरुद्ध बेरीज: {oppSum}
              </div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-1.5 text-amber-950">
                विरुद्ध: {oppWord}
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function CodingDecodingLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={CODING_DECODING_MODULES}
        accentColor="emerald"
      >
        <Card className="border-emerald-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D EJOTY पाढे व विरुद्ध अक्षरे (बेरीज २७) लॅब",
                  semi: "Interactive 3D EJOTY Shift & Opposite Pair Lab",
                  en: "Interactive 3D Coding-Decoding Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <CodingDecoding3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <AlphabetSumAndOppositeMiniLab />

      <ChapterGameArena deck={CODING_DECODING_GAME_DECK} />
    </div>
  );
}
