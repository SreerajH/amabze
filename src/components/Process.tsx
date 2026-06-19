"use client";

import { motion, useReducedMotion } from "framer-motion";
import { processSteps } from "@/lib/business";
import SectionHeading from "./SectionHeading";

export default function Process() {
  const reduce = useReducedMotion();

  return (
    <section className="border-t border-hairline py-24 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="How We Build"
          title="A real sequence, not a sales funnel."
          intro="Four stages, every project. You always know where things stand and what comes next."
        />

        <ol className="relative mt-16 grid gap-12 lg:grid-cols-4 lg:gap-8">
          {/* connecting line — horizontal on desktop, vertical on mobile */}
          <span
            aria-hidden
            className="absolute left-0 top-3 hidden h-px w-full bg-hairline lg:block"
          />
          <span
            aria-hidden
            className="absolute bottom-2 left-[2.5px] top-2 w-px bg-hairline lg:hidden"
          />
          {processSteps.map((step, i) => (
            <motion.li
              key={step.number}
              initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.55,
                delay: reduce ? 0 : i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative lg:pr-4"
            >
              <span
                aria-hidden
                className="absolute -top-px left-0 h-1.5 w-1.5 rounded-full bg-accent lg:top-[9px] lg:-translate-y-1/2"
              />
              <p className="pl-5 font-mono text-[0.8125rem] uppercase tracking-[0.12em] text-accent lg:pl-0 lg:pt-8">
                {step.number} / {step.label}
              </p>
              <h3 className="mt-4 pl-5 font-display text-lg font-semibold text-text lg:pl-0">
                {step.title}
              </h3>
              <p className="mt-2 pl-5 text-[0.95rem] leading-relaxed text-muted lg:pl-0">
                {step.description}
              </p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
