"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { Building2, PieChart } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface PuzzlesDI3DStageProps {
  compact?: boolean;
}

const PUZZLE_MODES = [
  {
    id: "floors",
    label: "मजले व खोक्यांचे कोडे (5 Floors)",
    clue: "Anchor नियम: 'C हा ३ वर, E हा C च्या लगेच वर (४), A हा सर्वात वर (५)' → उरलेले १ व २ आपोआप बसतात!",
    floors: [
      { floor: 5, tag: "A (Top)", color: "#10b981", highlight: true },
      { floor: 4, tag: "E (लगेच वर)", color: "#0ea5e9", highlight: true },
      { floor: 3, tag: "C (Anchor)", color: "#f59e0b", highlight: true },
      { floor: 2, tag: "D", color: "#6366f1", highlight: false },
      { floor: 1, tag: "B (Bottom)", color: "#64748b", highlight: false },
    ],
  },
  {
    id: "comparison",
    label: "उंची / गुण तुलना (A > B > C)",
    clue: "दिलेला क्रम: ५ > ४ > ३ > २ > १ | जर A सर्वात उंच व C मधोमध (३), तर १ ला एकमेव स्थान उरते!",
    floors: [
      { floor: 5, tag: "Rank 1 (A)", color: "#6366f1", highlight: true },
      { floor: 4, tag: "Rank 2 (E)", color: "#3b82f6", highlight: false },
      { floor: 3, tag: "Rank 3 (C)", color: "#f59e0b", highlight: true },
      { floor: 2, tag: "Rank 4 (D)", color: "#14b8a6", highlight: false },
      { floor: 1, tag: "Rank 5 (B)", color: "#ef4444", highlight: true },
    ],
  },
] as const;

const DI_MODES = [
  {
    id: "pie",
    label: "Pie Chart (360° ↔ 100%)",
    summary: "शिक्षण 108° (30%) + घरभाडे 90° (25%) + अन्न 72° (20%) + प्रवास 54° (15%) + बचत 36° (10%) = 360°",
    slices: [
      { name: "108° (30%)", deg: 108, color: "#10b981", radius: 1.55 },
      { name: "90° (25%)", deg: 90, color: "#3b82f6", radius: 1.48 },
      { name: "72° (20%)", deg: 72, color: "#f59e0b", radius: 1.48 },
      { name: "54° (15%)", deg: 54, color: "#8b5cf6", radius: 1.48 },
      { name: "36° (10%)", deg: 36, color: "#ef4444", radius: 1.48 },
    ],
  },
  {
    id: "bar",
    label: "Bar Graph DI (% वाढ व गुणोत्तर)",
    summary: "स्तंभालेख: २०२१ (40) → २०२२ (50: +25%) → २०२३ (75: +50%) → २०२४ (90: +20%) | झटपट % वाढ पहा!",
    bars: [
      { year: "2021", val: 40, h: 0.9, color: "#64748b" },
      { year: "2022", val: 50, h: 1.15, color: "#3b82f6" },
      { year: "2023", val: 75, h: 1.72, color: "#10b981" },
      { year: "2024", val: 90, h: 2.05, color: "#f59e0b" },
    ],
  },
] as const;

