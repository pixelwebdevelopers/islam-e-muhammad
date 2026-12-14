"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Search } from "lucide-react";
import type { HadithBook } from "@/lib/queries";

export function HeroSearchBar({ books }: { books: HadithBook[] }) {
  const router = useRouter();
  const [target, setTarget] = useState("all-hadith");
  const [queryText, setQueryText] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = queryText.trim();
    if (target === "quran") {
      router.push(`/search-quran?q=${encodeURIComponent(q)}`);
    } else if (target === "all-hadith") {
      router.push(`/search-hadith?book=all&q=${encodeURIComponent(q)}`);
    } else {
      router.push(`/search-hadith?book=${encodeURIComponent(target)}&q=${encodeURIComponent(q)}`);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto mt-8 flex max-w-3xl flex-col gap-2 rounded-2xl border border-white/20 bg-[var(--color-surface)] p-2 shadow-2xl sm:flex-row sm:items-center"
    >
      <select
        value={target}
        onChange={(e) => setTarget(e.target.value)}
        aria-label="Select collection to search"
        className="rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-3 text-sm font-medium text-[var(--color-text)] outline-none focus:border-[var(--color-primary)] sm:w-52"
      >
        <option value="all-hadith">All Hadith Books</option>
        <option value="quran">Al-Quran</option>
        {books.map((b) => (
          <option key={b.slug} value={b.slug}>
            {b.name_en}
          </option>
        ))}
      </select>

      <input
        type="text"
        value={queryText}
        onChange={(e) => setQueryText(e.target.value)}
        placeholder="Search in Arabic, Urdu, or English..."
        className="flex-1 rounded-xl bg-transparent px-4 py-3 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-muted)] outline-none"
      />

      <button
        type="submit"
        className="flex items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 py-3 text-sm font-semibold text-[var(--color-primary-foreground)] transition hover:bg-[var(--color-primary-hover)]"
      >
        <Search className="h-4 w-4" />
        Search
      </button>
    </form>
  );
}
