import { useState } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { profile } from "../data/portfolio";
import { useReveal } from "../hooks/useReveal";
import { SocialIcon } from "./Icons";

function encodeFormData(data) {
  return Object.keys(data)
    .map(
      (key) => `${encodeURIComponent(key)}=${encodeURIComponent(data[key])}`
    )
    .join("&");
}

export default function Contact() {
  const { ref, visible } = useReveal();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    message: "",
    "bot-field": "",
  });
  const [status, setStatus] = useState({ type: "idle", text: "" });
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus({
        type: "error",
        text: "Please complete your name, email address, and message.",
      });
      return;
    }

    setStatus({ type: "submitting", text: "" });

    try {
      const response = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encodeFormData({
          "form-name": "contact",
          ...formState,
        }),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      setFormState({ name: "", email: "", message: "", "bot-field": "" });
      setStatus({
        type: "success",
        text: "Thanks for reaching out — your message has been sent successfully.",
      });
    } catch {
      setStatus({
        type: "error",
        text: `Form delivery is handled by Netlify in production. You can reach me directly at ${profile.email}.`,
      });
    }
  };

  return (
    <section
      id="contact"
      ref={ref}
      aria-labelledby="contact-heading"
      className={`scroll-mt-20 py-20 md:py-28 ${
        visible ? "reveal-visible" : "reveal-hidden"
      }`}
    >
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Left Direct Channels */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.14em] text-accent">
                07 / Contact
              </p>
              <h2
                id="contact-heading"
                className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-ink-primary"
              >
                Get in Touch
              </h2>
              <p className="text-base text-ink-secondary leading-relaxed">
                Based in {profile.location}. Always happy to connect on
                distributed systems, applied AI, mentorship, speaking, or
                technical collaborations.
              </p>
            </div>

            {/* Location & Direct Email */}
            <div className="rounded-xl border border-line bg-surface p-5 space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <div className="w-9 h-9 rounded-lg bg-subtle border border-line text-accent flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                    Location
                  </p>
                  <p className="font-medium text-ink-primary">
                    {profile.location}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-line flex items-center justify-between gap-2">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg bg-subtle border border-line text-accent flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-ink-muted">
                      Email
                    </p>
                    <a
                      href={`mailto:${profile.email}`}
                      className="text-sm font-medium text-ink-primary hover:text-accent transition-colors truncate block"
                    >
                      {profile.email}
                    </a>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-2 min-h-[38px] rounded-lg border border-line bg-subtle hover:border-line-strong text-xs font-mono text-ink-primary transition-colors shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <>
                      <Check
                        className="w-3.5 h-3.5 text-accent"
                        aria-hidden="true"
                      />
                      <span className="text-accent">Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>
              <span className="sr-only" aria-live="polite">
                {copied ? "Email address copied to clipboard." : ""}
              </span>
            </div>

            {/* Social Profile Cards */}
            <div className="space-y-2.5">
              {profile.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-xl border border-line bg-surface px-4 py-3.5 hover:border-line-strong transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <span className="text-ink-secondary group-hover:text-accent transition-colors">
                      <SocialIcon id={social.id} className="w-4 h-4" />
                    </span>
                    <div>
                      <p className="text-sm font-medium text-ink-primary">
                        {social.label}
                      </p>
                      <p className="text-xs font-mono text-ink-muted">
                        {social.handle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="w-4 h-4 text-ink-muted group-hover:text-accent transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* Right Netlify Contact Form */}
          <div className="lg:col-span-7">
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit}
              className="rounded-xl border border-line bg-surface p-6 sm:p-8 space-y-5"
            >
              <input type="hidden" name="form-name" value="contact" />

              <p className="hidden">
                <label>
                  Don&apos;t fill this out if you&apos;re human:{" "}
                  <input
                    name="bot-field"
                    value={formState["bot-field"]}
                    onChange={handleChange}
                  />
                </label>
              </p>

              <div className="space-y-1">
                <h3 className="font-display text-xl font-semibold text-ink-primary">
                  Send a Message
                </h3>
                <p className="text-sm text-ink-secondary">
                  Have a question, idea, or invitation? Drop a note below and
                  I&apos;ll respond as soon as possible.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    value={formState.name}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-line-strong bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:ring-2 focus:ring-accent/25 transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={formState.email}
                    onChange={handleChange}
                    className="w-full rounded-lg border border-line-strong bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:ring-2 focus:ring-accent/25 transition-colors"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono uppercase tracking-wider text-ink-secondary mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  placeholder="Tell me what you'd like to discuss..."
                  value={formState.message}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-line-strong bg-canvas px-3.5 py-2.5 text-sm text-ink-primary placeholder:text-ink-muted focus:border-accent focus:ring-2 focus:ring-accent/25 transition-colors resize-y"
                />
              </div>

              {status.type === "success" && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border border-accent/40 bg-accent/10 px-4 py-3 text-sm text-accent"
                >
                  {status.text}
                </div>
              )}

              {status.type === "error" && (
                <div
                  role="alert"
                  className="rounded-lg border border-warm/40 bg-warm/10 px-4 py-3 text-sm text-warm"
                >
                  {status.text}
                </div>
              )}

              <button
                type="submit"
                disabled={status.type === "submitting"}
                className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 min-h-[44px] rounded-lg bg-accent-solid hover:bg-accent-solid-hover disabled:opacity-60 text-accent-fg font-semibold text-sm transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" aria-hidden="true" />
                {status.type === "submitting" ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
