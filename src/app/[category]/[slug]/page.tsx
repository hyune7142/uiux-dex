import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TermDetail } from "@/components/TermDetail";
import { getTerm, terms } from "@/content";

export function generateStaticParams() {
  return terms.map((t) => ({ category: t.category, slug: t.slug }));
}

async function load(params: PageProps<"/[category]/[slug]">["params"]) {
  const { category, slug } = await params;
  const term = getTerm(slug);
  if (!term || term.category !== category) notFound();
  return term;
}

export async function generateMetadata({ params }: PageProps<"/[category]/[slug]">): Promise<Metadata> {
  const t = await load(params);
  return { title: `${t.nameKo} (${t.nameEn})`, description: t.summary };
}

export default async function TermPage({ params }: PageProps<"/[category]/[slug]">) {
  const term = await load(params);
  return (
    <main className="mx-auto max-w-3xl px-4 pt-4 pb-24 sm:px-6">
      <Link href="/" className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
        ← 전체 용어
      </Link>
      <div className="mt-4 rounded-[20px] bg-surface px-5 pt-6 pb-10 sm:px-10 sm:pt-10">
        <TermDetail term={term} variant="page" />
      </div>
    </main>
  );
}
