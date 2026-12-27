"use client";

import Link from "next/link";
import {
  ArrowRight,
  Box,
  CheckCircle2,
  Crown,
  Download,
  Sparkles,
} from "lucide-react";
import { BookCover } from "@/components/books/BookCover";
import { PublicHeader } from "@/components/shell/PublicHeader";
import { PublicFooter } from "@/components/shell/PublicFooter";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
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
                mr: "अंकगणित व बुद्धिमत्तेची भीती कायमची संपवा — आता खऱ्या पुस्तकासारख्या 3D अ‍ॅपमध्ये!",
                semi: "Ankganit & Buddhimatta from Zero Foundation to 15-sec Exam Tricks",
                en: "Master Ankganit & Reasoning with Interactive 3D Books & Dual Solutions",
              })}
            </h1>

            <p className="mx-auto max-w-2xl text-sm sm:text-base text-blue-100 leading-relaxed">
              {t({
                mr: "१० वी नंतर गणित सुटलेल्या ग्रामीण व तालुका स्पर्धकांसाठी खास मराठी + English Terms 3D पुस्तके. पानासारखे उलटून शिका: पद्धत १ (शून्य बेसिक) + पद्धत २ (१५-सेकंद ट्रिक).",
                semi: "Built for Maharashtra Police Bharti, Talathi & MPSC aspirants — 4 Interactive Study Books, 3D Visuals, Basic + 15s Tricks & Official PYQs.",
                en: "Designed for Maharashtra competitive aspirants: 4 structured hardcover digital books, interactive 3D labs, and official PYQ papers.",
              })}
            </p>

            {/* Valid Direct Link CTAs (Zero Nested <Link><Button>) */}
            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <Link
                href="/home"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-saffron-cta px-6 text-base font-extrabold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-saffron-hover active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-brand touch-manipulation"
              >
                {t({
                  mr: "मोफत अभ्यास टेबल उघडा",
                  semi: "Try Free Starter Now",
                  en: "Open Free Study Desk",
                })}
                <ArrowRight className="h-4 w-4 shrink-0" />
              </Link>
              <Link
                href="/books/buddhimatta/cubes-dice/"
                className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-white/30 bg-white/10 px-6 text-base font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-white/20 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white touch-manipulation"
              >
                <Box className="h-4 w-4 shrink-0" />
                {t({
                  mr: "3D ठोकळा पुस्तक पहा",
                  semi: "3D Dice Book पहा",
                  en: "Open 3D Dice Book",
                })}
              </Link>
            </div>

            {!isStandalone && (
              <div className="pt-0.5">
                <button
                  type="button"
                  onClick={() => void promptInstall()}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-white/20 active:scale-[0.97] cursor-pointer touch-manipulation"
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
                  {t({ mr: "४ पुस्तके", semi: "4 Books", en: "4 Books" })}
                </p>
                <p className="text-[11px] text-blue-100">
                  {t({
                    mr: "24 धडे + 12 PYQs",
                    semi: "24 Ch. + 12 PYQs",
                    en: "24 Ch. + 12 PYQs",
                  })}
                </p>
              </div>
              <div className="rounded-xl bg-white/10 p-3">
                <p className="text-lg sm:text-xl font-extrabold tabular-nums">
                  {t({ mr: "२ पद्धती", semi: "2 Methods", en: "2 Methods" })}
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
                    mr: `मूळ ₹${PRICING_CONFIG.annualRegularPrice} • ३६५ दिवस`,
                    semi: `Regular ₹${PRICING_CONFIG.annualRegularPrice} • 365d`,
                    en: `Regular ₹${PRICING_CONFIG.annualRegularPrice} • 365d`,
                  })}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 4 Hardcover Study Books Showcase */}
        <section className="border-b border-book-edge bg-book-shelf/75 py-10 px-4">
          <div className="mx-auto max-w-4xl space-y-5">
            <div className="text-center space-y-1">
              <h2 className="text-2xl font-extrabold tracking-tight text-ink">
                {t({
                  mr: "तुमच्या मोबाईलमधील ४ संपूर्ण स्पर्धा पुस्तके",
                  semi: "Your 4 Complete Hardcover Study Books",
                  en: "4 Complete Interactive Study Books in Your Pocket",
                })}
              </h2>
              <p className="text-xs sm:text-sm text-ink-muted">
                {t({
                  mr: "कोणत्याही पुस्तकावर टॅप करून मोफत धडे व असली प्रश्नपत्रिका आत्ताच उघडून पहा (लॉगिन नको).",
                  semi: "Tap any book cover below to try free starter chapters & official PYQ papers (No Login Required).",
                  en: "Tap any book cover below to explore free chapters and official exam papers instantly.",
                })}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-4">
              <BookCover
                href="/books/ankganit"
                coverImageSrc="/covers/ankganit-cover.webp"
                coverImageAlt={t({
                  mr: "अंकगणित पुस्तक कव्हर",
                  semi: "Ankganit Book Cover",
                  en: "Arithmetic Book Cover",
                })}
                volumeBadge={t({ mr: "पुस्तक १", semi: "Book 1", en: "Book 1" })}
                statusBadge={t({ mr: "धडा १ मोफत", semi: "Ch.1 Free", en: "Ch.1 Free" })}
                title={t({ mr: "अंकगणित", semi: "अंकगणित", en: "Arithmetic" })}
                subtitle={t({
                  mr: "१४ धडे • शून्य पाया + १५s शॉर्टकट व 3D आकृत्या",
                  semi: "14 Chapters • Zero Base + 15s Tricks",
                  en: "14 Chapters • Zero Base + 15s Shortcuts",
                })}
                metaText={t({ mr: "१४ धडे", semi: "14 Ch.", en: "14 Ch." })}
                ctaLabel={t({ mr: "उघडा", semi: "Open", en: "Open" })}
                theme="cobalt"
              />

              <BookCover
                href="/books/buddhimatta"
                coverImageSrc="/covers/buddhimatta-cover.webp"
                coverImageAlt={t({
                  mr: "बुद्धिमत्ता पुस्तक कव्हर",
                  semi: "Buddhimatta Book Cover",
                  en: "Reasoning Book Cover",
                })}
                volumeBadge={t({ mr: "पुस्तक २", semi: "Book 2", en: "Book 2" })}
                statusBadge={t({ mr: "फासा मोफत", semi: "Dice Free", en: "Dice Free" })}
                title={t({ mr: "बुद्धिमत्ता", semi: "बुद्धिमत्ता (3D)", en: "Reasoning" })}
                subtitle={t({
                  mr: "१० धडे • पासे, घड्याळ, दिशा, नाते व वेन 3D",
                  semi: "10 Chapters • 3D Dice, Clock & Puzzles",
                  en: "10 Chapters • 3D Dice, Clock & Puzzles",
                })}
                metaText={t({ mr: "१० धडे", semi: "10 Ch.", en: "10 Ch." })}
                ctaLabel={t({ mr: "उघडा", semi: "Open", en: "Open" })}
                theme="emerald"
              />

              <BookCover
                href="/books/pyqs"
                coverImageSrc="/covers/pyqs-cover.webp"
                coverImageAlt={t({
                  mr: "असली PYQ पेपर्स कव्हर",
                  semi: "Official PYQ Book Cover",
                  en: "Official PYQ Book Cover",
                })}
                volumeBadge={t({ mr: "पुस्तक ३", semi: "Book 3", en: "Book 3" })}
                statusBadge={t({ mr: "३ मोफत", semi: "3 Free", en: "3 Free" })}
                title={t({ mr: "असली PYQ पेपर्स", semi: "असली PYQ पेपर्स", en: "Official PYQs" })}
                subtitle={t({
                  mr: "पोलीस भरती, तलाठी TCS व MPSC पेपर्स + टायमर",
                  semi: "Police, Talathi & MPSC Papers + Timer",
                  en: "Police, Talathi & MPSC Papers + Timer",
                })}
                metaText={t({ mr: "१२ पेपर्स", semi: "12 Sets", en: "12 Sets" })}
                ctaLabel={t({ mr: "उघडा", semi: "Open", en: "Open" })}
                theme="saffron"
              />

              <BookCover
                href="/books/notes/ankganit"
                coverImageSrc="/covers/notes-cover.webp"
                coverImageAlt={t({
                  mr: "शॉर्टकट सूत्रे कव्हर",
                  semi: "Formula Book Cover",
                  en: "Formula Book Cover",
                })}
                volumeBadge={t({ mr: "पुस्तक ४", semi: "Book 4", en: "Book 4" })}
                statusBadge={t({ mr: "२ मोफत", semi: "2 Free", en: "2 Free" })}
                title={t({ mr: "शॉर्टकट सूत्रे", semi: "शॉर्टकट सूत्रे", en: "Formula Book" })}
                subtitle={t({
                  mr: "२-मिनिट झटपट रिव्हिजन सूत्रे व सामान्य चुका",
                  semi: "1-Page Formula Sheets & Exam Traps",
                  en: "1-Page Cheat Sheets & Exam Traps",
                })}
                metaText={t({ mr: "२४ पाने", semi: "24 Sheets", en: "24 Sheets" })}
                ctaLabel={t({ mr: "उघडा", semi: "Open", en: "Open" })}
                theme="indigo"
              />
            </div>
          </div>
        </section>

        {/* Free Sample Pages Direct Opener */}
        <section className="mx-auto max-w-5xl px-4 py-10 space-y-5">
          <div className="text-center space-y-1">
            <h2 className="text-2xl font-extrabold tracking-tight text-ink">
              {t({
                mr: "१ टॅपमध्ये मोफत सॅम्पल पाने उघडून पहा",
                semi: "Try Free Pages Instantly (No Login Required)",
                en: "Open Free Sample Pages in 1 Tap (No Login Required)",
              })}
            </h2>
            <p className="text-xs sm:text-sm text-ink-muted">
              {t({
                mr: "खऱ्या पुस्तकासारखी पाने उलटून 3D आकृती, १५s ट्रिक आणि असली पेपर स्वतः अनुभवा.",
                semi: "Flip through real book pages, rotate 3D models, and solve official PYQs right now.",
                en: "Turn real book pages, rotate 3D models, and test official PYQs on your phone.",
              })}
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Link href="/books/buddhimatta/cubes-dice/" className="block group">
              <Card className="h-full border-book-edge bg-book-paper transition-[border-color,transform] duration-150 ease-out hover:border-emerald-400 active:scale-[0.99]">
                <CardContent className="p-4 space-y-2">
                  <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
                    FREE • 3D Book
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
                      mr: "मानक फासा फिरवून पहा आणि रंगीत घन कापण्याचे सूत्र ५ पानांत शिका.",
                      semi: "Standard dice rotate करून पहा आणि painted cube shortcut शिका.",
                      en: "Rotate a standard 3D die and visualize painted-cube cutting formulas.",
                    })}
                  </p>
                </CardContent>
              </Card>
            </Link>

            <Link href="/books/ankganit/foundation-math/" className="block group">
              <Card className="h-full border-book-edge bg-book-paper transition-[border-color,transform] duration-150 ease-out hover:border-blue-400 active:scale-[0.99]">
                <CardContent className="p-4 space-y-2">
                  <span className="inline-block rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800">
                    FREE • Zero Base
                  </span>
                  <h3 className="text-sm font-extrabold text-ink">
                    {t({
                      mr: "पायाभूत गणित (धडा ०१)",
                      semi: "Foundation Math (Ch. 01)",
                      en: "Foundation Math (Ch. 01)",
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
              <Card className="h-full border-book-edge bg-book-paper transition-[border-color,transform] duration-150 ease-out hover:border-orange-400 active:scale-[0.99]">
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
              <Card className="h-full border-book-edge bg-book-paper transition-[border-color,transform] duration-150 ease-out hover:border-blue-400 active:scale-[0.99]">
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

        {/* Pricing Preview */}
        <section className="mx-auto max-w-3xl px-4 pb-12 pt-2">
          <div className="book-page-sheet overflow-hidden">
            <div
              aria-hidden="true"
              className="book-spine-groove pointer-events-none absolute inset-y-0 left-0 z-10 w-3.5"
            />
            <div className="p-6 pl-7 text-center space-y-3">
              <div className="inline-flex items-center gap-1 rounded-full border border-orange-200 bg-saffron-soft px-3 py-1 text-xs font-extrabold text-saffron-hover">
                <Crown className="h-3.5 w-3.5 shrink-0" />
                {t({
                  mr: "एका छापील पुस्तकापेक्षाही कमी किमतीत संपूर्ण ४ पुस्तके — ३६५ दिवस!",
                  semi: "एका छापील पुस्तकापेक्षाही कमी किमतीत संपूर्ण 4 पुस्तके — 365 दिवस!",
                  en: "All 4 Interactive Study Books for 365 Days — Less Than One Printed Book!",
                })}
              </div>
              <div className="flex items-baseline justify-center gap-2 tabular-nums">
                <span className="text-lg font-bold text-slate-400 line-through">
                  ₹{PRICING_CONFIG.annualRegularPrice}
                </span>
                <span className="text-4xl font-extrabold text-ink">
                  ₹{PRICING_CONFIG.allExamPassPrice}
                </span>
                <span className="text-xs font-semibold text-ink-muted">
                  / {PRICING_CONFIG.validityDays} Days
                </span>
              </div>
              <p className="text-xs font-bold text-verified tabular-nums">
                {t({
                  mr: `थेट ₹${PRICING_CONFIG.annualRegularPrice - PRICING_CONFIG.allExamPassPrice} लॉन्च बचत • कोणतेही ऑटो-कटिंग नाही!`,
                  semi: `थेट ₹${PRICING_CONFIG.annualRegularPrice - PRICING_CONFIG.allExamPassPrice} Launch Savings • Zero Auto-Renewal!`,
                  en: `Save ₹${PRICING_CONFIG.annualRegularPrice - PRICING_CONFIG.allExamPassPrice} Instantly • One-Time Payment, Zero Auto-Renewal!`,
                })}
              </p>
              <ul className="mx-auto max-w-md space-y-1.5 text-left text-xs text-ink-muted pt-2">
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-verified shrink-0" />
                  {t({
                    mr: "पुस्तक १ व २: सर्व २४ धडे (१४ अंकगणित + १० बुद्धिमत्ता) ५-पन्नी 3D स्वरूपात",
                    semi: "Books 1 & 2: All 24 Chapters (14 Math + 10 Reasoning) with 3D Labs",
                    en: "Books 1 & 2: All 24 chapters (14 Arithmetic + 10 Reasoning) with 3D labs",
                  })}
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-verified shrink-0" />
                  {t({
                    mr: "पुस्तक ३ व ४: १२ असली भरती व MPSC PYQ पेपर्स + २४ शॉर्टकट सूत्र पाने",
                    semi: "Books 3 & 4: 12 Official PYQ Papers + 24 1-Page Formula Sheets",
                    en: "Books 3 & 4: 12 Official PYQ Papers + 24 1-Page Formula Sheets",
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
                <Link
                  href="/upgrade"
                  className="inline-flex h-12 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-saffron-cta px-8 text-base font-extrabold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-saffron-hover active:scale-[0.98] tabular-nums touch-manipulation"
                >
                  <Crown className="h-4 w-4 shrink-0" />
                  {t({
                    mr: `संपूर्ण ४ पुस्तके अनलॉक करा (₹${PRICING_CONFIG.allExamPassPrice})`,
                    semi: `Unlock All 4 Books (₹${PRICING_CONFIG.allExamPassPrice})`,
                    en: `Unlock All 4 Books (₹${PRICING_CONFIG.allExamPassPrice})`,
                  })}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <PublicFooter />
    </div>
  );
}
