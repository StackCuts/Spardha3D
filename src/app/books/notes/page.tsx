"use client";

import Link from "next/link";
import { ArrowRight, Crown, FileCheck2, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Card } from "@/components/ui/card";
import { isChapterFree, isProUser } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import { SPARDHA_BOOKS } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";

export default function ExamNotesLandingPage() {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const { isAdmin } = useAuth();
  const proActive = isProUser(stage) || isAdmin;

  const ankganit = SPARDHA_BOOKS.find((b) => b.id === "ankganit");
  const buddhimatta = SPARDHA_BOOKS.find((b) => b.id === "buddhimatta");

  const ankTotal = ankganit?.chapters.length ?? 0;
  const ankFree = ankganit?.chapters.filter((ch) => isChapterFree(ch.id)).length ?? 0;
  const budTotal = buddhimatta?.chapters.length ?? 0;
  const budFree = buddhimatta?.chapters.filter((ch) => isChapterFree(ch.id)).length ?? 0;

  return (
    <AppShell
      backHref="/books"
      title={t({
        mr: "शॉर्टकट नोट्स",
        semi: "Shortcut Notes",
        en: "Shortcut Notes",
      })}
    >
      <div className="space-y-4 p-4">
        <div className="space-y-1">
          <h1 className="text-xl font-extrabold tracking-tight text-slate-900">
            {t({
              mr: "शॉर्टकट फॉर्म्युला व ट्रिक नोट्स",
              semi: "1-Page Formula & Exam Shortcut Notes",
              en: "1-Page Formula & Shortcut Notes",
            })}
          </h1>
          <p className="text-xs leading-relaxed text-slate-600">
            {t({
              mr: "अंकगणित किंवा बुद्धिमत्ता चाचणी निवडा — १-पेज सूत्रे, १५-सेकंद ट्रिक्स व सामान्य चुका.",
              semi: "Choose Ankganit or Buddhimatta for 1-page formula charts & mistake traps.",
              en: "Pick Arithmetic or Reasoning for 1-page formula cheat sheets & exam shortcuts.",
            })}
          </p>
        </div>

        <div className="space-y-3">
          <Link
            href="/books/notes/ankganit"
            className="block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 touch-manipulation"
          >
            <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#1D4ED8] p-5 text-white shadow-none">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5 min-w-0">
                  <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                    {t({
                      mr: "भाग १ • अंकगणित",
                      semi: "Part I • Ankganit",
                      en: "Part I • Arithmetic",
                    })}
                  </span>
                  <h2 className="text-lg font-extrabold leading-snug">
                    {t({
                      mr: "अंकगणित शॉर्टकट व सूत्र नोट्स",
                      semi: "Ankganit Shortcut & Formula Notes",
                      en: "Arithmetic Shortcut & Formula Notes",
                    })}
                  </h2>
                  <p className="text-xs leading-relaxed text-blue-100">
                    {t({
                      mr: "विभाज्यतेच्या कसोट्या, VBODMAS, शेकडेवारी, नफा-तोटा, व्याज व काळ-काम ट्रिक्स",
                      semi: "Divisibility tests, VBODMAS, Percentage, Profit-Loss, Interest & Time-Work tricks",
                      en: "Divisibility rules, VBODMAS, Percentage, Profit & Loss, Interest, and Time & Work shortcuts",
                    })}
                  </p>
                </div>
                <FileCheck2 className="h-6 w-6 shrink-0 text-white/90" />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs font-bold">
                {proActive ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                    <Crown className="h-3 w-3 shrink-0" />
                    {t({
                      mr: `सर्व ${ankTotal} प्रकरणे अनलॉक`,
                      semi: `All ${ankTotal} Chapters Unlocked`,
                      en: `All ${ankTotal} Chapters Unlocked`,
                    })}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-saffron-cta px-2.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                    <Sparkles className="h-3 w-3 shrink-0" />
                    {t({
                      mr: `${ankTotal} प्रकरणे • ${ankFree} मोफत`,
                      semi: `${ankTotal} Chapters • ${ankFree} Free`,
                      en: `${ankTotal} Chapters • ${ankFree} Free`,
                    })}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  {t({
                    mr: "नोट्स पहा",
                    semi: "Open Part I Notes",
                    en: "Open Arithmetic Notes",
                  })}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </span>
              </div>
            </Card>
          </Link>

          <Link
            href="/books/notes/buddhimatta"
            className="block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 touch-manipulation"
          >
            <Card className="overflow-hidden rounded-2xl border-0 bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#0D9488] p-5 text-white shadow-none">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5 min-w-0">
                  <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                    {t({
                      mr: "भाग २ • बुद्धिमत्ता चाचणी",
                      semi: "Part II • Buddhimatta",
                      en: "Part II • Reasoning",
                    })}
                  </span>
                  <h2 className="text-lg font-extrabold leading-snug">
                    {t({
                      mr: "बुद्धिमत्ता शॉर्टकट व 3D ट्रिक नोट्स",
                      semi: "Buddhimatta Trick & 3D Formula Notes",
                      en: "Reasoning Shortcut & 3D Rule Notes",
                    })}
                  </h2>
                  <p className="text-xs leading-relaxed text-emerald-50">
                    {t({
                      mr: "मानक/सामान्य फासा नियम, रंगीत घन कापणे (n-2)³, घड्याळ कोन सूत्र व त्रिकोण मोजणे",
                      semi: "Standard/General Dice rules, Painted Cube cuts (n-2)³, Clock angle formula & Triangle counting",
                      en: "Standard vs General Dice rules, Painted Cube (n-2)³ cuts, Clock angles, and Figure counting",
                    })}
                  </p>
                </div>
                <FileCheck2 className="h-6 w-6 shrink-0 text-white/90" />
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs font-bold">
                {proActive ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                    <Crown className="h-3 w-3 shrink-0" />
                    {t({
                      mr: `सर्व ${budTotal} प्रकरणे अनलॉक`,
                      semi: `All ${budTotal} Chapters Unlocked`,
                      en: `All ${budTotal} Chapters Unlocked`,
                    })}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-saffron-cta px-2.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                    <Sparkles className="h-3 w-3 shrink-0" />
                    {t({
                      mr: `${budTotal} प्रकरणे • ${budFree} मोफत`,
                      semi: `${budTotal} Chapters • ${budFree} Free`,
                      en: `${budTotal} Chapters • ${budFree} Free`,
                    })}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 whitespace-nowrap">
                  {t({
                    mr: "नोट्स पहा",
                    semi: "Open Part II Notes",
                    en: "Open Reasoning Notes",
                  })}
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </span>
              </div>
            </Card>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
