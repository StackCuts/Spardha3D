"use client";

import React, { useState } from "react";
import { GitMerge, Users } from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { BloodRelations3DStageLoader } from "@/components/three/BloodRelations3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import type { ChapterMeta } from "@/lib/curriculum";
import {
  BLOOD_RELATIONS_GAME_DECK,
  BLOOD_RELATIONS_MODULES,
} from "@/lib/chapters/blood-relations";
import { useLanguage } from "@/lib/i18n";

const ANCHORS = [
  { id: "father-only-son", label: "वडिलांचा एकुलता एक मुलगा", gen: 0, who: "मी स्वतः (जर पुरुष)" },
  { id: "brother", label: "माझा भाऊ (+)", gen: 0, who: "भाऊ (+)" },
  { id: "sister", label: "माझी बहीण (−)", gen: 0, who: "बहीण (−)" },
  { id: "father", label: "माझे वडील (+)", gen: 1, who: "वडील (+)" },
  { id: "mother", label: "माझी आई (−)", gen: 1, who: "आई (−)" },
] as const;

const TARGETS = [
  { id: "son", label: "चा मुलगा (+)" },
  { id: "daughter", label: "ची मुलगी (−)" },
  { id: "spouse", label: "चा पती / पत्नी (⇔)" },
  { id: "brother", label: "चा भाऊ (+)" },
] as const;

function resolveRelation(anchorId: string, targetId: string): { relation: string; deltaG: number; tip: string } {
  if (anchorId === "father-only-son") {
    if (targetId === "son") return { relation: "मुलगा (+)", deltaG: -1, tip: "मी स्वतःचा मुलगा = मुलगा" };
    if (targetId === "daughter") return { relation: "मुलगी (−)", deltaG: -1, tip: "मी स्वतःची मुलगी = मुलगी" };
    if (targetId === "spouse") return { relation: "पत्नी (−)", deltaG: 0, tip: "एकुलत्या मुलाची पत्नी = स्वतःची पत्नी" };
    return { relation: "शक्य नाही (एकुलता एक!)", deltaG: 0, tip: "'एकुलता एक मुलगा' असेल तर त्याला भाऊ नसतो!" };
  }
  if (anchorId === "brother") {
    if (targetId === "son") return { relation: "पुतण्या (+)", deltaG: -1, tip: "भावाचा मुलगा = पुतण्या (भाचा नाही!)" };
    if (targetId === "daughter") return { relation: "पुतणी (−)", deltaG: -1, tip: "भावाची मुलगी = पुतणी" };
    if (targetId === "spouse") return { relation: "वहिनी (−)", deltaG: 0, tip: "भावाची पत्नी = वहिनी / भावजय" };
    return { relation: "मी स्वतः किंवा भाऊ", deltaG: 0, tip: "भावाचा भाऊ = स्वतः किंवा दुसरा भाऊ" };
  }
  if (anchorId === "sister") {
    if (targetId === "son") return { relation: "भाचा (+)", deltaG: -1, tip: "बहिणीचा मुलगा = भाचा (पुतण्या नाही!)" };
    if (targetId === "daughter") return { relation: "भाची (−)", deltaG: -1, tip: "बहिणीची मुलगी = भाची" };
    if (targetId === "spouse") return { relation: "मेव्हणा (+)", deltaG: 0, tip: "बहिणीचा पती = मेव्हणा / भावोजी" };
    return { relation: "मी स्वतः (जर पुरुष) / भाऊ", deltaG: 0, tip: "बहिणीचा भाऊ = स्वतः किंवा भाऊ" };
  }
  if (anchorId === "father") {
    if (targetId === "son") return { relation: "मी स्वतः (पुरुष) / भाऊ", deltaG: 0, tip: "वडिलांचा मुलगा = स्वतः किंवा भाऊ" };
    if (targetId === "daughter") return { relation: "मी स्वतः (स्त्री) / बहीण", deltaG: 0, tip: "वडिलांची मुलगी = स्वतः किंवा बहीण" };
    if (targetId === "spouse") return { relation: "आई (−)", deltaG: 1, tip: "वडिलांची पत्नी = आई (G+1)" };
    return { relation: "काका (+)", deltaG: 1, tip: "वडिलांचा भाऊ = काका (मामा नाही!)" };
  }
  // mother
  if (targetId === "son") return { relation: "मी स्वतः (पुरुष) / भाऊ", deltaG: 0, tip: "आईचा मुलगा = स्वतः किंवा भाऊ" };
  if (targetId === "daughter") return { relation: "मी स्वतः (स्त्री) / बहीण", deltaG: 0, tip: "आईची मुलगी = स्वतः किंवा बहीण" };
  if (targetId === "spouse") return { relation: "वडील (+)", deltaG: 1, tip: "आईचा पती = वडील (G+1)" };
  return { relation: "मामा (+)", deltaG: 1, tip: "आईचा भाऊ = मामा (काका नाही!)" };
}

