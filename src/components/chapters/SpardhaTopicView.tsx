"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Calculator,
  CheckCircle2,
  FileCheck2,
  Sparkles,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { AgesLab } from "@/components/chapters/AgesLab";
import { AveragesLab } from "@/components/chapters/AveragesLab";
import { BloodRelationsLab } from "@/components/chapters/BloodRelationsLab";
import { ClockCalendarLab } from "@/components/chapters/ClockCalendarLab";
import { CodingDecodingLab } from "@/components/chapters/CodingDecodingLab";
import { CountingMirrorLab } from "@/components/chapters/CountingMirrorLab";
import { DirectionSenseLab } from "@/components/chapters/DirectionSenseLab";
import { InterestLab } from "@/components/chapters/InterestLab";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { PercentageLab } from "@/components/chapters/PercentageLab";
import { ProfitLossLab } from "@/components/chapters/ProfitLossLab";
import { PuzzlesLab } from "@/components/chapters/PuzzlesLab";
import { RatioPartnershipLab } from "@/components/chapters/RatioPartnershipLab";
import { SeatingRankingLab } from "@/components/chapters/SeatingRankingLab";
import { SeriesLab } from "@/components/chapters/SeriesLab";
import { SpeedTrainsLab } from "@/components/chapters/SpeedTrainsLab";
import { TimeWorkLab } from "@/components/chapters/TimeWorkLab";
import { VennSyllogismLab } from "@/components/chapters/VennSyllogismLab";
import { DiceCubeStageLoader } from "@/components/three/DiceCubeStageLoader";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import type { BookId, ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";
import { getChapterNote } from "@/lib/notes";
import type { LiveModuleId } from "@/lib/progress-store";

function FoundationDivisibilityMiniLab() {
  const { t } = useLanguage();
  const [rawNum, setRawNum] = useState("4572");
  const cleanDigits = rawNum.replace(/\D/g, "").slice(0, 8) || "0";
  const num = Number(cleanDigits);
  const digitSum = cleanDigits
    .split("")
    .reduce((acc, ch) => acc + Number(ch), 0);

  let altOdd = 0;
  let altEven = 0;
  cleanDigits.split("").forEach((ch, idx) => {
    if (idx % 2 === 0) altOdd += Number(ch);
    else altEven += Number(ch);
  });
  const diff11 = Math.abs(altOdd - altEven);

  const checks = [
    { d: 2, ok: num % 2 === 0, reason: "शेवटचा अंक सम (0,2,4,6,8)" },
    { d: 3, ok: digitSum % 3 === 0, reason: `अंकांची बेरीज = ${digitSum} (÷ 3)` },
    { d: 4, ok: num % 4 === 0, reason: `शेवटचे २ अंक = ${cleanDigits.slice(-2)} (÷ 4)` },
    { d: 5, ok: num % 5 === 0, reason: "शेवटचा अंक 0 किंवा 5" },
    { d: 9, ok: digitSum % 9 === 0, reason: `अंकांची बेरीज = ${digitSum} (÷ 9)` },
    { d: 11, ok: diff11 % 11 === 0, reason: `पर्यायी अंकांचा फरक = ${diff11}` },
  ];

  return (
    <Card className="border-indigo-200 bg-white shadow-xs">
      <CardContent className="p-4 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Calculator className="h-4 w-4 text-indigo-700" />
            <h2 className="text-sm font-extrabold text-slate-900">
              {t({
                mr: "इंटरअ‍ॅक्टिव्ह विभाज्यता कसोटी लॅब",
                semi: "Interactive Divisibility Tester",
                en: "Interactive Divisibility Checker",
              })}
            </h2>
          </div>
          <Badge variant="outline" className="text-[10px]">
            2-sec Check
          </Badge>
        </div>

        <div className="flex items-center gap-2">
          <input
            type="text"
            inputMode="numeric"
            value={rawNum}
            onChange={(e) => setRawNum(e.target.value)}
            placeholder="उदा. 4572"
            className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm font-bold text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setRawNum("1331")}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            1331
          </button>
          <button
            type="button"
            onClick={() => setRawNum("4572")}
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            4572
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {checks.map((item) => (
            <div
              key={item.d}
              className={`rounded-xl border p-2.5 text-xs ${
                item.ok
                  ? "border-emerald-200 bg-emerald-50 text-emerald-950"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              <div className="flex items-center justify-between font-extrabold">
                <span>÷ {item.d}</span>
                <span>{item.ok ? "✓ भाग जातो" : "✗ नाही"}</span>
              </div>
              <p className="mt-0.5 text-[10px] leading-snug">{item.reason}</p>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function SpardhaTopicView({
  bookId,
  chapter,
}: {
  bookId: BookId;
  chapter: ChapterMeta;
}) {
  const { t } = useLanguage();
  const [solutionTab, setSolutionTab] = useState<"basic" | "shortcut">("basic");

  const isAnkganit = bookId === "ankganit";
  const isFoundation = chapter.id === "foundation-math";
  const isCubesDice = chapter.id === "cubes-dice";
  const isAverages = chapter.id === "averages";
  const isAges = chapter.id === "ages";
  const isClockCalendar = chapter.id === "clock-calendar";
  const isCodingDecoding = chapter.id === "coding-decoding";
  const isCountingMirror = chapter.id === "counting-mirror";
  const isVennSyllogism = chapter.id === "venn-syllogism";
  const isSeries = chapter.id === "series";
  const isBloodRelations = chapter.id === "blood-relations";
  const isSeatingRanking = chapter.id === "seating-ranking";
  const isPuzzles = chapter.id === "puzzles";
  const isSpeedTrains = chapter.id === "speed-trains";
  const isDirectionSense = chapter.id === "direction-sense";
  const isTimeWork = chapter.id === "time-work";
  const isPercentage = chapter.id === "percentage";
  const isProfitLoss = chapter.id === "profit-loss";
  const isRatioPartnership = chapter.id === "ratio-partnership";
  const isInterest = chapter.id === "interest";
  const hasNotes = Boolean(getChapterNote(bookId, chapter.id));
  const moduleId = `${chapter.id}-m1` as LiveModuleId;

  return (
    <AppShell backHref={`/books/${bookId}`} title={t(chapter.title)}>
      <div className="space-y-4 p-4 pb-8">
        {!isAverages && !isAges && !isClockCalendar && !isCodingDecoding && !isCountingMirror && !isVennSyllogism && !isSeries && !isBloodRelations && !isSeatingRanking && !isPuzzles && !isSpeedTrains && !isDirectionSense && !isTimeWork && !isPercentage && !isProfitLoss && !isRatioPartnership && !isInterest && (
          <ModuleProgressBar
            moduleId={moduleId}
            href={chapter.href}
            title={chapter.title}
          />
        )}

        {/* Topic Banner */}
        <div
          className={`rounded-2xl bg-gradient-to-br ${
            isAnkganit
              ? "from-indigo-700 via-blue-700 to-sky-600"
              : "from-emerald-700 via-teal-700 to-cyan-600"
          } p-5 text-white shadow-sm space-y-2`}
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded-full bg-white/20 px-2.5 py-0.5 text-[11px] font-bold">
              {isAnkganit ? "भाग १ • अंकगणित" : "भाग २ • बुद्धिमत्ता"} • Ch.{" "}
              {chapter.number}
            </span>
            <span className="rounded-full bg-amber-300 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
              {chapter.levelTag}
            </span>
          </div>
          <h1 className="text-xl font-extrabold">{t(chapter.title)}</h1>
          <p className="text-xs text-white/90 leading-relaxed">
            {t(chapter.subtitle)}
          </p>
        </div>

        {isAverages ? (
          <AveragesLab chapter={chapter} />
        ) : isAges ? (
          <AgesLab chapter={chapter} />
        ) : isClockCalendar ? (
          <ClockCalendarLab chapter={chapter} />
        ) : isCodingDecoding ? (
          <CodingDecodingLab chapter={chapter} />
        ) : isCountingMirror ? (
          <CountingMirrorLab chapter={chapter} />
        ) : isVennSyllogism ? (
          <VennSyllogismLab chapter={chapter} />
        ) : isSeries ? (
          <SeriesLab chapter={chapter} />
        ) : isBloodRelations ? (
          <BloodRelationsLab chapter={chapter} />
        ) : isSeatingRanking ? (
          <SeatingRankingLab chapter={chapter} />
        ) : isPuzzles ? (
          <PuzzlesLab chapter={chapter} />
        ) : isSpeedTrains ? (
          <SpeedTrainsLab chapter={chapter} />
        ) : isDirectionSense ? (
          <DirectionSenseLab chapter={chapter} />
        ) : isTimeWork ? (
          <TimeWorkLab chapter={chapter} />
        ) : isPercentage ? (
          <PercentageLab chapter={chapter} />
        ) : isProfitLoss ? (
          <ProfitLossLab chapter={chapter} />
        ) : isRatioPartnership ? (
          <RatioPartnershipLab chapter={chapter} />
        ) : isInterest ? (
          <InterestLab chapter={chapter} />
        ) : (
          <>
            {/* Interactive Lab */}
            {isCubesDice && (
              <Card className="border-emerald-200 bg-white shadow-xs">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="text-sm font-extrabold text-slate-900">
                      {t({
                        mr: "3D ठोकळे व फासे सिम्युलेटर",
                        semi: "Interactive 3D Dice & Cut Cube Lab",
                        en: "Interactive 3D Dice & Painted Cube Lab",
                      })}
                    </h2>
                    <Badge variant="success" className="text-[10px]">
                      3D Live
                    </Badge>
                  </div>
                  <DiceCubeStageLoader />
                </CardContent>
              </Card>
            )}

            {isFoundation && <FoundationDivisibilityMiniLab />}

            {/* Dual Solution Demo Card (Basic vs 15-sec Shortcut) */}
            <Card className="border-slate-200 bg-white shadow-xs">
              <CardContent className="p-4 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-sm font-extrabold text-slate-900">
                    {t({
                      mr: "पद्धत १ (शून्य बेसिक) बनाम पद्धत २ (शॉर्टकट ट्रिक)",
                      semi: "Dual Solution Mode: Basic vs 15-sec Trick",
                      en: "Dual Solution Format (Zero Base vs Exam Shortcut)",
                    })}
                  </h2>
                  <Sparkles className="h-4 w-4 text-amber-500 shrink-0" />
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

                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-800 space-y-1.5">
                  {isCubesDice ? (
                    solutionTab === "basic" ? (
                      <>
                        <p className="font-bold text-blue-900">
                          उदाहरण: मानक फाश्यावर वरच्या बाजूला ४ असल्यास तळाशी कोणता अंक असेल?
                        </p>
                        <p>
                          मानक फाश्याच्या (Standard Dice) कोणत्याही दोन विरुद्ध पृष्ठभागांवरील अंकांची बेरीज नेहमी ७ असते.
                          म्हणून ४ + ? = ७ ⇒ ? = ३. (वरील 3D फासा फिरवून प्रत्यक्ष तपासा!)
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="font-bold text-orange-800">
                          १५-सेकंद परीक्षा हॉल ट्रिक:
                        </p>
                        <p>
                          आधी शेजारील दोन अंकांची बेरीज ७ होते का पहा. नसेल तर थेट <strong>७ − दिलेला अंक</strong> करा (७ − ४ = ३)!
                        </p>
                      </>
                    )
                  ) : isFoundation ? (
                    solutionTab === "basic" ? (
                      <>
                        <p className="font-bold text-blue-900">
                          उदाहरण: 45*2 ला ९ ने पूर्ण भाग जातो, तर * च्या जागी कोणता अंक येईल?
                        </p>
                        <p>
                          ९ च्या कसोटीनुसार सर्व अंकांची बेरीज ९ च्या पटीत हवी: 4 + 5 + * + 2 = 11 + *.
                        </p>
                      </>
                    ) : (
                      <>
                        <p className="font-bold text-orange-800">
                          ५-सेकंद कसोटी ट्रिक (9-Cancel Rule):
                        </p>
                        <p>
                          ४ आणि ५ ची बेरीज ९ होते — ती जागेवरच कापा! उरले * + २ = ९ ⇒ थेट <strong>* = ७</strong>!
                        </p>
                      </>
                    )
                  ) : solutionTab === "basic" ? (
                    <>
                      <p className="font-bold text-blue-900">
                        {t(chapter.title)} — शून्य पाया फोकस:
                      </p>
                      <p>
                        या घटकातील सर्व बेसिक संकल्पना, स्टेप-बाय-स्टेप सोडवलेली उदाहरणे आणि पोलीस भरती / MPSC सराव संच पुढील टॉपिक मॉड्यूल अपडेटमध्ये जोडले जातील.
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="font-bold text-orange-800">
                        परीक्षा हॉल शॉर्टकट फोकस:
                      </p>
                      <p>
                        प्रत्येक प्रश्नाची १५-सेकंद ट्रिक आणि मागील वर्षांच्या पेपरमधील ट्रॅप या घटकाच्या मॉड्यूलमध्ये समाविष्ट केली जाईल.
                      </p>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </>
        )}

        {/* Quick Links to Notes & Sample PYQs */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {hasNotes && (
            <Link href={`/books/notes/${bookId}/${chapter.id}`}>
              <Button variant="outline" className="w-full justify-between">
                <span className="inline-flex items-center gap-1.5">
                  <FileCheck2 className="h-4 w-4 text-indigo-700" />
                  १-पेज शॉर्टकट नोट्स पहा
                </span>
                <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          )}
          <Link href="/books/pyqs">
            <Button variant="accent" className="w-full justify-between">
              <span className="inline-flex items-center gap-1.5">
                <CheckCircle2 className="h-4 w-4" />
                असली भरती PYQs सोडवा
              </span>
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
