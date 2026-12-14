import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getHadithBook, getHadithByNumber } from "@/lib/queries";
import { SingleHadithClient } from "@/components/SingleHadithClient";

export const dynamic = "force-dynamic";

export default async function SingleHadithPage({
  params,
}: {
  params: Promise<{ book: string; hadithNum: string }>;
}) {
  const { book, hadithNum } = await params;
  const num = Number(hadithNum);

  const [bookInfo, hadith] = await Promise.all([
    getHadithBook(book),
    num ? getHadithByNumber(book, num) : Promise.resolve(null),
  ]);

  const bookName = bookInfo?.name_en || book;

  if (!hadith) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">
          Hadith #{hadithNum} in {bookName} not found
        </h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Run <code>npm run seed:hadith</code> to populate MySQL.
        </p>
        <Link
          href={`/hadith/${book}`}
          className="mt-4 inline-block text-sm font-semibold text-[var(--color-primary)]"
        >
          ← Back to {bookName}
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/hadith/${book}/chapter/${hadith.chapter_number}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Chapter {hadith.chapter_number}
        </Link>

        <div className="flex gap-2">
          {num > 1 && (
            <Link
              href={`/hadith/${book}/${num - 1}`}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
            >
              ← Hadith #{num - 1}
            </Link>
          )}
          <Link
            href={`/hadith/${book}/${num + 1}`}
            className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
          >
            Hadith #{num + 1} →
          </Link>
        </div>
      </div>

      <SingleHadithClient hadith={hadith} bookName={bookName} />
    </div>
  );
}
