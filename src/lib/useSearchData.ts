"use client";

import { useEffect, useState } from "react";
import type { Locale } from "./i18n";

/** slug → [별칭, 요약, 라이브러리 이름]. scripts/build-search-data.mjs가 public/search/<언어>.json 으로 만든다. */
export type SearchData = Record<string, [aliases: string[], summary: string, libs: string[]]>;

const loaded = new Map<Locale, SearchData>();
const pending = new Map<Locale, Promise<SearchData | null>>();

/** 검색 데이터를 한 번만 받아 둔다. 실패하면 null(다음에 다시 시도). */
export function loadSearchData(locale: Locale) {
  let p = pending.get(locale);
  if (!p) {
    p = fetch(`/search/${locale}.json`)
      .then((r) => (r.ok ? (r.json() as Promise<SearchData>) : null))
      .catch(() => null)
      .then((data) => {
        if (data) loaded.set(locale, data);
        else pending.delete(locale);
        return data;
      });
    pending.set(locale, p);
  }
  return p;
}

/** want가 참이 되면(검색어를 쓰기 시작) 받아 온다. 받는 중이면 undefined(목록은 그대로 두고 기다린다), 받기에 실패하면 null(이름만으로 찾는다). */
export function useSearchData(locale: Locale, want: boolean) {
  const [data, setData] = useState<SearchData | null | undefined>(() => loaded.get(locale));
  useEffect(() => {
    if (want && !data) loadSearchData(locale).then(setData);
  }, [locale, want, data]);
  return data;
}
