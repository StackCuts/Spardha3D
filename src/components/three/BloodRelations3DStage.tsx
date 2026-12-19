"use client";

import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { GitFork, Users } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface BloodRelations3DStageProps {
  compact?: boolean;
}

const TREE_PRESETS = [
  {
    id: "paternal-maternal",
    label: "काका/पुतण्या vs मामा/भाचा",
    summary: "वडिलांचा भाऊ = काका (भावाचा मुलगा = पुतण्या) | आईचा भाऊ = मामा (बहिणीचा मुलगा = भाचा)",
    gapTag: "G+1 (वडील/आई/काका/मामा) → G0 (स्वतः) → G−1 (पुतण्या/भाचा)",
  },
  {
    id: "three-gen",
    label: "३ पिढ्या (आजोबा ते नातू)",
    summary: "आजोबा (G+2) ↓ वडील (G+1) ↓ स्वतः (G0) — एकूण पिढी अंतर ΔG = +2",
    gapTag: "ΔG = +2 (आजोबा = निळा बॉक्स '+' चिन्ह)",
  },
  {
    id: "spouse-sibling",
    label: "पती-पत्नी (⇔) vs भावंडे (—)",
    summary: "दुहेरी सोनेरी पूल = पती-पत्नी (⇔), तर सरळ निळी रेष = भाऊ-बहीण (—)",
    gapTag: "G0 समान पिढी: निळा बॉक्स (+) ↔ गुलाबी गोल (−)",
  },
] as const;

const CODED_CHAINS = [
  {
    id: "grandfather",
    label: "X @ Y @ Z (ΔG = +2)",
    steps: [
      { name: "X(+)", delta: "+1 (वडील)" },
      { name: "Y(+)", delta: "+1 (वडील)" },
      { name: "Z(?)", delta: "शेवट" },
    ],
    result: "X हे Z चे आजोबा आहेत (ΔG = +1 + 1 = +2, X पुरुष)",
    heights: [1.95, 1.25, 0.55],
  },
  {
    id: "mother",
    label: "M × N + K (ΔG = +1)",
    steps: [
      { name: "M(−)", delta: "+1 (आई)" },
      { name: "N(+)", delta: "0 (भाऊ)" },
      { name: "K(?)", delta: "शेवट" },
    ],
    result: "M ही K ची आई आहे (ΔG = +1 + 0 = +1, M स्त्री)",
    heights: [1.65, 0.9, 0.9],
  },
] as const;

function GenerationTreeScene({ presetIdx }: { presetIdx: number }) {
  const active = TREE_PRESETS[presetIdx] ?? TREE_PRESETS[0];

  return (
    <group position={[0, -0.95, 0]}>
      {/* Base Platform */}
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.7, 0.14, 2.2]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* Tier G+2 (Grandparents) */}
      <mesh position={[0, 1.75, -0.45]}>
        <boxGeometry args={[4.2, 0.06, 1.4]} />
        <meshStandardMaterial
          color={active.id === "three-gen" ? "#fde68a" : "#cbd5e1"}
          transparent
          opacity={0.45}
        />
      </mesh>

      {/* Tier G+1 (Parents / Uncle) */}
      <mesh position={[0, 1.0, 0]}>
        <boxGeometry args={[4.2, 0.06, 1.6]} />
        <meshStandardMaterial color="#bae6fd" transparent opacity={0.45} />
      </mesh>

      {/* Tier G0 (Self / Sibling / Spouse) */}
      <mesh position={[0, 0.25, 0.35]}>
        <boxGeometry args={[4.2, 0.06, 1.6]} />
        <meshStandardMaterial color="#bbf7d0" transparent opacity={0.5} />
      </mesh>

      {/* G+2 Nodes: Male (+) Blue Box & Female (-) Pink Sphere */}
      <mesh position={[-0.55, 2.02, -0.45]}>
        <boxGeometry args={[0.36, 0.36, 0.36]} />
        <meshStandardMaterial
          color={active.id === "three-gen" ? "#2563eb" : "#64748b"}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[0.55, 2.02, -0.45]}>
        <sphereGeometry args={[0.21, 20, 20]} />
        <meshStandardMaterial color="#ec4899" roughness={0.28} />
      </mesh>
      {/* Spouse golden bridge G+2 */}
      <mesh position={[0, 2.02, -0.45]}>
        <boxGeometry args={[0.7, 0.07, 0.1]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.25} />
      </mesh>

      {/* Vertical link G+2 -> G+1 */}
      <mesh position={[0, 1.5, -0.22]}>
        <cylinderGeometry args={[0.04, 0.04, 0.85, 12]} />
        <meshStandardMaterial color="#475569" />
      </mesh>

      {/* G+1 Nodes: Father (+), Mother (-), Kaka/Mama (+) */}
      <mesh position={[-1.25, 1.25, 0]}>
        <boxGeometry args={[0.36, 0.36, 0.36]} />
        <meshStandardMaterial
          color={active.id === "paternal-maternal" ? "#10b981" : "#2563eb"}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[-0.35, 1.25, 0]}>
        <boxGeometry args={[0.36, 0.36, 0.36]} />
        <meshStandardMaterial color="#2563eb" roughness={0.28} />
      </mesh>
      <mesh position={[0.55, 1.25, 0]}>
        <sphereGeometry args={[0.21, 20, 20]} />
        <meshStandardMaterial color="#ec4899" roughness={0.28} />
      </mesh>
      <mesh position={[1.4, 1.25, 0]}>
        <boxGeometry args={[0.36, 0.36, 0.36]} />
        <meshStandardMaterial
          color={active.id === "paternal-maternal" ? "#f59e0b" : "#94a3b8"}
          roughness={0.28}
        />
      </mesh>
      {/* Sibling bar Father—Kaka */}
      <mesh position={[-0.8, 1.25, 0]}>
        <boxGeometry args={[0.65, 0.05, 0.05]} />
        <meshStandardMaterial color="#0284c7" />
      </mesh>
      {/* Spouse bar Father<=>Mother */}
      <mesh position={[0.1, 1.25, 0]}>
        <boxGeometry args={[0.55, 0.07, 0.1]} />
        <meshStandardMaterial color="#f59e0b" />
      </mesh>
      {/* Sibling bar Mother—Mama */}
      <mesh position={[0.98, 1.25, 0]}>
        <boxGeometry args={[0.55, 0.05, 0.05]} />
        <meshStandardMaterial color="#0284c7" />
      </mesh>

      {/* Vertical link G+1 -> G0 */}
      <mesh position={[0.1, 0.72, 0.18]}>
        <cylinderGeometry args={[0.04, 0.04, 0.85, 12]} />
        <meshStandardMaterial color="#475569" />
      </mesh>

      {/* G0 Nodes: Self (+) <-> Spouse (-) and Sister (-) */}
      <mesh position={[-0.35, 0.5, 0.35]}>
        <boxGeometry args={[0.36, 0.36, 0.36]} />
        <meshStandardMaterial
          color={active.id === "spouse-sibling" ? "#4f46e5" : "#2563eb"}
          roughness={0.28}
        />
      </mesh>
      <mesh position={[0.55, 0.5, 0.35]}>
        <sphereGeometry args={[0.21, 20, 20]} />
        <meshStandardMaterial color="#ec4899" roughness={0.28} />
      </mesh>
      {/* Golden spouse bridge */}
      <mesh position={[0.1, 0.5, 0.35]}>
        <boxGeometry args={[0.55, 0.08, 0.12]} />
        <meshStandardMaterial color="#f59e0b" />
      </mesh>
      {/* Sister node on left */}
      <mesh position={[-1.25, 0.5, 0.35]}>
        <sphereGeometry args={[0.21, 20, 20]} />
        <meshStandardMaterial color="#ec4899" roughness={0.28} />
      </mesh>
      <mesh position={[-0.8, 0.5, 0.35]}>
        <boxGeometry args={[0.6, 0.05, 0.05]} />
        <meshStandardMaterial color="#0284c7" />
      </mesh>
    </group>
  );
}

