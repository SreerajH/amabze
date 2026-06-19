import { ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/business";
import SectionHeading from "./SectionHeading";
import Reveal from "./Reveal";

export default function Work() {
  return (
    <section id="work" className="border-t border-hairline py-24 sm:py-28">
      <div className="mx-auto max-w-content px-5 sm:px-8">
        <SectionHeading
          eyebrow="Selected Work"
          title="Real products, shipped for real businesses."
          intro="A few examples of what we've built. Honest about what's live and what's representative of our capability."
        />

        <div className="mt-14 grid gap-px overflow-hidden rounded-xl border border-hairline bg-hairline md:grid-cols-2">
          {projects.map((project, i) => (
            <Reveal key={project.title} delay={(i % 2) * 0.08}>
              <article className="group flex h-full flex-col bg-ink p-8 transition-colors hover:bg-surface">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[0.75rem] uppercase tracking-[0.1em] text-muted">
                    {project.tag}
                  </span>
                  {!project.real && (
                    <span className="rounded border border-hairline px-2 py-0.5 font-mono text-[0.65rem] uppercase tracking-[0.1em] text-muted">
                      Sample
                    </span>
                  )}
                </div>
                <h3 className="mt-4 flex items-start gap-2 font-display text-xl font-semibold text-text">
                  {project.title}
                  <ArrowUpRight
                    size={18}
                    className="mt-1 shrink-0 text-muted transition-colors group-hover:text-accent"
                  />
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">
                  {project.outcome}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
