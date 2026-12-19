"use client";

import React, { useState } from "react";
import { Calculator, Zap } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { FoundationMath3DStageLoader } from "@/components/three/FoundationMath3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  FOUNDATION_MATH_GAME_DECK,
  FOUNDATION_MATH_MODULES,
} from "@/lib/chapters/foundation-math";
import { useLanguage } from "@/lib/i18n";

const VBODMAS_CASES = [
  {
    id: "div-mul",
    expr: "60 ÷ 5 × 2 + 4",
    steps: [
      "१) ÷ आणि × डावीकडून उजवीकडे: 60 ÷ 5 = 12",
      "२) 12 × 2 = 24",
      "३) 24 + 4 = 28 ✓",
    ],
    trap: "चुकीचे: आधी 5×2=10 करून 60÷10 = 6 काढणे (टाळा!).",
  },
  {
    id: "of-div",
    expr: "24 ÷ 4 चे (Of) 3 + 5",
    steps: [
      "१) आधी ‘चे’ (Of) सोडवा: 4 × 3 = 12",
      "२) नंतर भागाकार: 24 ÷ 12 = 2",
      "३) 2 + 5 = 7 ✓",
    ],
    trap: "चुकीचे: आधी 24÷4=6 करून 6×3=18 काढणे (टाळा!).",
  },
  {
    id: "bar-neg",
    expr: "15 − [8 − (5 − bar(3 − 1))]",
    steps: [
      "१) आधी रेषा कंस (Bar): 3 − 1 = 2",
      "२) () कंस: 5 − 2 = 3 ⇒ [] कंस: 8 − 3 = 5",
      "३) शेवट: 15 − 5 = 10 ✓",
    ],
    trap: "चुकीचे: रेषा कंसाबाहेरील वजा चिन्ह आत नेऊन −3−1 = −4 मानणे!",
  },
] as const;

