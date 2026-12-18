"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Beaker, Briefcase } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface RatioMixture3DStageProps {
  compact?: boolean;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function GlassBeakerMesh({
  position,
  milkVol,
  waterVol,
  maxCapacity,
  radius = 0.56,
}: {
  position: [number, number, number];
  milkVol: number;
  waterVol: number;
  maxCapacity: number;
  radius?: number;
}) {
  const vesselHeight = 2.2;
  const milkH = Math.max(0.001, (milkVol / maxCapacity) * (vesselHeight - 0.12));
  const waterH = Math.max(0.001, (waterVol / maxCapacity) * (vesselHeight - 0.12));

  return (
    <group position={position}>
      {/* Base disk */}
      <mesh position={[0, 0.04, 0]}>
        <cylinderGeometry args={[radius + 0.06, radius + 0.08, 0.08, 32]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>

      {/* Milk liquid layer (bottom — warm cream/gold) */}
      {milkVol > 0.01 && (
        <mesh position={[0, 0.08 + milkH / 2, 0]}>
          <cylinderGeometry args={[radius - 0.04, radius - 0.04, milkH, 32]} />
          <meshStandardMaterial color="#fcd34d" roughness={0.28} />
        </mesh>
      )}

      {/* Water liquid layer (top — cyan blue) */}
      {waterVol > 0.01 && (
        <mesh position={[0, 0.08 + (milkVol > 0.01 ? milkH : 0) + waterH / 2, 0]}>
          <cylinderGeometry args={[radius - 0.04, radius - 0.04, waterH, 32]} />
          <meshStandardMaterial color="#0ea5e9" roughness={0.2} transparent opacity={0.86} />
        </mesh>
      )}

      {/* Outer translucent glass cylinder */}
      <mesh position={[0, 0.08 + vesselHeight / 2, 0]}>
        <cylinderGeometry args={[radius, radius, vesselHeight, 32, 1, true]} />
        <meshStandardMaterial
          color="#cbd5e1"
          transparent
          opacity={0.24}
          roughness={0.12}
          depthWrite={false}
        />
      </mesh>

      {/* Top glass rim */}
      <mesh position={[0, 0.08 + vesselHeight, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[radius, 0.025, 12, 32]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.3} />
      </mesh>
    </group>
  );
}

function MixtureBeakersScene({
  mixMode,
  addedWater,
  replacements,
}: {
  mixMode: "addWater" | "replace";
  addedWater: number;
  replacements: 1 | 2 | 3;
}) {
  const maxCap = mixMode === "addWater" ? 75 : 45;

  const leftData =
    mixMode === "addWater"
      ? { milk: 36, water: 9 }
      : { milk: 40, water: 0 };

  const middleData =
    mixMode === "addWater"
      ? { milk: 0, water: Math.max(0.5, addedWater) }
      : { milk: 0, water: 4 * replacements };

  const rightData =
    mixMode === "addWater"
      ? { milk: 36, water: 9 + addedWater }
      : (() => {
          const milkLeft = Number((40 * Math.pow(1 - 4 / 40, replacements)).toFixed(2));
          return { milk: milkLeft, water: Number((40 - milkLeft).toFixed(2)) };
        })();

  return (
    <group position={[0, -1.1, 0]}>
      {/* Base bench */}
      <mesh position={[0, -0.06, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.12, 2.0]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* Beaker A: Original Mixture */}
      <GlassBeakerMesh
        position={[-1.45, 0, 0]}
        milkVol={leftData.milk}
        waterVol={leftData.water}
        maxCapacity={maxCap}
        radius={0.48}
      />

      {/* Beaker B: Added Water / Removed steps */}
      <GlassBeakerMesh
        position={[0, 0, 0]}
        milkVol={middleData.milk}
        waterVol={middleData.water}
        maxCapacity={maxCap}
        radius={0.38}
      />

      {/* Beaker C: Final Mixture Result */}
      <GlassBeakerMesh
        position={[1.4, 0, 0]}
        milkVol={rightData.milk}
        waterVol={rightData.water}
        maxCapacity={maxCap}
        radius={0.56}
      />
    </group>
  );
}

function PartnershipPillarsScene({
  capA,
  monthsA,
  capB,
  monthsB,
  capC,
  monthsC,
}: {
  capA: number;
  monthsA: number;
  capB: number;
  monthsB: number;
  capC: number;
  monthsC: number;
}) {
  const ctA = capA * monthsA;
  const ctB = capB * monthsB;
  const ctC = capC * monthsC;
  const maxCt = Math.max(12000, ctA, ctB, ctC);
  const scaleY = 2.1 / maxCt;

  const pillars = [
    { id: "A", x: ctC > 0 ? -1.35 : -0.85, ct: ctA, cap: capA, months: monthsA, color: "#4f46e5" },
    { id: "B", x: ctC > 0 ? 0 : 0.85, ct: ctB, cap: capB, months: monthsB, color: "#059669" },
    ...(ctC > 0 ? [{ id: "C", x: 1.35, ct: ctC, cap: capC, months: monthsC, color: "#d97706" }] : []),
  ];

  return (
    <group position={[0, -1.08, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {pillars.map((p) => {
        const totalH = Math.max(0.24, p.ct * scaleY);
        const capH = totalH * 0.45;
        const timeH = totalH * 0.55;
        return (
          <group key={p.id} position={[p.x, 0, 0]}>
            {/* Capital base block */}
            <mesh position={[0, capH / 2, 0]}>
              <boxGeometry args={[0.78, capH, 0.78]} />
              <meshStandardMaterial color={p.color} roughness={0.35} />
            </mesh>
            {/* Time multiplier upper block */}
            <mesh position={[0, capH + timeH / 2, 0]}>
              <boxGeometry args={[0.68, timeH, 0.68]} />
              <meshStandardMaterial color={p.color} roughness={0.22} transparent opacity={0.78} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function RatioMixture3DStage({ compact = false }: RatioMixture3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const [mode, setMode] = useState<"mixture" | "partnership">("mixture");
  const [mixMode, setMixMode] = useState<"addWater" | "replace">("addWater");
  const [addedWater, setAddedWater] = useState(15);
  const [replacements, setReplacements] = useState<1 | 2 | 3>(2);

  const [capA, setCapA] = useState(4000);
  const [monthsA, setMonthsA] = useState(12);
  const [capB, setCapB] = useState(6000);
  const [monthsB, setMonthsB] = useState(8);
  const [capC, setCapC] = useState(0);
  const [monthsC, setMonthsC] = useState(6);

  const mixtureStats = useMemo(() => {
    if (mixMode === "addWater") {
      const milk = 36;
      const water = 9 + addedWater;
      const g = gcd(milk, water);
      return {
        milk,
        water,
        total: milk + water,
        ratioLabel: `${milk / g} : ${water / g}`,
      };
    }
    const milk = Number((40 * Math.pow(0.9, replacements)).toFixed(2));
    const water = Number((40 - milk).toFixed(2));
    return {
      milk,
      water,
      total: 40,
      ratioLabel: `${milk}L : ${water}L`,
    };
  }, [mixMode, addedWater, replacements]);

  const partnerStats = useMemo(() => {
    const a = capA * monthsA;
    const b = capB * monthsB;
    const c = capC * monthsC;
    const gAll = c > 0 ? gcd(gcd(a, b), c) : gcd(a, b);
    const total = a + b + c || 1;
    const shareA = Math.round((a / total) * 10000);
    const shareB = Math.round((b / total) * 10000);
    const shareC = c > 0 ? 10000 - shareA - shareB : 0;
    const ratioStr = c > 0 ? `${a / gAll} : ${b / gAll} : ${c / gAll}` : `${a / gAll} : ${b / gAll}`;
    return { shareA, shareB, shareC, ratioStr };
  }, [capA, monthsA, capB, monthsB, capC, monthsC]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("mixture")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "mixture" ? "bg-white text-emerald-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Beaker className="h-3.5 w-3.5" />
            {t({ mr: "मिश्रण 3D बीकर", semi: "Milk-Water Beakers 3D", en: "Mixture Beakers 3D" })}
          </button>
          <button
            type="button"
            onClick={() => setMode("partnership")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "partnership" ? "bg-white text-indigo-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Briefcase className="h-3.5 w-3.5" />
            {t({ mr: "भागीदारी 3D स्तंभ", semi: "Partnership C×T Pillars", en: "Partnership C×T 3D" })}
          </button>
        </div>

        <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-900 tabular-nums">
          {mode === "mixture"
            ? `दूध ${mixtureStats.milk}L • पाणी ${mixtureStats.water}L • गुणोत्तर ${mixtureStats.ratioLabel}`
            : `नफा प्रमाण ${partnerStats.ratioStr} (₹10k पैकी A ₹${partnerStats.shareA} • B ₹${partnerStats.shareB})`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-60" : "h-64 sm:h-72"}
        hudTopLeft={
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
            {mode === "mixture" ? (
              <>
                <span className="text-amber-300">■ शुद्ध दूध ({mixtureStats.milk}L)</span>
                <span className="text-sky-300">■ पाणी ({mixtureStats.water}L)</span>
              </>
            ) : (
              <>
                <span className="text-indigo-300">■ A (₹{partnerStats.shareA})</span>
                <span className="text-emerald-300">■ B (₹{partnerStats.shareB})</span>
                {capC > 0 && <span className="text-amber-300">■ C (₹{partnerStats.shareC})</span>}
              </>
            )}
          </div>
        }
        hudBottom={
          <span className="rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
            {mode === "mixture"
              ? mixMode === "addWater"
                ? `पाणी +${addedWater}L जोडले तरी दूध 36L स्थिर! नवीन गुणोत्तर = ${mixtureStats.ratioLabel}`
                : `40L मधून 4L (${replacements} वेळा बदल) ⇒ उरलेले दूध = 40×(0.9)^${replacements} = ${mixtureStats.milk}L`
              : `नफा गुणोत्तर (भांडवल × महिने) = ${partnerStats.ratioStr}`}
          </span>
        }
      >
        <Canvas dpr={[1, 2]} camera={{ position: [0.2, 2.0, 4.9], fov: 42 }}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 8, 5]} intensity={1.0} />
          <directionalLight position={[-4, 5, -4]} intensity={0.45} />

          {mode === "mixture" ? (
            <MixtureBeakersScene
              mixMode={mixMode}
              addedWater={addedWater}
              replacements={replacements}
            />
          ) : (
            <PartnershipPillarsScene
              capA={capA}
              monthsA={monthsA}
              capB={capB}
              monthsB={monthsB}
              capC={capC}
              monthsC={monthsC}
            />
          )}

          <StageOrbitControls ref={controlsRef} />
        </Canvas>
      </StageViewportShell>

      {mode === "mixture" ? (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setMixMode("addWater")}
              className={`rounded-lg py-1.5 text-xs font-bold cursor-pointer ${
                mixMode === "addWater"
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              पाणी जोडणे (45L 4:1 + W)
            </button>
            <button
              type="button"
              onClick={() => setMixMode("replace")}
              className={`rounded-lg py-1.5 text-xs font-bold cursor-pointer ${
                mixMode === "replace"
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              साखळी बदल x(1−y/x)ⁿ
            </button>
          </div>

          {mixMode === "addWater" ? (
            <label className="block space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>जादा पाणी जोडले (+W लिटर)</span>
                <span className="text-sky-700 tabular-nums">+{addedWater}L (नवीन एकूण {mixtureStats.total}L)</span>
              </div>
              <input
                type="range"
                min={0}
                max={25}
                step={5}
                value={addedWater}
                onChange={(e) => setAddedWater(Number(e.target.value))}
                className="w-full accent-sky-600 cursor-pointer"
              />
            </label>
          ) : (
            <div className="grid grid-cols-3 gap-1.5">
              {([1, 2, 3] as const).map((n) => (
                <button
                  key={n}
                  type="button"
                  onClick={() => setReplacements(n)}
                  className={`rounded-lg py-1.5 text-xs font-bold cursor-pointer ${
                    replacements === n
                      ? "bg-indigo-700 text-white"
                      : "border border-slate-200 bg-slate-50 text-slate-700"
                  }`}
                >
                  {n} वेळा बदल ({n === 1 ? "36L" : n === 2 ? "32.4L" : "29.16L"})
                </button>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => {
                setCapA(4000);
                setMonthsA(12);
                setCapB(6000);
                setMonthsB(8);
                setCapC(0);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                capA === 4000 && monthsA === 12 && capB === 6000 && monthsB === 8 && capC === 0
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              A(₹4k×12m) vs B(₹6k×8m) ⇒ 1:1
            </button>
            <button
              type="button"
              onClick={() => {
                setCapA(5000);
                setMonthsA(12);
                setCapB(6000);
                setMonthsB(10);
                setCapC(8000);
                setMonthsC(6);
              }}
              className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                capC === 8000
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              3 भागीदार A:B:C ⇒ 5:5:4
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>A: भांडवल × मुदत</span>
                <span className="text-indigo-700 tabular-nums">₹{capA} × {monthsA}m</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <input
                  type="range"
                  min={2000}
                  max={10000}
                  step={1000}
                  value={capA}
                  onChange={(e) => setCapA(Number(e.target.value))}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
                <input
                  type="range"
                  min={3}
                  max={12}
                  step={1}
                  value={monthsA}
                  onChange={(e) => setMonthsA(Number(e.target.value))}
                  className="w-full accent-indigo-700 cursor-pointer"
                />
              </div>
            </label>
            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>B: भांडवल × मुदत</span>
                <span className="text-emerald-700 tabular-nums">₹{capB} × {monthsB}m</span>
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                <input
                  type="range"
                  min={2000}
                  max={10000}
                  step={1000}
                  value={capB}
                  onChange={(e) => setCapB(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer"
                />
                <input
                  type="range"
                  min={3}
                  max={12}
                  step={1}
                  value={monthsB}
                  onChange={(e) => setMonthsB(Number(e.target.value))}
                  className="w-full accent-emerald-700 cursor-pointer"
                />
              </div>
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
