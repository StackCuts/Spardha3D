"use client";

import Link from "next/link";
import {
  ArrowRight,
  Award,
  Box,
  Calculator,
  CheckCircle2,
  Compass,
  Crown,
  Sparkles,
  Zap,
} from "lucide-react";
import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";
import { PRICING_CONFIG } from "@/lib/site-config";

export default function LandingPage() {
  const { t } = useLanguage();

  return (
    <div className="min-h-dvh flex flex-col bg-slate-50 text-slate-900">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-800 text-white py-12 px-4">
          <div className="mx-auto max-w-4xl text-center space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-300">
              <Sparkles className="h-3.5 w-3.5" />
              पोलीस भरती • तलाठी / सरळसेवा (TCS) • MPSC Combine
            </span>

            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
              {t({
                mr: "अंकगणित व बुद्धिमत्तेची भीती कायमची संपवा — शून्य पाया ते 3D शॉर्टकट!",
                semi: "Ankganit & Buddhimatta from Zero Foundation to 15-sec Exam Tricks",
                en: "Master Ankganit & Reasoning with Interactive 3D & Dual Solutions",
              })}
            </h1>

            <p className="mx-auto max-w-2xl text-sm sm:text-base text-blue-100 leading-relaxed">
              {t({
                mr: "१० वी नंतर गणित सुटलेल्या ग्रामीण व तालुका स्पर्धकांसाठी खास मराठी + English Terms 3D लर्निंग अ‍ॅप. प्रत्येक प्रश्नाचे २ हल: पद्धत १ (शून्य बेसिक) + पद्धत २ (१५-सेकंद ट्रिक).",
                semi: "Built for Maharashtra Police Bharti, Talathi & MPSC aspirants — 24 Topics, 3D Visuals, Basic + Shortcut solutions & Official PYQs.",
                en: "Designed for Maharashtra competitive aspirants: 24 structured chapters, interactive 3D labs, and official PYQ vaults.",
              })}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <Link href="/home">
                <Button size="lg" variant="accent" className="font-extrabold">
                  {t({
                    mr: "मोफत डेमो सुरू करा",
                    semi: "Try Free Starter Now",
                    en: "Start Free Starter",
                  })}
                  <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
              <Link href="/books/buddhimatta/cubes-dice/">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white/30 bg-white/10 text-white hover:bg-white/20"
                >
                  <Box className="h-4 w-4" />
                  3D ठोकळा लॅब पहा
                </Button>
              </Link>
            </div>

            {/* Key Numbers */}
            <div className="mx-auto grid max-w-2xl grid-cols-3 gap-2 pt-4 text-center">
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-lg sm:text-xl font-extrabold">24 Topics</p>
                <p className="text-[11px] text-blue-100">14 गणित + 10 बुद्धिमत्ता</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-lg sm:text-xl font-extrabold">2 Methods</p>
                <p className="text-[11px] text-blue-100">बेसिक + 15s ट्रिक</p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-lg sm:text-xl font-extrabold">₹{PRICING_CONFIG.allExamPassPrice}/Yr</p>
                <p className="text-[11px] text-blue-100">कोडवर फक्त ₹{PRICING_CONFIG.allExamDiscountedPrice}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Free Starter Cards */}
        <section className="mx-auto max-w-5xl px-4 py-10 space-y-5">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-extrabold text-slate-900">
              आधी मोफत वापरून पहा (No Login Required)
            </h2>
            <p className="text-xs sm:text-sm text-slate-600">
              थेट तुमच्या मोबाईलवर इंटरअ‍ॅक्टिव्ह 3D लॅब आणि सॅम्पल PYQ पेपर तपासा.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/books/buddhimatta/cubes-dice/" className="block">
              <Card className="h-full border-emerald-200 hover:shadow-md transition">
                <CardContent className="p-4 space-y-2">
                  <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    FREE • 3D Lab
                  </span>
                  <h3 className="text-sm font-extrabold">ठोकळे व फासे (3D)</h3>
                  <p className="text-xs text-slate-600">
                    मानक फासा फिरवून पहा आणि रंगीत घन कापण्याचे सूत्र शिका.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/books/ankganit/foundation-math/" className="block">
              <Card className="h-full border-indigo-200 hover:shadow-md transition">
                <CardContent className="p-4 space-y-2">
                  <span className="inline-block rounded-full bg-indigo-100 px-2 py-0.5 text-[10px] font-bold text-indigo-800">
                    FREE • Zero Base
                  </span>
                  <h3 className="text-sm font-extrabold">पायाभूत गणित</h3>
                  <p className="text-xs text-slate-600">
                    २ ते ११ विभाज्यता कसोट्या आणि VBODMAS २ सेकंदांत तपासा.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/books/pyqs/police-2026-pune" className="block">
              <Card className="h-full border-amber-200 hover:shadow-md transition">
                <CardContent className="p-4 space-y-2">
                  <span className="inline-block rounded-full bg-amber-100 px-2 py-0.5 text-[10px] font-bold text-amber-800">
                    FREE • 50 Qs Official
                  </span>
                  <h3 className="text-sm font-extrabold">पुणे पोलीस भरती २०२६</h3>
                  <p className="text-xs text-slate-600">
                    २२ मार्च २०२६ च्या अधिकृत पेपरमधील ५० गणित + बुद्धिमत्ता प्रश्न ट्रिकसह.
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/books/pyqs/mpsc-2024-sample" className="block">
              <Card className="h-full border-blue-200 hover:shadow-md transition">
                <CardContent className="p-4 space-y-2">
                  <span className="inline-block rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800">
                    FREE • MPSC Demo
                  </span>
                  <h3 className="text-sm font-extrabold">MPSC Combine डेमो</h3>
                  <p className="text-xs text-slate-600">
                    काळ-काम LCM, सलग बदल व मालिका प्रश्नांचे डुअल सोल्यूशन.
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {/* 4 Main Library Pillar Summary */}
        <section className="bg-white border-y border-slate-200 py-10 px-4">
          <div className="mx-auto max-w-5xl space-y-5">
            <h2 className="text-center text-2xl font-extrabold text-slate-900">
              एकाच स्पर्धा 3D पासमध्ये सर्वकाही
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardContent className="p-5 space-y-1.5">
                  <Calculator className="h-6 w-6 text-blue-700" />
                  <h3 className="font-extrabold">भाग १: अंकगणित (14 प्रकरणे)</h3>
                  <p className="text-xs text-slate-600">
                    शून्य पाया (पाढे/कसोट्या), संख्या पद्धती, लसावि-मसावि, टक्केवारी, नफा-तोटा, गुणोत्तर-वयवारी, व्याज, काळ-काम, रेल्वे व क्षेत्रफळ.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5 space-y-1.5">
                  <Compass className="h-6 w-6 text-emerald-700" />
                  <h3 className="font-extrabold">भाग २: बुद्धिमत्ता चाचणी (10 प्रकरणे)</h3>
                  <p className="text-xs text-slate-600">
                    मालिका, कोडिंग, नातेसंबंध, दिशा, घड्याळ-कॅलेंडर, बैठक व्यवस्था, 3D ठोकळे-फासे, आकृत्या मोजणे व वेन आकृत्या.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5 space-y-1.5">
                  <Award className="h-6 w-6 text-orange-600" />
                  <h3 className="font-extrabold">असली भरती PYQs + टायमर</h3>
                  <p className="text-xs text-slate-600">
                    पोलीस भरती, तलाठी/सरळसेवा TCS व MPSC Combine गट-ब/क चे पेपर विभाजन.
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5 space-y-1.5">
                  <Zap className="h-6 w-6 text-violet-700" />
                  <h3 className="font-extrabold">शॉर्टकट फॉर्म्युला व ट्रिक नोट्स</h3>
                  <p className="text-xs text-slate-600">
                    परीक्षा हॉलमधील वेळ वाचवणाऱ्या १-पेज सूत्र शीट्स आणि सामान्य चुकांची यादी.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="mx-auto max-w-3xl px-4 py-10">
          <Card className="border-2 border-blue-600 bg-white shadow-sm">
            <CardContent className="p-6 text-center space-y-3">
              <div className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-3 py-1 text-xs font-extrabold text-orange-800">
                <Crown className="h-3.5 w-3.5" />
                एक सामान्य पुस्तकापेक्षाही कमी किमतीत ३६५ दिवस अभ्यास!
              </div>
              <div className="flex items-baseline justify-center gap-2">
                <span className="text-lg font-bold text-slate-400 line-through">
                  ₹{PRICING_CONFIG.annualRegularPrice}
                </span>
                <span className="text-4xl font-extrabold text-slate-900">
                  ₹{PRICING_CONFIG.allExamPassPrice}
                </span>
                <span className="text-xs text-slate-500">
                  / {PRICING_CONFIG.validityDays} Days
                </span>
              </div>
              <p className="text-xs font-bold text-emerald-700">
                अँबेसेडर कूपन कोडने ₹{PRICING_CONFIG.couponDiscount} सूट — फक्त ₹
                {PRICING_CONFIG.allExamDiscountedPrice}!
              </p>
              <ul className="mx-auto max-w-md space-y-1.5 text-left text-xs text-slate-600 pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  सर्व २४ घटक (१४ अंकगणित + १० बुद्धिमत्ता) व 3D लॅब्स
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  पोलीस भरती + तलाठी TCS + MPSC Combine PYQ संच
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                  एकदाच पेमेंट • ३६५ दिवस वैधता • कोणताही ऑटो-रिन्यूअल नाही
                </li>
              </ul>
              <div className="pt-2">
                <Link href="/upgrade">
                  <Button size="lg" variant="accent" className="w-full sm:w-auto px-8">
                    1-Year Pass अनलॉक करा (₹{PRICING_CONFIG.allExamPassPrice})
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
