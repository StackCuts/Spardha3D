"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { Clock, FlipHorizontal2 } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface Clock3DStageProps {
  compact?: boolean;
}

function createClockDialTexture(mirrored = false, upsideDown = false): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const cx = 256;
    const cy = 256;

    // Ivory dial base
    ctx.fillStyle = "#fffdf7";
    ctx.fillRect(0, 0, 512, 512);

    ctx.save();
    if (mirrored) {
      ctx.translate(512, 0);
      ctx.scale(-1, 1);
    } else if (upsideDown) {
      ctx.translate(0, 512);
      ctx.scale(1, -1);
    }

    // Subtle inner track circle
    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(cx, cy, 224, 0, Math.PI * 2);
    ctx.stroke();

    // 60 minute ticks
    for (let i = 0; i < 60; i++) {
      const ang = (i / 60) * Math.PI * 2 - Math.PI / 2;
      const isHour = i % 5 === 0;
      const rOuter = 220;
      const rInner = isHour ? 196 : 208;
      ctx.strokeStyle = isHour ? "#1e293b" : "#94a3b8";
      ctx.lineWidth = isHour ? 5 : 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(ang) * rInner, cy + Math.sin(ang) * rInner);
      ctx.lineTo(cx + Math.cos(ang) * rOuter, cy + Math.sin(ang) * rOuter);
      ctx.stroke();
    }

    // Hour numbers 1..12
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    for (let h = 1; h <= 12; h++) {
      const ang = (h / 12) * Math.PI * 2 - Math.PI / 2;
      const rText = 166;
      const isQuarter = h % 3 === 0;
      ctx.fillStyle = isQuarter ? "#1e3a8a" : "#334155";
      ctx.font = isQuarter ? "bold 38px sans-serif" : "bold 30px sans-serif";
      ctx.fillText(String(h), cx + Math.cos(ang) * rText, cy + Math.sin(ang) * rText);
    }

    // Subtle brand stamp
    ctx.fillStyle = "#64748b";
    ctx.font = "bold 16px sans-serif";
    ctx.fillText("SPARDHA 3D", cx, cy + 72);

    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function AnalogClockMesh({
  hour,
  minute,
  position = [0, 0, 0],
  scale = 1,
  showSector = true,
  mirroredFace = false,
  waterFace = false,
  rimColor = "#1e3a8a",
}: {
  hour: number;
  minute: number;
  position?: [number, number, number];
  scale?: number;
  showSector?: boolean;
  mirroredFace?: boolean;
  waterFace?: boolean;
  rimColor?: string;
}) {
  const dialTexture = useMemo(
    () => createClockDialTexture(mirroredFace, waterFace),
    [mirroredFace, waterFace],
  );

  useEffect(() => {
    return () => {
      dialTexture.dispose();
    };
  }, [dialTexture]);

  const hNorm = ((hour % 12) + 12) % 12;
  const hrDeg = (hNorm + minute / 60) * 30;
  const minDeg = minute * 6;

  // Hand rotation around Z (hands point along +Y when rotZ = 0)
  const hrRotZ = -(hrDeg * Math.PI) / 180;
  const minRotZ = -(minDeg * Math.PI) / 180;

  // Interior angle sector wedge on +Z dial face
  const sector = useMemo(() => {
    const diff = (minDeg - hrDeg + 360) % 360;
    const hrPolar = Math.PI / 2 - (hrDeg * Math.PI) / 180;
    const minPolar = Math.PI / 2 - (minDeg * Math.PI) / 180;
    if (diff <= 180) {
      return {
        start: minPolar,
        length: (diff * Math.PI) / 180,
      };
    }
    return {
      start: hrPolar,
      length: ((360 - diff) * Math.PI) / 180,
    };
  }, [hrDeg, minDeg]);

  return (
    <group position={position} scale={scale}>
      {/* Outer Rim Bezel */}
      <mesh>
        <torusGeometry args={[1.38, 0.085, 20, 64]} />
        <meshStandardMaterial color={rimColor} metalness={0.45} roughness={0.3} />
      </mesh>

      {/* Solid Clock Back Body */}
      <mesh position={[0, 0, -0.08]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[1.36, 1.36, 0.14, 48]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.45} />
      </mesh>

      {/* Front Printed Dial */}
      <mesh position={[0, 0, 0.001]}>
        <circleGeometry args={[1.33, 48]} />
        <meshStandardMaterial map={dialTexture} roughness={0.6} />
      </mesh>

      {/* Angle Wedge Highlight */}
      {showSector && sector.length > 0.01 && (
        <mesh position={[0, 0, 0.012]}>
          <ringGeometry args={[0.14, 0.94, 48, 1, sector.start, sector.length]} />
          <meshStandardMaterial
            color="#f59e0b"
            transparent
            opacity={0.34}
            side={THREE.DoubleSide}
          />
        </mesh>
      )}

      {/* Hour Hand */}
      <group rotation={[0, 0, hrRotZ]} position={[0, 0, 0.032]}>
        <mesh position={[0, 0.34, 0]}>
          <boxGeometry args={[0.075, 0.72, 0.03]} />
          <meshStandardMaterial color="#1e3a8a" roughness={0.35} />
        </mesh>
      </group>

      {/* Minute Hand */}
      <group rotation={[0, 0, minRotZ]} position={[0, 0, 0.055]}>
        <mesh position={[0, 0.5, 0]}>
          <boxGeometry args={[0.048, 1.06, 0.025]} />
          <meshStandardMaterial color="#dc2626" roughness={0.35} />
        </mesh>
      </group>

      {/* Center Brass Cap */}
      <mesh position={[0, 0, 0.072]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.08, 0.08, 0.05, 24]} />
        <meshStandardMaterial color="#d97706" metalness={0.6} roughness={0.25} />
      </mesh>
    </group>
  );
}

