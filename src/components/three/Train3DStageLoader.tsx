"use client";

import dynamic from "next/dynamic";
import type { Train3DStageProps } from "./Train3DStage";

const Train3DStageDynamic = dynamic(
  () => import("./Train3DStage").then((mod) => mod.Train3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Train &amp; Track Simulator...
      </div>
    ),
  },
);

export function Train3DStageLoader(props: Train3DStageProps) {
  return <Train3DStageDynamic {...props} />;
}
