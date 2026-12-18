"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { Compass, SunMedium } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface Direction3DStageProps {
  compact?: boolean;
}

interface RouteSegment {
  dx: number;
  dz: number; // North is -Z, South is +Z, East is +X, West is -X
  label: string;
}

interface RoutePreset {
  id: string;
  title: string;
  summary: string;
  scaleUnit: number; // meters or km per world unit
  stepsText: string;
  segments: RouteSegment[];
  shortestDistLabel: string;
  endDirLabel: string;
}

const ROUTE_PRESETS: RoutePreset[] = [
  {
    id: "triplet-345",
    title: "3-4-5 त्रिकुट",
    summary: "उत्तर ४ km → उजवीकडे (पूर्व) ३ km",
    scaleUnit: 1,
    stepsText: "प्रारंभ (0,0) → उत्तर 4 km → पूर्व 3 km",
    segments: [
      { dx: 0, dz: -1.6, label: "4 km N" },
      { dx: 1.2, dz: 0, label: "3 km E" },
    ],
    shortestDistLabel: "√(4² + 3²) = 5 km",
    endDirLabel: "ईशान्य (NE)",
  },
  {
    id: "triplet-51213",
    title: "5-12-13 त्रिकुट",
    summary: "पूर्व १२ m → डावीकडे (उत्तर) ५ m",
    scaleUnit: 3,
    stepsText: "प्रारंभ (0,0) → पूर्व 12 m → उत्तर 5 m",
    segments: [
      { dx: 1.8, dz: 0, label: "12 m E" },
      { dx: 0, dz: -0.75, label: "5 m N" },
    ],
    shortestDistLabel: "√(12² + 5²) = 13 m",
    endDirLabel: "ईशान्य (NE)",
  },
  {
    id: "ns-ew-cancel",
    title: "N-S व E-W Cancel (8-6-10)",
    summary: "उत्तर १० → पूर्व ६ → दक्षिण २ (निव्वळ ८ उत्तर, ६ पूर्व)",
    scaleUnit: 2,
    stepsText: "उत्तर 10m → पूर्व 6m → दक्षिण 2m (निव्वळ: 8m N, 6m E)",
    segments: [
      { dx: 0, dz: -1.8, label: "10m N" },
      { dx: 1.08, dz: 0, label: "6m E" },
      { dx: 0, dz: 0.36, label: "2m S" },
    ],
    shortestDistLabel: "√(8² + 6²) = 10 m",
    endDirLabel: "ईशान्य (NE)",
  },
  {
    id: "multi-turn-west",
    title: "डावे-उजवे वळण (SW)",
    summary: "पश्चिम ६ → डावीकडे (दक्षिण) ८",
    scaleUnit: 2,
    stepsText: "पश्चिम 6 km → डावीकडे वळून दक्षिण 8 km",
    segments: [
      { dx: -1.2, dz: 0, label: "6 km W" },
      { dx: 0, dz: 1.6, label: "8 km S" },
    ],
    shortestDistLabel: "√(6² + 8²) = 10 km",
    endDirLabel: "नैऋत्य (SW)",
  },
];

function createCompassBoardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const cx = 256;
    const cy = 256;

    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(0, 0, 512, 512);

    // Subtle square coordinate grid
    ctx.strokeStyle = "#e2e8f0";
    ctx.lineWidth = 2;
    for (let g = 32; g < 512; g += 32) {
      ctx.beginPath();
      ctx.moveTo(g, 0);
      ctx.lineTo(g, 512);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, g);
      ctx.lineTo(512, g);
      ctx.stroke();
    }

    // Main N-S and E-W axes
    ctx.strokeStyle = "#94a3b8";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(cx, 44);
    ctx.lineTo(cx, 468);
    ctx.moveTo(44, cy);
    ctx.lineTo(468, cy);
    ctx.stroke();

    // Diagonal intercardinals
    ctx.strokeStyle = "#cbd5e1";
    ctx.setLineDash([8, 8]);
    ctx.beginPath();
    ctx.moveTo(76, 76);
    ctx.lineTo(436, 436);
    ctx.moveTo(436, 76);
    ctx.lineTo(76, 436);
    ctx.stroke();
    ctx.setLineDash([]);

    // Outer compass circle
    ctx.strokeStyle = "#0f766e";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(cx, cy, 214, 0, Math.PI * 2);
    ctx.stroke();

    // Cardinal labels (top = -Z = North, right = +X = East)
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const labels = [
      { txt: "N (उत्तर)", x: cx, y: 24, color: "#b91c1c", font: "bold 22px sans-serif" },
      { txt: "S (दक्षिण)", x: cx, y: 488, color: "#1e293b", font: "bold 20px sans-serif" },
      { txt: "E (पूर्व)", x: 454, y: cy, color: "#0369a1", font: "bold 20px sans-serif" },
      { txt: "W (पश्चिम)", x: 64, y: cy, color: "#1e293b", font: "bold 20px sans-serif" },
      { txt: "NE ईशान्य", x: 416, y: 92, color: "#0f766e", font: "bold 16px sans-serif" },
      { txt: "NW वायव्य", x: 96, y: 92, color: "#0f766e", font: "bold 16px sans-serif" },
      { txt: "SE आग्नेय", x: 416, y: 420, color: "#0f766e", font: "bold 16px sans-serif" },
      { txt: "SW नैऋत्य", x: 96, y: 420, color: "#0f766e", font: "bold 16px sans-serif" },
    ];
    for (const l of labels) {
      ctx.fillStyle = l.color;
      ctx.font = l.font;
      ctx.fillText(l.txt, l.x, l.y);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function SegmentBar3D({
  x1,
  z1,
  x2,
  z2,
  color,
  yHeight = 0.08,
  radius = 0.045,
}: {
  x1: number;
  z1: number;
  x2: number;
  z2: number;
  color: string;
  yHeight?: number;
  radius?: number;
}) {
  const dx = x2 - x1;
  const dz = z2 - z1;
  const len = Math.hypot(dx, dz);
  if (len < 0.01) return null;
  const mx = (x1 + x2) / 2;
  const mz = (z1 + z2) / 2;
  const yaw = Math.atan2(dx, dz);

  return (
    <mesh position={[mx, yHeight, mz]} rotation={[Math.PI / 2, 0, -yaw]}>
      <cylinderGeometry args={[radius, radius, len, 14]} />
      <meshStandardMaterial color={color} roughness={0.3} />
    </mesh>
  );
}

function RouteScene({ preset }: { preset: RoutePreset }) {
  const boardTex = useMemo(() => createCompassBoardTexture(), []);

  useEffect(() => {
    return () => {
      boardTex.dispose();
    };
  }, [boardTex]);

  const points = useMemo(() => {
    const pts: { x: number; z: number }[] = [{ x: 0, z: 0 }];
    let cx = 0;
    let cz = 0;
    for (const seg of preset.segments) {
      cx += seg.dx;
      cz += seg.dz;
      pts.push({ x: cx, z: cz });
    }
    return pts;
  }, [preset]);

  const endPt = points[points.length - 1] ?? { x: 0, z: 0 };

  return (
    <group>
      {/* Compass Board Floor */}
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[2.65, 2.72, 0.08, 48]} />
        <meshStandardMaterial color="#0f766e" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.8, 4.8]} />
        <meshStandardMaterial map={boardTex} roughness={0.75} />
      </mesh>

      {/* Start Flag Marker at Origin (0,0) */}
      <mesh position={[0, 0.25, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.5, 16]} />
        <meshStandardMaterial color="#059669" />
      </mesh>
      <mesh position={[0, 0.5, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#10b981" />
      </mesh>

      {/* Path Segments */}
      {points.slice(0, -1).map((pt, idx) => {
        const next = points[idx + 1];
        return (
          <SegmentBar3D
            key={idx}
            x1={pt.x}
            z1={pt.z}
            x2={next.x}
            z2={next.z}
            color="#2563eb"
            yHeight={0.075}
            radius={0.045}
          />
        );
      })}

      {/* Shortest Direct Pythagoras Diagonal */}
      <SegmentBar3D
        x1={0}
        z1={0}
        x2={endPt.x}
        z2={endPt.z}
        color="#f59e0b"
        yHeight={0.13}
        radius={0.032}
      />

      {/* End Point Beacon */}
      <mesh position={[endPt.x, 0.24, endPt.z]}>
        <cylinderGeometry args={[0.045, 0.045, 0.48, 16]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>
      <mesh position={[endPt.x, 0.5, endPt.z]}>
        <sphereGeometry args={[0.11, 16, 16]} />
        <meshStandardMaterial color="#ef4444" emissive="#dc2626" emissiveIntensity={0.35} />
      </mesh>
    </group>
  );
}

type FacingDir = "N" | "S" | "E" | "W";

function SunShadowScene({
  sunTime,
  facing,
}: {
  sunTime: "morning" | "evening";
  facing: FacingDir;
}) {
  const boardTex = useMemo(() => createCompassBoardTexture(), []);

  useEffect(() => {
    return () => {
      boardTex.dispose();
    };
  }, [boardTex]);

  const sunX = sunTime === "morning" ? 2.45 : -2.45;
  const shadowDirX = sunTime === "morning" ? -0.95 : 0.95;

  const yawMap: Record<FacingDir, number> = {
    N: 0,
    W: Math.PI / 2,
    S: Math.PI,
    E: -Math.PI / 2,
  };

  return (
    <group>
      {/* Compass Ground */}
      <mesh position={[0, -0.04, 0]}>
        <cylinderGeometry args={[2.65, 2.72, 0.08, 48]} />
        <meshStandardMaterial color="#0369a1" roughness={0.5} />
      </mesh>
      <mesh position={[0, 0.002, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.8, 4.8]} />
        <meshStandardMaterial map={boardTex} roughness={0.75} />
      </mesh>

      {/* Sun Sphere (East in morning, West in evening) */}
      <mesh position={[sunX, 1.55, 0]}>
        <sphereGeometry args={[0.32, 24, 24]} />
        <meshStandardMaterial
          color="#facc15"
          emissive="#f59e0b"
          emissiveIntensity={0.85}
        />
      </mesh>

      {/* Cast Shadow Strip on Ground */}
      <mesh position={[shadowDirX * 0.85, 0.02, 0]}>
        <boxGeometry args={[1.65, 0.02, 0.36]} />
        <meshStandardMaterial color="#0f172a" transparent opacity={0.78} />
      </mesh>

      {/* Standing Person Facing Selected Direction (-Z at yaw 0) */}
      <group position={[0, 0, 0]} rotation={[0, yawMap[facing], 0]}>
        {/* Torso */}
        <mesh position={[0, 0.45, 0]}>
          <cylinderGeometry args={[0.14, 0.17, 0.65, 18]} />
          <meshStandardMaterial color="#2563eb" roughness={0.4} />
        </mesh>
        {/* Head */}
        <mesh position={[0, 0.92, 0]}>
          <sphereGeometry args={[0.15, 18, 18]} />
          <meshStandardMaterial color="#fed7aa" roughness={0.5} />
        </mesh>
        {/* Forward Visor / Nose Cone pointing along -Z */}
        <mesh position={[0, 0.92, -0.15]} rotation={[-Math.PI / 2, 0, 0]}>
          <coneGeometry args={[0.06, 0.14, 12]} />
          <meshStandardMaterial color="#dc2626" />
        </mesh>
        {/* Left Hand indicator (-X in local facing frame = Green) */}
        <mesh position={[-0.22, 0.56, 0]}>
          <boxGeometry args={[0.12, 0.12, 0.12]} />
          <meshStandardMaterial color="#10b981" />
        </mesh>
        {/* Right Hand indicator (+X in local facing frame = Orange) */}
        <mesh position={[0.22, 0.56, 0]}>
          <boxGeometry args={[0.12, 0.12, 0.12]} />
          <meshStandardMaterial color="#f97316" />
        </mesh>
      </group>
    </group>
  );
}

const SHADOW_OUTCOME: Record<
  "morning" | "evening",
  Record<FacingDir, { hand: string; shadowWorld: string }>
> = {
  morning: {
    N: { hand: "डाव्या बाजूला (Left)", shadowWorld: "पश्चिम (West)" },
    S: { hand: "उजव्या बाजूला (Right)", shadowWorld: "पश्चिम (West)" },
    E: { hand: "पाठीमागे (Behind)", shadowWorld: "पश्चिम (West)" },
    W: { hand: "समोर (In Front)", shadowWorld: "पश्चिम (West)" },
  },
  evening: {
    N: { hand: "उजव्या बाजूला (Right)", shadowWorld: "पूर्व (East)" },
    S: { hand: "डाव्या बाजूला (Left)", shadowWorld: "पूर्व (East)" },
    E: { hand: "समोर (In Front)", shadowWorld: "पूर्व (East)" },
    W: { hand: "पाठीमागे (Behind)", shadowWorld: "पूर्व (East)" },
  },
};

export function Direction3DStage({ compact = false }: Direction3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [mode, setMode] = useState<"route" | "shadow">("route");
  const [presetIdx, setPresetIdx] = useState(0);
  const [sunTime, setSunTime] = useState<"morning" | "evening">("morning");
  const [facing, setFacing] = useState<FacingDir>("N");

  const activePreset = ROUTE_PRESETS[presetIdx] ?? ROUTE_PRESETS[0];
  const shadowInfo = SHADOW_OUTCOME[sunTime][facing];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("route")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "route" ? "bg-white text-emerald-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Compass className="h-3.5 w-3.5" />
            {t({ mr: "पायथागोरस मार्ग", semi: "3D Route & Shortest", en: "3D Compass Route" })}
          </button>
          <button
            type="button"
            onClick={() => setMode("shadow")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "shadow" ? "bg-white text-amber-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <SunMedium className="h-3.5 w-3.5" />
            {t({ mr: "सूर्य व सावली", semi: "Sun & Shadow 3D", en: "Sun & Shadow" })}
          </button>
        </div>

        <span className="rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[11px] font-extrabold text-emerald-900">
          {mode === "route"
            ? `${activePreset.shortestDistLabel} • ${activePreset.endDirLabel}`
            : `सावली: ${shadowInfo.hand}`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-60" : "h-64 sm:h-72"}
        hudTopLeft={
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
            {mode === "route" ? (
              <>
                <span className="text-sky-300">■ चाललेला मार्ग</span>
                <span className="text-amber-300">■ किमान अंतर</span>
              </>
            ) : (
              <>
                <span className="text-emerald-300">■ डावा हात</span>
                <span className="text-orange-300">■ उजवा हात</span>
              </>
            )}
          </div>
        }
        hudBottom={
          <span className="rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
            {mode === "route"
              ? activePreset.stepsText
              : `${sunTime === "morning" ? "सकाळ (सूर्य पूर्व)" : "संध्याकाळ (सूर्य पश्चिम)"} ⇒ सावली नेहमी ${shadowInfo.shadowWorld}`}
          </span>
        }
      >
        <Canvas dpr={[1, 2]} camera={{ position: [0, 5.2, 4.4], fov: 42 }}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 8, 5]} intensity={1.0} />
          <directionalLight position={[-4, 5, -4]} intensity={0.45} />

          {mode === "route" ? (
            <RouteScene preset={activePreset} />
          ) : (
            <SunShadowScene sunTime={sunTime} facing={facing} />
          )}

          <StageOrbitControls ref={controlsRef} />
        </Canvas>
      </StageViewportShell>

      {mode === "route" ? (
        <div className="space-y-2 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap gap-1.5">
            {ROUTE_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetIdx(idx)}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer transition ${
                  presetIdx === idx
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {p.title}
              </button>
            ))}
          </div>
          <p className="text-[11px] font-semibold text-slate-700">
            {activePreset.summary} ⇒ थेट अंतर: <strong className="text-emerald-800">{activePreset.shortestDistLabel}</strong>
          </p>
        </div>
      ) : (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setSunTime("morning")}
              className={`rounded-lg py-1.5 font-extrabold cursor-pointer ${
                sunTime === "morning"
                  ? "bg-amber-500 text-slate-950"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              सकाळ / सूर्योदय (पूर्व)
            </button>
            <button
              type="button"
              onClick={() => setSunTime("evening")}
              className={`rounded-lg py-1.5 font-extrabold cursor-pointer ${
                sunTime === "evening"
                  ? "bg-orange-600 text-white"
                  : "border border-slate-200 bg-slate-50 text-slate-700"
              }`}
            >
              संध्याकाळ / सूर्यास्त (पश्चिम)
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] font-bold text-slate-600 mr-1">व्यक्तीचे तोंड:</span>
            {(
              [
                { key: "N", label: "उत्तर (N)" },
                { key: "S", label: "दक्षिण (S)" },
                { key: "E", label: "पूर्व (E)" },
                { key: "W", label: "पश्चिम (W)" },
              ] as const
            ).map((d) => (
              <button
                key={d.key}
                type="button"
                onClick={() => setFacing(d.key)}
                className={`rounded-lg px-2.5 py-1 text-[11px] font-extrabold cursor-pointer ${
                  facing === d.key
                    ? "bg-sky-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {d.label}
              </button>
            ))}
          </div>

          <p className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 text-[11px] font-bold text-amber-950">
            निष्कर्ष: {sunTime === "morning" ? "सकाळी" : "संध्याकाळी"} तोंड <strong>{facing}</strong> ला असल्यास सावली व्यक्तीच्या{" "}
            <strong>{shadowInfo.hand}</strong> पडेल!
          </p>
        </div>
      )}
    </div>
  );
}