function formatClockTime(h: number, m: number): string {
  const hh = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${String(hh).padStart(2, "0")}:${String(m).padStart(2, "0")}`;
}

export function Clock3DStage({ compact = false }: Clock3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [mode, setMode] = useState<"angle" | "mirror">("angle");
  const [hour, setHour] = useState(3);
  const [minute, setMinute] = useState(15);
  const [reflectionType, setReflectionType] = useState<"mirror" | "water">("mirror");

  // Angle calculation: theta = |30H - 5.5M|
  const hMod = hour % 12;
  const rawAngle = Math.abs(30 * hMod - 5.5 * minute);
  const acuteOrObtuse = rawAngle > 180 ? 360 - rawAngle : rawAngle;
  const reflexAngle = 360 - acuteOrObtuse;

  // Mirror & Water time conversion
  const mirrorResult = useMemo(() => {
    if (reflectionType === "mirror") {
      // Formula: 11:60 - T (or 12:00 - T if min === 0)
      let mh = 11 - hMod;
      let mm = 60 - minute;
      if (mm === 60) {
        mm = 0;
        mh = 12 - hMod;
      }
      if (mh <= 0) mh += 12;
      const baseLabel = minute === 0 ? "12:00" : hMod === 0 ? "23:60" : "11:60";
      return { h: mh, m: mm, baseLabel };
    }
    // Water image: 18:30 - T (if minute > 30 => 17:90 - T)
    const use1790 = minute > 30;
    const baseH = use1790 ? 17 : 18;
    const baseM = use1790 ? 90 : 30;
    let wh = baseH - (hMod === 0 ? 12 : hMod);
    const wm = baseM - minute;
    while (wh <= 0) wh += 12;
    if (wh > 12) wh -= 12;
    return { h: wh, m: wm, baseLabel: use1790 ? "17:90" : "18:30" };
  }, [hMod, minute, reflectionType]);

  const anglePresets = [
    { label: "3:15", h: 3, m: 15 },
    { label: "4:20", h: 4, m: 20 },
    { label: "7:20", h: 7, m: 20 },
    { label: "9:30", h: 9, m: 30 },
    { label: "5:40", h: 5, m: 40 },
    { label: "6:00", h: 6, m: 0 },
  ];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("angle")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "angle" ? "bg-white text-indigo-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            {t({ mr: "3D कोन (Angle)", semi: "3D Angle Finder", en: "3D Angle Lab" })}
          </button>
          <button
            type="button"
            onClick={() => setMode("mirror")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "mirror" ? "bg-white text-emerald-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <FlipHorizontal2 className="h-3.5 w-3.5" />
            {t({ mr: "आरसा व जल (Mirror/Water)", semi: "Mirror & Water 3D", en: "Mirror & Water" })}
          </button>
        </div>

        <span className="rounded-lg bg-amber-50 border border-amber-200 px-2.5 py-1 text-[11px] font-extrabold text-amber-900 tabular-nums">
          {mode === "angle"
            ? `${formatClockTime(hour, minute)} ⇒ θ = ${acuteOrObtuse}°`
            : `${formatClockTime(hour, minute)} → ${formatClockTime(mirrorResult.h, mirrorResult.m)}`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-64" : "h-72 sm:h-80"}
        hudTopLeft={
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
            <span className="text-indigo-300">■ तास काटा (0.5°/min)</span>
            <span className="text-rose-300">■ मिनिट काटा (6°/min)</span>
          </div>
        }
        hudBottom={
          <span className="rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
            {mode === "angle"
              ? `θ = |30(${hMod}) − 5.5(${minute})| = ${rawAngle}°${rawAngle > 180 ? ` ⇒ लहान कोन = ${acuteOrObtuse}°` : ""}`
              : `${reflectionType === "mirror" ? "आरसा ट्रिक" : "जल ट्रिक"}: ${mirrorResult.baseLabel} − ${formatClockTime(hour, minute)} = ${formatClockTime(mirrorResult.h, mirrorResult.m)}`}
          </span>
        }
      >
        <Canvas
          dpr={[1, 2]}
          camera={{ position: mode === "angle" ? [0, -0.25, 4.7] : [0, -0.2, 6.1], fov: 42 }}
        >
          <ambientLight intensity={0.95} />
          <directionalLight position={[4, 6, 7]} intensity={1.05} />
          <directionalLight position={[-4, -3, 4]} intensity={0.45} />

          {mode === "angle" ? (
            <AnalogClockMesh hour={hour} minute={minute} scale={1.0} showSector />
          ) : reflectionType === "mirror" ? (
            <group>
              <AnalogClockMesh
                hour={hour}
                minute={minute}
                position={[-1.48, 0, 0]}
                scale={0.84}
                showSector={false}
                rimColor="#1e3a8a"
              />
              {/* Vertical Glass Mirror Divider */}
              <mesh position={[0, 0, 0]}>
                <boxGeometry args={[0.04, 2.75, 0.7]} />
                <meshStandardMaterial
                  color="#38bdf8"
                  transparent
                  opacity={0.45}
                  roughness={0.15}
                  metalness={0.6}
                />
              </mesh>
              <AnalogClockMesh
                hour={mirrorResult.h}
                minute={mirrorResult.m}
                position={[1.48, 0, 0]}
                scale={0.84}
                showSector={false}
                mirroredFace
                rimColor="#047857"
              />
            </group>
          ) : (
            <group>
              <AnalogClockMesh
                hour={hour}
                minute={minute}
                position={[-1.48, 0.12, 0]}
                scale={0.84}
                showSector={false}
                rimColor="#1e3a8a"
              />
              {/* Horizontal Water Level Bar */}
              <mesh position={[0, -0.02, 0.1]}>
                <boxGeometry args={[5.4, 0.045, 0.4]} />
                <meshStandardMaterial
                  color="#06b6d4"
                  transparent
                  opacity={0.55}
                  roughness={0.1}
                />
              </mesh>
              <AnalogClockMesh
                hour={mirrorResult.h}
                minute={mirrorResult.m}
                position={[1.48, -0.14, 0]}
                scale={0.84}
                showSector={false}
                waterFace
                rimColor="#0e7490"
              />
            </group>
          )}
          <StageOrbitControls ref={controlsRef} />
        </Canvas>
      </StageViewportShell>

      {/* Live Sliders + Exam Presets */}
      <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
        {mode === "mirror" && (
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setReflectionType("mirror")}
              className={`rounded-lg py-1.5 text-xs font-extrabold cursor-pointer ${
                reflectionType === "mirror"
                  ? "bg-emerald-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              उभा आरसा (11:60 − T)
            </button>
            <button
              type="button"
              onClick={() => setReflectionType("water")}
              className={`rounded-lg py-1.5 text-xs font-extrabold cursor-pointer ${
                reflectionType === "water"
                  ? "bg-cyan-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              जलप्रतिमा (18:30 − T)
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <label className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>तास (Hour: {hour})</span>
              <span className="text-indigo-700 tabular-nums">{hour}h</span>
            </div>
            <input
              type="range"
              min={1}
              max={12}
              value={hour}
              onChange={(e) => setHour(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </label>

          <label className="space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>मिनिटे (Min: {minute})</span>
              <span className="text-rose-700 tabular-nums">{String(minute).padStart(2, "0")}m</span>
            </div>
            <input
              type="range"
              min={0}
              max={59}
              value={minute}
              onChange={(e) => setMinute(Number(e.target.value))}
              className="w-full accent-rose-600 cursor-pointer"
            />
          </label>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="text-[11px] font-bold text-slate-500 mr-1">
            PYQ Presets:
          </span>
          {anglePresets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => {
                setHour(p.h);
                setMinute(p.m);
              }}
              className={`rounded-lg px-2 py-1 text-[11px] font-extrabold cursor-pointer transition ${
                hour === p.h && minute === p.m
                  ? "bg-indigo-700 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {p.label}
            </button>
          ))}
        </div>

        {mode === "angle" ? (
          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-50 p-2 text-center text-[11px] font-bold">
            <div className="rounded-lg bg-white p-1.5 border border-slate-200 text-indigo-900">
              आतील कोन (θ): <span className="text-sm font-black">{acuteOrObtuse}°</span>
            </div>
            <div className="rounded-lg bg-white p-1.5 border border-slate-200 text-slate-700">
              बाहेरील कोन (Reflex): <span className="text-sm font-black">{reflexAngle}°</span>
            </div>
          </div>
        ) : (
          <p className="rounded-xl bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-[11px] font-bold text-emerald-900">
            {reflectionType === "mirror"
              ? `ट्रिक: ${mirrorResult.baseLabel} मधून ${formatClockTime(hour, minute)} वजा केल्यास आरशात ${formatClockTime(mirrorResult.h, mirrorResult.m)} दिसतील.`
              : `ट्रिक: मिनिटे ३० पेक्षा मोठी असल्यास 17:90 मधून, अन्यथा 18:30 मधून वजा करा → जलप्रतिमा ${formatClockTime(mirrorResult.h, mirrorResult.m)}.`}
          </p>
        )}
      </div>
    </div>
  );
}
