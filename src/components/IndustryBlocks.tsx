import Link from "next/link";
import { Reveal, WordsRise } from "./Reveal";
import { INDUSTRIES, type Industry } from "@/lib/site";
import { getPost } from "@/lib/posts";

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
              <span aria-hidden="true" className="inline-flex items-center gap-2 rounded-full border border-coral/30 bg-coral/10 px-3 py-1 font-mono text-[10.5px] tracking-wide text-coral uppercase">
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

export function VerticalSteps({ industry }: { industry: Industry }) {
  return (
    <section id="how-it-works" className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">How it works</p>
        </Reveal>
        <h2 className="h-section mt-6 max-w-4xl">
          <WordsRise text={industry.stepsTitle} />
        </h2>
        <ol className="mt-14 grid gap-4 md:grid-cols-2">
          {industry.steps.map((s, i) => (
            <Reveal as="li" key={s.title} delay={i * 0.06} className="pane p-8">
              <span className="font-mono text-[12px] text-mint">Step 0{i + 1}</span>
              <h3 className="mt-3 font-display text-2xl font-medium tracking-tight">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-paper/60">{s.body}</p>
            </Reveal>
          ))}
        </ol>
        <Reveal className="mt-8">
          <Link href="/#how-it-works" className="text-[15px] text-mint underline-offset-4 hover:underline">
            See how Calvo works for every business →
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

export function CallTypes({ industry }: { industry: Industry }) {
  return (
    <section className="border-y border-line bg-ink-2 py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="eyebrow">What Calvo handles</p>
          </Reveal>
          <h2 className="h-section mt-6">
            <WordsRise text={industry.callTypesTitle} />
          </h2>
        </div>
        <ul className="grid min-w-0 gap-3 sm:grid-cols-2">
          {industry.callTypes.map((c, i) => (
            <Reveal as="li" key={c.title} delay={i * 0.04} className="rounded-2xl border border-line bg-white/[0.02] p-6">
              <span className="flex items-center gap-3">
                <span className="grid size-7 shrink-0 place-items-center rounded-full bg-mint/15 text-mint">
                  <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
                    <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
                  </svg>
                </span>
                <h3 className="text-[16px] font-medium">{c.title}</h3>
              </span>
              <p className="mt-3 text-[14.5px] leading-relaxed text-paper/60">{c.body}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function SampleCalls({ industry }: { industry: Industry }) {
  return (
    <section className="py-24 sm:py-32">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Sample calls</p>
        </Reveal>
        <h2 className="h-section mt-6 max-w-4xl">
          <WordsRise text={`How a call to a ${industry.short === "CPA firms" ? "CPA firm" : industry.short.toLowerCase().replace(/s$/, "")} sounds`} />
        </h2>
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          {industry.sampleCalls.map((c, idx) => (
            <Reveal key={c.label} delay={idx * 0.08} className="pane flex flex-col p-7">
              <p className="mono-label text-paper/70">{c.label}</p>
              <ol className="mt-5 flex-1 space-y-3">
                {c.lines.map((l, i) => {
                  const isCalvo = l.who === "Calvo";
                  return (
                    <li key={i} className={`flex flex-col ${isCalvo ? "items-end" : "items-start"}`}>
                      <span className={`mono-label mb-1 ${isCalvo ? "text-mint" : ""}`}>{l.who}</span>
                      <span
                        className={`max-w-[90%] rounded-2xl px-4 py-2.5 text-[14.5px] leading-snug ${
                          isCalvo ? "rounded-tr-sm bg-mint/15 ring-1 ring-mint/25" : "rounded-tl-sm bg-white/[0.05] text-paper/85"
                        }`}
                      >
                        {l.text}
                      </span>
                    </li>
                  );
                })}
              </ol>
              <p className="mt-6 border-t border-line pt-4 text-[13.5px] leading-relaxed text-mute">{c.note}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Decide({ industry }: { industry: Industry }) {
  return (
    <section className="border-y border-line bg-ink-2 py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
        <div>
          <Reveal>
            <p className="eyebrow">What you decide</p>
          </Reveal>
          <h2 className="h-section mt-6">
            <WordsRise text="Your rules, not" /> <WordsRise text="ours." className="text-gradient" delay={0.2} />
          </h2>
          <Reveal delay={0.15}>
            <p className="mt-6 max-w-md text-lg text-paper/60">{industry.decideIntro}</p>
          </Reveal>
        </div>
        <ul className="min-w-0 space-y-3">
          {industry.decide.map((d, i) => (
            <Reveal as="li" key={d} delay={i * 0.05} className="flex gap-4 rounded-2xl border border-line bg-ink/60 p-5">
              <span className="font-mono text-[12px] text-mint">0{i + 1}</span>
              <span className="text-[15px] leading-relaxed text-paper/80">{d}</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function CostTeaser({ industry }: { industry: Industry }) {
  return (
    <section className="py-24 sm:py-28">
      <div className="container-x">
        <Reveal className="pane grid gap-8 p-8 sm:p-12 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
          <div>
            <p className="eyebrow">Pricing</p>
            <h2 className="mt-5 font-display text-3xl font-medium tracking-tight sm:text-4xl">{industry.costTitle}</h2>
            <p className="mt-4 max-w-2xl leading-relaxed text-paper/65">{industry.cost}</p>
          </div>
          <div className="flex flex-col gap-3 lg:items-end">
            <div className="rounded-2xl border border-mint/30 bg-mint/[0.07] px-6 py-5 lg:text-right">
              <p className="mono-label text-mint">Managed · Pilot</p>
              <p className="mt-1 font-display text-4xl font-medium tracking-tight">
                $1,000<span className="text-base text-mute">/month</span>
              </p>
              <p className="mt-1 text-[13px] text-paper/60">3,000 minutes · 30-day pilot</p>
            </div>
            <Link href="/pricing" className="btn-ghost">
              See all Calvo plans and prices →
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Related({ industry }: { industry: Industry }) {
  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug);
  const found = getPost(industry.blogSlug);
  const post = found && !found.draft ? found : undefined;
  const links = [
    ...others.map((o) => ({ href: `/${o.slug}`, label: `AI receptionist for ${o.short === "Service businesses" ? "service businesses" : o.short === "CPA firms" ? "CPA firms" : o.short.toLowerCase()}` })),
    { href: "/pricing", label: "Calvo pricing and plans" },
    ...(post ? [{ href: `/blog/${post.slug}`, label: post.title }] : []),
  ];
  return (
    <section className="border-t border-line py-20">
      <div className="container-x">
        <h2 className="mono-label">Related</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="group flex items-center justify-between rounded-2xl border border-line px-5 py-4 text-[15px] transition hover:border-mint/40 hover:text-mint">
                {l.label}
                <span className="text-mint transition group-hover:translate-x-1">→</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
