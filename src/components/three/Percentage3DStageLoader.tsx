"use client";

import dynamic from "next/dynamic";
import type { Percentage3DStageProps } from "./Percentage3DStage";

const Percentage3DStageDynamic = dynamic(
  () => import("./Percentage3DStage").then((mod) => mod.Percentage3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Percentage &amp; Ratio Lab...
      </div>
    ),
  },
);

export function Percentage3DStageLoader(props: Percentage3DStageProps) {
  return <Percentage3DStageDynamic {...props} />;
}
