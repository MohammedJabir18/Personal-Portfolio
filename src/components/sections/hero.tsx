import {
  ArrowRight,
  Download,
  Github,
  Linkedin,
  Mail,
  BookOpen,
  ExternalLink,
  MapPin,
} from "lucide-react";
import { METRICS, SITE } from "@/data/portfolio";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-slate-800/80 blueprint-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(56,189,248,0.12),transparent_55%),radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.08),transparent_50%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-16 pt-14 sm:px-6 sm:pt-20 lg:px-8 lg:pb-20">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 font-mono text-xs text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
            {SITE.availability}
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-obsidian-surface px-3 py-1 font-mono text-xs text-slate-400">
            <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            {SITE.location}
          </span>
        </div>

        <div className="mt-7 max-w-4xl">
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
            {SITE.name}
            <span className="mt-2 block bg-gradient-to-r from-sky-400 via-cyan-300 to-emerald-400 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl lg:text-4xl">
              {SITE.role}
            </span>
          </h1>

          <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
            {SITE.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#systems"
              className="inline-flex items-center gap-2 rounded-xl bg-sky-400 px-5 py-3 text-sm font-bold text-slate-950 transition-colors hover:bg-sky-300"
            >
              Explore Production Systems
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href={SITE.cvUrl}
              download
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-obsidian-surface px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-sky-400/60 hover:text-sky-300"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download CV (PDF)
            </a>
            <a
              href={SITE.links.caseStudies}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-obsidian-bg/80 px-4 py-3 text-sm font-medium text-slate-300 transition-colors hover:border-slate-600 hover:text-white"
            >
              Architecture Case Studies
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <div
            aria-label="Social and developer profiles"
            className="mt-7 flex flex-wrap items-center gap-2.5 font-mono text-xs text-slate-400"
          >
            <a
              href={SITE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-surface/90 px-3 py-1.5 text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
            >
              <Github className="h-3.5 w-3.5" aria-hidden="true" />
              GitHub
            </a>
            <a
              href={SITE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-surface/90 px-3 py-1.5 text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
            >
              <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
              LinkedIn
            </a>
            <a
              href={SITE.links.x}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-surface/90 px-3 py-1.5 text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
            >
              X (@mohammedjabir__)
            </a>
            <a
              href={SITE.links.medium}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-surface/90 px-3 py-1.5 text-slate-200 transition-colors hover:border-sky-400/50 hover:text-sky-300"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Medium
            </a>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-obsidian-surface/90 px-3 py-1.5 text-slate-200 transition-colors hover:border-emerald-400/50 hover:text-emerald-300"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {SITE.email}
            </a>
          </div>
        </div>

        {/* Verified Impact Metrics Strip */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((m) => (
            <div
              key={m.label}
              className="rounded-2xl border border-slate-800/90 bg-obsidian-surface/90 p-5"
            >
              <p className="font-mono text-2xl font-bold tracking-tight text-white">
                {m.value}
              </p>
              <p className="mt-1 text-sm font-semibold text-sky-400">{m.label}</p>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-400">{m.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
