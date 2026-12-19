"use client";

import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Repeat, Scale } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface FractionsDecimals3DStageProps {
  compact?: boolean;
}

const COMPARE_PRESETS = [
  {
    id: "cross",
    label: "तिरपा गुणाकार (3/4 vs 5/7)",
    summary: "3 × 7 = 21 > 4 × 5 = 20 ⇒ म्हणून 3/4 (75%) हा 5/7 (71.4%) पेक्षा मोठा!",
    bars: [
      { tag: "3/4 (21)", val: 0.75, h: 1.85, color: "#4f46e5", highlight: true },
      { tag: "5/7 (20)", val: 0.714, h: 1.65, color: "#0ea5e9", highlight: false },
    ],
  },
  {
    id: "equalDiff",
    label: "समान फरक नियम (5/6 < 7/8 < 11/12)",
    summary: "शुद्ध अपूर्णांकांत (N < D) फरक समान (1) असल्यास मोठा अंश म्हणजेच मोठा अपूर्णांक: 5/6 < 7/8 < 11/12!",
    bars: [
      { tag: "5/6", val: 0.833, h: 1.35, color: "#64748b", highlight: false },
      { tag: "7/8", val: 0.875, h: 1.68, color: "#3b82f6", highlight: false },
      { tag: "11/12", val: 0.917, h: 2.05, color: "#10b981", highlight: true },
    ],
  },
] as const;

const RECURRING_PRESETS = [
  {
    id: "pure",
    label: "शुद्ध आवर्ती: 0.2727... = 27/99 = 3/11",
    summary: "दोन अंकांवर रेघ (0.27̅) ⇒ छेदात दोन ९ (99) लिहा: 27/99 = 3/11!",
    parts: [
      { tag: "अंश 27", h: 1.05, color: "#4f46e5" },
      { tag: "छेद 99", h: 2.1, color: "#10b981" },
      { tag: "संक्षिप्त 3/11", h: 1.45, color: "#f59e0b" },
    ],
  },
  {
    id: "mixed",
    label: "मिश्र आवर्ती: 0.1666... = (16−1)/90 = 1/6",
    summary: "एकावर रेघ + एकावर रेघ नाही (0.16̅) ⇒ छेद 90 व अंशात 16 − 1 = 15 ⇒ 15/90 = 1/6!",
    parts: [
      { tag: "अंश (16−1)=15", h: 0.9, color: "#6366f1" },
      { tag: "छेद 90", h: 2.1, color: "#0ea5e9" },
      { tag: "संक्षिप्त 1/6", h: 1.35, color: "#10b981" },
    ],
  },
] as const;

function FractionBarsScene({ presetIdx }: { presetIdx: number }) {
  const active = COMPARE_PRESETS[presetIdx] ?? COMPARE_PRESETS[0];
  const n = active.bars.length;
  const startX = -((n - 1) * 1.15) / 2;

  return (
    <group position={[0, -1.0, 0]}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.16, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>
      {active.bars.map((b, idx) => {
        const x = startX + idx * 1.15;
        return (
          <group key={b.tag} position={[x, 0, 0]}>
            <mesh position={[0, b.h / 2, 0]}>
              <boxGeometry args={[0.62, b.h, 0.62]} />
              <meshStandardMaterial color={b.color} roughness={0.28} />
            </mesh>
            {b.highlight && (
              <mesh position={[0, b.h + 0.15, 0]}>
                <boxGeometry args={[0.66, 0.1, 0.66]} />
                <meshStandardMaterial color="#0f172a" roughness={0.35} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function RecurringBlocksScene({ presetIdx }: { presetIdx: number }) {
  const active = RECURRING_PRESETS[presetIdx] ?? RECURRING_PRESETS[0];
  const startX = -1.15;

  return (
    <group position={[0, -1.0, 0]}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.16, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>
      {active.parts.map((p, idx) => {
        const x = startX + idx * 1.15;
        return (
          <group key={p.tag} position={[x, 0, 0]}>
            <mesh position={[0, p.h / 2, 0]}>
              <cylinderGeometry args={[0.32, 0.34, p.h, 24]} />
              <meshStandardMaterial color={p.color} roughness={0.28} />
            </mesh>
            <mesh position={[0, p.h + 0.15, 0]}>
              <boxGeometry args={[0.46, 0.1, 0.46]} />
              <meshStandardMaterial color="#0f172a" roughness={0.35} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function FractionsDecimals3DStage({
  compact = false,
}: FractionsDecimals3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [stageMode, setStageMode] = useState<"compare" | "recurring">("compare");
  const [cmpIdx, setCmpIdx] = useState(0);
  const [recIdx, setRecIdx] = useState(0);

  const activeCmp = COMPARE_PRESETS[cmpIdx] ?? COMPARE_PRESETS[0];
  const activeRec = RECURRING_PRESETS[recIdx] ?? RECURRING_PRESETS[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("compare")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "compare"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Scale className="h-3.5 w-3.5" />
            {t({
              mr: "अपूर्णांक तुलना (Cross-Multiply) 3D",
              semi: "3D Fraction Comparison",
              en: "3D Fraction Comparison",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("recurring")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "recurring"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Repeat className="h-3.5 w-3.5" />
            {t({
              mr: "आवर्ती दशांश (0.ab̅ → 9/90) 3D",
              semi: "3D Recurring p/q (9 / 90)",
              en: "3D Recurring Decimals",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-extrabold text-indigo-900 tabular-nums">
          {stageMode === "compare"
            ? activeCmp.id === "cross"
              ? "3×7 (21) > 4×5 (20) ⇒ 3/4 > 5/7"
              : "Equal Diff (1) ⇒ 5/6 < 7/8 < 11/12"
            : activeRec.id === "pure"
              ? "0.2727... = 27/99 = 3/11"
              : "0.1666... = (16−1)/90 = 1/6"}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          <span className="rounded-xl border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {stageMode === "compare"
              ? t({
                  mr: `काळी टोपी = सर्वात मोठा अपूर्णांक | तिरपा गुणाकार करून काही सेकंदांत तुलना करा`,
                  semi: `Dark cap = Largest fraction | Cross-multiply a×d vs b×c in 2 seconds`,
                  en: `Dark cap highlights the largest fraction in the comparison set`,
                })
              : t({
                  mr: `जेवढ्या अंकांवर रेघ तेवढे ९ व बिना-रेघ अंकांचे तेवढे ० छेदात घ्या (0.ab̅ → (ab−a)/90)`,
                  semi: `Count bar digits → 9s, non-bar digits → 0s in denominator; subtract non-bar part`,
                  en: `Each recurring digit adds a 9 and each non-recurring digit adds a 0`,
                })}
          </span>
        }
      >
        <Canvas camera={{ position: [0, 2.35, 5.8], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          {stageMode === "compare" ? (
            <FractionBarsScene presetIdx={cmpIdx} />
          ) : (
            <RecurringBlocksScene presetIdx={recIdx} />
          )}
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "compare" ? (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {COMPARE_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setCmpIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  cmpIdx === idx
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activeCmp.summary}</p>
        </div>
      ) : (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {RECURRING_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setRecIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  recIdx === idx
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activeRec.summary}</p>
        </div>
      )}
    </div>
  );
}
