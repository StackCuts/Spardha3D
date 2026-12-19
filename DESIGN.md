---
name: Spardha3D — Sahyadri Scholar
colors:
  primary: "#1E3A8A"
  primary-action: "#1D4ED8"
  primary-soft: "#EFF6FF"
  accent: "#EA580C"
  accent-cta: "#C2410C"
  accent-cta-hover: "#9A3412"
  accent-soft: "#FFF7ED"
  success: "#047857"
  success-bright: "#059669"
  success-soft: "#ECFDF5"
  danger: "#B91C1C"
  danger-soft: "#FEF2F2"
  warning: "#B45309"
  warning-soft: "#FFFBEB"
  neutral: "#F8FAFC"
  surface: "#FFFFFF"
  surface-muted: "#F1F5F9"
  ink: "#0F172A"
  ink-muted: "#475569"
  ink-subtle: "#64748B"
  border: "#CBD5E1"
  border-subtle: "#E2E8F0"
typography:
  display:
    fontFamily: "Plus Jakarta Sans, Noto Sans Devanagari, sans-serif"
    fontSize: "2.5rem"
    fontWeight: 800
    lineHeight: 1.15
    letterSpacing: "-0.025em"
  h1:
    fontFamily: "Plus Jakarta Sans, Noto Sans Devanagari, sans-serif"
    fontSize: "1.75rem"
    fontWeight: 800
    lineHeight: 1.25
    letterSpacing: "-0.02em"
  h2:
    fontFamily: "Plus Jakarta Sans, Noto Sans Devanagari, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 800
    lineHeight: 1.3
    letterSpacing: "-0.015em"
  body:
    fontFamily: "Plus Jakarta Sans, Noto Sans Devanagari, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  body-sm:
    fontFamily: "Plus Jakarta Sans, Noto Sans Devanagari, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 500
    lineHeight: 1.5
  mono-metric:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.875rem"
    fontWeight: 600
    fontVariantNumeric: "tabular-nums"
rounded:
  sm: "8px"
  md: "12px"
  lg: "16px"
  pill: "9999px"
spacing:
  xs: "4px"
  sm: "8px"
  md: "16px"
  lg: "24px"
  xl: "40px"
  section: "64px"
components:
  button-primary:
    backgroundColor: "#1D4ED8"
    textColor: "#FFFFFF"
    borderRadius: "12px"
    minHeight: "44px"
  button-accent:
    backgroundColor: "#C2410C"
    textColor: "#FFFFFF"
    borderRadius: "12px"
    minHeight: "44px"
  card-surface:
    backgroundColor: "#FFFFFF"
    borderColor: "#E2E8F0"
    borderRadius: "16px"
---

## Overview

**Sahyadri Scholar** is the visual identity for **Spardha3D (`स्पर्धा 3D`)** — Maharashtra's interactive 3D learning PWA for Police Bharti, Talathi / Saralseva (TCS), and MPSC Combine aspirants.

The aesthetic prioritizes **calm focus for long study sessions**, **instant Devanagari + English scannability on budget Android phones**, and **high-trust authority** (avoiding generic purple-blue AI gradients and decorative clutter).

## Colors

- **Sahyadri Cobalt (`#1E3A8A` / `#1D4ED8`):** Primary brand anchor, authority, navigation highlights, and focus rings. Always high contrast against white (`>6.7:1` on `#1D4ED8`, `>10:1` on `#1E3A8A`).
- **Energy Saffron (`#EA580C` decorative / `#C2410C` white-text CTA):** Warm Maharashtra-resonant energy strictly reserved for primary conversion CTAs, streak highlights, and brand logo peak vertices. `#C2410C` ensures WCAG AA contrast with white text (`>=5.1:1`).
- **Success Emerald (`#047857` text / `#ECFDF5` tint):** Verified answers, FREE demo tags, active PRO pass, and completion milestones.
- **Paper Neutral (`#F8FAFC` canvas, `#FFFFFF` cards, `#0F172A` ink):** Clean high-legibility light surface designed for bright daylight and evening mobile study.
- **Rule:** Never place gray text on colored surfaces — tint secondary copy from that surface's hue or white/cream with verified contrast.

