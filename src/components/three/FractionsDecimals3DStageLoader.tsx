"use client";

import dynamic from "next/dynamic";
import type { FractionsDecimals3DStageProps } from "./FractionsDecimals3DStage";

const FractionsDecimals3DStageDynamic = dynamic(
  () =>
    import("./FractionsDecimals3DStage").then(
      (mod) => mod.FractionsDecimals3DStage,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Fractions &amp; Recurring Decimals Stage...
      </div>
    ),
  },
);

export function FractionsDecimals3DStageLoader(
  props: FractionsDecimals3DStageProps,
) {
  return <FractionsDecimals3DStageDynamic {...props} />;
}
