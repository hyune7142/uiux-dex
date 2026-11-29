import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComparePairView } from "@/components/ComparePairView";
import { comparePairs, comparePath, getPair, pairDescriptionSource } from "@/content/compare";
import { alternatesFor, baseOpenGraph, ogImages, shortDescription, twitterCard } from "@/lib/seo";

export function generateStaticParams() {
  return comparePairs.map((p) => ({ pair: p.slug }));
}

async function load(params: PageProps<"/compare/[pair]">["params"]) {
  const p = getPair((await params).pair);
  if (!p) notFound();
  return p;
}

export async function generateMetadata({ params }: PageProps<"/compare/[pair]">): Promise<Metadata> {
  const p = await load(params);
  const path = comparePath(p);
  const img = ogImages(path, "UI · UX Dex 나란히 비교 카드", "compare/[pair]/opengraph-image.tsx");
  return {
    title: `${p.a.nameKo} vs ${p.b.nameKo} 차이`,
    description: shortDescription(pairDescriptionSource(p)),
    alternates: alternatesFor(path, "ko", !!getPair(p.slug, "en")),
    openGraph: { ...baseOpenGraph, type: "article", url: path, ...img },
    twitter: { card: twitterCard, ...img },
  };
}

export default async function ComparePage({ params }: PageProps<"/compare/[pair]">) {
  return <ComparePairView pair={await load(params)} />;
}
