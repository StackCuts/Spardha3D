"use client";

import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Layers, TrendingUp } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface Series3DStageProps {
  compact?: boolean;
}

const LADDER_PRESETS = [
  {
    id: "double-diff",
    label: "दुहेरी फरक (Δ₂ = +2)",
    terms: [3, 7, 13, 21, 31],
    nextTerm: 43,
    d1: [4, 6, 8, 10, 12],
    rule: "Δ₁ = +4, +6, +8, +10, +12 (Δ₂ = +2 स्थिर)",
  },
  {
    id: "times2-plus1",
    label: "दुपटीत +1 (×2 + 1)",
    terms: [2, 5, 11, 23, 47],
    nextTerm: 95,
    d1: [3, 6, 12, 24, 48],
    rule: "फरक दुप्पट होतो (+3, +6, +12, +24, +48)",
  },
  {
    id: "prime-diff",
    label: "मूळ संख्या फरक (+Prime)",
    terms: [5, 7, 10, 15, 22],
    nextTerm: 33,
    d1: [2, 3, 5, 7, 11],
    rule: "Δ₁ = मूळ संख्या +2, +3, +5, +7, +11",
  },
] as const;

const POWER_PRESETS = [
  {
    id: "n2-plus-n",
    formula: "n² + n",
    values: [2, 6, 12, 20, 30, 42],
    nextVal: 56,
    baseSquares: [1, 4, 9, 16, 25, 36],
    offsets: [1, 2, 3, 4, 5, 6],
    caption: "1²+1=2, 2²+2=6, 3²+3=12 ... 7²+7 = 56",
  },
  {
    id: "n2-minus-1",
    formula: "n² − 1",
    values: [0, 3, 8, 15, 24, 35],
    nextVal: 48,
    baseSquares: [1, 4, 9, 16, 25, 36],
    offsets: [-1, -1, -1, -1, -1, -1],
    caption: "1²−1=0, 2²−1=3, 3²−1=8 ... 7²−1 = 48",
  },
  {
    id: "n3-minus-n",
    formula: "n³ − n",
    values: [0, 6, 24, 60, 120, 210],
    nextVal: 336,
    baseSquares: [1, 8, 27, 64, 125, 216],
    offsets: [-1, -2, -3, -4, -5, -6],
    caption: "1³−1=0, 2³−2=6, 3³−3=24 ... 7³−7 = 336",
  },
] as const;

function LadderScene({ presetIdx }: { presetIdx: number }) {
  const preset = LADDER_PRESETS[presetIdx] ?? LADDER_PRESETS[0];
  const maxVal = Math.max(preset.nextTerm, 1);

  return (
    <group position={[0, -1.08, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.8, 0.14, 1.9]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* Main Value Pillars (back row) */}
      {preset.terms.map((val, idx) => {
        const x = -1.9 + idx * 0.76;
        const h = Math.max(0.24, (val / maxVal) * 2.15);
        return (
          <group key={`${preset.id}-term-${idx}`} position={[x, 0, 0]}>
            <mesh position={[0, h / 2, -0.32]}>
              <boxGeometry args={[0.42, h, 0.42]} />
              <meshStandardMaterial color="#4f46e5" roughness={0.3} />
            </mesh>
            {/* First-level difference Δ1 step block in front */}
            {idx < preset.d1.length && (
              <mesh
                position={[
                  0.38,
                  Math.max(0.2, (preset.d1[idx] / maxVal) * 1.45) / 2,
                  0.35,
                ]}
              >
                <boxGeometry
                  args={[
                    0.34,
                    Math.max(0.2, (preset.d1[idx] / maxVal) * 1.45),
                    0.34,
                  ]}
                />
                <meshStandardMaterial color="#10b981" roughness={0.28} />
              </mesh>
            )}
          </group>
        );
      })}

      {/* Glowing Amber Target Pillar (?) */}
      <group position={[1.9, 0, 0]}>
        <mesh position={[0, 1.1, -0.32]}>
          <boxGeometry args={[0.46, 2.2, 0.46]} />
          <meshStandardMaterial
            color="#f59e0b"
            transparent
            opacity={0.88}
            roughness={0.24}
          />
        </mesh>
      </group>
    </group>
  );
}

