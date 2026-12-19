"use client";

import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ArrowLeftRight, CircleDot } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface SeatingRanking3DStageProps {
  compact?: boolean;
}

const RANK_PRESETS = [
  {
    id: "single",
    label: "साधी रांग (L + R − 1)",
    left: 4,
    right: 5,
    total: 8,
    summary: "डावीकडून ४ + उजवीकडून ५ − १ (दुहेरी मोजणी वजा) = एकूण ८ आसने!",
  },
  {
    id: "swap",
    label: "जागा अदलाबदल (Swap)",
    left: 3,
    right: 6,
    total: 8,
    summary: "अदलाबदल झाल्यावर: एकूण = एकाची नवीन जागा (६) + दुसऱ्याची जुनी (३) − १ = ८!",
  },
] as const;

const CIRCLE_MODES = [
  {
    id: "inward",
    label: "केंद्राकडे तोंड (Inward)",
    rightDir: "उजवीकडे = Anti-Clockwise ↺",
    leftDir: "डावीकडे = Clockwise ↻",
  },
  {
    id: "outward",
    label: "केंद्राबाहेर तोंड (Outward)",
    rightDir: "उजवीकडे = Clockwise ↻",
    leftDir: "डावीकडे = Anti-Clockwise ↺",
  },
] as const;

function RowRankingScene({ presetIdx }: { presetIdx: number }) {
  const active = RANK_PRESETS[presetIdx] ?? RANK_PRESETS[0];
  const seats = Array.from({ length: active.total }, (_, i) => i + 1);
  const overlapSeat = active.left; // counted from both left & right in single mode

  return (
    <group position={[0, -0.8, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[5.1, 0.14, 1.7]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {seats.map((seat, idx) => {
        const x = -1.92 + idx * 0.55;
        const isOverlap = seat === overlapSeat;
        const isLeftSide = seat < overlapSeat;
        const h = isOverlap ? 1.35 : 0.72;
        return (
          <group key={`seat-${seat}`} position={[x, 0, 0]}>
            <mesh position={[0, h / 2, 0]}>
              <boxGeometry args={[0.38, h, 0.42]} />
              <meshStandardMaterial
                color={
                  isOverlap ? "#f59e0b" : isLeftSide ? "#3b82f6" : "#10b981"
                }
                roughness={0.28}
              />
            </mesh>
            {isOverlap && (
              <mesh position={[0, h + 0.25, 0]}>
                <boxGeometry args={[0.42, 0.14, 0.44]} />
                <meshStandardMaterial color="#ef4444" roughness={0.25} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function CircularTableScene({ outward }: { outward: boolean }) {
  const seatCount = 6;
  const radius = 1.45;

  return (
    <group position={[0, -0.65, 0]}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <cylinderGeometry args={[2.35, 2.35, 0.14, 36]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* Round Conference Table */}
      <mesh position={[0, 0.36, 0]}>
        <cylinderGeometry args={[0.92, 0.92, 0.14, 32]} />
        <meshStandardMaterial color="#0f766e" roughness={0.35} />
      </mesh>
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.18, 0.26, 0.35, 20]} />
        <meshStandardMaterial color="#475569" roughness={0.45} />
      </mesh>

      {Array.from({ length: seatCount }, (_, idx) => {
        const angle = (idx / seatCount) * Math.PI * 2 - Math.PI / 2;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        const isAnchor = idx === 0;
        const isRightNeighbor = outward ? idx === 5 : idx === 1;
        return (
          <group key={`chair-${idx}`} position={[x, 0, z]}>
            <mesh position={[0, 0.35, 0]}>
              <cylinderGeometry args={[0.24, 0.26, 0.7, 18]} />
              <meshStandardMaterial
                color={
                  isAnchor ? "#f59e0b" : isRightNeighbor ? "#10b981" : "#3b82f6"
                }
                roughness={0.3}
              />
            </mesh>
            {/* Direction marker pointing inward or outward */}
            <mesh
              position={[
                Math.cos(angle) * (outward ? 0.32 : -0.32),
                0.78,
                Math.sin(angle) * (outward ? 0.32 : -0.32),
              ]}
            >
              <sphereGeometry args={[0.11, 14, 14]} />
              <meshStandardMaterial
                color={outward ? "#ef4444" : "#22c55e"}
                roughness={0.25}
              />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function SeatingRanking3DStage({
  compact = false,
}: SeatingRanking3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [stageMode, setStageMode] = useState<"ranking" | "circular">("ranking");
  const [rankIdx, setRankIdx] = useState(0);
  const [circleIdx, setCircleIdx] = useState(0);

  const activeRank = RANK_PRESETS[rankIdx] ?? RANK_PRESETS[0];
  const activeCircle = CIRCLE_MODES[circleIdx] ?? CIRCLE_MODES[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("ranking")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "ranking"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            {t({
              mr: "रांग क्रमवारी (L + R − 1) 3D",
              semi: "3D Row Ranking (L + R − 1)",
              en: "3D Row Ranking",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("circular")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "circular"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <CircleDot className="h-3.5 w-3.5" />
            {t({
              mr: "वर्तुळाकार बैठक (In vs Out) 3D",
              semi: "3D Circular Seating (In/Out)",
              en: "3D Circular Table",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-900 tabular-nums">
          {stageMode === "ranking"
            ? `L(${activeRank.left}) + R(${activeRank.right}) − 1 = ${activeRank.total}`
            : activeCircle.rightDir}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          <span className="rounded-xl border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {stageMode === "ranking"
              ? t({
                  mr: `निळे = डावी बाजू | हिरवे = उजवी | पिवळा खांब (लाल टोपी) = २ वेळा मोजलेला (−1)`,
                  semi: `Blue = Left | Green = Right | Amber+Red = Double-counted (−1)`,
                  en: `Amber seat with Red cap is counted from both ends → subtract 1`,
                })
              : t({
                  mr: `${activeCircle.rightDir} | ${activeCircle.leftDir}`,
                  semi: `${activeCircle.rightDir} | ${activeCircle.leftDir}`,
                  en: `${activeCircle.rightDir} | ${activeCircle.leftDir}`,
                })}
          </span>
        }
      >
        <Canvas camera={{ position: [0, 2.25, 5.8], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          {stageMode === "ranking" ? (
            <RowRankingScene presetIdx={rankIdx} />
          ) : (
            <CircularTableScene outward={activeCircle.id === "outward"} />
          )}
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "ranking" ? (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {RANK_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setRankIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  rankIdx === idx
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activeRank.summary}</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          {CIRCLE_MODES.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setCircleIdx(idx)}
              className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                circleIdx === idx
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
