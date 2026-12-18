import { notFound } from "next/navigation";
import { SpardhaTopicView } from "@/components/chapters/SpardhaTopicView";
import { ALL_SPARDHA_CHAPTERS, SPARDHA_BOOKS, type BookId } from "@/lib/curriculum";

export function generateStaticParams() {
  return ALL_SPARDHA_CHAPTERS.map((ch) => ({
    bookId: ch.bookId,
    chapterId: ch.id,
  }));
}

export default async function ChapterDetailPage({
  params,
}: {
  params: Promise<{ bookId: string; chapterId: string }>;
}) {
  const { bookId, chapterId } = await params;
  const book = SPARDHA_BOOKS.find((b) => b.id === bookId);
  const chapter = book?.chapters.find((c) => c.id === chapterId);
  if (!book || !chapter) {
    notFound();
  }
  return <SpardhaTopicView bookId={bookId as BookId} chapter={chapter} />;
}
