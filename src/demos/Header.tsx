"use client";

import { useState } from "react";

const MENU = ["홈", "상품", "문의"];

export default function Header() {
  const [current, setCurrent] = useState("홈");

  return (
    <div className="mx-auto max-w-xl overflow-hidden rounded-xl border border-line bg-surface">
      {/* 문서의 <article> 안이라 이 <header>는 사이트 랜드마크가 되지 않는다 — 실제 사이트에선 <main> 밖에 둔다 */}
      <header className="relative flex flex-wrap items-center justify-between gap-3 px-4 py-3 outline-2 -outline-offset-4 outline-accent outline-dashed">
        <span className="absolute top-1 right-2 rounded-b-md bg-accent px-2 text-xs font-bold text-accent-ink">헤더</span>
        <span className="font-bold">로고</span>
        <nav aria-label="예시 사이트 메뉴">
          <ul className="flex gap-1">
            {MENU.map((m) => (
              <li key={m}>
                <a
                  href={`#${m}`}
                  aria-current={current === m ? "page" : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrent(m);
                  }}
                  className="flex h-9 items-center rounded-lg px-3 text-sm font-semibold text-ink-muted hover:bg-plate aria-[current=page]:text-accent"
                >
                  {m}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <span className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold">로그인</span>
      </header>
      <div className="px-4 pt-3 pb-5">
        <p className="text-lg font-bold">{current} 페이지</p>
        <p className="mt-1 text-sm text-ink-muted">메뉴를 눌러 페이지를 바꿔도 헤더는 그대로예요.</p>
      </div>
    </div>
  );
}
