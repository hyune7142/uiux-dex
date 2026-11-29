import { notFound } from "next/navigation";
import { categoryPagesEn, getCategoryPage } from "@/content/category-pages";
import { ogCard, ogSize } from "@/lib/og";

export const alt = "UI · UX Dex category card";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return categoryPagesEn.filter((p) => !p.sub).map((p) => ({ category: p.cat.slug }));
}

export default async function Image({ params }: { params: Promise<{ category: string }> }) {
  const p = getCategoryPage((await params).category, null, "en");
  if (!p) notFound();
  return ogCard({ eyebrow: "UI & UX Glossary", title: `${p.cat.nameEn}: ${p.items.length} terms`, subtitle: "UI · UX Dex" });
}
