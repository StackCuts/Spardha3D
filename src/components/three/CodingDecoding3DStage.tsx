"use client";

import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ArrowLeftRight, Sparkles } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface CodingDecoding3DStageProps {
  compact?: boolean;
}

const EJOTY = [
  { letter: "E", pos: 5, color: "#0ea5e9" },
  { letter: "J", pos: 10, color: "#10b981" },
  { letter: "O", pos: 15, color: "#6366f1" },
  { letter: "T", pos: 20, color: "#f59e0b" },
  { letter: "Y", pos: 25, color: "#ec4899" },
] as const;

const OPPOSITE_PAIRS = [
  { a: "A", aPos: 1, b: "Z", bPos: 26, clue: "आझाद (AZ)" },
  { a: "C", aPos: 3, b: "X", bPos: 24, clue: "सिक्स (CX)" },
  { a: "E", aPos: 5, b: "V", bPos: 22, clue: "इव्हन (EV)" },
  { a: "H", aPos: 8, b: "S", bPos: 19, clue: "हायस्कूल (HS)" },
  { a: "L", aPos: 12, b: "O", bPos: 15, clue: "लव्ह (LO)" },
  { a: "M", aPos: 13, b: "N", bPos: 14, clue: "मॅन (MN)" },
] as const;

function EjotyShiftScene({ shift }: { shift: number }) {
  return (
    <group position={[0, -1.02, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.5, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* 5 EJOTY 5-10-15-20-25 Anchor Towers + shifted partner floating orbs */}
      {EJOTY.map((item, idx) => {
        const x = -1.6 + idx * 0.8;
        const h = (item.pos / 26) * 2.05;
        const shiftedPos = ((item.pos - 1 + shift + 26) % 26) + 1;
        const hShifted = (shiftedPos / 26) * 2.05;
        return (
          <group key={item.letter} position={[x, 0, 0]}>
            {/* Anchor Pillar */}
            <mesh position={[0, h / 2, 0.25]}>
              <boxGeometry args={[0.45, h, 0.45]} />
              <meshStandardMaterial color={item.color} roughness={0.3} />
            </mesh>
            {/* Shifted Target Pillar Behind */}
            <mesh position={[0, hShifted / 2, -0.35]}>
              <boxGeometry args={[0.42, hShifted, 0.42]} />
              <meshStandardMaterial color="#4f46e5" transparent opacity={0.82} roughness={0.28} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function OppositeArchScene({ activeIdx }: { activeIdx: number }) {
  return (
    <group position={[0, -1.02, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.7, 0.14, 1.9]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {OPPOSITE_PAIRS.map((pair, idx) => {
        const x = -1.85 + idx * 0.74;
        const hA = Math.max(0.24, (pair.aPos / 27) * 2.15);
        const hB = Math.max(0.24, (pair.bPos / 27) * 2.15);
        const isActive = idx === activeIdx;
        return (
          <group key={pair.a} position={[x, 0, 0]}>
            {/* Forward letter tower (front row) */}
            <mesh position={[0, hA / 2, 0.34]}>
              <boxGeometry args={[0.42, hA, 0.38]} />
              <meshStandardMaterial color={isActive ? "#4f46e5" : "#94a3b8"} roughness={0.32} />
            </mesh>
            {/* Opposite letter tower stacked on top in background to prove A + B = 27 height! */}
            <mesh position={[0, hB / 2, -0.34]}>
              <boxGeometry args={[0.42, hB, 0.38]} />
              <meshStandardMaterial color={isActive ? "#10b981" : "#cbd5e1"} roughness={0.32} />
            </mesh>
            {/* Constant Sum = 27 Capstone Bridge when active */}
            {isActive && (
              <mesh position={[0, 2.25, 0]}>
                <boxGeometry args={[0.52, 0.12, 1.15]} />
                <meshStandardMaterial color="#f59e0b" roughness={0.22} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function CodingDecoding3DStage({ compact = false }: CodingDecoding3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [stageMode, setStageMode] = useState<"shift" | "opposite">("shift");
  const [shift, setShift] = useState(2);
  const [pairIdx, setPairIdx] = useState(3); // H <-> S

  const shiftedSample = "MPSC"
    .split("")
    .map((ch) => {
      const code = ch.charCodeAt(0) - 65;
      return String.fromCharCode(((code + shift + 26) % 26) + 65);
    })
    .join("");

  const activePair = OPPOSITE_PAIRS[pairIdx] ?? OPPOSITE_PAIRS[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("shift")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "shift"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            {t({
              mr: "EJOTY पाढे व शिफ्ट 3D",
              semi: "3D EJOTY (5-10-15-20-25) & Shift",
              en: "3D EJOTY & Letter Shift",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("opposite")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "opposite"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            {t({
              mr: "विरुद्ध अक्षरे (बेरीज 27) 3D",
              semi: "3D Opposite Pairs (Sum = 27)",
              en: "3D Opposite Pairs (Sum = 27)",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-900 tabular-nums">
          {stageMode === "shift"
            ? `MPSC (${shift >= 0 ? `+${shift}` : shift}) → ${shiftedSample}`
            : `${activePair.a}(${activePair.aPos}) + ${activePair.b}(${activePair.bPos}) = 27`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          stageMode === "shift"
            ? t({
                mr: `E=5, J=10, O=15, T=20, Y=25 हे ५ खांब पाठ असल्यास कोणतेही अक्षर १ सेकंदात मिळते! सध्याचा शिफ्ट: ${shift >= 0 ? `+${shift}` : shift}`,
                semi: `EJOTY = 5-10-15-20-25 anchors let you shift any word fast: MPSC (${shift >= 0 ? `+${shift}` : shift}) → ${shiftedSample}.`,
                en: `EJOTY anchors (5,10,15,20,25) with shift ${shift >= 0 ? `+${shift}` : shift}: MPSC → ${shiftedSample}.`,
              })
            : t({
                mr: `${activePair.clue}: डावीकडून ${activePair.aPos} + उजवीकडून ${activePair.bPos} = नेहमी २७! म्हणजे विरुद्ध अक्षर = 27 − क्रमांक.`,
                semi: `${activePair.clue}: Forward ${activePair.aPos} + Opposite ${activePair.bPos} = 27 always!`,
                en: `${activePair.a}(${activePair.aPos}) ↔ ${activePair.b}(${activePair.bPos}) always sums to 27.`,
              })
        }
      >
        <Canvas camera={{ position: [0, 1.55, 5.1], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          {stageMode === "shift" ? (
            <EjotyShiftScene shift={shift} />
          ) : (
            <OppositeArchScene activeIdx={pairIdx} />
          )}
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "shift" ? (
        <div className="space-y-1 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex justify-between font-bold text-slate-700">
            <span>अक्षर पुढे/मागे सरकवा (Shift k)</span>
            <span className="text-emerald-700 tabular-nums">
              {shift >= 0 ? `+${shift}` : shift} ⇒ MPSC → {shiftedSample}
            </span>
          </div>
          <input
            type="range"
            min={-4}
            max={5}
            step={1}
            value={shift}
            onChange={(e) => setShift(Number(e.target.value))}
            className="w-full accent-emerald-700 cursor-pointer"
          />
        </div>
      ) : (
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          {OPPOSITE_PAIRS.map((p, idx) => (
            <button
              key={p.a}
              type="button"
              onClick={() => setPairIdx(idx)}
              className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                pairIdx === idx
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              {p.a}↔{p.b} ({p.clue})
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
