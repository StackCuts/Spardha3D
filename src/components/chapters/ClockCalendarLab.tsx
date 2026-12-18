"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Sparkles,
  Zap,
} from "lucide-react";
import { ChapterGameArena } from "@/components/chapters/ChapterGameArena";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { Clock3DStageLoader } from "@/components/three/Clock3DStageLoader";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { MathFormula } from "@/components/ui/MathFormula";
import {
  CLOCK_CALENDAR_GAME_DECK,
  CLOCK_CALENDAR_MODULES,
} from "@/lib/chapters/clock-calendar";
import type { ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";
import { useProgress } from "@/lib/progress-store";

const WEEKDAY_NAMES = [
  { mr: "रविवार (Sunday)", en: "Sunday" },
  { mr: "सोमवार (Monday)", en: "Monday" },
  { mr: "मंगळवार (Tuesday)", en: "Tuesday" },
  { mr: "बुधवार (Wednesday)", en: "Wednesday" },
  { mr: "गुरुवार (Thursday)", en: "Thursday" },
  { mr: "शुक्रवार (Friday)", en: "Friday" },
  { mr: "शनिवार (Saturday)", en: "Saturday" },
];

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function CalendarOddDaysMiniLab() {
  const { t } = useLanguage();
  const [dateInput, setDateInput] = useState("1947-08-15");

  const parsed = useMemo(() => {
    const parts = dateInput.split("-").map(Number);
    const y = parts[0] && parts[0] >= 1600 && parts[0] <= 2400 ? parts[0] : 2026;
    const m = parts[1] && parts[1] >= 1 && parts[1] <= 12 ? parts[1] : 1;
    const isLeap = y % 400 === 0 || (y % 4 === 0 && y % 100 !== 0);
    const monthDays = [31, isLeap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const maxDay = monthDays[m - 1];
    const d = parts[2] && parts[2] >= 1 && parts[2] <= maxDay ? parts[2] : 1;

    // MPSC Odd-Day Breakdown for completed years (y - 1)
    const prevY = y - 1;
    const base400 = Math.floor(prevY / 400) * 400;
    const remCentury = Math.floor((prevY % 400) / 100) * 100;
    const centuryOddMap: Record<number, number> = { 0: 0, 100: 5, 200: 3, 300: 1 };
    const centuryOdd = centuryOddMap[remCentury] ?? 0;

    const remYears = prevY % 100;
    const leapYears = Math.floor(remYears / 4);
    const ordYears = remYears - leapYears;
    const yearsOdd = (leapYears * 2 + ordYears) % 7;

    let prevMonthsDays = 0;
    for (let i = 0; i < m - 1; i++) {
      prevMonthsDays += monthDays[i];
    }
    const monthsAndDateOdd = (prevMonthsDays + d) % 7;
    const totalOdd = (centuryOdd + yearsOdd + monthsAndDateOdd) % 7;

    const isCentury = y % 100 === 0;
    const isYearLeap = (yr: number) =>
      yr % 400 === 0 || (yr % 4 === 0 && yr % 100 !== 0);
    let oddSum = 0;
    let repeatYear = y + 6;
    for (let yr = y; yr < y + 45; yr++) {
      oddSum += isYearLeap(yr) ? 2 : 1;
      const candidate = yr + 1;
      if (oddSum % 7 === 0 && isYearLeap(candidate) === isLeap) {
        repeatYear = candidate;
        break;
      }
    }
    const repeatOffset = repeatYear - y;

    return {
      y,
      m,
      d,
      isLeap,
      isCentury,
      base400,
      remCentury,
      centuryOdd,
      remYears,
      leapYears,
      ordYears,
      yearsOdd,
      prevMonthsDays,
      monthsAndDateOdd,
      totalOdd,
      repeatYear,
      repeatOffset,
    };
  }, [dateInput]);

  const datePresets = [
    { label: "15 Aug 1947", val: "1947-08-15" },
    { label: "26 Jan 1950", val: "1950-01-26" },
    { label: "1900 Century Trap", val: "1900-02-28" },
    { label: "29 Feb 2024", val: "2024-02-29" },
  ];

  return (
    <Card className="border-emerald-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <CalendarDays className="h-4 w-4 text-emerald-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "दिनदर्शिका विषम दिवस व लीप वर्ष लॅब",
                semi: "Calendar Odd-Days & Leap Year Solver",
                en: "Interactive Calendar Odd-Days Lab",
              })}
            </h2>
          </div>
          <Badge variant="success" className="text-[10px]">
            MPSC Step-by-Step
          </Badge>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <input
            type="date"
            min="1600-01-01"
            max="2400-12-31"
            value={dateInput}
            onChange={(e) => {
              if (e.target.value) setDateInput(e.target.value);
            }}
            className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-extrabold text-slate-900 focus:border-emerald-600 focus:outline-none"
          />
          <div className="flex flex-wrap gap-1.5">
            {datePresets.map((p) => (
              <button
                key={p.val}
                type="button"
                onClick={() => setDateInput(p.val)}
                className={`rounded-lg px-2 py-1 text-[11px] font-bold cursor-pointer ${
                  dateInput === p.val
                    ? "bg-emerald-700 text-white"
                    : "border border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/70 p-2.5">
            <p className="text-[10px] font-bold text-emerald-700 uppercase">निघालेला वार (Weekday)</p>
            <p className="mt-0.5 text-sm font-extrabold text-emerald-950">
              {WEEKDAY_NAMES[parsed.totalOdd].mr}
            </p>
            <p className="text-[10px] text-emerald-800">
              एकूण विषम दिवस बाकी = {parsed.totalOdd}
            </p>
          </div>

          <div
            className={`rounded-xl border p-2.5 ${
              parsed.isLeap
                ? "border-indigo-200 bg-indigo-50/70"
                : "border-amber-200 bg-amber-50/70"
            }`}
          >
            <p className="text-[10px] font-bold text-slate-600 uppercase">
              वर्ष {parsed.y} तपासणी
            </p>
            <p className="mt-0.5 text-sm font-extrabold text-slate-900">
              {parsed.isLeap ? "लीप वर्ष (366 दिवस)" : "साधे वर्ष (365 दिवस)"}
            </p>
            <p className="text-[10px] text-slate-700">
              {parsed.isCentury
                ? parsed.isLeap
                  ? "शतक वर्ष ÷ 400 ने भाग जातो ✓"
                  : "शतक ट्रॅप: ÷ 400 नाही म्हणून साधे!"
                : parsed.isLeap
                  ? "÷ 4 ने पूर्ण भाग जातो (2 विषम दिवस)"
                  : "÷ 4 ने भाग जात नाही (1 विषम दिवस)"}
            </p>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-2.5">
            <p className="text-[10px] font-bold text-slate-500 uppercase">
              पुढील समान कॅलेंडर (ट्रिक)
            </p>
            <p className="mt-0.5 text-sm font-extrabold text-slate-900">
              {parsed.y} → {parsed.repeatYear} (+{parsed.repeatOffset})
            </p>
            <p className="text-[10px] text-slate-600">
              {parsed.isCentury && !parsed.isLeap
                ? "अ-लीप शतक वर्ष अपवाद (+6)"
                : `${parsed.y} mod 4 = ${parsed.y % 4} नियम लागू`}
            </p>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-[11px] text-slate-700 leading-relaxed">
          <span className="font-extrabold text-slate-900">MPSC Odd-Days मांडणी: </span>
          {parsed.base400}(0) + {parsed.remCentury}({parsed.centuryOdd}) + {parsed.remYears} वर्षे [
          {parsed.leapYears}L + {parsed.ordYears}O ≡ {parsed.yearsOdd}] +{" "}
          {MONTH_NAMES[parsed.m - 1]} {parsed.d} पर्यंतचे दिवस ({parsed.prevMonthsDays + parsed.d} ≡{" "}
          {parsed.monthsAndDateOdd}) ⇒ बेरीज mod 7 = <strong>{parsed.totalOdd}</strong> (
          {WEEKDAY_NAMES[parsed.totalOdd].en}).
        </div>
      </CardContent>
    </Card>
  );
}

export function ClockCalendarLab({ chapter }: { chapter: ChapterMeta }) {
  const { t } = useLanguage();
  const { completedModules } = useProgress();
  const [activeModIdx, setActiveModIdx] = useState(0);
  const [solutionTab, setSolutionTab] = useState<"basic" | "shortcut">("basic");

  const activeMod = CLOCK_CALENDAR_MODULES[activeModIdx] ?? CLOCK_CALENDAR_MODULES[0];

  const activeModuleTitle = useMemo(
    () => ({
      mr: `${chapter.title.mr} • ${activeMod.shortCode}`,
      semi: `${chapter.title.semi} • ${activeMod.shortCode}`,
      en: `${chapter.title.en} • ${activeMod.shortCode}`,
    }),
    [chapter.title, activeMod.shortCode],
  );

  return (
    <div className="space-y-4">
      {/* Module Switcher Pills (M1..M4) */}
      <div className="space-y-2">
        <div className="grid grid-cols-4 gap-1.5">
          {CLOCK_CALENDAR_MODULES.map((mod, idx) => {
            const isSelected = idx === activeModIdx;
            const isDone = Boolean(completedModules[mod.id]);
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => setActiveModIdx(idx)}
                className={`rounded-xl border px-2 py-2 text-center transition cursor-pointer ${
                  isSelected
                    ? "border-emerald-600 bg-emerald-50 text-emerald-950 shadow-xs ring-1 ring-emerald-200"
                    : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                }`}
              >
                <div className="flex items-center justify-center gap-1 text-xs font-extrabold">
                  <span>{mod.shortCode}</span>
                  {isDone && <CheckCircle2 className="h-3 w-3 text-emerald-600" />}
                </div>
                <p className="mt-0.5 truncate text-[10px] font-semibold">{mod.badge}</p>
              </button>
            );
          })}
        </div>

        <ModuleProgressBar
          moduleId={activeMod.id}
          href={chapter.href}
          title={activeModuleTitle}
        />
      </div>

      {/* 3D Interactive Clock & Mirror Stage */}
      <Card className="border-indigo-200 bg-white shadow-xs">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "3D घड्याळ, कोन व आरसा सिम्युलेटर",
                semi: "Interactive 3D Clock & Mirror Lab",
                en: "Interactive 3D Clock Angle & Mirror Lab",
              })}
            </h2>
            <Badge variant="success" className="text-[10px]">
              3D Live
            </Badge>
          </div>
          <Clock3DStageLoader />
        </CardContent>
      </Card>

      {/* Active Module Concept + Dual Solution + Exam Trap */}
      <Card className="border-slate-200 bg-white shadow-xs">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="inline-block rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-extrabold text-emerald-800">
                Module {activeModIdx + 1} of 4 • {activeMod.badge}
              </span>
              <h2 className="mt-1 text-base font-extrabold text-slate-900">
                {t(activeMod.title)}
              </h2>
              <p className="mt-0.5 text-xs text-slate-600 leading-relaxed">
                {t(activeMod.summary)}
              </p>
            </div>
            <Sparkles className="h-4 w-4 text-amber-500 shrink-0 mt-1" />
          </div>

          <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1">
            <button
              type="button"
              onClick={() => setSolutionTab("basic")}
              className={`inline-flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-extrabold cursor-pointer ${
                solutionTab === "basic"
                  ? "bg-white text-blue-800 shadow-xs"
                  : "text-slate-600"
              }`}
            >
              <BookOpen className="h-3.5 w-3.5" />
              पद्धत १: शून्य पाया
            </button>
            <button
              type="button"
              onClick={() => setSolutionTab("shortcut")}
              className={`inline-flex items-center justify-center gap-1 rounded-lg py-2 text-xs font-extrabold cursor-pointer ${
                solutionTab === "shortcut"
                  ? "bg-white text-orange-700 shadow-xs"
                  : "text-slate-600"
              }`}
            >
              <Zap className="h-3.5 w-3.5" />
              पद्धत २: १५s ट्रिक
            </button>
          </div>

          <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-800 space-y-2">
            {solutionTab === "basic" ? (
              <>
                <p className="font-extrabold text-blue-900">{t(activeMod.basicTitle)}</p>
                <p>{t(activeMod.basicBody)}</p>
              </>
            ) : (
              <>
                <p className="font-extrabold text-orange-800">{t(activeMod.shortcutTitle)}</p>
                <p>{t(activeMod.shortcutBody)}</p>
                <div className="rounded-lg border border-orange-200 bg-white px-2.5 py-2 overflow-x-auto text-center">
                  <MathFormula latex={activeMod.shortcutFormulaLatex} />
                </div>
              </>
            )}

            <div className="rounded-lg border border-slate-200 bg-white p-2.5 space-y-1">
              <p className="font-bold text-slate-900">{t(activeMod.examplePrompt)}</p>
              <p className="font-extrabold text-emerald-800">{t(activeMod.exampleAnswer)}</p>
            </div>

            <div className="flex items-start gap-2 rounded-lg border border-amber-200 bg-amber-50/90 p-2.5 text-amber-950">
              <AlertTriangle className="h-4 w-4 shrink-0 text-amber-600 mt-0.5" />
              <p className="text-[11px] font-semibold">{t(activeMod.examTrap)}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Interactive Calendar Odd-Days & Leap Year Lab */}
      <CalendarOddDaysMiniLab />

      {/* 60s Exam Speed Sprint + Match-the-Pairs Arena */}
      <ChapterGameArena deck={CLOCK_CALENDAR_GAME_DECK} />
    </div>
  );
}
