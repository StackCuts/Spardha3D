"use client";

import dynamic from "next/dynamic";
import type { TankWork3DStageProps } from "./TankWork3DStage";

const TankWork3DStageDynamic = dynamic(
  () => import("./TankWork3DStage").then((mod) => mod.TankWork3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Tank &amp; Work LCM Lab...
      </div>
    ),
  },
);

export function TankWork3DStageLoader(props: TankWork3DStageProps) {
  return <TankWork3DStageDynamic {...props} />;
}
