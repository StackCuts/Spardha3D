"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { ALL_SPARDHA_CHAPTERS } from "@/lib/curriculum";
import type { LocalizedText } from "@/lib/i18n";

export type LiveChapterId =
  | "foundation-math"
  | "number-system"
  | "fractions-decimals"
  | "lcm-hcf"
  | "indices-surds"
  | "averages"
  | "percentage"
  | "profit-loss"
  | "ratio-partnership"
  | "ages"
  | "interest"
  | "time-work"
  | "speed-trains"
  | "mensuration-area"
  | "series"
  | "coding-decoding"
  | "blood-relations"
  | "direction-sense"
  | "clock-calendar"
  | "seating-ranking"
  | "cubes-dice"
  | "counting-mirror"
  | "venn-syllogism"
  | "puzzles";

export type LiveModuleId = `${LiveChapterId}-m${1 | 2 | 3 | 4}` | (string & {});

const CHAPTER_MODULES_MAP: Record<string, string[]> = Object.fromEntries(
  ALL_SPARDHA_CHAPTERS.map((ch) => [
    ch.id,
    [`${ch.id}-m1`, `${ch.id}-m2`, `${ch.id}-m3`, `${ch.id}-m4`],
  ]),
);

export const LIVE_MODULES_TOTAL = ALL_SPARDHA_CHAPTERS.length * 4;

export interface LastVisitedLesson {
  moduleId: LiveModuleId;
  href: string;
  title: LocalizedText;
  updatedAt: number;
}

export interface ChapterGameStats {
  bestScore: number;
  bestAccuracy: number;
  maxCombo: number;
  gamesPlayed: number;
}

export interface BadgeMeta {
  id: string;
  emoji: string;
  title: LocalizedText;
  desc: LocalizedText;
  unlocked: boolean;
}

export interface ProgressSnapshot {
  visitedModules: Record<string, boolean>;
  completedModules: Record<string, boolean>;
  solvedProblems: Record<string, boolean>;
  quizResults: Record<string, boolean>;
  savedOffline: Record<string, boolean>;
  lastVisited: LastVisitedLesson | null;
  streakCount: number;
  lastStudyDate: string | null;
  gameBonusXP: number;
  chapterGameStats: Record<string, ChapterGameStats>;
}

const STORAGE_KEY = "spardha3d_progress_v1";

export const DEFAULT_SNAPSHOT: ProgressSnapshot = {
  visitedModules: {},
  completedModules: {},
  solvedProblems: {},
  quizResults: {},
  savedOffline: {},
  lastVisited: null,
  streakCount: 0,
  lastStudyDate: null,
  gameBonusXP: 0,
  chapterGameStats: {},
};

interface ChapterSummary {
  completedCount: number;
  visitedCount: number;
  totalModules: number;
  percent: number;
}

function getLocalDateKey(offsetDays = 0): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function applyDailyStreak(
  prev: ProgressSnapshot,
): Pick<ProgressSnapshot, "streakCount" | "lastStudyDate"> {
  const today = getLocalDateKey(0);
  if (prev.lastStudyDate === today) {
    return { streakCount: Math.max(1, prev.streakCount), lastStudyDate: today };
  }
  const yesterday = getLocalDateKey(-1);
  if (prev.lastStudyDate === yesterday) {
    return {
      streakCount: Math.max(1, prev.streakCount) + 1,
      lastStudyDate: today,
    };
  }
  return { streakCount: 1, lastStudyDate: today };
}

