"use client";

import React, { useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Grid3X3, TrendingUp } from "lucide-react";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import { useLanguage } from "@/lib/i18n";

export interface Percentage3DStageProps {
  compact?: boolean;
}

interface FractionPreset {
  id: string;
  label: string;
  pct: number;
  frac: string;
  examTip: string;
}

const FRACTION_PRESETS: FractionPreset[] = [
  { id: "p50", label: "1/2 (50%)", pct: 50, frac: "1/2", examTip: "निम्मे = 50% (50 पैकी 100 ग्रिड)" },
  { id: "p33", label: "1/3 (33⅓%)", pct: 33.33, frac: "1/3", examTip: "MPSC फेव्हरेट: 33⅓% = थेट 1/3 ने गुणा!" },
  { id: "p25", label: "1/4 (25%)", pct: 25, frac: "1/4", examTip: "पाव हिस्सा = 1/4 (+25% वाढ ⇒ 5/4)" },
  { id: "p20", label: "1/5 (20%)", pct: 20, frac: "1/5", examTip: "20% = 1/5 (−20% घट ⇒ 4/5)" },
  { id: "p16", label: "1/6 (16⅔%)", pct: 16.67, frac: "1/6", examTip: "TCS फेव्हरेट: 16⅔% = थेट 1/6!" },
  { id: "p12", label: "1/8 (12.5%)", pct: 12.5, frac: "1/8", examTip: "12.5% म्हणजे × 1/8 (37.5% = 3/8)" },
  { id: "p11", label: "1/9 (11⅑%)", pct: 11.11, frac: "1/9", examTip: "11⅑% = 1/9 आणि 9¹⁄₁₁% = 1/11!" },
];

interface SuccessivePreset {
  id: string;
  label: string;
  x: number;
  y: number;
  note: string;
}

const SUCCESSIVE_PRESETS: SuccessivePreset[] = [
  {
    id: "pm20",
    label: "+20% व −20% ⇒ −4%",
    x: 20,
    y: -20,
    note: "0% चूक टाळा! 100 → 120 → 96 (−4% घट = −x²/100%)",
  },
  {
    id: "pop10",
    label: "+10%, +10% (लोकसंख्या)",
    x: 10,
    y: 10,
    note: "100 → 110 → 121 ⇒ निव्वळ +21% वाढ!",
  },
  {
    id: "sugar25",
    label: "साखर +25%, वापर −20%",
    x: 25,
    y: -20,
    note: "दर +25% ⇒ वापर 25/125 = −20% कमी करा ⇒ खर्च 100 स्थिर!",
  },
  {
    id: "disc2030",
    label: "सूट −20% व −30%",
    x: -20,
    y: -30,
    note: "सलग सूट: 100 → 80 → 56 ⇒ एकूण सूट −44% (50% नाही!)",
  },
];

function Grid10x10Scene({ pct }: { pct: number }) {
  const fullCells = Math.floor(pct);
  const partialFrac = pct - fullCells;

  const cells = useMemo(() => {
    const out: { key: string; x: number; z: number; idx: number }[] = [];
    for (let r = 0; r < 10; r++) {
      for (let c = 0; c < 10; c++) {
        const idx = r * 10 + c;
        out.push({
          key: `cell-${r}-${c}`,
          x: (c - 4.5) * 0.34,
          z: (r - 4.5) * 0.34,
          idx,
        });
      }
    }
    return out;
  }, []);

  return (
    <group position={[0, -0.25, 0]}>
      {/* Board base */}
      <mesh position={[0, -0.08, 0]} receiveShadow>
        <boxGeometry args={[3.7, 0.14, 3.7]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.65} />
      </mesh>

      {cells.map((cell) => {
        const isFull = cell.idx < fullCells;
        const isPartial = !isFull && cell.idx === fullCells && partialFrac > 0.05;
        const h = isFull ? 0.36 : isPartial ? 0.36 * partialFrac : 0.08;
        const color = isFull ? "#4f46e5" : isPartial ? "#06b6d4" : "#cbd5e1";

        return (
          <mesh key={cell.key} position={[cell.x, h / 2, cell.z]}>
            <boxGeometry args={[0.28, h, 0.28]} />
            <meshStandardMaterial
              color={color}
              roughness={isFull || isPartial ? 0.25 : 0.65}
              metalness={isFull ? 0.15 : 0.05}
            />
          </mesh>
        );
      })}
    </group>
  );
}

