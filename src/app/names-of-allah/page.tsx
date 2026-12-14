import React from "react";
import { getNamesOfAllah } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function NamesOfAllahPage() {
  const names = await getNamesOfAllah();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="hero-gradient mb-10 rounded-2xl p-8 text-center text-white shadow-md">
        <p className="font-arabic text-3xl text-white">أَسْمَاءُ اللَّهِ الْحُسْنَى</p>
        <h1 className="mt-2 text-3xl font-bold">99 Names of Allah (Al-Asma-ul-Husna)</h1>
        <p className="mt-2 text-sm text-white/85">
          Reflect on the beautiful names and attributes of Allah
        </p>
      </div>

      {names.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--color-border-strong)] bg-[var(--color-surface)] p-10 text-center">
          <p className="text-base font-medium text-[var(--color-text)]">
            No Names found in MySQL yet.
          </p>
          <p className="mt-2 text-sm text-[var(--color-text-muted)]">
            Run <code className="rounded bg-[var(--color-bg-secondary)] px-2 py-0.5">npm run seed:quran</code> to populate the 99 Names of Allah.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {names.map((n) => (
            <div
              key={n.id}
              className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm transition hover:border-[var(--color-primary)]"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--color-primary-light)] text-xs font-bold text-[var(--color-primary)]">
                  {n.id}
                </span>
                <span className="font-arabic text-3xl text-[var(--color-primary)]">
                  {n.name_ar}
                </span>
              </div>
              <h2 className="mt-3 text-lg font-bold text-[var(--color-text)]">
                {n.transliteration}
              </h2>
              <p className="mt-1 text-sm text-[var(--color-text-muted)]">{n.meaning_en}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
