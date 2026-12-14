import React from "react";

export function PreHeaderMarquee() {
  const items = Array.from({ length: 8 });

  return (
    <div className="hero-gradient overflow-hidden border-b border-white/15 py-1.5 text-white">
      <div className="animate-marquee items-center">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center gap-10 pr-10">
            {items.map((_, idx) => (
              <span
                key={idx}
                className="font-arabic inline-flex items-center gap-3 text-lg leading-normal text-white sm:text-xl"
                style={{ color: "#ffffff" }}
                dir="rtl"
              >
                بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                <span className="text-xs text-white/60">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
