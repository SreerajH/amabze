import { Heart } from "lucide-react";
import { business } from "@/lib/business";
import Reveal from "./Reveal";

export default function About() {
  return (
    <section id="about" className="border-t border-hairline py-24 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <Reveal>
            <p className="font-mono text-[0.8125rem] uppercase tracking-[0.12em] text-accent">
              About
            </p>
            <h2 className="mt-3 font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight tracking-tight text-text">
              A BTM Layout studio that just ships.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="space-y-5 text-[1.0625rem] leading-relaxed text-muted">
              <p>
                Amabze Technolozy is a software studio based in BTM Layout,
                Bengaluru. For over six years we&apos;ve built custom Android,
                iOS, and web products for businesses across India — from legal
                practices to consumer brands.
              </p>
              <p>
                We&apos;re a small, communicative team by design. That keeps us
                flexible enough to scale our involvement to whatever a project
                needs, and disciplined enough to deliver on time with quality
                and ongoing support. We&apos;d rather earn a 4.9★ reputation
                quietly than shout about technology we haven&apos;t shipped.
              </p>
              <p className="inline-flex items-center gap-2 rounded-lg border border-hairline bg-surface px-4 py-3 text-[0.95rem] text-text">
                <Heart size={16} className="text-accent" />
                An inclusive, LGBTQ+ friendly workplace — everyone&apos;s welcome
                here, as a client or a colleague.
              </p>
            </div>
          </Reveal>
        </div>

        {/* quick stats row */}
        <Reveal delay={0.15}>
          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-hairline bg-hairline sm:grid-cols-4">
            {[
              { v: business.rating + " ★", l: "Google rating" },
              { v: business.reviewCount + "", l: "Reviews" },
              { v: "6+", l: "Years operating" },
              { v: "Pan-India", l: "Clients served" },
            ].map((s) => (
              <div key={s.l} className="bg-ink p-6 text-center">
                <dt className="font-display text-2xl font-bold text-accent">
                  {s.v}
                </dt>
                <dd className="mt-1 font-mono text-[0.75rem] uppercase tracking-[0.08em] text-muted">
                  {s.l}
                </dd>
              </div>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
