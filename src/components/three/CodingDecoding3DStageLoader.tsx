"use client";

import dynamic from "next/dynamic";
import type { CodingDecoding3DStageProps } from "./CodingDecoding3DStage";

const CodingDecoding3DStageDynamic = dynamic(
  () => import("./CodingDecoding3DStage").then((mod) => mod.CodingDecoding3DStage),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-64 w-full items-center justify-center rounded-2xl border border-slate-200 bg-slate-100 text-xs font-semibold text-slate-500">
        Loading 3D Coding-Decoding &amp; EJOTY Matrix...
      </div>
    ),
  },
);

export function CodingDecoding3DStageLoader(props: CodingDecoding3DStageProps) {
  return <CodingDecoding3DStageDynamic {...props} />;
}
