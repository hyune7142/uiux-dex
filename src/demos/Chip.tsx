"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { panel } from "./ui";

const FILTER_KEYS = ["free", "today", "sale"] as const;
type Key = (typeof FILTER_KEYS)[number];

const PRODUCT_TAGS: Key[][] = [["free", "today"], ["sale"], ["free", "sale"], ["today"], ["free", "today", "sale"], []];

const TEXT = {
  ko: {
    filters: { free: "무료 배송", today: "오늘 도착", sale: "할인 중" },
    products: ["머그컵", "텀블러", "접시", "냄비", "도마", "주전자"],
    group: "필터",
    list: "상품",
    count: (n: number) => `상품 ${n}개`,
  },
  en: {
    filters: { free: "Free shipping", today: "Arrives today", sale: "On sale" },
    products: ["Mug", "Tumbler", "Plate", "Pot", "Cutting board", "Kettle"],
    group: "Filters",
    list: "Products",
    count: (n: number) => `${n} ${n === 1 ? "product" : "products"}`,
  },
};

/** 필터 칩: 켜고 끄는 버튼(aria-pressed). 여러 개를 함께 켜면 모두 만족하는 상품만 남고, 결과 수는 role="status"로 알린다. */
export default function Chip({ locale = "ko" }: { locale?: Locale }) {
  const x = TEXT[locale];
  const FILTERS = FILTER_KEYS.map((key) => ({ key, label: x.filters[key] }));
  const PRODUCTS = x.products.map((name, i) => ({ name, tags: PRODUCT_TAGS[i] }));
  const [on, setOn] = useState<Key[]>([]);
  const list = PRODUCTS.filter((p) => on.every((k) => p.tags.includes(k)));

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <div role="group" aria-label={x.group} className="flex flex-wrap gap-2">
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
        {x.count(list.length)}
      </p>
      <ul aria-label={x.list} className="mt-2 grid grid-cols-3 gap-2">
        {list.map((p) => (
          <li key={p.name} className="rounded-xl bg-plate px-2 py-3 text-center text-sm font-semibold">
            {p.name}
          </li>
        ))}
      </ul>
    </div>
  );
}
