"use client";

import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Box, CircleDot } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface Mensuration3DStageProps {
  compact?: boolean;
}

const PRESETS_2D = [
  {
    id: "ring",
    label: "गोलाकार रस्ता: π(R² − r²) [R=14, r=7 ⇒ 462 m²]",
    summary:
      "बाह्य त्रिज्या R=14m (क्षेत्रफळ 616) मधून आतील बाग r=7m (154) वजा केल्यास गोलाकार रस्त्याचे क्षेत्रफळ = 462 m² मिळते!",
  },
  {
    id: "garden-path",
    label: "आयताभोवती रस्ता: 2w(L + B + 2w) [20×12, w=2 ⇒ 144 m²]",
    summary:
      "निळी आयताकृती बाग (20×12 = 240 m²) आणि पिवळा बाहेरील रस्ता (w=2m): एकूण 24×16 − 240 = 144 m² (किंवा थेट 2×2×(20+12+4) = 144)!",
  },
] as const;

const PRESETS_3D = [
  {
    id: "cyl-cone",
    label: "दंडगोल = 3 × शंकू (Cylinder : Cone = 3 : 1) व गोल",
    summary:
      "समान त्रिज्या (r) व समान उंची (h) असताना १ दंडगोलात (πr²h) तंतोतंत ३ शंकू (⅓πr²h) मावतात! तसेच भरीव अर्धगोलाचे एकूण पृष्ठफळ 3πr² असते.",
  },
  {
    id: "cube-cuboid",
    label: "घन (a³, 6a², a√3) व इष्टिकाचिती (lbh, चार भिंती 2h(l+b))",
    summary:
      "घनाचा कर्ण a√3 असतो (म्हणून कर्ण 5√3 ⇒ बाजू 5 ⇒ घनफळ 125). खोलीच्या चार भिंती = परिमिती × उंची = 2h(l+b)!",
  },
] as const;

function RingOrPathScene({ mode }: { mode: "ring" | "garden-path" }) {
  if (mode === "ring") {
    return (
      <group position={[0, -0.3, 0]}>
        {/* Outer path disc */}
        <mesh position={[0, -0.05, 0]} receiveShadow>
          <cylinderGeometry args={[2.1, 2.1, 0.14, 48]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.45} />
        </mesh>
        {/* Inner garden disc */}
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[1.15, 1.15, 0.18, 48]} />
          <meshStandardMaterial color="#10b981" roughness={0.35} />
        </mesh>
        {/* Radius marker pillar */}
        <mesh position={[1.15, 0.35, 0]}>
          <boxGeometry args={[0.12, 0.45, 0.12]} />
          <meshStandardMaterial color="#0f172a" roughness={0.3} />
        </mesh>
        <mesh position={[2.05, 0.35, 0]}>
          <boxGeometry args={[0.12, 0.45, 0.12]} />
          <meshStandardMaterial color="#4f46e5" roughness={0.3} />
        </mesh>
      </group>
    );
  }

  return (
    <group position={[0, -0.35, 0]}>
      {/* Outer total plot (Garden + Border Path) */}
      <mesh position={[0, -0.06, 0]} receiveShadow>
        <boxGeometry args={[3.9, 0.14, 2.75]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.45} />
      </mesh>
      {/* Inner rectangular plot */}
      <mesh position={[0, 0.08, 0]}>
        <boxGeometry args={[2.9, 0.18, 1.75]} />
        <meshStandardMaterial color="#4f46e5" roughness={0.32} />
      </mesh>
    </group>
  );
}

