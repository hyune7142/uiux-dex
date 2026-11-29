import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI · UX 용어 사전 — 만져 보고 AI에게 정확히 말하기 | UI · UX Dex";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "UI · UX 용어 사전", title: "헷갈리는 UI · UX 용어, 만져 보고 정확하게", subtitle: "컴포넌트 · 레이아웃 · 모션 · UX 원리 · 스타일(색 · 타이포 · 간격)" });
}
