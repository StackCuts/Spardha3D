"use client";

import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Binary, Hash } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface NumberSystem3DStageProps {
  compact?: boolean;
}

const CYCLE_PRESETS = [
  {
    id: "cycle4",
    label: "चक्र ४ (अंक 2, 3, 7, 8)",
    summary: "2, 3, 7, 8 च्या घातात दर ४ पायऱ्यांनी एकक अंक रिपीट होतो (बाकी 0 ⇒ घात 4 घ्या!). उदा. 7¹=7, 7²=9, 7³=3, 7⁴=1.",
    pillars: [
      { label: "r=1 (7¹)", val: 7, h: 1.4, color: "#4f46e5" },
      { label: "r=2 (7²)", val: 9, h: 1.8, color: "#0ea5e9" },
      { label: "r=3 (7³)", val: 3, h: 0.8, color: "#10b981" },
      { label: "r=0 (7⁴)", val: 1, h: 0.55, color: "#f59e0b" },
    ],
  },
  {
    id: "cycle2",
    label: "सम-विषम (अंक 4 व 9)",
    summary: "4^विषम = 4, 4^सम = 6 | 9^विषम = 9, 9^सम = 1 — भागाकाराची गरजच नाही, फक्त घात सम का विषम पहा!",
    pillars: [
      { label: "4¹ (Odd)", val: 4, h: 1.0, color: "#3b82f6" },
      { label: "4² (Even)", val: 6, h: 1.45, color: "#10b981" },
      { label: "9¹ (Odd)", val: 9, h: 1.9, color: "#6366f1" },
      { label: "9² (Even)", val: 1, h: 0.5, color: "#f59e0b" },
    ],
  },
] as const;

const BUCKET_PRESETS = [
  {
    id: "primes",
    label: "१–१०० मूळ संख्या (एकूण 25)",
    summary: "१ ते ५० = १५ मूळ | ५१ ते १०० = १० मूळ | टप्पे (1–20: 8, 21–40: 4, 41–60: 5, 61–80: 5, 81–100: 3) = एकूण २५!",
    bars: [
      { tag: "1-20", count: 8, h: 1.8, color: "#4f46e5" },
      { tag: "21-40", count: 4, h: 0.95, color: "#0ea5e9" },
      { tag: "41-60", count: 5, h: 1.2, color: "#10b981" },
      { tag: "61-80", count: 5, h: 1.2, color: "#f59e0b" },
      { tag: "81-100", count: 3, h: 0.75, color: "#ec4899" },
    ],
  },
  {
    id: "zeros",
    label: "n! शेवटचे शून्य (5 चे घात)",
    summary: "10! → 2 शून्य | 25! → 5+1 = 6 शून्य | 50! → 10+2 = 12 शून्य | 100! → 20+4 = 24 शून्य!",
    bars: [
      { tag: "10!", count: 2, h: 0.48, color: "#64748b" },
      { tag: "25!", count: 6, h: 0.85, color: "#3b82f6" },
      { tag: "50!", count: 12, h: 1.35, color: "#10b981" },
      { tag: "100!", count: 24, h: 2.05, color: "#4f46e5" },
    ],
  },
] as const;

