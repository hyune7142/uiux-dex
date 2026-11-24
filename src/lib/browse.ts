// 목록 거르기 상태(주소 ?c=큰 분류&s=작은 분류&q=검색어)를 읽고 쓰는 순수 함수.

import type { Category } from "@/content/schema";

export type Browse = { c: string | null; s: string | null; q: string };
type Classified = { category: string; subcategory: string };

/** 주소의 검색 부분을 읽는다. 없는 분류·항목 없는 분류·다른 큰 분류의 작은 분류는 무시한다. */
export function parseBrowse(search: string, categories: Category[], terms: Classified[]): Browse {
  const p = new URLSearchParams(search);
  const cat = categories.find((x) => x.slug === p.get("c") && terms.some((t) => t.category === x.slug));
  const sub = cat?.subcategories.find((x) => x.slug === p.get("s") && terms.some((t) => t.category === cat.slug && t.subcategory === x.slug));
  return { c: cat?.slug ?? null, s: sub?.slug ?? null, q: p.get("q") ?? "" };
}

/** 상태를 주소로. 빈 값은 빼서 아무것도 없으면 "/"다. */
export function browseHref({ c, s, q }: Browse) {
  const p = new URLSearchParams();
  if (c) p.set("c", c);
  if (c && s) p.set("s", s);
  if (q) p.set("q", q);
  const str = p.toString();
  return str ? `/?${str}` : "/";
}
