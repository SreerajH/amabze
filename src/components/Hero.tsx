"use client";

import { motion, useReducedMotion, type Variants } from "framer-motion";
import { trustStats } from "@/lib/business";

export default function Hero() {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : 0.14,
        delayChildren: reduce ? 0 : 0.1,
      },
    },
  };

  const item: Variants = {
    hidden: reduce ? { opacity: 0 } : { opacity: 0, y: 22 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
    },
  };

  const line: Variants = {
    hidden: { scaleX: 0 },
    show: {
      scaleX: 1,
      transition: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden"
    >
      {/* Blueprint dot-grid */}
      <div
        aria-hidden
        className="dot-grid pointer-events-none absolute inset-0 opacity-60"
      />
      {/* Soft radial vignette so the grid fades at the edges */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(120% 90% at 50% 30%, transparent 40%, var(--ink) 95%)",
        }}
      />

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="relative z-10 mx-auto w-full max-w-content px-5 py-28 sm:px-8"
      >
        <motion.p
          variants={item}
          className="font-mono text-[0.8125rem] uppercase tracking-[0.18em] text-accent"
        >
          Bengaluru · Software Studio · Since 2018
        </motion.p>

        <motion.h1
          variants={item}
          className="mt-6 max-w-4xl font-display text-[clamp(2.25rem,7vw,4rem)] font-bold leading-[1.05] tracking-tight text-text"
        >
          We build the apps your business runs on.
        </motion.h1>

        <motion.p
          variants={item}
          className="mt-6 max-w-2xl text-pretty text-[1.0625rem] leading-relaxed text-muted"
        >
          Custom Android, iOS, and web portals — designed, built, and supported
          by a Bengaluru team that scales with you. Six years of shipping
          software businesses depend on every day.
        </motion.p>

        <motion.div variants={item} className="mt-9 flex flex-wrap gap-4">
          <a
            href="#contact"
            className="rounded-md bg-accent px-6 py-3 font-mono text-sm font-semibold uppercase tracking-[0.06em] text-ink transition-transform hover:-translate-y-0.5"
          >
            Get a Quote
          </a>
          <a
            href="#work"
            className="rounded-md border border-hairline px-6 py-3 font-mono text-sm font-semibold uppercase tracking-[0.06em] text-text transition-colors hover:border-accent hover:text-accent"
          >
            See our work
          </a>
        </motion.div>

        {/* Amber line draws across */}
        <motion.div
          variants={line}
          className="mt-12 h-px w-full max-w-xl origin-left bg-gradient-to-r from-accent to-transparent"
        />

        {/* Trust strip */}
        <motion.ul
          variants={item}
          className="mt-8 flex flex-wrap gap-x-8 gap-y-3"
        >
          {trustStats.map((stat) => (
            <li key={stat.label} className="font-mono text-sm">
              <span className="font-semibold text-accent">{stat.value}</span>{" "}
              <span className="uppercase tracking-[0.08em] text-muted">
                {stat.label}
              </span>
            </li>
          ))}
        </motion.ul>
      </motion.div>
    </section>
  );
}
