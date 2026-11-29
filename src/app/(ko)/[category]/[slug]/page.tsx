import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CategoryView, categoryMetadata } from "@/components/CategoryView";
import { NavShell } from "@/components/NavShell";
import { TermDetail } from "@/components/TermDetail";
import { getTerm, termPath, terms } from "@/content";
import { categoryPages, getCategoryPage } from "@/content/category-pages";
import { hasEn } from "@/content/en";
import { alternatesFor, baseOpenGraph, jsonLdString, ogImages, twitterCard, shortDescription, termJsonLd } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// 같은 주소 모양에 항목 상세와 작은 분류 페이지(/<큰 분류>/<작은 분류>)를 함께 둔다(slug 겹침은 단위 시험이 막는다)
export function generateStaticParams() {
  return [
    ...terms.map((t) => ({ category: t.category, slug: t.slug })),
    ...categoryPages.filter((p) => p.sub).map((p) => ({ category: p.cat.slug, slug: p.sub!.slug })),
  ];
}

const subPage = async (params: PageProps<"/[category]/[slug]">["params"]) => {
  const { category, slug } = await params;
  return getCategoryPage(category, slug);
};

async function load(params: PageProps<"/[category]/[slug]">["params"]) {
  const { category, slug } = await params;
  const term = getTerm(slug);
  if (!term || term.category !== category) notFound();
  return term;
}

export async function generateMetadata({ params }: PageProps<"/[category]/[slug]">): Promise<Metadata> {
  const sub = await subPage(params);
  if (sub) return categoryMetadata(sub);
  const t = await load(params);
  const path = termPath(t);
  const img = ogImages(path, "UI · UX Dex 용어 카드", "[category]/[slug]/opengraph-image.tsx");
  return {
    title: `${t.nameKo} (${t.nameEn}) 뜻`,
    description: shortDescription(t.summary),
    // 정규 주소 = 이 주소(목록에서 열리는 창도 같은 주소). 같은 내용의 마크다운 사본도 알린다(llmstxt.org).
    alternates: { ...alternatesFor(path, "ko", hasEn(t.slug)), types: { "text/markdown": `/md/${t.slug}.md` } },
    openGraph: { ...baseOpenGraph, type: "article", url: path, ...img },
    twitter: { card: twitterCard, ...img },
  };
}

export default async function TermPage({ params }: PageProps<"/[category]/[slug]">) {
  const sub = await subPage(params);
  if (sub) return <CategoryView page={sub} siblings={categoryPages.filter((x) => x.sub && x.cat.slug === sub.cat.slug)} />;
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
