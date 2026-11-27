import { GraduationCap, MapPin } from "lucide-react";
import { education } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";

export default function Education() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="education"
      ref={ref}
      aria-labelledby="education-heading"
      className={`scroll-mt-20 py-20 md:py-24 border-b border-line ${
        visible ? "reveal-visible" : "reveal-hidden"
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-10 space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            05 / Education
          </p>
          <h2
            id="education-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-primary"
          >
            Academic Foundation
          </h2>
        </div>

        <article className="rounded-xl border border-line bg-surface p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-line">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-accent/12 border border-accent/25 text-accent flex items-center justify-center shrink-0">
                <GraduationCap className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink-primary">
                  {education.institution}
                </h3>
                <p className="text-base text-accent font-medium mt-0.5">
                  {education.degree}
                </p>
              </div>
            </div>

            <div className="sm:text-right space-y-1 shrink-0">
              <p className="font-mono text-xs font-medium text-ink-primary">
                {education.graduation}
              </p>
              <p className="inline-flex items-center gap-1 text-xs text-ink-muted">
                <MapPin className="w-3 h-3" aria-hidden="true" />
                {education.location}
              </p>
            </div>
          </div>

          <div className="pt-6">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-muted mb-3">
              Relevant Coursework
            </p>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-sm text-ink-secondary">
              {education.coursework.map((course) => (
                <li
                  key={course}
                  className="flex items-start gap-2.5 rounded-lg bg-subtle/70 border border-line px-3.5 py-2.5"
                >
                  <span
                    aria-hidden="true"
                    className="text-accent font-mono text-xs mt-0.5 shrink-0"
                  >
                    →
                  </span>
                  <span>{course}</span>
                </li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
