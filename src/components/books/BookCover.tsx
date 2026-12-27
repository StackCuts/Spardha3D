"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type BookTheme = "cobalt" | "emerald" | "saffron" | "indigo";

export interface BookCoverProps {
  href: string;
  coverImageSrc: string;
  coverImageAlt: string;
  volumeBadge: string;
  statusBadge?: string;
  title: string;
  subtitle: string;
  metaText: string;
  ctaLabel: string;
  theme?: BookTheme;
  progressPercent?: number;
  variant?: "shelf" | "detailed";
}

const THEME_STYLES: Record<
  BookTheme,
  {
    coverBg: string;
    dividerBorder: string;
    ctaText: string;
    progressFill: string;
    statusPill: string;
  }
> = {
  cobalt: {
    coverBg: "bg-[#172554]",
    dividerBorder: "border-t-2 border-[#1D4ED8]",
    ctaText: "text-[#1E3A8A]",
    progressFill: "bg-[#1D4ED8]",
    statusPill: "bg-emerald-50 text-[#047857] border-emerald-200",
  },
  emerald: {
    coverBg: "bg-[#064E3B]",
    dividerBorder: "border-t-2 border-[#047857]",
    ctaText: "text-[#047857]",
    progressFill: "bg-[#059669]",
    statusPill: "bg-emerald-50 text-[#047857] border-emerald-200",
  },
  saffron: {
    coverBg: "bg-[#9A3412]",
    dividerBorder: "border-t-2 border-[#C2410C]",
    ctaText: "text-[#9A3412]",
    progressFill: "bg-[#EA580C]",
    statusPill: "bg-orange-50 text-[#9A3412] border-orange-200",
  },
  indigo: {
    coverBg: "bg-[#1E293B]",
    dividerBorder: "border-t-2 border-[#1E3A8A]",
    ctaText: "text-[#1E3A8A]",
    progressFill: "bg-[#1E3A8A]",
    statusPill: "bg-blue-50 text-[#1E3A8A] border-blue-200",
  },
};

