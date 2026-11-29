"use client";

import { useEffect, useId, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const PAGE_TEXT = {
  ko: { notice: "공지 ", of: " / 전체 ", unit: "개", nav: "페이지", prev: "이전 쪽", page: (p: number) => `${p}쪽`, next: "다음 쪽" },
  en: { notice: "Notices ", of: " of ", unit: "", nav: "Pages", prev: "Previous page", page: (p: number) => `Page ${p}`, next: "Next page" },
};

const TOTAL = 42;
const PER = 5;
const PAGES = Math.ceil(TOTAL / PER);

/** 1 … 4 5 6 … 9처럼 처음·끝·지금 근처만 남긴다. */
function pageList(cur: number): (number | "…")[] {
  const keep = new Set([1, PAGES, cur - 1, cur, cur + 1].filter((p) => p >= 1 && p <= PAGES));
  const out: (number | "…")[] = [];
  [...keep].sort((a, b) => a - b).forEach((p, i, arr) => {
    if (i && p - arr[i - 1] > 1) out.push("…");
    out.push(p);
  });
  return out;
}

const pageBtn =
  "grid h-10 min-w-8 place-items-center rounded-xl px-1.5 text-sm font-semibold text-ink hover:bg-plate aria-[current=page]:bg-accent aria-[current=page]:text-accent-ink disabled:opacity-40";

/** 페이지네이션: nav 안의 이전·번호·다음, 지금 쪽은 aria-current. 쪽을 바꾸면 목록 제목으로 초점. */
export function Pagination({ locale = "ko" }: { locale?: Locale }) {
  const x = PAGE_TEXT[locale];
  const id = useId();
  const [page, setPage] = useState(1);
  const heading = useRef<HTMLHeadingElement>(null);
  const go = (p: number) => {
    setPage(p);
    heading.current?.focus();
  };
  const first = (page - 1) * PER + 1;
  const last = Math.min(TOTAL, page * PER);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <h3 ref={heading} tabIndex={-1} id={`${id}-h`} className="text-sm font-bold text-ink-muted outline-none">
        {x.notice}{first}–{last}{x.of}{TOTAL}{x.unit}
      </h3>
      <ol start={first} aria-labelledby={`${id}-h`} className="mt-2 min-h-50 divide-y divide-line">
        {Array.from({ length: last - first + 1 }, (_, i) => (
          <li key={first + i} className="py-2 text-sm">
            {locale === "en" ? <>Notice {first + i}</> : <>{first + i}번째 공지</>}
          </li>
        ))}
      </ol>
      <nav aria-label={x.nav} className="mt-3">
        <ul className="flex items-center justify-center gap-0.5">
          <li>
            <button type="button" className={pageBtn} disabled={page === 1} aria-label={x.prev} onClick={() => go(page - 1)}>
              ‹
            </button>
          </li>
          {pageList(page).map((p, i) =>
            p === "…" ? (
              <li key={`gap-${i}`} aria-hidden="true" className="px-0.5 text-ink-muted">
                …
              </li>
            ) : (
              <li key={p}>
                <button
                  type="button"
                  className={pageBtn}
                  aria-current={p === page ? "page" : undefined}
                  aria-label={x.page(p)}
                  onClick={() => go(p)}
                >
                  {p}
                </button>
              </li>
            ),
          )}
          <li>
            <button type="button" className={pageBtn} disabled={page === PAGES} aria-label={x.next} onClick={() => go(page + 1)}>
              ›
            </button>
          </li>
        </ul>
      </nav>
    </div>
  );
}

const BATCH = 6;
const MAX = 30;

const INFINITE_TEXT = {
  ko: {
    allDone: (n: number) => `${n}개를 모두 봤어요`,
    loaded: (added: number, n: number) => `${added}개 더 불러왔어요 (지금 ${n}개)`,
    feed: "사진 피드 (스크롤)",
    photo: (n: number) => `사진 ${n}`,
    end: "모두 봤어요 — 여기가 끝",
    loading: "불러오는 중…",
    hint: "목록을 끝까지 내려 보세요(마우스 휠이나, 목록에 초점을 두고 ↓·Space).",
  },
  en: {
    allDone: (n: number) => `You've seen all ${n}`,
    loaded: (added: number, n: number) => `Loaded ${added} more (${n} now)`,
    feed: "Photo feed (scrollable)",
    photo: (n: number) => `Photo ${n}`,
    end: "You've seen it all — this is the end",
    loading: "Loading…",
    hint: "Scroll to the end of the list (with the mouse wheel, or focus the list and press ↓ or Space).",
  },
};

/** 무한 스크롤: 목록 끝의 감시 요소가 보이면(IntersectionObserver) 다음 묶음을 붙이고 role="status"로 알린다. */
export function InfiniteScroll({ locale = "ko" }: { locale?: Locale }) {
  const tx = INFINITE_TEXT[locale];
  const [count, setCount] = useState(BATCH);
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const busy = useRef(false);

  useEffect(() => {
    if (count >= MAX) return;
    let timer: ReturnType<typeof setTimeout>;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || busy.current) return;
        busy.current = true;
        setLoading(true);
        timer = setTimeout(() => {
          setCount((c) => {
            const n = Math.min(MAX, c + BATCH);
            setMsg(n >= MAX ? tx.allDone(n) : tx.loaded(n - c, n));
            return n;
          });
          setLoading(false);
          busy.current = false;
        }, 700);
      },
      { root: box.current, rootMargin: "0px 0px 40px 0px" },
    );
    io.observe(sentinel.current!);
    return () => {
      io.disconnect();
      clearTimeout(timer);
      busy.current = false;
    };
  }, [count, tx]);

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div ref={box} tabIndex={0} role="region" aria-label={tx.feed} className="h-64 overflow-y-auto rounded-xl border border-line bg-canvas p-2">
        <ul className="grid gap-2" aria-busy={loading}>
          {Array.from({ length: count }, (_, i) => (
            <li key={i} className="flex h-14 items-center gap-3 rounded-lg bg-surface px-3 text-sm">
              <span className="size-8 rounded-md bg-accent-soft" aria-hidden="true" />
              {tx.photo(i + 1)}
            </li>
          ))}
        </ul>
        <div ref={sentinel} className="py-3 text-center text-xs text-ink-muted">
          {count >= MAX ? tx.end : loading ? tx.loading : "　"}
        </div>
      </div>
      <p role="status" className="mt-2 min-h-5 text-xs text-ink-muted">
        {msg || tx.hint}
      </p>
    </div>
  );
}
