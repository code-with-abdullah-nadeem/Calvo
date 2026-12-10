import Link from "next/link";

export default function NotFound() {
  return (
    <section className="container-x flex min-h-[80vh] flex-col items-start justify-center pt-32 pb-20">
      <p className="eyebrow">404 · Missed call</p>
      <h1 className="h-display mt-6 text-[clamp(3rem,9vw,8rem)]">
        This line <span className="text-gradient italic">doesn&apos;t exist.</span>
      </h1>
      <p className="mt-6 max-w-md text-lg text-paper/60">The page you were looking for isn&apos;t here. Calvo would have routed you — so here&apos;s the way home.</p>
      <Link href="/" className="btn-primary mt-9">Back to home →</Link>
    </section>
  );
}
