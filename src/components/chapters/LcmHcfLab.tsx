"use client";

import React, { useState } from "react";
import { BellRing, DivideSquare } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { LcmHcf3DStageLoader } from "@/components/three/LcmHcf3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import { LCM_HCF_GAME_DECK, LCM_HCF_MODULES } from "@/lib/chapters/lcm-hcf";
import { useLanguage } from "@/lib/i18n";

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return (a * b) / gcd(a, b);
}

function LcmHcfMiniLab() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"numbers" | "fractions">("numbers");

  // Mode A: 2/3 Numbers LCM + HCF + Remainder + Tiles
  const [numA, setNumA] = useState(24);
  const [numB, setNumB] = useState(36);
  const [useThird, setUseThird] = useState(false);
  const [numC, setNumC] = useState(48);
  const [remR, setRemR] = useState(3);

  const curHcf = useThird ? gcd(gcd(numA, numB), numC) : gcd(numA, numB);
  const curLcm = useThird ? lcm(lcm(numA, numB), numC) : lcm(numA, numB);
  const tileCount = !useThird ? (numA / curHcf) * (numB / curHcf) : null;

  // Mode B: Fraction LCM & HCF
  const [fN1, setFN1] = useState(2);
  const [fD1, setFD1] = useState(3);
  const [fN2, setFN2] = useState(4);
  const [fD2, setFD2] = useState(9);

  // Reduce each input fraction first
  const g1 = gcd(fN1, fD1);
  const rN1 = fN1 / g1;
  const rD1 = fD1 / g1;
  const g2 = gcd(fN2, fD2);
  const rN2 = fN2 / g2;
  const rD2 = fD2 / g2;

  const fracLcmN = lcm(rN1, rN2);
  const fracLcmD = gcd(rD1, rD2);
  const fracHcfN = gcd(rN1, rN2);
  const fracHcfD = lcm(rD1, rD2);

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {tab === "numbers" ? (
              <BellRing className="h-4 w-4 text-indigo-700" />
            ) : (
              <DivideSquare className="h-4 w-4 text-emerald-700" />
            )}
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह LCM–HCF, बाकी व अपूर्णांक ल.सा.वी./म.सा.वी. Solver",
                semi: "Interactive LCM–HCF, Remainder & Fraction Solver",
                en: "Live LCM, HCF, Remainder & Fraction Solver",
              })}
            </h2>
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("numbers")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "numbers"
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              संख्या LCM / HCF / फरशा
            </button>
            <button
              type="button"
              onClick={() => setTab("fractions")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "fractions"
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              अपूर्णांकांचा LCM / HCF
            </button>
          </div>
        </div>

        {tab === "numbers" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">संख्या A ({numA})</span>
                  <input
                    type="range"
                    min={2}
                    max={60}
                    value={numA}
                    onChange={(e) => setNumA(Number(e.target.value))}
                    className="w-full accent-indigo-700 cursor-pointer"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">संख्या B ({numB})</span>
                  <input
                    type="range"
                    min={2}
                    max={60}
                    value={numB}
                    onChange={(e) => setNumB(Number(e.target.value))}
                    className="w-full accent-sky-700 cursor-pointer"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3 items-center">
                <label className="flex items-center gap-2 font-bold text-slate-700 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={useThird}
                    onChange={(e) => setUseThird(e.target.checked)}
                    className="h-4 w-4 accent-indigo-700"
                  />
                  तिसरी संख्या C ({useThird ? numC : "बंद"})
                </label>
                {useThird ? (
                  <input
                    type="range"
                    min={2}
                    max={60}
                    value={numC}
                    onChange={(e) => setNumC(Number(e.target.value))}
                    className="w-full accent-emerald-700 cursor-pointer"
                  />
                ) : (
                  <label className="space-y-1">
                    <span className="font-bold text-slate-700">बाकी r ({remR})</span>
                    <input
                      type="range"
                      min={0}
                      max={9}
                      value={remR}
                      onChange={(e) => setRemR(Number(e.target.value))}
                      className="w-full accent-amber-600 cursor-pointer"
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 tabular-nums">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-indigo-200 bg-white p-2 text-center">
                  <div className="text-[11px] font-bold text-indigo-700">म.सा.वी. (HCF)</div>
                  <div className="text-xl font-black text-indigo-950">{curHcf}</div>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-white p-2 text-center">
                  <div className="text-[11px] font-bold text-emerald-700">ल.सा.वी. (LCM)</div>
                  <div className="text-xl font-black text-emerald-950">{curLcm}</div>
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700">
                {!useThird && tileCount !== null
                  ? `तपासणी: ${numA}×${numB} = ${numA * numB} = ${curHcf}×${curLcm} | फरशा: ${tileCount} | बाकी ${remR} साठी: ${curLcm + remR}`
                  : `३ संख्यांसाठी LCM(${numA},${numB},${numC}) = ${curLcm}, HCF = ${curHcf}`}
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">अपूर्णांक १: {fN1}/{fD1}</span>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={fN1}
                      onChange={(e) => setFN1(Math.max(1, Number(e.target.value) || 1))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                    />
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={fD1}
                      onChange={(e) => setFD1(Math.max(1, Number(e.target.value) || 1))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                    />
                  </div>
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">अपूर्णांक २: {fN2}/{fD2}</span>
                  <div className="flex gap-2">
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={fN2}
                      onChange={(e) => setFN2(Math.max(1, Number(e.target.value) || 1))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                    />
                    <input
                      type="number"
                      min={1}
                      max={30}
                      value={fD2}
                      onChange={(e) => setFD2(Math.max(1, Number(e.target.value) || 1))}
                      className="w-1/2 rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                    />
                  </div>
                </label>
              </div>
              <p className="font-semibold text-slate-600 tabular-nums">
                संक्षिप्त रूप: {rN1}/{rD1} आणि {rN2}/{rD2}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 tabular-nums">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-emerald-200 bg-white p-2 text-center">
                  <div className="text-[11px] font-bold text-emerald-700">अपूर्णांकांचा LCM</div>
                  <div className="text-xl font-black text-emerald-950">
                    {fracLcmN}/{fracLcmD}
                  </div>
                </div>
                <div className="rounded-lg border border-indigo-200 bg-white p-2 text-center">
                  <div className="text-[11px] font-bold text-indigo-700">अपूर्णांकांचा HCF</div>
                  <div className="text-xl font-black text-indigo-950">
                    {fracHcfN}/{fracHcfD}
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700">
                LCM = LCM({rN1},{rN2})/HCF({rD1},{rD2}) = {fracLcmN}/{fracLcmD} | HCF = {fracHcfN}/{fracHcfD}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function LcmHcfLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={LCM_HCF_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D घंटा एकत्रीकरण (LCM), चौरस फरशा (HCF) व समतोल लॅब",
                  semi: "Interactive 3D Sync Rings (LCM) & Square Tiles (HCF) Lab",
                  en: "Interactive 3D LCM & HCF Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <LcmHcf3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <LcmHcfMiniLab />

      <ChapterGameArena deck={LCM_HCF_GAME_DECK} />
    </div>
  );
}
