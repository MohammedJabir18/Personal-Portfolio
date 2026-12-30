"use client";

import { useState, type FormEvent } from "react";
import {
  Check,
  Copy,
  Download,
  Github,
  Linkedin,
  Mail,
  Send,
  BookOpen,
  Coffee,
  AlertCircle,
} from "lucide-react";
import { SITE } from "@/data/portfolio";

export default function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SITE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: mailto link remains directly clickable
    }
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    setStatus("sending");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, message }),
      });
      const data = await res.json();

      if (res.ok && data.success) {
        setStatus("success");
        setFeedback(data.message || "Message received — I will respond within 24 hours.");
        setName("");
        setEmail("");
        setMessage("");
      } else {
        setStatus("error");
        setFeedback(
          data.message || "Could not send message. Please email jabirahmedz111@gmail.com directly."
        );
      }
    } catch {
      setStatus("error");
      setFeedback("Network error. Please email jabirahmedz111@gmail.com directly.");
    }
  }

  return (
    <footer id="contact" className="py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Direct Channels & UAE Availability */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Contact &amp; UAE Availability
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white">
              Let&apos;s Build Something Reliable
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300">
              Relocating to Dubai / Abu Dhabi right after Eid (Mid-March 2027). Open to
              full-time AI Automation, Full-Stack Product &amp; ERP/Solutions Engineering
              roles and scoped UAE automation/software engagements.
            </p>

            <div className="mt-6 space-y-3">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-slate-800 bg-obsidian-surface p-4">
                <a
                  href={`mailto:${SITE.email}`}
                  className="flex items-center gap-2.5 text-sm font-medium text-white hover:text-sky-300"
                >
                  <Mail className="h-4 w-4 text-sky-400" aria-hidden="true" />
                  {SITE.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-700 bg-obsidian-bg px-2.5 py-1.5 font-mono text-xs text-slate-300 hover:border-sky-400/50 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>

              <a
                href={SITE.cvUrl}
                download
                className="flex items-center justify-between rounded-xl border border-slate-800 bg-obsidian-surface p-4 text-sm font-medium text-white transition-colors hover:border-sky-400/50 hover:text-sky-300"
              >
                <span className="flex items-center gap-2.5">
                  <Download className="h-4 w-4 text-emerald-400" aria-hidden="true" />
                  Download Resume / CV (PDF)
                </span>
                <span className="font-mono text-xs text-slate-400">PDF</span>
              </a>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <a
                href={SITE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-surface px-3 py-2 font-mono text-xs text-slate-200 hover:border-sky-400/50"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                LinkedIn
              </a>
              <a
                href={SITE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-surface px-3 py-2 font-mono text-xs text-slate-200 hover:border-sky-400/50"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                GitHub
              </a>
              <a
                href={SITE.links.x}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-surface px-3 py-2 font-mono text-xs text-slate-200 hover:border-sky-400/50"
              >
                X (@mohammedjabir__)
              </a>
              <a
                href={SITE.links.medium}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-surface px-3 py-2 font-mono text-xs text-slate-200 hover:border-sky-400/50"
              >
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Medium
              </a>
              <a
                href={SITE.links.buymeacoffee}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-surface px-3 py-2 font-mono text-xs text-slate-200 hover:border-amber-400/50"
              >
                <Coffee className="h-3.5 w-3.5 text-amber-400" aria-hidden="true" />
                Support OSS
              </a>
            </div>
          </div>

          {/* Accessible Contact Form (Modern Web Guidance :user-invalid + aria-live) */}
          <div className="rounded-2xl border border-slate-800/90 bg-obsidian-surface p-6 sm:p-8 lg:col-span-7">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              <div>
                <label htmlFor="contact-name" className="block text-sm font-medium text-slate-200">
                  Your Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  autoComplete="name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Hiring Manager / Founder Name"
                  className="field-input mt-1.5 w-full rounded-xl border border-slate-700 bg-obsidian-bg px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
                <p className="field-error mt-1.5 items-center gap-1.5 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Please enter your name.
                </p>
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-sm font-medium text-slate-200">
                  Work Email
                </label>
                <p id="email-hint" className="mt-0.5 text-xs text-slate-400">
                  Format: name@company.ae
                </p>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  aria-describedby="email-hint"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.ae"
                  className="field-input mt-1.5 w-full rounded-xl border border-slate-700 bg-obsidian-bg px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
                <p className="field-error mt-1.5 items-center gap-1.5 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Enter a valid email address (e.g. you@company.ae).
                </p>
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-200">
                  Role or Project Details
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  maxLength={2000}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details, interview availability, or the system you want built..."
                  className="field-input mt-1.5 w-full rounded-xl border border-slate-700 bg-obsidian-bg px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
                <p className="field-error mt-1.5 items-center gap-1.5 text-xs text-rose-400">
                  <AlertCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  Please include a short message.
                </p>
              </div>

              <button
                type="submit"
                disabled={status === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-300 disabled:opacity-60 sm:w-auto"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                {status === "sending" ? "Sending..." : "Send Inquiry"}
              </button>

              <div aria-live="polite" className="min-h-[1.25rem]">
                {status === "success" && (
                  <p className="text-sm font-medium text-emerald-400">{feedback}</p>
                )}
                {status === "error" && (
                  <p className="text-sm font-medium text-rose-400">{feedback}</p>
                )}
              </div>
            </form>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-slate-800/80 pt-8 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} {SITE.name}. Built with Next.js, TypeScript &amp; Tailwind CSS.</p>
          <p className="font-mono">{SITE.location}</p>
        </div>
      </div>
    </footer>
  );
}
