import { Cpu, Users } from "lucide-react";
import { impactSpotlights } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";

export default function Impact() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="impact"
      ref={ref}
      aria-labelledby="impact-heading"
      className={`scroll-mt-20 py-20 md:py-28 border-b border-line ${
        visible ? "reveal-visible" : "reveal-hidden"
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            03 / Research &amp; Leadership
          </p>
          <h2
            id="impact-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-primary"
          >
            Beyond Production Code
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed">
            Advancing hardware verification research and mentoring the next
            generation of software engineers.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {impactSpotlights.map((item) => {
            const isWarm = item.accent === "warm";
            return (
              <article
                key={item.id}
                className="relative flex flex-col rounded-xl border border-line bg-surface overflow-hidden hover:border-line-strong transition-colors"
              >
                <div
                  aria-hidden="true"
                  className={`h-1 w-full ${isWarm ? "bg-warm" : "bg-accent"}`}
                />
                <div className="p-6 sm:p-7 flex flex-col flex-1">
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span
                      className={`inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider ${
                        isWarm ? "text-warm" : "text-accent"
                      }`}
                    >
                      {isWarm ? (
                        <Users className="w-3.5 h-3.5" aria-hidden="true" />
                      ) : (
                        <Cpu className="w-3.5 h-3.5" aria-hidden="true" />
                      )}
                      {item.eyebrow}
                    </span>
                    <span className="font-mono text-[11px] text-ink-muted shrink-0">
                      {item.period}
                    </span>
                  </div>

                  <h3 className="font-display text-xl font-semibold text-ink-primary mb-1.5">
                    {item.title}
                  </h3>
                  <p className="text-xs font-mono text-ink-muted mb-4">
                    {item.organization}
                  </p>

                  <p className="text-sm text-ink-secondary leading-relaxed mb-6">
                    {item.description}
                  </p>

                  <ul
                    aria-label={`${item.title} focus areas`}
                    className="mt-auto flex flex-wrap gap-1.5 pt-4 border-t border-line"
                  >
                    {item.tags.map((tag) => (
                      <li
                        key={tag}
                        className="px-2.5 py-1 rounded-md bg-subtle border border-line text-xs font-mono text-ink-secondary"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
