"use client";

import dynamic from "next/dynamic";
import type { NumberSystem3DStageProps } from "./NumberSystem3DStage";

const NumberSystem3DStageDynamic = dynamic(
  () =>
    import("./NumberSystem3DStage").then((mod) => mod.NumberSystem3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Number System &amp; Unit Digit Stage...
      </div>
    ),
  },
);

export function NumberSystem3DStageLoader(props: NumberSystem3DStageProps) {
  return <NumberSystem3DStageDynamic {...props} />;
}
