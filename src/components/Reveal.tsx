"use client";


/**
 * Section wrapper. Content is always visible: no scroll-triggered fade-in, so text can
 * never be left hidden when a scroll trigger fails to fire (and crawlers see everything).
 * The page keeps one deliberate motion moment: the hero and its live call console.
 */
export function Reveal({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section" | "span";
}) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}

/** Headline text. Rendered as plain text (no per-word clipping masks that cut off descenders). */
export function WordsRise({ text, className }: { text: string; className?: string; delay?: number }) {
  return <span className={className}>{text}</span>;
}

/** A result figure. Always shows its final value (no count-up that can stall mid-way). */
export function CountUp({
  to,
  suffix = "",
  prefix = "",
  className,
}: {
  to: number;
  from?: number;
  suffix?: string;
  prefix?: string;
  duration?: number;
  className?: string;
}) {
  return <span className={className}>{`${prefix}${to}${suffix}`}</span>;
}
