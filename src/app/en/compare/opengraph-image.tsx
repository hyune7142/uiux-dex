import { comparePairsEn } from "@/content/compare";
import { dict } from "@/lib/dict";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI · UX Dex side-by-side card";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return ogCard({ eyebrow: "UI & UX Glossary", title: dict("en").compare.title, subtitle: dict("en").compare.pairs(comparePairsEn.length) });
}
