"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { BookOpen, ChevronLeft, ChevronRight } from "lucide-react";
import { useLanguage, type LocalizedText } from "@/lib/i18n";
import { cn } from "@/lib/utils";

const MR_DIGITS = ["०", "१", "२", "३", "४", "५", "६", "७", "८", "९"];

function formatPageNum(n: number, useDevanagari: boolean): string {
  const raw = String(n);
  return useDevanagari
    ? raw.replace(/\d/g, (d) => MR_DIGITS[Number(d)] ?? d)
    : raw;
}

export interface BookPageItem {
  id: string;
  shortLabel: LocalizedText;
  title: LocalizedText;
  content: React.ReactNode;
}

export interface BookPageTurnProps {
  pages: BookPageItem[];
  activePage: number;
  onPageChange: (nextIndex: number) => void;
  bookHeader?: LocalizedText;
  accent?: "cobalt" | "emerald" | "saffron";
  trailingAction?: React.ReactNode;
}

function isInteractiveSwipeTarget(el: EventTarget | null): boolean {
  if (!(el instanceof HTMLElement)) return false;
  return Boolean(
    el.closest(
      "canvas, input, textarea, select, [data-no-page-swipe], .katex-display, [role='slider']",
    ),
  );
}

function triggerPaperHaptic() {
  if (typeof navigator !== "undefined" && "vibrate" in navigator) {
    try {
      navigator.vibrate(8);
    } catch {
      // Ignore on unsupported devices
    }
  }
}

