import { ArrowUp } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";
import { SocialIcon } from "./Icons";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-line bg-surface/50">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <p className="font-display font-semibold text-sm text-ink-primary">
            {profile.name}
          </p>
          <p className="font-mono text-xs text-ink-muted">
            © {year} · {profile.role} @ {profile.company} · {profile.location}
          </p>
        </div>

        <nav
          aria-label="Footer navigation"
          className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-mono text-ink-secondary"
        >
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className="hover:text-accent transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {profile.socials.map((social) => (
            <a
              key={social.id}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-line bg-surface text-ink-secondary hover:text-accent hover:border-line-strong transition-colors"
            >
              <SocialIcon id={social.id} className="w-4 h-4" />
            </a>
          ))}
          <a
            href="#top"
            aria-label="Back to top"
            title="Back to top"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-line bg-surface text-ink-secondary hover:text-accent hover:border-line-strong transition-colors"
          >
            <ArrowUp className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
