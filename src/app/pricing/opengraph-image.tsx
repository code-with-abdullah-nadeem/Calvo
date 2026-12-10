import { ogImage, ogSize } from "@/lib/og";

export const alt = "Calvo pricing — self-configure and managed AI receptionist plans";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "Pricing",
    title: "AI receptionist pricing, plan by plan.",
    footer: ["Self-configure from $100/month", "Managed from $1,000/month"],
  });
}
