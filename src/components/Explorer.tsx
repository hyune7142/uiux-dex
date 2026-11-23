"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDeferredValue, useState, ViewTransition } from "react";
import type { Category, Term } from "@/content/schema";
import { matches } from "@/lib/search";
import { PreviewVideo } from "./PreviewVideo";

export type CardTerm = Pick<Term, "slug" | "category" | "subcategory" | "nameKo" | "nameEn" | "aliases" | "summary">;

export function Explorer({ terms, categories }: { terms: CardTerm[]; categories: Category[] }) {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string | null>(null);
  const q = useDeferredValue(query);
  const pathname = usePathname();

  const found = terms.filter((t) => matches(t, q));
  const shown = found.filter((t) => !filter || t.category === filter);
  const sections = categories
    .filter((c) => !filter || c.slug === filter)
    .map((c) => ({
      ...c,
      // 작은 분류 순서대로 놓아 같은 역할끼리 붙어 보이게 한다
      items: c.subcategories.flatMap((s) =>
        shown.filter((t) => t.category === c.slug && t.subcategory === s.slug).map((t) => ({ ...t, sub: s.nameKo })),
      ),
    }))
    .filter((c) => c.items.length);

  const chip = (active: boolean) =>
    `h-9 rounded-full border px-4 text-sm font-medium whitespace-nowrap ${
      active ? "border-accent bg-accent-soft text-accent" : "border-line bg-surface text-ink hover:border-ink-muted"
    }`;

  return (
    <div className="mx-auto max-w-[1200px] px-4 pb-24 sm:px-6">
      <div className="sticky top-0 z-10 -mx-4 bg-canvas px-4 py-3 sm:-mx-6 sm:px-6">
        <form role="search" onSubmit={(e) => e.preventDefault()}>
          <label htmlFor="q" className="sr-only">
            용어 검색
          </label>
          <input
            id="q"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="이름·영문·초성으로 찾기 (예: 바텀시트, ㅌㄱ)"
            autoComplete="off"
            className="h-12 w-full rounded-xl border border-line bg-surface px-4 text-base text-ink placeholder:text-ink-muted focus:border-accent"
          />
        </form>
        <div role="group" aria-label="큰 분류로 거르기" className="mt-3 flex gap-2 overflow-x-auto [scrollbar-width:none]">
          <button type="button" aria-pressed={!filter} onClick={() => setFilter(null)} className={chip(!filter)}>
            전체 <span className="tabular-nums">{found.length}</span>
          </button>
          {/* 아직 항목이 없는 분류는 칩을 만들지 않는다 */}
          {categories.filter((c) => terms.some((t) => t.category === c.slug)).map((c) => {
            const n = found.filter((t) => t.category === c.slug).length;
            return (
              <button
                key={c.slug}
                type="button"
                aria-pressed={filter === c.slug}
                onClick={() => setFilter(filter === c.slug ? null : c.slug)}
                className={chip(filter === c.slug)}
              >
                {c.nameKo} <span className="tabular-nums">{n}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p role="status" className="sr-only">
        {q ? `${shown.length}개 찾음` : ""}
      </p>

      {sections.length === 0 ? (
        <div className="mt-10 rounded-[20px] border border-line bg-surface px-6 py-12 text-center">
          <p className="text-lg font-bold">‘{query}’에 맞는 용어가 없어요</p>
          <p className="mt-2 text-ink-muted">다른 이름이나 영어로 찾아보세요. 예: 모달, sheet, 알림</p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setFilter(null);
            }}
            className="mt-6 h-10 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-ink"
          >
            검색 지우기
          </button>
        </div>
      ) : (
        sections.map((c) => (
          <section key={c.slug} aria-labelledby={`cat-${c.slug}`} className="mt-8">
            <h2 id={`cat-${c.slug}`} className="flex items-baseline gap-2 text-lg font-bold">
              {c.nameKo}
              <span className="text-sm font-medium text-ink-muted">{c.nameEn}</span>
            </h2>
            <ul className="mt-4 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
              {c.items.map((t) => {
                const href = `/${t.category}/${t.slug}`;
                const card = (
                  <Link
                    href={href}
                    data-term={t.slug}
                    className="block h-full rounded-[20px] border border-line bg-surface p-3 transition-colors hover:border-ink-muted"
                  >
                    <PreviewVideo slug={t.slug} />
                    <div className="px-1.5 pt-3 pb-1">
                      <p className="text-[13px] font-medium text-ink-muted">{t.sub}</p>
                      <h3 className="mt-0.5 text-[17px] leading-6 font-bold">{t.nameKo}</h3>
                      <p className="text-sm font-medium text-ink-muted">{t.nameEn}</p>
                    </div>
                  </Link>
                );
                return (
                  <li key={t.slug}>
                    {/* 열린 항목의 카드는 이름을 내려놓아 상세 창과 짝을 이뤄 확대된다 */}
                    {pathname === href ? (
                      card
                    ) : (
                      <ViewTransition name={`term-${t.slug}`} share="term-morph" default="none">
                        {card}
                      </ViewTransition>
                    )}
                  </li>
                );
              })}
            </ul>
          </section>
        ))
      )}
    </div>
  );
}