function CyclicityScene({ presetIdx }: { presetIdx: number }) {
  const active = CYCLE_PRESETS[presetIdx] ?? CYCLE_PRESETS[0];

  return (
    <group position={[0, -0.95, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <cylinderGeometry args={[2.15, 2.25, 0.14, 48]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>
      {active.pillars.map((p, idx) => {
        const angle = (idx / active.pillars.length) * Math.PI * 2 - Math.PI / 4;
        const r = 1.15;
        const x = Math.cos(angle) * r;
        const z = Math.sin(angle) * r;
        return (
          <group key={p.label} position={[x, 0, z]}>
            <mesh position={[0, p.h / 2, 0]}>
              <cylinderGeometry args={[0.26, 0.28, p.h, 24]} />
              <meshStandardMaterial color={p.color} roughness={0.28} />
            </mesh>
            <mesh position={[0, p.h + 0.14, 0]}>
              <boxGeometry args={[0.38, 0.12, 0.38]} />
              <meshStandardMaterial color="#0f172a" roughness={0.35} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function PrimesZerosScene({ presetIdx }: { presetIdx: number }) {
  const active = BUCKET_PRESETS[presetIdx] ?? BUCKET_PRESETS[0];
  const n = active.bars.length;
  const startX = -((n - 1) * 0.86) / 2;

  return (
    <group position={[0, -1.0, 0]}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.16, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>
      {active.bars.map((b, idx) => {
        const x = startX + idx * 0.86;
        return (
          <group key={b.tag} position={[x, 0, 0]}>
            <mesh position={[0, b.h / 2, 0]}>
              <boxGeometry args={[0.52, b.h, 0.52]} />
              <meshStandardMaterial color={b.color} roughness={0.28} />
            </mesh>
            <mesh position={[0, b.h + 0.14, 0]}>
              <boxGeometry args={[0.56, 0.08, 0.56]} />
              <meshStandardMaterial color="#0f172a" roughness={0.35} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function NumberSystem3DStage({ compact = false }: NumberSystem3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [stageMode, setStageMode] = useState<"cyclicity" | "buckets">("cyclicity");
  const [cycleIdx, setCycleIdx] = useState(0);
  const [bucketIdx, setBucketIdx] = useState(0);

  const activeCycle = CYCLE_PRESETS[cycleIdx] ?? CYCLE_PRESETS[0];
  const activeBucket = BUCKET_PRESETS[bucketIdx] ?? BUCKET_PRESETS[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("cyclicity")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "cyclicity"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Binary className="h-3.5 w-3.5" />
            {t({
              mr: "एकक अंक चक्र (÷ 4) 3D",
              semi: "3D Unit Digit Cycle (÷4)",
              en: "3D Unit Digit Cyclicity",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("buckets")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "buckets"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Hash className="h-3.5 w-3.5" />
            {t({
              mr: "मूळ संख्या (25) व n! शून्य 3D",
              semi: "3D Primes (25) & Zeros n!",
              en: "3D Primes & Trailing Zeros",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-extrabold text-indigo-900 tabular-nums">
          {stageMode === "cyclicity"
            ? activeCycle.id === "cycle4"
              ? "7¹=7 | 7²=9 | 7³=3 | 7⁴=1"
              : "4^Odd=4, 4^Even=6 | 9^Odd=9, 9^Even=1"
            : activeBucket.id === "primes"
              ? "1–50: 15 Primes | 51–100: 10 Primes"
              : "100! = ⌊100/5⌋+⌊100/25⌋ = 24 Zeros"}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          <span className="rounded-xl border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {stageMode === "cyclicity"
              ? t({
                  mr: `0, 1, 5, 6 कधीच बदलत नाहीत | 2, 3, 7, 8 साठी घाताला ÷ 4 करा (बाकी 0 ⇒ घात 4)`,
                  semi: `0,1,5,6 never change | For 2,3,7,8 divide power by 4 (rem 0 ⇒ power 4)`,
                  en: `Divide exponent by 4 for 2, 3, 7, 8; use power 4 when remainder is 0`,
                })
              : t({
                  mr:
                    activeBucket.id === "primes"
                      ? `२ ही एकमेव सम मूळ संख्या! १ हा न मूळ ना संयुक्त — १ ते १०० मध्ये २५ मूळ संख्या`
                      : `n! मधील शून्य मोजण्यासाठी ५ ने सलग भागाकार करा: 100/5=20 + 100/25=4 = 24 शून्य`,
                  semi:
                    activeBucket.id === "primes"
                      ? `2 is only even prime; 1 is neither prime nor composite; Total 1–100 = 25`
                      : `Count 5s in n!: 100/5=20 + 100/25=4 = 24 trailing zeros`,
                  en:
                    activeBucket.id === "primes"
                      ? `25 primes in 1–100 (15 in 1–50, 10 in 51–100)`
                      : `Sum floor(n/5^k) to count trailing zeros in n!`,
                })}
          </span>
        }
      >
        <Canvas camera={{ position: [0, 2.35, 5.8], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          {stageMode === "cyclicity" ? (
            <CyclicityScene presetIdx={cycleIdx} />
          ) : (
            <PrimesZerosScene presetIdx={bucketIdx} />
          )}
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "cyclicity" ? (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {CYCLE_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setCycleIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  cycleIdx === idx
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activeCycle.summary}</p>
        </div>
      ) : (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {BUCKET_PRESETS.map((b, idx) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setBucketIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  bucketIdx === idx
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {b.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activeBucket.summary}</p>
        </div>
      )}
    </div>
  );
}
