import { ogImage, ogSize } from "@/lib/og";

export const alt = "Calvo — AI receptionist custom-trained per business";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogImage({
    eyebrow: "AI receptionist, answering 24/7",
    title: "An AI receptionist that answers the way your business does.",
    footer: ["Answers, qualifies and routes every call", "www.getcalvo.com"],
  });
}
