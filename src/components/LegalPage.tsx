import { SITE } from "@/lib/site";

export type LegalSection = { h: string; p: string[] };

export function LegalPage({ title, intro, sections }: { title: string; intro: string; sections: LegalSection[] }) {
  const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  return (
    <article className="relative pt-36 pb-24">
      <div aria-hidden="true" className="grid-bg absolute inset-x-0 top-0 -z-10 h-[500px] [mask-image:linear-gradient(black,transparent)]" />
      <div className="container-x">
        <p className="eyebrow">Legal</p>
        <h1 className="h-display mt-6 text-[clamp(3rem,7vw,6rem)]">{title}</h1>
        <p className="mono-label mt-6">Last updated · 2 August 2026</p>
        <div className="mt-14 grid gap-14 lg:grid-cols-[260px_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <ul className="sticky top-32 space-y-2 border-l border-line">
              {sections.map((s) => (
                <li key={s.h}>
                  <a href={`#${slug(s.h)}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-[14px] text-mute transition hover:border-mint hover:text-paper">
                    {s.h}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="max-w-3xl">
            <p className="text-xl leading-relaxed text-paper/80">{intro}</p>
            {sections.map((s) => (
              <section key={s.h} id={slug(s.h)} className="mt-12 border-t border-line pt-8">
                <h2 className="font-display text-2xl font-medium tracking-tight">{s.h}</h2>
                {s.p.map((t, i) => (
                  <p key={i} className="mt-4 leading-relaxed text-paper/65">
                    {t}
                  </p>
                ))}
              </section>
            ))}
            <section className="mt-12 border-t border-line pt-8">
              <h2 className="font-display text-2xl font-medium tracking-tight">Questions</h2>
              <p className="mt-4 text-paper/65">
                Reach us on either of these and we will answer.{" "}
                <a href={SITE.phone.href} className="text-mint hover:underline">
                  {SITE.phone.label}
                </a>{" "}
                or{" "}
                <a href={SITE.whatsapp.href} className="text-mint hover:underline" target="_blank" rel="noopener noreferrer">
                  WhatsApp {SITE.whatsapp.label}
                </a>
                .
              </p>
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
