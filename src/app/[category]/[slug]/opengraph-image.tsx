import { notFound } from "next/navigation";
import { categoryOf, getTerm, subcategoryOf, terms } from "@/content";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI · UX Dex 용어 카드";
export const size = ogSize;
export const contentType = "image/png";

// 300장 모두 빌드 때 만든다(요청 때 그리지 않음)
export function generateStaticParams() {
  return terms.map((t) => ({ category: t.category, slug: t.slug }));
}

export default async function Image({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const t = getTerm(slug);
  if (!t || t.category !== category) notFound();
  return ogCard({ eyebrow: `${categoryOf(t).nameKo} › ${subcategoryOf(t).nameKo}`, title: t.nameKo, subtitle: t.nameEn });
}
