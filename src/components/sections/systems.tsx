"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Layers, ShieldCheck, X } from "lucide-react";
import {
  ADDITIONAL_PROJECTS,
  FLAGSHIP_SYSTEMS,
  type FlagshipSystem,
} from "@/data/portfolio";

export default function SystemsSection() {
  const [selected, setSelected] = useState<FlagshipSystem | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  function openInspector(sys: FlagshipSystem) {
    setSelected(sys);
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) {
      dialog.showModal();
    }
  }

  // Modern Web Guidance: Safari fallback for <dialog closedby="any"> light-dismiss
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  return (
    <section id="systems" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
              Selected Production Systems
            </p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Built for Scale, Compliance &amp; Real Operations
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-400">
            Every system below is backed by verified repositories, architectural diagrams,
            or live commercial deployments across UAE &amp; India.
          </p>
        </div>

        {/* 6 Flagship Production Systems */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {FLAGSHIP_SYSTEMS.map((sys) => (
            <article
              key={sys.id}
              className="card-lift flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-obsidian-surface"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-800/80 bg-obsidian-bg">
                <Image
                  src={sys.image}
                  alt={sys.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>

              <div className="flex flex-1 flex-col p-6">
                <span className="w-fit rounded-md border border-sky-400/30 bg-sky-400/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-sky-300">
                  {sys.badge}
                </span>
                <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-bold text-white">{sys.title}</h3>
                  <span className="font-mono text-[11px] text-emerald-400">
                    {sys.highlightMetric}
                  </span>
                </div>
                <p className="mt-1 font-mono text-xs text-slate-400">
                  {sys.clientOrScope}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {sys.summary}
                </p>

                {/* Always-visible tech tags (fixes previous opacity-0 bug) */}
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {sys.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-slate-800 bg-obsidian-bg px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* Always-visible actions on both mobile and desktop */}
                <div className="mt-6 flex flex-wrap items-center gap-2.5 pt-4 border-t border-slate-800/80">
                  <button
                    type="button"
                    onClick={() => openInspector(sys)}
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg border border-sky-400/40 bg-sky-400/10 px-3.5 py-2 text-xs font-semibold text-sky-300 transition-colors hover:bg-sky-400/20"
                  >
                    <Layers className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    Inspect Architecture
                  </button>
                  <a
                    href={sys.primaryLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-lg bg-slate-100 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-white"
                  >
                    {sys.primaryLink.label}
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </a>
                  {sys.secondaryLink && (
                    <a
                      href={sys.secondaryLink.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 whitespace-nowrap rounded-lg border border-slate-700 px-3 py-2 text-xs font-medium text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
                    >
                      {sys.secondaryLink.label}
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Additional Open-Source, Client Builds & R&D Lab */}
        <div className="mt-16">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-xl font-bold text-white">
              Open-Source, Commercial Builds &amp; R&amp;D Lab
            </h3>
            <span className="font-mono text-xs text-slate-400">
              Additional shipped tools &amp; experimental systems
            </span>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {ADDITIONAL_PROJECTS.map((item) => (
              <div
                key={item.title}
                className="flex flex-col justify-between rounded-xl border border-slate-800/80 bg-obsidian-surface/70 p-5"
              >
                <div>
                  <span className="font-mono text-[11px] text-sky-400">
                    {item.category}
                  </span>
                  <h4 className="mt-1 text-base font-bold text-white">{item.title}</h4>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">
                    {item.summary}
                  </p>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 pt-3 border-t border-slate-800/70">
                  <div className="flex flex-wrap gap-1.5">
                    {item.tech.slice(0, 3).map((t) => (
                      <span
                        key={t}
                        className="rounded bg-obsidian-bg px-2 py-0.5 font-mono text-[10px] text-slate-400"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-sky-400 hover:text-sky-300"
                  >
                    {item.linkLabel}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Native HTML <dialog> Architecture Inspector (Modern Web Guidance compliant) */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="architecture-dialog-title"
        onClose={() => setSelected(null)}
        className="m-auto w-full rounded-2xl border border-slate-700 bg-obsidian-surface p-0 text-slate-100 shadow-2xl"
      >
        {selected && (
          <div className="flex max-h-[calc(100dvh-2.5rem)] flex-col overflow-y-auto p-6 sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <p className="font-mono text-xs text-sky-400">{selected.badge}</p>
                <h1
                  id="architecture-dialog-title"
                  className="mt-1 text-2xl font-bold text-white"
                >
                  {selected.title}
                </h1>
                <p className="mt-0.5 font-mono text-xs text-slate-400">
                  {selected.clientOrScope}
                </p>
              </div>
              <form method="dialog">
                <button
                  type="submit"
                  autoFocus
                  aria-label="Close architecture inspector"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-obsidian-bg text-slate-300 hover:border-slate-500 hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </form>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-slate-800 bg-obsidian-bg">
              <Image
                src={selected.image}
                alt={selected.imageAlt}
                width={1200}
                height={750}
                sizes="(max-width: 960px) 100vw, 900px"
                className="h-auto w-full object-contain"
              />
            </div>

            <div className="mt-5 space-y-4">
              <div>
                <h2 className="font-mono text-xs uppercase tracking-wider text-sky-400">
                  Key Architectural Decisions
                </h2>
                <ul className="mt-2.5 space-y-2 text-sm text-slate-300">
                  {selected.architecturePoints.map((pt) => (
                    <li key={pt} className="flex gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/10 p-4">
                <div className="flex items-center gap-2 font-mono text-xs font-semibold text-emerald-300">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  Verification Evidence
                </div>
                <p className="mt-1.5 text-sm text-slate-200">{selected.verification}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={selected.primaryLink.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-4 py-2.5 text-xs font-bold text-slate-950 hover:bg-sky-300"
                >
                  {selected.primaryLink.label}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                {selected.secondaryLink && (
                  <a
                    href={selected.secondaryLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-obsidian-bg px-4 py-2.5 text-xs font-semibold text-slate-200 hover:border-slate-500"
                  >
                    {selected.secondaryLink.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
