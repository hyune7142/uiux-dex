import type { Metadata } from "next";
import { CompareExplorer, type PairTerm } from "@/components/CompareExplorer";
import { navCats } from "@/components/NavShell";
import { categories, terms } from "@/content";
import { comparePairs, comparePath, featuredPairs } from "@/content/compare";
import { alternatesFor, baseOpenGraph, collectionJsonLd, jsonLdString, ogImages, twitterCard } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

const DESCRIPTION = "헷갈리기 쉬운 UI · UX 용어 두 개를 나란히 놓고 차이를 봅니다.";

const img = ogImages("/compare", "UI · UX Dex 나란히 비교 카드", "compare/opengraph-image.tsx");
export const metadata: Metadata = {
  title: "나란히 비교",
  description: DESCRIPTION,
  alternates: alternatesFor("/compare", "ko", true),
  openGraph: { ...baseOpenGraph, type: "website", url: "/compare", ...img },
  twitter: { card: twitterCard, ...img },
};

export default function CompareListPage() {
  // 브라우저에는 이름·분류만 보낸다(쌍은 slug 두 개)
  const used = Object.fromEntries(
    terms.map(({ slug, nameKo, nameEn, aliases, category, subcategory }): [string, PairTerm] => [slug, { nameKo, nameEn, aliases, category, subcategory }]),
  );
  return (
    <main>
      {/* 쌍이 900개가 넘어 목록 구조화 데이터에는 대표 30쌍만 넣는다(전체는 사이트맵과 화면 목록에 있다) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            collectionJsonLd(
              {
                path: "/compare",
                name: "나란히 비교",
                description: DESCRIPTION,
                crumbs: [{ name: "나란히 비교", path: "/compare" }],
                items: featuredPairs.map((p) => ({ name: `${p.a.nameKo} vs ${p.b.nameKo}`, path: comparePath(p) })),
              },
              SITE_URL,
            ),
          ),
        }}
      />
      {/* 틀(왼쪽 메뉴 + 본문)째 CompareExplorer가 그린다 */}
      <CompareExplorer
        nav={{ cats: navCats, total: terms.length }}
        heading={<h1 className="text-[30px] leading-[36px] font-bold tracking-tight">나란히 비교</h1>}
        terms={used}
        pairs={comparePairs.map((p): [string, string] => [p.a.slug, p.b.slug])}
        cats={categories.map((c) => ({ slug: c.slug, nameKo: c.nameKo, nameEn: c.nameEn, subs: c.subcategories.map(({ slug, nameKo, nameEn }) => ({ slug, nameKo, nameEn })) }))}
      />
    </main>
  );
}
