import { BookChaptersView } from "@/components/books/BookChaptersView";
import type { BookId } from "@/lib/curriculum";

export function generateStaticParams() {
  return [{ bookId: "ankganit" }, { bookId: "buddhimatta" }];
}

export default async function BookDetailPage({
  params,
}: {
  params: Promise<{ bookId: string }>;
}) {
  const { bookId } = await params;
  const resolvedId: BookId = bookId === "buddhimatta" ? "buddhimatta" : "ankganit";
  return <BookChaptersView bookId={resolvedId} />;
}
