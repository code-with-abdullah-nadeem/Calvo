import { ogImage } from "@/lib/og";
import { INDUSTRIES } from "@/lib/site";

export function verticalImage(slug: string) {
  const i = INDUSTRIES.find((x) => x.slug === slug) ?? INDUSTRIES[0];
  return ogImage({ eyebrow: i.eyebrow, title: `${i.title} ${i.titleAccent}`, footer: ["Calvo", "www.getcalvo.com"] });
}
