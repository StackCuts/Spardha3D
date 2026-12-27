"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Crown,
  Flame,
  Sparkles,
  Zap,
} from "lucide-react";
import { BookCover } from "@/components/books/BookCover";
import { AppShell } from "@/components/shell/AppShell";
import { FREE_PYQ_IDS, isProUser } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import { SPARDHA_BOOKS } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import {
  LIVE_MODULES_TOTAL,
  type LiveChapterId,
  useProgress,
} from "@/lib/progress-store";
import { usePyqProgress } from "@/lib/pyqs/progress";
import { LIVE_PYQ_PAPER_IDS } from "@/lib/pyqs/vault";
import { PRICING_CONFIG } from "@/lib/site-config";

export default function HomePage() {
  const { t } = useLanguage();
  const { stage, profile } = useDemoState();
  const { isAdmin } = useAuth();
  const {
    streakCount,
    completedTotal,
    lastVisited,
    getChapterSummary,
  } = useProgress();
  const { practicedIds } = usePyqProgress();

  const proActive = isProUser(stage) || isAdmin;
  const firstName = profile.name?.trim().split(" ")[0] || "";

  const ankganit = SPARDHA_BOOKS[0];
  const buddhimatta = SPARDHA_BOOKS[1];

  const ankTotalModules = ankganit.chapters.reduce((acc, ch) => acc + ch.topicsCount, 0);
  const ankDoneModules = ankganit.chapters.reduce(
    (acc, ch) => acc + getChapterSummary(ch.id as LiveChapterId).completedCount,
    0,
  );
  const ankPercent =
    ankTotalModules > 0 ? Math.round((ankDoneModules / ankTotalModules) * 100) : 0;

  const budTotalModules = buddhimatta.chapters.reduce(
    (acc, ch) => acc + ch.topicsCount,
    0,
  );
  const budDoneModules = buddhimatta.chapters.reduce(
    (acc, ch) => acc + getChapterSummary(ch.id as LiveChapterId).completedCount,
    0,
  );
  const budPercent =
    budTotalModules > 0 ? Math.round((budDoneModules / budTotalModules) * 100) : 0;

  const livePyqCount = LIVE_PYQ_PAPER_IDS.length;
  const freePyqCount = FREE_PYQ_IDS.length;
  const practicedPyqCount = practicedIds.filter((id) =>
    LIVE_PYQ_PAPER_IDS.includes(id),
  ).length;
  const pyqPercent =
    livePyqCount > 0 ? Math.round((practicedPyqCount / livePyqCount) * 100) : 0;

  const totalChaptersCount = ankganit.chapters.length + buddhimatta.chapters.length;

  return (
    <AppShell
      title={t({
        mr: "माझे अभ्यास टेबल",
        semi: "My Study Desk",
        en: "My Study Desk",
      })}
    >
      <div className="space-y-4 p-3.5 pb-8 sm:p-4">
        {/* Compact Desk Greeting + Calm Progress Pill */}
        <div className="flex items-start justify-between gap-2 pt-0.5">
          <div className="min-w-0">
            <h1 className="text-lg font-extrabold leading-snug tracking-[-0.02em] text-ink">
              {firstName
                ? t({
                    mr: `नमस्कार ${firstName}, कोणते पुस्तक उघडायचे?`,
                    semi: `नमस्कार ${firstName} — Pick a Book to Read`,
                    en: `Welcome, ${firstName} — Open Your Books`,
                  })
                : t({
                    mr: "माझे स्पर्धा परीक्षा अभ्यास टेबल",
                    semi: "Spardha3D Study Desk",
                    en: "Spardha3D Study Desk",
                  })}
            </h1>
            <p className="mt-0.5 text-xs text-ink-muted">
              {t({
                mr: "पोलीस भरती • तलाठी / TCS • MPSC — खालील कोणतेही पुस्तक १ टॅपमध्ये उघडा.",
                semi: "Police Bharti • Talathi / TCS • MPSC — Tap any book below to open.",
                en: "Tap any textbook cover below to open its chapters or exam papers.",
              })}
            </p>
          </div>

          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-book-edge bg-book-paper px-2.5 py-1 text-[11px] font-extrabold text-ink tabular-nums">
            {streakCount > 0 ? (
              <>
                <Flame className="h-3.5 w-3.5 text-saffron-cta" />
                {t({
                  mr: `${streakCount} दि.`,
                  semi: `${streakCount}d`,
                  en: `${streakCount}d`,
                })}
              </>
            ) : (
              <>
                <BookOpen className="h-3.5 w-3.5 text-brand" />
                {`${completedTotal}/${LIVE_MODULES_TOTAL}`}
              </>
            )}
          </span>
        </div>

        {/* Top Bookmark Ribbon (1-Tap Resume) OR 1-Tap Free Sample Opener for First-Time Students */}
        {lastVisited ? (
          <Link
            href={lastVisited.href}
            className="group relative block overflow-hidden rounded-2xl border border-book-edge bg-book-paper pl-4 pr-3.5 py-3 transition-colors hover:bg-book-paper-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-action touch-manipulation"
          >
            <div
              aria-hidden="true"
              className="absolute inset-y-0 left-0 w-1.5 bg-saffron-cta"
            />
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0 space-y-0.5">
                <p className="inline-flex items-center gap-1 text-[11px] font-extrabold text-saffron-hover">
                  <Bookmark className="h-3.5 w-3.5 fill-current shrink-0" />
                  {t({
                    mr: "बुकमार्क — शेवटचे वाचलेले पान",
                    semi: "Bookmark — Last Read Page",
                    en: "Bookmark — Continue Reading",
                  })}
                </p>
                <p className="truncate text-sm font-extrabold text-ink">
                  {t(lastVisited.title)}
                </p>
              </div>
              <span className="inline-flex min-h-9 shrink-0 items-center gap-1 rounded-xl bg-brand-action px-3 py-1.5 text-xs font-extrabold text-white transition-transform duration-150 group-hover:bg-brand active:scale-[0.97]">
                {t({ mr: "पान उघडा", semi: "Resume", en: "Resume" })}
                <ArrowRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </Link>
        ) : (
          <div className="rounded-2xl border border-book-edge bg-book-paper p-3 space-y-2">
            <div className="flex items-center justify-between gap-2">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-ink">
                <Sparkles className="h-3.5 w-3.5 text-saffron-cta shrink-0" />
                {proActive
                  ? t({
                      mr: "१-टॅप थेट सुरुवात:",
                      semi: "1-Tap Quick Open:",
                      en: "1-Tap Quick Open:",
                    })
                  : t({
                      mr: "आधी मोफत पान उघडून पहा (लॉगिन नको):",
                      semi: "Try a Free Page Instantly (No Login):",
                      en: "Open a Free Sample Page in 1 Tap:",
                    })}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              <Link
                href="/books/ankganit/foundation-math/"
                className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-blue-200 bg-brand-soft px-2.5 py-1.5 text-xs font-extrabold text-brand transition-transform duration-150 hover:bg-blue-100 active:scale-[0.97] touch-manipulation"
              >
                {t({
                  mr: "गणित धडा ०१",
                  semi: "Math Ch. 01",
                  en: "Math Ch. 01",
                })}
                <ArrowRight className="h-3 w-3 shrink-0" />
              </Link>
              <Link
                href="/books/buddhimatta/cubes-dice/"
                className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-extrabold text-verified transition-transform duration-150 hover:bg-emerald-100 active:scale-[0.97] touch-manipulation"
              >
                {t({
                  mr: "3D ठोकळे व फासे",
                  semi: "3D Dice Page",
                  en: "3D Dice Page",
                })}
                <ArrowRight className="h-3 w-3 shrink-0" />
              </Link>
              <Link
                href="/books/pyqs/police-2026-pune"
                className="inline-flex min-h-9 items-center gap-1 rounded-xl border border-orange-200 bg-saffron-soft px-2.5 py-1.5 text-xs font-extrabold text-saffron-hover transition-transform duration-150 hover:bg-orange-100 active:scale-[0.97] touch-manipulation"
              >
                {t({
                  mr: "पुणे पोलीस २०२६ पेपर",
                  semi: "Pune Police 2026 PYQ",
                  en: "Pune Police 2026 PYQ",
                })}
                <ArrowRight className="h-3 w-3 shrink-0" />
              </Link>
            </div>
          </div>
        )}

        {/* Physical 2x2 Hardcover Study Shelf */}
        <section
          aria-label={t({
            mr: "तुमची ४ पुस्तके",
            semi: "Your 4 Study Books",
            en: "Your 4 Study Books",
          })}
          className="rounded-2xl border border-book-edge border-b-4 border-b-[#CFC3AB] bg-book-shelf/80 p-3 space-y-2.5"
        >
          <div className="flex items-center justify-between gap-2 px-0.5">
            <h2 className="text-xs font-extrabold uppercase tracking-wide text-ink">
              {t({
                mr: "तुमची ४ मुख्य पुस्तके",
                semi: "Your 4 Study Books",
                en: "Your 4 Study Books",
              })}
            </h2>
            <span className="text-[11px] font-semibold text-ink-muted">
              {t({
                mr: "पुस्तकावर टॅप करा",
                semi: "Tap a cover to open",
                en: "Tap a cover to open",
              })}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {/* Book 1: Ankganit */}
            <BookCover
              href="/books/ankganit"
              coverImageSrc="/covers/ankganit-cover.webp"
              coverImageAlt={t({
                mr: "अंकगणित पुस्तक कव्हर",
                semi: "Ankganit Textbook Cover",
                en: "Arithmetic Textbook Cover",
              })}
              volumeBadge={t({ mr: "पुस्तक १", semi: "Book 1", en: "Book 1" })}
              statusBadge={
                proActive
                  ? ankPercent > 0
                    ? `${ankPercent}%`
                    : t({ mr: "अनलॉक", semi: "Unlocked", en: "Unlocked" })
                  : t({ mr: "धडा १ मोफत", semi: "Ch.1 Free", en: "Ch.1 Free" })
              }
              title={t({
                mr: "अंकगणित",
                semi: "अंकगणित (Math)",
                en: "Arithmetic",
              })}
              subtitle={t({
                mr: "शून्य पाया + १५-सेकंद शॉर्टकट व 3D आकृत्या",
                semi: "Zero Base + 15-sec Tricks & 3D Labs",
                en: "Zero Base + 15-sec Shortcuts & 3D Labs",
              })}
              metaText={t({
                mr: `${ankganit.chapters.length} धडे`,
                semi: `${ankganit.chapters.length} Ch.`,
                en: `${ankganit.chapters.length} Ch.`,
              })}
              ctaLabel={t({ mr: "उघडा", semi: "Open", en: "Open" })}
              theme="cobalt"
              progressPercent={ankPercent}
            />

            {/* Book 2: Buddhimatta */}
            <BookCover
              href="/books/buddhimatta"
              coverImageSrc="/covers/buddhimatta-cover.webp"
              coverImageAlt={t({
                mr: "बुद्धिमत्ता पुस्तक कव्हर",
                semi: "Buddhimatta Textbook Cover",
                en: "Reasoning Textbook Cover",
              })}
              volumeBadge={t({ mr: "पुस्तक २", semi: "Book 2", en: "Book 2" })}
              statusBadge={
                proActive
                  ? budPercent > 0
                    ? `${budPercent}%`
                    : t({ mr: "अनलॉक", semi: "Unlocked", en: "Unlocked" })
                  : t({ mr: "फासा मोफत", semi: "Dice Free", en: "Dice Free" })
              }
              title={t({
                mr: "बुद्धिमत्ता",
                semi: "बुद्धिमत्ता (3D)",
                en: "Reasoning (3D)",
              })}
              subtitle={t({
                mr: "पासे, घड्याळ, दिशा, नातेसंबंध व वेन आकृत्या",
                semi: "Dice, Clock, Direction, Venn & Puzzles",
                en: "3D Dice, Clock, Directions, Venn & Puzzles",
              })}
              metaText={t({
                mr: `${buddhimatta.chapters.length} धडे`,
                semi: `${buddhimatta.chapters.length} Ch.`,
                en: `${buddhimatta.chapters.length} Ch.`,
              })}
              ctaLabel={t({ mr: "उघडा", semi: "Open", en: "Open" })}
              theme="emerald"
              progressPercent={budPercent}
            />

            {/* Book 3: Official PYQ Papers */}
            <BookCover
              href="/books/pyqs"
              coverImageSrc="/covers/pyqs-cover.webp"
              coverImageAlt={t({
                mr: "असली प्रश्नपत्रिका संच कव्हर",
                semi: "Official PYQ Papers Book Cover",
                en: "Official PYQ Papers Book Cover",
              })}
              volumeBadge={t({ mr: "पुस्तक ३", semi: "Book 3", en: "Book 3" })}
              statusBadge={
                proActive
                  ? practicedPyqCount > 0
                    ? `${practicedPyqCount}/${livePyqCount}`
                    : t({ mr: "अनलॉक", semi: "Unlocked", en: "Unlocked" })
                  : t({
                      mr: `${freePyqCount} मोफत`,
                      semi: `${freePyqCount} Free`,
                      en: `${freePyqCount} Free`,
                    })
              }
              title={t({
                mr: "असली PYQ पेपर्स",
                semi: "असली PYQ पेपर्स",
                en: "Official PYQ Set",
              })}
              subtitle={t({
                mr: "पोलीस, तलाठी व MPSC पेपर्स (टायमर मोडसह)",
                semi: "Police, Talathi & MPSC Papers + Timer",
                en: "Police, Talathi & MPSC Papers with Timer",
              })}
              metaText={t({
                mr: `${livePyqCount} पेपर्स`,
                semi: `${livePyqCount} Sets`,
                en: `${livePyqCount} Sets`,
              })}
              ctaLabel={t({ mr: "उघडा", semi: "Open", en: "Open" })}
              theme="saffron"
              progressPercent={pyqPercent}
            />

            {/* Book 4: 1-Page Shortcut Formula Book (Direct 1-Tap into Notes Index — zero extra chooser click!) */}
            <BookCover
              href="/books/notes/ankganit"
              coverImageSrc="/covers/notes-cover.webp"
              coverImageAlt={t({
                mr: "शॉर्टकट सूत्र पुस्तिका कव्हर",
                semi: "Shortcut Formula Pocketbook Cover",
                en: "Shortcut Formula Pocketbook Cover",
              })}
              volumeBadge={t({ mr: "पुस्तक ४", semi: "Book 4", en: "Book 4" })}
              statusBadge={
                proActive
                  ? t({ mr: "अनलॉक", semi: "Unlocked", en: "Unlocked" })
                  : t({ mr: "२ मोफत", semi: "2 Free", en: "2 Free" })
              }
              title={t({
                mr: "शॉर्टकट सूत्रे",
                semi: "१-पान शॉर्टकट सूत्रे",
                en: "Formula Book",
              })}
              subtitle={t({
                mr: "परीक्षेपूर्वी २-मिनिट झटपट सूत्रे व ट्रिक्स",
                semi: "1-Page Formula Sheets & Exam Traps",
                en: "1-Page Cheat Sheets & Common Exam Traps",
              })}
              metaText={t({
                mr: `${totalChaptersCount} पाने`,
                semi: `${totalChaptersCount} Sheets`,
                en: `${totalChaptersCount} Sheets`,
              })}
              ctaLabel={t({ mr: "उघडा", semi: "Open", en: "Open" })}
              theme="indigo"
            />
          </div>
        </section>

        {/* Daily 60s Speed Workbook Strip */}
        <Link
          href="/practice"
          className="group flex items-center justify-between gap-3 rounded-2xl border border-book-edge bg-book-paper px-3.5 py-3 transition-colors hover:bg-book-paper-tint focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-action touch-manipulation"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-soft text-brand">
              <Zap className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-ink">
                {t({
                  mr: "रोजची सराव वही — ५ झटपट प्रश्न",
                  semi: "Daily Practice Workbook — 5-Q Speed Drill",
                  en: "Daily Practice Workbook — 5-Q Speed Drill",
                })}
              </p>
              <p className="truncate text-[11px] text-ink-muted">
                {t({
                  mr: "बेसिक + १५-सेकंद ट्रिक उत्तरासह वेग तपासा",
                  semi: "Test your speed with Basic + 15-sec Trick answers",
                  en: "Sharpen exam speed with dual Basic + 15-sec Trick answers",
                })}
              </p>
            </div>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-extrabold text-brand">
            {t({ mr: "सोडवा", semi: "Start", en: "Start" })}
            <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
          </span>
        </Link>

        {/* Clean Honest Pass Upgrade Strip (Hidden for Pro / Admin) */}
        {!proActive && (
          <div className="flex flex-col gap-2.5 rounded-2xl border border-orange-200 bg-saffron-soft/80 p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs font-extrabold text-ink tabular-nums">
                {t({
                  mr: "संपूर्ण ४ पुस्तकांचा १-वर्ष पास • ",
                  semi: "Full 4-Book 1-Year Pass • ",
                  en: "Full 4-Book 1-Year Pass • ",
                })}
                <span className="text-ink-muted line-through">
                  ₹{PRICING_CONFIG.annualRegularPrice}
                </span>{" "}
                <span className="text-saffron-hover">
                  ₹{PRICING_CONFIG.allExamPassPrice}
                </span>
              </p>
              <p className="text-[11px] text-ink-muted">
                {t({
                  mr: "३६५ दिवस • सर्व २४ धडे, १२ असली PYQs व २४ सूत्र पाने अनलॉक",
                  semi: "365 Days • All 24 Chapters, 12 PYQ Papers & 24 Formula Sheets",
                  en: "365 Days • All 24 Chapters, 12 PYQ Papers & 24 Formula Sheets",
                })}
              </p>
            </div>
            <Link
              href="/upgrade"
              className="inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-saffron-cta px-4 py-2 text-xs font-extrabold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-saffron-hover active:scale-[0.97] touch-manipulation sm:w-auto"
            >
              <Crown className="h-3.5 w-3.5 shrink-0" />
              {t({ mr: "सर्व पुस्तके अनलॉक करा", semi: "Unlock All Books", en: "Unlock All Books" })}
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
