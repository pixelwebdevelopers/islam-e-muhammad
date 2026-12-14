import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { getSurahById, getVerse, type WordItem } from "@/lib/queries";
import { VerseStudyTabs } from "@/components/VerseStudyTabs";

export const dynamic = "force-dynamic";

export default async function VerseStudyPage({
  params,
}: {
  params: Promise<{ surahId: string; verseNum: string }>;
}) {
  const { surahId, verseNum } = await params;
  const sId = Number(surahId);
  const vNum = Number(verseNum);
  if (!sId || !vNum) notFound();

  const [surah, verse] = await Promise.all([
    getSurahById(sId),
    getVerse(sId, vNum),
  ]);

  if (!surah || !verse) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-12 text-center">
        <h1 className="text-2xl font-bold text-[var(--color-text)]">
          Verse {sId}:{vNum} not found
        </h1>
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">
          Run <code>npm run seed:quran</code> to populate MySQL.
        </p>
        <Link href="/alquran" className="mt-4 inline-block text-sm font-semibold text-[var(--color-primary)]">
          ← Back to Al-Quran
        </Link>
      </div>
    );
  }

  let words: WordItem[] = [];
  if (verse.words_json) {
    try {
      words =
        typeof verse.words_json === "string"
          ? JSON.parse(verse.words_json)
          : verse.words_json;
    } catch {
      words = [];
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link
          href={`/alquran-surah/${sId}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {surah.name_translit}
        </Link>

        <div className="flex gap-2">
          {vNum > 1 && (
            <Link
              href={`/alquran-verse/${sId}/${vNum - 1}`}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
            >
              ← Verse {sId}:{vNum - 1}
            </Link>
          )}
          {vNum < surah.verses_count && (
            <Link
              href={`/alquran-verse/${sId}/${vNum + 1}`}
              className="rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-1.5 text-xs font-medium text-[var(--color-text)] hover:border-[var(--color-primary)]"
            >
              Verse {sId}:{vNum + 1} →
            </Link>
          )}
        </div>
      </div>

      <div className="mb-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="rounded-lg bg-[var(--color-primary-light)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
              {surah.name_translit} ({verse.verse_key})
            </span>
          </div>
          {verse.audio_url && (
            <audio controls preload="none" className="h-9" src={verse.audio_url} />
          )}
        </div>
        <p className="font-arabic text-3xl leading-loose">{verse.text_ar}</p>
      </div>

      <VerseStudyTabs verse={verse} words={words} />
    </div>
  );
}
