"use client";

import { HoverLink } from "@/components/HoverLink";
import { useDeferredValue, useEffect, useRef, useState, useSyncExternalStore, type MouseEvent, type ReactNode } from "react";
import type { Category, Term } from "@/content/schema";
import { browseHref, isList, parseBrowse, type Browse } from "@/lib/browse";
import { dict } from "@/lib/dict";
import { localePath, type Locale } from "@/lib/i18n";
import { matches } from "@/lib/search";
import { useSearchData } from "@/lib/useSearchData";
import { CategoryNav, chipClass, shellClass } from "./CategoryNav";
import { PreviewVideo } from "./PreviewVideo";

// 별칭·요약·라이브러리 이름은 무거워 처음 HTML에 싣지 않는다 — 검색할 때 useSearchData로 받는다
export type CardTerm = Pick<Term, "slug" | "category" | "subcategory" | "nameKo" | "nameEn">;

// 거르기 상태의 원본은 주소(?c=&s=&q=). useSearchParams는 정적 페이지에서 목록 전체를 브라우저 렌더로 미뤄
// 검색 노출을 잃으므로, 주소를 직접 구독한다. 상세 창(가로채기 라우트)이 열려 주소가 바뀌어도
// 뒤의 목록은 마지막 목록 주소를 유지해야 카드가 제자리에 있다.
let listSearch = "";
const listeners = new Set<() => void>();
// 머리줄 로고처럼 Next.js 링크로 같은 페이지의 다른 주소(/?c= → /)로 가면 라우터가 이 컴포넌트를 다시 그리지 않으므로,
// 지원하는 브라우저에서는 Navigation API의 주소 바뀜도 듣는다(pushState 포함).
const nav = () => (globalThis as { navigation?: EventTarget }).navigation;
function subscribe(cb: () => void) {
  listeners.add(cb);
  addEventListener("popstate", cb);
  nav()?.addEventListener("currententrychange", cb);
  return () => {
    listeners.delete(cb);
    removeEventListener("popstate", cb);
    nav()?.removeEventListener("currententrychange", cb);
  };
}
// 첫 화면은 한국어 "/"·영어 "/en" — 언어마다 루트 레이아웃이 달라 한 번 불러온 페이지에는 한 언어만 있다
const isHome = () => location.pathname === "/" || location.pathname === "/en";
function getSnapshot() {
  if (isHome()) listSearch = location.search;
  return listSearch;
}
/** Next.js가 pushState·replaceState를 라우터에 이어 준다(공식 안내). 구독자에게는 직접 알린다. */
function go(href: string, replace = false) {
  history[replace ? "replaceState" : "pushState"](null, "", href);
  listeners.forEach((l) => l());
}

