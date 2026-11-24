"use client";

import { useState } from "react";
import { panel } from "./ui";

const FILTERS = [
  { key: "free", label: "무료 배송" },
  { key: "today", label: "오늘 도착" },
  { key: "sale", label: "할인 중" },
] as const;
type Key = (typeof FILTERS)[number]["key"];

const PRODUCTS: { name: string; tags: Key[] }[] = [
  { name: "머그컵", tags: ["free", "today"] },
  { name: "텀블러", tags: ["sale"] },
  { name: "접시", tags: ["free", "sale"] },
  { name: "냄비", tags: ["today"] },
  { name: "도마", tags: ["free", "today", "sale"] },
  { name: "주전자", tags: [] },
];

/** 필터 칩: 켜고 끄는 버튼(aria-pressed). 여러 개를 함께 켜면 모두 만족하는 상품만 남고, 결과 수는 role="status"로 알린다. */
export default function Chip() {
  const [on, setOn] = useState<Key[]>([]);
  const list = PRODUCTS.filter((p) => on.every((k) => p.tags.includes(k)));

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div role="group" aria-label="필터" className="flex flex-wrap gap-2">
        {FILTERS.map((f) => {
          const pressed = on.includes(f.key);
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={pressed}
              onClick={() => setOn(pressed ? on.filter((k) => k !== f.key) : [...on, f.key])}
              className="flex h-9 items-center gap-1 rounded-full border border-line bg-surface px-3.5 text-sm font-semibold text-ink-muted hover:border-ink-muted aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-ink"
            >
              {pressed && (
                <svg aria-hidden="true" width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 8.5l3.2 3L13 4.5" />
                </svg>
              )}
              {f.label}
            </button>
          );
        })}
      </div>
      <p role="status" className="mt-3 text-sm font-bold">
        상품 {list.length}개
      </p>
      <ul aria-label="상품" className="mt-2 grid grid-cols-3 gap-2">
        {list.map((p) => (
          <li key={p.name} className="rounded-xl bg-plate px-2 py-3 text-center text-sm font-semibold">
            {p.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
