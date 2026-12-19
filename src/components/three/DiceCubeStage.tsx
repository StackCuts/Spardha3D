"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Canvas } from "@react-three/fiber";
import * as THREE from "three";
import { Box, Grid3X3, LayoutGrid } from "lucide-react";
import { StageOrbitControls } from "@/components/three/StageOrbitControls";
import { StageViewportShell } from "@/components/three/StageViewportShell";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { useLanguage } from "@/lib/i18n";

export interface DiceCubeStageProps {
  compact?: boolean;
}

function createDiceFaceTexture(value: number, bgHex: string, pipHex: string): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");
  if (ctx) {
    ctx.fillStyle = bgHex;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = "#cbd5e1";
    ctx.lineWidth = 10;
    ctx.strokeRect(6, 6, 244, 244);

    // Draw standard pips + crisp numeral badge in corner for fast MPSC reading
    const coords: Record<number, [number, number][]> = {
      1: [[128, 128]],
      2: [
        [72, 72],
        [184, 184],
      ],
      3: [
        [72, 72],
        [128, 128],
        [184, 184],
      ],
      4: [
        [72, 72],
        [184, 72],
        [72, 184],
        [184, 184],
      ],
      5: [
        [72, 72],
        [184, 72],
        [128, 128],
        [72, 184],
        [184, 184],
      ],
      6: [
        [72, 64],
        [184, 64],
        [72, 128],
        [184, 128],
        [72, 192],
        [184, 192],
      ],
    };

    ctx.fillStyle = pipHex;
    for (const [cx, cy] of coords[value] ?? []) {
      ctx.beginPath();
      ctx.arc(cx, cy, 20, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.fillStyle = "#0f172a";
    ctx.font = "bold 36px sans-serif";
    ctx.textAlign = "right";
    ctx.fillText(String(value), 232, 46);
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function StandardDiceMesh({ topFace }: { topFace: number }) {
  // Three.js BoxGeometry material order: +X (right), -X (left), +Y (top), -Y (bottom), +Z (front), -Z (back)
  const faceValues = useMemo(() => {
    const opposite = 7 - topFace;
    const remaining = [1, 2, 3, 4, 5, 6].filter((n) => n !== topFace && n !== opposite);
    const front = remaining[0];
    const back = 7 - front;
    const right = remaining.find((n) => n !== front && n !== back) ?? 3;
    const left = 7 - right;
    return [right, left, topFace, opposite, front, back];
  }, [topFace]);

  const materials = useMemo(() => {
    return faceValues.map((val, idx) => {
      const isTopOrBottom = idx === 2 || idx === 3;
      const tex = createDiceFaceTexture(
        val,
        isTopOrBottom ? "#eff6ff" : "#ffffff",
        val === 1 || val === 6 ? "#dc2626" : "#1e3a8a",
      );
      return new THREE.MeshStandardMaterial({ map: tex, roughness: 0.35, metalness: 0.05 });
    });
  }, [faceValues]);

  useEffect(() => {
    return () => {
      materials.forEach((m) => {
        m.map?.dispose();
        m.dispose();
      });
    };
  }, [materials]);

  return (
    <mesh material={materials} position={[0, 0.25, 0]}>
      <boxGeometry args={[1.9, 1.9, 1.9]} />
    </mesh>
  );
}

function PaintedCutCube({ n }: { n: number }) {
  const cubes = useMemo(() => {
    const list: { pos: [number, number, number]; paintedFaces: number }[] = [];
    const offset = (n - 1) / 2;
    const step = 1.9 / n;
    for (let x = 0; x < n; x++) {
      for (let y = 0; y < n; y++) {
        for (let z = 0; z < n; z++) {
          const isOuter =
            x === 0 || x === n - 1 || y === 0 || y === n - 1 || z === 0 || z === n - 1;
          if (!isOuter) continue;
          const faces =
            (x === 0 || x === n - 1 ? 1 : 0) +
            (y === 0 || y === n - 1 ? 1 : 0) +
            (z === 0 || z === n - 1 ? 1 : 0);
          list.push({
            pos: [(x - offset) * step, (y - offset) * step + 0.25, (z - offset) * step],
            paintedFaces: faces,
          });
        }
      }
    }
    return { list, cubeSize: step * 0.88 };
  }, [n]);

  return (
    <group>
      {cubes.list.map((c, idx) => {
        const color =
          c.paintedFaces === 3
            ? "#ef4444"
            : c.paintedFaces === 2
              ? "#f59e0b"
              : "#10b981";
        return (
          <mesh key={idx} position={c.pos}>
            <boxGeometry args={[cubes.cubeSize, cubes.cubeSize, cubes.cubeSize]} />
            <meshStandardMaterial color={color} roughness={0.35} />
          </mesh>
        );
      })}
    </group>
  );
}

function OpenCubeNet3D() {
  const tiles = useMemo(() => {
    const items = [
      { val: 2, pos: [0, 0, -1.17] as [number, number, number], bg: "#dbeafe", pip: "#1d4ed8" },
      { val: 1, pos: [0, 0, -0.39] as [number, number, number], bg: "#dcfce7", pip: "#15803d" },
      { val: 5, pos: [0, 0, 0.39] as [number, number, number], bg: "#dbeafe", pip: "#1d4ed8" },
      { val: 6, pos: [0, 0, 1.17] as [number, number, number], bg: "#dcfce7", pip: "#15803d" },
      { val: 3, pos: [-0.78, 0, -0.39] as [number, number, number], bg: "#fef3c7", pip: "#b45309" },
      { val: 4, pos: [0.78, 0, -0.39] as [number, number, number], bg: "#fef3c7", pip: "#b45309" },
    ];
    return items.map((item) => {
      const topTex = createDiceFaceTexture(item.val, item.bg, item.pip);
      const sideMat = new THREE.MeshStandardMaterial({ color: "#cbd5e1", roughness: 0.5 });
      const topMat = new THREE.MeshStandardMaterial({ map: topTex, roughness: 0.3 });
      // BoxGeometry faces: +X, -X, +Y(top), -Y, +Z, -Z
      return {
        ...item,
        topTex,
        mats: [sideMat, sideMat, topMat, sideMat, sideMat, sideMat],
      };
    });
  }, []);

  useEffect(() => {
    return () => {
      tiles.forEach((t) => {
        t.topTex.dispose();
        t.mats.forEach((m) => m.dispose());
      });
    };
  }, [tiles]);

  return (
    <group position={[0, 0.1, 0]}>
      <mesh position={[0, -0.1, 0]} receiveShadow>
        <boxGeometry args={[2.7, 0.08, 3.3]} />
        <meshStandardMaterial color="#e2e8f0" roughness={0.7} />
      </mesh>
      {tiles.map((tile) => (
        <mesh key={tile.val} position={tile.pos} material={tile.mats}>
          <boxGeometry args={[0.7, 0.14, 0.7]} />
        </mesh>
      ))}
    </group>
  );
}

export function DiceCubeStage({ compact = false }: DiceCubeStageProps) {
  const { t } = useLanguage();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const [mode, setMode] = useState<"dice" | "cuts" | "net">("dice");
  const [topFace, setTopFace] = useState(4);
  const [nSplit, setNSplit] = useState(3);

  const corner3 = 8;
  const edge2 = 12 * Math.max(0, nSplit - 2);
  const center1 = 6 * Math.pow(Math.max(0, nSplit - 2), 2);
  const inner0 = Math.pow(Math.max(0, nSplit - 2), 3);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex rounded-xl bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMode("dice")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "dice" ? "bg-white text-blue-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Box className="h-3.5 w-3.5" />
            {t({ mr: "मानक फासा (Dice)", semi: "Standard Dice", en: "Standard Dice" })}
          </button>
          <button
            type="button"
            onClick={() => setMode("cuts")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "cuts" ? "bg-white text-emerald-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <Grid3X3 className="h-3.5 w-3.5" />
            {t({ mr: "घन कापणे (Cube Cuts)", semi: "Cube Cuts (n×n×n)", en: "Painted Cube Cuts" })}
          </button>
          <button
            type="button"
            onClick={() => setMode("net")}
            className={`inline-flex items-center gap-1 rounded-lg px-3 py-1.5 text-xs font-bold cursor-pointer ${
              mode === "net" ? "bg-white text-amber-800 shadow-xs" : "text-slate-600"
            }`}
          >
            <LayoutGrid className="h-3.5 w-3.5" />
            {t({ mr: "उघडलेला फासा (Net)", semi: "Open Cube Net", en: "Open Cube Net" })}
          </button>
        </div>

        <span className="text-[11px] font-bold text-slate-600">
          {mode === "dice"
            ? t({
                mr: `वर: ${topFace} ↔ तळ: ${7 - topFace} (बेरीज = ७)`,
                semi: `Top: ${topFace} ↔ Bottom: ${7 - topFace} (Sum = 7)`,
                en: `Top: ${topFace} ↔ Bottom: ${7 - topFace} (Sum = 7)`,
              })
            : mode === "cuts"
              ? `3-Face: ${corner3} • 2-Face: ${edge2} • 1-Face: ${center1} • 0-Face: ${inner0}`
              : t({
                  mr: "रंग-जोड्या (एक सोडून एक): निळा 2↔5 • हिरवा 1↔6 • पिवळा 3↔4",
                  semi: "Opposite Pairs (Alternate): Blue 2↔5 • Green 1↔6 • Amber 3↔4",
                  en: "Color-matched alternate faces fold opposite: 2↔5, 1↔6, 3↔4",
                })}
        </span>
      </div>

      <StageViewportShell
        controlsRef={controlsRef}
        inlineHeightClass={compact ? "h-60" : "h-72"}
        hudBottom={
          <span className="rounded-xl border border-slate-200/80 bg-white/92 px-2.5 py-1 text-[11px] font-bold text-slate-900 shadow-xs">
            {mode === "net"
              ? t({
                  mr: "उभ्या रांगेत एक सोडून एक (2↔5, 1↔6) व डावी↔उजवी (3↔4) विरुद्ध असतात!",
                  semi: "In a straight strip, alternate tiles (2↔5, 1↔6) & wings (3↔4) are opposite!",
                  en: "Skip one tile in a straight strip to pair opposite faces when folded.",
                })
              : t({
                  mr: "फासा बोटाने ३६०° फिरवा आणि विरुद्ध बाजू तपासा",
                  semi: "Drag to rotate 3D Dice / Cube and inspect opposite faces",
                  en: "Drag to spin 3D cube in 360°",
                })}
          </span>
        }
      >
        <Canvas dpr={[1, 2]} camera={{ position: [3.1, 2.7, 3.5], fov: 42 }}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[5, 8, 6]} intensity={1.1} />
          <directionalLight position={[-4, -3, -5]} intensity={0.4} />
          {mode === "dice" ? (
            <StandardDiceMesh topFace={topFace} />
          ) : mode === "cuts" ? (
            <PaintedCutCube n={nSplit} />
          ) : (
            <OpenCubeNet3D />
          )}
          <StageOrbitControls ref={controlsRef} />
        </Canvas>
      </StageViewportShell>

      {mode === "dice" ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
          <span className="text-xs font-bold text-slate-700">
            {t({ mr: "वरचा अंक बदला:", semi: "Pick Top Face:", en: "Set Top Face:" })}
          </span>
          <div className="flex gap-1.5">
            {[1, 2, 3, 4, 5, 6].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setTopFace(num)}
                className={`h-8 w-8 rounded-lg text-xs font-extrabold cursor-pointer transition ${
                  topFace === num
                    ? "bg-blue-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {num}
              </button>
            ))}
          </div>
        </div>
      ) : mode === "cuts" ? (
        <div className="space-y-2 rounded-xl border border-slate-200 bg-white px-3 py-2.5">
          <div className="flex items-center justify-between text-xs font-bold text-slate-700">
            <span>
              {t({ mr: "बाजूचे भाग (n):", semi: "Cube Split (n × n × n):", en: "Cube Split (n):" })}
            </span>
            <span className="text-emerald-700">
              {nSplit}×{nSplit}×{nSplit} = {Math.pow(nSplit, 3)} छोटे घन
            </span>
          </div>
          <div className="flex gap-2">
            {[2, 3, 4, 5].map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => setNSplit(val)}
                className={`flex-1 rounded-lg py-1.5 text-xs font-extrabold cursor-pointer ${
                  nSplit === val
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700"
                }`}
              >
                n = {val}
              </button>
            ))}
          </div>
          <p className="text-[11px] text-slate-500">
            🔴 कोपरे (3-face): {corner3} • 🟠 कडा (2-face): {edge2} • 🟢 मध्य (1-face): {center1} • ⚪ आतील रंगहीन (0-face): {inner0}
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2.5 text-xs font-semibold text-amber-950">
          {t({
            mr: "उघडलेल्या फाश्याचा सोपा नियम: एकाच सरळ पट्टीत एक घर सोडून पुढचे घर विरुद्ध असते (2 ↔ 5, 1 ↔ 6) आणि उरलेल्या दोन्ही बाजू (3 ↔ 4) एकमेकांच्या विरुद्ध येतात!",
            semi: "Open Net Rule: Skip 1 box along any straight strip (2 ↔ 5, 1 ↔ 6), and left/right wings (3 ↔ 4) fold opposite each other!",
            en: "In a cross net, alternate faces in the 4-tile strip are opposite, and the two wings pair opposite.",
          })}
        </div>
      )}
    </div>
  );
}
