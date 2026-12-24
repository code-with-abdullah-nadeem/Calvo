"use client";

import Link from "next/link";
import { AnimatePresence, m, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef, useState } from "react";
import { CountUp, Reveal, WordsRise } from "./Reveal";
import { Waveform } from "./LiveConsole";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { FAQ, INDUSTRIES, MANAGED_PLANS, MARQUEE, SELF_PLANS, SITE, STEPS, WHY, type Plan } from "@/lib/site";
import { PROMO, promoPrice, usePromoActive } from "@/lib/promo";

/* ───────────────────────── Missed calls ───────────────────────── */

const PATTERN = ["Ring", "Ring", "Voicemail", "Ring", "Missed", "Ring", "Voicemail", "Missed", "Ring", "Missed", "Ring", "Voicemail"];

export function MissedCalls() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [p, setP] = useState(reduce ? 1 : 0);
  useMotionValueEvent(scrollYProgress, "change", (v) => setP(Math.min(1, Math.max(0, (v - 0.12) / 0.7))));
  const total = 36;
  const answered = Math.round(p * total);
  const missedLeft = Array.from({ length: total }).filter((_, i) => i >= answered && PATTERN[i % PATTERN.length] !== "Ring").length;

  return (
    <section ref={ref} className="relative h-[260vh] border-y border-line bg-ink-2">
      <div className="sticky top-0 flex min-h-screen items-center py-24">
      <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center lg:gap-14">
        <div>
          <Reveal>
            <p className="eyebrow">The cost of a ringing phone</p>
          </Reveal>
          <h2 className="h-section mt-6">
            <WordsRise text="Every missed call is a customer who" />{" "}
            <WordsRise text="called someone else." className="text-coral" delay={0.4} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-paper/60">
              Phones ring hardest exactly when your team has the least room to answer them. The calls you don&apos;t pick up don&apos;t wait — they go to whoever does.
            </p>
          </Reveal>
          <Reveal delay={0.3}>
            <div className="mt-10 flex gap-10">
              <div>
                <p className="mono-label">Unanswered</p>
                <p className="mt-1 font-display text-5xl tabular-nums text-coral">{String(missedLeft).padStart(2, "0")}</p>
              </div>
              <div>
                <p className="mono-label">Answered by Calvo</p>
                <p className="mt-1 font-display text-5xl tabular-nums text-mint">{String(answered).padStart(2, "0")}</p>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="grid grid-cols-6 gap-1.5 sm:gap-2" aria-hidden="true">
          {Array.from({ length: total }).map((_, i) => {
            const kind = PATTERN[i % PATTERN.length];
            const isAnswered = i < answered;
            const bad = kind !== "Ring";
            return (
              <div
                key={i}
                className={`relative overflow-hidden rounded-lg border px-1.5 py-2 transition-all duration-500 sm:rounded-xl sm:px-3 sm:py-3 ${
                  isAnswered ? "border-mint/30 bg-mint/[0.07]" : bad ? "border-coral/25 bg-coral/[0.05]" : "border-line bg-white/[0.02]"
                }`}
              >
                <p className="hidden font-mono text-[10px] text-mute sm:block">{String((i * 7 + 1) % 60).padStart(2, "0")}:{String((i * 13) % 60).padStart(2, "0")}</p>
                <p className={`truncate text-[9px] font-medium sm:mt-1 sm:text-[12.5px] ${isAnswered ? "text-mint" : bad ? "text-coral" : "text-paper/70"}`}>
                  {isAnswered ? "Answered" : kind}
                </p>
              </div>
            );
          })}
        </div>
      </div>
      </div>
    </section>
  );
}

/* ───────────────────────── How it works ───────────────────────── */

