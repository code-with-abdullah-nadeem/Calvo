"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, m } from "motion/react";
import { Logo } from "./Logo";
import { WhatsAppIcon } from "./WhatsAppIcon";
import { INDUSTRIES, NAV, SITE } from "@/lib/site";
import { PROMO, usePromoActive } from "@/lib/promo";

const LINKS = NAV;

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [ind, setInd] = useState(false);
  const promo = usePromoActive();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {promo && (
        <Link
          href="/pricing"
          className="block bg-amber px-4 py-2 text-center text-[13px] font-medium text-ink transition hover:bg-amber/90"
        >
          Holiday offer: {PROMO.percent}% off your first month on any plan, until {PROMO.endLabel}. Code {PROMO.code} →
        </Link>
      )}
      <div className="container-x pt-3">
        <div
          className={`flex items-center justify-between gap-4 rounded-full border px-3 py-2 pl-5 transition-all duration-500 ${
            scrolled ? "border-line bg-ink/85 backdrop-blur-xl shadow-[0_20px_60px_-30px_rgba(0,0,0,0.9)]" : "border-transparent"
          }`}
        >
          <Link href="/" aria-label="Calvo — home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden items-center gap-0.5 xl:flex">
            {LINKS.map((n) => (
              <Link key={n.href} href={n.href} className="rounded-full px-3.5 py-2 text-[14px] whitespace-nowrap text-paper/70 transition hover:bg-white/5 hover:text-paper">
                {n.label}
              </Link>
            ))}
            <div className="relative" onMouseEnter={() => setInd(true)} onMouseLeave={() => setInd(false)}>
              <button
                type="button"
                aria-expanded={ind}
                onClick={() => setInd((v) => !v)}
                className="flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[14px] text-paper/70 transition hover:bg-white/5 hover:text-paper"
              >
                Solutions
                <svg viewBox="0 0 12 12" className={`size-3 transition ${ind ? "rotate-180" : ""}`} aria-hidden="true">
                  <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.4" />
                </svg>
              </button>
              {/* Always in the HTML so the solution pages are linked from every page; shown on hover/click. */}
              <div
                className={`absolute top-full left-1/2 w-[340px] -translate-x-1/2 pt-3 transition duration-200 ${
                  ind ? "visible translate-y-0 opacity-100" : "invisible translate-y-2 opacity-0"
                }`}
              >
                <ul className="pane overflow-hidden bg-ink-2/95 p-2">
                  {INDUSTRIES.map((i) => (
                    <li key={i.slug}>
                      <Link
                        href={`/${i.slug}`}
                        onClick={() => setInd(false)}
                        className="group flex items-center justify-between rounded-xl px-4 py-3 transition hover:bg-white/5"
                      >
                        <span>
                          <span className="text-[14.5px]">{i.name}</span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </nav>

          <div className="flex items-center gap-2">
            <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="hidden items-center gap-2 rounded-full px-3 py-2 text-[14px] whitespace-nowrap text-paper/80 transition hover:text-mint md:inline-flex">
              <WhatsAppIcon /> WhatsApp us
            </a>
            <Link href="/#book-a-demo" className="btn-primary hidden px-5 py-2.5 text-[14px] whitespace-nowrap sm:inline-flex">
              Book a demo
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className="grid size-11 place-items-center rounded-full border border-line-2 xl:hidden"
            >
              <span className="flex w-4 flex-col gap-1.5">
                <span className="h-px bg-paper" />
                <span className="h-px bg-paper" />
              </span>
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <m.div
            initial={{ clipPath: "circle(0% at 100% 0%)" }}
            animate={{ clipPath: "circle(150% at 100% 0%)" }}
            exit={{ clipPath: "circle(0% at 100% 0%)" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-[60] flex flex-col bg-ink-2 xl:hidden"
          >
            <div className="container-x flex items-center justify-between pt-5">
              <Link href="/" onClick={() => setOpen(false)} aria-label="Calvo — home">
                <Logo />
              </Link>
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="grid size-11 place-items-center rounded-full border border-line-2 text-xl"
              >
                ×
              </button>
            </div>
            <nav className="container-x mt-10 flex flex-1 flex-col gap-1 overflow-y-auto pb-10">
              {LINKS.map((n, i) => (
                <m.div key={n.href} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.05 }}>
                  <Link href={n.href} onClick={() => setOpen(false)} className="block py-2 font-display text-4xl tracking-tight">
                    {n.label}
                  </Link>
                </m.div>
              ))}
              <p className="mono-label mt-8 mb-2">Solutions</p>
              {INDUSTRIES.map((i) => (
                <Link key={i.slug} href={`/${i.slug}`} onClick={() => setOpen(false)} className="py-2 text-lg text-paper/80">
                  {i.name}
                </Link>
              ))}
              <div className="mt-auto flex flex-col gap-3 pt-10">
                <a href={SITE.whatsapp.href} target="_blank" rel="noopener noreferrer" className="btn-ghost">
                  <WhatsAppIcon /> WhatsApp {SITE.whatsapp.label}
                </a>
                <Link href="/#book-a-demo" onClick={() => setOpen(false)} className="btn-primary">
                  Book a demo
                </Link>
              </div>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </header>
  );
}
