"use client";

import { useDeferredValue, useEffect, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import type { Term } from "@/content/schema";
import { dict } from "@/lib/dict";
import { localePath, type Locale } from "@/lib/i18n";
import { matches } from "@/lib/search";
import { useSearchData } from "@/lib/useSearchData";
import { chipClass, num, shellClass, type NavCat } from "./CategoryNav";
import { SiteNav } from "./SiteNav";

export type PairTerm = Pick<Term, "nameKo" | "nameEn" | "category" | "subcategory">;
type Cat = { slug: string; nameKo: string; nameEn: string; subs: { slug: string; nameKo: string; nameEn: string }[] };

/** 분류가 다른 짝(두 항목의 큰 분류가 다름)을 가리키는 거르기 값 */
const CROSS = "cross";

// 거르기 상태의 원본은 주소(/compare?c=&q=). Explorer와 같은 방식: 정적 페이지를 지키려고 useSearchParams 대신 주소를 직접 구독한다.
const listeners = new Set<() => void>();
const navApi = () => (globalThis as { navigation?: EventTarget }).navigation;
function subscribe(cb: () => void) {
  listeners.add(cb);
  addEventListener("popstate", cb);
  navApi()?.addEventListener("currententrychange", cb);
  return () => {
    listeners.delete(cb);
    removeEventListener("popstate", cb);
    navApi()?.removeEventListener("currententrychange", cb);
  };
}
let last = "";
const getSnapshot = () => (location.pathname === "/compare" || location.pathname === "/en/compare" ? (last = location.search) : last);
function go(href: string, replace = false) {
  history[replace ? "replaceState" : "pushState"](null, "", href);
  listeners.forEach((l) => l());
}
export function compareHref(c: string | null, s: string | null, q: string, locale: Locale = "ko") {
  const p = new URLSearchParams();
  if (c) p.set("c", c);
  if (c && s) p.set("s", s);
  if (q) p.set("q", q);
  const str = p.toString();
  return localePath(locale, `/compare${str ? `?${str}` : ""}`);
}

/** 나란히 비교 목록: 검색(두 항목 중 어느 쪽 이름이든) + 큰·작은 분류 거르기(칩 두 줄). 스크립트 전(서버 HTML)에는 거르기 없는 전체 목록. */
export function CompareExplorer({
  terms,
  pairs,
  cats,
  nav,
  heading,
  locale = "ko",
}: {
  terms: Record<string, PairTerm>;
  pairs: [string, string][];
  cats: Cat[];
  nav: { cats: NavCat[]; total: number };
  heading: ReactNode;
  locale?: Locale;
}) {
  const en = locale === "en";
  const d = dict(locale);
  const home = localePath(locale, "/compare");
  const nm = (x: { nameKo: string; nameEn: string }) => (en ? x.nameEn : x.nameKo);
  const href = (c: string | null, s: string | null, q: string) => compareHref(c, s, q, locale);
  const search = useSyncExternalStore(subscribe, getSnapshot, () => "");

  // 왼쪽 '나란히 비교' 줄(href="/compare")은 Next.js 링크라 같은 페이지 안 이동이면 라우터가 다시 그리지 않는다.
  // Navigation API가 없는 브라우저(사파리 26.2·파이어폭스 147 미만)도 거르기가 풀리게, 여기서 누르면 직접 주소를 바꾸고 알린다(Explorer 홈 줄과 같은 방식).
  useEffect(() => {
    const onClick = (e: globalThis.MouseEvent) => {
      if (e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.("a");
      if (!a || a.getAttribute("href") !== home || a.target || location.pathname !== home) return;
      e.preventDefault();
      if (location.search) go(home);
      scrollTo(0, 0);
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [home]);
  const params = new URLSearchParams(search);
  const query = params.get("q") ?? "";
  const q = useDeferredValue(query);
  // 별칭은 무거워 처음 HTML에 싣지 않는다 — 검색칸을 누르거나 검색어가 있으면 받아 온다(받는 동안은 목록을 그대로 두고, 받기에 실패하면 이름만으로 찾는다)
  const [warm, setWarm] = useState(false);
  const extra = useSearchData(locale, warm || query !== "");
  const qe = extra === undefined ? "" : q;

  const kindOf = ([a, b]: [string, string]) => (terms[a].category === terms[b].category ? terms[a].category : CROSS);
  // 작은 분류 규칙: 같은 큰 분류 쌍 중 두 항목 가운데 하나라도 그 작은 분류면 포함(두 작은 분류에 함께 나올 수 있다)
  const inSub = ([a, b]: [string, string], sub: string) => terms[a].subcategory === sub || terms[b].subcategory === sub;
  // 이름(한글·영문·별칭·초성)으로만 찾는다 — 요약은 쌍 목록에 보내지 않는다
  const hit = (slug: string) => matches({ ...terms[slug], aliases: extra?.[slug]?.[0] ?? [], summary: "" }, qe);
  const found = pairs.filter(([a, b]) => hit(a) || hit(b));

  // 쌍이 하나라도 있는 큰·작은 분류만(개수는 검색 전 기준으로 거를지 정하고, 보이는 개수는 검색 결과 기준)
  const tree = cats
    .map((x) => ({ ...x, subs: x.subs.filter((sub) => pairs.some((p) => kindOf(p) === x.slug && inSub(p, sub.slug))) }))
    .filter((x) => x.subs.length);
  const kinds = [...tree.map((x) => x.slug), CROSS];
  const c = kinds.find((x) => x === params.get("c")) ?? null;
  const cat = tree.find((x) => x.slug === c);
  const s = cat?.subs.find((x) => x.slug === params.get("s"))?.slug ?? null;

  const count = (k: string, sub?: string) => found.filter((p) => kindOf(p) === k && (!sub || inSub(p, sub))).length;
  const shown = found.filter((p) => (!c || kindOf(p) === c) && (!s || inSub(p, s)));

  const catName = (slug: string) => (slug === CROSS ? (en ? "Across categories" : "분류가 다른 짝") : nm(cats.find((x) => x.slug === slug)!));
  const order = (slug: string) => cats.findIndex((x) => x.slug === slug);
  const sections = kinds
    .filter((k) => !c || k === c)
    .map((k) => {
      const items = shown.filter((p) => kindOf(p) === k);
      // 같은 큰 분류: 작은 분류별(위 규칙이라 한 쌍이 두 묶음에 나올 수 있다). 분류가 다른 짝: 두 큰 분류의 짝으로.
      const groups =
        k === CROSS
          ? cats.flatMap((x, i) =>
              cats.slice(i + 1).map((y) => ({
                key: `${x.slug}-${y.slug}`,
                name: `${nm(x)} · ${nm(y)}`,
                items: items.filter(([a, b]) => [terms[a].category, terms[b].category].sort((m, n) => order(m) - order(n)).join() === `${x.slug},${y.slug}`),
              })),
            )
          : tree
              .find((x) => x.slug === k)!
              .subs.filter((sub) => !s || sub.slug === s)
              .map((sub) => ({ key: sub.slug, name: nm(sub), items: items.filter((p) => inSub(p, sub.slug)) }));
      return { key: k, name: catName(k), nameEn: k === CROSS ? "Across categories" : cats.find((x) => x.slug === k)!.nameEn, groups: groups.filter((g) => g.items.length), n: items.length };
    })
    .filter((x) => x.n);

  const follow = (e: MouseEvent, href: string) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    go(href);
  };
  /** 거르기 링크: 주소가 있어 새 탭·공유가 된다. 그냥 누르면 페이지를 다시 받지 않고 주소만 바꾼다. */
  const filterLink = (to: { c: string | null; s: string | null }, current: boolean, className: string, children: ReactNode) => {
    const to_ = href(to.c, to.s, query);
    return (
      <a href={to_} aria-current={current ? "true" : undefined} onClick={(e) => follow(e, to_)} className={className}>
        {children}
      </a>
    );
  };
  const chip = (to: { c: string | null; s: string | null }, current: boolean, children: ReactNode, small = false) =>
    filterLink(to, current, chipClass(current, small), children);
  const subOn = cat?.subs.find((x) => x.slug === s);
  const label = [c && catName(c), subOn && nm(subOn)].filter(Boolean).join(" › ");

  return (
    <div className={shellClass}>
      <SiteNav cats={nav.cats} total={nav.total} pairs={pairs.length} open={null} compareOn locale={locale} />
      <div className="min-w-0 pt-8">
        {heading}
        {/* 칩이 줄바꿈되어 좁은 화면에서는 높아지므로 붙여 두는 것은 넓은 화면만 */}
        <div className="z-10 -mx-4 bg-canvas lg:sticky lg:top-0 px-4 py-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
          <form role="search" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="q" className="sr-only">
              {en ? "Search pairs" : "비교 쌍 검색"}
            </label>
            <input
              id="q"
              type="search"
              value={query}
              onFocus={() => setWarm(true)}
              // 글자마다 기록을 쌓지 않도록 검색어는 지금 기록을 바꾼다
              onChange={(e) => go(href(c, s, e.target.value), true)}
              placeholder={en ? "Search by name" : "이름·영문·초성으로 찾기"}
              autoComplete="off"
              className="h-12 w-full rounded-xl border border-line bg-surface px-4 text-base text-ink placeholder:text-ink-muted focus:border-accent"
            />
          </form>
          {/* 큰 분류 칩, 고르면 아래 줄에 그 세부 분류 칩. 넓은 화면에서도 가로로 숨지 않게 줄바꿈하고(대장님 지시), 줄 앞 이름표로 위계를 보인다.
              목록 화면의 좁은 화면 칩(가로 밀기)과는 일부러 다르다. */}
          <nav aria-label={en ? "Filter pairs" : "비교 거르기"} className="mt-3 space-y-2">
            <div className="sm:flex sm:gap-3">
              <p aria-hidden="true" className="mb-1.5 text-[13px] font-semibold text-ink-muted sm:mb-0 sm:w-16 sm:shrink-0 sm:pt-2">
                {en ? "Category" : "분류"}
              </p>
              <ul aria-label={en ? "Categories" : "큰 분류"} className="flex flex-wrap gap-2">
                <li>{chip({ c: null, s: null }, !c, <>{d.nav.all} {num(found.length)}</>)}</li>
                {kinds.map((k) => (
                  <li key={k}>{chip({ c: k, s: null }, c === k, <>{catName(k)} {num(count(k))}</>)}</li>
                ))}
              </ul>
            </div>
            {cat && (
              <div className="sm:flex sm:gap-3">
                <p aria-hidden="true" className="mb-1.5 text-[13px] font-semibold text-ink-muted sm:mb-0 sm:w-16 sm:shrink-0 sm:pt-1.5">
                  {en ? "Subcategory" : "세부 분류"}
                </p>
                <ul aria-label={d.nav.subOf(nm(cat))} className="flex flex-wrap gap-2">
                  {/* 큰 분류 칩에 이미 개수가 있어 '전체'는 개수를 되풀이하지 않는다 */}
                  <li>{chip({ c: cat.slug, s: null }, !s, <>{d.nav.all}</>, true)}</li>
                  {cat.subs.map((sub) => (
                    <li key={sub.slug}>{chip({ c: cat.slug, s: sub.slug }, s === sub.slug, <>{nm(sub)} {num(count(cat.slug, sub.slug))}</>, true)}</li>
                  ))}
                </ul>
              </div>
            )}
          </nav>
        </div>

        <p role="status" className="sr-only">
          {qe || c ? d.search.status(label, qe, shown.length) : ""}
        </p>

        {sections.length === 0 ? (
          <div className="mt-10 rounded-[20px] border border-line bg-surface px-6 py-12 text-center">
            <p className="text-lg font-bold">
              {en ? `No pairs match ‘${query}’${label ? ` in ${label}` : ""}` : <>{label ? `${label}에서 ` : ""}‘{query}’에 맞는 쌍이 없어요</>}
            </p>
            <p className="mt-2 text-ink-muted">{c && found.length ? d.search.elsewhere(found.length) : d.search.tryOther}</p>
            <div className="mt-6 flex flex-wrap justify-center gap-2">
              {c && (
                <button type="button" onClick={() => go(href(null, null, query))} className="h-10 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-ink">
                  {found.length ? d.search.showAll(found.length) : d.search.clearFilter}
                </button>
              )}
              <button
                type="button"
                onClick={() => go(href(c, s, ""), true)}
                className={`h-10 rounded-xl px-5 text-sm font-semibold ${c ? "border border-line text-ink hover:border-ink-muted" : "bg-accent text-accent-ink"}`}
              >
                {d.search.clear}
              </button>
            </div>
          </div>
        ) : (
          sections.map((x) => (
            <section key={x.key} aria-labelledby={`compare-${x.key}`} className="mt-8">
              <h2 id={`compare-${x.key}`} className="flex items-baseline gap-2 text-lg font-bold">
                {x.name}
                {!en && <span className="text-sm font-medium text-ink-muted">{x.nameEn}</span>}
                <span className="text-sm font-medium text-ink-muted tabular-nums">{x.n}</span>
              </h2>
              {x.groups.map((g) => (
                <div key={g.key} className="mt-5">
                  <h3 className="flex items-baseline gap-1.5 text-[15px] font-semibold">
                    {g.name} <span className="text-[13px] font-medium text-ink-muted tabular-nums">{g.items.length}</span>
                  </h3>
                  <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
                    {g.items.map(([a, b]) => (
                      <li key={`${a}-vs-${b}`}>
                        {/* 일반 <a>(전체 이동): next/link면 상세 창 가로채기((.)[category]/[slug])가 /compare/<쌍>을 잡는다 */}
                        <a
                          href={localePath(locale, `/compare/${a}-vs-${b}`)}
                          className="block h-full rounded-[20px] border border-line bg-surface px-5 py-4 transition-colors hover:border-ink-muted"
                        >
                          <span className="block text-[17px] leading-6 font-bold">
                            {nm(terms[a])} vs {nm(terms[b])}
                          </span>
                          {!en && (
                            <span className="mt-1 block text-sm font-medium text-ink-muted">
                              {terms[a].nameEn} vs {terms[b].nameEn}
                            </span>
                          )}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </section>
          ))
        )}
      </div>
    </div>
  );
}
