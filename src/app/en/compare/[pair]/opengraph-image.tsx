import { notFound } from "next/navigation";
import { categoryOf } from "@/content";
import { comparePairsEn, getPair } from "@/content/compare";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI · UX Dex side-by-side card";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return comparePairsEn.map((p) => ({ pair: p.slug }));
}

export default async function Image({ params }: { params: Promise<{ pair: string }> }) {
  const p = getPair((await params).pair, "en");
  if (!p) notFound();
  return ogCard({ eyebrow: `${categoryOf(p.a).nameEn} › Side by side`, title: `${p.a.nameEn} vs ${p.b.nameEn}`, subtitle: "The difference at a glance" });
}