function SuccessivePillarsScene({ xPct, yPct }: { xPct: number; yPct: number }) {
  const after1 = 100 * (1 + xPct / 100);
  const after2 = after1 * (1 + yPct / 100);
  const maxVal = Math.max(120, after1, after2, 100);
  const scaleY = 2.5 / maxVal;

  const hBase = Math.max(0.15, 100 * scaleY);
  const h1 = Math.max(0.15, after1 * scaleY);
  const h2 = Math.max(0.15, after2 * scaleY);

  const finalColor =
    Math.abs(after2 - 100) < 0.05
      ? "#0284c7"
      : after2 > 100
        ? "#10b981"
        : "#f43f5e";

  return (
    <group position={[0, -1.05, 0]}>
      {/* Base Platform */}
      <mesh position={[0, -0.07, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.14, 1.8]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.6} />
      </mesh>

      {/* 100 Reference Level Wireframe Plane */}
      <mesh position={[0, hBase, 0]}>
        <boxGeometry args={[4.1, 0.025, 1.25]} />
        <meshStandardMaterial color="#64748b" transparent opacity={0.45} />
      </mesh>

      {/* Pillar 1: Base 100 */}
      <mesh position={[-1.35, hBase / 2, 0]}>
        <boxGeometry args={[0.78, hBase, 0.78]} />
        <meshStandardMaterial color="#475569" roughness={0.35} />
      </mesh>

      {/* Pillar 2: After Step 1 */}
      <mesh position={[0, h1 / 2, 0]}>
        <boxGeometry args={[0.78, h1, 0.78]} />
        <meshStandardMaterial color="#4f46e5" roughness={0.3} />
      </mesh>

      {/* Pillar 3: Final After Step 2 */}
      <mesh position={[1.35, h2 / 2, 0]}>
        <boxGeometry args={[0.78, h2, 0.78]} />
        <meshStandardMaterial color={finalColor} roughness={0.28} />
      </mesh>
    </group>
  );
}

