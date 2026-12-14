import React from "react";
import Link from "next/link";
import type { HadithBook } from "@/lib/queries";

export function Footer({ books }: { books: HadithBook[] }) {
  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-bold text-[var(--color-text)]">
              Islamic Muhammad
            </h3>
            <p className="mt-1 text-xs font-medium text-[var(--color-primary)]">
              islamemuhammad.com
            </p>
            <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-muted)]">
              An authentic Islamic encyclopedia for reading, listening, and searching the Holy Quran and Hadith collections in Arabic, Urdu, and English.
            </p>
          </div>

          {/* Al-Quran */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text)]">
              Al-Quran
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[var(--color-text-muted)]">
              <li>
                <Link href="/alquran" className="hover:text-[var(--color-primary)]">
                  All 114 Surahs
                </Link>
              </li>
              <li>
                <Link href="/alquran-surah/1" className="hover:text-[var(--color-primary)]">
                  Surah Al-Fatihah
                </Link>
              </li>
              <li>
                <Link href="/alquran-surah/36" className="hover:text-[var(--color-primary)]">
                  Surah Ya-Sin
                </Link>
              </li>
              <li>
                <Link href="/alquran-verse/1/1" className="hover:text-[var(--color-primary)]">
                  Tafseer, Words &amp; Roots
                </Link>
              </li>
              <li>
                <Link href="/search-quran" className="hover:text-[var(--color-primary)]">
                  Search Al-Quran
                </Link>
              </li>
            </ul>
          </div>

          {/* Al-Hadees */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text)]">
              Al-Hadees
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[var(--color-text-muted)]">
              {(books.length > 0
                ? books
                : [
                    { slug: "bukhari", name_en: "Sahih al-Bukhari" },
                    { slug: "muslim", name_en: "Sahih Muslim" },
                    { slug: "tirmidhi", name_en: "Jami at-Tirmidhi" },
                    { slug: "abudawud", name_en: "Sunan Abu Dawood" },
                    { slug: "nasai", name_en: "Sunan an-Nasai" },
                  ]
              )
                .slice(0, 6)
                .map((b) => (
                  <li key={b.slug}>
                    <Link
                      href={`/hadith/${b.slug}`}
                      className="hover:text-[var(--color-primary)]"
                    >
                      {b.name_en}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-text)]">
              Explore
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[var(--color-text-muted)]">
              <li>
                <Link href="/names-of-allah" className="hover:text-[var(--color-primary)]">
                  99 Names of Allah
                </Link>
              </li>
              <li>
                <Link href="/search-hadith" className="hover:text-[var(--color-primary)]">
                  Search All Hadith
                </Link>
              </li>
              <li>
                <Link href="/search-quran" className="hover:text-[var(--color-primary)]">
                  Search Quran
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 border-t border-[var(--color-border)] pt-6 text-center text-xs text-[var(--color-text-muted)]">
          © {new Date().getFullYear()} Islamic Muhammad (islamemuhammad.com). All rights reserved.
        </div>
      </div>
    </footer>
  );
}
