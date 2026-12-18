import type { UserStage } from "@/lib/demo-state";

/** Chapters permanently free for all aspirants (Ankganit Ch. 1 & Buddhimatta 3D Cubes/Dice). */
export const FREE_CHAPTER_IDS = ["foundation-math", "cubes-dice"] as const;

/** Sample & 1st Official District PYQ paper permanently free to test the Exam Vault. */
export const FREE_PYQ_IDS = [
  "police-2026-pune",
  "police-2024-sample",
  "mpsc-2024-sample",
] as const;

export function isProUser(stage: UserStage): boolean {
  return stage === "paid_pro";
}

export function isChapterFree(chapterId: string): boolean {
  return (FREE_CHAPTER_IDS as readonly string[]).includes(chapterId);
}

export function isPyqFree(paperId: string): boolean {
  return (FREE_PYQ_IDS as readonly string[]).includes(paperId);
}

export function isChapterUnlocked(chapterId: string, stage: UserStage): boolean {
  return isProUser(stage) || isChapterFree(chapterId);
}

export function isPyqUnlocked(paperId: string, stage: UserStage): boolean {
  return isProUser(stage) || isPyqFree(paperId);
}

export interface RouteLockStatus {
  locked: boolean;
  kind?: "chapter" | "pyq";
}

/**
 * Evaluates whether a topic/module route or PYQ paper route requires Spardha3D Pro access.
 */
export function getRouteLockStatus(
  pathname: string | null,
  stage: UserStage,
): RouteLockStatus {
  if (!pathname || isProUser(stage)) {
    return { locked: false };
  }

  const segments = pathname.split("/").filter(Boolean);
  if (segments[0] !== "books") {
    return { locked: false };
  }

  // /books/ankganit/<chapterId>/... or /books/buddhimatta/<chapterId>/...
  if (
    (segments[1] === "ankganit" || segments[1] === "buddhimatta") &&
    segments[2]
  ) {
    return {
      locked: !isChapterFree(segments[2]),
      kind: "chapter",
    };
  }

  // /books/pyqs/<paperId>
  if (segments[1] === "pyqs" && segments[2]) {
    return {
      locked: !isPyqFree(segments[2]),
      kind: "pyq",
    };
  }

  // /books/notes/<bookId>/<chapterId>
  if (
    segments[1] === "notes" &&
    (segments[2] === "ankganit" || segments[2] === "buddhimatta") &&
    segments[3]
  ) {
    return {
      locked: !isChapterFree(segments[3]),
      kind: "chapter",
    };
  }

  return { locked: false };
}
