import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpenText } from "lucide-react";
import { getSurahById, getVersesBySurah } from "@/lib/queries";
import { SurahReaderClient } from "@/components/SurahReaderClient";

export const dynamic = "force-dynamic";

export default async function SurahPage({
  params,
}: {
  params: Promise<{ surahId: string }>;
}) {
  const { surahId } = await params;
  const id = Number(surahId);
  if (!id || id < 1 || id > 114) notFound();

  const [surah, verses] = await Promise.all([
    getSurahById(id),
    getVersesBySurah(id),
  ]);

  if (!surah) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">Surah #{id} not loaded</h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Please run <code>npm run seed:quran</code> to populate MySQL.
        </p>
        <Link href="/alquran" className="mt-4 inline-block text-sm font-semibold text-[var(--color-primary)]">
          ← Back to Al-Quran
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <Link
          href="/alquran"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          All Surahs
        </Link>
        <div className="flex gap-2">
          {id > 1 && (
            <Link
              href={`/alquran-surah/${id - 1}`}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
            >
              ← Previous Surah
            </Link>
          )}
          {id < 114 && (
            <Link
              href={`/alquran-surah/${id + 1}`}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
            >
              Next Surah →
            </Link>
          )}
        </div>
      </div>

      {/* Surah Header */}
      <div className="hero-gradient mb-8 rounded-2xl p-6 text-white shadow-md sm:p-8">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <span className="inline-block rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
              Surah {surah.id} • {surah.revelation_place} • {surah.verses_count} Verses
            </span>
            <h1 className="mt-2 text-3xl font-bold">{surah.name_translit}</h1>
            <p className="text-sm text-white/85">{surah.name_en}</p>
          </div>
          <div className="font-arabic text-4xl text-white sm:text-5xl">
            {surah.name_ar}
          </div>
        </div>

        {surah.audio_url && (
          <div className="mt-6 rounded-xl bg-black/20 p-3 backdrop-blur-sm">
            <p className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-white/90">
              <BookOpenText className="h-3.5 w-3.5" />
              Full Surah Recitation (Mishary Rashid Alafasy)
            </p>
            <audio controls preload="none" className="w-full" src={surah.audio_url} />
          </div>
        )}
      </div>

      <SurahReaderClient verses={verses} />
    </div>
  );
}
