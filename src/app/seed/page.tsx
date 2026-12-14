"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { CheckCircle2, Database, Loader2, Play, RefreshCw, XCircle } from "lucide-react";

interface SeedResponse {
  seeder: {
    status: "idle" | "running" | "completed" | "error";
    startedAt: string | null;
    finishedAt: string | null;
    error: string | null;
    logs: string[];
  };
  stats: {
    connected: boolean;
    database: string;
    error?: string;
    counts: {
      surahs: number;
      verses: number;
      hadith_books: number;
      hadith_chapters: number;
      hadiths: number;
      names_of_allah: number;
    };
  };
}

export default function SeedPage() {
  const [data, setData] = useState<SeedResponse | null>(null);
  const [loading, setLoading] = useState(true);

  const triggerSeed = useCallback(async (force = false) => {
    setLoading(true);
    try {
      const res = await fetch(`/api/seed${force ? "?force=1" : ""}`, {
        method: "GET",
        cache: "no-store",
      });
      const json = (await res.json()) as SeedResponse;
      setData(json);
    } finally {
      setLoading(false);
    }
  }, []);

  const pollStatus = useCallback(async () => {
    try {
      const res = await fetch("/api/seed?status=1", { cache: "no-store" });
      const json = (await res.json()) as SeedResponse;
      setData(json);
    } catch {
      // ignore transient network errors during poll
    }
  }, []);

  // Automatically trigger seeder when visiting /seed
  useEffect(() => {
    triggerSeed(false);
  }, [triggerSeed]);

  // Poll every 2.5s while running
  useEffect(() => {
    if (data?.seeder.status !== "running") return;
    const id = setInterval(pollStatus, 2500);
    return () => clearInterval(id);
  }, [data?.seeder.status, pollStatus]);

  const counts = data?.stats.counts;
  const seederStatus = data?.seeder.status ?? "idle";

  const statCards = [
    { label: "Surahs", value: counts?.surahs ?? 0, target: "114" },
    { label: "Quran Verses", value: counts?.verses ?? 0, target: "6,236" },
    { label: "Hadith Books", value: counts?.hadith_books ?? 0, target: "7" },
    { label: "Hadith Chapters", value: counts?.hadith_chapters ?? 0, target: "~" },
    { label: "Hadiths", value: counts?.hadiths ?? 0, target: "~31,000" },
    { label: "99 Names of Allah", value: counts?.names_of_allah ?? 0, target: "99" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 shadow-sm sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2">
            <Database className="h-5 w-5 text-[var(--color-primary)]" />
            <h1 className="text-2xl font-bold text-[var(--color-text)]">
              Database Seeder &amp; Live Stats
            </h1>
          </div>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Target MySQL database:{" "}
            <code className="rounded bg-[var(--color-bg-secondary)] px-1.5 py-0.5 font-semibold text-[var(--color-text)]">
              {data?.stats.database || "connecting..."}
            </code>{" "}
            {data?.stats.connected ? (
              <span className="ml-1 inline-block rounded-full bg-[var(--color-badge-sahih-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-badge-sahih-text)]">
                Connected
              </span>
            ) : data ? (
              <span className="ml-1 inline-block rounded-full bg-[var(--color-badge-daif-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--color-badge-daif-text)]">
                Disconnected
              </span>
            ) : null}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => pollStatus()}
            className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg)] px-3.5 py-2 text-xs font-semibold text-[var(--color-text)] hover:border-[var(--color-primary)]"
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh Stats
          </button>
          <button
            type="button"
            disabled={seederStatus === "running" || loading}
            onClick={() => triggerSeed(true)}
            className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--color-primary)] px-4 py-2 text-xs font-semibold text-[var(--color-primary-foreground)] transition hover:bg-[var(--color-primary-hover)] disabled:opacity-50"
          >
            {seederStatus === "running" ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Seeding...
              </>
            ) : (
              <>
                <Play className="h-3.5 w-3.5" />
                Force Re-Seed
              </>
            )}
          </button>
        </div>
      </div>

      {/* Status Banner */}
      {data && (
        <div className="mb-6 flex items-center gap-3 rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] px-5 py-4 text-sm">
          {seederStatus === "running" && (
            <>
              <Loader2 className="h-5 w-5 animate-spin text-[var(--color-primary)]" />
              <span className="font-medium text-[var(--color-text)]">
                Seeder is running in the background... stats will update automatically.
              </span>
            </>
          )}
          {seederStatus === "completed" && (
            <>
              <CheckCircle2 className="h-5 w-5 text-[var(--color-primary)]" />
              <span className="font-medium text-[var(--color-text)]">
                Seeder completed successfully!
              </span>
            </>
          )}
          {seederStatus === "error" && (
            <>
              <XCircle className="h-5 w-5 text-red-500" />
              <span className="font-medium text-red-500">
                {data.seeder.error || data.stats.error || "Seeder encountered an error."}
              </span>
            </>
          )}
        </div>
      )}

      {/* Stats Grid */}
      <div className="mb-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
        {statCards.map((s) => (
          <div
            key={s.label}
            className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm"
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--color-text-muted)]">
              {s.label}
            </p>
            <p className="mt-2 text-3xl font-bold text-[var(--color-primary)]">
              {s.value.toLocaleString()}
            </p>
            <p className="mt-1 text-xs text-[var(--color-text-muted)]">
              Expected: {s.target}
            </p>
          </div>
        ))}
      </div>

      {/* Live Logs */}
      <div className="rounded-2xl border border-[var(--color-border)] bg-[#0b1110] p-5 text-xs text-emerald-300 shadow-sm">
        <div className="mb-3 flex items-center justify-between border-b border-white/10 pb-2 text-white/70">
          <span className="font-semibold uppercase tracking-wider">Seeder Logs</span>
          <Link href="/" className="text-[var(--color-primary)] hover:underline">
            ← Back to Website
          </Link>
        </div>
        <pre className="max-h-72 overflow-y-auto whitespace-pre-wrap font-mono leading-relaxed">
          {data?.seeder.logs?.length
            ? data.seeder.logs.join("\n")
            : "Waiting for seeder output..."}
        </pre>
      </div>
    </div>
  );
}
