"use client";

import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { CircleDot, Layers } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface VennSyllogism3DStageProps {
  compact?: boolean;
}

type SyllogismPattern = "all" | "some" | "no" | "onlyfew";

function SyllogismRingsScene({ pattern }: { pattern: SyllogismPattern }) {
  return (
    <group position={[0, -0.35, 0]}>
      {/* Base board */}
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.14, 2.5]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {pattern === "all" && (
        <>
          {/* Outer Set B (Emerald) */}
          <mesh position={[0, 0.16, 0]}>
            <cylinderGeometry args={[1.38, 1.38, 0.24, 48]} />
            <meshStandardMaterial color="#10b981" transparent opacity={0.55} roughness={0.28} />
          </mesh>
          {/* Inner Set A completely inside B (Indigo) */}
          <mesh position={[0, 0.34, 0]}>
            <cylinderGeometry args={[0.72, 0.72, 0.28, 40]} />
            <meshStandardMaterial color="#4f46e5" roughness={0.3} />
          </mesh>
        </>
      )}

      {pattern === "some" && (
        <>
          {/* Set A Left (Indigo) */}
          <mesh position={[-0.55, 0.22, 0]}>
            <cylinderGeometry args={[1.05, 1.05, 0.26, 44]} />
            <meshStandardMaterial color="#4f46e5" transparent opacity={0.72} roughness={0.3} />
          </mesh>
          {/* Set B Right (Emerald) overlapping */}
          <mesh position={[0.55, 0.24, 0]}>
            <cylinderGeometry args={[1.05, 1.05, 0.26, 44]} />
            <meshStandardMaterial color="#10b981" transparent opacity={0.72} roughness={0.3} />
          </mesh>
          {/* Highlighted Intersection Lens Pillar */}
          <mesh position={[0, 0.42, 0]}>
            <cylinderGeometry args={[0.38, 0.38, 0.28, 32]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.22} />
          </mesh>
        </>
      )}

      {pattern === "no" && (
        <>
          {/* Disjoint Set A (Indigo) */}
          <mesh position={[-1.18, 0.22, 0]}>
            <cylinderGeometry args={[0.82, 0.82, 0.28, 40]} />
            <meshStandardMaterial color="#4f46e5" roughness={0.3} />
          </mesh>
          {/* Crimson No-Touch Barrier Wall */}
          <mesh position={[0, 0.45, 0]}>
            <boxGeometry args={[0.12, 0.85, 1.75]} />
            <meshStandardMaterial color="#e11d48" roughness={0.25} />
          </mesh>
          {/* Disjoint Set B (Emerald) */}
          <mesh position={[1.18, 0.22, 0]}>
            <cylinderGeometry args={[0.82, 0.82, 0.28, 40]} />
            <meshStandardMaterial color="#10b981" roughness={0.3} />
          </mesh>
        </>
      )}

      {pattern === "onlyfew" && (
        <>
          {/* Set A Left (Indigo) */}
          <mesh position={[-0.62, 0.22, 0]}>
            <cylinderGeometry args={[1.02, 1.02, 0.26, 44]} />
            <meshStandardMaterial color="#4f46e5" transparent opacity={0.74} roughness={0.3} />
          </mesh>
          {/* Set B Right (Emerald) */}
          <mesh position={[0.62, 0.24, 0]}>
            <cylinderGeometry args={[1.02, 1.02, 0.26, 44]} />
            <meshStandardMaterial color="#10b981" transparent opacity={0.74} roughness={0.3} />
          </mesh>
          {/* Confirmed Some Part (Amber Overlap) */}
          <mesh position={[0, 0.44, 0]}>
            <cylinderGeometry args={[0.32, 0.32, 0.26, 32]} />
            <meshStandardMaterial color="#f59e0b" roughness={0.22} />
          </mesh>
          {/* Confirmed Some-NOT Part of A (Red Pillar blocked from entering B) */}
          <mesh position={[-1.08, 0.46, 0]}>
            <cylinderGeometry args={[0.3, 0.3, 0.3, 28]} />
            <meshStandardMaterial color="#e11d48" roughness={0.24} />
          </mesh>
        </>
      )}
    </group>
  );
}

