"use client";

import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { BellRing, DivideSquare } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface LcmHcf3DStageProps {
  compact?: boolean;
}

const SYNC_PRESETS = [
  {
    id: "sync24",
    label: "घंटा/ट्रॅक एकत्रीकरण: 4s, 6s, 8s ⇒ LCM = 24s",
    summary:
      "t = 24 सेकंदाला तिन्ही रिंग्स (24÷4=6 फेऱ्या, 24÷6=4 फेऱ्या, 24÷8=3 फेऱ्या) बरोबर शून्य बिंदूवर एकत्र येतात!",
    timeStep: 24,
  },
  {
    id: "partial12",
    label: "अर्ध-वेळ तपासणी: t = 12s (फक्त 4s व 6s एकत्र, 8s मागे!)",
    summary:
      "t = 12 सेकंदाला 4s (3 फेऱ्या) आणि 6s (2 फेऱ्या) पोहोचतात, पण 8s ची फक्त 1.5 फेरी होते — म्हणून LCM = 24s आवश्यक!",
    timeStep: 12,
  },
] as const;

const PRODUCT_PRESETS = [
  {
    id: "tiles",
    label: "फरशा व म.सा.वी.: 36m × 24m ⇒ 12m × 12m च्या 6 फरशा",
    summary:
      "HCF(36, 24) = 12m ही कमाल चौरस बाजू! त्यामुळे (36÷12) × (24÷12) = 3 × 2 = 6 फरशा बरोबर बसतात.",
    mode: "tiles" as const,
  },
  {
    id: "balance",
    label: "सुवर्ण नियम: 12 × 18 = HCF(6) × LCM(36) = 216",
    summary:
      "दोन संख्यांचा गुणाकार (12 × 18 = 216) हा नेहमी त्यांच्या म.सा.वी. × ल.सा.वी. (6 × 36 = 216) इतकाच असतो!",
    mode: "balance" as const,
  },
] as const;

