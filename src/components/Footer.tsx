import Link from "next/link";
import { Logo } from "./Logo";
import { INDUSTRIES, NAV, SITE } from "@/lib/site";

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-ink">
      <div className="container-x grid gap-12 pt-20 pb-10 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo />
          <p className="mt-5 max-w-xs text-[15px] leading-relaxed text-mute">{SITE.tagline}</p>
          <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-line px-3 py-1.5">
            <span className="relative flex size-2">
              <span className="absolute inset-0 animate-ping rounded-full bg-mint/60" />
              <span className="relative size-2 rounded-full bg-mint" />
            </span>
            <span className="mono-label">Answering 24/7</span>
          </div>
        </div>
        <FooterCol title="Solutions" links={INDUSTRIES.map((i) => ({ label: `AI receptionist for ${i.short === "CPA firms" ? "CPA firms" : i.short.toLowerCase()}`, href: `/${i.slug}` }))} />
        <FooterCol title="Company" links={NAV} />
        <FooterCol
          title="Legal"
          small
          links={[
            { label: "Privacy policy", href: "/privacy" },
            { label: "Terms of service", href: "/terms" },
          ]}
        />
        <div className="md:col-span-2">
          <h2 className="mono-label mb-4">Get in touch</h2>
          <a href={`mailto:${SITE.email}`} className="mb-3 block text-[15px] hover:text-mint">
            {SITE.email}
          </a>
          <a href={SITE.whatsapp.href} className="block text-[15px] tabular-nums hover:text-mint" target="_blank" rel="noopener noreferrer">
            {SITE.whatsapp.label}
          </a>
          <span className="text-[12px] text-mute">WhatsApp messages only</span>
          <a href={SITE.profiles.linkedin} className="mt-3 block text-[15px] hover:text-mint" target="_blank" rel="noopener noreferrer me">
            LinkedIn
          </a>
          <span className="text-[12px] text-mute">Calvo on LinkedIn</span>
        </div>
      </div>

      <div aria-hidden="true" className="pointer-events-none select-none container-x">
        <div className="h-display -mb-[0.2em] text-center text-[clamp(6rem,27vw,26rem)] leading-none font-semibold text-transparent [-webkit-text-stroke:1px_rgba(135,176,158,0.22)]">
          calvo
        </div>
      </div>

      <div className="container-x flex flex-col gap-3 border-t border-line py-6 text-[13px] text-mute sm:flex-row sm:items-center sm:justify-between">
        <p>
          © 2026 Calvo. All rights reserved.
        </p>
        <a href="#main" className="hover:text-paper">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}

function FooterCol({ title, links, small = false }: { title: string; links: { label: string; href: string }[]; small?: boolean }) {
  return (
    <div className="md:col-span-2">
      <h2 className="mono-label mb-4">{title}</h2>
      <ul className="space-y-2.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className={`transition hover:text-mint ${small ? "text-[13px] text-mute" : "text-[14.5px] text-paper/75"}`}>
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
