"use client";

import dynamic from "next/dynamic";
import type { Direction3DStageProps } from "./Direction3DStage";

const Direction3DStageDynamic = dynamic(
  () => import("./Direction3DStage").then((mod) => mod.Direction3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Compass &amp; Shadow Lab...
      </div>
    ),
  },
);

export function Direction3DStageLoader(props: Direction3DStageProps) {
  return <Direction3DStageDynamic {...props} />;
}
