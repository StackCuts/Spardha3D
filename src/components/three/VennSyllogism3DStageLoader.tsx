"use client";

import dynamic from "next/dynamic";
import type { VennSyllogism3DStageProps } from "./VennSyllogism3DStage";

const VennSyllogism3DStageDynamic = dynamic(
  () => import("./VennSyllogism3DStage").then((mod) => mod.VennSyllogism3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Venn Diagrams &amp; Syllogism Lab...
      </div>
    ),
  },
);

export function VennSyllogism3DStageLoader(props: VennSyllogism3DStageProps) {
  return <VennSyllogism3DStageDynamic {...props} />;
}