export function HowItWorks() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <section id="how-it-works" className="relative py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="eyebrow">How it works</p>
          </Reveal>
          <h2 className="h-section mt-6">
            <WordsRise text="Four steps to an agent that" /> <WordsRise text="knows your business." className="text-gradient" delay={0.3} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-lg text-paper/60">No prompts to write, no call flows to map. You tell us how you run — we hand you an agent that already sounds like you.</p>
          </Reveal>
        </div>
        <div ref={ref} className="relative">
          <div className="absolute top-2 bottom-2 left-[27px] w-px bg-line">
            <m.div style={{ height: h }} className="w-px bg-gradient-to-b from-mint to-forest shadow-[0_0_12px_var(--color-mint)]" />
          </div>
          <ol className="space-y-6">
            {STEPS.map((s, i) => (
              <Reveal as="li" key={s.title} delay={i * 0.05} className="relative pl-20">
                <span className="absolute top-6 left-0 grid size-14 place-items-center rounded-full border border-line-2 bg-ink text-sm font-medium text-mint tabular-nums">
                  {i + 1}
                </span>
                <div className="pane group p-7 transition duration-500 hover:border-mint/30 sm:p-9">
                  <p className="mono-label">Step {i + 1}</p>
                  <h3 className="mt-3 font-display text-2xl font-medium tracking-tight sm:text-3xl">{s.title}</h3>
                  <p className="mt-3 max-w-lg leading-relaxed text-paper/60">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── What you get ───────────────────────── */

function Card({ title, body, children, className = "" }: { title: string; body: string; children: React.ReactNode; className?: string }) {
  return (
    <Reveal className={`pane group relative flex flex-col overflow-hidden p-7 transition duration-500 hover:border-mint/30 sm:p-8 ${className}`}>
      <h3 className="font-display text-2xl font-medium tracking-tight">{title}</h3>
      <p className="mt-3 max-w-md leading-relaxed text-paper/60">{body}</p>
      <div className="mt-8 flex-1">{children}</div>
    </Reveal>
  );
}

function MiniHead({ label }: { label: string }) {
  return (
    <div className="mb-3 flex items-center justify-between">
      <span className="mono-label text-paper/70">{label}</span>
      <span className="mono-label text-[9px]">Example view</span>
    </div>
  );
}

export function Features() {
  const config = ["Services", "Hours", "Pricing logic", "Escalation rules", "Questions your callers ask"];
  const log = [
    ["08:02", "1:12", "Answered"],
    ["08:04", "0:48", "Answered"],
    ["08:04", "2:30", "Escalated"],
    ["08:07", "1:05", "Answered"],
  ];
  return (
    <section id="what-you-get" className="relative py-24 sm:py-32">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <Reveal>
              <p className="eyebrow">What you get</p>
            </Reveal>
            <h2 className="h-section mt-6 max-w-3xl">
              <WordsRise text="Built around your operation," /> <WordsRise text="not a template." className="text-gradient" delay={0.25} />
            </h2>
          </div>
          <Reveal delay={0.2}>
            <p className="max-w-sm text-paper/60">Four things every Calvo agent does, whatever business it answers for.</p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-6">
          <Card
            className="lg:col-span-4"
            title="Trained on your business, not a generic script"
            body="Your agent learns your service list, your hours, your pricing logic, and the specific questions your callers actually ask. Configured for your business alone and tested against real call scenarios before it takes a live call."
          >
            <div className="rounded-xl border border-line bg-ink/60 p-4">
              <MiniHead label="Agent configuration" />
              <ul className="grid gap-2 sm:grid-cols-2">
                {config.map((c) => (
                  <li key={c} className="flex items-center justify-between gap-3 rounded-lg border border-line px-3 py-2.5 text-[13.5px]">
                    {c}
                    <span className="flex shrink-0 items-center gap-1.5 text-[12px] font-medium text-mint">
                      <svg viewBox="0 0 12 12" className="size-3" aria-hidden="true">
                        <path d="M2 6.5 5 9l5-6" fill="none" stroke="currentColor" strokeWidth="1.6" />
                      </svg>
                      Trained
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Card>

          <Card className="lg:col-span-2" title="Never misses a call" body="Calvo answers instantly, every time, regardless of call volume or time of day.">
            <div className="rounded-xl border border-line bg-ink/60 p-4">
              <MiniHead label="Call log" />
              <table className="w-full text-[13px]">
                <thead>
                  <tr className="mono-label text-left">
                    <th className="pb-2 font-normal">Time</th>
                    <th className="pb-2 font-normal">Dur.</th>
                    <th className="pb-2 text-right font-normal">Outcome</th>
                  </tr>
                </thead>
                <tbody className="font-mono">
                  {log.map(([t, d, o]) => (
                    <tr key={t + d} className="border-t border-line">
                      <td className="py-2 text-paper/70">{t}</td>
                      <td className="py-2 text-paper/70">{d}</td>
                      <td className={`py-2 text-right ${o === "Escalated" ? "text-amber" : "text-mint"}`}>{o}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="mt-3 text-[12px] text-mute">Escalated to a person when your rules say it should.</p>
            </div>
          </Card>

          <Card className="lg:col-span-2" title="Sounds like your business, not a robot" body="Natural, low-latency voice conversations that don't feel like an IVR menu.">
            <div className="rounded-xl border border-line bg-ink/60 p-4">
              <MiniHead label="Call audio" />
              <Waveform bars={36} className="h-16" />
              <div className="mt-3 flex items-center justify-between text-[12.5px]">
                <span className="text-paper/80">Natural conversation</span>
                <span className="text-mute">No menu tree. No hold queue.</span>
              </div>
            </div>
          </Card>

          <Card
            className="lg:col-span-4"
            title="Full visibility"
            body="Every call is logged, transcribed, and reportable through a dashboard your team actually checks — and synced to your CRM as it happens."
          >
            <div className="grid gap-3 sm:grid-cols-[1.3fr_1fr]">
              <div className="rounded-xl border border-line bg-ink/60 p-4">
                <MiniHead label="Call transcript" />
                <p className="rounded-xl rounded-tl-sm bg-white/[0.05] px-3 py-2 text-[13px] text-paper/80">Hi — I need to talk to someone about getting set up.</p>
                <p className="mt-2 ml-auto max-w-[90%] rounded-xl rounded-tr-sm bg-mint/15 px-3 py-2 text-[13px] ring-1 ring-mint/25">
                  Of course. Are you an existing client, or is this your first call with us?
                </p>
              </div>
              <div className="rounded-xl border border-line bg-ink/60 p-4">
                <MiniHead label="CRM sync, real time" />
                {[
                  ["Caller details", "Synced"],
                  ["Call outcome", "Synced"],
                  ["Transcript", "Syncing"],
                ].map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between border-t border-line py-2 text-[13px] first:border-0">
                    <span className="text-paper/75">{k}</span>
                    <span className={`flex items-center gap-1.5 font-mono text-[11px] ${v === "Syncing" ? "text-amber" : "text-mint"}`}>
                      <span className={`size-1.5 rounded-full ${v === "Syncing" ? "animate-pulse bg-amber" : "bg-mint"}`} />
                      {v}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Marquee ───────────────────────── */

export function Marquee() {
  const track = (hidden: boolean) => (
    <ul className="flex shrink-0" aria-hidden={hidden || undefined}>
      {MARQUEE.map((m, i) => (
        <li
          key={i}
          className="flex items-center gap-8 pr-8 font-display text-2xl font-medium tracking-tight whitespace-nowrap sm:text-3xl"
        >
          {m}
          <span className="inline-block size-3 rotate-45 bg-forest" />
        </li>
      ))}
    </ul>
  );
  return (
    <div className="relative overflow-hidden border-y border-line bg-mint py-5 text-ink">
      <div className="flex w-max animate-marquee">
        {track(false)}
        {track(true)}
      </div>
    </div>
  );
}

/* ───────────────────────── Results ───────────────────────── */

export function Results({ heading = "Proven with accounting firms.", showCopy = true }: { heading?: string; showCopy?: boolean }) {
  return (
    <section id="results" className="relative overflow-hidden py-24 sm:py-32">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-full bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(62,132,107,0.18),transparent)]" />
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">Result from a CPA firm client</p>
        </Reveal>
        <h2 className="h-section mt-6 max-w-4xl">
          <WordsRise text={heading} />
        </h2>

        <div className="mt-14 grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <Reveal className="pane min-w-0 p-6 sm:p-10">
            <p className="mono-label">Missed call rate</p>
            <div className="mt-6 flex items-end gap-4 sm:gap-10">
              <div>
                <p className="font-display text-[clamp(3.2rem,10vw,8rem)] leading-none font-medium tracking-[-0.05em] text-paper/30 line-through decoration-coral/70 decoration-2">32%</p>
                <p className="mono-label mt-2">Before Calvo</p>
              </div>
              <span aria-hidden="true" className="mb-8 text-2xl text-mint sm:mb-10 sm:text-3xl">→</span>
              <div>
                <p className="font-display text-[clamp(3.2rem,10vw,8rem)] leading-none font-medium tracking-[-0.05em] text-mint">
                  <CountUp from={32} to={5} suffix="%" duration={2} />
                </p>
                <p className="mono-label mt-2">After Calvo</p>
              </div>
            </div>
            <div className="mt-10 space-y-3">
              {[
                { label: "Before", w: 32, c: "bg-coral/70" },
                { label: "After", w: 5, c: "bg-mint" },
              ].map((b) => (
                <div key={b.label} className="flex items-center gap-4">
                  <span className="mono-label w-14">{b.label}</span>
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-white/5">
                    <div style={{ width: `${(b.w / 32) * 100}%` }} className={`h-full rounded-full ${b.c}`} />
                  </div>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.1} className="pane relative flex min-w-0 flex-col justify-between overflow-hidden p-6 sm:p-10">
            <div aria-hidden="true" className="absolute -right-20 -bottom-20 size-72 rounded-full bg-mint/20 blur-3xl" />
            <div>
              <p className="mono-label">Revenue lift</p>
              <p className="mt-6 font-display text-[clamp(3.2rem,10vw,8rem)] leading-none font-medium tracking-[-0.05em] text-mint-2">
                <CountUp to={13} prefix="+" suffix="%" />
              </p>
              <p className="mono-label mt-2">Attributed to recovered calls</p>
            </div>
            <p className="mt-10 text-[13px] text-mute">One client&apos;s numbers, not a guarantee.</p>
          </Reveal>
        </div>

        {showCopy && (
          <Reveal delay={0.1} className="mt-10 flex flex-col justify-between gap-6 border-t border-line pt-8 md:flex-row md:items-center">
            <p className="max-w-2xl text-lg text-paper/60">
              Accounting firms are where Calvo has the deepest track record and the numbers to show for it. The same agent also answers for{" "}
              <Link href="/for-restaurants" className="text-mint underline-offset-4 hover:underline">restaurants</Link>,{" "}
              <Link href="/for-cafes" className="text-mint underline-offset-4 hover:underline">cafes</Link>, and{" "}
              <Link href="/for-businesses" className="text-mint underline-offset-4 hover:underline">service businesses</Link> — rebuilt around each one.
            </p>
            <Link href="/for-cpa-firms" className="btn-ghost shrink-0">
              Read about Calvo for CPA firms
            </Link>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ───────────────────────── ROI calculator ───────────────────────── */

export function Calculator() {
  const [missed, setMissed] = useState(15);
  const [value, setValue] = useState(250);
  const [conv, setConv] = useState(30);
  const monthly = Math.round(missed * 4.33 * (conv / 100) * value);
  return (
    <section className="relative border-y border-line bg-ink-2 py-24 sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <div>
          <Reveal>
            <p className="eyebrow">Run your own numbers</p>
          </Reveal>
          <h2 className="h-section mt-6">
            <WordsRise text="What is voicemail" /> <WordsRise text="costing you?" className="text-gradient" delay={0.2} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-md text-lg text-paper/60">
              Move the sliders to match your phone. It&apos;s a rough estimate, not a promise — but it tells you whether a call with us is worth fifteen minutes.
            </p>
          </Reveal>
        </div>
        <Reveal className="pane p-7 sm:p-10">
          <Slider label="Missed calls per week" value={missed} min={1} max={150} onChange={setMissed} format={(v) => `${v}`} />
          <Slider label="Average value of a new customer" value={value} min={20} max={5000} step={10} onChange={setValue} format={(v) => `$${v.toLocaleString()}`} />
          <Slider label="Callers who would have bought" value={conv} min={5} max={100} onChange={setConv} format={(v) => `${v}%`} />
          <div className="mt-8 rounded-2xl border border-mint/25 bg-mint/[0.06] p-6">
            <p className="mono-label text-mint">Estimated revenue left unanswered / month</p>
            <AnimatePresence mode="popLayout" initial={false}>
              <m.p
                key={monthly}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="mt-2 font-display text-[clamp(2.6rem,6vw,4.2rem)] leading-none font-medium tracking-tight tabular-nums"
              >
                ${monthly.toLocaleString()}
              </m.p>
            </AnimatePresence>
            <p className="mt-3 text-[13px] text-mute">Missed calls × 4.33 weeks × conversion × customer value.</p>
          </div>
          <Link href="#book-a-demo" className="btn-primary mt-6 w-full">
            Book a demo
          </Link>
        </Reveal>
      </div>
    </section>
  );
}

function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  onChange,
  format,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  onChange: (v: number) => void;
  format: (v: number) => string;
}) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <label className="mb-7 block">
      <span className="flex items-center justify-between">
        <span className="text-[14.5px] text-paper/80">{label}</span>
        <span className="font-mono text-[14px] text-mint tabular-nums">{format(value)}</span>
      </span>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="mt-3 h-1.5 w-full cursor-pointer appearance-none rounded-full outline-none [&::-moz-range-thumb]:size-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:bg-mint [&::-webkit-slider-thumb]:size-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-mint [&::-webkit-slider-thumb]:shadow-[0_0_0_6px_rgba(135,176,158,0.18)]"
        style={{ background: `linear-gradient(to right, var(--color-mint) ${pct}%, rgba(255,255,255,0.08) ${pct}%)` }}
      />
    </label>
  );
}

/* ───────────────────────── Pricing ───────────────────────── */

export function Pricing({ variant = "home" }: { variant?: "home" | "full" }) {
  const [mode, setMode] = useState<"managed" | "self">("managed");
  const plans = mode === "managed" ? MANAGED_PLANS : SELF_PLANS;
  return (
    <section id="pricing" className={`relative ${variant === "full" ? "pb-24" : "py-24 sm:py-32"}`}>
      <div className="container-x">
        <div className="text-center">
          <Reveal>
            <p className="eyebrow">Pricing</p>
          </Reveal>
          <h2 className="h-section mx-auto mt-6 max-w-4xl">
            <WordsRise text="Priced by how much of your phone" /> <WordsRise text="we answer." className="text-gradient" delay={0.3} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mx-auto mt-6 max-w-xl text-lg text-paper/60">Start on a pilot. Move to the plan that matches your call volume once it has earned it.</p>
          </Reveal>
          <PromoNote className="mt-6" />

          <Reveal delay={0.25} className="mt-10 inline-flex">
            <div role="tablist" aria-label="Plan type" className="relative inline-flex rounded-full border border-line-2 bg-white/[0.03] p-1.5">
              {(
                [
                  ["managed", "We build it for you"],
                  ["self", "You set it up"],
                ] as const
              ).map(([k, l]) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={mode === k}
                  onClick={() => setMode(k)}
                  className={`relative z-10 rounded-full px-5 py-2.5 text-[14px] font-medium transition sm:px-7 ${mode === k ? "text-ink" : "text-paper/70 hover:text-paper"}`}
                >
                  <span aria-hidden="true" className={`absolute inset-0 -z-10 rounded-full bg-mint transition duration-300 ${mode === k ? "scale-100 opacity-100" : "scale-90 opacity-0"}`} />
                  {l}
                </button>
              ))}
            </div>
          </Reveal>
          <p className="mt-4 text-[14px] text-mute">
            {mode === "managed"
              ? "We configure the agent, own the CRM integration, and keep tuning it after launch. You approve how it should answer; we do the rest."
              : "Buy a plan, configure your own agent in the dashboard, and point your calls at it. Same answering engine, none of the setup done for you."}
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          <AnimatePresence mode="popLayout" initial={false}>
            {plans.map((p, i) => (
              <m.div
                key={mode + p.name}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.45, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
              >
                <PlanCard plan={p} />
              </m.div>
            ))}
          </AnimatePresence>
        </div>
        {mode === "self" && <p className="mt-6 text-center text-[13.5px] text-mute">Sign-in is for accounts we have already provisioned. New to Calvo? Message us on WhatsApp first.</p>}

        {variant === "home" ? (
          <Reveal className="mt-10 text-center">
            <Link href="/pricing" className="btn-ghost">
              Compare all plans and pricing FAQs
            </Link>
          </Reveal>
        ) : (
          <div className="mt-20 grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <h2 className="font-display text-3xl font-medium tracking-tight sm:text-4xl">Why Calvo costs more than a chatbot subscription</h2>
            <p className="mt-4 text-paper/60">
              Self-serve AI phone tools hand you a dashboard and leave the work to you. Calvo is run for you. Every item below is included in every managed plan, not sold as an add-on or billed as professional services.
            </p>
          </Reveal>
          <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
            {WHY.map((w, i) => (
              <Reveal as="li" key={w.title} delay={i * 0.06} className="bg-ink p-7">
                <h3 className=" text-lg font-medium">{w.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-paper/55">{w.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
        )}

        <Reveal className="pane mt-10 flex flex-col items-start justify-between gap-6 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h3 className="font-display text-2xl font-medium tracking-tight">Something else entirely?</h3>
            <p className="mt-2 max-w-xl text-paper/60">High call volume, several locations, or a workflow none of this covers — tell us how it runs and we will quote it.</p>
          </div>
          <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="btn-ghost shrink-0">
            <WhatsAppIcon /> Message us on WhatsApp
          </a>
        </Reveal>
      </div>
    </section>
  );
}

function PlanCard({ plan }: { plan: Plan }) {
  const promo = usePromoActive();
  const external = plan.cta.href.startsWith("http");
  return (
    <div
      className={`relative flex h-full flex-col rounded-2xl border p-8 transition duration-500 ${
        plan.highlight
          ? "border-mint/40 bg-gradient-to-b from-mint/[0.12] to-white/[0.02] shadow-[0_40px_100px_-50px_rgba(135,176,158,0.6)]"
          : "border-line bg-white/[0.025] hover:border-line-2"
      }`}
    >
      {plan.badge && (
        <span className={`absolute -top-3 left-8 rounded-full px-3 py-1 text-[12px] font-medium ${plan.highlight ? "bg-mint text-ink" : "border border-line-2 bg-ink text-mint"}`}>
          {plan.badge}
        </span>
      )}
      <div className="flex items-baseline justify-between">
        <h3 className="font-display text-2xl font-medium">{plan.name}</h3>
        <span className="mono-label">{plan.note}</span>
      </div>
      {promo ? (
        <>
          <p className="mt-6 flex items-baseline gap-1.5">
            <span className="font-display text-6xl font-medium tracking-[-0.04em] text-mint">${promoPrice(plan.price).toLocaleString("en-US")}</span>
            <span className="text-mute">first month</span>
          </p>
          <p className="mt-2 text-[12.5px] text-amber">
            <s className="text-mute">${plan.price.toLocaleString("en-US")}</s> · {PROMO.percent}% off until {PROMO.endLabel}, then ${plan.price.toLocaleString("en-US")}/month
          </p>
        </>
      ) : (
        <p className="mt-6 flex items-baseline gap-1.5">
          <span className="font-display text-6xl font-medium tracking-[-0.04em]">${plan.price.toLocaleString("en-US")}</span>
          <span className="text-mute">/ month</span>
        </p>
      )}
      <p className="mt-2 text-[14px] font-medium text-mint tabular-nums">{plan.minutes} minutes included</p>
      <ul className="mt-8 flex-1 space-y-3 border-t border-line pt-6">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-3 text-[14.5px] text-paper/80">
            <svg viewBox="0 0 16 16" className="mt-0.5 size-4 shrink-0 text-mint" aria-hidden="true">
              <path d="M3 8.5 6.5 12 13 4.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            {f}
          </li>
        ))}
      </ul>
      <a
        href={plan.cta.href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={`mt-8 w-full ${plan.highlight ? "btn-primary" : "btn-ghost"}`}
      >
        {plan.cta.label}
      </a>
      {plan.footnote && <p className="mt-4 text-center text-[12.5px] text-mute">{plan.footnote}</p>}
    </div>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */

export function Faq({
  items = FAQ,
  id = "faq",
  eyebrow = "Questions",
  title = "AI receptionist questions,",
  accent = "answered.",
  onOpen,
}: {
  items?: { q: string; a: string }[];
  id?: string;
  eyebrow?: string;
  title?: string;
  accent?: string;
  onOpen?: (q: string) => void;
}) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id={id} className="relative border-t border-line py-24 sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Reveal>
            <p className="eyebrow">{eyebrow}</p>
          </Reveal>
          <h2 className="h-section mt-6">
            <WordsRise text={title} /> <WordsRise text={accent} className="text-gradient" delay={0.25} />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-sm text-paper/60">
              If your question is not here, ask the assistant in the corner or message us on 
              <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="text-mint underline-offset-4 hover:underline">
                WhatsApp
              </a>
              .
            </p>
          </Reveal>
        </div>
        <ul className="min-w-0 divide-y divide-line border-y border-line">
          {items.map((f, i) => {
            const isOpen = open === i;
            return (
              <li key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a-${i}`}
                    onClick={() => {
                      setOpen(isOpen ? null : i);
                      if (!isOpen) onOpen?.(f.q);
                      if (!isOpen) window.dispatchEvent(new CustomEvent("calvo:faq", { detail: f.q }));
                    }}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left"
                  >
                    <span className={`text-[17px] font-medium transition sm:text-lg ${isOpen ? "text-mint" : "text-paper group-hover:text-mint"}`}>{f.q}</span>
                    <span className={`grid size-8 shrink-0 place-items-center rounded-full border transition duration-300 ${isOpen ? "rotate-45 border-mint bg-mint text-ink" : "border-line-2"}`}>
                      +
                    </span>
                  </button>
                </h3>
                {/* Answer stays in the HTML when closed so crawlers and FAQPage schema see it. */}
                <div
                  id={`${id}-a-${i}`}
                  className={`grid transition-[grid-template-rows,opacity] duration-400 ease-out ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-6 leading-relaxed text-paper/60">{f.a}</p>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── Contact / Book a demo ───────────────────────── */

export function BookDemo() {
  const [name, setName] = useState("");
  const [biz, setBiz] = useState("");
  const [type, setType] = useState("CPA / accounting firm");
  const promo = usePromoActive();
  const message = `Hi Calvo, I'd like to book a demo.\nName: ${name || "-"}\nBusiness: ${biz || "-"}\nType: ${type}${promo ? `\nOffer code: ${PROMO.code}` : ""}`;
  const href = `${SITE.whatsapp.href}?text=${encodeURIComponent(message)}`;

  return (
    <section id="book-a-demo" className="relative isolate overflow-hidden py-24 sm:py-36">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_60%_60%_at_50%_50%,black,transparent)]" />
        <div className="absolute top-1/2 left-1/2 size-[1000px] -translate-1/2 rounded-full bg-[radial-gradient(circle,rgba(62,132,107,0.35),transparent_60%)]" />
      </div>
      <div className="container-x grid gap-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
        <div>
          <Reveal>
            <p className="eyebrow">Next step</p>
          </Reveal>
          <h2 className="h-display mt-6 text-[clamp(3.2rem,8vw,7.5rem)]">
            <WordsRise text="See it answer" /> <WordsRise text="your phone." />
          </h2>
          <Reveal delay={0.2}>
            <p className="mt-6 max-w-lg text-lg text-paper/65">A short WhatsApp chat, a look at how your agent would handle your real callers, and a straight answer on whether Calvo fits.</p>
          </Reveal>
          <Reveal delay={0.3} className="mt-9 flex flex-wrap gap-3">
            <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="btn-primary">
              <WhatsAppIcon /> Message us on WhatsApp
            </a>
          </Reveal>
          <p className="mt-4 text-[13px] text-mute">
            WhatsApp: {SITE.whatsapp.label}. Email:{" "}
            <a href={`mailto:${SITE.email}`} className="text-mint hover:underline">{SITE.email}</a>.
          </p>
        </div>

        <Reveal delay={0.15} className="pane bg-ink-2/80 p-7 sm:p-9">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.dispatchEvent(new CustomEvent("calvo:demo_submit", { detail: type }));
              window.open(href, "_blank", "noopener,noreferrer");
            }}
          >
            <p className="mono-label text-paper/70">Request a demo on WhatsApp</p>
            <p className="mt-2 text-[14px] text-mute">Fill this in and we&apos;ll pick it up from your message. Nothing is stored on this site.</p>
            {promo && (
              <p className="mt-3 rounded-lg border border-amber/40 bg-amber/10 px-3 py-2 text-[13px] text-amber">
                Holiday offer: code {PROMO.code} is added to your message. {PROMO.terms}
              </p>
            )}
            <Field label="Your name" value={name} onChange={setName} placeholder="Jane Doe" autoComplete="name" />
            <Field label="Business name" value={biz} onChange={setBiz} placeholder="Doe & Partners CPA" autoComplete="organization" />
            <label className="mt-5 block">
              <span className="text-[13.5px] text-paper/70">Type of business</span>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="mt-2 w-full rounded-xl border border-line-2 bg-ink px-4 py-3 text-[15px] outline-none focus:border-mint"
              >
                {[...INDUSTRIES.map((i) => i.name), "Something else"].map((o) => (
                  <option key={o}>{o}</option>
                ))}
              </select>
            </label>
            <button type="submit" className="btn-primary mt-7 w-full">
              Send on WhatsApp
            </button>
          </form>
        </Reveal>
      </div>
    </section>
  );
}

function Field({ label, value, onChange, placeholder, autoComplete }: { label: string; value: string; onChange: (v: string) => void; placeholder: string; autoComplete: string }) {
  return (
    <label className="mt-5 block">
      <span className="text-[13.5px] text-paper/70">{label}</span>
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-xl border border-line-2 bg-ink px-4 py-3 text-[15px] outline-none placeholder:text-mute/60 focus:border-mint"
      />
    </label>
  );
}


/* ───────────────────────── Industries strip ───────────────────────── */

export function IndustriesGrid({ exclude, title = "Rebuilt around every business it answers for." }: { exclude?: string; title?: string }) {
  const list = INDUSTRIES.filter((i) => i.slug !== exclude);
  return (
    <section className="relative py-24 sm:py-28">
      <div className="container-x">
        <Reveal>
          <p className="eyebrow">{exclude ? "Calvo also answers for" : "Industries"}</p>
        </Reveal>
        <h2 className="h-section mt-6 max-w-3xl">
          <WordsRise text={title} />
        </h2>
        <div className={`mt-12 grid gap-4 sm:grid-cols-2 ${list.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
          {list.map((i) => (
            <Reveal key={i.slug}>
              <Link href={`/${i.slug}`} className="pane group flex h-full flex-col p-7 transition-colors duration-300 hover:border-mint/40">
                <h3 className="font-display text-2xl font-medium tracking-tight">{i.name}</h3>
                <p className="mt-3 text-[14.5px] leading-relaxed text-paper/60">{i.lede}</p>
                <span className="mt-auto pt-6 text-[14px] font-medium text-mint underline-offset-4 group-hover:underline">
                  Calvo for {i.short === "CPA firms" ? "CPA firms" : i.short.toLowerCase()}
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Holiday offer note ───────────────────────── */

export function PromoNote({ className = "" }: { className?: string }) {
  const promo = usePromoActive();
  if (!promo) return null;
  return (
    <div className={className}>
      <p className="inline-block max-w-xl rounded-2xl border border-amber/40 bg-amber/10 px-4 py-2 text-[13.5px] text-amber">
        <span className="font-medium">Holiday offer:</span> {PROMO.terms} Quote code <span className="font-mono font-medium">{PROMO.code}</span>.
      </p>
    </div>
  );
}
