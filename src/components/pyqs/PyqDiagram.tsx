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

  if (id === "akola-2026-q16-pie") {
    const cx = 145;
    const cy = 105;
    const r = 68;
    const toPt = (deg: number, rad = r) => {
      const a = (deg * Math.PI) / 180;
      return `${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`;
    };
    const sector = (s: number, e: number) =>
      `M ${cx},${cy} L ${toPt(s)} A ${r},${r} 0 ${e - s > 180 ? 1 : 0},1 ${toPt(e)} Z`;

    return (
      <div className="my-2 inline-block rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg
          viewBox="0 0 290 215"
          className="h-auto w-72 max-w-full"
          role="img"
          aria-label="Pie chart of construction expenses: Wood 110 degrees, Cement 75 degrees, Bricks 40 degrees, Iron 45 degrees, Sand 90 degrees"
        >
          <path d={sector(-90, 0)} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />
          <path d={sector(0, 45)} fill="#eff6ff" stroke="#0f172a" strokeWidth="1.6" />
          <path d={sector(45, 85)} fill="#fefce8" stroke="#0f172a" strokeWidth="1.6" />
          <path d={sector(85, 160)} fill="#f0fdf4" stroke="#0f172a" strokeWidth="1.6" />
          <path d={sector(160, 270)} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.6" />

          {/* Right angle square for Sand (90 degrees) */}
          <polyline
            points={`${cx},${cy - 12} ${cx + 12},${cy - 12} ${cx + 12},${cy}`}
            fill="none"
            stroke="#0f172a"
            strokeWidth="1.5"
          />

          {/* Angle labels inside sectors */}
          <text x="111" y="81" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">110°</text>
          <text x="122" y="142" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0f172a">75°</text>
          <text x="164" y="148" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#0f172a">40°</text>
          <text x="184" y="122" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1d4ed8">45°</text>

          {/* Pointer labels outside */}
          <line x1="193" y1="57" x2="215" y2="38" stroke="#334155" strokeWidth="1.2" />
          <text x="220" y="39" fontSize="11.5" fontWeight="700" fill="#0f172a">रेती (90°)</text>

          <line x1="208" y1="131" x2="228" y2="139" stroke="#1d4ed8" strokeWidth="1.2" />
          <text x="232" y="143" fontSize="11.5" fontWeight="700" fill="#1d4ed8">लोखंड</text>

          <line x1="174" y1="167" x2="188" y2="186" stroke="#334155" strokeWidth="1.2" />
          <text x="192" y="191" fontSize="11.5" fontWeight="700" fill="#0f172a">वीटा</text>

          <line x1="108" y1="162" x2="88" y2="185" stroke="#334155" strokeWidth="1.2" />
          <text x="44" y="192" fontSize="11.5" fontWeight="700" fill="#0f172a">सिमेंट</text>

          <line x1="89" y1="66" x2="64" y2="44" stroke="#334155" strokeWidth="1.2" />
          <text x="20" y="42" fontSize="11.5" fontWeight="700" fill="#0f172a">लाकूड</text>
        </svg>
      </div>
    );
  }

  if (id === "akola-2026-q27-venn") {
    return (
      <div className="my-2 rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          {/* Option A: two concentric circles + one separate outside */}
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 110 74" className="h-16 w-24" aria-label="Option A Venn diagram">
              <circle cx="38" cy="40" r="24" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="38" cy="40" r="11" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="80" cy="54" r="9" fill="none" stroke="#0f172a" strokeWidth="2" />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">A</span>
          </div>

          {/* Option B: two overlapping circles + one small outside */}
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 110 74" className="h-16 w-24" aria-label="Option B Venn diagram">
              <circle cx="34" cy="36" r="22" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="62" cy="36" r="22" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="94" cy="52" r="7" fill="none" stroke="#0f172a" strokeWidth="2" />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">B</span>
          </div>

          {/* Option C: one outer circle holding two separate inner circles */}
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 110 74" className="h-16 w-24" aria-label="Option C Venn diagram">
              <circle cx="55" cy="37" r="31" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="40" cy="39" r="11" fill="none" stroke="#0f172a" strokeWidth="2" />
              <circle cx="70" cy="39" r="11" fill="none" stroke="#0f172a" strokeWidth="2" />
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

  if (id === "akola-2026-q29-grid") {
    const rows = [
      ["225", "12", "81"],
      ["169", "10", "49"],
      ["121", "7", "?"],
    ];
    return (
      <div className="my-2 inline-block rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <table className="border-collapse text-center text-sm font-bold text-slate-900">
          <tbody>
            {rows.map((r, ri) => (
              <tr key={ri}>
                {r.map((val, ci) => (
                  <td
                    key={ci}
                    className={`h-10 w-16 border border-slate-800 ${
                      val === "?" ? "bg-amber-50 text-amber-700" : "bg-white"
                    }`}
                  >
                    {val}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  if (id === "akola-2026-q35-tri") {
    return (
      <div className="my-2 inline-block rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg
          viewBox="0 0 280 172"
          className="h-auto w-64 max-w-full"
          role="img"
          aria-label="Rectangle divided into 5 lower triangle segments and 3 upper segments"
        >
          <rect x="20" y="16" width="240" height="140" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
          {/* 5-segment lower fan from top-left (20,16) to bottom y=156 */}
          <line x1="20" y1="16" x2="60" y2="156" stroke="#0f172a" strokeWidth="1.7" />
          <line x1="20" y1="16" x2="104" y2="156" stroke="#0f172a" strokeWidth="1.7" />
          <line x1="20" y1="16" x2="150" y2="156" stroke="#0f172a" strokeWidth="1.7" />
          <line x1="20" y1="16" x2="200" y2="156" stroke="#0f172a" strokeWidth="1.7" />
          {/* Main diagonal from top-left (20,16) to bottom-right (260,156) */}
          <line x1="20" y1="16" x2="260" y2="156" stroke="#0f172a" strokeWidth="2" />
          {/* 2 rays from top-right (260,16) hitting diagonal */}
          <line x1="260" y1="16" x2="99" y2="62" stroke="#0f172a" strokeWidth="1.7" />
          <line x1="260" y1="16" x2="178" y2="108" stroke="#0f172a" strokeWidth="1.7" />
        </svg>
      </div>
    );
  }

  if (id === "akola-2026-q36-tree") {
    const trees = [
      { left: "0", right: "3", bottom: "27" },
      { left: "1", right: "2", bottom: "7" },
      { left: "3", right: "5", bottom: "X" },
    ];
    return (
      <div className="my-2 rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
        <div className="grid grid-cols-3 gap-2 max-w-md">
          {trees.map((t, idx) => (
            <svg
              key={idx}
              viewBox="0 0 110 92"
              className="h-24 w-full"
              role="img"
              aria-label={`Number tree ${idx + 1}: ${t.left}, ${t.right}, ${t.bottom}`}
            >
              <line x1="26" y1="26" x2="55" y2="48" stroke="#0f172a" strokeWidth="2" />
              <line x1="84" y1="26" x2="55" y2="48" stroke="#0f172a" strokeWidth="2" />
              <line x1="55" y1="48" x2="55" y2="70" stroke="#0f172a" strokeWidth="2" />
              <text x="20" y="20" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">{t.left}</text>
              <text x="90" y="20" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0f172a">{t.right}</text>
              <text
                x="55"
                y="86"
                textAnchor="middle"
                fontSize="14"
                fontWeight="800"
                fill={t.bottom === "X" ? "#b45309" : "#0f172a"}
              >
                {t.bottom}
              </text>
            </svg>
          ))}
        </div>
      </div>
    );
  }

  if (id === "akola-2026-q38-dice") {
    const diceList = [
      { top: "6", left: "5", front: "1" },
      { top: "6", left: "4", front: "3" },
    ];
    return (
      <div className="my-2 inline-flex flex-wrap items-center gap-4 rounded-xl border border-slate-200 bg-white p-3 shadow-2xs">
        {diceList.map((d, idx) => (
          <svg
            key={idx}
            viewBox="0 0 110 100"
            className="h-24 w-28"
            role="img"
            aria-label={`Dice ${idx + 1}: top ${d.top}, left ${d.left}, front ${d.front}`}
          >
            <polygon
              points="16,26 36,44 36,84 16,66"
              fill="#f8fafc"
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <polygon
              points="16,26 68,26 88,44 36,44"
              fill="#eff6ff"
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <polygon
              points="36,44 88,44 88,84 36,84"
              fill="#ffffff"
              stroke="#0f172a"
              strokeWidth="1.8"
            />
            <text x="52" y="39" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">{d.top}</text>
            <text x="26" y="61" textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">{d.left}</text>
            <text x="62" y="69" textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">{d.front}</text>
          </svg>
        ))}
      </div>
    );
  }

  return (
    <div className="my-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-500">
      Visual Reference ({id})
    </div>
  );
}
