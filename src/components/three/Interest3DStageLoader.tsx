"use client";

import dynamic from "next/dynamic";
import type { Interest3DStageProps } from "./Interest3DStage";

const Interest3DStageDynamic = dynamic(
  () => import("./Interest3DStage").then((mod) => mod.Interest3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D SI vs CI &amp; Pascal Tree Lab...
      </div>
    ),
  },
);

export function Interest3DStageLoader(props: Interest3DStageProps) {
  return <Interest3DStageDynamic {...props} />;
}
