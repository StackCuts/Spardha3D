"use client";

import dynamic from "next/dynamic";
import type { RatioMixture3DStageProps } from "./RatioMixture3DStage";

const RatioMixture3DStageDynamic = dynamic(
  () => import("./RatioMixture3DStage").then((mod) => mod.RatioMixture3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Ratio, Mixture &amp; Partnership Lab...
      </div>
    ),
  },
);

export function RatioMixture3DStageLoader(props: RatioMixture3DStageProps) {
  return <RatioMixture3DStageDynamic {...props} />;
}