/** 첫 화면(/, 영어 /en)은 소개(intro), 거르기·검색 주소(/?c=&s=&q=)는 목록. */
export function Explorer({
  terms,
  categories,
  intro,
  pairs,
  locale = "ko",
}: {
  terms: CardTerm[];
  categories: Category[];
  intro: ReactNode;
  pairs: number;
  locale?: Locale;
}) {
  const en = locale === "en";
  const d = dict(locale);
  const home = localePath(locale, "/");
  // 그 언어의 이름(영어판은 영어 이름이 제목)
  const nm = (x: { nameKo: string; nameEn: string }) => (en ? x.nameEn : x.nameKo);
  // 서버(와 하이드레이션)에서는 주소를 모르니 null — 소개·목록을 둘 다 그리고 <head> 스크립트가 단 표시(CSS)로 하나만 보인다.
  // 그래야 /?c= 로 바로 들어와도 소개가 잠깐 비치지 않는다.
  const search = useSyncExternalStore(subscribe, getSnapshot, () => null);
  const list = search === null ? null : isList(search);
  const { c, s, q: query } = parseBrowse(search ?? "", categories, terms);
  const q = useDeferredValue(query);
  // 검색칸을 누르거나 검색어가 있으면 검색 데이터를 받아 온다. 받는 동안은 목록을 그대로 두고(받기에 실패하면 이름만으로 찾는다).
  const [warm, setWarm] = useState(false);
  const extra = useSearchData(locale, warm || query !== "");
  const qe = extra === undefined ? "" : q;
  const bar = useRef<HTMLDivElement>(null);
  const results = useRef<HTMLDivElement>(null);

  // 항목이 하나도 없는 분류는 내비게이터·칩에 만들지 않는다(categories.ts만 고치면 새 작은 분류가 저절로 나타남)
  const tree = categories
    .map((cat) => ({ ...cat, subs: cat.subcategories.filter((sub) => terms.some((t) => t.category === cat.slug && t.subcategory === sub.slug)) }))
    .filter((cat) => cat.subs.length);

  const found = terms.filter((t) => matches({ ...t, aliases: extra?.[t.slug]?.[0] ?? [], summary: extra?.[t.slug]?.[1] ?? "", libs: extra?.[t.slug]?.[2] }, qe));
  const counts = new Map<string, number>();
  for (const t of found) {
    for (const k of [t.category, `${t.category}/${t.subcategory}`]) counts.set(k, (counts.get(k) ?? 0) + 1);
  }
  const shown = found.filter((t) => (!c || t.category === c) && (!s || t.subcategory === s));
  const sections = tree
    .filter((cat) => !c || cat.slug === c)
    .map((cat) => ({
      ...cat,
      groups: cat.subs
        .filter((sub) => !s || sub.slug === s)
        .map((sub) => ({ ...sub, items: shown.filter((t) => t.category === cat.slug && t.subcategory === sub.slug) }))
        .filter((g) => g.items.length),
    }))
    .filter((cat) => cat.groups.length);

  const cat = tree.find((x) => x.slug === c);

  // 넓은 화면 분류 나무: 큰 분류는 접어 두고, 고른 큰 분류는 펼친다(대장님: 길어서 찾기 어렵다).
  // 사용자가 직접 열고 닫은 것만 기억하고, 나머지는 '고른 큰 분류인가'로 정한다.
  const [toggled, setToggled] = useState<Record<string, boolean>>({});
  const isOpenCat = (slug: string) => toggled[slug] ?? slug === c;
  const toggle = (slug: string) => setToggled((t) => ({ ...t, [slug]: !isOpenCat(slug) }));
  const sub = cat?.subs.find((x) => x.slug === s);
  const label = [cat && nm(cat), sub && nm(sub)].filter(Boolean).join(" › ");

  // 홈 줄·머리줄 로고(href="/")는 Next.js 링크라 같은 페이지 안 이동이면 라우터가 이 컴포넌트를 다시 그리지 않는다.
  // Navigation API가 없는 브라우저(사파리 26.2·파이어폭스 147 미만)도 소개로 바뀌게, 목록에서 누르면 직접 주소를 바꾸고 알린다.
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

  // 좁은 화면: 공유 주소로 들어와도 고른 칩이 가로 스크롤 밖에 숨지 않게
  useEffect(() => {
    bar.current?.querySelectorAll<HTMLElement>("ul [aria-current]").forEach((a) => {
      const ul = a.closest("ul")!;
      if (a.offsetLeft + a.offsetWidth > ul.scrollLeft + ul.clientWidth || a.offsetLeft < ul.scrollLeft) ul.scrollLeft = a.offsetLeft - 16;
    });
  }, [c, s]);

  const pick = (to: Pick<Browse, "c" | "s">) => {
    // 링크로 큰 분류를 고르면 예전에 접어 둔 기록을 지워 펼쳐 보인다
    if (to.c) setToggled((t) => (to.c! in t ? Object.fromEntries(Object.entries(t).filter(([k]) => k !== to.c)) : t));
    go(browseHref({ ...to, q: query }, locale));
    // 목록 시작을 지나 내려와 있었다면 바뀐 목록의 처음(검색 줄 바로 아래)으로 올린다
    const top = (results.current?.getBoundingClientRect().top ?? 0) - (bar.current?.offsetHeight ?? 0);
    if (top < 0) scrollBy(0, top);
  };

  /** 그냥 누르기(새 탭·창 열기가 아닌)면 페이지를 다시 받지 않고 주소만 바꾼다. */
  const follow = (e: MouseEvent, to: Pick<Browse, "c" | "s">) => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    pick(to);
  };
  /** 거르기 링크: 주소가 있어 새 탭·공유가 된다. */
  const filterLink = (to: Pick<Browse, "c" | "s">, current: boolean, className: string, children: ReactNode) => (
    <a
      href={browseHref({ ...to, q: query }, locale)}
      aria-current={current ? "true" : undefined}
      onClick={(e) => follow(e, to)}
      className={className}
    >
      {children}
    </a>
  );
  const num = (n: number) => <span className="tabular-nums">{n}</span>;

  const chip = chipClass;

  return (
    <div className={shellClass}>
      {/* 넓은 화면: 왼쪽에 붙어 있는 분류 나무. 길면 그 안에서만 스크롤 */}
      <CategoryNav
        cats={tree.map((x) => ({
          slug: x.slug,
          name: nm(x),
          count: counts.get(x.slug) ?? 0,
          subs: x.subs.map((sub) => ({ slug: sub.slug, name: nm(sub), count: counts.get(`${x.slug}/${sub.slug}`) ?? 0 })),
        }))}
        total={found.length}
        pairs={pairs}
        homeOn={list === false}
        compareOn={false}
        allOn={!!list && !c}
        catOn={(x) => !!list && c === x && !s}
        subOn={(x, sub) => c === x && s === sub}
        isOpen={isOpenCat}
        // 큰 분류 줄: 이미 그 분류만 보고 있으면 열고 닫기만(거르기 유지)
        onCategory={(x) => (!!list && c === x && !s ? toggle(x) : pick({ c: x, s: null }))}
        link={filterLink}
        locale={locale}
      />

      <div className="min-w-0">
        <div ref={bar} className="sticky top-0 z-10 -mx-4 bg-canvas px-4 py-3 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
          <form role="search" onSubmit={(e) => e.preventDefault()}>
            <label htmlFor="q" className="sr-only">
              {d.search.label}
            </label>
            <input
              id="q"
              type="search"
              value={query}
              onFocus={() => setWarm(true)}
              // 글자마다 기록을 쌓지 않도록 검색어는 지금 기록을 바꾼다
              onChange={(e) => go(browseHref({ c, s, q: e.target.value }, locale), true)}
              placeholder={d.search.placeholder}
              autoComplete="off"
              className="h-12 w-full rounded-xl border border-line bg-surface px-4 text-base text-ink placeholder:text-ink-muted focus:border-accent"
            />
          </form>
          {/* 좁은 화면: 큰 분류 칩, 고르면 둘째 줄에 그 작은 분류 칩 */}
          <nav aria-label={d.nav.label} className="lg:hidden">
            <ul className="relative mt-3 flex gap-2 overflow-x-auto [scrollbar-width:none]">
              <li>{filterLink({ c: null, s: null }, !!list && !c, chip(!!list && !c), <>{d.nav.all} {num(found.length)}</>)}</li>
              {tree.map((x) => (
                <li key={x.slug}>{filterLink({ c: x.slug, s: null }, c === x.slug, chip(c === x.slug), <>{nm(x)} {num(counts.get(x.slug) ?? 0)}</>)}</li>
              ))}
            </ul>
            {cat && (
              <ul aria-label={d.nav.subOf(nm(cat))} className="relative mt-2 flex gap-2 overflow-x-auto [scrollbar-width:none]">
                <li>{filterLink({ c: cat.slug, s: null }, !s, chip(!s, true), <>{d.nav.all} {num(counts.get(cat.slug) ?? 0)}</>)}</li>
                {cat.subs.map((sub) => (
                  <li key={sub.slug}>
                    {filterLink({ c: cat.slug, s: sub.slug }, s === sub.slug, chip(s === sub.slug, true), <>{nm(sub)} {num(counts.get(`${cat.slug}/${sub.slug}`) ?? 0)}</>)}
                  </li>
                ))}
              </ul>
            )}
          </nav>
        </div>

        <p role="status" className="sr-only">
          {qe || c ? d.search.status(label, qe, shown.length) : ""}
        </p>

        <div ref={results}>
          {list !== true && (
            // 소개 안의 거르기 링크(/?c= 등)도 탐색기 링크처럼 주소만 바꾼다(소개는 서버 컴포넌트라 여기서 받는다)
            <div
              className={list === null ? "intro-ssr" : undefined}
              onClick={(e) => {
                const a = (e.target as Element).closest<HTMLAnchorElement>('a[href^="/?"], a[href^="/en?"]');
                if (a) follow(e, parseBrowse(new URL(a.href).search, categories, terms));
              }}
            >
              {intro}
            </div>
          )}
          {list !== false && (
            <div className={list === null ? "list-ssr" : undefined}>
            {sections.length === 0 ? (
              <div className="mt-10 rounded-[20px] border border-line bg-surface px-6 py-12 text-center">
                <p className="text-lg font-bold">{d.search.none(label, query)}</p>
                <p className="mt-2 text-ink-muted">{c && found.length ? d.search.elsewhere(found.length) : d.search.tryOther}</p>
                <div className="mt-6 flex flex-wrap justify-center gap-2">
                  {c && (
                    <button type="button" onClick={() => pick({ c: null, s: null })} className="h-10 rounded-xl bg-accent px-5 text-sm font-semibold text-accent-ink">
                      {found.length ? d.search.showAll(found.length) : d.search.clearFilter}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => go(browseHref({ c, s, q: "" }, locale), true)}
                    className={`h-10 rounded-xl px-5 text-sm font-semibold ${c ? "border border-line text-ink hover:border-ink-muted" : "bg-accent text-accent-ink"}`}
                  >
                    {d.search.clear}
                  </button>
                </div>
              </div>
            ) : (
              sections.map((x) => (
                <section key={x.slug} aria-labelledby={`cat-${x.slug}`} className="mt-8">
                  <h2 id={`cat-${x.slug}`} className="flex items-baseline gap-2 text-lg font-bold">
                    {nm(x)}
                    {!en && <span className="text-sm font-medium text-ink-muted">{x.nameEn}</span>}
                  </h2>
                  {x.groups.map((g) => (
                    <div key={g.slug} data-sub={g.slug} className="mt-5">
                      <h3 className="flex items-baseline gap-1.5 text-[15px] font-semibold">
                        {nm(g)}{" "}
                        <span className="text-[13px] font-medium text-ink-muted tabular-nums">{g.items.length}</span>
                      </h3>
                      <ul className="mt-3 grid grid-cols-[repeat(auto-fill,minmax(260px,1fr))] gap-4">
                        {g.items.map((t) => (
                          <li key={t.slug}>
                            <HoverLink
                              href={localePath(locale, `/${t.category}/${t.slug}`)}
                              data-term={t.slug}
                              className="block h-full rounded-[20px] border border-line bg-surface p-3 transition-colors hover:border-ink-muted"
                            >
                              <PreviewVideo slug={t.slug} />
                              <div className="px-1.5 pt-3 pb-1">
                                <h4 className="text-[17px] leading-6 font-bold">{nm(t)}</h4>
                                {!en && <p className="text-sm font-medium text-ink-muted">{t.nameEn}</p>}
                              </div>
                            </HoverLink>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </section>
              ))
            )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
