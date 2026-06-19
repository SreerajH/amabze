"use client";

import {
  Smartphone,
  Apple,
  LayoutDashboard,
  Code2,
  PenTool,
  LifeBuoy,
  type LucideIcon,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { services } from "@/lib/business";
import SectionHeading from "./SectionHeading";

const icons: Record<string, LucideIcon> = {
  Smartphone,
  Apple,
  LayoutDashboard,
  Code2,
  PenTool,
  LifeBuoy,
};

export default function Services() {
  const reduce = useReducedMotion();

  return (
    <section id="services" className="border-t border-hairline py-24 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="What We Do"
          title="Custom software, end to end."
          intro="From the first wireframe to long-term support, we cover the full build. Pick a service or bring us the whole problem."
        />

        <ul className="mt-14 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = icons[service.icon];
            return (
              <motion.li
                key={service.title}
                initial={reduce ? { opacity: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: reduce ? 0 : (i % 3) * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative bg-ink p-7 transition-colors hover:bg-surface"
              >
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline text-muted transition-colors group-hover:border-accent group-hover:text-accent">
                  {Icon ? <Icon size={20} strokeWidth={1.75} /> : null}
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold text-text">
                  {service.title}
                </h3>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">
                  {service.description}
                </p>
                {/* amber top accent on hover */}
                <span className="pointer-events-none absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-accent transition-transform duration-300 group-hover:scale-x-100" />
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
