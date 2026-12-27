"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileCheck2,
  Hand,
  Lock,
  Sparkles,
} from "lucide-react";
import { BookPageTurn, type BookPageItem } from "@/components/books/BookPageTurn";
import {
  ChapterGameArena,
  type ChapterGameDeck,
} from "@/components/chapters/ChapterGameArena";
import { ChapterModulesDeck } from "@/components/chapters/ChapterModulesDeck";
import { Badge } from "@/components/ui/badge";
import { MathFormula } from "@/components/ui/MathFormula";
import { isChapterUnlocked, isProUser } from "@/lib/access";
import { useAuth } from "@/lib/auth-context";
import type { ChapterTopicModule } from "@/lib/chapters/types";
import {
  SPARDHA_BOOKS,
  type BookId,
  type ChapterMeta,
  type LevelBadge,
} from "@/lib/curriculum";
import { useDemoState } from "@/lib/demo-state";
import { useLanguage, type LocalizedText } from "@/lib/i18n";
import { getChapterNote } from "@/lib/notes";
import { useProgress } from "@/lib/progress-store";
import { cn } from "@/lib/utils";

const MR_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function formatChapterNum(n: number, useDevanagari: boolean): string {
  const padded = String(n).padStart(2, "0");
  return useDevanagari
    ? padded.replace(/\d/g, (d) => MR_DIGITS[Number(d)] ?? d)
    : padded;
}

const LEVEL_LABELS: Record<LevelBadge, LocalizedText> = {
  "Zero Base": { mr: "शून्य पाया", semi: "Zero Base", en: "Zero Base" },
  "Police & TCS": { mr: "पोलीस व TCS", semi: "Police & TCS", en: "Police & TCS" },
  "MPSC Combine": { mr: "MPSC गट-ब/क", semi: "MPSC Combine", en: "MPSC Combine" },
};

export interface ChapterBookReaderProps {
  bookId: BookId;
  chapter: ChapterMeta;
  stageTitle: LocalizedText;
  stageContent: React.ReactNode;
  modules: ChapterTopicModule[];
  labContent: React.ReactNode;
  gameDeck: ChapterGameDeck;
}

