"use client";

import dynamic from "next/dynamic";
import type { LcmHcf3DStageProps } from "./LcmHcf3DStage";

const LcmHcf3DStageDynamic = dynamic(
  () => import("./LcmHcf3DStage").then((mod) => mod.LcmHcf3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D LCM &amp; HCF Stage...
      </div>
    ),
  },
);

export function LcmHcf3DStageLoader(props: LcmHcf3DStageProps) {
  return <LcmHcf3DStageDynamic {...props} />;
}
