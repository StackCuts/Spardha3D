"use client";

import dynamic from "next/dynamic";
import type { IndicesSurds3DStageProps } from "./IndicesSurds3DStage";

const IndicesSurds3DStageDynamic = dynamic(
  () =>
    import("./IndicesSurds3DStage").then((mod) => mod.IndicesSurds3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Indices &amp; Surds Stage...
      </div>
    ),
  },
);

export function IndicesSurds3DStageLoader(props: IndicesSurds3DStageProps) {
  return <IndicesSurds3DStageDynamic {...props} />;
}