export function BookPageTurn({
  pages,
  activePage,
  onPageChange,
  bookHeader,
  accent = "cobalt",
  trailingAction,
}: BookPageTurnProps) {
  const { lang, t } = useLanguage();
  const useDevanagari = lang === "mr";
  const sheetRef = useRef<HTMLDivElement | null>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const touchStartRef = useRef<{ x: number; y: number; ignore: boolean } | null>(
    null,
  );
  const [turnAnim, setTurnAnim] = useState<{
    seq: number;
    targetPage: number;
    dir: "next" | "prev";
  }>({ seq: 0, targetPage: -1, dir: "next" });

  const safeIndex = Math.min(
    Math.max(0, activePage),
    Math.max(0, pages.length - 1),
  );
  const current = pages[safeIndex] ?? pages[0];
  const total = pages.length;

  const goToPage = useCallback(
    (nextIndex: number) => {
      if (nextIndex < 0 || nextIndex >= total || nextIndex === safeIndex) return;
      const dir = nextIndex > safeIndex ? "next" : "prev";
      triggerPaperHaptic();
      setTurnAnim((prev) => ({
        seq: prev.seq + 1,
        targetPage: nextIndex,
        dir,
      }));
      onPageChange(nextIndex);
      if (sheetRef.current) {
        const rect = sheetRef.current.getBoundingClientRect();
        if (rect.top < 56) {
          sheetRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    },
    [onPageChange, safeIndex, total],
  );

  useEffect(() => {
    const activeTabEl = tabRefs.current[safeIndex];
    if (activeTabEl) {
      activeTabEl.scrollIntoView({
        behavior: "smooth",
        inline: "center",
        block: "nearest",
      });
    }
  }, [safeIndex]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        goToPage(safeIndex + 1);
      } else if (e.key === "ArrowLeft") {
        goToPage(safeIndex - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goToPage, safeIndex]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    const touch = e.touches[0];
    if (!touch) return;
    touchStartRef.current = {
      x: touch.clientX,
      y: touch.clientY,
      ignore: isInteractiveSwipeTarget(e.target),
    };
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    if (!start || start.ignore) return;
    const touch = e.changedTouches[0];
    if (!touch) return;
    const dx = touch.clientX - start.x;
    const dy = touch.clientY - start.y;
    if (Math.abs(dx) >= 52 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      if (dx < 0) {
        goToPage(safeIndex + 1);
      } else {
        goToPage(safeIndex - 1);
      }
    }
  };

  const activeTabClass =
    accent === "emerald"
      ? "border-verified bg-verified text-white shadow-2xs"
      : accent === "saffron"
        ? "border-saffron-cta bg-saffron-cta text-white shadow-2xs"
        : "border-brand bg-brand text-white shadow-2xs";

  const nextBtnClass =
    accent === "emerald"
      ? "bg-verified hover:bg-[#065F46]"
      : accent === "saffron"
        ? "bg-saffron-cta hover:bg-saffron-hover"
        : "bg-brand-action hover:bg-brand";

  const headerIconClass =
    accent === "emerald"
      ? "text-verified"
      : accent === "saffron"
        ? "text-saffron-cta"
        : "text-brand";

  if (!current) return null;

  const isTurningNow = turnAnim.seq > 0 && turnAnim.targetPage === safeIndex;
  const isTurningNext = isTurningNow && turnAnim.dir === "next";
  const isTurningPrev = isTurningNow && turnAnim.dir === "prev";

  const currentNumText = formatPageNum(safeIndex + 1, useDevanagari);
  const totalNumText = formatPageNum(total, useDevanagari);

  return (
    <div ref={sheetRef} className="scroll-mt-16 space-y-2">
      {/* Quick Bookmark Tabs along Top Edge of Book */}
      <div
        role="tablist"
        aria-label={t({
          mr: "पुस्तकाची पाने",
          semi: "Book Pages",
          en: "Book Pages",
        })}
        className="no-scrollbar flex items-center gap-1.5 overflow-x-auto pb-0.5 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
      >
        {pages.map((p, idx) => {
          const selected = idx === safeIndex;
          return (
            <button
              key={p.id}
              ref={(el) => {
                tabRefs.current[idx] = el;
              }}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => goToPage(idx)}
              className={cn(
                "inline-flex min-h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-t-xl rounded-b-lg border px-3 py-1.5 text-xs font-extrabold transition-colors touch-manipulation tabular-nums",
                selected
                  ? activeTabClass
                  : "border-book-edge bg-book-paper text-ink-muted hover:bg-book-paper-tint hover:text-ink",
              )}
            >
              <span className="opacity-85">
                {formatPageNum(idx + 1, useDevanagari)}.
              </span>
              <span>{t(p.shortLabel)}</span>
            </button>
          );
        })}
      </div>

      {/* Physical Cream Paper Sheet */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="book-page-sheet overflow-hidden"
      >
        {/* Left Spine Binding Strip (Always Fixed at Left Hinge) */}
        <div
          aria-hidden="true"
          className="book-spine-groove pointer-events-none absolute inset-y-0 left-0 z-40 w-3.5"
        />

        {/* NEXT-PAGE PHYSICAL OVERLAYS:
            1) Outgoing cream paper leaf lifts its right edge (+Z) and flips Right -> Left (-110deg) around the left spine.
            2) Soft shadow over the newly revealed flat page underneath clears Right -> Left. */}
        {isTurningNext && (
          <>
            <div
              key={`under-${turnAnim.seq}`}
              aria-hidden="true"
              className="book-under-shadow-next pointer-events-none absolute inset-0 z-20"
            />
            <div
              key={`leaf-${turnAnim.seq}`}
              aria-hidden="true"
              className="book-turning-leaf-next pointer-events-none absolute inset-0 z-30 rounded-r-[17px]"
            />
          </>
        )}

        {/* Active Page Sheet (Flat underneath during Next-turn; swings Left -> Right from spine during Prev-turn) */}
        <div
          key={`${current.id}-${isTurningPrev ? turnAnim.seq : "base"}`}
          className={cn(
            "relative z-10 pl-5 pr-3.5 pt-3.5 pb-4 sm:pl-6 sm:pr-5",
            isTurningPrev && "animate-book-turn-prev",
          )}
        >
          {isTurningPrev && (
            <div
              key={`sheen-${turnAnim.seq}`}
              aria-hidden="true"
              className="book-return-sheen-prev pointer-events-none absolute inset-0 z-20"
            />
          )}

          {/* Running Book Header Margin with Top Quick Page-Turn Controls */}
          <div className="mb-3 flex items-center justify-between gap-2 border-b-2 border-double border-book-edge pb-2 text-[11px] font-bold text-ink-muted">
            <span className="inline-flex min-w-0 items-center gap-1.5 truncate">
              <BookOpen className={cn("h-3.5 w-3.5 shrink-0", headerIconClass)} />
              <span className="truncate font-extrabold text-ink">
                {t(current.title)}
              </span>
            </span>

            <div className="inline-flex shrink-0 items-center gap-1">
              <button
                type="button"
                disabled={safeIndex === 0}
                onClick={() => goToPage(safeIndex - 1)}
                aria-label={t({
                  mr: "मागचे पान",
                  semi: "Previous Page",
                  en: "Previous Page",
                })}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-book-edge bg-white text-ink transition-colors hover:bg-book-paper-tint disabled:pointer-events-none disabled:opacity-35 touch-manipulation"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <span className="rounded-lg border border-book-edge bg-book-paper-tint px-2 py-1 text-[11px] font-extrabold text-ink tabular-nums">
                {t({
                  mr: `पान ${currentNumText}/${totalNumText}`,
                  semi: `${safeIndex + 1}/${total}`,
                  en: `${safeIndex + 1}/${total}`,
                })}
              </span>
              <button
                type="button"
                disabled={safeIndex >= total - 1}
                onClick={() => goToPage(safeIndex + 1)}
                aria-label={t({
                  mr: "पुढचे पान",
                  semi: "Next Page",
                  en: "Next Page",
                })}
                className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-book-edge bg-white text-ink transition-colors hover:bg-book-paper-tint disabled:pointer-events-none disabled:opacity-35 touch-manipulation"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {bookHeader && (
            <p className="mb-2.5 text-[11px] font-semibold text-ink-muted">
              {t(bookHeader)}
            </p>
          )}

          {/* Page Content */}
          <div className="space-y-3.5">{current.content}</div>

          {/* Bottom Printed Page Turn Footer */}
          <div className="mt-5 flex items-center justify-between gap-2 border-t border-book-edge/90 pt-3">
            <button
              type="button"
              disabled={safeIndex === 0}
              onClick={() => goToPage(safeIndex - 1)}
              className="inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-xl border border-book-edge bg-white px-3.5 py-2 text-xs font-extrabold text-ink transition-[background-color,transform] duration-150 ease-out hover:bg-book-paper-tint active:scale-[0.97] disabled:pointer-events-none disabled:opacity-40 touch-manipulation"
            >
              <ChevronLeft className="h-4 w-4 shrink-0" />
              {t({ mr: "मागचे पान", semi: "Prev Page", en: "Prev Page" })}
            </button>

            <span className="text-[11px] font-extrabold text-ink-muted tabular-nums">
              {currentNumText} / {totalNumText}
            </span>

            {safeIndex < total - 1 ? (
              <button
                type="button"
                onClick={() => goToPage(safeIndex + 1)}
                className={cn(
                  "inline-flex min-h-11 cursor-pointer items-center gap-1 rounded-xl px-4 py-2 text-xs font-extrabold text-white transition-[background-color,transform] duration-150 ease-out active:scale-[0.97] touch-manipulation",
                  nextBtnClass,
                )}
              >
                {t({ mr: "पुढचे पान", semi: "Next Page", en: "Next Page" })}
                <ChevronRight className="h-4 w-4 shrink-0" />
              </button>
            ) : (
              trailingAction ?? (
                <span className="inline-flex min-h-11 items-center rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-extrabold text-verified">
                  {t({
                    mr: "धडा पूर्ण ✓",
                    semi: "Chapter End ✓",
                    en: "Chapter End ✓",
                  })}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
