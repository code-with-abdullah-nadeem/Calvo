import { ogImage, ogSize } from "@/lib/og";
import { INDUSTRIES } from "@/lib/site";

export const alt = "Calvo AI receptionist";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return INDUSTRIES.map((i) => ({ industry: i.slug }));
}

export default async function Image({ params }: { params: Promise<{ industry: string }> }) {
  const { industry } = await params;
  const i = INDUSTRIES.find((x) => x.slug === industry) ?? INDUSTRIES[0];
  return ogImage({ eyebrow: i.eyebrow, title: `${i.title} ${i.titleAccent}`, footer: ["Calvo", "www.getcalvo.com"] });
}
