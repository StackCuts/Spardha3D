"use client";

import React from "react";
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
import type { BookId, ChapterMeta } from "@/lib/curriculum";
import { useLanguage } from "@/lib/i18n";

export function SpardhaTopicView({
  bookId,
  chapter,
}: {
  bookId: BookId;
  chapter: ChapterMeta;
}) {
  const { t } = useLanguage();

  const renderChapterBook = () => {
    switch (chapter.id) {
      case "foundation-math":
        return <FoundationMathLab chapter={chapter} />;
      case "number-system":
        return <NumberSystemLab chapter={chapter} />;
      case "fractions-decimals":
        return <FractionsDecimalsLab chapter={chapter} />;
      case "lcm-hcf":
        return <LcmHcfLab chapter={chapter} />;
      case "indices-surds":
        return <IndicesSurdsLab chapter={chapter} />;
      case "averages":
        return <AveragesLab chapter={chapter} />;
      case "ratio-partnership":
        return <RatioPartnershipLab chapter={chapter} />;
      case "ages":
        return <AgesLab chapter={chapter} />;
      case "percentage":
        return <PercentageLab chapter={chapter} />;
      case "profit-loss":
        return <ProfitLossLab chapter={chapter} />;
      case "interest":
        return <InterestLab chapter={chapter} />;
      case "time-work":
        return <TimeWorkLab chapter={chapter} />;
      case "speed-trains":
        return <SpeedTrainsLab chapter={chapter} />;
      case "mensuration-area":
        return <MensurationAreaLab chapter={chapter} />;
      case "series":
        return <SeriesLab chapter={chapter} />;
      case "coding-decoding":
        return <CodingDecodingLab chapter={chapter} />;
      case "direction-sense":
        return <DirectionSenseLab chapter={chapter} />;
      case "blood-relations":
        return <BloodRelationsLab chapter={chapter} />;
      case "seating-ranking":
        return <SeatingRankingLab chapter={chapter} />;
      case "clock-calendar":
        return <ClockCalendarLab chapter={chapter} />;
      case "cubes-dice":
        return <CubesDiceLab chapter={chapter} />;
      case "counting-mirror":
        return <CountingMirrorLab chapter={chapter} />;
      case "venn-syllogism":
        return <VennSyllogismLab chapter={chapter} />;
      case "puzzles":
        return <PuzzlesLab chapter={chapter} />;
      default:
        return <FoundationMathLab chapter={chapter} />;
    }
  };

  return (
    <AppShell backHref={`/books/${bookId}`} title={t(chapter.title)}>
      <div className="space-y-4 p-3.5 pb-8 sm:p-4">{renderChapterBook()}</div>
    </AppShell>
  );
}
