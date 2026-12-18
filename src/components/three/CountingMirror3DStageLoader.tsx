"use client";

import dynamic from "next/dynamic";
import type { CountingMirror3DStageProps } from "./CountingMirror3DStage";

const CountingMirror3DStageDynamic = dynamic(
  () => import("./CountingMirror3DStage").then((mod) => mod.CountingMirror3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Counting Figures &amp; Mirror Lab...
      </div>
    ),
  },
);

export function CountingMirror3DStageLoader(props: CountingMirror3DStageProps) {
  return <CountingMirror3DStageDynamic {...props} />;
}