function FloorTowerScene({ presetIdx }: { presetIdx: number }) {
  const mode = PUZZLE_MODES[presetIdx] ?? PUZZLE_MODES[0];

  if (mode.id === "comparison") {
    return (
      <group position={[0, -1.0, 0]}>
        <mesh position={[0, -0.08, 0]} receiveShadow>
          <boxGeometry args={[4.6, 0.16, 1.8]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
        </mesh>
        {mode.floors.map((item, idx) => {
          const x = -1.6 + idx * 0.8;
          const h = 2.1 - idx * 0.34;
          return (
            <group key={item.floor} position={[x, 0, 0]}>
              <mesh position={[0, h / 2, 0]}>
                <boxGeometry args={[0.52, h, 0.54]} />
                <meshStandardMaterial color={item.color} roughness={0.28} />
              </mesh>
              {item.highlight && (
                <mesh position={[0, h + 0.16, 0]}>
                  <boxGeometry args={[0.56, 0.1, 0.58]} />
                  <meshStandardMaterial color="#0f172a" roughness={0.35} />
                </mesh>
              )}
            </group>
          );
        })}
      </group>
    );
  }

  return (
    <group position={[0, -1.05, 0]}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.16, 2.1]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>
      {mode.floors.map((item, idx) => {
        const y = (4 - idx) * 0.44 + 0.22;
        return (
          <group key={item.floor} position={[0, y, 0]}>
            <mesh position={[0, 0, 0]}>
              <boxGeometry args={[item.highlight ? 2.1 : 1.85, 0.36, 1.15]} />
              <meshStandardMaterial color={item.color} roughness={0.3} />
            </mesh>
            {item.highlight && (
              <mesh position={[1.18, 0, 0]}>
                <boxGeometry args={[0.16, 0.36, 0.5]} />
                <meshStandardMaterial color="#0f172a" roughness={0.35} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function PieWedge({
  startAngle,
  sweepAngle,
  radius,
  height,
  color,
  popOffset,
}: {
  startAngle: number;
  sweepAngle: number;
  radius: number;
  height: number;
  color: string;
  popOffset: [number, number, number];
}) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    const steps = Math.max(8, Math.round((sweepAngle / (Math.PI * 2)) * 48));
    for (let i = 0; i <= steps; i++) {
      const a = startAngle + (i / steps) * sweepAngle;
      shape.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
    }
    shape.closePath();

    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: height,
      bevelEnabled: false,
    });
    geo.rotateX(-Math.PI / 2);
    return geo;
  }, [startAngle, sweepAngle, radius, height]);

  return (
    <mesh geometry={geometry} position={popOffset}>
      <meshStandardMaterial color={color} roughness={0.3} />
    </mesh>
  );
}

function DIScene({ modeIdx }: { modeIdx: number }) {
  const active = DI_MODES[modeIdx] ?? DI_MODES[0];

  const pieOffsets = useMemo(() => {
    if (active.id !== "pie") return [];
    let cursor = 0;
    return active.slices.map((s, idx) => {
      const sweep = (s.deg * Math.PI) / 180;
      const mid = cursor + sweep / 2;
      const start = cursor;
      cursor += sweep;
      const pop = idx === 0 ? 0.14 : 0.03;
      return {
        ...s,
        start,
        sweep,
        popOffset: [Math.cos(mid) * pop, idx === 0 ? 0.08 : 0, -Math.sin(mid) * pop] as [
          number,
          number,
          number,
        ],
      };
    });
  }, [active]);

  if (active.id === "pie") {
    return (
      <group position={[0, -0.35, 0]} rotation={[0.35, 0, 0]}>
        <mesh position={[0, -0.06, 0]} receiveShadow>
          <cylinderGeometry args={[1.95, 1.95, 0.1, 48]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
        </mesh>
        {pieOffsets.map((sl) => (
          <PieWedge
            key={sl.name}
            startAngle={sl.start}
            sweepAngle={sl.sweep}
            radius={sl.radius}
            height={0.45}
            color={sl.color}
            popOffset={sl.popOffset}
          />
        ))}
      </group>
    );
  }

  return (
    <group position={[0, -1.05, 0]}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.16, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>
      {active.bars.map((bar, idx) => {
        const x = -1.35 + idx * 0.9;
        return (
          <group key={bar.year} position={[x, 0, 0]}>
            <mesh position={[0, bar.h / 2, 0]}>
              <boxGeometry args={[0.56, bar.h, 0.56]} />
              <meshStandardMaterial color={bar.color} roughness={0.28} />
            </mesh>
            <mesh position={[0, bar.h + 0.14, 0]}>
              <boxGeometry args={[0.6, 0.08, 0.6]} />
              <meshStandardMaterial color="#0f172a" roughness={0.35} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function PuzzlesDI3DStage({ compact = false }: PuzzlesDI3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl>(null);
  const [stageMode, setStageMode] = useState<"puzzle" | "di">("puzzle");
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [diIdx, setDiIdx] = useState(0);

  const activePuzzle = PUZZLE_MODES[puzzleIdx] ?? PUZZLE_MODES[0];
  const activeDI = DI_MODES[diIdx] ?? DI_MODES[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("puzzle")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "puzzle"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Building2 className="h-3.5 w-3.5" />
            {t({
              mr: "मजले व तुलना कोडी 3D",
              semi: "3D Floor & Rank Puzzle",
              en: "3D Floor & Rank Tower",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("di")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "di"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <PieChart className="h-3.5 w-3.5" />
            {t({
              mr: "Pie Chart (360°) व Bar DI 3D",
              semi: "3D Pie & Bar DI Lab",
              en: "3D Pie & Bar Data Int.",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-900 tabular-nums">
          {stageMode === "puzzle"
            ? activePuzzle.id === "floors"
              ? "Anchor: Floor 3 = C"
              : "5 > 4 > 3 > 2 > 1"
            : activeDI.id === "pie"
              ? "100% = 360° | 1% = 3.6°"
              : "Base +50% Jump = ×1.5"}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          <span className="rounded-xl border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {stageMode === "puzzle"
              ? t({
                  mr: `काळी पट्टी = ठोस Anchor अट | आधी ठोस मजले बसवा, मग उरलेले स्लॉट भरा`,
                  semi: `Dark cap = Fixed Anchor Clue | Lock anchors first, fill gaps second`,
                  en: `Dark markers show fixed anchor clues before placing remaining variables`,
                })
              : t({
                  mr:
                    activeDI.id === "pie"
                      ? `हिरवा तुकडा = 108° (30%) | निळा 90° (25%) | पिवळा 72° (20%) | जांभळा 54° (15%) | लाल 36° (10%)`
                      : `२०२१ (40) → २०२२ (50) → २०२३ (75) → २०२४ (90) | फरक ÷ आधीची बेस × 100`,
                  semi:
                    activeDI.id === "pie"
                      ? `108°=30% | 90°=25% | 72°=20% | 54°=15% | 36°=10% (Sum 360°)`
                      : `Bars: 40 → 50 (+25%) → 75 (+50%) → 90 (+20%)`,
                  en:
                    activeDI.id === "pie"
                      ? `Pie slices total 360 degrees (1 percent = 3.6 degrees)`
                      : `Compare consecutive bar heights using Base Change %`,
                })}
          </span>
        }
      >
        <Canvas camera={{ position: [0, 2.35, 5.8], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          {stageMode === "puzzle" ? (
            <FloorTowerScene presetIdx={puzzleIdx} />
          ) : (
            <DIScene modeIdx={diIdx} />
          )}
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "puzzle" ? (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {PUZZLE_MODES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setPuzzleIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  puzzleIdx === idx
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activePuzzle.clue}</p>
        </div>
      ) : (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {DI_MODES.map((m, idx) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setDiIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  diIdx === idx
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {m.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activeDI.summary}</p>
        </div>
      )}
    </div>
  );
}