function PowerTowerScene({ presetIdx }: { presetIdx: number }) {
  const preset = POWER_PRESETS[presetIdx] ?? POWER_PRESETS[0];
  const maxBase = Math.max(...preset.baseSquares, 1);

  return (
    <group position={[0, -1.08, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.9, 0.14, 1.85]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {preset.baseSquares.map((base, idx) => {
        const x = -2.0 + idx * 0.66;
        const baseH = Math.max(0.22, (base / maxBase) * 1.85);
        const off = preset.offsets[idx] ?? 0;
        const offH = Math.max(0.14, (Math.abs(off) / maxBase) * 1.85 + 0.1);
        const isPositive = off >= 0;

        return (
          <group key={`${preset.id}-p-${idx}`} position={[x, 0, 0]}>
            {/* Base n² or n³ tower */}
            <mesh position={[0, baseH / 2, -0.25]}>
              <boxGeometry args={[0.42, baseH, 0.42]} />
              <meshStandardMaterial color="#0ea5e9" roughness={0.32} />
            </mesh>
            {/* +n or -n Offset block */}
            <mesh
              position={[
                0,
                isPositive ? baseH + offH / 2 : offH / 2,
                isPositive ? -0.25 : 0.35,
              ]}
            >
              <boxGeometry args={[0.42, offH, 0.42]} />
              <meshStandardMaterial
                color={isPositive ? "#10b981" : "#f43f5e"}
                roughness={0.28}
              />
            </mesh>
          </group>
        );
      })}

      {/* Next term n=7 target block */}
      <mesh position={[2.0, 1.05, -0.25]}>
        <boxGeometry args={[0.46, 2.1, 0.46]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.25} />
      </mesh>
    </group>
  );
}

export function Series3DStage({ compact = false }: Series3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [stageMode, setStageMode] = useState<"ladder" | "power">("ladder");
  const [ladderIdx, setLadderIdx] = useState(0);
  const [powerIdx, setPowerIdx] = useState(0);

  const activeLadder = LADDER_PRESETS[ladderIdx] ?? LADDER_PRESETS[0];
  const activePower = POWER_PRESETS[powerIdx] ?? POWER_PRESETS[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("ladder")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "ladder"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            {t({
              mr: "पायरी पद्धत (Δ₁ व Δ₂) 3D",
              semi: "3D Difference Ladder (Δ₁ & Δ₂)",
              en: "3D Difference Ladder",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("power")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "power"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            {t({
              mr: "वर्ग व घन टॉवर्स (n²±n / n³−n) 3D",
              semi: "3D Square & Cube Patterns",
              en: "3D Square & Cube Series",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-900 tabular-nums">
          {stageMode === "ladder"
            ? `${activeLadder.terms.join(", ")}, ? → ${activeLadder.nextTerm}`
            : `${activePower.values.join(", ")}, ? → ${activePower.nextVal}`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          <span className="rounded-xl border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {stageMode === "ladder"
              ? t({
                  mr: `निळे = मालिका | हिरवे = Δ₁ फरक | पिवळा = उत्तर (${activeLadder.nextTerm})`,
                  semi: `Blue = Terms | Green = Δ₁ | Amber = Target (${activeLadder.nextTerm})`,
                  en: `Next term = ${activeLadder.nextTerm} (${activeLadder.rule})`,
                })
              : t({
                  mr: `आकाशी = वर्ग/घन | हिरवा/लाल = ± | पिवळा = ७ वे पद (${activePower.nextVal})`,
                  semi: `Sky = Base | Green/Red = ± | Amber = 7th (${activePower.nextVal})`,
                  en: `${activePower.caption}`,
                })}
          </span>
        }
      >
        <Canvas camera={{ position: [0, 1.55, 5.8], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          {stageMode === "ladder" ? (
            <LadderScene presetIdx={ladderIdx} />
          ) : (
            <PowerTowerScene presetIdx={powerIdx} />
          )}
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "ladder" ? (
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          {LADDER_PRESETS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setLadderIdx(idx)}
              className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                ladderIdx === idx
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>
      ) : (
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          {POWER_PRESETS.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setPowerIdx(idx)}
              className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                powerIdx === idx
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              {p.formula} ({p.values.slice(0, 4).join(", ")}...)
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
