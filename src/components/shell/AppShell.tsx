"use client";

import React, { useSyncExternalStore } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowRight,
  BookOpen,
  ChevronLeft,
  ClipboardCheck,
  Crown,
  Home,
  Lock,
  Sparkles,
  User,
  WifiOff,
} from "lucide-react";
import { LanguageSwitcher } from "@/components/shell/LanguageSwitcher";
import { usePwaInstall } from "@/components/pwa/PwaRegistrar";
import { SpardhaLogo } from "@/components/ui/SpardhaLogo";
import { Card, CardContent } from "@/components/ui/card";
import { getRouteLockStatus } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { useProgress } from "@/lib/progress-store";
import { PRICING_CONFIG } from "@/lib/site-config";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
  hideBottomNav?: boolean;
  title?: string;
  backHref?: string;
}

const emptySubscribe = () => () => {};

export function AppShell({
  children,
  hideBottomNav = false,
  title,
  backHref,
}: AppShellProps) {
  const pathname = usePathname();
  const { t } = useLanguage();
  const { isOnline } = usePwaInstall();
  const { stage } = useDemoState();
  const { authReady, isAdmin } = useAuth();
  const { lastStudyDate } = useProgress();
  const proActive = stage === "paid_pro" || isAdmin;
  const effectiveStage = proActive ? "paid_pro" : stage;
  const lockStatus = getRouteLockStatus(pathname, effectiveStage);
  const isClient = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  let studyPendingToday = false;
  if (isClient && effectiveStage !== "trial_expired") {
    const d = new Date();
    const today = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
    studyPendingToday = lastStudyDate !== today;
  }

  const navItems = [
    {
      href: "/home",
      label: t({ mr: "होम", semi: "Home", en: "Home" }),
      icon: Home,
      active: pathname.startsWith("/home") || pathname === "/learn" || pathname === "/learn/",
      showDot: false,
    },
    {
      href: "/books",
      label: t({ mr: "पुस्तके", semi: "Books", en: "Books" }),
      icon: BookOpen,
      active: pathname.startsWith("/books") || pathname.startsWith("/learn/demo"),
      showDot: false,
    },
    {
      href: "/practice",
      label: t({ mr: "सराव", semi: "Practice", en: "Practice" }),
      icon: ClipboardCheck,
      active: pathname.startsWith("/practice"),
      showDot: studyPendingToday && !pathname.startsWith("/practice"),
    },
    {
      href: "/profile",
      label: t({ mr: "प्रोफाइल", semi: "Profile", en: "Profile" }),
      icon: User,
      active: pathname.startsWith("/profile") || pathname.startsWith("/upgrade"),
      showDot: false,
    },
  ];

  const activeIndex = navItems.findIndex((item) => item.active);

  return (
    <div className="min-h-dvh bg-slate-100/70 text-slate-900 flex flex-col">
      {/* Native App Top Sticky Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-xl items-center justify-between gap-2 px-3.5">
          <div className="flex items-center gap-2 min-w-0">
            {backHref ? (
              <Link
                href={backHref}
                aria-label="Go back"
                className="inline-flex h-9 shrink-0 items-center gap-1 rounded-xl border border-slate-200 bg-slate-50 px-2.5 text-xs font-bold text-slate-700 hover:bg-slate-100 active:scale-[0.97] transition-transform touch-manipulation notranslate"
                translate="no"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Back</span>
              </Link>
            ) : (
              <Link
                href="/home"
                className="flex items-center gap-2 shrink-0 rounded-lg active:scale-[0.97] transition-transform touch-manipulation"
                aria-label="Spardha3D Home"
              >
                <SpardhaLogo className="h-8 w-8" />
              </Link>
            )}
            <span className="truncate text-sm font-extrabold tracking-tight text-slate-900 notranslate" translate="no">
              {title || "Spardha3D"}
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <LanguageSwitcher compact />
            {!authReady ? (
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-[72px] rounded-full border border-slate-200 bg-slate-100/80 animate-pulse"
              />
            ) : proActive ? (
              <Link
                href="/profile"
                aria-label={isAdmin ? "Admin Active" : "Pro Active"}
                className="inline-flex h-9 items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 text-[11px] font-bold text-emerald-800 whitespace-nowrap hover:bg-emerald-100 active:scale-[0.97] transition-[background-color,transform] touch-manipulation"
              >
                <Crown className="h-3.5 w-3.5 text-emerald-700 shrink-0" />
                <span>{isAdmin ? "ADMIN" : "PRO"}</span>
              </Link>
            ) : (
              <Link
                href="/upgrade"
                aria-label="Unlock 1-Year Pass"
                className="inline-flex h-9 items-center gap-1 rounded-full border border-orange-200 bg-saffron-soft px-2.5 text-[11px] font-bold text-saffron-hover whitespace-nowrap hover:bg-orange-100 active:scale-[0.97] transition-[background-color,transform] touch-manipulation"
              >
                <Crown className="h-3.5 w-3.5 text-saffron-cta shrink-0" />
                <span>{t({ mr: "अनलॉक", semi: "Unlock", en: "Unlock" })}</span>
              </Link>
            )}
          </div>
        </div>
        {!isOnline && (
          <div
            role="status"
            aria-live="polite"
            className="border-t border-amber-200/80 bg-amber-50 px-3.5 py-1.5 text-center text-[11px] font-semibold text-amber-900"
          >
            <span className="inline-flex items-center justify-center gap-1.5">
              <WifiOff className="h-3.5 w-3.5 shrink-0 text-amber-700" />
              <span>
                {t({
                  mr: "इंटरनेट बंद आहे — प्रगती सेव्ह व लॉगिनसाठी ऑनलाइन या.",
                  semi: "No internet — Sync आणि Login साठी ऑनलाइन कनेक्शन आवश्यक आहे.",
                  en: "You are offline — connect to the internet to sync progress or sign in.",
                })}
              </span>
            </span>
          </div>
        )}
      </header>

      {/* Focused Mobile App Canvas */}
      <main
        className={cn(
          "mx-auto w-full max-w-xl flex-1 bg-slate-50/60",
          !hideBottomNav && "pb-28"
        )}
      >
        {lockStatus.locked ? (
          <div className="p-4 pt-6">
            <Card className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-none">
              <div className="bg-gradient-to-br from-[#172554] via-[#1E3A8A] to-[#1D4ED8] p-5 text-white space-y-2">
                <div className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
                  <Lock className="h-3 w-3 text-orange-300" />
                  <span>Spardha3D 1-Year All-Exam Pass</span>
                </div>
                <h1 className="text-lg font-extrabold leading-snug">
                  {lockStatus.kind === "pyq"
                    ? t({
                        mr: "असली भरती PYQ प्रश्नपत्रिका All-Exam Pass मध्ये अनलॉक होतात",
                        semi: "Official Bharti & MPSC PYQs Pro Pass मध्ये उपलब्ध आहेत",
                        en: "Unlock Official Police Bharti, Talathi & MPSC PYQs with Pro Pass",
                      })
                    : t({
                        mr: "हा घटक Spardha3D All-Exam Pass मध्ये अनलॉक होतो",
                        semi: "हा Topic Spardha3D All-Exam Pass मध्ये अनलॉक होतो",
                        en: "Unlock All 24 Chapters with Spardha3D All-Exam Pass",
                      })}
                </h1>
                <p className="text-xs text-blue-100 leading-relaxed">
                  {t({
                    mr: "पायाभूत गणित (Ch. 1), 3D ठोकळे व फासे आणि सॅम्पल PYQ पेपर्स कायमचे मोफत आहेत!",
                    semi: "Foundation Math, 3D Cubes & Dice आणि Sample PYQ पेपर्स कायमचे मोफत आहेत!",
                    en: "Foundation Math, 3D Cubes & Dice, and Sample PYQ sets remain forever free.",
                  })}
                </p>
              </div>

              <CardContent className="p-5 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/80 p-3.5">
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="text-sm font-bold text-slate-500 line-through">
                      ₹{PRICING_CONFIG.annualRegularPrice}
                    </span>
                    <span className="text-2xl font-extrabold text-slate-900">
                      ₹{PRICING_CONFIG.allExamPassPrice}
                    </span>
                    <span className="text-xs font-semibold text-slate-700">
                      /{" "}
                      {t({
                        mr: `${PRICING_CONFIG.validityDays} दिवस`,
                        semi: `${PRICING_CONFIG.validityDays} Days`,
                        en: `${PRICING_CONFIG.validityDays} Days`,
                      })}
                    </span>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-700 px-2.5 py-0.5 text-[10px] font-bold text-white tabular-nums">
                    <Sparkles className="h-3 w-3" />
                    {t({
                      mr: `थेट ₹${PRICING_CONFIG.annualRegularPrice - PRICING_CONFIG.allExamPassPrice} बचत`,
                      semi: `Save ₹${PRICING_CONFIG.annualRegularPrice - PRICING_CONFIG.allExamPassPrice}`,
                      en: `Save ₹${PRICING_CONFIG.annualRegularPrice - PRICING_CONFIG.allExamPassPrice}`,
                    })}
                  </span>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row">
                  <Link
                    href="/upgrade"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-saffron-cta px-5 text-sm font-bold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-saffron-hover active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 touch-manipulation"
                  >
                    <Crown className="h-4 w-4 shrink-0" />
                    <span className="tabular-nums">
                      {t({
                        mr: `ऑल-एक्झाम पास घ्या (₹${PRICING_CONFIG.allExamPassPrice})`,
                        semi: `Unlock 1-Year Pass (₹${PRICING_CONFIG.allExamPassPrice})`,
                        en: `Unlock 1-Year Pass (₹${PRICING_CONFIG.allExamPassPrice})`,
                      })}
                    </span>
                    <ArrowRight className="h-4 w-4 shrink-0" />
                  </Link>
                  <Link
                    href="/books"
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 text-sm font-semibold text-slate-900 transition-[background-color,transform] duration-150 ease-out hover:bg-slate-50 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 touch-manipulation sm:w-auto"
                  >
                    {t({
                      mr: "मोफत डेमो व सॅम्पल PYQ पहा",
                      semi: "Free Starter & PYQs",
                      en: "Try Free Starter",
                    })}
                  </Link>
                </div>
              </CardContent>
            </Card>
          </div>
        ) : (
          children
        )}
      </main>

      {/* Floating Rounded App Dock with Sliding Top Indicator */}
      {!hideBottomNav && (
        <div className="pointer-events-none fixed bottom-0 inset-x-0 z-40 px-3 pb-[max(0.5rem,env(safe-area-inset-bottom))]">
          <nav
            aria-label="App Navigation"
            className="pointer-events-auto relative mx-auto grid h-[66px] max-w-xl grid-cols-4 rounded-2xl border border-slate-200/90 bg-white/95 px-1 backdrop-blur-md shadow-[0_8px_28px_rgba(15,23,42,0.10)]"
          >
            {activeIndex >= 0 && (
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1 right-1"
              >
                <div
                  className="flex w-1/4 justify-center transition-transform duration-300 ease-out"
                  style={{ transform: `translateX(${activeIndex * 100}%)` }}
                >
                  <span className="h-[3px] w-10 rounded-b-full bg-brand-action" />
                </div>
              </div>
            )}

            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={item.active ? "page" : undefined}
                  className={cn(
                    "relative flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] font-semibold tracking-tight transition-all duration-200 active:scale-95 select-none touch-manipulation",
                    item.active
                      ? "text-brand-action"
                      : "text-slate-600 hover:text-slate-900"
                  )}
                >
                  <div
                    className={cn(
                      "relative flex h-7 w-11 items-center justify-center rounded-full transition-all duration-200",
                      item.active && "bg-brand-soft text-brand-action scale-105"
                    )}
                  >
                    <Icon
                      className={cn(
                        "h-[20px] w-[20px] transition-all duration-200",
                        item.active
                          ? "stroke-[2.3] fill-blue-600/15"
                          : "stroke-[1.9]"
                      )}
                    />
                    {item.showDot && (
                      <span
                        aria-hidden="true"
                        className="absolute right-1.5 top-0.5 h-2 w-2 rounded-full bg-saffron ring-2 ring-white"
                      />
                    )}
                  </div>
                  <span
                    className={cn(
                      "whitespace-nowrap leading-none",
                      item.active ? "font-bold text-brand-action" : "font-medium"
                    )}
                  >
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}
