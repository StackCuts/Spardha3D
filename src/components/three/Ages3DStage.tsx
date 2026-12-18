"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { ArrowLeftRight, Clock } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface Ages3DStageProps {
  compact?: boolean;
}

function gcd(a: number, b: number): number {
  let x = Math.abs(Math.round(a));
  let y = Math.abs(Math.round(b));
  while (y !== 0) {
    const t = y;
    y = x % y;
    x = t;
  }
  return x || 1;
}

function GapLockScene({ yearsOffset }: { yearsOffset: number }) {
  // Base today: Father = 36, Son = 12 => Gap = 24 yrs (always invariant!)
  const ageA = Math.max(4, 36 + yearsOffset);
  const ageB = Math.max(2, 12 + yearsOffset);
  const scaleY = 2.3 / 56;
  const hA = ageA * scaleY;
  const hB = ageB * scaleY;
  const gapH = hA - hB;

  return (
    <group position={[0, -1.08, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* Father / Older Pillar (Indigo) */}
      <mesh position={[-0.9, hA / 2, 0]}>
        <boxGeometry args={[0.8, hA, 0.8]} />
        <meshStandardMaterial color="#4f46e5" roughness={0.32} />
      </mesh>

      {/* Son / Younger Pillar (Sky) */}
      <mesh position={[0.9, hB / 2, 0]}>
        <boxGeometry args={[0.8, hB, 0.8]} />
        <meshStandardMaterial color="#0284c7" roughness={0.32} />
      </mesh>

      {/* Constant 24-year Difference Bar floating above Son up to Father's height! */}
      <mesh position={[0.9, hB + gapH / 2, 0]}>
        <boxGeometry args={[0.68, gapH, 0.68]} />
        <meshStandardMaterial color="#10b981" transparent opacity={0.85} roughness={0.22} />
      </mesh>

      {/* Level Bridge Bar showing Gap equality */}
      <mesh position={[0, hA - 0.03, 0]}>
        <boxGeometry args={[2.55, 0.06, 0.25]} />
        <meshStandardMaterial color="#10b981" roughness={0.25} />
      </mesh>
    </group>
  );
}

function TimelineStationsScene({ pastGap, futureGap }: { pastGap: number; futureGap: number }) {
  const stations = [
    { x: -1.4, ageA: 18 - pastGap, ageB: 16 - pastGap, color: "#64748b" },
    { x: 0, ageA: 18, ageB: 16, color: "#4f46e5" },
    { x: 1.4, ageA: 18 + futureGap, ageB: 16 + futureGap, color: "#059669" },
  ];
  const scaleY = 2.0 / 28;

  return (
    <group position={[0, -1.08, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {stations.map((s, idx) => {
        const hA = Math.max(0.25, s.ageA * scaleY);
        const hB = Math.max(0.2, s.ageB * scaleY);
        return (
          <group key={idx} position={[s.x, 0, 0]}>
            <mesh position={[-0.24, hA / 2, 0]}>
              <boxGeometry args={[0.42, hA, 0.52]} />
              <meshStandardMaterial color={s.color} roughness={0.32} />
            </mesh>
            <mesh position={[0.24, hB / 2, 0]}>
              <boxGeometry args={[0.42, hB, 0.52]} />
              <meshStandardMaterial color="#0284c7" roughness={0.32} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

export function Ages3DStage({ compact = false }: Ages3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const [mode, setMode] = useState<"gaplock" | "ladder">("gaplock");
  const [yearsOffset, setYearsOffset] = useState(0);
  const [pastGap, setPastGap] = useState(6);
  const [futureGap, setFutureGap] = useState(4);

  const gapStats = useMemo(() => {
    const a = Math.max(4, 36 + yearsOffset);
    const b = Math.max(2, 12 + yearsOffset);
    const g = gcd(a, b);
    return {
      a,
      b,
      diff: a - b,
      ratio: `${a / g} : ${b / g}`,
    };
  }, [yearsOffset]);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("gaplock")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "gaplock" ? "bg-white text-indigo-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <ArrowLeftRight className="h-3.5 w-3.5" />
            {t({ mr: "फरक स्थिर नियम 3D", semi: "Constant Age Gap 3D", en: "Gap-Lock Rule 3D" })}
          </button>
          <button
            type="button"
            onClick={() => setMode("ladder")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "ladder" ? "bg-white text-emerald-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            {t({ mr: "पूर्वी → आज → नंतर 3D", semi: "Past → Now → Future 3D", en: "Timeline Shift 3D" })}
          </button>
        </div>

        <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-extrabold text-indigo-900 tabular-nums">
          {mode === "gaplock"
            ? `पिता ${gapStats.a} : मुलगा ${gapStats.b} (${gapStats.ratio}) • फरक = ${gapStats.diff} वर्षे (स्थिर!)`
            : `एकूण काळ प्रवास = ${pastGap} + ${futureGap} = ${pastGap + futureGap} वर्षे`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-60" : "h-64 sm:h-72"}
        hudTopLeft={
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
            {mode === "gaplock" ? (
              <>
                <span className="text-indigo-300">■ पिता ({gapStats.a}Y)</span>
                <span className="text-sky-300">■ मुलगा ({gapStats.b}Y)</span>
                <span className="text-emerald-300">■ स्थिर फरक ({gapStats.diff}Y)</span>
              </>
            ) : (
              <>
                <span className="text-slate-300">■ {pastGap}Y पूर्वी</span>
                <span className="text-indigo-300">■ आज (18:16)</span>
                <span className="text-emerald-300">■ {futureGap}Y नंतर</span>
              </>
            )}
          </div>
        }
        hudBottom={
          <span className="rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
            {mode === "gaplock"
              ? `${yearsOffset === 0 ? "आज" : yearsOffset < 0 ? `${Math.abs(yearsOffset)} वर्षांपूर्वी` : `${yearsOffset} वर्षांनंतर`} ⇒ गुणोत्तर ${gapStats.ratio} बदलले तरी फरक ${gapStats.diff} वर्षेच राहतो!`
              : `पूर्वीपासून भविष्यात जाताना दोन्ही वये (${pastGap}+${futureGap}) = ${pastGap + futureGap} वर्षांनी वाढतात!`}
          </span>
        }
      >
        <Canvas dpr={[1, 2]} camera={{ position: [0.2, 2.0, 4.7], fov: 42 }}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 8, 5]} intensity={1.0} />
          <directionalLight position={[-4, 5, -4]} intensity={0.45} />

          {mode === "gaplock" ? (
            <GapLockScene yearsOffset={yearsOffset} />
          ) : (
            <TimelineStationsScene pastGap={pastGap} futureGap={futureGap} />
          )}

          <StageOrbitControls ref={controlsRef} />
        </Canvas>
      </StageViewportShell>

      {mode === "gaplock" ? (
        <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap gap-1.5">
            {[
              { label: "6 वर्षांपूर्वी (30:6 = 5:1)", val: -6 },
              { label: "आज (36:12 = 3:1)", val: 0 },
              { label: "12 वर्षांनंतर (48:24 = 2:1)", val: 12 },
            ].map((p) => (
              <button
                key={p.val}
                type="button"
                onClick={() => setYearsOffset(p.val)}
                className={`rounded-lg px-2.5 py-1 text-xs font-bold cursor-pointer ${
                  yearsOffset === p.val
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>वेळ स्लायडर (भूतकाळ ↔ भविष्य)</span>
              <span className="text-emerald-700 tabular-nums">
                {yearsOffset === 0 ? "आज (0Y)" : yearsOffset > 0 ? `+${yearsOffset} वर्षे` : `${yearsOffset} वर्षे`}
              </span>
            </div>
            <input
              type="range"
              min={-8}
              max={16}
              step={2}
              value={yearsOffset}
              onChange={(e) => setYearsOffset(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </label>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>किती वर्षांपूर्वी (t₁)</span>
              <span className="text-slate-800 tabular-nums">{pastGap} वर्षे</span>
            </div>
            <input
              type="range"
              min={2}
              max={10}
              step={2}
              value={pastGap}
              onChange={(e) => setPastGap(Number(e.target.value))}
              className="w-full accent-slate-700 cursor-pointer"
            />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>किती वर्षांनंतर (t₂)</span>
              <span className="text-emerald-700 tabular-nums">{futureGap} वर्षे</span>
            </div>
            <input
              type="range"
              min={2}
              max={10}
              step={2}
              value={futureGap}
              onChange={(e) => setFutureGap(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </label>
        </div>
      )}
    </div>
  );
}
