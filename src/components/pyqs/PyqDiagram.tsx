"use client";

import React from "react";
import type { PyqDiagramId } from "@/lib/pyqs/types";

export function PyqDiagram({ id }: { id: PyqDiagramId }) {
  if (id === "pune-2026-q61-grid") {
    const rows = 4;
    const cols = 5;
    const cellW = 46;
    const cellH = 34;
    const padX = 12;
    const padY = 10;
    const width = padX * 2 + cols * cellW;
    const height = padY * 2 + rows * cellH;

    return (
      <div className="my-2 inline-block rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-56 max-w-full"
          role="img"
          aria-label="4 by 5 grid to count total rectangles"
        >
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => {
              const x = padX + c * cellW;
              const y = padY + r * cellH;
              const label =
                r === 0 ? String(c + 1) : c === 0 ? String(r + 1) : "";
              return (
                <g key={`${r}-${c}`}>
                  <rect
                    x={x}
                    y={y}
                    width={cellW}
                    height={cellH}
                    fill={r === 0 || c === 0 ? "#f8fafc" : "#ffffff"}
                    stroke="#1e293b"
                    strokeWidth="1.5"
                  />
                  {label && (
                    <text
                      x={x + cellW / 2}
                      y={y + cellH / 2 + 4}
                      textAnchor="middle"
                      fontSize="13"
                      fontWeight="700"
                      fill="#0f172a"
                    >
                      {label}
                    </text>
                  )}
                </g>
              );
            }),
          )}
        </svg>
      </div>
    );
  }

  if (id === "pune-2026-q63-venn") {
    return (
      <div className="my-2 rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {/* Option A: two concentric circles + one separate small circle */}
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 110 74" className="h-16 w-24" aria-label="Option A Venn diagram">
              <circle cx="38" cy="40" r="24" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="38" cy="40" r="11" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="82" cy="24" r="11" fill="none" stroke="#0f172a" strokeWidth="2" />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">A</span>
          </div>

          {/* Option B: one large outer circle with two separate inner circles */}
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 110 74" className="h-16 w-24" aria-label="Option B Venn diagram">
              <ellipse cx="55" cy="37" rx="44" ry="28" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="37" cy="37" r="13" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="73" cy="37" r="13" fill="none" stroke="#0f172a" strokeWidth="2" />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">B</span>
          </div>

          {/* Option C: one large circle + two separate circles outside */}
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 110 74" className="h-16 w-24" aria-label="Option C Venn diagram">
              <circle cx="34" cy="42" r="22" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="70" cy="22" r="11" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="94" cy="22" r="11" fill="none" stroke="#0f172a" strokeWidth="2" />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">C</span>
          </div>

          {/* Option D: three concentric circles */}
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 110 74" className="h-16 w-24" aria-label="Option D Venn diagram">
              <circle cx="55" cy="37" r="30" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="55" cy="37" r="20" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="55" cy="37" r="10" fill="none" stroke="#0f172a" strokeWidth="2" />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">D</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="my-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-500">
      Visual Reference ({id})
    </div>
  );
}
