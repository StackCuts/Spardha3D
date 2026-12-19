"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle2,
  Sparkles,
  Zap,
} from "lucide-react";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import type { ChapterTopicModule } from "@/lib/chapters/types";
import type { ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";
import { useProgress } from "@/lib/progress-store";

export function ChapterModulesDeck({
  chapter,
  modules,
  accentColor = "indigo",
  children,
}: {
  chapter: ChapterMeta;
  modules: ChapterTopicModule[];
  accentColor?: "indigo" | "emerald";
  children?: React.ReactNode;
}) {
  const { t } = useLanguage();
  const { completedModules } = useProgress();
  const [activeModIdx, setActiveModIdx] = useState(0);
  const [solutionTab, setSolutionTab] = useState<"basic" | "shortcut">("basic");

  const activeMod = modules[activeModIdx] ?? modules[0];

  const activeModuleTitle = useMemo(
    () => ({
      mr: `${chapter.title.mr} • ${activeMod.shortCode}`,
      semi: `${chapter.title.semi} • ${activeMod.shortCode}`,
      en: `${chapter.title.en} • ${activeMod.shortCode}`,
    }),
    [chapter.title, activeMod.shortCode],
  );

  const selectedStyle =
    accentColor === "emerald"
      ? "border-emerald-600 bg-emerald-50 text-emerald-950 ring-1 ring-emerald-200"
      : "border-brand-action bg-brand-soft text-ink ring-1 ring-blue-200";

  const pillBadgeStyle =
    accentColor === "emerald"
      ? "bg-emerald-100 text-emerald-800"
      : "bg-indigo-100 text-indigo-800";

  return (
    <>
      <div className="space-y-2">
        <div className="grid grid-cols-4 gap-1.5">
          {modules.map((mod, idx) => {
            const isSelected = idx === activeModIdx;
            const isDone = Boolean(completedModules[mod.id]);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveModIdx(idx)}
                className={`rounded-xl border px-2 py-2 text-center transition cursor-pointer ${
                  isSelected
                    ? selectedStyle
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-center gap-1 text-xs font-extrabold">
                  <span>{mod.shortCode}</span>
                  {isDone && <CheckCircle2 className="h-3 w-3 text-emerald-600" />}
                </div>
                <p className="mt-0.5 truncate text-[10px] font-semibold">{mod.badge}</p>
              </button>
            );
          })}
        </div>

        <ModuleProgressBar
          moduleId={activeMod.id}
          href={chapter.href}
          title={activeModuleTitle}
        />
      </div>

      {children}

      <Card className="border-border bg-white shadow-none">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span
                className={`inline-block rounded-full px-2 py-0.5 text-[10px] font-extrabold ${pillBadgeStyle}`}
              >
                {t({
                  mr: `मॉड्यूल ${activeModIdx + 1} / ${modules.length}`,
                  semi: `Module ${activeModIdx + 1} of ${modules.length}`,
                  en: `Module ${activeModIdx + 1} of ${modules.length}`,
                })}{" "}
                • {activeMod.badge}
              </span>
              <h2 className="mt-1 text-base font-extrabold text-ink">
                {t(activeMod.title)}
              </h2>
              <p className="mt-0.5 text-xs text-ink-muted leading-relaxed">
                {t(activeMod.summary)}
              </p>
            </div>
            <Sparkles className="h-4 w-4 text-amber-500 shrink-0 mt-1" />
          </div>

          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setSolutionTab("basic")}
              className={`inline-flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-extrabold cursor-pointer ${
                solutionTab === "basic"
                  ? "bg-white text-brand shadow-xs"
                  : "text-ink-muted"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              {t({
                mr: "पद्धत १: शून्य पाया",
                semi: "Method 1: Zero Base",
                en: "Method 1: Zero Base",
              })}
            </button>
            <button
              type="button"
              onClick={() => setSolutionTab("shortcut")}
              className={`inline-flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-extrabold cursor-pointer ${
                solutionTab === "shortcut"
                  ? "bg-white text-saffron-hover shadow-xs"
                  : "text-ink-muted"
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              {t({
                mr: "पद्धत २: १५s ट्रिक",
                semi: "Method 2: 15s Trick",
                en: "Method 2: 15s Trick",
              })}
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-800 space-y-2">
            {solutionTab === "basic" ? (
              <>
                <p className="font-extrabold text-blue-900">{t(activeMod.basicTitle)}</p>
                <p>{t(activeMod.basicBody)}</p>
              </>
            ) : (
              <>
                <p className="font-extrabold text-orange-800">{t(activeMod.shortcutTitle)}</p>
                <p>{t(activeMod.shortcutBody)}</p>
                <div className="rounded-lg border border-orange-200 bg-white px-2.5 py-2 overflow-x-auto text-center">
                  <MathFormula latex={activeMod.shortcutFormulaLatex} />
                </div>
              </>
            )}

            <div className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-1">
              <p className="font-bold text-slate-900">{t(activeMod.examplePrompt)}</p>
              <p className="font-extrabold text-emerald-800">{t(activeMod.exampleAnswer)}</p>
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/90 p-2.5 text-amber-950">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
              <p className="text-[11px] font-semibold">{t(activeMod.examTrap)}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
