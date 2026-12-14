"use client";

import React, { useState } from "react";
import type { Verse, WordItem } from "@/lib/queries";

type TabKey = "translations" | "tafseer" | "words" | "roots";

export function VerseStudyTabs({
  verse,
  words,
}: {
  verse: Verse;
  words: WordItem[];
}) {
  const [activeTab, setActiveTab] = useState<TabKey>("translations");

  const tabs: { key: TabKey; label: string }[] = [
    { key: "translations", label: "Translations" },
    { key: "tafseer", label: "Tafseer" },
    { key: "words", label: "Word by Word" },
    { key: "roots", label: "Root & Morphology" },
  ];

  return (
    <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] shadow-sm">
      <div className="flex flex-wrap border-b border-[var(--color-border)] px-4 pt-3">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setActiveTab(tab.key)}
            className={`mr-2 rounded-t-xl px-4 py-2.5 text-sm font-semibold transition ${
              activeTab === tab.key
                ? "border-b-2 border-[var(--color-primary)] text-[var(--color-primary)]"
                : "text-[var(--color-text-muted)] hover:text-[var(--color-text)]"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="p-6">
        {activeTab === "translations" && (
          <div className="space-y-6">
            <div>
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                Urdu Translation
              </h3>
              <p className="font-urdu text-2xl leading-[2.6]">
                {verse.text_ur || "Urdu translation not available."}
              </p>
            </div>
            <div className="border-t border-[var(--color-border)] pt-5">
              <h3 className="mb-2 text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
                English Translation (Saheeh International)
              </h3>
              <p className="font-english text-base">
                {verse.text_en || "English translation not available."}
              </p>
            </div>
          </div>
        )}

        {activeTab === "tafseer" && (
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--color-primary)]">
              Tafsir Ibn Kathir
            </h3>
            <p className="font-english whitespace-pre-line text-sm leading-relaxed text-[var(--color-text)]">
              {verse.tafsir_en || "Tafseer is not seeded for this verse yet."}
            </p>
          </div>
        )}

        {(activeTab === "words" || activeTab === "roots") && (
          <div>
            {words.length === 0 ? (
              <p className="text-sm text-[var(--color-text-muted)]">
                Word-by-word data not available for this verse.
              </p>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4" dir="rtl">
                {words.map((w) => (
                  <div
                    key={w.position}
                    className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] p-3.5 text-center"
                  >
                    <p className="font-arabic text-2xl text-[var(--color-primary)]">
                      {w.text_ar}
                    </p>
                    {w.transliteration && (
                      <p className="mt-1 text-xs font-medium text-[var(--color-text-muted)]" dir="ltr">
                        {w.transliteration}
                      </p>
                    )}
                    {w.translation_en && (
                      <p className="mt-1 text-xs font-semibold text-[var(--color-text)]" dir="ltr">
                        {w.translation_en}
                      </p>
                    )}
                    {activeTab === "roots" && w.root_ar && (
                      <p className="font-arabic mt-2 rounded bg-[var(--color-primary-light)] px-2 py-0.5 text-xs text-[var(--color-primary)]">
                        Root: {w.root_ar}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
