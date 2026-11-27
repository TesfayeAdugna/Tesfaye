import { useState } from "react";
import { ArrowUpRight, Lock } from "lucide-react";
import { profile, projectCategories, projects } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";
import { GitHubIcon } from "./Icons";
import { ProjectVisual } from "./ProjectVisual";

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const { ref, visible } = useReveal();

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section
      id="projects"
      ref={ref}
      aria-labelledby="projects-heading"
      className={`scroll-mt-20 py-20 md:py-28 border-b border-line ${
        visible ? "reveal-visible" : "reveal-hidden"
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl space-y-2">
            <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
              02 / Selected Work
            </p>
            <h2
              id="projects-heading"
              className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-primary"
            >
              Engineering Projects
            </h2>
            <p className="text-base text-ink-secondary leading-relaxed">
              Systems infrastructure, AI/ML workflows, cross-platform mobile
              products, and social-impact engineering.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3.5 py-2 min-h-[40px] rounded-lg text-xs font-mono transition-colors cursor-pointer ${
                    active
                      ? "bg-accent-solid text-accent-fg font-semibold"
                      : "bg-surface border border-line text-ink-secondary hover:text-ink-primary hover:border-line-strong"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group flex flex-col rounded-xl border border-line bg-surface overflow-hidden hover:border-line-strong hover:-translate-y-0.5 transition-all duration-200"
            >
              {/* Architectural Visual Preview */}
              <div className="aspect-[16/8] w-full bg-subtle/70 border-b border-line p-2 overflow-hidden">
                <ProjectVisual projectId={project.id} />
              </div>

              {/* Card Body — Always Visible */}
              <div className="p-6 flex flex-col flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono mb-3">
                  <span className="text-accent">{project.category}</span>
                  <span className="text-ink-muted">{project.period}</span>
                </div>

                <h3 className="font-display text-xl font-semibold text-ink-primary mb-2">
                  {project.title}
                </h3>

                <p className="text-sm text-ink-secondary leading-relaxed mb-4">
                  {project.summary}
                </p>

                <ul className="space-y-1.5 text-xs text-ink-secondary leading-relaxed mb-5">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="text-accent font-mono shrink-0 mt-0.5"
                      >
                        –
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <ul
                  aria-label={`${project.title} technologies`}
                  className="mt-auto flex flex-wrap gap-1.5 pt-2"
                >
                  {project.stack.map((tech) => (
                    <li
                      key={tech}
                      className="px-2 py-0.5 rounded bg-subtle border border-line text-[11px] font-mono text-ink-secondary"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>

                {/* Footer Links / Visibility Badge */}
                <div className="mt-5 pt-4 border-t border-line flex flex-wrap items-center gap-4">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:underline"
                    >
                      <span>{project.liveLabel || "Live Site"}</span>
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}

                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-primary hover:text-accent transition-colors"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      <span>{project.repoLabel || "GitHub"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {project.secondaryUrl && (
                    <a
                      href={project.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-secondary hover:text-accent transition-colors"
                    >
                      <GitHubIcon className="w-4 h-4" />
                      <span>{project.secondaryLabel || "Repository"}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}

                  {!project.liveUrl && !project.repoUrl && project.visibility && (
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-ink-muted">
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      {project.visibility}
                    </span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* GitHub Archive CTA */}
        <div className="mt-8 flex justify-center sm:justify-start">
          <a
            href={profile.socials[0].href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-sm font-medium text-ink-secondary hover:text-accent transition-colors"
          >
            <GitHubIcon className="w-4 h-4" />
            <span>Explore more open-source repositories on GitHub</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
