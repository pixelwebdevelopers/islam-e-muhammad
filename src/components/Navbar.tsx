"use client";

import React, { useState } from "react";
import Link from "next/link";
import { BookOpen, ChevronDown, Menu, Moon, Sparkles, Sun, X } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import type { HadithBook } from "@/lib/queries";

export function Navbar({ books }: { books: HadithBook[] }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hadithMenuOpen, setHadithMenuOpen] = useState(false);
  const [quranMenuOpen, setQuranMenuOpen] = useState(false);

  const defaultBooks: HadithBook[] =
    books.length > 0
      ? books
      : [
          { slug: "bukhari", name_en: "Sahih al-Bukhari", name_ur: "صحیح بخاری", name_ar: null, total_hadiths: 0, sort_order: 1 },
          { slug: "muslim", name_en: "Sahih Muslim", name_ur: "صحیح مسلم", name_ar: null, total_hadiths: 0, sort_order: 2 },
          { slug: "tirmidhi", name_en: "Jami at-Tirmidhi", name_ur: "جامع ترمذی", name_ar: null, total_hadiths: 0, sort_order: 3 },
          { slug: "abudawud", name_en: "Sunan Abu Dawood", name_ur: "سنن ابوداؤد", name_ar: null, total_hadiths: 0, sort_order: 4 },
          { slug: "nasai", name_en: "Sunan an-Nasai", name_ur: "سنن نسائی", name_ar: null, total_hadiths: 0, sort_order: 5 },
          { slug: "ibnmajah", name_en: "Sunan Ibn Majah", name_ur: "سنن ابن ماجہ", name_ar: null, total_hadiths: 0, sort_order: 6 },
          { slug: "malik", name_en: "Muwatta Imam Malik", name_ur: "مؤطا امام مالک", name_ar: null, total_hadiths: 0, sort_order: 7 },
        ];

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-primary)] text-[var(--color-primary-foreground)] shadow-sm">
            <BookOpen className="h-5 w-5" />
          </div>
          <div className="leading-tight">
            <span className="block text-lg font-bold tracking-tight text-[var(--color-text)]">
              Islamic Muhammad
            </span>
            <span className="block text-[11px] font-medium text-[var(--color-primary)]">
              islamemuhammad.com
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 md:flex">
          <Link
            href="/names-of-allah"
            className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
          >
            <Sparkles className="h-4 w-4 text-[var(--color-accent)]" />
            Names of Allah
          </Link>

          {/* Al-Quran Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setQuranMenuOpen(true)}
            onMouseLeave={() => setQuranMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setQuranMenuOpen((v) => !v)}
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
            >
              Al-Quran
              <ChevronDown className="h-4 w-4" />
            </button>
            {quranMenuOpen && (
              <div className="absolute left-0 top-full w-56 rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-2 shadow-xl">
                <Link
                  href="/alquran"
                  onClick={() => setQuranMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
                >
                  All 114 Surahs
                </Link>
                <Link
                  href="/alquran-surah/1"
                  onClick={() => setQuranMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
                >
                  Surah Al-Fatihah
                </Link>
                <Link
                  href="/alquran-verse/1/1"
                  onClick={() => setQuranMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
                >
                  Tafseer, Words &amp; Roots
                </Link>
                <Link
                  href="/search-quran"
                  onClick={() => setQuranMenuOpen(false)}
                  className="block rounded-lg px-3 py-2 text-sm text-[var(--color-text)] hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
                >
                  Search Al-Quran
                </Link>
              </div>
            )}
          </div>

          {/* Al-Hadees Mega-Menu */}
          <div
            className="relative"
            onMouseEnter={() => setHadithMenuOpen(true)}
            onMouseLeave={() => setHadithMenuOpen(false)}
          >
            <button
              type="button"
              onClick={() => setHadithMenuOpen((v) => !v)}
              className="flex items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
            >
              Al-Hadees
              <ChevronDown className="h-4 w-4" />
            </button>
            {hadithMenuOpen && (
              <div className="absolute right-0 top-full w-[520px] rounded-xl border border-[var(--color-border)] bg-[var(--color-surface-elevated)] p-4 shadow-xl">
                <div className="mb-2 flex items-center justify-between border-b border-[var(--color-border)] pb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
                    Hadith Collections
                  </span>
                  <Link
                    href="/search-hadith"
                    onClick={() => setHadithMenuOpen(false)}
                    className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
                  >
                    Search All Hadith →
                  </Link>
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {defaultBooks.map((b) => (
                    <Link
                      key={b.slug}
                      href={`/hadith/${b.slug}`}
                      onClick={() => setHadithMenuOpen(false)}
                      className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[var(--color-text)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
                    >
                      <span className="font-medium">{b.name_en}</span>
                      {b.name_ur && (
                        <span className="font-urdu text-xs text-[var(--color-text-muted)]">
                          {b.name_ur}
                        </span>
                      )}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>

          <Link
            href="/search-hadith"
            className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
          >
            Search
          </Link>
        </nav>

        {/* Actions: Dark Mode Toggle & Mobile Menu */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label="Toggle Light/Dark Mode"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            {theme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle Navigation"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-2">
            <Link
              href="/alquran"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-primary-light)]"
            >
              Al-Quran (114 Surahs)
            </Link>
            <Link
              href="/search-quran"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-primary-light)]"
            >
              Search Al-Quran
            </Link>
            <Link
              href="/names-of-allah"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-primary-light)]"
            >
              Names of Allah
            </Link>
            <Link
              href="/search-hadith"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-[var(--color-text)] hover:bg-[var(--color-primary-light)]"
            >
              Search Hadith
            </Link>
            <div className="mt-2 border-t border-[var(--color-border)] pt-2">
              <p className="px-3 pb-1 text-xs font-semibold uppercase text-[var(--color-text-muted)]">
                Hadith Books
              </p>
              <div className="grid grid-cols-1 gap-1">
                {defaultBooks.map((b) => (
                  <Link
                    key={b.slug}
                    href={`/hadith/${b.slug}`}
                    onClick={() => setMobileOpen(false)}
                    className="rounded-lg px-3 py-1.5 text-sm text-[var(--color-text)] hover:bg-[var(--color-primary-light)]"
                  >
                    {b.name_en}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
