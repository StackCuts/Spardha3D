"use client";

import React from "react";
import type { PyqDiagramId } from "@/lib/pyqs/types";

function BowtieVert({ x, y }: { x: number; y: number }) {
  return (
    <polygon
      points={`${x - 8},${y - 16} ${x + 8},${y - 16} ${x - 8},${y + 16} ${x + 8},${y + 16}`}
      fill="none"
      stroke="#0f172a"
      strokeWidth="1.8"
    />
  );
}

function BowtieHoriz({ x, y }: { x: number; y: number }) {
  return (
    <polygon
      points={`${x - 15},${y - 8} ${x - 15},${y + 8} ${x + 15},${y - 8} ${x + 15},${y + 8}`}
      fill="none"
      stroke="#0f172a"
      strokeWidth="1.8"
    />
  );
}

function DoubleArrowVert({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="#0f172a" strokeWidth="1.8" fill="none">
      <line x1={x} y1={y - 15} x2={x} y2={y + 15} />
      <polyline points={`${x - 3.5},${y - 10} ${x},${y - 16} ${x + 3.5},${y - 10}`} />
      <polyline points={`${x - 3.5},${y + 10} ${x},${y + 16} ${x + 3.5},${y + 10}`} />
    </g>
  );
}

function DoubleArrowHoriz({ x, y }: { x: number; y: number }) {
  return (
    <g stroke="#0f172a" strokeWidth="1.8" fill="none">
      <line x1={x - 18} y1={y} x2={x + 18} y2={y} />
      <polyline points={`${x - 13},${y - 3.5} ${x - 19},${y} ${x - 13},${y + 3.5}`} />
      <polyline points={`${x + 13},${y - 3.5} ${x + 19},${y} ${x + 13},${y + 3.5}`} />
    </g>
  );
}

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

  if (id === "amravati-2026-q32-rect") {
    const rows = 2;
    const cols = 3;
    const cellW = 58;
    const cellH = 38;
    const padX = 12;
    const padY = 10;
    const width = padX * 2 + cols * cellW;
    const height = padY * 2 + rows * cellH;
    return (
      <div className="my-2 inline-block rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-auto w-52 max-w-full"
          role="img"
          aria-label="2 by 3 rectangle grid for counting total rectangles"
        >
          {Array.from({ length: rows }).map((_, r) =>
            Array.from({ length: cols }).map((__, c) => (
              <rect
                key={`${r}-${c}`}
                x={padX + c * cellW}
                y={padY + r * cellH}
                width={cellW}
                height={cellH}
                fill="#ffffff"
                stroke="#0f172a"
                strokeWidth="2"
              />
            )),
          )}
        </svg>
      </div>
    );
  }

  if (id === "amravati-2026-q33-series") {
    return (
      <div className="my-2 rounded-xl border border-slate-200 bg-white p-3 shadow-2xs space-y-3">
        <svg viewBox="0 0 360 72" className="h-auto w-full max-w-md" role="img" aria-label="4-panel figure series ending in question mark">
          <rect x="6" y="6" width="84" height="58" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
          <rect x="90" y="6" width="90" height="58" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
          <rect x="180" y="6" width="90" height="58" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
          <rect x="270" y="6" width="84" height="58" fill="#fffbeb" stroke="#0f172a" strokeWidth="1.8" />
          {/* Panel 1: vertical lollipop */}
          <circle cx="48" cy="21" r="6" fill="none" stroke="#0f172a" strokeWidth="1.8" />
          <line x1="48" y1="27" x2="48" y2="52" stroke="#0f172a" strokeWidth="1.8" />
          {/* Panel 2: up arrow + horiz lollipop */}
          <line x1="108" y1="16" x2="108" y2="52" stroke="#0f172a" strokeWidth="1.8" />
          <polyline points="104,22 108,14 112,22" fill="none" stroke="#0f172a" strokeWidth="1.8" />
          <line x1="122" y1="35" x2="156" y2="35" stroke="#0f172a" strokeWidth="1.8" />
          <circle cx="163" cy="35" r="6" fill="none" stroke="#0f172a" strokeWidth="1.8" />
          {/* Panel 3: vert hourglass + right arrow */}
          <BowtieVert x={200} y={35} />
          <line x1="216" y1="35" x2="256" y2="35" stroke="#0f172a" strokeWidth="1.8" />
          <polyline points="250,31 258,35 250,39" fill="none" stroke="#0f172a" strokeWidth="1.8" />
          {/* Panel 4: ? */}
          <text x="312" y="42" textAnchor="middle" fontSize="22" fontWeight="800" fill="#b45309">?</text>
        </svg>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center">
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 96 58" className="h-14 w-24">
              <rect x="6" y="4" width="84" height="50" fill="#fff" stroke="#0f172a" strokeWidth="1.6" />
              <DoubleArrowVert x={26} y={29} />
              <BowtieVert x={64} y={29} />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">A</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 96 58" className="h-14 w-24">
              <rect x="6" y="4" width="84" height="50" fill="#fff" stroke="#0f172a" strokeWidth="1.6" />
              <DoubleArrowVert x={24} y={29} />
              <BowtieHoriz x={61} y={29} />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">B</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 96 58" className="h-14 w-24">
              <rect x="6" y="4" width="84" height="50" fill="#fff" stroke="#0f172a" strokeWidth="1.6" />
              <BowtieHoriz x={34} y={29} />
              <DoubleArrowVert x={71} y={29} />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">C</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 96 58" className="h-14 w-24">
              <rect x="6" y="4" width="84" height="50" fill="#fff" stroke="#0f172a" strokeWidth="1.6" />
              <BowtieVert x={48} y={22} />
              <DoubleArrowHoriz x={48} y={45} />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">D</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "amravati-2026-q34-dice") {
    const cells = [
      { x: 56, y: 8, label: "४" },
      { x: 14, y: 44, label: "१" },
      { x: 56, y: 44, label: "५" },
      { x: 56, y: 80, label: "२" },
      { x: 98, y: 80, label: "३" },
      { x: 56, y: 116, label: "६" },
    ];
    return (
      <div className="my-2 inline-block rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg viewBox="0 0 156 160" className="h-36 w-36" role="img" aria-label="Unfolded cube net showing faces 4, 1, 5, 2, 3, 6">
          {cells.map((c, idx) => (
            <g key={idx}>
              <rect
                x={c.x}
                y={c.y}
                width={42}
                height={36}
                fill={c.label === "२" ? "#eff6ff" : "#ffffff"}
                stroke="#0f172a"
                strokeWidth="1.8"
              />
              <text x={c.x + 21} y={c.y + 23} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0f172a">
                {c.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (id === "amravati-2026-q43-pattern") {
    return (
      <div className="my-2 rounded-xl border border-slate-200 bg-white p-3 shadow-2xs space-y-3">
        <svg viewBox="0 0 130 130" className="h-28 w-28" role="img" aria-label="2 by 2 symmetric geometric pattern missing bottom-right cell">
          <rect x="10" y="10" width="110" height="110" fill="#ffffff" stroke="#0f172a" strokeWidth="2.2" />
          <line x1="65" y1="10" x2="65" y2="120" stroke="#0f172a" strokeWidth="2" />
          <line x1="10" y1="65" x2="120" y2="65" stroke="#0f172a" strokeWidth="2" />
          {/* Top-Left */}
          <line x1="10" y1="10" x2="65" y2="65" stroke="#0f172a" strokeWidth="2" />
          <line x1="10" y1="65" x2="37.5" y2="37.5" stroke="#0f172a" strokeWidth="2" />
          {/* Top-Right */}
          <line x1="120" y1="10" x2="65" y2="65" stroke="#0f172a" strokeWidth="2" />
          <line x1="120" y1="65" x2="92.5" y2="37.5" stroke="#0f172a" strokeWidth="2" />
          {/* Bottom-Left */}
          <line x1="10" y1="120" x2="65" y2="65" stroke="#0f172a" strokeWidth="2" />
          <line x1="10" y1="65" x2="37.5" y2="92.5" stroke="#0f172a" strokeWidth="2" />
          {/* Bottom-Right placeholder */}
          <rect x="66" y="66" width="53" height="53" fill="#fffbeb" />
          <text x="92" y="100" textAnchor="middle" fontSize="22" fontWeight="800" fill="#b45309">?</text>
        </svg>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 64 64" className="h-14 w-14">
              <rect x="7" y="7" width="50" height="50" fill="#fff" stroke="#0f172a" strokeWidth="1.8" />
              <line x1="7" y1="57" x2="57" y2="7" stroke="#0f172a" strokeWidth="1.8" />
              <line x1="7" y1="7" x2="32" y2="32" stroke="#0f172a" strokeWidth="1.8" />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">A</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 64 64" className="h-14 w-14">
              <rect x="7" y="7" width="50" height="50" fill="#fff" stroke="#0f172a" strokeWidth="1.8" />
              <line x1="7" y1="7" x2="57" y2="57" stroke="#0f172a" strokeWidth="1.8" />
              <line x1="57" y1="7" x2="32" y2="32" stroke="#0f172a" strokeWidth="1.8" />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">B</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 64 64" className="h-14 w-14">
              <rect x="7" y="7" width="50" height="50" fill="#fff" stroke="#0f172a" strokeWidth="1.8" />
              <line x1="7" y1="7" x2="57" y2="57" stroke="#0f172a" strokeWidth="1.8" />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">C</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 64 64" className="h-14 w-14">
              <rect x="7" y="7" width="50" height="50" fill="#fff" stroke="#0f172a" strokeWidth="1.8" />
              <line x1="7" y1="57" x2="57" y2="7" stroke="#0f172a" strokeWidth="1.8" />
              <line x1="57" y1="57" x2="32" y2="32" stroke="#0f172a" strokeWidth="1.8" />
            </svg>
            <span className="text-[11px] font-bold text-slate-700">D</span>
          </div>
        </div>
      </div>
    );
  }

  if (id === "thane-2026-q16-grid") {
    const rows = [
      ["81", "5", "4"],
      ["361", "10", "9"],
      ["144", "?", "7"],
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

  if (id === "thane-2026-q98-strip") {
    const cells = ["1", "2", "4", "7", "11", "16", "?"];
    return (
      <div className="my-2 inline-block max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <table className="border-collapse text-center text-sm font-bold text-slate-900">
          <tbody>
            <tr>
              {cells.map((val, idx) => (
                <td
                  key={idx}
                  className={`h-10 w-10 border border-slate-800 ${
                    val === "?" ? "bg-amber-50 text-amber-700" : "bg-white"
                  }`}
                >
                  {val}
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
    );
  }

  if (id === "navi-2026-q4-circles") {
    const circles = [
      { top: "D", bl: "A", br: "F", isQ: false },
      { top: "G", bl: "D", br: "I", isQ: false },
      { top: "?", bl: "H", br: "A", isQ: true },
    ];
    return (
      <div className="my-2 inline-block max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg viewBox="0 0 330 110" className="h-28 w-[330px] max-w-full" role="img" aria-label="Three circles with 3 sectors each">
          {circles.map((c, idx) => {
            const cx = 55 + idx * 110;
            const cy = 55;
            const r = 42;
            const dx = Math.round(r * Math.cos(Math.PI / 6));
            const dy = Math.round(r * Math.sin(Math.PI / 6));
            return (
              <g key={idx}>
                <circle cx={cx} cy={cy} r={r} fill={c.isQ ? "#fffbeb" : "#ffffff"} stroke="#0f172a" strokeWidth="2" />
                <line x1={cx} y1={cy} x2={cx - dx} y2={cy - dy} stroke="#0f172a" strokeWidth="1.8" />
                <line x1={cx} y1={cy} x2={cx + dx} y2={cy - dy} stroke="#0f172a" strokeWidth="1.8" />
                <line x1={cx} y1={cy} x2={cx} y2={cy + r} stroke="#0f172a" strokeWidth="1.8" />
                <text x={cx} y={cy - 18} textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="800" fill={c.isQ ? "#b45309" : "#0f172a"}>
                  {c.top}
                </text>
                <text x={cx - 17} y={cy + 14} textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="700" fill="#0f172a">
                  {c.bl}
                </text>
                <text x={cx + 17} y={cy + 14} textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="700" fill="#0f172a">
                  {c.br}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (id === "navi-2026-q8-boxes") {
    const boxes = [
      { tl: "8", tr: "7", bl: "6", br: "11", center: "2", isQ: false },
      { tl: "3", tr: "2", bl: "4", br: "7", center: "6", isQ: false },
      { tl: "8", tr: "1", bl: "9", br: "5", center: "?", isQ: true },
    ];
    return (
      <div className="my-2 inline-block max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg viewBox="0 0 360 110" className="h-28 w-[360px] max-w-full" role="img" aria-label="Three number boxes with corner values">
          {boxes.map((b, idx) => {
            const x = 32 + idx * 118;
            const y = 26;
            const w = 64;
            const h = 48;
            return (
              <g key={idx}>
                <rect x={x} y={y} width={w} height={h} fill={b.isQ ? "#fffbeb" : "#ffffff"} stroke="#0f172a" strokeWidth="2" />
                <text x={x + w / 2} y={y + h / 2} textAnchor="middle" dominantBaseline="central" fontSize="17" fontWeight="800" fill={b.isQ ? "#b45309" : "#0f172a"}>
                  {b.center}
                </text>
                <text x={x - 10} y={y - 8} textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="700" fill="#0f172a">{b.tl}</text>
                <text x={x + w + 10} y={y - 8} textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="700" fill="#0f172a">{b.tr}</text>
                <text x={x - 10} y={y + h + 10} textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="700" fill="#0f172a">{b.bl}</text>
                <text x={x + w + 12} y={y + h + 10} textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="700" fill="#0f172a">{b.br}</text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (id === "navi-2026-q11-venn") {
    return (
      <div className="my-2 inline-block max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg viewBox="0 0 360 150" className="h-36 w-[360px] max-w-full" role="img" aria-label="Venn diagram options A, B, C, D">
          <g>
            <text x="12" y="22" fontSize="13" fontWeight="800" fill="#0f172a">A</text>
            <circle cx="62" cy="40" r="24" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="62" cy="40" r="10" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="106" cy="40" r="10" fill="none" stroke="#0f172a" strokeWidth="1.8" />
          </g>
          <g>
            <text x="195" y="22" fontSize="13" fontWeight="800" fill="#0f172a">B</text>
            <circle cx="258" cy="40" r="24" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="247" cy="40" r="8" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="269" cy="40" r="8" fill="none" stroke="#0f172a" strokeWidth="1.8" />
          </g>
          <g>
            <text x="12" y="96" fontSize="13" fontWeight="800" fill="#0f172a">C</text>
            <circle cx="68" cy="114" r="24" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="61" cy="114" r="9" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="75" cy="114" r="9" fill="none" stroke="#0f172a" strokeWidth="1.8" />
          </g>
          <g>
            <text x="195" y="96" fontSize="13" fontWeight="800" fill="#0f172a">D</text>
            <circle cx="238" cy="114" r="18" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="264" cy="114" r="18" fill="none" stroke="#0f172a" strokeWidth="1.8" />
            <circle cx="290" cy="114" r="18" fill="none" stroke="#0f172a" strokeWidth="1.8" />
          </g>
        </svg>
      </div>
    );
  }

  if (id === "navi-2026-q12-dice") {
    const dice = [
      { top: "2", left: "3", right: "4" },
      { top: "1", left: "3", right: "2" },
      { top: "6", left: "2", right: "4" },
    ];
    return (
      <div className="my-2 inline-block max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg viewBox="0 0 330 112" className="h-28 w-[330px] max-w-full" role="img" aria-label="Three positions of a dice">
          {dice.map((d, idx) => {
            const ox = 55 + idx * 110;
            const oy = 56;
            const topPts = `${ox},${oy - 36} ${ox + 34},${oy - 18} ${ox},${oy} ${ox - 34},${oy - 18}`;
            const leftPts = `${ox - 34},${oy - 18} ${ox},${oy} ${ox},${oy + 36} ${ox - 34},${oy + 18}`;
            const rightPts = `${ox},${oy} ${ox + 34},${oy - 18} ${ox + 34},${oy + 18} ${ox},${oy + 36}`;
            return (
              <g key={idx}>
                <polygon points={topPts} fill="#f8fafc" stroke="#0f172a" strokeWidth="1.8" />
                <polygon points={leftPts} fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
                <polygon points={rightPts} fill="#f1f5f9" stroke="#0f172a" strokeWidth="1.8" />
                <text x={ox} y={oy - 17} textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="800" fill="#0f172a">{d.top}</text>
                <text x={ox - 17} y={oy + 9} textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="800" fill="#0f172a">{d.left}</text>
                <text x={ox + 17} y={oy + 9} textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="800" fill="#0f172a">{d.right}</text>
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (id === "navi-2026-q13-grid") {
    return (
      <div className="my-2 inline-block max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg viewBox="0 0 120 120" className="h-28 w-28" role="img" aria-label="3 by 3 square grid">
          {[0, 1, 2, 3].map((i) => (
            <g key={i}>
              <line x1={12} y1={12 + i * 32} x2={108} y2={12 + i * 32} stroke="#0f172a" strokeWidth="2" />
              <line x1={12 + i * 32} y1={12} x2={12 + i * 32} y2={108} stroke="#0f172a" strokeWidth="2" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (id === "navi-2026-q22-arrows") {
    return (
      <div className="my-2 inline-block max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg viewBox="0 0 360 112" className="h-28 w-[360px] max-w-full" role="img" aria-label="Four arrow pinwheel figures">
          {[1, 2, 3, 4].map((num, idx) => {
            const x = 10 + idx * 85;
            const cx = x + 42.5;
            const cy = 62;
            return (
              <g key={num}>
                <text x={cx} y={14} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0f172a">{num}</text>
                <rect x={x} y={22} width="85" height="80" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
                {num === 1 && (
                  <g stroke="#0f172a" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <line x1={cx} y1={cy + 24} x2={cx} y2={cy - 26} />
                    <polyline points={`${cx - 5},${cy - 19} ${cx},${cy - 27} ${cx + 5},${cy - 19}`} />
                    <line x1={cx} y1={cy + 24} x2={cx - 18} y2={cy + 24} />
                    <polyline points={`${cx - 22},${cy - 16} ${cx - 22},${cy} ${cx + 22},${cy} ${cx + 22},${cy + 16}`} />
                  </g>
                )}
                {num === 2 && (
                  <g stroke="#0f172a" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <line x1={cx - 22} y1={cy} x2={cx + 26} y2={cy} />
                    <polyline points={`${cx + 19},${cy - 5} ${cx + 27},${cy} ${cx + 19},${cy + 5}`} />
                    <line x1={cx - 22} y1={cy} x2={cx - 22} y2={cy - 18} />
                    <polyline points={`${cx + 18},${cy - 22} ${cx},${cy - 22} ${cx},${cy + 22} ${cx - 18},${cy + 22}`} />
                  </g>
                )}
                {num === 3 && (
                  <g stroke="#0f172a" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <line x1={cx} y1={cy - 24} x2={cx} y2={cy + 26} />
                    <polyline points={`${cx - 5},${cy + 19} ${cx},${cy + 27} ${cx + 5},${cy + 19}`} />
                    <line x1={cx} y1={cy - 24} x2={cx - 18} y2={cy - 24} />
                    <polyline points={`${cx - 22},${cy + 16} ${cx - 22},${cy} ${cx + 22},${cy} ${cx + 22},${cy - 16}`} />
                  </g>
                )}
                {num === 4 && (
                  <g stroke="#0f172a" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <line x1={cx + 22} y1={cy} x2={cx - 26} y2={cy} />
                    <polyline points={`${cx - 19},${cy - 5} ${cx - 27},${cy} ${cx - 19},${cy + 5}`} />
                    <line x1={cx + 22} y1={cy} x2={cx + 22} y2={cy + 18} />
                    <polyline points={`${cx + 18},${cy - 22} ${cx},${cy - 22} ${cx},${cy + 22} ${cx - 18},${cy + 22}`} />
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (id === "navi-2026-q23-mirror") {
    const opts = [
      {
        label: "A",
        glyphs: [
          { ch: "S", sx: -1, sy: 1 },
          { ch: "U", sx: 1, sy: -1 },
          { ch: "N", sx: 1, sy: 1 },
        ],
      },
      {
        label: "B",
        glyphs: [
          { ch: "S", sx: 1, sy: 1 },
          { ch: "U", sx: 1, sy: -1 },
          { ch: "N", sx: -1, sy: 1 },
        ],
      },
      {
        label: "C",
        glyphs: [
          { ch: "N", sx: -1, sy: 1 },
          { ch: "U", sx: 1, sy: 1 },
          { ch: "S", sx: -1, sy: 1 },
        ],
      },
      {
        label: "D",
        glyphs: [
          { ch: "S", sx: -1, sy: 1 },
          { ch: "U", sx: 1, sy: -1 },
          { ch: "N", sx: -1, sy: 1 },
        ],
      },
    ];
    return (
      <div className="my-2 inline-block max-w-full overflow-x-auto rounded-xl border border-slate-200 bg-white p-2.5 shadow-2xs">
        <svg viewBox="0 0 360 148" className="h-36 w-[360px] max-w-full" role="img" aria-label="Mirror image of SUN with options A, B, C, D">
          <rect x="112" y="8" width="96" height="36" fill="#f8fafc" stroke="#0f172a" strokeWidth="2" />
          <text x="160" y="27" textAnchor="middle" dominantBaseline="central" fontSize="22" fontWeight="800" letterSpacing="4" fill="#0f172a">SUN</text>
          <line x1="222" y1="4" x2="222" y2="48" stroke="#64748b" strokeWidth="2" strokeDasharray="4 3" />
          {opts.map((opt, idx) => {
            const col = idx % 2;
            const row = Math.floor(idx / 2);
            const x = 16 + col * 176;
            const y = 60 + row * 44;
            return (
              <g key={opt.label}>
                <text x={x} y={y + 18} dominantBaseline="central" fontSize="14" fontWeight="800" fill="#0f172a">{opt.label}</text>
                <rect x={x + 24} y={y} width="96" height="34" fill="#ffffff" stroke="#0f172a" strokeWidth="1.8" />
                {opt.glyphs.map((g, gi) => {
                  const gx = x + 46 + gi * 26;
                  const gy = y + 17;
                  return (
                    <g key={gi} transform={`translate(${gx}, ${gy}) scale(${g.sx}, ${g.sy})`}>
                      <text x="0" y="0" textAnchor="middle" dominantBaseline="central" fontSize="21" fontWeight="800" fill="#0f172a">
                        {g.ch}
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  if (id === "talathi-2023-s1-q1-venn") {
    return (
      <div className="my-2 overflow-hidden rounded-xl border border-indigo-200 bg-white p-2.5">
        <svg viewBox="0 0 320 178" className="mx-auto block w-full max-w-[330px]" aria-label="Syllogism Venn Diagram for Talathi 2023 Q1">
          <circle cx="122" cy="92" r="66" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.2" />
          <text x="108" y="42" textAnchor="middle" fontSize="13" fontWeight="800" fill="#1d4ed8">लेण्या (L)</text>
          <circle cx="108" cy="100" r="38" fill="#e0e7ff" stroke="#4f46e5" strokeWidth="2.2" />
          <text x="96" y="102" textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#3730a3">गुहा (G)</text>
          <circle cx="198" cy="100" r="48" fill="#ecfdf5" fillOpacity="0.72" stroke="#059669" strokeWidth="2.2" />
          <text x="218" y="102" textAnchor="middle" fontSize="13" fontWeight="800" fill="#047857">घरे (H)</text>
          <text x="160" y="170" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#334155">
            सर्व गुहा ⊂ लेण्या व काही गुहा ∩ घरे ⇒ घरे ∩ लेण्या नक्की!
          </text>
        </svg>
      </div>
    );
  }

  if (id === "talathi-2023-s1-q6-venn") {
    return (
      <div className="my-2 overflow-hidden rounded-xl border border-amber-200 bg-white p-2.5">
        <svg viewBox="0 0 340 132" className="mx-auto block w-full max-w-[340px]" aria-label="Syllogism Venn Diagram for Talathi 2023 Q6">
          <circle cx="62" cy="58" r="38" fill="#fef3c7" fillOpacity="0.7" stroke="#d97706" strokeWidth="2" />
          <text x="52" y="61" textAnchor="middle" fontSize="12" fontWeight="800" fill="#92400e">डाळी</text>
          <circle cx="130" cy="58" r="38" fill="#dbeafe" fillOpacity="0.65" stroke="#2563eb" strokeWidth="2" />
          <text x="130" y="61" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#1e40af">कडधान्ये</text>
          <circle cx="198" cy="58" r="38" fill="#dcfce7" fillOpacity="0.65" stroke="#16a34a" strokeWidth="2" />
          <text x="198" y="61" textAnchor="middle" fontSize="12" fontWeight="800" fill="#166534">बिया</text>
          <circle cx="266" cy="58" r="38" fill="#fae8ff" fillOpacity="0.65" stroke="#9333ea" strokeWidth="2" />
          <text x="276" y="61" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6b21a8">काजू</text>
          <text x="170" y="118" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#475569">
            डाळी↔बिया व कडधान्ये↔काजू यांत थेट छेद नाही ⇒ दोन्ही असत्य!
          </text>
        </svg>
      </div>
    );
  }

  if (id === "mpsc-2023-q95-seating") {
    const seats = ["B", "E", "G", "F", "D", "C", "A"];
    return (
      <div className="my-2 overflow-hidden rounded-xl border border-indigo-200 bg-white p-2.5">
        <svg viewBox="0 0 360 120" className="mx-auto block w-full max-w-[360px]" aria-label="Seating Order Diagram for MPSC 2023 Q95">
          <text x="20" y="22" fontSize="11" fontWeight="700" fill="#475569">उत्तर टोक (North)</text>
          <text x="340" y="22" textAnchor="end" fontSize="11" fontWeight="700" fill="#475569">दक्षिण टोक (South)</text>
          <line x1="20" y1="34" x2="340" y2="34" stroke="#94a3b8" strokeWidth="2" strokeDasharray="4 3" />
          {seats.map((s, idx) => {
            const x = 32 + idx * 45;
            const isG = s === "G";
            const isF = s === "F";
            return (
              <g key={s}>
                <rect
                  x={x - 16}
                  y={44}
                  width="32"
                  height="32"
                  rx="8"
                  fill={isF ? "#dcfce7" : isG ? "#dbeafe" : "#f8fafc"}
                  stroke={isF ? "#16a34a" : isG ? "#2563eb" : "#64748b"}
                  strokeWidth={isF || isG ? "2.4" : "1.6"}
                />
                <text x={x} y={64} textAnchor="middle" fontSize="14" fontWeight="800" fill="#0f172a">{s}</text>
                <text x={x} y={92} textAnchor="middle" fontSize="10" fontWeight="700" fill="#64748b">
                  {idx + 1}
                </text>
              </g>
            );
          })}
          <text x="180" y="111" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#15803d">
            पूर्वेकडे तोंड ⇒ उजवी बाजू दक्षिणेकडे → G च्या लगेच उजवीकडे F!
          </text>
        </svg>
      </div>
    );
  }

  if (id === "mpsc-2023-q99-compass") {
    return (
      <div className="my-2 overflow-hidden rounded-xl border border-emerald-200 bg-white p-2.5">
        <svg viewBox="0 0 340 192" className="mx-auto block w-full max-w-[340px]" aria-label="Direction Compass Diagram for MPSC 2023 Q99">
          <defs>
            <marker id="mpscArrowBlue" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#2563eb" />
            </marker>
            <marker id="mpscArrowGreen" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 8 5 L 0 9 z" fill="#059669" />
            </marker>
          </defs>
          <text x="115" y="20" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">उत्तर (N)</text>
          <text x="306" y="114" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">पूर्व (E)</text>
          <line x1="45" y1="150" x2="115" y2="150" stroke="#2563eb" strokeWidth="2.5" markerEnd="url(#mpscArrowBlue)" />
          <text x="80" y="164" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d4ed8">१. पूर्वेकडे</text>
          <line x1="115" y1="150" x2="115" y2="50" stroke="#2563eb" strokeWidth="2.5" markerEnd="url(#mpscArrowBlue)" />
          <text x="64" y="102" textAnchor="middle" fontSize="10" fontWeight="700" fill="#1d4ed8">२. 90° डावे (50m)</text>
          <line x1="115" y1="50" x2="177" y2="112" stroke="#0f172a" strokeWidth="2.6" />
          <circle cx="177" cy="112" r="4" fill="#0f172a" />
          <text x="182" y="130" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0f172a">३. 135° उजवे (आग्नेय / SE)</text>
          <line x1="177" y1="112" x2="228" y2="61" stroke="#059669" strokeWidth="2.8" markerEnd="url(#mpscArrowGreen)" />
          <text x="242" y="46" textAnchor="middle" fontSize="11" fontWeight="800" fill="#047857">डावा हात = ईशान्य (NE)</text>
          <text x="170" y="183" textAnchor="middle" fontSize="10" fontWeight="700" fill="#334155">
            तोंड आग्नेय (135°) कडे ⇒ 90° डावा हात ईशान्य (45° NE) कडे!
          </text>
        </svg>
      </div>
    );
  }

  if (id === "mpsc-2023-q100-venn") {
    return (
      <div className="my-2 overflow-hidden rounded-xl border border-slate-200 bg-white p-2.5">
        <svg viewBox="0 0 280 150" className="mx-auto block w-full max-w-[280px]" aria-label="Three-Circle Venn Diagram for MPSC 2023 Q100">
          <circle cx="90" cy="60" r="44" fill="none" stroke="#0f172a" strokeWidth="2.2" />
          <circle cx="190" cy="60" r="44" fill="none" stroke="#0f172a" strokeWidth="2.2" />
          <circle cx="140" cy="96" r="44" fill="none" stroke="#0f172a" strokeWidth="2.2" />
        </svg>
      </div>
    );
  }

  return (
    <div className="my-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] font-medium text-slate-500">
      Visual Reference ({id})
    </div>
  );
}
