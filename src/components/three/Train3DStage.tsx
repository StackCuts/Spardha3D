"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { ArrowLeftRight, Pause, Play, RotateCcw, TrainFront } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface Train3DStageProps {
  compact?: boolean;
}

// 1 Three.js world unit = 50 meters so 100m..400m scenes fit comfortably
const M_TO_UNIT = 1 / 50;

function RailwayTrack({ zOffset = 0 }: { zOffset?: number }) {
  const sleepers = useMemo(() => {
    const arr: number[] = [];
    for (let x = -7.2; x <= 7.2; x += 0.45) {
      arr.push(x);
    }
    return arr;
  }, []);

  return (
    <group position={[0, 0, zOffset]}>
      {/* Gravel Ballast Bed */}
      <mesh position={[0, 0.015, 0]}>
        <boxGeometry args={[15.2, 0.03, 0.85]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.9} />
      </mesh>
      {/* Sleepers */}
      {sleepers.map((x, idx) => (
        <mesh key={idx} position={[x, 0.04, 0]}>
          <boxGeometry args={[0.12, 0.03, 0.62]} />
          <meshStandardMaterial color="#78350f" roughness={0.85} />
        </mesh>
      ))}
      {/* Left & Right Steel Rails */}
      <mesh position={[0, 0.075, -0.2]}>
        <boxGeometry args={[15.0, 0.04, 0.05]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.25} />
      </mesh>
      <mesh position={[0, 0.075, 0.2]}>
        <boxGeometry args={[15.0, 0.04, 0.05]} />
        <meshStandardMaterial color="#334155" metalness={0.7} roughness={0.25} />
      </mesh>
    </group>
  );
}

