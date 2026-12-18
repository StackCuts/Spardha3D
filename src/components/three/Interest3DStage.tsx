"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { BarChart3, GitFork } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface Interest3DStageProps {
  compact?: boolean;
}

interface InterestPreset {
  id: string;
  label: string;
  principal: number;
  rate: number;
  years: 1 | 2 | 3;
}

const INTEREST_PRESETS: InterestPreset[] = [
  { id: "ci3yr", label: "₹10,000 • 10% • 3 वर्षे", principal: 10000, rate: 10, years: 3 },
  { id: "diff2yr", label: "₹8,000 • 5% • 2 वर्षे", principal: 8000, rate: 5, years: 2 },
  { id: "ci20", label: "₹10,000 • 20% • 2 वर्षे", principal: 10000, rate: 20, years: 2 },
];

function GrowthTowersScene({
  principal,
  rate,
  years,
}: {
  principal: number;
  rate: number;
  years: 1 | 2 | 3;
}) {
  const yearly = useMemo(() => {
    const out: { yr: number; siTotal: number; ciExtra: number }[] = [];
    for (let y = 1; y <= years; y++) {
      const siTotal = (principal * rate * y) / 100;
      const ciAmount = principal * Math.pow(1 + rate / 100, y);
      const ciTotal = ciAmount - principal;
      out.push({ yr: y, siTotal, ciExtra: Math.max(0, ciTotal - siTotal) });
    }
    return out;
  }, [principal, rate, years]);

  const maxInterest = Math.max(2000, yearly[yearly.length - 1].siTotal + yearly[yearly.length - 1].ciExtra);
  const scaleY = 2.4 / maxInterest;

  return (
    <group position={[0, -1.08, 0]}>
      {/* Base Platform */}
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {yearly.map((row, idx) => {
        const xPos = years === 1 ? 0 : years === 2 ? (idx === 0 ? -0.95 : 0.95) : (idx - 1) * 1.35;
        const hSi = Math.max(0.18, row.siTotal * scaleY);
        const hExtra = row.ciExtra * scaleY;

        return (
          <group key={row.yr} position={[xPos, 0, 0]}>
            {/* SI Pillar (Indigo/Blue) */}
            <mesh position={[0, hSi / 2, 0]}>
              <boxGeometry args={[0.76, hSi, 0.76]} />
              <meshStandardMaterial color="#4f46e5" roughness={0.32} />
            </mesh>
            {/* CI Extra Cap (व्याजावर व्याज — Emerald/Amber) */}
            {hExtra > 0.015 && (
              <mesh position={[0, hSi + hExtra / 2, 0]}>
                <boxGeometry args={[0.8, hExtra, 0.8]} />
                <meshStandardMaterial color="#10b981" roughness={0.25} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function PascalTreeScene({ years }: { years: 2 | 3 }) {
  // Visualizes 2:1 vs 3:3:1 cube groups clearly
  const aCount = years;
  const bCount = years === 2 ? 1 : 3;
  const cCount = years === 3 ? 1 : 0;

  return (
    <group position={[0, -0.85, 0]}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* Group 1: Base Yearly Interest 'a' cubes (Indigo) */}
      <group position={[-1.35, 0, 0]}>
        {Array.from({ length: aCount }).map((_, idx) => (
          <mesh key={`a-${idx}`} position={[0, 0.34 + idx * 0.62, 0]}>
            <boxGeometry args={[0.68, 0.54, 0.68]} />
            <meshStandardMaterial color="#4f46e5" roughness={0.3} />
          </mesh>
        ))}
      </group>

      {/* Group 2: Interest-on-Interest 'b' cubes (Emerald) */}
      <group position={[years === 3 ? 0 : 0.95, 0, 0]}>
        {Array.from({ length: bCount }).map((_, idx) => (
          <mesh key={`b-${idx}`} position={[0, 0.28 + idx * 0.5, 0]}>
            <boxGeometry args={[0.52, 0.42, 0.52]} />
            <meshStandardMaterial color="#10b981" roughness={0.28} />
          </mesh>
        ))}
      </group>

      {/* Group 3: 3rd Year Tier 'c' cube (Amber) */}
      {cCount > 0 && (
        <group position={[1.35, 0, 0]}>
          <mesh position={[0, 0.22, 0]}>
            <boxGeometry args={[0.4, 0.36, 0.4]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.25} />
          </mesh>
        </group>
      )}
    </group>
  );
}

export function Interest3DStage({ compact = false }: Interest3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const [mode, setMode] = useState<"growth" | "tree">("growth");
  const [principal, setPrincipal] = useState(10000);
  const [rate, setRate] = useState(10);
  const [years, setYears] = useState<1 | 2 | 3>(3);
  const [treeYears, setTreeYears] = useState<2 | 3>(3);

  const stats = useMemo(() => {
    const si = Math.round((principal * rate * years) / 100);
    const ci = Math.round(principal * (Math.pow(1 + rate / 100, years) - 1));
    const diff = ci - si;
    return { si, ci, diff };
  }, [principal, rate, years]);

  const treeStats = useMemo(() => {
    const a = Math.round((10000 * rate) / 100);
    const b = Math.round((a * rate) / 100);
    const c = Number(((b * rate) / 100).toFixed(2));
    const total = treeYears === 2 ? 2 * a + b : 3 * a + 3 * b + c;
    const diff = treeYears === 2 ? b : 3 * b + c;
    return { a, b, c, total, diff };
  }, [rate, treeYears]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("growth")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "growth" ? "bg-white text-indigo-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <BarChart3 className="h-3.5 w-3.5" />
            {t({ mr: "SI vs CI 3D वाढ", semi: "SI vs CI 3D Growth", en: "SI vs CI 3D" })}
          </button>
          <button
            type="button"
            onClick={() => setMode("tree")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "tree" ? "bg-white text-emerald-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <GitFork className="h-3.5 w-3.5" />
            {t({ mr: "CI ट्री स्प्लिट 3D", semi: "2:1 / 3:3:1 Tree 3D", en: "Pascal Tree 3D" })}
          </button>
        </div>

        <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-extrabold text-indigo-900 tabular-nums">
          {mode === "growth"
            ? `SI ₹${stats.si} • CI ₹${stats.ci} • फरक ₹${stats.diff}`
            : `${treeYears === 2 ? "2:1" : "3:3:1"} (₹10k @ ${rate}%) ⇒ CI ₹${treeStats.total}`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-60" : "h-64 sm:h-72"}
        hudTopLeft={
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
            {mode === "growth" ? (
              <>
                <span className="text-indigo-300">■ सरळव्याज (SI ₹{stats.si})</span>
                <span className="text-emerald-300">■ व्याजावर व्याज (+₹{stats.diff})</span>
              </>
            ) : (
              <>
                <span className="text-indigo-300">■ {treeYears}×a (₹{treeStats.a})</span>
                <span className="text-emerald-300">■ {treeYears === 2 ? "1" : "3"}×b (₹{treeStats.b})</span>
                {treeYears === 3 && <span className="text-amber-300">■ 1×c (₹{treeStats.c})</span>}
              </>
            )}
          </div>
        }
        hudBottom={
          <span className="rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
            {mode === "growth"
              ? `मुद्दल ₹${principal} • ${rate}% दराने ${years} वर्षे ⇒ फरक (CI − SI) = ₹${stats.diff}`
              : `${treeYears === 2 ? "२ वर्षे (२a + b)" : "३ वर्षे (३a + ३b + c)"} • फरक = ₹${treeStats.diff}`}
          </span>
        }
      >
        <Canvas dpr={[1, 2]} camera={{ position: [0.2, 2.0, 4.7], fov: 42 }}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 8, 5]} intensity={1.0} />
          <directionalLight position={[-4, 5, -4]} intensity={0.45} />

          {mode === "growth" ? (
            <GrowthTowersScene principal={principal} rate={rate} years={years} />
          ) : (
            <PascalTreeScene years={treeYears} />
          )}

          <StageOrbitControls ref={controlsRef} />
        </Canvas>
      </StageViewportShell>

      {mode === "growth" ? (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap gap-1.5">
            {INTEREST_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setPrincipal(p.principal);
                  setRate(p.rate);
                  setYears(p.years);
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer transition ${
                  principal === p.principal && rate === p.rate && years === p.years
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <label className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>मुद्दल (P)</span>
                <span className="text-indigo-700 tabular-nums">₹{principal}</span>
              </div>
              <input
                type="range"
                min={2000}
                max={20000}
                step={1000}
                value={principal}
                onChange={(e) => setPrincipal(Number(e.target.value))}
                className="w-full accent-indigo-700 cursor-pointer"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>दर (R %)</span>
                <span className="text-emerald-700 tabular-nums">{rate}%</span>
              </div>
              <input
                type="range"
                min={5}
                max={25}
                step={5}
                value={rate}
                onChange={(e) => setRate(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </label>
            <div className="space-y-1">
              <p className="text-xs font-bold text-slate-700">कालावधी (T वर्षे)</p>
              <div className="grid grid-cols-3 gap-1">
                {([1, 2, 3] as const).map((y) => (
                  <button
                    key={y}
                    type="button"
                    onClick={() => setYears(y)}
                    className={`rounded-lg py-1 text-xs font-bold cursor-pointer ${
                      years === y
                        ? "bg-indigo-700 text-white"
                        : "border border-slate-200 bg-slate-50 text-slate-700"
                    }`}
                  >
                    {y}Y
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
          <div className="grid grid-cols-2 gap-2">
            {([2, 3] as const).map((y) => (
              <button
                key={y}
                type="button"
                onClick={() => setTreeYears(y)}
                className={`rounded-lg py-1.5 text-xs font-bold cursor-pointer ${
                  treeYears === y
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {y === 2 ? "२ वर्षे पॅटर्न (२ : १)" : "३ वर्षे पॅटर्न (३ : ३ : १)"}
              </button>
            ))}
          </div>
          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>व्याजदर R% (₹10,000 वर ट्री स्प्लिट)</span>
              <span className="text-emerald-700 tabular-nums">{rate}%</span>
            </div>
            <input
              type="range"
              min={5}
              max={25}
              step={5}
              value={rate}
              onChange={(e) => setRate(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </label>
        </div>
      )}
    </div>
  );
}
