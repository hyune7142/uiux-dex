import { notFound } from "next/navigation";
import { categoryOf, getTerm, subcategoryOf, terms } from "@/content";
import { categoryPages, getCategoryPage } from "@/content/category-pages";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI · UX Dex 용어 카드";
export const size = ogSize;
export const contentType = "image/png";

// 모두 빌드 때 만든다(요청 때 그리지 않음). 작은 분류 페이지도 같은 주소 모양이라 함께 만든다
export function generateStaticParams() {
  return [
    ...terms.map((t) => ({ category: t.category, slug: t.slug })),
    ...categoryPages.filter((p) => p.sub).map((p) => ({ category: p.cat.slug, slug: p.sub!.slug })),
  ];
}

export default async function Image({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const sub = getCategoryPage(category, slug);
  if (sub) return ogCard({ eyebrow: sub.cat.nameKo, title: sub.h1, subtitle: sub.sub!.nameEn });
  const t = getTerm(slug);
  if (!t || t.category !== category) notFound();
  return ogCard({ eyebrow: `${categoryOf(t).nameKo} › ${subcategoryOf(t).nameKo}`, title: t.nameKo, subtitle: t.nameEn });
}
