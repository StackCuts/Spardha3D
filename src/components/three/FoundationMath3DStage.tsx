"use client";

import React, { useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Boxes, Layers } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface FoundationMath3DStageProps {
  compact?: boolean;
}

const DIV_PRESETS = [
  {
    id: "div-9",
    label: "4572 ÷ 9 (9-Cancel जोड्या: 4+5=9, 7+2=9)",
    summary:
      "४+५ = ९ (हिरवी जोडी) आणि ७+२ = ९ (निळी जोडी) जागेवरच कापल्यामुळे बेरीज १८ = २×९ येते — पेन न उचलता विभाज्य!",
  },
  {
    id: "div-11",
    label: "1331 ÷ 11 (विषम 1+3=4, सम 3+1=4 ⇒ फरक 0)",
    summary:
      "विषम स्थानचे ठोकळे (1+3 = 4, निळे) व सम स्थानचे ठोकळे (3+1 = 4, केशरी) यांची उंची समान ⇒ फरक 0 ⇒ ११ ने पूर्ण भाग!",
  },
] as const;

const CALC_PRESETS = [
  {
    id: "vbodmas",
    label: "VBODMAS प्राधान्य पिरॅमिड (V → B → Of → ÷× → +−)",
    summary:
      "सगळ्यात वरचा सुवर्ण कंस V (Vinculum / रेषा कंस), नंतर () कंस, मग 'चे' (Of) — हे नेहमी ÷ आणि × च्या आधी सोडवले जातात!",
  },
  {
    id: "sq-cube",
    label: "वर्ग (3² = 9 फरशा) vs घन (3³ = 27 ठोकळे)",
    summary:
      "डावीकडे 3×3 = 9 एकक फरशांचा सपाट वर्ग, तर उजवीकडे 3×3×3 = 27 एकक ठोकळ्यांचा ३D घन — म्हणून 3³ तिप्पट वेगाने वाढतो!",
  },
] as const;

