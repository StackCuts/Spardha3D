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
import { FREE_PYQ_IDS, isProUser } from "@/lib/access";
import { SPARDHA_BOOKS } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { LIVE_PYQ_PAPER_IDS } from "@/lib/pyqs/vault";
import { usePyqProgress } from "@/lib/pyqs/progress";
import { PRICING_CONFIG } from "@/lib/site-config";

export default function BooksPage() {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const { practicedIds } = usePyqProgress();
  const proActive = isProUser(stage);

  const ankganit = SPARDHA_BOOKS[0];
  const buddhimatta = SPARDHA_BOOKS[1];
  const livePyqCount = LIVE_PYQ_PAPER_IDS.length;
  const freePyqCount = FREE_PYQ_IDS.length;

  return (
    <AppShell
      title={t({
        mr: "अभ्यासक्रम व विभाग",
        semi: "Study Library",
        en: "Study Library",
      })}
    >
      <div className="space-y-4 p-4 pb-8">
        <div>
          <h1 className="text-xl font-extrabold tracking-[-0.02em] text-ink">
            {t({
              mr: "स्पर्धा 3D लायब्ररी",
              semi: "Spardha3D Study Library",
              en: "Spardha3D Study Library",
            })}
          </h1>
          <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
            {t({
              mr: "पोलीस भरती, तलाठी/सरळसेवा व MPSC Combine साठी ४ मुख्य विभाग निवडा.",
              semi: "Pick any of the 4 core sections for Police Bharti, Talathi & MPSC Combine.",
              en: "Choose a section below — 24 Structured Topics, Official PYQs & Trick Notes.",
            })}
          </p>
        </div>

        {/* Card 1: Part I - Ankganit (14 Chapters) */}
        <Link
          href="/books/ankganit"
          className="group block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
        >
          <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#1D4ED8] p-5 text-white">
              <div className="pointer-events-none absolute -right-5 -bottom-5 h-24 w-24 rounded-full border-[10px] border-white/10" />
              <div className="relative z-10 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
                    <Calculator className="h-3 w-3 shrink-0" />
                    {t(ankganit.partLabel)}
                  </span>
                  <span className="rounded-full bg-emerald-400 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950 tabular-nums">
                    {proActive
                      ? t({
                          mr: `सर्व ${ankganit.chapters.length} अनलॉक`,
                          semi: `All ${ankganit.chapters.length} Unlocked`,
                          en: `All ${ankganit.chapters.length} Unlocked`,
                        })
                      : t({
                          mr: "प्रकरण १ मोफत",
                          semi: "Ch. 1 Free Demo",
                          en: "Ch. 1 Free Demo",
                        })}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold">{t(ankganit.title)}</h2>
                <p className="text-xs leading-relaxed text-blue-100">
                  {t(ankganit.description)}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs font-bold">
                  <span className="tabular-nums">
                    {t({
                      mr: `${ankganit.chapters.length} प्रकरणे • शून्य पाया ते ट्रिक्स`,
                      semi: `${ankganit.chapters.length} Chapters • Zero Base to Tricks`,
                      en: `${ankganit.chapters.length} Chapters • Basic to Shortcuts`,
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                    {t({ mr: "उघडा", semi: "Open Part I", en: "Open Arithmetic" })}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </Link>

        {/* Card 2: Part II - Buddhimatta (10 Chapters) */}
        <Link
          href="/books/buddhimatta"
          className="group block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
        >
          <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#064E3B] via-[#047857] to-[#059669] p-5 text-white">
              <div className="pointer-events-none absolute -right-5 -bottom-5 h-24 w-24 rounded-full border-[10px] border-white/10" />
              <div className="relative z-10 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
                    <Compass className="h-3 w-3 shrink-0" />
                    {t(buddhimatta.partLabel)}
                  </span>
                  <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950 tabular-nums">
                    {proActive
                      ? t({
                          mr: `सर्व ${buddhimatta.chapters.length} अनलॉक`,
                          semi: `All ${buddhimatta.chapters.length} Unlocked`,
                          en: `All ${buddhimatta.chapters.length} Unlocked`,
                        })
                      : t({
                          mr: "3D फासा लॅब मोफत",
                          semi: "3D Dice Lab Free",
                          en: "3D Dice Lab Free",
                        })}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold">{t(buddhimatta.title)}</h2>
                <p className="text-xs leading-relaxed text-emerald-50">
                  {t(buddhimatta.description)}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs font-bold">
                  <span className="tabular-nums">
                    {t({
                      mr: `${buddhimatta.chapters.length} प्रकरणे • 3D व्हिज्युअल लॅब्स`,
                      semi: `${buddhimatta.chapters.length} Chapters • 3D Visual Labs`,
                      en: `${buddhimatta.chapters.length} Chapters • 3D Visual Labs`,
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                    {t({ mr: "उघडा", semi: "Open Part II", en: "Open Reasoning" })}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </Link>

        {/* Card 3: Exam-Wise PYQ Vault */}
        <Link
          href="/books/pyqs"
          className="group block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
        >
          <Card className="overflow-hidden border-0 shadow-md transition-transform group-hover:-translate-y-0.5">
            <div className="relative overflow-hidden bg-gradient-to-br from-[#9A3412] via-[#C2410C] to-[#EA580C] p-5 text-white">
              <div className="pointer-events-none absolute -right-5 -bottom-5 h-24 w-24 rounded-full border-[10px] border-white/10" />
              <div className="relative z-10 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
                    <FileText className="h-3 w-3 shrink-0" />
                    {t({
                      mr: "परीक्षा-निहाय PYQs",
                      semi: "Exam-Wise PYQ Vault",
                      en: "Exam-Wise PYQ Vault",
                    })}
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-0.5 text-[10px] font-extrabold text-ink tabular-nums">
                    <Award className="h-3 w-3 shrink-0 text-saffron-cta" />
                    {t({
                      mr: `${practicedIds.length}/${livePyqCount} पूर्ण`,
                      semi: `${practicedIds.length}/${livePyqCount} Done`,
                      en: `${practicedIds.length}/${livePyqCount} Done`,
                    })}
                  </span>
                </div>
                <h2 className="text-lg font-extrabold">
                  {t({
                    mr: "असली भरती व MPSC PYQs",
                    semi: "Official Bharti & MPSC PYQs",
                    en: "Official Bharti & MPSC PYQ Vault",
                  })}
                </h2>
                <p className="text-xs leading-relaxed text-orange-50">
                  {t({
                    mr: "३ टारगेट विभाग: महाराष्ट्र पोलीस भरती • तलाठी/सरळसेवा TCS • MPSC Combine गट-ब व क",
                    semi: "3 Targeted Packs: Police Bharti • Talathi TCS • MPSC Combine Group B/C",
                    en: `${livePyqCount} Live Exam Sets • Dual Basic + 15s Shortcut Walkthroughs`,
                  })}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/15 pt-3 text-xs font-bold">
                  <span className="tabular-nums">
                    {proActive
                      ? t({
                          mr: `${livePyqCount} लाइव पेपर्स • सर्व अनलॉक`,
                          semi: `${livePyqCount} Live Papers • All Unlocked`,
                          en: `${livePyqCount} Live Papers • All Unlocked`,
                        })
                      : t({
                          mr: `${livePyqCount} लाइव पेपर्स • ${freePyqCount} मोफत`,
                          semi: `${livePyqCount} Live Papers • ${freePyqCount} Free`,
                          en: `${livePyqCount} Live Papers • ${freePyqCount} Free`,
                        })}
                  </span>
                  <span className="inline-flex items-center gap-1 transition-transform group-hover:translate-x-0.5">
                    {t({ mr: "PYQ पहा", semi: "Open PYQ Vault", en: "Open PYQs" })}
                    <ArrowRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </Link>

        {/* Card 4: Shortcut Formula & Trick Notes */}
        <Link
          href="/books/notes"
          className="group block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
        >
          <Card className="border-blue-200 bg-white transition hover:border-blue-300">
            <CardContent className="space-y-2 p-4">
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand-action">
                    <FileCheck2 className="h-5 w-5" />
                  </div>
                  <div>
                    <Badge variant="default" className="text-[10px]">
                      {t({
                        mr: "१-पान रिव्हिजन शीट्स",
                        semi: "1-Page Cheat Sheets",
                        en: "1-Page Cheat Sheets",
                      })}
                    </Badge>
                    <h2 className="mt-1 text-base font-extrabold text-ink">
                      {t({
                        mr: "शॉर्टकट फॉर्म्युला व ट्रिक नोट्स",
                        semi: "Shortcut Formula & Trick Notes",
                        en: "Shortcut Formula & Exam Revision Notes",
                      })}
                    </h2>
                  </div>
                </div>
                <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-500 transition-transform group-hover:translate-x-0.5" />
              </div>
              <p className="text-xs leading-relaxed text-ink-muted">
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
          <Link
            href="/upgrade"
            className="block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
          >
            <Card className="border-orange-200 bg-orange-50/80 transition hover:border-orange-300">
              <CardContent className="flex items-center justify-between gap-3 p-3.5">
                <div className="flex min-w-0 items-start gap-2.5">
                  <Crown className="mt-0.5 h-5 w-5 shrink-0 text-saffron-cta" />
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-extrabold leading-snug text-ink tabular-nums">
                      {t({
                        mr: `१-वर्ष ऑल-एक्झाम पास • ₹${PRICING_CONFIG.allExamPassPrice}`,
                        semi: `1-Year All-Exam Pass • ₹${PRICING_CONFIG.allExamPassPrice}`,
                        en: `1-Year All-Exam Pass • ₹${PRICING_CONFIG.allExamPassPrice}`,
                      })}{" "}
                      <span className="font-bold text-verified">
                        {t({
                          mr: `(कोड: ₹${PRICING_CONFIG.allExamDiscountedPrice})`,
                          semi: `(₹${PRICING_CONFIG.allExamDiscountedPrice} with Code)`,
                          en: `(₹${PRICING_CONFIG.allExamDiscountedPrice} with Code)`,
                        })}
                      </span>
                    </p>
                    <p className="text-[11px] leading-snug text-ink-muted">
                      {t({
                        mr: "३६५ दिवस • सर्व २४ घटक, 3D लॅब्स व परीक्षा-निहाय PYQ पॅक्स",
                        semi: "Unlocks all 24 topics, 3D Labs & Official PYQ Packs for 365 days",
                        en: "Unlocks all 24 topics, 3D Labs & Official PYQ Packs for 365 days",
                      })}
                    </p>
                  </div>
                </div>
                <Sparkles className="h-4 w-4 shrink-0 text-saffron-cta" />
              </CardContent>
            </Card>
          </Link>
        )}

        <div className="rounded-xl border border-slate-200 bg-white p-3 text-center text-[11px] text-slate-500">
          <BookOpen className="mr-1 inline h-3.5 w-3.5 text-slate-400" />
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
