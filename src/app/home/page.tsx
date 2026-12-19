"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Box,
  Calculator,
  Compass,
  Crown,
  Flame,
  Play,
  Sparkles,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { isProUser } from "@/lib/access";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { LIVE_MODULES_TOTAL, useProgress } from "@/lib/progress-store";
import { PRICING_CONFIG } from "@/lib/site-config";

export default function HomePage() {
  const { t } = useLanguage();
  const { stage, profile } = useDemoState();
  const {
    totalXP,
    streakCount,
    completedTotal,
    lastVisited,
  } = useProgress();

  const proActive = isProUser(stage);
  const firstName = profile.name?.trim().split(" ")[0] || "";
  const overallPercent = Math.round((completedTotal / LIVE_MODULES_TOTAL) * 100);

  const streakLabel =
    streakCount > 0
      ? t({
          mr: `${streakCount} दिवस स्ट्रीक • ${totalXP} XP`,
          semi: `${streakCount} Day Streak • ${totalXP} XP`,
          en: `${streakCount} Day Streak • ${totalXP} XP`,
        })
      : totalXP > 0
        ? t({
            mr: `आजची सुरुवात • ${totalXP} XP`,
            semi: `Start Today • ${totalXP} XP`,
            en: `Start Today • ${totalXP} XP`,
          })
        : t({
            mr: "आजचे ध्येय: दिवस १",
            semi: "Day 1 Goal",
            en: "Day 1 Goal",
          });

  return (
    <AppShell title="Spardha3D">
      <div className="space-y-4 p-4 pb-8">
        {/* Hero Greeting Card */}
        <Card className="overflow-hidden border-0 shadow-md">
          <div className="space-y-3 bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#1D4ED8] p-5 text-white">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
                  <Sparkles className="h-3 w-3 shrink-0 text-amber-300" />
                  {t({
                    mr: "पोलीस भरती • तलाठी • MPSC कम्बाईन",
                    semi: "Police Bharti • Talathi • MPSC Combine",
                    en: "Police Bharti • Talathi • MPSC Combine",
                  })}
                </span>
                {proActive && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-400 px-2 py-0.5 text-[10px] font-extrabold text-slate-950">
                    <Crown className="h-3 w-3 shrink-0" />
                    {t({ mr: "PRO सक्रिय", semi: "PRO Active", en: "PRO Active" })}
                  </span>
                )}
              </div>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950 tabular-nums">
                <Flame className="h-3 w-3 shrink-0" />
                {streakLabel}
              </span>
            </div>

            <div>
              <h1 className="text-xl font-extrabold leading-snug tracking-[-0.02em]">
                {firstName
                  ? t({
                      mr: `नमस्कार ${firstName}! आजचा वेग वाढवूया`,
                      semi: `नमस्कार ${firstName}! Let's sharpen Math & Speed`,
                      en: `Welcome back, ${firstName}!`,
                    })
                  : t({
                      mr: "शून्य पाया ते भरती मेरिट — गणित आता भीती नाही!",
                      semi: "Zero Foundation to Bharti Merit — Ankganit & Buddhimatta",
                      en: "Master Ankganit & Reasoning from Zero Base to Exam Shortcuts",
                    })}
              </h1>
              <p className="mt-1 text-xs leading-relaxed text-blue-100">
                {t({
                  mr: "प्रत्येक प्रश्नाचे २ हल: पद्धत १ (शून्य बेसिक) + पद्धत २ (१५-सेकंद ट्रिक) + 3D सिम्युलेशन.",
                  semi: "Dual Solution on every sum: Method 1 Basic + Method 2 15-sec Trick + 3D Labs.",
                  en: "24 Structured Topics • 3D Visual Labs • Dual Solutions + Official PYQs.",
                })}
              </p>
            </div>

            <div className="space-y-2 rounded-xl bg-white/10 px-3 py-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold">
                <span className="tabular-nums">
                  {t({
                    mr: `${completedTotal}/${LIVE_MODULES_TOTAL} घटक पूर्ण (${overallPercent}%)`,
                    semi: `${completedTotal}/${LIVE_MODULES_TOTAL} Modules (${overallPercent}%)`,
                    en: `${completedTotal}/${LIVE_MODULES_TOTAL} Modules (${overallPercent}%)`,
                  })}
                </span>
                <Link
                  href="/books"
                  className="inline-flex items-center gap-1 rounded text-amber-300 hover:underline focus-visible:outline-amber-300"
                >
                  {t({ mr: "सर्व २४ घटक पहा", semi: "Explore All 24", en: "All 24 Topics" })}
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <div
                role="progressbar"
                aria-valuenow={overallPercent}
                aria-valuemin={0}
                aria-valuemax={100}
                aria-label={t({
                  mr: "एकूण अभ्यास प्रगती",
                  semi: "Overall study progress",
                  en: "Overall study progress",
                })}
                className="h-1.5 w-full overflow-hidden rounded-full bg-white/20"
              >
                <div
                  className="h-full rounded-full bg-amber-300 transition-[width] duration-300 ease-out"
                  style={{ width: `${overallPercent}%` }}
                />
              </div>
            </div>
          </div>
        </Card>

        {/* Continue Studying if visited */}
        {lastVisited && (
          <Link
            href={lastVisited.href}
            className="block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
          >
            <Card className="border-blue-200 bg-white transition hover:border-blue-300">
              <CardContent className="flex items-center justify-between gap-3 p-3.5">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-brand-action">
                    {t({
                      mr: "अभ्यास पुढे सुरू ठेवा",
                      semi: "Continue Studying",
                      en: "Continue Studying",
                    })}
                  </p>
                  <p className="truncate text-sm font-extrabold text-ink">
                    {t(lastVisited.title)}
                  </p>
                </div>
                <span className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-lg bg-brand-action px-3 text-xs font-semibold text-white shadow-xs">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  {t({ mr: "पुढे वाचा", semi: "Resume", en: "Resume" })}
                </span>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Free / Quick Interactive Starters */}
        <section className="space-y-2">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-ink">
              {proActive
                ? t({
                    mr: "त्वरित व्हिज्युअल लॅब्स (Quick Labs)",
                    semi: "Quick Visual Labs",
                    en: "Quick Visual Labs",
                  })
                : t({
                    mr: "मोफत सुरू करा (Free Demo Labs)",
                    semi: "Start Free (No Login Needed)",
                    en: "Start Free Interactive Labs",
                  })}
            </h2>
            <Badge variant="success" className="shrink-0 text-[10px]">
              {proActive
                ? t({ mr: "अनलॉक", semi: "Unlocked", en: "Unlocked" })
                : t({ mr: "१००% मोफत", semi: "100% Free", en: "100% Free" })}
            </Badge>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            <Link
              href="/books/buddhimatta/cubes-dice/"
              className="block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
            >
              <Card className="h-full border-emerald-200 bg-white transition hover:border-emerald-400">
                <CardContent className="flex h-full flex-col gap-1.5 p-3.5">
                  <div className="flex items-center justify-between">
                    <Box className="h-5 w-5 text-verified" />
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      {t({ mr: "3D लॅब", semi: "3D Lab", en: "3D Lab" })}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-ink">
                    {t({
                      mr: "ठोकळे व फासे (3D)",
                      semi: "ठोकळे व फासे (3D Cubes & Dice)",
                      en: "Cubes & Dice (3D Lab)",
                    })}
                  </h3>
                  <p className="flex-1 text-[11px] leading-relaxed text-ink-muted">
                    {t({
                      mr: "बोटाने 3D फासा फिरवून विरुद्ध अंक व रंगीत घन कापणे शिका.",
                      semi: "Rotate a 3D die to master opposite faces & painted cube cuts.",
                      en: "Rotate a 3D die to learn opposite faces and painted cube cuts.",
                    })}
                  </p>
                  <span className="inline-flex items-center gap-1 pt-0.5 text-[11px] font-bold text-verified">
                    {proActive
                      ? t({ mr: "लॅब उघडा", semi: "Open Lab", en: "Open Lab" })
                      : t({ mr: "मोफत उघडा", semi: "Try Free", en: "Try Free" })}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </CardContent>
              </Card>
            </Link>

            <Link
              href="/books/ankganit/foundation-math/"
              className="block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
            >
              <Card className="h-full border-blue-200 bg-white transition hover:border-blue-400">
                <CardContent className="flex h-full flex-col gap-1.5 p-3.5">
                  <div className="flex items-center justify-between">
                    <Calculator className="h-5 w-5 text-brand-action" />
                    <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand">
                      {t({ mr: "शून्य पाया", semi: "Zero Base", en: "Zero Base" })}
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-ink">
                    {t({
                      mr: "पायाभूत गणित (विभाज्यता लॅब)",
                      semi: "Foundation Math (Divisibility Lab)",
                      en: "Foundation Math (Divisibility Lab)",
                    })}
                  </h3>
                  <p className="flex-1 text-[11px] leading-relaxed text-ink-muted">
                    {t({
                      mr: "२ ते ११ कसोट्या व VBODMAS नियम २ सेकंदांत तपासा.",
                      semi: "Test 2–11 divisibility rules & VBODMAS step-by-step.",
                      en: "Practice divisibility rules (2–11) and VBODMAS interactively.",
                    })}
                  </p>
                  <span className="inline-flex items-center gap-1 pt-0.5 text-[11px] font-bold text-brand-action">
                    {proActive
                      ? t({ mr: "लॅब उघडा", semi: "Open Lab", en: "Open Lab" })
                      : t({ mr: "मोफत उघडा", semi: "Try Free", en: "Try Free" })}
                    <ArrowRight className="h-3 w-3" />
                  </span>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {/* 4 Quick Section Cards */}
        <section className="space-y-2">
          <h2 className="text-sm font-extrabold text-ink">
            {t({
              mr: "अभ्यास विभाग",
              semi: "Study Sections",
              en: "Study Sections",
            })}
          </h2>

          <div className="grid grid-cols-2 gap-2.5">
            <Link
              href="/books/ankganit"
              className="block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
            >
              <Card className="h-full border-slate-200 bg-white transition hover:border-blue-300">
                <CardContent className="space-y-1 p-3.5">
                  <Calculator className="h-5 w-5 text-brand-action" />
                  <p className="text-xs font-extrabold text-ink">
                    {t({
                      mr: "भाग १: अंकगणित",
                      semi: "Part 1: अंकगणित",
                      en: "Part 1: Arithmetic",
                    })}
                  </p>
                  <p className="text-[11px] text-slate-500 tabular-nums">
                    {t({
                      mr: "१४ प्रकरणे",
                      semi: "14 Chapters",
                      en: "14 Chapters",
                    })}
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link
              href="/books/buddhimatta"
              className="block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
            >
              <Card className="h-full border-slate-200 bg-white transition hover:border-emerald-300">
                <CardContent className="space-y-1 p-3.5">
                  <Compass className="h-5 w-5 text-verified" />
                  <p className="text-xs font-extrabold text-ink">
                    {t({
                      mr: "भाग २: बुद्धिमत्ता",
                      semi: "Part 2: बुद्धिमत्ता",
                      en: "Part 2: Reasoning",
                    })}
                  </p>
                  <p className="text-[11px] text-slate-500 tabular-nums">
                    {t({
                      mr: "१० प्रकरणे",
                      semi: "10 Chapters",
                      en: "10 Chapters",
                    })}
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link
              href="/books/pyqs"
              className="block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
            >
              <Card className="h-full border-slate-200 bg-white transition hover:border-orange-300">
                <CardContent className="space-y-1 p-3.5">
                  <Award className="h-5 w-5 text-saffron-cta" />
                  <p className="text-xs font-extrabold text-ink">
                    {t({
                      mr: "असली भरती PYQs",
                      semi: "Official PYQs",
                      en: "Official PYQs",
                    })}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {t({
                      mr: "पोलीस • तलाठी • MPSC",
                      semi: "Police • Talathi • MPSC",
                      en: "Police • Talathi • MPSC",
                    })}
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link
              href="/practice"
              className="block rounded-2xl transition-transform duration-150 ease-out active:scale-[0.98]"
            >
              <Card className="h-full border-slate-200 bg-white transition hover:border-blue-300">
                <CardContent className="space-y-1 p-3.5">
                  <Zap className="h-5 w-5 text-brand" />
                  <p className="text-xs font-extrabold text-ink">
                    {t({
                      mr: "रोजचा वेग सराव",
                      semi: "Daily Speed Drill",
                      en: "Daily Speed Drill",
                    })}
                  </p>
                  <p className="text-[11px] text-slate-500">
                    {t({
                      mr: "५ प्रश्नांची टाइम्ड क्विझ",
                      semi: "Timed 5-Q Sprint",
                      en: "Timed 5-Q Sprint",
                    })}
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {/* Upgrade CTA */}
        {!proActive && (
          <Card className="border-orange-200 bg-gradient-to-r from-orange-50 via-white to-amber-50">
            <CardContent className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0 space-y-0.5">
                <p className="text-xs font-extrabold text-ink tabular-nums">
                  {t({
                    mr: `Spardha3D १-वर्ष पास • ₹${PRICING_CONFIG.allExamPassPrice}`,
                    semi: `Spardha3D 1-Year Pass • ₹${PRICING_CONFIG.allExamPassPrice}`,
                    en: `Spardha3D 1-Year Pass • ₹${PRICING_CONFIG.allExamPassPrice}`,
                  })}{" "}
                  <span className="text-verified">
                    {t({
                      mr: `(कोड: ₹${PRICING_CONFIG.allExamDiscountedPrice})`,
                      semi: `(Code: ₹${PRICING_CONFIG.allExamDiscountedPrice})`,
                      en: `(Code: ₹${PRICING_CONFIG.allExamDiscountedPrice})`,
                    })}
                  </span>
                </p>
                <p className="text-[11px] text-ink-muted">
                  {t({
                    mr: "३६५ दिवस • सर्व २४ घटक + परीक्षा-निहाय PYQs",
                    semi: "365 Days • All 24 Topics + Exam-Wise PYQs",
                    en: "365 Days Access • All 24 Topics + Exam-Wise PYQs",
                  })}
                </p>
              </div>
              <Link
                href="/upgrade"
                className="inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-saffron-cta px-4 py-2 text-xs font-semibold text-white shadow-xs transition-[background-color,transform] duration-150 ease-out hover:bg-saffron-hover active:scale-[0.97] touch-manipulation sm:w-auto"
              >
                <Crown className="h-3.5 w-3.5" />
                {t({ mr: "अनलॉक करा", semi: "Unlock", en: "Unlock" })}
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
