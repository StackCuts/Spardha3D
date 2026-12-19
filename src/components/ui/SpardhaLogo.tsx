import React from "react";
import { cn } from "@/lib/utils";

interface SpardhaLogoProps {
  /** Width & height classes; defaults to 32px. */
  className?: string;
  /** Accessible label when rendered alone without adjacent brand text. */
  label?: string;
}

/**
 * Unified bespoke SVG brand mark for Spardha3D — matches `public/icons/icon.svg`.
 * Renders a crisp 3D isometric cube with a saffron top-facet diamond & apex node.
 */
export function SpardhaLogo({ className, label }: SpardhaLogoProps) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const bgId = `spardha-bg-${uid}`;
  const topId = `spardha-top-${uid}`;
  const rightId = `spardha-right-${uid}`;
  const coreId = `spardha-core-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      fill="none"
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={cn("h-8 w-8 shrink-0 select-none", className)}
    >
      <defs>
        <linearGradient id={bgId} x1="0" y1="0" x2="512" y2="512" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#1E3A8A" />
          <stop offset="60%" stopColor="#1D4ED8" />
          <stop offset="100%" stopColor="#172554" />
        </linearGradient>
        <linearGradient id={topId} x1="128" y1="96" x2="384" y2="256" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#BFDBFE" stopOpacity="0.16" />
        </linearGradient>
        <linearGradient id={rightId} x1="256" y1="184" x2="394" y2="410" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F172A" stopOpacity="0.10" />
          <stop offset="100%" stopColor="#0F172A" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={coreId} x1="210" y1="138" x2="302" y2="218" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FDBA74" />
          <stop offset="45%" stopColor="#F97316" />
          <stop offset="100%" stopColor="#EA580C" />
        </linearGradient>
      </defs>

      <rect width="512" height="512" rx="116" fill={`url(#${bgId})`} />
      <rect x="12" y="12" width="488" height="488" rx="106" stroke="#FFFFFF" strokeOpacity="0.12" strokeWidth="4" />

      <polygon points="256,96 394,176 256,256 118,176" fill={`url(#${topId})`} />
      <polygon points="118,176 256,256 256,416 118,336" fill="#FFFFFF" fillOpacity="0.06" />
      <polygon points="256,256 394,176 394,336 256,416" fill={`url(#${rightId})`} />

      <polygon points="256,136 320,173 256,210 192,173" fill={`url(#${coreId})`} />

      <polygon
        points="256,96 394,176 394,336 256,416 118,336 118,176"
        stroke="#FFFFFF"
        strokeWidth="22"
        strokeLinejoin="round"
      />
      <polyline
        points="118,176 256,256 394,176"
        stroke="#FFFFFF"
        strokeWidth="20"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line x1="256" y1="256" x2="256" y2="416" stroke="#FFFFFF" strokeWidth="20" strokeLinecap="round" />

      <circle cx="256" cy="96" r="22" fill="#F97316" stroke="#FFFFFF" strokeWidth="8" />
    </svg>
  );
}
