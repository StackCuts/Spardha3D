"use client";

import Link from "next/link";
import { ArrowLeft, ArrowRight, FileCheck2, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";

export default function ExamNotesLandingPage() {
  const { t } = useLanguage();

  return (
    <AppShell
      title={t({
        mr: "शॉर्टकट व ट्रिक नोट्स",
        semi: "Shortcut Notes",
        en: "Shortcut Notes",
      })}
    >
      <div className="space-y-4 p-4">
        <div className="flex items-center justify-between gap-2">
          <Link
            href="/books"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 hover:text-slate-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {t({ mr: "पुस्तके व विभाग", semi: "Back to Library", en: "Back to Library" })}
          </Link>
        </div>

        <div className="space-y-1">
          <h1 className="text-xl font-extrabold text-slate-900">
            {t({
              mr: "शॉर्टकट फॉर्म्युला व ट्रिक नोट्स",
              semi: "1-Page Formula & Exam Shortcut Notes",
              en: "1-Page Formula & Shortcut Notes",
            })}
          </h1>
          <p className="text-xs text-slate-500">
            {t({
              mr: "अंकगणित किंवा बुद्धिमत्ता चाचणी निवडा — १-पेज सूत्रे, १५-सेकंद ट्रिक्स व सामान्य चुका.",
              semi: "Choose Ankganit or Buddhimatta for 1-page formula charts & mistake traps.",
              en: "Pick Arithmetic or Reasoning for 1-page formula cheat sheets & exam shortcuts.",
            })}
          </p>
        </div>

        <div className="space-y-3">
          <Link href="/books/notes/ankganit" className="block group">
            <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
              <div className="bg-gradient-to-br from-indigo-700 via-blue-700 to-sky-600 p-5 text-white">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                      {t({ mr: "भाग १ • अंकगणित", semi: "Part I • Ankganit", en: "Part I • Arithmetic" })}
                    </span>
                    <h2 className="text-lg font-extrabold">
                      {t({
                        mr: "अंकगणित शॉर्टकट व सूत्र नोट्स",
                        semi: "Ankganit Shortcut & Formula Notes",
                        en: "Arithmetic Shortcut & Formula Notes",
                      })}
                    </h2>
                    <p className="text-xs text-white/90">
                      विभाज्यतेच्या कसोट्या, VBODMAS, शेकडेवारी, नफा-तोटा, व्याज व काळ-काम ट्रिक्स
                    </p>
                  </div>
                  <FileCheck2 className="h-6 w-6 shrink-0 text-white/90" />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2 py-0.5 text-[10px]">
                    <Sparkles className="h-3 w-3" /> Foundation Free • Full Roadmap
                  </span>
                  <span className="inline-flex items-center gap-1">
                    {t({ mr: "नोट्स पहा", semi: "Open Part I Notes", en: "Open Arithmetic Notes" })}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Card>
          </Link>

          <Link href="/books/notes/buddhimatta" className="block group">
            <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
              <div className="bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-600 p-5 text-white">
                <div className="flex items-start justify-between gap-3">
                  <div className="space-y-1">
                    <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                      {t({ mr: "भाग २ • बुद्धिमत्ता चाचणी", semi: "Part II • Buddhimatta", en: "Part II • Reasoning" })}
                    </span>
                    <h2 className="text-lg font-extrabold">
                      {t({
                        mr: "बुद्धिमत्ता शॉर्टकट व 3D ट्रिक नोट्स",
                        semi: "Buddhimatta Trick & 3D Formula Notes",
                        en: "Reasoning Shortcut & 3D Rule Notes",
                      })}
                    </h2>
                    <p className="text-xs text-white/90">
                      मानक/सामान्य फासा नियम, रंगीत घन कापणे (n-2)³, घड्याळ कोन सूत्र व त्रिकोण मोजणे
                    </p>
                  </div>
                  <FileCheck2 className="h-6 w-6 shrink-0 text-white/90" />
                </div>
                <div className="mt-4 flex items-center justify-between border-t border-white/15 pt-3 text-xs font-bold">
                  <span className="inline-flex items-center gap-1 rounded-full bg-orange-500 px-2 py-0.5 text-[10px]">
                    <Sparkles className="h-3 w-3" /> 3D Cubes &amp; Dice Free
                  </span>
                  <span className="inline-flex items-center gap-1">
                    {t({ mr: "नोट्स पहा", semi: "Open Part II Notes", en: "Open Reasoning Notes" })}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Card>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
