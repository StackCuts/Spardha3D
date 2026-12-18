"use client";

import dynamic from "next/dynamic";
import type { Clock3DStageProps } from "./Clock3DStage";

const Clock3DStageDynamic = dynamic(
  () => import("./Clock3DStage").then((mod) => mod.Clock3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-72 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Clock &amp; Mirror Lab...
      </div>
    ),
  },
);

export function Clock3DStageLoader(props: Clock3DStageProps) {
  return <Clock3DStageDynamic {...props} />;
}
