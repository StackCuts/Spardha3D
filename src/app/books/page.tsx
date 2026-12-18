"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  Calculator,
  Compass,
  Crown,
  FileCheck2,
  FileText,
  Sparkles,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { isProUser } from "@/lib/access";
import { SPARDHA_BOOKS } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { LIVE_PYQ_PAPER_IDS, SPARDHA_PYQ_VAULT } from "@/lib/pyqs/vault";
import { usePyqProgress } from "@/lib/pyqs/progress";
import { PRICING_CONFIG } from "@/lib/site-config";

export default function BooksPage() {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const { practicedIds } = usePyqProgress();
  const proActive = isProUser(stage);

  const ankganit = SPARDHA_BOOKS[0];
  const buddhimatta = SPARDHA_BOOKS[1];

  return (
    <AppShell title="अभ्यासक्रम व विभाग">
      <div className="space-y-4 p-4 pb-8">
        <div>
          <h1 className="text-xl font-extrabold text-slate-900">
            {t({
              mr: "स्पर्धा 3D लायब्ररी",
              semi: "Spardha3D Study Library",
              en: "Spardha3D Study Library",
            })}
          </h1>
          <p className="mt-0.5 text-xs text-slate-500">
            {t({
              mr: "पोलीस भरती, तलाठी/सरळसेवा व MPSC Combine साठी ४ मुख्य विभाग निवडा.",
              semi: "Pick any of the 4 core sections for Police Bharti, Talathi & MPSC Combine.",
              en: "Choose a section below — 24 Structured Topics, Official PYQs & Trick Notes.",
            })}
          </p>
        </div>

        {/* Card 1: Part I - Ankganit (14 Chapters) */}
        <Link href="/books/ankganit" className="block group">
          <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
            <div className="bg-gradient-to-br from-indigo-700 via-blue-700 to-sky-600 p-5 text-white relative overflow-hidden">
              <div className="pointer-events-none absolute -right-5 -bottom-5 h-24 w-24 rounded-full border-[10px] border-white/10" />
              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                    <Calculator className="h-3 w-3" />
                    {t(ankganit.partLabel)}
                  </span>
                  <span className="rounded-full bg-emerald-400 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950">
                    Ch. 1 Free Demo
                  </span>
                </div>
                <h2 className="text-lg font-extrabold">{t(ankganit.title)}</h2>
                <p className="text-xs text-white/90 leading-relaxed">
                  {t(ankganit.description)}
                </p>
                <div className="flex items-center justify-between border-t border-white/15 pt-3 text-xs font-bold">
                  <span>{ankganit.chapters.length} Chapters • शून्य पाया ते ट्रिक्स</span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    {t({ mr: "उघडा", semi: "Open Part I", en: "Open Arithmetic" })}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </Link>

        {/* Card 2: Part II - Buddhimatta (10 Chapters) */}
        <Link href="/books/buddhimatta" className="block group">
          <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
            <div className="bg-gradient-to-br from-emerald-700 via-teal-700 to-cyan-600 p-5 text-white relative overflow-hidden">
              <div className="pointer-events-none absolute -right-5 -bottom-5 h-24 w-24 rounded-full border-[10px] border-white/10" />
              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                    <Compass className="h-3 w-3" />
                    {t(buddhimatta.partLabel)}
                  </span>
                  <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950">
                    3D Dice Lab Free
                  </span>
                </div>
                <h2 className="text-lg font-extrabold">{t(buddhimatta.title)}</h2>
                <p className="text-xs text-white/90 leading-relaxed">
                  {t(buddhimatta.description)}
                </p>
                <div className="flex items-center justify-between border-t border-white/15 pt-3 text-xs font-bold">
                  <span>{buddhimatta.chapters.length} Chapters • 3D व्हिज्युअल लॅब्स</span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    {t({ mr: "उघडा", semi: "Open Part II", en: "Open Reasoning" })}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </Link>

        {/* Card 3: Exam-Wise PYQ Vault */}
        <Link href="/books/pyqs" className="block group">
          <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
            <div className="bg-gradient-to-br from-amber-600 via-orange-600 to-rose-600 p-5 text-white relative overflow-hidden">
              <div className="pointer-events-none absolute -right-5 -bottom-5 h-24 w-24 rounded-full border-[10px] border-white/10" />
              <div className="relative z-10 space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
                    <FileText className="h-3 w-3" />
                    Exam-Wise PYQ Vault
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-slate-900">
                    <Award className="h-3 w-3 text-orange-600" />
                    {practicedIds.length}/{LIVE_PYQ_PAPER_IDS.length} Done
                  </span>
                </div>
                <h2 className="text-lg font-extrabold">
                  {t({
                    mr: "असली भरती व MPSC PYQs",
                    semi: "Official Bharti & MPSC PYQs",
                    en: "Official Bharti & MPSC PYQ Vault",
                  })}
                </h2>
                <p className="text-xs text-white/95 leading-relaxed">
                  {t({
                    mr: "३ टारगेट विभाग: महाराष्ट्र पोलीस भरती • तलाठी/सरळसेवा TCS • MPSC Combine गट-ब व क",
                    semi: "3 Targeted Packs: Police Bharti • Talathi TCS • MPSC Combine Group B/C",
                    en: `${SPARDHA_PYQ_VAULT.length} Exam Sets • Dual Basic + 15s Shortcut Walkthroughs`,
                  })}
                </p>
                <div className="flex items-center justify-between border-t border-white/15 pt-3 text-xs font-bold">
                  <span>{LIVE_PYQ_PAPER_IDS.length} Free Starter Sets Live</span>
                  <span className="inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform">
                    {t({ mr: "PYQ पहा", semi: "Open PYQ Vault", en: "Open PYQs" })}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </Link>

        {/* Card 4: Shortcut Formula & Trick Notes */}
        <Link href="/books/notes" className="block group">
          <Card className="border-2 border-indigo-200/90 bg-white shadow-xs transition hover:border-indigo-400 hover:shadow-md">
            <CardContent className="p-4 space-y-2">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-violet-700">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <div>
                    <Badge variant="outline" className="border-violet-200 bg-violet-50 text-violet-800 text-[10px]">
                      1-Page Cheat Sheets
                    </Badge>
                    <h2 className="mt-1 text-base font-extrabold text-slate-900">
                      {t({
                        mr: "शॉर्टकट फॉर्म्युला व ट्रिक नोट्स",
                        semi: "Shortcut Formula & Trick Notes",
                        en: "Shortcut Formula & Exam Revision Notes",
                      })}
                    </h2>
                  </div>
                </div>
                <ArrowRight className="h-4 w-4 text-slate-500 shrink-0 mt-1" />
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                {t({
                  mr: "विभाज्यतेच्या कसोट्या, VBODMAS, १५-सेकंद सूत्रे, रंगीत घन कापण्याचे नियम व नेहमी होणाऱ्या चुका.",
                  semi: "Divisibility tests, cube cut formulas, clock angles & common exam mistakes.",
                  en: "1-page formula sheets for both Arithmetic & Reasoning + trap alerts.",
                })}
              </p>
            </CardContent>
          </Card>
        </Link>

        {/* Pass Banner if Free Starter */}
        {!proActive && (
          <Link href="/upgrade" className="block">
            <Card className="border border-orange-200 bg-orange-50/80">
              <CardContent className="flex items-center justify-between gap-3 p-3.5">
                <div className="flex items-center gap-2.5 min-w-0">
                  <Crown className="h-5 w-5 shrink-0 text-orange-600" />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-extrabold text-slate-900">
                      1-Year All-Exam Pass • ₹{PRICING_CONFIG.allExamPassPrice}{" "}
                      <span className="font-semibold text-emerald-700">
                        (₹{PRICING_CONFIG.allExamDiscountedPrice} with Code)
                      </span>
                    </p>
                    <p className="truncate text-[11px] text-slate-600">
                      Unlocks all 24 topics, 3D Labs &amp; Official PYQ Packs for 365 days
                    </p>
                  </div>
                </div>
                <Sparkles className="h-4 w-4 shrink-0 text-orange-600" />
              </CardContent>
            </Card>
          </Link>
        )}

        <div className="rounded-xl border border-slate-200 bg-white p-3 text-center text-[11px] text-slate-500">
          <BookOpen className="inline h-3.5 w-3.5 mr-1 text-slate-400" />
          {t({
            mr: "मराठी व English Exam Terms सोबत सर्व २४ घटकांचा अचूक रोडमॅप.",
            semi: "Structured Marathi + English Exam Terms roadmap across 24 core topics.",
            en: "Complete 24-topic structured roadmap across Arithmetic & Reasoning.",
          })}
        </div>
      </div>
    </AppShell>
  );
}
