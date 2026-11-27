import type { Metadata } from "next";
import { NavShell } from "@/components/NavShell";
import { categories, categoryOf } from "@/content";
import { comparePairs, comparePath } from "@/content/compare";
import { baseOpenGraph } from "@/lib/seo";

export const metadata: Metadata = {
  title: "나란히 비교",
  description: "헷갈리기 쉬운 UI · UX 용어 두 개를 나란히 놓고 차이를 봅니다.",
  alternates: { canonical: "/compare" },
  openGraph: { ...baseOpenGraph, type: "website", url: "/compare" },
};

export default function CompareListPage() {
  const groups = categories
    .map((c) => ({ c, pairs: comparePairs.filter((p) => categoryOf(p.a).slug === c.slug) }))
    .filter((g) => g.pairs.length);
  return (
    <main>
      <NavShell compareOn>
        <div className="pt-8">
          <h1 className="text-[30px] leading-[36px] font-bold tracking-tight">나란히 비교</h1>
          {groups.map(({ c, pairs }) => (
            <section key={c.slug} aria-labelledby={`compare-${c.slug}`} className="mt-10">
              <h2 id={`compare-${c.slug}`} className="text-lg leading-[26px] font-bold">
                {c.nameKo} <span className="text-sm font-medium text-ink-muted">{pairs.length}</span>
              </h2>
              <ul className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {pairs.map((p) => (
                  <li key={p.slug}>
                    {/* 일반 <a>(전체 이동): next/link면 상세 창 가로채기((.)[category]/[slug])가 /compare/<쌍>을 잡는다 */}
                    <a
                      href={comparePath(p)}
                      className="block h-full rounded-[20px] border border-line bg-surface px-5 py-4 hover:border-ink-muted"
                    >
                      <span className="block text-[17px] leading-6 font-bold">
                        {p.a.nameKo} vs {p.b.nameKo}
                      </span>
                      <span className="mt-1 block text-sm font-medium text-ink-muted">
                        {p.a.nameEn} vs {p.b.nameEn}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </NavShell>
    </main>
  );
}
