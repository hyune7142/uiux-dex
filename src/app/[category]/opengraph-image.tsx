import { notFound } from "next/navigation";
import { categoryPages, getCategoryPage } from "@/content/category-pages";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI · UX Dex 분류 카드";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return categoryPages.filter((p) => !p.sub).map((p) => ({ category: p.cat.slug }));
}

export default async function Image({ params }: { params: Promise<{ category: string }> }) {
  const p = getCategoryPage((await params).category);
  if (!p) notFound();
  return ogCard({ eyebrow: "UI · UX 용어 사전", title: `${p.cat.nameKo} 용어 ${p.items.length}개`, subtitle: p.cat.nameEn });
}
