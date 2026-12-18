"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Scale, Tag } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface ProfitLoss3DStageProps {
  compact?: boolean;
}

interface PricingPreset {
  id: string;
  label: string;
  markupPct: number;
  discountPct: number;
  summary: string;
}

const PRICING_PRESETS: PricingPreset[] = [
  {
    id: "golden",
    label: "MRP +50%, सूट 20%",
    markupPct: 50,
    discountPct: 20,
    summary: "CP = 100 → MRP = 150 → SP = 120 (+20% नफा) | CP:MRP = (100−20):(100+20) = 2:3",
  },
  {
    id: "cp12sp10",
    label: "12 CP = 10 SP (+20%)",
    markupPct: 20,
    discountPct: 0,
    summary: "१२ वस्तूंची खरेदी = १० ची विक्री ⇒ १०० वर २० नफा (+20% नफा)",
  },
  {
    id: "loss-trap",
    label: "MRP +20%, सूट 25% (तोटा!)",
    markupPct: 20,
    discountPct: 25,
    summary: "CP = 100 → MRP = 120 → 25% सूट = 90 (−10% तोटा!)",
  },
  {
    id: "break-even",
    label: "MRP +25%, सूट 20% (0%)",
    markupPct: 25,
    discountPct: 20,
    summary: "100 → 125 → 125 वर 20% सूट (−25) = 100 (ना नफा, ना तोटा!)",
  },
];

interface ScalePreset {
  id: string;
  label: string;
  actualGrams: number;
  markupPct: number;
  summary: string;
}

const SCALE_PRESETS: ScalePreset[] = [
  {
    id: "w800",
    label: "1 kg ऐवजी 800g",
    actualGrams: 800,
    markupPct: 0,
    summary: "नफा% = (200 ÷ 800) × 100 = +25% (20% नाही!)",
  },
  {
    id: "w900",
    label: "1 kg ऐवजी 900g",
    actualGrams: 900,
    markupPct: 0,
    summary: "नफा% = (100 ÷ 900) × 100 = 11⅑% नफा!",
  },
  {
    id: "w800m10",
    label: "+10% भाव + 800g वजन",
    actualGrams: 800,
    markupPct: 10,
    summary: "ग्राहकाकडून 1100g चे पैसे, दिले 800g ⇒ (300 ÷ 800) = +37.5% नफा!",
  },
];

function TowersScene({
  cp,
  mrp,
  sp,
}: {
  cp: number;
  mrp: number;
  sp: number;
}) {
  const maxVal = Math.max(150, mrp, sp, cp);
  const scaleY = 2.45 / maxVal;

  const hCp = Math.max(0.2, cp * scaleY);
  const hSp = Math.max(0.2, sp * scaleY);
  const hMrp = Math.max(0.2, mrp * scaleY);
  const spColor = sp > cp ? "#10b981" : sp < cp ? "#f43f5e" : "#0284c7";

  return (
    <group position={[0, -1.08, 0]}>
      {/* Floor Platform */}
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* CP Baseline Plane */}
      <mesh position={[0, hCp, 0]}>
        <boxGeometry args={[4.05, 0.025, 1.2]} />
        <meshStandardMaterial color="#64748b" transparent opacity={0.45} />
      </mesh>

      {/* Pillar 1: Cost Price (CP) */}
      <mesh position={[-1.35, hCp / 2, 0]}>
        <boxGeometry args={[0.78, hCp, 0.78]} />
        <meshStandardMaterial color="#334155" roughness={0.35} />
      </mesh>

      {/* Pillar 2: Selling Price (SP) */}
      <mesh position={[0, hSp / 2, 0]}>
        <boxGeometry args={[0.78, hSp, 0.78]} />
        <meshStandardMaterial color={spColor} roughness={0.28} />
      </mesh>

      {/* Pillar 3: Marked Price (MRP) */}
      <mesh position={[1.35, hMrp / 2, 0]}>
        <boxGeometry args={[0.78, hMrp, 0.78]} />
        <meshStandardMaterial color="#4f46e5" roughness={0.32} />
      </mesh>

      {/* Discount Zone Cap Highlight between SP & MRP on MRP Pillar */}
      {mrp > sp && (
        <mesh position={[1.35, (hMrp + hSp) / 2, 0]}>
          <boxGeometry args={[0.84, Math.max(0.05, hMrp - hSp), 0.84]} />
          <meshStandardMaterial color="#f59e0b" transparent opacity={0.45} />
        </mesh>
      )}
    </group>
  );
}

