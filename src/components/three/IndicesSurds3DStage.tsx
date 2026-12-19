"use client";

import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Layers, Sparkles } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface IndicesSurds3DStageProps {
  compact?: boolean;
}

const LAW_PRESETS = [
  {
    id: "add-powers",
    label: "पाया समान (2² × 2³ = 2⁵ = 32)",
    summary:
      "पाया (2) समान असताना गुणाकारात घात जोडले जातात: 2² (4) × 2³ (8) = 2⁵ (32)!",
    bars: [
      { tag: "2²=4", h: 0.65, color: "#6366f1", cap: false },
      { tag: "2³=8", h: 1.15, color: "#0ea5e9", cap: false },
      { tag: "2⁵=32", h: 2.35, color: "#10b981", cap: true },
    ],
  },
  {
    id: "zero-neg",
    label: "शून्य व ऋण घात (2² → 2¹ → 2⁰=1 → 2⁻¹=0.5)",
    summary:
      "प्रत्येक पायरीला 2 ने भागल्यास 2¹=2 नंतर 2⁰=1 मिळते (0 नव्हे!) आणि 2⁻¹ = 1/2 होते!",
    bars: [
      { tag: "2²=4", h: 2.1, color: "#4f46e5", cap: false },
      { tag: "2¹=2", h: 1.35, color: "#0ea5e9", cap: false },
      { tag: "2⁰=1", h: 0.85, color: "#10b981", cap: true },
      { tag: "2⁻¹=0.5", h: 0.48, color: "#f59e0b", cap: false },
    ],
  },
] as const;

const SURD_PRESETS = [
  {
    id: "infinite12",
    label: "अनंत करणी: √(12 + √(12+...)) ⇒ 3 × 4 = 4 मोठा",
    summary:
      "12 चे लगतचे अवयव 3 × 4 आहेत: '+' मालिका असल्याने मोठा अवयव 4 उत्तर, '−' असल्यास लहान 3!",
    bars: [
      { tag: "3 (माइनस −)", h: 1.25, color: "#64748b", cap: false },
      { tag: "4 (प्लस +)", h: 1.95, color: "#7c3aed", cap: true },
    ],
  },
  {
    id: "compare-lcm",
    label: "करणी तुलना (LCM 12): √2(64) < ³√3(81) < ⁴√5(125)",
    summary:
      "घात (1/2, 1/3, 1/4) ला LCM(12) ने गुणल्यास 2⁶=64, 3⁴=81, 5³=125 मिळतात ⇒ ⁴√5 सर्वात मोठी!",
    bars: [
      { tag: "√2 → 64", h: 1.05, color: "#64748b", cap: false },
      { tag: "³√3 → 81", h: 1.45, color: "#0ea5e9", cap: false },
      { tag: "⁴√5 → 125", h: 2.2, color: "#10b981", cap: true },
    ],
  },
] as const;

function TowerScene({
  bars,
}: {
  bars: ReadonlyArray<{ tag: string; h: number; color: string; cap: boolean }>;
}) {
  const n = bars.length;
  const startX = -((n - 1) * 1.08) / 2;

  return (
    <group position={[0, -1.05, 0]}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[4.8, 0.16, 1.85]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>
      {bars.map((b, idx) => {
        const x = startX + idx * 1.08;
        return (
          <group key={b.tag} position={[x, 0, 0]}>
            <mesh position={[0, b.h / 2, 0]}>
              <boxGeometry args={[0.6, b.h, 0.6]} />
              <meshStandardMaterial color={b.color} roughness={0.28} />
            </mesh>
            {b.cap && (
              <mesh position={[0, b.h + 0.16, 0]}>
                <boxGeometry args={[0.66, 0.11, 0.66]} />
                <meshStandardMaterial color="#0f172a" roughness={0.35} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function IndicesSurds3DStage({ compact = false }: IndicesSurds3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [stageMode, setStageMode] = useState<"laws" | "surds">("laws");
  const [lawIdx, setLawIdx] = useState(0);
  const [surdIdx, setSurdIdx] = useState(0);

  const activeLaw = LAW_PRESETS[lawIdx] ?? LAW_PRESETS[0];
  const activeSurd = SURD_PRESETS[surdIdx] ?? SURD_PRESETS[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("laws")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "laws"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            {t({
              mr: "घातांक नियम (2ⁿ व 2⁰=1) 3D",
              semi: "3D Exponent Laws & Zero Power",
              en: "3D Exponent Laws",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("surds")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "surds"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {t({
              mr: "अनंत करणी व तुलना (LCM) 3D",
              semi: "3D Infinite Surds & Comparison",
              en: "3D Infinite Surds & Comparison",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-extrabold text-indigo-900 tabular-nums">
          {stageMode === "laws"
            ? activeLaw.id === "add-powers"
              ? "2² × 2³ = 2^(2+3) = 32"
              : "2⁰ = 1 | 2⁻¹ = 1/2"
            : activeSurd.id === "infinite12"
              ? "√(12+√(12+...)) = 4 (3×4)"
              : "2⁶(64) < 3⁴(81) < 5³(125) ⇒ ⁴√5"}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          <span className="rounded-xl border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {stageMode === "laws"
              ? t({
                  mr: `काळी टोपी = परिणाम / 2⁰=1 नियम | समान पायात गुणाकारात घात जोडा, भागाकारात वजा करा`,
                  semi: `Dark cap = target output / a⁰=1 | Same base: add powers on ×, subtract on ÷`,
                  en: `Dark cap highlights the final power value or zero-exponent identity`,
                })
              : t({
                  mr: `काळी टोपी = अचूक / सर्वात मोठी करणी | कंस घात (2³)² = 2⁶ आणि साधा घात 2^(3²) = 2⁹ वेगळे!`,
                  semi: `Dark cap = winning surd | Raise fractional powers by LCM(roots) to compare cleanly`,
                  en: `Dark cap highlights the largest surd or infinite nested root answer`,
                })}
          </span>
        }
      >
        <Canvas camera={{ position: [0, 2.35, 5.75], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          <TowerScene bars={stageMode === "laws" ? activeLaw.bars : activeSurd.bars} />
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "laws" ? (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {LAW_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setLawIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  lawIdx === idx
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activeLaw.summary}</p>
        </div>
      ) : (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {SURD_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSurdIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  surdIdx === idx
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activeSurd.summary}</p>
        </div>
      )}
    </div>
  );
}
