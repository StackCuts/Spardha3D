"use client";

import dynamic from "next/dynamic";
import type { FoundationMath3DStageProps } from "./FoundationMath3DStage";

const FoundationMath3DStageDynamic = dynamic(
  () =>
    import("./FoundationMath3DStage").then(
      (mod) => mod.FoundationMath3DStage,
    ),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Foundation Math Stage...
      </div>
    ),
  },
);

export function FoundationMath3DStageLoader(
  props: FoundationMath3DStageProps,
) {
  return <FoundationMath3DStageDynamic {...props} />;
}