function DishonestScaleScene({
  billedGrams,
  actualGrams,
}: {
  billedGrams: number;
  actualGrams: number;
}) {
  // Tilt beam toward heavier billed side (left tilts down slightly proportional to stolen weight)
  const diffRatio = Math.min(0.45, Math.max(0, (billedGrams - actualGrams) / 1000));
  const tiltRad = diffRatio * 0.55;
  const leftSize = 0.68;
  const rightScale = Math.max(0.62, actualGrams / 1000);

  return (
    <group position={[0, -0.35, 0]}>
      {/* Base Stand */}
      <mesh position={[0, -0.82, 0]}>
        <cylinderGeometry args={[0.85, 1.0, 0.14, 32]} />
        <meshStandardMaterial color="#334155" metalness={0.45} roughness={0.4} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.1, 1.6, 20]} />
        <meshStandardMaterial color="#475569" metalness={0.5} roughness={0.35} />
      </mesh>

      {/* Tilted Balance Beam */}
      <group position={[0, 0.72, 0]} rotation={[0, 0, tiltRad]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.045, 0.045, 3.2, 16]} />
          <meshStandardMaterial color="#1e293b" metalness={0.55} roughness={0.3} />
        </mesh>

        {/* Left Pan: Customer Paid For (1000g / Billed) */}
        <group position={[-1.4, -0.58, 0]}>
          <mesh position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.56, 8]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.58, 0.5, 0.08, 24]} />
            <meshStandardMaterial color="#4f46e5" />
          </mesh>
          <mesh position={[0, leftSize / 2 + 0.04, 0]}>
            <boxGeometry args={[leftSize, leftSize, leftSize]} />
            <meshStandardMaterial color="#6366f1" roughness={0.25} />
          </mesh>
        </group>

        {/* Right Pan: Actual Weight Delivered (actualGrams) */}
        <group position={[1.4, -0.58, 0]}>
          <mesh position={[0, 0.28, 0]}>
            <cylinderGeometry args={[0.015, 0.015, 0.56, 8]} />
            <meshStandardMaterial color="#64748b" />
          </mesh>
          <mesh>
            <cylinderGeometry args={[0.58, 0.5, 0.08, 24]} />
            <meshStandardMaterial color="#e11d48" />
          </mesh>
          <mesh position={[0, (0.68 * rightScale) / 2 + 0.04, 0]}>
            <boxGeometry args={[0.68 * rightScale, 0.68 * rightScale, 0.68 * rightScale]} />
            <meshStandardMaterial color="#f43f5e" roughness={0.3} />
          </mesh>
        </group>
      </group>
    </group>
  );
}