interface ProgressContextValue extends ProgressSnapshot {
  totalXP: number;
  completedTotal: number;
  solvedTotal: number;
  quizCorrectTotal: number;
  quizAttemptedTotal: number;
  rank: { level: number; title: LocalizedText };
  badges: BadgeMeta[];
  markModuleVisited: (
    moduleId: LiveModuleId,
    href: string,
    title: LocalizedText,
  ) => void;
  toggleModuleComplete: (moduleId: LiveModuleId) => void;
  recordProblemSolved: (problemId: string) => void;
  recordQuizAttempt: (questionId: string, isCorrect: boolean) => void;
  recordChapterGameResult: (args: {
    chapterId: string;
    xpEarned: number;
    score?: number;
    accuracy?: number;
    maxCombo?: number;
  }) => void;
  toggleChapterOffline: (chapterId: string) => void;
  getChapterSummary: (chapterId: LiveChapterId) => ChapterSummary;
  resetProgress: () => void;
  mutationSeq: number;
  resetSeq: number;
  applyCloudSnapshot: (next: ProgressSnapshot) => void;
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

function readStoredSnapshot(): ProgressSnapshot {
  if (typeof window === "undefined") return DEFAULT_SNAPSHOT;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SNAPSHOT;
    const parsed = JSON.parse(raw) as Partial<ProgressSnapshot>;
    return {
      visitedModules: parsed.visitedModules ?? {},
      completedModules: parsed.completedModules ?? {},
      solvedProblems: parsed.solvedProblems ?? {},
      quizResults: parsed.quizResults ?? {},
      savedOffline: parsed.savedOffline ?? {},
      lastVisited: parsed.lastVisited ?? null,
      streakCount: parsed.streakCount ?? 0,
      lastStudyDate: parsed.lastStudyDate ?? null,
      gameBonusXP: parsed.gameBonusXP ?? 0,
      chapterGameStats: parsed.chapterGameStats ?? {},
    };
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<ProgressSnapshot>(DEFAULT_SNAPSHOT);
  const [mutationSeq, setMutationSeq] = useState(0);
  const [resetSeq, setResetSeq] = useState(0);
  const hydratedRef = useRef(false);

  useEffect(() => {
    const loaded = readStoredSnapshot();
    hydratedRef.current = true;
    setState(loaded);
  }, []);

  const persist = useCallback((next: ProgressSnapshot) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const updateState = useCallback(
    (updater: (prev: ProgressSnapshot) => ProgressSnapshot) => {
      setState((prev) => {
        const base = hydratedRef.current ? prev : readStoredSnapshot();
        hydratedRef.current = true;
        const next = updater(base);
        persist(next);
        return next;
      });
      setMutationSeq((n) => n + 1);
    },
    [persist],
  );

  const applyCloudSnapshot = useCallback(
    (next: ProgressSnapshot) => {
      hydratedRef.current = true;
      setState(next);
      persist(next);
    },
    [persist],
  );

  const markModuleVisited = useCallback(
    (moduleId: LiveModuleId, href: string, title: LocalizedText) => {
      updateState((prev) => {
        const alreadyVisited = prev.visitedModules[moduleId];
        const sameLast = prev.lastVisited?.moduleId === moduleId;
        if (alreadyVisited && sameLast) return prev;
        return {
          ...prev,
          visitedModules: { ...prev.visitedModules, [moduleId]: true },
          lastVisited: { moduleId, href, title, updatedAt: Date.now() },
        };
      });
    },
    [updateState],
  );

  const toggleModuleComplete = useCallback(
    (moduleId: LiveModuleId) => {
      updateState((prev) => ({
        ...prev,
        ...applyDailyStreak(prev),
        visitedModules: { ...prev.visitedModules, [moduleId]: true },
        completedModules: {
          ...prev.completedModules,
          [moduleId]: !prev.completedModules[moduleId],
        },
      }));
    },
    [updateState],
  );

  const recordProblemSolved = useCallback(
    (problemId: string) => {
      updateState((prev) => {
        if (prev.solvedProblems[problemId]) return prev;
        return {
          ...prev,
          ...applyDailyStreak(prev),
          solvedProblems: { ...prev.solvedProblems, [problemId]: true },
        };
      });
    },
    [updateState],
  );

  const recordQuizAttempt = useCallback(
    (questionId: string, isCorrect: boolean) => {
      updateState((prev) => {
        const prevVal = prev.quizResults[questionId];
        if (prevVal === true || (prevVal === false && !isCorrect)) return prev;
        return {
          ...prev,
          ...applyDailyStreak(prev),
          quizResults: { ...prev.quizResults, [questionId]: isCorrect },
        };
      });
    },
    [updateState],
  );

  const recordChapterGameResult = useCallback(
    ({
      chapterId,
      xpEarned,
      score = 0,
      accuracy = 0,
      maxCombo = 0,
    }: {
      chapterId: string;
      xpEarned: number;
      score?: number;
      accuracy?: number;
      maxCombo?: number;
    }) => {
      updateState((prev) => {
        const existing = prev.chapterGameStats[chapterId] ?? {
          bestScore: 0,
          bestAccuracy: 0,
          maxCombo: 0,
          gamesPlayed: 0,
        };
        return {
          ...prev,
          ...applyDailyStreak(prev),
          gameBonusXP: prev.gameBonusXP + Math.max(0, xpEarned),
          chapterGameStats: {
            ...prev.chapterGameStats,
            [chapterId]: {
              bestScore: Math.max(existing.bestScore, score),
              bestAccuracy: Math.max(existing.bestAccuracy, accuracy),
              maxCombo: Math.max(existing.maxCombo, maxCombo),
              gamesPlayed: existing.gamesPlayed + 1,
            },
          },
        };
      });
    },
    [updateState],
  );

  const toggleChapterOffline = useCallback(
    (chapterId: string) => {
      updateState((prev) => ({
        ...prev,
        savedOffline: {
          ...prev.savedOffline,
          [chapterId]: !prev.savedOffline[chapterId],
        },
      }));
    },
    [updateState],
  );

  const resetProgress = useCallback(() => {
    hydratedRef.current = true;
    setState(DEFAULT_SNAPSHOT);
    persist(DEFAULT_SNAPSHOT);
    setResetSeq((n) => n + 1);
  }, [persist]);

  const getChapterSummary = useCallback(
    (chapterId: LiveChapterId): ChapterSummary => {
      const ids = CHAPTER_MODULES_MAP[chapterId] ?? [];
      const completedCount = ids.filter((id) => state.completedModules[id]).length;
      const visitedCount = ids.filter((id) => state.visitedModules[id]).length;
      const rawScore = completedCount * 25 + (visitedCount - completedCount) * 8;
      return {
        completedCount,
        visitedCount,
        totalModules: ids.length,
        percent: Math.min(100, rawScore),
      };
    },
    [state.completedModules, state.visitedModules],
  );

  const computed = useMemo(() => {
    const completedTotal = Object.values(state.completedModules).filter(Boolean).length;
    const solvedTotal = Object.values(state.solvedProblems).filter(Boolean).length;
    const quizEntries = Object.values(state.quizResults);
    const quizAttemptedTotal = quizEntries.length;
    const quizCorrectTotal = quizEntries.filter(Boolean).length;
    const totalXP =
      completedTotal * 25 +
      solvedTotal * 10 +
      quizCorrectTotal * 15 +
      state.gameBonusXP;

    const rank =
      totalXP >= 300
        ? {
            level: 4,
            title: {
              mr: "मेरिट मास्टर",
              semi: "Merit Master",
              en: "Merit Master",
            },
          }
        : totalXP >= 150
          ? {
              level: 3,
              title: {
                mr: "भरती योद्धा",
                semi: "Bharti Challenger",
                en: "Bharti Challenger",
              },
            }
          : totalXP >= 50
            ? {
                level: 2,
                title: {
                  mr: "वेगवान सराव",
                  semi: "Speed Builder",
                  en: "Speed Builder",
                },
              }
            : {
                level: 1,
                title: {
                  mr: "पायाभूत शिकाऊ",
                  semi: "Foundation Starter",
                  en: "Foundation Starter",
                },
              };

    const bestCombo = Math.max(
      0,
      ...Object.values(state.chapterGameStats).map((s) => s.maxCombo),
    );
    const totalGames = Object.values(state.chapterGameStats).reduce(
      (acc, s) => acc + s.gamesPlayed,
      0,
    );

    const badges: BadgeMeta[] = [
      {
        id: "first-spark",
        emoji: "⚡",
        title: {
          mr: "पहिला स्पीड ड्रिल",
          semi: "First Sprint Win",
          en: "First Speed Drill",
        },
        desc: {
          mr: "कोणत्याही एका घटकाचा स्पीड चॅलेंज खेळा",
          semi: "Complete 1 Speed Challenge",
          en: "Finish any Speed Challenge drill",
        },
        unlocked: totalGames >= 1,
      },
      {
        id: "combo-king",
        emoji: "🔥",
        title: {
          mr: "५x कॉम्बो हिरो",
          semi: "5x Combo Hero",
          en: "5x Combo Streak",
        },
        desc: {
          mr: "सलग ५ अचूक उत्तरे द्या",
          semi: "Hit 5+ correct answers in a row",
          en: "Answer 5+ in a row during a sprint",
        },
        unlocked: bestCombo >= 5,
      },
      {
        id: "quiz-sharpshooter",
        emoji: "🎯",
        title: {
          mr: "वेगवान अचूकता",
          semi: "Accuracy Sharpshooter",
          en: "Accuracy Sharpshooter",
        },
        desc: {
          mr: "१०+ सराव प्रश्न अचूक सोडवा",
          semi: "Solve 10+ practice MCQs correctly",
          en: "Solve 10+ practice MCQs correctly",
        },
        unlocked: quizCorrectTotal >= 10,
      },
    ];

    return {
      totalXP,
      completedTotal,
      solvedTotal,
      quizCorrectTotal,
      quizAttemptedTotal,
      rank,
      badges,
    };
  }, [
    state.completedModules,
    state.solvedProblems,
    state.quizResults,
    state.gameBonusXP,
    state.chapterGameStats,
  ]);

  return (
    <ProgressContext.Provider
      value={{
        ...state,
        ...computed,
        markModuleVisited,
        toggleModuleComplete,
        recordProblemSolved,
        recordQuizAttempt,
        recordChapterGameResult,
        toggleChapterOffline,
        getChapterSummary,
        resetProgress,
        mutationSeq,
        resetSeq,
        applyCloudSnapshot,
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error("useProgress must be used within ProgressProvider");
  }
  return ctx;
}
