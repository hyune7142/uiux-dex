import { comparePairs } from "@/content/compare";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI · UX Dex 나란히 비교 카드";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "UI · UX 용어 사전", title: "나란히 비교", subtitle: `헷갈리는 용어 ${comparePairs.length}쌍` });
}
