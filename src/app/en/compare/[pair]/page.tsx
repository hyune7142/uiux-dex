import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ComparePairView } from "@/components/ComparePairView";
import { comparePairsEn, comparePath, getPair, pairDescriptionSource } from "@/content/compare";
import { dict } from "@/lib/dict";
import { alternatesFor, baseOpenGraphEn, shortDescription } from "@/lib/seo";

// 영어 비교 쌍: 두 항목 모두 영어판이 있는 쌍만 만든다(그 밖은 404)
export function generateStaticParams() {
  return comparePairsEn.map((p) => ({ pair: p.slug }));
}

async function load(params: PageProps<"/en/compare/[pair]">["params"]) {
  const p = getPair((await params).pair, "en");
  if (!p) notFound();
  return p;
}

export async function generateMetadata({ params }: PageProps<"/en/compare/[pair]">): Promise<Metadata> {
  const p = await load(params);
  return {
    title: dict("en").compare.pageTitle(p.a.nameEn, p.b.nameEn),
    description: shortDescription(pairDescriptionSource(p)),
    alternates: alternatesFor(comparePath(p), "en", true),
    openGraph: { ...baseOpenGraphEn, type: "article", url: comparePath(p, "en") },
  };
}

export default async function EnComparePage({ params }: PageProps<"/en/compare/[pair]">) {
  return <ComparePairView pair={await load(params)} locale="en" />;
}
