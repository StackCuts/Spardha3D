"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Blocks, Droplets, Pause, Play, RotateCcw } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface TankWork3DStageProps {
  compact?: boolean;
}

interface TankPreset {
  id: string;
  label: string;
  aHours: number;
  bHours: number;
  cHours: number; // positive number representing drain hours
  aOn: boolean;
  bOn: boolean;
  cOn: boolean;
  summary: string;
}

const TANK_PRESETS: TankPreset[] = [
  {
    id: "two-inlets",
    label: "A(10h) + B(15h)",
    aHours: 10,
    bHours: 15,
    cHours: 20,
    aOn: true,
    bOn: true,
    cOn: false,
    summary: "LCM = 30 युनिट | A (+3) + B (+2) = +5/hr ⇒ 6 तास",
  },
  {
    id: "two-inlets-leak",
    label: "A(12)+B(15)−C(20)",
    aHours: 12,
    bHours: 15,
    cHours: 20,
    aOn: true,
    bOn: true,
    cOn: true,
    summary: "LCM = 60 युनिट | +5 +4 −3 = +6/hr ⇒ 10 तास",
  },
  {
    id: "leak-trap",
    label: "A(10h) − गळती C(15h)",
    aHours: 10,
    bHours: 15,
    cHours: 15,
    aOn: true,
    bOn: false,
    cOn: true,
    summary: "LCM = 30 युनिट | +3 − 2 = +1/hr ⇒ 30 तास",
  },
  {
    id: "mpsc-trio",
    label: "A(6)+B(8)−C(12)",
    aHours: 6,
    bHours: 8,
    cHours: 12,
    aOn: true,
    bOn: true,
    cOn: true,
    summary: "LCM = 24 युनिट | +4 +3 −2 = +5/hr ⇒ 4.8 तास (4h 48m)",
  },
];

interface WorkScenario {
  id: string;
  label: string;
  aDays: number;
  bDays: number;
  lcmWork: number;
  leaveAfterDays: number | null; // null = together, number = A leaves after k days
  alternateDays: boolean;
  answerLabel: string;
  summary: string;
}

const WORK_SCENARIOS: WorkScenario[] = [
  {
    id: "together",
    label: "एकत्र: A(12d) + B(15d)",
    aDays: 12,
    bDays: 15,
    lcmWork: 60,
    leaveAfterDays: null,
    alternateDays: false,
    answerLabel: "6⅔ दिवस",
    summary: "A = 5/day, B = 4/day ⇒ एकत्र 9/day ⇒ 60 ÷ 9 = 6⅔ दिवस",
  },
  {
    id: "leave-after",
    label: "सोडून जाणे: A(10d), B(15d)",
    aDays: 10,
    bDays: 15,
    lcmWork: 30,
    leaveAfterDays: 4,
    alternateDays: false,
    answerLabel: "एकूण 9d (शेष B=5d)",
    summary: "4 दिवस एकत्र: (3+2)×4 = 20 पूर्ण; उरलेले 10 ÷ 2 = 5 दिवसांत B करेल",
  },
  {
    id: "alternate",
    label: "आलटून-पालटून (10d, 15d)",
    aDays: 10,
    bDays: 15,
    lcmWork: 30,
    leaveAfterDays: null,
    alternateDays: true,
    answerLabel: "12 दिवस",
    summary: "2 दिवसांचा cycle: 3 + 2 = 5 युनिट ⇒ 6 cycles × 2 = 12 दिवस!",
  },
];