function SolidsScene({ mode }: { mode: "cyl-cone" | "cube-cuboid" }) {
  if (mode === "cyl-cone") {
    return (
      <group position={[0, -0.85, 0]}>
        <mesh position={[0, -0.08, 0]} receiveShadow>
          <boxGeometry args={[4.8, 0.16, 2.0]} />
          <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
        </mesh>
        {/* Cylinder: V = pi r^2 h */}
        <mesh position={[-1.45, 0.9, 0]}>
          <cylinderGeometry args={[0.62, 0.62, 1.8, 36]} />
          <meshStandardMaterial color="#4f46e5" roughness={0.28} />
        </mesh>
        {/* Cone: V = (1/3) pi r^2 h */}
        <mesh position={[0, 0.9, 0]}>
          <coneGeometry args={[0.62, 1.8, 36]} />
          <meshStandardMaterial color="#10b981" roughness={0.28} />
        </mesh>
        {/* Sphere: V = (4/3) pi r^3 */}
        <mesh position={[1.45, 0.72, 0]}>
          <sphereGeometry args={[0.72, 32, 32]} />
          <meshStandardMaterial color="#0ea5e9" roughness={0.25} />
        </mesh>
      </group>
    );
  }

  return (
    <group position={[0, -0.8, 0]}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.16, 2.0]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>
      {/* Cube */}
      <mesh position={[-1.15, 0.68, 0]}>
        <boxGeometry args={[1.35, 1.35, 1.35]} />
        <meshStandardMaterial color="#4f46e5" roughness={0.3} />
      </mesh>
      {/* Cuboid */}
      <mesh position={[1.05, 0.55, 0]}>
        <boxGeometry args={[1.85, 1.1, 1.15]} />
        <meshStandardMaterial color="#0ea5e9" roughness={0.3} />
      </mesh>
    </group>
  );
}

export function Mensuration3DStage({ compact = false }: Mensuration3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [stageMode, setStageMode] = useState<"2d" | "3d">("2d");
  const [idx2D, setIdx2D] = useState(0);
  const [idx3D, setIdx3D] = useState(0);

  const active2D = PRESETS_2D[idx2D] ?? PRESETS_2D[0];
  const active3D = PRESETS_3D[idx3D] ?? PRESETS_3D[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("2d")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "2d"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <CircleDot className="h-3.5 w-3.5" />
            {t({
              mr: "2D वर्तुळ रस्ता व आयत रस्ता 3D",
              semi: "3D Circular Ring & Garden Path",
              en: "3D Circular & Plot Paths",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("3d")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "3d"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            {t({
              mr: "3D दंडगोल : शंकू (3:1), गोल व घन",
              semi: "3D Cylinder:Cone (3:1), Sphere & Cube",
              en: "3D Solids & Volume Ratios",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-extrabold text-indigo-900 tabular-nums">
          {stageMode === "2d"
            ? active2D.id === "ring"
              ? "π(14² − 7²) = 616 − 154 = 462 m²"
              : "2×2×(20 + 12 + 4) = 144 m²"
            : active3D.id === "cyl-cone"
              ? "Cylinder : Cone = 3 : 1 | अर्धगोल TSA = 3πr²"
              : "घन कर्ण = a√3 | चार भिंती = 2h(l + b)"}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          <span className="rounded-xl border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {stageMode === "2d"
              ? t({
                  mr: `पिवळा भाग = रस्त्याचे क्षेत्रफळ | r=7 साठी परीघ 44 व क्षेत्रफळ 154 पाठ ठेवा`,
                  semi: `Amber border = path area | Memorize base r=7 ⇒ C=44, Area=154`,
                  en: `Amber ring/border highlights path area; base r=7 gives C=44, Area=154`,
                })
              : t({
                  mr: `फिरवून पहा: दंडगोल व शंकूची उंची-त्रिज्या समान असल्यास घनफळ 3:1 असते`,
                  semi: `Drag to orbit: Cylinder holds 3 equal-radius/height Cones (3:1 ratio)`,
                  en: `Orbit to compare 3D shapes: equal r,h gives Cylinder:Cone = 3:1`,
                })}
          </span>
        }
      >
        <Canvas camera={{ position: [0, 2.75, 5.4], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          {stageMode === "2d" ? (
            <RingOrPathScene mode={active2D.id} />
          ) : (
            <SolidsScene mode={active3D.id} />
          )}
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "2d" ? (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {PRESETS_2D.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setIdx2D(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  idx2D === idx
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{active2D.summary}</p>
        </div>
      ) : (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {PRESETS_3D.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setIdx3D(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  idx3D === idx
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{active3D.summary}</p>
        </div>
      )}
    </div>
  );
}
