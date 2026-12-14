"use client";

import React from "react";
import { ReaderControls } from "./ReaderControls";
import type { Hadith } from "@/lib/queries";

export function SingleHadithClient({
  hadith,
  bookName,
}: {
  hadith: Hadith;
  bookName: string;
}) {
  const copyPayload = [
    `${bookName} — Hadith #${hadith.hadith_number}`,
    hadith.text_ar || "",
    hadith.text_ur || "",
    hadith.text_en || "",
    hadith.grade ? `Grade: ${hadith.grade}` : "",
  ]
    .filter(Boolean)
    .join("\n\n");

  return (
    <ReaderControls copyText={copyPayload}>
      {(scale) => (
        <div className="space-y-6 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--color-border)] pb-4">
            <div>
              <span className="rounded-lg bg-[var(--color-primary-light)] px-3 py-1 text-xs font-bold text-[var(--color-primary)]">
                {bookName} • Hadith #{hadith.hadith_number}
              </span>
              {hadith.reference_text && (
                <p className="mt-2 text-xs text-[var(--color-text-muted)]">
                  Reference: {hadith.reference_text}
                </p>
              )}
            </div>

            {hadith.grade && (
              <span className="rounded-lg bg-[var(--color-badge-sahih-bg)] px-3 py-1 text-xs font-bold text-[var(--color-badge-sahih-text)]">
                Status: {hadith.grade}
              </span>
            )}
          </div>

          {hadith.text_ar && (
            <div>
              <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                Arabic Text
              </h2>
              <p
                className="font-arabic"
                style={{ fontSize: `${1.7 * scale}rem` }}
              >
                {hadith.text_ar}
              </p>
            </div>
          )}

          {hadith.text_ur && (
            <div className="border-t border-[var(--color-border)] pt-5">
              <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                Urdu Translation
              </h2>
              <p
                className="font-urdu"
                style={{ fontSize: `${1.25 * scale}rem` }}
              >
                {hadith.text_ur}
              </p>
            </div>
          )}

          {hadith.text_en && (
            <div className="border-t border-[var(--color-border)] pt-5">
              <h2 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                English Translation
              </h2>
              <p
                className="font-english"
                style={{ fontSize: `${1 * scale}rem` }}
              >
                {hadith.text_en}
              </p>
            </div>
          )}
        </div>
      )}
    </ReaderControls>
  );
}
