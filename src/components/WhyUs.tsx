import { differentiators } from "@/lib/business";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function WhyUs() {
  return (
    <section id="why-us" className="border-t border-hairline py-24 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Amabze"
          title="Quiet competence, proven by clients."
          intro="These aren't slogans — every point below is something a real client said about working with us."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline md:grid-cols-2">
          {differentiators.map((d, i) => (
            <Reveal key={d.label} delay={i * 0.06}>
              <div className="h-full bg-ink p-8">
                <p className="font-mono text-[0.8125rem] uppercase tracking-[0.12em] text-accent">
                  {String(i + 1).padStart(2, "0")} / {d.label}
                </p>
                <h3 className="mt-4 font-display text-xl font-semibold leading-snug text-text">
                  {d.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                  {d.description}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
