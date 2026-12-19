"use client";

import dynamic from "next/dynamic";
import type { SeatingRanking3DStageProps } from "./SeatingRanking3DStage";

const SeatingRanking3DStageDynamic = dynamic(
  () =>
    import("./SeatingRanking3DStage").then(
      (mod) => mod.SeatingRanking3DStage,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Ranking &amp; Seating Arrangement Table...
      </div>
    ),
  },
);

export function SeatingRanking3DStageLoader(props: SeatingRanking3DStageProps) {
  return <SeatingRanking3DStageDynamic {...props} />;
}
