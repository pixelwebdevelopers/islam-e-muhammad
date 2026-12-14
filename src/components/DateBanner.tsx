"use client";

import React, { useEffect, useState } from "react";

export function DateBanner() {
  const [dates, setDates] = useState<{ gregorian: string; hijri: string } | null>(null);

  useEffect(() => {
    const now = new Date();
    const gregorian = new Intl.DateTimeFormat("en-US", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(now);

    let hijri = "";
    try {
      hijri = new Intl.DateTimeFormat("en-TN-u-ca-islamic", {
        year: "numeric",
        month: "long",
        day: "numeric",
      }).format(now);
    } catch {
      hijri = "";
    }

    setDates({ gregorian, hijri });
  }, []);

  if (!dates) {
    return (
      <div className="mb-4 inline-flex h-7 items-center rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium text-white/80 backdrop-blur-sm">
        Islamic Calendar
      </div>
    );
  }

  return (
    <div className="mb-4 inline-flex flex-wrap items-center justify-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium backdrop-blur-sm">
      {dates.hijri && <span>{dates.hijri}</span>}
      {dates.hijri && <span>•</span>}
      <span>{dates.gregorian}</span>
    </div>
  );
}
