import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView, categoryMetadata } from "@/components/CategoryView";
import { categoryPagesEn, getCategoryPage } from "@/content/category-pages";

// 영어 큰 분류 페이지: 번역된 항목이 있는 분류만 만든다(그 밖은 404)
export function generateStaticParams() {
  return categoryPagesEn.filter((p) => !p.sub).map((p) => ({ category: p.cat.slug }));
}

async function load(params: PageProps<"/en/[category]">["params"]) {
  const p = getCategoryPage((await params).category, null, "en");
  if (!p) notFound();
  return p;
}

export async function generateMetadata({ params }: PageProps<"/en/[category]">): Promise<Metadata> {
  return categoryMetadata(await load(params), "en");
}

export default async function EnCategoryPage({ params }: PageProps<"/en/[category]">) {
  const p = await load(params);
  return <CategoryView page={p} siblings={categoryPagesEn.filter((x) => x.sub && x.cat.slug === p.cat.slug)} locale="en" />;
}