## Typography

- **Latin UI & Headings:** `Plus Jakarta Sans` (400–800) bundled via `next/font/google`.
- **Marathi / Devanagari Body & Headings:** `Noto Sans Devanagari` (400–800) bundled via `next/font/google` so every phone renders identical crisp Devanagari without relying on OS fallback fonts.
- **Numbers, Timers & Formulas:** `JetBrains Mono` with `font-variant-numeric: tabular-nums` so countdown timers, marks, and live 3D values never jitter.
- **Measure & Hierarchy:** Cap long prose at `65ch`, keep heading tracking between `-0.025em` and `-0.015em` (never tighter than `-0.04em`), and always pair Marathi + English terms cleanly across all 3 language modes (`mr`, `semi`, `en`).

## Brand Logo (`<SpardhaLogo />`)

- One unified bespoke SVG mark used across `PublicHeader`, `AppShell`, `/login`, and PWA icons (`public/icons/icon.svg`):
  - Rounded cobalt tile (`#1E3A8A` → `#1D4ED8`).
  - Crisp white isometric 3D cube/hexagon silhouette representing **spatial 3D clarity**.
  - Subtle inner diagonal depth lines forming an upward **"3D Spark / Summit"** peak.
  - Energy Saffron (`#F97316` / `#EA580C`) apex & center focal nodes anchoring the eye.
- Never replace the brand mark with a generic Lucide `<Box />` icon.

## Layout, Elevation & Shape

- **Consistent Radii:** Cards `16px` (`rounded-2xl`), buttons/inputs `12px` (`rounded-xl`), small tags/badges `9999px` (`rounded-full`).
- **Single Elevation Rule:** Declare elevation once per surface — use either a crisp `1px` border (`border-slate-200`) OR a soft offset shadow (`shadow-sm` / `shadow-md`), never thick borders stacked under wide blurry shadows. Avoid nested cards inside cards.
- **No AI-Slop Scaffolds:** Do not stack identical 4-column icon+heading+text card grids or generic 3-stat strips in place of real interactive previews. Always ask: *"What is the student trying to decide, and what helps them decide?"*
- **Full i18n Fidelity:** Every user-facing heading, badge, CTA, and card on public and app pages must respect `t({ mr, semi, en })`.

## Mobile-Native PWA & Motion Floor

- **Viewport Units:** Use `min-h-svh` on marketing/landing pages (prevents jumps when mobile URL bars collapse) and `min-h-dvh` on focused app shells.
- **No Input Auto-Zoom:** All `<input>`, `<select>`, and `<textarea>` elements use minimum `16px` font size on mobile (`text-base sm:text-sm`).
- **Touch & Overscroll:** Global `overscroll-behavior: none`, `-webkit-tap-highlight-color: transparent`, `touch-action: manipulation` on buttons/controls, tactile `:active` press (`scale-[0.97]`), and `env(safe-area-inset-bottom)` on the bottom dock.
- **Hover Gating:** Tailwind v4 `hover:` only applies on hover-capable devices — never trap touch devices in sticky hover states.
- **Motion & Accessibility:** Respect `@media (prefers-reduced-motion: reduce)` globally. Use short `ease-out` (`150–250ms`) transitions for dropdowns, tabs, and press states; keep heavy 3D interactivity inside dedicated functional canvases (`Three.js` labs) so mobile landing pages stay fast on 4G.

## State Patterns (GOV.UK / IBM Carbon / GitHub Primer)

- **Errors (GOV.UK style):** Summarize form errors clearly at the top or directly beside the invalid field with recovery instructions — never vague "Something went wrong".
- **Empty States (IBM Carbon style):** Explain *why* a list is empty and offer **1 clear primary action** to start studying.
- **Loading States (GitHub Primer style):** Show explicit spinner/disabled state and action text (e.g. `"Saving…"`, `"Signing in…"`) on every async button so students never double-tap.
- **Online-Only Honesty:** Always be clear when an action requires an active internet connection (`!isOnline` banner).