function CodedDeltaScene({ chainIdx }: { chainIdx: number }) {
  const active = CODED_CHAINS[chainIdx] ?? CODED_CHAINS[0];

  return (
    <group position={[0, -1.0, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {active.heights.map((h, idx) => {
        const x = -1.35 + idx * 1.35;
        const isFirst = idx === 0;
        const isFemale = active.id === "mother" && idx === 0;
        return (
          <group key={`${active.id}-node-${idx}`} position={[x, 0, 0]}>
            <mesh position={[0, h / 2, 0]}>
              <boxGeometry args={[0.52, h, 0.52]} />
              <meshStandardMaterial
                color={isFemale ? "#ec4899" : isFirst ? "#2563eb" : "#10b981"}
                roughness={0.3}
              />
            </mesh>
            {idx < 2 && (
              <mesh position={[0.68, h * 0.72, 0]} rotation={[0, 0, -0.25]}>
                <boxGeometry args={[0.72, 0.09, 0.14]} />
                <meshStandardMaterial color="#f59e0b" roughness={0.25} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function BloodRelations3DStage({
  compact = false,
}: BloodRelations3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [stageMode, setStageMode] = useState<"tree" | "coded">("tree");
  const [treeIdx, setTreeIdx] = useState(0);
  const [chainIdx, setChainIdx] = useState(0);

  const activeTree = TREE_PRESETS[treeIdx] ?? TREE_PRESETS[0];
  const activeChain = CODED_CHAINS[chainIdx] ?? CODED_CHAINS[0];

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("tree")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "tree"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            {t({
              mr: "पिढी चार्ट (G+2 ते G0) 3D",
              semi: "3D Family Generation Tree",
              en: "3D Generation Tree",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("coded")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "coded"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <GitFork className="h-3.5 w-3.5" />
            {t({
              mr: "सांकेतिक ΔG पिढी पायरी 3D",
              semi: "3D Coded Relation ΔG Ladder",
              en: "3D Coded ΔG Elimination",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-extrabold text-emerald-900">
          {stageMode === "tree" ? activeTree.gapTag : activeChain.result}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          <span className="rounded-xl border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {stageMode === "tree"
              ? t({
                  mr: `निळा बॉक्स (+) = पुरुष | गुलाबी गोल (−) = स्त्री | पिवळा पूल = पती-पत्नी`,
                  semi: `Blue Box (+) = Male | Pink Sphere (−) = Female | Gold = Spouse`,
                  en: `Blue Box = Male (+) | Pink Sphere = Female (−) | Gold Bridge = Spouse`,
                })
              : t({
                  mr: `${activeChain.label} → ${activeChain.result}`,
                  semi: `${activeChain.label} → ${activeChain.result}`,
                  en: `${activeChain.label} → ${activeChain.result}`,
                })}
          </span>
        }
      >
        <Canvas camera={{ position: [0, 1.85, 5.9], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          {stageMode === "tree" ? (
            <GenerationTreeScene presetIdx={treeIdx} />
          ) : (
            <CodedDeltaScene chainIdx={chainIdx} />
          )}
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "tree" ? (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {TREE_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setTreeIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  treeIdx === idx
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activeTree.summary}</p>
        </div>
      ) : (
        <div className="flex flex-wrap gap-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          {CODED_CHAINS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setChainIdx(idx)}
              className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                chainIdx === idx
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
