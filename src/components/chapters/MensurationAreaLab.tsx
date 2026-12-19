"use client";

import React, { useState } from "react";
import { Box, CircleDot } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { Mensuration3DStageLoader } from "@/components/three/Mensuration3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  MENSURATION_AREA_GAME_DECK,
  MENSURATION_AREA_MODULES,
} from "@/lib/chapters/mensuration-area";
import { useLanguage } from "@/lib/i18n";

function MensurationMiniLab() {
  const { t } = useLanguage();
  const [tab, setTab] = useState<"2d" | "3d">("2d");

  // Mode A: 2D Circle (r=7 scaling) + Outer Border Path
  const [radius, setRadius] = useState(14);
  const [pathW, setPathW] = useState(2);
  const [rectL, setRectL] = useState(20);
  const [rectB, setRectB] = useState(12);

  const piApprox = 22 / 7;
  const circ = +(2 * piApprox * radius).toFixed(2);
  const circleArea = +(piApprox * radius * radius).toFixed(2);
  const semiPeri = +((36 / 7) * radius).toFixed(2);
  const outerPathArea = 2 * pathW * (rectL + rectB + 2 * pathW);

  // Mode B: 3D Solids (Cylinder, Cone, Sphere, Solid Hemisphere)
  const [solidType, setSolidType] = useState<"cyl" | "cone" | "hemi">("cyl");
  const [r3d, setR3d] = useState(7);
  const [h3d, setH3d] = useState(10);

  const cylVol = +(piApprox * r3d * r3d * h3d).toFixed(1);
  const coneVol = +(cylVol / 3).toFixed(1);
  const slantL = +Math.sqrt(r3d * r3d + h3d * h3d).toFixed(2);
  const cylTsa = +(2 * piApprox * r3d * (r3d + h3d)).toFixed(1);
  const hemiVol = +((2 / 3) * piApprox * r3d * r3d * r3d).toFixed(1);
  const hemiTsa = +(3 * piApprox * r3d * r3d).toFixed(1);

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {tab === "2d" ? (
              <CircleDot className="h-4 w-4 text-indigo-700" />
            ) : (
              <Box className="h-4 w-4 text-emerald-700" />
            )}
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह वर्तुळ (r=7 ट्रिक), रस्ता व 3D घनफळ Solver",
                semi: "Interactive 2D Circle/Path & 3D Solid Calculator",
                en: "Live 2D Circle/Path & 3D Volume Calculator",
              })}
            </h2>
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => setTab("2d")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "2d"
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              2D वर्तुळ व रस्ता
            </button>
            <button
              type="button"
              onClick={() => setTab("3d")}
              className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                tab === "3d"
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              3D दंडगोल / शंकू / अर्धगोल
            </button>
          </div>
        </div>

        {tab === "2d" ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <label className="block space-y-1">
                <span className="font-bold text-slate-700">
                  वर्तुळ त्रिज्या r = {radius} cm (k = {(radius / 7).toFixed(1)})
                </span>
                <input
                  type="range"
                  min={7}
                  max={28}
                  step={7}
                  value={radius}
                  onChange={(e) => setRadius(Number(e.target.value))}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
              </label>

              <div className="grid grid-cols-3 gap-2">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">लांबी L ({rectL}m)</span>
                  <input
                    type="number"
                    min={5}
                    max={60}
                    value={rectL}
                    onChange={(e) => setRectL(Math.max(5, Number(e.target.value) || 5))}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">रुंदी B ({rectB}m)</span>
                  <input
                    type="number"
                    min={4}
                    max={50}
                    value={rectB}
                    onChange={(e) => setRectB(Math.max(4, Number(e.target.value) || 4))}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                  />
                </label>
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">रस्ता w ({pathW}m)</span>
                  <input
                    type="number"
                    min={1}
                    max={10}
                    value={pathW}
                    onChange={(e) => setPathW(Math.max(1, Number(e.target.value) || 1))}
                    className="w-full rounded-lg border border-slate-300 bg-white px-2 py-1 font-bold"
                  />
                </label>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 tabular-nums">
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg border border-indigo-200 bg-white p-2">
                  <div className="text-[10px] font-bold text-indigo-700">परीघ (44k)</div>
                  <div className="text-base font-black text-indigo-950">{circ}</div>
                </div>
                <div className="rounded-lg border border-emerald-200 bg-white p-2">
                  <div className="text-[10px] font-bold text-emerald-700">क्षेत्रफळ (154k²)</div>
                  <div className="text-base font-black text-emerald-950">{circleArea}</div>
                </div>
                <div className="rounded-lg border border-amber-200 bg-white p-2">
                  <div className="text-[10px] font-bold text-amber-700">अर्धवर्तुळ (36r/7)</div>
                  <div className="text-base font-black text-amber-950">{semiPeri}</div>
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700">
                बाहेरील रस्ता 2w(L+B+2w) = 2×{pathW}×({rectL}+{rectB}+{2 * pathW}) = {outerPathArea} m²
              </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2.5">
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "cyl", label: "दंडगोल (Cylinder)" },
                    { id: "cone", label: "शंकू (Cone)" },
                    { id: "hemi", label: "भरीव अर्धगोल (3πr²)" },
                  ] as const
                ).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setSolidType(s.id)}
                    className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                      solidType === s.id
                        ? "bg-emerald-700 text-white"
                        : "border border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    {s.label}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="space-y-1">
                  <span className="font-bold text-slate-700">त्रिज्या r ({r3d} cm)</span>
                  <input
                    type="range"
                    min={7}
                    max={21}
                    step={7}
                    value={r3d}
                    onChange={(e) => setR3d(Number(e.target.value))}
                    className="w-full accent-emerald-700 cursor-pointer"
                  />
                </label>
                {solidType !== "hemi" && (
                  <label className="space-y-1">
                    <span className="font-bold text-slate-700">उंची h ({h3d} cm)</span>
                    <input
                      type="range"
                      min={3}
                      max={24}
                      value={h3d}
                      onChange={(e) => setH3d(Number(e.target.value))}
                      className="w-full accent-indigo-700 cursor-pointer"
                    />
                  </label>
                )}
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 tabular-nums">
              <div className="grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-emerald-200 bg-white p-2 text-center">
                  <div className="text-[11px] font-bold text-emerald-700">घनफळ (Volume)</div>
                  <div className="text-xl font-black text-emerald-950">
                    {solidType === "cyl" ? cylVol : solidType === "cone" ? coneVol : hemiVol} cm³
                  </div>
                </div>
                <div className="rounded-lg border border-indigo-200 bg-white p-2 text-center">
                  <div className="text-[11px] font-bold text-indigo-700">
                    {solidType === "cyl"
                      ? "एकूण पृष्ठफळ 2πr(r+h)"
                      : solidType === "cone"
                        ? "तिरकस उंची √(r²+h²)"
                        : "एकूण पृष्ठफळ 3πr²"}
                  </div>
                  <div className="text-xl font-black text-indigo-950">
                    {solidType === "cyl"
                      ? `${cylTsa} cm²`
                      : solidType === "cone"
                        ? `${slantL} cm`
                        : `${hemiTsa} cm²`}
                  </div>
                </div>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-semibold text-slate-700">
                {solidType === "hemi"
                  ? `भरीव अर्धगोल: वक्रपृष्ठ 2πr² + तळ πr² = 3πr² = ${hemiTsa} cm²`
                  : `तुलना: समान r=${r3d}, h=${h3d} साठी दंडगोल (${cylVol}) = 3 × शंकू (${coneVol})`}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function MensurationAreaLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={MENSURATION_AREA_MODULES}
        accentColor="indigo"
      >
        <Card className="border-indigo-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D वर्तुळ रस्ता, दंडगोल-शंकू (3:1) व घन-इष्टिकाचिती लॅब",
                  semi: "Interactive 3D Paths, Cylinder:Cone (3:1) & Solids Lab",
                  en: "Interactive 3D Mensuration & Solids Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <Mensuration3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <MensurationMiniLab />

      <ChapterGameArena deck={MENSURATION_AREA_GAME_DECK} />
    </div>
  );
}
