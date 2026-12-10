export function LogoMark({ className = "size-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" focusable="false">
      <path d="M52.4 0.058A50 50 0 1 0 99.806 45.6L79.473 45.6A29.8 29.8 0 1 1 52.4 20.297Z" fill="currentColor" />
      <rect x="66.4" y="1.4" width="29.8" height="29.8" fill="#3e846b" />
    </svg>
  );
}

export function Logo() {
  return (
    <span className="inline-flex items-center gap-2.5 text-paper">
      <LogoMark />
      <span className="font-display text-[22px] font-semibold tracking-[-0.04em]">calvo</span>
    </span>
  );
}
