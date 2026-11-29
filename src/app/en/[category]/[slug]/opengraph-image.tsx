import { notFound } from "next/navigation";
import { categoryOf, subcategoryOf } from "@/content";
import { categoryPagesEn, getCategoryPage } from "@/content/category-pages";
import { getTermEn, termsEn } from "@/content/en";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI · UX Dex term card";
export const size = ogSize;
export const contentType = "image/png";

// 한국어 공유 그림과 같은 틀(lib/og.tsx), 글자만 영어. 모두 빌드 때 만든다
export function generateStaticParams() {
  return [
    ...termsEn.map((t) => ({ category: t.category, slug: t.slug })),
    ...categoryPagesEn.filter((p) => p.sub).map((p) => ({ category: p.cat.slug, slug: p.sub!.slug })),
  ];
}

export default async function Image({ params }: { params: Promise<{ category: string; slug: string }> }) {
  const { category, slug } = await params;
  const sub = getCategoryPage(category, slug, "en");
  if (sub) return ogCard({ eyebrow: sub.cat.nameEn, title: sub.h1, subtitle: "UI · UX Dex" });
  const t = getTermEn(slug);
  if (!t || t.category !== category) notFound();
  return ogCard({ eyebrow: `${categoryOf(t).nameEn} › ${subcategoryOf(t).nameEn}`, title: t.nameEn, subtitle: t.tagline });
}
