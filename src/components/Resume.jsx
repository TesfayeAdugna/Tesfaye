import { useState } from "react";
import { Download, ExternalLink, Eye, EyeOff, FileText } from "lucide-react";
import { profile } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";

export default function Resume() {
  const [showPreview, setShowPreview] = useState(false);
  const { ref, visible } = useReveal();

  return (
    <section
      id="resume"
      ref={ref}
      aria-labelledby="resume-heading"
      className={`scroll-mt-20 py-20 md:py-24 border-b border-line ${
        visible ? "reveal-visible" : "reveal-hidden"
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="rounded-xl border border-line bg-surface p-6 sm:p-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl bg-accent/12 border border-accent/25 text-accent flex items-center justify-center shrink-0">
                <FileText className="w-6 h-6" aria-hidden="true" />
              </div>
              <div className="space-y-1">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                  06 / Curriculum Vitae
                </p>
                <h2
                  id="resume-heading"
                  className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-ink-primary"
                >
                  Resume
                </h2>
                <p className="text-sm text-ink-secondary">
                  Web-safe PDF summary covering Google, A2SV, Turing/OpenAI,
                  University of Michigan research, projects, and technical stack.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={profile.resumeUrl}
                download={profile.resumeFilename}
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg bg-accent-solid hover:bg-accent-solid-hover text-accent-fg font-semibold text-sm transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download PDF
              </a>

              <a
                href={profile.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-line-strong bg-canvas hover:bg-subtle text-ink-primary font-medium text-sm transition-colors"
              >
                <ExternalLink className="w-4 h-4" aria-hidden="true" />
                Open in Tab
              </a>

              <button
                type="button"
                onClick={() => setShowPreview((prev) => !prev)}
                aria-expanded={showPreview}
                aria-controls="resume-inline-preview"
                className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-lg border border-line bg-subtle hover:border-line-strong text-ink-primary font-medium text-sm transition-colors cursor-pointer"
              >
                {showPreview ? (
                  <>
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                    Hide Preview
                  </>
                ) : (
                  <>
                    <Eye className="w-4 h-4" aria-hidden="true" />
                    Preview Inline
                  </>
                )}
              </button>
            </div>
          </div>

          {showPreview && (
            <div
              id="resume-inline-preview"
              className="mt-6 pt-6 border-t border-line"
            >
              <div className="rounded-lg border border-line overflow-hidden bg-subtle">
                <object
                  data={profile.resumeUrl}
                  type="application/pdf"
                  aria-label="Tesfaye Adugna Resume PDF preview"
                  className="w-full h-[640px]"
                >
                  <div className="p-8 text-center space-y-3">
                    <p className="text-sm text-ink-secondary">
                      Inline PDF preview is not supported in this browser.
                    </p>
                    <a
                      href={profile.resumeUrl}
                      download={profile.resumeFilename}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent-solid text-accent-fg text-sm font-semibold"
                    >
                      <Download className="w-4 h-4" aria-hidden="true" />
                      Download Resume PDF
                    </a>
                  </div>
                </object>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
