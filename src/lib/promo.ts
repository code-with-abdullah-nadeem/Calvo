"use client";

import { useSyncExternalStore } from "react";

/**
 * Holiday offer. Shown only in the browser, and only before `endsAt`, so it switches itself off
 * without a redeploy. Server HTML, JSON-LD and llms.txt keep the standard prices: crawlers and
 * AI answers never quote a discount after it has ended.
 *
 * Ends 11:59 pm Pacific on 27 December 2026 (07:59 UTC on the 28th).
 * To change or end it early, edit this object and push.
 */
export const PROMO = {
  code: "HOLIDAY10",
  percent: 10,
  endsAt: Date.parse("2026-12-28T07:59:59Z"),
  endLabel: "December 27",
  /** What the discount applies to. Shown under every discounted price. */
  terms: "10% off your first month on any plan when you sign up by December 27.",
};

export const promoPrice = (price: number) => Math.round(price * (1 - PROMO.percent / 100));

const isActive = () => Date.now() < PROMO.endsAt;

/** Wakes subscribers once, when the offer ends (setTimeout caps at ~24.8 days; the offer is shorter). */
function subscribe(onChange: () => void) {
  const left = PROMO.endsAt - Date.now();
  if (left <= 0) return () => {};
  const t = window.setTimeout(onChange, Math.min(left, 2_000_000_000));
  return () => window.clearTimeout(t);
}

/** True only in the browser while the offer runs (false in server HTML); re-renders when it ends. */
export function usePromoActive() {
  return useSyncExternalStore(subscribe, isActive, () => false);
}