export function Percentage3DStage({ compact = false }: Percentage3DStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);

  const [mode, setMode] = useState<"grid" | "successive">("grid");
  const [pct, setPct] = useState(33.33);
  const [activeFracId, setActiveFracId] = useState("p33");

  const [xPct, setXPct] = useState(20);
  const [yPct, setYPct] = useState(-20);

  const successiveStats = useMemo(() => {
    const step1 = Number((100 * (1 + xPct / 100)).toFixed(2));
    const finalVal = Number((step1 * (1 + yPct / 100)).toFixed(2));
    const netPct = Number((finalVal - 100).toFixed(2));
    return { step1, finalVal, netPct };
  }, [xPct, yPct]);

  const activeFrac = FRACTION_PRESETS.find((f) => f.id === activeFracId);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex rounded-xl border border-slate-200 bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("grid")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "grid" ? "bg-white text-indigo-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            {t({ mr: "१०×१० 3D टक्के ग्रिड", semi: "10×10 3D % Grid", en: "3D 10×10 % Grid" })}
          </button>
          <button
            type="button"
            onClick={() => setMode("successive")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "successive" ? "bg-white text-emerald-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <TrendingUp className="h-3.5 w-3.5" />
            {t({ mr: "सलग वाढ-घट 3D", semi: "Successive % 3D", en: "Successive % 3D" })}
          </button>
        </div>

        <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-[11px] font-extrabold text-indigo-900 tabular-nums">
          {mode === "grid"
            ? `${Number(pct.toFixed(2))}% = ${activeFrac ? activeFrac.frac : `${Number(pct.toFixed(2))}/100`}`
            : `100 → ${successiveStats.step1} → ${successiveStats.finalVal} (${successiveStats.netPct >= 0 ? "+" : ""}${successiveStats.netPct}%)`}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-60" : "h-64 sm:h-72"}
        hudTopLeft={
          <div className="inline-flex flex-wrap items-center gap-1.5 rounded-xl bg-slate-900/80 px-2.5 py-1 text-[10px] font-bold text-white backdrop-blur-xs">
            {mode === "grid" ? (
              <>
                <span className="text-indigo-300">■ {Math.floor(pct)} पूर्ण ब्लॉक्स</span>
                <span className="text-slate-300">■ एकूण 100 (10×10)</span>
              </>
            ) : (
              <>
                <span className="text-slate-300">■ Base 100</span>
                <span className="text-indigo-300">■ टप्पा १ ({successiveStats.step1})</span>
                <span className="text-emerald-300">■ अंतिम ({successiveStats.finalVal})</span>
              </>
            )}
          </div>
        }
        hudBottom={
          <span className="rounded-full bg-slate-900/85 px-2.5 py-0.5 text-[11px] font-bold text-white">
            {mode === "grid"
              ? activeFrac
                ? activeFrac.examTip
                : `${Number(pct.toFixed(2))}% म्हणजे १०० पैकी ${Number(pct.toFixed(2))} भाग`
              : `सूत्र: ${xPct} + (${yPct}) + (${xPct}×${yPct})/100 = ${successiveStats.netPct >= 0 ? "+" : ""}${successiveStats.netPct}%`}
          </span>
        }
      >
        <Canvas dpr={[1, 2]} camera={{ position: mode === "grid" ? [2.8, 3.6, 3.8] : [0.2, 2.2, 4.6], fov: 42 }}>
          <ambientLight intensity={0.95} />
          <directionalLight position={[5, 8, 5]} intensity={1.0} />
          <directionalLight position={[-4, 5, -4]} intensity={0.45} />

          {mode === "grid" ? (
            <Grid10x10Scene pct={pct} />
          ) : (
            <SuccessivePillarsScene xPct={xPct} yPct={yPct} />
          )}

          <StageOrbitControls ref={controlsRef} />
        </Canvas>
      </StageViewportShell>

      {mode === "grid" ? (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap gap-1.5">
            {FRACTION_PRESETS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setActiveFracId(f.id);
                  setPct(f.pct);
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer transition ${
                  activeFracId === f.id
                    ? "bg-indigo-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <label className="block space-y-1">
            <div className="flex justify-between text-xs font-bold text-slate-700">
              <span>टक्केवारी स्लायडर (% पैकी १००)</span>
              <span className="text-indigo-700 tabular-nums">{Number(pct.toFixed(2))}%</span>
            </div>
            <input
              type="range"
              min={1}
              max={100}
              value={Math.round(pct)}
              onChange={(e) => {
                setActiveFracId("");
                setPct(Number(e.target.value));
              }}
              className="w-full accent-indigo-700 cursor-pointer"
            />
          </label>
        </div>
      ) : (
        <div className="space-y-2.5 rounded-xl border border-slate-200 bg-white p-3">
          <div className="flex flex-wrap gap-1.5">
            {SUCCESSIVE_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setXPct(p.x);
                  setYPct(p.y);
                }}
                className={`rounded-lg px-2.5 py-1.5 text-xs font-bold cursor-pointer transition ${
                  xPct === p.x && yPct === p.y
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <label className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>पहिले बदल x%</span>
                <span className="text-indigo-700 tabular-nums">
                  {xPct >= 0 ? "+" : ""}
                  {xPct}%
                </span>
              </div>
              <input
                type="range"
                min={-50}
                max={50}
                step={5}
                value={xPct}
                onChange={(e) => setXPct(Number(e.target.value))}
                className="w-full accent-indigo-700 cursor-pointer"
              />
            </label>
            <label className="space-y-1">
              <div className="flex justify-between text-xs font-bold text-slate-700">
                <span>दुसरा बदल y%</span>
                <span className="text-emerald-700 tabular-nums">
                  {yPct >= 0 ? "+" : ""}
                  {yPct}%
                </span>
              </div>
              <input
                type="range"
                min={-50}
                max={50}
                step={5}
                value={yPct}
                onChange={(e) => setYPct(Number(e.target.value))}
                className="w-full accent-emerald-700 cursor-pointer"
              />
            </label>
          </div>
        </div>
      )}
    </div>
  );
}