function DivisibilityTowersScene({ mode }: { mode: "div-9" | "div-11" }) {
  const digits = mode === "div-9" ? [4, 5, 7, 2] : [1, 3, 3, 1];
  const colors =
    mode === "div-9"
      ? ["#10b981", "#10b981", "#3b82f6", "#3b82f6"]
      : ["#4f46e5", "#f59e0b", "#4f46e5", "#f59e0b"];

  return (
    <group position={[0, -0.75, 0]}>
      {/* Base slab */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.16, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>

      {digits.map((val, idx) => {
        const x = -1.35 + idx * 0.9;
        const h = Math.max(0.35, val * 0.28);
        return (
          <group key={idx} position={[x, 0, 0]}>
            <mesh position={[0, h / 2, 0]} castShadow>
              <boxGeometry args={[0.56, h, 0.56]} />
              <meshStandardMaterial color={colors[idx]} roughness={0.35} />
            </mesh>
            {/* Top cap */}
            <mesh position={[0, h + 0.06, 0]}>
              <boxGeometry args={[0.62, 0.08, 0.62]} />
              <meshStandardMaterial color="#0f172a" roughness={0.4} />
            </mesh>
          </group>
        );
      })}

      {/* Pair connector bar */}
      {mode === "div-9" ? (
        <>
          <mesh position={[-0.9, 1.65, 0]}>
            <boxGeometry args={[1.25, 0.1, 0.22]} />
            <meshStandardMaterial color="#059669" roughness={0.3} />
          </mesh>
          <mesh position={[0.9, 2.22, 0]}>
            <boxGeometry args={[1.25, 0.1, 0.22]} />
            <meshStandardMaterial color="#2563eb" roughness={0.3} />
          </mesh>
        </>
      ) : (
        <mesh position={[0, 1.35, 0]}>
          <boxGeometry args={[3.4, 0.08, 0.2]} />
          <meshStandardMaterial color="#10b981" roughness={0.3} />
        </mesh>
      )}
    </group>
  );
}

function VbodmasOrCubeScene({ mode }: { mode: "vbodmas" | "sq-cube" }) {
  if (mode === "vbodmas") {
    const tiers = [
      { w: 3.4, y: 0.15, color: "#94a3b8" }, // + -
      { w: 2.7, y: 0.58, color: "#3b82f6" }, // / *
      { w: 2.05, y: 1.01, color: "#10b981" }, // Of
      { w: 1.45, y: 1.44, color: "#6366f1" }, // Brackets
      { w: 0.9, y: 1.87, color: "#f59e0b" }, // Vinculum Bar
    ];
    return (
      <group position={[0, -0.95, 0]}>
        {tiers.map((tier, idx) => (
          <mesh key={idx} position={[0, tier.y, 0]} castShadow>
            <boxGeometry args={[tier.w, 0.34, tier.w * 0.55]} />
            <meshStandardMaterial color={tier.color} roughness={0.35} />
          </mesh>
        ))}
      </group>
    );
  }

  // 3x3 square vs 3x3x3 cube unit blocks
  const coords = [-0.42, 0, 0.42];
  return (
    <group position={[0, -0.65, 0]}>
      {/* Left 3x3 Flat Square */}
      <group position={[-1.35, 0.15, 0]}>
        {coords.map((x, xi) =>
          coords.map((z, zi) => (
            <mesh key={`sq-${xi}-${zi}`} position={[x, 0, z]}>
              <boxGeometry args={[0.36, 0.24, 0.36]} />
              <meshStandardMaterial color="#4f46e5" roughness={0.35} />
            </mesh>
          )),
        )}
      </group>

      {/* Right 3x3x3 Cube */}
      <group position={[1.25, 0.18, 0]}>
        {coords.map((x, xi) =>
          coords.map((y, yi) =>
            coords.map((z, zi) => (
              <mesh
                key={`cb-${xi}-${yi}-${zi}`}
                position={[x, (yi + 1) * 0.42 - 0.42, z]}
              >
                <boxGeometry args={[0.34, 0.34, 0.34]} />
                <meshStandardMaterial
                  color={yi === 2 ? "#10b981" : yi === 1 ? "#34d399" : "#059669"}
                  roughness={0.35}
                />
              </mesh>
            )),
          ),
        )}
      </group>
    </group>
  );
}

export function FoundationMath3DStage({
  compact = false,
}: FoundationMath3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [sceneTab, setSceneTab] = useState<"div" | "calc">("div");
  const [divPreset, setDivPreset] = useState<"div-9" | "div-11">("div-9");
  const [calcPreset, setCalcPreset] = useState<"vbodmas" | "sq-cube">(
    "vbodmas",
  );

  const activeDiv =
    DIV_PRESETS.find((p) => p.id === divPreset) ?? DIV_PRESETS[0];
  const activeCalc =
    CALC_PRESETS.find((p) => p.id === calcPreset) ?? CALC_PRESETS[0];

  const hudTitle =
    sceneTab === "div"
      ? divPreset === "div-9"
        ? "4+5=9 | 7+2=9 ⇒ 4572 ÷ 9"
        : "|(1+3) − (3+1)| = 0 ⇒ ÷ 11"
      : calcPreset === "vbodmas"
        ? "V → B → Of → ÷× → +−"
        : "3² = 9 फरशा vs 3³ = 27 ठोकळे";

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-1.5">
          <button
            type="button"
            onClick={() => setSceneTab("div")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
              sceneTab === "div"
                ? "bg-indigo-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Boxes className="h-3.5 w-3.5" />
            {t({
              mr: "कसोटी 3D टॉवर",
              semi: "Divisibility 3D Towers",
              en: "Divisibility 3D",
            })}
          </button>
          <button
            type="button"
            onClick={() => setSceneTab("calc")}
            className={`inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-extrabold cursor-pointer ${
              sceneTab === "calc"
                ? "bg-emerald-700 text-white shadow-xs"
                : "border border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            {t({
              mr: "VBODMAS व वर्ग-घन 3D",
              semi: "VBODMAS & Square-Cube 3D",
              en: "VBODMAS & Powers 3D",
            })}
          </button>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {sceneTab === "div"
            ? DIV_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setDivPreset(p.id)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    divPreset === p.id
                      ? "bg-indigo-100 text-indigo-900 border border-indigo-300"
                      : "border border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  {p.id === "div-9" ? "4572 ÷ 9" : "1331 ÷ 11"}
                </button>
              ))
            : CALC_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setCalcPreset(p.id)}
                  className={`rounded-lg px-2.5 py-1 text-[11px] font-bold cursor-pointer ${
                    calcPreset === p.id
                      ? "bg-emerald-100 text-emerald-900 border border-emerald-300"
                      : "border border-slate-200 bg-white text-slate-600"
                  }`}
                >
                  {p.id === "vbodmas" ? "VBODMAS पिरॅमिड" : "3² vs 3³"}
                </button>
              ))}
        </div>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={
          compact ? "h-[240px]" : "h-[300px] sm:h-[340px]"
        }
        hudBottom={
          <span className="rounded-xl border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {hudTitle}
          </span>
        }
      >
        <Canvas
          shadows
          camera={{ position: [4.2, 2.9, 4.8], fov: 42 }}
          className="h-full w-full"
        >
          <color attach="background" args={["#f8fafc"]} />
          <ambientLight intensity={0.85} />
          <directionalLight position={[5, 8, 5]} intensity={1.1} castShadow />
          <gridHelper args={[10, 10, "#cbd5e1", "#e2e8f0"]} position={[0, -0.95, 0]} />

          {sceneTab === "div" ? (
            <DivisibilityTowersScene mode={divPreset} />
          ) : (
            <VbodmasOrCubeScene mode={calcPreset} />
          )}

          <StageOrbitControls
            ref={controlsRef}
            enableDamping
            minDistance={2.8}
            maxDistance={10}
          />
        </Canvas>
      </StageViewportShell>

      <div className="rounded-xl border border-indigo-200 bg-indigo-50/70 px-3 py-2 text-xs font-medium text-indigo-950">
        {sceneTab === "div" ? activeDiv.summary : activeCalc.summary}
      </div>
    </div>
  );
}
