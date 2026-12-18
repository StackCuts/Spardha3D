"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { FlipHorizontal2, Layers } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface CountingMirror3DStageProps {
  compact?: boolean;
}

const SLICE_COLORS = [
  "#10b981",
  "#0ea5e9",
  "#6366f1",
  "#f59e0b",
  "#ec4899",
  "#8b5cf6",
];

function TriangleLayersScene({
  baseParts,
  floors,
}: {
  baseParts: number;
  floors: number;
}) {
  const totalWidth = 3.2;
  const maxHeight = 2.15;
  const floorHeight = maxHeight / floors;

  const slices = useMemo(() => {
    const items: Array<{
      x: number;
      width: number;
      height: number;
      y: number;
      color: string;
    }> = [];
    for (let f = 0; f < floors; f++) {
      const yBase = -1.05 + f * floorHeight;
      const layerShrink = 1 - f * (0.24 / Math.max(1, floors));
      const rowWidth = totalWidth * layerShrink;
      const w = rowWidth / baseParts;
      for (let i = 0; i < baseParts; i++) {
        const x = -rowWidth / 2 + (i + 0.5) * w;
        const h = floorHeight * 0.78;
        items.push({
          x,
          width: w * 0.84,
          height: h,
          y: yBase + h / 2 + 0.08,
          color: SLICE_COLORS[i % SLICE_COLORS.length],
        });
      }
    }
    return items;
  }, [baseParts, floors, floorHeight]);

  return (
    <group>
      {/* Ground slate */}
      <mesh position={[0, -1.12, 0]} receiveShadow>
        <boxGeometry args={[4.2, 0.12, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* Stepped prism slices representing base segments 1..N per horizontal floor */}
      {slices.map((s, idx) => (
        <mesh key={idx} position={[s.x, s.y, 0]}>
          <boxGeometry args={[s.width, s.height, 0.72]} />
          <meshStandardMaterial color={s.color} roughness={0.32} />
        </mesh>
      ))}

      {/* Horizontal cut divider slabs */}
      {Array.from({ length: floors }).map((_, f) => {
        const yPlate = -1.05 + f * floorHeight + 0.02;
        const plateW = 3.55 * (1 - f * (0.22 / Math.max(1, floors)));
        return (
          <mesh key={`plate-${f}`} position={[0, yPlate, 0]}>
            <boxGeometry args={[plateW, 0.06, 0.96]} />
            <meshStandardMaterial color="#0f766e" roughness={0.28} />
          </mesh>
        );
      })}

      {/* Top apex capstone */}
      <mesh position={[0, -1.05 + floors * floorHeight + 0.22, 0]} rotation={[0, Math.PI / 4, 0]}>
        <coneGeometry args={[0.42, 0.55, 4]} />
        <meshStandardMaterial color="#059669" roughness={0.28} />
      </mesh>
    </group>
  );
}

function LetterFlag3D({
  position,
  flipX = false,
  flipY = false,
  color = "#4f46e5",
}: {
  position: [number, number, number];
  flipX?: boolean;
  flipY?: boolean;
  color?: string;
}) {
  const sx = flipX ? -1 : 1;
  const sy = flipY ? -1 : 1;
  return (
    <group position={position} scale={[sx, sy, 1]}>
      {/* Vertical spine of asymmetric 'F'-flag */}
      <mesh position={[-0.36, 0, 0]}>
        <boxGeometry args={[0.22, 1.35, 0.24]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      {/* Top long arm */}
      <mesh position={[0.12, 0.56, 0]}>
        <boxGeometry args={[0.85, 0.22, 0.24]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      {/* Middle shorter arm */}
      <mesh position={[0.02, 0.04, 0]}>
        <boxGeometry args={[0.62, 0.2, 0.24]} />
        <meshStandardMaterial color={color} roughness={0.3} />
      </mesh>
      {/* Bright orange tip dot on top-right so flips are crystal clear */}
      <mesh position={[0.52, 0.56, 0]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.22} />
      </mesh>
    </group>
  );
}

function MirrorWaterScene({ mode }: { mode: "mirror" | "water" }) {
  if (mode === "mirror") {
    return (
      <group position={[0, -0.05, 0]}>
        {/* Floor platform */}
        <mesh position={[0, -0.95, 0]} receiveShadow>
          <boxGeometry args={[4.4, 0.12, 1.8]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
        </mesh>
        {/* Vertical Mirror Glass Plane */}
        <mesh position={[0, 0.12, 0]}>
          <boxGeometry args={[0.07, 1.95, 1.65]} />
          <meshStandardMaterial color="#06b6d4" transparent opacity={0.48} roughness={0.12} />
        </mesh>
        {/* Real Object on Left */}
        <LetterFlag3D position={[-1.15, 0.1, 0]} color="#4f46e5" />
        {/* Reflected Object on Right (Left <-> Right swapped!) */}
        <LetterFlag3D position={[1.15, 0.1, 0]} flipX color="#059669" />
      </group>
    );
  }

  return (
    <group position={[0, 0, 0]}>
      {/* Horizontal Water Plane */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.8, 0.07, 1.65]} />
        <meshStandardMaterial color="#0284c7" transparent opacity={0.5} roughness={0.14} />
      </mesh>
      {/* Real Object Above Water */}
      <LetterFlag3D position={[0, 0.88, 0]} color="#4f46e5" />
      {/* Water Reflection Below Water (Top <-> Bottom swapped!) */}
      <LetterFlag3D position={[0, -0.88, 0]} flipY color="#059669" />
    </group>
  );
}

export function CountingMirror3DStage({ compact = false }: CountingMirror3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [stageMode, setStageMode] = useState<"triangles" | "mirror">("triangles");
  const [baseParts, setBaseParts] = useState(4);
  const [floors, setFloors] = useState(2);
  const [reflectionMode, setReflectionMode] = useState<"mirror" | "water">("mirror");

  const baseSum = (baseParts * (baseParts + 1)) / 2;
  const totalTriangles = baseSum * floors;
  const sumText = Array.from({ length: baseParts }, (_, i) => i + 1).join(" + ");

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("triangles")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "triangles"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            {t({
              mr: "त्रिकोण बेस व मजले 3D",
              semi: "Triangle Base × Floors",
              en: "Triangle Base × Floors",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("mirror")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "mirror"
                ? "bg-sky-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <FlipHorizontal2 className="h-3.5 w-3.5" />
            {t({
              mr: "आरसा (|) विरुद्ध पाणी (—) 3D",
              semi: "Mirror vs Water Flip",
              en: "Mirror vs Water Flip",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-900 tabular-nums">
          {stageMode === "triangles"
            ? `${baseSum} × ${floors} = ${totalTriangles} त्रिकोण`
            : reflectionMode === "mirror"
              ? "उभा आरसा: डावी ↔ उजवी अदलाबदल"
              : "आडवे पाणी: वर ↔ खाली अदलाबदल"}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          stageMode === "triangles"
            ? t({
                mr: `तळावर ${baseParts} कप्पे (${sumText} = ${baseSum}) × ${floors} आडवे मजले = एकूण ${totalTriangles} त्रिकोण!`,
                semi: `Base sum (${sumText} = ${baseSum}) × ${floors} horizontal floors = ${totalTriangles} triangles.`,
                en: `Base sum (${sumText} = ${baseSum}) × ${floors} horizontal layers = ${totalTriangles} triangles.`,
              })
            : reflectionMode === "mirror"
              ? t({
                  mr: "पहा: आरशाजवळ असलेला केशरी बिंदू प्रतिमेतही आरशाजवळच (उलट बाजूस) येतो, पण उंची बदलत नाही!",
                  semi: "Notice the orange dot stays closest to the vertical mirror plane (Left ↔ Right flip, Top fixed).",
                  en: "Vertical mirror swaps Left ↔ Right while preserving Top/Bottom.",
                })
              : t({
                  mr: "पहा: पाण्यात वरचा भाग खाली जातो (Top ↔ Bottom flip), पण केशरी बिंदू उजव्याच बाजूस राहतो!",
                  semi: "Horizontal water plane swaps Top ↔ Bottom while keeping Left/Right side intact.",
                  en: "Horizontal water plane swaps Top ↔ Bottom while preserving Left/Right.",
                })
        }
      >
        <Canvas camera={{ position: [0, 1.35, 5.1], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          {stageMode === "triangles" ? (
            <TriangleLayersScene baseParts={baseParts} floors={floors} />
          ) : (
            <MirrorWaterScene mode={reflectionMode} />
          )}
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "triangles" ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>तळाचे भाग (n)</span>
              <span className="text-emerald-700 tabular-nums">{baseParts} भाग ({baseSum})</span>
            </div>
            <input
              type="range"
              min={2}
              max={6}
              step={1}
              value={baseParts}
              onChange={(e) => setBaseParts(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>आडवे मजले (H)</span>
              <span className="text-sky-700 tabular-nums">{floors} मजले</span>
            </div>
            <input
              type="range"
              min={1}
              max={3}
              step={1}
              value={floors}
              onChange={(e) => setFloors(Number(e.target.value))}
              className="w-full accent-sky-700 cursor-pointer"
            />
          </label>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <button
            type="button"
            onClick={() => setReflectionMode("mirror")}
            className={`rounded-lg px-3 py-1.5 font-bold cursor-pointer ${
              reflectionMode === "mirror"
                ? "bg-cyan-700 text-white"
                : "border border-slate-200 bg-slate-50 text-slate-700"
            }`}
          >
            उभा आरसा (| Mirror: Left ↔ Right)
          </button>
          <button
            type="button"
            onClick={() => setReflectionMode("water")}
            className={`rounded-lg px-3 py-1.5 font-bold cursor-pointer ${
              reflectionMode === "water"
                ? "bg-sky-700 text-white"
                : "border border-slate-200 bg-slate-50 text-slate-700"
            }`}
          >
            आडवे पाणी (— Water: Top ↔ Bottom)
          </button>
        </div>
      )}
    </div>
  );
}