function SetUnionScene({
  onlyA,
  both,
  onlyB,
  neither,
}: {
  onlyA: number;
  both: number;
  onlyB: number;
  neither: number;
}) {
  const maxVal = Math.max(onlyA, both, onlyB, neither, 25);
  const scaleH = 2.0 / maxVal;
  const hOnlyA = Math.max(0.18, onlyA * scaleH);
  const hBoth = Math.max(0.18, both * scaleH);
  const hOnlyB = Math.max(0.18, onlyB * scaleH);
  const hNeither = Math.max(0.12, neither * scaleH);

  return (
    <group position={[0, -0.95, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.5, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* Only A (Indigo) */}
      <mesh position={[-1.45, hOnlyA / 2, 0]}>
        <boxGeometry args={[0.72, hOnlyA, 0.72]} />
        <meshStandardMaterial color="#4f46e5" roughness={0.32} />
      </mesh>

      {/* Intersection A∩B (Amber — double-counted core subtracted once!) */}
      <mesh position={[-0.45, hBoth / 2, 0]}>
        <boxGeometry args={[0.72, hBoth, 0.72]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.25} />
      </mesh>

      {/* Only B (Emerald) */}
      <mesh position={[0.55, hOnlyB / 2, 0]}>
        <boxGeometry args={[0.72, hOnlyB, 0.72]} />
        <meshStandardMaterial color="#10b981" roughness={0.32} />
      </mesh>

      {/* Neither (Slate) */}
      <mesh position={[1.55, hNeither / 2, 0]}>
        <boxGeometry args={[0.72, hNeither, 0.72]} />
        <meshStandardMaterial color="#64748b" roughness={0.45} />
      </mesh>
    </group>
  );
}

const PATTERN_DETAILS: Record<
  SyllogismPattern,
  { label: string; truth: string; falseNote: string }
> = {
  all: {
    label: "सर्व A हे B आहेत (All A are B)",
    truth: "निश्चित सत्य: 'काही B हे A आहेत' आणि 'काही A हे B आहेत' √",
    falseNote: "निश्चित चूक नाही पण संशयित: 'सर्व B हे A आहेत' (फक्त शक्यता ?).",
  },
  some: {
    label: "काही A हे B आहेत (Some A are B)",
    truth: "निश्चित सत्य: 'काही B हे A आहेत' √",
    falseNote: "सावधान: 'काही A हे B नाहीत' निश्चित सत्य नसते (फक्त शक्यता ?).",
  },
  no: {
    label: "कोणताही A हा B नाही (No A is B)",
    truth: "निश्चित सत्य: 'कोणताही B हा A नाही' व 'काही A हे B नाहीत' √",
    falseNote: "होकारार्थी निष्कर्ष ('काही A हे B आहेत') १००% चूक ×.",
  },
  onlyfew: {
    label: "फक्त काही A हे B आहेत (Only a few)",
    truth: "दुहेरी सत्य: 'काही A हे B' (पिवळा) + 'काही A हे B नाहीत' (लाल) दोन्ही √!",
    falseNote: "महत्त्वाचा ट्रॅप: 'सर्व A हे B असण्याची शक्यता' १००% अशक्य (चूक ×)!",
  },
};

export function VennSyllogism3DStage({ compact = false }: VennSyllogism3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [stageMode, setStageMode] = useState<"syllogism" | "setcount">("syllogism");
  const [pattern, setPattern] = useState<SyllogismPattern>("all");

  const [totalStudents] = useState(60);
  const [countA, setCountA] = useState(35);
  const [countB, setCountB] = useState(30);
  const [bothAB, setBothAB] = useState(15);

  const safeBoth = Math.min(bothAB, countA, countB);
  const onlyA = countA - safeBoth;
  const onlyB = countB - safeBoth;
  const unionAB = onlyA + safeBoth + onlyB;
  const neither = Math.max(0, totalStudents - unionAB);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("syllogism")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "syllogism"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <CircleDot className="h-3.5 w-3.5" />
            {t({
              mr: "वेन विधाने 3D (All / Some / No)",
              semi: "3D Venn Rings (All/Some/No)",
              en: "3D Venn Rings",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("setcount")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "setcount"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            {t({
              mr: "संच मोजणी 3D (Only A + Both + Only B)",
              semi: "3D Set Union Stack",
              en: "3D Set Union Stack",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-900 tabular-nums">
          {stageMode === "syllogism"
            ? PATTERN_DETAILS[pattern].label
            : `किमान एक = ${onlyA} + ${safeBoth} + ${onlyB} = ${unionAB}`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          stageMode === "syllogism"
            ? PATTERN_DETAILS[pattern].truth
            : t({
                mr: `निळा (फक्त A = ${onlyA}) + पिवळा (दोन्ही = ${safeBoth}) + हिरवा (फक्त B = ${onlyB}) = ${unionAB}; करडा (दोन्ही नाही = ${neither}).`,
                semi: `Only A=${onlyA}, Both=${safeBoth}, Only B=${onlyB}, Neither=${neither} (Union=${unionAB}/${totalStudents}).`,
                en: `Only A=${onlyA} + Both=${safeBoth} + Only B=${onlyB} = ${unionAB}; Neither=${neither}.`,
              })
        }
      >
        <Canvas camera={{ position: [0, 2.3, 4.7], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          {stageMode === "syllogism" ? (
            <SyllogismRingsScene pattern={pattern} />
          ) : (
            <SetUnionScene
              onlyA={onlyA}
              both={safeBoth}
              onlyB={onlyB}
              neither={neither}
            />
          )}
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "syllogism" ? (
        <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                { id: "all", label: "सर्व A हे B" },
                { id: "some", label: "काही A हे B" },
                { id: "no", label: "कोणताही A नाही B" },
                { id: "onlyfew", label: "फक्त काही A हे B (Trap)" },
              ] as const
            ).map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setPattern(btn.id)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  pattern === btn.id
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-950">
            {PATTERN_DETAILS[pattern].falseNote}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>मराठी (A)</span>
              <span className="text-indigo-700 tabular-nums">{countA}</span>
            </div>
            <input
              type="range"
              min={15}
              max={45}
              step={5}
              value={countA}
              onChange={(e) => setCountA(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>दोन्ही (A∩B)</span>
              <span className="text-amber-700 tabular-nums">{safeBoth}</span>
            </div>
            <input
              type="range"
              min={5}
              max={Math.min(countA, countB)}
              step={5}
              value={safeBoth}
              onChange={(e) => setBothAB(Number(e.target.value))}
              className="w-full accent-amber-600 cursor-pointer"
            />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>हिंदी (B)</span>
              <span className="text-emerald-700 tabular-nums">{countB}</span>
            </div>
            <input
              type="range"
              min={15}
              max={45}
              step={5}
              value={countB}
              onChange={(e) => setCountB(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </label>
        </div>
      )}
    </div>
  );
}
