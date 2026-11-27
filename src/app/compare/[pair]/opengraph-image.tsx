import { notFound } from "next/navigation";
import { categoryOf } from "@/content";
import { comparePairs, getPair } from "@/content/compare";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI · UX Dex 나란히 비교 카드";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return comparePairs.map((p) => ({ pair: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ pair: string }> }) {
  const p = getPair((await params).pair);
  if (!p) notFound();
  return ogCard({
    eyebrow: `${categoryOf(p.a).nameKo} › 나란히 비교`,
    title: `${p.a.nameKo} vs ${p.b.nameKo}`,
    subtitle: `${p.a.nameEn} vs ${p.b.nameEn}`,
  });
}
