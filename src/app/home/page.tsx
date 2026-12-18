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
import { Button } from "@/components/ui/button";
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

  return (
    <AppShell title="Spardha3D">
      <div className="space-y-4 p-4 pb-8">
        {/* Hero Greeting Card */}
        <Card className="overflow-hidden border-0 shadow-md">
          <div className="bg-gradient-to-br from-blue-900 via-indigo-800 to-blue-700 p-5 text-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
                <Sparkles className="h-3 w-3 text-amber-300" />
                Police Bharti • Talathi • MPSC Combine
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-400 px-2.5 py-0.5 text-[10px] font-extrabold text-slate-950">
                <Flame className="h-3 w-3" />
                {streakCount} Day Streak • {totalXP} XP
              </span>
            </div>

            <div>
              <h1 className="text-xl font-extrabold leading-snug">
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
              <p className="mt-1 text-xs text-blue-100 leading-relaxed">
                {t({
                  mr: "प्रत्येक प्रश्नाचे २ हल: पद्धत १ (शून्य बेसिक) + पद्धत २ (१५-सेकंद ट्रिक) + 3D सिम्युलेशन.",
                  semi: "Dual Solution on every sum: Method 1 Basic + Method 2 15-sec Trick + 3D Labs.",
                  en: "24 Structured Topics • 3D Visual Labs • Dual Solutions + Official PYQs.",
                })}
              </p>
            </div>

            <div className="flex items-center justify-between rounded-xl bg-white/10 px-3 py-2 text-xs font-bold">
              <span>
                {completedTotal}/{LIVE_MODULES_TOTAL} Modules ({overallPercent}%)
              </span>
              <Link
                href="/books"
                className="inline-flex items-center gap-1 text-amber-300 hover:underline"
              >
                {t({ mr: "सर्व २४ घटक पहा", semi: "Explore All 24", en: "All 24 Topics" })}
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </Card>

        {/* Continue Studying if visited */}
        {lastVisited && (
          <Link href={lastVisited.href} className="block">
            <Card className="border-2 border-blue-200 bg-white hover:shadow-sm transition">
              <CardContent className="flex items-center justify-between gap-3 p-3.5">
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-blue-700">
                    Continue Studying
                  </p>
                  <p className="truncate text-sm font-extrabold text-slate-900">
                    {t(lastVisited.title)}
                  </p>
                </div>
                <Button size="sm" variant="default" className="shrink-0">
                  <Play className="h-3.5 w-3.5 fill-current" />
                  Resume
                </Button>
              </CardContent>
            </Card>
          </Link>
        )}

        {/* Free Interactive Starters */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "मोफत सुरू करा (Free Demo Labs)",
                semi: "Start Free (No Login Needed)",
                en: "Start Free Interactive Labs",
              })}
            </h2>
            <Badge variant="success" className="text-[10px]">
              100% Free
            </Badge>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <Link href="/books/buddhimatta/cubes-dice/" className="block">
              <Card className="h-full border-emerald-200 bg-white hover:border-emerald-400 transition">
                <CardContent className="p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Box className="h-5 w-5 text-emerald-700" />
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                      3D Lab
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    ठोकळे व फासे (3D Dice &amp; Cuts)
                  </h3>
                  <p className="text-[11px] text-slate-600">
                    बोटाने 3D फासा फिरवून विरुद्ध अंक व रंगीत घन कापणे शिका.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/books/ankganit/foundation-math/" className="block">
              <Card className="h-full border-indigo-200 bg-white hover:border-indigo-400 transition">
                <CardContent className="p-3.5 space-y-1.5">
                  <div className="flex items-center justify-between">
                    <Calculator className="h-5 w-5 text-indigo-700" />
                    <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-800">
                      Zero Base
                    </span>
                  </div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    पायाभूत गणित (विभाज्यता लॅब)
                  </h3>
                  <p className="text-[11px] text-slate-600">
                    २ ते ११ कसोट्या व VBODMAS नियम २ सेकंदांत तपासा.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        {/* 4 Quick Section Cards */}
        <div className="grid grid-cols-2 gap-2.5">
          <Link href="/books/ankganit" className="block">
            <Card className="border-slate-200 bg-white hover:border-blue-300 transition">
              <CardContent className="p-3.5 space-y-1">
                <Calculator className="h-5 w-5 text-blue-700" />
                <p className="text-xs font-extrabold text-slate-900">भाग १: अंकगणित</p>
                <p className="text-[11px] text-slate-500">14 Chapters</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/books/buddhimatta" className="block">
            <Card className="border-slate-200 bg-white hover:border-emerald-300 transition">
              <CardContent className="p-3.5 space-y-1">
                <Compass className="h-5 w-5 text-emerald-700" />
                <p className="text-xs font-extrabold text-slate-900">भाग २: बुद्धिमत्ता</p>
                <p className="text-[11px] text-slate-500">10 Chapters</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/books/pyqs" className="block">
            <Card className="border-slate-200 bg-white hover:border-orange-300 transition">
              <CardContent className="p-3.5 space-y-1">
                <Award className="h-5 w-5 text-orange-600" />
                <p className="text-xs font-extrabold text-slate-900">असली भरती PYQs</p>
                <p className="text-[11px] text-slate-500">Police • Talathi • MPSC</p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/practice" className="block">
            <Card className="border-slate-200 bg-white hover:border-violet-300 transition">
              <CardContent className="p-3.5 space-y-1">
                <Zap className="h-5 w-5 text-violet-700" />
                <p className="text-xs font-extrabold text-slate-900">Daily Speed Drill</p>
                <p className="text-[11px] text-slate-500">Timed 5-Q Sprint</p>
              </CardContent>
            </Card>
          </Link>
        </div>

        {/* Upgrade CTA */}
        {!proActive && (
          <Card className="border-2 border-orange-200 bg-gradient-to-r from-orange-50 via-white to-amber-50">
            <CardContent className="p-4 flex items-center justify-between gap-3">
              <div className="min-w-0 space-y-0.5">
                <p className="text-xs font-extrabold text-slate-900">
                  Spardha3D 1-Year Pass • ₹{PRICING_CONFIG.allExamPassPrice}{" "}
                  <span className="text-emerald-700">
                    (Code: ₹{PRICING_CONFIG.allExamDiscountedPrice})
                  </span>
                </p>
                <p className="text-[11px] text-slate-600">
                  365 Days Access • All 24 Topics + Exam-Wise PYQs
                </p>
              </div>
              <Link href="/upgrade" className="shrink-0">
                <Button size="sm" variant="accent">
                  <Crown className="h-3.5 w-3.5" />
                  Unlock
                </Button>
              </Link>
            </CardContent>
          </Card>
        )}
      </div>
    </AppShell>
  );
}
