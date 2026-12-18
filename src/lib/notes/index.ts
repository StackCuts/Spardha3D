import type { BookId } from "@/lib/curriculum";
import { ANKGANIT_EXAM_NOTES } from "@/lib/notes/ankganit";
import { BUDDHIMATTA_EXAM_NOTES } from "@/lib/notes/buddhimatta";
import type {
  ChapterExamNote,
  ChapterNoteIndexItem,
  ChapterNoteNavLink,
} from "@/lib/notes/types";

export const ALL_EXAM_NOTES: ChapterExamNote[] = [
  ...ANKGANIT_EXAM_NOTES,
  ...BUDDHIMATTA_EXAM_NOTES,
];

export function getNotesByBook(bookId: BookId): ChapterExamNote[] {
  return ALL_EXAM_NOTES.filter((note) => note.bookId === bookId);
}

export function getNoteIndexByBook(bookId: BookId): ChapterNoteIndexItem[] {
  return getNotesByBook(bookId).map((note) => ({
    chapterId: note.chapterId,
    bookId: note.bookId,
    chapterNumber: note.chapterNumber,
    title: note.title,
    weightageMarks: note.weightageMarks,
    examProbabilityLabel: note.examProbabilityLabel,
    formulasCount: note.formulasAndShortcuts.length,
    theoremsCount: note.theorems.length,
    mistakesCount: note.commonMistakes.length,
    solvedCount: note.solvedExamples.length,
  }));
}

export function getChapterNote(
  bookId: BookId,
  chapterId: string,
): ChapterExamNote | undefined {
  return ALL_EXAM_NOTES.find(
    (note) => note.bookId === bookId && note.chapterId === chapterId,
  );
}

export function getAdjacentNoteLinks(
  bookId: BookId,
  chapterId: string,
): { prevNote: ChapterNoteNavLink | null; nextNote: ChapterNoteNavLink | null } {
  const list = getNotesByBook(bookId);
  const idx = list.findIndex((n) => n.chapterId === chapterId);
  const prev = idx > 0 ? list[idx - 1] : null;
  const next = idx >= 0 && idx + 1 < list.length ? list[idx + 1] : null;
  return {
    prevNote: prev
      ? {
          chapterId: prev.chapterId,
          bookId: prev.bookId,
          chapterNumber: prev.chapterNumber,
          title: prev.title,
        }
      : null,
    nextNote: next
      ? {
          chapterId: next.chapterId,
          bookId: next.bookId,
          chapterNumber: next.chapterNumber,
          title: next.title,
        }
      : null,
  };
}