function FoundationInteractiveLab() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"div" | "speed">("div");

  // Mode 1: Divisibility Tester (preserves 4572 & 1331 quick buttons + adds 9-cancel & ÷6, ÷8)
  const [rawNum, setRawNum] = useState("4572");
  const cleanDigits = rawNum.replace(/\D/g, "").slice(0, 8) || "0";
  const num = Number(cleanDigits);
  const digitList = cleanDigits.split("").map(Number);
  const digitSum = digitList.reduce((acc, d) => acc + d, 0);

  let altOdd = 0;
  let altEven = 0;
  digitList.forEach((d, idx) => {
    if (idx % 2 === 0) altOdd += d;
    else altEven += d;
  });
  const diff11 = Math.abs(altOdd - altEven);

  const checks = [
    { d: 2, ok: num % 2 === 0, reason: "शेवटचा अंक सम (0,2,4,6,8)" },
    { d: 3, ok: digitSum % 3 === 0, reason: `अंकांची बेरीज = ${digitSum} (÷3)` },
    {
      d: 4,
      ok: num % 4 === 0,
      reason: `शेवटचे २ अंक = ${cleanDigits.slice(-2)} (÷4)`,
    },
    { d: 5, ok: num % 5 === 0, reason: "शेवटचा अंक 0 किंवा 5" },
    {
      d: 6,
      ok: num % 2 === 0 && digitSum % 3 === 0,
      reason: "२ आणि ३ दोन्ही ने भाग जातो",
    },
    {
      d: 8,
      ok: num % 8 === 0,
      reason: `शेवटचे ३ अंक = ${cleanDigits.slice(-3)} (÷8)`,
    },
    { d: 9, ok: digitSum % 9 === 0, reason: `अंकांची बेरीज = ${digitSum} (÷9)` },
    {
      d: 11,
      ok: diff11 % 11 === 0,
      reason: `पर्यायी फरक |${altOdd}−${altEven}| = ${diff11}`,
    },
  ];

  // Mode 2: Squares, Cubes, ×11 & VBODMAS Simulator
  const [baseN, setBaseN] = useState(47);
  const [vbCaseId, setVbCaseId] = useState<"div-mul" | "of-div" | "bar-neg">(
    "div-mul",
  );
  const activeVb =
    VBODMAS_CASES.find((c) => c.id === vbCaseId) ?? VBODMAS_CASES[0];

  const sqTrickNote =
    baseN % 10 === 5
      ? `${Math.floor(baseN / 10)}×${Math.floor(baseN / 10) + 1} | 25 = ${baseN * baseN}`
      : baseN >= 30 && baseN <= 70
        ? `(25${baseN - 50 >= 0 ? `+${baseN - 50}` : baseN - 50}) | ${(baseN - 50) ** 2 < 10 ? `0${(baseN - 50) ** 2}` : (baseN - 50) ** 2} = ${baseN * baseN}`
        : `${baseN}² = ${baseN * baseN}`;

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {tab === "div" ? (
              <Calculator className="h-4 w-4 text-indigo-700" />
            ) : (
              <Zap className="h-4 w-4 text-emerald-700" />
            )}
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह विभाज्यता कसोटी व वर्ग-घन-VBODMAS लॅब",
                semi: "Interactive Divisibility, Squares & VBODMAS Lab",
                en: "Live Divisibility Tester & Speed Math Lab",
              })}
            </h2>
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("div")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "div"
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              विभाज्यता कसोटी (÷2..11)
            </button>
            <button
              type="button"
              onClick={() => setTab("speed")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "speed"
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              वर्ग-घन ×11 &amp; VBODMAS
            </button>
          </div>
        </div>

        {tab === "div" ? (
          <div className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <input
                type="text"
                inputMode="numeric"
                value={rawNum}
                onChange={(e) => setRawNum(e.target.value)}
                placeholder="उदा. 4572"
                className="min-w-[140px] flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setRawNum("1331")}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                1331
              </button>
              <button
                type="button"
                onClick={() => setRawNum("4572")}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                4572
              </button>
              <button
                type="button"
                onClick={() => setRawNum("7272")}
                className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                7272
              </button>
              <Badge variant="outline" className="text-[10px]">
                अंक बेरीज = {digitSum}
              </Badge>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {checks.map((item) => (
                <div
                  key={item.d}
                  className={`rounded-xl border p-2.5 text-xs ${
                    item.ok
                      ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                      : "border-slate-200 bg-slate-50 text-slate-500"
                  }`}
                >
                  <div className="flex items-center justify-between font-extrabold">
                    <span>÷ {item.d}</span>
                    <span>{item.ok ? "✓ होय" : "✗ नाही"}</span>
                  </div>
                  <p className="mt-0.5 text-[10px] leading-snug">
                    {item.reason}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-700">
                  संख्या n निवडा: <strong className="text-indigo-700">{baseN}</strong>
                </span>
                <div className="flex gap-1">
                  {[12, 47, 75].map((preset) => (
                    <button
                      key={preset}
                      type="button"
                      onClick={() => setBaseN(preset)}
                      className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-bold text-slate-700 cursor-pointer"
                    >
                      {preset}
                    </button>
                  ))}
                </div>
              </div>
              <input
                type="range"
                min={2}
                max={99}
                value={baseN}
                onChange={(e) => setBaseN(Number(e.target.value))}
                className="w-full accent-indigo-700"
              />
              <div className="rounded-lg border border-indigo-200 bg-white p-2.5 space-y-1">
                <p className="font-extrabold text-indigo-900">
                  वर्ग (n²): {baseN * baseN}{" "}
                  <span className="font-semibold text-slate-600">
                    ({sqTrickNote})
                  </span>
                </p>
                <p className="font-bold text-emerald-800">
                  घन (n³): {(baseN * baseN * baseN).toLocaleString("en-IN")}
                </p>
                <p className="font-bold text-slate-800">
                  ×11 ट्रिक ({baseN} × 11): {baseN * 11}
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 space-y-2">
              <div className="flex flex-wrap gap-1.5">
                {VBODMAS_CASES.map((c) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => setVbCaseId(c.id)}
                    className={`rounded-lg px-2 py-1 text-[10px] font-extrabold cursor-pointer ${
                      vbCaseId === c.id
                        ? "bg-emerald-700 text-white"
                        : "border border-emerald-200 bg-white text-emerald-900"
                    }`}
                  >
                    {c.id === "div-mul"
                      ? "÷ व × क्रम"
                      : c.id === "of-div"
                        ? "‘चे’ (Of) सापळा"
                        : "रेषा कंस (Bar)"}
                  </button>
                ))}
              </div>
              <p className="font-extrabold text-slate-900">{activeVb.expr}</p>
              <ul className="space-y-0.5 text-[11px] font-semibold text-slate-800">
                {activeVb.steps.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ul>
              <p className="rounded-md bg-amber-100/80 px-2 py-1 text-[10px] font-bold text-amber-950">
                {activeVb.trap}
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function FoundationMathLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={FOUNDATION_MATH_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D कसोटी टॉवर, VBODMAS पिरॅमिड व वर्ग-घन लॅब",
                  semi: "Interactive 3D Divisibility, VBODMAS & Square-Cube Lab",
                  en: "Interactive 3D Foundation Math Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <FoundationMath3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <FoundationInteractiveLab />

      <ChapterGameArena deck={FOUNDATION_MATH_GAME_DECK} />
    </div>
  );
}
