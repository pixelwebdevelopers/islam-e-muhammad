import React from "react";
import Link from "next/link";
import Image from "next/image";
import { BookOpen, Library, Sparkles } from "lucide-react";
import type { HadithBook } from "@/lib/queries";

export function Footer({ books }: { books: HadithBook[] }) {
  const hadithList =
    books.length > 0
      ? books
      : [
          { slug: "bukhari", name_en: "Sahih al-Bukhari" },
          { slug: "muslim", name_en: "Sahih Muslim" },
          { slug: "tirmidhi", name_en: "Jami at-Tirmidhi" },
          { slug: "abudawud", name_en: "Sunan Abu Dawood" },
          { slug: "nasai", name_en: "Sunan an-Nasai" },
          { slug: "ibnmajah", name_en: "Sunan Ibn Majah" },
        ];

  return (
    <footer className="mt-auto border-t border-[var(--color-border)] bg-[var(--color-surface)]">
      {/* Subtle top accent strip */}
      <div className="h-1 w-full bg-gradient-to-r from-[var(--color-hero-from)] via-[var(--color-primary)] to-[var(--color-accent)]" />

      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-4">
            <Link href="/" className="inline-flex items-center gap-3">
              <Image
                src="/logo.png"
                alt="Islam e Muhammad Logo"
                width={44}
                height={44}
                className="h-11 w-11 rounded-full object-cover shadow-sm"
              />
              <span className="text-xl font-bold tracking-tight text-[var(--color-text)]">
                Islam e Muhammad
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--color-text-muted)]">
              An authentic Islamic digital encyclopedia for reading, listening, and searching the Holy Quran and Hadith collections in Arabic, Urdu, and English.
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              <Link
                href="/alquran"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <BookOpen className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                Read Quran
              </Link>
              <Link
                href="/hadith/bukhari"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <Library className="h-3.5 w-3.5 text-[var(--color-primary)]" />
                Read Hadith
              </Link>
              <Link
                href="/names-of-allah"
                className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-1.5 text-xs font-semibold text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
              >
                <Sparkles className="h-3.5 w-3.5 text-[var(--color-accent)]" />
                99 Names
              </Link>
            </div>
          </div>

          {/* Al-Quran */}
          <div className="md:col-span-3">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-text)]">
              <span className="h-3.5 w-1 rounded-full bg-[var(--color-primary)]" />
              Al-Quran
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-text-muted)]">
              <li>
                <Link href="/alquran" className="transition hover:text-[var(--color-primary)]">
                  All 114 Surahs
                </Link>
              </li>
              <li>
                <Link href="/alquran-surah/1" className="transition hover:text-[var(--color-primary)]">
                  Surah Al-Fatihah
                </Link>
              </li>
              <li>
                <Link href="/alquran-surah/36" className="transition hover:text-[var(--color-primary)]">
                  Surah Ya-Sin
                </Link>
              </li>
              <li>
                <Link href="/alquran-verse/1/1" className="transition hover:text-[var(--color-primary)]">
                  Tafseer, Words &amp; Roots
                </Link>
              </li>
              <li>
                <Link href="/search-quran" className="transition hover:text-[var(--color-primary)]">
                  Search Al-Quran
                </Link>
              </li>
            </ul>
          </div>

          {/* Al-Hadees */}
          <div className="md:col-span-3">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-text)]">
              <span className="h-3.5 w-1 rounded-full bg-[var(--color-primary)]" />
              Al-Hadees
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-text-muted)]">
              {hadithList.slice(0, 6).map((b) => (
                <li key={b.slug}>
                  <Link
                    href={`/hadith/${b.slug}`}
                    className="transition hover:text-[var(--color-primary)]"
                  >
                    {b.name_en}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-2">
            <h4 className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[var(--color-text)]">
              <span className="h-3.5 w-1 rounded-full bg-[var(--color-accent)]" />
              Explore
            </h4>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--color-text-muted)]">
              <li>
                <Link href="/names-of-allah" className="transition hover:text-[var(--color-primary)]">
                  99 Names of Allah
                </Link>
              </li>
              <li>
                <Link href="/search-hadith" className="transition hover:text-[var(--color-primary)]">
                  Search All Hadith
                </Link>
              </li>
              <li>
                <Link href="/search-quran" className="transition hover:text-[var(--color-primary)]">
                  Search Quran
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 py-4 text-xs text-[var(--color-text-muted)] sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} Islam e Muhammad. All rights reserved.</p>
          <p>
            Developed by{" "}
            <a
              href="https://pixelwebdevelopers.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[var(--color-primary)] transition hover:underline"
            >
              Pixel Web Developers
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
