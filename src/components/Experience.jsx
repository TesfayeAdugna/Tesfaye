import { MapPin } from "lucide-react";
import { experiences } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";

export default function Experience() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="experience"
      ref={ref}
      aria-labelledby="experience-heading"
      className={`scroll-mt-20 py-20 md:py-28 border-b border-line ${
        visible ? "reveal-visible" : "reveal-hidden"
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            01 / Experience
          </p>
          <h2
            id="experience-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-primary"
          >
            Where I&apos;ve Built &amp; Led
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed">
            Spanning production infrastructure at Google, engineering education
            leadership, applied AI model optimization, and hardware formal
            verification research.
          </p>
        </div>

        <ol className="space-y-6">
          {experiences.map((exp) => (
            <li
              key={exp.id}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8"
            >
              {/* Date & Location Rail */}
              <div className="md:col-span-3 md:pt-6 space-y-1">
                <div className="flex items-center gap-2.5">
                  <span
                    aria-hidden="true"
                    className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                      exp.current
                        ? "bg-accent ring-4 ring-accent/20"
                        : "border-2 border-line-strong bg-canvas"
                    }`}
                  />
                  <span className="font-mono text-xs font-medium text-ink-primary">
                    {exp.period}
                  </span>
                </div>
                <p className="inline-flex items-center gap-1 pl-5 text-xs text-ink-muted">
                  <MapPin className="w-3 h-3 shrink-0" aria-hidden="true" />
                  {exp.location}
                </p>
              </div>

              {/* Role Card */}
              <article className="md:col-span-9 rounded-xl border border-line bg-surface p-6 hover:border-line-strong transition-colors">
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-4">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-ink-primary">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-accent mt-0.5">
                      {exp.company}
                    </p>
                  </div>
                  {exp.current && (
                    <span className="px-2.5 py-0.5 rounded-full bg-accent/12 border border-accent/30 text-accent font-mono text-[11px]">
                      Current
                    </span>
                  )}
                </div>

                <ul className="space-y-2.5 text-sm text-ink-secondary leading-relaxed">
                  {exp.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="text-accent font-mono text-xs mt-1 shrink-0"
                      >
                        →
                      </span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <ul
                  aria-label={`Technologies used at ${exp.company}`}
                  className="mt-5 pt-4 border-t border-line flex flex-wrap gap-1.5"
                >
                  {exp.stack.map((tech) => (
                    <li
                      key={tech}
                      className="px-2.5 py-1 rounded-md bg-subtle border border-line text-xs font-mono text-ink-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
