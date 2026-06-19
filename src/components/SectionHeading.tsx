import Reveal from "./Reveal";

type Props = {
  eyebrow: string;
  title: string;
  intro?: string;
  className?: string;
};

export default function SectionHeading({
  eyebrow,
  title,
  intro,
  className,
}: Props) {
  return (
    <Reveal className={className}>
      <p className="font-mono text-[0.8125rem] uppercase tracking-[0.12em] text-accent">
        {eyebrow}
      </p>
      <h2 className="mt-3 max-w-3xl font-display text-[clamp(1.75rem,4vw,2.5rem)] font-bold leading-tight tracking-tight text-text">
        {title}
      </h2>
      {intro && (
        <p className="mt-4 max-w-2xl text-pretty text-[1.0625rem] leading-relaxed text-muted">
          {intro}
        </p>
      )}
    </Reveal>
  );
}
