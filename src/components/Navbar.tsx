"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  BookOpen,
  ChevronDown,
  Info,
  Library,
  Menu,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { useTheme } from "./ThemeProvider";
import type { HadithBook } from "@/lib/queries";

export function Navbar({ books }: { books: HadithBook[] }) {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hadithMenuOpen, setHadithMenuOpen] = useState(false);
  const [quranMenuOpen, setQuranMenuOpen] = useState(false);
  const [mobileHadithOpen, setMobileHadithOpen] = useState(true);
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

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

  const aboutLinks = [
    { href: "/introduction", label: "Introduction" },
    { href: "/founders-message", label: "Founder's Message" },
    { href: "/vision", label: "Vision" },
    { href: "/mission", label: "Mission" },
    { href: "/goal", label: "Goal" },
    { href: "/objective", label: "Objective" },
    { href: "/manifesto", label: "Manifesto" },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[var(--color-border)] bg-[var(--color-surface)]/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5">
            <Image
              src="/logo.png"
              alt="Islam e Muhammad Logo"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover shadow-sm"
              priority
            />
            <div className="leading-tight">
              <span className="block text-lg font-bold tracking-tight text-[var(--color-text)]">
                Islam e Muhammad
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
                          <span className="font-urdu text-sm text-[var(--color-text-muted)]">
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

          {/* Actions: Dark Mode Toggle & Mobile Sidebar Trigger */}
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
              onClick={() => setMobileOpen(true)}
              aria-label="Open Navigation Sidebar"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Slide-Over Sidebar Menu */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          {/* Backdrop */}
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />

          {/* Sidebar Panel */}
          <aside className="fixed inset-y-0 left-0 flex w-80 max-w-[85vw] flex-col border-r border-[var(--color-border)] bg-[var(--color-surface)] shadow-2xl">
            {/* Sidebar Header */}
            <div className="flex items-center justify-between border-b border-[var(--color-border)] px-4 py-3.5">
              <Link
                href="/"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5"
              >
                <Image
                  src="/logo.png"
                  alt="Islam e Muhammad Logo"
                  width={36}
                  height={36}
                  className="h-9 w-9 rounded-full object-cover"
                />
                <span className="text-base font-bold text-[var(--color-text)]">
                  Islam e Muhammad
                </span>
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close Sidebar"
                className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Sidebar Scrollable Links (Clean & Concise) */}
            <nav className="flex-1 space-y-1.5 overflow-y-auto px-3 py-4">
              <Link
                href="/alquran"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
              >
                <BookOpen className="h-4 w-4 text-[var(--color-primary)]" />
                Al-Quran
              </Link>

              {/* Hadith (Expandable Books List) */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileHadithOpen((v) => !v)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
                >
                  <span className="flex items-center gap-2.5">
                    <Library className="h-4 w-4 text-[var(--color-primary)]" />
                    Al-Hadees
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[var(--color-text-muted)] transition-transform ${
                      mobileHadithOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileHadithOpen && (
                  <div className="mt-1 ml-4 space-y-0.5 border-l border-[var(--color-border)] pl-3">
                    {defaultBooks.map((b) => (
                      <Link
                        key={b.slug}
                        href={`/hadith/${b.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2.5 py-1.5 text-sm text-[var(--color-text-muted)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
                      >
                        {b.name_en}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/names-of-allah"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
              >
                <Sparkles className="h-4 w-4 text-[var(--color-accent)]" />
                Names of Allah
              </Link>

              <Link
                href="/search-hadith"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2.5 rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
              >
                <Search className="h-4 w-4 text-[var(--color-primary)]" />
                Search
              </Link>

              {/* Other Pages (Collapsible) */}
              <div>
                <button
                  type="button"
                  onClick={() => setMobileAboutOpen((v) => !v)}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-sm font-semibold text-[var(--color-text)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
                >
                  <span className="flex items-center gap-2.5">
                    <Info className="h-4 w-4 text-[var(--color-primary)]" />
                    Pages
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 text-[var(--color-text-muted)] transition-transform ${
                      mobileAboutOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileAboutOpen && (
                  <div className="mt-1 ml-4 space-y-0.5 border-l border-[var(--color-border)] pl-3">
                    {aboutLinks.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block rounded-lg px-2.5 py-1.5 text-sm text-[var(--color-text-muted)] transition hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            {/* Sidebar Footer */}
            <div className="border-t border-[var(--color-border)] px-4 py-3">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-4 py-2 text-sm font-medium text-[var(--color-text)]"
              >
                {theme === "dark" ? (
                  <>
                    <Sun className="h-4 w-4 text-[var(--color-accent)]" />
                    Switch to Light Mode
                  </>
                ) : (
                  <>
                    <Moon className="h-4 w-4 text-[var(--color-primary)]" />
                    Switch to Dark Mode
                  </>
                )}
              </button>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
