"use client";

import dynamic from "next/dynamic";
import type { Ages3DStageProps } from "./Ages3DStage";

const Ages3DStageDynamic = dynamic(
  () => import("./Ages3DStage").then((mod) => mod.Ages3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Age Gap &amp; Timeline Lab...
      </div>
    ),
  },
);

export function Ages3DStageLoader(props: Ages3DStageProps) {
  return <Ages3DStageDynamic {...props} />;
}
