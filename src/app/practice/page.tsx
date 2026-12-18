"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  ClipboardCheck,
  RotateCcw,
  Sparkles,
  XCircle,
  Zap,
} from "lucide-react";
import { AppShell } from "@/components/shell/AppShell";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useLanguage, type LocalizedText } from "@/lib/i18n";
import { useProgress } from "@/lib/progress-store";

interface DrillQuestion {
  id: string;
  tag: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIdx: number;
  basic: LocalizedText;
  shortcut: LocalizedText;
}

const SPEED_DRILL_QUESTIONS: DrillQuestion[] = [
  {
    id: "sp-drill-1",
    tag: "शेकडेवारी • Police Bharti",
    question: {
      mr: "३०० चे २५% + २०० चे १५% = किती?",
      semi: "25% of 300 + 15% of 200 = ?",
      en: "What is 25% of 300 + 15% of 200?",
    },
    options: [
      { mr: "९५", semi: "95", en: "95" },
      { mr: "१०५", semi: "105", en: "105" },
      { mr: "११०", semi: "110", en: "110" },
      { mr: "११५", semi: "115", en: "115" },
    ],
    correctIdx: 1,
    basic: {
      mr: "(25/100)×300 = 75 आणि (15/100)×200 = 30. एकूण बेरीज = 75 + 30 = 105.",
      semi: "(25/100)×300 = 75 and (15/100)×200 = 30. Total = 105.",
      en: "0.25 × 300 = 75; 0.15 × 200 = 30; 75 + 30 = 105.",
    },
    shortcut: {
      mr: "% चे दोन शून्य मनात कापा: 25×3 = 75 आणि 15×2 = 30 ⇒ 75 + 30 = 105!",
      semi: "Cancel % with two zeros mentally: 25×3 (75) + 15×2 (30) = 105!",
      en: "Cancel % with zeros: 25×3 + 15×2 = 75 + 30 = 105.",
    },
  },
  {
    id: "sp-drill-2",
    tag: "पायाभूत गणित • VBODMAS",
    question: {
      mr: "60 ÷ 5 × 2 + 6 = किती?",
      semi: "60 ÷ 5 × 2 + 6 = ?",
      en: "Evaluate: 60 ÷ 5 × 2 + 6",
    },
    options: [
      { mr: "१२", semi: "12", en: "12" },
      { mr: "२४", semi: "24", en: "24" },
      { mr: "३०", semi: "30", en: "30" },
      { mr: "३६", semi: "36", en: "36" },
    ],
    correctIdx: 2,
    basic: {
      mr: "डावीकडून उजवीकडे: (60 ÷ 5) = 12. मग 12 × 2 = 24. शेवटी 24 + 6 = 30.",
      semi: "Left-to-right: (60 ÷ 5) = 12 ⇒ 12 × 2 = 24 ⇒ 24 + 6 = 30.",
      en: "Left-to-right for ÷ and ×: 12 × 2 + 6 = 24 + 6 = 30.",
    },
    shortcut: {
      mr: "५×२=१० चुकून आधी करू नका! आधी भागाकार (६०÷५=१२) मग ×२ = २४ + ६ = ३०.",
      semi: "Never do 5×2 first! Divide first: 12 × 2 + 6 = 30.",
      en: "Always evaluate ÷ before × when ÷ is on the left: 12×2 + 6 = 30.",
    },
  },
  {
    id: "sp-drill-3",
    tag: "बुद्धिमत्ता • 3D ठोकळा",
    question: {
      mr: "३ सेमी बाजू असलेला रंगीत घन १ सेमी च्या छोट्या घनांमध्ये कापल्यास, एकही बाजू न रंगलेले (0-face) किती घन असतील?",
      semi: "3 cm चा रंगीत घन 1 cm च्या तुकड्यांत कापल्यास, रंग नसलेले किती घन?",
      en: "A 3 cm painted cube is cut into 1 cm cubes. How many cubes have 0 painted faces?",
    },
    options: [
      { mr: "०", semi: "0", en: "0" },
      { mr: "१", semi: "1", en: "1" },
      { mr: "६", semi: "6", en: "6" },
      { mr: "८", semi: "8", en: "8" },
    ],
    correctIdx: 1,
    basic: {
      mr: "n = 3÷1 = 3. आतील गाभ्यातील रंगहीन घन = (n − 2)³ = (3 − 2)³ = 1³ = 1.",
      semi: "n = 3. Inner unpainted cubes = (n − 2)³ = (3 − 2)³ = 1.",
      en: "n = 3. Unpainted inner core = (n − 2)³ = (3 − 2)³ = 1 cube.",
    },
    shortcut: {
      mr: "३×३×३ घनाच्या बरोबर मध्यभागी फक्त १ च अदृश्य घन असतो (१³ = १)!",
      semi: "A 3×3×3 cube has only 1 hidden center core cube!",
      en: "Think of a 3×3×3 Rubik's cube — only 1 center core piece is unpainted!",
    },
  },
  {
    id: "sp-drill-4",
    tag: "सरासरी • MPSC / Talathi",
    question: {
      mr: "पाच क्रमवार विषम संख्यांची सरासरी २७ आहे, तर सर्वात मोठी संख्या कोणती?",
      semi: "5 क्रमवार विषम संख्यांची सरासरी 27 आहे, तर सर्वात मोठी संख्या कोणती?",
      en: "The average of 5 consecutive odd numbers is 27. Find the largest number.",
    },
    options: [
      { mr: "२९", semi: "29", en: "29" },
      { mr: "३१", semi: "31", en: "31" },
      { mr: "३३", semi: "33", en: "33" },
      { mr: "२३", semi: "23", en: "23" },
    ],
    correctIdx: 1,
    basic: {
      mr: "x + (x+2) + (x+4) + (x+6) + (x+8) = 5×27 = 135 ⇒ 5x + 20 = 135 ⇒ x = 23. मोठी = 23 + 8 = 31.",
      semi: "Sum = 5×27 = 135; 5x + 20 = 135 ⇒ x = 23; Largest = 23 + 8 = 31.",
      en: "x + (x+2) + (x+4) + (x+6) + (x+8) = 135 ⇒ x = 23, largest = 31.",
    },
    shortcut: {
      mr: "सरासरी म्हणजे मधली (३ री) संख्या! २७ च्या पुढे दोन विषम संख्या चला: २९, ३१!",
      semi: "Average is strictly the middle (3rd) number! Step +2 twice from 27 → 29 → 31!",
      en: "Average = exact middle term (27). Two odd steps right: 29, 31!",
    },
  },
  {
    id: "sp-drill-5",
    tag: "रेल्वे व वेग • Police Bharti",
    question: {
      mr: "७२ किमी/तास म्हणजे किती मीटर/सेकंद?",
      semi: "72 km/h = किती m/s?",
      en: "Convert 72 km/h into m/s.",
    },
    options: [
      { mr: "१५ m/s", semi: "15 m/s", en: "15 m/s" },
      { mr: "१८ m/s", semi: "18 m/s", en: "18 m/s" },
      { mr: "२० m/s", semi: "20 m/s", en: "20 m/s" },
      { mr: "२५ m/s", semi: "25 m/s", en: "25 m/s" },
    ],
    correctIdx: 2,
    basic: {
      mr: "72 × (5 / 18) = 4 × 5 = 20 मीटर/सेकंद.",
      semi: "72 × (5 / 18) = 4 × 5 = 20 m/s.",
      en: "72 × (5 / 18) = 20 m/s.",
    },
    shortcut: {
      mr: "१८ च्या पाढ्यात ७२ चौथ्या स्थानी (१८×४=७२) ⇒ ५ चा पाढा चौथ्या स्थानी: ५×४ = २० m/s!",
      semi: "18 × 4 = 72 ⇒ 5 × 4 = 20 m/s directly!",
      en: "18 × 4 = 72, so 5 × 4 = 20 m/s instantly!",
    },
  },
];