function SyncTrackScene({ timeStep }: { timeStep: number }) {
  const rings = [
    { cycle: 4, radius: 0.95, color: "#4f46e5" },
    { cycle: 6, radius: 1.45, color: "#0ea5e9" },
    { cycle: 8, radius: 1.95, color: "#10b981" },
  ];
  const allSynced = timeStep % 24 === 0 && timeStep > 0;

  return (
    <group position={[0, -0.35, 0]}>
      <mesh position={[0, -0.14, 0]} receiveShadow>
        <cylinderGeometry args={[2.35, 2.45, 0.14, 48]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* Start / Sync Reference Pillar at +Z */}
      <mesh position={[0, 0.45, 2.22]}>
        <boxGeometry args={[0.16, 0.95, 0.16]} />
        <meshStandardMaterial
          color={allSynced ? "#f59e0b" : "#334155"}
          roughness={0.3}
        />
      </mesh>
      {allSynced && (
        <mesh position={[0, 1.06, 2.22]}>
          <octahedronGeometry args={[0.22, 0]} />
          <meshStandardMaterial color="#f59e0b" roughness={0.22} />
        </mesh>
      )}

      {rings.map((ring) => {
        const phase = ((timeStep % ring.cycle) / ring.cycle) * Math.PI * 2;
        const bx = Math.sin(phase) * ring.radius;
        const bz = Math.cos(phase) * ring.radius;
        return (
          <group key={ring.cycle}>
            <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
              <torusGeometry args={[ring.radius, 0.055, 16, 48]} />
              <meshStandardMaterial color={ring.color} roughness={0.35} />
            </mesh>
            <mesh position={[bx, 0.2, bz]}>
              <sphereGeometry args={[0.17, 24, 24]} />
              <meshStandardMaterial color={ring.color} roughness={0.25} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
}

function ProductTilesScene({ mode }: { mode: "tiles" | "balance" }) {
  if (mode === "tiles") {
    const tiles: Array<{ key: string; x: number; z: number; alt: boolean }> = [];
    for (let col = 0; col < 3; col += 1) {
      for (let row = 0; row < 2; row += 1) {
        tiles.push({
          key: `${col}-${row}`,
          x: (col - 1) * 1.12,
          z: (row - 0.5) * 1.12,
          alt: (col + row) % 2 === 0,
        });
      }
    }

    return (
      <group position={[0, -0.45, 0]}>
        <mesh position={[0, -0.1, 0]} receiveShadow>
          <boxGeometry args={[3.7, 0.16, 2.55]} />
          <meshStandardMaterial color="#cbd5e1" roughness={0.65} />
        </mesh>
        {tiles.map((tile) => (
          <mesh key={tile.key} position={[tile.x, 0.18, tile.z]}>
            <boxGeometry args={[0.98, 0.36, 0.98]} />
            <meshStandardMaterial
              color={tile.alt ? "#4f46e5" : "#0ea5e9"}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>
    );
  }

  // Balanced blocks: Left (a=12, b=18) vs Right (HCF=6, LCM=36)
  return (
    <group position={[0, -0.95, 0]}>
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.16, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.65, 0]}>
        <boxGeometry args={[0.14, 1.3, 1.4]} />
        <meshStandardMaterial color="#94a3b8" roughness={0.45} />
      </mesh>
      {/* Left: a=12, b=18 */}
      <mesh position={[-1.55, 0.52, 0]}>
        <boxGeometry args={[0.58, 1.04, 0.58]} />
        <meshStandardMaterial color="#4f46e5" roughness={0.3} />
      </mesh>
      <mesh position={[-0.78, 0.78, 0]}>
        <boxGeometry args={[0.58, 1.56, 0.58]} />
        <meshStandardMaterial color="#6366f1" roughness={0.3} />
      </mesh>
      {/* Right: HCF=6, LCM=36 */}
      <mesh position={[0.78, 0.3, 0]}>
        <boxGeometry args={[0.58, 0.6, 0.58]} />
        <meshStandardMaterial color="#10b981" roughness={0.3} />
      </mesh>
      <mesh position={[1.55, 1.15, 0]}>
        <boxGeometry args={[0.58, 2.3, 0.58]} />
        <meshStandardMaterial color="#f59e0b" roughness={0.3} />
      </mesh>
    </group>
  );
}

export function LcmHcf3DStage({ compact = false }: LcmHcf3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [stageMode, setStageMode] = useState<"sync" | "product">("sync");
  const [syncIdx, setSyncIdx] = useState(0);
  const [prodIdx, setProdIdx] = useState(0);

  const activeSync = SYNC_PRESETS[syncIdx] ?? SYNC_PRESETS[0];
  const activeProd = PRODUCT_PRESETS[prodIdx] ?? PRODUCT_PRESETS[0];

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setStageMode("sync")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "sync"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <BellRing className="h-3.5 w-3.5" />
            {t({
              mr: "घंटा / ट्रॅक एकत्रीकरण (LCM) 3D",
              semi: "3D Bell & Track Sync (LCM)",
              en: "3D Sync Ring (LCM)",
            })}
          </button>
          <button
            type="button"
            onClick={() => setStageMode("product")}
            className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition cursor-pointer ${
              stageMode === "product"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <DivideSquare className="h-3.5 w-3.5" />
            {t({
              mr: "फरशा (HCF) व a×b समतोल 3D",
              semi: "3D Square Tiles (HCF) & Product Rule",
              en: "3D HCF Tiles & Product Rule",
            })}
          </button>
        </div>

        <span className="rounded-lg bg-indigo-50 px-2.5 py-1 text-xs font-extrabold text-indigo-900 tabular-nums">
          {stageMode === "sync"
            ? activeSync.id === "sync24"
              ? "t = 24s ⇒ ALL 3 SYNC (LCM = 24)"
              : "t = 12s ⇒ 4s & 6s sync, 8s at 1.5 laps"
            : activeProd.mode === "tiles"
              ? "HCF(36, 24) = 12m ⇒ 3×2 = 6 Tiles"
              : "12 × 18 = 6 × 36 = 216"}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"}
        hudBottom={
          <span className="rounded-xl border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {stageMode === "sync"
              ? t({
                  mr: `सोनेरी दिवा = सर्व गोळे शून्य रेषेवर एकत्र (LCM) | फिरवून रिंग्स तपासा`,
                  semi: `Gold beacon = all 3 runners/bells hit Start together at LCM | Drag to orbit`,
                  en: `Gold beacon marks complete synchronization at the LCM timestamp`,
                })
              : t({
                  mr: `प्रत्येक चौरस फरशी = HCF(L, B) × HCF(L, B) | डावे a×b आणि उजवे HCF×LCM समान`,
                  semi: `Each square tile has side HCF(L, B); Left a×b equals Right HCF×LCM`,
                  en: `Square tile side equals HCF(L, B); a × b balances HCF × LCM`,
                })}
          </span>
        }
      >
        <Canvas camera={{ position: [0, 3.1, 5.2], fov: 42 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 6, 5]} intensity={1.1} />
          <directionalLight position={[-4, 3, -3]} intensity={0.45} />
          {stageMode === "sync" ? (
            <SyncTrackScene timeStep={activeSync.timeStep} />
          ) : (
            <ProductTilesScene mode={activeProd.mode} />
          )}
          <StageOrbitControls ref={controlsRef} enableDamping />
        </Canvas>
      </StageViewportShell>

      {stageMode === "sync" ? (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {SYNC_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setSyncIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  syncIdx === idx
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activeSync.summary}</p>
        </div>
      ) : (
        <div className="space-y-1.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <div className="flex flex-wrap gap-1.5">
            {PRODUCT_PRESETS.map((p, idx) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setProdIdx(idx)}
                className={`rounded-lg px-2.5 py-1 font-bold cursor-pointer ${
                  prodIdx === idx
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
          <p className="font-semibold text-slate-700">{activeProd.summary}</p>
        </div>
      )}
    </div>
  );
}
