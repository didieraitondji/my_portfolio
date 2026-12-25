"use client";

import { siteConfig } from "@/config/site";
import Image from "next/image";
import { useRef } from "react";

type Accent = "primary" | "secondary";

const quoteIconClass: Record<Accent, string> = {
  primary: "text-primary/30",
  secondary: "text-secondary/30",
};

export function TestimonialsSection() {
  const { testimonials } = siteConfig;
  const scrollerRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;
    const delta = Math.min(el.clientWidth * 0.85, 420) * dir;
    el.scrollBy({ left: delta, behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden px-8 py-32" aria-labelledby="testimonials-heading">
      <div className="mx-auto max-w-7xl">
        <div className="mb-16 flex items-center justify-between gap-4">
          <h2
            id="testimonials-heading"
            className="font-headline text-4xl font-bold"
          >
            {testimonials.title}
          </h2>
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label="Témoignages précédents"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-outline-variant transition-colors hover:bg-surface-container-high"
              onClick={() => scrollBy(-1)}
            >
              <span className="material-symbols-outlined" aria-hidden>
                chevron_left
              </span>
            </button>
            <button
              type="button"
              aria-label="Témoignages suivants"
              className="flex h-12 w-12 items-center justify-center rounded-full border border-outline-variant transition-colors hover:bg-surface-container-high"
              onClick={() => scrollBy(1)}
            >
              <span className="material-symbols-outlined" aria-hidden>
                chevron_right
              </span>
            </button>
          </div>
        </div>

        <div
          ref={scrollerRef}
          className="flex snap-x snap-mandatory gap-8 overflow-x-auto pb-4 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {testimonials.items.map((item) => (
            <article
              key={item.name}
              className="relative min-w-[min(100%,400px)] max-w-md shrink-0 snap-center rounded-2xl bg-surface-container p-8"
            >
              <span
                className={`material-symbols-outlined absolute right-8 top-8 text-6xl ${quoteIconClass[item.accent as Accent]}`}
                aria-hidden
              >
                format_quote
              </span>
              <div className="mb-6 flex items-center gap-4">
                <Image
                  src={item.imageSrc}
                  alt={item.imageAlt}
                  width={48}
                  height={48}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-headline font-bold">{item.name}</h3>
                  <p className="font-label text-xs uppercase text-on-surface-variant">
                    {item.role}
                  </p>
                </div>
              </div>
              <p className="italic leading-relaxed text-on-surface-variant">
                &ldquo;{item.quote}&rdquo;
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
