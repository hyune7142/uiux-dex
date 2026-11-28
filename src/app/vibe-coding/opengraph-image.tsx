import { vibeGroups } from "@/content/vibe-coding";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI · UX Dex 바이브 코딩 UI 용어 카드";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  const n = vibeGroups.flatMap((g) => g.slugs).length;
  return ogCard({ eyebrow: "UI · UX 용어 사전", title: `바이브 코딩 UI 용어 ${n}개`, subtitle: "AI에게 화면을 정확히 말하는 법" });
}
