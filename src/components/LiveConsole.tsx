"use client";

import { AnimatePresence, m, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { Line } from "@/lib/site";

const STAGES = ["Answering", "Qualifying", "Routing", "Logged"] as const;
const STAGE_COLOR: Record<(typeof STAGES)[number], string> = {
  Answering: "bg-mint",
  Qualifying: "bg-amber",
  Routing: "bg-mint-2",
  Logged: "bg-mute",
};

function fmt(s: number) {
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`;
}

export function Waveform({ active = true, bars = 42, className = "" }: { active?: boolean; bars?: number; className?: string }) {
  return (
    <div className={`flex h-10 items-center gap-[3px] ${className}`} aria-hidden="true">
      {Array.from({ length: bars }).map((_, i) => {
        const env = Math.round(Math.sin((i / bars) * Math.PI) * 100) / 100;
        return (
          <span
            key={i}
            className="wave-bar h-full w-[3px] rounded-full bg-gradient-to-t from-forest to-mint-2"
            style={{
              opacity: Math.round((0.35 + env * 0.65) * 100) / 100,
              animationDelay: `${-((i * 137) % 900)}ms`,
              animationDuration: `${700 + ((i * 53) % 500)}ms`,
              animationPlayState: active ? "running" : "paused",
              ["--amp" as string]: String(Math.round((0.25 + env * 0.75) * 100) / 100),
            }}
          />
        );
      })}
    </div>
  );
}

export function LiveConsole({
  transcript,
  callLabel = "First-time caller",
  calls = 4,
}: {
  transcript: Line[];
  callLabel?: string;
  calls?: number;
}) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(reduce ? transcript.length : 0);
  const [typed, setTyped] = useState("");
  const [lines, setLines] = useState([12, 64, 141, 227]);
  const [stageOffset, setStageOffset] = useState(0);
  const boxRef = useRef<HTMLOListElement>(null);

  // clocks tick + stages rotate
  useEffect(() => {
    if (reduce) return;
    const id = setInterval(() => setLines((l) => l.map((s) => s + 1)), 1000);
    const st = setInterval(() => setStageOffset((o) => o + 1), 3200);
    return () => {
      clearInterval(id);
      clearInterval(st);
    };
  }, [reduce]);

  // typing transcript, looping
  useEffect(() => {
    if (reduce) return;
    let cancelled = false;
    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    (async () => {
      while (!cancelled) {
        for (let i = 0; i < transcript.length; i++) {
          if (cancelled) return;
          setShown(i);
          const text = transcript[i].text;
          for (let c = 1; c <= text.length; c++) {
            if (cancelled) return;
            setTyped(text.slice(0, c));
            await sleep(transcript[i].who === "Calvo" ? 18 : 26);
          }
          setShown(i + 1);
          setTyped("");
          await sleep(900);
        }
        await sleep(2600);
        setShown(0);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [transcript, reduce]);

  useEffect(() => {
    boxRef.current?.scrollTo({ top: boxRef.current.scrollHeight, behavior: "smooth" });
  }, [shown, typed]);

  const speaking = !reduce && shown < transcript.length ? transcript[shown]?.who : null;

  return (
    <div className="pane @container relative overflow-hidden bg-ink-2/80 text-left">
      {/* header bar */}
      <div className="flex items-center justify-between border-b border-line px-5 py-3.5">
        <div className="flex items-center gap-2.5">
          <span className="flex gap-1.5">
            <span className="size-2.5 rounded-full bg-white/10" />
            <span className="size-2.5 rounded-full bg-white/10" />
            <span className="size-2.5 rounded-full bg-white/10" />
          </span>
          <span className="mono-label ml-2 text-paper/70">Calvo dashboard</span>
        </div>
        <span className="mono-label rounded-full border border-line px-2.5 py-1">Example view</span>
      </div>

      <div className="grid gap-0 @[600px]:grid-cols-[1fr_1.15fr]">
        {/* calls */}
        <div className="border-b border-line p-5 @[600px]:border-r @[600px]:border-b-0">
          <div className="flex items-end justify-between">
            <div>
              <p className="mono-label">Calls in progress</p>
              <p className="mt-1 font-display text-5xl font-medium tracking-tight">{calls}</p>
            </div>
            <span className="mono-label max-w-[9rem] text-right text-[9px] text-mute/70">Illustrative — not live data</span>
          </div>
          <ul className="mt-5 space-y-2">
            {lines.slice(0, 4).map((secs, i) => {
              const stage = STAGES[(i + stageOffset) % STAGES.length];
              return (
                <li key={i} className="flex items-center justify-between rounded-lg border border-line bg-white/[0.02] px-3 py-2.5">
                  <span className="flex items-center gap-3">
                    <span className="relative flex size-2">
                      {stage === "Answering" && <span className="absolute inset-0 animate-ping rounded-full bg-mint/70" />}
                      <span className={`relative size-2 rounded-full ${STAGE_COLOR[stage]}`} />
                    </span>
                    <span className="mono-label text-paper/50">Line {i + 1}</span>
                  </span>
                  <AnimatePresence mode="wait" initial={false}>
                    <m.span
                      key={stage}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      className="text-[13px] text-paper/90"
                    >
                      {stage}
                    </m.span>
                  </AnimatePresence>
                  <span className="font-mono text-[12px] text-mute tabular-nums">{fmt(secs)}</span>
                </li>
              );
            })}
          </ul>
          <div className="mt-5 rounded-lg border border-line bg-white/[0.02] px-3 py-2">
            <div className="flex items-center justify-between">
              <span className="mono-label">Line 1 audio</span>
              <span className="mono-label text-mint">{speaking ? `${speaking} speaking` : "Listening"}</span>
            </div>
            <Waveform active={!!speaking} className="mt-1" />
          </div>
        </div>

        {/* transcript */}
        <div className="flex flex-col p-5">
          <div className="flex items-center justify-between">
            <p className="mono-label text-paper/70">Live transcript</p>
            <p className="mono-label text-right">{callLabel}</p>
          </div>
          <ol ref={boxRef} className="mt-4 flex h-[240px] flex-col justify-end gap-3 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_18%)] @[600px]:h-[300px]" aria-label="Example call transcript">
            {transcript.map((l, i) => {
              const visible = i < shown || (i === shown && typed);
              if (!visible) return null;
              const text = i < shown ? l.text : typed;
              const isCalvo = l.who === "Calvo";
              return (
                <m.li
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex flex-col ${isCalvo ? "items-end" : "items-start"}`}
                >
                  <span className={`mono-label mb-1 ${isCalvo ? "text-mint" : ""}`}>{l.who}</span>
                  <span
                    className={`max-w-[92%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-snug ${
                      isCalvo ? "rounded-tr-sm bg-mint/15 text-paper ring-1 ring-mint/25" : "rounded-tl-sm bg-white/[0.05] text-paper/85"
                    }`}
                  >
                    {text}
                    {i === shown && <span className="ml-0.5 inline-block h-3.5 w-[2px] translate-y-0.5 animate-blink bg-mint" />}
                  </span>
                </m.li>
              );
            })}
          </ol>
        </div>
      </div>
    </div>
  );
}
