"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "framer-motion";
import { ChevronLeft, ChevronRight, Star, Quote } from "lucide-react";
import { testimonials, business } from "@/lib/business";
import SectionHeading from "./SectionHeading";

const AUTO_MS = 6000;

export default function Reviews() {
  const reduce = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const count = testimonials.length;
  const go = useCallback(
    (dir: number) => setIndex((i) => (i + dir + count) % count),
    [count]
  );

  useEffect(() => {
    if (paused || reduce) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % count), AUTO_MS);
    return () => clearInterval(id);
  }, [paused, reduce, count]);

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touchStartX.current = null;
  };

  const active = testimonials[index];

  return (
    <section id="reviews" className="border-t border-hairline py-24 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="Reviews"
            title="What our clients say."
          />
          <div className="flex items-center gap-2 font-mono text-sm">
            <span className="flex items-center gap-1 font-semibold text-accent">
              <Star size={16} fill="currentColor" strokeWidth={0} />
              {business.rating}
            </span>
            <span className="uppercase tracking-[0.08em] text-muted">
              · {business.reviewCount} Google reviews
            </span>
          </div>
        </div>

        <div
          className="relative mt-12"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={() => setPaused(false)}
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          aria-roledescription="carousel"
          aria-label="Client testimonials"
        >
          <div className="overflow-hidden rounded-xl border border-hairline bg-surface p-8 sm:p-12">
            <Quote
              size={40}
              className="text-accent/30"
              strokeWidth={1.5}
              aria-hidden
            />
            <div className="relative mt-4 min-h-[180px] sm:min-h-[150px]">
              <AnimatePresence mode="wait">
                <motion.blockquote
                  key={index}
                  initial={reduce ? { opacity: 0 } : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                >
                  <p className="text-pretty font-display text-xl leading-relaxed text-text sm:text-2xl">
                    “{active.quote}”
                  </p>
                  <footer className="mt-6">
                    <span className="font-semibold text-text">
                      {active.name}
                    </span>
                    {active.role && (
                      <span className="text-muted"> — {active.role}</span>
                    )}
                  </footer>
                </motion.blockquote>
              </AnimatePresence>
            </div>
          </div>

          {/* Controls */}
          <div className="mt-6 flex items-center justify-between">
            <div className="flex gap-2" role="tablist" aria-label="Choose review">
              {testimonials.map((t, i) => (
                <button
                  key={t.name}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Review ${i + 1} of ${count}`}
                  onClick={() => setIndex(i)}
                  className={`h-2 rounded-full transition-all ${
                    i === index
                      ? "w-6 bg-accent"
                      : "w-2 bg-hairline hover:bg-muted"
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next review"
                className="inline-flex h-10 w-10 items-center justify-center rounded-md border border-hairline text-muted transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
