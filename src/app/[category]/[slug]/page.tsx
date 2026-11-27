import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { NavShell } from "@/components/NavShell";
import { TermDetail } from "@/components/TermDetail";
import { getTerm, termPath, terms } from "@/content";
import { baseOpenGraph, jsonLdString, shortDescription, termJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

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
  const path = termPath(t);
  return {
    title: `${t.nameKo} (${t.nameEn}) 뜻`,
    description: shortDescription(t.summary),
    // 정규 주소 = 이 주소(목록에서 열리는 창도 같은 주소). 같은 내용의 마크다운 사본도 알린다(llmstxt.org).
    alternates: { canonical: path, types: { "text/markdown": `/md/${t.slug}.md` } },
    openGraph: { ...baseOpenGraph, type: "article", url: path },
  };
}

export default async function TermPage({ params }: PageProps<"/[category]/[slug]">) {
  const term = await load(params);
  return (
    <main>
      {/* 그 항목의 큰 분류는 펼쳐 두되 현재 위치로 표시하지는 않는다 */}
      <NavShell open={term.category}>
        <div className="mx-auto max-w-3xl pt-4 lg:mx-0">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdString(termJsonLd(term, SITE_URL)) }} />
          <Link href="/?c=all" className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
            ← 전체 용어
          </Link>
          <div className="mt-4 rounded-[20px] bg-surface px-5 pt-6 pb-10 sm:px-10 sm:pt-10">
            <TermDetail term={term} variant="page" />
          </div>
        </div>
      </NavShell>
    </main>
  );
}
