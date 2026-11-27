import type { Metadata } from "next";
import { CompareExplorer, type PairTerm } from "@/components/CompareExplorer";
import { navCats } from "@/components/NavShell";
import { categories, terms } from "@/content";
import { comparePairs } from "@/content/compare";
import { baseOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "나란히 비교",
  description: "헷갈리기 쉬운 UI · UX 용어 두 개를 나란히 놓고 차이를 봅니다.",
  alternates: { canonical: "/compare" },
  openGraph: { ...baseOpenGraph, type: "website", url: "/compare" },
};

export default function CompareListPage() {
  // 브라우저에는 이름·분류만 보낸다(쌍은 slug 두 개)
  const used = Object.fromEntries(
    terms.map(({ slug, nameKo, nameEn, aliases, category, subcategory }): [string, PairTerm] => [slug, { nameKo, nameEn, aliases, category, subcategory }]),
  );
  return (
    <main>
      {/* 틀(왼쪽 메뉴 + 본문)째 CompareExplorer가 그린다 */}
      <CompareExplorer
        nav={{ cats: navCats, total: terms.length }}
        heading={<h1 className="text-[30px] leading-[36px] font-bold tracking-tight">나란히 비교</h1>}
        terms={used}
        pairs={comparePairs.map((p): [string, string] => [p.a.slug, p.b.slug])}
        cats={categories.map((c) => ({ slug: c.slug, nameKo: c.nameKo, nameEn: c.nameEn, subs: c.subcategories.map(({ slug, nameKo }) => ({ slug, nameKo })) }))}
      />
    </main>
  );
}
