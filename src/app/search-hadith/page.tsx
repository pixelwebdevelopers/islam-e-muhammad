import React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { getHadithBooks, searchHadiths } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function SearchHadithPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; book?: string; page?: string }>;
}) {
  const { q = "", book = "all", page = "1" } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);
  const pageSize = 25;

  const [books, searchRes] = await Promise.all([
    getHadithBooks(),
    q.trim()
      ? searchHadiths({ q, bookSlug: book, page: currentPage, pageSize })
      : Promise.resolve({ hadiths: [], total: 0 }),
  ]);

  const totalPages = Math.max(1, Math.ceil(searchRes.total / pageSize));

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">Search Al-Hadees</h1>
        <form action="/search-hadith" method="GET" className="mt-4 flex flex-col gap-3 sm:flex-row">
          <select
            name="book"
            defaultValue={book}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] sm:w-56"
          >
            <option value="all">All Hadith Books</option>
            {books.map((b) => (
              <option key={b.slug} value={b.slug}>
                {b.name_en}
              </option>
            ))}
          </select>

          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="Search Hadith in Arabic, Urdu, or English..."
            className="flex-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--color-primary-foreground)] hover:bg-[var(--color-primary-hover)]"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </form>
      </div>

      {q.trim() && (
        <div className="space-y-4">
          <p className="text-sm text-[var(--color-text-muted)]">
            Found {searchRes.total.toLocaleString()} matching hadiths
          </p>

          {searchRes.hadiths.map((h) => (
            <article
              key={h.id}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-lg bg-[var(--color-primary-light)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
                  {h.book_name_en || h.book_slug} #{h.hadith_number}
                </span>
                <Link
                  href={`/hadith/${h.book_slug}/${h.hadith_number}`}
                  className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
                >
                  Read Complete Hadees →
                </Link>
              </div>
              {h.text_ar && <p className="font-arabic mb-3 text-xl">{h.text_ar}</p>}
              {h.text_ur && <p className="font-urdu mb-2 text-base">{h.text_ur}</p>}
              {h.text_en && (
                <p className="font-english text-sm text-[var(--color-text-muted)]">
                  {h.text_en}
                </p>
              )}
            </article>
          ))}

          {totalPages > 1 && (
            <div className="mt-6 flex items-center justify-center gap-2">
              {currentPage > 1 && (
                <Link
                  href={`/search-hadith?book=${encodeURIComponent(book)}&q=${encodeURIComponent(q)}&page=${currentPage - 1}`}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm text-[var(--color-text)]"
                >
                  ← Previous
                </Link>
              )}
              <span className="px-3 text-sm text-[var(--color-text-muted)]">
                Page {currentPage} of {totalPages}
              </span>
              {currentPage < totalPages && (
                <Link
                  href={`/search-hadith?book=${encodeURIComponent(book)}&q=${encodeURIComponent(q)}&page=${currentPage + 1}`}
                  className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm text-[var(--color-text)]"
                >
                  Next →
                </Link>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
