"use client";

import { AnimatePresence, m } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { FAQ, SITE } from "@/lib/site";
import { LogoMark } from "./Logo";

type Msg = { from: "bot" | "me"; text: string };

const STOP = new Set(["the", "a", "an", "is", "it", "to", "of", "and", "or", "i", "my", "do", "does", "can", "what", "how", "you", "your", "for", "in", "on", "with", "me", "are", "be", "if", "will", "there", "this", "that"]);

function tokens(s: string) {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9$ ]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w))
    .map((w) => w.replace(/(ing|es|s)$/, ""));
}

function answer(q: string): string {
  const qt = tokens(q);
  if (/price|cost|how much|\$|plan|cheap|expensive/i.test(q) && !/manag|differ|why/i.test(q)) return FAQ[1].a;
  let best = -1;
  let score = 0;
  FAQ.forEach((f, i) => {
    const ft = new Set(tokens(f.q + " " + f.a.slice(0, 160)));
    const s = qt.reduce((acc, w) => acc + (ft.has(w) ? 1 : 0), 0);
    if (s > score) {
      score = s;
      best = i;
    }
  });
  if (best >= 0 && score >= 1) return FAQ[best].a;
  return `I'm not sure about that one. The quickest way to a straight answer is a call: ${SITE.phone.label}, or WhatsApp ${SITE.whatsapp.label}.`;
}

export function Assistant() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [msgs, setMsgs] = useState<Msg[]>([
    { from: "bot", text: "Ask me anything about pricing, what's included, or whether Calvo fits your business. For anything about a live account I'll put you in touch with someone." },
  ]);
  const [typing, setTyping] = useState(false);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    box.current?.scrollTo({ top: box.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  function ask(q: string) {
    if (!q.trim()) return;
    setMsgs((m) => [...m, { from: "me", text: q }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: answer(q) }]);
    }, 650);
  }

  return (
    <div className="fixed right-4 bottom-4 z-[70] sm:right-6 sm:bottom-6">
      <AnimatePresence>
        {open && (
          <m.div
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.96 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pane absolute right-0 bottom-16 flex h-[min(560px,75vh)] w-[min(380px,calc(100vw-2rem))] origin-bottom-right flex-col overflow-hidden bg-ink-2/95"
            role="dialog"
            aria-label="Calvo assistant"
          >
            <div className="flex items-center justify-between border-b border-line px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-full bg-mint/15 text-paper">
                  <LogoMark className="size-5" />
                </span>
                <div>
                  <p className="text-[14.5px] font-medium">Calvo</p>
                  <p className="text-[12px] text-mute">Pricing and product questions</p>
                </div>
              </div>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="grid size-8 place-items-center rounded-full border border-line-2 text-paper/70 hover:text-paper">
                ×
              </button>
            </div>
            <div ref={box} className="flex-1 space-y-3 overflow-y-auto px-5 py-5" aria-live="polite">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.from === "me" ? "justify-end" : ""}`}>
                  <p
                    className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13.5px] leading-relaxed ${
                      m.from === "me" ? "rounded-br-sm bg-mint text-ink" : "rounded-bl-sm bg-white/[0.06] text-paper/85"
                    }`}
                  >
                    {m.text}
                  </p>
                </div>
              ))}
              {typing && (
                <div className="flex gap-1 rounded-2xl rounded-bl-sm bg-white/[0.06] px-4 py-3.5 w-fit">
                  {[0, 1, 2].map((d) => (
                    <m.span key={d} className="size-1.5 rounded-full bg-mint" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ repeat: Infinity, duration: 1, delay: d * 0.15 }} />
                  ))}
                </div>
              )}
              {msgs.length === 1 && (
                <ul className="space-y-2 pt-2">
                  {FAQ.slice(0, 3).map((f) => (
                    <li key={f.q}>
                      <button type="button" onClick={() => ask(f.q)} className="w-full rounded-xl border border-line-2 px-3.5 py-2.5 text-left text-[13px] text-paper/80 transition hover:border-mint/50 hover:text-paper">
                        {f.q}
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <form
              onSubmit={(e) => {
                e.preventDefault();
                ask(input);
              }}
              className="flex gap-2 border-t border-line p-3"
            >
              <label htmlFor="assistant-q" className="sr-only">
                Your question
              </label>
              <input
                id="assistant-q"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about pricing…"
                className="flex-1 rounded-full border border-line-2 bg-ink px-4 py-2.5 text-[14px] outline-none placeholder:text-mute/70 focus:border-mint"
              />
              <button type="submit" className="rounded-full bg-mint px-4 text-[14px] font-medium text-ink">
                Ask
              </button>
            </form>
          </m.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-label={open ? "Close questions" : "Questions? Ask the Calvo assistant"}
        className="group flex items-center gap-2.5 rounded-full border border-mint/30 bg-ink-2/90 p-2 sm:pr-5 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.9)] backdrop-blur-xl transition hover:border-mint/60"
      >
        <span className="relative grid size-9 place-items-center rounded-full bg-mint text-ink">
          <span className="absolute inset-0 animate-ping rounded-full bg-mint/40 [animation-duration:2.5s]" />
          <svg viewBox="0 0 24 24" className="relative size-4" aria-hidden="true">
            <path d="M4 5h16v11H9l-5 4V5Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
          </svg>
        </span>
        <span className="hidden text-[14px] font-medium sm:inline">{open ? "Close" : "Questions?"}</span>
      </button>
    </div>
  );
}
