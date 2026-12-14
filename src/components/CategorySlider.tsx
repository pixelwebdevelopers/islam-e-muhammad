"use client";

import React, { useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";

export interface SliderItem {
  title: string;
  titleUr: string;
  href: string;
  image: string;
  matchPrefix?: string;
}

const SLIDER_ITEMS: SliderItem[] = [
  {
    title: "Ahkam-e-Ilahi",
    titleUr: "احکامِ الٰہی",
    href: "/alquran",
    matchPrefix: "/alquran",
    image: "/slider/ahkam-e-ilahi.jpg",
  },
  {
    title: "Farman-e-Mustafa ﷺ",
    titleUr: "فرمانِ مصطفیٰ ﷺ",
    href: "/hadith/bukhari",
    matchPrefix: "/hadith",
    image: "/slider/farman-e-mustafa.jpg",
  },
  {
    title: "Introduction",
    titleUr: "تعارف",
    href: "/introduction",
    image: "/slider/introduction.jpg",
  },
  {
    title: "Founder's Message",
    titleUr: "پیغامِ بانی",
    href: "/founders-message",
    image: "/slider/founders-message.jpg",
  },
  {
    title: "Vision",
    titleUr: "ویژن",
    href: "/vision",
    image: "/slider/vision.jpg",
  },
  {
    title: "Mission",
    titleUr: "مشن",
    href: "/mission",
    image: "/slider/mission.jpg",
  },
  {
    title: "Goal",
    titleUr: "مقصد",
    href: "/goal",
    image: "/slider/goal.jpg",
  },
  {
    title: "Objective",
    titleUr: "اہدف",
    href: "/objective",
    image: "/slider/objective.jpg",
  },
  {
    title: "Manifesto",
    titleUr: "منشور",
    href: "/manifesto",
    image: "/slider/manifesto.jpg",
  },
];

export function CategorySlider() {
  const pathname = usePathname();
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollBy = (offset: number) => {
    scrollRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <section
      aria-label="Quick Navigation"
      className="border-b border-[var(--color-border)] bg-[var(--color-surface)] py-3 sm:py-5"
    >
      <div className="relative mx-auto max-w-7xl px-3 sm:px-6 lg:px-8">
        <div className="mb-2.5 flex items-center justify-between sm:mb-3.5">
          <div className="flex items-center gap-2">
            <span className="h-0.5 w-5 rounded-full bg-[var(--color-accent)]" />
            <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--color-text-muted)] sm:text-xs">
              Explore Islam e Muhammad
            </span>
          </div>
          <div className="hidden items-center gap-1.5 sm:flex">
            <button
              type="button"
              onClick={() => scrollBy(-320)}
              aria-label="Scroll left"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollBy(320)}
              aria-label="Scroll right"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] text-[var(--color-text)] transition hover:border-[var(--color-primary)] hover:text-[var(--color-primary)]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div
          ref={scrollRef}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 scroll-smooth [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-4 md:gap-5"
        >
          {SLIDER_ITEMS.map((item) => {
            const isActive = item.matchPrefix
              ? pathname.startsWith(item.matchPrefix)
              : pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className="group flex w-32 shrink-0 snap-start flex-col items-center text-center sm:w-36 md:w-44"
              >
                <div
                  className={`relative h-32 w-32 overflow-hidden rounded-2xl border-2 p-0.5 transition duration-200 sm:h-36 sm:w-36 md:h-44 md:w-44 ${
                    isActive
                      ? "border-[var(--color-primary)] ring-2 ring-[var(--color-primary)]/25"
                      : "border-[var(--color-border)] group-hover:-translate-y-0.5 group-hover:border-[var(--color-primary)]"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 128px, (max-width: 768px) 144px, 176px"
                    className="rounded-[14px] object-cover"
                  />
                </div>
                <span
                  className={`font-urdu mt-1.5 line-clamp-1 text-base leading-relaxed font-semibold transition sm:text-lg ${
                    isActive
                      ? "text-[var(--color-primary)]"
                      : "text-[var(--color-text)] group-hover:text-[var(--color-primary)]"
                  }`}
                >
                  {item.titleUr}
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}
