import { useEffect, useState } from "react";
import { Menu, Moon, Sun, X, FileText } from "lucide-react";
import { navLinks, profile } from "../data/portfolio";
import { useActiveSection } from "../hooks/useActiveSection";
import { BrandMonogram, SocialIcon } from "./Icons";

const sectionIds = navLinks.map((item) => item.id);

export default function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const activeSection = useActiveSection(sectionIds);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleMediaChange = (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    mediaQuery.addEventListener("change", handleMediaChange);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      mediaQuery.removeEventListener("change", handleMediaChange);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-line bg-canvas/85 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <a
            href="#top"
            className="inline-flex items-center gap-3 text-ink-primary hover:text-accent transition-colors shrink-0"
          >
            <BrandMonogram className="w-8 h-8" />
            <span className="font-display font-semibold text-base tracking-tight">
              {profile.name}
            </span>
          </a>

          {/* Desktop Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  aria-current={isActive ? "location" : undefined}
                  className={`relative px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? "text-ink-primary bg-subtle"
                      : "text-ink-secondary hover:text-ink-primary hover:bg-subtle/60"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-3 -bottom-[13px] h-0.5 bg-accent rounded-full"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={
                theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
              }
              title={theme === "dark" ? "Light mode" : "Dark mode"}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-line bg-surface text-ink-secondary hover:text-ink-primary hover:border-line-strong transition-colors cursor-pointer"
            >
              {theme === "dark" ? (
                <Sun className="w-4 h-4" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4" aria-hidden="true" />
              )}
            </button>

            <a
              href="#resume"
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg border border-line bg-surface text-ink-primary hover:border-line-strong hover:bg-subtle transition-colors"
            >
              <FileText className="w-4 h-4 text-accent" aria-hidden="true" />
              Resume
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls={menuOpen ? "mobile-navigation" : undefined}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-line bg-surface text-ink-primary hover:border-line-strong transition-colors cursor-pointer"
            >
              {menuOpen ? (
                <X className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Menu className="w-5 h-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer — sibling of header to avoid backdrop-filter fixed containing-block bug */}
      {menuOpen && (
        <div className="md:hidden fixed inset-0 top-16 z-50">
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMenuOpen(false)}
            aria-hidden="true"
          />
          <nav
            id="mobile-navigation"
            aria-label="Mobile navigation"
            className="relative ml-auto w-72 max-w-[85vw] h-[calc(100vh-4rem)] bg-canvas border-l border-line p-6 flex flex-col justify-between overflow-y-auto shadow-xl"
          >
            <div className="space-y-1">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => setMenuOpen(false)}
                    className={`flex items-center min-h-[44px] px-3 rounded-lg text-base font-medium transition-colors ${
                      isActive
                        ? "text-ink-primary bg-subtle"
                        : "text-ink-secondary hover:text-ink-primary hover:bg-subtle"
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}
              <a
                href="#resume"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2 min-h-[44px] px-3 rounded-lg text-base font-medium text-accent hover:bg-subtle transition-colors"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                Resume
              </a>
            </div>

            <div className="pt-6 border-t border-line space-y-4">
              <p className="text-xs font-mono uppercase tracking-widest text-ink-muted">
                Connect
              </p>
              <div className="flex items-center gap-2">
                {profile.socials.map((social) => (
                  <a
                    key={social.id}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg border border-line bg-surface text-ink-secondary hover:text-accent hover:border-line-strong transition-colors"
                  >
                    <SocialIcon id={social.id} className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </div>
      )}
    </>
  );
}