function gcd(a: number, b: number): number {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function lcm(a: number, b: number): number {
  return Math.round((a * b) / gcd(a, b));
}

function formatHours(hours: number): string {
  if (!Number.isFinite(hours) || hours <= 0) return "भरणार नाही";
  const whole = Math.floor(hours);
  const mins = Math.round((hours - whole) * 60);
  if (mins === 60) return `${whole + 1} तास`;
  if (mins === 0) return `${whole} तास`;
  return `${whole} तास ${mins} मि.`;
}

function TankScene({
  progress,
  aOn,
  bOn,
  cOn,
  isPlaying,
  netRateSign,
  onTickProgress,
}: {
  progress: number;
  aOn: boolean;
  bOn: boolean;
  cOn: boolean;
  isPlaying: boolean;
  netRateSign: number; // +1 filling, -1 draining, 0 stalled
  onTickProgress: (next: number) => void;
}) {
  const progressRef = useRef(progress);
  const isPlayingRef = useRef(isPlaying);
  const netSignRef = useRef(netRateSign);
  const tickTimerRef = useRef(0);
  const streamARef = useRef<THREE.Mesh>(null);
  const streamBRef = useRef<THREE.Mesh>(null);
  const streamCRef = useRef<THREE.Mesh>(null);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    netSignRef.current = netRateSign;
  }, [netRateSign]);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    const pulse = 0.88 + 0.12 * Math.sin(t * 9);
    if (streamARef.current) streamARef.current.scale.set(pulse, 1, pulse);
    if (streamBRef.current) streamBRef.current.scale.set(pulse, 1, pulse);
    if (streamCRef.current) streamCRef.current.scale.set(pulse, 1, pulse);

    if (!isPlayingRef.current || netSignRef.current === 0) return;

    const dir = netSignRef.current > 0 ? 1 : -1;
    let next = progressRef.current + dir * delta * 0.18;
    if (dir > 0 && next >= 1) next = 0.04;
    if (dir < 0 && next <= 0.02) next = 0.96;

    progressRef.current = next;
    tickTimerRef.current += delta;
    if (tickTimerRef.current >= 0.06) {
      tickTimerRef.current = 0;
      onTickProgress(next);
    }
  });

  const tankH = 2.2;
  const tankY = -0.15;
  const fillClamped = Math.max(0.03, Math.min(0.98, progress));
  const waterH = tankH * fillClamped;
  const waterCenterY = tankY - tankH / 2 + waterH / 2;

  return (
    <group>
      {/* Floor base */}
      <mesh position={[0, tankY - tankH / 2 - 0.16, 0]} receiveShadow>
        <cylinderGeometry args={[1.65, 1.8, 0.16, 36]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* Bottom & Top Metallic Rims */}
      <mesh position={[0, tankY - tankH / 2 - 0.04, 0]}>
        <cylinderGeometry args={[1.08, 1.12, 0.08, 36]} />
        <meshStandardMaterial color="#334155" metalness={0.5} roughness={0.35} />
      </mesh>
      <mesh position={[0, tankY + tankH / 2 + 0.03, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.02, 0.045, 12, 42]} />
        <meshStandardMaterial color="#475569" metalness={0.55} roughness={0.3} />
      </mesh>

      {/* 25%, 50%, 75% Level Marker Rings */}
      {[0.25, 0.5, 0.75].map((lvl) => (
        <mesh
          key={lvl}
          position={[0, tankY - tankH / 2 + tankH * lvl, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        >
          <torusGeometry args={[1.03, 0.012, 8, 42]} />
          <meshStandardMaterial color="#64748b" />
        </mesh>
      ))}

      {/* Inner Animated Water Column */}
      <mesh position={[0, waterCenterY, 0]}>
        <cylinderGeometry args={[0.93, 0.93, waterH, 32]} />
        <meshStandardMaterial
          color={netRateSign < 0 ? "#fb7185" : "#38bdf8"}
          transparent
          opacity={0.78}
          roughness={0.18}
        />
      </mesh>
      {/* Top Water Surface Highlight */}
      <mesh position={[0, waterCenterY + waterH / 2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <circleGeometry args={[0.93, 32]} />
        <meshStandardMaterial
          color={netRateSign < 0 ? "#fda4af" : "#7dd3fc"}
          transparent
          opacity={0.9}
          roughness={0.1}
        />
      </mesh>

      {/* Translucent Glass Tank Wall */}
      <mesh position={[0, tankY, 0]}>
        <cylinderGeometry args={[1.01, 1.01, tankH, 36, 1, true]} />
        <meshStandardMaterial
          color="#cbd5e1"
          transparent
          opacity={0.22}
          roughness={0.08}
          metalness={0.1}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Inlet Pipe A (Left, Indigo) */}
      <group position={[-1.15, tankY + tankH / 2 + 0.35, 0]}>
        <mesh position={[-0.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.09, 0.09, 0.9, 16]} />
          <meshStandardMaterial color={aOn ? "#4338ca" : "#94a3b8"} metalness={0.4} roughness={0.3} />
        </mesh>
        <mesh position={[0.15, -0.14, 0]}>
          <cylinderGeometry args={[0.085, 0.085, 0.28, 16]} />
          <meshStandardMaterial color={aOn ? "#4338ca" : "#94a3b8"} metalness={0.4} roughness={0.3} />
        </mesh>
        {aOn && (
          <mesh ref={streamARef} position={[0.15, -0.78, 0]}>
            <cylinderGeometry args={[0.045, 0.06, 1.05, 12]} />
            <meshStandardMaterial color="#6366f1" transparent opacity={0.85} />
          </mesh>
        )}
      </group>

      {/* Inlet Pipe B (Right, Emerald) */}
      <group position={[1.15, tankY + tankH / 2 + 0.35, 0]}>
        <mesh position={[0.35, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.09, 0.09, 0.9, 16]} />
          <meshStandardMaterial color={bOn ? "#047857" : "#94a3b8"} metalness={0.4} roughness={0.3} />
        </mesh>
        <mesh position={[-0.15, -0.14, 0]}>
          <cylinderGeometry args={[0.085, 0.085, 0.28, 16]} />
          <meshStandardMaterial color={bOn ? "#047857" : "#94a3b8"} metalness={0.4} roughness={0.3} />
        </mesh>
        {bOn && (
          <mesh ref={streamBRef} position={[-0.15, -0.78, 0]}>
            <cylinderGeometry args={[0.045, 0.06, 1.05, 12]} />
            <meshStandardMaterial color="#10b981" transparent opacity={0.85} />
          </mesh>
        )}
      </group>

      {/* Outlet / Leak Pipe C (Bottom-Right, Rose) */}
      <group position={[1.28, tankY - tankH / 2 + 0.14, 0]}>
        <mesh rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.08, 0.08, 0.65, 16]} />
          <meshStandardMaterial color={cOn ? "#be123c" : "#94a3b8"} metalness={0.4} roughness={0.3} />
        </mesh>
        {cOn && progress > 0.04 && (
          <mesh ref={streamCRef} position={[0.32, -0.22, 0]} rotation={[0, 0, -0.22]}>
            <cylinderGeometry args={[0.038, 0.055, 0.48, 12]} />
            <meshStandardMaterial color="#f43f5e" transparent opacity={0.85} />
          </mesh>
        )}
      </group>
    </group>
  );
}

