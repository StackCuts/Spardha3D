"use client";

import dynamic from "next/dynamic";
import type { BloodRelations3DStageProps } from "./BloodRelations3DStage";

const BloodRelations3DStageDynamic = dynamic(
  () =>
    import("./BloodRelations3DStage").then(
      (mod) => mod.BloodRelations3DStage,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Blood Relations Generation Tree...
      </div>
    ),
  },
);

export function BloodRelations3DStageLoader(props: BloodRelations3DStageProps) {
  return <BloodRelations3DStageDynamic {...props} />;
}
