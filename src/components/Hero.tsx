"use client";

import Link from "next/link";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { LiveConsole } from "./LiveConsole";
import type { Line } from "@/lib/site";

export function Hero({
  eyebrow,
  title,
  accent,
  lede,
  transcript,
  callLabel,
  calls = 4,
  secondaryHref = "#how-it-works",
}: {
  eyebrow: string;
  title: string;
  accent: string;
  lede: string;
  transcript: Line[];
  callLabel?: string;
  calls?: number;
  secondaryHref?: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const yConsole = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 120]);
  const rot = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 6]);
  const glow = useTransform(scrollYProgress, [0, 1], [1, 0.2]);

  return (
    <section ref={ref} className="relative isolate overflow-hidden pt-32 pb-20 sm:pt-40 lg:pb-28">
      {/* background */}
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="grid-bg absolute inset-0 [mask-image:radial-gradient(ellipse_70%_60%_at_60%_30%,black,transparent)]" />
        <motion.div
          style={{ opacity: glow }}
          className="absolute top-[-20%] right-[-10%] size-[900px] rounded-full bg-[radial-gradient(circle,rgba(62,132,107,0.35),transparent_62%)] blur-2xl"
        />
        <div className="absolute top-[8%] right-[18%] hidden lg:block">
          {[0, 0.8, 1.6].map((d) => (
            <span
              key={d}
              className="absolute top-1/2 left-1/2 size-[520px] -translate-1/2 animate-pulse-ring rounded-full border border-mint/25"
              style={{ animationDelay: `${d}s` }}
            />
          ))}
        </div>
      </div>

      <div className="container-x grid items-center gap-14 xl:grid-cols-[0.9fr_1.1fr] xl:gap-12">
        <div>
          <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="eyebrow">
            {eyebrow}
          </motion.p>
          <h1 className="h-display mt-6 text-[clamp(3rem,6.2vw,5.6rem)]">
            <CssWords text={title} />{" "}
            <CssWords text={accent} className="text-gradient italic" start={title.split(" ").length} />
          </h1>
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-7 max-w-xl text-[clamp(1.05rem,1.4vw,1.2rem)] leading-relaxed text-paper/65"
          >
            {lede}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.75 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Link href="#book-a-demo" className="btn-primary group">
              Book a demo
              <span className="transition group-hover:translate-x-0.5">→</span>
            </Link>
            <Link href={secondaryHref} className="btn-ghost">
              See how it works
            </Link>
          </motion.div>
          <motion.dl
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1 }}
            className="mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-line pt-6"
          >
            {[
              ["24/7", "Coverage"],
              ["1st ring", "Every call"],
              ["0", "Phone trees"],
            ].map(([k, v]) => (
              <div key={v}>
                <dt className="mono-label">{v}</dt>
                <dd className="mt-1 font-display text-2xl tracking-tight">{k}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40, rotateX: 12 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{ duration: 1.2, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          style={{ y: yConsole, rotateX: rot, transformPerspective: 1400 }}
          className="relative"
        >
          <div aria-hidden="true" className="absolute -inset-6 -z-10 rounded-[32px] bg-gradient-to-br from-mint/20 via-transparent to-forest/20 blur-2xl" />
          <LiveConsole transcript={transcript} callLabel={callLabel} calls={calls} />
        </motion.div>
      </div>

      <div className="container-x mt-16 hidden items-center gap-3 lg:flex" aria-hidden="true">
        <span className="h-10 w-px overflow-hidden bg-line">
          <motion.span className="block h-1/2 w-px bg-mint" animate={{ y: ["-100%", "200%"] }} transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }} />
        </span>
        <span className="mono-label">Scroll</span>
      </div>
    </section>
  );
}

/** Headline words that rise with CSS only, so the h1 paints before hydration. */
function CssWords({ text, className = "", start = 0 }: { text: string; className?: string; start?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.08em] align-bottom">
          <span className="hero-word inline-block" style={{ animationDelay: `${(start + i) * 60}ms` }}>
            {w}
            {i < words.length - 1 ? " " : ""}
          </span>
        </span>
      ))}
    </span>
  );
}
