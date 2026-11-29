// 목록 거르기 상태(주소 ?c=큰 분류&s=작은 분류&q=검색어)를 읽고 쓰는 순수 함수.

import type { Category } from "@/content/schema";
import { localePath, type Locale } from "./i18n";

export type Browse = { c: string | null; s: string | null; q: string };
type Classified = { category: string; subcategory: string };

/** 주소의 검색 부분을 읽는다. 없는 분류·항목 없는 분류·다른 큰 분류의 작은 분류는 무시한다. */
export function parseBrowse(search: string, categories: Category[], terms: Classified[]): Browse {
  const p = new URLSearchParams(search);
  const cat = categories.find((x) => x.slug === p.get("c") && terms.some((t) => t.category === x.slug));
  const sub = cat?.subcategories.find((x) => x.slug === p.get("s") && terms.some((t) => t.category === cat.slug && t.subcategory === x.slug));
  return { c: cat?.slug ?? null, s: sub?.slug ?? null, q: p.get("q") ?? "" };
}

/** 소개 대신 목록을 보일 주소인가: c·s·q가 하나라도 있으면(빈 값·잘못된 값이어도) 목록. 그 밖의 값(utm 등)은 소개. */
export const LIST_RE = /[?&][csq]=/;
export const isList = (search: string) => LIST_RE.test(search);

/** <head>에서 그리기 전에 실행 — 목록 주소면 표시를 달아, 서버 HTML(소개·목록 둘 다 있음)에서 맞는 쪽만 보이게 한다. */
export const listScript = `if(/^\\/(en)?$/.test(location.pathname)&&${LIST_RE}.test(location.search))document.documentElement.dataset.list=""`;

/** 상태를 주소로. 빈 값은 뺀다. 아무것도 없으면 전체 목록 "/?c=all"("/"는 소개 화면). 영어는 "/en?…". */
export function browseHref({ c, s, q }: Browse, locale: Locale = "ko") {
  const p = new URLSearchParams();
  if (c) p.set("c", c);
  if (c && s) p.set("s", s);
  if (q) p.set("q", q);
  // all은 분류가 아니라 parseBrowse가 무시한다 = 거르기 없는 전체 목록
  return localePath(locale, `/?${p.toString() || "c=all"}`);
}
