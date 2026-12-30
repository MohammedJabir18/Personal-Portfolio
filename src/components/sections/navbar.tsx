"use client";

import { useState } from "react";
import Image from "next/image";
import { Menu, X, Download, ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/portfolio";

const NAV_ITEMS = [
  { label: "Systems", href: "#systems" },
  { label: "Stack", href: "#stack" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-obsidian-bg/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a href="#top" className="flex items-center gap-3 group">
          <Image
            src="/images/avatar.webp"
            alt={SITE.name}
            width={36}
            height={36}
            priority
            className="h-9 w-9 rounded-full border border-sky-400/40 object-cover"
          />
          <div className="leading-tight">
            <span className="block text-sm font-bold tracking-tight text-white">
              {SITE.name}
            </span>
            <span className="block font-mono text-[11px] text-emerald-400">
              UAE · Mid-March 2027
            </span>
          </div>
        </a>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-sky-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={SITE.cvUrl}
            download
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-obsidian-surface px-3.5 py-2 text-xs font-semibold text-slate-100 transition-colors hover:border-sky-400/60 hover:text-sky-300"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            Download CV
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-lg bg-sky-400 px-3.5 py-2 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-300"
          >
            Get in Touch
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-800 text-slate-200 md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-slate-800 bg-obsidian-surface px-4 pb-5 pt-3 md:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-1.5 text-sm font-medium text-slate-200 hover:bg-slate-800/70"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 flex flex-col gap-2 pt-2 border-t border-slate-800">
              <a
                href={SITE.cvUrl}
                download
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-700 bg-obsidian-bg px-4 py-2.5 text-sm font-semibold text-slate-100"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                Download CV (PDF)
              </a>
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-400 px-4 py-2.5 text-sm font-semibold text-slate-950"
              >
                Get in Touch
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
