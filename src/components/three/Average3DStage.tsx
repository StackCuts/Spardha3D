"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { BarChart2, Users } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface Average3DStageProps {
  compact?: boolean;
}

const RAW_HEIGHTS = [24, 34, 40, 46, 56]; // Mean = 40 cleanly

function LevelingTowersScene({ equalized }: { equalized: boolean }) {
  const meanVal = 40;
  const scaleY = 2.0 / 56;
  const meanY = meanVal * scaleY;

  return (
    <group position={[0, -1.08, 0]}>
      {/* Ground slab */}
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.6, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {/* Horizontal Mean Leveling Plane */}
      <mesh position={[0, meanY, 0]}>
        <boxGeometry args={[4.3, 0.04, 1.3]} />
        <meshStandardMaterial color="#10b981" transparent opacity={0.75} roughness={0.2} />
      </mesh>

      {RAW_HEIGHTS.map((val, idx) => {
        const x = (idx - 2) * 0.88;
        const displayVal = equalized ? meanVal : val;
        const h = displayVal * scaleY;
        const isAbove = displayVal > meanVal;
        const isExact = displayVal === meanVal;

        const baseH = Math.min(displayVal, meanVal) * scaleY;
        const excessH = Math.max(0, displayVal - meanVal) * scaleY;

        return (
          <group key={idx} position={[x, 0, 0]}>
            {/* Base portion up to mean */}
            <mesh position={[0, baseH / 2, 0]}>
              <boxGeometry args={[0.56, baseH, 0.56]} />
              <meshStandardMaterial
                color={isExact ? "#059669" : "#4f46e5"}
                roughness={0.32}
              />
            </mesh>
            {/* Excess portion above mean (shown in amber so students see what gets shared) */}
            {isAbove && excessH > 0.01 && (
              <mesh position={[0, baseH + excessH / 2, 0]}>
                <boxGeometry args={[0.56, excessH, 0.56]} />
                <meshStandardMaterial color="#f59e0b" roughness={0.26} />
              </mesh>
            )}
            {/* Ghost missing space below mean when shorter */}
            {!equalized && displayVal < meanVal && (
              <mesh position={[0, h + (meanY - h) / 2, 0]}>
                <boxGeometry args={[0.52, meanY - h, 0.52]} />
                <meshStandardMaterial color="#cbd5e1" transparent opacity={0.35} />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

function ReplacementGiftScene({
  groupSize,
  oldWeight,
  deltaAvg,
}: {
  groupSize: number;
  oldWeight: number;
  deltaAvg: number;
}) {
  const cols = groupSize;
  const spacing = cols <= 6 ? 0.65 : 0.48;
  const startX = -((cols - 1) * spacing) / 2;
  const baseH = (oldWeight / 60) * 1.45;
  const giftH = (Math.abs(deltaAvg) / 10) * 0.45;

  return (
    <group position={[0, -1.08, 0]}>
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.8, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {Array.from({ length: cols }).map((_, idx) => {
        const x = startX + idx * spacing;
        const isLast = idx === cols - 1;
        return (
          <group key={idx} position={[x, 0, 0]}>
            {/* Original person's baseline weight */}
            <mesh position={[0, baseH / 2, 0]}>
              <boxGeometry args={[spacing * 0.72, baseH, 0.52]} />
              <meshStandardMaterial
                color={isLast ? "#0284c7" : "#4f46e5"}
                roughness={0.32}
              />
            </mesh>
            {/* Gift (+Δ) or Take (−Δ) cap on EVERY single block */}
            {deltaAvg !== 0 && (
              <mesh position={[0, baseH + giftH / 2, 0]}>
                <boxGeometry args={[spacing * 0.74, giftH, 0.54]} />
                <meshStandardMaterial
                  color={deltaAvg > 0 ? "#10b981" : "#f43f5e"}
                  roughness={0.25}
                />
              </mesh>
            )}
          </group>
        );
      })}
    </group>
  );
}

export function Average3DStage({ compact = false }: Average3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const [mode, setMode] = useState<"leveling" | "replacement">("leveling");
  const [equalized, setEqualized] = useState(false);

  const [groupSize, setGroupSize] = useState(8);
  const [oldWeight, setOldWeight] = useState(40);
  const [deltaAvg, setDeltaAvg] = useState(2);

  const newcomerWeight = useMemo(
    () => oldWeight + groupSize * deltaAvg,
    [oldWeight, groupSize, deltaAvg],
  );

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("leveling")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "leveling" ? "bg-white text-indigo-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <BarChart2 className="h-3.5 w-3.5" />
            {t({ mr: "समान वाटप 3D", semi: "Equal Leveling 3D", en: "Leveling Towers 3D" })}
          </button>
          <button
            type="button"
            onClick={() => setMode("replacement")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "replacement" ? "bg-white text-emerald-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Users className="h-3.5 w-3.5" />
            {t({ mr: "बदली व नवीन व्यक्ती 3D", semi: "Replacement Gift 3D", en: "Replacement Gift 3D" })}
          </button>
        </div>

        <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-extrabold text-indigo-900 tabular-nums">
          {mode === "leveling"
            ? equalized
              ? "समान वाटप पूर्ण ⇒ प्रत्येक स्तंभ = 40 (सरासरी)"
              : "24, 34, 40, 46, 56 ⇒ सरासरी रेषा = 40"
            : `नवीन व्यक्ती = ${oldWeight} + (${groupSize} × ${deltaAvg >= 0 ? `+${deltaAvg}` : deltaAvg}) = ${newcomerWeight} kg`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-60" : "h-64 sm:h-72"}
        hudTopLeft={
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
            {mode === "leveling" ? (
              <>
                <span className="text-emerald-300">▬ सरासरी पातळी (40)</span>
                <span className="text-amber-300">■ अतिरिक्त भाग (+6, +16)</span>
              </>
            ) : (
              <>
                <span className="text-indigo-300">■ जुना सदस्य ({oldWeight}kg)</span>
                <span className={deltaAvg >= 0 ? "text-emerald-300" : "text-rose-300"}>
                  ■ प्रत्येकाला {deltaAvg >= 0 ? `+${deltaAvg}` : deltaAvg}kg बदल
                </span>
              </>
            )}
          </div>
        }
        hudBottom={
          <span className="rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
            {mode === "leveling"
              ? equalized
                ? "पहा! उंच स्तंभांचा अतिरिक्त भाग लहान स्तंभांत वाटल्यास सर्व समान (40) होतात!"
                : "मोठ्या स्तंभांचा पिवळा भाग रिकाम्या स्लॉटमध्ये भरल्यास सरासरी 40 मिळते!"
              : `${groupSize} जणांपैकी प्रत्येकाला ${deltaAvg >= 0 ? `+${deltaAvg}` : deltaAvg}kg ⇒ नवीन व्यक्ती = ${newcomerWeight} kg`}
          </span>
        }
      >
        <Canvas dpr={[1, 2]} camera={{ position: [0.2, 2.0, 4.9], fov: 42 }}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 8, 5]} intensity={1.0} />
          <directionalLight position={[-4, 5, -4]} intensity={0.45} />

          {mode === "leveling" ? (
            <LevelingTowersScene equalized={equalized} />
          ) : (
            <ReplacementGiftScene
              groupSize={groupSize}
              oldWeight={oldWeight}
              deltaAvg={deltaAvg}
            />
          )}

          <StageOrbitControls ref={controlsRef} />
        </Canvas>
      </StageViewportShell>

      {mode === "leveling" ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3">
          <p className="text-xs font-semibold text-slate-600">
            संख्या: 24, 34, 40, 46, 56 (सलग मधली संख्या = 40)
          </p>
          <button
            type="button"
            onClick={() => setEqualized((prev) => !prev)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer transition ${
              equalized
                ? "bg-emerald-700 text-white"
                : "bg-indigo-700 text-white hover:bg-indigo-800"
            }`}
          >
            {equalized ? "मूळ उंची पहा (24..56)" : "समान वाटप करा (सरासरी = 40)"}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 rounded-xl border border-slate-200 bg-white p-3 text-xs">
          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>एकूण लोक (N)</span>
              <span className="text-indigo-700 tabular-nums">{groupSize} जण</span>
            </div>
            <input
              type="range"
              min={4}
              max={12}
              step={1}
              value={groupSize}
              onChange={(e) => setGroupSize(Number(e.target.value))}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>गेलेल्याचे वजन</span>
              <span className="text-slate-800 tabular-nums">{oldWeight} kg</span>
            </div>
            <input
              type="range"
              min={30}
              max={70}
              step={5}
              value={oldWeight}
              onChange={(e) => setOldWeight(Number(e.target.value))}
              className="w-full accent-slate-700 cursor-pointer"
            />
          </label>
          <label className="space-y-1">
            <div className="flex justify-between font-bold text-slate-700">
              <span>सरासरीतील बदल (Δ)</span>
              <span className="text-emerald-700 tabular-nums">{deltaAvg >= 0 ? `+${deltaAvg}` : deltaAvg} kg</span>
            </div>
            <input
              type="range"
              min={-3}
              max={4}
              step={1}
              value={deltaAvg}
              onChange={(e) => setDeltaAvg(Number(e.target.value))}
              className="w-full accent-emerald-700 cursor-pointer"
            />
          </label>
        </div>
      )}
    </div>
  );
}
