import type { Metadata } from "next";
import { CompareExplorer, type PairTerm } from "@/components/CompareExplorer";
import { navCatsFor } from "@/components/NavShell";
import { categories } from "@/content";
import { comparePairsEn, comparePath, featuredPairs } from "@/content/compare";
import { termsEn } from "@/content/en";
import { dict } from "@/lib/dict";
import { alternatesFor, baseOpenGraphEn, collectionJsonLd, jsonLdString } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

// 영어 나란히 비교 목록: 두 항목 모두 영어판이 있는 쌍만
const d = dict("en").compare;

export const metadata: Metadata = {
  title: d.title,
  description: d.description,
  alternates: alternatesFor("/compare", "en", true),
  openGraph: { ...baseOpenGraphEn, type: "website", url: "/en/compare" },
};

// 쌍이 900개가 넘어 목록 구조화 데이터에는 대표 쌍만 넣는다(한국어 목록과 같은 규칙)
const featured = new Set(featuredPairs.map((p) => p.slug));

export default function EnCompareListPage() {
  const used = Object.fromEntries(
    termsEn.map(({ slug, nameKo, nameEn, category, subcategory }): [string, PairTerm] => [slug, { nameKo, nameEn, category, subcategory }]),
  );
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: jsonLdString(
            collectionJsonLd(
              {
                path: "/en/compare",
                name: d.title,
                description: d.description,
                crumbs: [{ name: d.title, path: "/en/compare" }],
                items: comparePairsEn.filter((p) => featured.has(p.slug)).map((p) => ({ name: d.vs(p.a.nameEn, p.b.nameEn), path: comparePath(p, "en") })),
              },
              SITE_URL,
              "en",
            ),
          ),
        }}
      />
      <CompareExplorer
        nav={{ cats: navCatsFor("en"), total: termsEn.length }}
        heading={<h1 className="text-[30px] leading-[36px] font-bold tracking-tight">{d.title}</h1>}
        terms={used}
        pairs={comparePairsEn.map((p): [string, string] => [p.a.slug, p.b.slug])}
        cats={categories.map((c) => ({ slug: c.slug, nameKo: c.nameKo, nameEn: c.nameEn, subs: c.subcategories.map(({ slug, nameKo, nameEn }) => ({ slug, nameKo, nameEn })) }))}
        locale="en"
      />
    </main>
  );
}