function WorkGridScene({
  scenario,
  dayProgress,
}: {
  scenario: WorkScenario;
  dayProgress: number; // 0..1 of completion
}) {
  // Build up to 10 day-layer slices showing A (Indigo) and B (Emerald) work units
  const layers = useMemo(() => {
    const rateA = scenario.lcmWork / scenario.aDays;
    const rateB = scenario.lcmWork / scenario.bDays;
    const out: { key: string; y: number; aFrac: number; bFrac: number }[] = [];

    if (scenario.alternateDays) {
      // 12 days alternating: odd days A, even days B
      const totalDays = 12;
      const activeDays = Math.max(1, Math.round(dayProgress * totalDays));
      for (let d = 0; d < activeDays; d++) {
        const isA = d % 2 === 0;
        out.push({
          key: `alt-${d}`,
          y: -1.1 + d * 0.21,
          aFrac: isA ? rateA / (rateA + rateB) : 0,
          bFrac: isA ? 0 : rateB / (rateA + rateB),
        });
      }
      return { layers: out, maxLayers: totalDays };
    }

    if (scenario.leaveAfterDays !== null) {
      // 4 days together (rateA+rateB = 5u/d => 20u) + 5 days B alone (2u/d => 10u) = 9 days
      const totalDays = 9;
      const activeDays = Math.max(1, Math.round(dayProgress * totalDays));
      for (let d = 0; d < activeDays; d++) {
        const both = d < scenario.leaveAfterDays;
        out.push({
          key: `lv-${d}`,
          y: -1.0 + d * 0.25,
          aFrac: both ? 0.6 : 0,
          bFrac: 0.4,
        });
      }
      return { layers: out, maxLayers: totalDays };
    }

    // Together: 6.67 days -> render 7 clean slices
    const totalDays = 7;
    const activeDays = Math.max(1, Math.round(dayProgress * totalDays));
    for (let d = 0; d < activeDays; d++) {
      const scale = d === totalDays - 1 ? 0.67 : 1;
      out.push({
        key: `tg-${d}`,
        y: -0.95 + d * 0.28,
        aFrac: (rateA / (rateA + rateB)) * scale,
        bFrac: (rateB / (rateA + rateB)) * scale,
      });
    }
    return { layers: out, maxLayers: totalDays };
  }, [scenario, dayProgress]);

  const targetHeight = layers.maxLayers * (scenario.alternateDays ? 0.21 : scenario.leaveAfterDays ? 0.25 : 0.28);

  return (
    <group>
      {/* Platform */}
      <mesh position={[0, -1.32, 0]} receiveShadow>
        <boxGeometry args={[3.4, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>

      {/* Target Total Work Cage */}
      <mesh position={[0, -1.2 + targetHeight / 2, 0]}>
        <boxGeometry args={[2.55, targetHeight + 0.1, 1.15]} />
        <meshStandardMaterial color="#94a3b8" wireframe transparent opacity={0.45} />
      </mesh>

      {/* Filled Efficiency Blocks per Day */}
      {layers.layers.map((layer) => {
        const aW = Math.max(0.01, layer.aFrac * 2.3);
        const bW = Math.max(0.01, layer.bFrac * 2.3);
        return (
          <group key={layer.key} position={[0, layer.y, 0]}>
            {layer.aFrac > 0 && (
              <mesh position={[-1.15 + aW / 2, 0, 0]}>
                <boxGeometry args={[aW - 0.04, 0.16, 0.92]} />
                <meshStandardMaterial color="#4f46e5" roughness={0.35} />
              </mesh>
            )}
            {layer.bFrac > 0 && (
              <mesh position={[layer.aFrac > 0 ? -1.15 + aW + bW / 2 : -1.15 + bW / 2, 0, 0]}>
                <boxGeometry args={[bW - 0.04, 0.16, 0.92]} />
                <meshStandardMaterial color="#10b981" roughness={0.35} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function TankWork3DStage({ compact = false }: TankWork3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const [mode, setMode] = useState<"tank" | "work">("tank");
  const [presetIdx, setPresetIdx] = useState(1); // default Leak Trap 12,15,-20 -> 10h
  const [aOn, setAOn] = useState(TANK_PRESETS[1].aOn);
  const [bOn, setBOn] = useState(TANK_PRESETS[1].bOn);
  const [cOn, setCOn] = useState(TANK_PRESETS[1].cOn);
  const [progress, setProgress] = useState(0.55);
  const [isPlaying, setIsPlaying] = useState(true);

  const [workIdx, setWorkIdx] = useState(0);
  const [workDayProgress, setWorkDayProgress] = useState(0.85);

  const activeTank = TANK_PRESETS[presetIdx];
  const activeWork = WORK_SCENARIOS[workIdx];

  const tankStats = useMemo(() => {
    const activeHours = [
      aOn ? activeTank.aHours : null,
      bOn ? activeTank.bHours : null,
      cOn ? activeTank.cHours : null,
    ].filter((v): v is number => v !== null);
    const cap =
      activeHours.length > 0
        ? activeHours.reduce((acc, h) => lcm(acc, h), 1)
        : lcm(activeTank.aHours, activeTank.bHours);
    const rateA = aOn ? cap / activeTank.aHours : 0;
    const rateB = bOn ? cap / activeTank.bHours : 0;
    const rateC = cOn ? -(cap / activeTank.cHours) : 0;
    const net = rateA + rateB + rateC;
    const timeLabel =
      net > 0
        ? `${formatHours(cap / net)} भरेल`
        : net < 0
          ? `${formatHours(cap / Math.abs(net))} रिकामा`
          : "स्थिर (Net 0)";
    return { cap, rateA, rateB, rateC, net, timeLabel };
  }, [activeTank, aOn, bOn, cOn]);

  const applyTankPreset = (idx: number) => {
    const p = TANK_PRESETS[idx];
    setPresetIdx(idx);
    setAOn(p.aOn);
    setBOn(p.bOn);
    setCOn(p.cOn);
    setProgress(p.cOn && !p.bOn && p.aHours > p.cHours ? 0.85 : 0.38);
    setIsPlaying(true);
  };

  return (
    <div className="space-y-3">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("tank")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "tank" ? "bg-white text-indigo-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Droplets className="h-3.5 w-3.5" />
            {t({ mr: "नळ व गळती 3D", semi: "Pipes & Tank 3D", en: "3D Tank & Pipes" })}
          </button>
          <button
            type="button"
            onClick={() => setMode("work")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "work" ? "bg-white text-emerald-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Blocks className="h-3.5 w-3.5" />
            {t({ mr: "LCM काम-ब्लॉक्स", semi: "LCM Work Grid", en: "LCM Work Blocks" })}
          </button>
        </div>

        <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-extrabold text-indigo-900 tabular-nums">
          {mode === "tank"
            ? `LCM ${tankStats.cap}L • Net ${tankStats.net >= 0 ? "+" : ""}${tankStats.net}/hr`
            : `LCM = ${activeWork.lcmWork} • ${activeWork.answerLabel}`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-60" : "h-64 sm:h-72"}
        hudTopLeft={
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
            {mode === "tank" ? (
              <>
                <span className="text-indigo-300">■ नळ A (+{activeTank.aHours}h)</span>
                <span className="text-emerald-300">■ नळ B (+{activeTank.bHours}h)</span>
                <span className="text-rose-300">■ गळती C (−{activeTank.cHours}h)</span>
              </>
            ) : (
              <>
                <span className="text-indigo-300">■ कामगार A</span>
                <span className="text-emerald-300">■ कामगार B</span>
              </>
            )}
          </div>
        }
        hudBottom={
          <span className="rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
            {mode === "tank"
              ? `पाणी पातळी: ${Math.round(progress * 100)}% (${Math.round(progress * tankStats.cap)}/${tankStats.cap} युनिट) • ${tankStats.timeLabel}`
              : activeWork.summary}
          </span>
        }
      >
        <Canvas dpr={[1, 2]} camera={{ position: [0.4, 2.0, 5.1], fov: 42 }}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 8, 5]} intensity={1.0} />
          <directionalLight position={[-4, 4, -4]} intensity={0.45} />

          {mode === "tank" ? (
            <TankScene
              progress={progress}
              aOn={aOn}
              bOn={bOn}
              cOn={cOn}
              isPlaying={isPlaying}
              netRateSign={tankStats.net > 0 ? 1 : tankStats.net < 0 ? -1 : 0}
              onTickProgress={setProgress}
            />
          ) : (
            <WorkGridScene scenario={activeWork} dayProgress={workDayProgress} />
          )}

          <StageOrbitControls ref={controlsRef} />
        </Canvas>
      </StageViewportShell>

      {mode === "tank" ? (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap gap-1.5">
            {TANK_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => applyTankPreset(idx)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer transition ${
                  presetIdx === idx
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-2 text-xs">
            <button
              type="button"
              onClick={() => setAOn((v) => !v)}
              className={`rounded-lg border px-2 py-1.5 font-bold cursor-pointer ${
                aOn
                  ? "border-indigo-300 bg-indigo-50 text-indigo-900"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              नळ A: {aOn ? `ON (+${tankStats.cap / activeTank.aHours})` : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setBOn((v) => !v)}
              className={`rounded-lg border px-2 py-1.5 font-bold cursor-pointer ${
                bOn
                  ? "border-emerald-300 bg-emerald-50 text-emerald-900"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              नळ B: {bOn ? `ON (+${tankStats.cap / activeTank.bHours})` : "OFF"}
            </button>
            <button
              type="button"
              onClick={() => setCOn((v) => !v)}
              className={`rounded-lg border px-2 py-1.5 font-bold cursor-pointer ${
                cOn
                  ? "border-rose-300 bg-rose-50 text-rose-900"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              गळती C: {cOn ? `ON (−${tankStats.cap / activeTank.cHours})` : "OFF"}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsPlaying((p) => !p)}
              className="inline-flex items-center gap-1 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
            >
              {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {isPlaying ? "थांबा" : "सुरू"}
            </button>
            <button
              type="button"
              onClick={() => setProgress(0.08)}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-bold text-slate-700 cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
            <input
              type="range"
              min={4}
              max={98}
              value={Math.round(progress * 100)}
              onChange={(e) => {
                setIsPlaying(false);
                setProgress(Number(e.target.value) / 100);
              }}
              aria-label="Tank level scrubber"
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </div>
        </div>
      ) : (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap gap-1.5">
            {WORK_SCENARIOS.map((sc, idx) => (
              <button
                key={sc.id}
                type="button"
                onClick={() => {
                  setWorkIdx(idx);
                  setWorkDayProgress(1);
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer transition ${
                  workIdx === idx
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {sc.label}
              </button>
            ))}
          </div>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>दिवसानुसार प्रगती (Day Progress)</span>
              <span className="text-emerald-700 tabular-nums">
                {Math.round(workDayProgress * 100)}% ({Math.round(workDayProgress * activeWork.lcmWork)}/{activeWork.lcmWork} युनिट)
              </span>
            </div>
            <input
              type="range"
              min={10}
              max={100}
              value={Math.round(workDayProgress * 100)}
              onChange={(e) => setWorkDayProgress(Number(e.target.value) / 100)}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </label>
        </div>
      )}
    </div>
  );
}
