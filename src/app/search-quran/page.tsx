import React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { getAllSurahs, searchVerses } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function SearchQuranPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; surah?: string; verse?: string }>;
}) {
  const { q = "", surah = "", verse = "" } = await searchParams;
  const surahId = Number(surah) || undefined;
  const verseNumber = Number(verse) || undefined;

  const [surahs, results] = await Promise.all([
    getAllSurahs(),
    q || surahId || verseNumber
      ? searchVerses({ q, surahId, verseNumber, limit: 50 })
      : Promise.resolve([]),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">Search Al-Quran</h1>
        <form action="/search-quran" method="GET" className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-4">
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="Keyword (Arabic, Urdu, English)..."
            className="sm:col-span-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
          />
          <select
            name="surah"
            defaultValue={surah}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
          >
            <option value="">All Surahs</option>
            {surahs.map((s) => (
              <option key={s.id} value={s.id}>
                {s.id}. {s.name_translit}
              </option>
            ))}
          </select>
          <div className="flex gap-2">
            <input
              type="number"
              name="verse"
              min={1}
              defaultValue={verse}
              placeholder="Verse #"
              className="w-24 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
            />
            <button
              type="submit"
              className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 py-2.5 text-sm font-semibold text-[var(--color-primary-foreground)] hover:bg-[var(--color-primary-hover)]"
            >
              <Search className="h-4 w-4" />
              Go
            </button>
          </div>
        </form>
      </div>

      {results.length > 0 ? (
        <div className="space-y-4">
          <p className="text-sm text-[var(--color-text-muted)]">
            Showing {results.length} matching verses
          </p>
          {results.map((v) => (
            <div
              key={v.id}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm"
            >
              <div className="mb-3 flex items-center justify-between">
                <Link
                  href={`/alquran-verse/${v.surah_id}/${v.verse_number}`}
                  className="rounded-lg bg-[var(--color-primary-light)] px-3 py-1 text-xs font-bold text-[var(--color-primary)] hover:underline"
                >
                  {v.surah_name_en} ({v.verse_key})
                </Link>
                <Link
                  href={`/alquran-surah/${v.surah_id}#verse-${v.verse_number}`}
                  className="text-xs font-medium text-[var(--color-primary)] hover:underline"
                >
                  Open in Surah →
                </Link>
              </div>
              <p className="font-arabic mb-3 text-2xl">{v.text_ar}</p>
              {v.text_ur && <p className="font-urdu mb-2 text-2xl">{v.text_ur}</p>}
              {v.text_en && (
                <p className="font-english text-sm text-[var(--color-text-muted)]">
                  {v.text_en}
                </p>
              )}
            </div>
          ))}
        </div>
      ) : q || surahId || verseNumber ? (
        <p className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-8 text-center text-sm text-[var(--color-text-muted)]">
          No matching verses found. Make sure MySQL is seeded with <code>npm run seed:quran</code>.
        </p>
      ) : null}
    </div>
  );
}
