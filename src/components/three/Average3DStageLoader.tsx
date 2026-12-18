"use client";

import dynamic from "next/dynamic";
import type { Average3DStageProps } from "./Average3DStage";

const Average3DStageDynamic = dynamic(
  () => import("./Average3DStage").then((mod) => mod.Average3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Average Leveling &amp; Replacement Lab...
      </div>
    ),
  },
);

export function Average3DStageLoader(props: Average3DStageProps) {
  return <Average3DStageDynamic {...props} />;
}
