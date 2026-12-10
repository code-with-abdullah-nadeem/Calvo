import { ogSize } from "@/lib/og";
import { verticalImage } from "@/components/vertical/verticalImage";

export const alt = "Calvo AI receptionist";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return verticalImage("for-restaurants");
}
