"use client";

import { useState } from "react";

const TABS = [
  { key: "홈", d: "M2.5 7.5L8 3l5.5 4.5V13H2.5z" },
  { key: "검색", d: "M7 12a5 5 0 1 0 0-10 5 5 0 0 0 0 10zM10.5 10.5L14 14" },
  { key: "주문", d: "M3 4h10l-1 9H4zM6 4a2 2 0 0 1 4 0" },
  { key: "내 정보", d: "M8 8a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2.5 14a5.5 5.5 0 0 1 11 0" },
];

/** 하단 탭바: 페이지를 이동하는 링크 목록(<nav>), 지금 구역은 aria-current="page". 탭 패턴(role=tab)이 아니다. */
export default function BottomTabBar() {
  const [current, setCurrent] = useState("홈");

  return (
    <div className="mx-auto flex h-80 w-full max-w-xs flex-col overflow-hidden rounded-2xl border border-line bg-surface">
      <div className="flex-1 p-4">
        <p className="text-lg font-bold">{current}</p>
        <div className="mt-3 space-y-2" aria-hidden="true">
          <div className="h-2.5 w-2/3 rounded bg-plate" />
          <div className="h-2.5 w-1/2 rounded bg-plate" />
        </div>
      </div>
      <nav aria-label="예시 앱 주요 메뉴" className="border-t border-line">
        <ul className="grid grid-cols-4">
          {TABS.map((t) => (
            <li key={t.key}>
              <a
                href={`#${t.key}`}
                aria-current={current === t.key ? "page" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  setCurrent(t.key);
                }}
                className="flex h-16 flex-col items-center justify-center gap-1 text-xs font-semibold text-ink-muted aria-[current=page]:text-accent"
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round">
                  <path d={t.d} />
                </svg>
                {t.key}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