function BloodRelationsMiniLab() {
  const { t } = useLanguage();
  const [anchorId, setAnchorId] = useState<string>("brother");
  const [targetId, setTargetId] = useState<string>("son");

  const activeAnchor = ANCHORS.find((a) => a.id === anchorId) ?? ANCHORS[0];
  const activeTarget = TARGETS.find((tgt) => tgt.id === targetId) ?? TARGETS[0];
  const resolved = resolveRelation(anchorId, targetId);

  return (
    <Card className="border-emerald-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Users className="h-4 w-4 text-emerald-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "लाइव्ह नाते व पिढी अंतर (ΔG) टेस्टर — पुतण्या vs भाचा, काका vs मामा",
                semi: "Interactive Marathi Kinship & Generation Gap (ΔG) Tester",
                en: "Live Blood Relation Chain & Marathi Distinction Tester",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            Word Trap Solver
          </Badge>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
            <div className="font-bold text-slate-700">१) पायरी निवडा (&apos;माझ्या...&apos; पासून):</div>
            <div className="flex flex-wrap gap-1.5">
              {ANCHORS.map((a) => (
                <button
                  key={a.id}
                  type="button"
                  onClick={() => setAnchorId(a.id)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold cursor-pointer ${
                    anchorId === a.id
                      ? "bg-emerald-700 text-white"
                      : "border border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  {a.label}
                </button>
              ))}
            </div>
            <div className="font-bold text-slate-700 pt-1">२) पुढचे नाते जोडा:</div>
            <div className="flex flex-wrap gap-1.5">
              {TARGETS.map((tgt) => (
                <button
                  key={tgt.id}
                  type="button"
                  onClick={() => setTargetId(tgt.id)}
                  className={`rounded-lg px-2 py-1 text-[11px] font-bold cursor-pointer ${
                    targetId === tgt.id
                      ? "bg-indigo-700 text-white"
                      : "border border-slate-300 bg-white text-slate-700"
                  }`}
                >
                  {tgt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2 flex flex-col justify-between">
            <div className="flex items-center gap-1.5 font-bold text-slate-700">
              <GitMerge className="h-3.5 w-3.5 text-indigo-700" />
              समीकरण: {activeAnchor.who} + {activeTarget.label}
            </div>
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 p-2.5 text-center space-y-1">
              <div className="text-[11px] font-bold text-emerald-700">
                माझ्याशी अचूक नाते (ΔG = {resolved.deltaG >= 0 ? `+${resolved.deltaG}` : resolved.deltaG}):
              </div>
              <div className="text-base font-extrabold text-emerald-950">
                {resolved.relation}
              </div>
            </div>
            <div className="rounded-lg border border-amber-200 bg-amber-50 px-2.5 py-1.5 font-semibold text-amber-950">
              {resolved.tip}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function BloodRelationsLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();

  return (
    <div className="space-y-4">
      <ChapterModulesDeck
        chapter={chapter}
        modules={BLOOD_RELATIONS_MODULES}
        accentColor="emerald"
      >
        <Card className="border-emerald-200 bg-white shadow-xs">
          <CardContent className="p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-sm font-extrabold text-slate-900">
                {t({
                  mr: "3D पिढी चार्ट (G+2 ते G0) व सांकेतिक ΔG लॅब",
                  semi: "Interactive 3D Family Generation Tree & ΔG Lab",
                  en: "Interactive 3D Blood Relations Lab",
                })}
              </h2>
              <Badge variant="success" className="text-[10px]">
                3D Live
              </Badge>
            </div>
            <BloodRelations3DStageLoader />
          </CardContent>
        </Card>
      </ChapterModulesDeck>

      <BloodRelationsMiniLab />

      <ChapterGameArena deck={BLOOD_RELATIONS_GAME_DECK} />
    </div>
  );
}
