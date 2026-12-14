import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, BookOpen, Library } from "lucide-react";

export function InfoPageLayout({
  title,
  titleUr,
  subtitle,
  image,
  paragraphs,
  paragraphsUr,
  highlights,
}: {
  title: string;
  titleUr: string;
  subtitle: string;
  image: string;
  paragraphs: string[];
  paragraphsUr?: string[];
  highlights?: { heading: string; text: string }[];
}) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-6">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-primary)] hover:underline"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>

      {/* Header Card */}
      <div className="hero-gradient mb-8 rounded-3xl p-6 text-white shadow-lg sm:p-10">
        <div className="flex flex-col items-center gap-6 sm:flex-row">
          <div className="relative h-32 w-32 shrink-0 overflow-hidden rounded-2xl border-2 border-white/30 bg-white shadow-md sm:h-36 sm:w-36">
            <Image
              src={image}
              alt={title}
              fill
              sizes="144px"
              className="object-cover"
            />
          </div>
          <div className="text-center sm:text-left">
            <p className="font-urdu text-2xl text-white/95">{titleUr}</p>
            <h1 className="mt-1 text-3xl font-bold sm:text-4xl">{title}</h1>
            <p className="mt-2 max-w-2xl text-sm text-white/85 sm:text-base">
              {subtitle}
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="space-y-8 rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm sm:p-10">
        <div className="space-y-4">
          {paragraphs.map((p, idx) => (
            <p
              key={idx}
              className="font-english text-base leading-relaxed text-[var(--color-text)]"
            >
              {p}
            </p>
          ))}
        </div>

        {paragraphsUr && paragraphsUr.length > 0 && (
          <div className="space-y-4 border-t border-[var(--color-border)] pt-6">
            {paragraphsUr.map((p, idx) => (
              <p key={idx} className="font-urdu text-2xl">
                {p}
              </p>
            ))}
          </div>
        )}

        {highlights && highlights.length > 0 && (
          <div className="grid grid-cols-1 gap-4 border-t border-[var(--color-border)] pt-6 sm:grid-cols-2">
            {highlights.map((h, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg)] p-5"
              >
                <h2 className="text-base font-bold text-[var(--color-primary)]">
                  {h.heading}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  {h.text}
                </p>
              </div>
            ))}
          </div>
        )}

        {/* Quick Links */}
        <div className="flex flex-wrap gap-3 border-t border-[var(--color-border)] pt-6">
          <Link
            href="/alquran"
            className="inline-flex items-center gap-2 rounded-xl bg-[var(--color-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--color-primary-foreground)] transition hover:bg-[var(--color-primary-hover)]"
          >
            <BookOpen className="h-4 w-4" />
            Explore Al-Quran
          </Link>
          <Link
            href="/hadith/bukhari"
            className="inline-flex items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-5 py-2.5 text-sm font-semibold text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
          >
            <Library className="h-4 w-4 text-[var(--color-primary)]" />
            Explore Al-Hadees
          </Link>
        </div>
      </div>
    </div>
  );
}
