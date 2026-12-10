"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * GA4 measurement ID, taken from the live getcalvo.com (property 548256365 — owner to confirm).
 * Hits are only sent on getcalvo.com hosts, so localhost and *.vercel.app previews do not pollute reports.
 */
export const GA_ID = "G-8VK1GRS0MR";

type Gtag = (...args: unknown[]) => void;
/**
 * Queue-safe gtag: before gtag.js loads, calls are queued on dataLayer.
 * gtag.js only reads queued *Arguments* objects (not arrays), hence `arguments`.
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function gtag(..._args: unknown[]) {
  const w = window as unknown as { dataLayer: unknown[]; gtag?: Gtag };
  w.dataLayer = w.dataLayer || [];
  // eslint-disable-next-line prefer-rest-params
  w.dataLayer.push(arguments);
}

const VERTICALS: Record<string, string> = {
  "/for-cpa-firms": "cpa",
  "/for-restaurants": "restaurants",
  "/for-cafes": "cafes",
  "/for-businesses": "businesses",
};
const verticalOf = (path: string) => VERTICALS[path] ?? (path.startsWith("/blog/cpa") ? "cpa" : "none");

export function track(event: string, extra: Record<string, unknown> = {}) {
  const page_path = window.location.pathname;
  gtag("event", event, { page_path, vertical: verticalOf(page_path), ...extra });
}

/** Classify a clicked link into one of the CTA events. */
function ctaEvent(a: HTMLAnchorElement): string | null {
  const href = a.getAttribute("href") || "";
  const text = (a.textContent || "").toLowerCase();
  if (href.startsWith("tel:")) return "cta_click_call";
  if (href.includes("wa.me/")) return "cta_click_whatsapp";
  if (href.includes("agents.getcalvo.com")) return "cta_click_sign_in";
  if (href.includes("#book-a-demo")) return text.includes("pilot") ? "cta_click_start_pilot" : "cta_click_book_demo";
  return null;
}

export function Analytics() {
  const pathname = usePathname();

  // page_view on first load and on every client-side navigation
  useEffect(() => {
    gtag("event", "page_view", {
      page_path: pathname,
      page_location: window.location.href,
      page_title: document.title,
      vertical: verticalOf(pathname),
    });
  }, [pathname]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a) return;
      const ev = ctaEvent(a as HTMLAnchorElement);
      if (ev) track(ev, { link_text: (a.textContent || "").trim().slice(0, 80) });
    };
    const onFaq = (e: Event) => track("faq_expand", { question: (e as CustomEvent<string>).detail });
    const onDemo = (e: Event) => track("demo_form_submit", { business_type: (e as CustomEvent<string>).detail });
    document.addEventListener("click", onClick, { capture: true });
    window.addEventListener("calvo:faq", onFaq);
    window.addEventListener("calvo:demo_submit", onDemo);
    return () => {
      document.removeEventListener("click", onClick, { capture: true });
      window.removeEventListener("calvo:faq", onFaq);
      window.removeEventListener("calvo:demo_submit", onDemo);
    };
  }, []);

  return (
    <>
      <Script id="ga4-init" strategy="afterInteractive">
        {`if(!/(^|\\.)getcalvo\\.com$/.test(location.hostname)){window['ga-disable-${GA_ID}']=true;}window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config','${GA_ID}',{send_page_view:false});`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="lazyOnload" />
    </>
  );
}
