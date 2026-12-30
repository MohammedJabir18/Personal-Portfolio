import { STACK_GROUPS } from "@/data/portfolio";

export default function StackBento() {
  return (
    <section id="stack" className="border-b border-slate-800/80 py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
            Core Engineering Stack &amp; Methodology
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Spec-Driven AI Orchestration Meets Systems Rigor
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-400">
            Rather than unstructured prototyping, every production build is governed by
            explicit architectural specs, database-level security boundaries (PostgreSQL
            FORCE RLS / Firestore rules), automated E2E harnesses, and reproducible
            verification evidence.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2">
          {STACK_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-slate-800/90 bg-obsidian-surface p-6"
            >
              <h3 className="text-base font-bold text-white">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-lg border border-slate-800 bg-obsidian-bg px-3 py-1.5 font-mono text-xs text-slate-300"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
