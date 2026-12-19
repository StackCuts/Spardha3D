"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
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
import { CubesDiceLab } from "@/components/chapters/CubesDiceLab";
import { DirectionSenseLab } from "@/components/chapters/DirectionSenseLab";
import { FoundationMathLab } from "@/components/chapters/FoundationMathLab";
import { FractionsDecimalsLab } from "@/components/chapters/FractionsDecimalsLab";
import { IndicesSurdsLab } from "@/components/chapters/IndicesSurdsLab";
import { InterestLab } from "@/components/chapters/InterestLab";
import { LcmHcfLab } from "@/components/chapters/LcmHcfLab";
import { MensurationAreaLab } from "@/components/chapters/MensurationAreaLab";
import { ModuleProgressBar } from "@/components/chapters/ModuleProgressBar";
import { NumberSystemLab } from "@/components/chapters/NumberSystemLab";
import { PercentageLab } from "@/components/chapters/PercentageLab";
import { ProfitLossLab } from "@/components/chapters/ProfitLossLab";
import { PuzzlesLab } from "@/components/chapters/PuzzlesLab";
import { RatioPartnershipLab } from "@/components/chapters/RatioPartnershipLab";
import { SeatingRankingLab } from "@/components/chapters/SeatingRankingLab";
import { SeriesLab } from "@/components/chapters/SeriesLab";
import { SpeedTrainsLab } from "@/components/chapters/SpeedTrainsLab";
import { TimeWorkLab } from "@/components/chapters/TimeWorkLab";
import { VennSyllogismLab } from "@/components/chapters/VennSyllogismLab";
import { Card, CardContent } from "@/components/ui/card";
import type { BookId, ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";
import { getChapterNote } from "@/lib/notes";
import type { LiveModuleId } from "@/lib/progress-store";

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
  const isNumberSystem = chapter.id === "number-system";
  const isFractionsDecimals = chapter.id === "fractions-decimals";
  const isLcmHcf = chapter.id === "lcm-hcf";
  const isIndicesSurds = chapter.id === "indices-surds";
  const isMensurationArea = chapter.id === "mensuration-area";
  const hasNotes = Boolean(getChapterNote(bookId, chapter.id));
  const moduleId = `${chapter.id}-m1` as LiveModuleId;

  return (
    <AppShell backHref={`/books/${bookId}`} title={t(chapter.title)}>
      <div className="space-y-4 p-4 pb-8">
        {!isFoundation && !isAverages && !isAges && !isClockCalendar && !isCodingDecoding && !isCountingMirror && !isVennSyllogism && !isSeries && !isBloodRelations && !isSeatingRanking && !isPuzzles && !isCubesDice && !isNumberSystem && !isFractionsDecimals && !isLcmHcf && !isIndicesSurds && !isMensurationArea && !isSpeedTrains && !isDirectionSense && !isTimeWork && !isPercentage && !isProfitLoss && !isRatioPartnership && !isInterest && (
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
              {isAnkganit
                ? t({ mr: "भाग १ • अंकगणित", semi: "Part I • Ankganit", en: "Part I • Arithmetic" })
                : t({ mr: "भाग २ • बुद्धिमत्ता", semi: "Part II • Buddhimatta", en: "Part II • Reasoning" })}{" "}
              • Ch. {chapter.number}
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
        ) : isCubesDice ? (
          <CubesDiceLab chapter={chapter} />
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
        ) : isNumberSystem ? (
          <NumberSystemLab chapter={chapter} />
        ) : isFractionsDecimals ? (
          <FractionsDecimalsLab chapter={chapter} />
        ) : isLcmHcf ? (
          <LcmHcfLab chapter={chapter} />
        ) : isIndicesSurds ? (
          <IndicesSurdsLab chapter={chapter} />
        ) : isMensurationArea ? (
          <MensurationAreaLab chapter={chapter} />
        ) : isFoundation ? (
          <FoundationMathLab chapter={chapter} />
        ) : (
          <>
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
                  {isFoundation ? (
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
            <Link
              href={`/books/notes/${bookId}/${chapter.id}`}
              className="inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-slate-50 active:scale-[0.98]"
            >
              <span className="inline-flex items-center gap-1.5">
                <FileCheck2 className="h-4 w-4 text-brand-action" />
                {t({
                  mr: "१-पेज शॉर्टकट नोट्स पहा",
                  semi: "1-Page Shortcut Notes पहा",
                  en: "View 1-Page Shortcut Notes",
                })}
              </span>
              <ArrowRight className="h-4 w-4 shrink-0" />
            </Link>
          )}
          <Link
            href="/books/pyqs"
            className="inline-flex min-h-11 w-full items-center justify-between gap-2 rounded-xl bg-saffron-cta px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-saffron-hover active:scale-[0.98]"
          >
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4" />
              {t({
                mr: "असली भरती PYQs सोडवा",
                semi: "Real Exam PYQs सोडवा",
                en: "Solve Real Exam PYQs",
              })}
            </span>
            <ArrowRight className="h-4 w-4 shrink-0" />
          </Link>
        </div>
      </div>
    </AppShell>
  );
}