export function ProfitLoss3DStage({ compact = false }: ProfitLoss3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const [mode, setMode] = useState<"towers" | "scale">("towers");
  const [markupPct, setMarkupPct] = useState(50);
  const [discountPct, setDiscountPct] = useState(20);

  const [actualGrams, setActualGrams] = useState(800);
  const [scaleMarkupPct, setScaleMarkupPct] = useState(0);

  const cp = 100;
  const pricing = useMemo(() => {
    const mrp = Number((cp * (1 + markupPct / 100)).toFixed(2));
    const sp = Number((mrp * (1 - discountPct / 100)).toFixed(2));
    const netPct = Number((sp - cp).toFixed(2));
    return { mrp, sp, netPct };
  }, [markupPct, discountPct]);

  const scaleStats = useMemo(() => {
    const billed = 1000 * (1 + scaleMarkupPct / 100);
    const error = billed - actualGrams;
    const profitPct = Number(((error / actualGrams) * 100).toFixed(2));
    return { billed, error, profitPct };
  }, [actualGrams, scaleMarkupPct]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("towers")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "towers" ? "bg-white text-indigo-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Tag className="h-3.5 w-3.5" />
            {t({ mr: "CP–SP–MRP 3D टॉवर्स", semi: "CP-SP-MRP 3D Towers", en: "CP-SP-MRP 3D" })}
          </button>
          <button
            type="button"
            onClick={() => setMode("scale")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "scale" ? "bg-white text-rose-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
            {t({ mr: "खोटे वजन 3D तराजू", semi: "False Weight 3D Scale", en: "Dishonest Weight 3D" })}
          </button>
        </div>

        <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-extrabold text-indigo-900 tabular-nums">
          {mode === "towers"
            ? `CP 100 • SP ${pricing.sp} • MRP ${pricing.mrp} (${pricing.netPct >= 0 ? "+" : ""}${pricing.netPct}%)`
            : `दिले ${actualGrams}g (बिल ${scaleStats.billed}g) ⇒ +${scaleStats.profitPct}% नफा`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-60" : "h-64 sm:h-72"}
        hudTopLeft={
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
            {mode === "towers" ? (
              <>
                <span className="text-slate-300">■ CP (100)</span>
                <span className="text-emerald-300">■ SP ({pricing.sp})</span>
                <span className="text-indigo-300">■ MRP ({pricing.mrp})</span>
              </>
            ) : (
              <>
                <span className="text-indigo-300">■ ग्राहकाचे बिल ({scaleStats.billed}g)</span>
                <span className="text-rose-300">■ दिलेले वजन ({actualGrams}g)</span>
              </>
            )}
          </div>
        }
        hudBottom={
          <span className="rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
            {mode === "towers"
              ? `छापील +${markupPct}% वरून सूट ${discountPct}% ⇒ ${pricing.netPct >= 0 ? `+${pricing.netPct}% नफा` : `${pricing.netPct}% तोटा`}`
              : `नफा% = (${scaleStats.error}g ÷ ${actualGrams}g) × 100 = +${scaleStats.profitPct}%`}
          </span>
        }
      >
        <Canvas dpr={[1, 2]} camera={{ position: [0.2, 2.0, 4.7], fov: 42 }}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 8, 5]} intensity={1.0} />
          <directionalLight position={[-4, 5, -4]} intensity={0.45} />

          {mode === "towers" ? (
            <TowersScene cp={cp} mrp={pricing.mrp} sp={pricing.sp} />
          ) : (
            <DishonestScaleScene billedGrams={scaleStats.billed} actualGrams={actualGrams} />
          )}

          <StageOrbitControls ref={controlsRef} />
        </Canvas>
      </StageViewportShell>

      {mode === "towers" ? (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap gap-1.5">
            {PRICING_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setMarkupPct(p.markupPct);
                  setDiscountPct(p.discountPct);
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer transition ${
                  markupPct === p.markupPct && discountPct === p.discountPct
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>MRP वाढ (Markup %)</span>
                <span className="text-indigo-700 tabular-nums">+{markupPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                step={5}
                value={markupPct}
                onChange={(e) => setMarkupPct(Number(e.target.value))}
                className="w-full accent-indigo-700 cursor-pointer"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>छापीलवर सूट (Discount %)</span>
                <span className="text-amber-700 tabular-nums">−{discountPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={60}
                step={5}
                value={discountPct}
                onChange={(e) => setDiscountPct(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </label>
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap gap-1.5">
            {SCALE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setActualGrams(p.actualGrams);
                  setScaleMarkupPct(p.markupPct);
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer transition ${
                  actualGrams === p.actualGrams && scaleMarkupPct === p.markupPct
                    ? "bg-rose-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>प्रत्यक्ष दिलेले वजन (Grams)</span>
                <span className="text-rose-700 tabular-nums">{actualGrams}g</span>
              </div>
              <input
                type="range"
                min={500}
                max={950}
                step={50}
                value={actualGrams}
                onChange={(e) => setActualGrams(Number(e.target.value))}
                className="w-full accent-rose-600 cursor-pointer"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>किंमतीत अतिरिक्त भाव (+%)</span>
                <span className="text-indigo-700 tabular-nums">+{scaleMarkupPct}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={30}
                step={5}
                value={scaleMarkupPct}
                onChange={(e) => setScaleMarkupPct(Number(e.target.value))}
                className="w-full accent-indigo-700 cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
