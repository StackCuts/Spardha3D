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
  Download,
  Sparkles,
  Zap,
} from "lucide-react";
import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage } from "@/lib/i18n";
import { PRICING_CONFIG } from "@/lib/site-config";

export default function LandingPage() {
  const { t } = useLanguage();
  const { isStandalone, promptInstall } = usePwaInstall();

  return (
    <div className="min-h-svh flex flex-col bg-paper text-ink">
      <PublicHeader />

      <main className="flex-1">
        {/* Hero */}
        <section className="bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#1D4ED8] text-white py-11 sm:py-14 px-4">
          <div className="mx-auto max-w-4xl text-center space-y-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-amber-200">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              {t({
                mr: "पोलीस भरती • तलाठी / सरळसेवा (TCS) • MPSC Combine",
                semi: "Police Bharti • Talathi / Saralseva (TCS) • MPSC Combine",
                en: "Police Bharti • Talathi / Saralseva (TCS) • MPSC Combine",
              })}
            </span>

            <h1 className="mx-auto max-w-3xl text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-balance">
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

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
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
                  {t({
                    mr: "3D ठोकळा लॅब पहा",
                    semi: "3D Dice Lab पहा",
                    en: "Open 3D Dice Lab",
                  })}
                </Button>
              </Link>
            </div>

            {!isStandalone && (
              <div className="pt-0.5">
                <button
                  type="button"
                  onClick={() => void promptInstall()}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-white/20 active:scale-[0.97] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5 text-amber-200 shrink-0" />
                  {t({
                    mr: "मोबाईल होम स्क्रीनवर १-क्लिक इन्स्टॉल करा (PWA)",
                    semi: "1-Click Phone Install करा (PWA App)",
                    en: "Install App on Your Phone in 1 Tap (PWA)",
                  })}
                </button>
              </div>
            )}

            {/* Key Numbers */}
            <div className="mx-auto grid max-w-2xl grid-cols-3 gap-2 pt-3 text-center">
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-lg sm:text-xl font-extrabold tabular-nums">
                  {t({ mr: "24 घटक", semi: "24 Topics", en: "24 Topics" })}
                </p>
                <p className="text-[11px] text-blue-100">
                  {t({
                    mr: "14 गणित + 10 बुद्धिमत्ता",
                    semi: "14 Math + 10 Reasoning",
                    en: "14 Math + 10 Reasoning",
                  })}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-lg sm:text-xl font-extrabold tabular-nums">
                  {t({ mr: "2 पद्धती", semi: "2 Methods", en: "2 Methods" })}
                </p>
                <p className="text-[11px] text-blue-100">
                  {t({
                    mr: "बेसिक + 15s ट्रिक",
                    semi: "Basic + 15s Trick",
                    en: "Basic + 15s Trick",
                  })}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-lg sm:text-xl font-extrabold tabular-nums">
                  ₹{PRICING_CONFIG.allExamPassPrice}/Yr
                </p>
                <p className="text-[11px] text-blue-100 tabular-nums">
                  {t({
                    mr: `कोडवर फक्त ₹${PRICING_CONFIG.allExamDiscountedPrice}`,
                    semi: `Coupon वर ₹${PRICING_CONFIG.allExamDiscountedPrice}`,
                    en: `₹${PRICING_CONFIG.allExamDiscountedPrice} with coupon`,
                  })}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Free Starter Cards */}
        <section className="mx-auto max-w-5xl px-4 py-10 space-y-5">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink">
              {t({
                mr: "आधी मोफत वापरून पहा (No Login Required)",
                semi: "Try Free First (No Login Required)",
                en: "Try Free Before You Unlock (No Login Required)",
              })}
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              {t({
                mr: "थेट तुमच्या मोबाईलवर इंटरअ‍ॅक्टिव्ह 3D लॅब आणि सॅम्पल PYQ पेपर तपासा.",
                semi: "Direct तुमच्या मोबाईलवर interactive 3D Lab आणि Sample PYQ Paper तपासा.",
                en: "Test interactive 3D labs and sample official PYQ papers right on your phone.",
              })}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/books/buddhimatta/cubes-dice/" className="block group">
              <Card className="h-full border-emerald-200 transition-[border-color,transform] duration-150 ease-out hover:border-emerald-400 active:scale-[0.99]">
                <CardContent className="p-4 space-y-2">
                  <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    FREE • 3D Lab
                  </span>
                  <h3 className="text-sm font-extrabold text-ink">
                    {t({
                      mr: "ठोकळे व फासे (3D)",
                      semi: "Cubes & Dice (3D)",
                      en: "Cubes & Dice (3D)",
                    })}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {t({
                      mr: "मानक फासा फिरवून पहा आणि रंगीत घन कापण्याचे सूत्र शिका.",
                      semi: "Standard dice rotate करून पहा आणि painted cube shortcut शिका.",
                      en: "Rotate a standard 3D die and visualize painted-cube cutting formulas.",
                    })}
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/books/ankganit/foundation-math/" className="block group">
              <Card className="h-full border-blue-200 transition-[border-color,transform] duration-150 ease-out hover:border-blue-400 active:scale-[0.99]">
                <CardContent className="p-4 space-y-2">
                  <span className="inline-block rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800">
                    FREE • Zero Base
                  </span>
                  <h3 className="text-sm font-extrabold text-ink">
                    {t({
                      mr: "पायाभूत गणित",
                      semi: "Foundation Math",
                      en: "Foundation Math",
                    })}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {t({
                      mr: "२ ते ११ विभाज्यता कसोट्या आणि VBODMAS २ सेकंदांत तपासा.",
                      semi: "2 ते 11 divisibility tests आणि VBODMAS 2 सेकंदांत तपासा.",
                      en: "Master divisibility rules (2 to 11) and VBODMAS traps in seconds.",
                    })}
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/books/pyqs/police-2026-pune" className="block group">
              <Card className="h-full border-orange-200 transition-[border-color,transform] duration-150 ease-out hover:border-orange-400 active:scale-[0.99]">
                <CardContent className="p-4 space-y-2">
                  <span className="inline-block rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-bold text-orange-800">
                    FREE • 50 Qs Official
                  </span>
                  <h3 className="text-sm font-extrabold text-ink">
                    {t({
                      mr: "पुणे पोलीस भरती २०२६",
                      semi: "Pune Police Bharti 2026",
                      en: "Pune Police Bharti 2026",
                    })}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {t({
                      mr: "२२ मार्च २०२६ च्या अधिकृत पेपरमधील ५० गणित + बुद्धिमत्ता प्रश्न ट्रिकसह.",
                      semi: "22 March 2026 च्या official paper मधील 50 Math + Reasoning Qs ट्रिकसह.",
                      en: "50 official Math & Reasoning questions from 22 March 2026 with tricks.",
                    })}
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/books/pyqs/mpsc-2024-sample" className="block group">
              <Card className="h-full border-slate-300 transition-[border-color,transform] duration-150 ease-out hover:border-blue-400 active:scale-[0.99]">
                <CardContent className="p-4 space-y-2">
                  <span className="inline-block rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-bold text-slate-800">
                    FREE • MPSC Demo
                  </span>
                  <h3 className="text-sm font-extrabold text-ink">
                    {t({
                      mr: "MPSC Combine डेमो",
                      semi: "MPSC Combine Demo",
                      en: "MPSC Combine Demo",
                    })}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {t({
                      mr: "काळ-काम LCM, सलग बदल व मालिका प्रश्नांचे डुअल सोल्यूशन.",
                      semi: "Time-Work LCM, successive change व series प्रश्नांचे dual solution.",
                      en: "Dual solutions on Time-Work LCM, successive change, and series.",
                    })}
                  </p>
                </CardContent>
              </Card>
            </Link>
          </div>
        </section>

        {/* 4 Main Library Pillar Summary */}
        <section className="bg-white border-y border-slate-200 py-10 px-4">
          <div className="mx-auto max-w-5xl space-y-5">
            <h2 className="text-center text-2xl font-extrabold tracking-tight text-ink">
              {t({
                mr: "एकाच स्पर्धा 3D पासमध्ये सर्वकाही",
                semi: "Everything Included in One Spardha3D Pass",
                en: "Everything Included in One Spardha3D Pass",
              })}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card>
                <CardContent className="p-5 space-y-1.5">
                  <Calculator className="h-6 w-6 text-brand-action" />
                  <h3 className="font-extrabold text-ink">
                    {t({
                      mr: "भाग १: अंकगणित (14 प्रकरणे)",
                      semi: "Part I: Ankganit (14 Chapters)",
                      en: "Part I: Arithmetic (14 Chapters)",
                    })}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {t({
                      mr: "शून्य पाया (पाढे/कसोट्या), संख्या पद्धती, लसावि-मसावि, टक्केवारी, नफा-तोटा, गुणोत्तर-वयवारी, व्याज, काळ-काम, रेल्वे व क्षेत्रफळ.",
                      semi: "Foundation Math, Number System, LCM-HCF, Percentage, Profit-Loss, Ratio-Ages, Interest, Time-Work, Trains व Mensuration.",
                      en: "Foundation Math, Number System, LCM-HCF, Percentages, Profit & Loss, Ratio, Ages, Interest, Time & Work, Trains, and Mensuration.",
                    })}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5 space-y-1.5">
                  <Compass className="h-6 w-6 text-verified" />
                  <h3 className="font-extrabold text-ink">
                    {t({
                      mr: "भाग २: बुद्धिमत्ता चाचणी (10 प्रकरणे)",
                      semi: "Part II: Buddhimatta (10 Chapters)",
                      en: "Part II: Reasoning (10 Chapters)",
                    })}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {t({
                      mr: "मालिका, कोडिंग, नातेसंबंध, दिशा, घड्याळ-कॅलेंडर, बैठक व्यवस्था, 3D ठोकळे-फासे, आकृत्या मोजणे व वेन आकृत्या.",
                      semi: "Series, Coding, Blood Relations, Directions, Clock-Calendar, Seating, 3D Cubes-Dice, Counting Figures व Venn Diagrams.",
                      en: "Series, Coding-Decoding, Blood Relations, Direction Sense, Clock & Calendar, Seating, 3D Cubes & Dice, Counting Figures, and Venn Diagrams.",
                    })}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5 space-y-1.5">
                  <Award className="h-6 w-6 text-saffron-cta" />
                  <h3 className="font-extrabold text-ink">
                    {t({
                      mr: "असली भरती PYQs + टायमर",
                      semi: "Official Bharti PYQs + Timer",
                      en: "Official Exam PYQs + Timer",
                    })}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {t({
                      mr: "पोलीस भरती, तलाठी/सरळसेवा TCS व MPSC Combine गट-ब/क चे पेपर विभाजन.",
                      semi: "Police Bharti, Talathi/Saralseva TCS आणि MPSC Combine Group B/C चे 12 papers.",
                      en: "12 structured PYQ sets across Police Bharti, Talathi / Saralseva (TCS), and MPSC Combine.",
                    })}
                  </p>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-5 space-y-1.5">
                  <Zap className="h-6 w-6 text-brand" />
                  <h3 className="font-extrabold text-ink">
                    {t({
                      mr: "शॉर्टकट फॉर्म्युला व ट्रिक नोट्स",
                      semi: "Shortcut Formula & Trick Notes",
                      en: "Shortcut Formula & Trick Notes",
                    })}
                  </h3>
                  <p className="text-xs text-ink-muted leading-relaxed">
                    {t({
                      mr: "परीक्षा हॉलमधील वेळ वाचवणाऱ्या १-पेज सूत्र शीट्स आणि सामान्य चुकांची यादी.",
                      semi: "Exam hall मध्ये वेळ वाचवणाऱ्या 1-page formula sheets आणि common traps यादी.",
                      en: "Crisp 1-page formula cheat sheets and common exam-hall trap checklists for fast revision.",
                    })}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Pricing Preview */}
        <section className="mx-auto max-w-3xl px-4 py-10">
          <Card className="border-2 border-brand-action bg-white">
            <CardContent className="p-6 text-center space-y-3">
              <div className="inline-flex items-center gap-1 rounded-full bg-saffron-soft px-3 py-1 text-xs font-extrabold text-orange-800">
                <Crown className="h-3.5 w-3.5 shrink-0" />
                {t({
                  mr: "एक सामान्य पुस्तकापेक्षाही कमी किमतीत ३६५ दिवस अभ्यास!",
                  semi: "एका सामान्य पुस्तकापेक्षाही कमी किमतीत 365 दिवस अभ्यास!",
                  en: "365 Days of Full Access for Less Than a Single Printed Book!",
                })}
              </div>
              <div className="flex items-baseline justify-center gap-2 tabular-nums">
                <span className="text-lg font-bold text-slate-400 line-through">
                  ₹{PRICING_CONFIG.annualRegularPrice}
                </span>
                <span className="text-4xl font-extrabold text-ink">
                  ₹{PRICING_CONFIG.allExamPassPrice}
                </span>
                <span className="text-xs text-ink-muted">
                  / {PRICING_CONFIG.validityDays} Days
                </span>
              </div>
              <p className="text-xs font-bold text-verified tabular-nums">
                {t({
                  mr: `अँबेसेडर कूपन कोडने ₹${PRICING_CONFIG.couponDiscount} सूट — फक्त ₹${PRICING_CONFIG.allExamDiscountedPrice}!`,
                  semi: `Ambassador Coupon Code ने ₹${PRICING_CONFIG.couponDiscount} Off — फक्त ₹${PRICING_CONFIG.allExamDiscountedPrice}!`,
                  en: `Save ₹${PRICING_CONFIG.couponDiscount} with Ambassador Coupon — Pay only ₹${PRICING_CONFIG.allExamDiscountedPrice}!`,
                })}
              </p>
              <ul className="mx-auto max-w-md space-y-1.5 text-left text-xs text-ink-muted pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-verified shrink-0" />
                  {t({
                    mr: "सर्व २४ घटक (१४ अंकगणित + १० बुद्धिमत्ता) व 3D लॅब्स",
                    semi: "सर्व 24 Topics (14 Ankganit + 10 Buddhimatta) व 3D Labs",
                    en: "All 24 chapters (14 Arithmetic + 10 Reasoning) with interactive 3D labs",
                  })}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-verified shrink-0" />
                  {t({
                    mr: "पोलीस भरती + तलाठी TCS + MPSC Combine PYQ संच",
                    semi: "Police Bharti + Talathi TCS + MPSC Combine PYQ vault",
                    en: "Official Police Bharti, Talathi TCS & MPSC Combine PYQ vault",
                  })}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-verified shrink-0" />
                  {t({
                    mr: "एकदाच पेमेंट • ३६५ दिवस वैधता • कोणताही ऑटो-रिन्यूअल नाही",
                    semi: "One-time payment • 365 days validity • No auto-renewal",
                    en: "One-time payment • 365 days validity • Zero auto-renewal",
                  })}
                </li>
              </ul>
              <div className="pt-2">
                <Link href="/upgrade">
                  <Button size="lg" variant="accent" className="w-full sm:w-auto px-8 tabular-nums">
                    {t({
                      mr: `1-Year Pass अनलॉक करा (₹${PRICING_CONFIG.allExamPassPrice})`,
                      semi: `Unlock 1-Year Pass (₹${PRICING_CONFIG.allExamPassPrice})`,
                      en: `Unlock 1-Year Pass (₹${PRICING_CONFIG.allExamPassPrice})`,
                    })}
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
