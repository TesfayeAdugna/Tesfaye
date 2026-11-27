import { ArrowRight, Mail, MapPin, Terminal } from "lucide-react";
import {
  coreStackBadges,
  heroHighlights,
  profile,
  profileSpec,
} from "../data/portfolio";
import { SocialIcon } from "./Icons";

export default function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-line"
    >
      <div
        aria-hidden="true"
        className="hero-dot-grid pointer-events-none absolute inset-0"
      />

      <div className="relative max-w-5xl mx-auto px-5 sm:px-8 pt-14 pb-16 md:pt-24 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Narrative */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex flex-wrap items-center gap-2 px-3 py-1.5 rounded-full border border-accent/30 bg-accent/10 text-accent text-xs font-mono tracking-wide">
              <span
                aria-hidden="true"
                className="w-2 h-2 rounded-full bg-accent"
              />
              <span>
                {profile.role} @ {profile.company}
              </span>
              <span aria-hidden="true" className="opacity-40">
                ·
              </span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3 h-3" aria-hidden="true" />
                {profile.location}
              </span>
            </div>

            <div className="space-y-4">
              <h1
                id="hero-heading"
                className="font-display font-bold tracking-tight text-ink-primary text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.06]"
              >
                {profile.name}
              </h1>
              <p className="font-display text-xl sm:text-2xl text-ink-secondary font-medium leading-snug max-w-2xl">
                {profile.headline}
              </p>
            </div>

            <p className="text-base text-ink-secondary leading-relaxed max-w-2xl">
              {profile.bio}
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-accent-solid hover:bg-accent-solid-hover text-accent-fg font-semibold text-sm transition-colors"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <a
                href="#experience"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-line-strong bg-surface hover:bg-subtle text-ink-primary font-medium text-sm transition-colors"
              >
                View Experience
              </a>

              <div className="flex items-center gap-1.5 sm:ml-2">
                {profile.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-line bg-surface text-ink-secondary hover:text-accent hover:border-line-strong transition-colors"
                  >
                    <SocialIcon id={social.id} className="w-4 h-4" />
                  </a>
                ))}
                <a
                  href={`mailto:${profile.email}`}
                  aria-label="Send email"
                  title={`Email ${profile.email}`}
                  className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-line bg-surface text-ink-secondary hover:text-accent hover:border-line-strong transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Engineering Spec Card */}
          <div className="lg:col-span-5">
            <div className="rounded-xl border border-line bg-surface shadow-sm overflow-hidden">
              <div className="flex items-center justify-between px-4 py-3 border-b border-line bg-subtle/60">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-ink-secondary">
                  <Terminal
                    className="w-3.5 h-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span>PROFILE.SPEC</span>
                </div>
                <span className="text-[11px] font-mono text-accent">
                  ACTIVE · {new Date().getFullYear()}
                </span>
              </div>

              <div className="p-5 space-y-3.5">
                <dl className="divide-y divide-line text-sm">
                  {profileSpec.map((row) => (
                    <div
                      key={row.key}
                      className="py-2.5 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1"
                    >
                      <dt className="font-mono text-xs text-ink-muted shrink-0">
                        {row.key}
                      </dt>
                      <dd className="text-ink-primary font-medium sm:text-right">
                        {row.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="pt-3 border-t border-line">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted mb-2.5">
                    Primary Tooling
                  </p>
                  <ul className="flex flex-wrap gap-1.5" aria-label="Core stack">
                    {coreStackBadges.map((item) => (
                      <li
                        key={item}
                        className="px-2.5 py-1 rounded-md bg-subtle border border-line text-xs font-mono text-ink-secondary"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Highlights Strip */}
        <div className="mt-14 pt-8 border-t border-line grid grid-cols-2 lg:grid-cols-4 gap-6">
          {heroHighlights.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-ink-primary">
                {item.value}
              </p>
              <p className="text-sm font-medium text-accent">{item.label}</p>
              <p className="text-xs text-ink-muted">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
