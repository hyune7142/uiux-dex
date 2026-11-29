"use client";

import { categoryPath } from "@/content";
import { browseHref } from "@/lib/browse";
import { localePath, type Locale } from "@/lib/i18n";
import { CategoryNav, type NavCat } from "./CategoryNav";

/**
 * 목록 밖 페이지(분류·상세 전체·나란히 비교·바이브 코딩 안내)의 왼쪽 분류 나무. 큰·작은 분류는 분류 페이지(/<c>, /<c>/<s>)로,
 * '전체'는 목록 주소로 페이지째 이동한다 — 분류 페이지는 상세 창 가로채기를, 목록 주소는 data-list 표시(lib/browse.ts)를 피하려고 일반 <a>.
 * 지금 보고 있는 분류 페이지(here)만 현재 위치(aria-current="page")로 표시한다.
 */
export function SiteNav({
  cats,
  total,
  pairs,
  open,
  compareOn,
  here = null,
  locale = "ko",
}: {
  cats: NavCat[];
  total: number;
  pairs: number;
  open: string | null;
  compareOn: boolean;
  here?: { c: string; s: string | null } | null;
  locale?: Locale;
}) {
  const cp = (c: string, s?: string | null) => localePath(locale, categoryPath(c, s));
  return (
    <CategoryNav
      cats={cats}
      total={total}
      pairs={pairs}
      homeOn={false}
      compareOn={compareOn}
      allOn={false}
      catOn={(c) => here?.c === c && !here.s}
      subOn={(c, sub) => here?.c === c && here.s === sub}
      currentToken="page"
      locale={locale}
      isOpen={(c) => c === open}
      onCategory={(c) => location.assign(cp(c))}
      link={(to, current, className, children) => (
        <a href={to.c ? cp(to.c, to.s) : browseHref({ ...to, q: "" }, locale)} aria-current={current ? "page" : undefined} className={className}>
          {children}
        </a>
      )}
    />
  );
}
