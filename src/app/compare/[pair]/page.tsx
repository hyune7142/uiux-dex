import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CopyButton } from "@/components/CopyButton";
import { NavShell } from "@/components/NavShell";
import { PreviewVideo } from "@/components/PreviewVideo";
import { bullets } from "@/components/TermDetail";
import { categoryOf, categoryPath, termPath } from "@/content";
import { comparePairs, comparePath, getPair, pairDescriptionSource } from "@/content/compare";
import { baseOpenGraph, compareJsonLd, jsonLdString, shortDescription } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return comparePairs.map((p) => ({ pair: p.slug }));
}

async function load(params: PageProps<"/compare/[pair]">["params"]) {
  const p = getPair((await params).pair);
  if (!p) notFound();
  return p;
}

export async function generateMetadata({ params }: PageProps<"/compare/[pair]">): Promise<Metadata> {
  const p = await load(params);
  const path = comparePath(p);
  return {
    title: `${p.a.nameKo} vs ${p.b.nameKo} 차이`,
    description: shortDescription(pairDescriptionSource(p)),
    alternates: { canonical: path },
    openGraph: { ...baseOpenGraph, type: "article", url: path },
  };
}

export default async function ComparePage({ params }: PageProps<"/compare/[pair]">) {
  const p = await load(params);
  const sides = [p.a, p.b];
  return (
    <main>
      <NavShell compareOn>
        <div className="mx-auto max-w-5xl pt-4">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: jsonLdString(compareJsonLd(p, shortDescription(pairDescriptionSource(p)), SITE_URL)) }}
          />
          <Link href="/compare" className="text-sm font-semibold text-accent underline-offset-4 hover:underline">
            ← 나란히 비교 목록
          </Link>
          <article className="mt-4 rounded-[20px] bg-surface px-5 pt-6 pb-10 leading-[26px] sm:px-10 sm:pt-10">
            <p className="text-sm font-medium text-ink-muted">
              {/* 분류 페이지는 일반 <a>(전체 이동) */}
              <a href={categoryPath(p.a.category)} className="hover:text-ink hover:underline underline-offset-4">
                {categoryOf(p.a).nameKo}
              </a>{" "}
              ›{" "}
              <Link href="/compare" className="hover:text-ink hover:underline underline-offset-4">
                나란히 비교
              </Link>
            </p>
            <h1 className="mt-1 text-[28px] leading-[34px] font-bold tracking-tight">
              {p.a.nameKo} vs {p.b.nameKo}
            </h1>

            <section aria-labelledby="glance" className="mt-10">
              <h2 id="glance" className="text-lg leading-[26px] font-bold">
                한눈에 차이
              </h2>
              <ul className="mt-3 space-y-3">
                {[
                  { from: p.a, diff: p.aDiff },
                  { from: p.b, diff: p.bDiff },
                ].map(({ from, diff }) => (
                  <li key={from.slug} className="rounded-xl border border-line px-4 py-3">
                    <p className="text-sm font-bold text-ink-muted">{from.nameKo} 항목의 설명</p>
                    <p className="mt-1">{diff}</p>
                  </li>
                ))}
              </ul>
            </section>

            <div className="mt-10 grid gap-10 md:grid-cols-2 md:gap-8">
              {sides.map((t) => (
                <section key={t.slug} aria-labelledby={`side-${t.slug}`} className="min-w-0">
                  <PreviewVideo slug={t.slug} />
                  <h2 id={`side-${t.slug}`} className="mt-4 text-lg leading-[26px] font-bold">
                    {t.nameKo}
                  </h2>
                  <p className="font-medium text-ink-muted">{t.nameEn}</p>
                  <p className="mt-3 font-semibold">{t.tagline}</p>
                  <p className="mt-2">{t.summary}</p>

                  <h3 className="mt-6 font-bold">이럴 때</h3>
                  <ul className={`mt-2 ${bullets}`}>
                    {t.usage.map((u) => (
                      <li key={u}>{u}</li>
                    ))}
                  </ul>

                  <h3 className="mt-6 font-bold">AI에게 이렇게 말하세요</h3>
                  <div className="mt-2 rounded-xl border border-line bg-surface px-4 py-3">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-bold text-ink-muted">한국어</span>
                      <CopyButton text={t.prompts.ko} label={`${t.nameKo} 한국어 문장`} />
                    </div>
                    <p className="mt-2">{t.prompts.ko}</p>
                  </div>

                  <Link
                    href={termPath(t)}
                    className="mt-4 inline-flex text-sm font-semibold text-accent underline-offset-4 hover:underline"
                  >
                    {t.nameKo} 자세히 보기 →
                  </Link>
                </section>
              ))}
            </div>
          </article>
        </div>
      </NavShell>
    </main>
  );
}
