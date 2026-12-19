"use client";

import dynamic from "next/dynamic";
import type { PuzzlesDI3DStageProps } from "./PuzzlesDI3DStage";

const PuzzlesDI3DStageDynamic = dynamic(
  () =>
    import("./PuzzlesDI3DStage").then((mod) => mod.PuzzlesDI3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Puzzles &amp; Data Interpretation Stage...
      </div>
    ),
  },
);

export function PuzzlesDI3DStageLoader(props: PuzzlesDI3DStageProps) {
  return <PuzzlesDI3DStageDynamic {...props} />;
}
