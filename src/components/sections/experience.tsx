import { Briefcase, GraduationCap } from "lucide-react";
import { EDUCATION, EXPERIENCE } from "@/data/portfolio";

export default function ExperienceSection() {
  return (
    <section id="experience" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          Track Record
        </p>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          Experience &amp; Education
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* Expanded-by-default Experience Timeline */}
          <div className="space-y-5 lg:col-span-8">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
              <Briefcase className="h-4 w-4 text-sky-400" aria-hidden="true" />
              Work Experience
            </div>

            {EXPERIENCE.map((item) => (
              <article
                key={`${item.role}-${item.org}`}
                className="rounded-2xl border border-slate-800/90 bg-obsidian-surface p-6"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-bold text-white">{item.role}</h3>
                  <span className="font-mono text-xs text-emerald-400">{item.period}</span>
                </div>
                <p className="mt-1 font-mono text-xs text-sky-300">{item.org}</p>
                <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-300">
                  {item.highlights.map((bullet) => (
                    <li key={bullet} className="flex gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sky-400"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Education Column */}
          <div className="space-y-5 lg:col-span-4">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-slate-400">
              <GraduationCap className="h-4 w-4 text-emerald-400" aria-hidden="true" />
              Education
            </div>

            {EDUCATION.map((ed) => (
              <article
                key={ed.degree}
                className="rounded-2xl border border-slate-800/90 bg-obsidian-surface p-6"
              >
                <span className="font-mono text-xs text-emerald-400">{ed.period}</span>
                <h3 className="mt-1.5 text-base font-bold text-white">{ed.degree}</h3>
                <p className="mt-1 text-sm font-medium text-sky-300">{ed.institution}</p>
                <p className="mt-2.5 text-xs leading-relaxed text-slate-400">{ed.detail}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
