import { Code2, Cpu, Layers, Sparkles } from "lucide-react";
import { skillGroups } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";

const groupIcons = {
  languages: Code2,
  frameworks: Layers,
  "ai-data": Sparkles,
  concepts: Cpu,
};

export default function Skills() {
  const { ref, visible } = useReveal();

  return (
    <section
      id="skills"
      ref={ref}
      aria-labelledby="skills-heading"
      className={`scroll-mt-20 py-20 md:py-28 border-b border-line ${
        visible ? "reveal-visible" : "reveal-hidden"
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 space-y-2">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
            04 / Technical Stack
          </p>
          <h2
            id="skills-heading"
            className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-primary"
          >
            Core Capabilities
          </h2>
          <p className="text-base text-ink-secondary leading-relaxed">
            Languages, frameworks, machine learning libraries, and foundational
            computer science domains across systems and product engineering.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillGroups.map((group) => {
            const Icon = groupIcons[group.id] || Code2;
            return (
              <div
                key={group.id}
                className="rounded-xl border border-line bg-surface p-6 hover:border-line-strong transition-colors"
              >
                <div className="flex items-start gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-accent/12 border border-accent/25 text-accent flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-ink-primary">
                      {group.title}
                    </h3>
                    <p className="text-xs text-ink-muted">{group.subtitle}</p>
                  </div>
                </div>

                <ul
                  aria-label={group.title}
                  className="flex flex-wrap gap-2"
                >
                  {group.items.map((skill) => (
                    <li
                      key={skill}
                      className="px-3 py-1.5 rounded-md bg-subtle border border-line text-xs font-mono text-ink-primary hover:border-accent/50 transition-colors"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
