"use client";

import React, { useMemo } from "react";
import katex from "katex";
import { cn } from "@/lib/utils";

interface MathFormulaProps {
  latex: string;
  display?: boolean;
  className?: string;
}

/** Renders mathematical expressions cleanly offline using KaTeX. */
export function MathFormula({
  latex,
  display = false,
  className,
}: MathFormulaProps) {
  const html = useMemo(() => {
    try {
      return katex.renderToString(latex, {
        displayMode: display,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return latex;
    }
  }, [latex, display]);

  return (
    <span
      className={cn(
        display
          ? "no-scrollbar block w-full overflow-x-auto py-1 text-[0.78em] sm:text-[0.95em] [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          : "inline-block align-middle leading-normal",
        className
      )}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