export function ChapterBookReader({
  bookId,
  chapter,
  stageTitle,
  stageContent,
  modules,
  labContent,
  gameDeck,
}: ChapterBookReaderProps) {
  const { lang, t } = useLanguage();
  const { stage } = useDemoState();
  const { isAdmin } = useAuth();
  const { markModuleVisited } = useProgress();
  const [activePage, setActivePage] = useState(0);

  const firstModuleId = modules[0]?.id;
  useEffect(() => {
    if (firstModuleId) {
      markModuleVisited(firstModuleId, chapter.href, chapter.title);
    }
  }, [firstModuleId, chapter.href, chapter.title, markModuleVisited]);

  const isAnkganit = bookId === "ankganit";
  const proActive = isProUser(stage) || isAdmin;
  const effectiveStage = proActive ? "paid_pro" : stage;
  const useDevanagari = lang === "mr";

  const book = SPARDHA_BOOKS.find((b) => b.id === bookId) ?? SPARDHA_BOOKS[0];
  const chapterIndex = book.chapters.findIndex((c) => c.id === chapter.id);
  const nextChapter =
    chapterIndex >= 0 && chapterIndex < book.chapters.length - 1
      ? book.chapters[chapterIndex + 1]
      : null;
  const nextUnlocked = nextChapter
    ? isChapterUnlocked(nextChapter.id, effectiveStage)
    : false;

  const note = getChapterNote(bookId, chapter.id);
  const chapterNumLabel = formatChapterNum(chapter.number, useDevanagari);

  // Page 1: Interactive 3D Visual Stage + Chapter Lead
  const page1Stage = (
    <div className="space-y-3">
      <div className="rounded-xl border border-book-edge bg-book-paper-tint/90 px-3.5 py-2.5">
        <p className="text-xs font-semibold leading-relaxed text-ink">
          {t(chapter.subtitle)}
        </p>
      </div>

      <div
        data-no-page-swipe="true"
        className="rounded-2xl border border-book-edge bg-white p-3.5 space-y-2.5"
      >
        <div className="flex items-center justify-between gap-2">
          <h2 className="text-sm font-extrabold leading-snug text-ink">
            {t(stageTitle)}
          </h2>
          <Badge variant="success" className="shrink-0 text-[10px]">
            3D Live
          </Badge>
        </div>
        {stageContent}
      </div>

      <div className="flex items-start gap-2 rounded-xl border border-book-edge/80 bg-book-paper-tint/70 px-3 py-2.5 text-xs text-ink-muted">
        <Hand className="mt-0.5 h-4 w-4 shrink-0 text-saffron-cta" />
        <p className="leading-relaxed">
          {t({
            mr: "वरील 3D आकृती बोटाने फिरवून संकल्पना समजून घ्या. त्यानंतर खाली ‘पुढचे पान →’ दाबून पद्धत १ (शून्य पाया) व पद्धत २ (१५s शॉर्टकट) वाचा.",
            semi: "Rotate the 3D model above, then tap ‘Next Page →’ below for Method 1 (Zero Base) & Method 2 (15s Tricks).",
            en: "Interact with the 3D visual above, then turn to Page 2 for Zero-Base steps & 15-sec Exam Tricks.",
          })}
        </p>
      </div>
    </div>
  );

  // Page 2: M1–M4 Dual-Method Lessons (Basic vs 15-sec Trick)
  const page2Tricks = (
    <div className="space-y-3">
      <ChapterModulesDeck
        chapter={chapter}
        modules={modules}
        accentColor={isAnkganit ? "indigo" : "emerald"}
      />
    </div>
  );

  // Page 3: Hands-On Interactive Solver / Calculator Lab
  const page3Lab = (
    <div data-no-page-swipe="true" className="space-y-3">
      <p className="text-xs font-semibold leading-relaxed text-ink-muted">
        {t({
          mr: "खालील प्रयोगशाळेत स्वतः संख्या बदलून नियम व शॉर्टकट्स तपासून पहा:",
          semi: "Change values below to test formulas & exam shortcuts hands-on:",
          en: "Adjust numbers and sliders below to verify each shortcut yourself:",
        })}
      </p>
      {labContent}
    </div>
  );

  // Page 4: Embedded 1-Page Shortcut Formula Sheet + Common Exam Traps
  const page4Formulas = note ? (
    <div
      className="notes-protected space-y-3"
      onContextMenu={(e) => e.preventDefault()}
      onCopy={(e) => e.preventDefault()}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-book-edge bg-book-paper-tint px-3 py-2">
        <span className="text-xs font-extrabold text-ink">
          {t(note.examProbabilityLabel)}
        </span>
        <span className="rounded-full border border-book-edge bg-white px-2.5 py-0.5 font-mono text-[10px] font-extrabold text-brand tabular-nums">
          {note.weightageMarks}
        </span>
      </div>

      <div className="space-y-2.5">
        {note.formulasAndShortcuts.map((item, idx) => (
          <div
            key={item.id}
            className="rounded-xl border border-book-edge bg-white p-3 space-y-1.5"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="text-xs font-extrabold leading-snug text-ink">
                <span className="mr-1.5 text-brand">
                  {formatChapterNum(idx + 1, useDevanagari)}.
                </span>
                {t(item.title)}
              </p>
              <span
                className={cn(
                  "shrink-0 rounded-md px-1.5 py-0.5 text-[10px] font-extrabold",
                  item.probability === "Sure-Shot"
                    ? "bg-saffron-soft text-saffron-hover border border-orange-200"
                    : "bg-brand-soft text-brand border border-blue-200",
                )}
              >
                {item.tag === "Shortcut"
                  ? t({ mr: "१५s ट्रिक", semi: "15s Trick", en: "Shortcut" })
                  : t({ mr: "सूत्र", semi: "Formula", en: "Formula" })}
              </span>
            </div>

            <div
              data-no-page-swipe="true"
              className="no-scrollbar overflow-x-auto rounded-lg border border-book-edge/70 bg-book-paper px-2.5 py-2 text-center [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              <MathFormula latex={item.latex} display />
            </div>

            <p className="text-[11px] leading-relaxed text-ink-muted">
              {t(item.note)}
            </p>
          </div>
        ))}
      </div>

      {note.commonMistakes.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/85 p-3 space-y-2">
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold text-amber-950">
            <AlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-700" />
            {t({
              mr: "परीक्षेत होणाऱ्या सामान्य चुका (टाळा!):",
              semi: "Common Exam Hall Traps (Avoid!):",
              en: "Common Exam Hall Mistakes to Avoid:",
            })}
          </p>
          <div className="space-y-1.5">
            {note.commonMistakes.slice(0, 2).map((m) => (
              <div
                key={m.id}
                className="rounded-lg border border-amber-200/80 bg-white p-2.5 text-[11px] leading-relaxed space-y-1"
              >
                <p className="font-semibold text-rose-800">✗ {t(m.wrong)}</p>
                <p className="font-extrabold text-verified">✓ {t(m.right)}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <Link
        href={`/books/notes/${bookId}/${chapter.id}`}
        className="group flex min-h-10 items-center justify-between gap-2 rounded-xl border border-book-edge bg-book-paper-tint px-3.5 py-2.5 text-xs font-extrabold text-brand transition-colors hover:bg-brand-soft touch-manipulation"
      >
        <span className="inline-flex items-center gap-1.5">
          <FileCheck2 className="h-4 w-4 shrink-0" />
          {t({
            mr: "संपूर्ण सूत्र पान व सोडवलेली उदाहरणे पहा",
            semi: "Open Full Formula Sheet & Solved Examples",
            en: "Open Full Formula Sheet & Solved Examples",
          })}
        </span>
        <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
      </Link>
    </div>
  ) : null;

  // Page 5: 60-Second Speed Game Arena + PYQ Practice Bridge
  const page5Arena = (
    <div className="space-y-3.5">
      <div data-no-page-swipe="true">
        <ChapterGameArena deck={gameDeck} />
      </div>

      <Link
        href="/books/pyqs"
        className="group flex min-h-11 items-center justify-between gap-2 rounded-xl border border-orange-200 bg-saffron-soft px-3.5 py-2.5 text-xs font-extrabold text-saffron-hover transition-colors hover:bg-orange-100 touch-manipulation"
      >
        <span className="inline-flex items-center gap-1.5">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-saffron-cta" />
          {t({
            mr: "पुस्तक ३ उघडा: असली भरती व MPSC PYQ पेपर्स सोडवा",
            semi: "Open Book 3: Solve Official Bharti & MPSC PYQs",
            en: "Open Book 3: Solve Official Bharti & MPSC PYQs",
          })}
        </span>
        <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
      </Link>
    </div>
  );

  const pages: BookPageItem[] = [
    {
      id: `${chapter.id}-p1-stage`,
      shortLabel: { mr: "3D आकृती", semi: "3D Model", en: "3D Model" },
      title: {
        mr: "3D आकृती व मुख्य संकल्पना",
        semi: "3D Visual & Core Concept",
        en: "3D Visual & Core Concept",
      },
      content: page1Stage,
    },
    {
      id: `${chapter.id}-p2-tricks`,
      shortLabel: { mr: "ट्रिक धडे", semi: "Tricks", en: "Tricks" },
      title: {
        mr: "पद्धत १ (शून्य पाया) व पद्धत २ (१५s ट्रिक)",
        semi: "Method 1 (Zero Base) & Method 2 (15s Trick)",
        en: "Zero-Base Method & 15-sec Shortcuts",
      },
      content: page2Tricks,
    },
    {
      id: `${chapter.id}-p3-lab`,
      shortLabel: { mr: "सराव लॅब", semi: "Practice Lab", en: "Lab" },
      title: {
        mr: "हाताने सराव प्रयोगशाळा",
        semi: "Interactive Practice Lab",
        en: "Interactive Practice Lab",
      },
      content: page3Lab,
    },
    ...(page4Formulas
      ? [
          {
            id: `${chapter.id}-p4-formulas`,
            shortLabel: { mr: "मुख्य सूत्रे", semi: "Formulas", en: "Formulas" },
            title: {
              mr: "१-पान शॉर्टकट सूत्रे व सावधगिरी",
              semi: "1-Page Shortcut Formulas & Traps",
              en: "1-Page Shortcut Formulas & Traps",
            },
            content: page4Formulas,
          } satisfies BookPageItem,
        ]
      : []),
    {
      id: `${chapter.id}-p5-arena`,
      shortLabel: { mr: "६०s चाचणी", semi: "60s Quiz", en: "60s Quiz" },
      title: {
        mr: "६०-सेकंद स्पीड चॅलेंज",
        semi: "60-Second Speed Challenge",
        en: "60-Second Speed Challenge",
      },
      content: page5Arena,
    },
  ];

  const trailingAction = nextChapter ? (
    <Link
      href={nextUnlocked ? nextChapter.href : "/upgrade"}
      className={cn(
        "inline-flex min-h-11 items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-extrabold text-white transition-[background-color,transform] duration-150 active:scale-[0.97] touch-manipulation",
        nextUnlocked
          ? isAnkganit
            ? "bg-brand-action hover:bg-brand"
            : "bg-verified hover:bg-[#065F46]"
          : "bg-saffron-cta hover:bg-saffron-hover",
      )}
    >
      {!nextUnlocked && <Lock className="h-3.5 w-3.5 shrink-0" />}
      <span>
        {nextUnlocked
          ? t({ mr: "पुढचा धडा", semi: "Next Chapter", en: "Next Chapter" })
          : t({ mr: "पुढचा धडा अनलॉक", semi: "Unlock Next", en: "Unlock Next" })}
      </span>
      <ArrowRight className="h-3.5 w-3.5 shrink-0" />
    </Link>
  ) : (
    <Link
      href={`/books/${bookId}`}
      className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-extrabold text-verified touch-manipulation"
    >
      <Sparkles className="h-3.5 w-3.5 shrink-0" />
      <span>{t({ mr: "अनुक्रमणिका", semi: "Book Index", en: "Book Index" })}</span>
    </Link>
  );

  return (
    <div className="space-y-3">
      {/* Compact Printed Chapter Masthead */}
      <div className="rounded-2xl border border-book-edge bg-book-paper px-3.5 py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-extrabold",
              isAnkganit
                ? "border-blue-200 bg-brand-soft text-brand"
                : "border-emerald-200 bg-emerald-50 text-verified",
            )}
          >
            {isAnkganit
              ? t({
                  mr: `पुस्तक १ • धडा ${chapterNumLabel}`,
                  semi: `Book 1 • Ch. ${chapterNumLabel}`,
                  en: `Book 1 • Ch. ${chapterNumLabel}`,
                })
              : t({
                  mr: `पुस्तक २ • धडा ${chapterNumLabel}`,
                  semi: `Book 2 • Ch. ${chapterNumLabel}`,
                  en: `Book 2 • Ch. ${chapterNumLabel}`,
                })}
          </span>

          <span className="rounded-md border border-book-edge bg-book-paper-tint px-2 py-0.5 text-[10px] font-extrabold text-ink-muted">
            {t(LEVEL_LABELS[chapter.levelTag])}
          </span>
        </div>
        <h1 className="mt-1.5 text-base sm:text-lg font-extrabold leading-snug tracking-[-0.015em] text-ink">
          {t(chapter.title)}
        </h1>
      </div>

      {/* 5-Page Flippable Book Reader */}
      <BookPageTurn
        pages={pages}
        activePage={activePage}
        onPageChange={setActivePage}
        accent={isAnkganit ? "cobalt" : "emerald"}
        trailingAction={trailingAction}
      />
    </div>
  );
}
