"use client";

import Link from "next/link";
import { ArrowRight, Crown, FileCheck2, Lock, Play, Sparkles } from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { isChapterFree, isChapterUnlocked, isProUser } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import { SPARDHA_BOOKS, type BookId } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { type LiveChapterId, useProgress } from "@/lib/progress-store";
import { PRICING_CONFIG } from "@/lib/site-config";

function toStoreChapterId(id: string): LiveChapterId {
  return (id === "coordinate-geometry" ? "coordinate" : id) as LiveChapterId;
}

export function BookChaptersView({ bookId }: { bookId: BookId }) {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const { isAdmin } = useAuth();
  const { getChapterSummary } = useProgress();
  const book = SPARDHA_BOOKS.find((b) => b.id === bookId) ?? SPARDHA_BOOKS[0];
  const proActive = isProUser(stage) || isAdmin;
  const effectiveStage = proActive ? "paid_pro" : stage;
  const bannerGradient =
    bookId === "ankganit"
      ? "from-[#172554] via-[#1E3A8A] to-[#1D4ED8]"
      : "from-[#064E3B] via-[#047857] to-[#0D9488]";

  const totalModules = book.chapters.reduce(
    (acc, ch) => acc + ch.topicsCount,
    0
  );
  const completedModules = book.chapters.reduce((acc, ch) => {
    return acc + getChapterSummary(toStoreChapterId(ch.id)).completedCount;
  }, 0);
  const bookPercent =
    totalModules > 0 ? Math.round((completedModules / totalModules) * 100) : 0;

  return (
    <AppShell backHref="/books" title={book.shortTitle}>
      <div className="space-y-4 p-4">
        {/* Book Banner with Live Book-Level Progress */}
        <div
          className={`rounded-2xl bg-gradient-to-br ${bannerGradient} p-5 text-white space-y-3`}
        >
          <div>
            <span className="inline-block rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
              {t(book.partLabel)}
            </span>
            <h1 className="mt-1.5 text-xl font-extrabold">{t(book.title)}</h1>
            <p className="mt-1 text-xs text-white/85">{t(book.description)}</p>
          </div>

          <div className="space-y-1.5 pt-1">
            <div className="flex items-center justify-between text-[11px] font-bold text-white/90 tabular-nums">
              <span>
                {completedModules}/{totalModules}{" "}
                {t({
                  mr: "मॉड्यूल्स पूर्ण",
                  semi: "Modules Done",
                  en: "Modules Completed",
                })}
              </span>
              <span>{bookPercent}%</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-white/20">
              <div
                className="h-full rounded-full bg-white transition-all"
                style={{
                  width: `${completedModules > 0 ? Math.max(8, bookPercent) : 0}%`,
                }}
              />
            </div>
          </div>
        </div>

        {/* Book-Specific High-Probability Exam Notes Entry */}
        <Link href={`/books/notes/${bookId}`} className="block group touch-manipulation">
          <Card className="rounded-2xl border border-blue-200 bg-brand-soft/60 shadow-none transition-colors hover:border-blue-300 hover:bg-brand-soft">
            <CardContent className="flex items-center justify-between gap-3 p-3.5">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-brand">
                  <FileCheck2 className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-extrabold leading-snug text-slate-900 tabular-nums">
                    {t({
                      mr: `${book.shortTitle} शॉर्टकट नोट्स (${book.chapters.length} प्रकरणे)`,
                      semi: `${book.shortTitle} Shortcut Notes (${book.chapters.length} Ch.)`,
                      en: `${bookId === "ankganit" ? "Arithmetic" : "Reasoning"} Shortcut Notes (${book.chapters.length} Ch.)`,
                    })}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-slate-600">
                    {t({
                      mr: "१-पेज फॉर्म्युला चार्ट, शॉर्टकट ट्रिक्स, सामान्य चुका व उदाहरणे",
                      semi: "1-Page Formula Charts, 15-sec Tricks & Mistake Traps",
                      en: "1-Page Shortcut Sheets, Common Traps & Solved Sums",
                    })}
                  </p>
                </div>
              </div>
              <span className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl bg-brand-action px-3 py-1.5 text-[11px] font-bold text-white transition-[background-color,transform] duration-150 group-hover:bg-brand active:scale-[0.97]">
                {t({ mr: "नोट्स", semi: "Notes", en: "Notes" })}
                <ArrowRight className="h-3 w-3 shrink-0" />
              </span>
            </CardContent>
          </Card>
        </Link>

        {/* Chapter List (Starter Chapters Free Forever, Rest Pro Pass) */}
        {!proActive && (
          <div className="flex flex-col gap-2.5 rounded-2xl border border-amber-200 bg-amber-50/90 px-3.5 py-3 text-xs sm:flex-row sm:items-center sm:justify-between">
            <span className="font-semibold leading-relaxed text-amber-950 tabular-nums">
              {t({
                mr: `पहिला डेमो घटक कायमचा मोफत • सर्व ${book.chapters.length} प्रकरणे ₹${PRICING_CONFIG.allExamPassPrice} मध्ये अनलॉक करा.`,
                semi: `Free Demo Topic कायमचा मोफत • सर्व ${book.chapters.length} Chapters ₹${PRICING_CONFIG.allExamPassPrice} मध्ये अनलॉक करा.`,
                en: `Free Starter Topic forever free • Unlock all ${book.chapters.length} chapters for ₹${PRICING_CONFIG.allExamPassPrice}.`,
              })}
            </span>
            <Link
              href="/upgrade"
              className="inline-flex min-h-9 shrink-0 items-center justify-center gap-1.5 rounded-xl bg-saffron-cta px-3.5 text-xs font-bold text-white transition-[background-color,transform] duration-150 hover:bg-saffron-hover active:scale-[0.97] touch-manipulation"
            >
              <Crown className="h-3.5 w-3.5 shrink-0" />
              <span>{t({ mr: "अनलॉक", semi: "Unlock", en: "Unlock" })}</span>
            </Link>
          </div>
        )}

        <div className="space-y-2.5">
          {book.chapters.map((ch) => {
            const storeChapterId = toStoreChapterId(ch.id);
            const sum = getChapterSummary(storeChapterId);
            const unlocked = isChapterUnlocked(ch.id, effectiveStage);
            const freeChapter = isChapterFree(ch.id);
            const targetHref = unlocked ? ch.href : "/upgrade";
            const moduleCount = ch.topicsCount;

            return (
              <Card
                key={ch.id}
                className={`min-w-0 overflow-hidden rounded-2xl bg-white shadow-none transition-colors ${
                  unlocked
                    ? "border border-blue-200 hover:border-blue-300"
                    : "border border-slate-200 hover:border-orange-300"
                }`}
              >
                <CardContent className="flex min-w-0 items-center justify-between gap-2.5 p-3.5">
                  <Link
                    href={targetHref}
                    className="flex min-w-0 flex-1 items-center gap-3 touch-manipulation"
                  >
                    <div
                      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold tabular-nums ${ch.accentBg} ${ch.accentText}`}
                    >
                      {String(ch.number).padStart(2, "0")}
                    </div>
                    <div className="min-w-0 flex-1">
                      <h2 className="line-clamp-2 text-sm font-extrabold leading-snug text-slate-900">
                        {t(ch.title)}
                      </h2>
                      <p className="mt-0.5 line-clamp-2 text-xs leading-snug text-slate-600">
                        {t(ch.subtitle)}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
                        {unlocked ? (
                          <Badge
                            variant="success"
                            className="px-2 py-0.5 text-[10px] tabular-nums"
                          >
                            <Sparkles className="h-2.5 w-2.5 shrink-0" />
                            {freeChapter && !proActive
                              ? t({
                                  mr: `मोफत डेमो • ${moduleCount} मॉड्यूल्स`,
                                  semi: `Free Demo • ${moduleCount} Modules`,
                                  en: `Free Starter • ${moduleCount} Modules`,
                                })
                              : t({
                                  mr: `PRO सक्रिय • ${moduleCount} मॉड्यूल्स`,
                                  semi: `PRO • ${moduleCount} Modules`,
                                  en: `PRO • ${moduleCount} Modules`,
                                })}
                          </Badge>
                        ) : (
                          <Badge
                            variant="warning"
                            className="px-2 py-0.5 text-[10px] tabular-nums"
                          >
                            <Lock className="h-2.5 w-2.5 shrink-0" />
                            {t({
                              mr: `₹${PRICING_CONFIG.allExamPassPrice} पास`,
                              semi: `₹${PRICING_CONFIG.allExamPassPrice} Pass`,
                              en: `Pro Pass`,
                            })}
                          </Badge>
                        )}
                        <span className="text-[10px] font-medium text-slate-500 tabular-nums">
                          {ch.levelTag}
                        </span>
                        {unlocked && (sum.completedCount > 0 || sum.visitedCount > 0) && (
                          <span className="rounded-full bg-brand-soft px-2 py-0.5 text-[10px] font-bold text-brand-action tabular-nums">
                            {t({
                              mr: `${sum.completedCount}/${moduleCount} पूर्ण (${sum.percent}%)`,
                              semi: `${sum.completedCount}/${moduleCount} Done (${sum.percent}%)`,
                              en: `${sum.completedCount}/${moduleCount} Done (${sum.percent}%)`,
                            })}
                          </span>
                        )}
                      </div>
                    </div>
                  </Link>

                  <div className="flex shrink-0 items-center gap-1.5">
                    {unlocked ? (
                      <>
                        <Link
                          href={`/books/notes/${bookId}/${ch.id}`}
                          aria-label={t({
                            mr: `${t(ch.title)} नोट्स उघडा`,
                            semi: `Notes for ${t(ch.title)}`,
                            en: `Exam Notes for ${t(ch.title)}`,
                          })}
                          className="inline-flex h-10 items-center gap-1 rounded-xl border border-blue-200 bg-brand-soft px-2.5 text-[11px] font-bold text-brand transition-[background-color,transform] duration-150 hover:bg-blue-100 active:scale-[0.97] touch-manipulation"
                        >
                          <FileCheck2 className="h-3.5 w-3.5 shrink-0" />
                          <span className="hidden sm:inline">
                            {t({ mr: "नोट्स", semi: "Notes", en: "Notes" })}
                          </span>
                        </Link>
                        <Link
                          href={ch.href}
                          aria-label={t({
                            mr: `${t(ch.title)} सुरू करा`,
                            semi: `Open ${t(ch.title)}`,
                            en: `Open ${t(ch.title)}`,
                          })}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-brand-action text-white transition-[background-color,transform] duration-150 hover:bg-brand active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 touch-manipulation"
                        >
                          <Play className="h-4 w-4 fill-current" />
                        </Link>
                      </>
                    ) : (
                      <Link
                        href="/upgrade"
                        aria-label={t({
                          mr: `${t(ch.title)} अनलॉक करा`,
                          semi: `Unlock ${t(ch.title)}`,
                          en: `Unlock ${t(ch.title)}`,
                        })}
                        className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-amber-200 bg-amber-50 text-amber-800 transition-[background-color,transform] duration-150 hover:bg-amber-100 active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-700 focus-visible:ring-offset-2 touch-manipulation"
                      >
                        <Lock className="h-4 w-4" />
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </AppShell>
  );
}
