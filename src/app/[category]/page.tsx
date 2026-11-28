import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CategoryView, categoryMetadata } from "@/components/CategoryView";
import { categoryPages, getCategoryPage } from "@/content/category-pages";

export function generateStaticParams() {
  return categoryPages.filter((p) => !p.sub).map((p) => ({ category: p.cat.slug }));
}

async function load(params: PageProps<"/[category]">["params"]) {
  const p = getCategoryPage((await params).category);
  if (!p) notFound();
  return p;
}

export async function generateMetadata({ params }: PageProps<"/[category]">): Promise<Metadata> {
  return categoryMetadata(await load(params));
}

export default async function CategoryPage({ params }: PageProps<"/[category]">) {
  const p = await load(params);
  return <CategoryView page={p} siblings={categoryPages.filter((x) => x.sub && x.cat.slug === p.cat.slug)} />;
}
