import React from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getHadithBook, getHadithChapter, getHadithsByChapter } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HadithChapterPage({
  params,
}: {
  params: Promise<{ book: string; chapterId: string }>;
}) {
  const { book, chapterId } = await params;
  const chNum = Number(chapterId) || 0;

  const [bookInfo, chapter, hadiths] = await Promise.all([
    getHadithBook(book),
    getHadithChapter(book, chNum),
    getHadithsByChapter(book, chNum),
  ]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href={`/hadith/${book}`}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to {bookInfo?.name_en || book}
        </Link>
      </div>

      <div className="mb-8 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
        <span className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
          {bookInfo?.name_en || book} • Chapter {chNum}
        </span>
        <h1 className="mt-1 text-2xl font-bold text-[var(--color-text)]">
          {chapter?.title_en || `Chapter ${chNum}`}
        </h1>
        {chapter?.title_ur && (
          <p className="font-urdu mt-2 text-lg text-[var(--color-text-muted)]">
            {chapter.title_ur}
          </p>
        )}
      </div>

      <div className="space-y-5">
        {hadiths.map((h) => (
          <article
            key={h.id}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm"
          >
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--color-border)] pb-3">
              <div className="flex items-center gap-2">
                <span className="rounded-lg bg-[var(--color-primary-light)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
                  Hadith #{h.hadith_number}
                </span>
                {h.grade && (
                  <span className="rounded-lg bg-[var(--color-badge-sahih-bg)] px-2.5 py-1 text-xs font-semibold text-[var(--color-badge-sahih-text)]">
                    {h.grade}
                  </span>
                )}
              </div>
              <Link
                href={`/hadith/${book}/${h.hadith_number}`}
                className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
              >
                Read Complete Hadees →
              </Link>
            </div>

            {h.text_ar && <p className="font-arabic mb-4 text-2xl">{h.text_ar}</p>}
            {h.text_ur && <p className="font-urdu mb-3 text-2xl">{h.text_ur}</p>}
            {h.text_en && (
              <p className="font-english text-sm text-[var(--color-text-muted)]">
                {h.text_en}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
