"use client";

import dynamic from "next/dynamic";
import type { Series3DStageProps } from "./Series3DStage";

const Series3DStageDynamic = dynamic(
  () => import("./Series3DStage").then((mod) => mod.Series3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Number &amp; Letter Series Ladder...
      </div>
    ),
  },
);

export function Series3DStageLoader(props: Series3DStageProps) {
  return <Series3DStageDynamic {...props} />;
}
