"use client";

import dynamic from "next/dynamic";
import type { ProfitLoss3DStageProps } from "./ProfitLoss3DStage";

const ProfitLoss3DStageDynamic = dynamic(
  () => import("./ProfitLoss3DStage").then((mod) => mod.ProfitLoss3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Profit, Discount &amp; Balance Scale Lab...
      </div>
    ),
  },
);

export function ProfitLoss3DStageLoader(props: ProfitLoss3DStageProps) {
  return <ProfitLoss3DStageDynamic {...props} />;
}