function TrainAssembly({
  lengthUnits,
  bodyColor,
  cabColor,
  zOffset = 0,
  facing = 1,
}: {
  lengthUnits: number;
  bodyColor: string;
  cabColor: string;
  zOffset?: number;
  facing?: 1 | -1;
}) {
  // Centered around local origin x in [-lengthUnits/2, +lengthUnits/2]
  const coachCount = Math.max(2, Math.round(lengthUnits / 0.95));
  const segLen = lengthUnits / coachCount;
  const gap = 0.05;

  return (
    <group position={[0, 0.095, zOffset]} scale={[facing, 1, 1]}>
      {Array.from({ length: coachCount }).map((_, idx) => {
        const isEngine = idx === coachCount - 1;
        const cx = -lengthUnits / 2 + segLen * (idx + 0.5);
        return (
          <group key={idx} position={[cx, 0, 0]}>
            <mesh position={[0, isEngine ? 0.23 : 0.21, 0]}>
              <boxGeometry
                args={[
                  Math.max(0.25, segLen - gap),
                  isEngine ? 0.36 : 0.32,
                  0.42,
                ]}
              />
              <meshStandardMaterial
                color={isEngine ? cabColor : bodyColor}
                roughness={0.35}
                metalness={0.15}
              />
            </mesh>
            {/* Roof strip */}
            <mesh position={[0, isEngine ? 0.42 : 0.38, 0]}>
              <boxGeometry args={[Math.max(0.22, segLen - gap - 0.04), 0.04, 0.36]} />
              <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
            </mesh>
            {/* Headlight on front nose of engine */}
            {isEngine && (
              <mesh position={[Math.max(0.25, segLen - gap) / 2 + 0.01, 0.2, 0]}>
                <boxGeometry args={[0.04, 0.1, 0.18]} />
                <meshStandardMaterial
                  color="#fde047"
                  emissive="#facc15"
                  emissiveIntensity={0.65}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function PlatformCrossingScene({
  trainLenM,
  platformLenM,
  progress,
  playing,
  onProgressEnd,
}: {
  trainLenM: number;
  platformLenM: number;
  progress: number;
  playing: boolean;
  onProgressEnd: (nextProgress: number) => void;
}) {
  const trainRef = useRef<THREE.Group>(null);
  const progressRef = useRef(progress);
  const tickRef = useRef(0);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  const trainU = trainLenM * M_TO_UNIT;
  const platU = platformLenM * M_TO_UNIT;
  const startX = -platU / 2 - trainU / 2;
  const endX = platU / 2 + trainU / 2;

  useFrame((_, delta) => {
    if (!trainRef.current) return;
    if (playing) {
      let next = progressRef.current + delta * 0.24;
      if (next >= 1) next = 0;
      progressRef.current = next;
      tickRef.current += delta;
      if (tickRef.current >= 0.08) {
        tickRef.current = 0;
        onProgressEnd(next);
      }
    }
    const cur = THREE.MathUtils.lerp(startX, endX, progressRef.current);
    trainRef.current.position.x = cur;
  });

  return (
    <group>
      {/* Ground Base */}
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[16, 0.08, 6]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.95} />
      </mesh>

      <RailwayTrack zOffset={0} />

      {/* Platform / Bridge OR Zero-width Signal Pole */}
      {platformLenM > 0 ? (
        <group position={[0, 0.14, -0.78]}>
          <mesh>
            <boxGeometry args={[platU, 0.28, 0.72]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
          </mesh>
          {/* Yellow Safety Edge */}
          <mesh position={[0, 0.145, 0.32]}>
            <boxGeometry args={[platU, 0.025, 0.08]} />
            <meshStandardMaterial color="#eab308" roughness={0.4} />
          </mesh>
        </group>
      ) : (
        <group position={[0, 0.55, -0.58]}>
          <mesh>
            <cylinderGeometry args={[0.045, 0.055, 1.1, 16]} />
            <meshStandardMaterial color="#15803d" roughness={0.4} />
          </mesh>
          <mesh position={[0, 0.52, 0.06]}>
            <sphereGeometry args={[0.1, 16, 16]} />
            <meshStandardMaterial color="#22c55e" emissive="#16a34a" emissiveIntensity={0.5} />
          </mesh>
        </group>
      )}

      {/* Animated Train */}
      <group ref={trainRef} position={[THREE.MathUtils.lerp(startX, endX, progress), 0, 0]}>
        <TrainAssembly lengthUnits={trainU} bodyColor="#2563eb" cabColor="#ea580c" />
      </group>
    </group>
  );
}

function RelativeTrainsScene({
  len1M,
  len2M,
  direction,
  progress,
  playing,
  onProgressEnd,
}: {
  len1M: number;
  len2M: number;
  direction: "opposite" | "same";
  progress: number;
  playing: boolean;
  onProgressEnd: (nextProgress: number) => void;
}) {
  const train1Ref = useRef<THREE.Group>(null);
  const train2Ref = useRef<THREE.Group>(null);
  const progressRef = useRef(progress);
  const tickRef = useRef(0);

  useEffect(() => {
    progressRef.current = progress;
  }, [progress]);

  const u1 = len1M * M_TO_UNIT;
  const u2 = len2M * M_TO_UNIT;
  const totalU = u1 + u2;

  useFrame((_, delta) => {
    if (playing) {
      let next = progressRef.current + delta * 0.25;
      if (next >= 1) next = 0;
      progressRef.current = next;
      tickRef.current += delta;
      if (tickRef.current >= 0.08) {
        tickRef.current = 0;
        onProgressEnd(next);
      }
    }

    const p = progressRef.current;
    if (direction === "opposite") {
      // Train 1 moves Left -> Right across center; Train 2 moves Right -> Left across center
      const x1 = -totalU / 2 + p * (totalU * 0.55);
      const x2 = totalU / 2 - p * (totalU * 0.55);
      if (train1Ref.current) train1Ref.current.position.x = x1;
      if (train2Ref.current) train2Ref.current.position.x = x2;
    } else {
      // Faster Train 1 overtakes slower Train 2 moving Right
      const x2 = -1.2 + p * 2.4;
      const x1 = x2 - totalU / 2 + p * totalU;
      if (train1Ref.current) train1Ref.current.position.x = x1;
      if (train2Ref.current) train2Ref.current.position.x = x2;
    }
  });

  const p0 = progress;
  const initX1 =
    direction === "opposite"
      ? -totalU / 2 + p0 * (totalU * 0.55)
      : -1.2 + p0 * 2.4 - totalU / 2 + p0 * totalU;
  const initX2 =
    direction === "opposite" ? totalU / 2 - p0 * (totalU * 0.55) : -1.2 + p0 * 2.4;

  return (
    <group>
      <mesh position={[0, -0.04, 0]}>
        <boxGeometry args={[16, 0.08, 6]} />
        <meshStandardMaterial color="#f1f5f9" roughness={0.95} />
      </mesh>
      <RailwayTrack zOffset={-0.55} />
      <RailwayTrack zOffset={0.55} />

      <group ref={train1Ref} position={[initX1, 0, -0.55]}>
        <TrainAssembly lengthUnits={u1} bodyColor="#2563eb" cabColor="#1d4ed8" facing={1} />
      </group>
      <group ref={train2Ref} position={[initX2, 0, 0.55]}>
        <TrainAssembly
          lengthUnits={u2}
          bodyColor="#f97316"
          cabColor="#c2410c"
          facing={direction === "opposite" ? -1 : 1}
        />
      </group>
    </group>
  );
}

export function Train3DStage({ compact = false }: Train3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [mode, setMode] = useState<"platform" | "two-trains">("platform");
  const [trainLenM, setTrainLenM] = useState(180);
  const [platformLenM, setPlatformLenM] = useState(220);
  const [speed1Kmh, setSpeed1Kmh] = useState(72);

  // Two trains mode params
  const [direction, setDirection] = useState<"opposite" | "same">("opposite");
  const [train2LenM, setTrain2LenM] = useState(140);
  const [speed2Kmh, setSpeed2Kmh] = useState(36);

  const [progress, setProgress] = useState(0.18);
  const [playing, setPlaying] = useState(false);

  const totalDistM =
    mode === "platform" ? trainLenM + platformLenM : trainLenM + train2LenM;

  const relSpeedKmh =
    mode === "platform"
      ? speed1Kmh
      : direction === "opposite"
        ? speed1Kmh + speed2Kmh
        : Math.max(9, Math.abs(speed1Kmh - speed2Kmh));

  const relSpeedMs = Number(((relSpeedKmh * 5) / 18).toFixed(2));
  const crossingTimeSec = Number((totalDistM / relSpeedMs).toFixed(2));

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => {
              setMode("platform");
              setPlaying(false);
              setProgress(0.15);
            }}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "platform" ? "bg-white text-blue-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <TrainFront className="h-3.5 w-3.5" />
            {t({ mr: "रेल्वे व पूल/खांब", semi: "Train + Platform", en: "Train + Bridge" })}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("two-trains");
              setPlaying(false);
              setProgress(0.15);
            }}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "two-trains" ? "bg-white text-orange-700 shadow-xs" : "text-slate-600"
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            {t({ mr: "दोन रेल्वे (सापेक्ष वेग)", semi: "Two Trains Relative", en: "2 Trains Relative" })}
          </button>
        </div>

        <span className="rounded-lg border border-sky-200 bg-sky-50 px-2.5 py-1 text-[11px] font-extrabold text-sky-900 tabular-nums">
          अंतर: {totalDistM}m • वेळ: {crossingTimeSec}s
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-56" : "h-64 sm:h-72"}
        hudTopLeft={
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
            <span>{relSpeedKmh} km/h × 5/18 = {relSpeedMs} m/s</span>
          </div>
        }
        hudBottom={
          <span className="rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
            वेळ = {totalDistM}m ÷ {relSpeedMs} m/s = {crossingTimeSec} सेकंद
          </span>
        }
      >
        <Canvas dpr={[1, 2]} camera={{ position: [0, 3.8, 7.6], fov: 42 }}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[6, 10, 6]} intensity={1.1} />
          <directionalLight position={[-5, 4, -5]} intensity={0.45} />

          {mode === "platform" ? (
            <PlatformCrossingScene
              trainLenM={trainLenM}
              platformLenM={platformLenM}
              progress={progress}
              playing={playing}
              onProgressEnd={setProgress}
            />
          ) : (
            <RelativeTrainsScene
              len1M={trainLenM}
              len2M={train2LenM}
              direction={direction}
              progress={progress}
              playing={playing}
              onProgressEnd={setProgress}
            />
          )}

          <StageOrbitControls ref={controlsRef} />
        </Canvas>
      </StageViewportShell>

      {/* Play/Pause + Scrubber + Parameters */}
      <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="inline-flex items-center gap-1 rounded-lg bg-blue-700 px-3 py-1.5 text-xs font-extrabold text-white hover:bg-blue-800 cursor-pointer shrink-0"
          >
            {playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
            {playing ? "थांबवा" : "चालवा (Run)"}
          </button>
          <input
            type="range"
            min={0}
            max={1}
            step={0.01}
            value={progress}
            onChange={(e) => {
              setPlaying(false);
              setProgress(Number(e.target.value));
            }}
            aria-label="Train Crossing Progress"
            className="flex-1 accent-blue-700 cursor-pointer"
          />
          <button
            type="button"
            onClick={() => {
              setPlaying(false);
              setProgress(0);
            }}
            aria-label="Reset Train Position"
            className="rounded-lg border border-slate-200 bg-slate-50 p-1.5 text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>

        {mode === "platform" ? (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs">
            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>रेल्वे लांबी (L₁)</span>
                <span className="text-blue-700">{trainLenM} m</span>
              </div>
              <input
                type="range"
                min={100}
                max={300}
                step={20}
                value={trainLenM}
                onChange={(e) => setTrainLenM(Number(e.target.value))}
                className="w-full accent-blue-700 cursor-pointer"
              />
            </label>

            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>{platformLenM === 0 ? "खांब/झाड (0m)" : "पूल/प्लॅटफॉर्म (L₂)"}</span>
                <span className="text-amber-700">{platformLenM} m</span>
              </div>
              <input
                type="range"
                min={0}
                max={400}
                step={20}
                value={platformLenM}
                onChange={(e) => setPlatformLenM(Number(e.target.value))}
                className="w-full accent-amber-600 cursor-pointer"
              />
            </label>

            <label className="space-y-1">
              <div className="flex justify-between font-bold text-slate-700">
                <span>रेल्वे वेग</span>
                <span className="text-emerald-700">{speed1Kmh} km/h</span>
              </div>
              <input
                type="range"
                min={18}
                max={108}
                step={18}
                value={speed1Kmh}
                onChange={(e) => setSpeed1Kmh(Number(e.target.value))}
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </label>
          </div>
        ) : (
          <div className="space-y-2.5 text-xs">
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  setDirection("opposite");
                  setPlaying(false);
                  setProgress(0.15);
                }}
                className={`rounded-lg py-1.5 font-extrabold cursor-pointer ${
                  direction === "opposite"
                    ? "bg-orange-600 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                विरुद्ध दिशा (बेरीज: v₁ + v₂)
              </button>
              <button
                type="button"
                onClick={() => {
                  setDirection("same");
                  setPlaying(false);
                  setProgress(0.15);
                }}
                className={`rounded-lg py-1.5 font-extrabold cursor-pointer ${
                  direction === "same"
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                समान दिशा (वजाबाकी: v₁ − v₂)
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <label className="space-y-1">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>रेल्वे १ वेग ({trainLenM}m)</span>
                  <span className="text-blue-700">{speed1Kmh} km/h</span>
                </div>
                <input
                  type="range"
                  min={36}
                  max={108}
                  step={18}
                  value={speed1Kmh}
                  onChange={(e) => setSpeed1Kmh(Number(e.target.value))}
                  className="w-full accent-blue-700 cursor-pointer"
                />
              </label>
              <label className="space-y-1">
                <div className="flex justify-between font-bold text-slate-700">
                  <span>रेल्वे २ वेग ({train2LenM}m)</span>
                  <span className="text-orange-700">{speed2Kmh} km/h</span>
                </div>
                <input
                  type="range"
                  min={18}
                  max={90}
                  step={18}
                  value={speed2Kmh}
                  onChange={(e) => setSpeed2Kmh(Number(e.target.value))}
                  className="w-full accent-orange-600 cursor-pointer"
                />
              </label>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {[
                { label: "180m + 140m (72 & 36 km/h)", l1: 180, l2: 140, s1: 72, s2: 36 },
                { label: "140m + 160m (54 & 54 km/h)", l1: 140, l2: 160, s1: 54, s2: 54 },
              ].map((pr) => (
                <button
                  key={pr.label}
                  type="button"
                  onClick={() => {
                    setTrainLenM(pr.l1);
                    setTrain2LenM(pr.l2);
                    setSpeed1Kmh(pr.s1);
                    setSpeed2Kmh(pr.s2);
                    setProgress(0.15);
                  }}
                  className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  {pr.label}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
