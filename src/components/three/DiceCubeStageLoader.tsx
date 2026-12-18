"use client";

import dynamic from "next/dynamic";
import type { DiceCubeStageProps } from "./DiceCubeStage";

const DiceCubeStageDynamic = dynamic(
  () => import("./DiceCubeStage").then((mod) => mod.DiceCubeStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Dice &amp; Cube Lab...
      </div>
    ),
  },
);

export function DiceCubeStageLoader(props: DiceCubeStageProps) {
  return <DiceCubeStageDynamic {...props} />;
}
