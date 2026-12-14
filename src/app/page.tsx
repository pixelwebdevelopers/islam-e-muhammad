import React from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Volume2 } from "lucide-react";
import { HeroSearchBar } from "@/components/HeroSearchBar";
import { DateBanner } from "@/components/DateBanner";
import { getDailyHighlights, getHadithBooks } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [books, highlights] = await Promise.all([
    getHadithBooks(),
    getDailyHighlights(),
  ]);

  const displayBooks =
    books.length > 0
      ? books
      : [
          { slug: "bukhari", name_en: "Sahih al-Bukhari", name_ur: "صحیح بخاری", name_ar: "صحيح البخاري", total_hadiths: 7563, sort_order: 1 },
          { slug: "muslim", name_en: "Sahih Muslim", name_ur: "صحیح مسلم", name_ar: "صحيح مسلم", total_hadiths: 3033, sort_order: 2 },
          { slug: "tirmidhi", name_en: "Jami at-Tirmidhi", name_ur: "جامع ترمذی", name_ar: "جامع الترمذي", total_hadiths: 3956, sort_order: 3 },
          { slug: "abudawud", name_en: "Sunan Abu Dawood", name_ur: "سنن ابوداؤد", name_ar: "سنن أبي داود", total_hadiths: 5274, sort_order: 4 },
          { slug: "nasai", name_en: "Sunan an-Nasai", name_ur: "سنن نسائی", name_ar: "سنن النسائي", total_hadiths: 5758, sort_order: 5 },
          { slug: "ibnmajah", name_en: "Sunan Ibn Majah", name_ur: "سنن ابن ماجہ", name_ar: "سنن ابن ماجه", total_hadiths: 4341, sort_order: 6 },
          { slug: "malik", name_en: "Muwatta Imam Malik", name_ur: "مؤطا امام مالک", name_ar: "موطأ مالك", total_hadiths: 1858, sort_order: 7 },
        ];

  return (
    <div>
      {/* Hero Banner */}
      <section className="hero-gradient px-4 py-16 text-white sm:px-6 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-5xl text-center">
          <DateBanner />

          <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">
            Islam e Muhammad
          </h1>
          <p className="font-arabic mt-3 text-2xl text-white/95 sm:text-3xl">
            بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
          </p>
          <p className="mx-auto mt-3 max-w-2xl text-sm text-white/85 sm:text-base">
            Explore the Holy Quran with audio recitations, translations, tafseer &amp; root words, alongside authentic Hadith collections in Arabic, Urdu, and English.
          </p>

          <HeroSearchBar books={displayBooks} />
        </div>
      </section>

      {/* Primary Entry Cards: Al-Quran & Al-Hadees */}
      <section className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Al-Quran Card */}
          <Link
            href="/alquran"
            className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)] hover:shadow-xl sm:flex-row sm:items-stretch sm:gap-5 sm:p-5"
          >
            <div className="relative h-52 w-full shrink-0 overflow-hidden rounded-2xl border border-[var(--color-border)] sm:h-auto sm:w-44">
              <Image
                src="/cards/alquran-card.jpg"
                alt="Al-Quran Al-Kareem"
                fill
                sizes="(max-width: 640px) 100vw, 176px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="mt-4 flex flex-1 flex-col justify-between sm:mt-0">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--color-primary-light)] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                    114 Surahs
                  </span>
                  <span className="font-arabic text-xl text-[var(--color-primary)]">
                    القرآن الكريم
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-[var(--color-text)] transition group-hover:text-[var(--color-primary)]">
                  Al-Quran Al-Kareem
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  Read all 114 Surahs with Uthmani script, Urdu &amp; English translations, Tafseer, Word-by-Word, Root analysis, and audio recitation.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3">
                <div className="flex flex-wrap gap-1.5 text-[11px] font-medium text-[var(--color-text-muted)]">
                  <span className="rounded-md bg-[var(--color-bg-secondary)] px-2 py-0.5">Audio</span>
                  <span className="rounded-md bg-[var(--color-bg-secondary)] px-2 py-0.5">Tafseer</span>
                  <span className="rounded-md bg-[var(--color-bg-secondary)] px-2 py-0.5">Roots</span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--color-primary)]">
                  Explore Quran
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>

          {/* Al-Hadees Card */}
          <Link
            href="/hadith/bukhari"
            className="group flex flex-col overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-surface)] p-4 shadow-lg transition duration-300 hover:-translate-y-1 hover:border-[var(--color-primary)] hover:shadow-xl sm:flex-row sm:items-stretch sm:gap-5 sm:p-5"
          >
            <div className="relative h-52 w-full shrink-0 overflow-hidden rounded-2xl border border-[var(--color-border)] sm:h-auto sm:w-44">
              <Image
                src="/cards/hadith-card.jpg"
                alt="Al-Hadees Collections"
                fill
                sizes="(max-width: 640px) 100vw, 176px"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
            </div>

            <div className="mt-4 flex flex-1 flex-col justify-between sm:mt-0">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--color-accent-light)] px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--color-accent)]">
                    Authentic Books
                  </span>
                  <span className="font-arabic text-xl text-[var(--color-primary)]">
                    الحديث الشريف
                  </span>
                </div>
                <h2 className="mt-2 text-2xl font-bold text-[var(--color-text)] transition group-hover:text-[var(--color-primary)]">
                  Al-Hadees Collections
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-text-muted)]">
                  Browse chapters, hadith numbers, authenticity grades, and side-by-side Arabic, Urdu, and English texts across major Hadith books.
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--color-border)] pt-3">
                <div className="flex flex-wrap gap-1.5 text-[11px] font-medium text-[var(--color-text-muted)]">
                  <span className="rounded-md bg-[var(--color-bg-secondary)] px-2 py-0.5">Arabic</span>
                  <span className="rounded-md bg-[var(--color-bg-secondary)] px-2 py-0.5">Urdu</span>
                  <span className="rounded-md bg-[var(--color-bg-secondary)] px-2 py-0.5">Graded</span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--color-primary)]">
                  Explore Hadith
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Daily Highlights: Verse of the Day & Hadees of the Day */}
      <section className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Verse of the Day */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
              <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--color-primary)]">
                <Volume2 className="h-4 w-4" />
                Verse of the Day
              </span>
              {highlights.verse && (
                <Link
                  href={`/alquran-verse/${highlights.verse.surah_id}/${highlights.verse.verse_number}`}
                  className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
                >
                  {highlights.verse.surah_name_en} ({highlights.verse.verse_key}) →
                </Link>
              )}
            </div>

            {highlights.verse ? (
              <div className="space-y-4">
                <p className="font-arabic text-2xl leading-loose">
                  {highlights.verse.text_ar}
                </p>
                {highlights.verse.text_ur && (
                  <p className="font-urdu text-2xl">{highlights.verse.text_ur}</p>
                )}
                {highlights.verse.text_en && (
                  <p className="font-english text-sm text-[var(--color-text-muted)]">
                    {highlights.verse.text_en}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <p className="font-arabic text-2xl">
                  إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ
                </p>
                <p className="font-urdu text-lg">
                  ہم تیری ہی عبادت کرتے ہیں اور تجھ ہی سے مدد مانگتے ہیں
                </p>
                <p className="font-english text-sm text-[var(--color-text-muted)]">
                  It is You we worship and You we ask for help. (Al-Fatihah 1:5) — Run{" "}
                  <code className="rounded bg-[var(--color-bg-secondary)] px-1.5 py-0.5 text-xs">
                    npm run seed
                  </code>{" "}
                  to populate MySQL.
                </p>
              </div>
            )}
          </div>

          {/* Hadees of the Day */}
          <div className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm">
            <div className="mb-4 flex items-center justify-between border-b border-[var(--color-border)] pb-3">
              <span className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[var(--color-accent)]">
                <Sparkles className="h-4 w-4" />
                Hadees of the Day
              </span>
              {highlights.hadith && (
                <Link
                  href={`/hadith/${highlights.hadith.book_slug}/${highlights.hadith.hadith_number}`}
                  className="text-xs font-semibold text-[var(--color-primary)] hover:underline"
                >
                  {highlights.hadith.book_name_en} #{highlights.hadith.hadith_number} →
                </Link>
              )}
            </div>

            {highlights.hadith ? (
              <div className="space-y-4">
                {highlights.hadith.text_ar && (
                  <p className="font-arabic line-clamp-3 text-xl">
                    {highlights.hadith.text_ar}
                  </p>
                )}
                {highlights.hadith.text_ur && (
                  <p className="font-urdu line-clamp-3 text-xl">
                    {highlights.hadith.text_ur}
                  </p>
                )}
                {highlights.hadith.text_en && (
                  <p className="font-english line-clamp-3 text-sm text-[var(--color-text-muted)]">
                    {highlights.hadith.text_en}
                  </p>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                <p className="font-arabic text-xl">
                  إِنَّمَا الأَعْمَالُ بِالنِّيَّاتِ، وَإِنَّمَا لِكُلِّ امْرِئٍ مَا نَوَى
                </p>
                <p className="font-urdu text-base">
                  تمام اعمال کا دارومدار نیتوں پر ہے اور ہر شخص کو وہی ملے گا جس کی اس نے نیت کی۔
                </p>
                <p className="font-english text-sm text-[var(--color-text-muted)]">
                  The reward of deeds depends upon the intentions and every person will get the reward according to what he has intended. (Sahih al-Bukhari #1)
                </p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Hadith Books Grid */}
      <section className="mx-auto my-14 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-[var(--color-text)]">
              Hadith Collections
            </h2>
            <p className="text-sm text-[var(--color-text-muted)]">
              Select a collection to browse chapters and authentic narrations
            </p>
          </div>
          <Link
            href="/names-of-allah"
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] px-4 py-2 text-sm font-medium text-[var(--color-primary)] transition hover:border-[var(--color-primary)]"
          >
            99 Names of Allah →
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {displayBooks.map((book) => (
            <Link
              key={book.slug}
              href={`/hadith/${book.slug}`}
              className="group flex items-center justify-between rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 transition hover:-translate-y-0.5 hover:border-[var(--color-primary)] hover:shadow-md"
            >
              <div>
                <h3 className="text-base font-bold text-[var(--color-text)] group-hover:text-[var(--color-primary)]">
                  {book.name_en}
                </h3>
                <p className="mt-1 text-xs text-[var(--color-text-muted)]">
                  {book.total_hadiths > 0
                    ? `${book.total_hadiths.toLocaleString()} Hadiths`
                    : "Browse Chapters"}
                </p>
              </div>
              <div className="text-right">
                {book.name_ar && (
                  <span className="font-arabic block text-lg text-[var(--color-primary)]">
                    {book.name_ar}
                  </span>
                )}
                {book.name_ur && (
                  <span className="font-urdu block text-sm text-[var(--color-text-muted)]">
                    {book.name_ur}
                  </span>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