export function BookCover({
  href,
  coverImageSrc,
  coverImageAlt,
  volumeBadge,
  statusBadge,
  title,
  subtitle,
  metaText,
  ctaLabel,
  theme = "cobalt",
  progressPercent = 0,
  variant = "shelf",
}: BookCoverProps) {
  const styles = THEME_STYLES[theme];
  const clampedProgress = Math.min(100, Math.max(0, Math.round(progressPercent)));

  if (variant === "detailed") {
    return (
      <Link
        href={href}
        className="group block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-action focus-visible:ring-offset-2 rounded-2xl touch-manipulation"
      >
        <article className="book-hardcover flex overflow-hidden border border-book-edge bg-book-paper">
          {/* Left Spine Groove */}
          <div
            aria-hidden="true"
            className="book-spine-groove pointer-events-none absolute inset-y-0 left-0 z-20 w-3"
          />

          {/* Left Miniature Hardcover Art Jacket */}
          <div
            className={cn(
              "relative w-28 sm:w-36 shrink-0 overflow-hidden pl-3",
              styles.coverBg,
            )}
          >
            <Image
              src={coverImageSrc}
              alt={coverImageAlt}
              width={720}
              height={495}
              priority
              className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
            <span className="absolute top-2 left-4 rounded-full bg-slate-950/80 px-2 py-0.5 text-[10px] font-extrabold text-white backdrop-blur-xs">
              {volumeBadge}
            </span>
          </div>

          {/* Right Cream Publisher Plate */}
          <div className="flex min-w-0 flex-1 flex-col justify-between gap-2 p-3.5 sm:p-4">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-1.5">
                <span className="text-[11px] font-bold text-ink-muted tabular-nums">
                  {metaText}
                </span>
                {statusBadge && (
                  <span
                    className={cn(
                      "rounded-full border px-2 py-0.5 text-[10px] font-extrabold tabular-nums",
                      styles.statusPill,
                    )}
                  >
                    {statusBadge}
                  </span>
                )}
              </div>
              <h2 className="text-base font-extrabold leading-snug tracking-[-0.015em] text-ink">
                {title}
              </h2>
              <p className="line-clamp-2 text-xs leading-relaxed text-ink-muted">
                {subtitle}
              </p>
            </div>

            <div className="space-y-2 pt-1">
              {clampedProgress > 0 && (
                <div className="flex items-center gap-2">
                  <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-book-edge/60">
                    <div
                      className={cn("h-full rounded-full", styles.progressFill)}
                      style={{ width: `${Math.max(8, clampedProgress)}%` }}
                    />
                  </div>
                  <span className="font-mono text-[10px] font-bold text-ink-muted tabular-nums">
                    {clampedProgress}%
                  </span>
                </div>
              )}

              <div className="flex items-center justify-between border-t border-book-edge/70 pt-2">
                <span
                  className={cn(
                    "inline-flex items-center gap-1 text-xs font-extrabold",
                    styles.ctaText,
                  )}
                >
                  {ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </div>
        </article>
      </Link>
    );
  }

  // Default: Compact 2-column vertical hardcover book on Study Desk (/home)
  return (
    <Link
      href={href}
      className="group block h-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-action focus-visible:ring-offset-2 rounded-2xl touch-manipulation"
    >
      <article className="book-hardcover flex h-full flex-col overflow-hidden border border-book-edge bg-book-paper">
        {/* Left Bound Book Spine Groove */}
        <div
          aria-hidden="true"
          className="book-spine-groove pointer-events-none absolute inset-y-0 left-0 z-20 w-3"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-3 z-20 w-px bg-black/10"
        />

        {/* Upper Hardcover Illustration Window */}
        <div className={cn("relative aspect-[16/11] w-full overflow-hidden", styles.coverBg)}>
          <Image
            src={coverImageSrc}
            alt={coverImageAlt}
            width={720}
            height={495}
            priority
            className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.04]"
          />
          <span className="absolute top-2 left-4 z-10 rounded-full bg-slate-950/80 px-2 py-0.5 text-[10px] font-extrabold text-white backdrop-blur-xs">
            {volumeBadge}
          </span>
          {statusBadge && (
            <span className="absolute right-2 bottom-2 z-10 rounded-full bg-white/95 px-2 py-0.5 text-[10px] font-extrabold text-ink shadow-2xs tabular-nums">
              {statusBadge}
            </span>
          )}
        </div>

        {/* Lower Cream Paper Title Plate */}
        <div
          className={cn(
            "flex flex-1 flex-col justify-between gap-2 pl-4 pr-3 pt-2.5 pb-3",
            styles.dividerBorder,
          )}
        >
          <div className="space-y-0.5">
            <h3 className="text-[15px] font-extrabold leading-snug tracking-[-0.015em] text-ink">
              {title}
            </h3>
            <p className="line-clamp-2 text-[11px] leading-snug text-ink-muted">
              {subtitle}
            </p>
          </div>

          <div className="space-y-1.5 pt-0.5">
            {clampedProgress > 0 && (
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-book-edge/60">
                <div
                  className={cn("h-full rounded-full", styles.progressFill)}
                  style={{ width: `${Math.max(8, clampedProgress)}%` }}
                />
              </div>
            )}
            <div className="flex items-center justify-between gap-1 border-t border-book-edge/70 pt-1.5 text-[11px]">
              <span className="truncate font-semibold text-ink-muted tabular-nums">
                {metaText}
              </span>
              <span
                className={cn(
                  "inline-flex shrink-0 items-center gap-0.5 font-extrabold",
                  styles.ctaText,
                )}
              >
                {ctaLabel}
                <ArrowRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5" />
              </span>
            </div>
          </div>
        </div>
      </article>
    </Link>
  );
}
