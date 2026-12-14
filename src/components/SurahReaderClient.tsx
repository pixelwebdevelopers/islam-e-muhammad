"use client";

import React from "react";
import Link from "next/link";
import { ReaderControls } from "./ReaderControls";
import type { Verse } from "@/lib/queries";

export function SurahReaderClient({ verses }: { verses: Verse[] }) {
  return (
    <ReaderControls>
      {(scale) => (
        <div className="space-y-5">
          {verses.map((v) => (
            <article
              key={v.id}
              id={`verse-${v.verse_number}`}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-3">
                <span className="rounded-lg bg-[var(--color-primary-light)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
                  Verse {v.verse_key}
                </span>

                <div className="flex flex-wrap items-center gap-3">
                  {v.audio_url && (
                    <audio
                      controls
                      preload="none"
                      className="h-8 max-w-[230px]"
                      src={v.audio_url}
                    />
                  )}
                  <Link
                    href={`/alquran-verse/${v.surah_id}/${v.verse_number}`}
                    className="rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--color-primary)] transition hover:border-[var(--color-primary)]"
                  >
                    Tafseer, Words &amp; Roots →
                  </Link>
                </div>
              </div>

              <p
                className="font-arabic mb-5"
                style={{ fontSize: `${1.85 * scale}rem` }}
              >
                {v.text_ar}
              </p>

              {v.text_ur && (
                <p
                  className="font-urdu mb-3"
                  style={{ fontSize: `${1.55 * scale}rem` }}
                >
                  {v.text_ur}
                </p>
              )}

              {v.text_en && (
                <p
                  className="font-english text-[var(--color-text-muted)]"
                  style={{ fontSize: `${0.95 * scale}rem` }}
                >
                  {v.text_en}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </ReaderControls>
  );
}
