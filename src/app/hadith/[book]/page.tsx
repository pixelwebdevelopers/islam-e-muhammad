import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getHadithBook, getHadithChapters } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HadithBookPage({
  params,
  searchParams,
}: {
  params: Promise<{ book: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { book } = await params;
  const { page = "1" } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);
  const pageSize = 25;

  const [bookInfo, { chapters, total }] = await Promise.all([
    getHadithBook(book),
    getHadithChapters(book, currentPage, pageSize),
  ]);

  const totalPages = Math.max(1, Math.ceil(total / pageSize));

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Home
        </Link>
      </div>

      <div className="hero-gradient mb-8 rounded-2xl p-6 text-white shadow-md sm:p-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-3xl font-bold">
              {bookInfo?.name_en || book.toUpperCase()}
            </h1>
            <p className="mt-1 text-sm text-white/85">
              {total} Chapters • {bookInfo?.total_hadiths?.toLocaleString() || 0} Hadiths
            </p>
          </div>
          <div className="text-right">
            {bookInfo?.name_ar && (
              <p className="font-arabic text-3xl text-white">{bookInfo.name_ar}</p>
            )}
            {bookInfo?.name_ur && (
              <p className="font-urdu text-lg text-white/90">{bookInfo.name_ur}</p>
            )}
          </div>
        </div>
      </div>

      {chapters.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] p-10 text-center">
          <p className="text-base font-medium text-[var(--color-text)]">
            No chapters found for {book}.
          </p>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Run <code className="rounded bg-[var(--color-bg-secondary)] px-2 py-0.5">npm run seed:hadith</code> to populate Hadith collections into MySQL.
          </p>
        </div>
      ) : (
        <>
          <div className="space-y-3">
            {chapters.map((ch) => (
              <Link
                key={ch.id}
                href={`/hadith/${book}/chapter/${ch.chapter_number}`}
                className="group flex items-center justify-between gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition hover:border-[var(--color-primary)] hover:shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-light)] text-sm font-bold text-[var(--color-primary)]">
                    {ch.chapter_number}
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">
                      {ch.title_en || `Chapter ${ch.chapter_number}`}
                    </h2>
                    <p className="text-xs text-[var(--color-text-muted)]">
                      {ch.hadith_count} Hadiths
                    </p>
                  </div>
                </div>
                {ch.title_ur && (
                  <span className="font-urdu hidden text-base text-[var(--color-text-muted)] sm:block">
                    {ch.title_ur}
                  </span>
                )}
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="mt-8 flex items-center justify-center gap-2">
              {currentPage > 1 && (
                <Link
                  href={`/hadith/${book}?page=${currentPage - 1}`}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
                >
                  ← Previous
                </Link>
              )}
              <span className="px-3 text-sm text-[var(--color-text-muted)]">
                Page {currentPage} of {totalPages}
              </span>
              {currentPage < totalPages && (
                <Link
                  href={`/hadith/${book}?page=${currentPage + 1}`}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
                >
                  Next →
                </Link>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
}
