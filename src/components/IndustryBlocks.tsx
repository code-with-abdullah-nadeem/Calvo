import { Reveal, WordsRise } from "./Reveal";
import type { Industry } from "@/lib/site";

export function Problems({ industry }: { industry: Industry }) {
  return (
    <section id="the-problem" className="relative border-y border-line bg-ink-2 py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">The problem</p>
        </Reveal>
        <h2 className="h-section mt-6 max-w-3xl">
          <WordsRise text={industry.problemsTitle} />
        </h2>
        <ul className="mt-14 grid gap-4 lg:grid-cols-3">
          {industry.problems.map((p, i) => (
            <Reveal as="li" key={p.title} delay={i * 0.08} className="pane relative overflow-hidden p-8">
              <span aria-hidden="true" className="absolute -top-6 -right-2 font-display text-[9rem] leading-none font-semibold text-white/[0.03]">
                {i + 1}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full border border-coral/30 bg-coral/10 px-3 py-1 font-mono text-[10.5px] tracking-wide text-coral uppercase">
                <span className="size-1.5 rounded-full bg-coral" /> Pain point
              </span>
              <h3 className="mt-6 font-display text-2xl font-medium tracking-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-paper/60">{p.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Handles({ industry }: { industry: Industry }) {
  return (
    <section className="py-24 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <Reveal>
            <p className="eyebrow">What Calvo handles</p>
          </Reveal>
          <h2 className="h-section mt-6">
            <WordsRise text="The calls your team" /> <WordsRise text="shouldn't have to take." className="text-gradient" delay={0.25} />
          </h2>
        </div>
        <ul className="grid grid-cols-2 gap-3">
          {industry.handles.map((h, i) => (
            <Reveal as="li" key={h} delay={i * 0.05} className="flex items-center gap-3 rounded-xl border border-line bg-white/[0.02] px-4 py-4 text-[15px]">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
                <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
                  <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                </svg>
              </span>
              {h}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
