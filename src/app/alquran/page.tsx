import React from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { getAllSurahs } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AlQuranPage() {
  const surahs = await getAllSurahs();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="text-3xl font-bold text-[var(--color-text)]">
              Al-Quran Al-Kareem
            </h1>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              Browse all 114 Surahs with audio recitation, Urdu &amp; English translations, Tafseer, and Word-by-Word analysis.
            </p>
          </div>
          <span className="font-arabic text-3xl text-[var(--color-primary)]">
            القرآن الكريم
          </span>
        </div>

        <form
          action="/search-quran"
          method="GET"
          className="mt-6 flex flex-col gap-2 sm:flex-row"
        >
          <input
            type="text"
            name="q"
            placeholder="Search Quran in Arabic, Urdu, or English..."
            className="flex-1 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)]"
          />
          <input
            type="number"
            name="verse"
            min={1}
            placeholder="Verse #"
            className="w-full rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2.5 text-sm text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] sm:w-28"
          />
          <button
            type="submit"
            className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-2.5 text-sm font-semibold text-[var(--color-primary-foreground)] transition hover:bg-[var(--color-primary-hover)]"
          >
            <Search className="h-4 w-4" />
            Search
          </button>
        </form>
      </div>

      {surahs.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] p-10 text-center">
          <p className="text-base font-medium text-[var(--color-text)]">
            No Surahs found in MySQL yet.
          </p>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Run <code className="rounded bg-[var(--color-bg-secondary)] px-2 py-0.5">npm run seed:quran</code> to populate all 114 Surahs, verses, translations, and audio links.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {surahs.map((surah) => (
            <Link
              key={surah.id}
              href={`/alquran-surah/${surah.id}`}
              className="group flex items-center justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 transition hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:shadow-md"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--color-primary-light)] text-sm font-bold text-[var(--color-primary)]">
                  {surah.id}
                </div>
                <div>
                  <h2 className="text-base font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">
                    {surah.name_translit}
                  </h2>
                  <p className="text-xs text-[var(--color-text-muted)]">
                    {surah.name_en} • {surah.verses_count} Verses •{" "}
                    <span className="capitalize">{surah.revelation_place}</span>
                  </p>
                </div>
              </div>
              <span className="font-arabic text-xl text-[var(--color-primary)]">
                {surah.name_ar}
              </span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
