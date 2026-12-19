"use client";

import dynamic from "next/dynamic";
import type { Mensuration3DStageProps } from "./Mensuration3DStage";

const Mensuration3DStageDynamic = dynamic(
  () =>
    import("./Mensuration3DStage").then((mod) => mod.Mensuration3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Mensuration &amp; Volume Stage...
      </div>
    ),
  },
);

export function Mensuration3DStageLoader(props: Mensuration3DStageProps) {
  return <Mensuration3DStageDynamic {...props} />;
}
