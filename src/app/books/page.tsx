"use client";

import Link from "next/link";
import { ArrowRight, Crown } from "lucide-react";
import { BookCover } from "@/components/books/BookCover";
import { AppShell } from "@/components/shell/AppShell";
import { FREE_PYQ_IDS, isProUser } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import { SPARDHA_BOOKS } from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage } from "@/lib/i18n";
import { type LiveChapterId, useProgress } from "@/lib/progress-store";
import { usePyqProgress } from "@/lib/pyqs/progress";
import { LIVE_PYQ_PAPER_IDS } from "@/lib/pyqs/vault";
import { PRICING_CONFIG } from "@/lib/site-config";

export default function BooksPage() {
  const { t } = useLanguage();
  const { stage } = useDemoState();
  const { isAdmin } = useAuth();
  const { getChapterSummary } = useProgress();
  const { practicedIds } = usePyqProgress();

  const proActive = isProUser(stage) || isAdmin;

  const ankganit = SPARDHA_BOOKS[0];
  const buddhimatta = SPARDHA_BOOKS[1];
  const livePyqCount = LIVE_PYQ_PAPER_IDS.length;
  const freePyqCount = FREE_PYQ_IDS.length;
  const practicedPyqCount = practicedIds.filter((id) =>
    LIVE_PYQ_PAPER_IDS.includes(id),
  ).length;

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

  const pyqPercent =
    livePyqCount > 0 ? Math.round((practicedPyqCount / livePyqCount) * 100) : 0;

  const totalChaptersCount = ankganit.chapters.length + buddhimatta.chapters.length;

  return (
    <AppShell
      title={t({
        mr: "स्पर्धा 3D पुस्तके",
        semi: "Study Books",
        en: "Study Books",
      })}
    >
      <div className="space-y-4 p-3.5 pb-8 sm:p-4">
        <div>
          <h1 className="text-xl font-extrabold tracking-[-0.02em] text-ink">
            {t({
              mr: "स्पर्धा 3D ग्रंथालय (४ पुस्तके)",
              semi: "Spardha3D Book Library (4 Volumes)",
              en: "Spardha3D Book Library (4 Volumes)",
            })}
          </h1>
          <p className="mt-0.5 text-xs leading-relaxed text-ink-muted">
            {t({
              mr: "पुस्तकावर टॅप करून संपूर्ण अनुक्रमणिका उघडा किंवा खालील थेट दुव्यावरून पहिले पान वाचा.",
              semi: "Tap any book to open its Table of Contents, or jump straight to a starter page below.",
              en: "Open any volume's Table of Contents, or jump directly to a starter page in 1 tap.",
            })}
          </p>
        </div>

        {/* Volume 1: Ankganit */}
        <div className="space-y-1.5">
          <BookCover
            variant="detailed"
            href="/books/ankganit"
            coverImageSrc="/covers/ankganit-cover.webp"
            coverImageAlt={t({
              mr: "अंकगणित पुस्तक कव्हर",
              semi: "Ankganit Textbook Cover",
              en: "Arithmetic Textbook Cover",
            })}
            volumeBadge={t({ mr: "भाग १", semi: "Part I", en: "Part I" })}
            statusBadge={
              proActive
                ? t({
                    mr: `सर्व ${ankganit.chapters.length} अनलॉक`,
                    semi: `All ${ankganit.chapters.length} Unlocked`,
                    en: `All ${ankganit.chapters.length} Unlocked`,
                  })
                : t({ mr: "धडा ०१ मोफत", semi: "Ch. 01 Free", en: "Ch. 01 Free" })
            }
            title={t(ankganit.title)}
            subtitle={t(ankganit.description)}
            metaText={t({
              mr: `पुस्तक १ • ${ankganit.chapters.length} धडे`,
              semi: `Volume 1 • ${ankganit.chapters.length} Chapters`,
              en: `Volume 1 • ${ankganit.chapters.length} Chapters`,
            })}
            ctaLabel={t({
              mr: "अनुक्रमणिका उघडा",
              semi: "Open Index",
              en: "Open Index",
            })}
            theme="cobalt"
            progressPercent={ankPercent}
          />
          <div className="flex flex-wrap items-center gap-2 pl-2 text-[11px] font-bold">
            <Link
              href="/books/ankganit/foundation-math/"
              className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-book-edge bg-book-paper px-2.5 py-1 text-brand hover:bg-book-paper-tint touch-manipulation"
            >
              {t({
                mr: "थेट पान उघडा: ०१. पायाभूत गणित (मोफत)",
                semi: "Direct Page: 01. Foundation Math (Free)",
                en: "Direct Page: 01. Foundation Math (Free)",
              })}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Volume 2: Buddhimatta */}
        <div className="space-y-1.5">
          <BookCover
            variant="detailed"
            href="/books/buddhimatta"
            coverImageSrc="/covers/buddhimatta-cover.webp"
            coverImageAlt={t({
              mr: "बुद्धिमत्ता पुस्तक कव्हर",
              semi: "Buddhimatta Textbook Cover",
              en: "Reasoning Textbook Cover",
            })}
            volumeBadge={t({ mr: "भाग २", semi: "Part II", en: "Part II" })}
            statusBadge={
              proActive
                ? t({
                    mr: `सर्व ${buddhimatta.chapters.length} अनलॉक`,
                    semi: `All ${buddhimatta.chapters.length} Unlocked`,
                    en: `All ${buddhimatta.chapters.length} Unlocked`,
                  })
                : t({ mr: "3D फासा मोफत", semi: "3D Dice Free", en: "3D Dice Free" })
            }
            title={t(buddhimatta.title)}
            subtitle={t(buddhimatta.description)}
            metaText={t({
              mr: `पुस्तक २ • ${buddhimatta.chapters.length} धडे`,
              semi: `Volume 2 • ${buddhimatta.chapters.length} Chapters`,
              en: `Volume 2 • ${buddhimatta.chapters.length} Chapters`,
            })}
            ctaLabel={t({
              mr: "अनुक्रमणिका उघडा",
              semi: "Open Index",
              en: "Open Index",
            })}
            theme="emerald"
            progressPercent={budPercent}
          />
          <div className="flex flex-wrap items-center gap-2 pl-2 text-[11px] font-bold">
            <Link
              href="/books/buddhimatta/cubes-dice/"
              className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-book-edge bg-book-paper px-2.5 py-1 text-verified hover:bg-book-paper-tint touch-manipulation"
            >
              {t({
                mr: "थेट पान उघडा: ०७. ठोकळे व फासे 3D (मोफत)",
                semi: "Direct Page: 07. Cubes & Dice 3D (Free)",
                en: "Direct Page: 07. Cubes & Dice 3D (Free)",
              })}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Volume 3: Official PYQ Papers */}
        <div className="space-y-1.5">
          <BookCover
            variant="detailed"
            href="/books/pyqs"
            coverImageSrc="/covers/pyqs-cover.webp"
            coverImageAlt={t({
              mr: "असली भरती PYQ पुस्तक कव्हर",
              semi: "Official PYQ Papers Book Cover",
              en: "Official PYQ Papers Book Cover",
            })}
            volumeBadge={t({ mr: "PYQ संच", semi: "PYQ Set", en: "PYQ Set" })}
            statusBadge={
              proActive
                ? t({
                    mr: `${practicedPyqCount}/${livePyqCount} सोडवले`,
                    semi: `${practicedPyqCount}/${livePyqCount} Done`,
                    en: `${practicedPyqCount}/${livePyqCount} Done`,
                  })
                : t({
                    mr: `${freePyqCount} पेपर्स मोफत`,
                    semi: `${freePyqCount} Papers Free`,
                    en: `${freePyqCount} Papers Free`,
                  })
            }
            title={t({
              mr: "असली भरती व MPSC प्रश्नपत्रिका संच",
              semi: "Official Bharti & MPSC PYQ Question Book",
              en: "Official Bharti & MPSC PYQ Question Book",
            })}
            subtitle={t({
              mr: "पोलीस भरती, तलाठी TCS व MPSC Combine चे १० असली + २ सराव पेपर्स (टायमर व स्पष्टीकरणासह).",
              semi: "10 Official Govt + 2 Sample Papers for Police, Talathi & MPSC with Exam Timer.",
              en: "10 Official Govt + 2 Sample Papers with Live Exam Timer & Dual Solutions.",
            })}
            metaText={t({
              mr: `पुस्तक ३ • ${livePyqCount} प्रश्नपत्रिका`,
              semi: `Volume 3 • ${livePyqCount} Question Papers`,
              en: `Volume 3 • ${livePyqCount} Question Papers`,
            })}
            ctaLabel={t({
              mr: "पेपर यादी उघडा",
              semi: "Open Papers",
              en: "Open Papers",
            })}
            theme="saffron"
            progressPercent={pyqPercent}
          />
          <div className="flex flex-wrap items-center gap-2 pl-2 text-[11px] font-bold">
            <Link
              href="/books/pyqs/police-2026-pune"
              className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-book-edge bg-book-paper px-2.5 py-1 text-saffron-hover hover:bg-book-paper-tint touch-manipulation"
            >
              {t({
                mr: "थेट पेपर उघडा: पुणे पोलीस भरती २०२६ (मोफत)",
                semi: "Direct Paper: Pune Police Bharti 2026 (Free)",
                en: "Direct Paper: Pune Police Bharti 2026 (Free)",
              })}
              <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
        </div>

        {/* Volume 4: Shortcut Formula Pocketbook (Direct link to /books/notes/ankganit removes extra chooser click) */}
        <div className="space-y-1.5">
          <BookCover
            variant="detailed"
            href="/books/notes/ankganit"
            coverImageSrc="/covers/notes-cover.webp"
            coverImageAlt={t({
              mr: "शॉर्टकट सूत्र पुस्तिका कव्हर",
              semi: "Shortcut Formula Pocketbook Cover",
              en: "Shortcut Formula Pocketbook Cover",
            })}
            volumeBadge={t({ mr: "सूत्र वही", semi: "Formulas", en: "Formulas" })}
            statusBadge={
              proActive
                ? t({ mr: "सर्व २४ अनलॉक", semi: "All 24 Unlocked", en: "All 24 Unlocked" })
                : t({ mr: "२ पाने मोफत", semi: "2 Sheets Free", en: "2 Sheets Free" })
            }
            title={t({
              mr: "१-पान शॉर्टकट सूत्र व ट्रिक पुस्तिका",
              semi: "1-Page Shortcut Formula & Trick Book",
              en: "1-Page Shortcut Formula & Trick Book",
            })}
            subtitle={t({
              mr: "परीक्षेच्या आदल्या दिवशी २ मिनिटांत रिव्हिजनसाठी सर्व २४ धड्यांची सूत्रे व नेहमी होणाऱ्या चुका.",
              semi: "Quick 2-min exam-morning formula sheets, 15s tricks & common mistake alerts.",
              en: "2-minute exam-morning formula sheets, 15-sec shortcuts & common traps.",
            })}
            metaText={t({
              mr: `पुस्तक ४ • ${totalChaptersCount} सूत्र पाने`,
              semi: `Volume 4 • ${totalChaptersCount} Formula Sheets`,
              en: `Volume 4 • ${totalChaptersCount} Formula Sheets`,
            })}
            ctaLabel={t({
              mr: "सूत्र पुस्तिका उघडा",
              semi: "Open Formulas",
              en: "Open Formulas",
            })}
            theme="indigo"
          />
          <div className="flex flex-wrap items-center gap-2 pl-2 text-[11px] font-bold">
            <Link
              href="/books/notes/ankganit"
              className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-book-edge bg-book-paper px-2.5 py-1 text-brand hover:bg-book-paper-tint touch-manipulation"
            >
              {t({
                mr: "भाग १: अंकगणित सूत्रे",
                semi: "Part I: Math Notes",
                en: "Part I: Math Notes",
              })}
            </Link>
            <Link
              href="/books/notes/buddhimatta"
              className="inline-flex min-h-8 items-center gap-1 rounded-lg border border-book-edge bg-book-paper px-2.5 py-1 text-verified hover:bg-book-paper-tint touch-manipulation"
            >
              {t({
                mr: "भाग २: बुद्धिमत्ता सूत्रे",
                semi: "Part II: Reasoning Notes",
                en: "Part II: Reasoning Notes",
              })}
            </Link>
          </div>
        </div>

        {/* Clean Honest Pass Upgrade Strip */}
        {!proActive && (
          <div className="flex flex-col gap-2.5 rounded-2xl border border-orange-200 bg-saffron-soft/80 p-3.5 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0 space-y-0.5">
              <p className="text-xs font-extrabold text-ink tabular-nums">
                {t({
                  mr: "संपूर्ण ४ पुस्तके अनलॉक करा • ",
                  semi: "Unlock All 4 Study Books • ",
                  en: "Unlock All 4 Study Books • ",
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
                  mr: "३६५ दिवस • कोणतेही ऑटो-रिन्यूअल नाही",
                  semi: "365 Days Unlimited Access • Zero Auto-Renewal",
                  en: "365 Days Unlimited Access • Zero Auto-Renewal",
                })}
              </p>
            </div>
            <Link
              href="/upgrade"
              className="inline-flex min-h-10 w-full shrink-0 items-center justify-center gap-1.5 rounded-xl bg-saffron-cta px-4 py-2 text-xs font-extrabold text-white transition-[background-color,transform] duration-150 ease-out hover:bg-saffron-hover active:scale-[0.97] touch-manipulation sm:w-auto"
            >
              <Crown className="h-3.5 w-3.5 shrink-0" />
              {t({ mr: "पास घ्या", semi: "Get 1-Year Pass", en: "Get 1-Year Pass" })}
            </Link>
          </div>
        )}
      </div>
    </AppShell>
  );
}
