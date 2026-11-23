"use client";

import { useId, useState } from "react";
import { panel } from "./ui";

const OPTIONS = [
  { key: "new", label: "최신순" },
  { key: "popular", label: "인기순" },
  { key: "price", label: "가격순" },
] as const;
type Key = (typeof OPTIONS)[number]["key"];

const ITEMS = [
  { name: "머그컵", days: 3, likes: 12, price: 9000 },
  { name: "텀블러", days: 1, likes: 40, price: 18000 },
  { name: "컵받침", days: 2, likes: 5, price: 3000 },
];
const SORT: Record<Key, (a: (typeof ITEMS)[number], b: (typeof ITEMS)[number]) => number> = {
  new: (a, b) => a.days - b.days,
  popular: (a, b) => b.likes - a.likes,
  price: (a, b) => a.price - b.price,
};

/** 값을 고르는 세그먼트는 네이티브 라디오로: 화살표 키·하나만 선택을 브라우저가 한다. */
export default function SegmentedControl() {
  const id = useId();
  const [sort, setSort] = useState<Key>("new");

  return (
    <div className={`${panel} mx-auto max-w-md`}>
      <fieldset>
        <legend className="sr-only">정렬</legend>
        <div className="flex rounded-xl bg-plate p-1">
          {OPTIONS.map((o) => (
            <label
              key={o.key}
              className="flex h-10 flex-1 cursor-pointer items-center justify-center rounded-lg text-sm font-semibold text-ink-muted has-checked:bg-surface has-checked:text-ink has-checked:shadow has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-accent"
            >
              <input
                type="radio"
                name={`${id}-sort`}
                value={o.key}
                checked={sort === o.key}
                onChange={() => setSort(o.key)}
                className="sr-only"
              />
              {o.label}
            </label>
          ))}
        </div>
      </fieldset>
      <ol className="mt-3 divide-y divide-line" aria-label="정렬된 상품">
        {[...ITEMS].sort(SORT[sort]).map((it) => (
          <li key={it.name} className="flex justify-between py-2 text-sm">
            <span className="font-semibold">{it.name}</span>
            <span className="text-ink-muted tabular-nums">
              {it.days}일 전 · 좋아요 {it.likes} · {it.price.toLocaleString("ko-KR")}원
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
