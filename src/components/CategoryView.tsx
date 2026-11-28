import type { Metadata } from "next";
import Link from "next/link";
import { Fragment } from "react";
import { categoryPath, termPath } from "@/content";
import type { CategoryPage } from "@/content/category-pages";
import { baseOpenGraph, collectionJsonLd, jsonLdString, shortDescription } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";
import { chipClass } from "./CategoryNav";
import { NavShell } from "./NavShell";

// 분류 페이지 주소(/<c>/<s>)는 항목 상세와 모양이 같아, 라우터 이동이면 상세 창 가로채기((.)[category]/[slug])에 걸린다.
// 그래서 분류 페이지로 가는 링크는 모두 일반 <a>(전체 페이지 이동)로 둔다.

export function categoryMetadata(p: CategoryPage): Metadata {
  return {
    title: p.title,
    description: shortDescription(p.intro),
    alternates: { canonical: p.path },
    // 작은 분류의 공유 그림은 항목 상세와 같은 파일(opengraph-image)이 그리므로, 대체 글을 분류에 맞게 직접 단다
    // (images를 정하면 파일 기반 값이 덮지 않는다). 큰 분류는 [category]/opengraph-image.tsx가 붙인다.
    openGraph: {
      ...baseOpenGraph,
      type: "website",
      url: p.path,
      ...(p.sub && { images: [{ url: `${p.path}/opengraph-image`, width: 1200, height: 630, alt: `${p.h1} — UI · UX Dex 분류 카드` }] }),
    },
  };
}

const link = "hover:text-ink hover:underline underline-offset-4";

/** 화면의 이동 경로(홈 › … › 현재). 마지막 칸은 링크가 아니다. */
export function Crumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="경로">
      <ol className="flex flex-wrap items-center gap-x-1.5 text-sm font-medium text-ink-muted">
        <li>
          <Link href="/" className={link}>
            홈
          </Link>
        </li>
        {items.map((x, i) => (
          <Fragment key={x.path}>
            <li aria-hidden="true">›</li>
            <li>
              {i === items.length - 1 ? (
                <span aria-current="page">{x.name}</span>
              ) : (
                <a href={x.path} className={link}>
                  {x.name}
                </a>
              )}
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}

export function CategoryView({ page: p, siblings }: { page: CategoryPage; siblings: CategoryPage[] }) {
  const crumbs = [{ name: p.cat.nameKo, path: categoryPath(p.cat.slug) }, ...(p.sub ? [{ name: p.sub.nameKo, path: p.path }] : [])];
  // 큰 분류 페이지는 작은 분류별로 묶고, 작은 분류 페이지는 한 묶음
  const groups = p.sub ? [{ sub: p.sub, page: p }] : siblings.map((s) => ({ sub: s.sub!, page: s }));
  return (
    <main>
      <NavShell open={p.cat.slug} here={{ c: p.cat.slug, s: p.sub?.slug ?? null }}>
        <div className="mx-auto max-w-5xl pt-4">
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: jsonLdString(
                collectionJsonLd(
                  { path: p.path, name: p.h1, description: shortDescription(p.intro), crumbs, items: p.items.map((t) => ({ name: t.nameKo, path: termPath(t) })) },
                  SITE_URL,
                ),
              ),
            }}
          />
          <Crumbs items={crumbs} />
          <h1 className="mt-2 text-[30px] leading-9 font-bold tracking-tight">{p.h1}</h1>
          <p className="mt-3 max-w-2xl text-ink">{p.intro}</p>

          <nav aria-label={`${p.cat.nameKo} 작은 분류`} className="mt-6">
            <ul className="flex flex-wrap gap-2">
              {siblings.map((s) => {
                const on = s.path === p.path;
                return (
                  <li key={s.path}>
                    <a href={s.path} aria-current={on ? "page" : undefined} className={chipClass(on, true)}>
                      {s.sub!.nameKo} <span className="tabular-nums">{s.items.length}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>

          {groups.map((g) => (
            <section key={g.sub.slug} aria-labelledby={`sub-${g.sub.slug}`} className="mt-10">
              <h2 id={`sub-${g.sub.slug}`} className="flex items-baseline gap-2 text-lg font-bold">
                {p.sub ? g.sub.nameKo : <a href={g.page.path} className={`${link} hover:text-accent`}>{g.sub.nameKo}</a>}
                <span className="text-sm font-medium text-ink-muted tabular-nums">{g.page.items.length}</span>
                <span className="text-sm font-medium text-ink-muted">{g.sub.nameEn}</span>
              </h2>
              <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
                {g.page.items.map((t) => (
                  <li key={t.slug}>
                    <Link href={termPath(t)} className="block h-full rounded-[20px] border border-line bg-surface p-4 transition-colors hover:border-ink-muted">
                      <h3 className="text-[17px] leading-6 font-bold">{t.nameKo}</h3>
                      <p className="text-sm font-medium text-ink-muted">{t.nameEn}</p>
                      <p className="mt-2 text-[15px] leading-[22px] text-ink">{t.tagline}</p>
                    </Link>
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
