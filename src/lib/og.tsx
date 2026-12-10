import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/** Branded share image used by every template. No photos, only type and the logo mark. */
export function ogImage({ eyebrow, title, footer }: { eyebrow: string; title: string; footer: string[] }) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          background: "radial-gradient(circle at 85% 10%, #1f4a3b 0%, #07090b 55%)",
          color: "#f4f3ee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg viewBox="0 0 100 100" width="56" height="56">
            <path d="M52.4 0.058A50 50 0 1 0 99.806 45.6L79.473 45.6A29.8 29.8 0 1 1 52.4 20.297Z" fill="#f4f3ee" />
            <rect x="66.4" y="1.4" width="29.8" height="29.8" fill="#87b09e" />
          </svg>
          <div style={{ fontSize: 44, fontWeight: 700, letterSpacing: -2 }}>calvo</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, color: "#87b09e", letterSpacing: 4, textTransform: "uppercase" }}>{eyebrow}</div>
          <div style={{ fontSize: title.length > 60 ? 64 : 76, fontWeight: 700, letterSpacing: -3, lineHeight: 1.04, marginTop: 18, maxWidth: 1000 }}>{title}</div>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 26, color: "#8b9298" }}>
          {footer.map((f) => (
            <span key={f}>{f}</span>
          ))}
        </div>
      </div>
    ),
    ogSize,
  );
}
