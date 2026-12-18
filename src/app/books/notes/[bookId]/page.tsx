import { BookNotesIndexView } from "@/components/notes/BookNotesIndexView";
import type { BookId } from "@/lib/curriculum";
import { getNoteIndexByBook } from "@/lib/notes";

export function generateStaticParams() {
  return [{ bookId: "ankganit" }, { bookId: "buddhimatta" }];
}

export default async function BookNotesIndexPage({
  params,
}: {
  params: Promise<{ bookId: string }>;
}) {
  const { bookId } = await params;
  const resolvedId: BookId = bookId === "buddhimatta" ? "buddhimatta" : "ankganit";
  const notes = getNoteIndexByBook(resolvedId);
  return <BookNotesIndexView bookId={resolvedId} notes={notes} />;
}