export default function PracticePage() {
  const { t } = useLanguage();
  const { totalXP, quizCorrectTotal, recordQuizAttempt, recordChapterGameResult } =
    useProgress();
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [showTrick, setShowTrick] = useState<Record<string, boolean>>({});
  const [recordedSprint, setRecordedSprint] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const correctCount = SPEED_DRILL_QUESTIONS.filter(
    (q) => answers[q.id] === q.correctIdx,
  ).length;

  const handleSelect = (q: DrillQuestion, idx: number) => {
    if (answers[q.id] !== undefined) return;
    const isCorrect = idx === q.correctIdx;
    setAnswers((prev) => {
      const next = { ...prev, [q.id]: idx };
      if (Object.keys(next).length === SPEED_DRILL_QUESTIONS.length && !recordedSprint) {
        setRecordedSprint(true);
        const totalRight = SPEED_DRILL_QUESTIONS.filter(
          (item) => next[item.id] === item.correctIdx,
        ).length;
        recordChapterGameResult({
          chapterId: "foundation-math",
          xpEarned: totalRight * 10,
          score: totalRight * 20,
          accuracy: Math.round((totalRight / SPEED_DRILL_QUESTIONS.length) * 100),
          maxCombo: totalRight,
        });
      }
      return next;
    });
    recordQuizAttempt(q.id, isCorrect);
  };

  const handleResetDrill = () => {
    setAnswers({});
    setRecordedSprint(false);
  };

  return (
    <AppShell title="दैनिक सराव (Practice)">
      <div className="space-y-4 p-4 pb-8">
        <Card className="overflow-hidden border-0 shadow-md">
          <div className="bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-800 p-5 text-white space-y-2">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-bold">
                <ClipboardCheck className="h-3 w-3 text-amber-300" />
                Daily 5-Question Speed Drill
              </span>
              <span className="rounded-full bg-amber-400 px-2.5 py-0.5 text-[11px] font-extrabold text-slate-950">
                {totalXP} Total XP
              </span>
            </div>
            <h1 className="text-lg font-extrabold">
              {t({
                mr: "अंकगणित व बुद्धिमत्ता स्पीड सराव",
                semi: "Daily Speed Drill (Basic + Trick)",
                en: "Daily Speed Drill — Ankganit & Reasoning",
              })}
            </h1>
            <p className="text-xs text-blue-100">
              {t({
                mr: `आतापर्यंत ${quizCorrectTotal} अचूक उत्तरे • या सेटमध्ये ${correctCount}/${SPEED_DRILL_QUESTIONS.length} अचूक`,
                semi: `${quizCorrectTotal} total solved • Current Drill: ${correctCount}/${SPEED_DRILL_QUESTIONS.length}`,
                en: `${quizCorrectTotal} total solved • Drill Score: ${correctCount}/${SPEED_DRILL_QUESTIONS.length}`,
              })}
            </p>
          </div>
        </Card>

        <div className="space-y-3">
          {SPEED_DRILL_QUESTIONS.map((q, index) => {
            const picked = answers[q.id];
            const isAnswered = picked !== undefined;
            const trickMode = Boolean(showTrick[q.id]);

            return (
              <Card key={q.id} className="border-slate-200 bg-white shadow-xs">
                <CardContent className="p-4 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="outline" className="text-[10px]">
                      Q.{index + 1} • {q.tag}
                    </Badge>
                    {isAnswered && (
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-extrabold ${
                          picked === q.correctIdx ? "text-emerald-700" : "text-rose-600"
                        }`}
                      >
                        {picked === q.correctIdx ? (
                          <>
                            <CheckCircle2 className="h-3.5 w-3.5" /> बरोबर!
                          </>
                        ) : (
                          <>
                            <XCircle className="h-3.5 w-3.5" /> चूक
                          </>
                        )}
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-bold text-slate-900 leading-snug">
                    {t(q.question)}
                  </p>

                  <div className="grid grid-cols-2 gap-2">
                    {q.options.map((opt, idx) => {
                      const chosen = picked === idx;
                      const right = idx === q.correctIdx;
                      let cls =
                        "border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100";
                      if (isAnswered) {
                        if (right) {
                          cls = "border-emerald-500 bg-emerald-50 text-emerald-950 font-extrabold";
                        } else if (chosen) {
                          cls = "border-rose-400 bg-rose-50 text-rose-900";
                        } else {
                          cls = "border-slate-200 bg-white text-slate-400";
                        }
                      }
                      return (
                        <button
                          key={idx}
                          type="button"
                          disabled={isAnswered}
                          onClick={() => handleSelect(q, idx)}
                          className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition cursor-pointer ${cls}`}
                        >
                          {String.fromCharCode(65 + idx)}. {t(opt)}
                        </button>
                      );
                    })}
                  </div>

                  {isAnswered && (
                    <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-extrabold text-slate-700">
                          {trickMode ? "पद्धत २: १५-सेकंद शॉर्टकट" : "पद्धत १: शून्य पाया बेसिक"}
                        </span>
                        <button
                          type="button"
                          onClick={() =>
                            setShowTrick((prev) => ({ ...prev, [q.id]: !prev[q.id] }))
                          }
                          className="inline-flex items-center gap-1 rounded-full bg-orange-100 px-2.5 py-0.5 text-[10px] font-extrabold text-orange-900 cursor-pointer hover:bg-orange-200"
                        >
                          <Zap className="h-3 w-3" />
                          {trickMode ? "बेसिक पहा" : "15s ट्रिक पहा"}
                        </button>
                      </div>
                      <p className="text-xs text-slate-700 leading-relaxed">
                        {t(trickMode ? q.shortcut : q.basic)}
                      </p>
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>

        {answeredCount > 0 && (
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-blue-200 bg-blue-50 p-3.5">
            <div className="flex items-center gap-2 text-xs font-bold text-blue-950">
              <Sparkles className="h-4 w-4 text-blue-700" />
              स्कोर: {correctCount}/{SPEED_DRILL_QUESTIONS.length} अचूक
            </div>
            <Button size="sm" variant="outline" onClick={handleResetDrill}>
              <RotateCcw className="h-3.5 w-3.5" />
              पुन्हा सोडवा
            </Button>
          </div>
        )}

        <Link href="/books/pyqs" className="block">
          <Card className="border-amber-200 bg-amber-50/70 hover:bg-amber-100/70 transition">
            <CardContent className="flex items-center justify-between gap-3 p-4">
              <div className="flex items-center gap-2.5">
                <Award className="h-5 w-5 text-orange-600 shrink-0" />
                <div>
                  <p className="text-xs font-extrabold text-slate-900">
                    अधिक टायमर सराव हवा आहे का?
                  </p>
                  <p className="text-[11px] text-slate-600">
                    पोलीस भरती व MPSC Combine PYQ Vault उघडा →
                  </p>
                </div>
              </div>
              <ArrowRight className="h-4 w-4 text-slate-600 shrink-0" />
            </CardContent>
          </Card>
        </Link>
      </div>
    </AppShell>
  );
}
